# 07. Coordination chemistry

**Focus:** valence bond theory (VBT), crystal field theory (CFT), qualitative molecular orbital (MO) theory, nomenclature, isomerism and named metal–carbon structures.

## Nomenclature and isomerism

- Naming: cation before anion; within complex, ligands alphabetically (ignore di-, tri-, etc.) → metal → oxidation state. Anionic complex: metal ends in **-ate**.
  - K₄[Fe(CN)₆]: potassium hexacyanidoferrate(II).
- Common ligand names: ammine (NH₃), aqua (H₂O), chlorido (Cl⁻), cyanido (CN⁻) and carbonyl (CO).
  - Nitro/nitrito: nitrite binds through N/O, respectively, when known.
  - Example: [Co(NH₃)₅Cl]Cl₂ is pentaamminechloridocobalt(III) chloride.
- Coordination number (CN) is the number of donor atoms bound to the metal. For example, three bidentate ethylenediamine (`en`) ligands give CN 6.
- **Structural isomers:** different atom/ligand connectivity.
  - **Hydrate:** [Cr(H₂O)₆]Cl₃ vs [Cr(H₂O)₅Cl]Cl₂·H₂O.
  - **Ionization:** [Co(NH₃)₅Br]SO₄ vs [Co(NH₃)₅SO₄]Br.
  - **Linkage:** NO₂ binds through N or O.
  - **Coordination:** ligands swap between a complex cation and complex anion.
- **Geometric isomers:** cis/trans square-planar [Pt(NH₃)₂Cl₂] and octahedral [Co(NH₃)₄Cl₂]⁺; fac/mer octahedral [MA₃B₃]. Tetrahedral [MA₂B₂] has no usual cis/trans pair.
- **Optical isomers:** Δ/Λ-[M(en)₃]ⁿ⁺ and cis-[M(en)₂Cl₂]⁺ can form mirror-image pairs; ideal trans form achiral. Draw structure and check symmetry: a chelate is not always chiral.

![Square-planar cis/trans and octahedral fac/mer ligand-placement diagrams](images/p07_isomerism.svg)

![Octahedral cis/trans positions and delta/lambda optical helicity](images/p07_optical_cis_trans.svg)

*In the octahedral panel, cis chlorides occupy adjacent sites and trans chlorides opposite sites. For a tris-chelate, Δ/Λ denote opposite handed arrangements; the loop sketch is a helicity cue, not a crystallographic projection.*

## Valence bond theory (VBT)

- Historical six-coordinate models: inner-orbital `d²sp³`; outer-orbital `sp³d²`.
- d⁴–d⁷: strong-field ligands can pair electrons; weak-field ligands tend to give high spin.
- Four-coordinate traditional models: `dsp²` square planar; `sp³` tetrahedral. Metal assignments / unpaired counts: table below.
- VBT does not independently predict ligand strength, spectra or pairing-energy balance.

## Crystal and ligand field concepts

- Crystal field theory describes how the ligand environment splits metal d orbitals into groups of different energies.
- **Octahedral splitting:**
  - t₂g = dxy, dxz, dyz at −0.4Δₒ.
  - eg = dz², dx²−y² at +0.6Δₒ.
  - Crystal field stabilisation energy (CFSE): $\mathrm{CFSE}=(-0.4n_{t_{2g}}+0.6n_{e_g})\Delta_o$ relative to the average unsplit energy (barycentre); pairing energy is counted separately.
- **d⁶ example:**
  - High-spin t₂g⁴eg²: CFSE −0.4Δₒ; four unpaired electrons.
  - Low-spin t₂g⁶: CFSE −2.4Δₒ; no unpaired electrons.
  - Spin state depends on Δₒ versus pairing cost.
- **Tetrahedral field:** `e` is lower (`−0.6Δₜ`); `t₂` is higher (`+0.4Δₜ`).
  - `Δₜ ≈ 4Δₒ/9` is only a rough comparison.
  - Most 3d tetrahedral complexes are high spin.
- **Square planar:** `dₓ²₋ᵧ²` usually highest; full order depends on metal, ligands, distortion.
- Splitting `Δ` depends on metal, oxidation state, ligand, geometry.
  - A common weak-to-strong ligand order begins `I⁻ < Br⁻ < Cl⁻ < F⁻` and ends with strong-field `CN⁻/CO`.
  - π donors often reduce `Δₒ`; π acceptors can increase it.
  - The exact order depends on the complex.
