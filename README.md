# FoodChain Connect

FoodChain Connect is a Next.js web application designed to bridge the gap between food donors (like restaurants and grocery stores) and receivers (like charities and food banks). It provides a real-time platform to reduce food waste and combat hunger within communities.

## ✨ Features

- **Role-Based Access:** Separate interfaces and permissions for Donors and Receivers.
- **Real-Time Donation Feed:** A live feed of available food donations, viewable as a list or on a map.
- **Easy Donation Posting:** Donors can quickly post details about surplus food, including photos and best-before dates.
- **Simple Claiming Process:** Receivers can browse and claim available donations with a single click.
- **User Dashboard:** A personalized dashboard for users to track their donation activity, including active and past donations.
- **Subscription Model:** A "Pro" tier for power donors to unlock advanced features like scheduled recurring posts.
- **Modern Tech Stack:** Built with Next.js App Router, React, TypeScript, and styled with Tailwind CSS and ShadCN UI.

## 🚀 Getting Started

### Prerequisites

- Node.js (v20 or later)
- npm or another package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root of the project and add your Google Maps API key:
   ```
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY"
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## ⚙️ Project Structure

- `src/app/`: Contains all the routes for the application, using the Next.js App Router.
- `src/components/`: Shared React components used throughout the application.
  - `src/components/ui/`: UI components from ShadCN.
  - `src/components/dashboard/`: Components specific to the user dashboard.
- `src/lib/`: Utility functions and data definitions.
  - `src/lib/data.ts`: Contains mock data and type definitions for the application.
- `src/styles/`: Global styles and Tailwind CSS configuration.
- `public/`: Static assets like images and fonts.

## 🎨 Styling

The project uses [Tailwind CSS](https://tailwindcss.com/) for utility-first styling and [ShadCN UI](https://ui.shadcn.com/) for its component library. The theme and colors can be customized in `src/app/globals.css` and `tailwind.config.ts`.
