# 01. Chemical bonding and molecular structure

## 1. Topic map and prerequisites

- Chemical bond: energetically favourable interaction between atoms or ions.
- Ionic model: attraction between oppositely charged ions; covalent model: electron sharing.
- Real bonds: commonly intermediate between these extremes.
- **Lewis count:** $N_{e^-}=\sum_i n_i v_i-q$; $v_i$ = valence electrons per neutral atom, $n_i$ = atom count, $q$ = signed charge (e.g. $-1$ for an anion).
- Single / double / triple bond: 1 / 2 / 3 shared electron pairs.
- Formal charge: $FC=V-N-\tfrac12 B$ ($V$: free-atom valence electrons; $N$: nonbonding electrons; $B$: bonding electrons).
- $\sum FC=q$.
- Octet exceptions: incomplete octet, odd electron count, or central atom with >8 electrons.

- **Bond properties:**
  - Bond length: equilibrium internuclear distance.
  - Bond dissociation enthalpy: energy needed for homolytic bond cleavage in the gas phase.
- Comparable species: higher bond order generally → shorter, stronger bond.
- Unpaired electrons → paramagnetic; all electrons paired → diamagnetic.

## 2. Ionic bonding: characteristics and energetic framework

- **Ionic solids**
  - Extended arrays of cations and anions.
  - Electrostatic attraction in all directions.
  - Typical properties:
    - Hard, brittle; often high melting points.
    - Conduct when molten or dissolved, if mobile ions are present.
    - Rigid solids: Insulators.

- Lattice dissociation enthalpy $U>0$: MX(s) → M⁺(g) + X⁻(g).
- Reverse lattice formation enthalpy = −U.
- Ionic attraction generally ↑ with charge; ↓ with distance.
- Solvation: ion–solvent interactions stabilise separated ions; hydration = solvation by water.
- For dissolution:

MX(s) → M⁺(g) + X⁻(g) → M⁺(aq) + X⁻(aq)

$$\Delta H_{\mathrm{solution}}=U+\Delta H_{\mathrm{hyd}}(M^+)+\Delta H_{\mathrm{hyd}}(X^-)$$

- Hydration enthalpies: normally negative.
- **What determines solubility:** dissolution depends on both energetics and the final equilibrium composition.
  - $\Delta G_{\rm diss}=\Delta H_{\rm diss}-T\Delta S_{\rm diss}$: enthalpy and entropy together determine whether dissolution is favourable at a given state.
  - As ions dissolve, their concentrations rise until the solution reaches equilibrium; for a sparingly soluble salt, this is described by $K_{sp}$.
  - Enthalpy alone does not give the solubility; solvent interactions, entropy, temperature and the equilibrium constant matter.

## 3. Born–Haber cycle and applications

- **Born–Haber cycle:** Hess's law calculates lattice enthalpy indirectly, because gaseous ions and ionic crystals cannot usually be assembled as one measured reaction.
  - Direct route: elements in their standard states $\to$ ionic solid; enthalpy change $=\Delta H_f^\circ$.
  - Hess route: atomise elements $\to$ gaseous atoms; ionise metal atoms; add electrons to nonmetal atoms; assemble gaseous ions into the crystal.
  - The sum of the Hess-route steps equals $\Delta H_f^\circ$.
- For M(s) + ½X₂(g) → MX(s), using positive lattice dissociation enthalpy U:

$$\Delta H_f^\circ=\Delta H_{\mathrm{sub}}+\tfrac12 D(X_2)+IE_1+\Delta H_{\mathrm{eg}}-U$$

