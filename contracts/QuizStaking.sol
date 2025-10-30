// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title QuizStaking
 * @dev Manages quiz staking, rewards, and leaderboard
 */
contract QuizStaking is Ownable, ReentrancyGuard {
    IERC20 public quizToken;
    
    uint256 public constant MIN_STAKE = 10 * 10**18; // 10 QUIZ tokens
    uint256 public constant MAX_STAKE = 1000 * 10**18; // 1000 QUIZ tokens
    uint256 public constant BASE_REWARD = 5 * 10**18; // 5 QUIZ base reward
    uint256 public constant PERFECT_SCORE_BONUS = 10 * 10**18; // 10 QUIZ bonus
    
    struct QuizSession {
        address player;
        uint256 stakeAmount;
        uint256 timestamp;
        bool completed;
        uint256 score;
        uint256 totalQuestions;
    }
    
    struct PlayerStats {
        uint256 totalQuizzes;
        uint256 totalCorrect;
        uint256 totalEarned;
        uint256 currentStreak;
        uint256 lastPlayedDay;
        uint256 bestStreak;
    }
    
    mapping(bytes32 => QuizSession) public sessions;
    mapping(address => PlayerStats) public playerStats;
    mapping(address => uint256) public playerBalances;
    
    address[] public leaderboard;
    uint256 public totalRewardsDistributed;
    
    event QuizStarted(bytes32 indexed sessionId, address indexed player, uint256 stakeAmount);
    event QuizCompleted(bytes32 indexed sessionId, address indexed player, uint256 score, uint256 reward);
    event RewardClaimed(address indexed player, uint256 amount);
    event StreakUpdated(address indexed player, uint256 streak);
    
    constructor(address _quizToken) Ownable(msg.sender) {
        quizToken = IERC20(_quizToken);
    }
    
    function startQuiz(uint256 stakeAmount) external nonReentrant returns (bytes32) {
        require(stakeAmount >= MIN_STAKE && stakeAmount <= MAX_STAKE, "Invalid stake amount");
        require(quizToken.transferFrom(msg.sender, address(this), stakeAmount), "Stake transfer failed");
        
        bytes32 sessionId = keccak256(abi.encodePacked(msg.sender, block.timestamp, block.prevrandao));
        
        sessions[sessionId] = QuizSession({
            player: msg.sender,
            stakeAmount: stakeAmount,
            timestamp: block.timestamp,
            completed: false,
            score: 0,
            totalQuestions: 0
        });
        
        emit QuizStarted(sessionId, msg.sender, stakeAmount);
        
        return sessionId;
    }
    
    function completeQuiz(
        bytes32 sessionId,
        uint256 correctAnswers,
        uint256 totalQuestions
    ) external nonReentrant {
        QuizSession storage session = sessions[sessionId];
        require(session.player == msg.sender, "Not your session");
        require(!session.completed, "Already completed");
        require(totalQuestions > 0, "Invalid quiz");
        
        session.completed = true;
        session.score = correctAnswers;
        session.totalQuestions = totalQuestions;
        
        uint256 reward = calculateReward(correctAnswers, totalQuestions, session.stakeAmount);
        
        // Update player stats
        PlayerStats storage stats = playerStats[msg.sender];
        stats.totalQuizzes++;
        stats.totalCorrect += correctAnswers;
        stats.totalEarned += reward;
        
        // Update streak
        uint256 currentDay = block.timestamp / 1 days;
        if (stats.lastPlayedDay == currentDay - 1) {
            stats.currentStreak++;
        } else if (stats.lastPlayedDay != currentDay) {
            stats.currentStreak = 1;
        }
        stats.lastPlayedDay = currentDay;
        
        if (stats.currentStreak > stats.bestStreak) {
            stats.bestStreak = stats.currentStreak;
            emit StreakUpdated(msg.sender, stats.currentStreak);
        }
        
        // Add reward to player balance
        playerBalances[msg.sender] += reward;
        totalRewardsDistributed += reward;
        
        // Return stake if passing score (>50%)
        if (correctAnswers * 100 / totalQuestions >= 50) {
            playerBalances[msg.sender] += session.stakeAmount;
        }
        
        emit QuizCompleted(sessionId, msg.sender, correctAnswers, reward);
    }
    
    function calculateReward(
        uint256 correctAnswers,
        uint256 totalQuestions,
        uint256 stakeAmount
    ) public pure returns (uint256) {
        if (correctAnswers == 0) return 0;
        
        // Base reward proportional to score
        uint256 reward = (BASE_REWARD * correctAnswers) / totalQuestions;
        
        // Stake multiplier (higher stakes = higher rewards)
        uint256 stakeMultiplier = (stakeAmount * 10) / MIN_STAKE; // 1x to 100x
        reward = (reward * stakeMultiplier) / 10;
        
        // Perfect score bonus
        if (correctAnswers == totalQuestions) {
            reward += PERFECT_SCORE_BONUS;
        }
        
        return reward;
    }
    
    function claimRewards() external nonReentrant {
        uint256 amount = playerBalances[msg.sender];
        require(amount > 0, "No rewards to claim");
        
        playerBalances[msg.sender] = 0;
        require(quizToken.transfer(msg.sender, amount), "Transfer failed");
        
        emit RewardClaimed(msg.sender, amount);
    }
    
    function getPlayerStats(address player) external view returns (PlayerStats memory) {
        return playerStats[player];
    }
    
    function getSession(bytes32 sessionId) external view returns (QuizSession memory) {
        return sessions[sessionId];
    }
    
    function getPendingRewards(address player) external view returns (uint256) {
        return playerBalances[player];
    }
    
    // Admin function to fund the contract with rewards
    function fundRewards(uint256 amount) external onlyOwner {
        require(quizToken.transferFrom(msg.sender, address(this), amount), "Transfer failed");
    }
    
    // Emergency withdraw for owner
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = quizToken.balanceOf(address(this));
        require(quizToken.transfer(owner(), balance), "Transfer failed");
    }
}
