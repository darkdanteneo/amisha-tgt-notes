# 01. Basic concepts in organic chemistry

**Study path:** read structures and electron movement → name the molecule → compare electronic effects → test aromaticity → identify reactive intermediates.

## 1. Carbon bonding and structural notation

- Carbon is tetravalent.
  - Single bond: one σ bond.
  - Double bond: one σ + one π bond.
  - Triple bond: one σ + two π bonds.
- **Hybridization / geometry:**
  - `sp³`: tetrahedral, ~109.5°; C–C ~1.54 Å.
  - `sp²`: trigonal planar, ~120°; C=C ~1.34 Å.
  - `sp`: linear, 180°; C≡C ~1.20 Å.
  - Greater s-character generally shortens/strengthens C–H and raises its acidity: `sp > sp² > sp³`.
- Representations:
  - Complete structural or condensed, e.g. `CH₃CH₂OH`.
  - Bond-line: each vertex/end is C; implied H completes valence.
  - Wedge–dash: solid wedge points toward the viewer; hashed wedge points away.
- Classification:
  - Carbon skeleton: acyclic/cyclic, straight/branched or aliphatic/aromatic.
  - Functional group.
  - Homologous series: same functional group and general formula; neighbours differ by `–CH₂–`.

| Bond cleavage | Electron movement | Products | Typical context |
|---|---|---|---|
| Homolytic `A—B → A· + ·B` | One electron to each atom (fishhook arrows) | Radicals | Heat/light, nonpolar bonds/solvents |
| Heterolytic `A—B → A⁺ + B⁻` | Both electrons to one atom (full-headed arrow) | Ions | Polar bond, ionizing solvent, acid/base |

- **Electrophile:** accepts an electron pair; e.g. `H⁺`, `BF₃`, `NO₂⁺`, a carbocation.
- **Nucleophile:** donates an electron pair; e.g. `OH⁻`, `CN⁻`, `NH₃`, an enolate.
- Electron movement arrows:
  - A curved arrow starts at an electron pair/bond and points to where the pair goes.
  - Fishhook arrows show one-electron radical steps.
  - Never start an arrow at a positive charge.

## 2. IUPAC naming: compact procedure

1. Choose a parent chain or ring that contains the highest-priority functional group and as many multiple bonds as possible. Use the longest suitable chain or ring.
2. Give the main suffix the lowest number first. Then give the multiple bonds and substituents the lowest numbers, using the first point where two numberings differ. Do not choose a numbering just because its total is lower.
3. Build: **prefixes + parent/root + unsaturation infix + principal suffix**. Alphabetize substituents; ignore `di-`, `tri-`, `tert-` for alphabetizing; use `bis-`/`tris-` for complex substituents.
4. Add stereodescriptors in parentheses at the front, e.g. `(2R,3E)-...`.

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

- The table gives the conventional classroom hierarchy for common groups, matching the supplied outline.
- Preferred IUPAC treatment distinguishes functional-suffix seniority from functional-class naming (especially esters / acyl halides); check the Blue Book for unusual combinations.

- **Example:** `CH₃COCH₂COOH` → 3-oxobutanoic acid: carboxylic acid is the suffix; ketone is `oxo-`.
- **Example:** `CH₂=CH–C≡CH` → but-1-en-3-yne (lowest multiple-bond locants; a tie gives the double bond the lower locant).
- Branch names: `propan-2-yl` (isopropyl), `2-methylpropyl` (isobutyl); complex substituents are bracketed and numbered from the attachment carbon.
- **Ring naming:**
  - Saturated monocycle: add `cyclo-`; number for the lowest substituent locants.
  - Retained aromatic names include benzene, toluene and phenol.
  - `phenyl = C₆H₅–`; `benzyl = C₆H₅CH₂–`.
  - Disubstitution: `1,2-/1,3-/1,4-` = *ortho/meta/para*.
- **Bicyclo naming:**
  - In `bicyclo[a.b.c]alkane`, numbers count atoms in each bridge, excluding both bridgeheads; `a ≥ b ≥ c`.
  - Parent carbon count `= a+b+c+2`.
  - Number from a bridgehead along the longest bridge, then the next-longest, then the shortest.
  - Example: norbornane is `bicyclo[2.2.1]heptane`; `2+2+1+2=7` parent carbons.
