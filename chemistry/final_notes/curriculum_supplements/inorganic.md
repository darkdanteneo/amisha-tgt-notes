# Inorganic Chemistry Curriculum Supplement

**Purpose:** fill the inorganic and shared-foundation gaps found in the curriculum audit. Keep the HPRCA core chapters concise.

**Scope labels**

- **School foundation:** bridge material from HPBOSE Classes XI and XII.
- **B.Sc. core:** additions from the HPU 2018–19 CBCS syllabus. This is a historical comparison, not the full current NEP syllabus.
- **M.Sc. core:** additions from the HPU CBCS syllabus, effective from 2022–23 onward.
- **Degree extension:** elective or specialist material for broader study. It is not part of every degree or a stated HPRCA requirement.

## 1. Atomic structure, electron arrangement and periodicity

**School foundation / B.Sc. core.** These ideas support the advanced term-symbol and spectra work in [Inorganic Ch. 11](../inorganic/11_atomic_electronic_spectroscopy.md). This section does not replace that chapter.

### 1.1 Atomic models: what each explained and what failed

| Model / evidence | Main idea | Limitation that motivated the next model |
|---|---|---|
| Dalton | Matter consists of atoms; atoms combine in fixed ratios. | Atoms are divisible; isotopes show that atoms of one element need not have identical mass. |
| Thomson | Electrons embedded in a diffuse positive sphere. | Cannot explain concentrated nuclear charge or alpha-particle large-angle scattering. |
| Rutherford | A tiny positive nucleus contains most mass; electrons occupy the surrounding volume. | Classical orbiting electrons should radiate energy and collapse; does not explain line spectra. |
| Bohr (hydrogen-like ions) | Quantized stationary orbits; transitions emit/absorb $h\nu=\Delta E$. | Works well for one-electron species, not multi-electron splitting, fine structure or chemical bonding. |
| Quantum mechanical | Electrons are described by wavefunctions/orbitals; probabilities replace fixed paths. | Requires mathematical solutions/approximations; orbital pictures are probability-density models, not electron tracks. |

**Subatomic-particle discoveries — HPBOSE XI, Unit II: Structure of Atom**

| Particle | Evidence / scientist | Exam cue |
|---|---|---|
| Electron ($e^-$) | J. J. Thomson’s cathode-ray experiments: rays bend toward a positive plate and are deflected by electric/magnetic fields. | The same negative particle appeared with different cathode materials; atoms therefore contain electrons. |
| Proton ($p^+$) | Goldstein observed positively charged canal rays; **Rutherford later identified the hydrogen nucleus as the proton**. | Canal rays are positive ions whose identity depends on the gas; do not credit Goldstein with isolating the proton. One balanced nuclear example is $^{14}\mathrm N+{}^{4}\mathrm{He}\to{}^{17}\mathrm O+{}^{1}\mathrm H$. |
| Neutron ($n^0$) | Chadwick bombarded beryllium with alpha particles; neutral radiation knocked protons from paraffin. | No electric deflection plus proton recoil supported a neutral particle with mass near a proton: $^{9}\mathrm{Be}+{}^{4}\mathrm{He}\to{}^{12}\mathrm C+{}^{1}\mathrm n$. |

**Laws of chemical combination — HPBOSE XI, Unit I: Some Basic Concepts of Chemistry**

| Law | Short statement | Quick check / example |
|---|---|---|
| Conservation of mass | In a closed reaction, total mass of reactants equals total mass of products. | Balance equations; no atoms or mass disappear. |
| Definite proportions | A pure compound has a fixed element mass ratio. | Water always has H:O mass ratio $2:16=1:8$, whatever the sample size. |
| Multiple proportions | If two elements make multiple compounds, the masses of one that combine with a fixed mass of the other are in small whole-number ratios. | With 12 g C, CO contains 16 g O and CO$_2$ contains 32 g O; $16:32=1:2$. |
| Gay-Lussac’s gaseous-volume law | Reacting gas volumes are in simple whole-number ratios when measured at the same $T,P$. | $2$ volumes H$_2+1$ volume O$_2\to2$ volumes H$_2$O(g), at matched conditions. |
| Avogadro’s law | Equal gas volumes at the same $T,P$ contain equal numbers of molecules. | At matched conditions $V\propto n$; this connects gas-volume ratios to atom/molecule ratios. |

- Dalton’s atomic theory explains fixed ratios and small whole-number ratios.
- Compare reacting gas volumes at the same temperature and pressure.

**Atomic-number terms**

- $Z$: proton number; a neutral atom has $Z$ electrons.
- $A=Z+N$, where $N$ is neutron number.
- **Isotopes:** same $Z$, different $N$; e.g. $^{1}\mathrm{H}$, $^{2}\mathrm{H}$, $^{3}\mathrm{H}$.
- **Isobars:** same $A$, different $Z$; e.g. $^{40}\mathrm{Ar}$ and $^{40}\mathrm{Ca}$.
- Ion electron count: $Z-q$ for a positive charge $q$; $Z+|q|$ for a negative charge $q$.

**Hydrogen-like Bohr model**

$$E_n=-13.6\frac{Z^2}{n^2}\;\mathrm{eV},\qquad r_n=a_0\frac{n^2}{Z},\qquad \Delta E=h\nu=\frac{hc}{\lambda}$$

- Use this model only for one-electron species ($\mathrm{H}$, $\mathrm{He^+}$, $\mathrm{Li^{2+}}$).
- Multi-electron species also need shielding and electron–electron repulsion to be considered.
- **Electronic transitions:**
  - Emission: electron falls to a lower level; photon energy is positive $E_i-E_f$.
  - Absorption: electron moves upward.
- A spectral line is a transition-energy difference, not a direct measurement of an orbital radius.
- For emission from hydrogen-like species, $\frac1\lambda=R_HZ^2\left(\frac1{n_f^2}-\frac1{n_i^2}\right)$ when $n_i>n_f$.
- Lyman lines end at $n_f=1$ (UV); Balmer lines end at $n_f=2$ (visible / near-UV).

### 1.2 Wave behaviour and quantum numbers

- de Broglie wavelength: $\lambda=h/p=h/(mv)$ for a non-relativistic particle.
- Uncertainty relation: $\Delta x\,\Delta p\ge\hbar/2$; an electron cannot be assigned an exact classical orbit with both position and momentum known.
- **Orbital:** a one-electron wavefunction that describes a probability distribution.
  - $|\psi|^2$ is the probability density.
  - A node is a region where this density is zero.
- Time-independent Schrödinger equation: $-\frac{\hbar^2}{2m_e}\nabla^2\psi+V\psi=E\psi$; its eigenfunctions give allowed orbitals/energies under the chosen potential.
- For a hydrogenic s orbital, radial probability is $P_{n0}(r)=r^2|R_{n0}(r)|^2$.
- The most probable radius is where $P(r)$ is largest. It is not found from the 3D density at one point alone.
- **Node counts:**
  - Radial nodes: $n-l-1$.
  - Angular nodes: $l$.
  - Total nodes: $n-1$.
- **Hydrogen examples:**
  - 1s: radial-probability maximum at $a_0$.
  - 2s: one radial node at $2a_0$ and two probability peaks, one inside and one outside the node.

![Hydrogen 1s and 2s radial probability distributions with the 2s node](images/inorg_radial_probability.svg)

| Quantum number | Allowed values | Meaning |
|---|---|---|
| $n$ | 1, 2, 3… | Shell/energy-size scale; shell capacity $2n^2$. |
| $l$ | $0,\ldots,n-1$ | Subshell and angular shape: s, p, d, f for $l=0,1,2,3$. |
| $m_l$ | $-l,\ldots,+l$ | Label for orbital orientation in space; $2l+1$ orbitals per subshell. |
| $m_s$ | $+\tfrac12$ or $-\tfrac12$ | Electron spin projection; at most two opposite-spin electrons per orbital. |

| Subshell | Orbitals | Maximum electrons | Familiar shape cue |
|---|---:|---:|---|
| s | 1 | 2 | spherical |
| p | 3 | 6 | two lobes with a nodal plane |
| d | 5 | 10 | mostly clover-like; $d_{z^2}$ has two lobes and a torus |
| f | 7 | 14 | more angular lobes/nodes |

![Atomic-model timeline: evidence and the limitation that prompted each new model](images/inorg_atomic_models.svg)

**Electron filling**

- Aufbau: fill lower-energy orbitals first as a useful ground-state guide; the order can shift as occupancy/oxidation state changes.
- Pauli: no two electrons in an atom can have the same four quantum numbers.
- Hund: orbitals with the same energy (degenerate orbitals) fill singly with parallel spins before electrons pair.
- Exchange energy helps stabilize this parallel-spin arrangement.
- Common neutral-atom exceptions: Cr $[Ar]3d^5 4s^1$, Cu $[Ar]3d^{10}4s^1$; transition-metal cations normally lose $4s$ electrons before $3d$.
- Half-filled/full subshell stability is one contributor, not a standalone rule for every configuration.

### 1.2.1 Effective nuclear charge: Slater estimate (B.Sc. CHEM 101)

- Group the configuration approximately by $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)(4f)\ldots$; this grouping estimates shielding, not exact orbital energies.
- Shielding constant $S$ gives $Z_{\rm eff}=Z-S$.

| Target electron | Same group | Lower groups | Groups to the right |
|---|---|---|---|
| $ns,np$ | Other electrons in same $(ns,np)$ group: 0.35 each (other $1s$ electron: 0.30). | $n-1$ shell: 0.85 each; $n-2$ or lower: 1.00 each. | 0 |
| $nd,nf$ | Other electrons in same $nd$ or $nf$ group: 0.35 each. | Every group to the left: 1.00 each. | 0 |

