package com.ituseful.backend.domain;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapKeyColumn;
import jakarta.persistence.MapKeyEnumerated;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.EnumMap;
import java.util.Map;
import java.util.UUID;

@Entity
@Table(name = "art_picture")
public class ArtPicture {

	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private UUID id;

	// Free text, because a year is often a guess or a span: "c. 1503", "1503–1506".
	@Column(name = "year_label", nullable = false, length = 50)
	private String year;

	@Column(name = "image_name", nullable = false, length = 100)
	private String imageName;

	@Column(name = "created_at", nullable = false, updatable = false)
	private Instant createdAt;

	@Column(name = "updated_at", nullable = false)
	private Instant updatedAt;

	@ElementCollection
	@CollectionTable(name = "art_picture_translation", joinColumns = @JoinColumn(name = "picture_id"))
	@MapKeyColumn(name = "language_code", length = 2)
	@MapKeyEnumerated(EnumType.STRING)
	private Map<LanguageCode, ArtPictureText> translations = new EnumMap<>(LanguageCode.class);

	protected ArtPicture() {
	}

	public ArtPicture(String year, String imageName, Map<LanguageCode, ArtPictureText> translations) {
		createdAt = Instant.now();
		rewrite(year, imageName, translations);
	}

	public void rewrite(String year, String imageName, Map<LanguageCode, ArtPictureText> translations) {
		this.year = Element.requireText(year, "year");
		this.imageName = Element.requireText(imageName, "imageName");
		this.translations.clear();
		this.translations.putAll(translations);
		updatedAt = Instant.now();
	}

	public UUID getId() {
		return id;
	}

	public String getYear() {
		return year;
	}

	public String getImageName() {
		return imageName;
	}

	public Instant getCreatedAt() {
		return createdAt;
	}

	public Instant getUpdatedAt() {
		return updatedAt;
	}

	public Map<LanguageCode, ArtPictureText> getTranslations() {
		return new EnumMap<>(translations);
	}
}
