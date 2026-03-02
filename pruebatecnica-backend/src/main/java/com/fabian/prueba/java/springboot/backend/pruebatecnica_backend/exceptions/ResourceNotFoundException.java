package com.fabian.prueba.java.springboot.backend.pruebatecnica_backend.exceptions;

public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
