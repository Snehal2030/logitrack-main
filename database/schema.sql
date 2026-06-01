-- ============================================================
-- LogiTrack - Smart Transport & Logistics Management System
-- PostgreSQL Database Schema (for Render deployment)
-- ============================================================

-- Drop tables if they exist (in correct order due to FK)
DROP TABLE IF EXISTS shipments;
DROP TABLE IF EXISTS delivery_performance;
DROP TABLE IF EXISTS vehicles;
DROP TABLE IF EXISTS drivers;

-- ------------------------------------------------------------
-- Table: drivers
-- ------------------------------------------------------------
CREATE TABLE drivers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    license_no VARCHAR(50) NOT NULL UNIQUE,
    phone VARCHAR(20),
    email VARCHAR(100),
    trips_completed INT DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT 0.0,
    status VARCHAR(20) DEFAULT 'Active' CHECK (status IN ('Active', 'On Leave', 'Inactive')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Table: vehicles
-- ------------------------------------------------------------
CREATE TABLE vehicles (
    id BIGSERIAL PRIMARY KEY,
    vehicle_number VARCHAR(20) NOT NULL UNIQUE,
    vehicle_type VARCHAR(50),
    capacity_tons DECIMAL(5,2),
    fuel_percentage INT DEFAULT 100,
    current_location VARCHAR(150),
    status VARCHAR(20) DEFAULT 'Idle' CHECK (status IN ('In Transit', 'Idle', 'Maintenance')),
    driver_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- Table: shipments
-- ------------------------------------------------------------
CREATE TABLE shipments (
    id BIGSERIAL PRIMARY KEY,
    shipment_code VARCHAR(30) NOT NULL UNIQUE,
    origin VARCHAR(150) NOT NULL,
    destination VARCHAR(150) NOT NULL,
    cargo_type VARCHAR(100),
    weight_kg DECIMAL(10,2),
    priority VARCHAR(20) DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High', 'Critical')),
    status VARCHAR(30) DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'In Transit', 'Out for Delivery', 'Delivered', 'Cancelled')),
    eta TIMESTAMP,
    vehicle_id BIGINT,
    driver_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL,
    FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- Table: delivery_performance
-- ------------------------------------------------------------
CREATE TABLE delivery_performance (
    id BIGSERIAL PRIMARY KEY,
    record_date DATE NOT NULL UNIQUE,
    on_time_deliveries INT DEFAULT 0,
    delayed_deliveries INT DEFAULT 0,
    total_deliveries INT DEFAULT 0,
    revenue_inr DECIMAL(12,2) DEFAULT 0.0
);

-- ============================================================
-- Sample seed data (Indian context)
-- ============================================================

-- Drivers
INSERT INTO drivers (name, license_no, phone, email, trips_completed, rating, status) VALUES
('Rajesh Kumar',    'MH1420180001234', '+91-9876543210', 'rajesh.k@logitrack.in',    248, 4.8, 'Active'),
('Priya Sharma',    'MH1420190005678', '+91-9876543211', 'priya.s@logitrack.in',     192, 4.6, 'Active'),
('Amit Patil',      'MH1220170009876', '+91-9876543212', 'amit.p@logitrack.in',      315, 4.9, 'Active'),
('Sneha Deshmukh',  'MH1520200001122', '+91-9876543213', 'sneha.d@logitrack.in',     156, 4.5, 'Active'),
('Vikram Singh',    'DL0820160003344', '+91-9876543214', 'vikram.s@logitrack.in',    402, 4.7, 'Active'),
('Anjali Joshi',    'MH1420210005566', '+91-9876543215', 'anjali.j@logitrack.in',     98, 4.4, 'On Leave'),
('Suresh Pawar',    'MH1620150007788', '+91-9876543216', 'suresh.p@logitrack.in',    521, 4.9, 'Active'),
('Neha Kulkarni',   'MH1420220009900', '+91-9876543217', 'neha.k@logitrack.in',       67, 4.3, 'Active'),
('Ramesh Yadav',    'UP3220180001212', '+91-9876543218', 'ramesh.y@logitrack.in',    287, 4.6, 'Active'),
('Kavita More',     'MH1420190003434', '+91-9876543219', 'kavita.m@logitrack.in',    134, 4.5, 'Active');

-- Vehicles
INSERT INTO vehicles (vehicle_number, vehicle_type, capacity_tons, fuel_percentage, current_location, status, driver_id) VALUES
('MH-12-AB-1234', 'Tata 407',           3.50, 78, 'Pune, Maharashtra',       'In Transit',  1),
('MH-14-CD-5678', 'Ashok Leyland Dost', 1.25, 45, 'Nashik, Maharashtra',     'In Transit',  2),
('MH-12-EF-9012', 'Tata Ace',           1.00, 92, 'Mumbai Depot',            'Idle',        3),
('MH-15-GH-3456', 'Eicher Pro 3015',   16.00, 33, 'Aurangabad, Maharashtra', 'In Transit',  4),
('DL-08-IJ-7890', 'Tata LPT 1613',     14.00, 67, 'Delhi NCR',               'In Transit',  5),
('MH-14-KL-2345', 'Mahindra Bolero',    1.50, 88, 'Shirdi, Maharashtra',     'Idle',        7),
('MH-16-MN-6789', 'Tata Prima 4940',   40.00, 12, 'Service Center, Pune',    'Maintenance', NULL),
('MH-12-OP-0123', 'Ashok Leyland Boss', 9.00, 71, 'Thane, Maharashtra',      'In Transit',  8),
('UP-32-QR-4567', 'Tata 1109',          6.00, 55, 'Lucknow, UP',             'Idle',        9);

-- Shipments
INSERT INTO shipments (shipment_code, origin, destination, cargo_type, weight_kg, priority, status, eta, vehicle_id, driver_id) VALUES
('SHP-2026-0001', 'Mumbai',     'Pune',        'Electronics',      1200.00, 'High',     'In Transit',       '2026-05-25 14:00:00', 1, 1),
('SHP-2026-0002', 'Nashik',     'Aurangabad',  'Pharmaceuticals',   850.00, 'Critical', 'In Transit',       '2026-05-24 18:30:00', 2, 2),
('SHP-2026-0003', 'Pune',       'Mumbai',      'Auto Parts',       2400.00, 'Medium',   'Scheduled',        '2026-05-26 10:00:00', NULL, NULL),
('SHP-2026-0004', 'Aurangabad', 'Delhi',       'Textiles',         5600.00, 'Medium',   'In Transit',       '2026-05-27 22:00:00', 4, 4),
('SHP-2026-0005', 'Delhi',      'Nashik',      'Industrial Goods', 8200.00, 'High',     'In Transit',       '2026-05-26 16:00:00', 5, 5),
('SHP-2026-0006', 'Shirdi',     'Pune',        'Food & Beverage',  1100.00, 'Low',      'Delivered',        '2026-05-23 12:00:00', 6, 7),
('SHP-2026-0007', 'Thane',      'Aurangabad',  'Chemicals',        3300.00, 'High',     'Out for Delivery', '2026-05-24 20:00:00', 8, 8),
('SHP-2026-0008', 'Mumbai',     'Lucknow',     'FMCG',             4400.00, 'Medium',   'Scheduled',        '2026-05-28 08:00:00', NULL, NULL),
('SHP-2026-0009', 'Pune',       'Nashik',      'Construction',     7700.00, 'Medium',   'Out for Delivery', '2026-05-24 19:00:00', 3, 3),
('SHP-2026-0010', 'Nashik',     'Mumbai',      'Agri Produce',     2100.00, 'Critical', 'Delivered',        '2026-05-22 15:00:00', 2, 2),
('SHP-2026-0011', 'Lucknow',    'Delhi',       'Machinery',        6300.00, 'High',     'Scheduled',        '2026-05-29 11:00:00', NULL, NULL),
('SHP-2026-0012', 'Mumbai',     'Aurangabad',  'Pharmaceuticals',   950.00, 'Critical', 'Delivered',        '2026-05-21 17:00:00', 1, 1);

-- Delivery performance (last 7 days)
INSERT INTO delivery_performance (record_date, on_time_deliveries, delayed_deliveries, total_deliveries, revenue_inr) VALUES
('2026-05-18', 42, 5, 47, 285000.00),
('2026-05-19', 38, 8, 46, 272000.00),
('2026-05-20', 51, 3, 54, 324000.00),
('2026-05-21', 47, 6, 53, 311000.00),
('2026-05-22', 55, 4, 59, 358000.00),
('2026-05-23', 49, 7, 56, 333000.00),
('2026-05-24', 44, 5, 49, 296000.00);

-- ============================================================
-- Done. Verify with:
--   SELECT COUNT(*) FROM drivers;
--   SELECT COUNT(*) FROM vehicles;
--   SELECT COUNT(*) FROM shipments;
-- ============================================================
