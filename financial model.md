# Financial Model: Cost Heads (Capex & Opex)

> Editing note: the public page renders from `docs/financial-model-source.md`. Update that file for partner-facing changes.
 
**Status:** Heads only. No numbers yet. This document defines *what* we will cost and *what drives each cost*, so the financial model and the go/no-go document can be updated consistently afterwards.
 
**Structure**
1. **Capex:** one-time investments to set up the business
2. **Opex, Part A: Variable (volume-dependent):** costs that move with call/case volume
3. **Opex, Part B: Fixed:** costs that continue regardless of volume
 
> Cells marked `___` are inputs to fill later. "Input needed" says where the number should come from.
 
---
 
## 0. Inputs to Freeze Before Putting Numbers
 
These choices change which heads apply and how large they are. Decide them first.
 
| # | Decision | Options | Impact |
|---|---|---|---|
| 1 | Call centre model | In-house / outsourced / hybrid | Outsourced removes most call centre capex and turns seats into per-minute or per-seat variable cost |
| 2 | Launch region and languages | Districts, languages ___ | Number of agents, experts, content |
| 3 | Crops covered at launch | 2 to 3 crops ___ | Knowledge base size, labelling effort, expert panel |
| 4 | Channels | Voice, WhatsApp, app | Telephony vs. messaging cost mix, app build capex |
| 5 | Hours of operation | Fixed hours / 24x7 | Agent and expert headcount |
| 6 | Pathologist engagement | Employed / retainer / per-case | Fixed vs. variable split |
| 7 | AI approach | **Decided: outsource ML and CV to an external party** (build / fine-tune / partner remain vendor-side choices) | Shifts ML cost from payroll to vendor fees; adds vendor management (F4A) |
| 8 | Infrastructure | Cloud / on-prem GPUs | Cloud makes compute an opex item (recommended) |
| 9 | Build vs. buy for software | Off-the-shelf CRM and telephony vs. custom | Build capex vs. subscription opex |
| 10 | Volume driver | Cases per month, calls per case, minutes per call | Basis for all variable costs |
 
---
 
## 1. Capex Heads (One-Time Investments)
 
### 1.1 Pre-Operative and Setup
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| C1 | Company formation and legal setup | Incorporation, founders' agreements, shareholder agreement, trademarks, registrations (GST, Shops & Establishment, etc.) | Lump sum | Lawyer / CA quotes |
| C2 | Regulatory and legal opinions | Advisory liability, pesticide-recommendation compliance, data protection (DPDP Act) | Lump sum | Legal quotes |
| C3 | Brand and web presence | Name, logo, website, WhatsApp business verification, helpline number acquisition | Lump sum | Agency quotes |
 
### 1.2 Call Centre Setup (If In-House)
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| C4 | Office fit-out | Interiors, partitions, furniture, air conditioning, signage | ₹ per seat × seats | Vendor quotes |
| C5 | Agent workstations | Computers/laptops, headsets, monitors, UPS | ₹ per seat × seats | Vendor quotes |
| C6 | Networking and power | Internet setup, routers, backup power / generator, cabling | Lump sum | Vendor quotes |
| C7 | Security deposits | Rent deposit, utilities deposit (cash outflow, usually recoverable) | Months of rent | Lease terms |
 
### 1.3 Expert and Review Setup
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| C8 | Expert workstations | Laptops, large colour-accurate displays for image review, headsets | ₹ per expert × experts | Vendor quotes |
| C9 | Reference and diagnostic resources | Reference image libraries, disease guides, licences, optional basic lab-confirmation arrangements | Lump sum | Expert input |
 
### 1.4 Technology Build (One-Time Development)
 
