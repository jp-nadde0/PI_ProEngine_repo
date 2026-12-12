package com.senai.apiusuarios.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "medicoes")
public class Medicao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_registro")
    private Long idRegistro;

    @ManyToOne
    @JoinColumn(name = "id_motor", nullable = false)
    private Motor motor;

    @ManyToOne
    @JoinColumn(name = "id_parametro", nullable = false)
    private ParametroQualidade parametro;

    @ManyToOne
    @JoinColumn(name = "id_usuario", nullable = false)
    private Usuario usuario;

    @Column(name = "data_hora", nullable = false)
    private LocalDateTime dataHora;

    @Column(nullable = false)
    private String turno;

    @Column(name = "valor_medido", nullable = false)
    private Double valorMedido;

    @Column(name = "status_qualidade", nullable = false)
    private String statusQualidade;

    public Long getIdRegistro() {
        return idRegistro;
    }

    public void setIdRegistro(Long idRegistro) {
        this.idRegistro = idRegistro;
    }

    public Motor getMotor() {
        return motor;
    }

    public void setMotor(Motor motor) {
        this.motor = motor;
    }

    public ParametroQualidade getParametro() {
        return parametro;
    }

    public void setParametro(ParametroQualidade parametro) {
        this.parametro = parametro;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public LocalDateTime getDataHora() {
        return dataHora;
    }

    public void setDataHora(LocalDateTime dataHora) {
        this.dataHora = dataHora;
    }

    public String getTurno() {
        return turno;
    }

    public void setTurno(String turno) {
        this.turno = turno;
    }

    public Double getValorMedido() {
        return valorMedido;
    }

    public void setValorMedido(Double valorMedido) {
        this.valorMedido = valorMedido;
    }

    public String getStatusQualidade() {
        return statusQualidade;
    }

    public void setStatusQualidade(String statusQualidade) {
        this.statusQualidade = statusQualidade;
    }
}