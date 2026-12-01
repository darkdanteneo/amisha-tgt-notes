# 05. Stereochemistry

## 1. Isomers, configuration and physical behaviour

- **Constitutional isomers:** same molecular formula, different connectivity. **Stereoisomers:** same connectivity, different 3D arrangement.
- **Enantiomers:** non-superimposable mirror images.
  - Same ordinary physical properties in achiral surroundings.
  - Equal, opposite optical rotations.
  - May react differently with chiral reagents/enzymes.
- **Diastereomers:** stereoisomers not mirror images (including E/Z); usually different m.p., b.p., solubility, spectra and reactivity.
- **Stereogenic centre:** interchange of two groups → different configuration.
  - Example: C with four different groups; stereogenicity also occurs beyond tetrahedral carbon.
  - Chirality without stereogenic centre: e.g. allene/atropisomer.
- **Meso:**
  - Stereogenic centres + internal symmetry; molecule achiral.
  - Example: meso-tartaric acid.
  - Symmetry may make structures identical: fewer than `2ⁿ` distinct stereoisomers.

## 2. Configuration systems

### R/S: CIP rules

1. Rank four ligands by atomic number of directly attached atom; tie → compare next sphere atom-by-atom at first difference.
2. Isotopes: higher mass number → higher priority. Multiple bonds: duplicate-atom expansion (`C=O` carbon compares as attached to O,O, other atoms).
3. Priority 4 away: `1→2→3` clockwise = `R`, anticlockwise = `S`; priority 4 toward viewer → reverse.
4. Assign each centre: `(2R,3S)`. R/S does not predict `+`/`−` rotation.

### Fischer and D/L

- Fischer projection:
  - Horizontal bonds toward viewer; vertical bonds away.
  - In-plane rotation: 180° preserves configuration; 90° inverts.
  - One interchange: inversion; two: retention.
- **D/L:** relative configuration by comparison with glyceraldehyde.
  - Sugar Fischer (carbonyl at top): OH at highest-numbered stereocentre right = D; left = L.
  - Amino-acid Fischer: NH₂ right = D; left = L.
  - D/L independent of R/S and rotation sign.
- Fischer: lowest priority horizontal → reverse apparent `1→2→3` direction.

### E/Z, cis/trans, erythro/threo

- Alkene configuration:
  - Each alkene C: find higher-priority group by CIP.
  - Same side: `Z` (*zusammen*, together); opposite: `E` (*entgegen*, opposite).
  - `cis/trans`: unambiguous matching groups or simple rings.
- Fischer chain, two adjacent stereocentres with identical reference substituents: same side = **erythro**; opposite = **threo**.
  - Relative terms; do not replace R/S.
- Cycloalkanes: cis = same face; trans = opposite faces. Chair flip changes axial/equatorial, retains up/down.

![Fischer projection orientation and erythro/threo comparison](images/05_fischer_erythro_threo.svg)

## 3. Optical activity, racemates and resolution

- Rotation of plane-polarized light: right = dextrorotatory `(+)`; left = levorotatory `(−)`. Sign measured experimentally; not derivable from R/S or D/L.
- Specific rotation: $c$ in g mL⁻¹, $l$ in dm; specify temperature, wavelength and solvent:  
  $[\alpha]_{\lambda}^{T}=\frac{\alpha_{\mathrm{obs}}}{lc}$.
- Racemate: 1:1 enantiomers; net zero rotation in achiral measurement, despite two optically active components.
- $ee(\%)=|\%R-\%S|=100\,|\alpha_{\rm obs}/\alpha_{\rm pure}|$; linear rotation, matching measurement conditions.
  - Binary enantiomer mixture: $\%\text{major}=(100+ee)/2$; $\%\text{minor}=(100-ee)/2$.
- **Example:** pure `[α]=+40°`, mixture `+10°` under same conditions → ee 25%; 62.5% (+), 37.5% (−).
- **Racemization:** loss of enantiomeric excess through:
  - Planar/achiral intermediate: e.g. `S_N1` carbocation or α-carbon enol/enolate.
  - Radical formation.
  - Rapid chiral-axis rotation/inversion.
  - Ion-pairing/solvent: `S_N1` racemization may be partial.
- **Resolution methods:**
  - Mechanical separation of enantiomorphic crystals.
  - Chiral resolving agent → diastereomeric salts/derivatives → crystallization.
  - Enzymatic/biochemical resolution or chiral chromatography.
  - Ordinary fractional crystallization cannot separate enantiomers in achiral conditions.

![Polarimeter principle](images/05_polarimeter.svg)

## 4. Stereoselective and stereospecific reactions

- **Stereoselective:** several stereoisomers possible; one predominates.
  - Major product usually forms via lower-energy transition state.
  - Irreversible reaction: $\text{product ratio}\approx e^{-\Delta\Delta G^\ddagger/RT}$.
- **Stereospecific:** starting stereoisomer determines stereochemical pathway and product.

