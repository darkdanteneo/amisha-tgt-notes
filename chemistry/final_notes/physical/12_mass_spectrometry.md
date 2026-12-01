# Unit 1(c)(xii): Mass Spectrometry

> - Use $m/z$ throughout. Most EI ions have one charge, so the numerical $m/z$ is about the ion's mass in u.
> - Peaks and pathway intensities depend on ion source and collision energy.

## 1. Introduction, Mass Definitions, High-Resolution MS, and Isotopes

### 1.1 Principle and mass-spectrum terms
- Mass spectrometry makes gas-phase ions, separates them by mass-to-charge ratio, and records relative abundance; it is destructive ion chemistry, not an absorption spectrum.
- **Mass spectrum:**
  - Plots $m/z$ against relative abundance; the base peak is set to 100%.
  - Molecular ion $M^{+\bullet}$: radical cation formed when the molecule loses one electron.
  - Base peak: the most abundant ion; it may differ from $M^{+\bullet}$.
- **Mass terms:**
  - Nominal mass: sum of integer mass numbers.
  - Average molecular mass: weighted by natural isotope abundances.
  - Monoisotopic/exact mass: sum of most abundant-isotope masses.
  - Mass defect: exact minus nominal mass.
- Useful exact masses (u): $^1$H 1.007825; $^{12}$C 12.000000; $^{14}$N 14.003074; $^{16}$O 15.994915; $^{32}$S 31.972071; $^{35}$Cl 34.968853; $^{79}$Br 78.918337.
- These are **neutral atomic masses** for formula sums.
  - Singly charged positive ion: subtract one electron mass (0.00054858 u).
  - Singly charged negative ion: add one electron mass.
  - Use charge-aware ionic $m/z$ in high-resolution calculations; the correction cancels when comparing two singly charged positive ions.
- **HRMS:** resolving power $R=m/\Delta m$; mass error ppm $=10^6(m_{obs}-m_{calc})/m_{calc}$.
  - Example: neutral-formula masses CO (27.9949) and C$_2$H$_4$ (28.0313) differ by 0.0364 u.
  - Their singly charged positive ions retain the same separation after electron-mass correction.
  - Thus $R\approx28/0.0364\approx770$ (practical resolution depends on peak definition).

### 1.2 Isotope patterns
- $^{13}$C (~1.1% natural abundance) contributes about 1.1% of M per carbon to M+1: estimate $n_C\approx100(M+1)/(1.1M)$ when abundances are percentages and other M+1 contributors are small.
- **Isotope patterns:**
  - One Cl: M:M+2 ≈ 3:1; one Br: ≈1:1.
  - One S: M+2 is ~4.4% of M.
  - Two halogens give binomial clusters: Cl$_2$ 9:6:1; Br$_2$ 1:2:1; ClBr ~3:4:1.
- Isotope patterns establish elemental clues before fragment assignment; account for overlapping $^{13}$C M+2 contributions in large molecules.

## 2. Ion Production Methods

| Method | How ions form | Typical outcome / use |
|---|---|---|
| Electron ionization (EI) | Vapor + ~70 eV electrons: $M+e^-\to M^{+\bullet}+2e^-$ | Hard ionization, reproducible fragmentation/library spectra; volatile, thermally stable analytes |
| Chemical ionization (CI) | Reagent gas (CH$_4$, isobutane, NH$_3$) ionized in excess; reagent ion transfers proton | Softer; often $[M+H]^+$ or adducts, useful molecular mass |
| Field ionization (FI) | Strong field (~10$^7$–10$^8$ V cm$^{-1}$) at emitter promotes electron tunnelling from gas-phase analyte | Soft; often strong $M^{+\bullet}$ with limited fragmentation |
| Field desorption (FD) | Sample on emitter; field plus heating desorbs/ionizes | Commonly $[M+H]^+$ or cationized ions (e.g. $[M+Na]^+$); polar, nonvolatile or thermally labile samples. Ion type depends on sample and conditions. |
| Fast atom bombardment (FAB) | keV Ar/Xe neutral atoms bombard analyte in glycerol/thioglycerol/nitrobenzyl-alcohol matrix | Soft $[M+H]^+$ / $[M-H]^-$, suited to polar/ionic analytes |
| Negative-ion mode | Electron capture or proton abstraction | $M^{\bullet-}$, $[M-H]^-$; sensitive for electrophiles, nitro/halogenated compounds, acids |
| MALDI | UV-absorbing matrix co-crystallized with analyte; laser plume and proton transfer | Mostly singly charged ions, gentle for peptides, proteins, polymers; commonly coupled to TOF |

