package com.senai.apiusuarios.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "inspecoes_motores")
public class InspecoesMotores {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_inspecao")
    private Long idRegistro;

    @Column(name = "data_hora")
    private LocalDateTime dataHora;

    @Column(name = "id_motor") // No seu banco está escrito "estado_moto" (ID do motor)
    private Long estadoMoto;

    @Column(name = "conformidade_porcentagem")
    private Double conformidadePorcentagem;

    @Column(name = "status_qualidade")
    private String statusQualidade;

    // Getters e Setters
    public Long getIdRegistro() { return idRegistro; }
    public void setIdRegistro(Long idRegistro) { this.idRegistro = idRegistro; }

    public LocalDateTime getDataHora() { return dataHora; }
    public void setDataHora(LocalDateTime dataHora) { this.dataHora = dataHora; }

    public Long getEstadoMoto() { return estadoMoto; }
    public void setEstadoMoto(Long estadoMoto) { this.estadoMoto = estadoMoto; }

    public Double getConformidadePorcentagem() { return conformidadePorcentagem; }
    public void setConformidadePorcentagem(Double conformidadePorcentagem) { this.conformidadePorcentagem = conformidadePorcentagem; }

    public String getStatusQualidade() { return statusQualidade; }
    public void setStatusQualidade(String statusQualidade) { this.statusQualidade = statusQualidade; }
}