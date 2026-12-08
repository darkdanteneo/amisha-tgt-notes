# 10. Ultraviolet–Visible Spectroscopy

**Exam map:**
- 185–800 nm absorption → electron promotion between molecular orbitals.
- Transition type/intensity; Beer–Lambert quantitation.
- Solvent/conjugation shifts, Woodward–Fieser estimates, aromatic/heterocyclic bands.
- Spectral structure/concentration determination.

## 1. Electronic transitions and spectral terms

- **Regions and photon energy:**
  - Near/quartz UV: 185–400 nm; visible: 400–800 nm.
  - Far UV <~185 nm: strong absorption by air/common solvents.
  - $\Delta E=h\nu=hc/\lambda$: shorter wavelength → larger energy gap.
- Born–Oppenheimer approximation: electronic motion is treated separately from slower nuclear motion, separating electronic, vibrational and rotational energy scales.
  - Electronic excitation ~ $10^{-15}$ s → nuclei nearly fixed during absorption: **vertical transition** on potential-energy diagram.
- **Franck–Condon principle:** band intensity depends on vibrational-wavefunction overlap $|\langle v'|v''\rangle|^2$. Solution: closely spaced vibronic lines merge into broad bands.
- Common transitions (approximate ranges; substitution/environment shift values):

| Transition | Relative energy / intensity | Common setting |
|---|---|---|
| $\sigma\to\sigma^*$ | Highest energy, usually <200 nm; allowed/intense | Saturated bonds |
| $n\to\sigma^*$ | High energy; moderate/weak | Alcohols, amines, halides |
| $\pi\to\pi^*$ | Lower energy; usually intense ($\epsilon\sim10^3$–$10^5$) | C=C, aromatic, conjugated systems |
| $n\to\pi^*$ | Lowest among common organic transitions; weak ($\epsilon\sim10$–$10^2$) | C=O, N=N, nitro groups |

- **Selection rules:**
  - Spin selection: $\Delta S=0$; multiplicity change forbidden/weak.
  - Laporte rule: centrosymmetric molecule favors $g\leftrightarrow u$.
  - Vibrational coupling can make forbidden transitions weakly visible.
- **Chromophore:** light-absorbing group; examples C=C, C=O, N=N, NO$_2$.
- **Auxochrome:** a group whose lone pairs alter conjugation and absorption intensity; examples OH, OR, NH$_2$, NR$_2$, SH and halogens.
- Conjugation often decreases the gap between the highest occupied molecular orbital (HOMO) and lowest unoccupied molecular orbital (LUMO).
- **Spectral changes:**
  - Bathochromic/red shift: $\lambda_{max}\uparrow$.
  - Hypsochromic/blue shift: $\lambda_{max}\downarrow$.
  - Hyperchromic: absorbance/intensity ↑.
  - Hypochromic: intensity ↓.

![Molecular orbital transitions and relative UV–Vis bands](images/10_mo_transitions.svg)

## 2. Beer–Lambert law

- Transmittance $T=I/I_0$, $\%T=100T$; absorbance $A=-\log_{10}T=\log_{10}(I_0/I)$.
- Thin layer $dx$: absorption ∝ concentration × incident intensity; $dI=-kcI\,dx$. Integrate $I_0\to I$ over path $b$:
  $$\ln(I_0/I)=kcb;\qquad A=\epsilon bc.$$
- **Units:** molar absorptivity $\epsilon$ in L mol$^{-1}$ cm$^{-1}$; concentration $c$ in mol L$^{-1}$; path $b$ in cm; $A$ is dimensionless.
- Fixed wavelength, independent species: $A_\lambda=b\sum_i\epsilon_{i,\lambda}c_i$.
- **Example:** $A=0.600$, $\epsilon=1.50\times10^4$ L mol$^{-1}$ cm$^{-1}$, $b=1.00$ cm gives $c=A/(\epsilon b)=4.00\times10^{-5}$ mol L$^{-1}$. If $T=10\%$, $A=-\log_{10}(0.10)=1.00$.
- **Deviations from Beer–Lambert behaviour:**
  - Chemical: association, dissociation, pH-dependent forms, complexation.
  - Concentration/physical: solute interactions, high-concentration refractive-index changes, scattering/turbidity.
  - Instrumental: polychromatic/stray light, detector/cuvette mismatch.
  - Use dilute range, blank/reference, fixed wavelength.

