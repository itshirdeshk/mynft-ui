# MyNFT Collection - NFT Minting DApp

A complete NFT minting decentralized application built with Next.js, React, Tailwind CSS, Wagmi, RainbowKit, and IPFS storage.

## Features

✨ **Complete NFT Minting Experience**
- 🔗 Wallet connection (MetaMask, WalletConnect, etc.)
- 📤 Image upload with metadata to IPFS
- 🎨 NFT minting with smart contract interaction
- 🖼️ NFT gallery with owned/all filters
- 📊 Collection information display

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Web3**: Wagmi, RainbowKit, Viem
- **Storage**: NFT.Storage (IPFS)
- **Smart Contract**: OpenZeppelin ERC721

## Quick Start

### Prerequisites

1. **Node.js** (v18 or higher)
2. **MetaMask** or compatible Web3 wallet
3. **Sepolia ETH** for testing (get from [Sepolia Faucet](https://sepoliafaucet.com/))
4. **NFT.Storage account** (free at [nft.storage](https://nft.storage/))

### Installation

1. **Clone and install dependencies**:
   ```bash
   cd mynft-ui
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your API keys:
   ```env
   NEXT_PUBLIC_NFT_STORAGE_TOKEN=your-nft-storage-token
   NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your-wallet-connect-id
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open the app**: Navigate to [http://localhost:3000](http://localhost:3000)

## How to Use

### 1. Connect Your Wallet
- Click "Connect Wallet" in the header
- Select your preferred wallet (MetaMask recommended)
- Make sure you're on Sepolia testnet

### 2. View Collection Info
- Check collection details, total minted NFTs, mint price
- View contract address and minting status

### 3. Mint an NFT
1. **Upload Image**: Select an image file (PNG, JPG, GIF)
2. **Add Metadata**: 
   - Enter NFT name (required)
   - Add description
   - Add attributes (optional traits)
3. **Upload to IPFS**: Click "Upload to IPFS" to store metadata
4. **Mint NFT**: Pay the mint price to create your NFT

### 4. View Your NFTs
- Browse all minted NFTs in the gallery
- Filter to see only your owned NFTs
- View metadata and attributes

## Smart Contract Details

- **Contract Address**: `0x041a64f91a449d5977b884bc29a8272b8a766a18`
- **Network**: Sepolia Testnet
- **Mint Price**: 0.001 ETH
- **Etherscan**: [View Contract](https://sepolia.etherscan.io/address/0x041a64f91a449d5977b884bc29a8272b8a766a18)

### Contract Functions Used
- `mintNft(string tokenURI)` - Mint new NFT
- `totalMinted()` - Get total NFTs minted
- `mintPrice()` - Get current mint price
- `mintingEnabled()` - Check if minting is active
- `ownerOf(uint256 tokenId)` - Get NFT owner
- `tokenURI(uint256 tokenId)` - Get NFT metadata URI

## Project Structure

```
mynft-ui/
├── app/
│   ├── api/read-contract/     # Contract reading API
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page
│   └── providers.tsx        # Web3 providers
├── components/
│   ├── CollectionInfo.tsx   # Collection stats
│   ├── Header.tsx           # Navigation header
│   ├── ImageUpload.tsx      # IPFS upload
│   ├── MintNFT.tsx          # Minting interface
│   ├── NFTGallery.tsx       # NFT display
│   └── WalletConnection.tsx # Wallet integration
├── lib/
│   └── contract.ts          # Contract ABI & config
└── tailwind.config.ts       # Tailwind configuration
```

---

**Happy Minting! 🎨✨**