| Reaction | Stereochemical result |
|---|---|
| `S_N2` | Backside attack; Walden inversion at reacting centre (configuration label can change due to priority changes) |
| `S_N1` | Planar carbocation; both faces can be attacked, often racemization/partial racemization |
| Br₂ addition to alkene | Bridged bromonium → anti addition; alkene geometry controls products |
| H₂/Pd, hydroboration–oxidation, cold dilute `OsO₄` | Syn addition at the alkene (hydroboration also anti-Markovnikov) |
| E2 | Requires anti-periplanar H/leaving group; cyclohexane needs trans-diaxial arrangement |
| Epoxidation with peracid | Concerted, stereospecific retention of alkene substituent relationship |

- **Example:** Cyclohexane E2: leaving group and β-H trans-diaxial; ring flip may be needed.
- **Curtin–Hammett cue:** rapidly interconverting conformers + irreversible reactions: compare product-forming transition-state energies.
  - Lowest-energy conformer alone does not determine product.
- PYQ-style cue: Oxime `C=N`: E/Z possible from restricted rotation and distinguishable substituents (26018 Q5; different post code).

### Worked oxime E/Z assignment

- Acetophenone oxime `PhC(CH₃)=N–OH`: CIP `Ph > CH₃` at C; `OH > lone pair` at N.
- **Z:** Ph/OH same side of `C=N`; **E:** opposite sides.
- “Syn/anti oxime” is defined relative to a stated group (often OH vs carbon substituent); translate it rather than assuming equivalence to E/Z.
- Below: Ph opposite OH → **E**.

![CIP priorities and E/Z assignment for acetophenone oxime](images/05_oxime_ez.svg)

### Fischer projection → R/S at multiple centres

- **D-glucose:** open-chain Fischer OH at C2–C5 = right–left–right–right; `(2R,3S,4R,5R)`.
- Each centre: CIP rank → `1→2→3` → reverse if priority 4 horizontal (toward viewer).
- Priority 4 vertical (away): no reversal.

| Centre | Highest-priority path cue | Configuration |
|---|---|---|
| C2 | OH (1), aldehyde-side C1 (2), C3 side (3), H (4) | R |
| C3 | OH (1), C2 side (2), C4 side (3), H (4) | S |
| C4 | OH (1), C3 side (2), C5 side (3), H (4) | R |
| C5 | OH (1), C4 side (2), C6 side (3), H (4) | R |

- C3/C4: compare carbon paths at first difference.
- Aldehyde-side path first reaches C attached to `O/O/H`.
- Common ranking trap in extended Fischer chains.

![Open-chain Fischer projection of D-glucose with stereocentres labelled for CIP conversion](images/05_glucose_fischer_rs.svg)

## 5. Epimers, anomers and mutarotation

- **Epimers:** diastereomers differing at exactly one of multiple stereocentres. D-glucose/D-mannose: C2; D-glucose/D-galactose: C4.
- **Epimerization:**
  1. Base removes H → planar enol/enediol at α-carbon.
  2. H addition from either face → epimer interconversion (Lobry de Bruyn–Alberda van Ekenstein reaction).
  - Strong base/heat may also decompose molecule.
- **Anomers:** cyclic sugars differing only at anomeric C (`C1` aldoses; `C2` ketoses).
  - D-sugar Haworth: α-OH trans to reference `CH₂OH`; β-OH cis.
  - β-D-glucopyranose preferred chair: all major substituents equatorial.
- **Mutarotation:** α ⇌ open-chain carbonyl ⇌ β hemiacetal in water; rotation changes until equilibrium.
  - D-glucose approximate rotations: α `+112°`; β `+19°`; equilibrium `+53°`.
  - Trace open-chain form continuously replenished.
- Glycosides (anomeric OH → OR): acetals; no mutarotation until hydrolysis to hemiacetal.

## 6. Axial chirality: allenes and biphenyls

- **Allene** `R¹R²C=C=CR³R⁴`:
  - Central C: `sp`; π bonds in perpendicular planes.
  - `R¹≠R²` and `R³≠R⁴` → chiral axis.
  - Possible enantiomers: `Rₐ/Sₐ`.
- Assign CIP priorities at both ends; view along axis, orient higher-priority near group.
- Use stated convention and drawing for `Rₐ/Sₐ` sense.
- Parent allene: achiral by symmetry.
- Cumulenes: even number of cumulated double bonds → approximately perpendicular terminal planes, possible axial chirality; odd number → coplanar ends, possible E/Z.
- **Atropisomerism:** ortho substituents hinder biaryl single-bond rotation.
  - Isolable atropisomers: sufficiently high rotational barrier and different substituents on each ring.
  - Twisted axis may be chiral, e.g. BINOL.
  - Small substituents/low barrier → rapid racemization at room temperature.
- **Other axial/helical cases:** spiranes: shared `sp³` atom between perpendicular rings; helicenes: right-/left-handed `P/M` helicity.
  - Syllabus emphasis: allenes and biphenyls.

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
