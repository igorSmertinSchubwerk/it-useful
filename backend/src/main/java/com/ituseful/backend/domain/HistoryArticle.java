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
@Table(name = "history_article")
public class HistoryArticle {

	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private UUID id;

	@Column(name = "created_at", nullable = false, updatable = false)
	private Instant createdAt;

	@Column(name = "updated_at", nullable = false)
	private Instant updatedAt;

	@ElementCollection
	@CollectionTable(name = "history_article_translation", joinColumns = @JoinColumn(name = "article_id"))
	@MapKeyColumn(name = "language_code", length = 2)
	@MapKeyEnumerated(EnumType.STRING)
	private Map<LanguageCode, HistoryArticleText> translations = new EnumMap<>(LanguageCode.class);

	protected HistoryArticle() {
	}

	public HistoryArticle(Map<LanguageCode, HistoryArticleText> translations) {
		createdAt = Instant.now();
		rewrite(translations);
	}

	// A change of the texts alone does not mark the article itself as changed,
	// so the timestamp is set here and not in a lifecycle callback.
	public void rewrite(Map<LanguageCode, HistoryArticleText> translations) {
		this.translations.clear();
		this.translations.putAll(translations);
		updatedAt = Instant.now();
	}

	public UUID getId() {
		return id;
	}

	public Instant getCreatedAt() {
		return createdAt;
	}

	public Instant getUpdatedAt() {
		return updatedAt;
	}

	public Map<LanguageCode, HistoryArticleText> getTranslations() {
		return new EnumMap<>(translations);
	}
}
