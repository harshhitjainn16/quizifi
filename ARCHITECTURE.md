# 🏗️ QuizFi Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                          USER INTERFACE                          │
│                         (Next.js 14 App)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │              │  │              │  │              │          │
│  │   Landing    │  │     Quiz     │  │  Leaderboard │          │
│  │     Page     │  │   Interface  │  │    & Profile │          │
│  │              │  │              │  │              │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│         └────────┬────────┴────────┬────────┘                   │
│                  │                 │                            │
│         ┌────────▼─────────────────▼────────┐                   │
│         │     Shared Components              │                   │
│         │  (Navbar, Cards, Buttons)          │                   │
│         └────────────────────────────────────┘                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │   Web3 Layer      │
                    │  (Wagmi + Viem)   │
                    └─────────┬─────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
┌───────▼────────┐   ┌────────▼────────┐   ┌───────▼────────┐
│  QuizToken     │   │  QuizStaking    │   │   QuizNFT      │
│   (ERC20)      │   │   (Core Logic)  │   │   (ERC721)     │
├────────────────┤   ├─────────────────┤   ├────────────────┤
│ - Mint         │   │ - Start Quiz    │   │ - Mint Badge   │
│ - Burn         │   │ - Complete Quiz │   │ - Get Badges   │
│ - Transfer     │   │ - Claim Rewards │   │ - Check Owned  │
│ - Approve      │   │ - Track Streak  │   │ - Non-Transfer │
└────────────────┘   └─────────────────┘   └────────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │   Blockchain      │
                    │  (Ethereum L2)    │
                    └───────────────────┘
```

---

## Data Flow - Taking a Quiz

```
┌──────────┐
│  USER    │
└────┬─────┘
     │
     │ 1. Browse Quizzes
     │
     ▼
┌────────────────┐
│  Quiz Page     │────────────────┐
│  (Frontend)    │                │
└────┬───────────┘                │
     │                            │ Fetch Quiz Data
     │ 2. Select Quiz             │
     │                            ▼
     ▼                      ┌──────────┐
┌────────────────┐          │ Firebase │
│ Approve Tokens │          └──────────┘
└────┬───────────┘
     │
     │ 3. approve(stakingContract, stakeAmount)
     │
     ▼
┌────────────────┐
│  QuizToken     │
│   Contract     │
└────┬───────────┘
     │
     │ Approval Success
     │
     ▼
┌────────────────┐
│ Start Quiz     │
└────┬───────────┘
     │
     │ 4. startQuiz(stakeAmount)
     │
     ▼
┌────────────────┐
│ QuizStaking    │
│   Contract     │────────────┐
└────┬───────────┘            │ Transfer tokens
     │                        │
     │ Return sessionId       ▼
     │                  ┌──────────┐
     ▼                  │QuizToken │
┌────────────────┐      │Contract  │
│ Quiz Interface │      └──────────┘
│  (Gameplay)    │
└────┬───────────┘
     │
     │ 5. Answer Questions
     │
     ▼
┌────────────────┐
│ Submit Answers │
└────┬───────────┘
     │
     │ 6. completeQuiz(sessionId, correct, total)
     │
     ▼
┌────────────────┐
│ QuizStaking    │
│   Contract     │
└────┬───────────┘
     │
     ├────────────┐
     │            │
     │            │ Update Stats
     ▼            │
┌────────────┐    │
│ Calculate  │    │
│  Rewards   │    │
└────┬───────┘    │
     │            │
     │            ▼
     │      ┌──────────┐
     │      │ Update   │
     │      │ Streak   │
     │      └────┬─────┘
     │           │
     │           │ Check Milestones
     │           │
     │           ▼
     │      ┌──────────┐
     │      │ Mint NFT │
     │      │  Badge?  │
     │      └────┬─────┘
     │           │
     └───────────┼─────────────┐
                 │             │
                 ▼             ▼
            ┌─────────┐   ┌─────────┐
            │QuizNFT  │   │Add to   │
            │Contract │   │Balance  │
            └─────────┘   └────┬────┘
                               │
                               ▼
                          ┌─────────┐
                          │ Show    │
                          │Results  │
                          └─────────┘
