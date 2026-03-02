package com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.services;

import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.dto.TaskCreateDto;
import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.dto.TaskResponseDto;
import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.dto.TaskUpdateDto;

import java.util.List;

public interface TaskService {
    TaskResponseDto createTask(TaskCreateDto taskCreateDto);

    List<TaskResponseDto> getAllTasks();

    TaskResponseDto getTaskById(Long id);

    TaskResponseDto updateTask(Long id, TaskUpdateDto taskUpdateDto);

    void deleteTask(Long id);
}
