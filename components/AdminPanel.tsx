'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from 'wagmi'
import { NFT_CONTRACT_ABI, NFT_CONTRACT_ADDRESS } from '@/lib/contract'
import { parseEther, formatEther } from 'viem'

export function AdminPanel() {
  const { address } = useAccount()
  const [newMintPrice, setNewMintPrice] = useState('')
  const [mintingEnabled, setMintingEnabled] = useState(true)
  const [recipientAddress, setRecipientAddress] = useState('')
  const [tokenURI, setTokenURI] = useState('')

  // Check if current user is the owner
  const { data: contractOwner } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'owner',
  })

  // Read current mint price
  const { data: currentMintPrice } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'mintPrice',
  })

  // Read current minting status
  const { data: currentMintingEnabled } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_CONTRACT_ABI,
    functionName: 'mintingEnabled',
  })

  // Contract write hooks
  const { writeContract: writeSetMintPrice, data: setPriceHash } = useWriteContract()
  const { writeContract: writeSetMintingEnabled, data: setMintingHash } = useWriteContract()
  const { writeContract: writeWithdraw, data: withdrawHash } = useWriteContract()
  const { writeContract: writeOwnerMint, data: ownerMintHash } = useWriteContract()

  // Transaction status hooks
  const { isLoading: isPriceLoading, isSuccess: isPriceSuccess } = useWaitForTransactionReceipt({ hash: setPriceHash })
  const { isLoading: isMintingLoading, isSuccess: isMintingSuccess } = useWaitForTransactionReceipt({ hash: setMintingHash })
  const { isLoading: isWithdrawLoading, isSuccess: isWithdrawSuccess } = useWaitForTransactionReceipt({ hash: withdrawHash })
  const { isLoading: isOwnerMintLoading, isSuccess: isOwnerMintSuccess } = useWaitForTransactionReceipt({ hash: ownerMintHash })

  // Check if current user is owner
  const isOwner = address && contractOwner && address.toLowerCase() === contractOwner.toLowerCase()

  if (!isOwner) {
    return null // Don't show admin panel to non-owners
  }

  const handleSetMintPrice = () => {
    if (!newMintPrice) return
    
    try {
      const priceInWei = parseEther(newMintPrice)
      writeSetMintPrice({
        address: NFT_CONTRACT_ADDRESS,
        abi: NFT_CONTRACT_ABI,
        functionName: 'setMintPrice',
        args: [priceInWei],
      })
    } catch (error) {
      alert('Invalid price format')
    }
  }

  const handleToggleMinting = () => {
    writeSetMintingEnabled({
      address: NFT_CONTRACT_ADDRESS,
      abi: NFT_CONTRACT_ABI,
      functionName: 'setMintingEnabled',
      args: [!currentMintingEnabled],
    })
  }

  const handleWithdraw = () => {
    if (confirm('Are you sure you want to withdraw all funds from the contract?')) {
      writeWithdraw({
        address: NFT_CONTRACT_ADDRESS,
        abi: NFT_CONTRACT_ABI,
        functionName: 'withdraw',
      })
    }
  }

  const handleOwnerMint = () => {
    if (!recipientAddress || !tokenURI) {
      alert('Please provide recipient address and token URI')
      return
    }

    writeOwnerMint({
      address: NFT_CONTRACT_ADDRESS,
      abi: NFT_CONTRACT_ABI,
      functionName: 'ownerMint',
      args: [recipientAddress as `0x${string}`, tokenURI],
    })
  }

  return (
    <div className="bg-linear-to-r from-purple-500 to-pink-500 rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-white/20 rounded-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Admin Panel</h2>
          <p className="text-purple-100">Contract Owner Controls</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Mint Price Control */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-4">
          <h3 className="text-lg font-semibold text-white mb-3">Mint Price</h3>
          <div className="space-y-3">
            <div className="text-sm text-purple-100">
              Current: {currentMintPrice ? formatEther(currentMintPrice) : '0'} ETH
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.001"
                placeholder="New price in ETH"
                value={newMintPrice}
                onChange={(e) => setNewMintPrice(e.target.value)}
                className="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                onClick={handleSetMintPrice}
                disabled={isPriceLoading || !newMintPrice}
                className="px-4 py-2 bg-white text-purple-600 rounded-lg font-medium hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPriceLoading ? 'Setting...' : 'Set Price'}
              </button>
            </div>
            {isPriceSuccess && (
              <div className="text-green-300 text-sm">✓ Price updated successfully!</div>
            )}
          </div>
        </div>

        {/* Minting Toggle */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-4">
          <h3 className="text-lg font-semibold text-white mb-3">Minting Control</h3>
          <div className="space-y-3">
            <div className="text-sm text-purple-100">
              Status: {currentMintingEnabled ? 'Enabled' : 'Disabled'}
            </div>
            <button
              onClick={handleToggleMinting}
              disabled={isMintingLoading}
              className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                currentMintingEnabled
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isMintingLoading
                ? 'Processing...'
                : currentMintingEnabled
                ? 'Disable Minting'
                : 'Enable Minting'
              }
            </button>
            {isMintingSuccess && (
              <div className="text-green-300 text-sm">✓ Minting status updated!</div>
            )}
          </div>
        </div>

        {/* Owner Mint */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-4">
          <h3 className="text-lg font-semibold text-white mb-3">Owner Mint</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Recipient address (0x...)"
              value={recipientAddress}
              onChange={(e) => setRecipientAddress(e.target.value)}
              className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <input
              type="text"
              placeholder="Token URI (IPFS link)"
              value={tokenURI}
              onChange={(e) => setTokenURI(e.target.value)}
              className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              onClick={handleOwnerMint}
              disabled={isOwnerMintLoading || !recipientAddress || !tokenURI}
              className="w-full px-4 py-2 bg-white text-purple-600 rounded-lg font-medium hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isOwnerMintLoading ? 'Minting...' : 'Mint NFT'}
            </button>
            {isOwnerMintSuccess && (
              <div className="text-green-300 text-sm">✓ NFT minted successfully!</div>
            )}
          </div>
        </div>

        {/* Withdraw Funds */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-4">
          <h3 className="text-lg font-semibold text-white mb-3">Withdraw Funds</h3>
          <div className="space-y-3">
            <div className="text-sm text-purple-100">
              Withdraw all contract funds to owner address
            </div>
            <button
              onClick={handleWithdraw}
              disabled={isWithdrawLoading}
              className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isWithdrawLoading ? 'Withdrawing...' : 'Withdraw All Funds'}
            </button>
            {isWithdrawSuccess && (
              <div className="text-green-300 text-sm">✓ Funds withdrawn successfully!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel