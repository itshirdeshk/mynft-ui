'use client'

import Link from 'next/link'
import Header from '@/components/Header'
import CollectionInfo from '@/components/CollectionInfo'
import MintNFT from '@/components/MintNFT'
import NFTGallery from '@/components/NFTGallery'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-linear-to-br from-blue-50 to-indigo-100">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Create & Collect
                <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                  Unique NFTs
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Upload your art, mint it as an NFT, and join our exclusive collection. 
                Connect your wallet to get started.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard" className="btn-primary">
                  Go to Dashboard
                </Link>
                <a href="#mint" className="btn-primary">
                  Start Minting
                </a>
                <a href="#gallery" className="btn-outline">
                  Explore Collection
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Collection Info Section */}
        <CollectionInfo />

        {/* Mint NFT Section */}
        <MintNFT />

        {/* NFT Gallery Section */}
        <NFTGallery />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-full bg-linear-to-r from-blue-500 to-purple-600"></div>
                <h3 className="text-lg font-bold">MyNFT Collection</h3>
              </div>
              <p className="text-gray-400">
                Create, mint, and collect unique NFTs on the blockchain.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#mint" className="hover:text-white transition-colors">Mint NFT</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#collection" className="hover:text-white transition-colors">Collection Info</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="https://docs.opensea.io/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">OpenSea Docs</a></li>
                <li><a href="https://nft.storage/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">NFT.Storage</a></li>
                <li><a href="https://sepolia.etherscan.io/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Sepolia Explorer</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contract</h4>
              <div className="space-y-2 text-gray-400">
                <p className="text-sm">Network: Sepolia Testnet</p>
                <p className="text-xs font-mono break-all">0x041a64f91a449d5977b884bc29a8272b8a766a18</p>
                <a 
                  href="https://sepolia.etherscan.io/address/0x041a64f91a449d5977b884bc29a8272b8a766a18" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View on Etherscan →
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MyNFT Collection. Built with Next.js, Wagmi, and RainbowKit.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
