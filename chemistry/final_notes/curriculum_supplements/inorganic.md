# Inorganic Chemistry Curriculum Supplement

**Purpose:** inorganic/shared-foundation curriculum gaps; concise HPRCA core chapters remain separate.

**Scope labels**

- **School foundation:** HPBOSE XI/XII bridge.
- **B.Sc. core:** HPU 2018–19 CBCS additions; historical comparison, not full current NEP syllabus.
- **M.Sc. core:** HPU CBCS additions effective 2022–23 onward.
- **Degree extension:** elective/specialist study, not universal degree or stated HPRCA requirement.

## 1. Atomic structure, electron arrangement and periodicity

**School foundation / B.Sc. core:** supports, but does not replace, advanced terms/spectra in [Inorganic Ch. 11](../inorganic/11_atomic_electronic_spectroscopy.md).

### 1.1 Atomic models: what each explained and what failed

| Model / evidence | Main idea | Limitation that motivated the next model |
|---|---|---|
| Dalton | Matter: atoms combining in fixed ratios. | Atoms divisible; same-element isotopes can differ in mass. |
| Thomson | Electrons in diffuse positive sphere. | Cannot explain concentrated nuclear charge / large-angle α scattering. |
| Rutherford | Tiny positive nucleus contains most mass; electrons occupy surrounding volume. | Classical orbiting electrons should radiate/collapse; line spectra unexplained. |
| Bohr (hydrogen-like) | Quantized stationary orbits; transitions emit/absorb $h\nu=\Delta E$. | Works for one-electron species; not multielectron splitting, fine structure or bonding. |
| Quantum mechanical | Wavefunctions/orbitals; probabilities replace fixed paths. | Mathematical solutions/approximations needed; orbital pictures are probability densities, not tracks. |

**Subatomic-particle discoveries — HPBOSE XI, Unit II: Structure of Atom**

| Particle | Evidence / scientist | Exam cue |
|---|---|---|
| Electron ($e^-$) | J. J. Thomson cathode rays bend toward positive plate; electric/magnetic deflection. | Same negative particle with different cathodes → electrons in atoms. |
| Proton ($p^+$) | Goldstein: positive canal rays; **Rutherford: hydrogen nucleus identified as proton**. | Canal rays are gas-dependent positive ions, not Goldstein's isolated proton. $^{14}\mathrm N+{}^{4}\mathrm{He}\to{}^{17}\mathrm O+{}^{1}\mathrm H$. |
| Neutron ($n^0$) | Chadwick: α bombardment of Be → neutral radiation → proton recoil from paraffin. | No electric deflection + recoil → neutral particle near proton mass: $^{9}\mathrm{Be}+{}^{4}\mathrm{He}\to{}^{12}\mathrm C+{}^{1}\mathrm n$. |

**Laws of chemical combination — HPBOSE XI, Unit I: Some Basic Concepts of Chemistry**

| Law | Short statement | Quick check / example |
|---|---|---|
| Conservation of mass | Closed reaction: reactant mass = product mass. | Balance equations; atoms/mass conserved. |
| Definite proportions | Pure compound: fixed element mass ratio. | Water H:O $2:16=1:8$ at any sample size. |
| Multiple proportions | For multiple compounds of two elements, masses of one per fixed mass of the other form small whole-number ratios. | 12 g C: CO has 16 g O, CO$_2$ 32 g O → $16:32=1:2$. |
| Gay-Lussac volumes | Reacting gas volumes in simple whole-number ratios at same $T,P$. | $2$ volumes H$_2+1$ volume O$_2\to2$ volumes H$_2$O(g), matched conditions. |
| Avogadro | Equal gas volumes at same $T,P$ contain equal molecule counts. | $V\propto n$ at matched conditions; connects volume and atom/molecule ratios. |

- Dalton's theory explains fixed / small whole-number ratios; compare gas volumes at same $T,P$.

**Atomic-number terms**

- $Z$: proton number = neutral-atom electron count; $A=Z+N$, $N$ = neutron number.
- **Isotopes:** same $Z$, different $N$; e.g. $^{1}\mathrm{H}$, $^{2}\mathrm{H}$, $^{3}\mathrm{H}$.
- **Isobars:** same $A$, different $Z$; e.g. $^{40}\mathrm{Ar}$ and $^{40}\mathrm{Ca}$.
- Ion electron count $=Z-q$, where $q$ is signed charge.

**Hydrogen-like Bohr model**