**Worked Na example:** $1s^2\,2s^2\,2p^6\,3s^1$.

- For the $3s$ electron: $S=8(0.85)+2(1.00)=8.80$.
- $Z_{\rm eff}=11-8.80=2.20$.
- This is an estimate only. Slater values estimate how strongly other electrons screen the nucleus.
- They do not replace measured ionization energies or full multi-electron wavefunctions.

### 1.3 Periodic trends: compare like species

![NCERT atomic-radius trend figure reused from the inorganic core notes](../inorganic/images/ncert_atomic_radii.png)

*Source crop: NCERT Classification of Elements, PDF p. 14, Fig. 3.4; reused from [Inorganic Ch. 2](../inorganic/02_s_block_elements.md).*

| Property | Across a period, left → right | Down a group | Main reason / caution |
|---|---|---|---|
| Atomic radius | Usually decreases. | Usually increases. | Effective nuclear charge versus added shells; compare the same radius convention. |
| Cation radius | Smaller than parent atom. | Increases down a group. | Electron loss and often shell removal. |
| Anion radius | Larger than parent atom. | Increases down a group. | Added electron–electron repulsion. |
| Isoelectronic radii | Decrease as $Z$ rises. | — | Same electron count, stronger nuclear attraction at larger $Z$. |
| First ionization enthalpy | Usually increases, with subshell/pairing exceptions. | Usually decreases. | $IE_1$ is the energy needed for $X(g)\to X^+(g)+e^-$. Do not infer it from radius alone. |
| Electron-gain enthalpy | Often becomes more negative, but not uniformly. | Often less negative. | Repulsion in small shells and subshell stability cause exceptions (e.g. adding the first electron to Cl is more exothermic than for F). |
| Electronegativity | Usually increases. | Usually decreases. | Bonded-atom scale; not identical to electron-gain enthalpy. |
| Metallic character | Usually decreases. | Usually increases. | Ease of cation formation; transition and heavy-element trends can be irregular. |
| Valency / common oxidation state | Main-group patterns repeat periodically. | Similar outer configuration within a group. | Transition metals have variable states from near-lying $ns$ and $(n-1)d$ energies. |

![Schematic periodic trends for atomic radius, ionization enthalpy and electronegativity](images/inorg_periodic_trends.svg)

- Noble-gas “radii” are often van der Waals radii. Compare them carefully with covalent radii.
- For a useful ionic-size comparison, state the ion charge and coordination number when possible.
- The periodic law says that properties repeat with atomic number.
- The modern table orders elements by $Z$, not by atomic mass.

**Periodic-table development — School foundation**

- **Döbereiner triads:** groups of three similar elements; the middle atomic mass was roughly the mean of the other two.
- **Newlands’ octaves:** properties appeared to repeat every eighth element when ordered by atomic mass; the pattern failed for heavier elements.
- **Mendeleev:** arranged elements mainly by atomic mass and chemical similarity.
- He left gaps and predicted properties of undiscovered elements. Some exceptions to mass order, such as Te/I, remained.
- **Moseley / modern law:** X-ray measurements established atomic number $Z$ as the ordering variable; properties are periodic functions of $Z$.
- **What changed:** isotopes of one element share one position.
- The Te/I mass-order anomaly disappears because the modern table follows atomic number.
- Repeating outer-electron patterns explain why elements in one group behave alike.
- The modern long-form table has 7 periods, 18 groups, and s, p, d, and f blocks. The f-block rows are printed below the main table to save space.

- If an element has no official name yet, it can be given a temporary systematic name using digit roots:
  - 0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn.
  - Put the roots in order, add “ium,” and use their first letters for the symbol.
- Example: $Z=120\to$ unbinilium (Ubn). Use the official name once it has been assigned.

### 1.4 Redox foundation: oxidation numbers and half-reactions

- **Oxidation:** electron loss / oxidation number rises. **Reduction:** electron gain / oxidation number falls.
- Oxidant is reduced; reductant is oxidized.
- Oxidation-number rules:
  - Free element: 0; monatomic ion: equal to its charge; sum of oxidation numbers: equal to the species charge.
  - O is usually −2 (−1 in peroxides); H is usually +1 with nonmetals (−1 in metal hydrides); F is −1.

**Balance in acidic solution**

1. Split oxidation and reduction half-reactions.
2. Balance atoms other than O/H; balance O with $H_2O$; H with $H^+$.
3. Balance charge with $e^-$; multiply to equalize electrons; add and cancel.
4. Verify atoms and net charge.

**Worked example: permanganate oxidizes iron(II) in acid**

$$\begin{aligned}
\mathrm{MnO_4^-+8H^++5e^-}&\to\mathrm{Mn^{2+}+4H_2O}\\
\mathrm{Fe^{2+}}&\to\mathrm{Fe^{3+}+e^-}\quad(\times5)\\
\hline
\mathrm{MnO_4^-+8H^++5Fe^{2+}}&\to\mathrm{Mn^{2+}+4H_2O+5Fe^{3+}}
\end{aligned}$$

- In basic solution, first balance the equation as if it were acidic.
- For every $H^+$, add $OH^-$ to both sides. Convert $H^++OH^-\to H_2O$, then cancel extra water.
- In acid, one $\mathrm{MnO_4^-}$ accepts 5 electrons.
- The ratios change with the medium because Mn(VII) may instead stop at MnO₂ or MnO₄²⁻.

### 1.5 Hydrogen bonding

- A directional attraction between $\mathrm{X-H}$ and Y: $\mathrm{X-H\cdots Y}$.
- It usually forms when X is electronegative (often N, O or F) and Y has an available lone pair or suitable electron density.
- **Donor:** X–H bond; **acceptor:** Y lone pair or suitable π electron density. An acceptor need not bear H.
- **Intermolecular:** between molecules; water networks, alcohols, carboxylic-acid dimers. Usually increases boiling point/viscosity and can increase water solubility.
- **Intramolecular:** within one molecule; e.g. o-nitrophenol or salicylaldehyde.
- It can reduce intermolecular association. Compared with an isomer that can hydrogen-bond to water, it often lowers water solubility.
- Suitable donor–acceptor geometry favors stronger, shorter H bonds.
- H bonds do not all have the same strength just because H is attached to an electronegative atom.
- Distinguish hydrogen bonding from covalent X–H bonding and from a generic dipole–dipole interaction.

```mermaid
flowchart LR
  D[Donor X–H] -->|H-bond| A[Acceptor Y: lone pair / π density]
  A --> I[Intermolecular: molecule-to-molecule]
  A --> N[Intramolecular: within one molecule]
  I --> P[Association: bp / viscosity / solubility may rise]
  N --> Q[Can mask donor/acceptor sites and change properties]
```

## 2. Lattice energy: Born–Haber and Born–Landé

- **B.Sc. core:** HPRCA focuses on lattice energy and Born–Haber reasoning.
- Born–Landé gives a useful deeper model. It is not an explicit target-syllabus requirement.
- See the existing [bonding notes](../inorganic/01_chemical_bonding_and_molecular_structure.md) for full Born–Haber cycles and sign convention.

### 2.1 Born–Landé model

For a 1:1 ionic crystal with nearest-neighbour separation $r_0$:

$$U_{\rm diss}=\frac{N_A M |z_+z_-|e^2}{4\pi\epsilon_0 r_0}\left(1-\frac1n\right)>0$$

- $U_{\rm diss}$: energy per mole to separate a crystal into gaseous ions. Lattice formation energy is $-U_{\rm diss}$.
- $M$: Madelung constant for the crystal structure; $z_+,z_-$: ionic charges; $n$: Born exponent for short-range repulsion; $r_0$: distance between nearest unlike ions.
- In kJ mol⁻¹ with $r_0$ in Å, $N_Ae^2/(4\pi\epsilon_0)\approx1389.35\;\mathrm{kJ\,Å\,mol^{-1}}$.
- The model assumes point charges in an ideal repeating lattice, with Coulomb attraction and an empirical repulsion term.
- It does not fully include polarization, covalency, thermal effects or zero-point effects.
- Larger $|z_+z_-|$ or $M$, and smaller $r_0$, raise $U_{\rm diss}$.
- A larger $n$ makes $(1-1/n)$ closer to 1, so the predicted value rises.

**Worked NaCl estimate** ($M=1.7476, r_0=2.814\,\mathring A, n=9.1, |z_+z_-|=1$):

$$U_{\rm diss}\approx\frac{1389.35(1.7476)}{2.814}\left(1-\frac1{9.1}\right)=7.68\times10^2\;\mathrm{kJ\,mol^{-1}}$$

- Report $U_{\rm form}\approx-768\;\mathrm{kJ\,mol^{-1}}$ with this convention.
- Treat this as a model estimate.
- Keep the sign convention consistent: lattice dissociation is positive, while lattice formation enthalpy in this Born–Haber cycle is negative.

## 3. Hydrogen chemistry (HPU B.Sc. CHEM202 bridge)

### 3.1 Position, isotopes and production

- Hydrogen has electron configuration $1s^1$.
- It can lose one electron to form H⁺, gain one to form H⁻ in an ionic hydride, or share an electron in a covalent bond.
- Hydrogen therefore has some similarities to both alkali metals and halogens, but it is not a typical member of either group.
- Isotopes: protium $^{1}H$ (0 neutrons), deuterium $^{2}H=D$ (1), tritium $^{3}H=T$ (2; radioactive β⁻ emitter).
- Ordinary water contains mainly H₂O with a small natural D fraction; heavy water is D₂O.
- Industrial hydrogen: steam reforming followed by water-gas shift:

