package com.ituseful.backend.domain;

import java.math.BigDecimal;

/** The values of a beer that read the same in every language. */
public record BeerFacts(String brand, BigDecimal strength, boolean sugarFree, BigDecimal rating) {
}
