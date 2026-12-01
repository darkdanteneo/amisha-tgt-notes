# 07. Coordination chemistry

**Final exam notes:** VBT, CFT, qualitative MO, naming/isomerism and the three named metal–carbon structures are covered with worked examples.

## Nomenclature and isomerism

- Name the cation before the anion.
  - In the complex, list ligand names alphabetically. Ignore number prefixes such as di- and tri-.
  - Then name the metal and give its oxidation state.
  - For a negatively charged complex, the metal name ends in **-ate**.
  - Example: K₄[Fe(CN)₆] is potassium hexacyanidoferrate(II).
- Common ligand names: ammine (NH₃), aqua (H₂O), chlorido (Cl⁻), cyanido (CN⁻) and carbonyl (CO).
  - Nitro/nitrito tells whether nitrite binds through N or O, when known.
  - Example: [Co(NH₃)₅Cl]Cl₂ is pentaamminechloridocobalt(III) chloride.
- Coordination number counts donor atoms, not ligands: three bidentate en ligands give CN 6.
- **Structural isomers:** atoms or ligands connect in different ways.
  - **Hydrate:** [Cr(H₂O)₆]Cl₃ vs [Cr(H₂O)₅Cl]Cl₂·H₂O.
  - **Ionization:** [Co(NH₃)₅Br]SO₄ vs [Co(NH₃)₅SO₄]Br.
  - **Linkage:** NO₂ binds through N or O.
  - **Coordination:** ligands swap between a complex cation and complex anion.
- **Geometric isomers:** cis/trans square-planar [Pt(NH₃)₂Cl₂] and octahedral [Co(NH₃)₄Cl₂]⁺; fac/mer octahedral [MA₃B₃]. Tetrahedral [MA₂B₂] has no usual cis/trans pair.
- **Optical isomers:** Δ/Λ-[M(en)₃]ⁿ⁺ and cis-[M(en)₂Cl₂]⁺ can form mirror-image pairs.
  - In the ideal case, the trans form is achiral (not different from its mirror image).
  - Draw the structure and test its symmetry. A chelate is not always chiral.

![Square-planar cis/trans and octahedral fac/mer ligand-placement diagrams](images/p07_isomerism.svg)

![Octahedral cis/trans positions and delta/lambda optical helicity](images/p07_optical_cis_trans.svg)

*In the octahedral panel, cis chlorides occupy adjacent sites and trans chlorides opposite sites. For a tris-chelate, Δ/Λ denote opposite handed arrangements; the loop sketch is a helicity cue, not a crystallographic projection.*

## Valence bond theory (VBT)

- In this historical model, six-coordinate complexes use one of two hybridizations:
  - Inner-orbital: `d²sp³`.
  - Outer-orbital: `sp³d²`.
- In d⁴–d⁷ cases, strong-field ligands can cause electron pairing. Weak-field ligands tend to give high-spin complexes.
- Four-coordinate dsp² is the traditional square-planar model; sp³ is tetrahedral. The metal-by-metal assignments and unpaired-electron counts are consolidated in the final comparison table.
- These are traditional hybridisation labels. VBT does not independently predict ligand strength, spectra or the pairing-energy balance; see the syllabus-metal comparison table below.

## Crystal and ligand field concepts

- **Octahedral splitting:**
  - t₂g = dxy, dxz, dyz at −0.4Δₒ.
  - eg = dz², dx²−y² at +0.6Δₒ.
  - CFSE = (−0.4nₜ₂g + 0.6nₑg)Δₒ relative to the barycentre; include pairing energy separately.
- **d⁶ example:**
  - High-spin t₂g⁴eg²: CFSE −0.4Δₒ; four unpaired electrons.
  - Low-spin t₂g⁶: CFSE −2.4Δₒ; no unpaired electrons.
  - Spin state depends on Δₒ versus pairing cost.
- **Tetrahedral field:** `e` is lower (`−0.6Δₜ`); `t₂` is higher (`+0.4Δₜ`).
  - `Δₜ ≈ 4Δₒ/9` is only a rough comparison.
  - Most 3d tetrahedral complexes are high spin.
