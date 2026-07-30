Project Documentation
Mini ERP & CRM System Documentation
Project Overview

The Mini ERP & CRM System is a full-stack web application developed to simplify business management operations. It integrates Enterprise Resource Planning (ERP) and Customer Relationship Management (CRM) functionalities into a single platform.

The application enables businesses to efficiently manage customers, employees, inventory, products, and sales while providing a modern dashboard for monitoring business activities.

Objectives
Digitize business operations
Improve customer relationship management
Maintain centralized records
Simplify inventory management
Track sales efficiently
Provide secure user authentication

Technology Stack
Frontend
React.js
Vite
React Router
Axios
Tailwind CSS
Backend
Node.js
Express.js
Prisma ORM
Database
PostgreSQL
Version Control
Git
GitHub
System Architecture
User

↓

React Frontend

↓

REST API

↓

Express Server

↓

Prisma ORM

↓

PostgreSQL Database
Modules
Authentication Module
User Login
Logout
Session Management
Secure Authentication
Customer Module
Add Customer
Update Customer
Delete Customer
View Customer Details
Employee Module
Employee Registration
Employee List
Employee Management
Product Module
Add Product
Update Product
Delete Product
Product Listing
Inventory Module
Stock Management
Inventory Updates
Quantity Tracking
Sales Module
Record Sales
View Sales History
Revenue Tracking
Dashboard

Displays:

Customers
Products
Employees
Inventory Status
Sales Summary
Database

The backend uses Prisma ORM for database interaction.

Main entities include:

Users
Customers
Employees
Products
Inventory
Sales
API Flow
Frontend

↓

HTTP Request

↓

Express Route

↓

Controller

↓

Prisma

↓

Database

↓

JSON Response

↓

Frontend
Folder Structure
mini-erp-crm

frontend/

src/

components/

pages/

services/

backend/

controllers/

routes/

middleware/

prisma/

server.js

README.md
Installation
Backend
cd backend
npm install
npx prisma migrate dev
npm start
Frontend
cd frontend
npm install
npm run dev
Future Scope
Invoice Generation
Role-Based Access Control
Payment Integration
Email Notifications
PDF Report Export
Cloud Deployment
Audit Logs
Advanced Dashboard Analytics
Challenges Faced
Integrating frontend with backend APIs.
Designing a scalable database schema using Prisma.
Managing authentication and API routing.
Organizing a modular full-stack project structure.
Preparing the application for cloud deployment.
Conclusion

The Mini ERP & CRM System provides an integrated platform for managing business operations efficiently. By combining ERP and CRM features into a single web application, it improves productivity, data management, and operational efficiency while offering a scalable architecture for future enhancements.
