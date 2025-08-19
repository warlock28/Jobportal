# JobPortal Pro

## Overview

JobPortal Pro is a modern full-stack job board application that allows users to browse and apply for jobs while providing administrative capabilities for job posting management. The platform features a React frontend with shadcn/ui components, Express.js backend, and PostgreSQL database with Drizzle ORM for type-safe database operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **UI Components**: Comprehensive shadcn/ui component suite including dialogs, forms, tables, and data display components

### Backend Architecture
- **Framework**: Express.js with TypeScript in ESM format
- **API Design**: RESTful API with structured route handling
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot reloading with tsx and custom Vite integration for development mode

### Data Storage Architecture
- **Database**: PostgreSQL with connection via Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Strongly typed database schema with automatic TypeScript inference
- **Data Models**: Jobs and Applications entities with proper foreign key relationships
- **Development Fallback**: In-memory storage implementation for development/testing

### Database Schema
- **Jobs Table**: Contains job postings with fields for title, company, location, type, salary, experience level, description, requirements, and skills
- **Applications Table**: Stores job applications linked to jobs with applicant information, status tracking, and timestamps

### Authentication & Security
- **Session Management**: Express sessions with PostgreSQL session store
- **Data Validation**: Comprehensive input validation using Zod schemas
- **Type Safety**: End-to-end TypeScript coverage from database to frontend

### Development & Build System
- **Monorepo Structure**: Client, server, and shared code organization
- **Build Process**: Vite for frontend bundling, ESBuild for server compilation
- **Development**: Integrated development server with proxy setup
- **TypeScript**: Strict type checking across all application layers

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **Backend Framework**: Express.js with TypeScript support
- **Build Tools**: Vite, ESBuild, TSX for development

### Database & ORM
- **Database Driver**: @neondatabase/serverless for PostgreSQL connectivity
- **ORM**: Drizzle ORM with Drizzle Kit for migrations and schema management
- **Session Storage**: connect-pg-simple for PostgreSQL session management

### UI & Styling
- **Component Library**: Radix UI primitives (@radix-ui/react-* components)
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React icon library
- **Utilities**: class-variance-authority for component variants, clsx for conditional classes

### Development Tools
- **Validation**: Zod for runtime type validation and schema generation
- **Utilities**: date-fns for date manipulation, nanoid for ID generation
- **Replit Integration**: Custom Vite plugins for Replit development environment

### Routing & Navigation
- **Client Routing**: Wouter for lightweight routing
- **Component Navigation**: Embla Carousel for interactive UI components