package com.logitrack.repository;

import com.logitrack.model.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ShipmentRepository extends JpaRepository<Shipment, Long> {
    long countByStatus(String status);

    List<Shipment> findByStatus(String status);

    @Query("SELECT s.destination AS region, COUNT(s) AS count FROM Shipment s GROUP BY s.destination ORDER BY COUNT(s) DESC")
    List<Object[]> countGroupedByDestination();
}
