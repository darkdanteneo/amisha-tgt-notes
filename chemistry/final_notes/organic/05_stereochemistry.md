# 05. Stereochemistry

## 1. Isomers, configuration and physical behaviour

- **Constitutional isomers:** same molecular formula, different connectivity. **Stereoisomers:** same connectivity, different 3D arrangement.
- **Enantiomers:** mirror images that cannot be placed exactly on top of each other.
  - Same ordinary physical properties in non-chiral surroundings.
  - Rotate light equally in opposite directions.
  - Can react differently with chiral reagents or enzymes.
- **Diastereomers:** stereoisomers not related as mirror images (including E/Z); usually different melting point, boiling point, solubility, spectra and reactivity.
- **Stereogenic centre:** interchange of two groups gives a different configuration.
  - A carbon with four different groups is a common example; stereogenicity is not limited to tetrahedral carbon.
  - A molecule can be chiral without a stereogenic centre (e.g. allene / atropisomer).
- **Meso:**
  - Has stereogenic centres and internal symmetry; the whole molecule is achiral.
  - Example: meso-tartaric acid.
  - Do not count `2ⁿ` distinct stereoisomers when symmetry makes some structures identical.

## 2. Configuration systems

### R/S: CIP rules

1. Rank the four ligands by atomic number of directly attached atom; tie → compare next sphere atom-by-atom at first point of difference.
2. Isotopes: higher mass number has higher priority. Multiple bonds are treated by duplicate-atom expansion (`C=O` carbon compares as attached to O,O, other atoms).
3. Orient priority 4 away; trace `1→2→3`: clockwise = `R`, counter-clockwise = `S`. If group 4 points toward you, reverse the result.
4. Assign each centre separately: `(2R,3S)`. R/S does not predict `+`/`−` optical rotation.

### Fischer and D/L

- Fischer projection:
  - Horizontal bonds point toward the viewer; vertical bonds point away.
  - Rotation in the plane: 180° preserves configuration; 90° inverts it.
  - One interchange inverts configuration; two interchanges preserve it.
- **D/L:** relative configuration, assigned by comparison with glyceraldehyde.
  - Sugar Fischer projection (carbonyl at top): OH at the highest-numbered stereocentre right = D; left = L.
  - Amino-acid Fischer projection: NH₂ right = D; left = L.
  - D/L is unrelated to R/S and optical-rotation sign.
- Worked cue: for a Fischer centre with lowest-priority group on a horizontal bond, determine the apparent `1→2→3` direction, then reverse it.

### E/Z, cis/trans, erythro/threo

- Alkene configuration:
  - At each alkene carbon, find the higher-priority group by CIP rules.
  - Same side: `Z` (*zusammen*, together). Opposite sides: `E` (*entgegen*, opposite).
  - Use `cis/trans` only when matching groups make the comparison clear, or for simple rings.
- In a Fischer projection of a chain with two adjacent stereocentres and an identical reference substituent at each centre: reference groups on same side = **erythro**, opposite sides = **threo**.
  - These relative terms do not replace R/S.
- For cycloalkanes, cis means substituents on the same ring face; trans means opposite faces. Chair interconversion changes axial/equatorial, not up/down configuration.

![Fischer projection orientation and erythro/threo comparison](images/05_fischer_erythro_threo.svg)

## 3. Optical activity, racemates and resolution

- Plane-polarized light rotated right is dextrorotatory `(+)`; left is levorotatory `(−)`. This sign is experimental, not derivable from R/S or D/L.
- Specific rotation (with concentration `c` in g mL⁻¹ and path `l` in dm):  
  `[α]ᵀ_λ = αobs/(l c)`; specify temperature, wavelength and solvent.
- A 1:1 enantiomer mixture is racemic and has net zero rotation in an achiral measurement; it still contains both optically active enantiomers.
- `ee (%) = |%R − %S| = |αobs|/|αpure| × 100` when rotation is linear and measured under matching conditions.
  - For a binary enantiomer mixture: `% major = (100+ee)/2`, `% minor = (100−ee)/2`.
