package com.ituseful.backend.service;

import com.ituseful.backend.domain.Beer;
import com.ituseful.backend.domain.BeerFacts;
import com.ituseful.backend.domain.BeerText;
import com.ituseful.backend.domain.LanguageCode;
import com.ituseful.backend.dto.BeerDetailResponse;
import com.ituseful.backend.dto.BeerListResponse;
import com.ituseful.backend.dto.BeerWriteRequest;
import com.ituseful.backend.exception.BeerNotFoundException;
import com.ituseful.backend.exception.ImageNotFoundException;
import com.ituseful.backend.repository.BeerRepository;
import com.ituseful.backend.storage.UploadStorageService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class BeerService {

	private final BeerRepository beerRepository;
	private final UploadStorageService storageService;

	public BeerService(BeerRepository beerRepository, UploadStorageService storageService) {
		this.beerRepository = beerRepository;
		this.storageService = storageService;
	}

	@Transactional(readOnly = true)
	public List<BeerListResponse> list() {
		return beerRepository.findAllInCreationOrder().stream()
				.map(BeerListResponse::of)
				.toList();
	}

	@Transactional(readOnly = true)
	public BeerDetailResponse get(UUID id) {
		return BeerDetailResponse.of(find(id));
	}

	@Transactional
	public BeerDetailResponse create(BeerWriteRequest request) {
		requireStoredImages(request.imageNames());
		Beer beer = new Beer(facts(request), request.imageNames(), texts(request));
		return BeerDetailResponse.of(beerRepository.saveAndFlush(beer));
	}

	@Transactional
	public BeerDetailResponse update(UUID id, BeerWriteRequest request) {
		Beer beer = find(id);
		requireStoredImages(request.imageNames());
		beer.rewrite(facts(request), request.imageNames(), texts(request));
		beerRepository.flush();
		return BeerDetailResponse.of(beer);
	}

	@Transactional
	public void delete(UUID id) {
		beerRepository.delete(find(id));
	}

	private Beer find(UUID id) {
		return beerRepository.findById(id).orElseThrow(() -> new BeerNotFoundException(id));
	}

	// A beer whose image file is missing would show a broken frame to every reader.
	private void requireStoredImages(List<String> imageNames) {
		imageNames.stream()
				.filter(name -> !storageService.exists(name))
				.findFirst()
				.ifPresent(name -> {
					throw new ImageNotFoundException(UUID.fromString(name.substring(0, 36)));
				});
	}

	private static BeerFacts facts(BeerWriteRequest request) {
		return new BeerFacts(request.brand(), request.strength(), request.sugarFree(), request.rating());
	}

	private static Map<LanguageCode, BeerText> texts(BeerWriteRequest request) {
		var texts = new EnumMap<LanguageCode, BeerText>(LanguageCode.class);
		request.translations().forEach(translation -> texts.put(
				translation.languageCode(),
				new BeerText(
						translation.name(),
						translation.sort(),
						translation.kind(),
						translation.origin(),
						translation.brewed()
				)
		));
		return texts;
	}
}
