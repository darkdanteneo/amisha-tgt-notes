# 01. Basic concepts in organic chemistry

**Study path:** structures/electron movement → nomenclature → electronic effects → aromaticity → intermediates.

## 1. Carbon bonding and structural notation

- Carbon is tetravalent: it normally forms four covalent bonds.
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
- Alkene geometry: use *cis/trans* when comparison is unambiguous; the Cahn–Ingold–Prelog (CIP) rules give `(E)/(Z)` labels more generally. `(R)/(S)` describes configuration, not the sign of optical rotation.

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
- Hammond postulate: the transition state (TS) resembles the reactant or product closest to it in energy.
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


## Organic analysis and purification

## Select a separation method

  Recrystallization
    **Principle / use:** Desired solid: much more soluble hot than cold. Impurities remain dissolved or insoluble.
    **Cue:** Use nonreactive solvent.
      Use minimum hot solvent.
      Hot filter → slow cooling → collect crystals → cold solvent wash → dry.
  Sublimation
    **Principle / use:** A volatile solid changes directly into vapour, then deposits as a solid on cooling.
    **Cue:** Separates volatile solids (naphthalene/camphor) from nonvolatile material.
  Simple distillation
    **Principle / use:** Separate liquids with widely different boiling points (b.p.), or a volatile liquid from a nonvolatile component.
    **Cue:** Collect the lower boiling component; place the thermometer bulb in the vapour path.
  Fractional distillation
    **Principle / use:** Separate liquids with close boiling points.
    **Cue:** The column allows repeated evaporation and condensation; collect narrow fractions.
  Steam distillation
    **Principle / use:** Separates a heat sensitive compound that is steam volatile and immiscible with water.
    **Cue:** The combined vapour pressures let the mixture boil below the compound's normal boiling point.
  Reduced pressure distillation
    **Principle / use:** Distils a high boiling or heat sensitive liquid at reduced pressure.
    **Cue:** Lower pressure → lower b.p.; suitable vacuum apparatus, prevent bumping.
  Solvent extraction
    **Principle / use:** A solute distributes itself between two immiscible liquids according to its solubility in each.
    **Cue:** For $K_D=C_{org}/C_{aq}$, several small volume extractions usually recover more solute than one extraction using the same total solvent volume.
      Vent the funnel.
  Chromatography
    **Principle / use:** Components move differently because they partition or adsorb differently between stationary and mobile phases.
    **Cue:** $R_f=d_{spot}/d_{front}$, measured from the same origin; $0<R_f<1$. Compare under the same conditions.

```mermaid
flowchart LR
  A[Mixture]   > B{Physical form?}
  B   >|solid, soluble hot| C[Recrystallize]
  B   >|volatile solid| D[Sublime]
  B   >|liquid| E{Boiling / stability}
  E   >|well separated| F[Simple distillation]
  E   >|close boiling points| G[Fractional distillation]
  E   >|heat sensitive / high b.p.| H[Reduced pressure]
  B   >|immiscible phases| I[Solvent extraction]
  B   >|many components / small sample| J[TLC or chromatography]
```

## Practical melting point, boiling point and crystallization

  **Melting point (solid):**
  1. Dry, finely grind; fill sealed end capillary ~2–3 mm.
  2. Heat quickly to ~$10^\circ C$ below expected $T_m$; then ~1–2°C min⁻¹.
  3. Record onset and clear point; report melting range.
  4. Narrow range suggests purity; impurities usually lower/widen range. Wet/tightly packed sample or rapid heating may give false range.
  **Boiling point (microscale capillary/Siwoloboff):**
  1. Sample in small tube; inverted capillary with open end below liquid.
  2. Heat bath slowly; steady bubbles appear near b.p.
  3. Stop heating; on cooling, record temperature when bubbling stops and liquid just enters capillary.
  4. Correct for air pressure if needed; leaks, superheating, fast heating distort result.
  **Crystallization workflow:**
  1. Dissolve in minimum near boiling solvent.
  2. Hot gravity filter insoluble dirt.
  3. Cool undisturbed to room temperature → ice bath.
  4. Vacuum filter; rinse with little ice cold solvent.
  5. Dry to constant mass.
  **Purity check:** compare melting range with reference; TLC may show extra components.
    Low yield: too much solvent, incomplete cooling or product left in mother liquor.
    Do not sacrifice purity by over washing.
  **Yield:** $\%\ yield=100\times m_{dry\ product}/m_{theoretical}$. Report recovered mass and purity evidence separately.
  **Safety:** get supervision for glass cutting, bending and distillation.
    Wear eye protection and heat resistant gloves.
    Use a hood for volatile or toxic solvents.
    Keep flames away from flammable solvents.