- **Example:** pure enantiomer `[α]=+40°`; mixture gives `+10°` under same conditions → ee = 25%; composition = 62.5% (+), 37.5% (−).
- **Racemization:** loss of enantiomeric excess through:
  - A planar/achiral intermediate (e.g. `S_N1` carbocation or α-carbon enol/enolate).
  - Radical formation.
  - Rapid rotation / inversion of a chiral axis.
  - Ion-pairing and solvent can make `S_N1` racemization partial rather than exact.
- **Resolution methods:**
  - Mechanically separate enantiomorphic crystals.
  - Form diastereomeric salts / derivatives with a chiral resolving agent, then crystallize.
  - Use enzymatic / biochemical resolution or chiral chromatography.
  - Ordinary fractional crystallization cannot separate an enantiomer pair under achiral conditions.

![Polarimeter principle](images/05_polarimeter.svg)

## 4. Stereoselective and stereospecific reactions

- **Stereoselective:** a reaction can form several stereoisomers, but one forms in the larger amount.
  - It usually forms through the lower-energy transition state.
  - For an irreversible reaction, `product ratio ≈ exp(−ΔΔG‡/RT)`.
- **Stereospecific:** the starting stereoisomer determines which stereochemical pathway and product form.

| Reaction | Stereochemical result |
|---|---|
| `S_N2` | Backside attack; Walden inversion at reacting centre (configuration label can change due to priority changes) |
| `S_N1` | Planar carbocation; both faces can be attacked, often racemization/partial racemization |
| Br₂ addition to alkene | Bridged bromonium → anti addition; alkene geometry controls products |
| H₂/Pd, hydroboration–oxidation, cold dilute `OsO₄` | Syn addition at the alkene (hydroboration also anti-Markovnikov) |
| E2 | Requires anti-periplanar H/leaving group; cyclohexane needs trans-diaxial arrangement |
| Epoxidation with peracid | Concerted, stereospecific retention of alkene substituent relationship |

- **Example:** E2 on a cyclohexane chair is possible only when leaving group and β-H are trans-diaxial; ring-flip may be needed to place them axial.
- **Curtin–Hammett cue:** if conformers change into one another quickly and then react irreversibly, compare the energies of the product-forming transition states.
  - Do not choose a product from the lowest-energy conformer alone.
- PYQ-style cue: oximes can show E/Z isomerism about `C=N` because rotation is restricted and each relevant atom bears distinguishable substituents (26018 Q5; different post code).

### Worked oxime E/Z assignment

- Acetophenone oxime: `PhC(CH₃)=N–OH`. On the carbon end, `Ph > CH₃` by CIP; on nitrogen, `OH > lone pair`.
- **Z:** higher-priority Ph and OH are on the same side of `C=N`; **E:** they are opposite.
- “Syn/anti oxime” is defined relative to a stated group (often OH vs carbon substituent); translate it rather than assuming equivalence to E/Z.
- Use the structure below: Ph is opposite OH, so the drawn oxime is **E**.

![CIP priorities and E/Z assignment for acetophenone oxime](images/05_oxime_ez.svg)

### Fischer projection → R/S at multiple centres

- **D-glucose check:** open-chain Fischer OH pattern at C2–C5 is right–left–right–right; absolute configuration is `(2R,3S,4R,5R)`.
- Assign each centre independently: rank by CIP → read `1→2→3` → reverse if priority 4 is horizontal (toward the viewer).
- Do not reverse when priority 4 is vertical (away from the viewer).

| Centre | Highest-priority path cue | Configuration |
|---|---|---|
| C2 | OH (1), aldehyde-side C1 (2), C3 side (3), H (4) | R |
| C3 | OH (1), C2 side (2), C4 side (3), H (4) | S |
| C4 | OH (1), C3 side (2), C5 side (3), H (4) | R |
| C5 | OH (1), C4 side (2), C6 side (3), H (4) | R |

- At C3/C4, distinguish the two carbon paths at the first point of difference.
- The path toward the aldehyde first reaches a carbon attached to `O/O/H`.
- This is a common source of ranking errors in an extended Fischer chain.

![Open-chain Fischer projection of D-glucose with stereocentres labelled for CIP conversion](images/05_glucose_fischer_rs.svg)

## 5. Epimers, anomers and mutarotation