```

---

## Smart Contract Interactions

```
┌─────────────────────────────────────────────────────────────┐
│                    QuizStaking (Core)                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐         ┌──────────────┐                 │
│  │  startQuiz() │         │completeQuiz()│                 │
│  └──────┬───────┘         └──────┬───────┘                 │
│         │                        │                          │
│         ├────────────────────────┼────────────┐             │
│         │                        │            │             │
│         ▼                        ▼            ▼             │
│  ┌──────────────┐    ┌──────────────┐  ┌──────────┐       │
│  │transferFrom()│    │   Update     │  │mintBadge()│       │
│  │  QuizToken   │    │   Stats      │  │ QuizNFT  │       │
│  └──────┬───────┘    └──────────────┘  └────┬─────┘       │
│         │                                    │              │
│         ▼                                    ▼              │
│  ┌──────────────┐                    ┌──────────────┐      │
│  │  Tokens      │                    │ NFT Minted   │      │
│  │  Staked      │                    │  (If earned) │      │
│  └──────────────┘                    └──────────────┘      │
│                                                              │
│  ┌──────────────┐                                           │
│  │claimRewards()│                                           │
│  └──────┬───────┘                                           │
│         │                                                    │
│         ▼                                                    │
│  ┌──────────────┐                                           │
│  │  transfer()  │                                           │
│  │  QuizToken   │                                           │
│  └──────┬───────┘                                           │
│         │                                                    │
│         ▼                                                    │
│  ┌──────────────┐                                           │
│  │   Rewards    │                                           │
│  │   Claimed    │                                           │
│  └──────────────┘                                           │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## State Management Flow

```
┌────────────────────────────────────────┐
│         Blockchain State               │
│  (Source of Truth - Immutable)         │
├────────────────────────────────────────┤
│ - Token Balances                       │
│ - Quiz Sessions                        │
│ - Player Stats                         │
│ - NFT Ownership                        │
│ - Rewards Pool                         │
└───────────────┬────────────────────────┘
                │
                │ Read via Wagmi Hooks
                │
                ▼
┌────────────────────────────────────────┐
│        React State (Frontend)          │
├────────────────────────────────────────┤
│ - Current Quiz Data                    │
│ - User Answers                         │
│ - UI State (loading, errors)           │
│ - Cached Blockchain Data               │
└────────────────┬───────────────────────┘
                 │
                 │ Display to User
                 │
                 ▼
┌────────────────────────────────────────┐
│         User Interface                 │
│  (Next.js Components)                  │
└────────────────────────────────────────┘
```

---

## Security Architecture

```
┌─────────────────────────────────────────┐
│         Security Layers                  │
└─────────────────────────────────────────┘

Layer 1: Smart Contract Security
┌─────────────────────────────────────────┐
│ ✅ ReentrancyGuard on state changes     │
│ ✅ Access Control (Ownable)             │
│ ✅ Input Validation                     │
│ ✅ Safe Math (Solidity 0.8+)            │
│ ✅ Emergency Pause                      │
└─────────────────────────────────────────┘

Layer 2: Frontend Security
┌─────────────────────────────────────────┐
│ ✅ Input Sanitization                   │
│ ✅ XSS Prevention                       │
│ ✅ CSRF Protection                      │
│ ✅ Environment Variables                │
│ ✅ Secure API Calls                     │
└─────────────────────────────────────────┘

Layer 3: Wallet Security
┌─────────────────────────────────────────┐
│ ✅ Non-Custodial (User Controls Keys)   │
│ ✅ Transaction Signing Required         │
│ ✅ Approval Flow for Tokens             │
│ ✅ Clear Transaction Messages           │
└─────────────────────────────────────────┘

Layer 4: Network Security
┌─────────────────────────────────────────┐
│ ✅ HTTPS Only                           │
│ ✅ Rate Limiting                        │
│ ✅ DDoS Protection                      │
│ ✅ Secure RPC Endpoints                 │
└─────────────────────────────────────────┘
```

