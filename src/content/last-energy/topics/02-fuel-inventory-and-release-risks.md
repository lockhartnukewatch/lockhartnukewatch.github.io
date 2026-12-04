---
title: What's Inside the Steel Can? PWR-20 Fuel, Decay Heat, and Release Risks
draft: true
---

**Note: If you managed to find this... this topic is still in draft -- I haven't checked all the math out. Will take the wraps off when it's ready!**

**Disclaimer: everything in this post is an educated guess by a non-subject matter expert.** Last Energy has not published
the PWR-20's core design, fuel inventory, decay-heat system, accident
analysis, or containment-failure analysis. Its October 2026 filing
covers only the foundation ([PSAR, §1.1](/assets/pdf/last-energy-2026-10-20-enc2-psar.pdf));
the whole reactor safety case is deferred to a future "Part Two"
application. With this lack of transparency, how can we know what to expect from this project?

The company *has* disclosed the reactor type, size,
fuel type, vault dimensions, and a no-refueling scheme. From these, it is possible to perform some informed speculation based on the physics and what is currently known about other reactors that run on the same fuel type (LEU).

We're filling in the blanks with a slightly educated guess, due to the lack of transparency on this project. Our collective health and safety is at stake here. We should be considering what could possibly go wrong with this project, and what those impacts could be.

Hopefully, when Part Two is filed by Last Energy, these blanks can be filled in with more certainty — if the analyses aren't withheld from the public record as proprietary or safeguards information under 10 CFR Part 2.

## What we know

