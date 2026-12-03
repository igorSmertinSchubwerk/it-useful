package com.ituseful.backend.dto;

import com.ituseful.backend.domain.PlantCareKind;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

/** A calendar entry made in the app, such as a watering logged on the day it happened. */
public record PlantCareEntryRequest(@NotNull PlantCareKind kind, @NotNull LocalDate dueOn, LocalDate doneOn) {
}
