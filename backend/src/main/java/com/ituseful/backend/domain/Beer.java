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

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Entity
@Table(name = "beer")
public class Beer {

	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private UUID id;

	@Column(nullable = false, length = 100)
	private String brand;

	@Column(nullable = false, precision = 4, scale = 1)
	private BigDecimal strength;

	@Column(name = "sugar_free", nullable = false)
	private boolean sugarFree;

	@Column(nullable = false, precision = 3, scale = 1)
	private BigDecimal rating;

	@Column(name = "created_at", nullable = false, updatable = false)
	private Instant createdAt;

	@Column(name = "updated_at", nullable = false)
	private Instant updatedAt;

	// The first image is the cover shown on the beer's card.
	@ElementCollection
	@CollectionTable(name = "beer_image", joinColumns = @JoinColumn(name = "beer_id"))
	@OrderColumn(name = "position")
	@Column(name = "image_name", nullable = false, length = 100)
	private List<String> imageNames = new ArrayList<>();

	@ElementCollection
	@CollectionTable(name = "beer_translation", joinColumns = @JoinColumn(name = "beer_id"))
	@MapKeyColumn(name = "language_code", length = 2)
	@MapKeyEnumerated(EnumType.STRING)
	private Map<LanguageCode, BeerText> translations = new EnumMap<>(LanguageCode.class);

	protected Beer() {
	}

	public Beer(BeerFacts facts, List<String> imageNames, Map<LanguageCode, BeerText> translations) {
		createdAt = Instant.now();
		rewrite(facts, imageNames, translations);
	}

	public void rewrite(BeerFacts facts, List<String> imageNames, Map<LanguageCode, BeerText> translations) {
		this.brand = Element.requireText(facts.brand(), "brand");
		this.strength = facts.strength();
		this.sugarFree = facts.sugarFree();
		this.rating = facts.rating();
		this.imageNames.clear();
		this.imageNames.addAll(imageNames);
		this.translations.clear();
		this.translations.putAll(translations);
		updatedAt = Instant.now();
	}

	public UUID getId() {
		return id;
	}

	public String getBrand() {
		return brand;
	}

	public BigDecimal getStrength() {
		return strength;
	}

	public boolean isSugarFree() {
		return sugarFree;
	}

	public BigDecimal getRating() {
		return rating;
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

	public Map<LanguageCode, BeerText> getTranslations() {
		return new EnumMap<>(translations);
	}
}
