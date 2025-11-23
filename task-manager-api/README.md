# Task Manager API

A simple REST API built with NestJS for managing tasks. This project serves as a learning playground for exploring NestJS fundamentals including controllers, services, dependency injection, and TypeScript integration.

## 📋 Features

- **Get All Tasks**: Retrieve a list of all tasks
- **Create Task**: Add new tasks to the collection
- **In-Memory Storage**: Tasks are stored in memory (resets on server restart)
- **TypeScript Support**: Fully typed with DTOs and custom types
- **Testing Setup**: Unit and E2E tests configured with Jest

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd task-manager-api
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

## 📚 API Endpoints

### Get All Tasks
```
GET /tasks
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Task One",
    "completed": false
  },
  {
    "id": 2,
    "title": "Task Two",
    "completed": true
  }
]
```

### Create a Task
```
POST /tasks
```

**Request Body:**
```json
{
  "title": "New Task",
  "completed": false
}
```

**Response:**
```json
{
  "message": "Task created successfully"
}
```

## 🏗️ Project Structure

```
src/
├── app.module.ts          # Root application module
├── main.ts               # Application entry point
└── tasks/
    ├── task.dto.ts       # Data Transfer Object for Task
    ├── tasks.controller.ts   # HTTP route handlers
    ├── tasks.service.ts     # Business logic
    ├── tasks.module.ts      # Tasks feature module
    └── *.spec.ts           # Unit tests
utils/
└── types.ts              # Custom TypeScript types
test/
└── app.e2e-spec.ts       # End-to-end tests
```

## 🛠️ Key NestJS Concepts Explored

### 1. Controllers
- HTTP route handling with decorators (`@Get()`, `@Post()`)
- Request body parsing with `@Body()` decorator
- Response handling

### 2. Services
- Business logic encapsulation
- Dependency injection with `@Injectable()`
- In-memory data management

### 3. Modules
- Feature organization with `@Module()` decorator
- Provider registration and dependency management

### 4. DTOs and Types
- Data validation and type safety
- Custom TypeScript types for request/response shapes

### 5. Testing
- Unit testing with Jest
- End-to-end testing setup
- Mocking and test coverage

## 🧪 Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:prod` - Start in production mode
- `npm run build` - Build the application
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage
- `npm run test:e2e` - Run end-to-end tests
- `npm run lint` - Lint and fix code
- `npm run format` - Format code with Prettier

## 📦 Dependencies

### Core Dependencies
- **@nestjs/common** - Common NestJS utilities and decorators
- **@nestjs/core** - Core NestJS framework
- **@nestjs/platform-express** - Express platform adapter
- **reflect-metadata** - Metadata reflection for decorators
- **rxjs** - Reactive extensions for JavaScript

### Development Dependencies
- **TypeScript** - Type-safe JavaScript
- **Jest** - Testing framework
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 🎯 Learning Objectives Covered

- Setting up a NestJS project from scratch
- Understanding the MVC pattern in NestJS
- Implementing REST API endpoints
- Working with dependency injection
- Creating and using DTOs
- Writing unit and integration tests
- TypeScript integration and best practices

## 🔮 Future Enhancements

- [ ] Add database integration (MongoDB/PostgreSQL)
- [ ] Implement task update and delete functionality
- [ ] Add input validation with class-validator
- [ ] Implement authentication and authorization
- [ ] Add task filtering and pagination
- [ ] Create OpenAPI/Swagger documentation
- [ ] Add logging with NestJS Logger
- [ ] Implement task categories and tags

## 📝 Notes

This is a learning project focused on understanding NestJS fundamentals. The current implementation uses in-memory storage, which means all data is lost when the server restarts. This is intentional for learning purposes and simplicity.

---

Built with ❤️ using [NestJS](https://nestjs.com/) - A progressive Node.js framework for building efficient and scalable server-side applications.