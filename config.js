/* ================= SETUP =================
   Leave clientId empty = DEMO MODE (data stays in this browser only).
   There are no passwords or secrets in this file. */
window.APP_CONFIG = {
  clientId: "598ea952-e9df-4684-a109-85832dc34e59",   // Entra > App registrations > your app > Application (client) ID
  tenantId: "d3ab4c65-3ba1-4c04-98fd-66a0c7730cdf",   // same page > Directory (tenant) ID
  // Data is stored as files in the OneDrive of the account below, folder "Ipad SYSHHB".
  // The three IDs are shown in Tetapan after the folders are created; paste them here.
  store: { owner: "it.helpdesk@syayasan.edu.bn", driveId: "b!R_lPWUdjfEuqzVrRupLxSE47Uqs5BWdEtWJhDv2jn1e619-HvmPEQrnstLIZc1T6", dataId: "01O26XY4VWCRR63QJGANAKIKW4XLLV5POA", controlId: "01O26XY4QZMRFE5HSWTFHLK74W76VCLEX7", decisionsId: "01O26XY4UEKOCXZGVKHFCYZBZ776OU2LFL", keysId: "01O26XY4U5TPJXI5EU6RDZPNBCSSQPCBLM", dataLink: "https://syayasanedu-my.sharepoint.com/:f:/g/personal/it_helpdesk_syayasan_edu_bn/IgC2FGPtwSYDQKQq3LrXXr3AAdra2C5M3nJmasU4sc6hOZs", controlLink: "https://syayasanedu-my.sharepoint.com/:f:/g/personal/it_helpdesk_syayasan_edu_bn/IgAZZEpOnlaZTrV_lv-qJZL_AfUsx5959yjUh1mICXXGwT8", decisionsLink: "https://syayasanedu-my.sharepoint.com/:f:/g/personal/it_helpdesk_syayasan_edu_bn/IgCEU4V8mqo5RYyHP_-dTSyrAazAg5vYMYL5-QSnji9Migs" },
  admins: ["it.helpdesk@syayasan.edu.bn", "zulfa.zaini@syayasan.edu.bn"],
  // Other systems shown in the sidebar (edit or add your own)
  links: [
    ["IT Helpdesk",  "https://ithelpdesk.syayasan.edu.bn"],
    ["IT Inventory", "https://itinventory.syayasan.edu.bn"],
    ["School Map",   "https://map.syayasan.edu.bn"]
  ],
  emailDomain: "syayasan.edu.bn", // only this domain may sign in
  defaults: {
    total: 10,        // number of iPads (Admin > Settings can change this)
    devices: [],      // add in Admin > Settings (bulk paste or CSV)
    leadDays: 2,      // TATACARA: book at least 2-3 working days ahead
    amStart: "07:30", amEnd: "12:00",   // morning session
    pmStart: "13:00", pmEnd: "16:30",   // afternoon session
    offDays: [0, 5],  // 0=Sunday, 5=Friday, 6=Saturday
    closed: [],       // dates closed for booking, "YYYY-MM-DD"
    opened: []        // off days opened for booking, "YYYY-MM-DD"
  }
};
