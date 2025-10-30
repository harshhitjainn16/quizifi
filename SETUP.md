# QuizFi - Setup Guide

## 🚀 Quick Start Guide

### Prerequisites Checklist
- [ ] Node.js 18+ installed
- [ ] MetaMask wallet installed
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

---

## 📝 Step-by-Step Setup

### 1. Get Web3Auth Client ID

1. Go to [Web3Auth Dashboard](https://dashboard.web3auth.io/)
2. Sign up / Login
3. Create a new project
4. Copy the **Client ID**
5. Add to `.env`: `NEXT_PUBLIC_WEB3AUTH_CLIENT_ID=your_id`

### 2. Setup Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Add a Web App
4. Copy all config values to `.env`:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   ```
5. Enable Firestore Database
6. Create collections:
   - `quizzes`
   - `categories`
   - `users`

### 3. Get Alchemy API Key

1. Go to [Alchemy](https://www.alchemy.com/)
2. Create account
3. Create a new app (Sepolia network)
4. Copy the API key
5. Update `.env`:
   ```env
   NEXT_PUBLIC_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
   ALCHEMY_API_KEY=YOUR_KEY
   ```

### 4. Get Etherscan API Key

1. Go to [Etherscan](https://etherscan.io/)
2. Register account
3. Go to API Keys section
4. Create new API key
5. Add to `.env`: `ETHERSCAN_API_KEY=your_key`

### 5. Setup Wallet for Deployment

⚠️ **NEVER share your private key!**

**For Development:**
```bash
# Create a new test wallet in MetaMask
# Export private key (Settings > Security & Privacy > Show Private Key)
# Add to .env (DO NOT COMMIT THIS FILE!)
PRIVATE_KEY=your_private_key_here
```

**For Production:**
- Use a hardware wallet
- Use a multisig wallet
- Never store private keys in code

### 6. Get Test ETH

For Sepolia testnet:
1. Go to [Sepolia Faucet](https://sepoliafaucet.com/)
2. Enter your wallet address
3. Request test ETH
4. Wait for confirmation

---

## 🔧 Installation Commands

```bash
# 1. Clone repository
git clone https://github.com/yourusername/quizfi.git
cd quizfi

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env

# 4. Edit .env with your values
# (Use your favorite editor)

# 5. Compile contracts
npm run compile

# 6. Deploy to local network (for testing)
# Terminal 1:
npm run deploy:local

# Terminal 2 (after local node is running):
npm run dev

# OR deploy to Sepolia testnet
npm run deploy:testnet
npm run dev
```

---

## 🧪 Testing the Application

### 1. Connect Wallet
- Open http://localhost:3000
- Click "Connect Wallet"
- Approve in MetaMask

### 2. Get QUIZ Tokens
After deployment, the deployer wallet has initial tokens:
- Transfer some to your test wallet
- Or mint more (if you're the owner)

### 3. Take a Quiz
- Browse quizzes
- Select one
- Approve token spending
- Start quiz
- Answer questions
- View results

---

## 📊 Monitoring Deployment

After deploying, verify contracts:

```bash
# Verify on Etherscan
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>
```

Check deployment:
- QuizToken: https://sepolia.etherscan.io/address/YOUR_TOKEN_ADDRESS
- QuizStaking: https://sepolia.etherscan.io/address/YOUR_STAKING_ADDRESS
- QuizNFT: https://sepolia.etherscan.io/address/YOUR_NFT_ADDRESS

---

## 🐛 Troubleshooting

### Common Issues

**1. "Cannot find module" errors**
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**2. Contract deployment fails**
- Check you have enough test ETH
- Verify RPC URL is correct
- Check network is Sepolia (chainId: 11155111)

**3. Transaction fails**
- Increase gas limit in MetaMask
- Check token allowance
- Verify contract addresses in .env

**4. Quiz not loading**
- Check Firebase configuration
- Verify Firestore rules allow read access
- Check browser console for errors

### Get Help

- GitHub Issues: [Create an issue](https://github.com/yourusername/quizfi/issues)
- Discord: [Join our server](#)
- Twitter: [@QuizFiProtocol](#)

---

## 🎯 Next Steps

After successful setup:

1. **Customize Quizzes**: Add your own quiz data to Firebase
2. **Adjust Rewards**: Modify reward parameters in contracts
3. **Brand It**: Change colors, logo, and text
4. **Add Features**: Implement additional game mechanics
5. **Deploy Mainnet**: When ready for production

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Solidity Docs](https://docs.soliditylang.org/)
- [Hardhat Guide](https://hardhat.org/getting-started/)
- [Wagmi Documentation](https://wagmi.sh/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)

---

**Happy Building! 🚀**