$$\mathrm{CH_4+H_2O(g)\rightleftharpoons CO+3H_2}\quad(\text{endothermic})$$
$$\mathrm{CO+H_2O(g)\rightleftharpoons CO_2+H_2}\quad(\text{shift})$$

- Electrolysis: $2H_2O\to2H_2+O_2$; low-carbon hydrogen depends on the electricity source.
- Heavy water is concentrated by isotope exchange or several separation steps.
- During electrolysis, ordinary hydrogen-containing water breaks down more readily. The water left behind becomes richer in D.
- A single ordinary distillation step cannot produce useful-purity heavy water.

### 3.2 Ortho- and para-hydrogen

- Each proton has nuclear spin $1/2$.
- Together, the protons have total nuclear spin $I=1$ (ortho, triplet) or $I=0$ (para, singlet).
- H₂ has identical nuclei, so nuclear-spin symmetry is linked to rotational parity.
- **Ortho-H₂:** parallel nuclear spins, odd rotational quantum number $J=1,3,…$; three spin substates.
- **Para-H₂:** antiparallel coupled spins, even $J=0,2,…$; one spin state.
- Near room temperature, the equilibrium mixture is about 3:1 ortho:para. The $J=1$ ortho state has three nuclear-spin substates.
- At low temperature, para-H₂ dominates because its ground rotational level is $J=0$.
- Conversion releases heat as the mixture moves toward the para-rich low-temperature equilibrium.
- Liquefaction and storage processes must account for this heat.

### 3.3 Heavy water, hydrates and hydrogen bonds

| Topic | Core facts | Use / caution |
|---|---|---|
| D₂O | Higher molar mass and lower zero-point vibrational energy than H₂O; isotope effects change rates/equilibria. | Used as a neutron moderator or research solvent. It can harm health if it replaces too much body water. It is not radioactive. |
| Hydrate | A crystalline solid containing water in a definite or variable amount; e.g. CuSO₄·5H₂O, MgSO₄·7H₂O. | Heating may remove water and change color/structure; not every hydrated solid has a fixed integer hydration state. |
| Clathrate hydrate | Water cages enclose guest molecules without ordinary covalent bonding to them. | Methane hydrates are an important natural example; gas hydrate formation can obstruct pipelines. H₂ enclathration is a specialized high-pressure case. |
| Hydrogen bond | $X-H\cdots Y$ association; compare §1.5. | Explains water’s unusually high bp, ice lattice/low density, solubility and many hydrate structures. |

- **Water of crystallization** is part of a crystal formula; “wet” surface water or adsorbed moisture is not the same.
- Heat hydrate samples cautiously: decomposition may release corrosive or toxic material; use the experiment’s prescribed apparatus.

## 4. Transition/f-block extensions and coordination applications

**School foundation / B.Sc. core.** Adds HPBOSE Class XII occurrence, interstitial compounds/alloys and actinoid comparison, plus Werner’s coordination model and applications.

### 4.1 Occurrence, interstitial compounds and alloys

| Family / substance | Occurrence examples | Recall cue |
|---|---|---|
| Fe | Hematite Fe₂O₃; magnetite Fe₃O₄ | Common oxides; extraction uses redox and slag chemistry. |
| Cr | Chromite FeCr₂O₄ | Source of chromium; roasting converts Cr(III) to chromate. |
| Mn | Pyrolusite MnO₂ | Oxidant / precursor to manganate and permanganate. |
| Cu | Chalcopyrite CuFeS₂; malachite Cu₂CO₃(OH)₂ | Sulfide and carbonate ore examples. |
| Lanthanoids | Monazite and bastnäsite minerals | Often mixed; separation exploits small differences across the series. |
| Actinoids | U occurs in pitchblende/uraninite; Th in monazite | Radioactivity and isotope composition matter in handling and analysis. |

**First-row d-block trend bridge — HPBOSE XII Unit IV / HPU B.Sc. CHEM304 DSE comparator (historical)**

| Property across Sc → Zn | Trend / explanation |
|---|---|
| Metallic character | All are metals; metallic/electropositive character generally declines modestly across the row, but the change is small and not a perfectly smooth sequence. |
| Atomic radius | Gradual contraction as nuclear charge rises; added 3d electrons shield incompletely. |
| First ionization enthalpy | Overall small rise with irregular steps from 3d/4s occupancy, pairing and exchange effects; do not infer a strictly increasing value at every element. |
| Ionic radius | For a fixed oxidation state and coordination number, generally contracts across the series; higher charge usually gives a smaller ion. Compare like species. |
| Oxidation state | Variable states reflect the similar energies of 3d and 4s electrons; the highest common states peak near the middle and lower states become more prominent toward the end. |
| Colour / magnetism | Part-filled d shells commonly give d–d colour and unpaired-spin magnetism; d$^0$/d$^{10}$ ions are often colourless/diamagnetic unless charge transfer or another effect intervenes. |
| Catalysis | Variable oxidation states, coordination and adsorption can enable alternative pathways; catalytic activity depends on catalyst, surface and reaction, not a single row-wide ranking. |

- **Interstitial compound:** small C, N, B or H atoms occupy metal-lattice holes. Examples: Fe₃C, TiC, TiN, metal hydrides.
- Often hard/high-melting and non-stoichiometric; retain some metallic conductivity. Their properties differ from simple molecular compounds.
- **Alloy:** metallic solid solution or intermetallic phase with altered hardness, corrosion resistance or strength; e.g. Fe–C steel, stainless Fe–Cr–Ni.
- Do not confuse a substitutional alloy (similar-size atoms replace host atoms) with an interstitial compound (small atoms enter holes).

### 4.2 Lanthanoids versus actinoids

| Feature | Lanthanoids (4f) | Actinoids (5f) |
|---|---|---|
| Common oxidation states | +3 dominates; +2/+4 for selected elements. | +3 common, but +4/+5/+6 and sometimes +7 are more accessible early in series. |
| Orbital participation | 4f orbitals are shielded and contract across series. | 5f orbitals are more radially extended early in series; covalency is more significant. |
| Spectra / magnetism | Sharp f–f bands; many magnetic ions. | More complex spectra; strong spin–orbit effects and radioactive isotopes. |
| Complexation | Less directional / often largely ionic. | Stronger, more variable complexation and redox behavior. |
| Contraction | Lanthanoid contraction results from poor 4f shielding; it affects atomic sizes and separation. | Actinoid contraction also occurs. Participation of 5f, 6d and 7s orbitals makes its trends less uniform. |

- Use lanthanoid contraction to explain why Zr and Hf have similar radii.
- It also explains why ionic radii decrease from La³⁺ to Lu³⁺ and why separating neighboring elements is difficult.
- Keep the **periodic trend** separate from its consequences.
- Consequences include lower hydroxide basicity across the series, a greater tendency to form complexes, and small size differences among later elements.

### 4.3 Werner’s coordination model and uses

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

- The precipitation results support a fixed inner coordination sphere and geometry.
- Werner’s model does not, by itself, describe modern orbital bonding.
- In an octahedron, [Co(NH₃)₄Cl₂]⁺ can have cis and trans forms. This was important evidence for directional secondary valence.
- **Qualitative analysis:** stable complexes can reveal or hide ions in a test.
- Examples: deep-blue $[Cu(NH_3)_4]^{2+}$, blood-red Fe³⁺–thiocyanate, and cyanide complexes used in separations.
- Complex formation can help detect a selected ion, but it can also interfere with tests.
- **Extraction:** cyanide leaching forms soluble $[Au(CN)_2]^-$.
- Recover the metal by controlled reduction.
- Cyanide is acutely toxic. This is industrial chemistry, not a classroom preparation.
- **Biology:** heme Fe binds O₂ reversibly; chlorophyll contains Mg; vitamin B₁₂ contains Co; metalloenzymes use Zn, Fe, Cu, Mo and other ions.

## 5. HPU M.Sc. core extensions

### 5.1 Group theory for molecular symmetry

- A **group** is a set of symmetry operations with four rules: closure, associativity, an identity operation $E$, and an inverse for every operation.
- Operations: $C_n$ rotation, $\sigma$ reflection, $i$ inversion, and $S_n$ improper rotation.
- A **point group** contains operations that leave at least one point fixed.
- Product $AB$ means do $B$ first, then $A$.
- The order matters for non-commuting operations (operations whose order changes the result). In $C_{2v}$, $C_2\sigma_v(xz)=\sigma_v(yz)$.

**$C_{2v}$ character table** (water is $C_{2v}$; $C_2$ axis taken as z):

| Irrep | $E$ | $C_2(z)$ | $\sigma_v(xz)$ | $\sigma_v'(yz)$ | Example basis functions |
|---|---:|---:|---:|---:|---|
| A₁ | 1 | 1 | 1 | 1 | z; $x^2,y^2,z^2$ |
| A₂ | 1 | 1 | −1 | −1 | $R_z,xy$ |
| B₁ | 1 | −1 | 1 | −1 | x, $R_y,xz$ |
| B₂ | 1 | −1 | −1 | 1 | y, $R_x,yz$ |

**$C_{3v}$ character table** (NH₃):

| Irrep | $E$ | $2C_3$ | $3\sigma_v$ | Example basis |
|---|---:|---:|---:|---|
| A₁ | 1 | 1 | 1 | z; $z^2,x^2+y^2$ |
| A₂ | 1 | 1 | −1 | $R_z$ |
| E | 2 | −1 | 0 | $(x,y)$, $(R_x,R_y)$; paired degenerate basis |

