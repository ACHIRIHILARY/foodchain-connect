# API & Backend Development Guide

This document outlines the data structures and backend logic for the FoodChain Connect application. The current version uses mock data, but this guide serves as a blueprint for implementing a real backend with a database like Firebase Firestore.

## 1. Data Models

The core data models for the application are defined in `src/lib/data.ts`.

### User

Represents a user of the platform.

- **`id`** (string): Unique identifier for the user.
- **`name`** (string): User's full name.
- **`email`** (string): User's email address.
- **`role`** ('Donor' | 'Receiver' | 'Admin'): The user's role on the platform.
- **`phone`** (string): User's contact phone number.
- **`address`** (string): User's physical address.
- **`isVerified`** (boolean): Flag to indicate if the user is verified.
- **`subscriptionStatus`** ('Basic' | 'Pro'): The user's subscription plan.

### Donation

Represents a food donation posted on the platform.

- **`id`** (string): Unique identifier for the donation.
- **`foodName`** (string): Name of the food item.
- **`quantity`** (string): Description of the quantity (e.g., "15 loaves", "2 boxes").
- **`category`** ('Produce' | 'Baked Goods' | 'Dairy' | 'Canned Goods' | 'Prepared Meal'): The category of the food.
- **`bestBeforeDate`** (Date): The best-before date for the food item.
- **`status`** ('Available' | 'Claimed' | 'PickedUp' | 'Expired'): The current status of the donation.
- **`donor`** (object): Information about the donor.
  - **`name`** (string): The name of the donating person or organization.
- **`claimedBy`** (object, optional): Information about the user who claimed the donation.
  - **`name`** (string): The name of the receiving person or organization.
- **`imageUrl`** (string): URL for a photo of the donation.
- **`imageHint`** (string): Keywords for AI-powered image search.

## 2. Backend Implementation (Roadmap)

The current `src/lib/data.ts` file exports a static array of donations. A production backend would replace this with real-time database queries.

### Proposed Firestore Structure

- `/users/{userId}`: A collection to store `User` documents.
- `/donations/{donationId}`: A collection to store `Donation` documents.

### API Logic

All data fetching and mutation logic should be handled via server-side functions or secure client-side calls to Firebase.

- **Authentication:** Use Firebase Authentication to manage user signup, login, and sessions. User roles (`Donor`, `Receiver`) can be stored as custom claims on the user's auth token to enforce security rules.
- **Donation Feed (`/dashboard/feed`):**
  - Fetch all `Donation` documents where `status` is 'Available'.
  - Implement pagination for infinite scrolling.
  - For the map view, include geolocation data in the `Donation` model.
- **Post a Donation (`/dashboard/post-donation`):**
  - Create a new document in the `/donations` collection.
  - The `donor` field should be populated with the currently authenticated user's information.
  - Image uploads should be handled by Firebase Storage, with the URL stored in the `Donation` document.
- **Claim a Donation:**
  - This would be an update operation on a `Donation` document.
  - Atomically update the `status` to 'Claimed' and set the `claimedBy` field.
  - Use Firestore security rules to ensure only users with the 'Receiver' role can claim donations and that a donation can only be claimed if its status is 'Available'.
- **Dashboard (`/dashboard`):**
  - Fetch `Donation` documents where the `donor.id` matches the current user's ID.
  - Aggregate data (e.g., total donations, claims this month) using server-side logic or by querying and processing on the client.

### Security Rules (Firestore)

A `firestore.rules` file would be essential to secure the data.

- **Users:** Users should only be able to read their own profile data.
- **Donations:**
  - Any authenticated user can read donations.
  - Users with the 'Donor' role can create donations.
  - Donors can only update or delete their own donations.
  - Users with the 'Receiver' role can update a donation to 'Claimed' status.
