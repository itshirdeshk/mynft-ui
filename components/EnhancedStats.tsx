'use client'

import { useReadContract } from 'wagmi'
import { NFT_CONTRACT_ABI, NFT_CONTRACT_ADDRESS } from '@/lib/contract'
import { formatEther } from 'viem'

export function EnhancedStats() {
  // Read contract data
  const { data: totalMinted } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'totalMinted',
  })

  const { data: mintPrice } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'mintPrice',
  })

  const { data: mintingEnabled } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'mintingEnabled',
  })

  const { data: contractName } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'name',
  })

  const { data: contractSymbol } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'symbol',
  })

  const stats = [
    {
      title: 'Collection Name',
      value: contractName || 'MyNFT Collection',
      icon: '🎨',
      color: 'from-blue-500 to-cyan-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Symbol',
      value: contractSymbol || 'MNFT',
      icon: '🏷️',
      color: 'from-green-500 to-emerald-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Minted',
      value: totalMinted ? totalMinted.toString() : '0',
      subtitle: 'NFTs Created',
      icon: '🎯',
      color: 'from-purple-500 to-pink-500',
      textColor: 'text-purple-600'
    },
    {
      title: 'Mint Price',
      value: mintPrice ? `${formatEther(mintPrice)} ETH` : '0.001 ETH',
      subtitle: 'Per NFT',
      icon: '💎',
      color: 'from-yellow-500 to-orange-500',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Minting Status',
      value: mintingEnabled ? 'Active' : 'Paused',
      subtitle: mintingEnabled ? 'Public minting available' : 'Minting temporarily disabled',
      icon: mintingEnabled ? '🟢' : '🔴',
      color: mintingEnabled ? 'from-green-500 to-teal-500' : 'from-red-500 to-pink-500',
      textColor: mintingEnabled ? 'text-green-600' : 'text-red-600'
    },
    {
      title: 'Contract',
      value: `${NFT_CONTRACT_ADDRESS.slice(0, 6)}...${NFT_CONTRACT_ADDRESS.slice(-4)}`,
      subtitle: 'Sepolia Testnet',
      icon: '🔗',
      color: 'from-indigo-500 to-purple-500',
      textColor: 'text-indigo-600',
      link: `https://sepolia.etherscan.io/address/${NFT_CONTRACT_ADDRESS}`
    }
  ]

  return (
    <div className="mb-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Collection Stats</h2>
        <p className="text-gray-600">Live data from the blockchain</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className={`w-12 h-12 rounded-xl bg-linear-to-r ${stat.color} flex items-center justify-center text-2xl mb-4`}>
              {stat.icon}
            </div>
            
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                {stat.title}
              </h3>
              
              {stat.link ? (
                <a
                  href={stat.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-2xl font-bold ${stat.textColor} hover:underline`}
                >
                  {stat.value}
                </a>
              ) : (
                <div className={`text-2xl font-bold ${stat.textColor}`}>
                  {stat.value}
                </div>
              )}
              
              {stat.subtitle && (
                <p className="text-sm text-gray-500">{stat.subtitle}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EnhancedStats