# Contributing to QuizFi

First off, thank you for considering contributing to QuizFi! 🎉

## 🌟 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (OS, Node version, browser)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear title**
- **Provide detailed description**
- **Explain why this would be useful**
- **Include mockups** (if UI related)

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** following our coding standards
3. **Add tests** for new features
4. **Update documentation** as needed
5. **Ensure tests pass**: `npm test`
6. **Lint your code**: `npm run lint`
7. **Submit your PR**

## 📝 Coding Standards

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow ESLint configuration
- Use meaningful variable names
- Add JSDoc comments for functions
- Prefer functional components

```typescript
// Good ✅
const handleSubmit = async (data: QuizData): Promise<void> => {
  // Implementation
}

// Bad ❌
const submit = (d: any) => {
  // Implementation
}
```

### Solidity

- Follow Solidity style guide
- Use NatSpec comments
- Include security considerations
- Optimize for gas efficiency

```solidity
// Good ✅
/**
 * @notice Starts a new quiz session
 * @param stakeAmount Amount of tokens to stake
 * @return sessionId Unique identifier for the session
 */
function startQuiz(uint256 stakeAmount) external returns (bytes32 sessionId) {
    // Implementation
}
```

### Git Commit Messages

Use conventional commits:

```
feat: add streak multiplier system
fix: resolve token approval issue
docs: update README installation steps
style: format code with prettier
refactor: optimize quiz loading
test: add unit tests for staking
chore: update dependencies
```

## 🧪 Testing

### Running Tests

```bash
# Smart contract tests
npm run test

# Frontend tests (when available)
npm run test:frontend

# All tests
npm run test:all
```

### Writing Tests

- Write tests for all new features
- Ensure edge cases are covered
- Mock external dependencies
- Aim for >80% code coverage

## 🔐 Security

- Never commit private keys or secrets
- Use `.env` for configuration
- Report security issues privately to: security@quizfi.io
- Follow smart contract security best practices

## 📖 Documentation

- Update README.md for user-facing changes
- Update SETUP.md for setup process changes
- Add JSDoc/NatSpec comments
- Include code examples where helpful

## 🎨 UI/UX Guidelines

- Follow existing design patterns
- Ensure mobile responsiveness
- Add loading states for async operations
- Include error handling and user feedback
- Use Tailwind CSS classes

## 📦 Project Structure

```
src/
├── app/              # Next.js pages
├── components/       # Reusable components
├── lib/              # Utilities and helpers
└── hooks/            # Custom React hooks

contracts/            # Solidity contracts
scripts/              # Deployment scripts
test/                 # Contract tests
```

## 🚀 Development Workflow

1. **Create an issue** describing what you'll work on
2. **Fork and branch**: `git checkout -b feature/my-feature`
3. **Make changes** with clear commits
4. **Test thoroughly**
5. **Push to your fork**
6. **Open a pull request**
7. **Respond to feedback**
8. **Get merged!** 🎉

## ⚖️ License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 💬 Questions?

- Join our [Discord](#)
- Open a [Discussion](https://github.com/yourusername/quizfi/discussions)
- Tweet us [@QuizFiProtocol](#)

---

**Thank you for contributing to QuizFi! 💙**
