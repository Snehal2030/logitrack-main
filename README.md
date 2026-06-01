# LogiTrack — Smart Transport & Logistics Management System

A full-stack web application for manufacturing companies to manage vehicles, drivers, shipments, and delivery performance — built with **React + Vite + Tailwind** on the frontend and **Spring Boot + JPA + MySQL** on the backend.

---

## Project Structure

```
logitrack/
├── backend/          Spring Boot REST API (Java 17, Maven)
├── frontend/         React + Vite dashboard
└── database/
    └── schema.sql    MySQL schema + seed data
```

---

## Prerequisites

Install these before running the project:

| Tool      | Version              | Notes                                              |
| --------- | -------------------- | -------------------------------------------------- |
| Java JDK  | 17 or higher         | `java -version`                                    |
| Maven     | 3.8+                 | Bundled with most Spring Boot IDEs (IntelliJ/STS) |
| Node.js   | 18+                  | `node -v`                                          |
| MySQL     | 8.0+                 | MySQL Workbench recommended                        |

---

## Step 1 — Set Up the Database (MySQL)

The database name is **`logitrack_db`**. You do **NOT** need to create it manually — `schema.sql` does it for you.

**Option A — MySQL Workbench:**
1. Open MySQL Workbench, connect to your local MySQL server (usually `root@localhost:3306`).
2. Open the file `database/schema.sql`.
3. Click the lightning-bolt **Execute** button (or press `Ctrl+Shift+Enter`).
4. Refresh the schema panel — you should see `logitrack_db` with 4 tables: `drivers`, `vehicles`, `shipments`, `delivery_performance`.

**Option B — Command line:**
```bash
mysql -u root -p < database/schema.sql
```

**Verify the data loaded:**
```sql
USE logitrack_db;
SELECT COUNT(*) FROM drivers;     -- should return 10
SELECT COUNT(*) FROM vehicles;    -- should return 9
SELECT COUNT(*) FROM shipments;   -- should return 12
```

---

## Step 2 — Configure Backend Database Credentials

Open `backend/src/main/resources/application.properties` and update the username/password to match your MySQL setup:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/logitrack_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=root        # <-- change this to your MySQL password
```

---

## Step 3 — Run the Backend

```bash
cd backend
mvn spring-boot:run
```

The API starts on **`http://localhost:8080`**.

Quick test in your browser or terminal:
```bash
curl http://localhost:8080/api/dashboard/stats
curl http://localhost:8080/api/drivers
curl http://localhost:8080/api/vehicles
curl http://localhost:8080/api/shipments
```

---

## Step 4 — Run the Frontend

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
npm run dev
```

The app opens automatically at **`http://localhost:5173`**.

---

## API Endpoints (for reference)

| Method | Endpoint                              | Purpose                            |
| ------ | ------------------------------------- | ---------------------------------- |
| GET    | `/api/dashboard/stats`                | KPIs for dashboard cards           |
| GET    | `/api/dashboard/performance`          | Last 7 days of delivery data       |
| GET    | `/api/drivers`                        | List all drivers                   |
| POST   | `/api/drivers`                        | Create driver                      |
| PUT    | `/api/drivers/{id}`                   | Update driver                      |
| DELETE | `/api/drivers/{id}`                   | Delete driver                      |
| GET    | `/api/vehicles`                       | List all vehicles                  |
| GET    | `/api/vehicles/status-distribution`   | For analytics pie chart            |
| GET    | `/api/shipments`                      | List all shipments                 |
| GET    | `/api/shipments/by-status/{status}`   | Filter by status                   |
| PATCH  | `/api/shipments/{id}/status`          | Move card between kanban columns   |
| GET    | `/api/shipments/by-region`            | For analytics bar chart            |

---

## Database Schema Summary

**`drivers`** — id, name, license_no, phone, email, trips_completed, rating, status

**`vehicles`** — id, vehicle_number, vehicle_type, capacity_tons, fuel_percentage, current_location, status, driver_id (FK)

**`shipments`** — id, shipment_code, origin, destination, cargo_type, weight_kg, priority, status, eta, vehicle_id (FK), driver_id (FK)

**`delivery_performance`** — id, record_date, on_time_deliveries, delayed_deliveries, total_deliveries, revenue_inr

Relationships:
- One driver → many vehicles (driver assigned to vehicle)
- One vehicle → many shipments
- One driver → many shipments

---

## Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, Recharts, Lucide React Icons, Axios
**Backend:** Spring Boot 3.2, Spring Data JPA, Hibernate, MySQL Connector/J, Lombok
**Database:** MySQL 8

---

## Troubleshooting

**"Could not reach backend" error in the dashboard:**
Make sure the Spring Boot app is running on port 8080. Check the terminal where you ran `mvn spring-boot:run`.

**"Access denied for user 'root'@'localhost'":**
Wrong MySQL password in `application.properties`. Update it and restart the backend.

**"Port 8080 already in use":**
Change `server.port=8080` in `application.properties` to something else (e.g. `8081`), and update `API_BASE` in `frontend/src/services/api.js` to match.

**"Port 5173 already in use":**
Vite will automatically prompt to use a different port. Accept it.

**Lombok errors in IntelliJ:**
Install the Lombok plugin from the IDE marketplace and enable annotation processing under Settings → Build, Execution, Deployment → Compiler → Annotation Processors.

---

## Author

Built by **Atharva Keval** — engineering project demonstrating full-stack development with industry-standard technologies for logistics/manufacturing domain.