## Qualitative elemental tests

  **C and H:** heat organic sample with dry CuO; C → CO₂ (limewater turns milky), H → H₂O (anhydrous CuSO₄ white → blue).
  **N, S, halogens:** sodium fusion changes these covalently bound elements into water soluble salts.
    Test separate portions of Lassaigne extract.
  **Nitrogen:** $Na+C+N\rightarrow NaCN$; add fresh FeSO₄, boil, cool and acidify → Prussian blue ferric ferrocyanide (positive).
  **Sulphur:** $2Na+S\rightarrow Na_2S$; lead acetate → black $PbS$, or sodium nitroprusside → violet complex.
  **N + S together:** NaSCN can form; $Fe^{3+}$ gives a blood red ferric thiocyanate colour.
  **Cl/Br/I:** acidify extract with dilute HNO₃, then add AgNO₃:

| Ion | Precipitate | NH₃ behaviour |
| --- | --- |
| $Cl^-$ | white $AgCl$ | dissolves in dilute NH₃ |
| $Br^-$ | cream $AgBr$ | dissolves in concentrated NH₃, not dilute |
| $I^-$ | yellow $AgI$ | insoluble in NH₃ |

  Acidification removes interfering $CN^-/S^{2-}/SO_3^{2-}$; confirm colour test with a second observation when possible.

## Quantitative elemental analysis and formulas

  For combustion analysis of a sample with mass $m$ g:
    $\%C=(12.01/44.01)(m_{CO_2}/m)\times100$.
    $\%H=(2.016/18.015)(m_{H_2O}/m)\times100$.
    Only C/H/O: $\%O=100 \%C \%H$; invalid if other elements may be present.
  **Worked example:** 0.600 g sample gives 0.880 g CO₂ and 0.360 g H₂O.
    Carbon mass $=0.880(12/44)=0.240$ g → 40.0%.
    Hydrogen mass $=0.360(2/18)=0.0400$ g → 6.67%.
    Oxygen by difference = 53.33%. Mole ratio $(40/12):(6.67/1):(53.33/16)\approx1:2:1$; empirical formula $CH_2O$.
  **Dumas N:** measure dry $N_2$ and use $PV=nRT$, $m_N=28.014n_{N_2}$. Correct for water vapour and for nonstandard $T,P$.
  **Kjeldahl nitrogen:** digest organic N → $NH_4^+$ → release NH₃ → absorb in known acid → back titrate excess acid.
    For acid equivalent volume $V_{eq}$ mL, normality $N$, sample mass $m$ g: $\%N=1.4007NV_{eq}/m$.
    Not suitable for nitro, azo, diazo and some ring N compounds unless a validated modification is used.
  **Carius S:** oxidize S to sulfate and precipitate $BaSO_4$: $\%S=(32.06/233.39)(m_{BaSO_4}/m)\times100$.
  **Carius halogen:** precipitate $AgX$: $\%X=(A_r(X)/M_r(AgX))\times(m_{AgX}/m)\times100$.
  **Formula workflow:**
  1. Masses/percentages → moles.
  2. Divide by smallest; multiply if needed to obtain whole numbers.
  3. Molecular formula $=(empirical\ unit)_n$, where $n=M_r(compound)/M_r(empirical\ unit)$.


## Hydrocarbons: unified reaction map

## Family map and preparations

