# Ipad SYSHHB

iPad booking system. Website on GitHub Pages, sign-in with Microsoft Entra, data as files in OneDrive.

## Setup

1. **GitHub:** upload all files and turn on **Settings > Pages** (branch `main`).
2. **Entra > App registrations > your app > Authentication > Single-page application:** add the exact site address.
3. **API permissions** (Microsoft Graph, Delegated): `User.Read`, `Files.ReadWrite.All`, `Mail.Send` (remove `Sites.ReadWrite.All` and `Sites.Manage.All`), then **Grant admin consent**.
4. **Create the folders:** sign in to the site as `it.helpdesk@syayasan.edu.bn` and click **Buat folder OneDrive**.
5. Open **Tetapan**, copy the **ID folder** line into `config.js` (replace the `store:` line) and upload `config.js` again.
6. **Share the folders:** in OneDrive as `it.helpdesk`, open **My files > Ipad SYSHHB** and share each subfolder (**Manage access**):

| Folder | All staff (`Everyone except external users`) | Admin and Data Entry |
|---|---|---|
| `Bookings` | Can edit | Can edit |
| `Control` | **Can view** | Can edit |

Do not share the parent folder `Ipad SYSHHB`, and never give all staff edit access to `Control`.

7. Test with a normal staff account: book, then approve it as admin.

**Privacy note:** because staff can edit the `Bookings` folder, a staff member who opens it in OneDrive can see, change or delete other people's booking files, including signatures. Approvals and settings stay protected in `Control`.

## Install on a phone

- **Android (Chrome):** open the site, tap **Pasang app**, or menu > **Install app**.
- **iPhone / iPad (Safari):** tap **Share** > **Add to Home Screen**.

## Roles, users and email notifications

Add people in **Admin > 👥 Pengguna** (school email only).

| Role | Can do |
|---|---|
| Owner (`admins` in config.js) | Everything. Cannot be removed in the app. |
| Admin | Everything, including settings, users and delete |
| Data Entry | Approve, reject, add notes, hand out and receive iPads |
| Pengguna biasa | Book only (can be chosen to receive emails) |

**Folder permission (needed for Admin and Data Entry):** give that person **Can edit** on both `Bookings` and `Control`.

**Email:** in Entra > App registrations > your app > **API permissions**, add Microsoft Graph > Delegated > **Mail.Send**, then **Grant admin consent**. Emails are sent from the mailbox of the person who booked (to IT) or the staff member who decided (to the borrower).

In-app and phone notifications appear only while the app is open.
