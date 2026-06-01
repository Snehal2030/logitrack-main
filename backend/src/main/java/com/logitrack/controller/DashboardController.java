package com.logitrack.controller;

import com.logitrack.dto.DashboardStatsDTO;
import com.logitrack.model.DeliveryPerformance;
import com.logitrack.repository.DeliveryPerformanceRepository;
import com.logitrack.repository.DriverRepository;
import com.logitrack.repository.ShipmentRepository;
import com.logitrack.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired private VehicleRepository vehicleRepository;
    @Autowired private DriverRepository driverRepository;
    @Autowired private ShipmentRepository shipmentRepository;
    @Autowired private DeliveryPerformanceRepository performanceRepository;

    @GetMapping("/stats")
    public DashboardStatsDTO stats() {
        long activeVehicles = vehicleRepository.countByStatus("In Transit") +
                              vehicleRepository.countByStatus("Idle");
        long pendingShipments = shipmentRepository.countByStatus("Scheduled") +
                                shipmentRepository.countByStatus("In Transit") +
                                shipmentRepository.countByStatus("Out for Delivery");
        long totalDrivers = driverRepository.count();

        // Calculate on-time % from last 7 days of performance data
        List<DeliveryPerformance> perf = performanceRepository.findAllByOrderByRecordDateAsc();
        long totalOnTime = perf.stream().mapToLong(p -> p.getOnTimeDeliveries()).sum();
        long totalAll = perf.stream().mapToLong(p -> p.getTotalDeliveries()).sum();
        double onTimePercent = totalAll == 0 ? 0.0 : Math.round((totalOnTime * 1000.0) / totalAll) / 10.0;

        return DashboardStatsDTO.builder()
                .activeVehicles(activeVehicles)
                .onTimeDeliveryPercent(onTimePercent)
                .pendingShipments(pendingShipments)
                .totalDrivers(totalDrivers)
                .build();
    }

    @GetMapping("/performance")
    public List<DeliveryPerformance> performance() {
        return performanceRepository.findAllByOrderByRecordDateAsc();
    }
}
