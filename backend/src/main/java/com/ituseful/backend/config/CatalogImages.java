package com.ituseful.backend.config;

import com.ituseful.backend.storage.UploadStorageService;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.stereotype.Component;

import java.io.IOException;

/**
 * Supplies the images of the imported beers, art pictures and plants.
 * The entries arrive through database migrations, which cannot write files,
 * so every start copies the images that the upload store does not hold yet.
 */
@Component
public class CatalogImages implements ApplicationRunner {

	private final UploadStorageService storageService;
	private final ResourcePatternResolver resources;

	public CatalogImages(UploadStorageService storageService, ResourcePatternResolver resources) {
		this.storageService = storageService;
		this.resources = resources;
	}

	@Override
	public void run(ApplicationArguments args) throws IOException {
		for (String catalog : new String[] {"beer-catalog", "art-catalog", "plant-catalog"}) {
			for (Resource image : resources.getResources("classpath:" + catalog + "/images/*.jpg")) {
				storageService.restore(image.getFilename(), image);
			}
		}
	}
}