---

## Gas Optimization Strategy

```
┌─────────────────────────────────────────┐
│      Gas Optimization Techniques        │
└─────────────────────────────────────────┘

1. Storage Optimization
   ├─ Pack variables into 32-byte slots
   ├─ Use uint256 over smaller uints
   └─ Minimize storage writes

2. Function Optimization
   ├─ Use view/pure where possible
   ├─ Batch operations when feasible
   └─ Optimize loops

3. Event Optimization
   ├─ Use indexed parameters wisely
   ├─ Emit events over storing data
   └─ Off-chain indexing

4. Code Optimization
   ├─ Use libraries for common operations
   ├─ Remove dead code
   └─ Optimize require messages

Results:
┌────────────────────┬──────────┐
│ Function           │ Gas Cost │
├────────────────────┼──────────┤
│ Start Quiz         │  ~80,000 │
│ Complete Quiz      │ ~120,000 │
│ Claim Rewards      │  ~45,000 │
│ Mint NFT           │  ~85,000 │
└────────────────────┴──────────┘
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────┐
│         Development Flow                 │
└─────────────────────────────────────────┘

Local Development
┌─────────────────┐
│ Hardhat Node    │
│ (localhost:8545)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Deploy Contracts│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Test Frontend   │
│ (localhost:3000)│
└─────────────────┘

Testnet Deployment
┌─────────────────┐
│ Sepolia Network │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Deploy & Verify │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Deploy Frontend │
│ (Vercel/Netlify)│
└─────────────────┘

Production
┌─────────────────┐
│ Mainnet         │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Audit Contracts │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Deploy Mainnet  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Production App  │
└─────────────────┘
```

---

## Component Hierarchy

```
App (layout.tsx)
│
├── Providers (Web3)
│   └── WagmiProvider
│       └── QueryClientProvider
│
├── Navbar (All Pages)
│   ├── Logo
│   ├── Navigation Links
│   └── Wallet Connect
│
├── Landing Page
│   ├── Hero Section
│   ├── Stats Display
│   ├── Features Grid
│   └── CTA Section
│
├── Quiz Page
│   ├── Category Filter
│   ├── Difficulty Filter
│   └── Quiz Cards
│       ├── Quiz Info
│       ├── Stake Amount
│       └── Start Button
│
├── Quiz Detail Page
│   └── QuizInterface
│       ├── Question Display
│       ├── Answer Options
│       ├── Timer
│       ├── Progress Bar
│       └── Submit Button
│
├── Leaderboard Page
│   ├── Top 3 Podium
│   └── Full Rankings Table
│
└── Profile Page
    ├── User Info
    ├── Stats Grid
    ├── NFT Badge Gallery
    └── Claim Rewards Button
```

---

## Database Schema (Firebase)

```
collections/
│
├── quizzes/
│   └── {quizId}
│       ├── title: string
│       ├── category: string
│       ├── difficulty: string
│       ├── requiredStake: number
│       ├── estimatedTime: number
│       ├── description: string
│       └── questions: array
│           └── {questionId}
│               ├── question: string
│               ├── options: array[string]
│               ├── correctAnswer: number
│               ├── explanation: string
│               └── points: number
│
├── categories/
│   └── {categoryId}
│       ├── name: string
│       ├── description: string
│       ├── icon: string
│       └── quizCount: number
│
└── users/ (optional)
    └── {walletAddress}
        ├── displayName: string
        ├── createdAt: timestamp
        ├── lastActive: timestamp
        └── preferences: object
```

---

This architecture provides:
✅ Scalability  
✅ Security  
✅ Maintainability  
✅ Performance  
✅ User Experience  

All working together to create a production-ready platform! 🚀
