package com.ituseful.backend.repository;

import com.ituseful.backend.domain.Plant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PlantRepository extends JpaRepository<Plant, UUID> {

	@Query("select plant from Plant plant order by plant.number")
	List<Plant> findAllByNumber();

	Optional<Plant> findByNumber(int number);
}
