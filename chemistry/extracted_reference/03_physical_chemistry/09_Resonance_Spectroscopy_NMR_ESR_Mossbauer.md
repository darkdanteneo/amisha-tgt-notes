# 09. Resonance Spectroscopy: NMR, ESR (EPR), and Mössbauer Spectroscopy

> **Syllabus Coverage (1.c.vi):** Principle & theory of NMR; Chemical shift ($\delta$), shielding/deshielding, spin-spin coupling ($J$), factors influencing $\delta$ and $J$ in $^1\text{H}$-NMR; Spin-spin ($T_2$) & spin-lattice ($T_1$) relaxation processes; Line-width & rate processes (chemical exchange); First-order vs second-order $^1\text{H}$-NMR spectra (AB, AX, AMX, Pascal's triangle); Principle & theory of ESR (EPR), $g$-factor, hyperfine structure, Zero-Field Splitting (ZFS), McConnell relation ($a = Q\rho$); Introduction to Mössbauer spectroscopy (isomer shift, quadrupole splitting, magnetic hyperfine interaction, $^{57}\text{Fe}$ examples).

---

## Part I: Nuclear Magnetic Resonance (NMR) Spectroscopy

### 1. Principle and Quantum-Mechanical Theory of NMR

#### 1.1 Nuclear Spin Angular Momentum and Magnetic Moment
Atomic nuclei possess an intrinsic spin angular momentum $\vec{I}$ characterized by a **nuclear spin quantum number $I$**, which takes integer or half-integer values ($0, 1/2, 1, 3/2, 2, \dots$) depending on the mass number ($A$) and atomic number ($Z$):

| Mass Number ($A$) | Atomic Number ($Z$) | Spin Quantum Number ($I$) | NMR Activity & Examples |
| :--- | :--- | :--- | :--- |
| **Even** | **Even** | $I = 0$ | **NMR inactive:** $^{12}\text{C}, ^{16}\text{O}, ^{32}\text{S}, ^{28}\text{Si}$ |
| **Odd** | **Odd or Even** | Half-integer ($1/2, 3/2, 5/2 \dots$) | **NMR active:** $^1\text{H}, ^{13}\text{C}, ^{15}\text{N}, ^{19}\text{F}, ^{31}\text{P}$ ($I=1/2$); $^{11}\text{B}, ^{23}\text{Na}, ^{35}\text{Cl}$ ($I=3/2$); $^{17}\text{O}$ ($I=5/2$) |
| **Even** | **Odd** | Integer ($0, 1, 2, 3 \dots$) | **If $I>0$**, NMR active; examples include $^2\text{H}$ ($I=1$), $^{14}\text{N}$ ($I=1$), $^{10}\text{B}$ ($I=3$). An integer-spin nucleus with $I=0$ is NMR inactive. |

For any nucleus with $I > 0$:
- Magnitude of spin angular momentum:
  $$|\vec{I}| = \hbar \sqrt{I(I+1)}$$
- Allowed $z$-components (along an external magnetic field $\vec{B}_0 = B_0 \hat{z}$):
  $$I_z = m_I \hbar, \qquad m_I = I, I-1, \dots, -I \quad (2I+1 \text{ degenerate states in zero field})$$
- **Nuclear magnetic dipole moment** $\vec{\mu}$ is proportional to $\vec{I}$:
  $$\vec{\mu} = \gamma \vec{I} = g_N \mu_N \frac{\vec{I}}{\hbar}$$
  where:
  - $\gamma$ is the **magnetogyric (gyromagnetic) ratio** (in $\text{rad T}^{-1}\text{s}^{-1}$; for $^1\text{H}$, $\gamma_H = 2.6752 \times 10^8\text{ rad T}^{-1}\text{s}^{-1}$),
  - $g_N$ is the dimensionless **nuclear $g$-factor** ($g_H = 5.5857$),
  - $\mu_N = \frac{e\hbar}{2 m_p} = 5.0508 \times 10^{-27}\text{ J T}^{-1}$ is the **nuclear magneton** ($m_p \approx 1836 m_e$, making $\mu_N$ ~1836 times smaller than the Bohr magneton $\mu_B$).

#### 1.2 Zeeman Interaction, Larmor Precession, and Resonance Condition
In the presence of a static external magnetic field $\vec{B}_0 = B_0 \hat{z}$, the degeneracy of the $2I+1$ nuclear spin states is lifted (**nuclear Zeeman effect**). The Zeeman Hamiltonian is:
$$\hat{H}_Z = -\hat{\vec{\mu}}\cdot \vec{B}_0 = -\gamma B_0 \hat{I}_z = -g_N \mu_N B_0 \frac{\hat{I}_z}{\hbar}$$
Acting on the spin eigenstate $|I, m_I\rangle$:
$$E_{m_I} = -\gamma \hbar B_0 m_I = -g_N \mu_N B_0 m_I$$

For a spin-$1/2$ nucleus ($I = 1/2$, e.g., $^1\text{H}, ^{13}\text{C}, ^{19}\text{F}, ^{31}\text{P}$):
- Lower-energy state ($\alpha$, aligned with $B_0$, $m_I = +1/2$ for $\gamma > 0$): $E_\alpha = -\frac{1}{2}\gamma\hbar B_0$
- Higher-energy state ($\beta$, opposed to $B_0$, $m_I = -1/2$ for $\gamma > 0$): $E_\beta = +\frac{1}{2}\gamma\hbar B_0$
- Energy separation between adjacent states ($\Delta m_I = \pm 1$ selection rule):
  $$\Delta E = \gamma \hbar B_0 = g_N \mu_N B_0$$

![Nuclear spin Zeeman splitting in an applied magnetic field](images/nmr_spin_splitting_field.png)

**Classical Larmor Precession:** A magnetic dipole $\vec{\mu}$ inclined at angle $\theta$ to $\vec{B}_0$ experiences a torque $\vec{\tau} = \vec{\mu} \times \vec{B}_0$, causing it to precess around $\vec{B}_0$ at the **Larmor angular frequency** $\omega_0$ (or linear frequency $\nu_0$):
$$\omega_0 = \gamma B_0, \qquad \nu_0 = \frac{\omega_0}{2\pi} = \frac{\gamma B_0}{2\pi} = \frac{g_N \mu_N B_0}{h}$$
When an oscillating radiofrequency (RF) magnetic field $B_1$ (polarized perpendicular to $B_0$, in the $xy$-plane) matches $\nu_0$, **resonance absorption** occurs:
$$h\nu_0 = \Delta E = \gamma \hbar B_0$$

![Larmor precession of a nuclear magnetic dipole around B0](images/nmr_larmor_precession.png)

> **Key Reference Frequencies for $^1\text{H}$ ($\gamma_H / 2\pi = 42.577\text{ MHz T}^{-1}$):**
> - $B_0 = 1.41\text{ T} \implies \nu_0 = 60\text{ MHz}$
> - $B_0 = 2.35\text{ T} \implies \nu_0 = 100\text{ MHz}$
> - $B_0 = 7.05\text{ T} \implies \nu_0 = 300\text{ MHz}$
> - $B_0 = 9.39\text{ T} \implies \nu_0 = 400\text{ MHz}$
> - $B_0 = 11.74\text{ T} \implies \nu_0 = 500\text{ MHz}$
> - For $^{13}\text{C}$, $\gamma_C / \gamma_H \approx 1/4$ ($\approx 10.71\text{ MHz T}^{-1}$, so $^{13}\text{C}$ resonates at $100.6\text{ MHz}$ when $^1\text{H}$ is at $400\text{ MHz}$).

#### 1.3 Boltzmann Population Distribution and NMR Sensitivity
At thermal equilibrium ($T$), the ratio of upper ($\beta$) to lower ($\alpha$) spin populations is governed by the Boltzmann distribution:
$$\frac{N_\beta}{N_\alpha} = \exp\left(-\frac{\Delta E}{k_B T}\right) = \exp\left(-\frac{\gamma \hbar B_0}{k_B T}\right) \approx 1 - \frac{\gamma \hbar B_0}{k_B T} \qquad (\text{since } \Delta E \ll k_B T)$$
The fractional population excess in the lower state is:
$$\frac{N_\alpha - N_\beta}{N_\alpha + N_\beta} \approx \frac{\Delta E}{2 k_B T} = \frac{\gamma \hbar B_0}{2 k_B T}$$

**Worked Numerical Example (Population Excess at $9.39\text{ T}$, $400\text{ MHz}$, $298\text{ K}$):**
$$\Delta E = h\nu = (6.626 \times 10^{-34}\text{ J s})(4.00 \times 10^8\text{ s}^{-1}) = 2.65 \times 10^{-25}\text{ J}$$
$$k_B T = (1.3806 \times 10^{-23}\text{ J K}^{-1})(298\text{ K}) = 4.11 \times 10^{-21}\text{ J}$$
$$\frac{\Delta E}{k_B T} = \frac{2.65 \times 10^{-25}}{4.11 \times 10^{-21}} = 6.44 \times 10^{-5}$$
Thus $\frac{N_\beta}{N_\alpha} \approx 1 - 6.44 \times 10^{-5} = 0.999936$, i.e., for every $1{,}000{,}000$ spins in $\beta$, there are only $1{,}000{,}064$ spins in $\alpha$! This tiny excess ($\sim 32\text{ ppm}$ of total spins) explains why NMR is inherently much less sensitive than UV-Vis, IR, or EPR, and why **higher magnetic fields $B_0$** (and lower $T$) directly boost sensitivity ($\text{SNR} \propto B_0^{3/2}$).

#### 1.4 CW-NMR vs FT-NMR Instrumentation
- **Continuous Wave (CW) NMR:** Sweeps either $B_0$ (field-sweep) at fixed RF frequency (e.g., $60\text{ MHz}$) or sweeps frequency at fixed $B_0$, recording one frequency at a time. Slow; poor SNR for insensitive nuclei ($^{13}\text{C}$).
- **Fourier Transform (FT) NMR:** Uses a superconducting magnet (cooled by liquid He and liquid $\text{N}_2$) at fixed $B_0$ and irradiates the sample with a short, intense, broadband RF pulse ($\sim \mu\text{s}$, covering all chemical shifts simultaneously via uncertainty relation $\Delta \nu \approx 1/\tau_p$). The nuclei tip into the $xy$-plane and precess, inducing a **Free Induction Decay (FID)** $S(t)$ in the receiver coil. Fourier transformation converts the time-domain FID into the frequency-domain spectrum:
  $$S(\omega) = \int_0^\infty S(t) e^{-i\omega t}\,dt$$
  Multiple scans ($N$) are co-added to achieve the **Fellgett (multiplex) SNR gain** proportional to $\sqrt{N}$.

| CW-NMR Schematic | FT-NMR Superconducting Spectrometer |
| :---: | :---: |
| ![CW NMR spectrometer schematic](images/nmr_cw_spectrometer.png) | ![FT NMR superconducting spectrometer schematic](images/nmr_ft_spectrometer.png) |

---

### 2. Chemical Shift ($\delta$), Shielding, and Deshielding

#### 2.1 Electronic Shielding ($\sigma$) and Effective Field
A nucleus inside a molecule is surrounded by circulating electrons. Under an applied magnetic field $B_0$, the induced orbital motion of electrons generates a secondary induced magnetic field $B_{\text{ind}}$ opposing $B_0$ (diamagnetic shielding, Lenz's law). Thus, the **effective local magnetic field** felt by the nucleus is:
$$B_{\text{eff}} = B_{\text{loc}} = B_0(1 - \sigma)$$
where $\sigma$ is the **nuclear shielding (screening) constant** (dimensionless, $\sim 10^{-5}$ to $10^{-6}$). The resonance frequency becomes:
$$\nu = \frac{\gamma B_0}{2\pi}(1 - \sigma)$$

The total shielding constant is decomposed into three contributions (Ramsey's formulation):
$$\sigma = \sigma_{\text{dia}}^{\text{local}} + \sigma_{\text{para}}^{\text{local}} + \sigma_{\text{other}}$$
1. **$\sigma_{\text{dia}}^{\text{local}}$ (Local diamagnetic shielding, $> 0$):** Circulation of spherical $s$-electrons around the nucleus, given by the **Lamb formula**:
   $$\sigma_{\text{dia}} = \frac{e^2 \mu_0}{3 m_e} \int_0^\infty r \rho(r)\,dr$$
   Increases with local electron density around the proton.
2. **$\sigma_{\text{para}}^{\text{local}}$ (Local paramagnetic deshielding, $< 0$):** Mixing of ground and low-lying excited electronic states by $B_0$ when electrons occupy non-spherical ($p, d$) orbitals ($\sigma_{\text{para}} \propto -1/\Delta E$). Negligible for $^1\text{H}$ (large $1s \to 2p$ gap), dominant for $^{13}\text{C}, ^{15}\text{N}, ^{19}\text{F}$ (explaining their wide $\delta$ ranges).
3. **$\sigma_{\text{other}}$:** Neighbouring group magnetic anisotropy ($\sigma_{\text{anis}}$), ring currents ($\sigma_{\text{ring}}$), electric field effects, and solvent/H-bonding effects.

#### 2.2 The $\delta$-Scale and Reference Standards (TMS and DSS)
To eliminate dependence on spectrometer operating frequency $\nu_0$, chemical shifts are measured relative to **Tetramethylsilane (TMS)**, $\text{Si(CH}_3)_4$:
$$\delta\text{ (ppm)} = \frac{\nu_{\text{sample}} - \nu_{\text{TMS}}}{\nu_0\text{ (in MHz)}} = \frac{\nu_{\text{sample}} - \nu_{\text{TMS}}}{\nu_{\text{TMS}}} \times 10^6$$
*(Legacy $\tau$-scale: $\tau = 10 - \delta$.)*

**Why TMS is the ideal $^1\text{H}$ and $^{13}\text{C}$ reference:**
1. Silicon is less electronegative than carbon ($\chi_{\text{Si}} = 1.90 < \chi_{\text{C}} = 2.55$), so the 12 methyl protons are **strongly shielded** ($\delta = 0.00\text{ ppm}$), appearing upfield of almost all organic protons.
2. Gives a **single, sharp, intense peak** (12 equivalent protons).
3. Chemically inert, volatile (b.p. $27\,^\circ\text{C}$, easily removed), soluble in most organic solvents.
4. For aqueous ($\text{D}_2\text{O}$) solutions, **DSS** (sodium 2,2-dimethyl-2-silapentane-5-sulfonate, $\text{(CH}_3)_3\text{Si(CH}_2)_3\text{SO}_3\text{Na}$) or TSP is used at $\delta = 0.00\text{ ppm}$.

> **Exam Trap — Frequency vs $\delta$:**
> - $\delta$ (in **ppm**) is **independent** of $B_0$ ($\nu_0$).
> - Peak separation in **Hz** ($\Delta \nu = \Delta \delta \times \nu_0\text{ (MHz)}$) is **directly proportional** to $B_0$.
> - Coupling constant $J$ (in **Hz**) is **independent** of $B_0$.
> - **Directionality:** **Left = Downfield = Deshielded = Higher $\delta$ = Higher $\nu$ = Lower $\sigma$**. **Right = Upfield = Shielded = Lower $\delta$ = Lower $\nu$ = Higher $\sigma$**.

#### 2.3 Factors Influencing Chemical Shift ($\delta$) in $^1\text{H}$-NMR

1. **Inductive / Electronegativity Effect:**
   Electron-withdrawing groups ($-\text{F}, -\text{OR}, -\text{Cl}, -\text{Br}, -\text{NR}_2$) pull electron density away from nearby C–H bonds, reducing $\sigma_{\text{dia}}$ and **deshielding** the proton (higher $\delta$). Effect decreases rapidly with distance (typically negligible beyond 3 bonds).
   - $\text{CH}_4$ ($0.23$) $\to$ $\text{CH}_3\text{I}$ ($2.16$) $\to$ $\text{CH}_3\text{Br}$ ($2.68$) $\to$ $\text{CH}_3\text{Cl}$ ($3.05$) $\to$ $\text{CH}_3\text{F}$ ($4.26\text{ ppm}$).
   - Successive halogen substitution: $\text{CH}_3\text{Cl}$ ($3.05$) $\to$ $\text{CH}_2\text{Cl}_2$ ($5.30$) $\to$ $\text{CHCl}_3$ ($7.27\text{ ppm}$).

2. **Hybridization ($s$-character):**
   Higher $s$-character at carbon increases carbon electronegativity ($\text{sp} > \text{sp}^2 > \text{sp}^3$). Predicted inductive order would be $\text{sp} > \text{sp}^2 > \text{sp}^3$, **BUT** experimental $\delta$ order is:
   $$\delta(\text{sp}^2\text{ alkene, } 4.5\text{–}6.5\text{ ppm}) > \delta(\text{sp alkyne, } 1.8\text{–}3.1\text{ ppm}) > \delta(\text{sp}^3\text{ alkane, } 0.8\text{–}1.8\text{ ppm})$$
   This anomaly for alkynes is explained by **magnetic anisotropy**!

3. **Magnetic Anisotropy (Through-Space Induced Fields):**
   In $\pi$-bonded systems (and strained C–C bonds), circulation of $\pi$-electrons is anisotropic (depends on molecular orientation relative to $B_0$), creating distinct **shielding ($+$)** and **deshielding ($-$)** cones:
   - **Alkenes ($\text{C=C}$, $\delta = 4.5\text{–}6.5\text{ ppm}$):** When the $\text{C=C}$ plane is perpendicular to $B_0$, $\pi$-circulation produces an induced field that **reinforces** $B_0$ at the vinyl protons (outside the shielding cone) $\implies$ strong **deshielding**.
   - **Alkynes ($\text{C}\equiv\text{C}$, $\delta = 1.8\text{–}3.1\text{ ppm}$):** Cylindrical $\pi$-electron cloud circulates around the bond axis when aligned with $B_0$, generating an induced field that **opposes** $B_0$ along the molecular axis where the acetylenic proton sits $\implies$ **shielding** (appears upfield of alkenes!).
   - **Aldehydes / Carbonyls ($\text{C=O}$, $\text{RCHO}$ $\delta = 9.0\text{–}10.5\text{ ppm}$):** Both strong electronegativity of oxygen AND the $\pi$-anisotropy deshielding cone reinforce $B_0$ at the aldehydic proton $\implies$ extreme downfield shift.
   - **Aromatic Ring Current ($\delta = 6.5\text{–}8.5\text{ ppm}$):** In planar conjugated $(4n+2)\pi$ Hückel aromatics (e.g., benzene), $B_0$ induces a **diamagnetic (diatropic) ring current**. Outside the ring (at aryl protons), $B_{\text{ind}}$ reinforces $B_0$ (**deshielding**, $\delta \approx 7.27\text{ ppm}$); directly above/below the center of the ring (inside the cone), $B_{\text{ind}}$ opposes $B_0$ (**shielding**).
     - *Classic proof:* In **[18]-annulene**, the 12 outer protons resonate at $\delta = +9.28\text{ ppm}$ (deshielded), while the 6 inner protons inside the ring cavity resonate at $\delta = -2.99\text{ ppm}$ (strongly shielded)! Similarly, in bridged paracyclophanes, methylene protons held over the $\pi$-cloud shift upfield to $\delta \approx 0.5\text{–}0.7\text{ ppm}$.
     - *Antiaromatic $4n\pi$ systems* exhibit a **paratropic** ring current (reversed shielding/deshielding zones).
   - **C–C Single Bonds (Cyclohexane):** The C–C $\sigma$-bond has a shielding cone along the bond axis and a deshielding region perpendicular to it, causing **equatorial protons** ($\delta \approx 1.6\text{ ppm}$) in rigid cyclohexanes to be $\sim 0.4\text{–}0.5\text{ ppm}$ more **deshielded** than **axial protons** ($\delta \approx 1.1\text{ ppm}$).

| Alkene Anisotropy | Alkyne Anisotropy | Carbonyl Anisotropy |
| :---: | :---: | :---: |
| ![Alkene magnetic anisotropy](images/nmr_anisotropy_alkene.png) | ![Alkyne magnetic anisotropy](images/nmr_anisotropy_alkyne.png) | ![Carbonyl magnetic anisotropy](images/nmr_anisotropy_carbonyl.png) |

| Benzene Ring Current | Paracyclophane Shielding Zone | Cyclohexane C–C Anisotropy |
| :---: | :---: | :---: |
| ![Benzene ring current deshielding](images/nmr_anisotropy_benzene_ring_current.png) | ![Paracyclophane shielding above benzene ring](images/nmr_paracyclophane_ring_current.png) | ![C-C bond anisotropy in cyclohexane](images/nmr_anisotropy_cc_cyclohexane.png) |

4. **Hydrogen Bonding:**
   Hydrogen bonding polarizes the $\text{O–H}$ or $\text{N–H}$ bond, withdrawing electron density from H and strongly **deshielding** it:
   - **Intermolecular H-bonding** (alcohols, amines, phenols): $\delta$ is **concentration- and temperature-dependent**. Dilution in $\text{CCl}_4$ or $\text{CDCl}_3$ breaks H-bonds, shifting $\text{OH}$ upfield (e.g., $\delta \approx 5\text{ ppm} \to 0.5\text{–}1.0\text{ ppm}$).
   - **Intramolecular H-bonding** (e.g., salicylaldehyde, *o*-hydroxyacetophenone, enols of $\beta$-diketones): forms a stable 6-membered chelate ring; $\delta$ is **strongly downfield ($\delta = 10\text{–}16\text{ ppm}$)** and **independent of dilution**.
   - **Carboxylic acids ($\text{RCOOH}$):** Form tight H-bonded dimers even in dilute solution $\implies \delta = 10\text{–}13\text{ ppm}$.

5. **Resonance / Conjugation:**
   - Electron-donating groups ($-\text{OCH}_3, -\text{NH}_2$) increase $\pi$-electron density at *ortho* and *para* carbons $\implies$ **upfield shift** ($\delta \approx 6.5\text{–}6.9\text{ ppm}$).
   - Electron-withdrawing groups ($-\text{NO}_2, -\text{CHO}, -\text{CN}$) decrease $\pi$-electron density at *ortho* and *para* carbons $\implies$ **downfield shift** ($\delta \approx 7.8\text{–}8.3\text{ ppm}$).

#### 2.4 Comprehensive $^1\text{H}$-NMR Chemical Shift Table
| Proton Type | Structure | Typical $\delta$ (ppm) | Key Notes |
| :--- | :--- | :--- | :--- |
| Cyclopropane | $\text{c-C}_3\text{H}_6$ | $0.2$ | Ring current / bent bond shielding |
| Primary alkyl | $\text{R–CH}_3$ | $0.8\text{–}1.0$ | Most shielded common alkane |
| Secondary / Tertiary alkyl | $\text{R}_2\text{CH}_2$, $\text{R}_3\text{CH}$ | $1.2\text{–}1.7$ | $\text{CH} > \text{CH}_2 > \text{CH}_3$ |
| Allylic / Benzylic / $\alpha$-to-$\text{C=O}$ | $\text{C=C–CH}_3$, $\text{Ar–CH}_3$, $\text{RCO–CH}_3$ | $1.6\text{–}2.6$ | $\text{Ar–CH}_3 \approx 2.3$; $\text{RCOCH}_3 \approx 2.1$ |
| Terminal alkyne | $\text{R–C}\equiv\text{C–H}$ | $1.8\text{–}3.1$ | Shielded by $\pi$-cylinder |
| $\alpha$ to heteroatom ($\text{N, O, X}$) | $\text{R–CH}_2\text{–N/O/X}$ | $2.5\text{–}4.5$ | $\text{–OCH}_3 \approx 3.3\text{–}3.9$; $\text{–COOCH}_3 \approx 3.7$; $\text{–OCOCH}_3 \approx 2.0$ |
| Vinylic (alkene) | $\text{C=C–H}$ | $4.5\text{–}6.5$ | Conjugation with $\text{C=O}$ shifts $\beta$-H to $\sim 6.5\text{–}7.5$ |
| Aromatic | $\text{Ar–H}$ | $6.5\text{–}8.5$ | Benzene $= 7.27$; heteroaromatics $6.0\text{–}9.0$ |
| Aldehydic | $\text{R–CHO}$ | $9.0\text{–}10.5$ | Sharp/split ($J \approx 1\text{–}3\text{ Hz}$ with $\alpha$-CH) |
| Hydroxyl / Amino / Amide | $\text{ROH, RNH}_2$, $\text{RCONHR}$ | $0.5\text{–}5.5$ ($\text{OH, NH}$); $5\text{–}8$ ($\text{CONH}$) | Variable; broad; disappears on $\text{D}_2\text{O}$ shake |
| Phenolic / Enolic / Carboxylic | $\text{ArOH, C=C(OH), RCOOH}$ | $4\text{–}8$ ($\text{ArOH}$); $10\text{–}13$ ($\text{COOH}$); $11\text{–}16$ (chelated enol) | Disappears on $\text{D}_2\text{O}$ shake |

#### 2.5 Chemical Equivalence vs Magnetic Equivalence
- **Homotopic protons:** Interconvertible by a proper rotation axis ($C_n$); **chemically equivalent** in all environments (chiral and achiral).
- **Enantiotopic protons:** Interconvertible only by an improper axis ($S_n$, $\sigma$, or $i$); **chemically equivalent** in achiral solvents (same $\delta$), non-equivalent in chiral solvents/chiral shift reagents.
- **Diastereotopic protons:** Not related by any symmetry operation (e.g., $\text{CH}_2$ protons adjacent to a stereocenter, or `cis`/`trans` protons on $\text{CH}_2\text{=CHX}$); **chemically non-equivalent** ($\delta_a \neq \delta_b$) and split each other!

![Flowchart for determining homotopic, enantiotopic, and chemically non-equivalent protons](images/nmr_chemical_equivalence_flowchart.png)

- **Magnetic Equivalence:** Two nuclei are **magnetically equivalent** if and only if:
  1. They are chemically equivalent (same $\delta$), **AND**
  2. They couple identically ($J_{AX} = J_{A'X}$) to *every* other magnetically active nucleus in the molecule.
  *Classic trap:* In *para*-disubstituted benzenes ($\text{X–C}_6\text{H}_4\text{–Y}$) or 1,1-difluoroethene ($\text{H}_2\text{C=CF}_2$), the two $\text{H}_a$ protons are **chemically equivalent** by symmetry, **but magnetically non-equivalent** because $J_{\text{ortho}} \neq J_{\text{para}}$ (or $J_{\text{cis-HF}} \neq J_{\text{trans-HF}}$). Hence they form an $\text{AA}'\text{BB}'$ or $\text{AA}'\text{XX}'$ second-order spin system rather than $\text{A}_2\text{X}_2$!

---

### 3. Spin-Spin Coupling ($J$) and Factors Influencing $J$

#### 3.1 Mechanism and the $(n+1)$ Rule / Pascal's Triangle
Direct through-space dipolar coupling averages to zero in rapidly tumbling isotropic liquids. Observed scalar $J$-coupling in solution is **transmitted through bonding electrons** primarily via the **Fermi contact interaction** (electron spin polarization in $s$-orbitals).
- **Reciprocity:** If nucleus A splits B by $J_{AB}$, B splits A by the exact same $J_{AB}$ (in Hz).
- **$(n+1)$ Rule (First-order spectra):** A nucleus coupled to $n$ magnetically equivalent spin-$1/2$ neighbors splits into **$n + 1$ lines** (general formula: $2nI + 1$) with intensity ratios given by binomial coefficients $\binom{n}{k}$ (**Pascal's triangle**):
  - $n=0$: singlet ($1$)
  - $n=1$: doublet ($1:1$)
  - $n=2$: triplet ($1:2:1$)
  - $n=3$: quartet ($1:3:3:1$)
  - $n=4$: quintet ($1:4:6:4:1$)
  - $n=5$: sextet ($1:5:10:10:5:1$)
  - $n=6$: septet ($1:6:15:20:15:6:1$)
- **Coupling to multiple non-equivalent sets:** Multiplicity $= (n_1 + 1)(n_2 + 1)\cdots$ (e.g., **doublet of doublets (dd)** when $J_1 \neq J_2$). If $J_1 \approx J_2$, lines overlap to mimic $(n_1 + n_2 + 1)$ lines.

![Pascal's triangle and first-order multiplet splitting patterns](images/nmr_pascals_triangle_splitting.png)

#### 3.2 Factors Influencing Coupling Constant ($J$)
1. **Number of Bonds ($^nJ$):** Generally $|^1J| \gg |^2J|, |^3J| > |^4J| > |^5J|$.
   - $^1J_{\text{C–H}} \approx 125\text{ Hz}\ (sp^3),\ 160\text{ Hz}\ (sp^2),\ 250\text{ Hz}\ (sp)$ — directly proportional to $\%s$-character ($^1J_{\text{CH}} \approx 500 \times f_s$).
2. **Geminal Coupling ($^2J_{HH}$, two bonds, $\text{H–C–H}$):**
   - Only observed when the two protons are diastereotopic (chemically non-equivalent). Typically $-10$ to $-18\text{ Hz}$ ($sp^3$), $0$ to $+3\text{ Hz}$ ($sp^2$ terminal $=\text{CH}_2$).
   - **Angle dependence:** Decreasing the $\text{H–C–H}$ bond angle increases $s$-character in the C–H bonds and moves $^2J_{HH}$ toward more positive values (less negative magnitude in small rings: cyclopropane $|^2J| \approx 4\text{ Hz}$, cyclobutane $\approx 9\text{ Hz}$, cyclopentane $\approx 11\text{ Hz}$, cyclohexane $\approx 13\text{ Hz}$).
   - **Electronegative substituents:** Move $^2J$ toward more positive values (smaller magnitude in $sp^3$).
3. **Vicinal Coupling ($^3J_{HH}$, three bonds, $\text{H–C–C–H}$): The Karplus Equation:**
   Martin Karplus showed that $^3J_{HH}$ depends strongly on the **dihedral (torsion) angle $\phi$** between the two C–H bonds because orbital overlap between C–H $\sigma$ orbitals is maximum at $\phi = 0^\circ$ and $180^\circ$ and minimum at $\phi = 90^\circ$:
   $$^3J_{HH}(\phi) = \begin{cases} A\cos^2\phi - B\cos\phi + C \\ \text{Simplified Karplus: } 8.5\cos^2\phi - 0.28\text{ Hz} & (0^\circ \le \phi \le 90^\circ) \\ \phantom{\text{Simplified Karplus: }} 9.5\cos^2\phi - 0.28\text{ Hz} & (90^\circ \le \phi \le 180^\circ) \end{cases}$$
   - **Typical values in cyclohexane chair:**
     - **Diaxial ($J_{aa}$, $\phi \approx 180^\circ$):** $8\text{–}13\text{ Hz}$ (large!)
     - **Axial-equatorial ($J_{ae}$, $\phi \approx 60^\circ$):** $2\text{–}5\text{ Hz}$ (small)
     - **Diequatorial ($J_{ee}$, $\phi \approx 60^\circ$):** $2\text{–}5\text{ Hz}$ (small)
   - **Alkenes:** $^3J_{\text{trans}}$ ($\phi = 180^\circ$, $12\text{–}18\text{ Hz}$) $>$ $^3J_{\text{cis}}$ ($\phi = 0^\circ$, $6\text{–}12\text{ Hz}$) $\gg$ $^2J_{\text{gem}}$ ($0\text{–}3\text{ Hz}$).
   - **Substituent electronegativity:** Electronegative groups attached to the $\text{H–C–C–H}$ fragment *decrease* $^3J_{HH}$.
   - **C–C bond length / ring size:** Shorter C–C bond or larger $\text{C=C–H}$ valence angle increases $^3J_{HH}$ (cyclopropene $0\text{–}2\text{ Hz}$ < cyclobutene $2\text{–}4\text{ Hz}$ < cyclopentene $5\text{–}7\text{ Hz}$ < cyclohexene $8\text{–}11\text{ Hz}$).

![Karplus orbital overlap at 0, 90, and 180 degrees dihedral angle](images/nmr_karplus_orbital_overlap.png)

4. **Aromatic & Long-Range Coupling ($^4J, ^5J$):**
   - **Aromatic protons:** $^3J_{\text{ortho}} = 7\text{–}10\text{ Hz}$, $^4J_{\text{meta}} = 1\text{–}3\text{ Hz}$, $^5J_{\text{para}} = 0\text{–}1\text{ Hz}$.
   - **Allylic ($^4J$, $\text{H–C=C–C–H}$):** $0\text{–}3\text{ Hz}$ (via $\sigma$-$\pi$ hyperconjugation).
   - **W-coupling ($^4J$ in rigid saturated bicyclics):** $1\text{–}2\text{ Hz}$ (up to $7\text{ Hz}$ in strained bicyclo[1.1.1]pentanes) when the four bonds $\text{H–C–C–C–H}$ adopt a coplanar "W" (all-trans zigzag) conformation.

![Aromatic ortho, meta, and para proton coupling constants](images/nmr_aromatic_coupling_constants.png)

---

### 4. Relaxation Processes ($T_1$ and $T_2$), Bloch Equations, and Line-Width

Without relaxation, resonant RF irradiation would rapidly equalize $N_\alpha$ and $N_\beta$ (**saturation**), causing the NMR signal to vanish. Let $n = N_\alpha - N_\beta$ and $n_0$ be its thermal equilibrium value.

#### 4.1 Spin-Lattice (Longitudinal) Relaxation ($T_1$)
- **Mechanism:** Radiationless energy transfer from excited nuclear spins to the surrounding molecular environment (**lattice**), restoring the $z$-component of net magnetization $M_z \to M_0$ (and $n \to n_0$).
- **Kinetic derivation:** Let $W_\downarrow$ and $W_\uparrow$ be the downward and upward radiationless transition probabilities induced by fluctuating local magnetic fields matching $\nu_0$:
  $$\frac{dn}{dt} = -2 W_\uparrow N_\alpha + 2 W_\downarrow N_\beta$$
  At equilibrium ($\frac{dn}{dt}=0$), $W_\downarrow / W_\uparrow = N_\alpha^0 / N_\beta^0 = e^{\Delta E/k_B T} \neq 1$, so downward transitions are slightly favored. Expanding with $N = N_\alpha + N_\beta$ gives the first-order relaxation ODE:
  $$\frac{dn}{dt} = -\frac{n - n_0}{T_1}, \qquad \frac{1}{T_1} = W_\downarrow + W_\uparrow$$
  With simultaneous RF irradiation (upward/downward stimulated transition probability $P$):
  $$\frac{dn}{dt} = -2Pn - \frac{n - n_0}{T_1} \implies n_{\text{ss}} = \frac{n_0}{1 + 2PT_1}$$
  - If $2PT_1 \gg 1$ ($T_1$ very long or RF power too high), $n_{\text{ss}} \to 0$ (**saturation**).
  - **Sources of fluctuating fields for $T_1$:**
    1. **Magnetic dipole-dipole interaction** with neighboring nuclei (dominant for $I = 1/2$ in liquids; scales as $\gamma^2 \gamma'^2 r^{-6}$).
    2. **Chemical Shift Anisotropy (CSA)** (scales as $B_0^2$; important at high fields for $^{13}\text{C}, ^{31}\text{P}$).
    3. **Spin-rotation** (small mobile molecules in gas/non-viscous liquid).
    4. **Electric quadrupolar relaxation** (dominant and extremely fast for $I \ge 1$ nuclei like $^{14}\text{N}, ^{35}\text{Cl}, ^{2}\text{H}$).
    5. **Paramagnetic species** (e.g., dissolved $\text{O}_2$, $\text{Fe}^{3+}$, $\text{Cu}^{2+}$; huge $\mu_e$ drastically shortens $T_1$ and $T_2$, broadening lines).

#### 4.2 Spin-Spin (Transverse) Relaxation ($T_2$) and Correlation Time ($\tau_c$)
- **Mechanism:** Loss of phase coherence of spins precessing in the $xy$-plane ($M_{xy} \to 0$) via:
  1. **Mutual spin flip-flops** (one spin flips $\alpha \to \beta$ while a neighbor flips $\beta \to \alpha$; conserves total spin energy, so **no energy goes to the lattice**, i.e., entropy-driven dephasing).
  2. **Secular (low-frequency) magnetic field fluctuations** causing different spins to precess at slightly different Larmor frequencies.
- Because any $T_1$ process also destroys $xy$-phase coherence, **$T_2 \le T_1$** always (strictly $T_2 \le 2T_1$, and typically $T_2 \le T_1$).
- **Bloch Equations (in rotating frame at $\Delta \omega = \omega_0 - \omega_{\text{rf}}$):**
  $$\frac{dM_x}{dt} = \Delta\omega M_y - \frac{M_x}{T_2}, \qquad \frac{dM_y}{dt} = -\Delta\omega M_x + \gamma B_1 M_z - \frac{M_y}{T_2}, \qquad \frac{dM_z}{dt} = -\gamma B_1 M_y - \frac{M_z - M_0}{T_1}$$
- **Dependence on Rotational Correlation Time ($\tau_c = \frac{4\pi \eta r^3}{3 k_B T}$):**
  - **Extreme narrowing / fast tumbling ($\omega_0 \tau_c \ll 1$, small molecules in low-viscosity liquids):** $T_1 \approx T_2$ (seconds; sharp lines).
  - **Minimum in $T_1$** occurs when molecular tumbling frequency matches Larmor frequency: $\omega_0 \tau_c \approx 1$.
  - **Slow tumbling / solids ($\omega_0 \tau_c \gg 1$):** $T_1$ becomes very long (minutes–hours), while $T_2$ becomes very short ($\mu\text{s}$), yielding very broad solid-state spectra.

#### 4.3 Spectral Line-Width ($\Delta \nu_{1/2}$)
For a Lorentzian NMR absorption line in the unsaturated regime, the **full width at half maximum (FWHM)** is governed by the transverse relaxation time $T_2$ (and magnet inhomogeneity $\Delta B_0$):
$$\frac{1}{T_2^*} = \frac{1}{T_2} + \frac{1}{T_{2,\text{inhom}}} = \frac{1}{T_2} + \gamma \Delta B_0$$
$$\Delta \nu_{1/2} = \frac{1}{\pi T_2^*} \quad (\text{in Hz}), \qquad \Delta \omega_{1/2} = \frac{2}{T_2^*} \quad (\text{in rad s}^{-1})$$
*(Check: via Heisenberg uncertainty $\Delta E \Delta t \approx \hbar$, $\Delta \nu \approx \frac{1}{2\pi \tau}$, giving Lorentzian FWHM $\Delta \nu_{1/2} = \frac{1}{\pi T_2^*}$. For $T_2^* = 1.6\text{ s}$, $\Delta \nu_{1/2} \approx 0.20\text{ Hz}$.)*

---

### 5. Rate Processes and Chemical Exchange (Dynamic / VT-NMR)

When a nucleus exchanges between two chemically distinct sites $A \underset{k}{\overset{k}{\rightleftharpoons}} B$ with resonance frequencies $\nu_A$ and $\nu_B$ ($\Delta \nu = |\nu_A - \nu_B|$ in Hz) and exchange rate constant $k$ ($\text{s}^{-1}$):

1. **Slow Exchange ($k \ll \pi \Delta \nu / \sqrt{2}$):**
   Two separate sharp signals at $\nu_A$ and $\nu_B$. As $T$ increases and $k$ rises, each line broadens by **uncertainty broadening**:
   $$\Delta \nu_{1/2,\text{exch}} = \Delta \nu_{1/2,0} + \frac{k}{\pi}$$
2. **Coalescence ($k = k_c$):**
   The two signals broaden and merge into a single flat-topped peak at the average frequency $(\nu_A + \nu_B)/2$. For equally populated uncoupled sites, the exact **coalescence rate constant** is:
   $$k_c = \frac{\pi \Delta \nu}{\sqrt{2}} \approx 2.22\,\Delta \nu$$
   *(For an AB coupled doublet coalescence: $k_c = \frac{\pi}{\sqrt{2}}\sqrt{\Delta \nu^2 + 6 J_{AB}^2}$.)*
   Using the **Eyring equation**, the free energy of activation $\Delta G^\ddagger$ at the coalescence temperature $T_c$ is obtained directly:
   $$k_c = \kappa \frac{k_B T_c}{h} \exp\left(-\frac{\Delta G^\ddagger}{RT_c}\right) \implies \Delta G^\ddagger = RT_c \ln\left(\frac{k_B T_c}{h k_c}\right) = 19.14\,T_c \left(10.32 + \log_{10}\frac{T_c}{k_c}\right)\text{ J mol}^{-1}$$
3. **Fast Exchange ($k \gg \pi \Delta \nu / \sqrt{2}$):**
   A single sharp signal at the population-weighted average frequency $\bar{\nu} = p_A \nu_A + p_B \nu_B$, with line-width narrowing as:
   $$\Delta \nu_{1/2} \approx \Delta \nu_{1/2,0} + \frac{\pi (\Delta \nu)^2}{2k}$$

**Classic Examples:**
- **Cyclohexane ring inversion ($\Delta G^\ddagger \approx 43\text{ kJ mol}^{-1}$):** At $298\text{ K}$, $k \sim 10^5\text{ s}^{-1} \gg k_c \implies$ single sharp peak at $\delta = 1.43\text{ ppm}$. Cooling below $T_c \approx -60\,^\circ\text{C}$ (at $60\text{ MHz}$) to $-100\,^\circ\text{C}$ freezes ring flip and resolves **axial ($\delta 1.1\text{ ppm}$)** and **equatorial ($\delta 1.6\text{ ppm}$)** signals.
- **N,N-Dimethylformamide (DMF) amide C–N rotation ($\Delta G^\ddagger \approx 88\text{ kJ mol}^{-1}$):** At $298\text{ K}$, hindered rotation gives **two distinct $\text{CH}_3$ singlets** ($\delta \approx 2.88$ and $2.97\text{ ppm}$); heating above $T_c \approx 120\,^\circ\text{C}$ coalesces them into one singlet.
- **Alcohol OH proton exchange:** Trace acid/base catalyzes rapid intermolecular $\text{H}^+$ exchange $\implies$ OH appears as a broad singlet and $\text{CH}_2\text{–OH}$ coupling vanishes; in ultra-dry DMSO-$d_6$, OH couples cleanly ($^3J \approx 5\text{ Hz}$).

---

### 6. First-Order vs Second-Order $^1\text{H}$-NMR Spectra (Quantum Treatment of Two-Spin Systems)

#### 6.1 Pople Spin-System Notation & Criterion
- **Chemically different nuclei** with $\Delta \nu / J \ge 10$ are labeled with widely separated letters: **AX, AMX, $\text{A}_2\text{X}_3$** $\implies$ **First-order spectra** (obeys $(n+1)$ rule, equal intensities in doublets, symmetric multiplets centered at $\nu_A, \nu_X$).
- **Strongly coupled nuclei** with $\Delta \nu / J < 10$ are labeled with adjacent letters: **AB, $\text{AB}_2$, $\text{A}_2\text{B}$, ABX, ABC** $\implies$ **Second-order spectra** (distorted intensities/"roofing", extra lines, chemical shifts NOT at simple midpoint).
- Chemically equivalent but magnetically non-equivalent nuclei use primes: **$\text{AA}'\text{BB}'$**, **$\text{AA}'\text{XX}'$**.

![Comparison of AX, AB, and A2 two-spin NMR spectra showing the roofing effect](images/nmr_ax_ab_a2_roofing.png)
![Dependence of two-spin NMR pattern on delta-nu over J ratio](images/nmr_ax_ab_a2_deltanu_j.png)

#### 6.2 Complete Quantum-Mechanical Derivation of Two-Spin Systems ($\text{A}_2$, AX, AB)
In frequency units ($E/h$, setting $\hbar = 1$), the isotropic liquid-state NMR Hamiltonian for two spin-$1/2$ nuclei ($1 = \text{A}, 2 = \text{B}$) is:
$$\hat{H} = -\nu_A \hat{I}_{1z} - \nu_B \hat{I}_{2z} + J_{AB} \left(\hat{\vec{I}}_1 \cdot \hat{\vec{I}}_2\right) = -\nu_A \hat{I}_{1z} - \nu_B \hat{I}_{2z} + J_{AB}\left[\hat{I}_{1z}\hat{I}_{2z} + \frac{1}{2}\left(\hat{I}_{1+}\hat{I}_{2-} + \hat{I}_{1-}\hat{I}_{2+}\right)\right]$$
*(Note: Some texts define $\hat{H}_{\text{Zeeman}} = +\nu_A \hat{I}_{1z} + \nu_B \hat{I}_{2z}$; transition frequencies $\Delta\nu$ are identical.)*

Using the four product basis functions $\phi_1 = |\alpha\alpha\rangle$, $\phi_2 = |\alpha\beta\rangle$, $\phi_3 = |\beta\alpha\rangle$, $\phi_4 = |\beta\beta\rangle$, let $\bar{\nu} = \frac{\nu_A + \nu_B}{2}$ and $\Delta\nu = \nu_A - \nu_B$:
- $\hat{H}|\alpha\alpha\rangle = \left(-\bar{\nu} + \frac{J}{4}\right)|\alpha\alpha\rangle$ ($M_I = +1$)
- $\hat{H}|\beta\beta\rangle = \left(+\bar{\nu} + \frac{J}{4}\right)|\beta\beta\rangle$ ($M_I = -1$)
- On the $M_I = 0$ subspace $\{|\alpha\beta\rangle, |\beta\alpha\rangle\}$, the off-diagonal "flip-flop" term $\frac{J}{2}(\hat{I}_{1+}\hat{I}_{2-} + \hat{I}_{1-}\hat{I}_{2+})$ mixes $|\alpha\beta\rangle$ and $|\beta\alpha\rangle$:
  $$\mathbf{H}_{M_I=0} = \begin{pmatrix} -\frac{\Delta\nu}{2} - \frac{J}{4} & \frac{J}{2} \\ \frac{J}{2} & +\frac{\Delta\nu}{2} - \frac{J}{4} \end{pmatrix}$$

Solving the $2\times 2$ secular determinant yields eigenvalues and mixing angle $\theta$:
$$E_{2,3} = -\frac{J}{4} \pm C, \qquad C = \frac{1}{2}\sqrt{\Delta\nu^2 + J^2}, \qquad \sin 2\theta = \frac{J}{2C}, \quad \cos 2\theta = \frac{\Delta\nu}{2C}$$
Eigenstates:
$$\psi_2 = \cos\theta|\alpha\beta\rangle + \sin\theta|\beta\alpha\rangle, \qquad \psi_3 = -\sin\theta|\alpha\beta\rangle + \cos\theta|\beta\alpha\rangle$$

**Special Cases:**
1. **$\text{A}_2$ Limit ($\Delta\nu = 0$):** $\theta = 45^\circ$. $\psi_2 = \frac{1}{\sqrt{2}}(|\alpha\beta\rangle + |\beta\alpha\rangle)$ (symmetric triplet $I=1, M_I=0$) and $\psi_3 = \frac{1}{\sqrt{2}}(|\alpha\beta\rangle - |\beta\alpha\rangle)$ (antisymmetric singlet $I=0, M_I=0$). Because the RF operator $\hat{I}_x = \hat{I}_{1x} + \hat{I}_{2x}$ is symmetric and obeys $\Delta I = 0, \Delta M_I = \pm 1$, transitions to/from singlet $\psi_3$ are **strictly forbidden**! The two allowed transitions ($\phi_1 \leftrightarrow \psi_2$ and $\psi_2 \leftrightarrow \phi_4$) both have exact energy $\bar{\nu} \implies$ **equivalent protons never split each other; a single line at $\bar{\nu}$ is observed.**
2. **AX Limit ($\Delta\nu \gg J$):** $\theta \to 0$, $C \to \Delta\nu/2$, mixing is negligible. Four transitions have equal intensity ($1:1:1:1$) at $\nu_A \pm J/2$ and $\nu_B \pm J/2$.
3. **AB Quartet ($10 \gtrsim \Delta\nu/J > 0$):** Four lines at frequencies $\nu_1 > \nu_2 > \nu_3 > \nu_4$ (from $E_i$ differences):
   - **Line positions (symmetric about $\bar{\nu}$):**
     $$\nu_1 = \bar{\nu} + C + \frac{J}{2}, \quad \nu_2 = \bar{\nu} + C - \frac{J}{2}, \quad \nu_3 = \bar{\nu} - C + \frac{J}{2}, \quad \nu_4 = \bar{\nu} - C - \frac{J}{2}$$
     Notice: **$\nu_1 - \nu_2 = \nu_3 - \nu_4 = J_{AB}$**, and **$\nu_1 - \nu_3 = \nu_2 - \nu_4 = 2C = \sqrt{\Delta\nu^2 + J_{AB}^2}$**!
     Therefore, the true chemical shift difference is NOT $(\nu_1+\nu_2)/2 - (\nu_3+\nu_4)/2$, but:
     $$\Delta\nu_{AB} = \sqrt{(\nu_1 - \nu_4)(\nu_2 - \nu_3)}$$
   - **Relative Intensities ("Roofing / Leaning Effect"):**
     $$I_{\text{inner}} = I_2 = I_3 \propto 1 + \sin 2\theta = 1 + \frac{J}{2C}$$
     $$I_{\text{outer}} = I_1 = I_4 \propto 1 - \sin 2\theta = 1 - \frac{J}{2C}$$
     $$\frac{I_{\text{inner}}}{I_{\text{outer}}} = \frac{2C + J}{2C - J} = \frac{\nu_1 - \nu_4}{\nu_2 - \nu_3}$$
     Thus inner lines grow taller and outer lines shrink ("lean toward each other") as $\Delta\nu / J$ decreases!

**Worked Example (AB Quartet Analysis):**
Suppose at $100\text{ MHz}$, an AB quartet shows four lines at $410, 402, 390, 382\text{ Hz}$ relative to TMS.
- Coupling constant: $J_{AB} = 410 - 402 = 390 - 382 = 8.0\text{ Hz}$.
- Chemical shift difference: $\Delta\nu_{AB} = \sqrt{(410 - 382)(402 - 390)} = \sqrt{28 \times 12} = \sqrt{336} = 18.33\text{ Hz}$ ($0.183\text{ ppm}$).
- Center: $\bar{\nu} = \frac{410 + 382}{2} = 396\text{ Hz}$ ($3.96\text{ ppm}$). Thus $\nu_A = 396 + 9.17 = 405.17\text{ Hz}$ ($4.05\text{ ppm}$) and $\nu_B = 396 - 9.17 = 386.83\text{ Hz}$ ($3.87\text{ ppm}$).
- Intensity ratio: $I_{\text{inner}} / I_{\text{outer}} = 28 / 12 = 2.33 : 1$.

#### 6.3 AMX System
In an **AMX** system (three non-equivalent protons with $\Delta\nu_{AM}, \Delta\nu_{MX}, \Delta\nu_{AX} \gg J$, e.g., methyl acrylate $\text{CH}_2\text{=CHCOOCH}_3$):
- Each proton couples to the other two with distinct $J$ values, producing **three separate doublets of doublets (dd)** = **12 lines total** of nearly equal intensity.
- From methyl acrylate spectrum:
  - $H_c$ (trans to ester, $\delta 6.21$): dd with $^3J_{ac} = 17.4\text{ Hz}$ (trans), $^2J_{bc} = 1.5\text{ Hz}$ (gem).
  - $H_a$ ($\alpha$-vinyl, $\delta 5.95$): dd with $^3J_{ac} = 17.4\text{ Hz}$, $^3J_{ab} = 10.5\text{ Hz}$ (cis).
  - $H_b$ (cis to ester, $\delta 5.64$): dd with $^3J_{ab} = 10.5\text{ Hz}$, $^2J_{bc} = 1.5\text{ Hz}$.

![AMX 1H-NMR spectrum of methyl acrylate showing three doublet-of-doublets](images/nmr_amx_methyl_acrylate.png)

#### 6.4 Simplification of Second-Order Spectra
1. **Higher magnetic field ($B_0$):** $\Delta\nu$ (Hz) increases linearly with $B_0$, while $J$ (Hz) is constant $\implies \Delta\nu/J$ increases (e.g., ABX at $60\text{ MHz} \to$ AMX at $300\text{ MHz}$).
2. **Aromatic Solvent-Induced Shifts (ASIS):** Adding $\text{C}_6\text{D}_6$ or pyridine-$d_5$ selectively shifts overlapping signals due to anisotropic solute–solvent $\pi$-complexes.
3. **$\text{D}_2\text{O}$ Shake:** Replaces labile $\text{–OH, –NH, –SH}$ protons with $\text{D}$, eliminating their peak and coupling.
4. **Spin-Spin Decoupling (Double Resonance):** Strong irradiation at $\nu_A$ saturates A, collapsing its coupling to B.
5. **Lanthanide Shift Reagents (LSR):** Paramagnetic $\beta$-diketonates such as $\text{Eu(fod)}_3$ or $\text{Eu(dpm)}_3$ coordinate reversibly to Lewis-basic lone pairs ($\text{–NH}_2 > \text{–OH} > \text{C=O} > \text{–O–} > \text{–COOR} > \text{–CN}$), inducing distance-dependent **pseudocontact shifts** ($\propto (3\cos^2\theta - 1)/r^3$) that spread out overlapping $\text{CH}_2$ multiplets.
6. **Chiral Shift Reagents / Derivatization:** Converts enantiomers into diastereomeric complexes/esters with distinct chemical shifts.

---

## Part II: Electron Spin Resonance (ESR / EPR) Spectroscopy

### 7. Principle and Theory of ESR (EPR)

#### 7.1 Electron Magnetic Moment and Resonance Condition
ESR (or Electron Paramagnetic Resonance, EPR) detects species with **unpaired electrons** ($S \ge 1/2$: organic free radicals, biradicals/triplets, transition metal complexes, defects/F-centers).
An electron has spin $S = 1/2$ ($m_S = \pm 1/2$) and magnetic moment:
$$\vec{\mu}_e = -g_e \mu_B \frac{\vec{S}}{\hbar}, \qquad \mu_B = \frac{e\hbar}{2 m_e} = 9.2740 \times 10^{-24}\text{ J T}^{-1}$$
where **$g_e = 2.002319$** (Dirac relativistic value $g = 2$ plus QED correction). Because the electron mass is $1836\times$ smaller than the proton mass, $\mu_B \approx 658\,\mu_p$:
- At $B_0 = 0.34\text{ T}$ ($3400\text{ G}$), an electron resonates in the **microwave X-band** at $\nu \approx 9.5\text{ GHz}$ (whereas $^1\text{H}$ resonates at $\sim 14.5\text{ MHz}$).
- **Zeeman energies & resonance condition:**
  $$E_{m_S} = m_S g \mu_B B_0 \implies \Delta E = h\nu = g \mu_B B_0 \qquad (\text{selection rule: } \Delta m_S = \pm 1,\ \Delta m_I = 0)$$
  Notice the **sign reversal** relative to $^1\text{H}$ NMR: because the electron charge is negative ($\gamma_e < 0$), the **$m_S = -1/2$ ($\beta$) state is LOWER in energy** and $m_S = +1/2$ ($\alpha$) is higher in energy!

#### 7.2 Experimental Presentation (First-Derivative Spectra)
In CW-EPR, microwave frequency $\nu_{\text{mw}}$ is held fixed inside a high-$Q$ resonant cavity and the static magnetic field $B_0$ is swept (to avoid shifting cavity tuning). Applying a small $100\text{ kHz}$ sinusoidal field modulation with phase-sensitive detection yields the **first derivative** $\frac{dI}{dB_0}$ of the absorption curve:
- Absorption maximum $\iff$ **zero-crossing** of the first derivative.
- Peak-to-peak linewidth of Lorentzian derivative: $\Delta B_{\text{pp}} = \frac{2}{\sqrt{3}T_2} \frac{\hbar}{g\mu_B}$.
- **EPR Bands:** **X-band** ($\sim 9.5\text{ GHz}, 0.34\text{ T}$, standard), **Q-band** ($\sim 35\text{ GHz}, 1.25\text{ T}$), **W-band** ($\sim 94\text{ GHz}, 3.35\text{ T}$). Higher frequency resolves $g$-anisotropy!

#### 7.3 The $g$-Factor and Spin-Orbit Coupling (SOC)
Bound electrons deviate from $g_e = 2.0023$ because **spin-orbit coupling ($\lambda \hat{\vec{L}}\cdot\hat{\vec{S}}$)** mixes small amounts of orbital angular momentum from excited states into the ground state (SOMO). Using second-order perturbation theory:
$$g_{ij} = g_e \delta_{ij} - 2\lambda \sum_{n \neq 0} \frac{\langle 0 | \hat{L}_i | n \rangle \langle n | \hat{L}_j | 0 \rangle}{E_n - E_0}$$
- **Organic radicals** (light atoms C, H, N, O; small $\lambda$, large $E_n - E_0$): $g_{\text{iso}} \approx 2.002\text{–}2.006$ (very close to $g_e$).
- **Transition metal complexes** ($\lambda \propto Z^4$ is large, $d$-$d$ gaps $E_n - E_0$ are small): $g$ deviates substantially from $2.0023$ (e.g., $g \sim 1.9\text{–}2.4$, or even $g_{\text{eff}} \approx 4.3, 6.0$ in high-spin $\text{Fe}^{3+}$).
  - If an empty orbital mixes in ($\lambda > 0$, less than half-filled $d$-shell, e.g., $d^1\ \text{VO}^{2+}$): **$g < g_e$** ($g \approx 1.93\text{–}1.99$).
  - If a doubly occupied orbital promotes to the SOMO (effectively negative $\lambda$, more than half-filled $d$-shell, e.g., $d^9\ \text{Cu}^{2+}$): **$g > g_e$** ($g_\parallel \approx 2.2\text{–}2.4$, $g_\perp \approx 2.05$).
- **Anisotropy of the $g$-tensor:**
  - **Isotropic (cubic/octahedral/tetrahedral or fast-tumbling solution):** $g_x = g_y = g_z = g_{\text{iso}} = \frac{1}{3}(g_x + g_y + g_z)$.
  - **Axial symmetry ($C_n, n \ge 3$, e.g., square-planar $\text{Cu}^{2+}$):** $g_z = g_\parallel$, $g_x = g_y = g_\perp$, and
    $$g_{\text{eff}}(\theta) = \sqrt{g_\parallel^2 \cos^2\theta + g_\perp^2 \sin^2\theta}$$
  - **Rhombic symmetry:** $g_x \neq g_y \neq g_z$.

---

### 8. Hyperfine Structure and the McConnell Relation

#### 8.1 Hyperfine Interaction Hamiltonian & Selection Rules
An unpaired electron ($S = 1/2$) couples magnetically to nearby nuclei with spin $I_i \neq 0$ (e.g., $^1\text{H}, ^{14}\text{N}, ^{19}\text{F}, ^{31}\text{P}, ^{55}\text{Mn}, ^{63/65}\text{Cu}, ^{51}\text{V}$).
The hyperfine tensor $\mathbf{A} = A_{\text{iso}}\mathbf{1} + \mathbf{T}$ has two physical origins:
1. **Isotropic (Fermi Contact) Interaction ($a$ or $A_{\text{iso}}$):**
   $$a = \frac{2}{3} \frac{\mu_0}{\hbar} g_e \mu_B g_N \mu_N \rho_s |\psi_s(0)|^2$$
   Requires **nonzero electron spin density at the nucleus**, i.e., $s$-orbital character! In fast-tumbling solutions, only $a$ survives.
2. **Anisotropic (Through-Space Dipolar) Interaction ($\mathbf{T}$):**
   $$T = A_{\text{iso}} + T_{\text{dip}}(3\cos^2\theta - 1)$$
   Arises from $p, d, f$ spin density or distant dipoles; averages to zero in solution, observed in frozen glasses/single crystals ($A_\parallel, A_\perp$).

In the high-field approximation for a single $S=1/2$, nuclear spin $I$:
$$E(m_S, m_I) = g \mu_B B_0 m_S - g_N \mu_N B_0 m_I + h A m_S m_I$$
Applying the **EPR selection rules $\Delta m_S = \pm 1, \ \Delta m_I = 0$**:
$$\Delta E = h\nu = g\mu_B B_0 + h A m_I \implies B_{\text{res}}(m_I) = \frac{h\nu}{g\mu_B} - a m_I \qquad (m_I = I, I-1, \dots, -I)$$
where $a = \frac{hA}{g\mu_B}$ is the **hyperfine coupling constant in magnetic field units** (Gauss or mT; conversion at $g = g_e$: **$1\text{ mT} = 10\text{ G} \approx 28.025\text{ MHz}$**).

#### 8.2 Multiplicity Rules in EPR
- A single nucleus of spin $I$ splits the EPR signal into **$2I + 1$ lines of EQUAL intensity**!
  - Example: $\text{H}^\bullet$ ($I = 1/2$) $\to 2$ lines ($1:1$, $a_H = 50.8\text{ mT} = 508\text{ G}$).
  - Example: $\text{D}^\bullet$ ($I = 1$) $\to 3$ lines ($1:1:1$, $a_D = 7.8\text{ mT}$).
  - Example: $^{14}\text{N}$ in TEMPO nitroxide ($I = 1$) $\to 3$ lines ($1:1:1$).
  - Example: $[\text{VO(H}_2\text{O)}_5]^{2+}$ ($^{51}\text{V},\ I = 7/2$) $\to 2(7/2)+1 = 8$ lines of equal intensity.
  - Example: $[\text{Mn(H}_2\text{O)}_6]^{2+}$ ($^{55}\text{Mn},\ I = 5/2$) $\to 2(5/2)+1 = 6$ lines of equal intensity.
- A group of **$n$ equivalent nuclei** of spin $I$ splits the line into **$2nI + 1$ lines**:
  - If $I = 1/2$, intensities follow **Pascal's triangle** (binomial coefficients).
  - If $I = 1$ (e.g., two $^{14}\text{N}$ nuclei): $2(2)(1)+1 = 5$ lines with intensity ratio **$1:2:3:2:1$**.
- Multiple inequivalent groups of $n_i$ nuclei with spin $I_i$:
  $$\text{Total EPR lines} = \prod_i (2 n_i I_i + 1)$$

**Worked EPR Line-Counting Examples:**
1. **Methyl radical ($\dot{\text{C}}\text{H}_3$):** 3 equivalent $^1\text{H}$ ($I=1/2$) $\to 2(3)(1/2)+1 = 4$ lines ($1:3:3:1$, $a_H = 2.30\text{ mT}$).
2. **Ethyl radical ($\text{CH}_3\dot{\text{C}}\text{H}_2$):** 2 equivalent $\alpha$-H ($n_1=2$) and 3 equivalent $\beta$-H ($n_2=3$) $\to (2+1)(3+1) = 3 \times 4 = 12$ lines (quartet of triplets; $a_\alpha = 2.24\text{ mT}$, $a_\beta = 2.69\text{ mT}$).
3. **Benzene radical anion ($\text{C}_6\text{H}_6^{-\bullet}$):** 6 equivalent $^1\text{H}$ $\to 6+1 = 7$ lines ($1:6:15:20:15:6:1$, $a_H = 0.375\text{ mT}$).
4. **Naphthalene radical anion ($\text{C}_{10}\text{H}_8^{-\bullet}$):** Two sets of 4 equivalent protons ($4\alpha$ at C1,4,5,8 and $4\beta$ at C2,3,6,7) $\to (4+1)(4+1) = 25$ lines!
5. **Pyrazine radical anion ($\text{N}_2\text{C}_4\text{H}_4^{-\bullet}$):** 2 equivalent $^{14}\text{N}$ ($I=1$) and 4 equivalent $^1\text{H}$ ($I=1/2$) $\to [2(2)(1)+1][2(4)(1/2)+1] = 5 \times 5 = 25$ lines!
6. **1,4-Benzosemiquinone radical anion:** 4 equivalent $^1\text{H} \to 5$ lines ($1:4:6:4:1$, $a_H = 0.237\text{ mT}$).

#### 8.3 The McConnell Relation ($a = Q\rho$)
In planar $\pi$-radicals (e.g., $\dot{\text{C}}\text{H}_3$, $\text{C}_6\text{H}_6^{-\bullet}$, naphthalene$^{-\bullet}$), the unpaired electron resides in a carbon $2p_z$ $\pi$-orbital, which has a **nodal plane** at the aromatic ring protons! So why do ring protons show isotropic Fermi-contact hyperfine coupling?
- **Spin Polarization Mechanism:** Exchange interaction favors parallel spin between the unpaired $\alpha$ electron in C($2p_z$) and the C($sp^2$) electron of the C–H $\sigma$-bond. By the Pauli exclusion principle, the two electrons in the C–H $\sigma$-bond must be antiparallel, inducing excess **$\beta$ (negative) spin density** in the H($1s$) orbital!
- **McConnell Equation (1956):** The isotropic hyperfine coupling constant $a_H$ of a proton attached to aromatic carbon $i$ is directly proportional to the $\pi$-electron spin density $\rho_i$ on that carbon:
  $$a_{H,i} = Q \rho_i$$
  where $Q \approx -2.25\text{ to }-2.7\text{ mT}$ ($-22.5\text{ to }-27\text{ G}$; typically $|Q| \approx 2.25\text{ mT}$ for neutral/anion radicals). Note the negative sign reflects negative spin density at H!

**Worked Examples of the McConnell Relation:**
1. **Benzene radical anion ($\text{C}_6\text{H}_6^{-\bullet}$):** By symmetry, the unpaired electron is delocalized equally over all 6 carbons, so $\rho_i = 1/6 = 0.1667$. Using $|a_H| = 0.375\text{ mT}$ ($3.75\text{ G}$):
   $$|Q| = \frac{|a_H|}{\rho_i} = \frac{3.75\text{ G}}{1/6} = 22.5\text{ G} = 2.25\text{ mT}$$
2. **Naphthalene radical anion ($\text{C}_{10}\text{H}_8^{-\bullet}$):** Observed $|a_\alpha| = 0.495\text{ mT}$ ($4.95\text{ G}$) and $|a_\beta| = 0.183\text{ mT}$ ($1.83\text{ G}$). Using $|Q| = 2.7\text{ mT}$ (or Hückel LUMO coefficients $c_\alpha^2 = 0.181, c_\beta^2 = 0.069, c_{\text{bridge}}^2 = 0$):
   $$\rho_\alpha \approx \frac{0.495}{2.7} = 0.183, \qquad \rho_\beta \approx \frac{0.183}{2.7} = 0.068$$
   Total proton-bearing spin density: $4(0.183) + 4(0.068) = 1.004 \approx 1.00$ (confirming the nodal plane passes through the two bridgehead carbons!).
3. **1,4-Benzosemiquinone radical anion ($[\text{C}_6\text{H}_4\text{O}_2]^{-\bullet}$):** Observed $|a_H| = 0.237\text{ mT}$. With $|Q| = 2.37\text{ mT}$, $\rho_{\text{C-H}} = 0.10$ per CH carbon ($4 \times 0.10 = 0.40$ total on the 4 CH carbons), leaving $0.60$ of the spin density on the two $\text{C=O}$ groups!

---

### 9. Zero-Field Splitting (ZFS) in EPR

When a paramagnetic center has **more than one unpaired electron** ($S \ge 1$, e.g., organic triplet states $S=1$, high-spin $\text{Ni}^{2+}$ $d^8$ $S=1$, $\text{Cr}^{3+}$ $d^3$ $S=3/2$, high-spin $\text{Fe}^{3+}$/$d^5$ $\text{Mn}^{2+}$ $S=5/2$), the spin levels are split **even in the absence of an external magnetic field ($B_0 = 0$)**!

#### 9.1 Physical Origin and Spin Hamiltonian
ZFS originates from two anisotropic interactions:
1. **Electron–electron magnetic dipole-dipole interaction** between unpaired spins (dominant in organic triplets/biradicals).
2. **Spin–orbit coupling** mixing excited states into the ground multiplet (dominant in transition metal complexes).

The ZFS Hamiltonian is written using a symmetric, traceless tensor $\mathbf{D}$ ($D_{xx} + D_{yy} + D_{zz} = 0$):
$$\hat{\mathcal{H}}_{\text{ZFS}} = \hat{\vec{S}}^T \mathbf{D} \hat{\vec{S}} = D_x \hat{S}_x^2 + D_y \hat{S}_y^2 + D_z \hat{S}_z^2$$
Using $D_x + D_y = -D_z$ and $\hat{S}_x^2 + \hat{S}_y^2 + \hat{S}_z^2 = S(S+1)$, this simplifies algebraically to the standard two-parameter form:
$$\hat{\mathcal{H}}_{\text{ZFS}} = D\left[\hat{S}_z^2 - \frac{1}{3}S(S+1)\right] + E\left(\hat{S}_x^2 - \hat{S}_y^2\right)$$
where:
- **$D = \frac{3}{2}D_z$** is the **axial ZFS parameter**.
- **$E = \frac{1}{2}(D_x - D_y)$** is the **rhombic (transversal) ZFS parameter** ($0 \le |E/D| \le 1/3$).
  - **Cubic/Octahedral/Tetrahedral symmetry:** $D = E = 0$ (no second-order ZFS).
  - **Axial symmetry ($C_n, n \ge 3$):** $D \neq 0, E = 0$.
  - **Rhombic symmetry:** $D \neq 0, E \neq 0$.

#### 9.2 Consequences for $S = 1$ and Half-Integer Spin Systems (Kramers' Theorem)
- **Triplet State ($S = 1$, e.g., photoexcited naphthalene triplet):**
  At $B_0 = 0$, the three states $T_x, T_y, T_z$ have energies:
  $$E(T_z) = \frac{2}{3}D, \qquad E(T_x) = -\frac{1}{3}D + E, \qquad E(T_y) = -\frac{1}{3}D - E$$
  (If $E=0$, $T_x$ and $T_y$ remain degenerate, separated from $T_z$ by $|D|$.)
  In a high magnetic field along $z$, $E(m_S) \approx g\mu_B B_0 m_S + D(m_S^2 - \frac{2}{3})$:
  - The two allowed $\Delta m_S = \pm 1$ transitions ($-1 \leftrightarrow 0$ and $0 \leftrightarrow +1$) are split by **$2D$** (when $B_0 \parallel z$) or **$D$** (when $B_0 \perp z$), giving a 2-line (axial) or 6-line (rhombic powder) pattern.
  - Because ZFS mixes the $m_S = \pm 1$ levels at lower fields, the formally forbidden **"half-field" $\Delta m_S = \pm 2$ transition** appears near $g_{\text{eff}} \approx 4$ — diagnostic of a triplet state!
- **Kramers' Theorem (Half-Integer vs Integer Spin):**
  - **Kramers ions (odd number of unpaired electrons, $S = 3/2, 5/2, \dots$):** Time-reversal symmetry guarantees that all states remain at least **doubly degenerate (Kramers doublets $\pm m_S$)** at $B_0 = 0$ regardless of ligand symmetry!
    - Example: High-spin $\text{Fe}^{3+}$ or $\text{Mn}^{2+}$ ($d^5, S=5/2$) splits at $B_0 = 0$ into three Kramers doublets: $m_S = \pm 1/2$, $\pm 3/2$, $\pm 5/2$ separated by $2D$ and $4D$. The central $m_S = -1/2 \leftrightarrow +1/2$ transition has zero first-order ZFS shift and is always EPR-observable (in $\text{Mn}^{2+}$, it gives 6 sharp $^{55}\text{Mn}$ hyperfine lines; in axial heme $\text{Fe}^{3+}$ with large $D \gg h\nu$, the $m_S = \pm 1/2$ doublet gives $g_\parallel = 2, g_\perp = 6$, while extreme rhombicity $E/D = 1/3$ gives the classic $g = 4.3$ signal!).
  - **Non-Kramers ions (even number of unpaired electrons, $S = 1, 2, \dots$, e.g., $\text{Ni}^{2+}\ d^8\ S=1$, high-spin $\text{Fe}^{2+}\ d^6\ S=2$):** Zero-field degeneracy can be **completely lifted** into non-degenerate singlets! If the zero-field gap exceeds the microwave quantum ($D > h\nu_{\text{mw}} \approx 0.3\text{ cm}^{-1}$ at X-band), the ion becomes **"EPR-silent"** at X-band.

---

## Part III: Introduction to Mössbauer Spectroscopy

### 10. Principle, Recoil-Free Nuclear Resonance, and Doppler Modulation

#### 10.1 The Mössbauer Effect (Recoil-Free $\gamma$-Ray Emission and Absorption)
Discovered by Rudolf Mössbauer (1958), Mössbauer spectroscopy probes transitions between **nuclear ground and excited states** using **$\gamma$-rays** ($\sim 10\text{–}100\text{ keV}$).
- **The Recoil Problem in Free Atoms/Gases:** When a free nucleus of mass $M$ emits a $\gamma$-ray of energy $E_\gamma$, conservation of momentum causes it to recoil with kinetic energy:
  $$E_R = \frac{E_\gamma^2}{2 M c^2}$$
  For $^{57}\text{Fe}$ ($E_\gamma = 14.4\text{ keV}$), $E_R \approx 1.9 \times 10^{-3}\text{ eV}$, whereas the natural Heisenberg line-width of the excited state ($\tau_{1/2} = 98\text{ ns}$) is $\Gamma = \hbar/\tau \approx 4.7 \times 10^{-9}\text{ eV}$! Since $E_R \gg \Gamma$ by six orders of magnitude, emission ($E_0 - E_R$) and absorption ($E_0 + E_R$) lines cannot overlap in gases or liquids.
- **Recoil-Free Fraction in Solids (Lamb–Mössbauer Factor $f$):** In a rigid crystal lattice, $M$ is effectively the mass of the entire crystal ($M_{\text{crystal}} \sim 10^{23} m_{\text{atom}}$), so $E_R \to 0$ unless a lattice vibration (**phonon**) is excited. A significant fraction $f$ of events occur as **zero-phonon (recoil-free)** transitions:
  $$f = \exp\left(-\frac{4\pi^2 \langle x^2 \rangle}{\lambda^2}\right) = \exp\left(-k_\gamma^2 \langle x^2 \rangle\right)$$
  where $\langle x^2 \rangle$ is the mean-square vibrational amplitude of the nucleus. Thus:
  - Samples **must be solids** (or frozen solutions).
  - Lower temperature ($T$) and stiffer lattices (higher Debye temperature $\Theta_D$) increase $f$.
  - Low $E_\gamma$ ($< 150\text{ keV}$) is required ($^{57}\text{Fe}$ at $14.4\text{ keV}$ and $^{119}\text{Sn}$ at $23.87\text{ keV}$ are ideal).

#### 10.2 Doppler Velocity Scanning
Because hyperfine nuclear shifts are tiny ($\sim 10^{-8}\text{–}10^{-7}\text{ eV}$), the $\gamma$-ray source (for $^{57}\text{Fe}$, **$^{57}\text{Co}$ embedded in a Rh or Pd matrix**, decaying via electron capture with $t_{1/2} = 270\text{ days}$ to excited $^{57}\text{Fe}^*$) is mounted on an oscillating linear velocity transducer moving at velocity $v$ ($\sim \pm 10\text{ mm s}^{-1}$). By the **Doppler effect**:
$$E(v) = E_\gamma \left(1 + \frac{v}{c}\right) \implies \Delta E = E_\gamma \frac{v}{c}$$
For $^{57}\text{Fe}$ ($E_\gamma = 14.4\text{ keV}$), $v = 1\text{ mm s}^{-1}$ corresponds to $\Delta E = 4.80 \times 10^{-8}\text{ eV}$ ($11.6\text{ MHz}$). Spectra plot **% Transmission (gamma counts) vs Doppler velocity ($\text{mm s}^{-1}$)**, giving downward absorption dips (calibration standard: $\alpha$-Fe foil or sodium nitroprusside).

---

### 11. Hyperfine Parameters in Mössbauer Spectroscopy (with $^{57}\text{Fe}$ Examples)

Three hyperfine interactions govern a Mössbauer spectrum:

#### 11.1 Isomer Shift ($\delta_{\text{IS}}$ or $\delta$)
- **Origin:** Electrostatic monopole interaction between the finite nuclear volume ($R$) and the **$s$-electron density at the nucleus $|\psi_s(0)|^2$**. Because the nuclear radius differs slightly between the excited state ($R_e$) and ground state ($R_g$), the transition energy shifts between source (S) and absorber (A):
  $$\delta_{\text{IS}} = \frac{2\pi}{5} Z e^2 \left(R_e^2 - R_g^2\right) \left[|\psi_s(0)|_A^2 - |\psi_s(0)|_S^2\right] = K\,\frac{\Delta R}{R}\,\Delta |\psi_s(0)|^2$$
- **Sign of $\Delta R / R$ (CRITICAL EXAM RULE):**
  - For **$^{57}\text{Fe}$**, $R_e < R_g$ ($\mathbf{\Delta R/R < 0}$): **Increasing $s$-electron density at the Fe nucleus produces a MORE NEGATIVE (smaller) $\delta_{\text{IS}}$!**
  - For **$^{119}\text{Sn}$**, $R_e > R_g$ ($\mathbf{\Delta R/R > 0}$): Increasing $s$-electron density produces a **MORE POSITIVE** $\delta_{\text{IS}}$.
- **Chemical Diagnostics in $^{57}\text{Fe}$ (relative to $\alpha$-Fe at $298\text{ K}$):**
  1. **Oxidation state (screening by $3d$ electrons):** Although $3d$ electrons do not penetrate the nucleus, they **shield $3s$ (and $4s$) electrons** from nuclear attraction. Removing a $3d$ electron ($\text{Fe}^{2+},\ 3d^6 \to \text{Fe}^{3+},\ 3d^5$) *reduces* screening, pulling $s$-electrons inward and **increasing $|\psi_s(0)|^2$**. Because $\Delta R/R < 0$ for $^{57}\text{Fe}$:
     $$\delta_{\text{IS}}(\text{HS Fe}^{3+}) < \delta_{\text{IS}}(\text{HS Fe}^{2+})$$
     - High-spin $\text{Fe}^{2+}$ ($3d^6$): $\delta_{\text{IS}} \approx +0.9 \text{ to } +1.5\text{ mm s}^{-1}$ (e.g., $\text{FeSO}_4\cdot 7\text{H}_2\text{O}$: $+1.26\text{ mm s}^{-1}$).
     - High-spin $\text{Fe}^{3+}$ ($3d^5$): $\delta_{\text{IS}} \approx +0.2 \text{ to } +0.6\text{ mm s}^{-1}$ (e.g., $\text{FeCl}_3\cdot 6\text{H}_2\text{O}$: $+0.45\text{ mm s}^{-1}$).
  2. **Spin state & $\pi$-backbonding / covalency:** Low-spin complexes (strong-field ligands like $\text{CN}^-$) have greater metal-ligand $\sigma$-donation into $4s$ and strong $d \to \pi^*$ backbonding (removing $3d$ screening density) $\implies$ higher $|\psi_s(0)|^2 \implies$ **much lower (near zero or negative) $\delta_{\text{IS}}$**:
     - $[\text{Fe(CN)}_6]^{4-}$ (LS $\text{Fe}^{2+}$): $\delta_{\text{IS}} \approx -0.02\text{ mm s}^{-1}$
     - $[\text{Fe(CN)}_6]^{3-}$ (LS $\text{Fe}^{3+}$): $\delta_{\text{IS}} \approx -0.13\text{ mm s}^{-1}$
     - $\text{Na}_2[\text{Fe(CN)}_5\text{NO}]\cdot 2\text{H}_2\text{O}$ (sodium nitroprusside): $\delta_{\text{IS}} \approx -0.26\text{ mm s}^{-1}$

#### 11.2 Quadrupole Splitting ($\Delta E_Q$)
- **Origin:** Interaction of a non-spherical **nuclear electric quadrupole moment $Q$** (present only when **$I > 1/2$**) with an asymmetric **electric field gradient (EFG)** at the nucleus ($V_{zz} = \partial^2 V / \partial z^2$, asymmetry parameter $\eta = (V_{xx}-V_{yy})/V_{zz}$).
- **For $^{57}\text{Fe}$ ($I_g = 1/2 \to I_e = 3/2$):**
  - Ground state ($I_g = 1/2$): $Q = 0$, **not split**.
  - Excited state ($I_e = 3/2$): splits into two doubly degenerate sublevels ($m_I = \pm 3/2$ and $m_I = \pm 1/2$) separated by:
    $$\Delta E_Q = \frac{1}{2} e Q V_{zz} \sqrt{1 + \frac{\eta^2}{3}}$$
  - Result: **2-line symmetric doublet**! The **center** (centroid) of the doublet gives $\delta_{\text{IS}}$, and the **peak separation** gives $\Delta E_Q$.
- **Sources of EFG ($V_{zz} = V_{zz}^{\text{val}} + V_{zz}^{\text{lat}}$):**
  1. **Valence contribution ($V_{zz}^{\text{val}}$):** Asymmetric occupation of $3d$ orbitals.
     - **High-spin $\text{Fe}^{3+}$ ($d^5$, $t_{2g}^3 e_g^2$, $^6A_{1g}$):** Spherically symmetric half-filled shell $\implies V_{zz}^{\text{val}} = 0 \implies$ **small $\Delta E_Q$ ($0.0\text{–}0.6\text{ mm s}^{-1}$)** (only small lattice distortion).
     - **High-spin $\text{Fe}^{2+}$ ($d^6$, $t_{2g}^4 e_g^2$, $^5T_{2g}$):** Extra electron in one $t_{2g}$ orbital creates huge electronic asymmetry $\implies$ **large $\Delta E_Q$ ($1.5\text{–}3.5\text{ mm s}^{-1}$)**!
     - **Low-spin $\text{Fe}^{2+}$ ($d^6$, $t_{2g}^6 e_g^0$, $^1A_{1g}$, e.g., $[\text{Fe(CN)}_6]^{4-}$):** Closed symmetric $t_{2g}^6$ shell in $O_h$ $\implies$ **single line ($\Delta E_Q = 0$)**!
     - **Low-spin $\text{Fe}^{3+}$ ($d^5$, $t_{2g}^5$, $^2T_{2g}$, e.g., $[\text{Fe(CN)}_6]^{3-}$):** Hole in $t_{2g} \implies$ **moderate $\Delta E_Q$ ($\sim 0.3\text{–}0.8\text{ mm s}^{-1}$)**.
  2. **Lattice / Ligand asymmetry ($V_{zz}^{\text{lat}}$):** Even for LS $\text{Fe}^{2+}$ ($t_{2g}^6$), replacing one $\text{CN}^-$ by $\text{NO}^+$ in $[\text{Fe(CN)}_5\text{NO}]^{2-}$ destroys $O_h$ symmetry $\implies$ sharp doublet ($\Delta E_Q \approx 1.70\text{ mm s}^{-1}$).

#### 11.3 Magnetic Hyperfine (Nuclear Zeeman) Splitting
- **Origin:** Interaction between nuclear magnetic moment $\vec{\mu}_N$ and an internal or external magnetic field $\vec{B}_{\text{eff}}$ at the nucleus (e.g., in ferromagnetic $\alpha$-Fe, antiferromagnetic $\alpha$-$\text{Fe}_2\text{O}_3$, ferrimagnetic $\text{Fe}_3\text{O}_4$).
- **Splitting:** Level with spin $I$ splits into $2I+1$ levels ($E_m = -g_N \mu_N B_{\text{eff}} m_I$):
  - $^{57}\text{Fe}$ ground state ($I_g = 1/2$): 2 levels ($m_I = \pm 1/2$).
  - $^{57}\text{Fe}$ excited state ($I_e = 3/2$): 4 levels ($m_I = +3/2, +1/2, -1/2, -3/2$).
- **Magnetic dipole selection rule ($\Delta m_I = 0, \pm 1$):** Exactly **6 allowed transitions**, producing a **6-line sextet**!
  - In randomly oriented powders, the 6 lines have characteristic intensity ratios **$3 : 2 : 1 : 1 : 2 : 3$** (determined by Clebsch-Gordan squared transition probabilities).
  - For $\alpha$-Fe foil at $298\text{ K}$, $B_{\text{int}} = 33.0\text{ T}$, giving a symmetric sextet spanning $-5.31$ to $+5.31\text{ mm s}^{-1}$ ($\delta_{\text{IS}} \equiv 0.00\text{ mm s}^{-1}$ by convention).
  - For magnetite ($\text{Fe}_3\text{O}_4$), tetrahedral $\text{Fe}^{3+}$ (site A) and octahedral $\text{Fe}^{2.5+}$ (site B) give **two overlapping sextets (12 lines total)**.

#### 11.4 Summary Table of $^{57}\text{Fe}$ Mössbauer Signatures
| Iron Species / Compound | Electron Config & Spin | $\delta_{\text{IS}}$ ($\text{mm s}^{-1}$ vs $\alpha$-Fe) | $\Delta E_Q$ ($\text{mm s}^{-1}$) | Spectrum Pattern (at 298 K, $B_0=0$) |
| :--- | :--- | :--- | :--- | :--- |
| **$\alpha$-Fe metal** | Metallic Fe(0) | $0.00$ (standard) | $0.00$ | **6-line sextet** ($B_{\text{int}} = 33.0\text{ T}$, $3:2:1:1:2:3$) |
| **$\text{K}_4[\text{Fe(CN)}_6]$** | LS $\text{Fe}^{2+}$ ($t_{2g}^6$, $S=0$) | $-0.02$ | $0.00$ | **Singlet** (1 line) |
| **$\text{K}_3[\text{Fe(CN)}_6]$** | LS $\text{Fe}^{3+}$ ($t_{2g}^5$, $S=1/2$) | $-0.13$ | $0.28$ | **Doublet** (narrow) |
| **$\text{Na}_2[\text{Fe(CN)}_5\text{NO}]\cdot 2\text{H}_2\text{O}$** | LS $\text{Fe}^{2+}$ ($C_{4v}$) | $-0.26$ | $1.71$ | **Doublet** (wide, asymmetric ligand field) |
| **$\text{FeSO}_4\cdot 7\text{H}_2\text{O}$** | HS $\text{Fe}^{2+}$ ($t_{2g}^4 e_g^2$, $S=2$) | $+1.26$ | $3.20$ | **Doublet** (large $\delta$, very large $\Delta E_Q$) |
| **$\text{FeCl}_3\cdot 6\text{H}_2\text{O}$** | HS $\text{Fe}^{3+}$ ($t_{2g}^3 e_g^2$, $S=5/2$) | $+0.45$ | $0.50$ | **Doublet** (moderate $\delta$, small $\Delta E_Q$) |
| **Deoxyhemoglobin** | HS $\text{Fe}^{2+}$ ($S=2$) | $+0.92$ | $2.40$ | **Doublet** |
| **Oxyhemoglobin** | LS $\text{Fe}^{2+}$ ($S=0$, $\text{Fe}^{3+}\text{–O}_2^-$ character) | $+0.26$ | $2.20$ | **Doublet** ($\delta$ drops sharply on $\text{O}_2$ binding!) |

---

## Key Exam Traps & Comparison Summary (NMR vs ESR vs Mössbauer)

| Feature | NMR | ESR (EPR) | Mössbauer |
| :--- | :--- | :--- | :--- |
| **Probe / Active Species** | Nuclei with $I > 0$ ($^1\text{H}, ^{13}\text{C}, ^{19}\text{F}, ^{31}\text{P}$) | Unpaired electrons ($S \ge 1/2$) | Recoil-free solid nuclei ($^{57}\text{Fe}, ^{119}\text{Sn}$) |
| **Radiation & Energy Scale** | Radiofrequency ($\text{MHz}$, $\sim 10^{-6}\text{ eV}$) | Microwave ($\text{GHz}$, $\sim 10^{-4}\text{ eV}$) | $\gamma$-rays ($\text{keV}$, $14.4\text{ keV}$ for $^{57}\text{Fe}$) |
| **Reference Standard** | TMS ($\delta = 0\text{ ppm}$) | DPPH ($g = 2.0036$) | $\alpha$-Fe foil ($\delta_{\text{IS}} = 0\text{ mm s}^{-1}$) |
| **Chemical Shift / Position** | $\delta$ (ppm) from electron shielding | $g$-factor from spin-orbit coupling | $\delta_{\text{IS}}$ ($\text{mm s}^{-1}$) from $|\psi_s(0)|^2$ |
| **Splitting Parameter** | $J$ (Hz, nuclear–nuclear) | $a$ (mT/G, electron–nuclear); $D,E$ (ZFS) | $\Delta E_Q$ (EFG); $B_{\text{int}}$ (6-line sextet) |
| **Spectral Presentation** | Absorption peaks | First derivative ($dI/dB_0$) | % Transmission dips vs velocity |

**Common Exam Traps:**
1. Mixing up $\delta$ vs Hz: Chemical shift in **Hz** scales with $B_0$, whereas $\delta$ (ppm) and $J$ (Hz) do **not**.
2. Confusing **chemical equivalence** with **magnetic equivalence**: `p`-disubstituted benzene has 2 chemically equivalent pairs that are magnetically non-equivalent ($\text{AA}'\text{BB}'$).
3. In $^{1}\text{H}$-NMR, $\text{sp}$-CH (alkyne, $\delta \sim 2.5$) appears **upfield** of $\text{sp}^2$-CH (alkene, $\delta \sim 5.5$) due to cylindrical $\pi$-anisotropy shielding.
4. In EPR, $n$ equivalent $I=1/2$ nuclei give $n+1$ lines (Pascal), **but a single nucleus of spin $I$ gives $2I+1$ lines of EQUAL intensity** (e.g., $^{14}\text{N}$ gives $1:1:1$, $^{55}\text{Mn}$ gives $1:1:1:1:1:1$).
5. In $^{57}\text{Fe}$ Mössbauer, $\Delta R/R < 0$, so **higher oxidation state ($\text{Fe}^{3+}$ vs $\text{Fe}^{2+}$) has LOWER (less positive) $\delta_{\text{IS}}$**, opposite to $^{119}\text{Sn}$!
