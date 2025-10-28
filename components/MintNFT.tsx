'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from 'wagmi'
import { NFT_CONTRACT_ABI, NFT_CONTRACT_ADDRESS } from '@/lib/contract'
import ImageUpload from './ImageUpload'
import { parseEther, formatEther } from 'viem'

interface IPFSUploadResult {
  imageUrl: string
  metadataUrl: string
}

export function MintNFT() {
  const { address, isConnected } = useAccount()
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<IPFSUploadResult | null>(null)
  const [isMinting, setIsMinting] = useState(false)

  // Read mint price from contract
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

  // Write contract hook for minting
  const { writeContract, data: hash, error, isPending } = useWriteContract()

  // Wait for transaction receipt
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const handleUploadComplete = (result: IPFSUploadResult) => {
    setUploadResult(result)
    setIsUploading(false)
  }

  const handleUploadStart = () => {
    setIsUploading(true)
  }

  const mintNFT = async () => {
    if (!uploadResult || !mintPrice) {
      alert('Please upload metadata first')
      return
    }

    try {
      setIsMinting(true)
      writeContract({
        address: NFT_CONTRACT_ADDRESS,
        abi: NFT_CONTRACT_ABI,
        functionName: 'mintNft',
        args: [uploadResult.metadataUrl],
        value: mintPrice,
      })
    } catch (error) {
      console.error('Minting failed:', error)
      setIsMinting(false)
    }
  }

  // Reset states when transaction is confirmed
  if (isConfirmed && isMinting) {
    setIsMinting(false)
    setUploadResult(null)
  }

  if (!isConnected) {
    return (
      <section id="mint" className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mint Your NFT</h2>
            <div className="card p-8">
              <div className="mb-6">
                <div className="h-16 w-16 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0l3-3m-3 3l-3-3m3 3V9a9 9 0 10-18 0v6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Connect Your Wallet</h3>
                <p className="text-gray-600">Please connect your wallet to start minting NFTs</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (!mintingEnabled) {
    return (
      <section id="mint" className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mint Your NFT</h2>
            <div className="card p-8">
              <div className="mb-6">
                <div className="h-16 w-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="h-8 w-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Minting Disabled</h3>
                <p className="text-gray-600">NFT minting is currently disabled by the contract owner</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="mint" className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Mint Your NFT</h2>
            <p className="text-gray-600">
              Create unique NFTs and add them to our collection
            </p>
            {mintPrice && (
              <div className="mt-4 inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <span className="text-sm text-blue-700">
                  Mint Price: {formatEther(mintPrice)} ETH
                </span>
              </div>
            )}
          </div>

          <div className="card p-8">
            {!uploadResult ? (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Step 1: Upload Image & Metadata
                </h3>
                <ImageUpload
                  onUploadComplete={handleUploadComplete}
                  onUploadStart={handleUploadStart}
                  isUploading={isUploading}
                />
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Step 2: Mint NFT
                </h3>
                
                {/* Upload Success */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-green-800">Upload Successful!</h4>
                      <p className="text-sm text-green-600">Your metadata has been uploaded to IPFS</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 space-y-2 text-xs">
                    <div>
                      <span className="text-green-700 font-medium">Image URL:</span>
                      <br />
                      <a 
                        href={uploadResult.imageUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 break-all"
                      >
                        {uploadResult.imageUrl}
                      </a>
                    </div>
                    <div>
                      <span className="text-green-700 font-medium">Metadata URL:</span>
                      <br />
                      <a 
                        href={uploadResult.metadataUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 break-all"
                      >
                        {uploadResult.metadataUrl}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Minting */}
                <div className="space-y-4">
                  {hash && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-blue-800 mb-2">Transaction Submitted</h4>
                      <p className="text-xs text-blue-600 break-all">
                        Hash: {hash}
                      </p>
                      {isConfirming && (
                        <p className="text-sm text-blue-600 mt-2">Waiting for confirmation...</p>
                      )}
                    </div>
                  )}

                  {isConfirmed && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                          <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-green-800">NFT Minted Successfully!</h4>
                          <p className="text-sm text-green-600">Your NFT has been created and added to the collection</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-red-800 mb-2">Minting Failed</h4>
                      <p className="text-sm text-red-600">{error.message}</p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => setUploadResult(null)}
                      className="btn-outline flex-1"
                      disabled={isPending || isConfirming}
                    >
                      Upload New Image
                    </button>
                    
                    <button
                      onClick={mintNFT}
                      disabled={isPending || isConfirming || !mintPrice}
                      className="btn-primary flex-1"
                    >
                      {isPending ? 'Confirm in Wallet...' : 
                       isConfirming ? 'Minting...' : 
                       `Mint NFT (${mintPrice ? formatEther(mintPrice) : '0'} ETH)`}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MintNFT