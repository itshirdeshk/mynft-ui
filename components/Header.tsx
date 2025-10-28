'use client'

import { useAccount } from 'wagmi'
import WalletConnection from './WalletConnection'

export function Header() {
  const { isConnected } = useAccount()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-10 w-10 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">🎨</span>
            </div>
            <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">MyNFT Collection</h1>
            <p className="text-xs text-gray-500">Mint unique digital assets</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#stats" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors relative group">
            Stats
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#mint" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors relative group">
            Mint
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#gallery" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors relative group">
            Gallery
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
          </a>
        </nav>
        
        <div className="flex items-center gap-4">
          {isConnected && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Connected
            </div>
          )}
          <WalletConnection />
        </div>
      </div>
    </header>
  )
}

export default Header