*Check with your accountant whether these are capitalised or expensed; many early-stage companies expense them.*
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| C10 | CRM and case-management setup | Configuration, workflows, SLAs, reports | Lump sum / man-months | Vendor or dev quote |
| C11 | Telephony, IVR and WhatsApp integration | Call flows, IVR scripts, WhatsApp BSP onboarding, API integration | Lump sum | Vendor quotes |
| C12 | Pathologist console | Interface for viewing photos, adding labels, sending remedies | Man-months × rate | Dev estimate |
| C13 | Mobile app (if included in launch) | Android first, photo/video capture, history, notifications | Man-months × rate | Dev estimate |
| C14 | Data pipeline and storage architecture | Ingestion, annotation tool, dataset versioning, security | Man-months × rate | Dev estimate |
| C15 | Initial CV model development **(outsourced)** | Baseline model, evaluation harness, first training runs, delivered by the ML/CV vendor | Vendor milestone fee | Vendor proposal (links to F4.2) |
| C16 | Initial dataset creation | Acquiring or licensing seed images, first-round labelling and expert review | Images × ₹ per image | Annotation / data partner quote |
| C17 | Knowledge base build | Disease–remedy mapping, approved product database, dosage and safety content for launch crops | Crops × diseases × effort | Expert estimate |
| C18 | Analytics and dashboard setup | Operations, quality and outcome dashboards | Man-months | Dev estimate |
| C19 | Security and compliance setup | Penetration test, privacy policy implementation, consent flows | Lump sum | Vendor quote |
 
### 1.5 Launch and Pilot Setup
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| C20 | Training programme creation | Agent scripts, photo guidance material, training videos, SOPs | Lump sum | Internal estimate |
| C21 | Pilot launch assets | Posters, farmer demo kits, branded material, field-agent smartphones | Units × ₹ | Quotes |
| C22 | Initial recruitment | Recruitment fees for first hires and experts | Hires × fee | Agency terms |
| C23 | Capex contingency | Buffer for overruns (typically 10 to 20%) | % of capex | Partner decision |
 
---
 
## 2. Opex Part A: Variable Costs (Depend on Call / Case Volume)
 
**Core volume drivers**
- `Cases per month`
- `Calls per case` (intake + follow-up)
- `Minutes per call`
- `WhatsApp conversations per case`
- `Photos/videos per case`
- `Share of cases by handling mode` (full expert / quick confirm / AI-handled)
- `New farmers onboarded per month`
 
### 2.1 Contact Handling
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| V1 | Inbound call charges | Toll-free minutes, IVR usage | Minutes × ₹/min | Telephony provider rate card |
| V2 | Outbound call charges | Callbacks and follow-up calls | Minutes × ₹/min | Telephony provider rate card |
| V3 | SMS and notifications | Reminders, confirmations, alerts | Messages × ₹ | Provider rate card |
| V4 | WhatsApp Business conversation fees | Per-conversation / per-message charges, BSP usage fees | Conversations × ₹ | BSP / Meta pricing |
| V5 | Call centre agent cost *(step-variable)* | Agents scale with volume in steps; hire when cases per agent exceeds capacity | Cases ÷ cases per agent per month × cost per agent | Productivity assumption, salary benchmarks |
| V6 | Agent incentives and overtime | Per-case or peak-season incentives | % of salary or ₹ per case | HR policy |
| V7 | Outsourced call centre fees (if applicable) | Per-minute or per-seat fees | Minutes or seats × ₹ | Vendor quotes |
 
### 2.2 Expert and Quality
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| V8 | Pathologist: full review | Per-case or per-hour expert time | Cases × minutes × ₹/hour | Expert quotes |
| V9 | Pathologist: quick confirm | Reduced review time on AI-assisted cases | Cases × minutes × ₹/hour | Expert quotes, pilot timing |
| V10 | Second opinion / escalation | Senior expert for low-confidence or high-risk cases | % of cases × ₹ | Escalation rate assumption |
| V11 | Quality audit sampling | Random review of auto-resolved and manual cases | % of cases audited × ₹ | QA policy |
| V12 | Lab confirmation / sample logistics (if offered) | Sample testing, courier | Samples × ₹ | Lab quotes |
 
### 2.3 Technology and Data (Usage-Based)
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| V13 | Image/video storage | Cloud storage growth | GB per case × ₹/GB × cases | Cloud pricing |
| V14 | Bandwidth and media processing | Transfer, compression, key-frame extraction | GB × ₹ | Cloud pricing |
| V15 | AI inference compute | CV model predictions per photo/video | Inferences × ₹ | Cloud / GPU pricing |
| V16 | Speech-to-text and translation | Voice notes, call transcription, regional language translation | Minutes × ₹ | API pricing |
| V17 | Voice note / message generation | Text-to-speech for remedy delivery in local language | Messages × ₹ | API pricing |
| V18 | Data annotation (ongoing) | Labelling of new images for retraining | Images labelled × ₹ | Annotation vendor / internal rate |
 
