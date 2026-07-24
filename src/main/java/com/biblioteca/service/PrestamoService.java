package com.biblioteca.service;

import com.biblioteca.model.entity.Libro;
import com.biblioteca.model.entity.Prestamo;
import com.biblioteca.model.entity.Usuario;
import com.biblioteca.model.enums.EstadoLibro;
import com.biblioteca.model.enums.EstadoPrestamo;
import com.biblioteca.repository.LibroRepository;
import com.biblioteca.repository.PrestamoRepository;
import com.biblioteca.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class PrestamoService {

    private final PrestamoRepository prestamoRepository;
    private final LibroRepository libroRepository;
    private final UsuarioRepository usuarioRepository;

    private final int limitePrestamos;
    private final int diasPrestamo;
    private final int diasRenovacion;
    private final double multaPorDia;

    public PrestamoService(PrestamoRepository prestamoRepository,
                           LibroRepository libroRepository,
                           UsuarioRepository usuarioRepository,
                           @Value("${biblioteca.limite-prestamos}") int limitePrestamos,
                           @Value("${biblioteca.dias-prestamo}") int diasPrestamo,
                           @Value("${biblioteca.dias-renovacion}") int diasRenovacion,
                           @Value("${biblioteca.multa-por-dia}") double multaPorDia) {
        this.prestamoRepository = prestamoRepository;
        this.libroRepository = libroRepository;
        this.usuarioRepository = usuarioRepository;
        this.limitePrestamos = limitePrestamos;
        this.diasPrestamo = diasPrestamo;
        this.diasRenovacion = diasRenovacion;
        this.multaPorDia = multaPorDia;
    }

    public List<Prestamo> listarPrestamos() {
        return prestamoRepository.findAll();
    }

    public Optional<Prestamo> buscarPorId(Long id) {
        return prestamoRepository.findById(id);
    }

    public Prestamo registrarPrestamo(Long libroId, Long usuarioId) {
        Libro libro = libroRepository.findById(libroId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Libro no encontrado"));

        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));

        if (libro.getStock() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No hay stock disponible para este libro");
        }

        long prestamosActivos = prestamoRepository.countByUsuarioIdAndEstado(usuarioId, EstadoPrestamo.ACTIVO);
        if (prestamosActivos >= limitePrestamos) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "El usuario alcanzó el límite de " + limitePrestamos + " préstamos activos");
        }

        libro.setStock(libro.getStock() - 1);
        libro.setEstado(libro.getStock() == 0 ? EstadoLibro.AGOTADO : EstadoLibro.DISPONIBLE);
        libroRepository.save(libro);

        LocalDate hoy = LocalDate.now();

        Prestamo prestamo = new Prestamo();
        prestamo.setFechaPrestamo(hoy);
        prestamo.setFechaDevolucion(null);
        prestamo.setFechaVencimiento(hoy.plusDays(diasPrestamo));
        prestamo.setRenovado(false);
        prestamo.setMulta(null);
        prestamo.setEstado(EstadoPrestamo.ACTIVO);
        prestamo.setLibro(libro);
        prestamo.setUsuario(usuario);

        return prestamoRepository.save(prestamo);
    }

    public Prestamo renovarPrestamo(Long id) {
        Prestamo prestamo = prestamoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Préstamo no encontrado"));

        if (prestamo.getEstado() != EstadoPrestamo.ACTIVO) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Solo se pueden renovar préstamos activos");
        }

        if (prestamo.getFechaVencimiento().isBefore(LocalDate.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No se puede renovar un préstamo vencido");
        }

        if (Boolean.TRUE.equals(prestamo.getRenovado())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Este préstamo ya fue renovado una vez");
        }

        prestamo.setFechaVencimiento(prestamo.getFechaVencimiento().plusDays(diasRenovacion));
        prestamo.setRenovado(true);

        return prestamoRepository.save(prestamo);
    }

    public Prestamo devolverPrestamo(Long id) {
        Prestamo prestamo = prestamoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Préstamo no encontrado"));

        if (prestamo.getEstado() == EstadoPrestamo.DEVUELTO) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El préstamo ya fue devuelto");
        }

        LocalDate hoy = LocalDate.now();
        prestamo.setEstado(EstadoPrestamo.DEVUELTO);
        prestamo.setFechaDevolucion(hoy);

        long diasAtraso = ChronoUnit.DAYS.between(prestamo.getFechaVencimiento(), hoy);
        prestamo.setMulta(diasAtraso > 0 ? diasAtraso * multaPorDia : 0.0);

        Libro libro = prestamo.getLibro();
        libro.setStock(libro.getStock() + 1);
        libro.setEstado(EstadoLibro.DISPONIBLE);
        libroRepository.save(libro);

        return prestamoRepository.save(prestamo);
    }

    public void eliminarPrestamo(Long id) {
        if (!prestamoRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Préstamo no encontrado");
        }
        prestamoRepository.deleteById(id);
    }
}
