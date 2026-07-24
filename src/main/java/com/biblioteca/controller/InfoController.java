package com.biblioteca.controller;

import com.biblioteca.dto.InfoSistemaResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/info")
public class InfoController {

    private final int limitePrestamos;
    private final int diasPrestamo;
    private final int diasRenovacion;
    private final double multaPorDia;

    public InfoController(@Value("${biblioteca.limite-prestamos}") int limitePrestamos,
                           @Value("${biblioteca.dias-prestamo}") int diasPrestamo,
                           @Value("${biblioteca.dias-renovacion}") int diasRenovacion,
                           @Value("${biblioteca.multa-por-dia}") double multaPorDia) {
        this.limitePrestamos = limitePrestamos;
        this.diasPrestamo = diasPrestamo;
        this.diasRenovacion = diasRenovacion;
        this.multaPorDia = multaPorDia;
    }

    @GetMapping
    public InfoSistemaResponse obtenerInfo() {
        return new InfoSistemaResponse(limitePrestamos, diasPrestamo, diasRenovacion, multaPorDia);
    }
}
