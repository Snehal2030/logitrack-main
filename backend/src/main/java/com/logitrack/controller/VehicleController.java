package com.logitrack.controller;

import com.logitrack.model.Vehicle;
import com.logitrack.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    @Autowired
    private VehicleRepository vehicleRepository;

    @GetMapping
    public List<Vehicle> getAll() {
        return vehicleRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Vehicle> getById(@PathVariable Long id) {
        return vehicleRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Vehicle create(@RequestBody Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vehicle> update(@PathVariable Long id, @RequestBody Vehicle updated) {
        return vehicleRepository.findById(id).map(v -> {
            v.setVehicleNumber(updated.getVehicleNumber());
            v.setVehicleType(updated.getVehicleType());
            v.setCapacityTons(updated.getCapacityTons());
            v.setFuelPercentage(updated.getFuelPercentage());
            v.setCurrentLocation(updated.getCurrentLocation());
            v.setStatus(updated.getStatus());
            v.setDriver(updated.getDriver());
            return ResponseEntity.ok(vehicleRepository.save(v));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!vehicleRepository.existsById(id)) return ResponseEntity.notFound().build();
        vehicleRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/status-distribution")
    public List<Object[]> statusDistribution() {
        return vehicleRepository.countGroupedByStatus();
    }
}
