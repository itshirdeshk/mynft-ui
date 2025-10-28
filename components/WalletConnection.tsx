'use client'

import { useState, useEffect } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useBalance } from 'wagmi'

export function WalletConnection() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    // Use setTimeout to avoid direct setState in effect
    const timer = setTimeout(() => setMounted(true), 0)
    return () => clearTimeout(timer)
  }, [])

  // Show loading state during SSR
  if (!mounted) {
    return (
      <div className="flex items-center gap-4">
        <div className="animate-pulse bg-gray-200 h-10 w-32 rounded"></div>
      </div>
    )
  }

  return <WalletConnectionClient />
}

export default WalletConnection

function WalletConnectionClient() {
  // Always call hooks at the top level
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({
    address: address,
  })

  return (
    <div className="flex items-center gap-4">
      {isConnected && (
        <div className="flex flex-col items-end text-sm">
          <div className="text-gray-600">
            {balance?.formatted ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : '0 ETH'}
          </div>
          <div className="text-xs text-gray-500">
            {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : ''}
          </div>
        </div>
      )}
      <ConnectButton />
    </div>
  )
}