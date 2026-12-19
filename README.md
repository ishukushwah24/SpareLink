# SpareLink

**Find the part. Restart the line.**

[Junction 2027](https://junction27.aidnagpur.in) · The Missing Spare Part · Team Leviosaa’s · Nagpur, Maharashtra

[Open hosted app](https://sparelink-web-production.up.railway.app) · [Run the local demo](#run-the-local-demo) · [Feature guide](GUIDE.md) · [Deployment](CLOUD.md)

A factory in Hingna needs two `6205-2RS` bearings. The closest supplier may have them on a shelf, but the maintenance team has no way to see that stock. SpareLink lets the team compare local listings, ask multiple suppliers for urgent quotes and reserve stock for pickup.

| Buyer · Find nearby stock | Supplier · Manage inventory |
| --- | --- |
| [![Buyer dashboard showing three matches for 6205-2RS](docs/buyer.jpg)](docs/buyer.jpg) | [![Supplier dashboard with part listings and stock health](docs/supplier.jpg)](docs/supplier.jpg) |

*Screenshots use fictional local demo data. Select an image to enlarge it.*

## Run the local demo

Use **Python 3.11+**. The local demo creates a SQLite database with sample inventory. It works without cloud credentials.

```bash
git clone https://github.com/ishukushwah24/SpareLink.git
cd SpareLink
python -m venv .venv
```

Activate the environment with `source .venv/Scripts/activate` in Windows Git Bash, `.venv\Scripts\Activate.ps1` in PowerShell, or `source .venv/bin/activate` on macOS and Linux.

```bash
python -m pip install -r requirements.txt
python app.py
```

Open [127.0.0.1:8000](http://127.0.0.1:8000) in a regular window and a private window so each role has its own session. **Explore demo** is available locally. The hosted app uses registered accounts.

### Walk through an urgent request

1. **Buyer** — Choose **Explore demo → Buyer · Metro Works → Open dashboard**. Search for `6205-2RS`, set quantity to **2** and select **Broadcast SOS**.
2. **Supplier** — In the private window choose **Supplier · Hingna**. Open **Requests** and offer ₹445 per unit with pickup in 15 minutes.
3. **Optional second supplier** — In a separate browser profile choose **Supplier · Wadi**. Offer ₹390 per unit with pickup in 45 minutes.
4. **Buyer** — Compare the offers. In this example, Hingna costs ₹110 more for two bearings and offers pickup 30 minutes sooner. Accept one offer to reserve the stock. Select **Mark collected** after the simulated pickup.

For a direct request, choose **Request** on a listing instead. The selected supplier confirms availability.

## What each role can do

| Role | Workflow |
| --- | --- |
| Buyer | Compare stock, unit prices and pickup distance. Request a purchase or borrow an eligible part. |
| Supplier | Add parts, import [a CSV](sample.csv) or scan a printed register. Review extracted rows, flag surplus stock and respond to requests. |
| Factory | Buy and sell from one company profile. Lend idle spares and track returns. |
| Administrator | Review submitted business documents, approve or revoke supplier access and inspect the activity log. |

**Business approval and stock checks are separate.** An administrator reviews a registered supplier’s business proof. Suppliers report their own stock checks. Replacing a business document puts the supplier back into review.

## Finding a part without the exact code

- **Photo search** uses MobileNet features and cosine similarity to rank up to three visual matches in the browser. Confirm dimensions, rating and part code before ordering.
- **Label scanning** uses Tesseract.js to suggest an editable code from printed English text. Try **Scan label → Try example**.
- **Text search** uses spelling similarity and rules for queries such as `bearing under ₹500` and `mujhe beering chahiye`.
- **Supplier map** uses Leaflet to show pickup pins and straight-line distances. Street tiles are optional. The demo pins are illustrative.

## Architecture

```mermaid
flowchart TD
    UI["Browser · HTML, CSS, JavaScript"] --- AI["Local image search and OCR"]
    UI --- MAP["Leaflet map"]
    UI <-->|HTTP requests| APP["Python server · app.py"]
    APP -->|Local demo| SQL[(SQLite)]
    APP -->|Hosted service| PG[(PostgreSQL)]
    APP --> MAIL["Resend or SMTP"]
    APP --> AUTH["Google ID token verification"]
```

The browser processes search photos locally. Supplier listing images and business proofs are uploaded to the server. The server checks permissions, stock and offer validity before reserving parts.

## Tests and deployment

Run the test scripts from the repository root. They use temporary databases and simulated authentication providers where needed.

```bash
python test_flow.py
python test_factory.py
python test_admin.py
python test_review.py
python test_auth.py
```

See the [feature guide](GUIDE.md) for account setup, loans, maps and bundled software credits. See [cloud setup](CLOUD.md) for Docker, PostgreSQL and email configuration. Keep credentials and databases out of version control.

**Prototype scope** · SpareLink tracks reservations, pickup and returns. Payment processing and physical delivery are outside the prototype. Prices and pickup times above are examples.
