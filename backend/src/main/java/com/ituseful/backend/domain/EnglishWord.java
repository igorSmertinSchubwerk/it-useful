package com.ituseful.backend.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

/** An English word or phrase with its Russian translation. It is fresh until it is marked as known. */
@Entity
@Table(name = "english_word")
public class EnglishWord {

	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private UUID id;

	// A letter from A to Z or PHRASES. It is stored, because "The Nile" belongs to N.
	@Column(nullable = false, length = 7)
	private String chapter;

	@Column(nullable = false, length = 255)
	private String word;

	@Column(length = 255)
	private String synonyms;

	@Column(length = 255)
	private String transcription;

	@Column(nullable = false, length = 1000)
	private String translation;

	@Column(nullable = false)
	private boolean fresh;

	@Column(name = "created_at", nullable = false, updatable = false)
	private Instant createdAt;

	@Column(name = "updated_at", nullable = false)
	private Instant updatedAt;

	protected EnglishWord() {
	}

	public EnglishWord(String chapter, String word, String synonyms, String transcription, String translation) {
		createdAt = Instant.now();
		fresh = true;
		rewrite(chapter, word, synonyms, transcription, translation);
	}

	public void rewrite(String chapter, String word, String synonyms, String transcription, String translation) {
		this.chapter = chapter;
		this.word = word.trim();
		this.synonyms = trimToNull(synonyms);
		this.transcription = trimToNull(transcription);
		this.translation = translation.trim();
		updatedAt = Instant.now();
	}

	public void markFresh(boolean fresh) {
		this.fresh = fresh;
		updatedAt = Instant.now();
	}

	public UUID getId() {
		return id;
	}

	public String getChapter() {
		return chapter;
	}

	public String getWord() {
		return word;
	}

	public String getSynonyms() {
		return synonyms;
	}

	public String getTranscription() {
		return transcription;
	}

	public String getTranslation() {
		return translation;
	}

	public boolean isFresh() {
		return fresh;
	}

	public Instant getUpdatedAt() {
		return updatedAt;
	}

	private static String trimToNull(String value) {
		return value == null || value.isBlank() ? null : value.trim();
	}
}
