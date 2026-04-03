# Finance Data Processing Backend

## Tech Stack
Node.js, Express.js, MongoDB, JWT

## Features
- User authentication (JWT)
- Role-based access control (Admin, Analyst, Viewer)
- Financial records CRUD
- Filtering records
- Dashboard APIs (summary, category totals, recent)

## Role Access
Admin:
- Full access (create, update, delete)

Analyst:
- Read + dashboard access

Viewer:
- Read only

## API Endpoints

Auth:
- POST /api/auth/register
- POST /api/auth/login

Records:
- POST /api/records
- GET /api/records
- PUT /api/records/:id
- DELETE /api/records/:id

Dashboard:
- GET /api/dashboard/summary
- GET /api/dashboard/category
- GET /api/dashboard/recent

## Sample Request

POST /api/records

{
  "amount": 5000,
  "type": "income",
  "category": "salary"
}

## Setup

npm install
npm run dev

## Assumptions
- Role stored in JWT
- Each user accesses their own records
- Tested using Postman