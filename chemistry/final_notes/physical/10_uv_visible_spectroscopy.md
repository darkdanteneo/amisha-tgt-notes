# 10. Ultraviolet–Visible Spectroscopy

**Exam map:**
- Absorption of 185–800 nm light promotes electrons between molecular orbitals.
- Use transition type/intensity and Beer–Lambert quantitation.
- Interpret solvent/conjugation shifts, Woodward–Fieser estimates, and aromatic/heterocyclic bands.
- Apply spectra to infer structure or concentration.

## 1. Electronic transitions and spectral terms

- **Regions and photon energy:**
  - Near/quartz UV: 185–400 nm; visible: 400–800 nm.
  - Far UV below ~185 nm is strongly absorbed by air and common solvents.
  - $\Delta E=h\nu=hc/\lambda$: shorter wavelength means a larger energy gap.
- In the Born–Oppenheimer approximation, electronic, vibrational and rotational energy scales separate.
  - Electronic excitation is fast (~$10^{-15}$ s), so nuclei are essentially fixed during absorption: a **vertical transition** on a potential-energy diagram.
- **Franck–Condon principle:** band intensity depends on how much the initial and final vibrational wavefunctions overlap, $|\langle v'|v''\rangle|^2$. In solution, many closely spaced vibration-and-electron lines merge into broad bands.
- Common transitions (ranges approximate; substitution and environment can shift them):

| Transition | Relative energy / intensity | Common setting |
|---|---|---|
| $\sigma\to\sigma^*$ | Highest energy, usually <200 nm; allowed/intense | Saturated bonds |
| $n\to\sigma^*$ | High energy; moderate/weak | Alcohols, amines, halides |
| $\pi\to\pi^*$ | Lower energy; usually intense ($\epsilon\sim10^3$–$10^5$) | C=C, aromatic, conjugated systems |
| $n\to\pi^*$ | Lowest among common organic transitions; weak ($\epsilon\sim10$–$10^2$) | C=O, N=N, nitro groups |

- **Selection rules:**
  - Spin selection: $\Delta S=0$. A change in spin multiplicity is forbidden or weak.
  - Laporte rule: in a molecule with a centre of symmetry, $g\leftrightarrow u$ transitions are favored.
  - Coupling to vibrations can make a formally forbidden transition weakly visible.
- **Chromophore:** absorbs light; examples C=C, C=O, N=N, NO$_2$.
- **Auxochrome:** has lone-pair electrons that alter conjugation/intensity; examples OH, OR, NH$_2$, NR$_2$, SH, halogens.
- Conjugation often decreases the HOMO–LUMO gap.
- **Spectral changes:**
  - Bathochromic/red shift: $\lambda_{max}$ increases.
  - Hypsochromic/blue shift: $\lambda_{max}$ decreases.
  - Hyperchromic effect: absorbance/intensity increases.
  - Hypochromic effect: intensity decreases.

![Molecular orbital transitions and relative UV–Vis bands](images/10_mo_transitions.svg)

## 2. Beer–Lambert law

- Transmittance $T=I/I_0$; percent transmittance $\%T=100T$. Absorbance $A=-\log_{10}T=\log_{10}(I_0/I)$.
- For a thin layer $dx$, absorption is proportional to concentration and incident intensity: $dI=-k c I\,dx$. Integrate from $I_0$ to $I$ over path length $b$:
  $$\ln(I_0/I)=kcb;\qquad A=\epsilon bc.$$
- **Units:** molar absorptivity $\epsilon$ in L mol$^{-1}$ cm$^{-1}$; concentration $c$ in mol L$^{-1}$; path $b$ in cm; $A$ is dimensionless.
- At a fixed wavelength, mixtures obey $A_\lambda=b\sum_i\epsilon_{i,\lambda}c_i$ if species act independently.
- **Example:** $A=0.600$, $\epsilon=1.50\times10^4$ L mol$^{-1}$ cm$^{-1}$, $b=1.00$ cm gives $c=A/(\epsilon b)=4.00\times10^{-5}$ mol L$^{-1}$. If $T=10\%$, $A=-\log_{10}(0.10)=1.00$.
- **Deviations from Beer–Lambert behaviour:**
  - Chemical: molecules associate, dissociate, change form with pH, or form complexes.
  - Concentration/physical: solute interactions, refractive-index changes at high concentration, or scattering/turbidity.
  - Instrumental: light contains several wavelengths, stray light enters, or the detector and cuvette do not match.
  - Work in the dilute range; use a blank/reference and fixed wavelength.

## 3. Solvent effects

- Solvent polarity changes ground- and excited-state energies differently.
  - For $n\to\pi^*$, polar protic solvent H-bonds/stabilizes the ground-state lone pair more than the excited state.
  - The gap increases → blue shift. Acetone: ~279 nm in hexane → 272 nm ethanol → 264.5 nm water.
