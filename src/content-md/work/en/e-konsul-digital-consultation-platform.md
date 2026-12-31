---
title: "E-Konsul — Digital Consultation Platform"
publishedAt: "2025-11-02"
summary: "A digital consultation platform that helps students and lecturers connect online through a modern interface, real-time chat, and efficient scheduling and mentoring management."
---

## Overview

**E-Konsul** is a digital consultation platform that enables users to connect with professional consultants online. The project was built with **Flutter** for cross-platform apps and **Firebase** for authentication and real-time data management.

## Key Features

-   **Real-Time Chat**: Users communicate directly with consultants via Firebase Firestore-powered chat.
-   **Appointment Scheduling**: Consultation booking with automated notifications.
-   **User Authentication**: Sign in with Google or Email/Password.
-   **Admin Dashboard**: Admin interface for managing users, consultation sessions, and activity reports.
-   **Responsive Design**: Adaptive layout for both mobile and desktop screens.

## Technologies Used

-   **Flutter**: Cross-platform app development (Android, iOS, Web).
-   **Firebase Firestore**: Real-time database storing user profiles and conversations.
-   **Firebase Authentication**: Login system and account management.
-   **Cloud Functions**: Automated notifications and data synchronization.
-   **Figma**: Interface design and UI/UX collaboration.

## Challenges and Learnings

One of the main challenges was keeping real-time communication reliable on unstable internet connections. The solution was implementing **Firestore offline persistence** alongside local caching via **Hive**.
Using an **MVC architecture with Provider** also kept the codebase clean and scalable as the project grew.

## Outcome

E-Konsul is used by independent consultants to serve clients online. The platform accelerated consultation workflows, reduced scheduling errors, and improved communication efficiency between consultants and users.
This project stands as one of **Parzello Tech**'s flagship showcases in Flutter and Firebase digital solutions.
