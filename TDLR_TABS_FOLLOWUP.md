# TDLR TABS follow-up

The TDLR TABS search returned a maintenance page (not an access block) when we
tried to archive the Caldwell County data-center registrations on Dec. 6, 2026.
Re-check tomorrow and archive whatever loads.

## URLs to check

| Project | URL | What we expect |
|---|---|---|
| Edged Energy-Austin (TABS2026019322) | https://www.tdlr.texas.gov/TABS/Search/Print/TABS2026019322 | 869,684 sq ft data center building, 11255 Hwy 142, Maxwell, Caldwell County; est. cost $2.8B; start 6/1/2026, completion 6/30/2028; owner listed as Capital Land Investments I LP |
| Edged Energy-Austin maintenance building (TABS2027006717) | https://www.tdlr.texas.gov/TABS/Search/Project/TABS2027006717 | 13,250 sq ft maintenance building, 11101 Hwy 142, Maxwell; est. cost $657,000; registered 11/24/2026 |
| Prime Data Center AUS-01 (TABS2026019473) | https://www.tdlr.texas.gov/TABS/Projects/TABS2026019473 | Facility "Prime Data Center AUS01 and AUS02", 1395 Bob White Road, Lockhart, Caldwell County; est. cost $400M; start 6/1/2026 |

## What to capture when they load

- Full project details page (print view preferred): project number, registration
  date, facility name, address, county, start/completion dates, estimated cost,
  type of work, funding type, and any owner/architect/engineer fields.
- Any linked sub-filings or related projects on the same address.
- Save as PDF or full-page screenshot into `public/assets/evidence/` with the
  naming convention already in use (`tdlr-<project>-<date>.png`), then add rows
  to `public/assets/evidence/INDEX.md`.

## Context for cross-checking

- The Edged campus is the Maxwell project adjacent to Last Energy's proposed
  PWR-20 site; its TDLR owner field names **Capital Land Investments I LP**, an
  entity whose ownership we have not been able to identify from public records.
- The county's abatement hearing notice names **CDE Acquisitions LLC** as the
  property owner; the abatement agreement counterparty is **EDC Austin LLC**.
  If the TDLR pages name any of these entities or an architect/engineer of
  record, record the exact spelling.
- Prime's Lockhart site (FM 2720 / Bob White Road) also has county reinvestment
  zone and Chapter 381 agreements from March 2024; the TDLR registration is the
  state-side record of the same build-out.