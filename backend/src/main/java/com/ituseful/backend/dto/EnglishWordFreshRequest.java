package com.ituseful.backend.dto;

import jakarta.validation.constraints.NotNull;

public record EnglishWordFreshRequest(@NotNull Boolean fresh) {
}
