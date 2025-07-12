# TheSplitBox Configuration Guide

## Quick Setup

### 1. Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# Required for webhook functionality
WEBHOOK_SERVER=https://your-domain.com

# Optional: Nostr Wallet Connect (for NWC payments)
NWC_CONNECTION_STRING=nostr+walletconnect://your_wallet_pubkey?relay=wss://relay.damus.io&secret=your_secret

# Optional: Alby OAuth (for Alby API payments)
ALBY_ID=your_alby_client_id
ALBY_SECRET=your_alby_client_secret
ALBY_JWT=random_36_character_string
ALBY_ACCESS_TOKEN_ENCRYPT=random_32_character_string
COOKIE_ENCRYPT=random_32_character_string
WEBHOOK=your_alby_webhook_secret

# Optional: Database (MongoDB)
MONGO_URI=your_mongodb_connection_string
MONGO_DB=your_database_name

# Optional: Podcast Index API
PI_API_SECRET=your_podcast_index_api_secret
PI_API_KEY=your_podcast_index_api_key

# Optional: Nostr keys
NSEC=your_nostr_nsec_private_key
NPUB=your_nostr_npub_public_key
```

### 2. Payment Methods

TheSplitBox supports two payment methods for sending splits:

#### Option A: Alby API (Recommended)
1. Go to https://getalby.com/developer
2. Create OAuth keys
3. Add your client ID and secret to `.env`
4. Use the web interface to connect your Alby account
5. The system will automatically use your Alby access token for payments

#### Option B: Nostr Wallet Connect (NWC)
1. Get an NWC connection string from your wallet
2. Add it to `NWC_CONNECTION_STRING` in `.env`
3. The system will use NWC for payments

### 3. Web Interface Setup

1. Start the server: `npm run dev`
2. Open http://localhost:5175
3. Go to Settings
4. Configure your splits (recipients and percentages)
5. Connect your Alby account if using Alby API

### 4. Testing

Run the configuration test:
```bash
node test-payments.js
```

## Payment Flow

1. **Payment Received**: Webhook receives payment from Alby/other source
2. **Payment Stored**: Payment details stored in database
3. **Splits Calculated**: System calculates split amounts based on percentages
4. **Payments Sent**: System sends payments to each recipient using configured method
5. **Results Stored**: Payment results stored and returned

## Troubleshooting

### Payments not being sent

1. **Check environment variables**: Run `node test-payments.js`
2. **Check payment method**: Ensure either Alby API or NWC is configured
3. **Check splits configuration**: Verify splits are set up in web interface
4. **Check logs**: Look at server console for error messages

### Common Issues

- **"No payment method configured"**: Set up Alby OAuth or NWC connection string
- **"Payment not found in store"**: Payment wasn't properly stored before webhook
- **"No splits configuration found"**: Configure splits in web interface
- **"NWC connection not configured"**: Add NWC_CONNECTION_STRING to .env

### Debug Mode

Enable debug logging by setting:
```bash
NODE_ENV=development
```

## API Endpoints

- `POST /invoice` - Create invoice for payment
- `POST /webhook-sync` - Process incoming payments and send splits
- `GET /settings` - Get user settings
- `POST /settings` - Save user settings

## Webhook Format

The webhook expects:
```json
{
  "preimage": "payment_preimage_here",
  "payment_request": "invoice_here",
  "fees_paid": 1
}
```

## Split Configuration Format

```json
{
  "splits": [
    {
      "address": "alice@getalby.com",
      "name": "Alice",
      "percentage": 50,
      "type": "lnaddress"
    },
    {
      "address": "bob@getalby.com", 
      "name": "Bob",
      "percentage": 30,
      "type": "lnaddress"
    }
  ]
}
``` 