$$E_n=-13.6\frac{Z^2}{n^2}\;\mathrm{eV},\qquad r_n=a_0\frac{n^2}{Z},\qquad \Delta E=h\nu=\frac{hc}{\lambda}$$

- One-electron species only ($\mathrm{H}$, $\mathrm{He^+}$, $\mathrm{Li^{2+}}$); multielectron species also require shielding and electron–electron repulsion.
- **Electronic transitions:**
  - Emission: electron ↓; photon energy $E_i-E_f>0$. Absorption: electron ↑.
- Spectral line: transition-energy difference, not direct orbital-radius measurement.
- Hydrogen-like emission: $\frac1\lambda=R_HZ^2\left(\frac1{n_f^2}-\frac1{n_i^2}\right)$, $n_i>n_f$.
- Lyman lines end at $n_f=1$ (UV); Balmer lines end at $n_f=2$ (visible / near-UV).

### 1.2 Wave behaviour and quantum numbers

- Non-relativistic de Broglie: $\lambda=h/p=h/(mv)$.
- Uncertainty: $\Delta x\,\Delta p\ge\hbar/2$; exact classical orbit with both position and momentum known is impossible.
- **Orbital:** one-electron wavefunction / probability distribution; $|\psi|^2$ = probability density; node = zero-density region.
- Time-independent Schrödinger: $-\frac{\hbar^2}{2m_e}\nabla^2\psi+V\psi=E\psi$; eigenfunctions give allowed orbitals/energies for chosen potential.
- Hydrogenic s orbital: $P_{n0}(r)=r^2|R_{n0}(r)|^2$; most probable radius maximises $P(r)$, not 3D density at a single point.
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

- Aufbau: lower-energy orbitals first; order can shift with occupancy/oxidation state.
- Pauli: no two atomic electrons share all four quantum numbers.
- Hund: degenerate orbitals fill singly with parallel spins before pairing; exchange energy helps stabilise arrangement.
- Neutral exceptions: Cr $[Ar]3d^5 4s^1$, Cu $[Ar]3d^{10}4s^1$; transition-metal cations normally lose $4s$ before $3d$. Half/full-subshell stability contributes but is not a universal standalone rule.

### 1.2.1 Effective nuclear charge: Slater estimate (B.Sc. CHEM 101)

- Group the configuration approximately by $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)(4f)\ldots$; this grouping estimates shielding, not exact orbital energies.
- Shielding constant $S$ gives $Z_{\rm eff}=Z-S$.

| Target electron | Same group | Lower groups | Groups to the right |
|---|---|---|---|
| $ns,np$ | Other electrons in same $(ns,np)$ group: 0.35 each (other $1s$ electron: 0.30). | $n-1$ shell: 0.85 each; $n-2$ or lower: 1.00 each. | 0 |
| $nd,nf$ | Other electrons in same $nd$ or $nf$ group: 0.35 each. | Every group to the left: 1.00 each. | 0 |

**Worked Na example:** $1s^2\,2s^2\,2p^6\,3s^1$.

- $3s$: $S=8(0.85)+2(1.00)=8.80$; $Z_{\rm eff}=11-8.80=2.20$.
- Slater screening is approximate; does not replace measured ionisation energies / full multielectron wavefunctions.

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

- Noble-gas radii often van der Waals: compare carefully with covalent radii. Ionic size: state charge / coordination number where possible.
- Modern periodic law: properties repeat with atomic number $Z$; table ordered by $Z$, not mass.

**Periodic-table development — School foundation**

- **Döbereiner triads:** groups of three similar elements; the middle atomic mass was roughly the mean of the other two.
- **Newlands’ octaves:** properties appeared to repeat every eighth element when ordered by atomic mass; the pattern failed for heavier elements.
- **Mendeleev:** mass / chemical similarity; gaps and predicted properties; mass-order exceptions e.g. Te/I.
- **Moseley / modern law:** X-rays established atomic number ordering; properties periodic in $Z$. Isotopes share a position; Te/I mass-order anomaly resolved.
- Repeating outer configurations → similar group behaviour. Long form: 7 periods, 18 groups, s/p/d/f blocks; f rows printed below to save space.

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

- Basic medium: balance as acid → add $OH^-$ to both sides per $H^+$ → $H^++OH^-\to H_2O$ → cancel extra water.
- Acid: one $\mathrm{MnO_4^-}$ accepts 5e⁻; ratios depend on medium (Mn(VII) may instead stop at MnO₂ / MnO₄²⁻).

### 1.5 Hydrogen bonding