- For many $\pi\to\pi^*$ transitions, the excited $\pi^*$ state is more polarizable and stabilized more by polar solvent.
  - The gap decreases → red shift. Mesityl oxide: ~230 nm isooctane → 237 nm ethanol → 243 nm water.
  - Use solvent shifts to help assign band type; specific H-bonding can alter trends.
- **Solvent cutoff:** approximate lower usable wavelengths:
  - Hexane 195 nm; ethanol 205 nm; water 190 nm.
  - CHCl$_3$ 245 nm; acetone 330 nm.
  - Absorption near the cutoff is unreliable. Polar solvents can blur vibrational fine structure.
- **Selection scenario (measurement at 240 nm):**
  - Hexane, ethanol and water have cutoffs below the measurement wavelength.
  - CHCl$_3$ (245 nm) and acetone (330 nm) absorb at/above it and are unsuitable.
  - If the analyte is soluble, choose ethanol or water and blank with the same solvent.
  - Recheck $\lambda_{max}$ because solvent polarity may shift the band.
  - A transparent solvent must still dissolve the sample without reacting.

![Solvent stabilization explains opposite nπ* and ππ* shifts](images/10_solvent_shifts.svg)

## 4. Carbonyls, conjugated dienes and polyenes

- Saturated aldehydes/ketones show a weak $n\to\pi^*$ R-band around 270–300 nm ($\epsilon\sim10$–30) and a strong $\pi\to\pi^*$ band usually below 190 nm. Carbonyl lone pairs make the R-band weak.
- Conjugating C=C with C=O mixes orbitals and narrows transition gaps.
  - Intense $\pi\to\pi^*$ band: ~215–250 nm ($\epsilon\sim10^4$–$2\times10^4$).
  - Weak $n\to\pi^*$ band: ~310–350 nm ($\epsilon\sim50$–100).
  - More conjugation generally shifts absorption red.
- **Conjugated hydrocarbon guide:**
  - Ethylene ~170 nm → 1,3-butadiene ~217 nm → 1,3,5-hexatriene ~258 nm → β-carotene ~455 nm.
  - Long polyenes can absorb visible light and appear colored. The unabsorbed complementary wavelengths are observed.
- Sterics can twist adjacent p orbitals out of plane and reduce conjugation.
  - Unsubstituted biphenyl absorbs near 249 nm ($\epsilon\sim18{,}000$).
  - Ortho substituents twist rings, often shifting absorption shorter and lowering intensity.
  - Approximate overlap effect: $\epsilon/\epsilon_0\approx\cos^2\theta$ (angle $\theta$ between rings).
- Stilbene isomers:
  - The trans-stilbene isomer is more planar/conjugated ($\lambda_{max}\sim295$ nm, $\epsilon\sim27{,}000$).
  - The cis-stilbene isomer has steric twisting ($\sim280$ nm, $\epsilon\sim10{,}500$).
  - The wavelength shift and intensity together reveal geometry.

## 5. Woodward–Fieser estimates for conjugated systems

**Woodward–Fieser method:**
1. Identify the longest *continuous* conjugated chromophore.
2. Select its base value.
3. Count every substituent/ring residue and exocyclic bond once.
4. Add the increments.
5. State the solvent and structural convention.
6. Do not count isolated or cross-conjugated double bonds as if they were continuous.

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
- For polyenes with more than four conjugated double bonds, use Fieser–Kuhn.
  - One common form: $\lambda_{max}=114+5M+n(48.0-1.7n)-16.5R_{endo}-10R_{exo}$ nm.
  - $n$ = number of conjugated double bonds; $M$ = number of alkyl/ring substituents; $R$ terms = endocyclic/exocyclic ring terms.
  - Match definitions to the table/source used.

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
  - Two β-methyl residues add $2(12)=24$ nm.
  - There is no extra conjugated C=C, exocyclic bond or other listed residue.
  - $\lambda_{max}=215+24=239$ nm in EtOH; hexane correction +11 gives about 250 nm.
  - Estimate, not an exact measured value.
- Table conventions differ slightly among texts (notably aldehyde/acid bases); the values above follow the syllabus outline's convention. Use one table consistently and state it.

![Woodward–Fieser diene and enone counting templates](images/10_woodward_fieser.svg)

## 6. Aromatic and heterocyclic spectra

- **Benzene ($D_{6h}$) bands:**
  - $E_1$: ~184 nm, strong ($\epsilon\sim60{,}000$).
  - $E_2$: ~204 nm ($\epsilon\sim7{,}900$).
  - B: ~256 nm, weak ($\epsilon\sim200$), with vibrational fine structure.
  - The B band is symmetry-forbidden electronically but gains weak vibronic intensity.
- Auxochromes/electron donors (OH, OR, NH$_2$) and acceptors (NO$_2$, CHO, COR, COOH) perturb aromatic $\pi$ levels, commonly shifting long-wavelength bands and changing intensity/fine structure.
  - Acid/base diagnostic: phenol ~270 nm → phenoxide ~287 nm (red); aniline ~280 nm → anilinium ~254 nm (blue, benzene-like).
