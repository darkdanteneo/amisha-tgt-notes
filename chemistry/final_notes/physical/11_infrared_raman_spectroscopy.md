# Unit 1(c)(xi): Infrared and Raman Spectroscopy

> Correlation ranges are guides; environment, phase and coupling shift bands.

## 1. Principle of IR Spectroscopy, Molecular Vibrations, and Oscillator Models

### 1.1 Infrared region and energy relations
- Infrared (IR) absorption excites a vibration when photon energy matches the vibrational energy gap: $\Delta E=h\nu=hc\tilde\nu$.
- Wavenumber $\tilde\nu=1/\lambda$; $\lambda$ in cm → $\tilde\nu$ in cm$^{-1}$.
- Regions: near-IR 12,800–4,000 cm$^{-1}$ (overtones/combinations); mid-IR 4,000–400 cm$^{-1}$ (fundamentals); far-IR 400–10 cm$^{-1}$ (heavy-atom/lattice and rotational modes).
- $\%T=100I/I_0$; absorbance $A=-\log_{10}(I/I_0)$. Absorbance bands: upward; transmittance bands: downward dips, conventionally 4,000 cm$^{-1}$ at left.
- **Degrees of freedom:**
  - Total: $3N$.
  - Vibrations: $3N-5$ for a linear molecule; $3N-6$ for a nonlinear molecule.
  - **Normal coordinates:** independent normal modes, with coordinated atomic motion.
- Stretches (symmetric/asymmetric) usually higher frequency than bends. Bends: in-plane scissoring/rocking; out-of-plane wagging/twisting.
- **Examples:**
  - H$_2$O: 3 fundamentals: symmetric stretch ~3,657; bend ~1,595; asymmetric stretch ~3,756 cm$^{-1}$.
  - CO$_2$: 4 modes. $\nu_1$ symmetric stretch: Raman active/IR inactive; two degenerate $\nu_2$ bends and $\nu_3$ asymmetric stretch: IR active.

### 1.2 IR selection rule and harmonic oscillator
- A vibration is IR-active if it changes the dipole moment: $\left(\partial\mu/\partial Q\right)_0\ne0$; transition intensity $\propto|\langle\psi_f|\hat\mu|\psi_i\rangle|^2$.
- Harmonic approximation: $F=-kx$, $V=\tfrac12kx^2$; reduced mass $\mu=m_1m_2/(m_1+m_2)$.
- Frequency: $\nu=(2\pi)^{-1}\sqrt{k/\mu}$; $\tilde\nu=(2\pi c)^{-1}\sqrt{k/\mu}=1303\sqrt{k\,[\mathrm{mdyn\,\AA^{-1}}]/\mu\,[\mathrm{amu}]}$ cm$^{-1}$.
- Quantum oscillator: $\hat H=-\hbar^2(2\mu)^{-1}d^2/dx^2+\tfrac12kx^2$; eigenfunctions are Hermite-Gaussian functions and $E_v=(v+\tfrac12)h\nu$, $v=0,1,2,...$.
- Zero-point energy $E_0=\tfrac12h\nu$; harmonic levels equally spaced; allowed fundamental $\Delta v=\pm1$.
- Isotope shift, unchanged force constant: $\tilde\nu_2/\tilde\nu_1=\sqrt{\mu_1/\mu_2}$. H → D: frequency ratio roughly $1/\sqrt2$ for a light-atom bond.
- **Reduced-mass calculation (CO):**
  - For $^{12}C^{16}O$, $\mu=12(16)/(12+16)=6.857\ {\rm u}$.
  - Use $k=1.86\times10^3\ {\rm N\,m^{-1}}=18.6\ {\rm mdyn\,\AA^{-1}}$:
    - $\tilde\nu\approx1303\sqrt{18.6/6.857}=2.15\times10^3\ {\rm cm^{-1}}$, close to observed CO fundamental near 2143 cm$^{-1}$.
  - For $^{13}C^{16}O$, $\mu=7.172\ {\rm u}$ and $\tilde\nu'/\tilde\nu=\sqrt{6.857/7.172}=0.978$ (about 2098 cm$^{-1}$).
  - Real fundamentals: anharmonic corrections.
- Greater bond order / s-character → higher $k$ and frequency: C≡C > C=C > C–C; $sp$ C–H (~3,300) > $sp^2$ (~3,080) > $sp^3$ (~2,950 cm$^{-1}$).

