package com.ituseful.backend.service;

import com.ituseful.backend.domain.ArtPicture;
import com.ituseful.backend.domain.ArtPictureText;
import com.ituseful.backend.domain.LanguageCode;
import com.ituseful.backend.dto.ArtPictureDetailResponse;
import com.ituseful.backend.dto.ArtPictureListResponse;
import com.ituseful.backend.dto.ArtPictureWriteRequest;
import com.ituseful.backend.exception.ArtPictureNotFoundException;
import com.ituseful.backend.exception.ImageNotFoundException;
import com.ituseful.backend.repository.ArtPictureRepository;
import com.ituseful.backend.storage.UploadStorageService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class ArtPictureService {

	private final ArtPictureRepository artPictureRepository;
	private final UploadStorageService storageService;

	public ArtPictureService(ArtPictureRepository artPictureRepository, UploadStorageService storageService) {
		this.artPictureRepository = artPictureRepository;
		this.storageService = storageService;
	}

	@Transactional(readOnly = true)
	public List<ArtPictureListResponse> list() {
		return artPictureRepository.findAllWithTranslations().stream()
				.map(ArtPictureListResponse::of)
				.toList();
	}

	@Transactional(readOnly = true)
	public ArtPictureDetailResponse get(UUID id) {
		return ArtPictureDetailResponse.of(find(id));
	}

	@Transactional
	public ArtPictureDetailResponse create(ArtPictureWriteRequest request) {
		requireStoredImage(request.imageName());
		ArtPicture picture = new ArtPicture(request.year(), request.imageName(), texts(request));
		return ArtPictureDetailResponse.of(artPictureRepository.saveAndFlush(picture));
	}

	@Transactional
	public ArtPictureDetailResponse update(UUID id, ArtPictureWriteRequest request) {
		ArtPicture picture = find(id);
		requireStoredImage(request.imageName());
		picture.rewrite(request.year(), request.imageName(), texts(request));
		artPictureRepository.flush();
		return ArtPictureDetailResponse.of(picture);
	}

	@Transactional
	public void delete(UUID id) {
		artPictureRepository.delete(find(id));
	}

	private ArtPicture find(UUID id) {
		return artPictureRepository.findById(id).orElseThrow(() -> new ArtPictureNotFoundException(id));
	}

	// A picture without its image file would show a broken frame to every reader.
	private void requireStoredImage(String imageName) {
		if (!storageService.exists(imageName)) {
			throw new ImageNotFoundException(UUID.fromString(imageName.substring(0, 36)));
		}
	}

	private static Map<LanguageCode, ArtPictureText> texts(ArtPictureWriteRequest request) {
		var texts = new EnumMap<LanguageCode, ArtPictureText>(LanguageCode.class);
		request.translations().forEach(translation -> texts.put(
				translation.languageCode(),
				new ArtPictureText(
						translation.name(),
						translation.artist(),
						translation.info(),
						translation.museum(),
						translation.artistCountry()
				)
		));
		return texts;
	}
}
