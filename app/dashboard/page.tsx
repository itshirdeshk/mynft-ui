'use client'

import dynamic from 'next/dynamic'
import Header from '@/components/Header'

// Dynamically import components that use Web3 to prevent SSR issues
const AdminPanel = dynamic(() => import('@/components/AdminPanel'), {
  ssr: false,
  loading: () => <div className="animate-pulse bg-gray-200 h-32 rounded"></div>
})

const EnhancedStats = dynamic(() => import('@/components/EnhancedStats'), {
  ssr: false,
  loading: () => <div className="animate-pulse bg-gray-200 h-20 rounded"></div>
})

const MintNFT = dynamic(() => import('@/components/MintNFT'), {
  ssr: false,
  loading: () => <div className="animate-pulse bg-gray-200 h-32 rounded"></div>
})

const NFTGallery = dynamic(() => import('@/components/NFTGallery'), {
  ssr: false,
  loading: () => <div className="animate-pulse bg-gray-200 h-64 rounded"></div>
})

const WalletConnection = dynamic(() => import('@/components/WalletConnection'), {
  ssr: false,
  loading: () => <div className="animate-pulse bg-gray-200 h-16 rounded"></div>
})

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Welcome Banner */}
          <div className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-lg p-8 text-white text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome to MyNFT Collection</h1>
            <p className="text-xl opacity-90">Create, mint, and trade unique digital assets on the blockchain</p>
            <div className="mt-6 flex justify-center">
              <WalletConnection />
            </div>
          </div>

          {/* Admin Panel - Only visible to contract owner */}
          <AdminPanel />

          {/* Enhanced Stats */}
          <section id="stats">
            <EnhancedStats />
          </section>

          {/* NFT Minting Section */}
          <section id="mint" className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Mint Your NFT</h2>
              <p className="text-gray-600">Upload your artwork and create a unique digital asset</p>
            </div>
            <MintNFT />
          </section>

          {/* NFT Gallery */}
          <section id="gallery" className="bg-white rounded-2xl shadow-lg p-8">
            <NFTGallery />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">MyNFT Collection</h3>
                <p className="text-gray-400">
                  A decentralized platform for creating and trading unique digital assets on the Ethereum blockchain.
                </p>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#stats" className="hover:text-white transition-colors">Collection Stats</a></li>
                  <li><a href="#mint" className="hover:text-white transition-colors">Mint NFT</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">View Gallery</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Contract Info</h4>
                <div className="text-gray-400 space-y-2">
                  <p>Network: Sepolia Testnet</p>
                  <p>Contract: {process.env.NEXT_PUBLIC_CONTRACT_ADDRESS?.slice(0, 10)}...</p>
                  <a 
                    href={`https://sepolia.etherscan.io/address/${process.env.NEXT_PUBLIC_CONTRACT_ADDRESS}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    View on Etherscan →
                  </a>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 MyNFT Collection. Built with Next.js and Wagmi.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}