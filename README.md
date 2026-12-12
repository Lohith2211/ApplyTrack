# ApplyTrack – Job Application Management System

ApplyTrack is a MERN stack web application that helps job seekers organize and manage their job applications in one place. Users can track application statuses, manage interview schedules, search applications, and monitor their job search progress through a personalized dashboard.

## Features

### Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes for authenticated users.
- Logout functionality.

### Dashboard
- View total job applications.
- Track Applied, Interview, Selected, and Rejected applications.
- View recently added applications.
- Personalized dashboard for each user.

### Application Management
- Add new job applications.
- View all saved applications.
- Edit application details.
- Delete applications.
- Track company, job role, location, package, status, and interview date.
- Add notes for individual applications.

### Search and Filtering
- Search applications by company name or job role.
- Filter applications by status.
- View updated application information after changes.

### Security and Validation
- Passwords are hashed before storing.
- JWT authentication protects application APIs.
- Users can access only their own applications.
- Input validation and error handling.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| API Communication | Axios, REST APIs |
| Development Tools | VS Code, Postman, Git, GitHub |
| AI Coding Assistant | Code0 VS Code Extension |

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
       EXPRESS REST APIs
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

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Lohith2211/ApplyTrack.git
cd ApplyTrack
```

### 2. Backend Setup

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the example values with your own MongoDB Atlas connection string and a strong JWT secret. Never upload your actual `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

## API Endpoints

All application-management endpoints require a valid JWT Bearer token.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Application APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Create a job application |
| GET | `/api/applications` | Get the user's applications |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

### Search and Filter Examples

```text
GET /api/applications?search=Google

GET /api/applications?status=Applied

GET /api/applications?search=Software&status=Interview
```

For protected endpoints, include the following request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Screenshots

The following screenshots demonstrate the main features of ApplyTrack.

### 1. Login Page

![ApplyTrack Login Page](screenshots/login.png)

### 2. Registration Page

![ApplyTrack Registration Page](screenshots/register.png)

### 3. Dashboard

![ApplyTrack Dashboard](screenshots/dashboard.png)

### 4. Applications Page

![ApplyTrack Applications Page](screenshots/applications.png)

### 5. Add Application Form

![ApplyTrack Add Application Form](screenshots/add-application.png)

## Testing

The application can be tested using the frontend and Postman.

| Test Case | Expected Result |
|---|---|
| Register with valid details | Account created successfully |
| Register with an existing email | Appropriate error message |
| Login with valid credentials | User logged in successfully |
| Login with incorrect credentials | Login rejected |
| Access protected API without token | HTTP 401 Unauthorized |
| Add a job application | Application saved in MongoDB |
| Edit application details | Application updated |
| Delete an application | Application removed |
| Search by company or role | Matching applications displayed |
| Filter by application status | Matching status records displayed |
| Login as another user | Only that user's applications displayed |

## Code0 AI Assistant Usage

Code0 was used as a development assistant during the project. The generated suggestions were reviewed, tested, and verified before being included in the application.

Document your actual Code0 usage below:

| Development Activity | How Code0 Helped | Independent Verification |
|---|---|---|
| Activity 1: [Add actual task] | [Describe the suggestion or code assistance] | [Explain how you tested it] |
| Activity 2: [Add actual task] | [Describe the suggestion or code assistance] | [Explain how you tested it] |
| Activity 3: [Add actual task] | [Describe the suggestion or code assistance] | [Explain how you tested it] |

Only include activities you actually completed using Code0. Add up to five activities if applicable.

## Future Enhancements

- Email notifications for upcoming interviews.
- Interview reminders and calendar integration.
- Data visualization for application trends.
- Resume management.
- Deployment to a cloud hosting platform.

## Author

**Lohith Reddy Ponaka**

- GitHub: [Lohith2211](https://github.com/Lohith2211)
- Project: ApplyTrack – Job Application Management System

---

**ApplyTrack – Organize your applications. Track your progress. Manage your career.**