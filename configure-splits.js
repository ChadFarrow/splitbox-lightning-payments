#!/usr/bin/env node

import fetch from "node-fetch";

const SERVER_URL = "http://localhost:3000";

async function configureSplits() {
  console.log("🔧 Configuring TheSplitBox Splits");
  console.log("==================================");

  // Example splits configuration
  const splitsConfig = {
    address: "lushnessprecious644398@getalby.com", // Your Lightning address
    splits: [
      {
        address: "alice@getalby.com",
        name: "Alice",
        percentage: 50,
        type: "lnaddress"
      },
      {
        address: "bob@getalby.com", 
        name: "Bob",
        percentage: 30,
        type: "lnaddress"
      },
      {
        address: "charlie@getalby.com",
        name: "Charlie", 
        percentage: 20,
        type: "lnaddress"
      }
    ],
    approvedGuids: ["test-guid-123"], // Add your podcast GUIDs here
    ALBY_ACCESS_TOKEN: "" // Leave empty if using NWC
  };

  try {
    console.log("\n1. Saving splits configuration...");
    
    const response = await fetch(`${SERVER_URL}/save-settings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(splitsConfig)
    });

    const result = await response.json();
    console.log("Save response:", result);

    if (result.status === "saved") {
      console.log("✅ Splits configuration saved successfully!");
    } else {
      console.log("❌ Failed to save splits configuration");
    }

    console.log("\n2. Retrieving splits configuration...");
    
    const getResponse = await fetch(`${SERVER_URL}/fetch-settings`);
    const getResult = await getResponse.json();
    console.log("Retrieve response:", getResult);

    if (getResult.splits) {
      console.log("✅ Splits configuration retrieved successfully!");
      console.log(`Found ${getResult.splits.length} splits configured:`);
      getResult.splits.forEach((split, index) => {
        console.log(`  ${index + 1}. ${split.name} (${split.address}) - ${split.percentage}%`);
      });
    } else {
      console.log("❌ Failed to retrieve splits configuration");
    }

  } catch (error) {
    console.error("❌ Error configuring splits:", error.message);
  }
}

async function testInvoiceWithSplits() {
  console.log("\n3. Testing invoice creation with configured splits...");
  
  try {
    const testInvoiceData = {
      address: "lushnessprecious644398@getalby.com",
      metadata: {
        value_msat_total: 1000000, // 1000 sats
        podcast: "Test Podcast",
        episode: "Test Episode",
        guid: "test-guid-123"
      }
    };

    const invoiceResponse = await fetch(`${SERVER_URL}/invoice?address=lushnessprecious644398@getalby.com`, {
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

// Run the configuration
configureSplits().then(() => {
  return testInvoiceWithSplits();
}).then(() => {
  console.log("\n🎉 Configuration completed!");
  console.log("\n📝 Next steps:");
  console.log("1. Test a real payment to trigger the webhook");
  console.log("2. Check the server logs for split payment attempts");
  console.log("3. Verify payments are sent to your configured recipients");
}); 