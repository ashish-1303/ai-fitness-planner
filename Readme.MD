# AI Fitness Planner

AI Fitness Planner is a full-stack web application that generates personalized fitness and nutrition recommendations based on a user's profile. Users can register, create their fitness profile, and receive AI-powered suggestions for daily calorie intake, food choices, hydration, sleep, and workouts.

## Features

### Authentication
- User Registration
- User Login
- JWT-based Authentication
- Protected Routes

### Profile Management
- Add Personal Details
- Update Profile Information
- Select Food Preference (Veg / Non-Veg)
- Select Fitness Goal

### AI-Powered Recommendations
- Personalized Daily Calorie Suggestions
- Recommended Foods to Eat
- Foods to Avoid
- Daily Water Intake Guidance
- Sleep Recommendations
- Workout Suggestions

### User Experience
- Responsive Design for Mobile, Tablet, and Desktop
- Clean and Modern UI
- Form Validation using Zod
- Loading States and Error Handling

---

## Tech Stack : 

### Frontend
- React
- TypeScript
- TailwindCSS
- Axios
- Zod

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- JWT Authentication
- Zod Validation

### AI Integration
- Google Gemini API

---

### Installation : 

## Clone Repository

git clone <repository-url>

cd ai-fitness-planner

## Install Frontend Dependencies

cd client
npm install

### Install Backend Dependencies

cd server
npm install

### Running the Application : 

## Start Backend

cd server
npm run dev

## Start Frontend

cd client
npm run dev

---

## Application Workflow

1. User registers a new account.
2. User logs into the application.
3. User completes their fitness profile by entering:
   - Age
   - Weight
   - Gender
   - Food Type
   - Fitness Goal
4. Profile data is saved in MongoDB.
5. Gemini AI analyzes the profile data.
6. AI returns personalized recommendations including:
   - Calories
   - Water Intake
   - Sleep Hours
   - Foods to Eat
   - Foods to Avoid
   - Workout Suggestions
7. Recommendations are displayed on the dashboard.

---

## Future Enhancements

- BMI Calculation
- Progress Tracking
- Email Notifications
- AI Chat Assistant
- Dark Mode Support

---

## Author

Aashish Mehbubani

- GitHub: https://github.com/ashish-1303
- LinkedIn: https://www.linkedin.com/in/aashish-mehbubani

