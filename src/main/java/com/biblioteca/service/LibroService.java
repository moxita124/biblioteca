package com.biblioteca.service;

import com.biblioteca.model.entity.Libro;
import com.biblioteca.model.enums.CategoriaLibro;
import com.biblioteca.model.enums.EstadoPrestamo;
import com.biblioteca.repository.LibroRepository;
import com.biblioteca.repository.PrestamoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class LibroService {

    private final LibroRepository libroRepository;
    private final PrestamoRepository prestamoRepository;

    public LibroService(LibroRepository libroRepository, PrestamoRepository prestamoRepository) {
        this.libroRepository = libroRepository;
        this.prestamoRepository = prestamoRepository;
    }

    public List<Libro> listarLibros() {
        return libroRepository.findAll();
    }

    public List<String> listarCategorias() {
        return CategoriaLibro.CATEGORIAS;
    }

    public Optional<Libro> buscarPorId(Long id) {
        return libroRepository.findById(id);
    }

    public Libro guardarLibro(Libro libro) {
        validarCategoria(libro.getCategoria());
        return libroRepository.save(libro);
    }

    public Libro actualizarLibro(Long id, Libro libroActualizado) {
        validarCategoria(libroActualizado.getCategoria());

        Libro libro = libroRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Libro no encontrado"));

        libro.setTitulo(libroActualizado.getTitulo());
        libro.setAutor(libroActualizado.getAutor());
        libro.setIsbn(libroActualizado.getIsbn());
        libro.setCategoria(libroActualizado.getCategoria());
        libro.setStock(libroActualizado.getStock());
        libro.setEstado(libroActualizado.getEstado());

        return libroRepository.save(libro);
    }

    public void eliminarLibro(Long id) {
        if (!libroRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Libro no encontrado");
        }
        if (prestamoRepository.existsByLibroIdAndEstado(id, EstadoPrestamo.ACTIVO)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El libro tiene un préstamo activo");
        }
        if (prestamoRepository.existsByLibroId(id)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No se puede eliminar: el libro tiene historial de préstamos");
        }
        libroRepository.deleteById(id);
    }

    private void validarCategoria(String categoria) {
        if (categoria != null && !CategoriaLibro.CATEGORIAS.contains(categoria)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Categoría inválida");
        }
    }
}
