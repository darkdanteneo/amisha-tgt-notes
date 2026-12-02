# 10. Organic reagents in inorganic chemistry

**Focus:** donor atoms, chelate stability, analytical use; distinguish approved medical use from research.

## Analytical organic reagents

![Bidentate chelation and EDTA donor atoms](images/p10_chelate_ring.svg)

![Donor structures of dimethylglyoxime, EDTA, oxine, phenanthroline, thiosemicarbazones and dithizone](images/p10_reagent_donor_structures.svg)

*Gold labels mark representative donor atoms. Thiosemicarbazone/dithizone binding depends on protonation, tautomer and metal; the plate identifies possible donors, not a fixed complex geometry.*

- Chelation occurs when a multidentate ligand binds a metal through multiple donor atoms, forming metal-containing rings.
- The chelate effect is the frequent preference for a multidentate complex over a comparable complex with monodentate ligands. Release of multiple particles often increases entropy.

## Ligand structures and stability essentials

| Reagent | Donor set / binding | Representative analytical complex |
|---|---|---|
| Dimethylglyoxime (H2DMG) | Two oxime N donors after deprotonation; often bidentate | Red square-planar `Ni(HDMG)2`; intermolecular H-bonding helps stabilize the solid. |
| EDTA (H4Y) | Up to 6 donors: 2 amine N + 4 carboxylate O; usually hexadentate | ` [CaY]2−`, `[MgY]2−`, `[FeY]−` for Y4−; geometry adapts to metal/solution. |
| 8-Hydroxyquinoline (oxine, HQ) | N and deprotonated phenoxide O; bidentate | Often neutral `M(Q)3` for M3+ (e.g. Al); precipitates/extracts metal under controlled pH. |
| 1,10-Phenanthroline (phen) | Two ring N donors; rigid bidentate chelator | `[Fe(phen)3]2+`, orange-red ferroin; Fe(III) form has a different colour. |
| Thiosemicarbazones | Variable N/S donor combinations; neutral or deprotonated forms | Metal binding and stoichiometry depend on parent aldehyde/ketone, substituent and pH. |
| Dithizone (H2Dz) | N/S donor ligand; tautomerism/deprotonation varies with medium | Coloured, often extractable metal dithizonates; selectivity is pH- and solvent-dependent. |

- $M+L\rightleftharpoons ML$: $K_f=\frac{[ML]}{M}$; stepwise constants $K_1,K_2,\ldots$ → $\beta_n=\prod_{i=1}^n K_i$.
- Ligand protonation reduces the fraction available to bind; the conditional formation constant $K_f'$ accounts for that fraction under stated conditions.
- High thermodynamic $K_f$ does not imply fast formation; kinetic inertness is separate.

### Stability factors

- **Ring size/geometry:**
  - 5-/6-membered rings often favoured: reasonable strain and bite angle. Smaller rings may be strained; larger flexible rings lose preorganisation. Trend, not rule.
  - Count ring atoms along metal–donor–ligand path; state whether metal is included.
- **Metal oxidation state:** for same metal/ligand, higher positive charge often strengthens attraction to negative donors; radius, d configuration, ligand field and redox conditions can alter trend.
- **Coordination number:** metal size/geometry must match donor spacing/denticity; EDTA can bind below hexadentate or leave sites open depending on metal/conditions.
- **Conditions:** pH changes protonation; competing ions/reagents, solvent, ionic strength, temperature, precipitation/extraction affect selectivity. Mask interfering ions; compare conditional constants at working pH.
- **Chelate effect:** multidentate ligand may replace several monodentates; released particles often increase entropy. Compare balanced reactions and $\Delta G=\Delta H-T\Delta S$; entropy is not the only contribution.

## Analytical uses by reagent

- **DMG:** Ni²⁺ in mildly ammoniacal buffer → bright-red precipitate. Gravimetry: filter, wash, dry to constant mass; pH, contamination/coprecipitation affect result. Pd²⁺ and others interfere → prescribed separation/masking + independent confirmation.
- **EDTA titration formats:**
  - **Direct:** EDTA + metallochromic indicator.
  - **Back:** excess standard EDTA → titrate excess with second metal.
  - **Displacement:** analyte forms more stable complex than metal–EDTA reagent.
  - **Indirect:** determine anion after adding known excess metal.
  - All require known stoichiometry and controlled pH.
  - **Worked back titration:**
    - Added EDTA: `25.00 mL × 0.0100 M = 0.250 mmol`; 1:1 back titrant `7.50 mL × 0.0100 M = 0.075 mmol` excess.
    - Bound EDTA = sample metal = `0.250 − 0.075 = 0.175 mmol`.
- **Oxine:** precipitate/extract metal oxinates for gravimetry/separation; pH + masking control selectivity. Many metals respond; not Al-specific.
- **Phenanthroline:** Fe²⁺ → orange-red `[Fe(phen)₃]²⁺` (ferroin), spectrophotometry; total Fe: first reduce Fe³⁺ quantitatively, control pH, use blanks. Fe²⁺/Fe³⁺ couple → redox indicator.
- **Thiosemicarbazones:** N/S chelators form coloured complexes with selected metals; analytical/bioinorganic research. Selectivity depends on derivative, solvent, pH, competing ions; no universal class response.
- **Dithizone:** extracts coloured Pb/Zn/Cd/Hg and other complexes into organic solvent at selected pH; use blanks, controlled pH, masking. Colour alone cannot distinguish mixtures.

## Chemotherapy context: what the syllabus wording means

- Chelation therapy: selected ligand binds toxic/excess metal → removal or redistribution; choice depends on metal and needs clinical supervision. Analytical chelator ≠ automatically a medicine.
- **EDTA:** calcium disodium edetate approved for specific lead-poisoning cases. Disodium edetate is a different, non-interchangeable salt and can dangerously bind calcium; other metals need other chelators. Educational distinction, not treatment guidance.
- **8-Hydroxyquinoline:** oxine/some derivatives have antiseptic or biological uses; some metal-binding derivatives studied as medicines. Complex formation alone does not establish approved cancer treatment.
- **1,10-Phenanthroline:** analytical/laboratory chelator; derivatives studied biologically/medicinally, parent not standard chemotherapy.
- **Thiosemicarbazones:** selected derivatives/metal complexes studied for antimicrobial/anticancer activity; findings are compound-specific, not class-wide approval.
- **Dithizone:** analytical extraction reagent / toxic-metal complexant; chemotherapy link is chelation/biological context, not established cancer treatment.
- **DMG:** chiefly analytical Ni reagent; no implied therapeutic use.

### Exam comparison and common traps

1. Strongest straightforward bidentate/hexadentate distinction: phenanthroline, DMG and oxine are bidentate; EDTA can be hexadentate.
2. Identify nickel: red Ni(DMG)2 precipitate in ammoniacal medium.
3. Identify Fe2+: orange-red ferroin with 1,10-phenanthroline.
4. Complexometric titration: EDTA usually binds one metal ion per EDTA molecule, regardless of the metal charge. Balance the complex charge separately.
5. Chelate stability is thermodynamic; rate of ligand exchange is kinetic.
6. Analytical reagent, experimental anticancer candidate and approved chelation drug are three different claims.