- **Square-planar field:** `dₓ²₋ᵧ²` is usually the highest orbital. The full order depends on the metal, ligands and distortion.
- The splitting `Δ` depends on the metal, oxidation state, ligand and geometry.
  - A common weak-to-strong ligand order begins `I⁻ < Br⁻ < Cl⁻ < F⁻` and ends with strong-field `CN⁻/CO`.
  - π donors often reduce `Δₒ`; π acceptors can increase it.
  - The exact order depends on the complex.
- **Jahn–Teller effect:** a ground state with equal-energy orbitals can distort if that lowers its energy.
  - Strong examples include octahedral d⁹ Cu(II), high-spin d⁴ and low-spin d⁷.
  - d⁹ often elongates along the axis, but the exact structure can vary.
- **Thermodynamics and limits:**
  - CFSE contributes to hydration, lattice and complex-formation trends alongside size, bonding and entropy.
  - Total `ΔG = ΔH − TΔS`.
  - Point-charge CFT omits covalency/overlap; adjusted CFT adds empirical covalency corrections.
  - Qualitative MO theory makes matching ligand/metal orbital overlap explicit.
- In the octahedral σ-only MO picture, symmetry-adapted ligand combinations (SALCs) mix with metal orbitals of matching symmetry.
  - Ligand SALCs with `a₁g`, `eᵍ` and `t₁ᵤ` symmetry mix with metal `s`, `d` and `p` orbitals.
  - Metal-rich `eᵍ*` is antibonding; `t₂g` is about nonbonding in this model.
  - π bonding can change this order. See the octahedral, tetrahedral and square-planar MO sections below.

## Metal–carbon compounds and carbonyls

- **Metal–carbon bond classes:** ionic/polar, σ, π and multicentre bonding. More than one description can apply.
  - Methyllithium can form clusters such as `Li₄C₄` tetramers.
  - Zeise's salt, `K[PtCl₃(η²-C₂H₄)]·H₂O`, binds ethene side-on.
  - Ferrocene is `Fe(η⁵-C₅H₅)₂`, with Fe between two Cp rings.
- **Synergic CO bonding:** two electron transfers reinforce each other.
  - CO donates a lone pair from C to the metal.
  - The metal sends dπ electron density back into CO's π* orbital.
  - Back-donation weakens C–O, strengthens M–C and usually lowers `ν(CO)`.
  - The frequency also depends on charge, shape and other ligands.
- **Effective atomic number (EAN):** Z − oxidation state + ligand-donated electrons.
  - Ni(CO)₄: 28 + 4×2 = 36.
  - Fe(CO)₅: 26 + 5×2 = 36.
  - Both also satisfy the 18-electron count. This rule is useful but not universal.

