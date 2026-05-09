# VaultBase — Future Features Backlog

> This document captures every feature, system, and capability that is **out of scope for the MVP** but aligned with the VaultBase founding vision. Nothing here gets built until the four MVP steps are complete and validated.
>
> MVP scope: Registration → Upload → Encrypted Storage → Public Search

---

## Admin Features

### Admin Authentication & Dashboard
- Password login tied to the admin email used at registration
- Secure session management with JWT tokens
- Admin dashboard to view, search, and filter their own committed records
- Decrypt-on-read — records displayed to the admin in plaintext, stored encrypted
- Ability to upload additional spreadsheets to an existing organization
- Upload history log — date, file name, record count per upload session

### Record Management
- Admin ability to resolve flagged records from the dashboard
- Edit and resubmit flagged records after manual correction
- Soft delete for records — mark as inactive without permanent removal
- Export committed records back to `.xlsx` or `.csv`
- Record version history — track changes over time

---

## Encryption & Compliance

### Full Encryption Implementation (Step 3 — next after MVP)
- Field-level encryption on all committed student records
- Encryption keys scoped per organization — VaultBase holds no master key
- End-to-end encryption in transit (HTTPS/TLS enforced)
- Immutable access logs recording every interaction with stored data
- NDPA/NDPR compliance documentation attached to every client account
- Formal data handling agreement generated and signed before first data commit

---

## Uptime & Monitoring

### Organization Status Dashboard
- Real-time uptime indicator per connected organization
- Automated alerts to admin email on service disruption
- Incident log — timestamped record of every disruption and resolution
- Storage health metrics — database size, record count, last upload date
- Public status page — VaultBase-wide uptime transparency

---

## Multi-Data Type Support

> MVP is locked to Student Records. These expand VaultBase to its full sector coverage.

### Healthcare (Phase 2)
- Patient records data type — Name, Patient ID, Date of Birth, Diagnosis, Treatment, Attending Physician
- Clinic-specific field mapping and validation rules
- Patient record privacy controls stricter than student records (HIPAA-equivalent)

### SME / Business (Phase 2)
- Business records data type — invoices, client data, transaction history
- Custom field mapping per organization — not all SMEs have the same structure
- Multi-sheet spreadsheet support for complex business data

### Government / Enterprise (Phase 3)
- Custom database schema design per enterprise client
- SLA-backed uptime guarantees with contractual penalties
- Dedicated infrastructure per client — not shared hosting

---

## Talent Pipeline — Internal Platform

> This is a separate internal product described in the founding document. Entirely out of MVP scope.

### Youth Programme Application Portal
- Public-facing application form for aspiring junior developers
- Application review dashboard for VaultBase senior staff
- Applicant assessment and scoring system
- Acceptance/rejection workflow with automated notifications

### Junior Developer Management
- Junior dev profiles — skills, training progress, deployment history
- Site visit report submission after every client visit or incident
- Senior dev review and sign-off on submitted reports
- Performance tracking over time

### Senior Developer Oversight Dashboard
- View all active junior devs and their current deployments
- Monitor report quality and response times
- Remote incident escalation workflow
- Client organization service status visible alongside developer activity

---

## Pricing & Subscription Infrastructure

### Subscription Management
- Tiered pricing engine — SME School, Large School, Clinic, Business rates
- Monthly subscription billing — automated invoicing
- Setup and onboarding fee collection at registration
- On-site support tier add-on — staffing fee for junior developer deployment
- Enterprise contract management — custom SLAs and pricing

### Payment Integration
- Paystack or Flutterwave integration for West African payment processing
- Invoice generation and PDF download
- Payment history per organization
- Grace period and suspension logic for overdue accounts

---

## Platform Expansion

### Multi-Language Support (Phase 2 — West Africa)
- French language support for Togo, Senegal, Côte d'Ivoire
- Language toggle on all public-facing pages
- Localized field names and validation messages

### Regional Compliance (Phase 2)
- Ghana Data Protection Act compliance
- Senegal data protection framework compliance
- Region-specific data handling agreement templates

### Public Trust & Verification (Enhancement)
- QR code per organization — scans to show VaultBase verification status
- Verification badge embeddable on organization websites
- Third-party audit integration — annual compliance verification published publicly

---

## Developer Platform & API

### VaultBase as Infrastructure Primitive
> The vision: developers use VaultBase as the secure storage layer inside their own applications — the same way they use AWS S3 for file storage or the Anthropic API to power AI features. VaultBase becomes the infrastructure, not just the product.

- Public API allowing developers to integrate VaultBase secure storage directly into their own apps
- API keys scoped per organization — generated from the admin dashboard, revocable at any time
- SDK libraries in JavaScript and Python — so developers can commit and query records in a few lines of code
- Read and write access — developers can commit records programmatically without ever touching the VaultBase UI
- Custom storage schemas — enterprise developers define their own data structures beyond the default Student Records template
- Developer documentation site — full API reference, quickstart guides, and real code examples
- Sandbox environment — developers test against a dummy organization before going live with real data
- Usage dashboard — API call volume, storage consumed, rate limit status per API key
- Webhook support — trigger events in the developer's own app when records are committed, updated, or flagged in VaultBase
- Rate limiting and abuse protection per API key
- Versioned API — `v1`, `v2` etc. so existing integrations never break when the platform evolves

---

## Developer & Infrastructure

### API Access for Enterprise Clients
- REST API for enterprise clients to query their own data programmatically
- API key management per organization
- Rate limiting and usage monitoring

### Backup & Recovery
- Automated daily backups per organization
- Point-in-time recovery — restore to any previous state
- Admin-initiated backup download

### Internal VaultBase Admin Panel
- Super-admin view of all registered organizations (no data access — metadata only)
- Organization activation / deactivation controls
- Platform-wide metrics — total orgs, total records committed, uptime average

---

## Notes

- Features under **Encryption & Compliance** are the highest priority after MVP — they are a founding commitment, not an optional enhancement.
- Features under **Talent Pipeline** represent a separate product that shares the VaultBase platform but has its own build timeline.
- Features under **Pricing & Subscription** should be scoped before the first paying client is onboarded — not before.
- The metric that matters most per the founding document: **how many organizations have stopped losing data**, and **how many young people have found meaningful technical employment**. Every feature should be evaluated against these two numbers first.

---

*VaultBase Future Features Backlog — aligned with Founding Document v1.0*
*Last updated: May 2026*
