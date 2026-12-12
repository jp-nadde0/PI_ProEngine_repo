package com.senai.apiusuarios.repository;

import com.senai.apiusuarios.model.ParametroQualidade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ParametroQualidadeRepository extends JpaRepository<ParametroQualidade, Integer> {
}