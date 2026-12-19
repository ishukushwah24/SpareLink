# SpareLink V13 hosted pilot

This ZIP contains source code. No website, hosted account, database or email credentials are bundled. Run the local demo first. Use fictional business documents and sample data until your operator has reviewed privacy, retention and server security.

## Set up one shared service

1. Provision an empty PostgreSQL database and one Docker web service. Use a private network or a verified TLS connection to the database. Keep the database credentials and mail credentials in the host's secret settings. Never upload a real database, backups, screenshots of passwords or .env files.
2. Choose a fresh database or import an existing V12 backup as described below. Import before the web service first starts.
3. Deploy this directory as the Docker build context. Use one replica behind an HTTPS reverse proxy forwarding the original Host header. Only expose the proxy. The app checks the public hostname and browser Origin on POST. Set a request size limit of 8,200,000 bytes, request timeouts and rate limits at the proxy.
4. Set these server environment variables and restart the service.

| Variable | Value |
| --- | --- |
| SPARELINK_PUBLIC_HOST | Exact HTTPS hostname only, with no scheme or slash |
| SPARELINK_DATABASE_URL | PostgreSQL connection URI from the database host |
| PORT | Internal HTTP port, default 8000 |
| RESEND_API_KEY | Secret API key for HTTPS email delivery |
| EMAIL_FROM | Verified sender address for Resend |
| SMTP_HOST | Outgoing email server with STARTTLS |
| SMTP_PORT | STARTTLS port, default 587 |
| SMTP_FROM | Authorized sender email |
| SMTP_USER and SMTP_PASSWORD | Mail credentials when authentication is required |

Use Resend on Railway trial. SMTP settings are an alternative on SMTP-enabled hosts only. Without either email service, registration is saved and accounts stay pending.

5. Inside the service's interactive shell run python app.py --create-admin once if needed. Alternatively use a trusted local terminal with the same PostgreSQL URL and Python dependencies installed. Never pass an admin password as a command argument. Admin accounts from an imported backup retain their original login.
6. Visit /health and then / over HTTPS. Use two independent browser sessions to register a supplier and sign in as admin. Choose Enter code → Send email code. Check real delivery. Each code lasts 10 minutes with 5 attempts. Check the proof and select Verify with a reason. Test stock visibility with a second registered buyer. Sign out and confirm the previous session no longer works.

## Import an existing database

Stop the old server. Keep the original. Run a copy locally in V12 with no server environment variables, stop it, then run python app.py --backup. Use the resulting backup from a trusted machine. Install the PostgreSQL driver with python -m pip install -r requirements.txt. Set SPARELINK_DATABASE_URL through a secret manager and run python migrate.py path-to-backup.db against an empty schema. Do not run a server during import. A failed import can leave an initialized destination. Use a fresh empty destination for a retry. The script checks row counts, keeps the source read-only and resets email and supplier approvals. Demo logins are disabled in hosted mode.

## Backup and limits

- Schedule managed PostgreSQL backups and test restoration to a separate database. For manual exports with PostgreSQL client connection settings configured, run pg_dump -Fc -f sparelink.dump and restore into an empty test database with pg_restore -d test_restore sparelink.dump. Keep backups private and encrypted. The SQLite backup command is local only.
- PostgreSQL alone does not enable public access. Local mode allows stock testing before approval. Public mode requires email verification for account actions and approval for publishing stock and submitting offers.
- Sessions, codes and throttling are in memory. Restarts sign everyone out. Use a single instance. The pilot uses a basic threaded Python server with serialized database operations. Email sending can briefly delay other actions. Review or replace the HTTP layer and load-test before broad public use.
- Admin alerts appear inside the open dashboard. Business proof is stored as a single image per account in the database. Database operators and backups have access to it. Do not collect personal IDs. Arrange a deletion policy before collecting real documents.