### 1.3 Anharmonicity, hot bands and rotational structure
- Real bond: **anharmonic**, non-parabolic Morse potential $V=D_e[1-e^{-a(r-r_e)}]^2$; strong short-range repulsion, bond breaking at long distance.
- Term values $G(v)=\tilde\nu_e(v+\tfrac12)-\tilde\nu_ex_e(v+\tfrac12)^2$; levels converge toward dissociation. $D_0=D_e-G(0)$; Birge–Sponer spacing $\Delta G_{v+1/2}=\tilde\nu_e-2\tilde\nu_ex_e(v+1)$.
- Anharmonicity + nonlinear dipole moment permit $\Delta v=1,2,3,...$; weak overtones. Fundamental $0\to1$: $\tilde\nu_e(1-2x_e)$; first overtone $0\to2$: $2\tilde\nu_e(1-3x_e)$ (less than twice the fundamental).
- Hot bands: thermally populated $v>0$: $1\to2$ lies below $0\to1$; $N_v/N_0=e^{-(E_v-E_0)/k_BT}$, intensity increases with temperature.
- Combination $\nu_i+\nu_j$: two modes excited. Difference $\nu_i-\nu_j$: thermally populated initial mode; weakens on cooling.
- **Fermi resonance:** near-equal-energy states of same symmetry mix (e.g. fundamental + overtone/combination).
  - Bands separate; weak band may borrow intensity.
  - Examples: CO$_2$ $\nu_1/2\nu_2$ splitting; aldehyde C–H doublet near 2,820–2,850 and 2,720–2,750 cm$^{-1}$.
- **Band-pattern check:**
  - Overtone: one mode, $\Delta v=2$ (usually weak).
  - Combination: two modes excited together ($\nu_i+\nu_j$).
  - Fermi resonance: near-degenerate, same-symmetry states → two mixed, split bands sharing intensity.
- Gas-phase diatomic rovibrational: $\Delta v=1,\Delta J=\pm1$ → P ($-1$), R ($+1$) branches; Q ($0$) usually absent. Condensed phase: rotational lines broaden together.

## 2. Instrumentation and Sample Handling

### 2.1 Dispersive instruments and FTIR
- **Dispersive IR instrument:**
  - Grating/prism selects scanned frequencies.
- **IR radiation sources:** Globar (SiC), Nernst glower.
  - Thermal detectors: thermocouple, bolometer, Golay cell.
- **Fourier-transform infrared (FTIR) Michelson path:** source → beamsplitter → fixed/moving mirrors → recombined beam → sample → detector.
  - Mirror travel $\Delta x$ → optical path change $\delta=2\Delta x$.
  - Fourier transformation converts the interferogram $I(\delta)$ into a spectrum.
- Beamsplitter commonly KBr (mid-IR) or material selected for spectral range. He–Ne reference laser (632.8 nm) tracks mirror position and calibrates wavenumber; DTGS and cooled MCT are common detectors.
- **FTIR advantages:**
  - **Fellgett:** simultaneous frequencies → faster scans; add scans to improve signal.
  - **Jacquinot:** no narrow entrance/exit slits → higher throughput.
  - **Connes:** laser reference → accurate wavenumber.
  - Background subtraction removes atmospheric H$_2$O/CO$_2$.

### 2.2 Sample handling

| Sample | Method / use | Main caution |
|---|---|---|
| Solid | KBr pellet: ~1–2 mg sample + 100–200 mg dry KBr, finely ground and pressed | Moisture gives broad ~3,450 cm$^{-1}$ band; hygroscopic KBr |
| Solid | Nujol mull between salt plates | Nujol masks C–H stretches and CH bends; Fluorolube can complement |
| Solid/film | Cast thin film on IR-transparent plate | Must dissolve/evaporate cleanly |
| Liquid | Neat thin film or fixed-path cell (~0.01–0.1 mm) | Too thick saturates strong bands |
| Solution | CCl$_4$, CS$_2$ or another transparent solvent | Solvent bands and solvent–solute interactions |
| Gas | Long-path cell / multipass White cell | Low pressure and long path compensate low concentration |
| Any accessible surface | Attenuated total reflection (ATR): sample contacts high-index crystal (diamond, ZnSe, Ge); evanescent wave probes ~0.5–2 μm | Good minimal-prep option; penetration varies with wavelength/angle |

- Salt plates: NaCl (~4,000–650), KBr (~4,000–400), CsI (~4,000–200 cm$^{-1}$); avoid water with soluble halide plates. ATR critical angle $\theta_c=\sin^{-1}(n_2/n_1)$ for $n_1>n_2$.

## 3. Characteristic Vibrational Frequencies

### 3.1 Quick IR correlation table

