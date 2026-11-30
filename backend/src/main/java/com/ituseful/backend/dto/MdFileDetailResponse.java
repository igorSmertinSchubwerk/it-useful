package com.ituseful.backend.dto;

import com.ituseful.backend.domain.MdFile;

import java.time.Instant;
import java.util.UUID;

public record MdFileDetailResponse(UUID id, String name, String content, Instant createdAt, Instant updatedAt) {

	public static MdFileDetailResponse of(MdFile file) {
		return new MdFileDetailResponse(
				file.getId(),
				file.getName(),
				file.getContent(),
				file.getCreatedAt(),
				file.getUpdatedAt()
		);
	}
}
