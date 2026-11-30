package com.ituseful.backend.exception;

import java.util.UUID;

public class MdFileNotFoundException extends RuntimeException {

	public MdFileNotFoundException(UUID id) {
		super("Markdown file " + id + " was not found");
	}
}
