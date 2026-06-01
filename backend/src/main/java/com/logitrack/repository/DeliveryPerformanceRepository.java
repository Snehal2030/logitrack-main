package com.logitrack.repository;

import com.logitrack.model.DeliveryPerformance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeliveryPerformanceRepository extends JpaRepository<DeliveryPerformance, Long> {
    List<DeliveryPerformance> findAllByOrderByRecordDateAsc();
}