- $IE_1$: enthalpy required for $M(g)\to M^+(g)+e^-$. $IE_2$: enthalpy required for $M^+(g)\to M^{2+}(g)+e^-$. Both are positive.
- $\Delta H_{eg}$: signed enthalpy for adding an electron to a gaseous atom; for a halogen's first electron gain, it is usually negative. Some tables instead give electron affinity as positive energy released; convert it to negative enthalpy before using the equation.
- **MgCl$_2$ cycle:**
  1. $\mathrm{Mg(s)\to Mg(g)}$: Mg atomisation (sublimation) enthalpy.
  2. $\mathrm{Mg(g)\to Mg^+(g)+e^-}$: $IE_1$; then $\mathrm{Mg^+(g)\to Mg^{2+}(g)+e^-}$: $IE_2$.
  3. $\mathrm{Cl_2(g)\to 2Cl(g)}$: $D(\mathrm{Cl_2})$; one $\mathrm{Cl_2}$ makes the two Cl atoms needed.
  4. $\mathrm{2Cl(g)+2e^-\to 2Cl^-(g)}$: $2\Delta H_{eg}(\mathrm{Cl})$; two electrons form two chloride ions.
  5. $\mathrm{Mg^{2+}(g)+2Cl^-(g)\to MgCl_2(s)}$: lattice formation enthalpy (negative if lattice dissociation enthalpy $U$ is defined positive).
  - Sum these steps: $\Delta H_f^\circ[\mathrm{MgCl_2(s)}]$.
- **Why stoichiometry and sign matter:** coefficients conserve atoms and charge and set how many times each enthalpy is counted. Treating electron affinity as positive released energy while using it as a signed enthalpy reverses its contribution and gives the wrong lattice enthalpy.
- Uses: estimate lattice enthalpy; compare energetic stability. The cycle does not prove a stepwise reaction path.

## 4. Polarisation, Fajans' rules and bond polarity

- **Polarisation:** cation-induced distortion of an anion's electron cloud; greater polarisation usually increases covalent character.
- **Fajans' rules:** covalent character increases when a cation distorts an anion's electron cloud more strongly.
  - Small, highly charged cation → high charge density → strong polarising power.
  - Large, highly charged anion → diffuse, easily distorted cloud → high polarisability.
  - Cation electronic configuration also affects polarising power; a poorly shielding d-electron core can strengthen it.
  - Compare ions with the same charge: LiCl vs NaCl isolates cation size; NaCl vs NaI isolates anion size. Changing charge at the same time makes a trend harder to interpret.

- Bond dipole magnitude: $\mu=qr$.
- Molecular dipole: vector sum of bond dipoles.
  - Ideal linear CO₂, trigonal-planar BF₃, tetrahedral CH₄: bond dipoles cancel; $\mu=0$.
  - Bent H₂O: $\mu\ne0$; polar.
- **Approximate ionic character:** $100\mu_{\rm obs}/(er)\%$, where $e=1.602\times10^{-19}\ \mathrm C$ and $r$ is bond length. Use $\mu$ in C m with $r$ in m; or $\mu$ in debye and $r$ in Å, where $er=4.803r$ D.
- Example: $\mu_{\rm obs}=1.0$ D, $er=5.0$ D → 20%.
- Model-dependent estimate; not a direct fractional-charge measurement for every molecule.

## 5. Covalent bonding: valence-bond approach

- Valence bond (VB) theory: a covalent bond forms when suitable atomic orbitals (AOs), each containing an electron of opposite spin, overlap.
- Head-on overlap → σ; side-on overlap → π (nodal plane contains bond axis).
- Double bond: σ + π; triple bond: σ + 2π.

- Hybridisation: mixing of same-atom orbitals into directional orbitals (elementary model).
- **Typical hybridisation–shape associations:**
  - sp → linear; sp² → trigonal planar; sp³ → tetrahedral.
  - dsp² → square planar; sp³d → trigonal bipyramidal; sp³d² → octahedral.
- These labels are models; modern bonding theory does not require literal d-orbital participation in hypervalent main-group molecules.

![NCERT hydrogen molecule energy curve](images/ncert_h2_energy.png)


## 6. VSEPR and molecular shapes

- Valence shell electron pair repulsion (VSEPR) theory predicts shape from repulsion between electron domains around the central atom.
- **Electron domains:** regions of electron density around the central atom; each bond to one atom and each lone pair counts as one domain.
  - Domains spread as far apart as possible to minimise repulsion; this gives the parent geometry.
  - A double or triple bond counts as one domain because its $\sigma$ and $\pi$ density lies between the same two atoms; multiple bonds repel somewhat more strongly than single bonds.