- **Spiro:** `spiro[a.b]alkane`; bracket numbers count atoms in each ring excluding the shared spiro atom, smaller ring first; number around smaller then larger ring.
  - Example: `spiro[4.5]decane` has `4+5+1=10` ring carbons; the shared spiro carbon is counted once.
- Degree of unsaturation (DBE/IHD), for neutral formulas containing C/H/N/halogens X:  
  - `DBE = (2C + 2 + N − H − X)/2`; O and divalent S do not affect it.
  - One ring or double bond = 1; one triple bond = 2.
  - Example `C₆H₆`: DBE `=(12+2−6)/2=4` (benzene: 1 ring + 3 π bonds).
- For alkene geometry use *cis/trans* only when the comparison is unambiguous; use CIP `(E)/(Z)` for general alkenes. `(R)/(S)` specifies configuration, not optical rotation sign.

![IUPAC parent and locant decision path](images/01_nomenclature_flow.svg)

## 3. Electronic effects

- Inductive `I`
  - **Simple meaning:** A σ bond is pulled toward the more electronegative atom. The effect weakens with distance.
  - **Direction and result:** `−I` groups withdraw electrons (`NO₂`, `CN`, `COOH`, halogens); alkyl groups donate by `+I`.
    - This can change acidity, basicity and intermediate stability.
- Electromeric `E`
  - **Simple meaning:** When a reagent approaches, both π electrons briefly shift to one atom.
  - **Direction and result:** `+E`: electrons shift toward the electrophile. `−E`: electrons shift away from an approaching nucleophile. This describes a temporary shift.
- Resonance / mesomeric `R/M`
  - **Simple meaning:** Electrons spread across aligned p orbitals. Resonance forms keep the atoms in place and differ only in electron placement.
  - **Direction and result:** `+R`: `–OH, –OR, –NH₂` donate into a conjugated system. Halogens donate by `+R` but withdraw strongly by `−I`. `−R`: `–NO₂, –CN, –CHO, –COR, –COOH`.
- Hyperconjugation `H`
  - **Simple meaning:** A nearby σ bond can donate electron density into a p or π* orbital when the orbitals line up.
  - **Direction and result:** Helps stabilize substituted alkenes, carbocations and radicals.
    - Better alignment of an α-C–H bond can increase donation.
    - Negative hyperconjugation can involve σ* orbitals, such as C–F.

- Resonance forms:
  - Keep the same atoms and total charge; move only electron pairs.
  - Prefer full octets, more bonds and less charge separation.
  - If a negative charge is needed, place it on the more electronegative atom.
- Conjugation:
  - Needs a continuous set of overlapping p orbitals.
  - In cross-conjugation, two branches share a central π system. Electron spreading is less continuous than in a straight conjugated chain.
- **Steric inhibition of resonance (SIR):** large groups near a donor or acceptor can twist it out of line with the ring.
  - This weakens resonance and can change acidity, basicity and substitution position.
- **Acidity cues:**
  - `CF₃COOH > CH₃COOH`: electron withdrawal stabilizes the conjugate base.
  - `NO₂` generally increases substituted-benzoic-acid acidity.
  - Para `OCH₃` resonance donation tends to decrease it.
  - Position and competing `I/R` effects matter.
- **Basicity:** aniline is less basic than an alkylamine because its N lone pair is delocalized into the ring. Amide N is especially weakly basic because of `N→C=O` resonance.
- Hyperconjugation helps explain the usual carbocation order `3° > 2° > 1° > CH₃⁺` and more substituted alkene stability; use resonance stabilization first when comparing allylic/benzylic vs simple alkyl species.

## 4. Aromaticity, anti-aromaticity and related systems

### A reliable test

1. Is the system cyclic?
2. Is it planar (or sufficiently close) and continuously conjugated, with a p orbital at every ring atom?
3. Count π electrons, including lone pairs only when that pair occupies the perpendicular p orbital.
4. `4n+2` π electrons → aromatic; `4n` → anti-aromatic **only if planar and fully conjugated**. If planarity/conjugation fails, call it non-aromatic instead.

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
  - Inscribe a regular polygon with one vertex at the bottom of a circle; vertices indicate cyclic π-MO energies.
  - Fill one electron per MO using Pauli/Hund rules.
  - `4n+2`: closed shell; `4n`: degenerate / partly filled orbitals.
  - It is a qualitative MO construction, not a substitute for geometry/conjugation checks.
- **Annulenes:** aromaticity needs the correct π count and a sufficiently planar ring.
  - `[8]annulene` (cyclooctatetraene) is tub-shaped.
  - `[10]annulene` has transannular H crowding that impedes planarity.
  - `[18]annulene` is a classic `18π` aromatic ring-current case.
- Fused systems: naphthalene, anthracene and phenanthrene are benzenoid aromatic.
  - Azulene is a non-benzenoid `10π` system with a dipole.
  - One useful resonance form shows a cyclopentadienyl anion joined to a tropylium cation.
- **Homoaromaticity:** conjugation can continue across a saturated bridge if orbitals overlap through space, as in the homotropylium cation.
  - Use Hückel counting only when this overlap is supported.
- Ferrocene is aromatic in the organometallic MO sense (each Cp ring is `C₅H₅⁻`, 6π), but its bonding is not ordinary benzenoid aromaticity.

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
  - “Carbonium” is used historically or loosely.
  - Modern usage: classical three-coordinate `R₃C⁺` = carbenium ion; carbonium ion = higher-coordinate, nonclassical cation.
  - Follow the course text if it uses “carbonium” broadly for carbocations.
- A transition state is a maximum on a reaction coordinate; an intermediate is a local minimum and may sometimes be detected/trapped.
- Hammond postulate: the transition state (TS) resembles the nearer-in-energy species.
  - Endothermic step: more product-like TS.
  - Exothermic step: more reactant-like TS.

### Quick exam checks

- `C₅H₅⁻`: 6π and planar → aromatic; `C₅H₅⁺`: 4π → anti-aromatic if planar.
- For competing acidity, compare conjugate-base stabilization, then account for distance, resonance, solvation and SIR.
- `p`-Nitroaniline is less basic than aniline; `p`-methoxyaniline is usually more basic than aniline because `+R` donation increases electron density at N (provided the comparison is in the same medium).
- `CH₃–CH=CH₂` has an allylic C–H set; hyperconjugation requires adjacent σ bonds and orbital alignment, not just “many H atoms.”
- An amide resonance prompt: N-lone-pair donation into `C=O` gives `O⁻–C=N⁺` character, reducing C=O bond order and increasing C–N partial double-bond character.
- **Intermediate → diagnostic reaction:**
  - Carbocation: trapped by `Nu` or loses `H⁺` to form alkene.
  - Carbanion: forms C–C bonds with carbonyls.
  - Radical: adds to alkenes or transfers atoms in chains.
  - Carbene: adds across `C=C` (cyclopropanation).
  - Benzyne: cine addition / trapping; nitrene: insertion or addition to π bonds.
  - Use these reaction cues with the table’s electron counts and shapes to distinguish intermediates.

![Marked-up priority and amide-resonance structures](images/01_priority_amide.svg)

## Syllabus coverage check

- IUPAC naming: chain, cyclic, bicyclic, spiro, unsaturation, functional-group priority, aromatic names and stereodescriptors: §2.
- Inductive, electromeric, resonance and hyperconjugative effects, with acidity/basicity applications: §3.
- Aromaticity/anti-aromaticity, ions, annulenes, fused/heteroaromatic and homoaromatic examples: §4.
- Carbocations, carbanions, radicals, carbenes, benzynes and nitrenes: §5.

**Sources:** [NCERT Class XI, Organic Chemistry—Some Basic Principles](../../raw_data/02_organic_chemistry/ncert_11_part2/kech202.pdf); [NCERT Class XI, Hydrocarbons](../../raw_data/02_organic_chemistry/ncert_11_part2/kech203.pdf); e-PG Pathshala P01 modules 1–9 (electronic effects/aromaticity); e-PG Pathshala P05 modules 4, 6–9 (intermediates); [IUPAC Blue Book P-33](https://iupac.qmul.ac.uk/BlueBook/P3.html); [outline and source map](../../organic_outline/01_basic_concepts_organic_chemistry.md). Advanced Frost-circle/Craig-rule material is summarized qualitatively because the local outline flagged gaps in its source figures.
