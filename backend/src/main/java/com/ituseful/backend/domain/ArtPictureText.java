package com.ituseful.backend.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The texts of an art picture in one language. */
@Embeddable
public class ArtPictureText {

	@Column(nullable = false, length = 255)
	private String name;

	@Column(nullable = false, length = 255)
	private String artist;

	@Column(columnDefinition = "text")
	private String info;

	protected ArtPictureText() {
	}

	public ArtPictureText(String name, String artist, String info) {
		this.name = Element.requireText(name, "name");
		this.artist = Element.requireText(artist, "artist");
		this.info = info == null || info.isBlank() ? null : info.trim();
	}

	public String getName() {
		return name;
	}

	public String getArtist() {
		return artist;
	}

	public String getInfo() {
		return info;
	}
}
