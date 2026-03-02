package com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.repositories;

import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.entities.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findAllByDeletedFalseOrderByIdDesc();

    Optional<Task> findByIdAndDeletedFalse(Long id);
}