| Group / vibration | Approx. cm$^{-1}$ | Diagnostic note |
|---|---:|---|
| O–H free / H-bonded | 3,650–3,580 / broad 3,500–3,200 | Carboxylic acid O–H exceptionally broad, 3,300–2,500 |
| N–H | 3,500–3,300 | 1° amine/amide doublet; 2° one band; 3° none |
| C–H: $sp$, $sp^2$, $sp^3$ | ~3,300; 3,100–3,010; 2,960–2,850 | Hybridization diagnostic |
| S–H (thiol) | ~2,600–2,550, often weak | Loss of this band plus a new low-frequency metal–S band supports thiolate coordination |
| C≡N / C≡C | 2,260–2,210 / 2,260–2,100 | Nitrile usually sharp; symmetric internal alkyne can be weak/absent |
| N=C=O (isocyanate) | 2,275–2,250 | Very strong; distinct from nitrile |
| C=O (general) | 1,850–1,630 | Usually strong; conjugation/H-bonding lower it |
| C=C alkene / aromatic | 1,680–1,620 / ~1,600, 1,580, 1,500 | Symmetry may weaken IR intensity |
| NO$_2$ asymmetric / symmetric | 1,570–1,500 / 1,370–1,300 | Two intense bands |
| C–O | ~1,300–1,000 | Alcohol, ether, ester fingerprint evidence |
| C–Cl / C–Br / C–I | 850–550 / 690–515 / 600–500 | Low-frequency region |

- Alkanes: CH$_2$ scissor ~1,465; CH$_3$ bend ~1,375; long-chain CH$_2$ rocking ~720.
- Alkene out-of-plane =C–H bends → substitution assignment:
  - Terminal vinyl ~990/910; trans ~980–960; cis ~730–675; vinylidene ~890 cm$^{-1}$.
  - Aromatic substitution: distinct 900–675 cm$^{-1}$ bands (mono: ~770–730 and 710–690; para: ~860–800).
- Terminal alkyne C–H: sharp ~3,300 cm$^{-1}$; C≡C often weak. Alcohol C–O vs substitution: 1° ~1,075–1,000; 2° ~1,150–1,075; 3° ~1,210–1,100; phenol ~1,260–1,180.
- **Carbonyl guide (cm$^{-1}$):**
  - Acid chloride ~1,815–1,785.
  - Anhydride: two bands at ~1,830–1,800 and 1,775–1,740.
  - Ester ~1,750–1,715; aldehyde ~1,740–1,685; saturated ketone ~1,720–1,705.
  - Acid monomer ~1,760, dimer ~1,725–1,700; amide I ~1,690–1,630.
  - Ester: two strong C–O bands; amide II (N–H bend/C–N stretch) ~1,640–1,550.
- **Other class clues (cm$^{-1}$):** 1° amine N–H doublet ~3,500–3,300; 2° one band; 3° none; C–N ~1,360–1,020.
  - Nitro: two strong N–O bands; ether C–O–C asymmetric stretch ~1,150–1,050.
  - Aldehyde: often C–H Fermi doublet near 2,850–2,820 and 2,750–2,720.

## 4. Frequency Shifts and Interpretation

- **Compare free ligand with its complex.** A free ligand has an S–H band near 2,545 cm$^{-1}$. It disappears in the Zn complex, and a band appears near 400 cm$^{-1}$. Together these changes support S–H deprotonation and Zn–S bonding. Assign any second donor using its own band changes. 

- Hooke's law: $\tilde\nu\propto\sqrt{k/\mu}$. Higher bond order / s-character / electron withdrawal generally raises frequency; resonance donation, conjugation and H-bonding lower effective bond order/frequency.
- **Approximate carbonyl trend:** acid chloride / anhydride > ester > aldehyde > ketone > acid (dimer) > amide.
  - Amide resonance → lower C=O bond order.
  - Carboxylate: two delocalized bands, ~1,600 and ~1,400 cm$^{-1}$.
- Conjugation lowers C=O by ~25–40 cm$^{-1}$ (cyclohexanone ~1,715 → enone ~1,680); ring strain raises cyclic carbonyl frequency: cyclopropanone ~1,815 > cyclobutanone ~1,785 > cyclopentanone ~1,745 > cyclohexanone ~1,715 cm$^{-1}$.
- **Hydrogen bonding in IR:**
  - X–H lengthens; O–H/N–H red-shifts and broadens.
  - Nonpolar-solvent dilution removes intermolecular H-bonding: broad alcohol O–H → sharp free O–H ~3,640–3,610.
  - Intramolecular H-bonding persists on dilution (e.g. salicylaldehyde).
