# IPO Admin Dashboard & REST API

A full-stack web application for managing Initial Public Offering (IPO) data, company master records, and regulatory documents through a secure admin dashboard.

This project was developed as part of an internship and demonstrates real-world full-stack development using Django REST Framework and React.

---

## Tech Stack

### Backend
- Django
- Django REST Framework
- JWT Authentication
- SQLite (development)
- django-cors-headers
- WhiteNoise

### Frontend
- React.js
- Axios
- HTML, CSS, JavaScript

---

## Features

- Secure authentication using JWT
- Role-based access control (Admin)
- CRUD operations for IPO records
- Company master data management
- Upload and manage IPO documents (RHP / DRHP PDFs)
- Pagination, search, and filtering
- RESTful API architecture
- Clean separation of frontend and backend

---

## Project Structure

ipo-admin-dashboard/
├── backend/
│ ├── ipo_project/
│ ├── ipo_app/
│ ├── manage.py
│ ├── requirements.txt
│ └── .env.example
│
├── ipo-frontend/
│ ├── src/
│ ├── public/
│ ├── package.json
│ └── package-lock.json
│
├── .gitignore
└── README.md


---

## Setup Instructions

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
Backend runs at:

http://localhost:8000
Frontend Setup
cd ipo-frontend
npm install
npm start
Frontend runs at:

http://localhost:3000
API Endpoints (Sample)
POST /api/token/ – Obtain JWT token

POST /api/token/refresh/ – Refresh JWT token

GET /api/ipo/ – List IPO records

POST /api/ipo/ – Create IPO (Admin only)

Notes
Database files and environment secrets are intentionally excluded

.env.example files are provided for reference

This project is intended for learning and demonstration purposes

LOGIN PAGE: <img width="1730" height="927" alt="image" src="https://github.com/user-attachments/assets/5a869557-e941-47e4-b3f7-67c7b63c5212" />

IPO LIST PAGE: <img width="1786" height="921" alt="image" src="https://github.com/user-attachments/assets/50bd6b8d-9f28-4498-b827-87e15f2f1823" />

ADMIN DASHBOARD PAGE:<img width="1859" height="951" alt="image" src="https://github.com/user-attachments/assets/1ac33435-59ac-4ea5-bd12-929f32a49e7d" />



Author
Ankit Raj
B.Tech Computer Science Engineering

