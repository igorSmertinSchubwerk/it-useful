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

	@Column(length = 255)
	private String museum;

	@Column(name = "artist_country", length = 100)
	private String artistCountry;

	protected ArtPictureText() {
	}

	public ArtPictureText(String name, String artist, String info, String museum, String artistCountry) {
		this.name = Element.requireText(name, "name");
		this.artist = Element.requireText(artist, "artist");
		this.info = optional(info);
		this.museum = optional(museum);
		this.artistCountry = optional(artistCountry);
	}

	private static String optional(String text) {
		return text == null || text.isBlank() ? null : text.trim();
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

	public String getMuseum() {
		return museum;
	}

	public String getArtistCountry() {
		return artistCountry;
	}
}
