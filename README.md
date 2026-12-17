# Sistem Peminjaman iPad (BTM-02)

GitHub Pages hosts the website. Microsoft Entra signs users in. Bookings are stored in Microsoft Lists in the IT Helpdesk OneDrive.
With `clientId` empty in config.js the app runs in DEMO mode (data stays in one browser; anyone can tick Admin).

## 1. Storage account
Data is stored in the OneDrive of `it.helpdesk@syayasan.edu.bn`. Sign in to OneDrive in the browser as that account and note the address, e.g. `https://syayasanedu-my.sharepoint.com/personal/it_helpdesk_syayasan_edu_bn/`.
This is already set in config.js.

## 2. GitHub Pages
1. Create a repository `ipad-leasing` (public on a free account).
2. Upload all files from the zip.
3. Settings > Pages > Deploy from branch `main`. Note the address, e.g. `https://ACCOUNT.github.io/ipad-leasing/`.

## 3. Microsoft Entra
1. entra.microsoft.com > App registrations > New registration. Name `iPad Leasing`, **this organisation only**.
2. Redirect URI: platform **Single-page application (SPA)**, value = your site address exactly, with the ending `/`.
3. API permissions > Microsoft Graph > **Delegated**: `User.Read`, `Sites.ReadWrite.All`, `Sites.Manage.All` > **Grant admin consent**.
4. The client ID, tenant ID and OneDrive address are already filled in config.js.
No client secret is needed.

## 4. Create the lists and set permissions (important)
1. Open your site, sign in as **it.helpdesk**, click **Buat senarai SharePoint**.
2. Still as it.helpdesk, open `https://syayasanedu-my.sharepoint.com/personal/it_helpdesk_syayasan_edu_bn/_layouts/15/viewlsts.aspx?view=14`.
3. For EACH of the three lists: List settings > Permissions for this list > **Stop Inheriting Permissions**, then Grant Permissions:
   - `zulfa.zaini@syayasan.edu.bn` (and other IT admins): **Full Control**
   - `Everyone except external users`: `IPadBookings` **Contribute**, `IPadSlots` **Contribute**, `IPadControl` **Read**. Never give staff Edit or Full Control.
4. `IPadBookings` > List settings > Advanced settings: Read access = **items created by the user**; Create and Edit access = **items created by the user**.
5. `IPadSlots` > same page: Read = **all items**; Create and Edit = **items created by the user**.
6. Sign in as it.helpdesk > Tetapan, copy the **Site ID** into `config.js` (`site.id`) and upload config.js again.
7. **Test with a normal staff account before going further.** Access to lists inside another person's OneDrive has not been tested. If staff see "Tiada akses", move the lists to a SharePoint site and change `site` in config.js.

## 5. Finish
Sign in as admin > Tetapan: add the iPads and holidays, then Save.
Test with two accounts (one admin, one normal) before telling staff.

## How it works
User: sign in > pick date > pick session > read TATACARA > fill borang and sign > submit (Pending).
Admin: Approve > Serah iPad (serial numbers) > Terima pulangan. Print borang at any step.
Calendar > "Edit tarikh boleh tempah" opens or closes dates. Friday and Sunday can never be booked.

## Limits
- The app checks the booking rules (free quantity, notice period, Friday/Sunday). A technical user could get round them through SharePoint, so admin approval is the final check.
- Calendar refreshes every 30 seconds.
- Admins are the emails in config.js AND need Full Control on the lists.
- The data belongs to the it.helpdesk account. If that account is deleted, the data goes with it.
- No email notifications yet.
