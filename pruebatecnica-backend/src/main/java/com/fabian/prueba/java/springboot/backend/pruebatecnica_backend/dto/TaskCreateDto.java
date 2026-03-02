package com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.dto;

import com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.entities.TaskStatus;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class TaskCreateDto {

    @NotBlank(message = "title is required")
    @Size(min = 3, max = 120, message = "title must have 3 to 120 chars")
    @Pattern(regexp = "^[A-Za-z0-9 ]+$", message = "title cannot use special characters")
    private String title;

    @Size(max = 500, message = "description max is 500 chars")
    @Pattern(regexp = "^[A-Za-z0-9 ]*$", message = "description cannot use special characters")
    private String description;

    @NotNull(message = "status is required")
    private TaskStatus status;

    @NotNull(message = "taskDate is required")
    @FutureOrPresent(message = "taskDate cannot be before current date")
    private LocalDate taskDate;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public TaskStatus getStatus() {
        return status;
    }

    public void setStatus(TaskStatus status) {
        this.status = status;
    }

    public LocalDate getTaskDate() {
        return taskDate;
    }

    public void setTaskDate(LocalDate taskDate) {
        this.taskDate = taskDate;
    }
}