- A **character** is the trace (sum of diagonal values) of a representation matrix.
- Reduce a reducible representation with $a_i=(1/h)\sum_R n_R\chi^{(\Gamma)}(R)\chi^{(i)}(R)^*$.
- $h$ is the group order; $n_R$ is the number of operations in class $R$; $a_i$ gives the number of times irrep $i$ appears.
- The three H 1s ligand orbitals in NH₃ reduce as $A_1+E$.
- These symmetry-adapted linear combinations (SALCs) mix with N orbitals of matching symmetry. In this idealized model, orbitals with different symmetry have zero overlap.
- In water, the equivalent H 1s orbitals also form symmetric and antisymmetric combinations.
- Match each combination to an O orbital with the same $C_{2v}$ symmetry.
- With the axes used here (molecular plane xz, $C_2$ axis z), the water H(1s) SALCs are $A_1+B_1$. $A_1$ matches O $2s/2p_z$ and $B_1$ matches O $2p_x$.
- For an electric-dipole transition to be allowed by symmetry, the direct product $\Gamma_i\times\Gamma_\mu\times\Gamma_f$ must contain the totally symmetric irrep.

![Water C2v SALCs and symmetry-matched oxygen orbitals](images/inorg_water_c2v_salc.svg)

```mermaid
flowchart LR
  H[Equivalent ligand orbitals] --> SALC[Symmetry-adapted combinations]
  SALC -->|same irrep| M[Central-atom orbital]
  SALC -->|different irrep| Z[Zero overlap in ideal symmetry]
  M --> MO[Bonding / antibonding MOs]
```

### 5.1.1 Named symmetry/MO applications in CHEM 101

