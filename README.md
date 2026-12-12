# ApplyTrack – Job Application Management System

ApplyTrack is a full-stack MERN application designed to help job seekers organize, manage, and track their job applications in one place.

It allows users to maintain application records, monitor recruitment progress, manage interview schedules, and view job search statistics through a personalized dashboard.

---

## Features

### 1. User Authentication
- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes for authenticated users.
- Logout functionality.

### 2. Dashboard
- View total job applications.
- Track Applied, Interview, Selected, and Rejected applications.
- View recent job application activity.
- Personalized dashboard for each user.

### 3. Job Application Management
- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete job applications.
- Store company name, job role, location, package, status, and notes.
- Maintain application and interview dates.

### 4. Search and Filtering
- Search applications by company name.
- Search applications by job role.
- Filter applications by recruitment status.
- View updated records after editing or deleting.

### 5. Security and Validation
- Passwords are hashed before storage.
- JWT authentication protects application APIs.
- Users can access only their own application records.
- Input validation and error handling.
- Protected frontend routes.

---

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST APIs |
| Development Tools | VS Code, Postman |
| Version Control | Git, GitHub |
| AI Development Assistant | Code0 VS Code Extension |

---

## Application Architecture

```text
                  USER
                    |
                    v
             REACT FRONTEND
               (Vite + CSS)
                    |
                    v
              AXIOS REQUESTS
                    |
                    v
             EXPRESS SERVER
                (Node.js)
                    |
                    v
          JWT AUTHENTICATION
                    |
                    v
              MONGODB ATLAS
                    |
                    v
            APPLICATION DATA
```

**Architecture Explanation:**

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Express handles API requests and business logic.
4. JWT middleware verifies authenticated requests.
5. Mongoose communicates with MongoDB Atlas.
6. The backend returns the requested data to the React frontend.

---

## Project Structure

```text
ApplyTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ApplicationForm.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Applications.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── applicationController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Application.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── applicationRoutes.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── applications.png
│   └── add-application.png
│
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm.
- MongoDB Atlas account.
- Git.
- VS Code.

### 1. Clone the Repository

```bash
git clone https://github.com/Lohith2211/ApplyTrack.git

cd ApplyTrack
```

### 2. Backend Setup

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the example values with your own MongoDB Atlas connection string and a strong JWT secret.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use ApplyTrack.

---

## API Documentation

All application-management endpoints require a valid JWT Bearer token.

### Authentication APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Application APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Create a new application |
| GET | `/api/applications` | Retrieve the user's applications |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

### Search and Filtering

Search applications by company or job role:

```http
GET /api/applications?search=Google
```

Filter applications by status:

```http
GET /api/applications?status=Applied
```

Combine search and filtering:

```http
GET /api/applications?search=Software&status=Interview
```

### Authentication Header

For protected endpoints, include:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Application Screenshots

The following screenshots demonstrate the main features of ApplyTrack.

### 1. Login Page

![ApplyTrack Login](screenshots/login.png)

### 2. Registration Page

![ApplyTrack Registration](screenshots/register.png)

### 3. Dashboard

![ApplyTrack Dashboard](screenshots/dashboard.png)

### 4. Applications Management

![ApplyTrack Applications](screenshots/applications.png)

### 5. Add Application Form

![ApplyTrack Add Application](screenshots/add-application.png)

---

## Testing

The application can be tested through the frontend and Postman.

| Test Case | Expected Result |
|---|---|
| Register with valid details | Account created successfully |
| Register with an existing email | Appropriate error message |
| Login with valid credentials | User logged in successfully |
| Login with incorrect credentials | Login rejected |
| Access protected API without token | HTTP 401 Unauthorized |
| Add a job application | Application saved in MongoDB |
| Edit application details | Application updated successfully |
| Delete an application | Application deleted successfully |
| Search by company or role | Matching applications displayed |
| Filter by status | Matching applications displayed |
| Login with another user | Only that user's applications displayed |

---

## Code0 AI Assistant Usage

Code0 was used as a development assistant during the development of ApplyTrack. It supported code suggestions, debugging, and implementation improvements. Generated suggestions were reviewed, tested, and verified before being included in the application.

| Development Activity | How Code0 Helped | Independent Verification |
|---|---|---|
| **1. Backend API Development** | Assisted with structuring Express routes and controllers for authentication and job application CRUD operations. | Tested API endpoints using Postman and verified that application data was stored and retrieved correctly from MongoDB. |
| **2. Authentication and Authorization** | Provided suggestions for implementing JWT authentication, password hashing, and protected API routes. | Tested registration, login, invalid credentials, token validation, and unauthorized API access. |
| **3. React Frontend Development** | Assisted with React component structure, form handling, API integration, and application state management. | Tested login, registration, dashboard navigation, and application management in the browser. |
| **4. Debugging and Error Handling** | Helped identify potential issues in frontend and backend code and suggested possible fixes. | Reproduced errors, reviewed the suggested changes, and verified that the application worked correctly after fixing them. |
| **5. Project Documentation** | Assisted with organizing project documentation, explaining the project structure, and documenting API endpoints. | Reviewed the README instructions and checked the documented structure and API routes against the implementation. |

### Learning and Verification

Using Code0 helped accelerate development and explore implementation approaches. I reviewed the suggested code, tested the functionality independently, and worked to understand the implementation before integrating changes into the project.

*Note: The activities listed above should reflect actual tasks completed with Code0 during development.*

---

## Future Enhancements

- Email notifications for upcoming interviews.
- Interview reminders and calendar integration.
- Data visualization for application trends.
- Resume management and storage.
- Cloud deployment.
- Export application records to CSV or PDF.

---

## Author

**Lohith Reddy Ponaka**

- GitHub: [Lohith2211](https://github.com/Lohith2211)
- Project: ApplyTrack – Job Application Management System

---

**ApplyTrack – Organize your applications. Track your progress. Manage your career.**