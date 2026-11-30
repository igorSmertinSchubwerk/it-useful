package com.ituseful.backend.repository;

import com.ituseful.backend.domain.MdFile;
import com.ituseful.backend.dto.MdFileListResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface MdFileRepository extends JpaRepository<MdFile, UUID> {

	// The list leaves the content out, so a long catalogue stays a small response.
	@Query("""
			select new com.ituseful.backend.dto.MdFileListResponse(file.id, file.name, file.updatedAt)
			from MdFile file
			order by lower(file.name), file.id
			""")
	List<MdFileListResponse> findSummaries();
}
