# SpareLink V13.1

## Update the existing Railway app

Extract the folder. Double-click Deploy-SpareLink.cmd on a Windows computer with Python and Node.js. Use the Railway account that owns SpareLink. Only approve the login you just started. Wait for "V13.1 active". Existing cloud accounts stay in PostgreSQL. Do not import or upload your local database. The deploy script targets the existing production service. Deploying restarts sessions and invalidates outstanding codes.

## Recover a password

1. Open https://sparelink-web-production.up.railway.app and click Sign in → Forgot password?
2. Enter the existing supplier, buyer or factory email. Request a code. When using the Resend test sender, use the mailbox registered with Resend. For other addresses configure a verified sender domain.
3. Enter the six digits within ten minutes and choose a new password of 12–128 characters. Each code allows five tries. Wait one minute before requesting another. Restarting the server cancels codes.
4. Sign in with the new password. All earlier sessions for this account end. Business approval remains separate. Demo and Admin accounts cannot reset passwords this way.

## Enable Google sign-in

1. Open https://console.cloud.google.com/auth/clients in your own Google Cloud project. Configure Google Auth Platform branding and the audience. Add your test email if the project is in testing.
2. Create a Web application client. Add the exact authorized JavaScript origin https://sparelink-web-production.up.railway.app without a path. This uses a popup callback.
3. In Railway → SpareLink → sparelink-web → Variables, add GOOGLE_CLIENT_ID with the web client ID ending in .apps.googleusercontent.com. Deploy the change. No Google client secret is used.
4. Open Sign in. Choose Continue with Google and select the same Gmail or Google Workspace address as an existing active account. First-time users create a SpareLink account first. No admin or demo Google login. A verified Google identity can confirm the account email. For a previously unverified account its old password is invalidated when linked. Use password reset if you also need a password.
5. For local Google testing use http://localhost:8000 as another authorized origin, install requirements.txt and set GOOGLE_CLIENT_ID before starting Python.

Run python test_auth.py for simulated identity and recovery checks. Live provider delivery and OAuth require a real configured account.

## Start on Windows
1. Stop the previous version with Ctrl+C. Extract the ZIP into a new folder. Use Python 3.11 or later. Install requirements.txt for Google login or PostgreSQL.
2. Optional migration before first launch only. To retain V3 through V12 users, photos and orders, copy sparelink.db from the stopped V3 through V12 folder into this new folder before first run. Keep your original. Skip the following V2 instructions if using V3 through V12. Copy your V2 demo.db into the new folder next to app.py and rename the COPY sparelink.db. It becomes the shared demo dataset. Use sample data only. Keep the original V2 folder intact. Skip this step to start with clean sample stock.
3. In the folder containing app.py run python app.py or py app.py. Visit http://127.0.0.1:8000 and refresh with Ctrl+Shift+R.
4. Stop with Ctrl+C. The local sparelink.db persists, but restarting signs everyone out.

## V12 account checks

- Click Sign out. Cancel or Esc keeps your session. Confirming signs out of the current browser.
- Already have an admin on this database? Use Sign in. Otherwise stop the server and run python app.py --create-admin with a separate admin email and a 12–128 character password. Restart python app.py.
- In a private browser window create a Supplier account. Click Enter code, then Generate test code. Read the six digits in the server terminal. Test codes work locally only and do not prove mailbox ownership.
- Select Upload proof and use a fictional, non-sensitive example image. The administrator can view the latest proof in Accounts. Verification is manual. It does not check a government registry.
- Admin → View accounts lists email, area, role, join date for new registrations, code status and review actions. The notification banner updates while the admin dashboard is open. Use CSV export for the filtered records. Protect exported files.
- Run python app.py --backup to create a timestamped SQLite backup. To restore, stop the server and copy a backup into a fresh V12 folder as sparelink.db. Keep the original.
- For PostgreSQL, HTTPS email delivery, SMTP, data transfer and a hosted pilot see CLOUD.md.

