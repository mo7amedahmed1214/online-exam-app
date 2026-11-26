# Online Exam App

A web-based online examination platform built with **Next.js** and **TypeScript**. The application allows students to authenticate, browse available exams, take quizzes, and review their exam activity through a simple and user-friendly interface.

## Live Demo

[Open the Live Application](https://online-exam-app-arau.vercel.app/)

## GitHub Repository

[View Source Code](https://github.com/mo7amedahmed1214/online-exam-app)

## Tech Stack

- **Next.js 14** – React framework using the App Router.
- **React & TypeScript** – Building reusable components with static typing.
- **Tailwind CSS** – Styling and responsive layouts.
- **shadcn/ui** – Reusable and customizable UI components.
- **NextAuth.js** – Authentication using the Credentials Provider.
- **React Hook Form** – Form handling and state management.
- **Zod** – Schema-based form validation.
- **TanStack Query** – Server-state management and API mutations.
- **Context API** – Managing shared application state.
- **REST API** – Connecting the frontend to the backend.

## Features

- User authentication using email and password.
- Protected routes for authenticated users.
- Browse and access available exams.
- Take online quizzes and submit answers.
- View exam history and previous activity.
- Form validation with clear error messages.
- Responsive user interface.

## Authentication Flow

1. Users enter their email and password through the sign-in form.
2. NextAuth Credentials Provider sends the credentials to the backend API.
3. The backend validates the credentials and returns user information and an access token.
4. NextAuth stores authentication data in the JWT.
5. Middleware checks the authentication token before allowing access to protected routes.
6. Authenticated users are redirected to the home page.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Access to the backend API.

### 1. Clone the Repository

```bash
git clone https://github.com/mo7amedahmed1214/online-exam-app.git

cd online-exam-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root directory and add:

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

The project follows the Next.js App Router architecture.

```text
online-exam-app/
├── app/                  # Application pages and layouts
├── components/           # Reusable UI components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities, constants, and validation schemas
├── public/               # Static assets
├── auth.ts               # NextAuth configuration
├── middleware.ts         # Route protection and authentication
└── package.json
```

## Notes

- The application depends on an external backend API for authentication and exam-related operations.
- Protected pages require a valid authentication session.
- Authentication secrets and API tokens must remain private.
