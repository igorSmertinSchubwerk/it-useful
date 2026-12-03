package com.ituseful.backend.exception;

import java.util.UUID;

public class PlantCareEntryNotFoundException extends RuntimeException {

	public PlantCareEntryNotFoundException(UUID id) {
		super("Plant care entry " + id + " was not found");
	}
}
