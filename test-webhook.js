#!/usr/bin/env node

import fetch from "node-fetch";

const SERVER_URL = "http://localhost:3000";

async function testWebhook() {
  console.log("🧪 Testing TheSplitBox Webhook Payment Flow");
  console.log("===========================================");

  try {
    // First, let's test if the server is running
    console.log("\n1. Testing server connectivity...");
    const healthCheck = await fetch(`${SERVER_URL}/`);
    console.log("✅ Server is running");

    // Test webhook endpoint
    console.log("\n2. Testing webhook endpoint...");
    
    const testWebhookData = {
      preimage: "test_preimage_123456789",
      payment_request: "lnbc10u1p3q0q0q...", // Mock invoice
      fees_paid: 1
    };

    const webhookResponse = await fetch(`${SERVER_URL}/webhook-sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testWebhookData)
    });

    const webhookResult = await webhookResponse.json();
    console.log("Webhook Response:", JSON.stringify(webhookResult, null, 2));

    if (webhookResult.success === false) {
      console.log("\n❌ Webhook test failed:");
      console.log("Reason:", webhookResult.reason);
      
      if (webhookResult.reason === "Payment not found in store") {
        console.log("\n💡 This is expected - no payment was stored first");
        console.log("To test the full flow, you need to:");
        console.log("1. Create an invoice first");
        console.log("2. Store the payment");
        console.log("3. Then trigger the webhook");
      }
      
      if (webhookResult.reason === "No splits configuration found") {
        console.log("\n💡 No splits are configured");
        console.log("Configure splits in the web interface first");
      }
    } else {
      console.log("\n✅ Webhook test successful!");
      console.log("Payment method used:", webhookResult.payment_method);
      console.log("Message:", webhookResult.message);
    }

  } catch (error) {
    console.error("\n❌ Test failed:", error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log("\n💡 Server is not running. Start it with:");
      console.log("npm run dev");
    }
  }
}

async function testInvoiceCreation() {
  console.log("\n3. Testing invoice creation...");
  
  try {
    const testInvoiceData = {
      address: "test@getalby.com",
      metadata: {
        value_msat_total: 1000000, // 1000 sats
        podcast: "Test Podcast",
        episode: "Test Episode",
        guid: "test-guid-123"
      }
    };

    const invoiceResponse = await fetch(`${SERVER_URL}/invoice?address=test@getalby.com`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testInvoiceData)
    });

    const invoiceResult = await invoiceResponse.json();
    console.log("Invoice Response:", JSON.stringify(invoiceResult, null, 2));

    if (invoiceResult.error) {
      console.log("❌ Invoice creation failed:", invoiceResult.error);
    } else {
      console.log("✅ Invoice created successfully");
      console.log("Invoice ID:", invoiceResult.id);
      console.log("Invoice:", invoiceResult.invoice);
    }

  } catch (error) {
    console.error("❌ Invoice test failed:", error.message);
  }
}

// Run tests
testWebhook().then(() => {
  return testInvoiceCreation();
}).then(() => {
  console.log("\n🎉 Test completed!");
  console.log("\n📝 Next steps:");
  console.log("1. Open http://localhost:5173 in your browser");
  console.log("2. Configure your Alby OAuth");
  console.log("3. Add your splits configuration");
  console.log("4. Test with a real payment");
}); 