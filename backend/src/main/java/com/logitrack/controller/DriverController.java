package com.logitrack.controller;

import com.logitrack.model.Driver;
import com.logitrack.repository.DriverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drivers")
public class DriverController {

    @Autowired
    private DriverRepository driverRepository;

    @GetMapping
    public List<Driver> getAll() {
        return driverRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Driver> getById(@PathVariable Long id) {
        return driverRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Driver create(@RequestBody Driver driver) {
        return driverRepository.save(driver);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Driver> update(@PathVariable Long id, @RequestBody Driver updated) {
        return driverRepository.findById(id).map(d -> {
            d.setName(updated.getName());
            d.setLicenseNo(updated.getLicenseNo());
            d.setPhone(updated.getPhone());
            d.setEmail(updated.getEmail());
            d.setTripsCompleted(updated.getTripsCompleted());
            d.setRating(updated.getRating());
            d.setStatus(updated.getStatus());
            return ResponseEntity.ok(driverRepository.save(d));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!driverRepository.existsById(id)) return ResponseEntity.notFound().build();
        driverRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