| Family | Structure | Useful preparation routes |
| --- | --- |
| Alkane | $C_nH_{2n+2}$, $sp^3$ | Hydrogenate alkene/alkyne; soda lime decarboxylation (one C shorter); Wurtz coupling; Kolbe electrolysis of carboxylate; Grignard protonolysis $RMgX+H_2O\to RH+Mg(OH)X$. |
| Alkene | $C_nH_{2n}$, one $C=C$ | Alcohol dehydration; haloalkane dehydrohalogenation (alc. KOH); vic dihalide dehalogenation with Zn; partial alkyne reduction (Lindlar → cis; dissolving metal → trans). |
| Alkyne | $C_nH_{2n 2}$, one $C\equiv C$ | $CaC_2+2H_2O\rightarrow HC\equiv CH+Ca(OH)_2$; double dehydrohalogenation of vicinal/geminal dihalides; Zn dehalogenation of tetrahalides; acetylide alkylation makes higher alkynes. |
| Benzene/aromatic | Cyclic conjugated ring; benzene has 6 $\pi$ e⁻ | Soda lime decarboxylation of sodium benzoate; trimerization of ethyne over red hot metal; dehydrogenation of cyclohexane (industrial route). |

  **Benzene preparations:**
    Sodium benzoate decarboxylation: $C_6H_5COONa+NaOH\xrightarrow{CaO,\Delta}C_6H_6+Na_2CO_3$.
    Ethyne trimerization: $3HC\equiv CH\xrightarrow{red hot\ Fe/Ni}C_6H_6$.
    Cyclohexane dehydrogenation: $C_6H_{12}\xrightarrow{Pt/Al_2O_3,\Delta}C_6H_6+3H_2$.
    The first two are traditional laboratory routes. Industry uses catalytic dehydrogenation.
  **Hydrocarbon preparations:**
    Wurtz: $2RX+2Na\to R R+2NaX$; best for symmetrical alkane synthesis (mixed halides give mixtures).
    **Alkane via Kolbe:** anode half-reaction $2RCOO^- \to R-R+2CO_2+2e^-$; sodium-salt overall cue $2RCOONa+2H_2O\to R-R+2CO_2+H_2+2NaOH$.
      One carboxylate type → symmetrical product.
    **Alkane via Grignard protonolysis:** $RMgX+H_2O\to RH+Mg(OH)X$.
    **Alkene stereochemistry:** $RC\equiv CR'\xrightarrow{H_2/Lindlar}cis\text{ }RCH=CHR'$; $RC\equiv CR'\xrightarrow{Na/NH_3(l)}trans\text{ }RCH=CHR'$.
      “Dissolving metal reduction” is the precise name for this alkyne reaction. “Birch reduction” usually means reduction of an aromatic ring.
    Alkene preparation: dehydration of alcohols.

  **Nomenclature:** longest chain containing greatest number of multiple bonds.
    Lowest first double/triple bond locant; alphabetize substituents.
    Tie: compare substituent locants; follow enyne numbering.
  **Isomerism:**
    Alkanes: chain isomerism, conformations.
    Alkenes can differ in their carbon chain or the position of the double bond. They show E/Z isomerism only if each C of the C=C bond has two different groups.
    Ordinary alkyne C≡C linear; no E/Z.
  **Physical trends:** hydrocarbons: nonpolar; water insoluble, soluble in nonpolar solvents.
    b.p. usually ↑ with size/surface area; ↓ with branching.
    Increasing chain length: gases → liquids → solids.

![Hydrocarbon family conversions and typical conditions](images/org_hydrocarbon_map.svg)

```mermaid
flowchart LR
  A[Haloalkane R X]   >|alc KOH, heat; lose HX| B[Alkene]
  B   >|H2 / Ni, Pt or Pd| C[Alkane]
  B   >|X2 then 2 strong base equivalents| D[Alkyne]
  D   >|H2, Lindlar| E[cis alkene]
  D   >|Na / NH3 liquid| F[trans alkene]
  D   >|excess H2 / metal| C
```

## Alkanes

  **Ethane conformations:** rotation around the C–C sigma bond gives staggered and eclipsed forms. Torsional strain is lowest in the staggered form and highest in the eclipsed form.
  Rotation barrier ≈12 kJ mol⁻¹ (2.9 kcal mol⁻¹): energy for rotation, not bond breaking.

~~~text
Newman view: front H at 12, 4, 8 o'clock.
Staggered: rear H between front H  > energy minimum.
Eclipsed:  rear H behind front H         > energy maximum.
Energy around one turn: staggered minima alternate with eclipsed maxima.
~~~

![Ethane staggered and eclipsed Newman projections with torsional energy profile](images/org_ethane_conformations.svg)

  **Combustion:** complete combustion follows $C_xH_y+(x+y/4)O_2\rightarrow xCO_2+(y/2)H_2O$.
    Insufficient O₂ → CO/soot; CO toxic via haemoglobin binding.
  **Pyrolysis / cracking:**
    Thermal cracking: mainly radical chains.
    Catalytic cracking: often carbocation pathways on acidic surfaces.
    Both: long chains → smaller alkanes/alkenes.
    Example balanced split: $C_{10}H_{22}\rightarrow C_8H_{18}+C_2H_4$.
  **Free radical halogenation** $R H+X_2\xrightarrow{h\nu/\Delta}R X+HX$:

| Stage | Scheme | Point |
| --- | --- |
| Initiation | $X_2\xrightarrow{h\nu}2X\cdot$ | Homolysis starts chain. |
| Propagation | $X\cdot+R H\rightarrow HX+R\cdot;\ R\cdot+X_2\rightarrow R X+X\cdot$ | Radical regenerated. |
| Termination | $X\cdot+X\cdot\rightarrow X_2;\ R\cdot+X\cdot\rightarrow RX;\ R\cdot+R\cdot\rightarrow R R$ | Radicals removed. |

  Br·: slower and more selective than Cl·.
    Its rough order for H abstraction is $3^\circ>2^\circ>1^\circ$.
    Product amounts also depend on H count of each type.
  Excess halogen → possible polyhalogenation.

