package com.senai.apiusuarios.controller;

import com.senai.apiusuarios.model.Medicao;
import com.senai.apiusuarios.repository.MedicaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/medicoes")
public class MedicaoController {

    @Autowired
    private MedicaoRepository repository;

    @GetMapping
    public List<Medicao> listarTodas() {
        return repository.findAll();
    }
}