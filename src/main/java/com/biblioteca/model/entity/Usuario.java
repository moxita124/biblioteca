package com.biblioteca.model.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "usuario")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Usuario {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank
  @Column(name = "nombre", nullable = false, length = 100)
  private String nombre;

  @NotBlank
  @Column(name = "apellido", nullable = false, length = 100)
  private String apellido;

  @NotBlank
  @Column(name = "dni", nullable = false, unique = true, length = 20)
  private String dni;

  @NotBlank
  @Email
  @Column(name = "correo", nullable = false, unique = true, length = 120)
  private String correo;

  @Column(name = "telefono", length = 20)
  private String telefono;
}