## See the pictures
Explore demo → Buyer → Open dashboard. Click a part thumbnail for a larger view. Eight AI-generated examples cover the six sample catalog codes and two sample.csv codes. They illustrate categories and do not verify a part's exact appearance, specification or fit. Other codes show a placeholder until a photo is supplied.

Open a separate private browser window for Explore demo → Supplier · Hingna. Normal tabs share a login. Request two 6205-2RS bearings in the buyer window. Confirm with the supplier. Then mark collected or cancel to restore stock. Send SOS to all suppliers in the same network. Suppliers send offers. Only the buyer’s selected offer reserves stock.

## Use your own company
Create one Supplier and one Buyer account in separate browser contexts on the same server. Registered accounts share a local network separate from the shared demo. A fresh network starts empty.
Supplier → Add part or Edit → Product photo → Save stock. JPEG, PNG or WebP up to 12 MB. Images are converted in the browser to JPEG with a maximum long edge of 1000 pixels. A new upload replaces the old photo. Leave blank to retain it. Listings and photos are visible to all registered buyers. Direct requests go only to the selected supplier. Pending SOS requests include buyer company names and are visible to every supplier in the same network.
Use the company name button to edit company name and area. Role and email are fixed. The buyer catalog refreshes every 2.5 seconds. Shared demo accounts have fixed profiles.
CSV import accepts UTF-8 code,name,qty,price, in that order. Use whole rupees and available units excluding reservations. Existing codes update stock, name and price. File limit 500 rows. CSV does not contain images.

## Local prototype
Keep on localhost with test credentials and non-sensitive pictures. No automatic cloud backup, automated part identification, payments or delivery. Demo distances are simulated. Registered suppliers can publish a pickup pin. Passwords use salted PBKDF2. Sessions expire after eight hours or server restart. See CLOUD.md for pilot hosting requirements.
Run python test_flow.py for temporary database tests. The project includes Manrope and Lucide license files.

## Buyer search in V4
No extra installation. Keep the ai folder alongside app.py. Open in a recent Chrome or Edge browser. The local server supplies the models. Search photos are processed by the browser, unlike uploaded supplier listing photos that persist in the local database.

- Search by photo → Try example. Click a candidate to filter by its code. The example uses the same bearing pictured in the demo inventory. Try Choose photo with a different well-lit close-up or use Camera. The first comparison may take a moment. Only in-stock listings with images for the requested quantity are compared. Shared sample images appear once. MobileNet features and cosine similarity rank up to three candidates. An unrelated image can return weak matches. Verify part numbers and specifications independently.
- Scan label → Try example → verify 6205-2RS → Search inventory. Tesseract extracts printed English text and suggests an editable code. Crop tightly. Check similar characters such as O and 0. Do not rely on OCR alone.
- Type bearing under ₹500, sensor in Hingna or mujhe beering chahiye. Smart text search uses spelling distance and rules for simple English and Hinglish phrases, not a language model. Set Qty separately before requesting.
- Camera requires browser permission on localhost. If unavailable, choose a saved image. Close the scanner to stop the stream.

## Bundled software
TensorFlow.js 4.22.0 and MobileNet V1 0.25 224 (Google / TensorFlow, Apache 2.0). Source weights https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v1_0.25_224/model.json . The original binary shards were joined and the local manifest updated. Tesseract.js and tesseract.js-core 5.1.1, English trained data from @tesseract.js-data/eng 4.0.0_best_int (Apache 2.0). See Apache-2.0.txt and the notices under ai.

## V5 supplier map
Choose Explore demo → Buyer → Open dashboard. Search for 6205-2RS and choose Show map. Start with the demo factory origin. The 5 km radius returns Hingna, 10 km adds Wadi and 25 km adds Butibori. All demo pins are illustrative. Do not travel to demo locations. Search V12 to see both available and unavailable stock.

Use my location requests a one-time device reading. Set pin lets you click the map manually. Reset restores the area estimate or demo origin and all distances. The origin lives in this browser page only. Distance is straight-line from the chosen origin to the pickup pin. Lines indicate distances, not routes. Google Maps Directions passes the destination to Google and lets Google Maps choose a route origin.

