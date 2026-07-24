package com.biblioteca.dto;

public class InfoSistemaResponse {

    private int limitePrestamos;
    private int diasPrestamo;
    private int diasRenovacion;
    private double multaPorDia;

    public InfoSistemaResponse() {
    }

    public InfoSistemaResponse(int limitePrestamos, int diasPrestamo, int diasRenovacion, double multaPorDia) {
        this.limitePrestamos = limitePrestamos;
        this.diasPrestamo = diasPrestamo;
        this.diasRenovacion = diasRenovacion;
        this.multaPorDia = multaPorDia;
    }

    public int getLimitePrestamos() {
        return limitePrestamos;
    }

    public void setLimitePrestamos(int limitePrestamos) {
        this.limitePrestamos = limitePrestamos;
    }

    public int getDiasPrestamo() {
        return diasPrestamo;
    }

    public void setDiasPrestamo(int diasPrestamo) {
        this.diasPrestamo = diasPrestamo;
    }

    public int getDiasRenovacion() {
        return diasRenovacion;
    }

    public void setDiasRenovacion(int diasRenovacion) {
        this.diasRenovacion = diasRenovacion;
    }

    public double getMultaPorDia() {
        return multaPorDia;
    }

    public void setMultaPorDia(double multaPorDia) {
        this.multaPorDia = multaPorDia;
    }
}
