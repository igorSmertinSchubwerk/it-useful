package com.ituseful.backend.repository;

import com.ituseful.backend.domain.EnglishWord;
import com.ituseful.backend.dto.EnglishChapterResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface EnglishWordRepository extends JpaRepository<EnglishWord, UUID> {

	/** The entries by word, limited to a chapter unless it is null, and to the fresh ones when asked. */
	@Query("""
			select word from EnglishWord word
			where (:chapter is null or word.chapter = :chapter) and (:freshOnly = false or word.fresh = true)
			order by lower(word.word), word.id
			""")
	List<EnglishWord> findEntries(String chapter, boolean freshOnly);

	@Query("""
			select new com.ituseful.backend.dto.EnglishChapterResponse(word.chapter, count(word))
			from EnglishWord word group by word.chapter order by word.chapter
			""")
	List<EnglishChapterResponse> countByChapter();
}
