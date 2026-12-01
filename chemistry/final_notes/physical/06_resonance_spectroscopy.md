# 06. Resonance Spectroscopy: NMR, ESR/EPR and Mössbauer

**Exam map:**
- **NMR:** nuclear spin, resonance, chemical shift, coupling/splitting, relaxation/exchange, and first-/second-order spectra.
- **ESR/EPR:** electron-spin resonance and hyperfine pattern.
- **Mössbauer:** recoil-free nuclear γ-resonance and its three hyperfine observables.

## 1. Nuclear magnetic resonance (NMR)

### Principle and resonance

- A nucleus with spin $I\ne0$ has angular momentum $\mathbf I$ and magnetic moment $\boldsymbol\mu=\gamma\hbar\mathbf I$. A static field $B_0$ splits its $2I+1$ orientations into Zeeman levels.
- For spin-$\tfrac12$ nuclei such as $^1\mathrm H$, $m_I=\pm\tfrac12$ and $E_m=-m_I\gamma\hbar B_0$. Resonance occurs when $\Delta E=|\gamma|\hbar B_0=h\nu_0$.
- **Larmor frequency:** $\omega_0=|\gamma|B_0$ and $\nu_0=|\gamma|B_0/(2\pi)$.
  - RF absorption drives transitions with $\Delta m_I=\pm1$.
  - The lower level has a slight Boltzmann excess, $N_l/N_u=e^{\Delta E/k_BT}$; this small population difference explains NMR's low sensitivity.
- **NMR acquisition:**
  - FT-NMR: a short RF pulse tips magnetization; record the decaying free-induction signal; Fourier-transform it.
  - CW instruments sweep frequency or field instead.

![NMR chemical shift, Zeeman levels and first-order splitting](images/06_nmr_spectra.svg)

### Chemical shift and $^1\mathrm H$ assignment

- Electron circulation shields a nucleus: $B_{eff}=B_0(1-\sigma)$. Greater shielding means upfield/lower $\delta$; deshielding means downfield/higher $\delta$.
- TMS is the reference, assigned $\delta=0$ ppm:
  $$\delta=\frac{\nu_{sample}-\nu_{TMS}}{\nu_0}\times10^6.$$
  $\Delta\nu$ in Hz depends on magnet field; ppm does not. At 300 MHz, 1 ppm = 300 Hz; at 600 MHz, 1 ppm = 600 Hz.
- Approximate proton regions (solvent, concentration, H-bonding and substituents shift values):

| Environment | Typical $\delta$ (ppm) | Main cause |
|---|---:|---|
| Simple alkyl | 0.8–2.0 | Ordinary C–H shielding |
| Allylic / next to C=O | 1.7–2.7 | $\pi$ anisotropy / electron withdrawal |
| C–O, C–N, C–X | 3.0–4.5 | Electronegative substituent |
| Alkene | 4.5–6.5 | $\pi$-bond anisotropy |
| Aromatic | 6.5–8.5 | Ring-current deshielding outside ring |
| Aldehyde | 9–10 | Carbonyl anisotropy + withdrawal |
| Carboxylic acid | 10–13 | Strong H-bonding |

- **O–H and N–H signals:** exchangeable signals vary and may broaden; D$_2$O exchange removes them. Hydrogen bonding usually shifts O–H downfield.
- **Alkynyl H:** relatively shielded by C≡C anisotropy.
- Use shift for environment, integration for relative proton number, and multiplicity/$J$ for neighboring spins; combine all three for assignment.

### Spin–spin coupling and factors

- Through-bond scalar coupling $J$ communicates nuclear spin orientation. Equivalent nuclei do not split each other. Magnetically equivalent spins also have the same coupling to every other spin.
- **First-order $n+1$ rule:** a proton coupled to $n$ equivalent spin-$\tfrac12$ neighbors gives $n+1$ lines with Pascal intensities.
  - CH$_3$ next to CH$_2$: triplet 1:2:1.
  - CH$_2$ next to CH$_3$: quartet 1:3:3:1.
  - Neighboring line spacing is $J$ Hz.
- **Splitting by nuclei:**
  - $n$ equivalent nuclei of spin $I$ generally produce $2nI+1$ lines; some lines may overlap.
  - Two different sets split the signal in turn, e.g. a doublet of doublets.
