/* ================= SETUP =================
   Leave clientId empty = DEMO MODE (data stays in this browser only).
   There are no passwords or secrets in this file. */
window.APP_CONFIG = {
  clientId: "598ea952-e9df-4684-a109-85832dc34e59",   // Entra > App registrations > your app > Application (client) ID
  tenantId: "d3ab4c65-3ba1-4c04-98fd-66a0c7730cdf",   // same page > Directory (tenant) ID
  // Data is stored in the OneDrive of it.helpdesk@syayasan.edu.bn (Microsoft Lists > My lists)
  site: {
    host: "syayasanedu-my.sharepoint.com",
    path: "/personal/it_helpdesk_syayasan_edu_bn",
    id: "syayasanedu-my.sharepoint.com,594ff947-6347-4b7c-aacd-5ad1ba92f148,ab523b4e-0539-4467-b562-610efda39f57"
  },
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
