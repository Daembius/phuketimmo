# Phuket Immo - Project Architecture

This document describes the architecture of Phuket Immo, a bilingual (French/English) real estate web application for Phuket.

## Project Structure

### Frontend (`/frontend/src`)

#### `/api`

API client and services

- `properties.ts`: CRUD operations for properties
- `auth.ts`: Authentication services
- `index.ts`: Axios API client configuration

#### `/components`

Reusable UI components

- `/Property`: Property-specific components
  - `ImageUpload.tsx`: Image upload component
  - `MapPicker.tsx`: Location selection on map
  - `PhuketMap.tsx`: Interactive Phuket map
  - `PropertyCard.tsx`: Property card component
  - `PropertyFilters.tsx`: Property search filters
  - `PropertyForm.tsx`: Create/Edit property form
  - `index.ts`: Component exports

#### `/pages`

Main page components

- `Home.tsx`: Property listing page
- `PropertyDetails.tsx`: Property details page
- `PropertyForm.tsx`: Property form page
- `Login.tsx`: User login
- `Register.tsx`: User registration

#### `/hooks`

Custom React hooks

- `useProperties.ts`: Fetch and filter properties
- `useProperty.ts`: Manage single property

#### `/types`

TypeScript type definitions

- `Property.ts`: Property-related interfaces

#### `/utils`

Utility functions

- `propertyUtils.ts`: Property formatting helpers

#### `/contexts`

React context providers

- `AuthContext.tsx`: Authentication state

### Backend (`/backend`)

#### `/routes`

API route handlers

- `properties.js`: Property CRUD operations
- `auth.js`: User authentication
- `upload.js`: File upload handling
- `change-password.js`: Password management

#### `/models`

MongoDB schemas

- `Property.js`: Property schema
- `User.js`: User schema

#### `/middleware`

Express middleware

- `auth.js`: JWT verification

## Data Flow

1. **Fetching Properties**

   - `useProperties` hook → `propertyService.getAll()` → `/api/properties` → `properties.js` (backend) → `Property` model

2. **Single Property**

   - `useProperty` hook → `propertyService.getById()` → `/api/properties/:id` → `properties.js`

3. **Authentication**
   - Login form → `authService.login()` → `/api/auth/login` → `auth.js` → `User` model

## Key Dependencies

### Frontend

- React 18
- TypeScript
- React Router (navigation)
- React Query (data management)
- React Hook Form (forms)
- React i18next (i18n)
- Leaflet (interactive maps)
- Axios (HTTP client)

### Backend

- Node.js + Express
- MongoDB + Mongoose (database)
- JWT (authentication)
- Multer (file uploads)
- Bcrypt (password hashing)

## Data Models

### Property

- Basic info (bilingual title/description)
- Pricing and currency
- Location (coordinates, address)
- Features (bedrooms, bathrooms, area, etc.)
- Image gallery
- Agent information

### User

- Email and hashed password
- Role (admin, agent, user)
- Profile information

## Future Improvements

### Authentication Context

**Priority**: Medium  
**Status**: Pending  
**Description**:  
Implement React Context for authentication state management to replace the current localStorage-based approach. This will improve performance by reducing localStorage reads and provide better reactivity to auth state changes.

**Benefits**:

- Centralized auth state management
- Better performance (no localStorage reads on every render)
- Easier to maintain and extend
- Better TypeScript support

**Implementation Notes**:

1. Create `AuthContext` in `/contexts/AuthContext.tsx`
2. Move auth state and logic from `authService` to the context
3. Update components to use `useAuth` hook instead of direct `authService` calls
4. Add proper TypeScript types for the context
5. Add tests for the new context