From the company's [Regulatory Engagement Plan, July
2026](https://www.nrc.gov/docs/ML2621/ML26217A115.pdf) ("REP") and
[April 2025 pre-application
presentation](https://www.nrc.gov/docs/ML2509/ML25098A018.pdf) to the
NRC:

- 20 MWe / 80 MWth pressurized water reactor, light water, **12
  standard PWR fuel assemblies** (UO2 pellets, 17×17 array, LEU under
  4.95% U-235), plant design life 42 years.
- "There is **no refuelling or fuel shuffling**: each nuclear island
  operates on a single core load for approximately six years, after
  which a new nuclear island with fresh fuel is installed… Each
  nuclear island is sealed within steel containment prior to
  criticality and is **not reopened until decommissioning**. Spent fuel
  can remain safely sealed in place for an indefinite period." (REP
  §2.2)
- Containment: "approximately 60 feet tall, 10 feet in diameter, with
  2 feet thick walls around the core and nearly 1,000 tons of carbon
  steel," and "designed to store spent fuel for **over 1,000 years**."
  (REP §2.1)
- The company's central claim, in its own words: "the steel
  containment structure **alone** can satisfy every safety, security,
  worker, and environmental protection criteria." (REP §2) Its
  [white paper](https://www.nrc.gov/docs/ML2514/ML25146A001.pdf)
  admits the design has "**only one safety critical component** and…
  is an alternative to defense in depth," with "no penetrations,
  openings, or pathways for radiohazards to escape" and "no provision
  for access or maintenance to the interior of containment."
- The NRC's response (June 25, 2025,
  [letter](https://www.nrc.gov/docs/ML2516/ML25163A036.pdf)): a
  license application for such a design "could support an NRC
  conclusion" **provided** it "justifies any necessary exemptions from
  current requirements, **including the requirement for more than one
  barrier for fission product release**."
- Cooling: "passive removal of decay heat by transfer from the fuel
  through steel containment to the environment"; heat sink:
  "**Atmosphere (indefinite walk-away)**" (REP §2.1, Table 1). The
  primary loop is "forced circulation" (pumps), per the April 2025
  presentation.
- The safety case will be a **Maximum Credible Accident (MCA)**
  bounding analysis: "an individual in the unrestricted area would not
  exceed **1 rem TEDE** following a postulated accident" (REP §3.2.1,
  citing the [proposed 10 CFR
  57.25](https://www.federalregister.gov/documents/2026/07/16/2026-14341/modernizing-reactor-licensing-safety-oversight-and-siting-practices)).
  No control-room function or operator action is credited (REP
  §3.2.4).
- The company's own siting table lists a design-minimum **Exclusion
  Area Boundary of 164 ft and Emergency Planning Zone of 164 ft**
  (Haskell County, TX site-specific: 630 ft / 960 ft) (April 2025
  presentation).

Everything below is built from those statements plus standard PWR
physics.

## How much fuel will be in the vault? (our estimate)

A standard 17×17 PWR assembly holds about **423 kg of uranium** —
that's the nominal fuel weight in the [Callaway Unit 1 FSAR,
Chapter 4](https://www.nrc.gov/docs/ML1707/ML17072A015.pdf), a real
17×17 plant (264 UO2 rods per assembly). Last Energy's 12 assemblies
therefore hold roughly:

| Quantity | Estimate | Basis |
|---|---|---|
| Uranium (heavy metal) | **~5.1 tonnes** | 12 × 423 kgU (Callaway FSAR) |
| Uranium dioxide fuel | ~5.8 tonnes | UO2 = 1.13 × uranium mass |
| U-235 as loaded (<4.95%) | ~250 kg | enrichment × total U |
| Energy per 6-year core | ~175 GWd | 80 MWth × 6 years, assuming full power throughout (100% capacity factor; ~158 GWd at a 90% factor) |
| Fissions per core | ~4.7×10²⁶ | 175 GWd ÷ [200 MeV/fission](https://world-nuclear.org/information-library/nuclear-fuel-cycle/introduction/physics-of-nuclear-energy) |
| Fission products created | **~185 kg** | ~235 g per 6×10²³ fissions |
| U-235 remaining at end of cycle | ~100 kg | ~250 kg loaded minus ~150 kg fissioned (a single-batch core burns mostly U-235) |
| Plutonium bred | **~40 kg** | NRC fact sheet: U.S. spent fuel holds ~1% plutonium by weight; at ~34 GWd/tU, ~0.7% of the ~5.1 tU ([NRC fact sheet](https://www.nrc.gov/reading-rm/doc-collections/fact-sheets/plutonium)) |

So at the end of each six-year cycle, sealed inside a 10-ft-diameter
steel tube, is roughly **5 tonnes of uranium, ~185 kg of fission
products, and ~40 kg of plutonium**. That is about 1/16th of the
~82-tonne core in a full-power commercial PWR (Callaway: 193 × 423
kgU) — small compared with a gigawatt plant, by no means small in
absolute terms: each spent vault would contain several times the IAEA's
**8 kg "significant quantity" for plutonium** — the approximate amount
above which the possibility of manufacturing a nuclear explosive
device cannot be excluded, and the threshold IAEA safeguards use for
timely detection of diversion
([IAEA, *Safeguarding Sensitive Nuclear
Materials*](https://www.iaea.org/sites/default/files/publications/magazines/bulletin/bull35-3/35301052327.pdf);
INFCIRC/225).
(The company's answer to the proliferation question is the steel
itself — "so secure as to eliminate any credible threat of
unauthorized access, unauthorized transport, or proliferation risk" —
and the proposed Part 57 applicability criterion that the fissile
inventory is "well below the 10 metric ton limit," REP §3.2.1. Both are
disclosed claims; neither has been analyzed publicly.)

The core's specific power is ~16 kW per kg of uranium (80 MWth ÷ 5.1 tU) — about half a large PWR's 35–40 kW/kgU — which is consistent with a six-year no-refuel cycle. The implied end-of-cycle burnup of ~34 GWd per tonne of uranium, from a single batch of sub-4.95% fuel, is on the high side but within reach (it needs an initial enrichment near the top of the LEU range), so the single-load scheme is physically plausible even if aggressive.

Two concrete inventory examples, at end of a 6-year cycle (our
calculation from [IAEA fission-yield
data](https://nds.iaea.org/sgnucdat/c3.htm) and the half-lives in
[fission-yield tables](https://en.wikipedia.org/wiki/Fission_product_yield)):

- **Iodine-131** (8.0-day half-life; ~2.9% fission yield): the core
  would hold an equilibrium inventory of **~16 grams, roughly
  70,000 TBq**.
- **Cesium-137** (30.17-year half-life; ~6.2% fission yield): **~6 kg,
  roughly 20,000 TBq**. These two isotopes are the classic
  near-term and long-term fallout drivers of a PWR accident — I-131
  for the first weeks, Cs-137 for decades. As a scale check, a ~3,400-MWt
  commercial PWR core in equilibrium holds roughly 3,000 PBq (3 EBq) of
  I-131 — about 40 times this vault's inventory, exactly the power
  ratio — so these estimates are on the right order of magnitude.

## If the vault failed, what gets out? (our estimate)

The company's reactivity design — negative temperature feedback plus a
"passively inserting auxiliary, non-moderating coolant" (REP §2.1) —
is *claimed* to hold transients "below fuel-damage," i.e., the fuel
never melts. If that claim is right, there is nothing to release.
The question is what happens if it is wrong.

The NRC's standard PWR accident source term ([Regulatory Guide 1.183,
Table 2](https://www.nrc.gov/docs/ml0037/ml003716792.pdf) — the gap-release
and early in-vessel phases, which complete within about two hours)
says that if a PWR core is damaged and the fuel stays in the vessel,
within about two hours **100% of the noble gases (e.g., Xe-133), 40%
of the iodines, 30% of the alkali metals (e.g., cesium), 5% of the
tellurium, and 2% of the barium/strontium** go into the containment
volume. In a conventional plant that volume is a massive reinforced
concrete containment building with filters and sprays; most of what
enters it never leaves.

In the PWR-20, as publicly described, **the steel vault is the
containment** — the NRC's own feedback letter says the company must
justify an exemption from the "more than one barrier" requirement.
If the vault's integrity is lost, there is no second, third, or
fourth barrier between that 40%-of-iodine / 30%-of-cesium inventory
and the atmosphere. Using the NRC fractions on our end-of-cycle
inventories above, a vault breach at the worst time would release on
the order of **~6 grams of I-131 (~30,000 TBq) and ~2 kg of
Cs-137 (~6,000 TBq)**, plus essentially all of the noble gases —
before any other mitigation. (If the fuel actually melted out of the
vessel, as at Fukushima, the releases would be larger still; [NUREG-
1465](https://www.nrc.gov/docs/ml0410/ml041040063.pdf)'s tables are the
in-vessel case.)

Note the scale of the emergency-planning footprint that accompanies
this: under the company's own design-minimum values (April 2025
presentation), the EAB and EPZ are **164 feet** — a circle of 164-ft
radius, under two acres of land. Under current rules, the exclusion
area boundary is where the whole-body dose in the first two hours
after a postulated release reaches 25 rem ([10 CFR
100.11(a)(1)(i)](https://www.ecfr.gov/current/title-10/chapter-I/part-100/section-100.11)),
the population center must sit at least 1.33 times the distance to
the low population zone ([10 CFR
100.21(b)](https://www.ecfr.gov/current/title-10/chapter-I/part-100/section-100.21)),
and the plume exposure pathway EPZ for a standard light-water
reactor is typically about **10 miles** in radius ([10 CFR
50.33(g)(1)](https://www.ecfr.gov/current/title-10/chapter-I/part-50/section-50.33));
for small reactors under the §50.160 pathway, the plume EPZ shrinks
to wherever the 96-hour dose is projected to exceed 1 rem (10 CFR
50.33(g)(2)(i)). The 164-ft numbers presumably follow from the
[proposed 10 CFR
Part 57](https://www.federalregister.gov/documents/2026/07/16/2026-14341/modernizing-reactor-licensing-safety-oversight-and-siting-practices)
MCA framework (1 rem TEDE bounding case), not from current Part 50/100
practice — and the MCA analysis itself has not been made public.

## The six-year replacement scheme, and the tail it leaves

This is the part of the design that compounds: the reactor is
replaced, not refueled, and the old one stays.

- The plant design life is **42 years** and each core is **~6 years**,
  so a single PWR-20 location would turn over **~7 cores** over its
  life. At ~5.1 tonnes of spent fuel per core (our estimate), the
  Caldwell site — one reactor on 44 acres — would end its life with
  **~35 tonnes of spent fuel** sealed on site. The 30-reactor Haskell
  County project would accumulate on the order of **~1,000 tonnes**,
  in roughly 210 sealed vaults, all "remaining safely sealed in place
  for an indefinite period" (REP §2.2).
- The company says the vaults are "designed to store spent fuel for
  over 1,000 years" (REP §2.1). [TechCrunch's December 2025
  description](https://techcrunch.com/2025-12-16/nuclear-startup-last-energy-raises-100m-for-its-steel-encased-micro-reactor/)
  puts it more bluntly: the spent unit is "left on site, with the
  steel chamber serving as the waste cask." The REP contains no
  provision for eventual removal or disposition — the fuel stays,
  sealed, where it is.
- The white paper says the vault's shielding "will be pre-funded and
  **maintained indefinitely through the periodic addition of
  material**" — yet it also says there is "no provision for access or
  maintenance to the interior." How material is added to something
  you can never open is not explained anywhere in the public record.
- A spent core keeps making heat: ~320 kW a week after shutdown,
  hundreds of kilowatts for the first weeks-to-months and tens of
  kilowatts for the first years (from ~185 kg of fission products;
  the decay-heat curve is in the next section). A steel tube that must
  reject that heat unopened, for over a millennium, in a Texas
  climate with [site bounding dry-bulb
  temperatures of 115–140°F](https://www.nrc.gov/docs/ML2509/ML25098A018.pdf),
  is a corrosion and structural-aging problem that no public document
  has yet addressed.

## The heat problem: "indefinite walk-away" doesn't do the arithmetic (our sanity check)

When a reactor scrams, fission stops but the fission products keep
decaying. Standard PWR decay-heat fractions ([Nutt,
"Spent
Fuel"](http://large.stanford.edu/courses/2014/ph241/ng2/docs/nutt.pdf);
[Wikipedia,
"Decay
heat"](https://en.wikipedia.org/wiki/Decay_heat)): **6.5% of thermal
power at shutdown, 1.5% after an hour, 0.6% after a day, 0.4% after a
week.** For 80 MWth that is:

| Time after shutdown | Decay heat | Heat flux over the whole vault (~190 m²) |
|---|---|---|
| Shutdown | **~5.2 MW** | ~27 kW/m² |
| 1 hour | ~1.2 MW | ~6.3 kW/m² |
| 1 day | ~480 kW | ~2.5 kW/m² |
| 1 week | ~320 kW | ~1.7 kW/m² |

The vault's outer surface is a 10-ft × 60-ft cylinder: about 2,040
ft², or **~190 m²**. The company's stated path for removing this heat
is passive — "from the fuel through steel containment to the
environment" (REP §2.1). But air, moving by natural convection and
radiation only, carries heat at a few to a few-tens of watts per
square meter per kelvin of temperature difference. To passively reject
**5.2 MW through 190 m²** (~27 kW/m²) would therefore require the
steel's outer surface to run **roughly 600–700°C in the first moments
after a shutdown** — far beyond any carbon-steel design basis
(allowables typically end around 350–400°C, and oxidation accelerates
sharply above ~550°C). The heat conducted through the 2-ft wall at
that flux would put the inner surface — the actual containment
boundary — several hundred kelvin higher still. (After a week, by
contrast, 320 kW is unremarkable: ~1.7 kW/m² needs only a modest
temperature difference.) Even the
1-hour case (1.2 MW) puts the surface at hundreds of degrees, where
steel's strength is badly degraded.

That is not a verdict — it is a check against the public statements.
The vault's own thermal inertia is a real mitigant: nearly 1,000
tonnes of steel can absorb the first day's ~70–85 GJ of decay heat with
only a ~150–180 K temperature rise, and the decay heat falls roughly
fourfold in the first hour. So the honest concern is not that the bare
surface is overwhelmed in the first minutes — it is (i) how heat
reaches the wall at all once the pumped primary circulation stops, and
(ii) the multi-month steady state, in which several hundred kilowatts
of decay heat, and the several-hundred-degree surface needed to shed it
passively, must persist for years. The design will need, and no
document has yet described, one or more of:

- a much larger heat-rejection surface (fins or a tower — 10+ times
  the bare vault's ~190 m², i.e., on the order of 1,500–2,500 m²,
  which is a big structure for a "10-ft-diameter" package),
- an active decay-heat system (pumps, fans, backup power) — which
  sits uneasily with the "operator-independent," no-credited-operator
  claim, or
- an external heat exchanger/steam loop that keeps flowing by natural
  circulation after a total loss of power — which is plausibly what
  the "water flowing through pipes on the outside" ([TechCrunch, Dec.
  2025](https://techcrunch.com/2025-12-16/nuclear-startup-last-energy-raises-100m-for-its-steel-encased-micro-reactor/))
  is for, but its passive behavior is not disclosed.

The white paper promises the "detailed analysis" that would settle
this — "when subjected to any credible challenge to its integrity:
from all external or internal forces or events including but not
limited to mechanical, chemical, thermal, seismic, and environmental
stresses" — and the NRC's June 2025 letter says it "looks forward to
future interactions on more comprehensive technical information."
That analysis is not in the record.

The air-cooled side of the design has its own trade-offs, which the
company's own numbers acknowledge: dry (air) cooling degrades as
ambient temperature rises, and the company's bounding design
conditions are a **140°F maximum dry-bulb temperature** (PWR-20
bounding) and **115°F at the Haskell site** (April 2025
presentation). Texas summers routinely exceed 100°F; a dry-cooled
plant derates in heat. The benefit is real and worth stating fairly:
no river withdrawal, no cooling pond, no wet waste ([company
site](https://www.lastenergy.com/technology); April 2025
presentation: "no water dependency due to air cooling").

## What has not been disclosed (the Part Two checklist)

For the public record, here is the list of things this design must
publish before anyone — including the NRC — can call the risks
"bounded":

1. The decay-heat removal system and how it behaves after a total
   loss of power (10 CFR 50.34 PSAR contents are
   [here](https://www.ecfr.gov/current/title-10/chapter-I/part-50/subpart-A/section-50.34);
   this filing's PSAR defers all of it to Part Two).
2. The MCA bounding analysis itself — the "mutually agreed" bounding
   case criteria the REP promised for November 2026 are not public,
   and neither is any accident analysis against the 1 rem TEDE
   criterion ([proposed 10 CFR
   57.25](https://www.federalregister.gov/documents/2026/07/16/2026-14341/modernizing-reactor-licensing-safety-oversight-and-siting-practices)).
3. Containment (vault) structural, seismic, and aging analysis —
   including over the claimed 1,000+ year spent-fuel storage period
   (current plants are analyzed for 60-year design life with
   restarts; nothing in the public record addresses 1,000 years of
   unopened carbon steel).
4. Emergency planning: current commercial plants owe an emergency plan
   ([10 CFR
   50.47](https://www.ecfr.gov/current/title-10/chapter-I/part-50/section-50.47),
   [Appendix E to Part
   50](https://www.ecfr.gov/current/title-10/chapter-I/part-50/appendix-Appendix%20E%20to%20Part%2050))
   and a plume exposure pathway EPZ — typically about 10 miles in
   radius ([10 CFR
   50.33(g)(1)](https://www.ecfr.gov/current/title-10/chapter-I/part-50/section-50.33));
   this filing's PSAR marks those "not applicable" pending Part Two.
5. Spent-fuel disposition — who takes the ~35 tonnes (Caldwell) to
   ~1,000 tonnes (Haskell) of sealed spent fuel out of the ground, or
   the legal basis for leaving it, for whom, and for how long.
6. The actual EAB/EPZ for the Caldwell site (the 164-ft design minimum
   in the company's presentation is a floor, not a determination).

**Bottom line.** The PWR-20 is a real, standard PWR at micro scale,
and the company has been unusually frank about the shape of its safety
case: one barrier, passive everything, no operators, no refueling, and
the steel can is the whole argument. That argument is checkable. As
of today it is checked by a single page of design criteria and
nothing more — and the parts of it that are hardest to believe (the
decay-heat path from fuel to wall, the multi-year steady-state heat rejection, the 1,000-year vault life, the 164-ft EPZ)
are precisely the parts with no public analysis yet. Every estimate
above is ours, reproducible from the linked inputs; when the company's
own numbers appear in Part Two, this page should be the first thing
we update.
