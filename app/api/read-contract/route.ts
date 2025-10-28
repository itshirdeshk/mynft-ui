import { NextRequest, NextResponse } from 'next/server'
import { createPublicClient, http } from 'viem'
import { sepolia } from 'viem/chains'

const client = createPublicClient({
  chain: sepolia,
  transport: http()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { address, abi, functionName, args } = body

    const result = await client.readContract({
      address,
      abi,
      functionName,
      args,
    })

    return NextResponse.json({ result })
  } catch (error) {
    console.error('Contract read error:', error)
    return NextResponse.json(
      { error: 'Failed to read contract' },
      { status: 500 }
    )
  }
}