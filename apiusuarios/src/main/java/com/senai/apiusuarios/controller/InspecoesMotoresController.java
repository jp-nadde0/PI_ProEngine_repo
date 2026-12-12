package com.senai.apiusuarios.controller;

import com.senai.apiusuarios.model.InspecoesMotores;
import com.senai.apiusuarios.repository.InspecoesMotoresRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/inspecoes")
@CrossOrigin(origins = "http://localhost:5173")
public class InspecoesMotoresController {

    @Autowired
    private InspecoesMotoresRepository repository;

    @GetMapping
    public List<InspecoesMotores> listarTodas() {
        return repository.findAll();
    }
}