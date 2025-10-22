# NestJS Webhook Service

A robust, scalable webhook service built with NestJS that handles multiple webhook endpoints with queue-based processing using BullMQ and Redis.

## Features

- 🚀 **Multiple Webhook Endpoints**: Support for different webhook providers (Wispay, BBB, MinIO)
- ⚡ **Queue-based Processing**: Asynchronous processing using BullMQ and Redis
- 🔧 **Configurable**: Easy configuration through environment variables
- 🐳 **Docker Ready**: Complete Docker and Docker Compose setup
- 📝 **TypeScript**: Full TypeScript support with proper typing
- 🧪 **Testing**: Built-in testing setup with Jest
- 🔒 **Secure**: Input validation and CORS configuration

## Supported Webhook Providers

- **Wispay Webhook**: Payment processing webhooks
- **BBB Webhook**: BigBlueButton meeting webhooks  
- **MinIO Webhook**: File storage webhooks

## Prerequisites

- Node.js (v20 or higher)
- Redis server
- Docker and Docker Compose (optional)

## Installation

### Using Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd nestjs-webhook-service
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Update the `.env` file with your configuration:
```env
APP_PORT=3002
BACKEND_API_URL=http://localhost:3000
REDIS_URL=redis://localhost:6379
```

4. Start the service:
```bash
docker-compose up -d
```

### Manual Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Update the `.env` file with your configuration

4. Start Redis server

5. Run the application:
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## API Endpoints

### Webhook Endpoints

- `POST /wispay-webhook` - Wispay payment webhooks
- `POST /bbb-webhook` - BigBlueButton meeting webhooks
- `POST /minio-webhook` - MinIO file storage webhooks

All webhook endpoints return:
```json
{
  "status": 200,
  "message": "success",
  "data": null
}
```

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `APP_PORT` | Application port | `3002` |
| `BACKEND_API_URL` | Backend API URL | `http://localhost:3000` |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379` |
| `NODE_ENV` | Environment | `development` |

## Development

### Available Scripts

- `npm run start:dev` - Start in development mode with hot reload
- `npm run build` - Build the application
- `npm run start:prod` - Start in production mode
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Project Structure

```
src/
├── commons/
│   └── constants/
│       └── bullmq.constant.ts    # Queue and job constants
├── modules/
│   ├── wispay-webhook/           # Wispay webhook module
│   ├── bbb-webhook/              # BBB webhook module
│   ├── minio-webhooks/           # MinIO webhook module
│   ├── config/                   # Configuration module
│   ├── consumers/                # Queue consumers
│   └── internal-services/        # Internal services
├── app.controller.ts             # Main app controller
├── app.module.ts                 # Main app module
├── app.service.ts                # Main app service
└── main.ts                       # Application entry point
```

## Queue Processing

The service uses BullMQ for queue processing:

- **Wispay Queue**: Processes payment webhook data
- **BBB Queue**: Processes meeting webhook data  
- **MinIO Queue**: Processes file storage webhook data

Each queue processes data asynchronously and can be monitored through Redis.

## Testing

Run the test suite:

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Docker

### Development
```bash
docker-compose up -d
```

### Production
```bash
docker build -t nestjs-webhook-service .
docker run -p 3002:3002 nestjs-webhook-service
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.