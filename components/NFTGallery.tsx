'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAccount, useReadContract } from 'wagmi'
import { NFT_CONTRACT_ABI, NFT_CONTRACT_ADDRESS } from '@/lib/contract'
import Image from 'next/image'

interface NFTMetadata {
  name: string
  description: string
  image: string
  attributes?: Array<{
    trait_type: string
    value: string
  }>
}

interface NFT {
  tokenId: number
  owner: string
  tokenUri: string
  metadata?: NFTMetadata
}

export function NFTGallery() {
  const { address } = useAccount()
  const [nfts, setNfts] = useState<NFT[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [filter, setFilter] = useState<'all' | 'owned'>('all')

  // Get total minted count
  const { data: totalMinted } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'totalMinted',
  })

  // Fetch NFT metadata from IPFS
  const fetchMetadata = useCallback(async (tokenUri: string): Promise<NFTMetadata | undefined> => {
    try {
      const response = await fetch(tokenUri)
      if (!response.ok) throw new Error('Failed to fetch metadata')
      return await response.json()
    } catch (error) {
      console.error('Error fetching metadata:', error)
      return undefined
    }
  }, [])

  // Fetch all NFTs
  const fetchNFTs = useCallback(async () => {
    if (!totalMinted || totalMinted === BigInt(0)) return

    setIsLoading(true)
    const nftPromises: Promise<NFT>[] = []

    for (let i = 1; i <= Number(totalMinted); i++) {
      const nftPromise = Promise.all([
        // Get owner
        fetch('/api/read-contract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            address: NFT_CONTRACT_ADDRESS,
            abi: NFT_CONTRACT_ABI,
            functionName: 'ownerOf',
            args: [i]
          })
        }).then(res => res.json()),
        // Get token URI
        fetch('/api/read-contract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            address: NFT_CONTRACT_ADDRESS,
            abi: NFT_CONTRACT_ABI,
            functionName: 'tokenURI',
            args: [i]
          })
        }).then(res => res.json())
      ]).then(async ([ownerResult, uriResult]) => {
        const nft: NFT = {
          tokenId: i,
          owner: ownerResult.result || '',
          tokenUri: uriResult.result || '',
        }

        // Fetch metadata if URI exists
        if (nft.tokenUri) {
          nft.metadata = await fetchMetadata(nft.tokenUri)
        }

        return nft
      }).catch(() => ({
        tokenId: i,
        owner: '',
        tokenUri: '',
      }))

      nftPromises.push(nftPromise)
    }

    try {
      const results = await Promise.all(nftPromises)
      setNfts(results.filter(nft => nft.owner && nft.tokenUri))
    } catch (error) {
      console.error('Error fetching NFTs:', error)
    } finally {
      setIsLoading(false)
    }
  }, [totalMinted, fetchMetadata])

  useEffect(() => {
    if (totalMinted) {
      fetchNFTs()
    }
  }, [totalMinted, fetchNFTs])

  const filteredNFTs = nfts.filter(nft => {
    if (filter === 'owned' && address) {
      return nft.owner.toLowerCase() === address.toLowerCase()
    }
    return true
  })

  const NFTCard = ({ nft }: { nft: NFT }) => {
    const [imageError, setImageError] = useState(false)
    const isOwned = address && nft.owner.toLowerCase() === address.toLowerCase()

    return (
      <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200 hover:-translate-y-1">
        <div className="aspect-square relative bg-linear-to-br from-gray-50 to-gray-100">
          {nft.metadata?.image && !imageError ? (
            <Image
              src={nft.metadata.image}
              alt={nft.metadata.name || `NFT #${nft.tokenId}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-200">
              <div className="text-center">
                <div className="h-12 w-12 bg-linear-to-r from-purple-400 to-pink-400 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-500 font-medium">Image unavailable</p>
              </div>
            </div>
          )}
          
          {/* Enhanced Status Badges */}
          <div className="absolute top-3 right-3 flex gap-2">
            {isOwned && (
              <div className="bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-1">
                  <span>👑</span>
                  <span>Owned</span>
                </div>
              </div>
            )}
          </div>
          
          {/* Enhanced Token ID Badge */}
          <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-white text-xs font-mono px-3 py-1.5 rounded-lg">
            #{nft.tokenId}
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
        </div>
        
        <div className="p-5">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-bold text-gray-900 text-lg leading-tight">
              {nft.metadata?.name || `NFT #${nft.tokenId}`}
            </h3>
            <div className="flex items-center gap-1 text-yellow-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
          
          {nft.metadata?.description && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
              {nft.metadata.description}
            </p>
          )}
          
          <div className="space-y-3">
            {/* Enhanced Owner Display */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-8 h-8 bg-linear-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-500 mb-1">Owner</p>
                <p className="font-mono text-sm text-gray-900 truncate">
                  {nft.owner.slice(0, 6)}...{nft.owner.slice(-4)}
                </p>
              </div>
            </div>
            
            {/* Enhanced Attributes */}
            {nft.metadata?.attributes && nft.metadata.attributes.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Attributes</p>
                <div className="flex flex-wrap gap-2">
                  {nft.metadata.attributes.slice(0, 3).map((attr, index) => (
                    <div
                      key={index}
                      className="bg-linear-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg px-3 py-2 flex-1 min-w-0"
                    >
                      <p className="text-xs font-medium text-blue-800 truncate">{attr.trait_type}</p>
                      <p className="text-xs text-blue-600 font-semibold truncate">{attr.value}</p>
                    </div>
                  ))}
                  {nft.metadata.attributes.length > 3 && (
                    <div className="bg-gray-100 rounded-lg px-3 py-2 flex items-center justify-center">
                      <span className="text-xs text-gray-600 font-medium">
                        +{nft.metadata.attributes.length - 3}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section id="gallery" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Enhanced Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-linear-to-r from-purple-500 to-pink-500 rounded-xl">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">NFT Gallery</h2>
              <p className="text-gray-600">Discover and explore unique digital collectibles</p>
            </div>
          </div>
        </div>

        {/* Enhanced Filter Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div className="inline-flex rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-blue-500 text-white shadow-md transform scale-105'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>🌍</span>
                <span>All NFTs</span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  filter === 'all' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {nfts.length}
                </span>
              </div>
            </button>
            <button
              onClick={() => setFilter('owned')}
              disabled={!address}
              className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                filter === 'owned'
                  ? 'bg-green-500 text-white shadow-md transform scale-105'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>👤</span>
                <span>My Collection</span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  filter === 'owned' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {address ? filteredNFTs.filter(nft => nft.owner.toLowerCase() === address.toLowerCase()).length : 0}
                </span>
              </div>
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Total: {nfts.length} NFTs</span>
            </div>
            {address && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Owned: {filteredNFTs.filter(nft => nft.owner.toLowerCase() === address.toLowerCase()).length}</span>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Loading State */}
        {isLoading && (
          <div className="text-center py-16">
            <div className="inline-flex items-center gap-4 bg-white rounded-xl shadow-lg px-8 py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
              <div>
                <p className="text-lg font-semibold text-gray-900">Loading NFTs...</p>
                <p className="text-sm text-gray-600">Fetching collection data from blockchain</p>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Empty State */}
        {!isLoading && filteredNFTs.length === 0 && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8">
              <div className="h-20 w-20 bg-linear-to-r from-purple-400 to-pink-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {filter === 'owned' ? 'No NFTs in your collection' : 'No NFTs minted yet'}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {filter === 'owned' 
                  ? 'You don\'t own any NFTs from this collection yet. Start by browsing all available NFTs or mint a new one!'
                  : 'Be the first to mint an NFT and start this amazing collection!'
                }
              </p>
              {filter === 'owned' ? (
                <button
                  onClick={() => setFilter('all')}
                  className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
                >
                  <span>🌍</span>
                  <span>View All NFTs</span>
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200">
                    <span>✨</span>
                    <span>Mint First NFT</span>
                  </button>
                  <button className="inline-flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200">
                    <span>📖</span>
                    <span>Learn More</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Enhanced NFT Grid */}
        {!isLoading && filteredNFTs.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
            {filteredNFTs.map((nft) => (
              <NFTCard key={nft.tokenId} nft={nft} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default NFTGallery