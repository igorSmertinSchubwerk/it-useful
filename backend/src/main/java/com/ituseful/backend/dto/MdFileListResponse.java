package com.ituseful.backend.dto;

import java.time.Instant;
import java.util.UUID;

public record MdFileListResponse(UUID id, String name, Instant updatedAt) {
}
