package com.logitrack.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardStatsDTO {
    private long activeVehicles;
    private double onTimeDeliveryPercent;
    private long pendingShipments;
    private long totalDrivers;
}
