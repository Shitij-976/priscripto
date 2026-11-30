# Prescripto — Doctor Appointment Booking System
## Project Requirements & Tech Stack

---

## 🖥️ System Requirements

| Requirement | Minimum Version |
|:---|:---|
| Node.js | >= 20.0.0 |
| npm | >= 10.0.0 |
| MongoDB Atlas | Cloud (Free Tier) |
| Internet Connection | Required (for MongoDB Atlas, Cloudinary, Stripe, Gmail SMTP) |

---

## ⚙️ Backend Technologies

### Runtime & Framework
| Package | Version | Purpose |
|:---|:---|:---|
| **Node.js** | >= 20.0.0 | JavaScript runtime environment for backend server |
| **Express.js** | ^4.21.2 | Fast, minimalist web framework — handles HTTP routes, middleware, and API endpoints |
| **nodemon** | ^3.1.9 | Development tool — auto-restarts server on file changes |

### Database
| Package | Version | Purpose |
|:---|:---|:---|
| **MongoDB Atlas** | Cloud | NoSQL cloud database — stores users, doctors, and appointments |
| **mongoose** | ^8.24.0 | MongoDB ODM (Object Document Mapper) — schema definition, validation, and queries |
| **mongodb** | ^7.6.0 | Official MongoDB Node.js driver (used internally by mongoose) |

### Authentication & Security
| Package | Version | Purpose |
|:---|:---|:---|
| **jsonwebtoken (JWT)** | ^9.0.2 | Generates and verifies secure authentication tokens for user sessions |
| **bcrypt** | ^5.1.1 | Hashes and salts passwords before storing in database (10 salt rounds) |
| **crypto** | ^1.0.1 | Node.js built-in cryptography — used for generating 6-digit OTP for password reset |
| **validator** | ^13.15.0 | Input validation — checks email format, string lengths, etc. |

### File Upload & Image Storage
| Package | Version | Purpose |
|:---|:---|:---|
| **multer** | ^1.4.5-lts.2 | Handles multipart/form-data — parses image uploads from frontend |
| **cloudinary** | ^2.6.0 | Cloud image hosting — stores doctor and patient profile photos via CDN |

### Email Notifications
| Package | Version | Purpose |
|:---|:---|:---|
| **nodemailer** | ^10.5.0 | Sends transactional emails via Gmail SMTP (port 465, SSL) |
| **@react-email/components** | ^1.0.12 | Renders React components as HTML email templates |
| **react** | ^19.3.1 | Required peer dependency for React Email rendering on backend |

### Payment Gateway
| Package | Version | Purpose |
|:---|:---|:---|
| **stripe** | ^23.2.0 | Stripe Checkout API — creates secure hosted payment sessions for appointment fees |
| **razorpay** | ^2.9.6 | Razorpay SDK (retained for backward compatibility) |

### Configuration
| Package | Version | Purpose |
|:---|:---|:---|
| **dotenv** | ^16.6.1 | Loads environment variables from `.env` file (keeps secrets out of code) |
| **cors** | ^2.8.5 | Cross-Origin Resource Sharing — allows frontend (port 5173) to call backend (port 4000) |

---

## 🌐 Frontend Technologies (Patient Portal)

| Technology | Version | Purpose |
|:---|:---|:---|
| **React.js** | ^19.3.1 | Component-based UI library |
| **Vite** | ^6.2.2 | Fast development server and production bundler |
| **TailwindCSS** | ^3.x | Utility-first CSS framework for responsive design |
| **react-router-dom** | ^7.x | Client-side routing between pages |
| **axios** | ^1.x | HTTP client for calling backend APIs |
| **react-toastify** | ^11.x | Toast notification popups |

---

## 🛡️ Admin & Doctor Panel Technologies

| Technology | Version | Purpose |
|:---|:---|:---|
| **React.js** | ^19.3.1 | Component-based UI library |
| **Vite** | ^6.2.2 | Development server and bundler |
| **TailwindCSS** | ^3.x | CSS styling |
| **react-router-dom** | ^7.x | Admin/Doctor panel routing |
| **axios** | ^1.x | API communication with backend |
| **react-toastify** | ^11.x | Notification popups |

---

## ☁️ External Services & APIs

| Service | Purpose |
|:---|:---|
| **MongoDB Atlas** | Cloud NoSQL database hosting |
| **Cloudinary** | Image CDN and cloud storage |
| **Stripe** | Payment gateway (Checkout API, PCI-DSS compliant) |
| **Gmail SMTP** | Email delivery via Nodemailer (App Password authentication) |

---

## 📁 Environment Variables Required

Create `backend/.env` with the following keys:

```env
# Database
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>

# Cloudinary (Image Storage)
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_secret_key

# Admin Credentials
ADMIN_EMAIL=admin@prescripto.com
ADMIN_PASSWORD=admin_password

# JWT Authentication
JWT_SECRET=your_jwt_secret_key

# Payment Gateways
STRIPE_SECRET_KEY=sk_test_your_stripe_key
CURRENCY=INR
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret

# Email Notifications (Gmail SMTP)
SMTP_USER=your_gmail@gmail.com
SMTP_PASS=your_gmail_app_password
```

---

## 🚀 Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/Shitij-976/priscripto.git
cd priscripto
```

### 2. Install Dependencies (All 3 modules)
```bash
# Backend
cd backend && npm install

# Frontend (Patient Portal)
cd ../frontend && npm install

# Admin & Doctor Panel
cd ../admin && npm install
```

### 3. Configure Environment
```bash
# Copy the example env file and fill in your values
cp backend/.env.example backend/.env
```

### 4. Run Development Servers (3 Terminals)
```bash
# Terminal 1 — Backend API (Port 4000)
cd backend && npm run server

# Terminal 2 — Patient Frontend (Port 5173)
cd frontend && npm run dev

# Terminal 3 — Admin/Doctor Panel (Port 5174)
cd admin && npm run dev
```

---

## 🔗 Application URLs

| Portal | URL | Who Uses It |
|:---|:---|:---|
| Patient Portal | http://localhost:5173 | Patients — book appointments, pay, manage profile |
| Admin / Doctor Panel | http://localhost:5174 | Admin — manage doctors, appointments; Doctor — manage profile |
| Backend API | http://localhost:4000 | Internal API server |

---

## 💳 Stripe Test Card (For Testing Payment)

| Field | Value |
|:---|:---|
| Card Number | `4242 4242 4242 4242` |
| Expiry Date | Any future date (e.g. `12/28`) |
| CVV | Any 3 digits (e.g. `123`) |
| ZIP / Postal Code | Any code (e.g. `110001`) |

> ⚠️ This is a Stripe test card — no real money is charged.

---

*Project: Prescripto — Doctor Appointment Booking System*
*Tech Stack: MERN (MongoDB, Express.js, React.js, Node.js)*