## Alkenes

| Reagent | Product / pattern | Rule or common trap |
| --- | --- |
| $H_2$, Ni/Pt/Pd | Alkane | Overall syn addition on metal surface. |
| $Br_2/Cl_2$ | Vicinal (adjacent carbon) dihalide | Usually anti addition through a halonium ion. |
| HX, no peroxide | Markovnikov haloalkane | H adds to the C that already has more H atoms. This forms the more stable carbocation, then $X^-$ attacks. Rearrangement may occur. |
| HBr + ROOR, heat/light | Anti Markovnikov bromoalkane | Radical chain; peroxide effect is reliable for HBr, not HCl/HI. |
| $H_2O/H^+$ | Markovnikov alcohol | Carbocation path; rearrangements possible. |
| $Hg(OAc)_2,H_2O$, then $NaBH_4$ (oxymercuration–demercuration) | Markovnikov alcohol | The usual pathway avoids rearrangement through a free carbocation. |
| $BH_3\cdot THF;\ H_2O_2/OH^-$ | Anti-Markovnikov alcohol | Syn overall; avoids free-carbocation rearrangement. |
| $CH_2I_2,\ Zn(Cu)$ (Simmons–Smith) | Cyclopropane | Zinc carbenoid transfers $CH_2$ to alkene in syn, stereospecific fashion; cis substituents stay cis. Practice style Q70 tests this selectivity. |
| Cold dilute alkaline $KMnO_4$ | Vicinal diol | Syn dihydroxylation; purple permanganate decolourizes / brown $MnO_2$ forms. |
| $O_3$, then $Zn/H_2O$ or $Me_2S$ | Breaks C=C into aldehyde/ketone fragments | Keep each alkene carbon and its substituents. Change each C=C carbon into C=O. Reductive work up preserves aldehydes. |
| Hot $KMnO_4$ or oxidative ozonolysis | Oxidative cleavage | Aldehyde fragments may oxidize to acids; terminal $=CH_2$ may oxidize to CO₂. |

  **Ozonolysis check:** $CH_3CH=CHCH_3\xrightarrow{1.\ O_3,\ 2.\ Me_2S}2CH_3CHO$.
    Each alkene C: one H, one $CH_3$.
    Cleavage → ethanal on both sides, not acetone.
    This is the product counting idea in practice style Q36.
  **Markovnikov/peroxide example:** without peroxide, $CH_3CH=CH_2+HBr\to CH_3CHBrCH_3$. With $ROOR,h\nu$, the major product is $CH_3CH_2CH_2Br$.
    Peroxide route: radical chain; reliable for HBr only.
  **Peroxide effect chain (terminal alkene):**
    Initiation: $ROOR\xrightarrow{h\nu}2RO\cdot$; then $RO\cdot+HBr\to ROH+Br\cdot$.
    Addition: $Br\cdot+CH_2=CHR\to BrCH_2 \dot{C}HR$.
    H abstraction: $BrCH_2 \dot{C}HR+HBr\to BrCH_2CH_2R+Br\cdot$.
    Br· adds to terminal C → more stable internal radical; H abstraction regenerates Br·.

## Alkynes

  A terminal alkyne, $RC\equiv CH$, has $pK_a\approx25$, compared with about 44 for an alkene and 50 for an alkane.
    Acetylide stabilized by 50% s character at charged C.
  $RC\equiv CH+NaNH_2\rightarrow RC\equiv C^-Na^++NH_3$.
  Acetylide + **primary** haloalkane: $S_N2$ chain extension; secondary/tertiary mainly eliminate.
  One equivalent $H_2$/Lindlar → cis alkene; $Na/NH_3(l)$ → trans alkene; excess $H_2$/metal → alkane.
  $HX$ (1 eq) → vinyl halide; excess → gem dihalide (standard ionic addition to terminal alkyne is Markovnikov). $X_2$ gives dihaloalkene (1 eq) or tetrahalide (excess).
  $H_2O,H_2SO_4,HgSO_4$: enol → ketone; terminal alkyne usually → methyl ketone; acetylene → acetaldehyde.
  Terminal alkyne hydroboration–oxidation → enol → aldehyde (tautomerization).
  **Alkyne oxidation and addition:**
    One equivalent $Br_2$: anti addition → trans 1,2 dibromoalkene; excess gives tetrahalide.
    Cold, dilute alkaline $KMnO_4$: $\alpha$ dicarbonyl in the mild oxidation picture.
    $O_3/H_2O$ or hot alkaline $KMnO_4$, then acid work up: cleaves $C\equiv C$ to carboxylic acids; terminal carbon may become $CO_2$.
    Product: substrate/oxidation severity dependent.


