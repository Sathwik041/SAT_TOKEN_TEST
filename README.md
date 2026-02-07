# SAT_TOKEN Project

This project implements an ERC721 token named "SAT_TOKEN" (SAT) with URI storage and ownership capabilities, deployed on the Monad testnet.

## Table of Contents
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Coverage](#test-coverage)
- [Deployment](#deployment)

## Installation

To set up the project, install the necessary dependencies:

```shell
npx hardhat --init
```
##Deploy the contract using:

```shell
npx hardhat run <deployscript> --network monadTestnet
```

## Running Tests

To run the test suite:

```shell
npx hardhat test
```

To generate a test coverage report:

```shell
npx hardhat coverage
```

##Upon Successful completion of all tests
<img width="891" height="646" alt="image" src="https://github.com/user-attachments/assets/a3ce0bb5-65a5-442b-8fbf-30603511e38a" />

<img width="1250" height="696" alt="image" src="https://github.com/user-attachments/assets/c1d131b6-43f9-4184-a2a8-6d5e9ae4ed09" />



## Test Coverage

The test suite covers the following functionalities:

1.  **Deployment**
    *   Verifies that the contract sets the correct owner.
    *   Checks for the correct token name ("SAT_TOKEN") and symbol ("SAT").

2.  **Minting**
    *   Ensures only the owner can mint tokens (`safeMint`).
    *   Verifies that non-owners cannot mint tokens.
    *   Checks that the Token URI is correctly stored and retrieved.
    *   Validates minting of multiple tokens.

3.  **TokenURI**
    *   Confirm correct URI return for existing tokens.
    *   Handles non-existent tokens gracefully.

4.  **Interface Support**
    *   Verifies support for ERC721, ERC721Metadata, and Ownable interfaces.

5.  **Ownership Management**
    *   Tests ownership transfer functionality.
    *   Ensures new owners inherit minting privileges.

*(Insert screenshots of test results and coverage report here)*

## Deployment

The `SAT_TOKEN` contract is deployed on the **Monad Testnet**.

*   **Contract Address:** `0xA5F35Df9fC3Dea0bA963e2a175d88b399a7Dce0d`
*   **Explorer Link:** [View on Monad Testnet Explorer](https://testnet.monadexplorer.com/address/0xA5F35Df9fC3Dea0bA963e2a175d88b399a7Dce0d)
