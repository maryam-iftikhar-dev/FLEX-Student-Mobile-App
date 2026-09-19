# Grade Goal Planner

## Proposed Solution

Grade Goal Planner is a mobile academic dashboard designed to help students monitor their attendance, evaluate course performance, and plan the remaining assessments required to achieve a target grade. The application provides a simple and student-friendly interface for reviewing academic progress without needing a live university database or backend integration.

The solution focuses on three core student needs:
- tracking attendance across multiple courses,
- reviewing assessment-wise marks and grade contribution,
- calculating how many marks are still needed from the remaining assessment weight to reach a desired overall percentage.

This project is built as a static demo application using React Native and Expo, with chart-based analytics to improve visibility into academic performance.

## Major Features

- Student profile overview with personal and academic details
- Attendance dashboard with course-wise percentage analysis
- Bar chart for attendance comparison across courses
- Pie chart showing how many courses are at or above the 80% attendance requirement
- Marks section with course selection and assessment breakdown
- Weighted assessment calculations for Assignment, Quiz, Sessional-I, and Sessional-II
- Grade planner that estimates the required marks from the remaining 40% weight
- Bottom navigation for Home, Attendance, and Marks views
- Responsive mobile UI designed for academic tracking on Android devices

## Academic Logic Implemented

The app uses a weighted academic model based on the following structure:
- Assignment = 15 absolute marks
- Quiz = 15 absolute marks
- Sessional-I = 15 absolute marks
- Sessional-II = 15 absolute marks
- Completed assessment weight = 60 absolute marks
- Remaining assessment weight = 40 absolute marks

Each assessment item inside a category contributes proportionally to the category weight, allowing the app to calculate current academic performance and estimate the remaining score needed for a target grade.

## Tech Stack

- Expo
- React Native
- React
- react-native-chart-kit
- react-native-svg

## Project Structure

- App.js — main application logic and UI screens
- package.json — project scripts and dependency configuration
- app.json — Expo application configuration

## Setup Instructions

1. Open the project folder in a terminal.
2. Install dependencies:

```bash
npm install
```

3. Start the Expo development server:

```bash
npx expo start
```

4. Run the app on an Android emulator or physical device:
   - Press a in the Expo terminal to launch the Android app, or
   - use the Expo Go app on a connected device.

## Run Instructions

From the project root, use:

```bash
npm start
```

For Android specifically:

```bash
npm run android
```

## Objective

The project demonstrates a practical mobile solution for helping students stay informed about attendance requirements and grade targets in a clear, interactive dashboard format.
