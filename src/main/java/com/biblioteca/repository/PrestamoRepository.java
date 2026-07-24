package com.biblioteca.repository;

import com.biblioteca.model.entity.Prestamo;
import com.biblioteca.model.enums.EstadoPrestamo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PrestamoRepository extends JpaRepository<Prestamo, Long> {

  boolean existsByLibroIdAndEstado(Long libroId, EstadoPrestamo estado);

  boolean existsByUsuarioIdAndEstado(Long usuarioId, EstadoPrestamo estado);

  boolean existsByLibroId(Long libroId);

  boolean existsByUsuarioId(Long usuarioId);

  long countByUsuarioIdAndEstado(Long usuarioId, EstadoPrestamo estado);
}