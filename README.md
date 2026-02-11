# bingeo-content-service

Content metadata, uploads, video processing

## Quick Start

```bash
# Install dependencies
bun install

# Start development server
bun dev

# Run tests
bun test

# Run tests with coverage
bun test --coverage

# Lint
bun lint
```

## Architecture

This service follows Pragmatic Clean Architecture:

- `src/domain/` - Business rules and entities (no dependencies)
- `src/usecases/` - Application workflows
- `src/adapters/` - Database, cache, external APIs
- `src/http/` - HTTP routes and handlers
- `src/config/` - Environment configuration