- Repulsion: LP–LP > LP–BP > BP–BP, where LP = lone pair and BP = bonding pair; lone pairs normally occupy more space.
- Molecular shape: atom positions only; exclude lone pairs.

| Domains | Formula | Shape and example | Ideal parent angle |
|---|---|---|---|
| 2 | AX₂ | linear, BeCl₂ | 180° |
| 3 | AX₃ | trigonal planar, BF₃ | 120° |
| 4 | AX₄ | tetrahedral, CH₄ | 109.5° |
| 4 | AX₃E | trigonal pyramidal, NH₃ | less than 109.5° |
| 4 | AX₂E₂ | bent, H₂O | less than NH₃ angle |
| 5 | AX₅ | trigonal bipyramidal, PCl₅ | 90°, 120° |
| 5 | AX₄E | seesaw, SF₄ | distorted |
| 5 | AX₃E₂ | T-shaped, BrF₃ | distorted |
| 5 | AX₂E₃ | linear, I₃⁻ | 180° |
| 6 | AX₆ | octahedral, SF₆ | 90° |
| 6 | AX₅E | square pyramidal, BrF₅ | distorted |
| 6 | AX₄E₂ | square planar, XeF₄ | 90° |

- Trigonal bipyramidal: lone pairs favour equatorial sites → fewer 90° interactions.
- **For an unknown species:**
  1. Count valence electrons; draw Lewis structure.
  2. Count domains; choose parent geometry.
  3. Omit lone pairs from molecular-shape name.
- VSEPR: qualitative; not universally reliable for transition-metal complexes or precise angles.

### Lewis-count check for each named geometry

- Draw bonds → complete terminal octets where applicable → put remaining electrons on central atom.
- AXₘEₙ: count central bonding domains and central lone pairs (`LPc`).

| Species | Total valence e⁻ | Central Lewis bookkeeping | Domains → shape |
|---|---:|---|---|
| BeCl₂ | 16 | 2 Be–Cl bonds; `LPc=0` | AX₂, linear |
| BF₃ | 24 | 3 B–F bonds; `LPc=0` (incomplete B octet) | AX₃, trigonal planar |
| CH₄ | 8 | 4 C–H bonds; `LPc=0` | AX₄, tetrahedral |
| NH₃ | 8 | 3 N–H bonds + 1 N lone pair | AX₃E, trigonal pyramidal |
| H₂O | 8 | 2 O–H bonds + 2 O lone pairs | AX₂E₂, bent |
| PCl₅ | 40 | 5 P–Cl bonds; `LPc=0` in the conventional Lewis/VSEPR model | AX₅, trigonal bipyramidal |
| SF₄ | 34 | 4 S–F bonds + 1 S lone pair (equatorial) | AX₄E, seesaw |
| BrF₃ | 28 | 3 Br–F bonds + 2 Br lone pairs (equatorial) | AX₃E₂, T-shaped |
| I₃⁻ | 22 | 2 I–I bonds + 3 central-I lone pairs; charge is on the whole ion | AX₂E₃, linear |
| SF₆ | 48 | 6 S–F bonds; `LPc=0` in the conventional model | AX₆, octahedral |
| BrF₅ | 42 | 5 Br–F bonds + 1 Br lone pair | AX₅E, square pyramidal |
| XeF₄ | 36 | 4 Xe–F bonds + 2 Xe lone pairs (trans) | AX₄E₂, square planar |

- **SF₄:** S has 6 valence electrons; 4 single bonds use 4 S electrons; remaining 2 form one lone pair.
  - 5 domains → trigonal-bipyramidal arrangement; equatorial LP → seesaw shape.

![NCERT sp3 hybridisation and methane](images/ncert_sp3_methane.png)

![NCERT ammonia geometry](images/ncert_ammonia.png)

