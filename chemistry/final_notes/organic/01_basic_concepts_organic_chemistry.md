# 01. Basic concepts in organic chemistry

**Study path:** structures/electron movement → nomenclature → electronic effects → aromaticity → intermediates.

## 1. Carbon bonding and structural notation

- Carbon: tetravalent.
  - Single bond: one σ bond.
  - Double bond: one σ + one π bond.
  - Triple bond: one σ + two π bonds.
- **Hybridization / geometry:**
  - `sp³`: tetrahedral, ~109.5°; C–C ~1.54 Å.
  - `sp²`: trigonal planar, ~120°; C=C ~1.34 Å.
  - `sp`: linear, 180°; C≡C ~1.20 Å.
  - Greater s-character: shorter/stronger C–H; higher acidity: `sp > sp² > sp³`.
- Representations:
  - Complete structural or condensed, e.g. `CH₃CH₂OH`.
  - Bond-line: vertex/end = C; implied H completes valence.
  - Wedge–dash: solid wedge toward viewer; hashed wedge away.
- Classification:
  - Carbon skeleton: acyclic/cyclic, straight/branched or aliphatic/aromatic.
  - Functional group.
  - Homologous series: same functional group/general formula; successive members differ by `–CH₂–`.

| Bond cleavage | Electron movement | Products | Typical context |
|---|---|---|---|
| Homolytic `A—B → A· + ·B` | One electron to each atom (fishhook arrows) | Radicals | Heat/light, nonpolar bonds/solvents |
| Heterolytic `A—B → A⁺ + B⁻` | Both electrons to one atom (full-headed arrow) | Ions | Polar bond, ionizing solvent, acid/base |

- **Electrophile:** accepts an electron pair; e.g. `H⁺`, `BF₃`, `NO₂⁺`, a carbocation.
- **Nucleophile:** donates an electron pair; e.g. `OH⁻`, `CN⁻`, `NH₃`, an enolate.
- Electron movement arrows:
  - Curved arrow: electron pair/bond → destination.
  - Fishhook arrow: one-electron radical step.
  - Arrow start: electron source, never positive charge.

## 2. IUPAC naming: compact procedure

1. Parent: longest suitable chain/ring containing the highest-priority functional group and maximum multiple bonds.
2. Lowest locant: principal suffix first, then multiple bonds and substituents; compare at first point of difference, not by locant sum.
3. **Prefixes + parent/root + unsaturation infix + principal suffix**. Alphabetize substituents; ignore `di-`, `tri-`, `tert-`; use `bis-`/`tris-` for complex substituents.
4. Stereodescriptors first, in parentheses, e.g. `(2R,3E)-...`.

| Common exam seniority (high → low) | Suffix when principal | Prefix when subordinate |
|---|---|---|
| `–COOH` | `-oic acid` | carboxy- |
| `–SO₃H` | `-sulfonic acid` | sulfo- |
| `–COOR`, `–COX`, `–CONH₂` | `-oate`, acid-halide/amide class name | alkoxycarbonyl-, halocarbonyl-, carbamoyl- |
| `–C≡N` | `-nitrile` | cyano- |
| `–CHO` | `-al` | formyl-/oxo- |
| `>C=O` | `-one` | oxo- |
| `–OH` | `-ol` | hydroxy- |
| `–NH₂` | `-amine` | amino- |
| `–OR`, halo | — | alkoxy-, fluoro-/chloro- etc. |

**Naming caveat:**

- Table: conventional classroom hierarchy for common groups; matches supplied outline.
- IUPAC distinguishes suffix seniority from functional-class naming (especially esters/acyl halides); unusual combinations: consult Blue Book.

- **Example:** `CH₃COCH₂COOH` → 3-oxobutanoic acid: acid suffix; ketone prefix `oxo-`.
- **Example:** `CH₂=CH–C≡CH` → but-1-en-3-yne (lowest multiple-bond locants; tie → double bond gets lower locant).
- Branch names: `propan-2-yl` (isopropyl), `2-methylpropyl` (isobutyl); complex substituents: brackets; numbering starts at attachment carbon.
- **Ring naming:**
  - Saturated monocycle: `cyclo-`; lowest substituent locants.
  - Retained aromatic names: benzene, toluene, phenol.
  - `phenyl = C₆H₅–`; `benzyl = C₆H₅CH₂–`.
  - Disubstitution: `1,2-/1,3-/1,4-` = *ortho/meta/para*.
- **Bicyclo naming:**
  - `bicyclo[a.b.c]alkane`: bridge atom counts exclude both bridgeheads; `a ≥ b ≥ c`.
  - Parent carbon count `= a+b+c+2`.
  - Number: bridgehead → longest bridge → next-longest → shortest.
  - Norbornane: `bicyclo[2.2.1]heptane`; parent C = `2+2+1+2=7`.
- **Spiro:** `spiro[a.b]alkane`: ring atom counts exclude shared spiro atom; smaller ring first. Number smaller then larger ring.
  - Example: `spiro[4.5]decane` has `4+5+1=10` ring C atoms; shared spiro C counted once.
