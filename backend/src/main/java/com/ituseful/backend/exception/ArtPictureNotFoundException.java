package com.ituseful.backend.exception;

import java.util.UUID;

public class ArtPictureNotFoundException extends RuntimeException {

	public ArtPictureNotFoundException(UUID id) {
		super("Art picture " + id + " was not found");
	}
}