- **Typical vicinal couplings:** alkene trans $^3J_{HH}$ ~12–18 Hz; cis ~6–12 Hz; alkane $^3J$ ~2–12 Hz depending on dihedral angle (Karplus relationship).
  - Coupling depends on bond path, hybridization, electronegativity, dihedral angle, ring constraints and conformation.
  - $J$ is nearly field-independent.

### Relaxation, linewidth and exchange

- RF excitation disturbs equilibrium. Relaxation restores it:
  $$M_z(t)=M_0(1-e^{-t/T_1})\quad\text{(saturation recovery)},\qquad
  M_z(t)=M_0(1-2e^{-t/T_1})\quad\text{(ideal inversion recovery)},$$
  $$M_{xy}(t)=M_{xy}(0)e^{-t/T_2}.$$
- $T_1$ (spin–lattice/longitudinal) is energy exchange with surroundings; it controls recovery and pulse repetition.
- $T_2$ (spin–spin/transverse) is loss of phase coherence.
- Static field inhomogeneity shortens observed $T_2^*$: $1/T_2^*=1/T_2+1/T_2'$.
- Lorentzian half-height linewidth: $\Delta\nu_{1/2}=1/(\pi T_2^*)$ Hz. Shorter $T_2^*$ means broader line.
- **Chemical exchange:**
  - Slow exchange gives separate site peaks.
  - Intermediate exchange broadens/coalesces peaks.
  - Fast exchange gives one population-weighted average peak.
  - For equal populations and slow-limit separation $\Delta\nu$ Hz, $k_c\approx\pi\Delta\nu/\sqrt2$ s$^{-1}$.
  - At coalescence, estimate $\Delta G^\ddagger=RT_c\ln(k_BT_c/(hk_c))$ using $T_c$ in K, $k_c$ in s$^{-1}$ and $\kappa=1$.
- **Worked exchange estimate:**
  - Equal-population sites separated by $80$ Hz: $k_c\approx\pi(80)/\sqrt2=178\ {\rm s^{-1}}$.
  - At $T_c=298$ K: $\Delta G^\ddagger=RT_c\ln(k_BT_c/(hk_c))\approx60.1\ {\rm kJ\,mol^{-1}}$ (Eyring, transmission coefficient 1).
  - This is an estimate; unequal populations/overlapping lines need full line-shape analysis.

### First-order versus second-order spectra

- Compare chemical-shift separation in Hz with coupling: $\Delta\nu/J$. If $\Delta\nu/J\gtrsim10$, weak coupling and first-order $n+1$ rules are usually safe.
- At smaller ratio (e.g. AB instead of AX), spin states mix; lines roof toward the partner signal and intensities/spacings depart from Pascal patterns. Equivalent A$_2$ spins show no mutual splitting.
- **Example: signals 0.20 ppm apart, with $J=10$ Hz:**
  - At 300 MHz: $\Delta\nu=60$ Hz; $\Delta\nu/J=6$; expect second-order behavior.
  - At 600 MHz: $\Delta\nu=120$ Hz; $\Delta\nu/J=12$; nearer first order.

![Illustrative first-order AX and second-order AB spectra, EPR hyperfine patterns and zero-field splitting](images/06_ab_epr.svg)

## 2. Electron spin resonance (ESR/EPR)

- EPR detects species with unpaired electrons. For $S=\tfrac12$, the Zeeman gap is $\Delta E=g\mu_BB_0=h\nu$; hence $g=h\nu/(\mu_BB_{res})$. Free-electron $g_e\approx2.0023$; molecular $g$ shifts reflect spin–orbit coupling and environment.
- EPR commonly sweeps $B_0$ at fixed microwave frequency.
  - In a first-derivative trace, read resonance at the zero crossing of the line.
  - Direction-dependent $g_x,g_y,g_z$ gives anisotropic spectra and powder patterns.
- Hyperfine coupling of electron spin $S$ with nuclear spin $I$: $n$ equivalent nuclei give $2nI+1$ lines.
  - Three equivalent protons in $\cdot$CH$_3$ give a quartet 1:3:3:1; one $^{14}$N ($I=1$) gives a triplet.
  - Unequal couplings split successively; spacing $a$ is given in MHz or mT.