## Fuel, lubricants, cosmetics and perfumes

  Topics: fuels, coal, petroleum/petrochemicals, lubricants, consumer products, essential oils.
  Exam revision map; full course/practicals not included.

## Fuel, coal and petroleum

  **Energy / fuel:**
    Primary sources: coal, crude oil, natural gas, sunlight, wind and biomass.
    Secondary carriers: electricity, hydrogen, refined fuels.
    Fuel classification: solid/liquid/gas; renewable/non renewable.
    Combustion is exothermic:
  $$
  \mathrm{C_xH_y+(x+y/4)O_2\rightarrow xCO_2+(y/2)H_2O},\qquad \Delta H_{comb}<0.
  $$
  **Calorific values:** gross/higher value includes product water condensation heat; net/lower excludes it.
    Let $H$ and $M$ be hydrogen and moisture mass fractions: $\mathrm{NCV\approx GCV (9H+M)L_v}$.
    Example: $H=0.06$, $M=0.02$, $\mathrm{GCV}=30\,MJ\,kg^{ 1}$, $L_v=2.44\,MJ\,kg^{ 1}$ → $\mathrm{NCV\approx30 (0.56)(2.44)=28.6\,MJ\,kg^{ 1}}$.
    Use stated heat of vaporization convention.
  **Coal:**
    **Coalification:** peat → lignite → bituminous coal → anthracite.
    Composition: moisture, volatile matter, ash, fixed carbon.
    Carbonization without air → coke, coal gas, coal tar, aqueous/ammoniacal products.
    Coal: heat/power/industry; coke: metallurgical reductant.
    Blast furnace coke: high fixed C, low ash/S, strong porous structure.
  **Coal gas products:**
    Coal / coke oven gas: H₂ / CH₄ / CO rich (composition varies); heating fuel.
    Producer gas: mainly CO diluted with N₂ from air blown gasification; furnace fuel.
    Water gas: mainly CO + H₂ from steam over hot carbon; fuel / syngas.
    Simplified reactions:
  $$
  \mathrm{2C+O_2\rightarrow2CO}\;(producer\ gas),\qquad
  \mathrm{C+H_2O(g)\rightarrow CO+H_2}\;(water\ gas).
  $$
  CO is highly toxic.
  **Coal tar:** distillation → light/middle/heavy oils and pitch.
    Products include aromatic and phenolic feedstocks (benzene, naphthalene, phenol) and basic nitrogen compounds called “coal tar bases” (e.g. pyridine and quinoline).
      Chemical intermediates.
  **Further coal processing:**
    Gasification → syngas; catalysis accelerates coal/char → fuel gas.
    Hydrogasification: H₂, favours methane; products depend on conditions.
    Liquefaction: coal → liquid hydrocarbons.
    Solvent refining: dissolve selected coal derived material; separate mineral /heteroatom rich residue.
  **Crude oil:** mixture of alkanes, cycloalkanes and aromatics, plus sulfur , nitrogen  and oxygen containing compounds.
  Refining separates and converts these components:

  **Fractional distillation:** separates liquids by b.p. range (relative volatility).
    Rising vapour meets descending liquid on trays/packing.
    Repeated evaporation/condensation → lower b.p. material enriched at top.
    Higher b.p. material exits lower side outlets/bottom.

  ```mermaid
  flowchart LR
    crude[Crude petroleum]   > desalt[Desalting]
    desalt   > column[Atmospheric fractionation]
    column   > fuelgas[Refinery fuel gas]
    column   > lpg[LPG]
    column   > naphtha[Naphtha]
    column   > kerosene[Kerosene and jet range]
    column   > gasoil[Diesel and gasoil]
    column   > residue[Residue]
    residue   > vacuum[Vacuum fractionation]
    vacuum   > lube[Lube stock and wax feed]
    vacuum   > asphalt[Asphalt residue]
    vacuum   > vgo[Vacuum gasoil]
    vgo   > crack[Cracking or hydrocracking]
    gasoil   > crack
    crack   > blend[Gasoline range blendstocks]
    naphtha   > reform[Catalytic reforming]
    reform   > reformate[High octane gasoline blendstock]
    reform   > aromatics[Toluene and xylenes]
    naphtha   > steam[Steam cracking]
    steam   > olefins[Ethylene propylene C4 and C5 streams]
    olefins   > va[Ethylene acetic acid and oxygen to vinyl acetate]
    olefins   > po[Propylene to propylene oxide]
    olefins   > rubber[Butadiene and isoprene to synthetic rubber]
  ```

