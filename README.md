# Volunteer Management Portal – NayePankh Foundation

A full-stack Volunteer Management Dashboard built for **NayePankh Foundation** to streamline volunteer registration, approval workflows, data management, and reporting.

The platform provides a centralized system for managing volunteer applications, tracking approval status, and generating operational reports through a secure administrator dashboard.

---

## 🚀 Features

### Volunteer Registration System

* Public volunteer registration form
* Real-time data storage in PostgreSQL
* Input validation and error handling
* Persistent cloud-based storage

### Admin Dashboard

* Secure administrator login
* View all volunteer applications
* Approve or reject volunteer requests
* Live status updates without page refresh

### Database Integration

* Cloud-hosted PostgreSQL database via Supabase
* Structured relational data storage
* Reliable and scalable architecture

### Authentication & Security

* Supabase Authentication
* Session management
* Protected admin routes
* Unauthorized access protection

### Reporting & Data Export

* Export volunteer data as CSV
* Easy integration with spreadsheets
* Suitable for NGO reporting and auditing

### Responsive User Interface

* Modern dashboard layout
* Smooth animations using Framer Motion
* Built with Tailwind CSS

---

## 🛠 Tech Stack

| Category       | Technology              |
| -------------- | ----------------------- |
| Framework      | Next.js 15 (App Router) |
| Language       | TypeScript              |
| Database       | PostgreSQL (Supabase)   |
| Authentication | Supabase Auth           |
| Styling        | Tailwind CSS            |
| Animations     | Framer Motion           |
| API Layer      | Next.js Route Handlers  |

---

## 🔌 API Endpoints

### Get All Volunteers

```http
GET /api/volunteers
```

Returns all volunteer records.

---

### Create Volunteer

```http
POST /api/volunteers
```

Creates a new volunteer application.

---

### Update Volunteer Status

```http
PATCH /api/volunteers/[id]
```

Updates volunteer status:

```json
{
  "status": "approved"
}
```

or

```json
{
  "status": "rejected"
}
```

---

## ⚙️ Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
DATABASE_URL=YOUR_POSTGRES_CONNECTION_STRING
```

---

## 🖥️ Local Setup

### Clone Repository

```bash
git clone <repository-url>
cd volunteer-management-portal
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🔒 Security Features

* Protected admin routes
* Session validation
* JWT-based authentication
* Secure API communication
* Unauthorized request handling

---

## 🎯 Project Goals

The project was developed to:

* Simplify volunteer onboarding
* Reduce manual record management
* Enable faster approval workflows
* Provide transparent volunteer tracking
* Support NGO operational reporting

---

## 👨‍💻 Developed For

**NayePankh Foundation**

A volunteer management solution focused on efficient registration, administration, and reporting workflows.


## 👩‍💻 Author

**Suhani Jha**

B.Tech Student (ECE)
Full-Stack Developer | Next.js | TypeScript | PostgreSQL | Supabase

Developed for NayePankh Foundation to streamline volunteer registration, approval workflows, and operational reporting through a secure and scalable web platform.