- Directional $\mathrm{X-H\cdots Y}$ attraction: X usually electronegative (often N/O/F), Y has available lone pair / suitable electron density.
- **Donor:** X–H bond; **acceptor:** Y lone pair or suitable π electron density. An acceptor need not bear H.
- **Intermolecular:** between molecules; water networks, alcohols, carboxylic-acid dimers. Usually increases boiling point/viscosity and can increase water solubility.
- **Intramolecular:** within molecule, e.g. o-nitrophenol / salicylaldehyde; can reduce intermolecular association and often water solubility relative to an isomer able to H-bond with water.
- Suitable geometry favours stronger/shorter H bonds; strengths vary. Distinguish H bonding from covalent X–H and generic dipole–dipole interaction.

```mermaid
flowchart LR
  D[Donor X–H] -->|H-bond| A[Acceptor Y: lone pair / π density]
  A --> I[Intermolecular: molecule-to-molecule]
  A --> N[Intramolecular: within one molecule]
  I --> P[Association: bp / viscosity / solubility may rise]
  N --> Q[Can mask donor/acceptor sites and change properties]
```

## 2. Lattice energy: Born–Haber and Born–Landé

- **B.Sc. core:** HPRCA targets lattice energy / Born–Haber; Born–Landé is deeper model, not explicit target requirement. Full cycles/signs: [bonding notes](../inorganic/01_chemical_bonding_and_molecular_structure.md).

### 2.1 Born–Landé model

For a 1:1 ionic crystal with nearest-neighbour separation $r_0$:

$$U_{\rm diss}=\frac{N_A M |z_+z_-|e^2}{4\pi\epsilon_0 r_0}\left(1-\frac1n\right)>0$$

- $U_{\rm diss}$: energy per mole to separate crystal into gaseous ions; formation energy $=-U_{\rm diss}$.
- $M$: Madelung constant for the crystal structure; $z_+,z_-$: ionic charges; $n$: Born exponent for short-range repulsion; $r_0$: distance between nearest unlike ions.
- In kJ mol⁻¹ with $r_0$ in Å, $N_Ae^2/(4\pi\epsilon_0)\approx1389.35\;\mathrm{kJ\,Å\,mol^{-1}}$.
- Model: point charges in ideal lattice, Coulomb attraction + empirical repulsion; does not fully include polarisation, covalency, thermal/zero-point effects.
- $|z_+z_-|$ or $M$ ↑, $r_0$ ↓ → $U_{\rm diss}$ ↑; $n$ ↑ → $(1-1/n)$ closer to 1 → predicted $U_{\rm diss}$ ↑.

**Worked NaCl estimate** ($M=1.7476, r_0=2.814\,\mathring A, n=9.1, |z_+z_-|=1$):

$$U_{\rm diss}\approx\frac{1389.35(1.7476)}{2.814}\left(1-\frac1{9.1}\right)=7.68\times10^2\;\mathrm{kJ\,mol^{-1}}$$

- Model estimate: $U_{\rm form}\approx-768\;\mathrm{kJ\,mol^{-1}}$; keep dissociation positive / formation negative in this Born–Haber convention.

## 3. Hydrogen chemistry (HPU B.Sc. CHEM202 bridge)

### 3.1 Position, isotopes and production

- H: $1s^1$; loses e⁻ → H⁺, gains → H⁻ in ionic hydride, or shares e⁻ covalently. Similarities to alkali metals and halogens, typical member of neither.
- Isotopes: protium $^{1}H$ (0 neutrons), deuterium $^{2}H=D$ (1), tritium $^{3}H=T$ (2; radioactive β⁻ emitter).
- Ordinary water contains mainly H₂O with a small natural D fraction; heavy water is D₂O.
- Industrial hydrogen: steam reforming followed by water-gas shift:

$$\mathrm{CH_4+H_2O(g)\rightleftharpoons CO+3H_2}\quad(\text{endothermic})$$
$$\mathrm{CO+H_2O(g)\rightleftharpoons CO_2+H_2}\quad(\text{shift})$$

- Electrolysis: $2H_2O\to2H_2+O_2$; low-carbon hydrogen depends on the electricity source.
- Heavy water: isotope exchange / multiple separation steps. Electrolysis decomposes ordinary H-containing water more readily → residual water enriched in D; one ordinary distillation cannot give useful purity.

### 3.2 Ortho- and para-hydrogen