- Polar/protic solvents often stabilize polar C$^+$–O$^-$ resonance character and lower carbonyl frequency; compare spectra only with solvent/phase noted. Exact solvent shifts are not universal.
- **IR interpretation workflow:**
  1. Check C=O, then O–H/N–H and the C–H type.
  2. Check nitrile/alkyne, then alkene/aromatic bands.
  3. Check fingerprint C–O/C–N/C–X and out-of-plane bends.
  4. Match the fingerprint region to a reference; don't assign from one band alone.
- **Diagnostic example:**
  - Strong 1718 cm$^{-1}$ band; very broad 2500–3300 cm$^{-1}$ envelope; strong C–O feature near 1200 cm$^{-1}$.
  - Together → carboxylic acid.
  - Ketone explains C=O, not broad acid O–H + C–O pair.
  - Verify fingerprint region and sample state.

## 5. Raman Spectroscopy and Applications

- Raman spectroscopy measures inelastic scattering of light through a laser-driven virtual state.
  - Rayleigh: no energy change.
  - Stokes: molecule gains $h\nu_v$ ($\nu_s=\nu_0-\nu_v$).
  - Anti-Stokes: initially excited molecule loses energy ($\nu_{as}=\nu_0+\nu_v$).
  - Raman shift: laser-frequency independent.
- Anti-Stokes weaker at room temperature: $I_{as}/I_s\approx[(\nu_0+\nu_v)/(\nu_0-\nu_v)]^4e^{-h\nu_v/k_BT}$.
- **Raman selection rule:** vibration changes polarizability: $(\partial\alpha/\partial Q)_0\ne0$.
  - Classical derivation: $\mu_{ind}=\alpha E$.
  - With $\alpha=\alpha_0+\alpha'Q_0\cos2\pi\nu_vt$, multiplying by incident $\cos2\pi\nu_0t$ gives frequencies $\nu_0$ and $\nu_0\pm\nu_v$.
- **Use symmetry before assigning activity:**
  - In centrosymmetric CO$_2$, the symmetric stretch is Raman-active/IR-inactive; asymmetric stretch and bend are IR-active/Raman-inactive.
  - H$_2$O: all three fundamentals can be active in both.
  - Figure arrows: qualitative normal-mode directions.
- Quantum vibrational transition moment $\langle v'|\alpha|v''\rangle$ gives $\Delta v=\pm1$ for the harmonic term and weak $\Delta v=\pm2,\pm3,...$ when anharmonic/electrical terms contribute.
- **IR/Raman complementarity:**
  - Homonuclear diatomics and symmetric stretches are often Raman-active but IR-weak/inactive.
  - In centrosymmetric molecules, mutual exclusion means **only gerade modes can be Raman-active and only ungerade modes can be IR-active**; the appropriate dipole/polarizability derivative must still be nonzero.
  - H$_2$O lacks inversion centre → modes can be active in both.
- **Rotational Raman:**
  - Requires anisotropic polarizability; $\Delta J=0,\pm2$ (Rayleigh, O/S branches).
  - Shift $|\Delta\tilde\nu|=B(4J+6)$; first line is $6B$ from Rayleigh and spacing is $4B$.
  - Spherical tops: inactive.
  - Depolarization $\rho=I_\perp/I_\parallel$: polarized totally symmetric bands have $\rho<3/4$ (linearly polarized excitation); depolarized bands approach $3/4$.
- **Uses:**
  - Identify functional groups/isomers and H bonding; monitor reactions/purity.
  - Raman: aqueous samples/glass cells; low-frequency metal–ligand or symmetric modes.
  - Infer molecular symmetry/geometry and metal-carbonyl backbonding from active-band counts and shifts.
- **Geometry/activity examples:**
  - Centrosymmetric CO$_2$ has mutually exclusive IR/Raman fundamentals; non-centrosymmetric H$_2$O can show coincident activity.
  - Symmetry-based band counts help distinguish trigonal-planar BF$_3$ (D$_{3h}$) from pyramidal NH$_3$ (C$_{3v}$), and tetrahedral CCl$_4$ (T$_d$) from square-planar XeF$_4$ (D$_{4h}$).
  - Metal carbonyl: lower $\nu_{CO}$ generally → stronger metal→CO $\pi$ back-donation.
- Group theory: $\Gamma_{vib}=\Gamma_{3N}-\Gamma_{trans}-\Gamma_{rot}$; match $x,y,z$ for IR, quadratic terms ($x^2,xy,...$) for Raman.

![FTIR and Raman measurement paths](images/11_ir_raman_instrument.svg)
![Schematic harmonic and anharmonic vibrational levels](images/11_vibrational_levels.svg)
![How to distinguish overtone, combination and Fermi-resonance bands](images/11_band_diagnostics.svg)
![CO2 and H2O normal-mode activity](images/11_normal_modes_selection_rules.svg)

