const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting QuizFi deployment...\n");

  // Deploy QuizToken
  console.log("📝 Deploying QuizToken...");
  const QuizToken = await hre.ethers.getContractFactory("QuizToken");
  const quizToken = await QuizToken.deploy();
  await quizToken.waitForDeployment();
  const quizTokenAddress = await quizToken.getAddress();
  console.log("✅ QuizToken deployed to:", quizTokenAddress);

  // Deploy QuizNFT
  console.log("\n📝 Deploying QuizNFT...");
  const QuizNFT = await hre.ethers.getContractFactory("QuizNFT");
  const quizNFT = await QuizNFT.deploy();
  await quizNFT.waitForDeployment();
  const quizNFTAddress = await quizNFT.getAddress();
  console.log("✅ QuizNFT deployed to:", quizNFTAddress);

  // Deploy QuizStaking
  console.log("\n📝 Deploying QuizStaking...");
  const QuizStaking = await hre.ethers.getContractFactory("QuizStaking");
  const quizStaking = await QuizStaking.deploy(quizTokenAddress);
  await quizStaking.waitForDeployment();
  const quizStakingAddress = await quizStaking.getAddress();
  console.log("✅ QuizStaking deployed to:", quizStakingAddress);

  // Setup permissions
  console.log("\n⚙️  Setting up permissions...");
  
  // Add QuizStaking as minter for QuizToken
  await quizToken.addMinter(quizStakingAddress);
  console.log("✅ QuizStaking added as QuizToken minter");

  // Add QuizStaking as minter for QuizNFT
  await quizNFT.addMinter(quizStakingAddress);
  console.log("✅ QuizStaking added as QuizNFT minter");

  // Fund the staking contract with rewards
  console.log("\n💰 Funding staking contract with rewards...");
  const rewardAmount = hre.ethers.parseEther("10000000"); // 10M tokens
  await quizToken.transfer(quizStakingAddress, rewardAmount);
  console.log("✅ Transferred 10M QUIZ tokens to staking contract");

  console.log("\n🎉 Deployment completed!\n");
  console.log("📋 Contract Addresses:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("QuizToken:   ", quizTokenAddress);
  console.log("QuizNFT:     ", quizNFTAddress);
  console.log("QuizStaking: ", quizStakingAddress);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  console.log("📝 Update your .env file with these addresses:");
  console.log(`NEXT_PUBLIC_QUIZ_TOKEN_ADDRESS=${quizTokenAddress}`);
  console.log(`NEXT_PUBLIC_QUIZ_NFT_ADDRESS=${quizNFTAddress}`);
  console.log(`NEXT_PUBLIC_QUIZ_STAKING_ADDRESS=${quizStakingAddress}`);

  // Verify contracts on Etherscan (if not local)
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("\n⏳ Waiting for block confirmations...");
    await quizToken.deploymentTransaction().wait(6);

    console.log("\n📡 Verifying contracts on Etherscan...");
    
    try {
      await hre.run("verify:verify", {
        address: quizTokenAddress,
        constructorArguments: [],
      });
      console.log("✅ QuizToken verified");
    } catch (e) {
      console.log("❌ QuizToken verification failed:", e.message);
    }

    try {
      await hre.run("verify:verify", {
        address: quizNFTAddress,
        constructorArguments: [],
      });
      console.log("✅ QuizNFT verified");
    } catch (e) {
      console.log("❌ QuizNFT verification failed:", e.message);
    }

    try {
      await hre.run("verify:verify", {
        address: quizStakingAddress,
        constructorArguments: [quizTokenAddress],
      });
      console.log("✅ QuizStaking verified");
    } catch (e) {
      console.log("❌ QuizStaking verification failed:", e.message);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
