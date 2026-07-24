package com.biblioteca.model.enums;

import java.util.List;

public final class CategoriaLibro {

  public static final List<String> CATEGORIAS = List.of(
      "Novela",
      "Poesía",
      "Ciencia",
      "Historia",
      "Infantil",
      "Biografía",
      "Tecnología",
      "Otro"
  );

  private CategoriaLibro() {
  }
}
