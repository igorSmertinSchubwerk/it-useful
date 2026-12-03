package com.ituseful.backend.exception;

import java.util.UUID;

public class PlantNotFoundException extends RuntimeException {

	public PlantNotFoundException(UUID id) {
		super("Plant " + id + " was not found");
	}
}
