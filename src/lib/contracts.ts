export const QUIZ_TOKEN_ABI = [
  "function balanceOf(address account) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function mint(address to, uint256 amount)",
  "function burn(uint256 amount)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)",
] as const

export const QUIZ_STAKING_ABI = [
  "function startQuiz(uint256 stakeAmount) returns (bytes32)",
  "function completeQuiz(bytes32 sessionId, uint256 correctAnswers, uint256 totalQuestions)",
  "function claimRewards()",
  "function calculateReward(uint256 correctAnswers, uint256 totalQuestions, uint256 stakeAmount) view returns (uint256)",
  "function getPlayerStats(address player) view returns (tuple(uint256 totalQuizzes, uint256 totalCorrect, uint256 totalEarned, uint256 currentStreak, uint256 lastPlayedDay, uint256 bestStreak))",
  "function getPendingRewards(address player) view returns (uint256)",
  "function getSession(bytes32 sessionId) view returns (tuple(address player, uint256 stakeAmount, uint256 timestamp, bool completed, uint256 score, uint256 totalQuestions))",
  "event QuizStarted(bytes32 indexed sessionId, address indexed player, uint256 stakeAmount)",
  "event QuizCompleted(bytes32 indexed sessionId, address indexed player, uint256 score, uint256 reward)",
  "event RewardClaimed(address indexed player, uint256 amount)",
  "event StreakUpdated(address indexed player, uint256 streak)",
] as const

export const QUIZ_NFT_ABI = [
  "function mintBadge(address to, uint8 badgeType, uint256 associatedValue, string memory tokenURI) returns (uint256)",
  "function getUserBadges(address user) view returns (uint256[])",
  "function getBadge(uint256 tokenId) view returns (tuple(uint8 badgeType, uint256 timestamp, uint256 associatedValue))",
  "function balanceOf(address owner) view returns (uint256)",
  "function tokenURI(uint256 tokenId) view returns (string)",
  "event BadgeMinted(address indexed to, uint256 indexed tokenId, uint8 badgeType)",
] as const

export const CONTRACT_ADDRESSES = {
  QUIZ_TOKEN: process.env.NEXT_PUBLIC_QUIZ_TOKEN_ADDRESS as `0x${string}`,
  QUIZ_STAKING: process.env.NEXT_PUBLIC_QUIZ_STAKING_ADDRESS as `0x${string}`,
  QUIZ_NFT: process.env.NEXT_PUBLIC_QUIZ_NFT_ADDRESS as `0x${string}`,
}
