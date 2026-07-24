package com.biblioteca.dto;

import jakarta.validation.constraints.NotNull;

public class PrestamoRequest {

    @NotNull
    private Long libroId;

    @NotNull
    private Long usuarioId;

    public PrestamoRequest() {
    }

    public Long getLibroId() {
        return libroId;
    }

    public void setLibroId(Long libroId) {
        this.libroId = libroId;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }
}
