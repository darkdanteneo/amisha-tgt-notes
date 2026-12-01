# 06. Resonance Spectroscopy: NMR, ESR/EPR and Mössbauer

**Exam map:**
- **NMR:** nuclear spin, resonance, chemical shift, coupling/splitting, relaxation/exchange, and first-/second-order spectra.
- **ESR/EPR:** electron-spin resonance and hyperfine pattern.
- **Mössbauer:** recoil-free nuclear γ-resonance and its three hyperfine observables.

## 1. Nuclear magnetic resonance (NMR)

### Principle and resonance

- Spin $I\ne0$: angular momentum $\mathbf I$, magnetic moment $\boldsymbol\mu=\gamma\hbar\mathbf I$; static field $B_0$ → $2I+1$ Zeeman orientations.
- Spin-$\tfrac12$ (e.g. $^1\mathrm H$): $m_I=\pm\tfrac12$, $E_m=-m_I\gamma\hbar B_0$; resonance: $\Delta E=|\gamma|\hbar B_0=h\nu_0$.
- **Larmor frequency:** $\omega_0=|\gamma|B_0$ and $\nu_0=|\gamma|B_0/(2\pi)$.
  - RF absorption: $\Delta m_I=\pm1$.
  - Lower-level Boltzmann excess: $N_l/N_u=e^{\Delta E/k_BT}$; small population difference → low NMR sensitivity.
- **NMR acquisition:**
  - FT-NMR: short RF pulse tips magnetization → decaying free-induction signal → Fourier transform.
  - CW-NMR: sweep frequency or field.

![NMR chemical shift, Zeeman levels and first-order splitting](images/06_nmr_spectra.svg)

### Chemical shift and $^1\mathrm H$ assignment

- Electron shielding: $B_{eff}=B_0(1-\sigma)$. More shielding → upfield/lower $\delta$; deshielding → downfield/higher $\delta$.
- TMS reference: $\delta=0$ ppm;
  $$\delta=\frac{\nu_{sample}-\nu_{TMS}}{\nu_0}\times10^6.$$
  $\Delta\nu$ in Hz depends on field; ppm does not. 300 MHz: 1 ppm = 300 Hz; 600 MHz: 1 ppm = 600 Hz.
- Approximate proton regions; solvent, concentration, H-bonding and substituents shift values:

| Environment | Typical $\delta$ (ppm) | Main cause |
|---|---:|---|
| Simple alkyl | 0.8–2.0 | Ordinary C–H shielding |
| Allylic / next to C=O | 1.7–2.7 | $\pi$ anisotropy / electron withdrawal |
| C–O, C–N, C–X | 3.0–4.5 | Electronegative substituent |
| Alkene | 4.5–6.5 | $\pi$-bond anisotropy |
| Aromatic | 6.5–8.5 | Ring-current deshielding outside ring |
| Aldehyde | 9–10 | Carbonyl anisotropy + withdrawal |
| Carboxylic acid | 10–13 | Strong H-bonding |

- **O–H/N–H:** exchangeable, variable, possibly broad; D$_2$O exchange removes signals. H-bonding usually shifts O–H downfield.
- **Alkynyl H:** relatively shielded by C≡C anisotropy.
- Assignment: shift → environment; integration → relative proton number; multiplicity/$J$ → neighboring spins.

### Spin–spin coupling and factors

- Through-bond scalar coupling $J$: nuclear spin interaction. Equivalent nuclei do not split each other; magnetically equivalent spins couple identically to every other spin.
- **First-order $n+1$ rule:** $n$ equivalent spin-$\tfrac12$ neighbors → $n+1$ lines, Pascal intensities.
  - CH$_3$ next to CH$_2$: triplet 1:2:1.
  - CH$_2$ next to CH$_3$: quartet 1:3:3:1.
  - Adjacent line spacing: $J$ Hz.
- **Splitting by nuclei:**
  - $n$ equivalent spin-$I$ nuclei → generally $2nI+1$ lines; overlap possible.
  - Different sets split successively; e.g. doublet of doublets.
- **Typical vicinal couplings:** alkene trans $^3J_{HH}$ ~12–18 Hz; cis ~6–12 Hz; alkane $^3J$ ~2–12 Hz depending on dihedral angle (Karplus relationship).
  - $J$ depends on bond path, hybridization, electronegativity, dihedral angle, ring constraints and conformation.
  - $J$ is nearly field-independent.

### Relaxation, linewidth and exchange

- RF excitation disturbs equilibrium; relaxation restores it:
  $$M_z(t)=M_0(1-e^{-t/T_1})\quad\text{(saturation recovery)},\qquad
  M_z(t)=M_0(1-2e^{-t/T_1})\quad\text{(ideal inversion recovery)},$$
  $$M_{xy}(t)=M_{xy}(0)e^{-t/T_2}.$$
- $T_1$ (spin–lattice/longitudinal): energy exchange with surroundings; controls recovery and pulse repetition.
- $T_2$ (spin–spin/transverse): loss of phase coherence.
- Static field inhomogeneity shortens $T_2^*$: $1/T_2^*=1/T_2+1/T_2'$.
- Lorentzian half-height linewidth: $\Delta\nu_{1/2}=1/(\pi T_2^*)$ Hz. Shorter $T_2^*$ → broader line.
- **Chemical exchange:**
  - Slow exchange → separate site peaks.
  - Intermediate exchange → broadening/coalescence.
  - Fast exchange → one population-weighted average peak.
  - Equal populations, slow-limit separation $\Delta\nu$ Hz: $k_c\approx\pi\Delta\nu/\sqrt2$ s$^{-1}$.
  - Coalescence: $\Delta G^\ddagger\approx RT_c\ln(k_BT_c/(hk_c))$; $T_c$ in K, $k_c$ in s$^{-1}$, $\kappa=1$.
