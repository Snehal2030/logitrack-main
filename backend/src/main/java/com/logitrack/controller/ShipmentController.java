package com.logitrack.controller;

import com.logitrack.model.Shipment;
import com.logitrack.repository.ShipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {

    @Autowired
    private ShipmentRepository shipmentRepository;

    @GetMapping
    public List<Shipment> getAll() {
        return shipmentRepository.findAll();
    }

    @GetMapping("/by-status/{status}")
    public List<Shipment> getByStatus(@PathVariable String status) {
        return shipmentRepository.findByStatus(status);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Shipment> getById(@PathVariable Long id) {
        return shipmentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Shipment create(@RequestBody Shipment shipment) {
        return shipmentRepository.save(shipment);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Shipment> update(@PathVariable Long id, @RequestBody Shipment updated) {
        return shipmentRepository.findById(id).map(s -> {
            s.setShipmentCode(updated.getShipmentCode());
            s.setOrigin(updated.getOrigin());
            s.setDestination(updated.getDestination());
            s.setCargoType(updated.getCargoType());
            s.setWeightKg(updated.getWeightKg());
            s.setPriority(updated.getPriority());
            s.setStatus(updated.getStatus());
            s.setEta(updated.getEta());
            s.setVehicle(updated.getVehicle());
            s.setDriver(updated.getDriver());
            return ResponseEntity.ok(shipmentRepository.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Shipment> updateStatus(@PathVariable Long id, @RequestBody StatusUpdate body) {
        return shipmentRepository.findById(id).map(s -> {
            s.setStatus(body.status());
            return ResponseEntity.ok(shipmentRepository.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!shipmentRepository.existsById(id)) return ResponseEntity.notFound().build();
        shipmentRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/by-region")
    public List<Object[]> deliveriesByRegion() {
        return shipmentRepository.countGroupedByDestination();
    }

    public record StatusUpdate(String status) {}
}
