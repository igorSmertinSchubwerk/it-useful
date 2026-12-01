package com.ituseful.backend.repository;

import com.ituseful.backend.domain.ArtPicture;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface ArtPictureRepository extends JpaRepository<ArtPicture, UUID> {

	@EntityGraph(attributePaths = "translations")
	@Query("select distinct picture from ArtPicture picture order by picture.createdAt, picture.id")
	List<ArtPicture> findAllWithTranslations();
}
