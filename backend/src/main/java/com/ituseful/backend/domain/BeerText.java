package com.ituseful.backend.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The texts of a beer in one language. */
@Embeddable
public class BeerText {

	// Some beers carry only their brand, so the name may be missing.
	@Column(length = 255)
	private String name;

	@Column(nullable = false, length = 100)
	private String sort;

	@Column(nullable = false, length = 100)
	private String kind;

	@Column(nullable = false, length = 100)
	private String origin;

	@Column(nullable = false, length = 100)
	private String brewed;

	protected BeerText() {
	}

	public BeerText(String name, String sort, String kind, String origin, String brewed) {
		this.name = name == null || name.isBlank() ? null : name.trim();
		this.sort = Element.requireText(sort, "sort");
		this.kind = Element.requireText(kind, "kind");
		this.origin = Element.requireText(origin, "origin");
		this.brewed = Element.requireText(brewed, "brewed");
	}

	public String getName() {
		return name;
	}

	public String getSort() {
		return sort;
	}

	public String getKind() {
		return kind;
	}

	public String getOrigin() {
		return origin;
	}

	public String getBrewed() {
		return brewed;
	}
}