| Stream/product | Main use or next step |
| --- | --- |
| Refinery fuel gas (mainly H₂/C₁–C₂) | Refinery/process fuel |
| LPG (mainly propane/butane) | Cooking/heating; petrochemical feed |
| Naphtha | Reforming/blending feed; steam cracker feed |
| Gasoline | Motor fuel blended from refinery streams, including conversion products |
| Kerosene | Jet fuel/heating/lighting, subject to grade |
| Diesel/gasoil | Compression ignition fuel; cracking feed |
| Vacuum residue | Asphalt/bitumen, heavy fuel, or conversion feed |

  **Conversion examples:**
    Cracking: large → smaller hydrocarbons: $\mathrm{C_{10}H_{22}\rightarrow C_8H_{18}+C_2H_4}$.
    Thermal cracking: heat; catalytic cracking: gasoline range/olefin products under less severe conditions.
    Reforming rearranges and removes hydrogen from naphthenes and paraffins to raise gasoline octane: $\mathrm{n\!\text{ }C_6H_{14}\rightarrow C_6H_6+4H_2}$ (idealized ring formation and dehydrogenation).
    Reforming ≠ cracking.
  **Petrochemical and product map:**
    Ethylene → vinyl acetate (with acetic acid / O₂) and polyethylene.
    Propylene → propylene oxide and polypropylene. Propylene oxide: oxidation/epoxidation, process dependent.
    Butadiene / isoprene → synthetic rubbers; toluene → solvent / chemical feed.
    p Xylene → terephthalic acid → PET; o xylene → phthalic anhydride.
    Balanced vinyl acetate net equation: $\mathrm{C_2H_4+CH_3COOH+\tfrac12O_2\rightarrow CH_3COOCH{=}CH_2+H_2O}$; commercial routes/catalysts vary.
  **Other fuels:**
    LPG = liquefied propane / butane; CNG = compressed methane rich gas; LNG = methane rich gas liquefied for storage / transport.
    Biogas: mainly CH₄/CO₂. Biomass/waste: digestion, fermentation, gasification or liquid fuel conversion.
    Fischer–Tropsch paraffin from syngas: $\mathrm{nCO+(2n+1)H_2\rightarrow C_nH_{2n+2}+nH_2O}$.
    Cleaner fuels may reduce S compounds/soot; fossil combustion still emits CO₂.

## Lubricants

  **Lubricant types:** mineral / synthetic oils; vegetable oils; semisolids (greases); solids (e.g. graphite, MoS₂).
    Lubricants ↓ friction/wear; also heat removal, sealing, corrosion control.
    Many mineral oils are electrical insulators.
  **Key properties / tests:**
    Viscosity: flow resistance; measure kinematic viscosity at 40 and 100 °C.
    For viscosity index `VI ≤ 100`: $\mathrm{VI=100(L U)/(L H)}$; `U` = sample 40 °C viscosity, `L/H` = reference oils with the same 100 °C viscosity at VI 0 / 100.
    VI > 100: standard high VI method.
    Cloud point: first visible wax cloud during controlled cooling.
    Pour point: lowest test T with oil flow (tilt jar at prescribed intervals).
    Report method / units with measurements.