- Each proton: nuclear spin $1/2$; total $I=1$ ortho triplet or $I=0$ para singlet. Identical H₂ nuclei link spin symmetry to rotational parity.
- **Ortho-H₂:** parallel nuclear spins, odd rotational quantum number $J=1,3,…$; three spin substates.
- **Para-H₂:** antiparallel coupled spins, even $J=0,2,…$; one spin state.
- Room-temperature equilibrium ≈ 3:1 ortho:para; $J=1$ ortho has 3 nuclear-spin substates. Low T: para dominates ($J=0$ ground); conversion toward para-rich equilibrium releases heat relevant to liquefaction/storage.

### 3.3 Heavy water, hydrates and hydrogen bonds

| Topic | Core facts | Use / caution |
|---|---|---|
| D₂O | Higher molar mass, lower zero-point vibration than H₂O; isotope effects change rates/equilibria. | Neutron moderator/research solvent; excessive replacement of body water harmful; not radioactive. |
| Hydrate | Crystalline solid containing definite/variable water; e.g. CuSO₄·5H₂O, MgSO₄·7H₂O. | Heat may remove water, change colour/structure; hydration need not be fixed integer. |
| Clathrate hydrate | Water cages contain guest molecules without ordinary covalent guest bond. | Natural methane hydrate; hydrate can obstruct pipelines; H₂ enclathration is specialised high-pressure case. |
| Hydrogen bond | $X-H\cdots Y$ association; compare §1.5. | Explains water’s unusually high bp, ice lattice/low density, solubility and many hydrate structures. |

- **Water of crystallisation:** part of crystal formula, unlike surface/adsorbed moisture. Heat cautiously with prescribed apparatus: decomposition may release toxic/corrosive material.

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
| Metallic character | All metals; electropositive character generally ↓ modestly/irregularly. |
| Atomic radius | Gradual contraction: nuclear charge ↑, incomplete 3d shielding. |
| First ionization enthalpy | Small overall ↑ with irregular 3d/4s occupancy, pairing, exchange effects; not strictly monotonic. |
| Ionic radius | Generally ↓ for fixed oxidation state/CN; higher charge usually smaller. Compare like species. |
| Oxidation state | Similar 3d/4s energies → variable states; highest common states peak near middle; lower states more prominent near end. |
| Colour / magnetism | Partial d shells → common d–d colour / unpaired-spin magnetism; d$^0$/d$^{10}$ often colourless/diamagnetic unless charge transfer or other effect intervenes. |
| Catalysis | Variable states, coordination, adsorption enable pathways; activity depends on catalyst, surface, reaction; no single series-wide ranking. |

- **Interstitial compound:** small C/N/B/H in metal-lattice holes; Fe₃C, TiC, TiN, metal hydrides. Often hard, high-melting, nonstoichiometric; retain some metallic conductivity; differ from simple molecular compounds.
- **Alloy:** metallic solid solution or intermetallic phase with altered hardness, corrosion resistance or strength; e.g. Fe–C steel, stainless Fe–Cr–Ni.
- Do not confuse a substitutional alloy (similar-size atoms replace host atoms) with an interstitial compound (small atoms enter holes).

### 4.2 Lanthanoids versus actinoids

| Feature | Lanthanoids (4f) | Actinoids (5f) |
|---|---|---|
| Common oxidation states | +3 dominant; selected +2/+4. | +3 common; early +4/+5/+6, sometimes +7 accessible. |
| Orbital participation | 4f shielded; contracts across series. | Early 5f more radially extended; greater covalency. |
| Spectra / magnetism | Sharp f–f bands; many magnetic ions. | More complex spectra; strong spin–orbit effects, radioactive isotopes. |
| Complexation | Less directional, often largely ionic. | Stronger/more variable complexation and redox. |
| Contraction | Poor 4f shielding → contraction affecting size/separation. | 5f/6d/7s participation → less uniform actinoid contraction. |

- Lanthanoid contraction: La³⁺ → Lu³⁺ ionic radii ↓. Consequences: similar Zr/Hf radii; difficult neighbouring-element separation; hydroxide basicity ↓, complex formation tendency ↑, small later-element size differences.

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

- AgCl precipitation supports fixed inner sphere / geometry; octahedral cis/trans `[Co(NH₃)₄Cl₂]⁺` supports directional secondary valence. Werner model alone does not describe modern orbital bonding.
- **Qualitative analysis:** complexes reveal or mask ions; e.g. deep-blue $[Cu(NH_3)_4]^{2+}$, blood-red Fe³⁺–thiocyanate, cyanide separation complexes; possible test interference.
- **Extraction:** cyanide leaching → soluble $[Au(CN)_2]^-$ → controlled reduction. Cyanide acutely toxic; industrial chemistry, not classroom preparation.
- **Biology:** heme Fe binds O₂ reversibly; chlorophyll contains Mg; vitamin B₁₂ contains Co; metalloenzymes use Zn, Fe, Cu, Mo and other ions.