![NCERT water geometry](images/ncert_water.png)


## 7. Resonance and resonance structures

- One Lewis structure insufficient → contributors with identical atomic connectivity, total electron count and charge, but different electron positions.
- Actual molecule: resonance hybrid; no oscillation between drawings.
- Complete octets and less charge separation often favour a contributor, subject to electronegativity and other factors; symmetry-equivalent contributors have equal weight.

- O₃: two equivalent contributors; alternating double bond → equal O–O bonds, intermediate between typical single and double bonds.
- CO₃²⁻, NO₃⁻: three equivalent principal contributors each; equal bonds in ideal structure.
- Benzene: delocalised π electrons; equivalent C–C bonds.
- **Resonance stabilisation:** energy difference between the real delocalised resonance hybrid and a suitable hypothetical localised structure. Resonance contributors are drawings; the molecule does not switch between them.

## 8. Molecular orbital approach: LCAO foundations

- In the linear combination of atomic orbitals (LCAO) model, AOs combine to form molecular orbitals (MOs) extending over the molecule. Effective combination requires compatible symmetry, appreciable overlap and reasonably close AO energies.
- **MO combinations:**
  - Constructive → lower-energy bonding MO; increased internuclear electron density.
  - Destructive → antibonding MO (*); internuclear node.
- AO without effective partner may remain nonbonding; number of MOs = number of AOs combined.

- MO filling: Aufbau ordering, Pauli exclusion, Hund's rule.

$$\text{Bond order}=\frac{N_b-N_a}{2}$$

- $N_b$ and $N_a$: numbers of electrons in bonding and antibonding MOs, respectively.
- Unpaired electrons → paramagnetism.
- Bond order: useful for comparing related species; simple MO predictions have limits.

### Normalisation, overlap and LCAO

- Normalised orbital: unit total electron probability over all space:

$$\int |\psi|^2\,d\tau=1$$

- For AOs $\phi_A,\phi_B$: $\psi_+=N_+(\phi_A+\phi_B)$; $\psi_-=N_-(\phi_A-\phi_B)$.
- $N_+,N_-$ normalise MOs and depend on overlap integral. Normalisation fixes total probability; it alone does not fix energy or orthogonality.
- 2026 paper Q29: why normalise LCAO wavefunction? Use the probability condition above.

## 9. Molecular orbital construction by orbital combinations

- Internuclear $z$ axis: s–s, suitable s–p_z, and head-on p_z–p_z overlap → σ symmetry (bonding σ and antibonding σ*).
- Sideways p_x–p_x and p_y–p_y → two degenerate π and two π* orbitals.
- Incompatible-symmetry orthogonal orbitals: zero net overlap in ideal geometry.
- Orbital-diagram signs: wavefunction phase, not charge; in-phase → bonding, out-of-phase → antibonding.

![NCERT bonding and antibonding orbital combinations](images/ncert_orbital_combinations.png)


**Past-paper extension — dimer of transition metals:**
- Two metal atoms contribute five d orbitals each: 10 AOs combine into 10 MOs.
- For a suitable alignment, symmetry gives five bonding MOs (one $\sigma$, two $\pi$, two $\delta$) and five matching antibonding MOs ($\sigma^*$, two $\pi^*$, two $\delta^*$).
- Each bonding MO holds up to 2 electrons. If all five bonding MOs are full (10 bonding electrons) and all antibonding MOs are empty:
  $$BO=\frac{N_b-N_a}{2}=\frac{10-0}{2}=5.$$
- This is a formal maximum for the d-orbital-only model; actual bond order depends on electron count, overlap, ligand effects and antibonding occupation.

## 10. Homonuclear diatomic molecules through neon

- Simple valence-MO energy order, low → high:
  - B₂, C₂, N₂: σ2s < σ*2s < π2p < σ2p < π*2p < σ*2p.
  - O₂, F₂: σ2p below π2p; change reflects different same-symmetry 2s–2p mixing.
- Core 1s bonding and antibonding electrons cancel in bond-order calculation.