## Cosmetics, perfumes and essential oils

  Shampoo
    **Formulation / use:** Surfactants form micelles → lift sebum and dirt.
      Conditioners, viscosity/pH control, preservatives → performance/stability.
  Cold, vanishing, shaving creams
    **Formulation / use:** Soften/protect skin or lubricate shaving; form foam.
      Cold cream: usually water in oil; vanishing cream: usually oil in water.
      Shaving cream: foam forming surfactant.
      Emulsifier stabilizes oil/water mixture.
  Hair dye
    **Formulation / use:** Hair dye: colour.
      Oxidative dyes: aromatic precursors/couplers + peroxide, often alkaline → larger coloured molecules in hair.
      Direct dyes deposit preformed colour.
      These products can cause skin sensitization (an allergic response); follow label directions and patch test advice.
  Hairspray
    **Formulation / use:** Polymer film former (e.g. PVP/copolymer) holds hair after solvent evaporation. Aerosol/ethanol products flammable.
  Suntan lotion
    **Formulation / use:** Organic UV filters absorb UV; ZnO/TiO₂ reduce exposure as mineral filters.
      Choose labelled broad spectrum UVA/UVB protection.
      SPF alone does not describe all UV protection.
  Face/talcum powder
    **Formulation / use:** Reduces shine/friction; absorbs moisture/oil.
      Talc/starch/mineral fillers + pigments/flow agents → spread and coverage.
      Avoid breathing loose powder.
  Lipstick; nail enamel
    **Formulation / use:** Lipstick: lip colour/protection.
      Waxes/oils, emollients, pigments.
      Nail enamel: film former (often nitrocellulose), solvent, plasticizer/resin, pigments → decoration/protection.
      Solvent vapours may ignite.
  Antiperspirant
    **Formulation / use:** Aluminium salts ↓ sweat reaching skin; deodorants mask odour or limit odour causing microbes.
  Perfume/artificial flavor
    **Formulation / use:** Perfume: scent; artificial flavours: food aroma/taste.
      Volatile odour/flavour molecules in carrier; ethanol/water and fixatives tune evaporation/persistence.
      Example flavor ester: ethyl butanoate, $\mathrm{CH_3CH_2CH_2COOCH_2CH_3}$.

  **Representative preparation principles (formulation maps, not recipes):**
    **Shampoo:** water based surfactant → conditioners/viscosity components → pH adjustment/preservatives; micelles trap oil/dirt.
    **Creams:** oil + water + emulsifier.
      Vanishing cream is usually oil in water (O/W); cold cream is usually water in oil (W/O).
      Shaving cream: foam forming surfactant.
      Emulsifier keeps droplets mixed.
    **Hairspray:** film forming polymer in volatile compatible carrier → carrier evaporates, thin polymer film remains.
      Aerosol/solvent products can be flammable.
    **Perfume:** odorants/essential oils + carrier; fixatives slow volatile note loss. Balance top/middle/base notes.

  **Perfume structure:**
    Top notes evaporate first; middle notes form main scent; less volatile base notes/fixatives last longer.
    Natural essential oils: variable mixtures, often obtained by steam distillation/expression (pressing).
    Fragrances: isolated natural molecules or synthetic odorants.
  **Examples and uses:**
    Eugenol: clove; geraniol / 2 phenylethanol: rose / floral.
    Eucalyptus oil (often 1,8 cineole rich): fresh; sandalwood oil (santalol rich): woody base.
    Jasmone: jasmine; civetone / muscone: macrocyclic musk (synthetic versions are also used).
    Fragrance materials; natural essential oils are mixtures, not necessarily single compounds.
  **Quality and safety checks:**
    Check identity and purity, pH where relevant, viscosity, emulsion separation, colour or odour change, light/oxygen stability, microbial preservation, packaging compatibility and batch consistency.
    Fragrance allergens and oxidation products can irritate skin or cause sensitization.
    Follow product specific precautions for hair dye oxidants, flammable aerosols/solvents and loose powders.
    Follow labels and applicable standards. Safety depends on concentration and exposure.


## Mechanism evidence and Taft correlations

| Evidence | Supports | Limitation |
| --- | --- |
| Rate law/order | Species participating before/during rate limiting step | Does not prove full mechanism. |
| Solvent effect | Charge development, ion pairing, polarity cues | Specific solvation/ionic strength also affect result. |
| Isotope effect | Primary $k_H/k_D$ effect supports C–H cleavage near rate limiting step | Secondary effects may reflect hybridization; not proof alone. |
| Stereochemistry | Concerted/stepwise, geometry, inversion/retention cues | Ion pairs may preserve stereochemistry; racemization may be incomplete. |
| Rearrangement/trapping | Intermediate location/lifetime cues | No rearrangement does not rule out short lived intermediate. |
| Product/regioselectivity | Relative pathway energies/intermediate stability cues | Reversibility/work up may change products. |

  **Hammett:** $\log_{10}(k_X/k_H)=\rho\sigma_X$ (or use $K$). $\sigma$ measures the substituent's electronic effect; $\rho$ measures how strongly the reaction responds to it.
    $\rho>0$: EWG accelerates, often when negative charge develops/stabilizes.
    $\rho<0$: EDG accelerates, often when positive charge develops/stabilizes.
    Check actual charge/resonance path before assigning sign; standard constants may fail with direct conjugation/sterics.
  **Taft (aliphatic):** $\log_{10}(k/k_0)=\rho^*\sigma^*+\delta E_s$. $\sigma^*$: polar/inductive effect; $E_s$: steric effect.
    The relation separates effects that Hammett's aromatic relation does not.


## Advanced NMR additions

| Method | What it reveals | Interpretation |
| --- | --- |
| $^{13}C$ NMR | Carbon environments; decoupled spectra usually one signal per distinct C | Symmetry reduces signals; carbonyl far downfield; DEPT/APT distinguishes CH, CH₂, CH₃, quaternary C. |
| NOE / NOESY | Through space dipolar cross relaxation; not through bond | Cross peak supports proximity; depends on motion, field, mixing time. Missing cross peak does not prove separation. |
| Double resonance / INDOR | Irradiate one line while observing another | Shows/removes coupling; terms/instrument designs vary. |
| Spin tickling | Weak irradiation changes transitions in a coupled multiplet | Assigns strongly coupled/second order spin systems; not ordinary broadband decoupling. |
| Lanthanide shift reagent | Binds reversibly to a Lewis basic site and creates paramagnetic shifts | Site dependent shifts aid assignment; binding geometry/concentration affect size. |
| Contact shift | Spin density transmitted through bonds in paramagnetic complexes | Paramagnetic shifts: contact + pseudocontact; geometry, temperature, exchange matter. |
| 2D NMR | Frequency correlations on two axes | COSY/TOCSY: through bond H–H; HSQC: one bond H–C; HMBC: long range H–C; NOESY/ROESY: through space. |
| 3D NMR | Third frequency/correlation axis separates overlapping cross peaks | Often labelled proteins: H–N–H/H–N–C correlation series combine 2D maps to separate overlaps; isotope labels/pulse sequence matter. |

