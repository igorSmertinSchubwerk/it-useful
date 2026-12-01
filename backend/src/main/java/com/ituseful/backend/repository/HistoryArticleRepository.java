package com.ituseful.backend.repository;

import com.ituseful.backend.domain.HistoryArticle;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface HistoryArticleRepository extends JpaRepository<HistoryArticle, UUID> {

	@EntityGraph(attributePaths = "translations")
	@Query("select distinct article from HistoryArticle article order by article.createdAt, article.id")
	List<HistoryArticle> findAllWithTranslations();
}
