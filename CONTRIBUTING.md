# Contributing to CashChain Indexer

Thank you for your interest in contributing to CashChain Indexer! We welcome contributions from the community to help build the foundational infrastructure for Bitcoin Cash.

## Getting Started

### Prerequisites
- Node.js 22+
- pnpm or npm
- Git

### Setup Development Environment

```bash
# Clone the repository
git clone https://github.com/yourusername/cashchain-indexer.git
cd cashchain-indexer

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Your Changes

- Write clean, readable code
- Follow the existing code style
- Add comments for complex logic
- Update relevant documentation

### 3. Test Your Changes

```bash
# Run tests
pnpm test

# Run linter
pnpm lint

# Format code
pnpm format
```

### 4. Commit Your Changes

```bash
git add .
git commit -m "feat: add your feature description"
```

Use conventional commit messages:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation
- `style:` for formatting
- `refactor:` for code refactoring
- `test:` for tests
- `chore:` for maintenance

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with a clear description.

## Code Style

### Frontend (React/TypeScript)
- Use functional components
- Use hooks for state management
- Follow React best practices
- Use TypeScript for type safety
- Use Tailwind CSS for styling

### Backend (Node.js/Express)
- Use ES modules
- Follow Express best practices
- Use async/await
- Add error handling
- Write meaningful comments

### General
- Use 2-space indentation
- Use semicolons
- Use single quotes for strings
- Use camelCase for variables
- Use PascalCase for components/classes

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

Example:
```
feat(api): add real-time block indexing

Implement WebSocket support for real-time block updates.
Add Socket.io integration to backend.
Update frontend to consume WebSocket events.

Closes #123
```

## Pull Request Process

1. **Update your branch** with the latest main
2. **Ensure all tests pass** (`pnpm test`)
3. **Update documentation** if needed
4. **Add meaningful PR description** with:
   - What changes you made
   - Why you made them
   - How to test the changes
   - Any breaking changes

5. **Request review** from maintainers
6. **Address feedback** and make requested changes
7. **Merge** when approved

## Reporting Issues

### Bug Reports

Include:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment (OS, Node version, etc.)
- Screenshots/logs if applicable

### Feature Requests

Include:
- Clear description of the feature
- Why it's needed
- How it should work
- Potential implementation approach

## Areas for Contribution

### High Priority
- Real Bitcoin Cash RPC integration
- PostgreSQL database migration
- Advanced search and filtering
- Rate limiting implementation
- API key management

### Medium Priority
- Additional API endpoints
- Enhanced error handling
- Performance optimization
- Documentation improvements
- Test coverage expansion

### Low Priority
- UI/UX improvements
- Code refactoring
- Developer experience enhancements
- Community examples

## Testing

### Frontend Tests
```bash
# Run frontend tests
cd client
pnpm test
```

### Backend Tests
```bash
# Run backend tests
pnpm test
```

### End-to-End Tests
```bash
# Run E2E tests
pnpm test:e2e
```

## Documentation

- Update README.md for user-facing changes
- Add comments for complex code
- Update API documentation
- Add examples for new features
- Update CHANGELOG.md

## Questions?

- Open an issue on GitHub
- Join our Telegram community
- Email: contact@cashchain.io
- Twitter: [@CashChainIO](https://twitter.com/cashchainio)

## Code of Conduct

Please note that this project is released with a [Contributor Code of Conduct](./CODE_OF_CONDUCT.md). By participating in this project you agree to abide by its terms.

## License

By contributing to CashChain Indexer, you agree that your contributions will be licensed under its MIT License.

---

Thank you for contributing to CashChain Indexer! 🚀
