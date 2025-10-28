'use client'

import { useReadContract } from 'wagmi'
import { NFT_CONTRACT_ABI, NFT_CONTRACT_ADDRESS } from '@/lib/contract'
import { formatEther } from 'viem'

export function CollectionInfo() {
  // Read contract data
  const { data: name } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'name',
  })

  const { data: symbol } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'symbol',
  })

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

  const { data: owner } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'owner',
  })

  return (
    <section id="collection" className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Collection Info</h2>
          <p className="text-gray-600">Learn about our NFT collection</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Collection Name</h3>
              <div className="h-3 w-3 rounded-full bg-blue-500"></div>
            </div>
            <p className="text-2xl font-bold text-blue-600">{name || 'Loading...'}</p>
            <p className="text-sm text-gray-500 mt-1">Symbol: {symbol || 'Loading...'}</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Total Minted</h3>
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
            </div>
            <p className="text-2xl font-bold text-green-600">
              {totalMinted !== undefined ? totalMinted.toString() : 'Loading...'}
            </p>
            <p className="text-sm text-gray-500 mt-1">NFTs created</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Mint Price</h3>
              <div className="h-3 w-3 rounded-full bg-purple-500"></div>
            </div>
            <p className="text-2xl font-bold text-purple-600">
              {mintPrice ? `${formatEther(mintPrice)} ETH` : 'Loading...'}
            </p>
            <p className="text-sm text-gray-500 mt-1">Per NFT</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Minting Status</h3>
              <div className={`h-3 w-3 rounded-full ${mintingEnabled ? 'bg-green-500' : 'bg-red-500'}`}></div>
            </div>
            <p className={`text-2xl font-bold ${mintingEnabled ? 'text-green-600' : 'text-red-600'}`}>
              {mintingEnabled !== undefined ? (mintingEnabled ? 'Enabled' : 'Disabled') : 'Loading...'}
            </p>
            <p className="text-sm text-gray-500 mt-1">Public minting</p>
          </div>

          <div className="card p-6 md:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Contract Owner</h3>
              <div className="h-3 w-3 rounded-full bg-orange-500"></div>
            </div>
            <p className="text-lg font-mono text-orange-600 break-all">
              {owner || 'Loading...'}
            </p>
            <p className="text-sm text-gray-500 mt-1">Contract administrator</p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
            <span className="text-sm text-blue-700">Contract: {NFT_CONTRACT_ADDRESS}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CollectionInfo