- **Example:** at $\nu=9.50$ GHz and $g=2.0023$, $B_{res}=h\nu/(g\mu_B)=0.339$ T. Use SI $h=6.626\times10^{-34}$ J s and $\mu_B=9.274\times10^{-24}$ J T$^{-1}$.
- **McConnell relation:** for conjugated $\pi$ radicals, proton coupling estimates adjacent carbon spin density: $a_H=Q\rho_C^\pi$. Sign and numerical $Q$ depend on convention/radical; do not assume one universal value.
- For $S\ge1$, electron–electron dipolar interaction can split levels even without an external field. Spin Hamiltonian:
  $$\mathcal H_{ZFS}=D[S_z^2-S(S+1)/3]+E(S_x^2-S_y^2).$$
  - $D$ measures axial splitting and $E$ rhombic splitting.
  - $S=1$ has three substates. Two can remain degenerate when $E=0$.
  - Half-integer spins retain Kramers pairs at zero field when no magnetic field or other magnetic interaction splits them.

## 3. Mössbauer spectroscopy

- Recoil-free emission and resonant absorption of nuclear $\gamma$-rays in a solid lattice gives very narrow nuclear transitions.
  - Doppler tuning uses $\Delta E_\gamma/E_\gamma\simeq v/c$.
  - $^{57}$Fe (often a $^{57}$Co source) is common; velocity shifts are usually mm s$^{-1}$.
- **Isomer shift $\delta$:**
  - Whole resonance displacement relative to the stated reference, caused by different $s$-electron density at source and absorber nuclei.
  - Helps identify oxidation/electronic state and bonding.
  - For $^{57}$Fe relative to α-Fe, a **more positive shift generally means lower s-electron density at the absorber relative to the reference/source**; Fe(II) commonly has a larger positive shift than Fe(III).
  - State isotope/reference/sign convention because absolute sign is isotope- and convention-dependent.
- **Quadrupole interaction:**
  - An asymmetric electric-field gradient couples to a nuclear quadrupole moment ($I>\tfrac12$), splitting levels.
  - In $^{57}$Fe, the excited $I=\tfrac32$ state divides into $m_I=\pm\tfrac12,\pm\tfrac32$.
  - With unsplit ground $I=\tfrac12$, two transition groups form a doublet.
  - Separation $\Delta E_Q$ reports local symmetry and ligand/electron distribution.
- **Magnetic hyperfine interaction:** internal field Zeeman-splits nuclear levels.
  - For $^{57}$Fe, $I_e=\tfrac32\to I_g=\tfrac12$ permits six $\Delta m_I=0,\pm1$ transitions: a sextet.
  - Spacing reports hyperfine field; magnetic order or rapid relaxation affects the pattern.
- Read spectra: centroid → isomer shift; doublet separation → quadrupole splitting; six-line pattern → magnetic hyperfine field. Multiple sites may superimpose patterns, so line count alone is not species count.

![Mössbauer hyperfine patterns](images/06_mossbauer.svg)

## Syllabus coverage check

- [x] NMR principle/theory, chemical shift, coupling and factors affecting $^1$H NMR.
- [x] $T_1/T_2$, linewidth, exchange/rate processes, first- vs second-order spectra.
- [x] ESR principle, hyperfine structure, zero-field splitting and McConnell relation.
- [x] Mössbauer recoil-free principle, isomer shift, quadrupole and magnetic interactions.

## Local sources

- [Chapter outline/source map](../../physical_outline/06_resonance_spectroscopy.md)
- [e-PG Pathshala: nuclear spin, field interaction and Larmor frequency (PDF)](../../raw_data/03_physical_chemistry/epgp/P08_Physical_Spectroscopy/35_M-35._Nuclear_spins._Interaction_with_a_magnetic_field._Larmor_frequency.pdf)
- [e-PG Pathshala: relaxation mechanisms (PDF)](../../raw_data/03_physical_chemistry/epgp/P08_Physical_Spectroscopy/36_M-36._Mechanisms_of_relaxation__spin-lattice_and_spin-spin.pdf)
- [LibreTexts NMR](../../raw_data/03_physical_chemistry/lt_physical_libretexts/15_14_Nuclear_Magnetic_Resonance_Spectroscopy.md)
- [LibreTexts EPR: spin](../../raw_data/03_physical_chemistry/lt_epr_jenschke/03_2_Electron_spin.md), [hyperfine](../../raw_data/03_physical_chemistry/lt_epr_jenschke/05_4_Hyperfine_Interaction.md), [zero-field splitting](../../raw_data/03_physical_chemistry/specialized_topics/Zero-field_splitting.md)
- [Mössbauer spectroscopy reference](../../raw_data/03_physical_chemistry/specialized_topics/Mössbauer_spectroscopy.md)
