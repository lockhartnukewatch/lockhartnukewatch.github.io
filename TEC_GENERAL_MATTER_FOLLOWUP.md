# TEC money trail follow-up — General Matter

The TEC cross-reference run on Dec. 16, 2026 was **inconclusive**, so it is not
published on the site. Table this as a separate research item and revisit when
the data can support a firmer claim.

## What was checked (Dec. 16, 2026)

- TEC bulk campaign-finance database (`TEC_CF_CSV.zip`, 1.09 GB, filings
  through Dec. 2, 2026): zero itemized contributions list "General Matter" as
  the contributor's employer. (~900 rows list employer as "GM" — those are
  General Motors employees: auto workers, assembly, etc.)
- No Texas PAC/committee registered under anything like "General Matter" in
  `spacs.csv` or any filer-name field.
- No payments to the company in any Texas expenditure filing (payee fields).
- TEC lobbyist registration lists (2025, 2026): no General Matter client.

## Why it's not conclusive

1. TEC's employer field is blank on many filings — employees could be donating
   under empty or different employer strings; name-only matches can't be
   attributed to the company.
2. The bulk file stops Dec. 2, 2026 — before the Dec. 9 TANDF award
   announcement. Post-announcement filings aren't in it.
3. Giving could route through intermediaries (family offices, personal donors
   who are employees) that leave no employer trace.

## What a conclusive check would need

- [ ] Re-run against the next TEC bulk refresh (post-Dec. 9 filings) and diff
      employer/occupation fields for the known people: Scott Nolan, Ashby
      Bridges, Drew DeWalt, Lee Robinson, plus the FEC Schedule A donor list
      (Benson Tsai, Austin Raynor, Samuel DiMaggio, Emily Henriksson, Scott
      Duff, Elaine Nolan).
- [ ] Cross-check contributor names/addresses against the FEC donor list and
      the company's Austin registered address (5900 Balcones Dr, Austin).
- [ ] Check FEC employer-level search for individual contributions from
      General Matter employees to federal candidates (incl. Texas) — the FEC
      API was rate-limited (429) on Dec. 16; retry with a personal key or
      later.
- [ ] If any Texas giving appears, archive the filings into
      `public/assets/evidence/` per the existing naming convention and add
      rows to `public/assets/evidence/INDEX.md`, then publish on the
      General Matter project page.

## Context

- FEC side (checked Dec. 16): General Matter PAC (C00931626) has given to
  candidates in KY, WA, OH, VA, UT — no Texas recipients so far. That finding
  IS published on the project page because the FEC record is attributable by
  committee ID.
- Related: `TDLR_TABS_FOLLOWUP.md` (Caldwell County data-center registrations).