## 3. Solvent effects

- Solvent polarity changes ground/excited-state energies differently.
  - $n\to\pi^*$: polar protic solvent H-bonds/stabilizes ground-state lone pair more than excited state.
  - Gap increases → blue shift. Acetone: ~279 nm in hexane → 272 nm ethanol → 264.5 nm water.
- Many $\pi\to\pi^*$ transitions: excited $\pi^*$ more polarizable; polar solvent stabilizes it more.
  - Gap decreases → red shift. Mesityl oxide: ~230 nm isooctane → 237 nm ethanol → 243 nm water.
  - Solvent shifts help assign band type; specific H-bonding can alter trends.
- **Solvent cutoff:** approximate lower usable wavelengths:
  - Hexane 195 nm; ethanol 205 nm; water 190 nm.
  - CHCl$_3$ 245 nm; acetone 330 nm.
  - Near-cutoff absorption unreliable; polar solvents can blur vibrational fine structure.
- **Selection scenario (measurement at 240 nm):**
  - Hexane, ethanol, water: cutoffs below measurement wavelength.
  - CHCl$_3$ (245 nm), acetone (330 nm): absorb at 240 nm; unsuitable.
  - If analyte soluble: ethanol or water; blank with same solvent.
  - Recheck $\lambda_{max}$: solvent polarity may shift band.
  - Transparent solvent must dissolve sample without reacting.

![Solvent stabilization explains opposite nπ* and ππ* shifts](images/10_solvent_shifts.svg)

## 4. Carbonyls, conjugated dienes and polyenes

- Saturated aldehydes/ketones: weak $n\to\pi^*$ R-band ~270–300 nm ($\epsilon\sim10$–30); strong $\pi\to\pi^*$ usually <190 nm. Carbonyl lone pairs: weak R-band.
- When C=C is conjugated with C=O, orbital mixing narrows the transition energy gaps.
  - Intense $\pi\to\pi^*$ band: ~215–250 nm ($\epsilon\sim10^4$–$2\times10^4$).
  - Weak $n\to\pi^*$ band: ~310–350 nm ($\epsilon\sim50$–100).
  - More conjugation → generally red shift.
- **Conjugated hydrocarbon guide:**
  - Ethylene ~170 nm → 1,3-butadiene ~217 nm → 1,3,5-hexatriene ~258 nm → β-carotene ~455 nm.
  - Long polyenes: visible absorption → color; observed wavelengths complementary to absorbed light.
- Steric twisting reduces overlap of adjacent p orbitals and thus reduces conjugation.
  - Unsubstituted biphenyl: absorption near 249 nm ($\epsilon\sim18{,}000$).
  - Ortho substituents twist rings → often shorter-wavelength shift, lower intensity.
  - Approximate overlap effect: $\epsilon/\epsilon_0\approx\cos^2\theta$ (angle $\theta$ between rings).
- Stilbene isomers:
  - trans-Stilbene: more planar/conjugated ($\lambda_{max}\sim295$ nm, $\epsilon\sim27{,}000$).
  - cis-Stilbene: steric twisting ($\sim280$ nm, $\epsilon\sim10{,}500$).
  - Wavelength shift + intensity → geometry.

## 5. Woodward–Fieser estimates for conjugated systems

**Woodward–Fieser method:**
1. Identify longest *continuous* conjugated chromophore.
2. Select base value.
3. Count each substituent/ring residue and exocyclic bond once.
4. Add increments.
5. State solvent and structural convention.
6. Do not count isolated/cross-conjugated double bonds as continuous.

### Conjugated dienes and polyenes

| Diene feature | Add to base, nm |
|---|---:|
| Acyclic or heteroannular diene | Base 214 |
| Homoannular diene (both C=C in one ring) | Base 253 |
| Each additional conjugated C=C | +30 |
| Each alkyl substituent or ring residue | +5 |
| Each exocyclic C=C (per ring it is exocyclic to) | +5 |
| –OCOCH$_3$ / acetate | +0 |
| –OR | +6 |
| –SR | +30 |
| –Cl or –Br | +5 |
| –NR$_2$ | +60 |