## 5. HPU M.Sc. core extensions

### 5.1 Group theory for molecular symmetry

- **Group:** symmetry operations satisfying closure, associativity, identity $E$, inverse for every operation. **Point group:** operations leave ≥1 point fixed.
- $C_n$: rotation; $\sigma$: reflection; $i$: inversion; $S_n$: improper rotation. Product $AB$: B then A; order matters for noncommuting operations. In $C_{2v}$, $C_2\sigma_v(xz)=\sigma_v(yz)$.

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

- **Character:** representation-matrix trace. Reduction:
  $$a_i=\frac1h\sum_R n_R\chi^{(\Gamma)}(R)\chi^{(i)}(R)^*$$
  - $h$: group order; $n_R$: operations in class R; $a_i$: multiplicity of irrep i.
- NH₃ H(1s): $A_1+E$ SALCs mix with matching-symmetry N orbitals; different-symmetry overlap zero in ideal model.
- H₂O H(1s): symmetric/antisymmetric SALCs $A_1+B_1$ (plane xz, $C_2$ along z); $A_1$ matches O $2s/2p_z$, $B_1$ matches O $2p_x$.
- Electric-dipole symmetry allowance: $\Gamma_i\times\Gamma_\mu\times\Gamma_f$ contains totally symmetric irrep.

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
- Mix only same-irrep ligand/B orbitals; bridge-H $A_g$, $B_{2u}$ match same-label B orbitals. Occupied bonding combinations → bridge 3c–2e bonds. Changing axes changes labels, not allowed mixing.

- **BF₃ / ethylene recap:** symmetry determines which orbital pairs may mix; comparable energy and overlap determine interaction strength.
- Ethylene labels above use C=C along x and the molecular plane xy; another axis convention changes labels, not bonding.

### 5.2 Non-aqueous solvents: sulfuric acid and liquid BrF₃

- **Non-aqueous solvent:** water levels many strong acids/bases, reacts with some solutes and cannot stabilise every oxidation state/ligand. Solvent changes acid/base strength, redox potential, solubility, reaction path.

**Liquid sulfuric acid**

- H₂SO₄: colourless, oily, highly viscous, high-boiling; mixing with water strongly exothermic. Mobile self-ionisation products and proton transfer permit conductivity despite viscosity.
- Self-ionization:

$$2\mathrm{H_2SO_4}\rightleftharpoons\mathrm{H_3SO_4^++HSO_4^-}$$

- Solvent-system acid: increases $\mathrm{H_3SO_4^+}$; solvent-system base: increases $\mathrm{HSO_4^-}$.
- Strong acid, dehydrating agent and oxidant depending on concentration, temperature and substrate.
- Solvent-system neutralization is the reverse of self-ionization:

$$\mathrm{H_3SO_4^+ + HSO_4^- \to 2H_2SO_4}$$

- Example oxidizing behavior:

$$\mathrm{Cu+2H_2SO_4(conc)\to CuSO_4+SO_2+2H_2O}$$

- Viscosity alone does not predict conductivity. **Leveling:** aqueous acids stronger than H₃O⁺ largely convert to H₃O⁺ → appear similarly strong. Less basic solvent can differentiate; ranking depends on solvent.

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

### 5.4 Nitrosyl, phosphine and cyanide metal–π bonding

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
- Ni(CO)₄ is also diagrammed in [Coordination Ch. 7](../inorganic/07_coordination_chemistry.md).

**Broader carbonyl examples (degree extension)**

| Class | Example | Structural / spectroscopy cue |
|---|---|---|
| Mononuclear | Ni(CO)₄, Fe(CO)₅ | Terminal CO ligands; tetrahedral Ni(CO)₄ and trigonal-bipyramidal Fe(CO)₅ are common 18-electron examples. |
| Polynuclear | Mn₂(CO)₁₀, Co₂(CO)₈, Fe₂(CO)₉ | Metal–metal bonding; some structures include bridging CO, whose stretching bands often occur below comparable terminal-CO bands. |
| Back-bonding comparison | CO-rich low-valent complexes | Greater metal→CO π* donation usually weakens C–O and lowers ν(CO); compare complexes with similar geometry/charge. |