- **Jahn–Teller effect:** ground-state orbital degeneracy can cause an energy-lowering distortion.
  - Strong examples: octahedral d⁹ Cu(II), high-spin d⁴, low-spin d⁷. d⁹ often elongates axially; exact structure varies.
- **Thermodynamics and limits:**
  - CFSE contributes to hydration, lattice and complex-formation trends alongside size, bonding and entropy; $\Delta G=\Delta H-T\Delta S$.
  - Point-charge CFT omits covalency/overlap; adjusted CFT adds empirical covalency corrections; qualitative MO explicitly includes matching ligand/metal orbital overlap.
- In an octahedral σ-only MO model, symmetry-adapted linear combinations (SALCs) of ligand orbitals (`a₁g`, `eᵍ`, `t₁ᵤ`) mix with matching metal `s`, `d`, `p` orbitals. Metal-rich `eᵍ*` is antibonding and `t₂g` approximately nonbonding; π bonding can alter the order.

## Metal–carbon compounds and carbonyls

- **Metal–carbon bonding:** ionic/polar, σ, π, multicentre; descriptions may overlap.
  - Methyllithium: `Li₄C₄` tetramer clusters; Zeise's salt `K[PtCl₃(η²-C₂H₄)]·H₂O`: side-on ethene; ferrocene `Fe(η⁵-C₅H₅)₂`: Fe between Cp rings.
- **Synergic CO bonding:** CO donates a carbon lone pair to the metal; the metal also donates dπ electron density back into CO's antibonding π* orbital. Back-donation weakens C–O and strengthens M–C, usually lowering the C–O stretching frequency `ν(CO)`. Charge, geometry and other ligands also affect the frequency.
- Effective atomic number (EAN): $\mathrm{EAN}=Z-\text{oxidation state}+\text{ligand-donated electrons}$, where $Z$ is the metal's atomic number.
  - Ni(CO)₄: 28 + 4×2 = 36.
  - Fe(CO)₅: 26 + 5×2 = 36.
  - Both also satisfy the 18-electron count. This rule is useful but not universal.

