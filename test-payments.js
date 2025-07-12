#!/usr/bin/env node

import dotenv from "dotenv";
import inMemoryStore from "./server/stores/inMemoryStore.js";

dotenv.config();

console.log("🔧 TheSplitBox Payment Configuration Test");
console.log("==========================================");

// Check environment variables
console.log("\n📋 Environment Variables:");
console.log("NWC_CONNECTION_STRING:", process.env.NWC_CONNECTION_STRING ? "✅ Set" : "❌ Not set");
console.log("WEBHOOK_SERVER:", process.env.WEBHOOK_SERVER ? "✅ Set" : "❌ Not set");
console.log("NODE_ENV:", process.env.NODE_ENV || "development");

// Test NWC connection string parsing
if (process.env.NWC_CONNECTION_STRING) {
  try {
    const url = new URL(process.env.NWC_CONNECTION_STRING);
    const walletPubkey = url.hostname;
    const secret = url.searchParams.get('secret');
    const relayUrl = url.searchParams.get('relay');
    
    console.log("\n🔗 NWC Configuration:");
    console.log("Wallet Pubkey:", walletPubkey ? "✅ Valid" : "❌ Missing");
    console.log("Secret:", secret ? "✅ Set" : "❌ Missing");
    console.log("Relay URL:", relayUrl ? "✅ Set" : "❌ Missing");
  } catch (error) {
    console.log("\n❌ NWC Connection String Error:", error.message);
  }
}

// Test store functionality
console.log("\n🗄️ Testing Store Functionality:");
try {
  const store = inMemoryStore;
  
  // Test adding a payment
  const testPayment = {
    id: "test-123",
    parentAddress: "test@getalby.com",
    metadata: {
      value_msat_total: 1000000, // 1000 sats
      podcast: "Test Podcast",
      episode: "Test Episode"
    },
    invoice: "lnbc10u1p3q0q0q...",
    settled: false
  };
  
  store.add(testPayment);
  console.log("✅ Payment storage test passed");
  
  // Test settings storage
  const testSettings = {
    address: "test@getalby.com",
    splits: [
      { address: "alice@getalby.com", name: "Alice", percentage: 50, type: "lnaddress" },
      { address: "bob@getalby.com", name: "Bob", percentage: 30, type: "lnaddress" },
      { address: "charlie@getalby.com", name: "Charlie", percentage: 20, type: "lnaddress" }
    ],
    ALBY_ACCESS_TOKEN: "test_token_123"
  };
  
  await store.saveSettings(testSettings.address, testSettings);
  console.log("✅ Settings storage test passed");
  
  // Test retrieving settings
  const retrievedSettings = await store.fetchSettings(testSettings.address);
  if (retrievedSettings && retrievedSettings.splits) {
    console.log("✅ Settings retrieval test passed");
    console.log(`   Found ${retrievedSettings.splits.length} splits configured`);
  } else {
    console.log("❌ Settings retrieval test failed");
  }
  
} catch (error) {
  console.log("❌ Store test failed:", error.message);
}

// Configuration recommendations
console.log("\n💡 Configuration Recommendations:");
console.log("1. Set NWC_CONNECTION_STRING if you want to use Nostr Wallet Connect");
console.log("2. Set WEBHOOK_SERVER to your server URL (e.g., https://your-domain.com)");
console.log("3. Configure Alby OAuth in the web interface to get ALBY_ACCESS_TOKEN");
console.log("4. Add your splits configuration through the web interface");

console.log("\n🚀 To start the server:");
console.log("npm run dev");

console.log("\n🌐 Access the web interface at:");
console.log("http://localhost:5175");

console.log("\n📝 Next steps:");
console.log("1. Start the server");
console.log("2. Go to the web interface");
console.log("3. Configure your Alby OAuth");
console.log("4. Add your splits configuration");
console.log("5. Test with a small payment"); 