~~~text
Through bond: COSY/TOCSY H H; HSQC direct H C; HMBC long range H C.
Through space: NOESY/ROESY nearby nuclei, even when not bonded.
~~~

![NMR methods grouped by through bond and through space correlations](images/org_nmr_correlations.svg)


## Practical organic preparations

**Safety:** supervised school lab preparations, not production procedures.

  Use microscale quantities, goggles and gloves.
  Use a hood for volatile / corrosive reagents; keep open flames away from organic compounds.
  Use teacher approved neutralization and waste handling.

  Acetanilide
    **Reaction / reagents:** $C_6H_5NH_2+(CH_3CO)_2O\to C_6H_5NHCOCH_3+CH_3CO_2H$; acetic anhydride, controlled warming
    **Work up / checks:** Pour into water → destroy excess anhydride, precipitate product.
      Cool → filter → wash.
      Recrystallize from minimum hot water.
      Aniline is toxic; anhydride is corrosive.
      Check dry mass/m.p.; incomplete acetylation lowers purity.
  Dibenzalacetone
    **Reaction / reagents:** $2PhCHO+CH_3COCH_3\to PhCH=CHCOCH=CHPh+2H_2O$; dilute NaOH in ethanol/water, controlled stirring
    **Work up / checks:** Base catalysed Claisen–Schmidt → yellow solid.
      Filter; wash near neutral.
      Recrystallize from ethanol.
      Control temperature/catalyst; excess base/time → possible side reactions.
  p Nitroacetanilide
    **Reaction / reagents:** Acetanilide $+HNO_3\to$ o /p nitroacetanilide (p major) $+H_2O$; cold $HNO_3/H_2SO_4$
    **Work up / checks:** Add the nitrating mixture slowly while cooling (0–10°C), then quench on ice and filter.
      Ethanol recrystallization enriches para product.
      Nitration is exothermic and corrosive: use a hood, follow supervised addition, and never scale up.
  Aniline yellow (p aminoazobenzene)
    **Reaction / reagents:** $C_6H_5N_2^+Cl^-+C_6H_5NH_2\to p\text{-}H_2NC_6H_4N=NC_6H_5+H^+$; diazotize aniline with $NaNO_2/HCl$ at 0–5°C, then couple with aniline.
    **Work up / checks:** Keep cold during diazotization.
      Mildly acidic controlled coupling limits diazoamino by product.
      Precipitate → wash → recrystallize as directed.
      Aniline/diazonium reagents are toxic; do not dry diazonium salts.
  2 Naphthol aniline dye
    **Reaction / reagents:** $C_6H_5N_2^+Cl^-+\beta\text{-naphthol}\to 1\text{-phenylazo-2-naphthol}+HCl$; diazotize aniline cold, then couple in alkaline naphthol solution.
    **Work up / checks:** Add diazonium slowly with stirring; pH controls naphthoxide coupling.
      Filter coloured solid → wash → recrystallize if assigned.
      Avoid skin contact; the dye stains.
  Iodoform
    **Reaction / reagents:** Haloform: $RCOCH_3+3I_2+4NaOH\to RCOONa+CHI_3+3NaI+3H_2O$; acetone is a model substrate
    **Work up / checks:** Add iodine/base gradually; warm gently.
      Yellow $CHI_3$ forms.
      Cool → filter → wash → recrystallize in suitable solvent.
      Ethanol first oxidizes to ethanal.
      Iodine stains and irritates; base is caustic.
      Use a hood and separate the waste.

## Practical yield and identity checklist

1. Weigh dry reactant → identify limiting reagent → theoretical product moles from balanced equation.
2. Record actual dry mass; $\%\ yield=100(m_{actual}/m_{theoretical})$.
3. Purify by crystallization; do not report wet mass as yield.
4. Identity/purity: melting range and functional group/TLC test where available.
5. **Common errors:**
     Too much hot solvent (low yield); cooling too fast (small / impure crystals).
     Insufficient washing → contamination; excess washing → product loss.
     Incomplete reaction or wet product; uncorrected balance / filter tare.
