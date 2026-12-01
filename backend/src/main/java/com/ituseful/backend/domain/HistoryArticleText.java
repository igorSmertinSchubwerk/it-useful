package com.ituseful.backend.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The texts of a history article in one language. */
@Embeddable
public class HistoryArticleText {

	@Column(nullable = false, length = 255)
	private String title;

	@Column(columnDefinition = "text")
	private String info;

	@Column(columnDefinition = "text")
	private String description;

	protected HistoryArticleText() {
	}

	public HistoryArticleText(String title, String info, String description) {
		this.title = Element.requireText(title, "title");
		this.info = optionalText(info);
		this.description = optionalText(description);
	}

	public String getTitle() {
		return title;
	}

	public String getInfo() {
		return info;
	}

	public String getDescription() {
		return description;
	}

	private static String optionalText(String value) {
		return value == null || value.isBlank() ? null : value.trim();
	}
}
