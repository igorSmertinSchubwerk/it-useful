package com.ituseful.backend.dto;

import java.time.LocalDate;

/** The day an entry was done, or {@code null} to mark it as not done again. */
public record PlantCareDoneRequest(LocalDate doneOn) {
}
