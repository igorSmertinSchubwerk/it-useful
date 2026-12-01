package com.ituseful.backend.config;

import com.ituseful.backend.storage.UploadStorageService;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.stereotype.Component;

import java.io.IOException;

/**
 * Supplies the photos of the imported beers.
 * The beers arrive through a database migration, which cannot write files,
 * so every start copies the photos that the upload store does not hold yet.
 */
@Component
public class BeerCatalogImages implements ApplicationRunner {

	private final UploadStorageService storageService;
	private final ResourcePatternResolver resources;

	public BeerCatalogImages(UploadStorageService storageService, ResourcePatternResolver resources) {
		this.storageService = storageService;
		this.resources = resources;
	}

	@Override
	public void run(ApplicationArguments args) throws IOException {
		for (Resource photo : resources.getResources("classpath:beer-catalog/images/*.jpg")) {
			storageService.restore(photo.getFilename(), photo);
		}
	}
}
