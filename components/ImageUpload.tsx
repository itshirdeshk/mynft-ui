'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'

// Pinata configuration
const PINATA_JWT = process.env.NEXT_PUBLIC_PINATA_JWT || 'your-pinata-jwt-here'
const PINATA_GATEWAY = process.env.NEXT_PUBLIC_PINATA_GATEWAY || 'gateway.pinata.cloud'

interface IPFSUploadResult {
    imageUrl: string
    metadataUrl: string
}

interface NFTMetadata {
    name: string
    description: string
    image: string
    attributes?: Array<{
        trait_type: string
        value: string
    }>
}

interface ImageUploadProps {
    onUploadComplete: (result: IPFSUploadResult) => void
    onUploadStart: () => void
    isUploading: boolean
}

export function ImageUpload({ onUploadComplete, onUploadStart, isUploading }: ImageUploadProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [preview, setPreview] = useState<string>('')
    const [metadata, setMetadata] = useState({
        name: '',
        description: '',
        attributes: [{ trait_type: '', value: '' }]
    })

    const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (file) {
            setSelectedFile(file)
            const reader = new FileReader()
            reader.onload = (e) => {
                setPreview(e.target?.result as string)
            }
            reader.readAsDataURL(file)
        }
    }, [])

    const addAttribute = () => {
        setMetadata(prev => ({
            ...prev,
            attributes: [...prev.attributes, { trait_type: '', value: '' }]
        }))
    }

    const removeAttribute = (index: number) => {
        setMetadata(prev => ({
            ...prev,
            attributes: prev.attributes.filter((_, i) => i !== index)
        }))
    }

    const updateAttribute = (index: number, field: 'trait_type' | 'value', value: string) => {
        setMetadata(prev => ({
            ...prev,
            attributes: prev.attributes.map((attr, i) =>
                i === index ? { ...attr, [field]: value } : attr
            )
        }))
    }

    const uploadToPinata = async (file: File, name: string): Promise<string> => {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('pinataMetadata', JSON.stringify({ name }))
        formData.append('pinataOptions', JSON.stringify({ cidVersion: 1 }))

        const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${PINATA_JWT}`,
            },
            body: formData,
        })

        if (!response.ok) {
            const errorData = await response.text()
            throw new Error(`Pinata upload failed: ${errorData}`)
        }

        const result = await response.json()
        return result.IpfsHash
    }

    const uploadJSONToPinata = async (jsonData: NFTMetadata, name: string): Promise<string> => {
        const response = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${PINATA_JWT}`,
            },
            body: JSON.stringify({
                pinataContent: jsonData,
                pinataMetadata: { name },
                pinataOptions: { cidVersion: 1 }
            }),
        })

        if (!response.ok) {
            const errorData = await response.text()
            throw new Error(`Pinata JSON upload failed: ${errorData}`)
        }

        const result = await response.json()
        return result.IpfsHash
    }

    const uploadToIPFS = async () => {
        if (!selectedFile || !metadata.name) {
            alert('Please select a file and enter a name')
            return
        }

        // Check if Pinata JWT is available
        if (!PINATA_JWT || PINATA_JWT === 'your-pinata-jwt-here') {
            alert('Pinata JWT token is not configured. Please add your API key to .env.local')
            return
        }

        try {
            onUploadStart()

            console.log('Using Pinata JWT:', PINATA_JWT.substring(0, 10) + '...')

            // Upload image to IPFS via Pinata
            const imageHash = await uploadToPinata(selectedFile, `${metadata.name}-image`)
            const imageUrl = `https://${PINATA_GATEWAY}/ipfs/${imageHash}`

            // Filter out empty attributes
            const validAttributes = metadata.attributes.filter(
                attr => attr.trait_type.trim() && attr.value.trim()
            )

            // Create metadata object
            const nftMetadata: NFTMetadata = {
                name: metadata.name,
                description: metadata.description,
                image: imageUrl,
                ...(validAttributes.length > 0 && { attributes: validAttributes })
            }

            // Upload metadata to IPFS via Pinata
            const metadataHash = await uploadJSONToPinata(nftMetadata, `${metadata.name}-metadata`)
            const metadataUrl = `https://${PINATA_GATEWAY}/ipfs/${metadataHash}`

            onUploadComplete({
                imageUrl,
                metadataUrl
            })

            // Reset form
            setSelectedFile(null)
            setPreview('')
            setMetadata({
                name: '',
                description: '',
                attributes: [{ trait_type: '', value: '' }]
            })

        } catch (error) {
            console.error('Upload failed:', error)

            // Provide specific error messages
            if (error instanceof Error) {
                if (error.message.includes('unauthorized') || error.message.includes('401')) {
                    alert('Pinata JWT token is unauthorized. Please check your API key.')
                } else if (error.message.includes('network')) {
                    alert('Network error. Please check your internet connection and try again.')
                } else {
                    alert(`Upload failed: ${error.message}`)
                }
            } else {
                alert('Upload failed. Please check your API key and try again.')
            }
        }
    }

    return (
        <div className="space-y-6">
            {/* File Upload */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Image
                </label>
                <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        {preview ? (
                            <Image src={preview} alt="Preview" width={256} height={256} className="h-full w-full object-cover rounded-lg" />
                        ) : (
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <svg className="w-8 h-8 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                </svg>
                                <p className="mb-2 text-sm text-gray-500">
                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                            </div>
                        )}
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileSelect}
                            disabled={isUploading}
                        />
                    </label>
                </div>
            </div>

            {/* Metadata Form */}
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        NFT Name *
                    </label>
                    <input
                        type="text"
                        className="input w-full"
                        placeholder="Enter NFT name"
                        value={metadata.name}
                        onChange={(e) => setMetadata(prev => ({ ...prev, name: e.target.value }))}
                        disabled={isUploading}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        className="input w-full h-24 resize-none"
                        placeholder="Describe your NFT"
                        value={metadata.description}
                        onChange={(e) => setMetadata(prev => ({ ...prev, description: e.target.value }))}
                        disabled={isUploading}
                    />
                </div>

                {/* Attributes */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Attributes (Optional)
                        </label>
                        <button
                            type="button"
                            onClick={addAttribute}
                            className="btn-outline text-xs py-1 px-2 h-auto"
                            disabled={isUploading}
                        >
                            Add Attribute
                        </button>
                    </div>

                    <div className="space-y-2">
                        {metadata.attributes.map((attr, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    placeholder="Trait type"
                                    className="input flex-1"
                                    value={attr.trait_type}
                                    onChange={(e) => updateAttribute(index, 'trait_type', e.target.value)}
                                    disabled={isUploading}
                                />
                                <input
                                    type="text"
                                    placeholder="Value"
                                    className="input flex-1"
                                    value={attr.value}
                                    onChange={(e) => updateAttribute(index, 'value', e.target.value)}
                                    disabled={isUploading}
                                />
                                {metadata.attributes.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeAttribute(index)}
                                        className="text-red-500 hover:text-red-700 p-1"
                                        disabled={isUploading}
                                    >
                                        ×
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Upload Button */}
            <button
                onClick={uploadToIPFS}
                disabled={!selectedFile || !metadata.name || isUploading}
                className="btn-primary w-full p-2"
            >
                {isUploading ? 'Uploading to IPFS via Pinata...' : 'Upload to IPFS'}
            </button>
        </div>
    )
}

export default ImageUpload