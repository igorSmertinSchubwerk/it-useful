package com.ituseful.backend.exception;

import java.util.UUID;

public class EnglishWordNotFoundException extends RuntimeException {

	public EnglishWordNotFoundException(UUID id) {
		super("English word " + id + " was not found");
	}
}