| Species | Bond order | Magnetism in elementary MO model |
|---|---:|---|
| H₂⁺ | 0.5 | paramagnetic |
| H₂ | 1 | diamagnetic |
| He₂ | 0 | diamagnetic; no stable bond predicted by simple model |
| Li₂ | 1 | diamagnetic |
| Be₂ | 0 | diamagnetic; simple model predicts no bond |
| B₂ | 1 | paramagnetic, two unpaired electrons |
| C₂ | 2 | diamagnetic |
| N₂ | 3 | diamagnetic |
| O₂ | 2 | paramagnetic, two unpaired electrons in π* |
| F₂ | 1 | diamagnetic |
| Ne₂ | 0 | diamagnetic; no bond predicted by simple model |

- For oxygen ions, remove or add electrons in the π* orbitals.
  - O₂⁺: bond order 2.5; one unpaired electron.
  - O₂⁻: bond order 1.5; one unpaired electron.
  - O₂²⁻: bond order 1; no unpaired electrons.
- Oxygen-ion series: bond order ↓ → bond length generally ↑.

![NCERT molecular orbital configurations](images/ncert_mo_b2_ne2.png)


## 11. Heteronuclear diatomics: CO, NO and NO⁺

![Valence MO occupancies of CO, NO and NO plus](images/p01_co_no_mo.svg)

*The π* level is doubly degenerate; NO places one electron in this set.*

- Unequal AO energies: more electronegative atom generally contributes more to lower-energy bonding MO; composition depends on orbital.
- CO, NO⁺, N₂: isoelectronic, 14 total electrons. Simple MO: CO and NO⁺ bond order 3, diamagnetic.
- NO: 15 total electrons; one π* electron → bond order 2.5, paramagnetic. NO → NO⁺ removes it → predicted bond order ↑.
- CO polarity and orbital coefficients need a heteronuclear MO picture; electronegativity alone is insufficient.

Valence-level configurations in the usual qualitative ordering (omit core 1s):

- **CO:** `(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²`; bond order 3; diamagnetic.
  - Lower-energy bonding MOs: more O character. HOMO: strong C character; donates electron pair to metal in metal carbonyls.
- NO: `(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)¹`; bond order 2.5, one unpaired electron, paramagnetic.
- NO⁺: remove NO's π* electron → bond order 3, diamagnetic; NO and NO⁺ differ in bond strength and magnetism.
- CO and NO⁺: 10 valence electrons each; unequal nuclear charges → different orbital energies and bond polarity despite equal electron count.

## 12. Comparison of valence-bond and molecular-orbital approaches

- VB Theory: describes bonds through orbital overlap and uses direction, hybridisation and resonance to explain bonding and shape.
- MO theory places electrons in orbitals spread over the molecule; its simple treatment predicts bond order and unpaired electrons.
- Complementary quantum descriptions: elementary Lewis/VB alone does not readily explain O₂ paramagnetism; MO configuration does.
- VSEPR: approximate geometry from electron domains, not detailed electronic spectrum.

### Worked calculations and electron configurations

**Born–Haber example: NaCl**

- Illustrative values in $\mathrm{kJ\,mol^{-1}}$: $\Delta H_f^\circ=-411$, sublimation $=108$, $IE_1=496$, $D(\mathrm{Cl_2})=242$, and $\Delta H_{eg}=-349$.
- Use $\Delta H_f^\circ=108+496+\frac{242}{2}-349-U$.
- Therefore $U=787\ \mathrm{kJ\,mol^{-1}}$. Values are rounded; conventions determine the sign.

**Dipole example**

- $r=1.00\,\text{Å}$ and one full elementary charge: $\mu_{\rm ionic}=4.80\,\text{D}$.
- $\mu_{\rm obs}=1.20\ \mathrm D$ → estimated ionic character $=100(1.20/4.80)=25\%$.

**Valence-MO configurations**