- EI products fragment after ionization; isotope, charge and odd/even electron state must be kept consistent. CI protonation usually shifts apparent mass by +1 u; distinguish $M^{+\bullet}$ from $[M+H]^+$.
- In methane CI, electron impact makes reagent ions such as CH$_5^+$ and C$_2$H$_5^+$.
  - Common route: proton transfer $M+CH_5^+\to[M+H]^++CH_4$.
  - Reagent gas pressure is high relative to analyte, so ion–molecule reactions dominate over direct EI of analyte.
- **Ionization methods:**
  - FI uses a sharp emitter field; FD deposits sample directly on an emitter.
  - FAB typically uses ~4–10 keV Ar/Xe atoms and a liquid matrix. The matrix absorbs impact energy and refreshes the surface.
- Negative-ion formation: resonance capture $M+e^-\to M^{\bullet-}$; dissociative capture $AB+e^-\to A^-+B^\bullet$; negative CI can abstract H: $M+B^-\to[M-H]^-+BH$.
- **MALDI:** co-crystallize analyte with a large excess of UV-absorbing matrix.
  - Matrix absorbs laser energy (often a 337 nm N$_2$ laser), ablates/desorbs sample and mediates proton transfer.
  - Matrix examples: sinapinic acid (proteins), CHCA (peptides), DHB (carbohydrates).
  - A pulsed laser defines $t=0$ for TOF; a reflectron compensates initial kinetic-energy spread.

## 3. Mass Analyzers, Detectors, and Ion Abundance

- Vacuum (~10$^{-5}$–10$^{-7}$ torr in conventional systems) limits collisions; sample may enter by direct vapor inlet/probe, GC-MS or LC-MS.
- Magnetic sector: acceleration $zeV=mv^2/2$ and magnetic curvature $zevB=mv^2/r$ give $m/z=eB^2r^2/(2V)$. Scan $B$ or $V$ to transmit successive ions.
- Double focusing combines an electrostatic analyzer (energy focus) and magnetic sector (direction focus) to improve resolution and exact-mass measurement.
- **Quadrupole:** four rods with combined DC/RF potentials.
  - Only stable trajectories of selected $m/z$ pass.
  - Compact and fast, usually unit-mass resolution; common in GC-MS/LC-MS.
- **TOF:** ions of charge $ze$ accelerated through $V$, drift length $L$.
  - $t=L\sqrt{m/(2zeV)}$; thus $t\propto\sqrt{m/z}$.
  - A reflectron corrects kinetic-energy spread and improves resolution.
- Detectors: Faraday cup (direct charge, robust); electron multiplier/channeltron (gain); microchannel plate (fast, TOF-compatible).
- **Relative abundance:** ion signal normalized to the base peak.
  - A fragment may be abundant because it is stable and/or forms by a favorable low-barrier pathway.
  - Intensity is not a direct equilibrium concentration.

## 4. Molecular Ion, Metastable Peaks, Nitrogen Rule, and DBE

- Find candidate $M^{+\bullet}$ as the highest plausible analyte ion after excluding M+1/M+2 and adducts.
  - Verify it with formula, isotope pattern and plausible neutral losses.
  - Aromatic/conjugated ions often retain M$^{+\bullet}$; branched/thermally fragile molecules may not.
- Metastable ion decomposes after acceleration in a field-free region: $m_1^+\to m_2^+ + neutral$. Daughter retains precursor velocity but has lower kinetic energy, producing a broad non-integral peak at
  $$m^*=\frac{m_2^2}{m_1}.$$
  Worked: $105\to77+$CO gives $m^*=77^2/105=56.5$; a broad peak near 56.5 supports that transition.
- **Nitrogen rule (neutral molecule or EI molecular radical cation):** even nominal mass ↔ even number of N; odd nominal mass ↔ odd number of N.
  - Protonated even-electron ions obey shifted parity.
  - Do not apply the neutral/$M^{+\bullet}$ version blindly to $[M+H]^+$.
- **DBE/IHD:** $\mathrm{DBE}=C-(H+X)/2+N/2+1$.
  - $X$ = monovalent halogens; omit O and S.
  - One ring or one double bond = 1 DBE; one triple bond = 2 DBE.
  - Closed-shell neutral formulas are expected to give integer DBE.
- **Rule of 13:**
  1. For nominal mass $M$, write $M=13n+r$, where $0\le r<13$.
  2. Base hydrocarbon: $C_nH_{n+r}$.
  3. Adjust heteroatoms while conserving mass and valence. Test DBE and isotope evidence.
  - The rule generates candidate formulas, not a unique formula.

## 5. Fragmentation Factors and Mechanisms

