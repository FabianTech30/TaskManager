package com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.services;

import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.dto.TaskCreateDto;
import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.dto.TaskResponseDto;
import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.dto.TaskUpdateDto;
import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.entities.Task;
import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.exceptions.ResourceNotFoundException;
import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.repositories.TaskRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public TaskResponseDto createTask(TaskCreateDto taskCreateDto) {
        Task task = new Task();
        task.setTitle(taskCreateDto.getTitle().trim());
        task.setDescription(cleanDescription(taskCreateDto.getDescription()));
        task.setStatus(taskCreateDto.getStatus());
        task.setTaskDate(taskCreateDto.getTaskDate());

        validateTaskDate(taskCreateDto.getTaskDate());

        Task savedTask = taskRepository.save(task);
        return toTaskResponseDto(savedTask);
    }

    @Override
    public List<TaskResponseDto> getAllTasks() {
        return taskRepository.findAllByDeletedFalseOrderByIdDesc()
                .stream()
                .map(this::toTaskResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    public TaskResponseDto getTaskById(Long id) {
        Task task = findTaskOrFail(id);
        return toTaskResponseDto(task);
    }

    @Override
    public TaskResponseDto updateTask(Long id, TaskUpdateDto taskUpdateDto) {
        Task task = findTaskOrFail(id);

        task.setTitle(taskUpdateDto.getTitle().trim());
        task.setDescription(cleanDescription(taskUpdateDto.getDescription()));
        task.setStatus(taskUpdateDto.getStatus());
        task.setTaskDate(taskUpdateDto.getTaskDate());

        validateTaskDate(taskUpdateDto.getTaskDate());

        Task updatedTask = taskRepository.save(task);
        return toTaskResponseDto(updatedTask);
    }

    @Override
    public void deleteTask(Long id) {
        Task task = findTaskOrFail(id);
        task.setDeleted(true);
        task.setDeletedAt(LocalDateTime.now());
        taskRepository.save(task);
    }

    private Task findTaskOrFail(Long id) {
        return taskRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
    }

    private void validateTaskDate(LocalDate taskDate) {
        if (taskDate.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("taskDate cannot be before current date");
        }
    }

    private String cleanDescription(String description) {
        if (description == null) {
            return null;
        }

        return description.trim();
    }

    private TaskResponseDto toTaskResponseDto(Task task) {
        return new TaskResponseDto(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus(),
                task.getTaskDate(),
                task.getCreatedAt(),
                task.getUpdatedAt()
        );
    }
}
