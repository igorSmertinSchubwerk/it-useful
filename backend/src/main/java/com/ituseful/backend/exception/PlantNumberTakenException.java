package com.ituseful.backend.exception;

public class PlantNumberTakenException extends RuntimeException {

	public PlantNumberTakenException(int number) {
		super("Another plant already has number " + number);
	}
}