### 5.5 Host–guest recognition — HPU M.Sc. CHEM 101/102

- **Complementarity:** host prearrangement matches guest size, shape, charge, binding sites. Binding also depends on host/guest desolvation and competing guests.
- **Spherical cations:** crown O donors; cryptand encloses ion in 3D. 18-crown-6 often binds K⁺; solvent/competition affect selectivity.
- **Directional guests:** tetrahedral ammonium may fit inward-donor/acceptor receptors, including macrobicyclic/macrotricyclic hosts. Anion receptors often use inward H-bond donors + electrostatics.
- **Neutral inclusion:** cyclodextrin cavity hosts suitably sized hydrophobic guest → solubility changes/separation.
- **Mechanical bonds:** catenane = interlocked rings; rotaxane = ring on stoppered axle. Binding-site change can move ring. [HPU M.Sc. syllabus](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf)

## 6. Photoelectron and nuclear chemistry

### 6.1 PES / ESCA / Auger spectroscopy

- PES: photon ejects electron; kinetic energy gives binding energy:

$$E_B=h\nu-E_K-\Phi$$

- **PES energy terms:** $h\nu$ is photon energy; $E_K$ is photoelectron kinetic energy; $\Phi$ corrects for the work function of the instrument/sample.
- **UPS:** usually uses UV photons to probe valence orbitals / ionization energies.
- **XPS / ESCA:** X-rays eject core electrons; binding-energy shifts report elemental identity and chemical environment/oxidation state.
- Peaks: occupied orbitals/core levels; spin–orbit splitting and molecular geometry affect splitting/shape.
- **Koopmans:** closed-shell Hartree–Fock vertical ionisation $I_i\approx-\epsilon_i$; relaxation, correlation, satellite peaks cause deviations.
- **Auger:** higher electron fills core hole → released energy ejects another electron. Auger $E_K$ reflects element/local environment, depends far less on photon energy than XPS photoelectron $E_K$.
- Compare absolute binding energies only with calibration / charging reference; chemical shifts are not universal constants.

**Named spectral examples**

- **N₂:** outer-valence UV PES bands from $\sigma_g(2p)$, $\pi_u(2p)$, $\sigma_u(2s)$; HOMO $\sigma_g(2p)$ first ionised. Degenerate $\pi_u$ pair → one electronic band system, possibly with vibrational structure.
- **O₂:** HOMO $\pi_g^*(2p)$; first ionisation removes antibonding electron, changing open-shell configuration.
- **10-electron series:** Ne, HF, H₂O, NH₃, CH₄; different nuclear-charge distributions, bonding/lone pairs, symmetry → different PES patterns. Use calibrated spectra + MO symmetry; equal electron count ≠ equal energies.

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
- $E_b/A$: broad stability measure, not a full decay predictor. Use atomic masses with H-atom masses, or nuclear masses with proton masses, to account correctly for electrons.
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
- Short-lived daughter of longer-lived parent can reach parent–daughter equilibrium; daughter activity is linked to parent, not a new independent constant.
- **Fission:** heavy nucleus splits into fragments + neutrons; neutron economy/criticality governs a chain reaction.
- **Fusion:** light nuclei combine; Coulomb-barrier/tunnelling and confinement conditions matter.
- **Nuclear structure models:**
  - Liquid-drop model captures bulk volume/surface/Coulomb/asymmetry/pairing contributions and explains gross binding trends/fission.
  - Shell model adds quantized single-particle levels and magic proton/neutron numbers 2, 8, 20, 28, 50, 82, 126.
  - Collective model couples shell motion to nuclear rotations/vibrations, especially in deformed nuclei.
- **Cross-section (σ):** effective interaction measure per target nucleus; 1 barn = 10⁻²⁸ m². Depends on projectile energy, target, channel; not literal hard-sphere area.
- **Fission yield:** the fraction of fissions that produce a certain fragment or mass range.
  - **Independent yield:** the fragment forms directly in fission.
  - **Cumulative yield:** includes fragments formed later by radioactive decay.
  - Low-energy actinide fission often gives a mass-yield curve with two broad peaks. Yield is not the total $Q$-value.
- Tracer: follows labelled atom/isotope. Neutron activation: identify element from characteristic decay radiation after capture.
- **Detectors:** ionisation chamber collects ion pairs; proportional counter amplifies proportional to ion-pair number; GM counter gives large pulses with little energy information.

