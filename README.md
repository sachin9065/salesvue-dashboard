# SalesVue: AI-Powered Sales & Employee Performance Dashboard

SalesVue is a comprehensive, full-stack dashboard application designed to provide deep insights into sales data and employee performance. Built with a modern technology stack, this application offers a seamless and intuitive user experience for analyzing key business metrics, managing customer information, and leveraging AI for data-driven decision-making. The dashboard was developed in Firebase Studio, an AI-powered development environment that accelerates the creation of sophisticated web applications.

The core of SalesVue is its powerful analytics capabilities. The **Sales Overview Dashboard** presents a high-level view of critical sales metrics, including total revenue, profit margins, and new customer acquisition rates. Interactive charts visualize revenue and profit trends over time, while a top-performers table highlights the most successful products and regions, allowing for quick identification of key growth areas.

In addition to sales analytics, the application features a dedicated **Employee Analytics** dashboard. This module provides a granular look at employee performance, with metrics such as department-wise performance scores, attendance records, and project completion rates. A rating distribution chart offers a visual breakdown of employee ratings (Excellent, Good, Average, Poor), and a monthly trend line tracks performance over time, enabling managers to identify patterns and support their teams effectively.

The **Customer Management** page displays a real-time list of all registered users, fetched directly from Firestore. Key details like their join date and account status are presented in a clean, accessible table. User authentication is securely handled by Firebase Authentication, supporting both traditional email/password sign-in and anonymous access for guest users.

One of the standout features of SalesVue is its integrated **AI Chatbot Assistant**. Powered by Google's advanced Gemini model via Genkit, the chatbot provides intelligent assistance, allowing users to ask questions about the application's features and data. This conversational interface makes it easier than ever to navigate the dashboard and extract valuable insights without manual searching.

The front-end is built with **Next.js** and the App Router, ensuring a fast, server-rendered experience. The user interface is crafted with **ShadCN UI** components and styled with **Tailwind CSS**, resulting in a sleek, modern, and fully responsive design. For a snappy user experience, all Firestore write operations are handled non-blockingly, with the UI updating optimistically to reflect changes instantly.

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