- **Worked exchange estimate:**
  - Equal-population sites separated by $80$ Hz: $k_c\approx\pi(80)/\sqrt2=178\ {\rm s^{-1}}$.
  - At $T_c=298$ K: $\Delta G^\ddagger=RT_c\ln(k_BT_c/(hk_c))\approx60.1\ {\rm kJ\,mol^{-1}}$ (Eyring, transmission coefficient 1).
  - Estimate only; unequal populations/overlap require full line-shape analysis.

### First-order versus second-order spectra

- Compare shift separation (Hz) with $J$: $\Delta\nu/J\gtrsim10$ → usually weak coupling; first-order $n+1$ rule applicable.
- Smaller ratio (AB vs AX): spin-state mixing, roofing toward partner signal, non-Pascal intensities/spacings. Equivalent A$_2$ spins: no mutual splitting.
- **Example: signals 0.20 ppm apart, with $J=10$ Hz:**
  - At 300 MHz: $\Delta\nu=60$ Hz; $\Delta\nu/J=6$; expect second-order behavior.
  - At 600 MHz: $\Delta\nu=120$ Hz; $\Delta\nu/J=12$; nearer first order.

![Illustrative first-order AX and second-order AB spectra, EPR hyperfine patterns and zero-field splitting](images/06_ab_epr.svg)

## 2. Electron spin resonance (ESR/EPR)

- EPR: unpaired electrons. $S=\tfrac12$: $\Delta E=g\mu_BB_0=h\nu$, $g=h\nu/(\mu_BB_{res})$. Free electron $g_e\approx2.0023$; molecular shifts reflect spin–orbit coupling and environment.
- EPR: usually sweep $B_0$ at fixed microwave frequency.
  - First-derivative trace: resonance at zero crossing.
  - Direction-dependent $g_x,g_y,g_z$ → anisotropic spectra and powder patterns.
- Hyperfine coupling: electron spin $S$ + nuclear spin $I$; $n$ equivalent nuclei → $2nI+1$ lines.
  - $\cdot$CH$_3$: 3 equivalent protons → quartet 1:3:3:1; one $^{14}$N ($I=1$) → triplet.
  - Unequal couplings split successively; spacing $a$: MHz or mT.
- **Example:** at $\nu=9.50$ GHz and $g=2.0023$, $B_{res}=h\nu/(g\mu_B)=0.339$ T. Use SI $h=6.626\times10^{-34}$ J s and $\mu_B=9.274\times10^{-24}$ J T$^{-1}$.
- **McConnell relation:** conjugated $\pi$ radical proton coupling → adjacent carbon spin density: $a_H=Q\rho_C^\pi$. Sign/value of $Q$ depend on convention and radical.
- $S\ge1$: electron–electron dipolar interaction can split levels at zero external field. Spin Hamiltonian:
  $$\mathcal H_{ZFS}=D[S_z^2-S(S+1)/3]+E(S_x^2-S_y^2).$$
  - $D$: axial splitting; $E$: rhombic splitting.
  - $S=1$: three substates; two may remain degenerate at $E=0$.
  - Half-integer spins: Kramers pairs at zero field absent magnetic interactions that split them.

## 3. Mössbauer spectroscopy

- Solid lattice: recoil-free nuclear $\gamma$ emission and resonant absorption → very narrow transitions.
  - Doppler tuning: $\Delta E_\gamma/E_\gamma\simeq v/c$.
  - $^{57}$Fe common (often $^{57}$Co source); velocity shifts usually mm s$^{-1}$.
- **Isomer shift $\delta$:**
  - Whole resonance displacement relative to reference: different $s$-electron density at source/absorber nuclei.
  - Identifies oxidation/electronic state and bonding.
  - For $^{57}$Fe relative to α-Fe, a **more positive shift generally means lower s-electron density at the absorber relative to the reference/source**; Fe(II) commonly has a larger positive shift than Fe(III).
  - State isotope/reference/sign convention; sign depends on isotope and convention.
- **Quadrupole interaction:**
  - Asymmetric electric-field gradient + nuclear quadrupole moment ($I>\tfrac12$) → level splitting.
  - $^{57}$Fe: excited $I=\tfrac32$ → $m_I=\pm\tfrac12,\pm\tfrac32$.
  - Unsplit ground $I=\tfrac12$ → two transition groups: doublet.
  - Separation $\Delta E_Q$: local symmetry and ligand/electron distribution.
- **Magnetic hyperfine interaction:** internal field → nuclear Zeeman splitting.
  - $^{57}$Fe: $I_e=\tfrac32\to I_g=\tfrac12$ allows six $\Delta m_I=0,\pm1$ transitions → sextet.
  - Spacing → hyperfine field; magnetic order/rapid relaxation affect pattern.
- Spectrum: centroid → isomer shift; doublet separation → quadrupole splitting; sextet → magnetic hyperfine field. Multiple sites can superimpose; line count ≠ species count.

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
