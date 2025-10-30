// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title QuizNFT
 * @dev NFT badges for QuizFi achievements and milestones
 */
contract QuizNFT is ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;
    
    enum BadgeType {
        BEGINNER,      // 10 quizzes completed
        INTERMEDIATE,  // 50 quizzes completed
        EXPERT,        // 100 quizzes completed
        MASTER,        // 500 quizzes completed
        LEGEND,        // 1000 quizzes completed
        STREAK_WEEK,   // 7-day streak
        STREAK_MONTH,  // 30-day streak
        PERFECT_SCORE, // Perfect quiz score
        TOP_SCORER     // #1 on leaderboard
    }
    
    struct Badge {
        BadgeType badgeType;
        uint256 timestamp;
        uint256 associatedValue; // quiz count, streak days, etc.
    }
    
    mapping(uint256 => Badge) public badges;
    mapping(address => mapping(BadgeType => bool)) public hasBadge;
    mapping(address => bool) public minters;
    
    event BadgeMinted(address indexed to, uint256 indexed tokenId, BadgeType badgeType);
    
    constructor() ERC721("QuizFi Badge", "QBADGE") Ownable(msg.sender) {}
    
    modifier onlyMinter() {
        require(minters[msg.sender] || msg.sender == owner(), "Not authorized to mint");
        _;
    }
    
    function addMinter(address _minter) external onlyOwner {
        minters[_minter] = true;
    }
    
    function removeMinter(address _minter) external onlyOwner {
        minters[_minter] = false;
    }
    
    function mintBadge(
        address to,
        BadgeType badgeType,
        uint256 associatedValue,
        string memory tokenURI
    ) external onlyMinter returns (uint256) {
        require(!hasBadge[to][badgeType], "Badge already owned");
        
        _tokenIdCounter++;
        uint256 newTokenId = _tokenIdCounter;
        
        _safeMint(to, newTokenId);
        _setTokenURI(newTokenId, tokenURI);
        
        badges[newTokenId] = Badge({
            badgeType: badgeType,
            timestamp: block.timestamp,
            associatedValue: associatedValue
        });
        
        hasBadge[to][badgeType] = true;
        
        emit BadgeMinted(to, newTokenId, badgeType);
        
        return newTokenId;
    }
    
    function getBadge(uint256 tokenId) external view returns (Badge memory) {
        require(_ownerOf(tokenId) != address(0), "Badge does not exist");
        return badges[tokenId];
    }
    
    function getUserBadges(address user) external view returns (uint256[] memory) {
        uint256 balance = balanceOf(user);
        uint256[] memory userBadges = new uint256[](balance);
        uint256 counter = 0;
        
        for (uint256 i = 1; i <= _tokenIdCounter; i++) {
            if (_ownerOf(i) == user) {
                userBadges[counter] = i;
                counter++;
            }
        }
        
        return userBadges;
    }
    
    // Override transfer to make badges non-transferable (soulbound)
    function _update(address to, uint256 tokenId, address auth) internal virtual override returns (address) {
        address from = _ownerOf(tokenId);
        if (from != address(0) && to != address(0)) {
            revert("Badges are non-transferable");
        }
        return super._update(to, tokenId, auth);
    }
}
