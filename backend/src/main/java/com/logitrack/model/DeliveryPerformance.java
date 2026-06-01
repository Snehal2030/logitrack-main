package com.logitrack.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "delivery_performance")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DeliveryPerformance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "record_date", nullable = false, unique = true)
    private LocalDate recordDate;

    @Column(name = "on_time_deliveries")
    private Integer onTimeDeliveries = 0;

    @Column(name = "delayed_deliveries")
    private Integer delayedDeliveries = 0;

    @Column(name = "total_deliveries")
    private Integer totalDeliveries = 0;

    @Column(name = "revenue_inr")
    private BigDecimal revenueInr = BigDecimal.ZERO;
}
