const inMemoryMetaStore = [];
const inMemoryUserStore = [
  {
    address: "lushnessprecious644398@getalby.com", // TheSplitBox receiving address (NWC wallet)
    approvedGuids: [
      "58183156-a6ae-5e36-8875-a1be2ab691bd",
      "v4v-lightning-tester",
      "lnurl-test-feed",
      "9fe51a32-e08d-5ab7-9540-22a25c6bc2bf",
      "917393e3-1b1e-5cef-ace4-edaa54e1f810" // Podcasting 2.0 feed guid
    ],
    splits: [
      { address: "03ae9f91a0cb8ff43840e3c322c4c61f019d8c1c3cea15a25cfc425ac605e61a4a", percentage: 90, name: "Podcastindex.org", type: "node" },
      { address: "02453e4e93322d60219808c00c2e6d1f1c673420e95b5511a33c40cfb4df5e9148", percentage: 5, name: "Dreb Scott (Chapters)", type: "node" },
      { address: "035ad2c954e264004986da2d9499e1732e5175e1dcef2453c921c6cdcc3536e9d8", percentage: 5, name: "Sovereign Feeds", type: "node" }
    ]
  }
];

const storeMetadata = {
  add: (metadata) => {
    inMemoryMetaStore.push(metadata);
  },
  getAll: async () => {
    return inMemoryMetaStore;
  },
  getById: async (id) => {
    return inMemoryMetaStore.find((item) => item.id === id);
  },
  getByInvoice: async (invoice) => {
    return inMemoryMetaStore.find((item) => item.invoice === invoice);
  },
  updateById: async (id, updatedData) => {
    const index = inMemoryMetaStore.findIndex((item) => item.id === id);
    if (index === -1) return null;
    inMemoryMetaStore[index] = { ...inMemoryMetaStore[index], ...updatedData };
    return inMemoryMetaStore[index];
  },
  updateByInvoice: async (invoice, updatedData) => {
    const index = inMemoryMetaStore.findIndex(
      (item) => item.invoice === invoice
    );
    if (index === -1) return null;
    inMemoryMetaStore[index] = { ...inMemoryMetaStore[index], ...updatedData };
    return inMemoryMetaStore[index];
  },
  deleteById: async (id) => {
    const index = inMemoryMetaStore.findIndex((item) => item.id === id);
    if (index === -1) return false;
    inMemoryMetaStore.splice(index, 1);
    return true;
  },
  saveSettings: async (address, settings) => {
    let user = inMemoryUserStore.find((v) => v.address === address);

    if (!user) {
      // If the user doesn't exist, add a new user with address and destructured settings
      inMemoryUserStore.push({ address, ...settings });
    } else {
      // If the user exists, update the existing user's properties by destructuring settings
      Object.assign(user, { address, ...settings });
    }

    return true;
  },
  fetchSettings: async (address) => {
    const user = inMemoryUserStore.find((v) => v.address === address);
    if (user) {
      return user; // Return the user object with all properties, including settings
    }
    return null; // Return null if the user is not found
  },
};

export default storeMetadata;