- Omit cancelling $1s$ core pair. Superscript = total electrons in indicated orbital or degenerate pair.
- $\mathrm{B_2}: (\sigma 2s)^2(\sigma^*2s)^2(\pi 2p)^2$; the two $\pi$ electrons occupy different orbitals.
- $\mathrm{C_2}: (\sigma 2s)^2(\sigma^*2s)^2(\pi 2p)^4$.
- $\mathrm{N_2}: (\sigma 2s)^2(\sigma^*2s)^2(\pi 2p)^4(\sigma 2p)^2$.
- $\mathrm{O_2}: (\sigma 2s)^2(\sigma^*2s)^2(\sigma 2p)^2(\pi 2p)^4(\pi^*2p)^2$.
- $\mathrm{F_2}: (\sigma 2s)^2(\sigma^*2s)^2(\sigma 2p)^2(\pi 2p)^4(\pi^*2p)^4$.

### Fast recall: lattice energy, Born–Haber signs and LCAO

- **Lattice trend:** at comparable structure, larger ionic charges and shorter ion–ion distance increase $|U|$. If $U$ is defined as the positive **dissociation** enthalpy, lattice formation contributes $-U$ to the Born–Haber sum.
- **Born–Haber for `MX`:** $\Delta H_f^\circ=\Delta H_{sub}+\tfrac12D(X_2)+IE_1+\Delta H_{eg}-U$.
  - Keep each term's sign and stoichiometric coefficient.
  - Dissolution also depends on entropy: $\Delta G=\Delta H-T\Delta S$.
- **LCAO normalisation:** for individually normalised AOs with overlap $S=\langle\phi_A|\phi_B\rangle$, $N_+=[2(1+S)]^{-1/2}$ and $N_-=[2(1-S)]^{-1/2}$ for $\psi_+=N_+(\phi_A+\phi_B)$ and $\psi_-=N_-(\phi_A-\phi_B)$. If $S=0$, both reduce to $1/\sqrt2$.
- **Shape check:** $AX_4E$ has five electron domains; one equatorial lone pair in the trigonal-bipyramidal arrangement gives a seesaw molecular shape (e.g. $SF_4$).


## Atomic models: what each explained and what failed

| Model / evidence | Main idea | Limitation that motivated the next model |
|---|---|---|
| Dalton | Matter: atoms combining in fixed ratios. | Atoms divisible; same-element isotopes can differ in mass. |
| Thomson | Electrons in diffuse positive sphere. | Cannot explain concentrated nuclear charge / large-angle α scattering. |
| Rutherford | Tiny positive nucleus contains most mass; electrons occupy surrounding volume. | Classical orbiting electrons should radiate/collapse; line spectra unexplained. |
| Bohr (hydrogen-like) | Quantized stationary orbits; transitions emit/absorb $h\nu=\Delta E$. | Works for one-electron species; not multielectron splitting, fine structure or bonding. |
| Quantum mechanical | Wavefunctions/orbitals; probabilities replace fixed paths. | Mathematical solutions/approximations needed; orbital pictures are probability densities, not tracks. |

**Subatomic-particle discoveries**

| Particle | Evidence / scientist | Exam cue |
|---|---|---|
| Electron ($e^-$) | J. J. Thomson cathode rays bend toward positive plate; electric/magnetic deflection. | Same negative particle with different cathodes → electrons in atoms. |
| Proton ($p^+$) | Goldstein: positive canal rays; **Rutherford: hydrogen nucleus identified as proton**. | Canal rays are gas-dependent positive ions, not Goldstein's isolated proton. $^{14}\mathrm N+{}^{4}\mathrm{He}\to{}^{17}\mathrm O+{}^{1}\mathrm H$. |
| Neutron ($n^0$) | Chadwick: α bombardment of Be → neutral radiation → proton recoil from paraffin. | No electric deflection + recoil → neutral particle near proton mass: $^{9}\mathrm{Be}+{}^{4}\mathrm{He}\to{}^{12}\mathrm C+{}^{1}\mathrm n$. |

**Laws of chemical combination**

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

## Wave behaviour and quantum numbers

