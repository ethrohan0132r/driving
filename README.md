# Driving School Website

A complete, modern driving school website with enrollment management system built with React, FastAPI, and MongoDB.

## Features

### Frontend (React)
- **Bilingual Support**: Full Bengali and English language support
- **Modern Design**: Responsive design with Tailwind CSS
- **Sections**:
  - Hero section with stunning background
  - Features showcase (BRTA approved, expert instructors, modern vehicles, flexible timing)
  - Course listings (Private Car, Motorcycle, Professional Driver courses)
  - Enrollment form with validation
  - Contact form
  - Image gallery
  - Admin panel

### Backend (FastAPI)
- RESTful API endpoints
- MongoDB integration
- Data models for enrollments and contacts
- CORS configured for frontend communication

### Admin Panel
- View all enrollments
- View all contact messages
- Real-time statistics
- Bilingual interface

## Tech Stack

- **Frontend**: React 19, React Router, Tailwind CSS, Lucide Icons, Axios
- **Backend**: FastAPI, Motor (async MongoDB driver), Pydantic
- **Database**: MongoDB
- **Server**: Uvicorn, Supervisor

## API Endpoints

### Enrollments
- `POST /api/enrollments` - Create new enrollment
- `GET /api/enrollments` - Get all enrollments

### Contacts
- `POST /api/contacts` - Submit contact form
- `GET /api/contacts` - Get all contact messages

## Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 14+
- MongoDB

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
# Set up .env file with MONGO_URL and DB_NAME
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

### Frontend Setup
```bash
cd frontend
yarn install
# Set up .env file with REACT_APP_BACKEND_URL
yarn start
```

## Environment Variables

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=driving_school
CORS_ORIGINS=*
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

## Usage

### Home Page
- Navigate to `/` to view the main website
- Switch between Bengali and English using language toggle
- Enroll in courses through the enrollment form
- Contact the school through the contact form

### Admin Panel
- Navigate to `/admin` to view the admin panel
- View all enrollments and contact messages
- See real-time statistics

## Course Information

1. **Private Car Course**
   - Duration: 20 Days
   - Price: 10,000 BDT
   - Features: 20 Classes, Theory & Practical, BRTA License Support

2. **Motorcycle Course**
   - Duration: 15 Days
   - Price: 6,000 BDT
   - Features: 15 Classes, Safety Training, License Guidelines

3. **Professional Driver Course**
   - Duration: 30 Days
   - Price: 15,000 BDT
   - Features: 30 Classes, Advanced Driving, Job Placement Support

## Contact Information

- **Location**: Ponthichila, Sitakunda, Chattogram, Bangladesh
- **Phone**: +880 1851 707277
- **Email**: info@drivingschool.com
- **Hours**: Daily 6 AM - 9 PM
- **Owner**: Mohammad Jiku

## Features Highlight

- ✅ BRTA Approved Training Center
- ✅ Expert Instructors (10+ years experience)
- ✅ Modern Training Vehicles
- ✅ Flexible Timing (6 AM - 9 PM)
- ✅ Bilingual Interface (Bengali & English)
- ✅ Mobile Responsive Design
- ✅ Admin Dashboard
- ✅ Real-time Form Submissions

## Screenshots

The website includes:
- Professional hero section with background image
- Feature cards with icons
- Course cards with pricing
- Modern enrollment form
- Contact section with form and info cards
- Gallery section with training images
- Admin panel with data tables

## License

© 2025 Driving School Bangladesh. All rights reserved.
