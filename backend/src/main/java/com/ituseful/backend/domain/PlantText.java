package com.ituseful.backend.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The texts of a plant in one language. Passport and care are Markdown. */
@Embeddable
public class PlantText {

	@Column(nullable = false, length = 255)
	private String name;

	@Column(columnDefinition = "TEXT")
	private String passport;

	@Column(columnDefinition = "TEXT")
	private String care;

	protected PlantText() {
	}

	public PlantText(String name, String passport, String care) {
		this.name = Element.requireText(name, "name");
		this.passport = passport == null || passport.isBlank() ? null : passport;
		this.care = care == null || care.isBlank() ? null : care;
	}

	public String getName() {
		return name;
	}

	public String getPassport() {
		return passport;
	}

	public String getCare() {
		return care;
	}
}
