import getAddressFromCookies from "../functions/settings/getAddressFromCookies.js";
function saveSettings(storeMetadata) {
  return async (req, res) => {
    const settings = req.body;
    
    // Check if NWC is configured (bypass Alby OAuth)
    const { NWC_CONNECTION_STRING } = process.env;
    let address;
    
    if (NWC_CONNECTION_STRING) {
      // Extract lightning address from NWC connection string
      try {
        const url = new URL(NWC_CONNECTION_STRING);
        const lud16 = url.searchParams.get('lud16');
        if (lud16) {
          address = lud16;
        }
      } catch (error) {
        console.error("Error parsing NWC connection string:", error);
      }
    }
    
    // Fallback to Alby OAuth if NWC not configured
    if (!address) {
      address = await getAddressFromCookies(req);
    }
    
    if (address) {
      try {
        await storeMetadata.saveSettings(address, settings);
        res.json({ status: "saved", address });
      } catch (error) {
        console.error("saveSettings error: ", error.message);
        res.status(500).send("Internal server error");
      }
    } else {
      res.send({ loggedIn: false });
    }
  };
}

export default saveSettings;