## 7. Optional degree extensions

### 7.1 Acid–base frameworks and HSAB

| Model | Acid | Base | Example / limit |
|---|---|---|---|
| Arrhenius | Raises $H_3O^+$ in water. | Raises $OH^-$ in water. | Water-specific; misses many nonaqueous reactions. |
| Brønsted–Lowry | Proton donor. | Proton acceptor. | $NH_3+H_2O\rightleftharpoons NH_4^++OH^-$. |
| Lewis | Electron-pair acceptor. | Electron-pair donor. | $BF_3+{:}NH_3\to F_3B\leftarrow NH_3$. |
| Solvent-system | Increases characteristic solvent cation. | Increases characteristic solvent anion. | For BrF₃, $BrF_2^+$ acid / $BrF_4^-$ base; solvent-dependent. |
| Lux–Flood | Oxide-ion acceptor. | Oxide-ion donor. | $SiO_2+O^{2-}\to SiO_3^{2-}$; useful for molten oxides. |

- HSAB: qualitative Lewis acid/base matching; hard–hard and soft–soft often favoured.
- Typical hard acids: H⁺, Mg²⁺, Al³⁺. Typical hard bases: F⁻ and O-donor ligands.
- Typical soft acids: Ag⁺, Hg²⁺, Pt²⁺. Typical soft bases: I⁻, S-donor ligands and many phosphine ligands.
- Borderline examples include Fe²⁺, Co²⁺, Ni²⁺, Br⁻ and pyridine; their behavior depends on context.
- HSAB trends depend on solvent, geometry, competing ligands; no absolute stability ranking.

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

- **NQR:** nuclei with $I\ge1$ and nonzero quadrupole moment interact with local electric-field gradient; no external magnetic field required.
- For $I=3/2$, asymmetry parameter $\eta\in[0,1]$:

$$\nu_Q=\frac{eQ V_{zz}}{2h}\sqrt{1+\eta^2/3}$$

- Sensitive to local bonding/crystal symmetry; absent for spin-½ nuclei e.g. $^{1}H$, $^{19}F$.
- Instrumental methods to recognize:
  - **AAS:** measures element-specific absorption by ground-state atoms.
  - **ICP-OES:** measures light emitted by excited atoms/ions in a plasma.
  - **UV–visible colorimetry:** measures absorption by a colored species.
  - **Flame photometry:** measures light emitted by easily excited metals in a flame.
- Instrument results require standards, blanks, calibration range and matrix-interference checks; instrument name alone does not establish quantitation.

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

## 8. Inorganic and analytical practicals

**School practical / HPU CHEM203 SEC bridge.** These are principle-and-workflow notes, not a replacement for local prescribed procedures.

### 8.1 Basic glasswork and safe practice

- **Cut glass tube/rod:** score one clean line; protect eyes/hands; do not saw repeatedly across the score.
- **Bend glass:** rotate evenly in a broad flame until softened; bend smoothly without kinking; anneal/cool gradually.
- **Draw a jet:** soften a short heated section, draw both ends evenly, then cut a clean narrow bore.
- **Bore a cork:** support it, use a borer slightly smaller than the tube, rotate from both sides, and lubricate with water where permitted.
- No cracked glass; check grip before clamping hot glass; prescribed apparatus/PPE for heat. Never taste or smell chemicals directly.
- Hood: H₂S, NOₓ, SO₂, NH₃, halogens, arsenic compounds, concentrated acids. Add acid to water; separate heavy-metal/cyanide waste. Confirm local group reagents/concentrations (schemes vary).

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
- Na contamination masks weaker colours; cobalt glass reduces yellow interference for K.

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

- HPBOSE XI/XII cations: Pb²⁺, Cu²⁺, As³⁺, Al³⁺, Fe³⁺, Mn²⁺, Zn²⁺, Co²⁺, Ni²⁺, Ca²⁺, Sr²⁺, Ba²⁺, Mg²⁺, NH₄⁺; stated practical excludes insoluble salts.
- Anions: CO₃²⁻, S²⁻, SO₃²⁻, SO₄²⁻, NO₂⁻, NO₃⁻, Cl⁻, Br⁻, I⁻, PO₄³⁻, C₂O₄²⁻, CH₃COO⁻. Use local group scheme and exact confirmatory tests.

### 8.3 Inorganic preparations and glassware checks

