// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.18;

contract Lock {
    uint256 public unlockTime;
    address payable public owner;

    error InvalidParameters(uint256 expectedTime);
    error NotOwner(address caller);
    error NotTime();
    error EthSent();

    constructor(uint256 _unlockTime) payable {
        if (_unlockTime < block.timestamp) {
            revert InvalidParameters(block.timestamp);
        }
        unlockTime = _unlockTime;
        owner = payable(msg.sender);
    }

    function withdraw() public {
        if (msg.sender != owner) {
            revert NotOwner(msg.sender);
        }
        if (block.timestamp < unlockTime) {
            revert NotTime();
        }
        if (address(this).balance == 0) {
            revert EthSent();
        }

        owner.transfer(address(this).balance);
    }
}
