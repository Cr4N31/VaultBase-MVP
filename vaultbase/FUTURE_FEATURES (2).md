# VaultBase — Future Features Backlog

> This document captures every feature, system, and capability that is **out of scope for the MVP** but aligned with the VaultBase founding vision. Nothing here gets built until the four MVP steps are complete and validated.
>
> MVP scope: Registration → Upload → Encrypted Storage → Public Search
> MVP status: ✅ Complete

---

## Phase 1 — Landing Page & Public Interface

### Landing Page
> The public face of VaultBase. Sells the trust, not the features. Three sections only.

**Structure: `Header → Hero → Footer`**

**Header**
- VaultBase logo + CRAN3 branding
- Navigation: Home, Upload, Register, Support, My Account
- Clean, minimal — no clutter

**Hero**
- VaultBase name prominently displayed
- CRAN3 logo showing it's powered by CRAN3
- One-line description of what VaultBase is
- What we aim to achieve — closing the digital infrastructure gap in West Africa
- Pricing tiers displayed (see Pricing section below)
- Animated effects — subtle, not distracting
- CTA: Register your organization

**Footer**
- Standard footer — links, copyright, legal, social
- Powered by CRAN3

**Note on public search:** Search is removed from the public interface for confidentiality reasons. Knowing which organizations have records stored in VaultBase is sensitive information. Search is available only on the VaultBase staff admin interface — and even there, staff see existence only, never the records themselves.

---

## Phase 2 — Authentication System

### User Auth Flow
> Single auth system that branches into Individual or Enterprise experience after signup.

**Signup fields:**
- First Name
- Last Name
- Email Address
- Account type: **Individual** or **Enterprise**
- Password
- Confirm Password
- Organization name *(Enterprise only — shown conditionally)*

**Individual account:**
- For sole traders, private tutors, freelance doctors, independent operators
- Stripped-down interface — personal dashboard, no team members
- Lower storage tier, lower pricing
- Same security guarantees as enterprise
- Entry-level product that can upgrade to enterprise when they scale
- No org name required at signup

**Enterprise account:**
- For schools, clinics, businesses, institutions
- Organization name collected at signup — carries forward to registration
- Full feature set — team members, uptime monitoring, API access
- Tiered pricing based on org class and size

**Post-auth dashboard options:**
1. Register your organization / database
2. Monitor server uptime and database health

---

## Phase 3 — Registration (Post-Auth)

### Enterprise Registration Flow
> Organization name is pre-filled from auth — cannot be changed. Admin confirms and configures.

**Fields:**
- Organization name — default value from auth, locked/read-only
- Organization class: School, Business, Medical, Other
- Organization type: SME / Large
  - SME = lower storage limit, lower price
  - Large = higher storage limit, higher price
  - Large orgs that attempt to register as SME will hit storage restrictions naturally — the system self-enforces

**What to store — single form with a toggle:**
```
○ Records        (structured upload — spreadsheet-based)
● Cloud Database (raw database provisioning — API-based)
```
- One registration form, two paths after submission
- Records → existing upload flow
- Cloud Database → database provisioning flow (new)
- Same org, same billing, same account — no separate forms

**Storage tier logic:**
| Class    | Type  | Storage limit | Monthly price |
|----------|-------|---------------|---------------|
| School   | SME   | TBD           | Lower         |
| School   | Large | TBD           | Higher        |
| Business | SME   | TBD           | Lower         |
| Business | Large | TBD           | Higher        |
| Medical  | SME   | TBD           | Lower         |
| Medical  | Large | TBD           | Higher        |
| Other    | SME   | TBD           | Lower         |
| Other    | Large | TBD           | Higher        |

---

## Phase 4 — Cloud Database Provisioning

> When a user selects "Cloud Database" during registration, VaultBase provisions a dedicated database for their organization. This is the IaaS vision — VaultBase as infrastructure, not just a records manager.

- Dedicated PostgreSQL instance provisioned per enterprise org
- Admin receives connection credentials (host, port, db name, user, password)
- API keys generated for programmatic read/write access
- Organization can GET and POST data to their VaultBase database from their own apps
- VaultBase monitors uptime, health, and data integrity remotely
- Zero-access policy still applies — VaultBase staff cannot read the data
- Physical server integration planned for final production deployment

---

## Phase 5 — Uptime & Server Monitoring Dashboard

