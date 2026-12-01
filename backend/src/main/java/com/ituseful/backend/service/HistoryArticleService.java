package com.ituseful.backend.service;

import com.ituseful.backend.domain.HistoryArticle;
import com.ituseful.backend.domain.HistoryArticleText;
import com.ituseful.backend.domain.LanguageCode;
import com.ituseful.backend.dto.HistoryArticleDetailResponse;
import com.ituseful.backend.dto.HistoryArticleListResponse;
import com.ituseful.backend.dto.HistoryArticleWriteRequest;
import com.ituseful.backend.exception.HistoryArticleNotFoundException;
import com.ituseful.backend.repository.HistoryArticleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class HistoryArticleService {

	private final HistoryArticleRepository historyArticleRepository;

	public HistoryArticleService(HistoryArticleRepository historyArticleRepository) {
		this.historyArticleRepository = historyArticleRepository;
	}

	@Transactional(readOnly = true)
	public List<HistoryArticleListResponse> list() {
		return historyArticleRepository.findAllWithTranslations().stream()
				.map(HistoryArticleListResponse::of)
				.toList();
	}

	@Transactional(readOnly = true)
	public HistoryArticleDetailResponse get(UUID id) {
		return HistoryArticleDetailResponse.of(find(id));
	}

	@Transactional
	public HistoryArticleDetailResponse create(HistoryArticleWriteRequest request) {
		HistoryArticle article = new HistoryArticle(texts(request));
		return HistoryArticleDetailResponse.of(historyArticleRepository.saveAndFlush(article));
	}

	@Transactional
	public HistoryArticleDetailResponse update(UUID id, HistoryArticleWriteRequest request) {
		HistoryArticle article = find(id);
		article.rewrite(texts(request));
		historyArticleRepository.flush();
		return HistoryArticleDetailResponse.of(article);
	}

	@Transactional
	public void delete(UUID id) {
		historyArticleRepository.delete(find(id));
	}

	private HistoryArticle find(UUID id) {
		return historyArticleRepository.findById(id).orElseThrow(() -> new HistoryArticleNotFoundException(id));
	}

	private static Map<LanguageCode, HistoryArticleText> texts(HistoryArticleWriteRequest request) {
		var texts = new EnumMap<LanguageCode, HistoryArticleText>(LanguageCode.class);
		request.translations().forEach(translation -> texts.put(
				translation.languageCode(),
				new HistoryArticleText(translation.title(), translation.info(), translation.description())
		));
		return texts;
	}
}