- Non-relativistic de Broglie: $\lambda=h/p=h/(mv)$.
- Uncertainty: $\Delta x\,\Delta p\ge\hbar/2$; exact classical orbit with both position and momentum known is impossible.
- **Orbital:** a one-electron wavefunction. Its squared magnitude $|\psi|^2$ gives probability density; a node is a region where this density is zero.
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

## Effective nuclear charge: Slater estimate (B.Sc. CHEM 101)

- Group the configuration approximately by $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)(4f)\ldots$; this grouping estimates shielding, not exact orbital energies.
- Shielding constant $S$ gives $Z_{\rm eff}=Z-S$.

| Target electron | Same group | Lower groups | Groups to the right |
|---|---|---|---|
| $ns,np$ | Other electrons in same $(ns,np)$ group: 0.35 each (other $1s$ electron: 0.30). | $n-1$ shell: 0.85 each; $n-2$ or lower: 1.00 each. | 0 |
| $nd,nf$ | Other electrons in same $nd$ or $nf$ group: 0.35 each. | Every group to the left: 1.00 each. | 0 |

**Worked Na example:** $1s^2\,2s^2\,2p^6\,3s^1$.

- $3s$: $S=8(0.85)+2(1.00)=8.80$; $Z_{\rm eff}=11-8.80=2.20$.
- Slater screening is approximate; does not replace measured ionisation energies / full multielectron wavefunctions.

## Periodic trends: compare like species

![NCERT atomic-radius trend figure reused from the inorganic core notes](images/ncert_atomic_radii.png)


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

- Noble gases rarely form ordinary covalent bonds, so their tabulated atomic radii are often van der Waals radii measured from nonbonded contacts. These are generally larger than covalent radii; mixing radius types can make the noble-gas value look anomalously large at a period's end. Compare radii only when they use the same definition. For ionic radii, state charge and coordination number where possible.
- Modern periodic law: properties repeat with atomic number $Z$; table ordered by $Z$, not mass.

**Periodic-table development**

- **Döbereiner triads:** groups of three similar elements; the middle atomic mass was roughly the mean of the other two.
- **Newlands’ octaves:** properties appeared to repeat every eighth element when ordered by atomic mass; the pattern failed for heavier elements.
- **Mendeleev:** mass / chemical similarity; gaps and predicted properties; mass-order exceptions e.g. Te/I.
- **Moseley / modern law:** X-rays established atomic number ordering; properties periodic in $Z$. Isotopes share a position; Te/I mass-order anomaly resolved.
- Repeating outer configurations → similar group behaviour. Long form: 7 periods, 18 groups, s/p/d/f blocks; f rows printed below to save space.

- If an element has no official name yet, it can be given a temporary systematic name using digit roots:
  - 0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn.
  - Put the roots in order, add “ium,” and use their first letters for the symbol.
- Example: $Z=120\to$ unbinilium (Ubn). Use the official name once it has been assigned.

## Hydrogen bonding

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



## Born–Landé model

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

## Group theory for molecular symmetry

- **Group:** a set of symmetry operations satisfying closure and associativity, with an identity $E$ and an inverse for every operation. A **point group** consists of operations that leave at least one point fixed.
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

- **Character:** the trace (sum of diagonal entries) of the matrix representing a symmetry operation. An irreducible representation (irrep) cannot be split further into smaller representations. Reduction finds how many times each irrep occurs:
  $$a_i=\frac1h\sum_R n_R\chi^{(\Gamma)}(R)\chi^{(i)}(R)^*$$
  - $h$: group order; $n_R$: operations in class R; $a_i$: multiplicity of irrep i.
- A symmetry-adapted linear combination (SALC) is a combination of orbitals that transforms as a particular irrep. In NH₃, the H(1s) SALCs $A_1+E$ mix with matching-symmetry N orbitals; different-symmetry overlap is zero in the ideal model.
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

## Named symmetry/MO applications in CHEM 101