> Available to all authenticated users post-login.

- Real-time uptime indicator for the user's database or record storage
- Server health metrics — CPU, memory, storage usage
- Incident log — timestamped disruptions and resolutions
- Automated email alerts on downtime
- Physical server monitoring when self-hosted infrastructure is deployed
- VaultBase-wide public status page

---

## Phase 6 — Record Management (Post-Auth Admin)

- View, search, and filter committed records from the dashboard
- Decrypt-on-read — plaintext displayed to authenticated admin only
- Resolve flagged records — edit and resubmit for commit
- Soft delete — mark records inactive without permanent removal
- Export records to `.xlsx` or `.csv`
- Upload history — date, file, record count per session
- Record version history

---

## Phase 7 — VaultBase Staff Admin Interface

> Internal tool for VaultBase staff only. Zero data access — metadata and operations only.

- Organization registry — view all registered orgs (name, type, status, created date)
- Organization search — verify if an org exists (this is where public search moved to)
- Activation / deactivation controls
- Platform-wide metrics — total orgs, total records committed, uptime average
- No staff member can view or edit client records — enforced technically, not by policy

---

## Encryption & Compliance

- Encryption keys scoped per organization — VaultBase holds no master key
- End-to-end encryption in transit (HTTPS/TLS enforced)
- Immutable access logs — every interaction with stored data recorded
- NDPA/NDPR compliance documentation per client account
- Formal data handling agreement before first data commit
- HIPAA-equivalent controls for medical data types

---

## Pricing & Subscription Infrastructure

- Tiered pricing by org class (School, Business, Medical, Other) and type (SME, Large)
- SME pricing deliberately kept accessible — larger orgs subsidize smaller ones
- Monthly subscription billing — automated invoicing
- One-time setup and onboarding fee
- On-site support tier — staffing fee for junior developer deployment
- Paystack or Flutterwave integration for West African payment processing
- Invoice generation and PDF download
- Grace period and suspension logic for overdue accounts

---

## Developer Platform & API

> The vision: developers use VaultBase as the secure storage layer inside their own applications — the same way they use AWS S3 for file storage or the Anthropic API to power AI features.

- Public API for programmatic read/write access to org data
- API keys scoped per organization — generated from dashboard, revocable anytime
- SDK libraries in JavaScript and Python
- Custom storage schemas for enterprise clients
- Developer documentation site — API reference, quickstart guides, code examples
- Sandbox environment for testing before going live
- Usage dashboard — API calls, storage, rate limit status
- Webhook support — trigger events in external apps on record changes
- Versioned API — `v1`, `v2` so integrations never break on updates

---

## Multi-Data Type Support

> MVP is locked to Student Records. These expand VaultBase to its full sector coverage.

- **Healthcare** — Patient ID, DOB, Diagnosis, Treatment, Attending Physician
- **Business** — Invoices, client data, transaction history, custom field mapping
- **Government / Enterprise** — Custom schemas, SLA-backed uptime, dedicated infrastructure

---

## Platform Expansion (Phase 2 — West Africa)

- French language support — Togo, Senegal, Côte d'Ivoire
- Region-specific compliance — Ghana Data Protection Act, Senegal framework
- QR code verification badge per organization — embeddable on their websites
- Third-party annual compliance audit published publicly

---

## Talent Pipeline — Internal Platform

> Separate internal product. Shares the VaultBase platform but has its own build timeline.

- Youth Programme application portal
- Junior dev profiles, deployment history, site visit reports
- Senior dev oversight dashboard — monitor reports, escalate incidents
- Performance tracking and programme metrics

---

## Notes

- **Landing page** is the next thing to build after the MVP push.
- **Auth system** comes immediately after the landing page — nothing else works without it.
- **Public search has been deliberately removed** from the public interface. It moves to the VaultBase staff admin panel only.
- **Individual vs Enterprise** determines the entire post-auth experience — get this decision right before building the dashboard.
- **Records vs Cloud Database** is a toggle in one registration form — not two separate products.
- **Physical server integration** is the long-term infrastructure goal — cloud-hosted first, self-hosted later.
- The metric that matters most: **how many organizations have stopped losing data**, and **how many young people have found meaningful technical employment**.

---

*VaultBase Future Features Backlog — aligned with Founding Document v1.0*
*Last updated: May 2026*