- Common drivers: lower-energy/stable cations or radicals, resonance, substitution, neighboring heteroatom, strain relief, neutral loss stability and transition-state accessibility.
- Stevenson rule: charge tends to remain on the fragment with lower ionization energy (most stable cation). Typical carbocation stability: resonance-stabilized (allyl/benzyl/tropylium, acylium/iminium) > 3° > 2° > 1° > methyl.
- EI odd-electron $M^{+\bullet}$ can lose a radical to give an even-electron cation, or lose a neutral molecule and remain odd-electron.
- Even-electron ions usually lose closed-shell neutral molecules and remain even-electron. Radical loss is an exception.
- **$\alpha$-cleavage:** break a bond adjacent to radical/heteroatom/$\pi$-system; gives resonance-stabilized cation (ketone → acylium; alcohol/ether → oxonium).
- **Inductive/$\beta$ cleavage:** heterolytic bond cleavage directed by electronegative atom/charge stabilization.
- Allylic cleavage gives resonance-stabilized C$_3$H$_5^+$, $m/z$ 41. Alkylbenzene benzylic cleavage gives C$_7$H$_7^+$ (benzyl/tropylium), $m/z$ 91; further loss C$_2$H$_2$ → $m/z$ 65.
- **Retro-Diels–Alder (RDA):** cyclic unsaturated system cleaves across a six-membered framework to complementary diene/alkene fragments.
  - Charge typically stays with the more stabilized conjugated fragment.
  - Example: cyclohexene $M^{+\bullet}$ (82) can lose ethene to $m/z$ 54; substitution changes favored charge partition.

### McLafferty rearrangement
- **Requirements:** an unsaturated group (commonly C=O) and an accessible $\gamma$-H.
  - In the carbonyl example, $\gamma$-H transfers to O through a six-membered arrangement as the **$\alpha$–$\beta$ bond** cleaves. Products are a neutral alkene and an enol radical cation.
  - Pentan-2-one example: $\mathrm{CH_3COCH_2CH_2CH_3^{+\bullet}}\to\mathrm{C_3H_6O^{+\bullet}}$ ($m/z$ 58) + $\mathrm{C_2H_4}$.
  - Without accessible $\gamma$-H, there is no classic McLafferty route.
