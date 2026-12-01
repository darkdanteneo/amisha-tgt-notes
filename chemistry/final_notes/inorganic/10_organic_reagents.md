# 10. Organic reagents in inorganic chemistry

**Final exam notes:** each reagent is summarized by its donor atoms, chelate stability and analytical use. The syllabus also asks about medical use. Separate approved medical use from experimental research.

## Analytical organic reagents

![Bidentate chelation and EDTA donor atoms](images/p10_chelate_ring.svg)

![Donor structures of dimethylglyoxime, EDTA, oxine, phenanthroline, thiosemicarbazones and dithizone](images/p10_reagent_donor_structures.svg)

*Gold labels mark representative donor atoms. Thiosemicarbazone/dithizone binding depends on protonation, tautomer and metal; the plate identifies possible donors, not a fixed complex geometry.*

- Chelation occurs when a multidentate ligand forms rings with a metal.
- The chelate effect often favors a complex with one multidentate ligand over one with similar monodentate ligands.
  - Releasing several particles into solution often increases entropy.

## Ligand structures and stability essentials

| Reagent | Donor set / binding | Representative analytical complex |
|---|---|---|
| Dimethylglyoxime (H2DMG) | Two oxime N donors after deprotonation; often bidentate | Red square-planar `Ni(HDMG)2`; intermolecular H-bonding helps stabilize the solid. |
| EDTA (H4Y) | Up to 6 donors: 2 amine N + 4 carboxylate O; usually hexadentate | ` [CaY]2−`, `[MgY]2−`, `[FeY]−` for Y4−; geometry adapts to metal/solution. |
| 8-Hydroxyquinoline (oxine, HQ) | N and deprotonated phenoxide O; bidentate | Often neutral `M(Q)3` for M3+ (e.g. Al); precipitates/extracts metal under controlled pH. |
| 1,10-Phenanthroline (phen) | Two ring N donors; rigid bidentate chelator | `[Fe(phen)3]2+`, orange-red ferroin; Fe(III) form has a different colour. |
| Thiosemicarbazones | Variable N/S donor combinations; neutral or deprotonated forms | Metal binding and stoichiometry depend on parent aldehyde/ketone, substituent and pH. |
| Dithizone (H2Dz) | N/S donor ligand; tautomerism/deprotonation varies with medium | Coloured, often extractable metal dithizonates; selectivity is pH- and solvent-dependent. |

- For `M + L ⇌ ML`, `Kf=[ML]/([M][L])`; a multistep chelator has stepwise constants `K1, K2,…` and overall constant `βn=K1K2…Kn`.
- If some ligand is protonated, use the conditional formation constant `Kf′`.
  - It accounts for the fraction of ligand in a form that can bind.
- A large thermodynamic formation constant does not mean rapid formation: kinetic inertness is a separate property.

### Stability factors

- **Ring size/geometry:**
  - 5- and 6-membered chelate rings are often favorable because strain and bite angle are reasonable.
  - Smaller rings can be strained; larger flexible rings lose preorganization.
  - This is a trend, not a rule.
  - Count ring atoms by tracing the metal–donor–ligand path; state whether the metal is included.
- **Metal oxidation state:** for the same metal and ligand, a higher positive charge often strengthens attraction to negative donor atoms.
  - Ionic radius, d configuration, ligand-field stabilization and redox conditions can change this trend.
- **Coordination number:**
  - Metal size and preferred geometry must match the ligand donor spacing and denticity.
  - EDTA can leave sites unoccupied or bind less than hexadentate for some metal/condition combinations.
- **Conditions:** pH changes protonation. Other ions, reagents, solvent, ionic strength, temperature and precipitation/extraction can change selectivity.
  - Masking agents bind selected interfering ions.
  - Compare conditional constants at the working pH.
- **Chelate effect:** one multidentate ligand can replace several monodentate ligands.
  - Releasing several particles into solution often increases entropy.
  - Compare balanced reactions and `ΔG = ΔH − TΔS`. Entropy is not the only cause.

## Analytical uses by reagent

- **DMG:** In mildly ammoniacal buffered solution, Ni2+ forms a bright-red precipitate.
  - Filter, wash and dry to constant mass for gravimetry; contamination/coprecipitation and pH affect the result.
  - Pd2+ and other ions may interfere, so use prescribed separation/masking and confirm with an independent test.
- **EDTA titration formats:**
  - **Direct:** titrate with EDTA using a metallochromic indicator.
  - **Back:** add excess standardized EDTA, then titrate the excess with a second metal.
  - **Displacement:** use a metal–EDTA complex when the analyte forms a more stable complex.
  - **Indirect:** measure an anion after adding a known excess metal.
  - All formats rely on known stoichiometry and controlled pH.
  - **Worked back titration:**
    - Add 25.00 mL of 0.0100 M EDTA to a metal sample: `0.250 mmol` EDTA.
    - A 1:1 back titrant at 0.0100 M uses 7.50 mL: `0.075 mmol` excess EDTA.
    - Bound EDTA = `0.250 − 0.075 = 0.175 mmol`.
    - Metal in sample = `0.175 mmol`.