- Degree of unsaturation (DBE/IHD): neutral C/H/N/halogen X formulas:  
  - $\mathrm{DBE}=\frac{2C+2+N-H-X}{2}$; O and divalent S: no effect.
  - 1 ring or double bond: DBE 1; triple bond: DBE 2.
  - Example `C₆H₆`: DBE `=(12+2−6)/2=4` (benzene: 1 ring + 3 π bonds).
- Alkene geometry: *cis/trans* for unambiguous comparisons; CIP `(E)/(Z)` generally. `(R)/(S)`: configuration, not rotation sign.

![IUPAC parent and locant decision path](images/01_nomenclature_flow.svg)

## 3. Electronic effects

- Inductive `I`
  - σ-bond polarization toward more electronegative atom; weakens with distance.
  - `−I`: electron withdrawal (`NO₂`, `CN`, `COOH`, halogens); alkyl: `+I` donation.
    - Affects acidity, basicity and intermediate stability.
- Electromeric `E`
  - Approaching reagent temporarily shifts both π electrons to one atom.
  - `+E`: electrons toward electrophile; `−E`: electrons away from approaching nucleophile.
- Resonance / mesomeric `R/M`
  - Electron delocalization across aligned p orbitals; resonance forms: same atom positions, different electron placement.
  - `+R` donors: `–OH, –OR, –NH₂`; halogens: `+R` donation, strong `−I` withdrawal. `−R`: `–NO₂, –CN, –CHO, –COR, –COOH`.
- Hyperconjugation `H`
  - Aligned nearby σ bond donates electron density into p or π* orbital.
  - Stabilizes substituted alkenes, carbocations and radicals.
    - Better α-C–H alignment → greater donation.
    - Negative hyperconjugation: σ* orbitals, e.g. C–F.

- Resonance forms:
  - Same atoms and total charge; move electron pairs only.
  - Favoured: full octets, more bonds, less charge separation.
  - Negative charge favoured on more electronegative atom.
- Conjugation:
  - Continuous overlapping p orbitals required.
  - Cross-conjugation: two branches share a central π system; less continuous delocalization than a straight conjugated chain.
- **Steric inhibition of resonance (SIR):** bulky groups twist donor/acceptor out of alignment with ring.
  - Weaker resonance → possible acidity, basicity and substitution-position changes.
- **Acidity cues:**
  - `CF₃COOH > CH₃COOH`: electron withdrawal stabilizes conjugate base.
  - `NO₂`: generally increases substituted benzoic acid acidity.
  - Para `OCH₃`: resonance donation tends to decrease acidity.
  - Consider position and competing `I/R` effects.
- **Basicity:** aniline < alkylamine: N lone pair delocalizes into ring. Amide N: especially weak base, due to `N→C=O` resonance.
- Hyperconjugation: usual carbocation order `3° > 2° > 1° > CH₃⁺`; stabilizes more substituted alkenes. Compare resonance stabilization first for allylic/benzylic vs simple alkyl species.

## 4. Aromaticity, anti-aromaticity and related systems

### A reliable test

1. Cyclic?
2. Planar (or nearly planar), continuously conjugated, p orbital at every ring atom?
3. Count π electrons; include lone pair only if in perpendicular p orbital.
4. Planar, fully conjugated: `4n+2` π → aromatic; `4n` π → anti-aromatic. Failed planarity/conjugation → non-aromatic.

![Aromatic, anti-aromatic and non-aromatic decision guide](images/01_aromaticity_test.svg)

| System | Count / geometry | Result |
|---|---|---|
| Benzene | 6π; cyclic, planar, conjugated | Aromatic (`n=1`); equalized C–C bonds; prefers substitution |
| Cyclobutadiene | 4π; planar, conjugated (idealized) | Anti-aromatic; distorts/bond alternates |
| Cyclooctatetraene | 8π but tub-shaped | Non-aromatic; avoids planar anti-aromaticity |
| Cyclopropenyl cation / cyclopentadienyl anion / tropylium | 2π / 6π / 6π, conjugated | Aromatic |
| Cyclopropenyl anion / cyclopentadienyl cation | 4π / 4π, planar conjugation | Anti-aromatic if constrained planar |
| Cyclooctatetraenyl dianion | 10π | Aromatic when conjugated/planar |
| Pyrrole vs pyridine | Both 6π; pyrrole N lone pair participates; pyridine lone pair lies in the ring plane and is not part of π sextet | Both aromatic; pyridine is more basic because its lone pair remains available |

- **Frost circle:**
  - Regular polygon inscribed in circle, one vertex down; vertices = cyclic π-MO energies.
  - Fill MOs using Pauli/Hund rules.
  - `4n+2`: closed shell; `4n`: degenerate / partly filled orbitals.
  - Qualitative MO construction; geometry/conjugation checks still required.
- **Annulenes:** aromaticity requires correct π count and near-planar ring.
  - `[8]annulene` (cyclooctatetraene): tub-shaped.
  - `[10]annulene` transannular H crowding impedes planarity.
  - `[18]annulene` classic `18π` aromatic ring-current case.