- Examples: butanal $72\to44$; 2-pentanone $86\to58$; carboxylic acids often $m/z$ 60, methyl esters 74, ethyl esters 88.
- **Alkene example:** label the chain away from the double bond $\alpha,\beta,\gamma$. In 2-methylpent-1-ene, a $\gamma$-H can move to the terminal alkene carbon while the $\alpha$–$\beta$ bond breaks. Loss of ethene from the molecular ion at $m/z$ 84 gives $\mathrm{C_4H_8^{+\bullet}}$ at $m/z$ 56. [NIST EI reference spectrum](https://webbook.nist.gov/cgi/cbook.cgi?ID=C763291&Mask=220D)

## 6. Common Functional-Group Fragment Clues

| Class | Useful clues (not exclusive) |
|---|---|
| Alkanes | C$_n$H$_{2n+1}^+$ series: 29, 43, 57, 71…; branching favors cleavage to substituted cation |
| Alkenes/cycloalkenes | C$_n$H$_{2n-1}^+$: 27, 41, 55…; allylic fragments; RDA in rings |
| Alkynes | C$_n$H$_{2n-3}^+$: 39, 53, 67…; propargyl/allenyl stabilization |
| Alkylbenzenes | M$^{+\bullet}$ often visible; benzyl/tropylium $m/z$ 91; phenyl $m/z$ 77; long chain may McLafferty $m/z$ 92 |
| Alcohols | Weak M; $\alpha$-cleavage oxonium (1° often 31); dehydration $[M-18]$ |
| Ethers | $\alpha$-cleavage oxonium ions 31, 45, 59…; C–O cleavage |
| Aldehydes/ketones | $\alpha$ cleavage; acylium ions (CH$_3$CO$^+$, 43); McLafferty if $\gamma$-H |
| Acids/esters | COOH$^+$ 45; McLafferty 60 (acid), 74 (methyl ester), 88 (ethyl ester) |
| Amines | One N gives odd nominal M; $\alpha$ cleavage iminium ions, e.g. 30, 44, 58… |
| Nitro compounds | Strong losses of NO (30) or NO$_2$ (46) may appear |
| Halides | M/M+2: Cl 3:1; Br 1:1; X loss or HX loss |

## 7. Combined Structure-Elucidation Example

**Acetophenone, C$_8$H$_8$O**
- Nominal $M=120$ (even, no N); DBE $=8-8/2+1=5$ → aromatic ring (4) + carbonyl (1).
- IR: strong conjugated aryl ketone C=O near 1,680–1,700 cm$^{-1}$; aromatic modes and C–H support phenyl group.
- EI-MS: $M^{+\bullet}$ at 120; $m/z$ 105 (benzoyl/acylium, $M-15$) and 77 (phenyl, $105-28$) support acetyl + phenyl. A metastable transition 105→77 is expected near $m^*=56.5$.
- $^1$H NMR: ~5 aromatic H plus 3H singlet near 2.5–2.7 ppm; $^{13}$C: carbonyl near ~197 ppm, aromatic carbons, methyl near ~26 ppm. UV absorption is consistent with conjugated aryl carbonyl. Independent spectra converge on PhCOCH$_3$.

**Second integrated exercise: pentan-2-one vs pentan-3-one, C$_5$H$_{10}$O**
- **Formula check:**
  - Neutral-formula mass 86.0732 u; singly charged $M^{+\bullet}$ is about 86.0726 u after subtracting an electron (nominal $m/z=86$).
  - Even nominal $M=86$ and no N fit the Nitrogen rule.
  - DBE $=(2(5)+2-10)/2=1$, consistent with one carbonyl.
  - The five-carbon $M+1$ estimate is $5(1.1\%)\approx5.5\%$ of $M$.
- UV: weak nonconjugated carbonyl $n\to\pi^*$ band near 275–290 nm; no strong long-wavelength conjugated-carbonyl band.
- IR: strong ketone C=O near 1715 cm$^{-1}$; no broad O–H band.
- **EI-MS:**
  - $M^{+\bullet}$ at 86.
  - $m/z$ 43 is $\mathrm{CH_3CO^+}$ (acylium).
  - $m/z$ 58 is $\mathrm{C_3H_6O^{+\bullet}}$ from $M^{+\bullet}-\mathrm{C_2H_4}$ via McLafferty.
  - $M+1$ at 87 is about 5.5% of the molecular-ion peak.
  - Relative fragment intensities vary with source conditions.
- $^1$H NMR for pentan-2-one: $\sim$2.1 ppm (s, 3H, COCH$_3$), $\sim$2.4 (t, 2H, $\alpha$-CH$_2$), $\sim$1.6 (sextet/multiplet, 2H, $\beta$-CH$_2$), $\sim$0.9 (t, 3H, terminal CH$_3$): four distinct proton environments.
- Distinguish pentan-3-one: symmetry gives only two signals (4H quartet, COCH$_2$; 6H triplet, CH$_3$); neither ethyl side has a $\gamma$-H, so the classic $m/z$ 58 McLafferty route is absent.

### Quick ionization-method selection
- **Choose ionization by sample:**
  - Volatile, thermally stable analyte / library fragmentation: EI.
  - Strong quasi-molecular ion: CI; very soft gas-phase ionization: FI.
  - Nonvolatile or labile material: FD or FAB (polar/ionic analytes, matrix).
  - High-mass biomolecules/polymers: MALDI-TOF.
  - Negative-ion mode: electron-capturing analytes or compounds that readily lose H$^+$.

![Pentan-2-one McLafferty rearrangement and labelled EI isotope/fragment spectrum](images/12_mclafferty_and_spectrum.svg)

![Mass spectrometer workflow and an illustrative spectrum](images/12_ms_workflow.svg)

## Syllabus coverage check

- [x] EI, CI, FD/FI, FAB, negative-ion MS, TOF-MALDI, ion products, use cases and method-selection contrasts.
- [x] Ion analysis/analyzers, detector types, relative abundance and isotope patterns.
- [x] Molecular/base peak, metastable peak derivation and example, Nitrogen rule, DBE and Rule of 13.
- [x] Fragmentation factors, functional-group clues, RDA, γ-H/α–β McLafferty flow and two integrated UV/IR/NMR/MS exercises.
- [x] Formulas are given with units or stated nominal-mass convention; pathway examples are worked.

## Sources

- [Outline and source map](../../physical_outline/12_mass_spectrometry.md)
- [Van Bramer, Mass Spectrometry (LibreTexts)](../../raw_data/03_physical_chemistry/lt_mass_spec_vanbramer/)
- [LibreTexts Organic Spectroscopy, Mass Spectrometry](../../raw_data/02_organic_chemistry/lt_organic_spectroscopy/03_2_Mass_Spectrometry.md)
- [ePGP organic spectroscopy modules P12 M-24–M-35](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/)

> **Source caveat:**
> - The local notes mention negative-ion mode but do not develop its electron-capture energy regimes at the same depth as EI/CI.
> - RDA is only briefly treated locally; the reaction pattern here is a concise general mechanism, and exact product branching is structure-dependent.