| Preparation | Product / chemistry | Key control / observation |
|---|---|---|
| Potash alum | $KAl(SO_4)_2\cdot12H_2O$, a double salt from K⁺, Al³⁺ and sulfate solution. | Hot saturated solution, then controlled cooling gives crystals; wash with a little cold solvent and dry. |
| Mohr’s salt | $(NH_4)_2Fe(SO_4)_2\cdot6H_2O$. | Acidic solution limits Fe²⁺ oxidation; crystallize without overheating/excess air exposure. |
| Potassium ferrioxalate | $K_3[Fe(C_2O_4)_3]\cdot3H_2O$, Fe(III) oxalato complex. | Oxidize Fe(II) oxalate in oxalate-rich medium; protect crystals/solutions from strong light because ferrioxalate is photoreactive. |

- Double salt → constituent ions in water; complex salt retains complex ion. Quantitation: calibrate glassware; rinse burette with titrant, pipette with analyte; clear tip bubbles, read meniscus consistently.

### 8.4 Sampling and matrix analysis (HPU CHEM203 SEC / degree extension)

**Before measuring**

- Define sampling unit, location, time, analyte; uneven matrix → combine portions into representative composite. Use clean nonreactive containers; mix and split consistently.
- Preserve/cool/acidify only as method requires; label, seal, record chain of custody (who/when).
- Include field/lab blanks, duplicates, standards, spike recovery, matrix-matched calibration where needed. Report detection limit, dilution, uncertainty, method; one aliquot may not represent batch/site.

| Matrix / target | Suitable introductory measurements | Main cautions |
|---|---|---|
| Water | pH; acidity/alkalinity titration; hardness Ca/Mg; chloride/sulfate; Fe/metals by colorimetry/AAS/ICP; dissolved oxygen (DO) by Winkler or probe. | Sampling/preservation are analyte-specific; DO changes after collection; color/turbidity can bias optical tests. |
| Soil | Representative subsamples; pH/slurry; conductivity/salinity; organic matter; extractable nutrients/metals. | Moisture, particle size, extraction ratio and calibration affect results; one garden scoop is not representative. |
| Food | Screening for starch, reducing sugars/proteins/fats; acidity; e.g. starch in milk, synthetic dye in spices, argemone oil in edible oil, and benzoate/sulfite preservatives by validated extraction + TLC/colorimetry/chromatography. | These are target examples, not a universal recipe or regulatory determination; color tests are presumptive, and regulated contaminants need a validated method/standard. |
| Cosmetics | pH, colorants/preservatives, and trace metals after suitable digestion/extraction. | Matrix is oily/viscous; extraction recovery and blanks are essential. Do not treat a screening test as a safety certification. |

**Water titrations / DO**

- **Acidity:** known volume + standard base to method endpoint; report agreed equivalent, often mg/L as CaCO₃.
- **Alkalinity:** standard acid; carbonate, bicarbonate, hydroxide contribute; endpoint separates measured fractions.
- **Winkler DO:** dissolved O₂ oxidises Mn(II) hydroxide precipitate; acidification releases proportional I₂; titrate with thiosulfate:

$$\mathrm{I_2+2S_2O_3^{2-}\to2I^-+S_4O_6^{2-}}$$

- Fix DO chemically at collection; bubbles, delay, oxidants/reductants, colour/turbidity can bias result.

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

1. Pencil origin; small separated spots of cation mixture and, if supplied, individual standards on same strip.
2. Specified mobile solvent below origin; cover chamber → capillary rise (paper = stationary phase).
3. Remove before front reaches top; mark front immediately, dry.
4. Course-prescribed locating reagent reveals colourless ions; compare same-strip standards or course reference. $R_f=d_{spot}/d_{front}$ from origin.
5. Report solvent, locating reagent, spot colour, distances, $R_f$; independent confirmation when required.

![Paper chromatogram for a cations-only mixture, with standards and Rf distances](images/inorg_paper_cation_chromatography.svg)

- **Limits:** overlap/overload, mixed ions, uneven solvent rise, solvent/chamber changes can shift $R_f$. Match suggests identity, not proof; use syllabus-required widely separated mixture and same standards/conditions.
- **Safety:** specified low-risk solvent/developer only; avoid skin contact/inhalation, label waste, follow instructor; no improvised reagents/mobile phases.

- **Beer–Lambert example:** $A=0.400$, $b=1.00$ cm, $\epsilon=2.00\times10^3\;L\,mol^{-1}\,cm^{-1}$ → $c=A/(\epsilon b)=2.00\times10^{-4}\;mol\,L^{-1}$. Real samples: calibration curve rather than one point.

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
