package com.ituseful.backend.exception;

import java.util.UUID;

public class BeerNotFoundException extends RuntimeException {

	public BeerNotFoundException(UUID id) {
		super("Beer " + id + " was not found");
	}
}
