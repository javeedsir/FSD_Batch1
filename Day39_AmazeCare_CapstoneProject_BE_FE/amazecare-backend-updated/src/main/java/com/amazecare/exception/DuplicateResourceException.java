package com.amazecare.exception;

/**
 * Thrown when trying to create something (a username, etc.) that already exists.
 * Mapped to HTTP 409 Conflict by GlobalExceptionHandler.
 */
public class DuplicateResourceException extends RuntimeException {
    public DuplicateResourceException(String message) {
        super(message);
    }
}
