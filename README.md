# Mini ERP & CRM System

A full-stack Mini ERP & CRM web application developed to streamline business operations such as customer management, employee management, product management, sales tracking, and inventory management.

## Features

- User Authentication
- Customer Management
- Employee Management
- Product Management
- Inventory Management
- Sales Management
- Dashboard Analytics
- Responsive User Interface
- Secure REST APIs

## Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- Prisma ORM
- REST API

### Database
- PostgreSQL (Prisma)

## Project Structure

```
mini-erp-crm/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── prisma/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/mini-erp-crm.git
cd mini-erp-crm
```

---

### Backend Setup

```bash
cd backend
npm install
```

Configure environment variables:

```
DATABASE_URL=
JWT_SECRET=
PORT=5000
```

Run Prisma Migration

```bash
npx prisma migrate dev
```

Start Backend

```bash
npm start
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

Backend runs on

```
http://localhost:5000
```

---

## API Modules

- Authentication
- Users
- Customers
- Employees
- Products
- Inventory
- Sales

---

## Future Enhancements

- Role Based Access Control
- Email Notifications
- Reports & Analytics
- Invoice Generation
- Cloud Deployment
- Mobile Responsive Dashboard

---

## Author

Shristi Shreya

B.Tech CSE (2022–2026)