- **Epimers:** diastereomers differing at exactly one of multiple stereocentres. D-glucose/D-mannose differ at C2; D-glucose/D-galactose at C4.
- **Epimerization:**
  1. Base removes H and forms a planar enol or enediol at the α-carbon.
  2. Adding H back from either face can interconvert epimers (Lobry de Bruyn–Alberda van Ekenstein reaction).
  - Strong base or heat can also break down the molecule.
- **Anomers:** cyclic sugars differing only at the anomeric carbon (`C1` in aldoses; `C2` in ketoses).
  - In a D-sugar Haworth form, α-OH is trans to reference `CH₂OH`; β-OH is cis.
  - In D-glucopyranose, β has all major substituents equatorial in its preferred chair.
- **Mutarotation:** α and β hemiacetals interconvert through the open-chain carbonyl in water; rotation changes until equilibrium.
  - D-glucose approximate rotations: α `+112°`; β `+19°`; equilibrium `+53°`.
  - A trace open-chain form is continuously replenished.
- Glycosides (anomeric OH converted to OR) are acetals and do not mutarotate unless hydrolyzed back to the hemiacetal.

## 6. Axial chirality: allenes and biphenyls

- **Allene** `R¹R²C=C=CR³R⁴`:
  - Central C is `sp`; the two π bonds lie in perpendicular planes.
  - If `R¹≠R²` and `R³≠R⁴`, the end groups form a chiral axis.
  - The molecule can then have enantiomers (`Rₐ/Sₐ`).
- Assign axial priorities at both ends by CIP; view along the axis and orient the higher-priority near group.
- Use the stated convention and a drawing to distinguish helical sense `Rₐ/Sₐ`.
- The parent allene is achiral by symmetry.
- In cumulenes, an even number of cumulated double bonds gives terminal substituent planes approximately perpendicular (allene-like axial chirality possible); odd number gives coplanar ends and can show E/Z geometry.
- **Atropisomerism:** ortho substituents hinder rotation about a biaryl single bond.
  - Isolable atropisomers need a sufficiently high rotational barrier and different substituents on each ring.
  - The twisted axis can be chiral (e.g. BINOL).
  - Small substituents / low barrier → rapid racemization at room temperature.
- **Other axial/helical cases:** spiranes share an `sp³` atom between perpendicular rings; helicenes have right-/left-handed `P/M` helicity.
  - The syllabus specifically emphasizes allenes and biphenyls.

![Orthogonal allene substituent planes create an axial stereogenic element](images/05_allene_axis.svg)

## Quick checks

1. Does `(R)` mean dextrorotatory? **No.** Configuration and measured rotation sign are independent.
2. Is every molecule with two stereocentres chiral? **No:** a meso form can be achiral.
3. Does D-glucose mean `(+)-glucose` by definition? **No:** D/L is relative configuration; sign is measured.
4. Is a racemate a meso compound? **No:** racemate is a mixture of two enantiomers; meso is one achiral molecule with stereogenic centres.
5. Does a ring flip change cis to trans? **No:** it exchanges axial/equatorial while preserving up/down.

## Syllabus check

- Isomer classes/properties, threo/erythro, chirality, optical/geometrical isomerism and D/L/R/S: §§1–2.
- Racemates, racemization, resolution, optical measurement and optical purity: §3.
- Stereoselective vs stereospecific reaction examples: §4.
- Epimerization, epimers, anomers, mutarotation; axial chirality in allenes/biphenyls: §§5–6.

**Sources:** [LibreTexts Morsch, Stereochemistry at Tetrahedral Centers](../../raw_data/02_organic_chemistry/lt_organic_morsch/06_5_Stereochemistry_at_Tetrahedral_Centers.md); [NCERT Class XII, Haloalkanes and Haloarenes](../../raw_data/02_organic_chemistry/ncert_12_part2/lech201.pdf) and [Biomolecules](../../raw_data/02_organic_chemistry/ncert_12_part2/lech205.pdf); e-PG Pathshala P01 modules 19–24 and 28–32; [Axial chirality](../../raw_data/02_organic_chemistry/specialized_topics/Axial_chirality.md), [Epimer](../../raw_data/02_organic_chemistry/specialized_topics/Epimer.md), [Anomer](../../raw_data/02_organic_chemistry/specialized_topics/Anomer.md), [Mutarotation](../../raw_data/02_organic_chemistry/specialized_topics/Mutarotation.md); [chapter outline](../../organic_outline/05_stereochemistry.md).
