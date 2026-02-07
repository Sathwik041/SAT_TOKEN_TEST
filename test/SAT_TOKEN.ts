import {
  loadFixture,
} from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import hre from "hardhat";

describe("SAT_TOKEN", function () {
  // We define a fixture to reuse the same setup in every test.
  // We use loadFixture to run this setup once, snapshot that state,
  // and reset Hardhat Network to that snapshot in every test.
  async function deploySATTokenFixture() {
    // Contracts are deployed using the first signer/account by default
    const [owner, otherAccount] = await hre.ethers.getSigners();

    const SAT_TOKEN = await hre.ethers.getContractFactory("SAT_TOKEN");
    const satToken = await SAT_TOKEN.deploy(owner.address);

    return { satToken, owner, otherAccount };
  }

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      const { satToken, owner } = await loadFixture(deploySATTokenFixture);

      expect(await satToken.owner()).to.equal(owner.address);
    });

    it("Should have the correct name and symbol", async function () {
      const { satToken } = await loadFixture(deploySATTokenFixture);

      expect(await satToken.name()).to.equal("SAT_TOKEN");
      expect(await satToken.symbol()).to.equal("SAT");
    });
  });

  describe("Minting", function () {
    it("Should mint a new token to the owner", async function () {
      const { satToken, owner } = await loadFixture(deploySATTokenFixture);
      const tokenId = 1;
      const uri = "https://example.com/token/1";

      await expect(satToken.safeMint(owner.address, tokenId, uri))
        .to.emit(satToken, "Transfer")
        .withArgs(hre.ethers.ZeroAddress, owner.address, tokenId);

      expect(await satToken.ownerOf(tokenId)).to.equal(owner.address);
    });

    it("Should revert when non-owner tries to mint", async function () {
      const { satToken, otherAccount } = await loadFixture(deploySATTokenFixture);
      const tokenId = 1;
      const uri = "https://example.com/token/1";

      await expect(
        satToken.connect(otherAccount).safeMint(otherAccount.address, tokenId, uri)
      ).to.be.revertedWithCustomError(satToken, "OwnableUnauthorizedAccount");
    });

    it("Should store the correct token URI", async function () {
      const { satToken, owner } = await loadFixture(deploySATTokenFixture);
      const tokenId = 1;
      const uri = "https://example.com/token/1";

      await satToken.safeMint(owner.address, tokenId, uri);
      expect(await satToken.tokenURI(tokenId)).to.equal(uri);
    });

    it("Should allow minting multiple tokens", async function () {
      const { satToken, owner } = await loadFixture(deploySATTokenFixture);
      
      await satToken.safeMint(owner.address, 1, "https://example.com/token/1");
      await satToken.safeMint(owner.address, 2, "https://example.com/token/2");
      await satToken.safeMint(owner.address, 3, "https://example.com/token/3");

      expect(await satToken.ownerOf(1)).to.equal(owner.address);
      expect(await satToken.ownerOf(2)).to.equal(owner.address);
      expect(await satToken.ownerOf(3)).to.equal(owner.address);
    });
  });

  describe("TokenURI", function () {
    it("Should return empty string for non-existent token", async function () {
      const { satToken } = await loadFixture(deploySATTokenFixture);
      
      // ERC721URIStorage returns empty string for non-existent tokens
      expect(await satToken.tokenURI(999)).to.equal("");
    });

    it("Should return the correct URI for minted token", async function () {
      const { satToken, owner } = await loadFixture(deploySATTokenFixture);
      const tokenId = 42;
      const uri = "ipfs://QmHash123456789";

      await satToken.safeMint(owner.address, tokenId, uri);
      expect(await satToken.tokenURI(tokenId)).to.equal(uri);
    });
  });

  describe("Interface Support", function () {
    it("Should support ERC721 interface", async function () {
      const { satToken } = await loadFixture(deploySATTokenFixture);
      
      // ERC721 interface ID: 0x80ac58cd
      expect(await satToken.supportsInterface("0x80ac58cd")).to.be.true;
    });

    it("Should support ERC721Metadata interface", async function () {
      const { satToken } = await loadFixture(deploySATTokenFixture);
      
      // ERC721Metadata interface ID: 0x5b5e139f
      expect(await satToken.supportsInterface("0x5b5e139f")).to.be.true;
    });

    it("Should support Ownable interface", async function () {
      const { satToken } = await loadFixture(deploySATTokenFixture);
      
      // Ownable interface ID: 0x7f5828d0
      expect(await satToken.supportsInterface("0x7f5828d0")).to.be.true;
    });
  });

  describe("Ownership", function () {
    it("Should transfer ownership correctly", async function () {
      const { satToken, owner, otherAccount } = await loadFixture(deploySATTokenFixture);
      
      await satToken.transferOwnership(otherAccount.address);
      expect(await satToken.owner()).to.equal(otherAccount.address);
    });

    it("Should allow new owner to mint tokens", async function () {
      const { satToken, owner, otherAccount } = await loadFixture(deploySATTokenFixture);
      
      await satToken.transferOwnership(otherAccount.address);
      await satToken.connect(otherAccount).safeMint(otherAccount.address, 1, "uri");
      
      expect(await satToken.ownerOf(1)).to.equal(otherAccount.address);
    });
  });
});
