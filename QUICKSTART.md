# 🎯 QuizFi - Quick Reference

## 🚀 One-Command Setup

```bash
# Clone, install, and setup
git clone https://github.com/yourusername/quizfi.git && cd quizfi && npm install && cp .env.example .env
```

Then edit `.env` with your keys and run:

```bash
npm run compile && npm run deploy:testnet && npm run dev
```

---

## 📋 Essential Commands

### Development
```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Lint code
```

### Smart Contracts
```bash
npm run compile          # Compile contracts
npm run test             # Run contract tests
npm run deploy:local     # Deploy to local network
npm run deploy:testnet   # Deploy to Sepolia
```

---

## 🔑 Quick API Reference

### QuizToken Contract

```solidity
// Read Functions
balanceOf(address account) → uint256
allowance(address owner, address spender) → uint256

// Write Functions
approve(address spender, uint256 amount)
transfer(address to, uint256 amount)
```

### QuizStaking Contract

```solidity
// Start a quiz
startQuiz(uint256 stakeAmount) → bytes32 sessionId

// Complete quiz
completeQuiz(bytes32 sessionId, uint256 correctAnswers, uint256 totalQuestions)

// Claim rewards
claimRewards()

// View stats
getPlayerStats(address player) → (uint256, uint256, uint256, uint256, uint256, uint256)
getPendingRewards(address player) → uint256
```

### QuizNFT Contract

```solidity
// Mint badge
mintBadge(address to, BadgeType badgeType, uint256 value, string uri)

// Get user badges
getUserBadges(address user) → uint256[]

// Badge Types
0 = BEGINNER
1 = INTERMEDIATE
2 = EXPERT
3 = MASTER
4 = LEGEND
5 = STREAK_WEEK
6 = STREAK_MONTH
7 = PERFECT_SCORE
8 = TOP_SCORER
```

---

## 🎮 User Flow

```
1. Connect Wallet
   ↓
2. Get QUIZ Tokens
   ↓
3. Browse Quizzes
   ↓
4. Select Quiz → Approve Tokens → Stake
   ↓
5. Answer Questions
   ↓
6. Submit & Get Results
   ↓
7. Claim Rewards
   ↓
8. Check Leaderboard & Profile
```

---

## 📊 Reward Calculation

```typescript
// Base formula
baseReward = (5 QUIZ × correctAnswers) / totalQuestions

// Stake multiplier
stakeMultiplier = (stakeAmount × 10) / minStake

// Final reward
reward = (baseReward × stakeMultiplier) / 10

// Perfect score bonus
if (correctAnswers === totalQuestions) {
  reward += 10 QUIZ
}

// Example:
// - 5/5 correct, 100 QUIZ stake
// - Base: (5 × 5) / 5 = 5 QUIZ
// - Multiplier: (100 × 10) / 10 = 100
// - Reward: (5 × 100) / 10 = 50 QUIZ
// - Perfect bonus: +10 QUIZ
// - Total: 60 QUIZ
```

---

## 🔧 Environment Variables

```env
# Required
NEXT_PUBLIC_WEB3AUTH_CLIENT_ID=
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_RPC_URL=
PRIVATE_KEY=

# After Deployment
NEXT_PUBLIC_QUIZ_TOKEN_ADDRESS=
NEXT_PUBLIC_QUIZ_STAKING_ADDRESS=
NEXT_PUBLIC_QUIZ_NFT_ADDRESS=

# Optional
OPENAI_API_KEY=                    # For AI features
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=  # For WalletConnect
```

---

## 🐛 Common Fixes

**Module not found**
```bash
rm -rf node_modules package-lock.json && npm install
```

**Contract not deployed**
```bash
npm run deploy:testnet
# Copy addresses to .env
```

**Transaction failed**
- Check gas in MetaMask
- Verify token approval
- Confirm contract addresses

**Quiz not loading**
- Check Firebase config
- Verify network connection
- Check browser console

---

## 📱 Testing Checklist

- [ ] Connect wallet
- [ ] Check token balance
- [ ] Approve tokens
- [ ] Start quiz
- [ ] Answer questions
- [ ] Submit quiz
- [ ] Claim rewards
- [ ] View NFT badges
- [ ] Check leaderboard
- [ ] View profile stats

---

## 🎯 Demo Tips

1. **Prepare test wallet** with ETH & QUIZ tokens
2. **Clear browser cache** before demo
3. **Have backup** wallet ready
4. **Test on mobile** device
5. **Screenshot** successful transactions
6. **Note contract addresses** for verification

---

## 📞 Support

- **Docs**: README.md, SETUP.md
- **Issues**: GitHub Issues
- **Discord**: [Join server]
- **Email**: hello@quizfi.io

---

**Last Updated**: 2025-10-30