![Schematic structures of tetrameric methyllithium, Zeise's salt and ferrocene](images/p07_named_metal_carbon_structures.svg)

*Topology sketches, not coordinate structures: the Li₄C₄ cubane alternates Li and CH₃-bearing C vertices; ethene is η²-bound to Pt; each Cp ring binds Fe through all five carbons.*

## Crystal-field calculations from first principles

![Octahedral and tetrahedral d-orbital splitting](images/p07_cft_split.svg)

- Octahedral ligands: ±x, ±y, ±z. `dz²`, `dx²−y²` point toward ligands → greater electrostatic repulsion than between-axis `dxy`, `dxz`, `dyz`.
- Barycentre: $3(-0.4\Delta_o)+2(+0.6\Delta_o)=0$.
- CFSE relative to unsplit field: $(-0.4n_{t_{2g}}+0.6n_{e_g})\Delta_o$; pairing costs separate.
- .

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

- For octahedral d⁴, the high-spin (HS) configuration has 0 electron pairs and the low-spin (LS) configuration has 1. $E(LS)-E(HS)=P-\Delta_o$, so LS is favoured when $\Delta_o>P$.
- d⁶: HS 1 pair, LS 3; $E(LS)-E(HS)=2P-2\Delta_o$ (simple model). Real pairing energies/covalency need fuller treatment.
- $\Delta_o=20{,}000\ \mathrm{cm^{-1}}$: LS d⁶ CFSE $=-48{,}000\ \mathrm{cm^{-1}}$ relative to barycentre, before pairing costs; not total formation energy.

- Ideal T_d: 4 ligands between axes; e below t₂: $E(e)=-0.6\Delta_t$, $E(t_2)=+0.4\Delta_t$.
- Point-charge approximation: $\Delta_t\approx4\Delta_o/9$ for comparable metal–ligand systems; not exact for arbitrary complexes.
- Tetrahedral HS d⁷: e⁴t₂³ → CFSE $=[4(-0.6)+3(+0.4)]\Delta_t=-1.2\Delta_t$; 3 unpaired.
- .

- 3d-ion lattice enthalpy, hydration, radii: CFSE + size, nuclear charge, solvation, covalency, spin. Compare with suitable hypothetical baseline; absolute enthalpy ≠ CFSE alone.
- Jahn–Teller-active octahedral d⁹: uneven e_g occupancy; axial elongation reduces repulsion of z-character orbitals relative to undistorted case. Final splitting depends on distortion; not all distortions are uniquely Jahn–Teller.

## σ-only MO construction

![Qualitative octahedral and tetrahedral sigma MO levels, square-planar d8 filling, and Jahn–Teller splitting in elongated d9](images/p07_orbital_models.svg)

*Read as qualitative ordering/counting sketches: exact energies depend on ligand energies, π donation/acceptance and geometry. The square-planar d8 order is a common example, not a universal sequence.*

1. Fix geometry; choose one donor orbital per ligand directed toward metal.
2. Form SALCs; mix with metal orbitals of matching symmetry and suitable energy. Symmetry mismatch → no direct interaction.
3. Significant two-orbital interaction → bonding + antibonding combinations. Fill with **total valence electrons**, not metal d count alone.
4. Add ligand π donor/acceptor effects. Diagrams qualitative; exact order not universal.

### Octahedral ML6 (Oh)

- Six σ-donor SALCs: `a1g + eg + t1u` (1+2+3 = 6).
- Metal: s = a1g, p = t1u, d = eg + t2g. Matching ligand a1g/t1u/eg mix with s/p/eg.
- Metal t2g has no matching ligand **σ** SALC → approximately nonbonding; ligand-pointing metal-rich eg* antibonding.
- Metal-rich t2g–eg* splitting resembles CFT Δo; physical assumptions differ.
- .

- Octahedral d⁶ + six 2e σ donors: fill ligand–metal bonding combinations with 12e, then place six metal d-derived electrons in metal-rich levels.
- Strong field `t2g⁶ eg*⁰`: 0 unpaired; weak field `t2g⁴ eg*²`: 4 unpaired. Counting model; MOs need not lie entirely on one atom.

### π effects and spectrochemical trends

- **Spectrochemical series:** ligand order by orbital splitting.
- **Irving–Williams series:** first-row M²⁺ complex stability with similar ligands: `Mn²⁺ < Fe²⁺ < Co²⁺ < Ni²⁺ < Cu²⁺ > Zn²⁺`.

- Ligand π donors of t2g symmetry mix with metal t2g; filled π donor often raises metal-rich t2g → Δo ↓ (e.g. halides).
- Empty ligand π* acceptor receives metal t2g density → occupied metal-rich level ↓, Δo ↑ (e.g. CO).
- Qualitative trends depend on oxidation state and geometry. CO back-donation populates C–O antibonding → C–O weaker, ν(CO) often ↓; compare like complexes, including terminal/bridging CO.

### Tetrahedral ML4 (Td) and square planar ML4 (D4h)

- T_d: four σ SALCs `a1 + t2`; metal s = a1, p = t2, d = e + t2.
- σ-only: e has no ligand σ partner → approximately nonbonding; metal-rich t2* antibonding → lower e / higher t2. Ligand t2 SALC is not a single atomic p or d orbital.

- Ideal square-planar D₄h: ligand σ SALCs `a1g + b1g + eu`; metal s/dz² = a1g, dx²−y² = b1g, px/py = eu.
- Strong in-plane overlap often raises metal-rich antibonding dx²−y² highest. dxy/dxz/dyz lack matching σ SALC from four in-plane donors; π interactions / other orbitals alter detailed order.
- d⁸ `[Ni(CN)₄]²⁻`: square planar, highest dx²−y² can be empty, diamagnetic; `[NiCl₄]²⁻`: tetrahedral, 2 unpaired. Geometry depends on full ligand/metal environment.

## Worked structures and stereochemistry

| Entity | Charge/geometry | Distinct possibilities |
|---|---|---|
| [Pt(NH3)2Cl2] | Pt(II), square planar | cis: Cl adjacent; trans: Cl opposite. They have the same formula but different geometric arrangements. |
| [Co(NH3)4Cl2]+ | Co(III), octahedral | cis and trans, depending on the angle between Co–Cl bonds. |
| [Co(NH3)3Cl3] | Co(III), octahedral | fac: three identical ligands on one face (all mutually cis); mer: on a meridian with one trans pair. |
| [Co(en)3]3+ | Co(III), octahedral | Δ and Λ non-superposable mirror images. |
| [Co(en)2Cl2]+ | Co(III), octahedral | cis has Δ/Λ optical pair; trans is achiral in idealized geometry. |
| Tetrahedral [MABCD] | four different monodentates | Mirror-image forms can be chiral; tetrahedral [MA2B2] has no cis/trans pair. |

- `[Co(en)₂Cl₂]Cl`: neutral en, two coordinated Cl⁻, complex charge +1 → Co +3; outside Cl⁻ is counterion. Name: dichloridobis(ethane-1,2-diamine)cobalt(III) chloride.
- `[Co(NH₃)₅Br]SO₄` and `[Co(NH₃)₅SO₄]Br` illustrate ionization isomerism; `[Co(NH₃)₅(NO₂)]²⁺` and its O-bound nitrito counterpart illustrate linkage isomerism.
- State complex charge and attachment mode to distinguish categories.


## Classes of metal–carbon interaction

- Organometallic compounds: metal–carbon bond.
- **Bonding descriptions:**
  - Polar/mostly ionic: some s-block compounds; σ: many metal alkyls; π: metal–alkene / arene; multicentre: electron-deficient aggregates.
- Limiting descriptions; overlap possible.
- **Hapticity and denticity:**
  - Hapticity `ηⁿ`: contiguous ligand atoms coordinated to metal; denticity: donor-atom count. Distinguish `η` from `κ`.

### Methyllithium

- Empirical formula `CH₃Li`; strong polarisation toward C → methyl nucleophile/base; isolated Li⁺/CH₃⁻ picture omits aggregation.
- Common tetramer `(CH₃Li)₄`: alternating Li/C roughly cubic `Li₄C₄` core; each methyl C interacts with several Li.
- Solvent, donor ligands, concentration affect aggregation; tetramer is not universal in solution.
- Overall preparation: `CH3X + 2 Li → CH3Li + LiX`; aggregation, solvent coordination and residual Li salts depend on preparation.

### Zeise's salt and alkene bonding

- Zeise's salt `K[PtCl3(η²-C2H4)]·H2O`: nearly square-planar Pt, 3 Cl⁻, side-on ethene bound through both C atoms.
- Ethene: neutral L-type 2e donor. Pt state $x+3(-1)+0=-1\Rightarrow x=+2$ (d⁸).
- Ionic electron count: `d⁸ + 3×2e(Cl−) + 2e(ethene) = 16e`; common for stable square-planar d⁸, so <18e does not itself imply instability.

- Dewar–Chatt–Duncanson: alkene π → empty metal orbital; metal dπ → alkene π* back-donation. Back-donation generally weakens/lengthens C=C and makes carbons more pyramidal; measured changes depend on complex.

### Ferrocene

- `Fe(η⁵-C5H5)2`: Fe sandwiched by Cp rings; each Cp binds via 5 contiguous C.
- Ionic model: Cp⁻ = `C5H5−`, 6e donor; Fe(II), d⁶; `d⁶ + 6 + 6 = 18e`. Count + diamagnetism support low spin but do not prove entire bonding model.
- Staggered `D5d` / eclipsed `D5h` limits; solid phase and temperature affect observed conformation.
- Alkali cyclopentadienide + FeCl₂: `2 NaC5H5 + FeCl2 → Fe(C5H5)2 + 2 NaCl` (simplified).

## Thermodynamic consequences and adjusted CFT

- Ligand replacement changes metal–ligand bond enthalpy, desolvation/hydration, entropy and ligand-field stabilisation.
- Complex formation favoured when $\Delta G=\Delta H-T\Delta S<0$; CFSE is one stability contribution, not the entire equilibrium constant.
- Across transition metals, different d-electron CFSE causes deviations in hydration enthalpy from smooth electrostatic trends. Lattice enthalpy also includes size/charge, electronic and structural effects. Use a stated comparison set; measured enthalpy ≠ CFSE alone.
- **Simple CFT:** point-charge/dipole ligands; does not explain covalency, nephelauxetic reduction in interelectronic repulsion, detailed intensities or σ/π bonding.
- **Adjusted CFT:** empirical covalency corrections (e.g. nephelauxetic / charge-transfer considerations), retaining crystal-field diagrams; bridge model, not a unique modern Hamiltonian.
- Overlap evidence: MO metal–ligand mixing, ligand↔metal charge-transfer bands, CO bond order/frequency change on back-bonding, reduced Racah B in covalent complexes. No single observation gives a universal covalency percentage.

- **Wavelength conversion:** $\tilde\nu(\mathrm{cm^{-1}})=10^7/\lambda(\mathrm{nm})$, $\Delta E=hc/\lambda$.
- `500 nm` → `20,000 cm⁻¹` → `2.48 eV` per photon ≈ `239 kJ mol⁻¹`.
- **Using the example band:**
  - Ideal octahedral d¹, assigned `²T₂g→²Eᵍ` band: `Δo≈20,000 cm⁻¹`.
  - d²/d⁸ or overlapping bands: use appropriate term / Tanabe–Sugano diagram; not every peak equals `Δo`.

### VBT mapping across the syllabus metals

- VBT labels: traditional model, not experimentally unique orbitals. Magnetic counts assume stated ligand-field/spin assignment.
- CN 6, d⁴–d⁷: strong field can favour inner-orbital pairing; weak field usually high spin. d³ already has 2 available 3d orbitals.
- Formula alone does not determine unique geometry.

| Metal | CN 4 example | CN 6 example |
|---|---|---|
| Cr | [CrCl₄]⁻ in solid PCl₄: Cr(III), d³, tetrahedral sp³, 3 unpaired | [Cr(H₂O)₆]³⁺: d³, inner d²sp³, 3 unpaired |
| Fe | [FeCl₄]⁻: Fe(III), d⁵, tetrahedral sp³, 5 unpaired | [Fe(CN)₆]⁴⁻ inner d²sp³, 0; [FeF₆]⁴⁻ outer sp³d², 4 |
| Co | [CoCl₄]²⁻: Co(II), d⁷, tetrahedral sp³, 3 unpaired | [Co(NH₃)₆]³⁺ inner d²sp³, 0; [CoF₆]³⁻ outer sp³d², 4 (idealized) |
| Ni | [Ni(CN)₄]²⁻ square-planar dsp², 0; [NiCl₄]²⁻ tetrahedral sp³, 2 | [Ni(H₂O)₆]²⁺: d⁸, outer sp³d², 2 |
| Cu | [Cu(NH₃)₄]²⁺: square-planar `dsp²`, 1 unpaired (traditional VBT); [CuCl₄]²⁻: distorted tetrahedral `sp³`, 1 unpaired | [Cu(H₂O)₆]²⁺: d⁹, outer-orbital `sp³d²`, 1 unpaired; elongated Jahn–Teller model |

- **Same Ni(II) d⁸, CN 4:** weak-field `Cl⁻` → tetrahedral `[NiCl₄]²⁻`, 2 unpaired; strong-field `CN⁻` → square-planar `[Ni(CN)₄]²⁻`, all paired. Geometry depends on ligand field and metal count.

- `[CrCl₄]⁻` is a rare solid-state four-coordinate Cr(III) example; do not generalize it to ordinary aqueous Cr³⁺, which usually has CN 6.
- CrO₄²⁻ remains a tetrahedral d⁰ oxyanion, not a conventional metal–ligand VBT example.
- For Cu(II), state the Jahn–Teller distortion; a perfect octahedron is an approximation.

- VBT for Cr/Fe/Co/Ni/Cu at CN 4/6 and its limitations: “Valence bond theory” and “VBT mapping across the syllabus metals.”
- Nomenclature and structural/geometric/optical isomerism: “Nomenclature and isomerism,” the geometric-isomer figure and “Worked structures and stereochemistry.”
- Metal–carbon classes, methyllithium, Zeise's salt, ferrocene, EAN and synergic CO bonding: “Metal–carbon compounds and carbonyls” and the named-structure subsections.
- CFT/ACFT, splitting, Jahn–Teller, thermodynamic effects, overlap evidence and qualitative Oh/Td/square-planar MO: “Crystal and ligand field concepts,” “Crystal-field calculations from first principles” and “σ-only MO construction.”

### Previous-paper practice

- octahedral isomerism (Q8), absorption shift/crystal-field splitting (Q37), four-coordinate geometries (Q38), spin crossover (Q53) and factors for large Δo (Q68).


## Werner’s coordination model and uses

- Werner distinguished two kinds of valence:
  - **Primary valence:** oxidation state; ionizable and usually satisfied by anions.
  - **Secondary valence:** coordination number; directional and satisfied by ligands in a fixed geometry.
- The species inside brackets is the coordination sphere. Ions outside the brackets are counterions.
- Classic Co(III)/NH₃/Cl⁻ precipitation series with AgNO₃:

| Compound | Co primary / secondary valence | Cl⁻ outside sphere | AgCl precipitated per formula unit |
|---|---|---:|---:|
| [Co(NH₃)₆]Cl₃ | +3 / 6 | 3 | 3 mol |
| [Co(NH₃)₅Cl]Cl₂ | +3 / 6 | 2 | 2 mol |
| [Co(NH₃)₄Cl₂]Cl | +3 / 6 | 1 | 1 mol |
| [Co(NH₃)₃Cl₃] | +3 / 6 | 0 | 0 mol |

- AgCl precipitation supports fixed inner sphere / geometry; octahedral cis/trans `[Co(NH₃)₄Cl₂]⁺` supports directional secondary valence. Werner model alone does not describe modern orbital bonding.
- **Qualitative analysis:** complexes reveal or mask ions; e.g. deep-blue $[Cu(NH_3)_4]^{2+}$, blood-red Fe³⁺–thiocyanate, cyanide separation complexes; possible test interference.
- **Extraction:** cyanide leaching → soluble $[Au(CN)_2]^-$ → controlled reduction. Cyanide acutely toxic; industrial chemistry, not classroom preparation.

## Magnetochemistry beyond the spin-only rule

- **Diamagnetic:** all electrons paired; induced moment opposes applied field; $\chi_M<0$.
- **Paramagnetic:** ≥1 unpaired electron; moment tends to align with field; $\chi_M>0$.
- Curie law for non-interacting paramagnets: $\chi_M=C/T$; deviations/interactions may be modeled by Curie–Weiss $\chi_M=C/(T-\theta)$.
- Spin-only: $\mu_{so}=\sqrt{n(n+2)}$ BM, $n$ = unpaired electrons; best when ligand field quenches orbital angular momentum and spin–orbit effects are small.
- From measured molar susceptibility in cgs units:

$$\mu_{eff}(\mathrm{BM})=2.828\sqrt{\chi_M T}$$

  Here $\chi_M$ is in cm³ mol⁻¹ and $T$ is in K. Use the unit convention that matches the data in the question.

| d⁴ octahedral case | Occupancy | $n$ | $\mu_{so}$ |
|---|---|---:|---:|
| High spin | $t_{2g}^3e_g^1$ | 4 | √24 = 4.90 BM |
| Low spin | $t_{2g}^4$ | 2 | √8 = 2.83 BM |

- **Orbital contribution:** adds to spin moment; ligand-field splitting often quenches it, while spin–orbit coupling / nearby excited states can restore some.
- **Van Vleck paramagnetism:** field mixes nonmagnetic ground / excited states → temperature-independent contribution approximately $\propto\sum_{n>0}|\langle0|\hat\mu_z|n\rangle|^2/(E_n-E_0)$.
- Measured moment can differ from spin-only; check temperature dependence, geometry, orbital degeneracy before assigning oxidation/spin state.

**Susceptibility calculation:** if $\chi_M=1.00\times10^{-2}\;\mathrm{cm^3\,mol^{-1}}$ at $T=300\,\mathrm{K}$,

$$\mu_{eff}=2.828\sqrt{(1.00\times10^{-2})(300)}=4.90\;\mathrm{BM}$$

- $\sqrt{24}=4.90$ BM → 4 unpaired electrons (e.g. octahedral HS d⁴), assuming quenched orbital contribution and Curie behaviour.

## Nitrosyl, phosphine and cyanide metal–π bonding

| Ligand | Main donation | Back-bonding / diagnostic | Exam-safe caveat |
|---|---|---|---|
| CO | C lone-pair $\sigma$-donation | Metal $d_\pi\to\pi^*(CO)$ lowers $\nu(CO)$. | Frequency depends on charge, geometry and other ligands; compare like structures. |
| NO | N-end donation; linear and bent geometries differ strongly. | Metal-to-$\pi^*(NO)$ back-donation affects $\nu(NO)$; linear M–N–O often has substantial NO⁺ character, bent NO often more reduced. | Formal donor/electron count depends on convention and covalency; state the convention. |
| CN⁻ | C-end $\sigma$-donation. | $\pi$-acceptor back-bonding weakens C–N and shifts $\nu(CN)$. | Distinguish terminal M–C≡N from bridging M–CN–M; linkage changes spectra. |
| PR₃ | P lone-pair $\sigma$-donation; substituents tune donor strength. | Many phosphines can accept some $\pi$-density; they tune metal electron density and CO stretching frequencies in mixed carbonyls. | Donor and steric effects can oppose one another; do not infer a single trend without specifying ligand set. |

![Metal-to-ligand pi back-bonding and its bond-length and IR-frequency effects](images/inorg_metal_pi_bonding.svg)

- Strong-field CN⁻ / CO can stabilise low spin; π acceptors often stabilise low oxidation states; hard electronegative O/F donors often stabilise very high states.
- Ligand non-innocence can obscure formal oxidation state. Examples: Ni(CO)₄ Ni(0), [Co(CO)₄]⁻ Co(−I), MnO₄⁻ Mn(VII), OsO₄ Os(VIII); ligand stabilisation and covalency matter alongside metal electron count.
- Compare similar IR spectra: greater ligand $\pi^*$ back-donation usually weakens internal bond and lowers stretching frequency.
- Useful examples: low-spin $[Fe(CN)_6]^{4-}$ and $[Fe(CN)_6]^{3-}$; nitroprusside $[Fe(CN)_5NO]^{2-}$; and metal carbonyls such as Ni(CO)₄.

**Carbonyl examples**

| Class | Example | Structural / spectroscopy cue |
|---|---|---|
| Mononuclear | Ni(CO)₄, Fe(CO)₅ | Terminal CO ligands; tetrahedral Ni(CO)₄ and trigonal-bipyramidal Fe(CO)₅ are common 18-electron examples. |
| Polynuclear | Mn₂(CO)₁₀, Co₂(CO)₈, Fe₂(CO)₉ | Metal–metal bonding; some structures include bridging CO, whose stretching bands often occur below comparable terminal-CO bands. |
| Back-bonding comparison | CO-rich low-valent complexes | Greater metal→CO π* donation usually weakens C–O and lowers ν(CO); compare complexes with similar geometry/charge. |

## Host–guest recognition

- **Complementarity:** host prearrangement matches guest size, shape, charge, binding sites. Binding also depends on host/guest desolvation and competing guests.
- **Spherical cations:** crown O donors; cryptand encloses ion in 3D. 18-crown-6 often binds K⁺; solvent/competition affect selectivity.
- **Directional guests:** tetrahedral ammonium may fit inward-donor/acceptor receptors, including macrobicyclic/macrotricyclic hosts. Anion receptors often use inward H-bond donors + electrostatics.
- **Neutral inclusion:** cyclodextrin cavity hosts suitably sized hydrophobic guest → solubility changes/separation.
- **Mechanical bonds:** catenane = interlocked rings; rotaxane = ring on stoppered axle. Binding-site change can move ring.

## Bioinorganic snapshots

| Site | Metal / role | Structure–function cue |
|---|---|---|
| Hemoglobin | Fe in heme binds O₂ reversibly; transports oxygen in blood. | Protein environment tunes affinity; binding is not simply Fe oxidation to Fe(III). |
| Myoglobin | Fe–heme stores and helps deliver O₂ in muscle. | It has one binding site; its oxygen affinity differs from cooperative hemoglobin. |
| Chlorophyll | Mg in a tetrapyrrole-like macrocycle. | Absorbs visible light; Mg is coordinated by ring N donors. |
| Vitamin B₁₂ | Co in corrin macrocycle. | Organocobalt bonds participate in methyl transfer / rearrangement chemistry. |
| Nitrogenase | Fe–S and Fe–Mo cofactor systems (Mo-nitrogenase). | ATP-coupled electron transfer reduces $N_2$ to ammonia; oxygen-sensitive enzyme. |
| Carbonic anhydrase | The Zn²⁺ site activates bound water. | It speeds the change between CO₂ and HCO₃⁻; the metal site acts as a Lewis acid. |

- **Essential metals and dose:**
  - Cu, Fe, Zn, Co, Mo and others are essential in trace amounts but toxic in excess.
  - Metal identity, oxidation state and bioavailability matter.

## Advanced organometallic catalysis

- **Electron counting:** in the neutral/covalent method, common π ligands donate these numbers of electrons:
  - $\eta^2$ alkene/alkyne: 2e; $\eta^3$ allyl: 3e.
  - $\eta^4$ diene: 4e; $\eta^5$ cyclopentadienyl: 5e; $\eta^6$ arene: 6e.
- Hapticity $\eta^n$: number of adjacent ligand atoms bound to metal; use one electron-counting method throughout.
- **16/18e guide:** many stable low-oxidation-state complexes approach 18e; square-planar $d^8$ often 16e. Exceptions: early-metal $d^0$, clusters, radicals, noninnocent ligands.
- **Catalytic steps to recognize:**
  - Association/dissociation: ligand joins/leaves metal.
  - Oxidative addition / reductive elimination: bonds add to/leave metal; oxidation state changes.
  - Alkene/CO migratory insertion / deinsertion: coordinated alkene or CO enters/leaves metal–ligand bond.
  - β-H elimination: β-carbon H → metal, often forming alkene.
  - Chain transfer: growing polymer chain moves between active centres.
  - Fluxionality: rapid exchange of ligand positions/hapticity; e.g. trigonal-bipyramidal Berry pseudorotation.
- **Phase-transfer catalysis:** crown ether / quaternary-ammonium carrier moves ion pair into organic-substrate phase → nucleophilic substitution despite immiscible initial phases. Consider carrier recovery and solvent/salt waste.

| Process | Representative reaction / catalyst cue | Use and process cue |
|---|---|---|
| Homogeneous hydrogenation | $\mathrm{RCH{=}CH_2+H_2\to RCH_2CH_3}$; Wilkinson-type Rh(I) catalyst: H₂ oxidative addition, alkene coordination/insertion, then product-forming elimination. | Alkene reduction; ligand/substrate choice controls rate/selectivity; homogeneous Rh recovery is costly. |
| Ziegler–Natta polymerization | $\mathrm{n\,CH_2{=}CHCH_3\to[-CH_2-CH(CH_3)-]_n}$ with TiCl₄/Al-alkyl catalyst; repeated coordination–insertion grows the chain. | Polypropylene manufacture; catalyst residues, solvent recovery and heat removal matter. |
| Wacker oxidation | $\mathrm{CH_2{=}CH_2+\tfrac12O_2\to CH_3CHO}$; PdCl₂/CuCl₂ redox cycle in aqueous chloride. | Acetaldehyde production; chloride corrosion, metal recovery and effluent control. |
| Hydroformylation (oxo process) | $\mathrm{RCH{=}CH_2+CO+H_2\to RCH_2CH_2CHO}$ and branched $\mathrm{RCH(CH_3)CHO}$; Co or Rh carbonyl hydride. | Aldehydes are feedstocks; ligand controls linear/branched ratio; high-pressure toxic CO/H₂ need containment and catalyst recycle. |
| Monsanto carbonylation | $\mathrm{CH_3OH+CO\to CH_3COOH}$ using Rh–iodide catalysis. | Acetic acid production; iodide corrosion and Rh recovery are central process constraints. |

- **Clusters:** triangular $\mathrm{Fe_3(CO)_{12}}$, tetrahedral $\mathrm{Co_4(CO)_{12}}$, octahedral $\mathrm{Co_6(CO)_{16}}$, $\mathrm{Re_3Cl_9}$; metal–metal bonds and terminal/bridging CO exchange explain shapes and fluxional spectra.
- Chiral Rh/Ru: asymmetric alkene hydrogenation; Ni carbonyl/Pd: alkene/alkyne carbonylation. Ligands control rate, regioselectivity, enantioselectivity, metal recovery.
- Metal carbene $\mathrm{M{=}CR_2}$ vs carbyne $\mathrm{M{\equiv}CR}$: distinct bonding/reactivity. Fischer carbene C often electrophilic; Schrock C often nucleophilic. Alkene metathesis: major metal-carbene use.
- Homogeneous systems can improve selectivity but complicate catalyst separation; recover Rh/Pd/Co, control metal/iodide waste. Metal carbonyls and CO: serious inhalation hazards.