### 2.4 Revenue-Linked and Acquisition
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| V19 | Payment gateway fees | Transaction fees on farmer payments | % of revenue | Gateway terms |
| V20 | Partner revenue share / commissions | FPO, dealer, or channel partner share | % of revenue or ₹ per farmer | Partner agreements |
| V21 | Farmer acquisition: variable | Referral fees, field-agent incentives per farmer onboarded | Farmers onboarded × ₹ | Pilot data |
| V22 | Customer support for B2B partners | Account management cost tied to partner volume | Partners × ₹ | Internal estimate |
| V23 | Claims and goodwill provision | Compensation, refunds, or goodwill gestures for service failures | % of revenue or cases | Risk policy |
 
---
 
## 3. Opex Part B: Fixed Costs (Continue Regardless of Volume)
 
*Items marked **(step)** are fixed within a volume range but jump when volume crosses a threshold (for example, another supervisor or a larger office).*
 
### 3.1 People (Core Team), Phased Onboarding
 
**Sourcing key:** **IH** = in-house employee · **RT** = retainer · **OS** = outsourced (paid as vendor fee, not payroll)
 
#### Phase definitions
 
| Phase | Trigger | Farmers subscribed | Cases / month (expected) | Focus |
|---|---|---|---|---|
| **P1** | Start of operations | 0 to ___ | ___ | Validate service, run pilot, build data foundation |
| **P2** | When subscribed farmers reach **xx** | xx to xxx | ___ | Systematise operations, paid partners, AI-assisted workflow |
| **P3** | When subscribed farmers reach **xxx** | xxx and above | ___ | Scale volume, selective automation, more crops/regions |
 
*Hiring rule (to confirm):* hire for the next phase when the trigger is reached, or earlier if utilisation exceeds ___ % for ___ consecutive weeks. Allow ___ weeks lead time for recruitment.
 
#### Headcount by phase
 
*Headcounts below are **indicative starting suggestions** to be edited. `___` means to be decided. Cost per head is taken from the "Input needed" column.*
 
| Code | Head | Sourcing | P1 | P2 | P3 | Cost basis / input needed |
|---|---|---|---|---|---|---|
| F1 | Founders' compensation | IH | ___ | ___ | ___ | Partner agreement (₹/month per person) |
| F2 | Head of agronomy / chief pathologist | IH | 1 | 1 | 1 | Market benchmark (₹/month) |
| F3 | Core expert retainers (pathologists, crop-wise) | RT | 2 | 4 | 8 | Retainer ₹/month per expert; per-case fees sit in V8 to V10 |
| F4 | **ML and computer vision engineering** | **OS** | Scope + baseline | Ongoing build + retraining | Expanded crops/regions | **Vendor fee**: monthly retainer + milestone/retraining fees (see below) |
| F4A | AI product owner / vendor manager and data liaison | IH | 0 (founder covers) | 1 | 1 to 2 | Salary benchmark (₹/month); owns vendor deliverables, data quality, acceptance testing |
| F5 | Product and engineering (non-ML: CRM, console, app, integrations) | IH | 1 | 3 | 5 | Salary benchmark (₹/month per head) |
| F6 | Operations and partnerships (service operations, SLAs, B2B/FPO/input-company partnerships) | IH | 1 | 2 | 3 | Salary benchmark (₹/month per head) |
| F6A | **Growth and community lead**: owns farmer acquisition, social campaigns, meetup programme, partner co-marketing | IH | 1 *(a founder can fill this in P1)* | 1 | 1 | Salary benchmark (₹/month) |
| F6B | **Field community coordinators**: organise and run farmer meetups, demos and village activation; regional-language speakers | IH or contract with per-event honorarium | 2 | 4 | 8 | Salary (₹/month) or honorarium; basis: 1 coordinator per ___ districts / clusters |
| F6C | **Digital and social media executive**: regional-language content, WhatsApp communities, short videos, paid-social management | IH, or freelance/agency in P1 | 1 *(freelance)* | 1 | 2 | Salary or retainer (₹/month) |
| F7 | Call centre supervisors and QA **(step)** | IH | 1 | 2 | 4 | Per N agents (span of control = ___ agents per supervisor) |
| F8 | Finance, admin and HR | IH / part-time or outsourced in P1 | Part-time | 1 | 2 | Salary or retainer (₹/month) |
| F9 | Employee benefits and statutory costs | n/a | % | % | % | % of IH salaries (PF, ESI, insurance, gratuity, bonus) |
 
