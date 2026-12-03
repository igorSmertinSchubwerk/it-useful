package com.ituseful.backend.domain;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapKeyColumn;
import jakarta.persistence.MapKeyEnumerated;
import jakarta.persistence.Table;
import org.hibernate.annotations.BatchSize;

import java.time.Instant;
import java.time.LocalDate;
import java.util.EnumMap;
import java.util.Map;
import java.util.UUID;

/** One date in a plant's care calendar. It counts as done once it has a {@code doneOn} date. */
@Entity
@Table(name = "plant_care_entry")
public class PlantCareEntry {

	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private UUID id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "plant_id", nullable = false, updatable = false)
	private Plant plant;

	@Column(name = "due_on", nullable = false, updatable = false)
	private LocalDate dueOn;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20, updatable = false)
	private PlantCareKind kind;

	@Column(name = "done_on")
	private LocalDate doneOn;

	@Column(name = "created_at", nullable = false, updatable = false)
	private Instant createdAt;

	// The calendar reads every entry at once, so the texts load in batches.
	@ElementCollection
	@BatchSize(size = 100)
	@CollectionTable(name = "plant_care_entry_translation", joinColumns = @JoinColumn(name = "entry_id"))
	@MapKeyColumn(name = "language_code", length = 2)
	@MapKeyEnumerated(EnumType.STRING)
	private Map<LanguageCode, PlantCareText> texts = new EnumMap<>(LanguageCode.class);

	protected PlantCareEntry() {
	}

	public PlantCareEntry(Plant plant, LocalDate dueOn, PlantCareKind kind, LocalDate doneOn) {
		this.plant = plant;
		this.dueOn = dueOn;
		this.kind = kind;
		this.doneOn = doneOn;
		createdAt = Instant.now();
	}

	public void markDone(LocalDate doneOn) {
		this.doneOn = doneOn;
	}

	public UUID getId() {
		return id;
	}

	public Plant getPlant() {
		return plant;
	}

	public LocalDate getDueOn() {
		return dueOn;
	}

	public PlantCareKind getKind() {
		return kind;
	}

	public LocalDate getDoneOn() {
		return doneOn;
	}

	public Map<LanguageCode, PlantCareText> getTexts() {
		// EnumMap's copy constructor refuses an empty map of another type, which a logged watering has.
		var copy = new EnumMap<LanguageCode, PlantCareText>(LanguageCode.class);
		copy.putAll(texts);
		return copy;
	}
}
