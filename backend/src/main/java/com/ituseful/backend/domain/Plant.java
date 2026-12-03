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
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import org.hibernate.annotations.BatchSize;

import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/** A house plant, known by the number its photos and calendar entries carry. */
@Entity
@Table(name = "plant")
public class Plant {

	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private UUID id;

	@Column(nullable = false)
	private int number;

	// A plant that is not identified yet has no botanical name.
	@Column(name = "latin_name", length = 255)
	private String latinName;

	@Column(name = "created_at", nullable = false, updatable = false)
	private Instant createdAt;

	@Column(name = "updated_at", nullable = false)
	private Instant updatedAt;

	// The first image is the cover shown on the plant's card.
	// Lists and the calendar read many plants at once, so their collections load in batches.
	@ElementCollection
	@BatchSize(size = 100)
	@CollectionTable(name = "plant_image", joinColumns = @JoinColumn(name = "plant_id"))
	@OrderColumn(name = "position")
	@Column(name = "image_name", nullable = false, length = 100)
	private List<String> imageNames = new ArrayList<>();

	@ElementCollection
	@BatchSize(size = 100)
	@CollectionTable(name = "plant_translation", joinColumns = @JoinColumn(name = "plant_id"))
	@MapKeyColumn(name = "language_code", length = 2)
	@MapKeyEnumerated(EnumType.STRING)
	private Map<LanguageCode, PlantText> translations = new EnumMap<>(LanguageCode.class);

	protected Plant() {
	}

	public Plant(int number, String latinName, List<String> imageNames, Map<LanguageCode, PlantText> translations) {
		createdAt = Instant.now();
		rewrite(number, latinName, imageNames, translations);
	}

	public void rewrite(int number, String latinName, List<String> imageNames, Map<LanguageCode, PlantText> translations) {
		this.number = number;
		this.latinName = latinName == null || latinName.isBlank() ? null : latinName.trim();
		this.imageNames.clear();
		this.imageNames.addAll(imageNames);
		this.translations.clear();
		this.translations.putAll(translations);
		updatedAt = Instant.now();
	}

	public UUID getId() {
		return id;
	}

	public int getNumber() {
		return number;
	}

	public String getLatinName() {
		return latinName;
	}

	public Instant getCreatedAt() {
		return createdAt;
	}

	public Instant getUpdatedAt() {
		return updatedAt;
	}

	public List<String> getImageNames() {
		return List.copyOf(imageNames);
	}

	public Map<LanguageCode, PlantText> getTranslations() {
		return new EnumMap<>(translations);
	}
}