Leaflet 1.9.4 is bundled under maps/LICENSE. Pins and distance filters work on a local grid without network access. Load streets requests visible tiles from OpenStreetMap, disclosing the viewed area. Internet and tile service availability are required for the street layer. Use + and − to zoom. On mobile tap a pin for price and stock.

Registered suppliers can open Pickup pin on signup or via the company name after login. Publish a business pickup point only. Click the map or enter both coordinates. Save the profile to publish, or clear coordinates and save to remove. Registered buyers start from an approximate area center. Unpinned suppliers appear under All distances without directions. Radius applies to listings, visual matches and map markers. SOS reaches the entire network regardless of the radius.

## V6 walkthrough

Open Explore demo as Buyer in a normal window. Open localhost in a separate private window as Supplier · Hingna. Use a third browser profile or a different browser for Supplier · Wadi. Private tabs in the same session share cookies. Alternatively sign out and switch demo accounts one at a time.

1. Search for 6205-2RS and set quantity 2. Use Broadcast SOS. In Requests, Hingna can offer ₹445 per unit with pickup in 15 minutes. Wadi can offer ₹390 per unit with pickup in 45 minutes. These are example inputs.
2. The buyer sees offers sorted by pickup time. The lowest available total is highlighted. A new quotation replaces the old one from the same shop. Offers expire after 30 minutes. Suppliers can withdraw before acceptance. Other suppliers cannot see competing quotes.
3. Accept one offer and confirm. The server rechecks stock, request ownership and offer validity. Pickup time starts at acceptance. Mark collected after pickup or cancel before collection. Direct requests still use supplier confirmation.
4. Supplier → Edit → List as surplus stock or Allow loans. Select the verification checkbox only after checking the actual quantity. Buyers can filter by Surplus and Loan available. A verification is the supplier's own report. The app prompts for a recheck after 24 hours. Completed orders count collected purchases and returned loans only.
5. Select Request on a loan-enabled part. Choose a 1, 7, 14 or 30 day loan. In this prototype the listed unit price is also the fee per unit for the full loan. Direct loans start at collection. Only the lending supplier can confirm physical return of all units. Partial returns, payments and automated reminders are not implemented.
6. Supplier → Scan register → Try example. For your own images use well-lit printed English rows such as BR-88 Roller bearing 8 520. The final two fields are quantity and unit price in whole rupees. Edit the CSV preview before submitting. No header is needed. Handwriting is unreliable. Import overwrites matching quantities and prices and clears their verification time. Existing surplus and loan settings remain unchanged.

No new installation is required. The previous map integration is unchanged. Use python test_flow.py to run temporary database tests separately from your application.

## V7 analytics
Choose Analytics in the dashboard menu. Use the period selector for the last 7, 30 or 90 calendar days or all time. The all-time chart shows only the most recent six months. The other totals cover the full selected period. Export CSV downloads request-level records for the selected view. Times in the file use UTC. The dashboard uses local dates.

Buyer totals include personal requests. Supplier totals include requests assigned to that supplier plus visible pending network SOS requests. Requests won by another supplier then drop out of this view. Demand counts requested units, including cancellations. Pickups include collected orders, outstanding loans and returns. Pickup value includes priced pickups only and is not proof of payment. Average reservation time excludes cancelled orders and missing timestamps. Supplier low-stock alerts always reflect current availability below three units.

The calculator is a temporary what-if estimate. Choose Try example or use your own inputs. Selecting a pickup copies elapsed request-to-collection time. Adjust it to include diagnosis, installation or restart time if appropriate. Enter extra cost as the difference between local and normal sourcing. Net savings equal hours saved times loss per hour minus that difference. Negative net savings are displayed as an additional cost. No scenario is recorded as a transaction or included in the CSV.

## V8 conversations and notifications

After stopping V7, copy sparelink.db into the new folder before first launch to preserve existing data. The inbox table is added automatically. It records events from this version onward. Sign in again after restarting.

