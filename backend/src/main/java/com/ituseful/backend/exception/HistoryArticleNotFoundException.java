package com.ituseful.backend.exception;

import java.util.UUID;

public class HistoryArticleNotFoundException extends RuntimeException {

	public HistoryArticleNotFoundException(UUID id) {
		super("History article " + id + " was not found");
	}
}