- Fused systems: naphthalene, anthracene, phenanthrene: benzenoid aromatic.
  - Azulene: non-benzenoid `10π`, dipolar.
  - Resonance form: cyclopentadienyl anion joined to tropylium cation.
- **Homoaromaticity:** through-space orbital overlap can extend conjugation across a saturated bridge, e.g. homotropylium cation.
  - Hückel counting requires evidence of overlap.
- Ferrocene: organometallic MO aromaticity; each Cp = `C₅H₅⁻`, 6π. Bonding differs from benzenoid aromaticity.

## 5. Reactive intermediates at a glance

| Intermediate | Electron count / geometry | Typical character and stabilizing factors |
|---|---|---|
| Carbocation `R₃C⁺` (carbenium) | 6 e⁻ at C; `sp²`, planar, empty p orbital | Electrophile; resonance, hyperconjugation, `+I`; usually `3° > 2° > 1° > methyl`; allyl/benzyl/trityl strongly resonance-stabilized |
| Carbanion `R₃C:⁻` | 8 e⁻; usually pyramidal `sp³`, planar if conjugated | Nucleophile/base; `−I`, resonance, greater s-character stabilize; simple alkyl trend generally methyl > 1° > 2° > 3° |
| Radical `R₃C·` | 7 e⁻; near-planar `sp²` is common | One unpaired electron; resonance/hyperconjugation stabilize; allylic/benzylic > simple alkyl; geometry varies with substituents |
| Carbene `R₂C:` | Neutral divalent carbon, 6 e⁻ | Singlet (paired lone pair) or triplet (two unpaired); e.g. `:CH₂`; reacts by addition/insertion |
| Benzyne | Aryne with strained in-ring π bond | Strong electrophilic/nucleophilic ambiphilicity; trapped by addition; depicted as a formal extra bond, not a normal alkyne |
| Nitrene `R–N:` | Neutral monovalent N analogue of carbene | Singlet/triplet states; generated from azides or related precursors; insertion/addition |

- **Carbonium / carbenium terminology:**
  - Carbonium: historical/loose usage.
  - Modern: three-coordinate `R₃C⁺` = carbenium; higher-coordinate nonclassical cation = carbonium.
  - Some course texts use carbonium broadly for carbocations.
- Transition state: reaction-coordinate maximum; intermediate: local minimum, sometimes detectable/trappable.
- Hammond postulate: transition state (TS) resembles nearer-in-energy species.
  - Endothermic step: more product-like TS.
  - Exothermic step: more reactant-like TS.

### Quick exam checks

- `C₅H₅⁻`: 6π and planar → aromatic; `C₅H₅⁺`: 4π → anti-aromatic if planar.
- Acidity: compare conjugate-base stabilization; consider distance, resonance, solvation, SIR.
- Same medium: `p`-nitroaniline < aniline < `p`-methoxyaniline (usual basicity); methoxy `+R` raises N electron density.
- `CH₃–CH=CH₂`: allylic C–H; hyperconjugation requires adjacent σ bonds and orbital alignment, not merely many H atoms.
- Amide resonance: N lone pair → `C=O`; `O⁻–C=N⁺` character → lower C=O bond order, greater C–N partial double-bond character.
- **Intermediate → diagnostic reaction:**
  - Carbocation: `Nu` trapping or `H⁺` loss → alkene.
  - Carbanion + carbonyl → C–C bond.
  - Radical: alkene addition or atom transfer in chains.
  - Carbene + `C=C` → cyclopropane.
  - Benzyne: cine addition / trapping; nitrene: insertion or addition to π bonds.
  - Identify intermediates using reaction cues, electron counts and shapes.

![Marked-up priority and amide-resonance structures](images/01_priority_amide.svg)

## Syllabus coverage check

- IUPAC naming: chain, cyclic, bicyclic, spiro, unsaturation, functional-group priority, aromatic names and stereodescriptors: §2.
- Inductive, electromeric, resonance and hyperconjugative effects, with acidity/basicity applications: §3.
- Aromaticity/anti-aromaticity, ions, annulenes, fused/heteroaromatic and homoaromatic examples: §4.
- Carbocations, carbanions, radicals, carbenes, benzynes and nitrenes: §5.

**Sources:** [NCERT Class XI, Organic Chemistry—Some Basic Principles](../../raw_data/02_organic_chemistry/ncert_11_part2/kech202.pdf); [NCERT Class XI, Hydrocarbons](../../raw_data/02_organic_chemistry/ncert_11_part2/kech203.pdf); e-PG Pathshala P01 modules 1–9 (electronic effects/aromaticity); e-PG Pathshala P05 modules 4, 6–9 (intermediates); [IUPAC Blue Book P-33](https://iupac.qmul.ac.uk/BlueBook/P3.html); [outline and source map](../../organic_outline/01_basic_concepts_organic_chemistry.md). Advanced Frost-circle/Craig-rule material is summarized qualitatively because the local outline flagged gaps in its source figures.