| Molecule | Point-group / orbital picture | Symmetry and bonding conclusion |
|---|---|---|
| BF₃ | $D_{3h}$; B is central and three F atoms lie in a plane. The three F σ-donor orbitals form $A_1'+E'$ SALCs. | B 2s ($A_1'$) mixes with $A_1'$; B 2pₓ, 2pᵧ ($E'$) mix with $E'$. For π bonding, the three F out-of-plane p orbitals form $A_2''+E''$; B 2p_z is $A_2''$, so this pair can mix and permit F→B π donation. |
| Ethylene, C₂H₄ | $D_{2h}$, C=C along x and molecular plane xy. Carbon 2p_z orbitals are perpendicular to the plane. With this axis convention, H 1s SALCs are $A_g+B_{1g}+B_{2u}+B_{3u}$. | C 2s / 2pₓ SALCs are $A_g+B_{3u}$; C 2pᵧ SALCs are $B_{1g}+B_{2u}$; hence H σ SALCs mix only with carbon orbitals of matching irrep. The two C 2p_z orbitals form $B_{1u}+B_{2g}$, giving occupied π and empty π* MOs. |
| Diborane, B₂H₆ | $D_{2h}$; terminal B–H pairs plus two bridging H atoms. | The bridge-H 1s orbitals form symmetry-adapted combinations; compatible B orbitals of the same irrep mix with them. The B–H–B bridges are 3-center–2-electron bonds, not two ordinary localized 2-center bonds. Symmetry predicts allowed mixing; electron count explains electron deficiency. |

![Symmetry-matched orbitals in BF3, ethylene and diborane](images/inorg_named_mo_examples.svg)

**Diborane SALCs using the coordinate convention of the cited projection-operator source**

- Terminal-H $1s$ set: $A_g+B_{2g}+B_{1u}+B_{3u}$.
- Bridging-H $1s$ set: $A_g+B_{2u}$.
- B-pair orbitals: $2s,2p_x\to A_g+B_{3u}$; $2p_y\to B_{1g}+B_{2u}$; $2p_z\to B_{2g}+B_{1u}$.
- Mix ligand and boron orbitals only when they have the same symmetry label (irrep). The bridge-H SALCs labeled $A_g$ and $B_{2u}$ match boron orbitals with the same labels.
- The occupied bonding combinations form the bridge 3-centre, 2-electron bonds (3c–2e). Changing the coordinate axes can change the labels, but not which orbitals can mix.

- **BF₃ / ethylene recap:** symmetry determines which orbital pairs may mix; comparable energy and overlap determine interaction strength.
- Ethylene labels above use C=C along x and the molecular plane xy; another axis convention changes labels, not bonding.

### 5.2 Non-aqueous solvents: sulfuric acid and liquid BrF₃

- **Why use a non-aqueous solvent?** Water makes many strong acids or bases appear equally strong (the leveling effect).
- Water also reacts with some solutes and cannot stabilize every oxidation state or ligand.
- A solvent can change acid/base strength, redox potential, solubility and reaction pathway.

**Liquid sulfuric acid**

- Sulfuric acid is a colorless, oily, highly viscous, high-boiling liquid.
- Mixing it with water releases much heat (it is strongly exothermic).
- It still conducts ions well because ions formed by self-ionization and proton transfer can move through the liquid.
- Self-ionization:

$$2\mathrm{H_2SO_4}\rightleftharpoons\mathrm{H_3SO_4^++HSO_4^-}$$

- Solvent-system acid: increases $\mathrm{H_3SO_4^+}$; solvent-system base: increases $\mathrm{HSO_4^-}$.
- Strong acid, dehydrating agent and oxidant depending on concentration, temperature and substrate.
- Solvent-system neutralization is the reverse of self-ionization:

$$\mathrm{H_3SO_4^+ + HSO_4^- \to 2H_2SO_4}$$

- Example oxidizing behavior:

$$\mathrm{Cu+2H_2SO_4(conc)\to CuSO_4+SO_2+2H_2O}$$

- It conducts well despite its viscosity because it has many mobile ions and proton-transfer pathways.
- Viscosity alone does not predict conductivity.
- **Leveling vs. differentiating:** in water, acids stronger than H₃O⁺ are converted mostly to H₃O⁺, so they appear similarly strong.
- A less basic solvent can show clearer differences between them.
- Acid-strength rankings depend on the solvent.

**Liquid bromine trifluoride, BrF₃**

- **BrF₃:** a T-shaped, polar, highly reactive fluorinating/oxidizing liquid near room temperature.
  - NIST lists $T_{boil}=398.95\,\mathrm{K}$ (about 126 °C; [NIST Chemistry WebBook](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7787715&Mask=4)).
  - Its compiled fusion datum is inconsistent, so no melting point is given here.
- Self-ionization:

$$2\mathrm{BrF_3}\rightleftharpoons\mathrm{BrF_2^++BrF_4^-}$$

- Fluoride acceptors increase $\mathrm{BrF_2^+}$ (solvent-system acid behavior); fluoride donors increase $\mathrm{BrF_4^-}$ (base behavior).
- **Fluoride-donor / solvolysis example:**

$$\mathrm{KF+BrF_3\to KBrF_4}$$

- **Fluoride-acceptor example:** $\mathrm{SbF_5}$ accepts $F^-$, giving the solvent acid salt $\mathrm{[BrF_2][SbF_6]}$:

$$\mathrm{SbF_5+BrF_3\to[BrF_2][SbF_6]}$$

- Neutralization of those ions regenerates solvent: $\mathrm{KBrF_4+[BrF_2][SbF_6]\to2BrF_3+KSbF_6}$.
- Such solvolysis dissolves many metal fluorides and can form coordination/fluorometallate species; the exact product depends on cation, fluoride activity and solvent conditions.
- BrF₃ is a highly reactive fluorinating/oxidizing liquid; reactions are discussed conceptually only. Never imply it is a routine teaching-lab solvent.

### 5.3 Magnetochemistry beyond the spin-only rule

- **Diamagnetic species:** all electrons are paired. The induced magnetic moment opposes the applied field; $\chi_M<0$.
- **Paramagnetic species:** one or more electrons are unpaired. The magnetic moment tends to align with the field; $\chi_M>0$.
- Curie law for non-interacting paramagnets: $\chi_M=C/T$; deviations/interactions may be modeled by Curie–Weiss $\chi_M=C/(T-\theta)$.
- Spin-only moment: $\mu_{so}=\sqrt{n(n+2)}$ BM, where $n$ is the number of unpaired electrons.
- This formula works best when the ligand field quenches (reduces) orbital angular momentum and spin–orbit effects are small.
- From measured molar susceptibility in cgs units:

$$\mu_{eff}(\mathrm{BM})=2.828\sqrt{\chi_M T}$$

  Here $\chi_M$ is in cm³ mol⁻¹ and $T$ is in K. Use the unit convention that matches the data in the question.

| d⁴ octahedral case | Occupancy | $n$ | $\mu_{so}$ |
|---|---|---:|---:|
| High spin | $t_{2g}^3e_g^1$ | 4 | √24 = 4.90 BM |
| Low spin | $t_{2g}^4$ | 2 | √8 = 2.83 BM |

- **Orbital contribution:** orbital angular momentum can add to the spin moment.
  - A ligand field often splits orbital states and “quenches” this contribution, meaning it reduces it.
  - Spin–orbit coupling and nearby excited states can restore some of the contribution.
- **Van Vleck paramagnetism:** the magnetic field mixes a nonmagnetic ground state with excited states.
- This gives a temperature-independent contribution, approximately proportional to $\sum_{n>0}|\langle0|\hat\mu_z|n\rangle|^2/(E_n-E_0)$.
- A measured moment may differ from the spin-only value.
- Before assigning oxidation or spin state, check how the moment changes with $T$, along with geometry and orbital degeneracy.

**Susceptibility calculation:** if $\chi_M=1.00\times10^{-2}\;\mathrm{cm^3\,mol^{-1}}$ at $T=300\,\mathrm{K}$,

$$\mu_{eff}=2.828\sqrt{(1.00\times10^{-2})(300)}=4.90\;\mathrm{BM}$$

- The spin-only value $\sqrt{24}=4.90$ BM agrees with four unpaired electrons (e.g. high-spin octahedral d⁴).
- This comparison assumes the orbital contribution is quenched and Curie behavior applies.

### 5.4 Nitrosyl, phosphine and cyanide metal–π bonding

| Ligand | Main donation | Back-bonding / diagnostic | Exam-safe caveat |
|---|---|---|---|
| CO | C lone-pair $\sigma$-donation | Metal $d_\pi\to\pi^*(CO)$ lowers $\nu(CO)$. | Frequency depends on charge, geometry and other ligands; compare like structures. |
| NO | N-end donation; linear and bent geometries differ strongly. | Metal-to-$\pi^*(NO)$ back-donation affects $\nu(NO)$; linear M–N–O often has substantial NO⁺ character, bent NO often more reduced. | Formal donor/electron count depends on convention and covalency; state the convention. |
| CN⁻ | C-end $\sigma$-donation. | $\pi$-acceptor back-bonding weakens C–N and shifts $\nu(CN)$. | Distinguish terminal M–C≡N from bridging M–CN–M; linkage changes spectra. |
| PR₃ | P lone-pair $\sigma$-donation; substituents tune donor strength. | Many phosphines can accept some $\pi$-density; they tune metal electron density and CO stretching frequencies in mixed carbonyls. | Donor and steric effects can oppose one another; do not infer a single trend without specifying ligand set. |

![Metal-to-ligand pi back-bonding and its bond-length and IR-frequency effects](images/inorg_metal_pi_bonding.svg)

- Strong-field ligands such as CN⁻ and CO can stabilize low-spin configurations.
- π-acceptor ligands often stabilize low oxidation states by accepting electron density from the metal.
- Hard, electronegative O/F donors more often stabilize very high oxidation states.
- Ligand non-innocence can make formal oxidation-state assignments unclear.
- Examples: Ni(CO)₄ has formal Ni(0), and [Co(CO)₄]⁻ has Co(−I). MnO₄⁻ contains Mn(VII), and OsO₄ contains Os(VIII).
- These formal states depend on ligand stabilization and covalency as well as the metal electron count.
- Compare IR data for similar complexes: stronger back-donation into ligand $\pi^*$ usually weakens the ligand's internal bond and lowers its stretching frequency.
- Useful examples: low-spin $[Fe(CN)_6]^{4-}$ and $[Fe(CN)_6]^{3-}$; nitroprusside $[Fe(CN)_5NO]^{2-}$; and metal carbonyls such as Ni(CO)₄.
- Ni(CO)₄ is also diagrammed in [Coordination Ch. 7](../inorganic/07_coordination_chemistry.md).

**Broader carbonyl examples (degree extension)**

| Class | Example | Structural / spectroscopy cue |
|---|---|---|
| Mononuclear | Ni(CO)₄, Fe(CO)₅ | Terminal CO ligands; tetrahedral Ni(CO)₄ and trigonal-bipyramidal Fe(CO)₅ are common 18-electron examples. |
| Polynuclear | Mn₂(CO)₁₀, Co₂(CO)₈, Fe₂(CO)₉ | Metal–metal bonding; some structures include bridging CO, whose stretching bands often occur below comparable terminal-CO bands. |
| Back-bonding comparison | CO-rich low-valent complexes | Greater metal→CO π* donation usually weakens C–O and lowers ν(CO); compare complexes with similar geometry/charge. |

### 5.5 Host–guest recognition — HPU M.Sc. CHEM 101/102

- **Complementarity:** choose a host whose shape is already arranged to bind the guest.
  - Match the guest's size, shape, charge and binding-site positions.
- When comparing binding strengths, include desolvation (removal of solvent molecules from host and guest) and competition from other guests.
- **Spherical cations:** crown ethers bind through oxygen donors in the ring. A cryptand surrounds the ion in three dimensions.
- Example: 18-crown-6 often binds K⁺ well. Selectivity depends on the solvent and competing ions.
- **Directional guests:** tetrahedral ammonium ions and similar guests can fit receptors with inward-pointing donors/acceptors.
- Suitable hosts include macrobicyclic or macrotricyclic structures.
- Anion receptors often use inward-pointing H-bond donors and electrostatic attraction.
- **Neutral inclusion:** a cyclodextrin can host a suitably sized hydrophobic guest in its cavity. Useful for solubility changes and separations.
- **Mechanical bonds:** a catenane has interlocked rings. A rotaxane has a ring trapped on an axle by stoppers.
- A change at the binding site can move the ring. [HPU M.Sc. syllabus, CHEM 101 unit V and CHEM 102 unit I](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf)

## 6. Photoelectron and nuclear chemistry

### 6.1 PES / ESCA / Auger spectroscopy

- Photoelectron spectroscopy uses a photon to remove an electron.
- The measured kinetic energy gives the binding energy:

$$E_B=h\nu-E_K-\Phi$$

- **PES energy terms:** $h\nu$ is photon energy; $E_K$ is photoelectron kinetic energy; $\Phi$ corrects for the work function of the instrument/sample.
- **UPS:** usually uses UV photons to probe valence orbitals / ionization energies.
- **XPS / ESCA:** X-rays eject core electrons; binding-energy shifts report elemental identity and chemical environment/oxidation state.
- Spectral peaks come from occupied orbitals or core levels.
- Spin–orbit splitting and molecular geometry can split or change the shape of peaks.
- **Koopmans approximation:** for a closed-shell Hartree–Fock model, vertical ionization energy $I_i\approx-\epsilon_i$ (the negative of the occupied orbital energy).
- Electron relaxation, electron correlation and satellite peaks cause differences from this approximation.
- **Auger process:** an electron from a higher level fills a core hole.
  - The released energy ejects another electron.
  - Auger kinetic energy is characteristic of the element and its local environment.
  - It depends much less on photon energy than the XPS photoelectron $E_K$.
- Check instrument calibration and the charging reference before comparing absolute binding energies.
- Chemical-shift values are not universal constants.

**Named spectral examples**

- **N₂:** its three outer-valence UV photoelectron band systems come from removing electrons from $\sigma_g(2p)$, $\pi_u(2p)$, and $\sigma_u(2s)$ orbitals.
- The highest occupied molecular orbital (HOMO), $\sigma_g(2p)$, gives the first ionization.
- The two equal-energy $\pi_u$ orbitals produce one electronic band system. That band can still show vibrational structure.
- **O₂:** the highest occupied orbitals are $\pi_g^*(2p)$; first ionization removes from this antibonding pair and changes the open-shell configuration.
- **Isoelectronic 10-electron sequence:** Ne, HF, H₂O, NH₃ and CH₄ each have 10 total electrons.
- Their PES peak patterns differ because their nuclear charge distributions, bonding/lone-pair character and symmetry are different.
  - Use calibrated spectra plus MO symmetry; do not infer identical energies from equal electron count.

![Qualitative PES examples and Auger relaxation sequence](images/inorg_pes_auger.svg)

```mermaid
flowchart LR
  P[Photon hν] -->|absorbed| C[Core / valence electron]
  C -->|ejected with E_K| E[Photoelectron detector]
  E --> B[Calculate E_B = hν − E_K − Φ]
  H[Core hole] -->|higher electron fills hole| R[Relaxation energy]
  R -->|second electron ejected| A[Auger electron]
```

### 6.2 Nuclear binding, decay and reaction energy

- Atomic mass defect (mass missing when nucleons bind together) for a neutral atom:

$$\Delta m=Zm(^{1}\mathrm{H})+Nm_n-m_{\rm atom},\qquad E_b=\Delta m c^2$$

- $1\,u\,c^2\approx931.5$ MeV.
- Binding energy per nucleon, $E_b/A$, gives a broad measure of stability. It cannot fully predict whether a nucleus will decay.
- Use masses consistently: pair atomic masses with hydrogen-atom masses, or nuclear masses with proton masses.
- This keeps electron masses from being counted incorrectly.
- Reaction energy:

$$Q=(\sum m_{initial}-\sum m_{final})c^2$$

  $Q>0$: energy is released; $Q<0$: energy must be supplied. This does not yet include kinetic-threshold details.

**Worked fusion Q-value:** $^{2}H+{}^{3}H\to{}^{4}He+n$.

- $m_i=2.014102+3.016049=5.030151\,u$.
- $m_f=4.002603+1.008665=5.011268\,u$.
- Δm $=0.018883\,u$; $Q\approx0.018883\times931.5=17.6$ MeV.

| Decay | Nuclear change | Charge / mass-number change |
|---|---|---|
| $\alpha$ | Emit $^{4}He^{2+}$ | $Z-2, A-4$ |
| $\beta^-$ | $n\to p+e^-+\bar\nu_e$ | $Z+1, A$ |
| $\beta^+$ | $p\to n+e^++\nu_e$ | $Z-1, A$ |
| Electron capture | $p+e^-\to n+\nu_e$ | $Z-1, A$ |
| $\gamma$ | Excited nucleus emits photon | $Z,A$ unchanged |

- Radioactive decay follows first-order kinetics: $N=N_0e^{-\lambda t}$, $A_{activity}=\lambda N$, $t_{1/2}=\ln2/\lambda$.
- A short-lived daughter can reach parent–daughter equilibrium when it is produced by a longer-lived parent.
- In this case, daughter activity is linked to the parent; do not treat it as a new independent constant.
- **Fission:** heavy nucleus splits into fragments + neutrons; neutron economy/criticality governs a chain reaction.
- **Fusion:** light nuclei combine; Coulomb-barrier/tunnelling and confinement conditions matter.
- **Nuclear structure models:**
  - Liquid-drop model captures bulk volume/surface/Coulomb/asymmetry/pairing contributions and explains gross binding trends/fission.
  - Shell model adds quantized single-particle levels and magic proton/neutron numbers 2, 8, 20, 28, 50, 82, 126.
  - Collective model couples shell motion to nuclear rotations/vibrations, especially in deformed nuclei.
- **Reaction cross-section (σ):** an effective measure of the chance of interaction per target nucleus; 1 barn = 10⁻²⁸ m².
- It depends on projectile energy, target and reaction channel. It is not a literal hard-sphere area.
- **Fission yield:** the fraction of fissions that produce a certain fragment or mass range.
  - **Independent yield:** the fragment forms directly in fission.
  - **Cumulative yield:** includes fragments formed later by radioactive decay.
  - Low-energy actinide fission often gives a mass-yield curve with two broad peaks. Yield is not the total $Q$-value.
- Tracers follow the movement of a labeled atom or isotope.
- Neutron activation identifies elements by measuring characteristic decay radiation after neutron capture.
- **Detectors:** an ionization chamber measures collected ion pairs.
- A proportional counter amplifies the signal in proportion to the number of ion pairs.
- A GM counter gives large pulses but little information about energy.

## 7. Optional degree extensions

### 7.1 Acid–base frameworks and HSAB

| Model | Acid | Base | Example / limit |
|---|---|---|---|
| Arrhenius | Raises $H_3O^+$ in water. | Raises $OH^-$ in water. | Water-specific; misses many nonaqueous reactions. |
| Brønsted–Lowry | Proton donor. | Proton acceptor. | $NH_3+H_2O\rightleftharpoons NH_4^++OH^-$. |
| Lewis | Electron-pair acceptor. | Electron-pair donor. | $BF_3+{:}NH_3\to F_3B\leftarrow NH_3$. |
| Solvent-system | Increases characteristic solvent cation. | Increases characteristic solvent anion. | For BrF₃, $BrF_2^+$ acid / $BrF_4^-$ base; solvent-dependent. |
| Lux–Flood | Oxide-ion acceptor. | Oxide-ion donor. | $SiO_2+O^{2-}\to SiO_3^{2-}$; useful for molten oxides. |

- HSAB is a qualitative Lewis-acid/base matching rule.
- Hard acids tend to prefer hard bases; soft acids often prefer soft bases.
- Typical hard acids: H⁺, Mg²⁺, Al³⁺. Typical hard bases: F⁻ and O-donor ligands.
- Typical soft acids: Ag⁺, Hg²⁺, Pt²⁺. Typical soft bases: I⁻, S-donor ligands and many phosphine ligands.
- Borderline examples include Fe²⁺, Co²⁺, Ni²⁺, Br⁻ and pyridine; their behavior depends on context.
- HSAB predicts trends. It does not give an absolute stability ranking independent of solvent, geometry and competing ligands.

### 7.2 Bioinorganic snapshots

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

### 7.3 NQR and advanced instrument cues

- **Nuclear quadrupole resonance (NQR):** nuclei with spin $I\ge1$ and a non-zero quadrupole moment interact with the local electric-field gradient.
- NQR does not require an external magnetic field.
- For $I=3/2$, asymmetry parameter $\eta\in[0,1]$:

$$\nu_Q=\frac{eQ V_{zz}}{2h}\sqrt{1+\eta^2/3}$$

- NQR is sensitive to local bonding and crystal symmetry.
- It is not observed for spin-1/2 nuclei such as $^{1}H$ or $^{19}F$.
- Instrumental methods to recognize:
  - **AAS:** measures element-specific absorption by ground-state atoms.
  - **ICP-OES:** measures light emitted by excited atoms/ions in a plasma.
  - **UV–visible colorimetry:** measures absorption by a colored species.
  - **Flame photometry:** measures light emitted by easily excited metals in a flame.
- Instrument results need standards, blanks, calibration range and matrix-interference checks; an instrument label alone does not make a result quantitative.

### 7.4 Industrial chemicals and environment (HPU B.Sc. CHEM302 DSE; optional)

- HPU’s official 2018–19 syllabus gives the CHEM302 unit outline on pp. 34–35.
  - This panel shows three inorganic processes.
  - The [Physical Chemistry supplement](physical.md) covers the course’s named topics in industrial gases and chemicals, metallurgy, pollution, water, energy, biocatalysis and practical work.
  - Together, these sections are a short revision map. They are not a full industrial-chemistry text or lab manual.

| Process | Representative chemistry / use | Process and environmental cue |
|---|---|---|
| Haber–Bosch | $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$; promoted Fe catalyst; ammonia feeds fertilizer manufacture. | High pressure and temperature; hydrogen source drives much of the energy/CO₂ footprint; prevent NH₃ and NOₓ release. |
| Contact | $\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}$ over $\mathrm{V_2O_5}$; $\mathrm{SO_3+H_2SO_4\to H_2S_2O_7}$ then dilution gives sulfuric acid. | Recover SO₂; control acid mist, heat and corrosion. |
| Solvay | Heating $\mathrm{2NaHCO_3\to Na_2CO_3+CO_2+H_2O}$ gives soda ash for glass/detergents; NH₃ is recycled. | Lime/limestone calcination emits CO₂; CaCl₂-rich brine and water handling are process concerns. |

### 7.5 Advanced organometallic catalysis (HPU M.Sc. CHEM 401 DSE; optional)

- **Electron counting:** in the neutral/covalent method, common π ligands donate these numbers of electrons:
  - $\eta^2$ alkene/alkyne: 2e; $\eta^3$ allyl: 3e.
  - $\eta^4$ diene: 4e; $\eta^5$ cyclopentadienyl: 5e; $\eta^6$ arene: 6e.
- State the hapticity ($\eta^n$), which tells how many adjacent atoms of a ligand bind to the metal.
- Use one electron-counting method throughout a problem.
- **16/18-electron guide:** many stable complexes of metals in low oxidation states approach 18e; square-planar $d^8$ complexes often have 16e.
- Treat these counts as guides. Early-metal $d^0$ species, clusters, radicals and ligand-noninnocent systems are common exceptions.
- **Catalytic steps to recognize:**
  - Ligand association/dissociation: a ligand joins or leaves the metal.
  - Oxidative addition / reductive elimination: bonds add to or leave the metal centre, changing its oxidation state.
  - Alkene or CO migratory insertion / deinsertion: a coordinated alkene or CO inserts into a metal–ligand bond, or leaves that bond.
  - β-H elimination: a hydrogen on the beta carbon transfers to the metal, often forming an alkene.
  - Chain transfer: a growing polymer chain moves from one active centre to another.
  - Fluxional intermediates rapidly exchange ligand positions or hapticity. Example: Berry pseudorotation in a trigonal-bipyramidal species.
- **Phase-transfer catalysis:** a crown ether or quaternary-ammonium carrier moves an ion pair into the liquid phase containing the organic substrate.
  - The ion can then take part in nucleophilic substitution, even though the original reactants were in immiscible phases (liquids that do not mix).
  - Choose a process that allows carrier recovery and controls solvent and salt waste.

| Process | Representative reaction / catalyst cue | Use and process cue |
|---|---|---|
| Homogeneous hydrogenation | $\mathrm{RCH{=}CH_2+H_2\to RCH_2CH_3}$; Wilkinson-type Rh(I) catalyst: H₂ oxidative addition, alkene coordination/insertion, then product-forming elimination. | Alkene reduction; ligand/substrate choice controls rate/selectivity; homogeneous Rh recovery is costly. |
| Ziegler–Natta polymerization | $\mathrm{n\,CH_2{=}CHCH_3\to[-CH_2-CH(CH_3)-]_n}$ with TiCl₄/Al-alkyl catalyst; repeated coordination–insertion grows the chain. | Polypropylene manufacture; catalyst residues, solvent recovery and heat removal matter. |
| Wacker oxidation | $\mathrm{CH_2{=}CH_2+\tfrac12O_2\to CH_3CHO}$; PdCl₂/CuCl₂ redox cycle in aqueous chloride. | Acetaldehyde production; chloride corrosion, metal recovery and effluent control. |
| Hydroformylation (oxo process) | $\mathrm{RCH{=}CH_2+CO+H_2\to RCH_2CH_2CHO}$ and branched $\mathrm{RCH(CH_3)CHO}$; Co or Rh carbonyl hydride. | Aldehydes are feedstocks; ligand controls linear/branched ratio; high-pressure toxic CO/H₂ need containment and catalyst recycle. |
| Monsanto carbonylation | $\mathrm{CH_3OH+CO\to CH_3COOH}$ using Rh–iodide catalysis. | Acetic acid production; iodide corrosion and Rh recovery are central process constraints. |

- **Clusters / multiple bonds:** CHEM 401 also names triangular $\mathrm{Fe_3(CO)_{12}}$, tetrahedral $\mathrm{Co_4(CO)_{12}}$ and octahedral $\mathrm{Co_6(CO)_{16}}$.
- It also names $\mathrm{Re_3Cl_9}$.
- Metal–metal bonds and exchange between terminal and bridging CO ligands help explain cluster shapes and fluxional spectra (spectra that change as ligands move).
- **Further syllabus reactions:** chiral Rh/Ru complexes can hydrogenate alkenes asymmetrically.
- Nickel-carbonyl or palladium systems can carbonylate alkenes or alkynes.
- Ligand design controls reaction rate, regioselectivity (where a bond forms), enantioselectivity (which mirror-image product forms) and metal recovery.
- Metal carbene ($\mathrm{M{=}CR_2}$) and carbyne ($\mathrm{M{\equiv}CR}$) ligands have different bonding and reactivity.
- **Carbene comparison:**
  - Fischer carbenes commonly have an electrophilic carbon that accepts electron density.
  - Schrock carbenes commonly have a nucleophilic carbon that donates electron density.
- Metal-carbene alkene metathesis is an important synthetic use.
- **Environmental/process cue:** homogeneous organometallic systems can improve selectivity but make catalyst separation harder.
- Control metal/iodide waste and recover Rh/Pd/Co.
- Metal carbonyls and CO are serious inhalation hazards.

## 8. Inorganic and analytical practicals

**School practical / HPU CHEM203 SEC bridge.** These are principle-and-workflow notes, not a replacement for local prescribed procedures.

### 8.1 Basic glasswork and safe practice

- **Cut glass tube/rod:** score one clean line; protect eyes/hands; do not saw repeatedly across the score.
- **Bend glass:** rotate evenly in a broad flame until softened; bend smoothly without kinking; anneal/cool gradually.
- **Draw a jet:** soften a short heated section, draw both ends evenly, then cut a clean narrow bore.
- **Bore a cork:** support it, use a borer slightly smaller than the tube, rotate from both sides, and lubricate with water where permitted.
- Never use cracked glass; clamp hot glass only after checking grip; flame/heat work only in the instructed apparatus and PPE.
- Chemical safety: never taste or smell chemicals directly.
- Use a fume hood for H₂S, NOₓ, SO₂, ammonia, halogens, arsenic compounds and concentrated acids.
- Add acid to water. Keep heavy-metal and cyanide waste separate.
- Confirm all local prescribed group reagents and concentrations: classical salt-analysis schemes vary by course/textbook.

### 8.2 Systematic salt-analysis workflow

1. **Record** color, physical state, solubility and preliminary flame behavior; use only a small sample.
2. **Check ammonium first:** warm a fresh portion with NaOH; evolved NH₃ turns moist red litmus blue / forms white fumes with HCl (avoid direct inhalation).
3. **Prepare original solution** using the course procedure. Avoid carrying group reagents or excess acid into confirmatory tests.
4. **Separate cation groups** with group reagent; centrifuge/filter, wash precipitate, then confirm constituent ions.
5. **Test anions on a separate portion** so cation-group reagents do not create false positives; use appropriate acidification and confirmatory reagents.
6. Report an ion only after a specific confirmatory test and a check for likely interference.

![Existing cation group-analysis flow diagram from Inorganic Ch. 8](../inorganic/images/p08_salt_group_flow.svg)

![Original sampling and analytical quality-control workflow](images/inorg_analytical_workflow.svg)

**Flame-test screen (not confirmation):** use a clean wire and a small sample.
- Sodium contamination can hide weaker colors.
- Cobalt glass reduces yellow Na interference when checking K.

| Ion | Typical flame cue |
|---|---|
| Li⁺ | Crimson red |
| Na⁺ | Intense yellow |
| K⁺ | Lilac |
| Ca²⁺ | Brick / orange-red |
| Sr²⁺ | Scarlet red |
| Ba²⁺ | Apple green |
| Cu²⁺ | Blue-green |

| Typical classical group | Reagent / fractionation idea | Common syllabus ions and indicative observations |
|---|---|---|
| I | Dilute HCl precipitates insoluble chlorides. | Pb²⁺: white PbCl₂, more soluble hot; confirm with yellow PbI₂ or chromate under prescribed conditions. |
| II | H₂S in acidic solution precipitates very insoluble sulfides. | Cu²⁺: black CuS; As³⁺: yellow As₂S₃. Arsenic/H₂S work requires strict hood/waste controls. |
| III | NH₄Cl then NH₄OH precipitates hydroxides. | Fe³⁺: brown Fe(OH)₃; Al³⁺: white gelatinous Al(OH)₃, soluble in excess strong base. |
| IV | H₂S/(NH₄)₂S in alkaline medium precipitates sulfides. | Zn²⁺: white ZnS; Mn²⁺: pale/flesh-colored MnS; Co²⁺ and Ni²⁺: dark sulfides. Confirm individually. |
| V | NH₄Cl/NH₄OH/(NH₄)₂CO₃ precipitates alkaline-earth carbonates. | Ba²⁺, Sr²⁺, Ca²⁺: white carbonate fraction; use flame/confirmatory tests to separate. |
| VI | Remaining filtrate; phosphate reagent in ammoniacal medium. | Mg²⁺: white crystalline MgNH₄PO₄. |

| Anion | First clue / confirmatory idea | Common interference / caution |
|---|---|---|
| CO₃²⁻ | Dilute acid effervescence; CO₂ turns limewater milky, excess CO₂ can clear it. | Sulfite also releases a gas; use confirmatory oxidation behavior. |
| S²⁻ | Acid releases H₂S; lead-acetate paper darkens. | Toxic H₂S; hood only, never smell. |
| SO₃²⁻ | Acid releases SO₂; acidified permanganate may decolorize. | Other reducing agents can also decolorize oxidants. |
| SO₄²⁻ | Ba²⁺ gives white BaSO₄ insoluble in dilute acid. | Acidify before adding Ba²⁺ to suppress carbonate/sulfite false positives. |
| Cl⁻ / Br⁻ / I⁻ | Acidify with dilute HNO₃, then AgNO₃: white / cream / yellow AgX. | NH₃ solubility helps distinguish: AgCl dissolves dilute NH₃; AgBr needs concentrated NH₃ partly; AgI insoluble. Avoid HCl acidification. |
| NO₃⁻ | Brown-ring test under prescribed layering conditions. | Fresh FeSO₄ / clean interface; nitrite can interfere. Concentrated H₂SO₄ is hazardous. |
| NO₂⁻ | Acid can release brown NO₂; iodide-starch is a redox screen. | Perform in hood; confirm because nitrate-reduction mixtures may form nitrite. |
| PO₄³⁻ | Ammonium molybdate in nitric acid gives yellow phosphomolybdate precipitate. | Arsenate can behave similarly; distinguish if As is possible. |
| C₂O₄²⁻ | Ca²⁺ gives white calcium oxalate; warm acidified permanganate is decolorized. | Redox test requires acid/temperature control. |
| CH₃COO⁻ | Esterification / ferric-ion color tests are possible screens. | Odor tests are not direct inhalation; use hood and course-approved confirmatory method. |

- HPBOSE Classes XI/XII include these cations: Pb²⁺, Cu²⁺, As³⁺, Al³⁺, Fe³⁺, Mn²⁺, Zn²⁺, Co²⁺, Ni²⁺, Ca²⁺, Sr²⁺, Ba²⁺, Mg²⁺ and NH₄⁺.
- The stated school practical note excludes insoluble salts.
- Anions include CO₃²⁻, S²⁻, SO₃²⁻, SO₄²⁻, NO₂⁻, NO₃⁻, Cl⁻, Br⁻, I⁻, PO₄³⁻, C₂O₄²⁻ and CH₃COO⁻.
- These observations help identify ions. Follow the local group scheme and its exact confirmatory tests.

### 8.3 Inorganic preparations and glassware checks

| Preparation | Product / chemistry | Key control / observation |
|---|---|---|
| Potash alum | $KAl(SO_4)_2\cdot12H_2O$, a double salt from K⁺, Al³⁺ and sulfate solution. | Hot saturated solution, then controlled cooling gives crystals; wash with a little cold solvent and dry. |
| Mohr’s salt | $(NH_4)_2Fe(SO_4)_2\cdot6H_2O$. | Acidic solution limits Fe²⁺ oxidation; crystallize without overheating/excess air exposure. |
| Potassium ferrioxalate | $K_3[Fe(C_2O_4)_3]\cdot3H_2O$, Fe(III) oxalato complex. | Oxidize Fe(II) oxalate in oxalate-rich medium; protect crystals/solutions from strong light because ferrioxalate is photoreactive. |

- A double salt dissociates into constituent ions in water; a complex salt retains the complex ion, a useful distinction in qualitative analysis.
- For quantitative work, calibrate volumetric glassware.
- Rinse a burette with titrant and a pipette with analyte.
- Remove air bubbles from the burette tip and read the meniscus consistently.

### 8.4 Sampling and matrix analysis (HPU CHEM203 SEC / degree extension)

**Before measuring**

- Define the sampling unit, location, time and analyte (the substance being measured).
- If the sample material (matrix) is uneven, combine portions from across it to make a representative composite sample.
- Use clean containers that will not react with the sample.
- Preserve, cool or acidify only as the method requires. Label and seal the sample, and record its chain of custody (who handled it and when).
- Include field/lab blanks, duplicates, calibration standards, spiked recoveries and matrix-matched calibration where needed.
- Mix samples evenly and split them in a consistent way.
- Report the detection limit, dilution, uncertainty and method.
- A single aliquot (small portion of a sample) may not represent a whole batch or site.

| Matrix / target | Suitable introductory measurements | Main cautions |
|---|---|---|
| Water | pH; acidity/alkalinity titration; hardness Ca/Mg; chloride/sulfate; Fe/metals by colorimetry/AAS/ICP; dissolved oxygen (DO) by Winkler or probe. | Sampling/preservation are analyte-specific; DO changes after collection; color/turbidity can bias optical tests. |
| Soil | Representative subsamples; pH/slurry; conductivity/salinity; organic matter; extractable nutrients/metals. | Moisture, particle size, extraction ratio and calibration affect results; one garden scoop is not representative. |
| Food | Screening for starch, reducing sugars/proteins/fats; acidity; e.g. starch in milk, synthetic dye in spices, argemone oil in edible oil, and benzoate/sulfite preservatives by validated extraction + TLC/colorimetry/chromatography. | These are target examples, not a universal recipe or regulatory determination; color tests are presumptive, and regulated contaminants need a validated method/standard. |
| Cosmetics | pH, colorants/preservatives, and trace metals after suitable digestion/extraction. | Matrix is oily/viscous; extraction recovery and blanks are essential. Do not treat a screening test as a safety certification. |

**Water titrations / DO**

- **Acidity:** titrate a known sample volume with standardized base to the endpoint specified by the method.
- Report acidity as an agreed equivalent concentration, often mg/L as CaCO₃.
- **Alkalinity:** titrate with standardized acid. Carbonate, bicarbonate and hydroxide contribute; the endpoint separates the measured fractions.
- **Winkler DO principle:** dissolved O₂ oxidizes a manganese(II) hydroxide precipitate.
- Acidification then releases iodine in proportion to the dissolved O₂. Titrate the iodine with thiosulfate:

$$\mathrm{I_2+2S_2O_3^{2-}\to2I^-+S_4O_6^{2-}}$$

- Fix (chemically preserve) the DO at collection so its value does not change.
- Air bubbles, delays, oxidants/reductants and colored or turbid samples can bias the result.

### 8.5 TLC, ion exchange, flame photometry and colorimetry

| Method | Principle / simple calculation | Useful for | Limitation |
|---|---|---|---|
| Paper chromatography / TLC | Solute partitions/adsorbs between stationary and mobile phases. $R_f=\frac{\text{distance analyte}}{\text{distance solvent front}}$ from the origin. | Leaf pigments, dyes, simple mixture screening. | $R_f$ depends on solvent, plate, temperature and chamber saturation; it is not a universal identity constant. |
| Ion exchange | Charged solute exchanges with resin counterions; retention depends on charge, hydration, pH and competing ions. | Cation/anion separation, water softening, trace-ion cleanup. | Matrix competition, pH, resin capacity and regeneration affect selectivity. |
| Flame photometry | Flame excites atoms; element-specific light emission (e.g. Na, K, Li, Ca) is compared with standards. | Alkali/alkaline-earth ions in water/soil extracts. | Ionization, spectral overlap, flame conditions and matrix effects require calibration/interference control. |
| Colorimetry / UV–Vis | $A=\epsilon bc=-\log_{10}T$ for a suitable dilute absorbing species. | Colored complexes or reagents for metals/nutrients/food screens. | Use a blank, a linear calibration range, and a stable chromophore. Turbidity, stray light, and sample color can change $A$. |
| AAS / ICP-OES (extension) | AAS: ground-state atoms absorb light specific to an element; ICP-OES: excited atoms/ions in a plasma emit element-specific lines. | Trace-metal assay after digestion/extraction. | Consider cost, sample effects, contamination, calibration, and detection limits. Digestion can create hazards. |

**HPBOSE XII practical: cations-only inorganic mixture (Paper chromatography, Practical D(ii))**

> Official syllabus wording: “Separation of constituents present in an inorganic mixture containing cations only (constituents having wide difference in Rf values to be provided).” The sample should give visible, separate spots. An $R_f$ depends on the method; it is not a fixed value for an ion.

1. Draw a pencil origin; spot the provided cation mixture and, if supplied, individual cation standards on the same paper strip, keeping spots small and separated.
2. Put the paper in the specified mobile solvent with the origin above the solvent level; cover the chamber and let the solvent rise by capillary action (paper = stationary phase).
3. Remove the paper before the front reaches the top; immediately mark the solvent front and dry the strip.
4. Use the course-prescribed locating/developing reagent to see colourless ions.
   - Compare spots with standards on the same strip, if supplied. Otherwise use the course method/reference.
   - For each spot, calculate $R_f=d_{spot}/d_{front}$ from the origin.
5. Report solvent, locating reagent, spot colour, distances and $R_f$. Confirm an assignment with a suitable independent test when required.

![Paper chromatogram for a cations-only mixture, with standards and Rf distances](images/inorg_paper_cation_chromatography.svg)

- **Limitations:** spots may overlap or overload. Mixed ions, uneven solvent rise, or changed solvent/chamber conditions can shift $R_f$.
- An $R_f$ match suggests an ion's identity but does not prove it. Use the widely separated mixture and the same standards/conditions required by the practical syllabus.
- **Safety:** use only the specified low-risk solvent/developer.
- Avoid skin contact and inhalation. Label waste and follow the instructor’s procedure.
- Do not improvise mobile phases or reagents.

- **Beer–Lambert worked example:** calibration gives $A=0.400$, path length $b=1.00$ cm, and $\epsilon=2.00\times10^3\;L\,mol^{-1}\,cm^{-1}$.
- Then $c=A/(\epsilon b)=2.00\times10^{-4}\;mol\,L^{-1}$.
- Use a calibration curve rather than a single-point calculation for real samples.

## 9. PYQ alignment and self-check

- The local [26018 Teacher Chemistry question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md) belongs to a **different post code** and contains extracted stems / colored options that require checking against original question pages.
  - Use only as practice-style cues; check original page images before trusting a stem.
  - It does not establish topic frequency for this HPRCA syllabus.
- Practice cues in the local question index:
  - Q6, Q35, Q46: lattice energy and Born–Haber cycles.
  - Q7: ferrocyanide formula and Fe oxidation state; Q15: factors that affect ionic bonding.
  - Q17: LS coupling; Q26: saline hydride; Q29: MO normalization.
  - Q30: flame-test interference; Q37: ligand-field energy; Q38: coordination number 4 geometry.
  - Q41: variable oxidation states; Q53: spin crossover; Q67: evidence for metal hydrides; Q68: ligand-field splitting.
- HPRCA-priority practice stays in [Inorganic Ch. 1–11](../inorganic/README.md): sign conventions, configurations, named compounds/reactions, coordination naming/isomerism, magnetic state, UV–visible transitions and analytical error calculations.

**Coverage check**

- [x] School particle-discovery evidence, atomic models, combination laws, isotopes, quantum numbers, filling, periodic trends and redox balance bridge.
- [x] Hydrogen bonding and HPU B.Sc. hydrogen / Born–Landé additions.
- [x] Transition-metal occurrence/interstitials/alloys, actinoid comparison and Werner / coordination applications.
- [x] HPU M.Sc. group theory, non-aqueous solvents, susceptibility, metal–π ligands, PES/Auger and nuclear chemistry.
- [x] Degree extensions: HSAB, bioinorganic, NQR/instrument cues.
- [x] Three representative inorganic industrial-process examples; full named CHEM302 theory/practical blocks are mapped in the [Physical Chemistry supplement](physical.md). CHEM 401 advanced catalysis is an optional specialist extension.
- [x] Inorganic practical flow, safety, preparation, sampling, cations-only paper chromatography, water/soil/food/cosmetic assay principles and analytical instruments.
- [ ] Not a replacement for every elective laboratory protocol or the full current HPU NEP B.Sc. curriculum; source availability limits the latter.

## Sources and limits

- Supplied [HPRCA Teacher Chemistry syllabus](../../syllabus.pdf) and [curriculum crosswalk](../CURRICULUM_CROSSWALK.md).
  - [Class XII Chemistry 2025–26](https://www.hpbose.org/Admin/Upload/Sylla.Chem.12.04.08.2025.pdf), Unit IV (d- and f-Block Elements) and Practical D(ii) (cation-only paper chromatography).
- [HPU B.Sc. Chemistry CBCS 2018–19](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf), pp. 17–25, 27–31, and 32–42. This includes optional historical CHEM304 DSE (pp. 37–38) and CHEM302 theory/practical (pp. 34–35).
- HPU's 2024/2025 NEP approval records do not give the full detailed syllabus for every current B.Sc. year.
- [HPU M.Sc. Chemistry CBCS, effective 2022–23 onward](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf), especially CHEM 101/201/301 and analytical chemistry modules.
- [HPU M.Sc. CHEM 401 Advanced Organometallics](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf), optional DSE; units cover π-ligands/hapticity, electron counting, fluxionality, homogeneous catalysis, clusters and metal–carbon multiple bonds.
- NIST [Chemistry WebBook: bromine trifluoride](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7787715&Mask=4): compiled boiling point is 398.95 K; its listed fusion datum is inconsistent with ordinary liquid-state behavior, so this supplement does not give a melting point.
- [Teacher Chemistry 26018 question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md): different post code; practice cue only, not a validated answer key or weighting guide.
- Supporting local material:
  - [Atomic structure and Slater rules](../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/02_1_Atomic_Structure.md); [Born–Haber topic](../../raw_data/01_inorganic_chemistry/specialized_topics/Born–Haber_cycle.md).
  - [Qualitative analysis](../../raw_data/01_inorganic_chemistry/specialized_topics/Qualitative_inorganic_analysis.md); [flame test](../../raw_data/01_inorganic_chemistry/specialized_topics/Flame_test.md).
  - [Symmetry and group theory](../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/03_2_Symmetry_and_Group_Theory.md); [diborane projection-operator SALCs](../../raw_data/01_inorganic_chemistry/lt_inorganic_libretexts/09_8_Chemistry_of_the_Main_Group_Elements.md).
  - [Organometallic catalysis](../../raw_data/01_inorganic_chemistry/lt_inorganic_libretexts/15_14_Organometallic_Reactions_and_Catalysis.md).
  - [Carbene/carbynes](../../raw_data/01_inorganic_chemistry/lt_organometallic_ghosh/14_13_Multiply-Bonded_Ligands.md).
  - [Alkene metathesis](../../raw_data/01_inorganic_chemistry/lt_organometallic_ghosh/15_14_Metathesis.md).
  - [Hydrogen](../../raw_data/01_inorganic_chemistry/lt_main_group_barron/03_2_Hydrogen.md); [HSAB](../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/05_4_Lewis_Acid-Bases_and_The_Hard_and_Soft_Acid-Base_Concept.md).
- School practical group sequences vary across prescribed texts; use the class/exam authority’s exact reagent concentrations and local safety procedure.
