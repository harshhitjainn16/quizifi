# 🎮 QuizFi - Learn and Earn Platform

<div align="center">

![QuizFi Banner](https://img.shields.io/badge/QuizFi-Learn%20%26%20Earn-blue?style=for-the-badge&logo=ethereum)

**A Gamified Web3 Quiz Platform Where Knowledge Pays**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-blue?logo=solidity)](https://soliditylang.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[Live Demo](#) • [Documentation](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 🌟 Overview

QuizFi is a revolutionary Web3 quiz platform that combines learning with earning. Users stake tokens to play quizzes, earn rewards for correct answers, and collect NFT badges for achievements. Built with cutting-edge blockchain technology, it creates a fair, transparent, and rewarding educational ecosystem.

### 🎯 Key Features

- **🎲 Stake & Play**: Stake QUIZ tokens to enter quizzes
- **💰 Earn Rewards**: Get rewarded for correct answers with multipliers
- **🏆 NFT Achievements**: Unlock soulbound NFT badges for milestones
- **🔥 Streak System**: Build daily streaks for bonus rewards
- **📊 Leaderboard**: Compete globally with transparent rankings
- **🎨 Beautiful UI**: Modern, responsive design with smooth animations
- **⛓️ Blockchain Secured**: All rewards and NFTs on-chain
- **🔒 Non-Custodial**: Users maintain full control of their assets

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Wagmi** - React hooks for Ethereum
- **Viem** - TypeScript Ethereum library

### Blockchain
- **Solidity 0.8.20** - Smart contract language
- **Hardhat** - Development environment
- **OpenZeppelin** - Secure contract libraries
- **Sepolia Testnet** - Testing network

### Backend & Data
- **Firebase** - Quiz data and user progress
- **IPFS** (planned) - Decentralized NFT metadata storage

---

## 📁 Project Structure

```
QuizFi/
├── contracts/              # Solidity smart contracts
│   ├── QuizToken.sol      # ERC20 reward token
│   ├── QuizNFT.sol        # ERC721 achievement badges
│   └── QuizStaking.sol    # Core quiz & staking logic
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── page.tsx       # Landing page
│   │   ├── quiz/          # Quiz pages
│   │   ├── leaderboard/   # Leaderboard page
│   │   └── profile/       # User profile
│   ├── components/        # React components
│   │   ├── layout/        # Layout components
│   │   └── quiz/          # Quiz components
│   └── lib/               # Utilities & configs
│       ├── wagmi.ts       # Wagmi configuration
│       ├── contracts.ts   # Contract ABIs & addresses
│       ├── firebase.ts    # Firebase setup
│       └── quiz.ts        # Quiz data management
├── scripts/               # Deployment scripts
└── hardhat.config.js      # Hardhat configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm/yarn
- **MetaMask** or compatible Web3 wallet
- **Git**

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/quizfi.git
cd quizfi
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Fill in your configuration:

```env
# Web3Auth (Get from https://dashboard.web3auth.io/)
NEXT_PUBLIC_WEB3AUTH_CLIENT_ID=your_web3auth_client_id

# Firebase (Get from https://console.firebase.google.com/)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Network (Alchemy/Infura)
NEXT_PUBLIC_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/your_key
NEXT_PUBLIC_CHAIN_ID=11155111

# Deployment
PRIVATE_KEY=your_private_key
ALCHEMY_API_KEY=your_alchemy_api_key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### 4️⃣ Compile Smart Contracts

```bash
npm run compile
```

### 5️⃣ Deploy to Testnet

```bash
# Start local Hardhat node (for testing)
npm run deploy:local

# OR deploy to Sepolia testnet
npm run deploy:testnet
```

**Important**: Copy the deployed contract addresses to your `.env` file:

```env
NEXT_PUBLIC_QUIZ_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_QUIZ_STAKING_ADDRESS=0x...
NEXT_PUBLIC_QUIZ_NFT_ADDRESS=0x...
```

### 6️⃣ Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

---

## 🎮 How to Play

### For Players

1. **Connect Wallet** - Use MetaMask or any Web3 wallet
2. **Get QUIZ Tokens** - Acquire test tokens from faucet
3. **Choose a Quiz** - Browse by category and difficulty
4. **Stake Tokens** - Stake required amount to enter
5. **Answer Questions** - Complete the quiz within time limit
6. **Earn Rewards** - Get QUIZ tokens for correct answers
7. **Collect NFTs** - Unlock achievement badges

### Reward System

- **Base Reward**: 5 QUIZ per question
- **Stake Multiplier**: Higher stakes = higher rewards
- **Perfect Score Bonus**: +10 QUIZ for 100% accuracy
- **Streak Bonus**: Daily streak multipliers
- **Passing Score**: 50%+ to get stake back
- **No Platform Fees**: 100% free to play (only blockchain gas fees apply)

### NFT Badges

| Badge | Requirement |
|-------|-------------|
| 🥉 **Beginner** | 10 quizzes completed |
| 🥈 **Intermediate** | 50 quizzes completed |
| 🥇 **Expert** | 100 quizzes completed |
| 💎 **Master** | 500 quizzes completed |
| 👑 **Legend** | 1000 quizzes completed |
| 🔥 **Week Streak** | 7-day streak |
| ⚡ **Month Streak** | 30-day streak |
| ⭐ **Perfect Score** | 100% on any quiz |
| 🏆 **Top Scorer** | #1 on leaderboard |

---

## 🔧 Smart Contract Architecture

### QuizToken (ERC20)
- **Total Supply**: 1 billion QUIZ
- **Mintable**: By authorized contracts
- **Burnable**: Users can burn their tokens
- **Use Cases**: Staking, rewards, governance

### QuizNFT (ERC721)
- **Soulbound**: Non-transferable badges
- **Achievement-Based**: Minted on milestones
- **Metadata**: Stored on IPFS (planned)
- **9 Badge Types**: From Beginner to Legend

### QuizStaking
- **Stake Range**: 10-1000 QUIZ per quiz
- **Session Management**: Unique session IDs
- **Reward Calculation**: Dynamic based on performance
- **Streak Tracking**: Daily participation rewards
- **Leaderboard**: On-chain player rankings

---

## 🧪 Testing

Run smart contract tests:

```bash
npm run test
```

Example test output:
```
  QuizToken
    ✓ Should mint initial supply to owner
    ✓ Should allow minting by authorized minter
    ✓ Should not exceed max supply

  QuizStaking
    ✓ Should start quiz with valid stake
    ✓ Should calculate rewards correctly
    ✓ Should update streak on daily play
```

---

## 📊 Gas Optimization

Our contracts are optimized for minimal gas usage:

| Function | Estimated Gas |
|----------|---------------|
| Start Quiz | ~80,000 |
| Complete Quiz | ~120,000 |
| Claim Rewards | ~45,000 |
| Mint NFT | ~85,000 |

---

## 🌐 Deployment

### Testnet Deployment (Sepolia)

```bash
npm run deploy:testnet
```

### Mainnet Deployment (Production)

⚠️ **Before mainnet deployment**:
1. Audit smart contracts
2. Test thoroughly on testnet
3. Prepare multisig wallet for ownership
4. Set up monitoring and alerts

```bash
npm run deploy:mainnet
```

---

## 🎨 UI/UX Highlights

- **Cyber-themed Design**: Futuristic glassmorphism UI
- **Responsive**: Mobile-first, works on all devices
- **Animations**: Smooth transitions with Framer Motion
- **Dark Mode**: Easy on the eyes
- **Real-time Updates**: Instant feedback on actions
- **Loading States**: Clear progress indicators

---

## 🔐 Security Features

- ✅ **ReentrancyGuard**: Prevents reentrancy attacks
- ✅ **Access Control**: Role-based permissions
- ✅ **Input Validation**: All inputs sanitized
- ✅ **SafeMath**: Overflow protection (Solidity 0.8+)
- ✅ **Pausable**: Emergency stop mechanism
- ✅ **Non-Custodial**: Users control their funds

---

## 🗺️ Roadmap

### Phase 1: MVP (Current)
- [x] Core smart contracts
- [x] Quiz interface
- [x] Staking mechanism
- [x] NFT badges
- [x] Basic leaderboard

### Phase 2: Enhancement (Q1 2025)
- [ ] AI-powered quiz generation
- [ ] Social features (challenges, tournaments)
- [ ] Mobile app (React Native)
- [ ] Multi-language support

### Phase 3: Expansion (Q2 2025)
- [ ] DAO governance
- [ ] Quiz marketplace (creators can publish)
- [ ] Token economy enhancements
- [ ] Cross-chain support

### Phase 4: Scale (Q3 2025)
- [ ] Enterprise partnerships
- [ ] Educational institutions integration
- [ ] Certification NFTs
- [ ] Mainnet launch

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Write tests for new features
- Update documentation
- Use conventional commits
- Ensure all tests pass

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **OpenZeppelin** - Secure smart contract libraries
- **Wagmi Team** - React hooks for Ethereum
- **Next.js Team** - Amazing React framework
- **Tailwind CSS** - Utility-first CSS framework
- **Community** - All contributors and supporters

---

## 📧 Contact

- **Website**: [quizfi.io](#)
- **Twitter**: [@QuizFiProtocol](#)
- **Discord**: [Join our community](#)
- **Email**: hello@quizfi.io

---

<div align="center">

**Built with ❤️ for the Web3 community**

⭐ Star us on GitHub — it helps!

[⬆ Back to Top](#-quizfi---learn-and-earn-platform)

</div>
