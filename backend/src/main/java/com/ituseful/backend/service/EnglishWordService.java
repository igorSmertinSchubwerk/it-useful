package com.ituseful.backend.service;

import com.ituseful.backend.domain.EnglishWord;
import com.ituseful.backend.dto.EnglishChapterResponse;
import com.ituseful.backend.dto.EnglishWordRequest;
import com.ituseful.backend.dto.EnglishWordResponse;
import com.ituseful.backend.exception.EnglishWordNotFoundException;
import com.ituseful.backend.repository.EnglishWordRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class EnglishWordService {

	private final EnglishWordRepository wordRepository;

	public EnglishWordService(EnglishWordRepository wordRepository) {
		this.wordRepository = wordRepository;
	}

	@Transactional(readOnly = true)
	public List<EnglishChapterResponse> chapters() {
		return wordRepository.countByChapter();
	}

	@Transactional(readOnly = true)
	public List<EnglishWordResponse> list(String chapter, boolean freshOnly) {
		return wordRepository.findEntries(chapter, freshOnly).stream()
				.map(EnglishWordResponse::of)
				.toList();
	}

	@Transactional
	public EnglishWordResponse create(EnglishWordRequest request) {
		var word = new EnglishWord(request.chapter(), request.word(), request.synonyms(), request.transcription(), request.translation());
		return EnglishWordResponse.of(wordRepository.saveAndFlush(word));
	}

	@Transactional
	public EnglishWordResponse update(UUID id, EnglishWordRequest request) {
		EnglishWord word = find(id);
		word.rewrite(request.chapter(), request.word(), request.synonyms(), request.transcription(), request.translation());
		wordRepository.flush();
		return EnglishWordResponse.of(word);
	}

	@Transactional
	public EnglishWordResponse markFresh(UUID id, boolean fresh) {
		EnglishWord word = find(id);
		word.markFresh(fresh);
		wordRepository.flush();
		return EnglishWordResponse.of(word);
	}

	@Transactional
	public void delete(UUID id) {
		wordRepository.delete(find(id));
	}

	private EnglishWord find(UUID id) {
		return wordRepository.findById(id).orElseThrow(() -> new EnglishWordNotFoundException(id));
	}
}