- **Scott-type estimates for aromatic carbonyl chromophores:**
  - Ar–CO–R: 246 nm.
  - Ar–CHO: 250 nm.
  - Ar–COOH/Ar–COOR: 230 nm, then substituent increments for ortho/meta/para groups.
  - Apply the increment table prescribed in class; position matters.
- Pyrrole, furan and thiophene are 6π aromatic systems; the heteroatom lone pair contributes to the aromatic sextet.
  - Main UV/visible bands are $\pi\to\pi^*$, not simple lone-pair $n\to\pi^*$ bands.
  - Approximate strong maxima: furan 200–207 nm, pyrrole ~210 nm, thiophene ~231 nm.
- Pyridine has a $\pi\to\pi^*$ band near 251 nm ($\epsilon\sim2{,}000$) and a weaker $n\to\pi^*$ feature near 270 nm ($\epsilon\sim450$).
  - Protonation to pyridinium uses the N lone pair and removes the $n\to\pi^*$ transition; the $\pi\to\pi^*$ band intensifies.

## 7. Organic and quantitative applications

- **Structure/conjugation:** distinguish conjugated vs isolated diene/enone (conjugation usually red-shifts); compare cis/trans isomers (twist changes both $\lambda_{max}$ and $\epsilon$); compare biphenyl coplanarity.
- **Keto–enol tautomerism:**
  - Enol often has intense conjugated $\pi\to\pi^*$ absorption ~245–275 nm ($\epsilon\sim10^4$).
  - Keto carbonyl has weak $n\to\pi^*$ absorption ~275 nm ($\epsilon\sim20$).
  - Relative band growth with solvent estimates the tautomer ratio.
- **Quantitation:** calibrate $A$ vs $c$ or use $c=A/(\epsilon b)$; multicomponent mixtures can be solved from absorbance at multiple wavelengths if the extinction coefficients are known.
- **Kinetics:** follow $A(t)$ at a species-specific wavelength, convert to $c(t)$ by Beer–Lambert, then obtain rate/order from concentration-time data. Example: NADH oxidation to NAD$^+$ monitored at 340 nm.
- **Spectrophotometric p$K_a$:** for indicator HIn/In$^-$ at fixed wavelength,
  $$pK_a=pH+\log_{10}\frac{A_{In^-}-A}{A-A_{HIn}}.$$
  The absorbances $A_{In^-}$ and $A_{HIn}$ are the limiting pure-form values.
- **Other uses:** charge-transfer donor–acceptor complexes form new intense bands (e.g. benzene–I$_2$); DNA melting increases absorbance at 260 nm (hyperchromic effect), allowing $T_m$ estimation.

## Syllabus coverage check

- [x] 185–800 nm transitions, Franck–Condon/selection rules, chromophores/auxochromes and Beer–Lambert law with deviations.
- [x] Solvent effects for $n\to\pi^*$ and $\pi\to\pi^*$ plus a measured-wavelength solvent-cutoff selection scenario.
- [x] Carbonyls, unsaturated carbonyls, dienes/polyenes, biphenyl twisting and Woodward–Fieser calculations, including the fully counted mesityl-oxide enone estimate.
- [x] Benzene aromatic bands, Scott-type aromatic rules, pyrrole/furan/thiophene/pyridine spectra.
- [x] Structural, quantitative, kinetic, p$K_a$, charge-transfer and DNA applications.

## Local sources

- [Chapter outline/source map](../../physical_outline/10_uv_visible_spectroscopy.md)
- [e-PG Pathshala: UV–Visible spectroscopy and instrumentation (PDF)](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/01_M-01._UV-Visible_Spectroscopy_and_Instrumentation_Technique.pdf)
- [e-PG Pathshala: applications of UV spectroscopy (PDF)](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/05_M-05._Applications_of_UV_spectroscopy.pdf)
- [e-PG Pathshala: transition types and solvent effects (PDF)](../../raw_data/03_physical_chemistry/epgp/P08_Physical_Spectroscopy/31_M-31._Polyatomic_molecules__integrated_absorption_coefficient._Oscillator_strengths._Types_of_transitions._Sol.pdf)
- [e-PG Pathshala: HMO and electronic spectra (PDF)](../../raw_data/03_physical_chemistry/epgp/P08_Physical_Spectroscopy/32_M-32._Applications_of_Free_Electron_Model_and_HMO_theory_to_electronic_spectra_of_some_representative_molecule.pdf)
- [LibreTexts: conjugated compounds and UV spectroscopy](../../raw_data/02_organic_chemistry/lt_organic_spectroscopy/04_3_Conjugated_Compounds_and_Ultraviolet_Spectroscopy.md)
- [Woodward–Fieser diene rules](../../raw_data/03_physical_chemistry/specialized_topics/Woodward's_rules.md)