| Molecule | Point-group / orbital picture | Symmetry and bonding conclusion |
|---|---|---|
| BF₃ | $D_{3h}$; B is central and three F atoms lie in a plane. The three F σ-donor orbitals form $A_1'+E'$ SALCs. | B 2s ($A_1'$) mixes with $A_1'$; B 2pₓ, 2pᵧ ($E'$) mix with $E'$. For π bonding, the three F out-of-plane p orbitals form $A_2''+E''$; B 2p_z is $A_2''$, so this pair can mix and permit F→B π donation. |
| Ethylene, C₂H₄ | $D_{2h}$, C=C along x and molecular plane xy. Carbon 2p_z orbitals are perpendicular to the plane. With this axis convention, H 1s SALCs are $A_g+B_{1g}+B_{2u}+B_{3u}$. | C 2s / 2pₓ SALCs are $A_g+B_{3u}$; C 2pᵧ SALCs are $B_{1g}+B_{2u}$; hence H σ SALCs mix only with carbon orbitals of matching irrep. The two C 2p_z orbitals form $B_{1u}+B_{2g}$, giving occupied π and empty π* MOs. |
| Diborane, B₂H₆ | $D_{2h}$; terminal B–H pairs plus two bridging H atoms. | The bridge-H 1s orbitals form symmetry-adapted combinations; compatible B orbitals of the same irrep mix with them. The B–H–B bridges are 3-center–2-electron bonds, not two ordinary localized 2-center bonds. Symmetry predicts allowed mixing; electron count explains electron deficiency. |

![Symmetry-matched orbitals in BF3, ethylene and diborane](images/inorg_named_mo_examples.svg)

**Diborane SALCs in the stated coordinate convention**

- Terminal-H $1s$ set: $A_g+B_{2g}+B_{1u}+B_{3u}$.
- Bridging-H $1s$ set: $A_g+B_{2u}$.
- B-pair orbitals: $2s,2p_x\to A_g+B_{3u}$; $2p_y\to B_{1g}+B_{2u}$; $2p_z\to B_{2g}+B_{1u}$.
- Mix only same-irrep ligand/B orbitals; bridge-H $A_g$, $B_{2u}$ match same-label B orbitals. Occupied bonding combinations → bridge 3c–2e bonds. Changing axes changes labels, not allowed mixing.

- **BF₃ / ethylene recap:** symmetry determines which orbital pairs may mix; comparable energy and overlap determine interaction strength.
- Ethylene labels above use C=C along x and the molecular plane xy; another axis convention changes labels, not bonding.

## Acid–base frameworks and HSAB

| Model | Acid | Base | Example / limit |
|---|---|---|---|
| Arrhenius | Raises $H_3O^+$ in water. | Raises $OH^-$ in water. | Water-specific; misses many nonaqueous reactions. |
| Brønsted–Lowry | Proton donor. | Proton acceptor. | $NH_3+H_2O\rightleftharpoons NH_4^++OH^-$. |
| Lewis | Electron-pair acceptor. | Electron-pair donor. | $BF_3+{:}NH_3\to F_3B\leftarrow NH_3$. |
| Solvent-system | Increases characteristic solvent cation. | Increases characteristic solvent anion. | For BrF₃, $BrF_2^+$ acid / $BrF_4^-$ base; solvent-dependent. |
| Lux–Flood | Oxide-ion acceptor. | Oxide-ion donor. | $SiO_2+O^{2-}\to SiO_3^{2-}$; useful for molten oxides. |

- The hard and soft acids and bases (HSAB) principle is a qualitative matching rule: hard acids often favour hard bases, while soft acids often favour soft bases.
- Typical hard acids: H⁺, Mg²⁺, Al³⁺. Typical hard bases: F⁻ and O-donor ligands.
- Typical soft acids: Ag⁺, Hg²⁺, Pt²⁺. Typical soft bases: I⁻, S-donor ligands and many phosphine ligands.
- Borderline examples include Fe²⁺, Co²⁺, Ni²⁺, Br⁻ and pyridine; their behavior depends on context.
- HSAB trends depend on solvent, geometry, competing ligands; no absolute stability ranking.
