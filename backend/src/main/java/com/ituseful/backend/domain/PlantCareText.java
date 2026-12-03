package com.ituseful.backend.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The texts of a calendar entry in one language. A watering logged in the app has none. */
@Embeddable
public class PlantCareText {

	@Column(length = 255)
	private String location;

	@Column(columnDefinition = "TEXT")
	private String action;

	@Column(columnDefinition = "TEXT")
	private String precaution;

	@Column(columnDefinition = "TEXT")
	private String note;

	protected PlantCareText() {
	}

	public String getLocation() {
		return location;
	}

	public String getAction() {
		return action;
	}

	public String getPrecaution() {
		return precaution;
	}

	public String getNote() {
		return note;
	}
}
