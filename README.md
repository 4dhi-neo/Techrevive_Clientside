# TechRevive

Gadget Repair and Service Management System built as a beginner-friendly MERN project.

## Selected stack

- Frontend: React with Vite
- Backend: Node.js and Express
- Database: MongoDB with Mongoose
- Backend pattern: MVC (Models, Routes, Controllers)
- Authentication: JWT
- Local uploads: Multer, stored under `server/uploads`
- Online payment: Stripe

## First version roles

- `customer`: submits repair requests, approves estimates, tracks work, pays, views or prints bills, and leaves feedback.
- `serviceStaff`: handles assigned jobs, records inspections and parts/labour, and updates repair progress.
- `centreAdmin`: manages one service centre, its services and staff, appointments, assignments, estimates, bills, and payment records.
- `superAdmin`: manages platform users and service centres.

## Main repair flow

`Requested -> Accepted -> Inspected -> Estimate Sent -> Awaiting Customer Approval -> In Progress -> Ready for Pickup -> Completed`

A customer approval action is required before moving an estimate into repair work. Stripe payment status is recorded separately from repair status. The final bill can be rendered as a printable page and saved by the browser as PDF.

## Folder structure

```text
TechRevive/
  client/                 React application
    src/
      assets/
      components/
      context/
      hooks/
      pages/
      services/            Frontend API functions
  server/                 Express application
    config/                Database connection
    controllers/           Request handling and business logic
    middleware/            Authentication, roles, and upload handling
    models/                Mongoose schemas
    routes/                API endpoint definitions
    uploads/               Local development images
```

## Build order

1. Project setup and MongoDB connection.
2. User model, registration/login, JWT authentication, and role checks.
3. Centre and service management.
4. Customer repair request and appointment flow.
5. Staff assignment, inspection, estimate, and status updates.
6. Final bill and printable receipt.
7. Stripe checkout and verified payment status.
8. Dashboards, reviews, and polish.

## Architecture rule

Frontend pages call named functions from `client/src/services`. Those functions call the shared Axios client. Express routes apply the required middleware and call controller functions. Controllers validate the request, use Mongoose models, and return JSON responses. Role checks and ownership checks must be enforced on the server as well as reflected in the UI.
