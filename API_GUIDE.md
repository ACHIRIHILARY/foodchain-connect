# API & Backend Development Guide

This document outlines the API endpoints and data structures for the FoodChain Connect application. This guide serves as a blueprint for implementing a real backend with a database like Firebase Firestore.

## 1. Data Models

The core data models for the application are defined below.

### User

Represents a user of the platform.

- **`id`** (string): Unique identifier (e.g., Firebase UID).
- **`name`** (string): User's full name.
- **`email`** (string): User's email address.
- **`role`** ('Donor' | 'Receiver' | 'Admin' | 'Main Admin'): The user's role on the platform.
- **`phone`** (string): User's contact phone number.
- **`address`** (string): User's physical address.
- **`isVerified`** (boolean): Flag to indicate if the user is verified by an admin.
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
  - **`id`** (string): The donor's user ID.
  - **`name`** (string): The name of the donating person or organization.
- **`claimedBy`** (object, optional): Information about the user who claimed the donation.
  - **`id`** (string): The receiver's user ID.
  - **`name`** (string): The name of the receiving person or organization.
- **`imageUrl`** (string): URL for a photo of the donation.
- **`imageHint`** (string): Keywords for AI-powered image search.
- **`location`** (GeoPoint, optional): Geolocation for map view.

## 2. API Endpoints

All data fetching and mutation logic should be handled via these server-side API endpoints.

### Authentication

- **`POST /api/auth/signup`**: Create a new user account.
  - **Body**: `{ firstName, lastName, email, password, role }`
  - **Response**: `{ user, token }`

- **`POST /api/auth/login`**: Log in a user.
  - **Body**: `{ email, password }`
  - **Response**: `{ user, token }`

- **`POST /api/auth/logout`**: Log out a user.
  - **Response**: `200 OK`

- **`GET /api/auth/session`**: Get the current user session.
  - **Response**: `{ user }` or `null`

- **`POST /api/auth/google`**: Handle Google OAuth sign-in/sign-up.
  - **Body**: `{ idToken }` from Google
  - **Response**: `{ user, token }`

---

### Users

- **`GET /api/users`**: Get all users (For Admin Dashboard).
  - **Auth**: Admin or Main Admin
  - **Response**: `User[]`

- **`GET /api/users/{userId}`**: Get a single user's profile.
  - **Auth**: Authenticated User (self) or Admin
  - **Response**: `User`

- **`PUT /api/users/{userId}`**: Update a user's profile. Used for the settings page and by admins.
  - **Auth**: Authenticated User (self) or Admin
  - **Body**: `{ name, phone, address }`
  - **Response**: `User` (updated)

- **`DELETE /api/users/{userId}`**: Delete a user.
  - **Auth**: Main Admin (if target is Admin) or Admin (if target is Donor/Receiver)
  - **Response**: `204 No Content`

- **`PUT /api/users/{userId}/verify`**: Toggle a user's verification status.
  - **Auth**: Admin or Main Admin
  - **Body**: `{ isVerified: boolean }`
  - **Response**: `User` (updated)

---

### Donations

- **`GET /api/donations`**: Get all donations. Can be filtered.
  - **Query Params**: `?status=Available`, `?donorId={id}`
  - **Response**: `Donation[]`

- **`GET /api/donations/{donationId}`**: Get a single donation's details.
  - **Response**: `Donation`

- **`POST /api/donations`**: Create a new donation.
  - **Auth**: Donor
  - **Body**: `{ foodName, quantity, category, bestBeforeDate, imageUrl }`
  - **Response**: `Donation` (newly created)

- **`PUT /api/donations/{donationId}`**: Update a donation.
  - **Auth**: Donor (own donation) or Admin
  - **Body**: Partial `Donation` object.
  - **Response**: `Donation` (updated)

- **`DELETE /api/donations/{donationId}`**: Delete a donation.
  - **Auth**: Donor (own donation) or Admin
  - **Response**: `204 No Content`

- **`POST /api/donations/{donationId}/claim`**: Claim a donation.
  - **Auth**: Receiver
  - **Response**: `Donation` (updated with `status: 'Claimed'`)

---

### Dashboard & Analytics

- **`GET /api/dashboard/stats`**: Get aggregated statistics for the current user's dashboard.
  - **Auth**: Authenticated User
  - **Response**: `{ activeDonations: number, totalDonations: number, claimsThisMonth: number }`

## 3. Proposed Firestore Structure

- `/users/{userId}`: A collection to store `User` documents.
- `/donations/{donationId}`: A collection to store `Donation` documents.

### Security Rules (High-Level)

- **Users:** Users should only be able to read/write their own profile data. Admins can read all user data and write to most fields. A `Main Admin` can modify the `role` of other users.
- **Donations:**
  - Any authenticated user can read donations.
  - Users with the 'Donor' role can create donations.
  - Donors can only update or delete their own donations.
  - Admins can update or delete any donation.
  - Users with the 'Receiver' role can update a donation's `status` to 'Claimed'.