**Who runs campaigns and farmer meetups?** F6A owns the plan and budget, F6B executes meetups on the ground, and F6C runs social and WhatsApp content. Pathologists (F2, F3) appear as speakers at meetups, so budget their time (an honorarium per event or part of their retainer). Per-farmer incentives and referral rewards sit in V21; the cost of running the events and campaigns sits in F19 (see the breakdown below).
 
**Note:** call centre agents are *not* listed here. They scale with call volume and sit under **V5** (variable), but their number will also step up as the farmer base grows through P1 to P3. The same applies to the expert per-case costs under V8 to V10.
 
#### F4: Outsourced ML and CV vendor, how to cost it
 
| Component | Description | Billing basis | Input needed |
|---|---|---|---|
| F4.1 Core retainer | Dedicated team time (ML engineers, MLOps, QA) | ₹/month, fixed per phase | Vendor proposal |
| F4.2 Milestone fees | Baseline model, new crop/disease packs, major releases | ₹ per milestone | Vendor proposal |
| F4.3 Retraining and evaluation cycles | Scheduled retraining on new labelled data | ₹ per cycle × cycles/year | Vendor proposal |
| F4.4 Support and monitoring | Drift monitoring, incident response, SLAs | ₹/month | Vendor proposal |
| F4.5 Compute (if vendor passes through) | Training and inference infrastructure | At cost or marked up | Vendor terms (avoid double counting with V15 and F15) |
 
**Outsourcing points to settle in the contract** *(affect cost and risk)*:
- **Ownership** of the model, weights, training data, labels and code (the company must own or have perpetual rights)
- **Data security** and farmer-consent compliance in the vendor's environment
- **Exit and handover** plan, documentation, and the right to move to another vendor or in-house later
- **Performance commitments**: accuracy targets on agreed test sets, response times, uptime
- **Dependency risk**: vendor continuity, key-person risk, pricing changes
 
### 3.2 Premises and Infrastructure
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| F10 | Rent and facilities **(step)** | Office or call centre rent, maintenance, housekeeping | ₹/sq ft × area | Local rates |
| F11 | Utilities | Electricity, internet, generator fuel | ₹/month | Estimates |
| F12 | Telephony platform base fees | Monthly platform licence, number rentals, minimum commitments | ₹/month | Provider plans |
| F13 | WhatsApp BSP base fees | Monthly platform fee | ₹/month | BSP plans |
| F14 | Software subscriptions | CRM licences (per seat) **(step)**, productivity, collaboration, design, security tools | Seats × ₹ | Vendor pricing |
| F15 | Cloud baseline | Dev/test environments, minimum production infrastructure, monitoring, backups | ₹/month | Cloud pricing |
 
### 3.3 AI and Knowledge Maintenance
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| F16 | Model retraining and evaluation **(outsourced; see F4.3)** | Scheduled retraining cycles, benchmark upkeep, billed by the ML/CV vendor. Keep here only if not already counted in F4 | Cycles × ₹ | Vendor proposal |
| F17 | Knowledge base upkeep | Updates to disease, product and regulatory content | ₹/month | Expert estimate |
| F18 | Research and data partnerships | Collaborations with universities / institutes, data licences | ₹/year | Negotiation |
 
### 3.4 Go-to-Market and Brand (Fixed Programmes)
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| F19 | Marketing and community programmes | Farmer meetups, demos, local events, content, paid social, WhatsApp community, village ambassadors (detailed in 3.4A) | ₹/month; see breakdown | Plan from F6A |
| F20 | Partnership development | Travel, workshops, pilots with FPOs and input companies | ₹/month | Plan |
| F21 | Sales and account development | Bidding, proposals, partner onboarding materials | ₹/month | Plan |
 
#### 3.4A F19 Breakdown: Campaigns and Farmer Meetups
 
