---
title: "Centrepoint — UKM POLICY Mobile App"
publishedAt: "2024-11-20"
summary: "The official Flutter-based mobile app for UKM POLICY featuring Neo-Brutalism design — QR attendance, treasury finance, participation points, news, and an admin panel in one platform."
tag: "Mobile App"
accent: "blue"
---

## Overview

**Centrepoint** is the official mobile app for **UKM POLICY** (Polytechnic Linux Community Student Activity Unit), built with Flutter. It serves as a centralized platform for organization management — covering event attendance, treasury transparency, participation points, and an administrator panel.

Designed with a bold **Neo-Brutalism** visual language: hard shadows, bold typography, and responsive tactile tap feedback.

## Key Features

| Module | Description |
|---|---|
| **Home** | Dashboard with news carousel, member profile card, and quick menu |
| **News** | List and detail views for organization announcements |
| **Events** | Event and meeting schedules, participation history, and creation forms |
| **Attendance** | Check-in via QR Code scan and secretariat attendance logs |
| **Treasury** | Balance tracking, member dues status, and financial transaction logs |
| **Points** | Member participation point system |
| **Members** | Active member directory and profile details |
| **Inbox** | Internal notifications and announcements |
| **Org Chart** | Organization structure management |
| **Admin Panel** | Member verification, event/news/point/finance management, audit logs, QR generation |
| **Settings** | User profile, notifications, and app information |

## Tech Stack

-   **Flutter** (Dart SDK ^3.12.1) for cross-platform Android & iOS apps.
-   **Provider** `^6.1.2` for state management.
-   **GoRouter** `^14.6.3` for declarative navigation.
-   **Firebase** backend: authentication, Cloud Firestore, and Cloud Messaging.
-   **Bricolage Grotesque** via Google Fonts as primary typography.

## Design System — Neo-Brutalism

Centrepoint applies a consistent Neo-Brutalism design language across components:

-   **Hard shadows** with `offset: (4,4)`, zero blur radius, color `#222222`.
-   **Tap feedback** translating `(3,3)` while shrinking the shadow for a physical button feel.
-   **Floating AppBar** with 16px margin and 16px border radius.
-   **Capsule BottomNavBar** floating 16px above the bottom edge.

## Requirements

-   **Package ID**: com.parzello.centrepoint
-   **Category**: Organization / Productivity
-   **Developer**: Parzello Tech for UKM POLICY
-   **Platforms**: Android & iOS (Flutter)
-   **Flutter SDK**: >= 3.12.1
