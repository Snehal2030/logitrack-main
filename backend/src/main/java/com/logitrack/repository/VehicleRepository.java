package com.logitrack.repository;

import com.logitrack.model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    long countByStatus(String status);

    @Query("SELECT v.status AS status, COUNT(v) AS count FROM Vehicle v GROUP BY v.status")
    List<Object[]> countGroupedByStatus();
}
