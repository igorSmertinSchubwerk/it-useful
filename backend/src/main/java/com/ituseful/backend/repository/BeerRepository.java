package com.ituseful.backend.repository;

import com.ituseful.backend.domain.Beer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface BeerRepository extends JpaRepository<Beer, UUID> {

	@Query("select beer from Beer beer order by beer.createdAt, beer.id")
	List<Beer> findAllInCreationOrder();
}
