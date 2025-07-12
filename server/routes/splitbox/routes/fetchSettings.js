import getAddressFromCookies from "../functions/settings/getAddressFromCookies.js";

function fetchSettings(storeMetadata) {
  return async (req, res) => {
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
        let settings = await storeMetadata.fetchSettings(address);
        res.json(settings);
      } catch (error) {
        console.error("fetchSettings error: ", error.message);
        res.status(500).send("Internal server error");
      }
    } else {
      res.send({ loggedIn: false });
    }
  };
}

export default fetchSettings;
