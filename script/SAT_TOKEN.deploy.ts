import { ethers } from "hardhat";

// 0xA5F35Df9fC3Dea0bA963e2a175d88b399a7Dce0d-Deploed contract

async function main() {
  // Get the deployer account from Hardhat's configured signers
  const [deployer] = await ethers.getSigners();

  console.log("Deploying SAT_TOKEN contract with the account:", deployer.address);

  // Get the ContractFactory for SAT_TOKEN
  const SatTokenFactory = await ethers.getContractFactory("SAT_TOKEN");

  // Deploy the contract, passing the deployer's address as the initial owner
  const satToken = await SatTokenFactory.deploy(deployer.address);

  // Wait for the deployment transaction to be mined
  await satToken.waitForDeployment();

  console.log(`SAT_TOKEN contract deployed to: ${await satToken.getAddress()}`);
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});