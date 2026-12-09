# Jason Davis portfolio

## Local preview

Run `python -m http.server 4173 --bind 127.0.0.1 --directory portfolio` from this folder and open <http://127.0.0.1:4173/>. The preview uses static HTML, CSS, JavaScript, local fonts, artwork, and project JSON. It has no build step.

The opening uses the full-width black-hole artwork. The project tiles lead to Nova Signals, case studies, and specific lab activities. Seven activities share the Discovery Lab, followed by skills and an expanded Ancient Civilizations research section at the terrestrial horizon. The homepage links to the Sources map and a specific event in Nova’s research bulletin. Edit the bio in `portfolio/index.html`, case studies in `portfolio/projects.json`, catalog interactions in `portfolio/app.js`, and activities in `portfolio/discovery.js`. Each tab retains its state until the page reloads. The lab counts seven activities, and the closing specimen study tracks its two features independently. Both reset on reload.

| Activity | Visitor action | Destination or source |
| --- | --- | --- |
| Deep space | Zoom from the Webb field to JADES-GS-z14-0, then compare the two ALMA oxygen spectra. | [Nova Signals](https://nova-origins.com/signals) and [Webb field and inset](https://esawebb.org/images/jades4/) and [ALMA spectra](https://www.eso.org/public/images/eso2507b/) |
| Universe theory | Double a model horizon by varying its mass. The sizing uses the classical Schwarzschild relation. | [NASA explanation](https://imagine.gsfc.nasa.gov/science/objects/black_holes2.html) and [Nova research experience](https://nova-origins.com/universe-cinematic/) |
| Ancient worlds | Examine the brow ridge and cranial vault of Skhūl V. The Smithsonian dates it to 80,000–120,000 years ago. This is one entry point into the wider Ancient Civilizations research archive. | [Smithsonian fossil record](https://humanorigins.si.edu/evidence/human-fossils/fossils/skh%C5%ABl-v) and [photograph by Wapondaponda, cropped by UtaUtaNapishtim](https://commons.wikimedia.org/wiki/File:Skhul.JPG), displayed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Workflow lab | Adjust workload and human-review time to estimate savings or additional effort. | [Hire One](https://gethireone.com/) |
| Agent workshop | Assemble a deterministic three-stage handoff, run a ticket, and inspect each stage’s output. | Local example inspired by AgentForge Academy |
| Gamified learning | Answer a short AgentForge operator question, earn XP, then open the full academy. | Local AgentForge Academy micro-mission and playable app |
| Care loop | Meet Blue, choose a free care action, approve a quest, then request a reward and watch the stars stay reserved until a grown-up decides. | QuestCritter family tablet build; the simulation follows its care and reward rules |
| Lidar survey | Reveal detector candidates over Maiden Castle, then compare them with the manual reference view. | Ancient Civilizations UK reference imagery; detector candidates are model output |

The two active owner-supplied domains are Nova Origins and Hire One. Hire One’s project README confirms the small-business AI workflow focus and gethireone.com domain. The production site returned a browser challenge during the direct HTTP check. GOOCI Receipts was removed from the active catalog for now; its original reference capture remains under `reference/` for comparison.

The Nova project tile uses a wide crop of the current design’s planet-and-landscape panorama (`/home/jd/Nova_Origins_Framer_Revision_01/assets/panorama.png`) and links to the live site. The earlier three-domain design preview was removed. The live homepage was checked on 2026-12-09 and presents the “Under One Sky” design.

The Webb field and galaxy inset are crops of the JADES release image. Credit NASA, ESA, CSA, STScI, B. Robertson, B. Johnson, S. Tacchella and P. Cargile. The spectra image is credited to ALMA (ESO/NAOJ/NRAO), S. Carniani et al., S. Schouws et al. and the Webb image team. [Webb image and credits](https://esawebb.org/images/jades4/) · [ALMA image and credits](https://www.eso.org/public/images/eso2507b/) · [Oxygen discovery](https://www.eso.org/public/news/eso2507/).

## Apps, prototypes and research

| Portfolio project | Source for the showcase | What visitors can inspect |
| --- | --- | --- |
| My-SLP (My Home SLP) | `My-Home-SLP/docs/evidence/go-tap/actionable-tablet.png`, `go-demo/demo-tablet.png` and `go-picture-match/matching-tablet.png` under the same evidence directory | Three real Animal Adventure tablet screens from the GO round, converted to WebP |
| Real Story Machine (Nova Starbound Stories) | `real-story-machine/README.md`, `docs/BETA_RELEASE_STATE_CHANGE_RECORD.md` and `services/family_voice_gateway/nova_family_voice_gateway/upstream.py` | Two locally written sample openings illustrate adult approval of story details. Voicebox is an upstream tool. |
| Terpenee System | `Terpenee_System/dcts/simulation/firmware/v4_8_1/results/browser/native/dashboard-multizone.png` and `dcts/release/v5_0_2/MVP_VALIDATION_PLAN.md` | A cropped simulator capture and explanations of the expected door and probe responses |
| Civic Signal Minnesota | `ACIO-RADAR/README.md` and `tests/fixtures/agenda_sample.html` | Two fictional agenda items with sample reviewer questions |
| Career Search Assistant | `Career_Search_Assistant/README.md` | Case study of the desktop app’s evidence matching and application tracking |
| Hire One | `/home/jd/hire-one` and the live copy at gethireone.com | Three captured website moments: the hero, the draft-only solution and the “nothing sends on its own” guardrail |
| QuestCritter | `Quest_Critters/questcritter-build151` Build 151, using the Blue render at `assets/dogs/blue/dog_front.png` and the install and dashboard records under the same tree | Three illustrated Blue care moments in the project details, plus a Discovery Lab activity that simulates the care and star rules |
| Ancient Civilizations | `Ancient-Civilizations/contracts/nova_origins/review/images/maiden-castle-*.png` and `sprint5_discovery_workbench.v1.1.json` | Hillshade, detector and reference views of Maiden Castle, plus the Lidar survey activity. UK reference imagery only; Minnesota candidate detail stays private. |
| AgentForge Academy | `/home/jd/Desktop/AgentForge_Academy`, copied to `portfolio/agentforge/` | Three captured app screens, a playable standalone build and the Discovery Lab micro-mission. The optional Claude tutor bridge is not included; progress is local to the browser. |
| Cortex | `Downloads/cortex_gate_bootstrap/cortex-gate-evaluator` and `cortex-gate-agent`, with `docs/CORTEX_1_0_CLOSURE.md` | A single architecture illustration and case study of the trust path. No live demo or production claim. |
| BRAND | `/home/jd/BRAND`, `docs/governance/PRODUCT_THESIS.md` and `backend/README.md` | A single architecture illustration and case study of the learning evidence loop. The 45-test in-memory backend is a prebuild core, not a live learner product. |

Hire One now carries a three-state website exhibit: the public hero, the proposal workflow and the draft-only review guardrail. The workload estimator remains a separate Discovery Lab activity.

AgentForge Academy is a standalone playable SPA copied into `portfolio/agentforge/`. The Discovery Lab also carries a short AgentForge micro-mission drawn from the same build. It contains three modules, 22 quests and 85 lessons, with local progress, a prompt lab, focus timer, badges and an exportable agent forge. The optional Claude tutor bridge is not copied, so the tutor falls back to its copy/handoff mode. The current content covers AI foundations, workplace missions and agent design; physics and robotics are not part of this version.

GOOCI Receipts has been removed from the active project catalog for now. Its original capture remains in the local-only `reference/` folder; no active card, activity or tag points at it.

QuestCritter is a standalone handheld in development, paired here with a family tablet game and parent companion. Build 151 (2026-12-05) is the latest recorded build: seven playable pets, including Blue the dog, free care and play, spoken quest prompts, a six-round toy match, and parent changes that reconcile offline when the child reopens the game. The handheld board, case fit and button wiring remain pre-hardware work. The portfolio shows a Blue character study and a local simulated care loop; it does not run the game or connect to the family backend. The showcase deliberately omits outfits, hats and props.

QuestCritter’s cover, exhibit scenes and portrait are portfolio illustrations. They composite the game’s Blue render (`assets/dogs/blue/dog_front.png`) onto backgrounds drawn from the game’s room palette. The card cover also pairs Blue with a front-facing Chow Chow illustration prepared for the portfolio; it is not a playable pet in this build. No QuestCritter backend, tablet, or handheld was connected while building this preview.

Ancient Civilizations is now an active, evidence-governed research archive rather than a planned component. It carries deep-human-history source records, Early Americas assessments, lidar benchmarks at Danebury, Maiden Castle and Old Sarum, a discovery workbench and a historical sky explorer. The portfolio uses only the public UK reference imagery from `contracts/nova_origins/review`; no Minnesota terrain, candidate geometry or private findings are copied. The archive is not yet a live Nova Origins route.

Cortex and BRAND are portfolio case studies built from local repositories. Cortex 1.0 is a closure candidate awaiting independent frozen-SHA review; BRAND is a tested in-memory prebuild core with instructional freeze on hold. Neither is deployed or connected to the preview. Their cover images are original architecture illustrations generated for this portfolio, not product screenshots.

## Original site capture

Source <https://jasonda-8862p4t.runable.site/>. The local-only files under `reference/` preserve the published homepage, exact client JavaScript and CSS, favicon, host script, desktop and mobile screenshots, extracted project records, rendered page text, and filter membership. The HTML depends on the original host's asset paths. The new preview is self-contained.

The original site has one home route, section navigation, five project filters and six project-detail dialogs. Its React entry point mounts the “Made with Runable” link independently of the portfolio component. Its HTML also loads a separate host script. The main portfolio preview loads only local portfolio assets. The standalone AgentForge app uses Google Fonts and saves progress in browser storage. The six captured records have no live-demo or repository URLs. The source uses `hello@example.com` and `your-handle` social URLs.

The original contact form validates name, email and message and calls the same-origin oRPC procedure `POST /api/rpc/contact/submit`. This is client-side evidence. Server implementation, message delivery, storage and credentials were unavailable. No contact message was submitted. Contact details and a production delivery path are outstanding. Cloudflare, Supabase and Railway have no deployment or integration in this preview.

## Verification

The hero discovery link targets Nova’s [report on GRB 261113A](https://nova-origins.com/research-updates#:~:text=GRB%20261113A%20receives%20rapid%20multi%2Dobservatory%20follow%2Dup) with a text fragment. The report links to the [GCN observing circulars](https://gcn.nasa.gov/circulars/events/grb-261113a). It is an externally reported event covered by Nova. Chromium followed the hero link and scrolled the named event into view. The second hero link opens [Sources](https://nova-origins.com/sources), and the Deep space activity opens [Signals](https://nova-origins.com/signals).

The local browser checks exercised the thirteen project cards, the seven Discovery Lab activities and the separate fossil study, retry and completion feedback, the workload break-even logic’s negative case, the Hire One three-state website exhibit, the QuestCritter Blue care loop’s free-care, approval, reservation, decline and reset paths, the lidar survey’s overlay and reference paths, the single-state Cortex and BRAND case studies, the AgentForge playable build, its Discovery Lab micro-mission and its local tutor fallback, keyboard slider input, catalog filters, case-study dialogs, canonical domain links, the current Nova design link, and all stations at 320, 390, 768 and 1024 pixels.

## Artwork brief

The built-in image generator produced the asset at `portfolio/assets/nova.webp` from this prompt.

> A widescreen cinematic astronomical artist impression, one imposing black hole seen almost edge-on, centered in frame, photorealistic thin layered turbulent copper and pale-gold accretion disk lit against extremely dark ink-black space. The disk rises on a shallow diagonal from lower left to upper right, wraps into a clearly defined luminous arc over the black circular shadow, with luminous threadlike filaments sweeping far out on both sides; restrained scattered pinprick stars, subtle analog grain. Deep silence, editorial astronomy plate. No letters, words, numbers, grids, diagrams, frames or UI. Wide landscape composition with generous dark room around the main body.

The closing landscape, `portfolio/assets/landfall.webp`, was produced with the built-in image generator. It serves as atmospheric artwork. The specimen alongside it is the credited photograph of Skhūl V. The star field is a small, locally generated decorative texture.

> Wide cinematic landscape photograph style artwork, a prehistoric limestone highland and valley at the first light of dawn, evocative of the eastern Mediterranean. Calm deep indigo sky fades through a narrow amber horizon across the upper third. A small warm sun on the horizon at the far right; soft layers of distant blue ridges, ochre mist, rugged dark foreground stone. Strong spacious horizontal composition for a website's full-width background, with most foreground in shade. Restrained, realistic natural colors. No buildings, lettering, people, archaeological specimens, decorative graphics or UI.
