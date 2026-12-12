package com.senai.apiusuarios.controller;

import com.senai.apiusuarios.model.ParametroQualidade;
import com.senai.apiusuarios.repository.ParametroQualidadeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/parametros")
public class ParametroQualidadeController {

    @Autowired
    private ParametroQualidadeRepository repository;

    @GetMapping
    public List<ParametroQualidade> listarTodos() {
        return repository.findAll();
    }
}