# Overview

This is a Google Merch Store clone called "The Look Store" - an e-commerce platform built with modern web technologies. The application provides a premium shopping experience with product browsing, filtering, and search functionality. It integrates with Google's BigQuery public dataset (thelook_ecommerce) to provide real product data, creating a realistic e-commerce experience with authentic fashion and accessory products.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for home, categories, and product listings
- **State Management**: TanStack React Query for server state management and API data caching
- **UI Framework**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **Styling**: Tailwind CSS with custom design system following Google's design language
- **Layout**: Responsive design with mobile-first approach, supporting light/dark themes

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Design**: RESTful endpoints with focus on product data retrieval and filtering
- **Data Processing**: Custom BigQuery service layer for querying Google's public e-commerce dataset
- **Session Management**: In-memory storage for cart management and user sessions
- **File Structure**: Modular architecture with separate routes, services, and storage layers

## Data Integration
- **Primary Data Source**: Google BigQuery public dataset (bigquery-public-data.thelook_ecommerce)
- **Data Models**: Users, products, and inventory items following BigQuery schema structure
- **Local Storage**: In-memory storage for cart persistence and user session data
- **Image Strategy**: Deterministic Unsplash image generation based on product categories and names

## Design System
- **Reference**: Google Merch Store design language with clean, minimal aesthetics
- **Color Scheme**: Neutral palette with support for light/dark modes
- **Typography**: Inter and Roboto fonts with defined hierarchy for headings and body text
- **Component Library**: Comprehensive UI components including product cards, filters, navigation, and forms
- **Responsive Grid**: 4-column desktop, 2-column tablet, 1-column mobile layout for product displays

## Development Workflow
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: Full TypeScript integration across frontend, backend, and shared schemas
- **Development Tools**: Hot module replacement, error overlay, and development banner integration
- **Path Mapping**: Organized imports with aliases for components, utilities, and shared code

# External Dependencies

## Core Services
- **Google Cloud BigQuery**: Primary data source using public thelook_ecommerce dataset for authentic product catalog
- **Unsplash Images**: Deterministic product image generation for visual consistency
- **Google Fonts**: Inter and Roboto font families for typography

## Development & Build Tools
- **Neon Database**: Configured for PostgreSQL with Drizzle ORM (DATABASE_URL required)
- **Replit Integration**: Development environment support with cartographer and runtime error handling
- **Vite Plugins**: React support, runtime error overlay, and development tooling

## UI & Styling Libraries
- **Radix UI**: Complete set of accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe component variant management

## Data & State Management
- **TanStack React Query**: Server state management with caching and synchronization
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **React Hook Form**: Form handling with validation support
- **Zod**: Schema validation for type-safe data structures

## Additional Integrations
- **Wouter**: Lightweight routing library for single-page application navigation
- **Date-fns**: Date manipulation and formatting utilities
- **Nanoid**: Unique identifier generation for sessions and entities