- **Worked example:** 2,4-hexadiene is an acyclic diene with two alkyl substituents: $\lambda_{max}=214+2(5)=224$ nm (estimate; solvent/conformation cause deviations).
- **Worked triene:** acyclic conjugated triene with two alkyl substituents: $214+30+2(5)=254$ nm.
- Polyenes with >4 conjugated double bonds: Fieser–Kuhn.
  - One common form: $\lambda_{max}=114+5M+n(48.0-1.7n)-16.5R_{endo}-10R_{exo}$ nm.
  - $n$ = number of conjugated double bonds; $M$ = number of alkyl/ring substituents; $R$ terms = endocyclic/exocyclic ring terms.
  - Match definitions to table/source.

### $\alpha,\beta$-Unsaturated carbonyls (enones)

Number from carbonyl: carbonyl C–$\alpha$–$\beta$–$\gamma$–$\delta$.

| Feature | Course-table value (nm) |
|---|---:|
| Acyclic or six-membered cyclic enone | Base 215 |
| Five-membered cyclic enone | Base 202 |
| $\alpha,\beta$-Unsaturated aldehyde | Base 210 |
| $\alpha,\beta$-Unsaturated acid/ester | Base 197 |
| Alkyl/ring residue at $\alpha$ | +10 |
| Alkyl/ring residue at $\beta$ | +12 |
| Alkyl/ring residue at $\gamma$ or farther | +18 |
| Exocyclic C=C | +5 |
| Additional C=C extending conjugation | +30 |
| Homoannular diene component | +39 |

- **Position-sensitive auxochrome increments (nm):**
  - –OH: $\alpha$ +35, $\beta$ +30, $\delta$ +50.
  - –OR: $\alpha$ +35, $\beta$ +30, $\gamma$ +17, $\delta$ +31.
  - –OAc: $\alpha,\beta,\delta$ +6.
  - –Cl: $\alpha$ +15, $\beta$ +12; –Br: $\alpha$ +25, $\beta$ +30.
  - –NR$_2$: $\beta$ +95.
- Solvent correction relative to EtOH/MeOH = 0 nm: water −8; CHCl$_3$ +1; dioxane +5; diethyl ether +7; hexane/cyclohexane +11.
- **Fully counted enone—mesityl oxide**, CH$_3$CO–CH=C(CH$_3$)$_2$:
  - Chromophore: O=C–C$_\alpha$H=C$_\beta$(CH$_3$)$_2$; acyclic-enone base = 215 nm.
  - Two β-methyl residues: $2(12)=24$ nm.
  - No extra conjugated C=C, exocyclic bond or listed residue.
  - $\lambda_{max}=215+24=239$ nm in EtOH; hexane correction +11 gives about 250 nm.
  - Estimate; not exact measured value.
- Table conventions differ slightly among texts (notably aldehyde/acid bases); the values above follow the syllabus outline's convention. Use one table consistently and state it.

![Woodward–Fieser diene and enone counting templates](images/10_woodward_fieser.svg)

## 6. Aromatic and heterocyclic spectra

- **Benzene ($D_{6h}$) bands:**
  - $E_1$: ~184 nm, strong ($\epsilon\sim60{,}000$).
  - $E_2$: ~204 nm ($\epsilon\sim7{,}900$).
  - B: ~256 nm, weak ($\epsilon\sim200$), with vibrational fine structure.
  - B band: electronically symmetry-forbidden; gains weak vibronic intensity.
- Auxochromes/electron donors (OH, OR, NH$_2$) and acceptors (NO$_2$, CHO, COR, COOH) perturb aromatic $\pi$ levels, commonly shifting long-wavelength bands and changing intensity/fine structure.
  - Acid/base diagnostic: phenol ~270 nm → phenoxide ~287 nm (red); aniline ~280 nm → anilinium ~254 nm (blue, benzene-like).
- **Scott-type estimates for aromatic carbonyl chromophores:**
  - Ar–CO–R: 246 nm.
  - Ar–CHO: 250 nm.
  - Ar–COOH/Ar–COOR: 230 nm, then substituent increments for ortho/meta/para groups.
  - Use class-prescribed increment table; position matters.
