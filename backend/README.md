# UrbanBliss Backend API

This is the backend API for the UrbanBliss Premium Home Rentals web application. Built with Node.js, Express, and TypeScript.

## Getting Started

### Prerequisites

You must have Node.js and npm installed. Since this workspace uses a local Node.js environment, run commands with the local Node.js added to your path.

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the API

1. Start the development server (with auto-reload):
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000` by default.

### Build and Start for Production

1. Compile the TypeScript code to JavaScript:
   ```bash
   npm run build
   ```

2. Start the built production server:
   ```bash
   npm run start
   ```

## API Endpoints

- **GET `/api/health`**: Check API status & environment.
- **GET `/api/properties`**: Retrieve lists of premium rental properties.
- **GET `/api/properties/:id`**: Retrieve details for a single property by its ID.