| Sub-head | What's included | Driver / unit | Input needed |
|---|---|---|---|
| F19.1 Farmer meetups and demos | Venue or open-space hire, tent/seating, refreshments, sound system, printed demo material, local announcements | Events per month × ₹ per event | Pilot estimate |
| F19.2 Event travel and logistics | Coordinator and expert travel, vehicle hire, accommodation where needed | Events × ₹ | Plan |
| F19.3 Expert participation at events | Honorarium or time cost for pathologists speaking at meetups | Events × experts × ₹ | Expert agreements |
| F19.4 Village ambassador / farmer champion programme | Honoraria, training, branded kit for trusted local farmers | Champions × ₹/month | Plan |
| F19.5 Paid social and digital ads | Facebook/Instagram/YouTube/WhatsApp click-to-chat ads | ₹/month | Plan, CAC target |
| F19.6 Content production | Regional-language videos, voice clips, posters, infographics, translation | Pieces × ₹ | Quotes |
| F19.7 WhatsApp community management tools | Broadcast tooling, community moderation, chatbots for onboarding | ₹/month | Vendor pricing |
| F19.8 Printed and outdoor material | Posters, banners, helpline stickers, wall paintings | ₹ per batch | Quotes |
| F19.9 Partner co-marketing | Joint events with FPOs, dealers, KVKs, input companies | ₹ per event | Partner agreements |
 
**Campaign planning inputs (to size F6B and F19):** number of districts/clusters, meetups per cluster per month, average attendees per meetup, conversion rate from attendee to registered/subscribed farmer, and target cost per acquired farmer.
 
### 3.5 Governance, Compliance and Risk
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| F22 | Legal and professional fees | Retainer, contracts, IP, compliance filings | ₹/month | Quotes |
| F23 | Accounting, audit and tax | Bookkeeping, statutory audit, GST and tax filings | ₹/year | Quotes |
| F24 | Insurance | Professional indemnity, cyber, general liability, key-person | ₹/year | Insurer quotes |
| F25 | Security and compliance maintenance | Periodic audits, privacy compliance upkeep | ₹/year | Vendor quotes |
 
### 3.6 People Development and General
 
| Code | Head | What's included | Driver / unit | Input needed |
|---|---|---|---|---|
| F26 | Recruitment and onboarding | Ongoing hiring costs (separate from setup recruitment) | Hires × ₹ | Hiring plan |
| F27 | Training and upskilling | Refresher training for agents and experts, certifications | ₹/year | Training plan |
| F28 | Travel and field visits | Founders' and team travel | ₹/month | Plan |
| F29 | Bank charges and miscellaneous | Banking fees, small expenses | ₹/month | Estimate |
| F30 | Opex contingency | Buffer for unplanned costs | % of fixed opex | Partner decision |
 
---
 
## 4. Below the Operating Line (Track Separately)
 
| Code | Head | Notes |
|---|---|---|
| N1 | Depreciation and amortisation | Non-cash; spreads capex over useful life |
| N2 | Interest and financing costs | If any debt or venture debt is raised |
| N3 | Income tax | Depends on profitability and tax planning |
| N4 | Working capital movements | Delayed B2B or government payments, advances, deposits |
 
---
 
## 5. How These Heads Feed the Model
 
```
CAPEX (C1 to C23)  ──►  Upfront funding need + depreciation (N1)
 
VARIABLE OPEX (V1 to V23)  ──►  Variable cost per case  ──►  Contribution per case
        driven by: cases/month, calls per case, minutes per call,
                   handling-mode mix, farmers onboarded, revenue
 
FIXED OPEX (F1 to F30)  ──►  Monthly fixed burn  ──►  Break-even cases/month
 
Contribution per case × cases  −  Fixed opex  =  Operating result (EBITDA)
```
 
**Mapping to the earlier go/no-go document**
| Earlier line | Now covered by |
|---|---|
| Call centre agent time | V5, V6 (and V7 if outsourced) |
| Pathologist time | V8 to V10 (variable) and F3 (retainers) |
| Telephony / WhatsApp | V1 to V4 (variable) and F12, F13 (base fees) |
| Cloud / AI inference / tools | V13 to V18 (variable) and F14, F15 (fixed) |
| Fixed monthly team and overheads | F1 to F30 (people phased P1 to P3 in 3.1, including growth and field community roles F6A to F6C; ML/CV work is an outsourced vendor fee, F4) |
| Funding need (setup) | C1 to C23 |
 
---
 
## 6. Next Steps
 
- [ ] Confirm the structure: add, merge or remove heads
- [ ] Freeze the Section 0 decisions
- [ ] Define the P2 (xx) and P3 (xxx) farmer-subscription triggers and expected cases per month
- [ ] Shortlist ML/CV vendors and get proposals covering F4.1 to F4.5 and the contract points in 3.1
- [ ] Collect quotes and benchmarks (owner: ___ , due: ___)
- [ ] Build the financial model (spreadsheet) using these codes
- [ ] Update the go/no-go document with the model's outputs
 