1. Open Buyer in a normal window and Supplier · Hingna in a private window. Send a direct request for an available part from Hingna.
2. Open Inbox on the supplier side, select the request and send a message. The buyer can open it from Inbox or Chat beside the request. Use Unread to filter events. Opening the conversation in a visible tab marks incoming updates as read.
3. For SOS, send an offer first. Each supplier has a separate conversation with the buyer. After acceptance, only the selected supplier can continue. Other threads remain readable by their own participants. A loan thread remains open until return. Closed orders are read only.
4. Check Inbox for request, quote, reservation, cancellation, pickup and return updates. The open page polls the local server every 2.5 seconds. No system push alerts, email or SMS. Shared demo identities are for fictional examples only. Messages are stored in the local SQLite database, not end-to-end encrypted.

The default configuration runs on localhost. Keep database files out of public repositories.

## V9 local administrator

Stop the V8 server. Before first run, copy sparelink.db from the stopped V8 folder beside V9 app.py to keep your local accounts, chat and orders. Keep the original as a backup. If skipped, V9 creates a new local database.

In an interactive Windows terminal in this folder run python app.py --create-admin. Use a distinct email and a password of 12–128 characters. Type it twice. The terminal normally hides the password. No email is sent. This is a local operator command, so anyone with access to this computer and database can create another admin. Keep the database private.

Run python app.py. Open http://127.0.0.1:8000 and choose Sign in with the new email. Use a separate browser profile for a buyer or supplier. The demo selector does not provide admin access.

- Overview shows all networks by default. Choose Registered only to exclude the sample accounts. Overview exports the latest ten displayed activity entries. Use Activity log to export the full filtered history since V9.
- Accounts supports manual verification, revocation, suspension and reactivation. Enter a short reason without personal data. Verification adds a badge and enables selling in hosted mode. Check the business independently. Editing a supplier profile clears verification.
- Suspension closes pending requests or offers, hides supplier inventory and ends sessions. Active reservations and loans must be resolved first. Reactivation restores sign-in and listing visibility. It does not restore badges or reopen closed requests.
- Inventory shows listing quantities, prices and stock check times. Requests includes a filter for SOS. Private messages and passwords are excluded from admin reports.
- Run python test_admin.py and python test_flow.py for isolated tests. These tests use SQLite.

## V10 Factory workspace

Follow the migration steps above. Existing admin credentials work on the copied database.

Try Explore demo → Factory · Vidarbha Works. The top switch changes between Buy / Borrow and Sell / Lend without signing out. Each tab remembers its own mode. Switching refreshes that tab, so send any draft message before switching. A number beside the other mode shows unread activity.

- Buy / Borrow lists other suppliers' stock. Request a part, borrow eligible stock or send an SOS. Your own inventory is excluded.
- Sell / Lend manages your listings, inbound requests, offers and returns. The demo factory starts with six BR-88 roller bearings marked as surplus and available on loan. Use Buyer · Metro Works in a private window to request one.
- Each mode has its own analytics, order history and inbox. Both share one company profile, pickup pin, approval status and sign-in. Self-orders and self-quotes are rejected by the server.
- New users can select Factory during registration. Registered buyers and suppliers may choose Enable Factory and confirm a permanent upgrade. This keeps the current account and adds the second mode. It does not merge separate logins or their data. Registered and demo networks remain separate.
- Admin → Accounts → Factory supports verification and suspension for both modes together. Run python test_factory.py for temporary database tests. 

## V11 catalog

- In the demo Buyer dashboard search for 6205-2RS. Select two or three listings with + Compare, then open Compare. Try price, condition and brand filters. Saved shows your wishlist after login. People sharing a demo account share its wishlist.
- Open product details to view the gallery and specifications. Supplier profiles are visible to signed-in users within the same network. Sample product details are fictional.
- In the Supplier dashboard search inventory, then edit a listing. Add More Images keeps previous uploads. Select up to four photos total. Use demo image copies the matching illustration for a sample listing. Choose Make main or Remove, then Save stock.
- Check the quantity and total before sending a request. The order form raises smaller quantities to the listing minimum. Resolve active requests, reservations, loans and pending SOS offers before deleting a listing.
