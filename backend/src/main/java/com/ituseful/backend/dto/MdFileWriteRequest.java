package com.ituseful.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MdFileWriteRequest(
		@NotBlank @Size(max = 255) String name,
		@NotNull @Size(max = 300_000) String content
) {
}
