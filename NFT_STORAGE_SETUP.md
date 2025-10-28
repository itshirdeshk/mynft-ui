# Pinata IPFS Setup Guide

## Step 1: Get Your Pinata JWT

1. Visit [pinata.cloud](https://pinata.cloud/)
2. Sign up with your email or GitHub account
3. After logging in, go to "API Keys" in your dashboard
4. Click "New API Key"
5. Select the permissions you need:
   - **pinFileToIPFS** (Required)
   - **pinJSONToIPFS** (Required)
   - **unpin** (Optional)
6. Give it a name (e.g., "MyNFT Dapp")
7. Copy the generated JWT token

## Step 2: Add API Key to Your Project

1. Open the `.env.local` file in your project root
2. Replace `your_pinata_jwt_here` with your actual JWT:

```
NEXT_PUBLIC_PINATA_JWT=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Important Notes:**
- The JWT should start with `eyJ` (JWT format)
- Never commit your API keys to version control
- The `.env.local` file is already in `.gitignore`

## Step 3: Optional - Custom Gateway

By default, we use `gateway.pinata.cloud`. If you have a dedicated gateway:

```
NEXT_PUBLIC_PINATA_GATEWAY=your-dedicated-gateway.mypinata.cloud
```

## Step 4: Restart Your Development Server

After adding the JWT, restart your development server:

```bash
npm run dev
```

## Troubleshooting

### Common Issues:

1. **"Pinata JWT token is not configured"**
   - Make sure you added the JWT to `.env.local`
   - Restart your development server

2. **"Pinata upload failed: unauthorized"**
   - Check that your JWT is correct
   - Ensure your API key has the right permissions
   - Try generating a new API key

3. **Network errors**
   - Check your internet connection
   - Verify Pinata service status

### Testing Your Setup:

1. Try uploading a small image first
2. Check the browser console for detailed error messages
3. Verify the IPFS URLs are accessible

## Why Pinata?

- **Reliability**: More stable than free IPFS services
- **Performance**: Fast uploads and downloads
- **Features**: Better analytics and management
- **Support**: Professional support available
- **Compatibility**: Works with all NFT marketplaces