# SalesVue: AI-Powered Sales & Employee Performance Dashboard

SalesVue is a modern, full-stack dashboard application built with Next.js and Firebase. It provides a comprehensive suite of tools for visualizing sales data, analyzing employee performance, and managing customer information. The application features an AI-powered chatbot assistant to help users navigate and understand the data.

This project was built using Firebase Studio, an AI-powered development environment for building and deploying full-stack web applications.

## Features

-   **Sales Overview Dashboard:** A comprehensive view of key sales metrics, including total revenue, profit, new customers, and performance charts.
-   **Employee Analytics:** A dedicated dashboard for tracking employee performance with metrics like department-wise performance, rating distribution, and monthly trends.
-   **Customer Management:** A list of all registered customers with details like join date and status, fetched in real-time from Firestore.
-   **Firebase Authentication:** Secure user authentication with email/password and anonymous sign-in options.
-   **AI Chatbot Assistant:** An integrated chatbot powered by Google's Gemini model via Genkit to assist users with questions about the application.
-   **Modern UI/UX:** A sleek and responsive user interface built with ShadCN UI components and Tailwind CSS.
-   **Non-Blocking Firestore Operations:** The app is designed for a snappy user experience by performing database writes non-blockingly, with UI updates handled optimistically.

## Tech Stack

-   **Framework:** [Next.js](https://nextjs.org/) (App Router)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/)
-   **Backend & Database:** [Firebase](https://firebase.google.com/) (Firestore & Authentication)
-   **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit) with Google's Gemini model
-   **Charting:** [Recharts](https://recharts.org/)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)

## Getting Started

To get a local copy up and running, you can fork this repository and run the following commands:

```bash
npm install
npm run dev
```

This will start the development server. Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.