- **Oxine:**
  - Metal oxinates can be precipitated or solvent-extracted for gravimetric/separation methods.
  - Control selectivity with pH and masking. Many metals respond, so oxine is not intrinsically specific to Al.
- **Phenanthroline:**
  - Fe2+ forms orange-red `[Fe(phen)3]2+` (ferroin), measured spectrophotometrically.
  - For total iron, first reduce Fe3+ quantitatively. Control pH and use blanks.
  - The Fe2+/Fe3+ couple also makes ferroin useful as a redox indicator.
- **Thiosemicarbazones:**
  - N/S donor chelators can form coloured complexes with selected metal ions; they are studied as analytical/bioinorganic ligands.
  - Selectivity depends on the derivative, solvent, pH and competing ions. There is no universal metal response for the whole class.
- **Dithizone:**
  - Extracts coloured complexes of Pb, Zn, Cd, Hg and other metals into organic solvent at selected pH.
  - Use reagent blanks, controlled extraction pH and masking agents. Colour alone cannot distinguish mixtures.

## Chemotherapy context: what the syllabus wording means

- Chelation therapy uses a chosen ligand to bind a specific toxic or excess metal.
  - It can help remove or redistribute that metal.
  - The correct ligand depends on the metal and requires clinical supervision.
  - An analytical chelator is not automatically a medicine.
- **EDTA:** calcium disodium edetate is approved for specific cases of lead poisoning.
  - Disodium edetate is a different salt. It can bind calcium dangerously.
  - These salts are not interchangeable.
  - Other chelators are selected for other metals.
  - This is an educational distinction, not treatment guidance.
  - See the [current DailyMed/FDA label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=710a2c8c-3620-4f6f-b8fc-fb19ab9e9f22).
- **8-Hydroxyquinoline:** oxine and some derivatives have antiseptic or biological uses.
  - Some metal-binding derivatives have been studied as medicines.
  - Metal-complex formation alone does not show that a compound is an approved cancer treatment.
- **1,10-Phenanthroline:** principally an analytical ligand and laboratory metal chelator; phenanthroline derivatives have biological/medicinal research, but the parent reagent is not a standard chemotherapy agent.
- **Thiosemicarbazones:** researchers study some derivatives and their metal complexes for antimicrobial or anticancer activity.
  - These findings apply to specific compounds. They do not show that the class is an approved chemotherapy.
- **Dithizone:** primarily an analytical extraction reagent and toxic-metal complexant; the syllabus association with chemotherapy should be framed as chelation/biological context, not as an established cancer treatment.
- **DMG:** chiefly the analytical nickel reagent in this syllabus; do not imply a therapeutic use.

### Exam comparison and common traps

1. Strongest straightforward bidentate/hexadentate distinction: phenanthroline, DMG and oxine are bidentate; EDTA can be hexadentate.
2. Identify nickel: red Ni(DMG)2 precipitate in ammoniacal medium.
3. Identify Fe2+: orange-red ferroin with 1,10-phenanthroline.
4. Complexometric titration: EDTA usually binds one metal ion per EDTA molecule, regardless of the metal charge. Balance the complex charge separately.
5. Chelate stability is thermodynamic; rate of ligand exchange is kinetic.
6. Analytical reagent, experimental anticancer candidate and approved chelation drug are three different claims.

### Coverage check

- Chelation and effects of ring size, oxidation state and coordination number: opening section and stability factors.
- DMG, EDTA, oxine, phenanthroline, thiosemicarbazones and dithizone in analysis: analytical-use section/table.
- Syllabus chemotherapy context for EDTA, oxine, phenanthroline, thiosemicarbazones and dithizone: dedicated section, with evidence level identified.

- **Sources:** e-PG Pathshala, factors affecting complex stability (P03), complexometric titrations (Analyt P01) and bioinorganic chemistry (P15);
- local reagent topic files in [organic_reagents](../../raw_data/01_inorganic_chemistry/organic_reagents/);
- [chapter outline](../../inorganic_outline/10_organic_reagents.md).
- The locally collected reagent pages are scraped references, not sufficient authority for current clinical indications.

- **Previous-paper practice:** no direct organic-reagent item was identified in the indexed 26018 question list.
- The notes retain all syllabus-named reagents and distinguish analytical use from therapy/research; absence from one different-post-code paper is not evidence of exclusion.
- See the [question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md).