## Additional concepts and applications

### Rigid symmetric-top rotor

- Symmetric top: two equal principal moments of inertia, one different.
- Prolate: cigar-shaped; oblate: disk-shaped.
- $J=0,1,2,...$; $K=-J,...,+J$ gives the angular-momentum projection along the unique symmetry axis.
- For a prolate top with $A>B=C$, in wavenumber units:
  $$
  \tilde E_{J,K}=B J(J+1)+(A-B)K^2,\quad
  A=\frac{h}{8\pi^2cI_a},\;B=\frac{h}{8\pi^2cI_b}.
  $$
- Oblate top: use its own rotational constant/convention; do not use prolate $A>B$ formula.
- For an oblate top with $A=B>C$ and $K$ on the unique $c$ axis, $\tilde E_{J,K}=B J(J+1)+(C-B)K^2$.
- **Parallel rotational spectrum:** dipole along symmetry axis; $\Delta J=\pm1,\Delta K=0$; gaps depend on $J$.
- **Perpendicular transitions:** $\Delta K=\pm1$, usually $\Delta J=0,\pm1$; $J=0\leftrightarrow0$ excluded.
- Apply molecule-specific symmetry restrictions.
- **Rigid prolate top, parallel absorption:** $J,K\to J+1,K$ gives $\tilde\nu=2B(J+1)$, independent of $K$.
  - If $B=1.00\ \mathrm{cm^{-1}}$, the first two lines are 2.00 and 4.00 cm$^{-1}$.
- **Perpendicular transition:** $J,K\to J+1,K\pm1$ gives $\tilde\nu=2B(J+1)+(A-B)(\pm2K+1)$; retain only branches allowed by molecular symmetry.
- Symmetric top without permanent dipole along allowed transition axis: no pure rotational microwave absorption.
- Polarizability anisotropy can still give rotational Raman information.
- **Example:** for a prolate top with $A=3B$, $E/B=J(J+1)+2K^2$.
  - At $J=2$, the $K=0,1,2$ levels are $6B,8B,14B$.
  - Each $K$ ladder: different energy.

![Rigid symmetric-top energy ladders and parallel transitions](images/phys_symmetric_top_levels.svg)

### Non-rigid diatomic rotation and vibration–rotation structure

- Centrifugal stretching → smaller level spacing at high $J$.
- With centrifugal distortion constant $D$:
  $$
  \tilde F(J)=BJ(J+1)-DJ^2(J+1)^2.
  $$
- Pure rotational transition $J\to J+1$:
  $$
  \tilde\nu_J=2B(J+1)-4D(J+1)^3.
  $$
- Low $J$: nearly equal line spacings; high-$J$ decrease → estimate $D$.
- For a diatomic vibration–rotation band in the harmonic approximation, $Δv=+1$ and $Δ J=\pm1$.
  - P branch: $ΔJ=-1$; R branch: $ΔJ=+1$.
  - Simple diatomic electric-dipole band: Q branch ($ΔJ=0$) forbidden.
- Symmetric-top band type depends on transition-dipole direction:
  - Parallel band: $\Delta K=0$, P/R structure; selection rules and degeneracies differ from diatomic case.
- Perpendicular band: $\Delta K=\pm1$; a Q branch with $\Delta J=0$ may occur, subject to symmetry/transition-moment constraints.
- Line positions: separate rotational constants for upper/lower vibrational states.
- Isotope substitution changes inertia → line shifts.

### Rotational and vibrational Raman

- Raman activity requires polarizability change, not permanent dipole.
- Symmetric tops/vibrations may give strong Raman signals when IR inactive.
- For a linear rotor or a parallel symmetric-top component, the main rotational Raman rule is $\Delta J=0,\pm2$.
  - Stokes/anti-Stokes: O/S branches around Rayleigh; spacing → rotational constants.
  - Additional $K$-selection depends on polarizability-tensor symmetry; state the model/component used.
- Vibrational Raman activity requires $(\partial\alpha/\partial Q)_0\ne0$.
- Rotational lines on allowed vibrational bands; compare Raman/IR selection rules and molecular symmetry.

- **Homonuclear diatomic bond length:** no permanent dipole → no pure microwave rotational spectrum.
- Find $B$ from rotational Raman spacing or resolved rotational lines in allowed electronic band.
- Then $I=h/(8\pi^2cB)$ ($B$ in wavenumbers); $r=\sqrt{I/\mu}$.