![Schematic structures of tetrameric methyllithium, Zeise's salt and ferrocene](images/p07_named_metal_carbon_structures.svg)

*Topology sketches, not coordinate structures: the Li₄C₄ cubane alternates Li and CH₃-bearing C vertices; ethene is η²-bound to Pt; each Cp ring binds Fe through all five carbons.*

## Local sources and further work

- Landskron, [structures and isomers](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/06_5_Coordination_Chemistry_I_-_Structures_and_Isomers.md>) and [bonding](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/08_7_Coordination_Chemistry_III_-_Bonding.md>).
- e-PG Pathshala, [Crystal Field Theory](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/01_M-01._Crystal_Field_Theory.pdf>) and [square-planar MO theory](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/07_M-07._Molecular_Orbital_Theory(Square-Planar_Complexes).pdf>);
  - [metal carbonyl 18-electron rule](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/03_M-03._Structure_of_metal_carbonyls___The_18-_Electron_rule.pdf>).
- Shapes of the five d orbitals, extracted from e-PG Pathshala's Crystal Field Theory module, PDF p. 4: ![Shapes and orientations of the five d orbitals](images/p07_cft_p04.png). The illustration shows orbital shapes, not their energy splitting.

## Crystal-field calculations from first principles

![Octahedral and tetrahedral d-orbital splitting](images/p07_cft_split.svg)

- An octahedron places ligands along ±x, ±y, ±z.
- The `dz²` and `dx²−y²` orbitals point toward ligands and have greater electrostatic repulsion than `dxy`, `dxz`, `dyz`, which point between axes.
- Conservation of the weighted barycenter gives `3(−0.4Δo) + 2(+0.6Δo) = 0`.
- CFSE relative to the unsplit field is `−0.4 nt2g Δo + 0.6 neg Δo`; consider paired electrons separately when comparing states.
- [e-PG module 2, PDF pp. 3–8](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/02_M-02._Crystal_Field_Theory-II.pdf>).

| Octahedral d count | High-spin occupancy | CFSE in Δo | Low-spin occupancy, where distinct | CFSE in Δo |
|---|---|---:|---|---:|
| d¹ | t2g¹ | −0.4 | — | — |
| d² | t2g² | −0.8 | — | — |
| d³ | t2g³ | −1.2 | — | — |
| d⁴ | t2g³ eg¹ | −0.6 | t2g⁴ | −1.6 |
| d⁵ | t2g³ eg² | 0 | t2g⁵ | −2.0 |
| d⁶ | t2g⁴ eg² | −0.4 | t2g⁶ | −2.4 |
| d⁷ | t2g⁵ eg² | −0.8 | t2g⁶ eg¹ | −1.8 |
| d⁸ | t2g⁶ eg² | −1.2 | — | — |
| d⁹ | t2g⁶ eg³ | −0.6 | — | — |
| d¹⁰ | t2g⁶ eg⁴ | 0 | — | — |

- For d⁴, the high-spin state has no paired d electrons and the low-spin state has one.
- For d⁴, `E(LS) − E(HS) = P − Δo`; low spin wins when Δo exceeds the effective pairing cost P.
- For d⁶, high spin has one pair and low spin three: `E(LS) − E(HS) = 2P − 2Δo` in this simple model.
- Real pairing energies and covalency require more detailed treatment.
- At `Δo = 20,000 cm⁻¹`, low-spin d⁶ CFSE is `−48,000 cm⁻¹` relative to the barycenter **before** pairing costs; this is not the total complex-formation energy.

- In ideal Td fields, four ligands approach between axes, and e is lower than t2: `E(e)=−0.6Δt`, `E(t2)=+0.4Δt`.
- The simple point-charge approximation predicts Δt ≈ 4Δo/9 for comparable metal–ligand systems, not an exact conversion for arbitrary different complexes.
- For tetrahedral high-spin d⁷, e⁴t2³ gives `4(−0.6) + 3(+0.4) = −1.2Δt` and three unpaired electrons.
- [e-PG module 3, PDF pp. 3–7](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/03_M-03._Crystal_Field_Theory-III.pdf>).

- Crystal-field stabilization contributes to trends in lattice enthalpy, hydration and radii across 3d ions, but size, nuclear charge, solvation structure, covalent bonding and spin state also influence them.
- Compare experimental data with an appropriate hypothetical baseline; absolute enthalpy is not just CFSE.
- A Jahn–Teller active octahedral d⁹ ion has an unevenly occupied eg set.
- Axial elongation decreases repulsion of orbitals with z character relative to the undistorted case, and the final splitting depends on the distortion.
- Not every distortion is uniquely explained by Jahn–Teller coupling.

## σ-only MO construction

![Qualitative octahedral and tetrahedral sigma MO levels, square-planar d8 filling, and Jahn–Teller splitting in elongated d9](images/p07_orbital_models.svg)

*Read as qualitative ordering/counting sketches: exact energies depend on ligand energies, π donation/acceptance and geometry. The square-planar d8 order is a common example, not a universal sequence.*

1. Fix geometry and choose one ligand donor orbital on each ligand, directed toward the metal.
2. Form symmetry-adapted ligand combinations (SALCs). They interact with metal orbitals of the same symmetry and suitable energy; mismatch in symmetry gives no direct interaction.
3. Each significant two-orbital interaction gives a bonding and an antibonding combination. Fill molecular orbitals with the **total valence electrons**, not merely the metal d count.
4. Then add ligand π donor/acceptor effects if present. Orbital diagrams are qualitative; exact energy order is not universal.

### Octahedral ML6 (Oh)

- The six σ-donor SALCs transform as `a1g + eg + t1u` (1+2+3 = 6).
- Metal s is a1g, metal p is t1u, and the metal d set divides into eg and t2g.
- Consequently, ligand a1g, t1u and eg combinations can mix with the corresponding metal s, p and eg orbitals.
- The metal t2g set has no matching ligand **σ** SALC and is about nonbonding in the σ-only picture.
- The metal-rich eg* orbitals point at ligands and are antibonding.
- Thus the splitting of metal-rich t2g and eg* resembles the CFT separation Δo, though the models have different physical assumptions.
- [e-PG module 5, PDF pp. 6–10](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/05_M-05._Molecular_Orbital_Theory.pdf>).

- For an octahedral d⁶ complex of six two-electron σ donors, first fill the ligand–metal bonding combinations with 12 electrons, then place the six metal d-derived electrons in the metal-rich levels.
- A sufficiently strong field gives `t2g⁶ eg*⁰` with no unpaired electrons; a weaker field gives `t2g⁴ eg*²` with four unpaired electrons.
- Treat these as electron-counting models, not proof that every MO is located entirely on one atom.

### π effects and spectrochemical trends

- Do not confuse these two series:
  - The **spectrochemical series** orders ligands by their effect on orbital splitting.
  - The **Irving–Williams series** compares complex stability for first-row M²⁺ ions with similar ligands: `Mn²⁺ < Fe²⁺ < Co²⁺ < Ni²⁺ < Cu²⁺ > Zn²⁺`. [Irving and Williams](https://www.nature.com/articles/162746a0)

- Ligand π-donor orbitals of appropriate t2g symmetry can mix with metal t2g.
- Filled π-donor orbitals often push metal-rich `t2g` upward and reduce Δo; halides are typical π donors.
- Empty ligand π* acceptor orbitals can receive electron density from metal `t2g`, lower the occupied metal-rich level and increase Δo; CO is a strong π acceptor.
- These are common qualitative trends rather than exact predictions independent of oxidation state or geometry.
- Metal-to-CO back-donation fills a C–O antibonding orbital, weakening C–O and often lowering ν(CO); compare like complexes and account for terminal versus bridging CO.
- [e-PG module 6, π bonding sections](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/06_M-06._Molecular_Orbital_Theory-II.pdf>).

### Tetrahedral ML4 (Td) and square planar ML4 (D4h)

- In Td, the four σ donor SALCs are `a1 + t2`.
- Metal s has a1 symmetry, metal p has t2 symmetry, and metal d orbitals split into e and t2.
- In a σ-only model, the `e` set has no ligand σ partner and is about nonbonding; metal-rich `t2*` is antibonding.
- This accounts for the lower e / higher t2 pattern without confusing the ligand SALC `t2` with a single atomic p or d orbital.
- [e-PG module 8, PDF pp. 5–8](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/08_M-08._Molecular_Orbital_Theory(Tetrahedral_Complexes).pdf>).

- For ideal square planar D4h, four ligand σ combinations transform as `a1g + b1g + eu`.
- Metal s and dz² have a1g symmetry, dx²−y² has b1g symmetry, and px/py have eu symmetry.
- Strong in-plane overlap often places metal-rich dx²−y² antibonding highest.
- dxy, dxz and dyz have no matching σ SALC of these four in-plane donors, although π interactions and other orbitals alter the detailed order.
- Square-planar d⁸ `[Ni(CN)₄]²⁻` can have the highest `dx²−y²` orbital empty and be diamagnetic; tetrahedral `[NiCl₄]²⁻` has two unpaired electrons.
- Geometry depends on the entire ligand/metal environment.
- [e-PG module 7, PDF pp. 5–11](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/07_M-07._Molecular_Orbital_Theory(Square-Planar_Complexes).pdf>).

## Worked structures and stereochemistry

| Entity | Charge/geometry | Distinct possibilities |
|---|---|---|
| [Pt(NH3)2Cl2] | Pt(II), square planar | cis: Cl adjacent; trans: Cl opposite. They have the same formula but different geometric arrangements. |
| [Co(NH3)4Cl2]+ | Co(III), octahedral | cis and trans, depending on the angle between Co–Cl bonds. |
| [Co(NH3)3Cl3] | Co(III), octahedral | fac: three identical ligands on one face (all mutually cis); mer: on a meridian with one trans pair. |
| [Co(en)3]3+ | Co(III), octahedral | Δ and Λ non-superposable mirror images. |
| [Co(en)2Cl2]+ | Co(III), octahedral | cis has Δ/Λ optical pair; trans is achiral in idealized geometry. |
| Tetrahedral [MABCD] | four different monodentates | Mirror-image forms can be chiral; tetrahedral [MA2B2] has no cis/trans pair. |

- In `[Co(en)₂Cl₂]Cl`, en is neutral and the coordinated chlorides total −2; because the complex cation is +1, Co is +3.
- Its name is dichloridobis(ethane-1,2-diamine)cobalt(III) chloride.
- The final chloride is outside the bracket and is a counterion.
- `[Co(NH₃)₅Br]SO₄` and `[Co(NH₃)₅SO₄]Br` illustrate ionization isomerism; `[Co(NH₃)₅(NO₂)]²⁺` and its O-bound nitrito counterpart illustrate linkage isomerism.
- Complex-ion charge and mode of attachment should be specified to avoid confusing these categories.

- **Source:** Landskron's local [coordination structures and isomers, sections 5.1–5.6](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/06_5_Coordination_Chemistry_I_-_Structures_and_Isomers.md>) and [bonding, section 7.1](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/08_7_Coordination_Chemistry_III_-_Bonding.md>).


## Classes of metal–carbon interaction

- Organometallic compounds contain a metal–carbon bond.
- **Bonding descriptions:**
  - Highly polar or mostly ionic descriptions suit some s-block compounds.
  - Simple σ-bond descriptions suit many metal alkyls.
  - Metal–alkene and metal–arene interactions involve π systems.
  - Electron-deficient aggregates can require multicenter descriptions.
- These are limiting descriptions, not mutually exclusive bins.
- **Hapticity and denticity:**
  - Hapticity `ηⁿ` counts *contiguous atoms* of a ligand coordinated to a metal.
  - Denticity counts donor atoms.
  - Do not confuse `η` with `κ` notation.

### Methyllithium

- The empirical formula is CH3Li.
- It is strongly polarized toward carbon and behaves as a methyl nucleophile/base, but describing it as separate, unassociated Li+ and CH3− ions conceals its aggregation.
- A common structure is the tetramer `(CH3Li)4`.
  - Li and C atoms alternate around a roughly cubic `Li4C4` core.
  - Each methyl carbon interacts with several Li atoms.
- Solvent, donor ligands and concentration influence aggregation; the tetramer is not a universal monomeric molecular formula for all solutions.
- Direct preparation from a methyl halide and lithium is represented overall by `CH3X + 2 Li → CH3Li + LiX`; actual aggregation, solvent coordination and residual lithium salts depend on the preparation.
- [Local methyllithium reference, preparation and structure](../../raw_data/01_inorganic_chemistry/specialized_topics/Methyllithium.md).

### Zeise's salt and alkene bonding

- Zeise's salt is `K[PtCl3(η²-C2H4)]·H2O`: the complex ion has a nearly square-planar Pt environment, three chloride ligands and ethene bound side-on through both carbon atoms.
- Ethene is a neutral L-type two-electron donor in ionic electron counting.
- Formal Pt oxidation state: `x + 3(−1) + 0 = −1`, so x = +2 and Pt(II) is d⁸.
- Electron count: `d⁸ + 3×2e(Cl−) + 2e(ethene) = 16e`.
- A 16-electron count is common for stable square-planar d⁸ complexes, so failure to reach 18 is not automatically instability.

- The Dewar–Chatt–Duncanson picture has alkene π donation into a suitable empty metal orbital and metal dπ back-donation into alkene π*.
- The latter generally weakens and lengthens the C=C bond and makes the carbons more pyramidal, although measured changes depend on the complex.
- The metal–alkene linkage has both donor and back-donor components.
- The local source describes synthesis from tetrachloridoplatinate(II) and ethene with a suitable catalyst and the structure: [Zeise's salt, preparation and structure sections](<../../raw_data/01_inorganic_chemistry/specialized_topics/Zeise's_salt.md>).

### Ferrocene

- Ferrocene is `Fe(η⁵-C5H5)2`.
- Each cyclopentadienyl ligand binds through five contiguous ring carbons; the rings sandwich the Fe center.
- In the ionic model each Cp is C5H5−, so Fe is formally +2, d⁶.
- Each Cp− is a 6-electron donor: `d⁶ + 6 + 6 = 18e`.
- This consistent count and observed diamagnetism support the low-spin description, but electron-count rules do not prove the whole bonding model.
- Staggered `D5d` and eclipsed `D5h` limiting conformations are both relevant; solid phase and temperature affect the observed conformation.
- One preparation is summarized as reaction of an alkali cyclopentadienide with `FeCl₂`; simplified stoichiometry is `2 NaC5H5 + FeCl2 → Fe(C5H5)2 + 2 NaCl`.
- See [ferrocene, structure/bonding and synthesis sections](../../raw_data/01_inorganic_chemistry/specialized_topics/Ferrocene.md).

## Thermodynamic consequences and adjusted CFT

- Replacing a ligand changes several energy contributions:
  - Metal–ligand bond enthalpy.
  - Desolvation and hydration.
  - Entropy and ligand-field stabilization.
- Complex formation is favored when `ΔG = ΔH − TΔS < 0`.
- CFT/CFSE is one contribution to stability, not the entire equilibrium constant.
- Hydration enthalpies across a transition-metal series show deviations from smooth electrostatic trends because d-electron configurations have different CFSE.
  - Lattice enthalpies similarly include electrostatic size/charge plus electronic and structural effects.
  - Use a stated comparison set and do not attribute an entire measured enthalpy to CFSE.
- **Simple CFT:** represents ligands as point charges (or dipoles); it cannot explain covalency, nephelauxetic reduction in interelectronic repulsion, detailed intensities or σ/π bonding.
- **Adjusted CFT (ACFT):** adds empirical covalency corrections (e.g. nephelauxetic and charge-transfer considerations) to improve interpretation while keeping crystal-field energy diagrams.
  - It is a bridge model, not a unique modern Hamiltonian.
- Evidence for orbital overlap includes metal–ligand orbital mixing in MO descriptions, ligand-to-metal/metal-to-ligand charge-transfer bands, changes in CO bond order/frequency on back-bonding, and reduced Racah B in covalent complexes.
  - No single observation alone supplies a universal covalency percentage.

- **Wavelength-to-field example:** `ν̃(cm⁻¹)=10⁷/λ(nm)` and `ΔE=hc/λ`.
- A band at `500 nm` corresponds to `20,000 cm⁻¹`, `2.48 eV` per photon or about `239 kJ mol⁻¹`.
- **Using the example band:**
  - For an ideal octahedral d¹ ion with one assigned `²T₂g→²Eᵍ` band, `Δo≈20,000 cm⁻¹`.
  - For d²/d⁸ or overlapping bands, use the appropriate term or Tanabe–Sugano diagram. Do not equate any peak automatically with `Δo`.

### VBT mapping across the syllabus metals

- VBT labels are a traditional hybridization model, not experimentally unique orbitals.
- Magnetic counts assume the stated ligand-field/spin assignment.
- For CN 6, strong-field ligands can favor inner-orbital pairing in d⁴–d⁷ cases; weak-field ligands usually keep high spin.
- d³ already has two available 3d orbitals.
- Do not infer a unique geometry from formula alone.

| Metal | CN 4 example | CN 6 example |
|---|---|---|
| Cr | [CrCl₄]⁻ in solid [PCl₄][CrCl₄]: Cr(III), d³, tetrahedral sp³, 3 unpaired | [Cr(H₂O)₆]³⁺: d³, inner d²sp³, 3 unpaired |
| Fe | [FeCl₄]⁻: Fe(III), d⁵, tetrahedral sp³, 5 unpaired | [Fe(CN)₆]⁴⁻ inner d²sp³, 0; [FeF₆]⁴⁻ outer sp³d², 4 |
| Co | [CoCl₄]²⁻: Co(II), d⁷, tetrahedral sp³, 3 unpaired | [Co(NH₃)₆]³⁺ inner d²sp³, 0; [CoF₆]³⁻ outer sp³d², 4 (idealized) |
| Ni | [Ni(CN)₄]²⁻ square-planar dsp², 0; [NiCl₄]²⁻ tetrahedral sp³, 2 | [Ni(H₂O)₆]²⁺: d⁸, outer sp³d², 2 |
| Cu | [Cu(NH₃)₄]²⁺: square-planar `dsp²`, 1 unpaired (traditional VBT); [CuCl₄]²⁻: distorted tetrahedral `sp³`, 1 unpaired | [Cu(H₂O)₆]²⁺: d⁹, outer-orbital `sp³d²`, 1 unpaired; elongated Jahn–Teller model |

- **Four-coordinate ligand/metal comparison:** for the *same* Ni(II) d⁸ center, weak-field `Cl⁻` gives tetrahedral `[NiCl₄]²⁻` with two unpaired electrons, while strong-field `CN⁻` gives square-planar `[Ni(CN)₄]²⁻` with all paired.
- Geometry depends on both ligand field and metal electron count, not on CN=4 alone.

- `[CrCl₄]⁻` is a rare solid-state four-coordinate Cr(III) example; do not generalize it to ordinary aqueous Cr³⁺, which usually has CN 6.
- CrO₄²⁻ remains a tetrahedral d⁰ oxyanion, not a conventional metal–ligand VBT example.
- For Cu(II), state the Jahn–Teller distortion; a perfect octahedron is an approximation.

- VBT for Cr/Fe/Co/Ni/Cu at CN 4/6 and its limitations: “Valence bond theory” and “VBT mapping across the syllabus metals.”
- Nomenclature and structural/geometric/optical isomerism: “Nomenclature and isomerism,” the geometric-isomer figure and “Worked structures and stereochemistry.”
- Metal–carbon classes, methyllithium, Zeise's salt, ferrocene, EAN and synergic CO bonding: “Metal–carbon compounds and carbonyls” and the named-structure subsections.
- CFT/ACFT, splitting, Jahn–Teller, thermodynamic effects, overlap evidence and qualitative Oh/Td/square-planar MO: “Crystal and ligand field concepts,” “Crystal-field calculations from first principles” and “σ-only MO construction.”

### Previous-paper practice

- The indexed 26018 paper includes octahedral isomerism (Q8), absorption shift/crystal-field splitting (Q37), four-coordinate geometries (Q38), spin crossover (Q53) and factors for large Δo (Q68).
  - Revisit the examples and selection rules above; the paper is a different post code and its highlighted choices are not an authenticated key.
  - See the [question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md).

- **References:** Landskron, coordination chemistry §§5–8;
- e-PG Pathshala P07 Inorganic II, modules 1–8;
- P11 Inorganic III, metal carbonyls and organometallic structures;
- [House, *Inorganic Chemistry*, §16.5, p. 594](https://bpchalihacollege.org.in/upload/dpt_book/1710416639.pdf), for solid tetrahedral `[CrCl₄]⁻`.
- See source links in each section and the [chapter source outline](../../inorganic_outline/07_coordination_chemistry.md).
