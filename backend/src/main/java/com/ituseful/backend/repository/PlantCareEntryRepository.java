package com.ituseful.backend.repository;

import com.ituseful.backend.domain.PlantCareEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface PlantCareEntryRepository extends JpaRepository<PlantCareEntry, UUID> {

	@Query("""
			select entry from PlantCareEntry entry join fetch entry.plant plant
			order by entry.dueOn, plant.number, entry.createdAt, entry.id
			""")
	List<PlantCareEntry> findAllInCalendarOrder();
}