- Pyrrole, furan, thiophene: 6π aromatic; heteroatom lone pair contributes to sextet.
  - Main UV–visible bands: $\pi\to\pi^*$, not simple lone-pair $n\to\pi^*$.
  - Approximate strong maxima: furan 200–207 nm, pyrrole ~210 nm, thiophene ~231 nm.
- Pyridine has a $\pi\to\pi^*$ band near 251 nm ($\epsilon\sim2{,}000$) and a weaker $n\to\pi^*$ feature near 270 nm ($\epsilon\sim450$).
- Protonation to pyridinium uses the N lone pair, removing the $n\to\pi^*$ transition; the $\pi\to\pi^*$ band intensifies.

## 7. Organic and quantitative applications

- **Structure/conjugation:** distinguish conjugated vs isolated diene/enone (conjugation usually red-shifts); compare cis/trans isomers (twist changes both $\lambda_{max}$ and $\epsilon$); compare biphenyl coplanarity.
- **Keto–enol tautomerism:**
  - Enol often has intense conjugated $\pi\to\pi^*$ absorption ~245–275 nm ($\epsilon\sim10^4$).
  - Keto carbonyl has weak $n\to\pi^*$ absorption ~275 nm ($\epsilon\sim20$).
  - Solvent-dependent relative band growth → estimated tautomer ratio.
- **Quantitation:** calibrate $A$ vs $c$ or use $c=A/(\epsilon b)$; multicomponent mixtures can be solved from absorbance at multiple wavelengths if the extinction coefficients are known.
- **Kinetics:** follow $A(t)$ at a species-specific wavelength, convert to $c(t)$ by Beer–Lambert, then obtain rate/order from concentration-time data. Example: NADH oxidation to NAD$^+$ monitored at 340 nm.
- **Spectrophotometric p$K_a$:** for indicator HIn/In$^-$ at fixed wavelength,
  $$pK_a=pH+\log_{10}\frac{A_{In^-}-A}{A-A_{HIn}}.$$
  $A_{In^-},A_{HIn}$: limiting pure-form absorbances.
- **Other uses:** charge-transfer donor–acceptor complexes form new intense bands (e.g. benzene–I$_2$); DNA melting increases absorbance at 260 nm (hyperchromic effect), allowing $T_m$ estimation.

## Additional concepts and applications

### Instrumental analysis and specialist spectroscopy

| Method family | Measured signal / basic principle | Typical output or use |
|---|---|---|
| UV–visible | Absorption during electronic transitions; $A=\varepsilon lc$ in the linear range. | Estimate concentration and study chromophores/conjugation. Check the blank, path length and calibration range. |
| IR / Raman | Molecular vibrations absorb infrared (IR) radiation or scatter light inelastically; activity depends on dipole change or polarizability change. | Identify functional groups, bonding and symmetry. Use both spectra because their selection rules differ. |
| NMR / EPR | Nuclear magnetic resonance (NMR) detects nuclear-spin resonance; electron paramagnetic resonance (EPR) detects unpaired-electron spin resonance in a magnetic field. | Study chemical environments and structures, or radicals and paramagnetic species. |
| NQR | Nuclear quadrupole resonance (NQR): nuclei with $I\ge1$ resonate in local electric-field gradients, usually without an applied magnetic field. | Study local symmetry and bonding in solids. Frequency depends on the quadrupole moment and field-gradient tensor. |
| Mass spectrometry | Separates ions by $m/z$ using electric/magnetic fields or analyzer timing. | Measure mass/isotope patterns and fragmentation. Ionization may fragment analytes or ionize some selectively. |
| Chromatography | Separates substances by differences in partitioning or adsorption as the mobile phase moves. | Measure retention, separate components and quantify them. Select suitable stationary/mobile phases. |
| Electroanalysis | Analyte activity/concentration changes a measured potential, current, charge or conductance. | Includes potentiometry, voltammetry, coulometry and conductivity measurements. |
| X-ray diffraction | Lattice planes scatter X-rays constructively: $n\lambda=2d\sin\theta$ (Bragg law). | Find crystal spacing, identify phases and refine crystal structure. |
| Thermal analysis | Measure mass or heat flow as temperature changes in a controlled program (TGA, DSC/DTA). | Study decomposition, phase changes, oxidation and heat-capacity events. |
