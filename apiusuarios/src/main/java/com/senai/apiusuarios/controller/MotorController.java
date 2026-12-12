package com.senai.apiusuarios.controller;

import com.senai.apiusuarios.model.Motor;
import com.senai.apiusuarios.repository.MotorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/motores")
public class MotorController {

    @Autowired
    private MotorRepository repository;

    @GetMapping
    public List<Motor> listarTodos() {
        return repository.findAll();
    }

    @PostMapping
    public Motor criarMotor(@RequestBody Motor motor) {
        return repository.save(motor);
    }
}