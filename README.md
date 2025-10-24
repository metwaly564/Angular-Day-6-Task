# MyApp - Angular Authentication & User Management

This Angular application demonstrates template-driven forms, reactive forms, HTTP client integration, and user authentication.

## Features

### 1. Login Component (Template-driven Forms)
- **Username and password validation** - Both fields are required
- **Real-time validation error messages** - Shows validation errors when fields are invalid
- **Disabled login button** - Button is disabled when form has validation errors
- **HTTP client integration** - Validates credentials against dummyjson.com/users API
- **Authentication flow** - Stores auth status in localStorage and redirects to product list
- **Test credentials**: Username: `logant`, Password: `logantpass`

### 2. Product List Component
- **Product display** - Shows products from dummyjson.com/products API
- **Responsive design** - Bootstrap cards with hover effects
- **Navigation** - Links to add user page and logout functionality
- **Authentication guard** - Protected route requiring login

### 3. Add User Component (Reactive Forms)
- **Form validation**:
  - First name: Required, 5-10 characters
  - Last name: Required
  - Email: Required, valid email format
  - Image URL: Required
- **Real-time validation** - Shows specific error messages for each field
- **Disabled save button** - Button disabled when form is invalid
- **User table** - Displays saved users with delete functionality
- **Image display** - Shows user images with fallback for broken links

### 4. Authentication & Routing
- **Auth guard** - Protects routes requiring authentication
- **Local storage** - Stores authentication status and user data
- **Navigation** - Dynamic navigation bar with logout functionality
- **Route protection** - All main routes require authentication except login

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Angular CLI (v20.3.2)

### Installation
1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `ng serve`
4. Navigate to `http://localhost:4200/`

### Usage
1. **Login**: Use username `logant` and password `logantpass`
2. **View Products**: After login, you'll be redirected to the product list
3. **Add Users**: Navigate to "Add User" to create new users with validation
4. **Logout**: Use the logout button in the navigation

## Technical Details

### Form Types
- **Template-driven forms** (Login): Uses `ngModel` and template reference variables
- **Reactive forms** (Add User): Uses `FormGroup`, `FormControl`, and validators

### Validation
- **Required fields**: All specified fields are mandatory
- **Length validation**: First name must be 5-10 characters
- **Email validation**: Proper email format validation
- **Real-time feedback**: Validation errors show immediately when fields are touched

### API Integration
- **dummyjson.com/users**: For user authentication
- **dummyjson.com/products**: For product data display
- **HTTP Client**: Angular's HttpClient for API calls

### Styling
- **Bootstrap 5.3.0**: Responsive design and components
- **Custom CSS**: Hover effects and styling enhancements
- **Responsive layout**: Mobile-friendly design

## Development

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Testing

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).