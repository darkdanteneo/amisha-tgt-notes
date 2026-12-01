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
- Solubility: consider equilibrium and $\Delta G=\Delta H-T\Delta S$, not enthalpy alone.

## 3. Born–Haber cycle and applications

- Born–Haber cycle: Hess's law links formation enthalpy to gaseous-ion formation and lattice assembly.
- For M(s) + ½X₂(g) → MX(s), using positive lattice dissociation enthalpy U:

$$\Delta H_f^\circ=\Delta H_{\mathrm{sub}}+\tfrac12 D(X_2)+IE_1+\Delta H_{\mathrm{eg}}-U$$

- $\Delta H_{eg}$: signed electron-gain enthalpy; usually negative for a halogen's first electron gain. Rearrange for $U$.
- MgCl₂: Mg atomisation + IE₁ + IE₂ + $D$(Cl₂) + $2\Delta H_{eg}$(Cl) + lattice formation.
- Track stoichiometry and electron-affinity sign convention.
- Uses: estimate lattice enthalpy; compare energetic stability. The cycle does not prove a stepwise reaction path.

## 4. Polarisation, Fajans' rules and bond polarity

- Cation polarisation: distortion of anion electron cloud.
- Greater polarisation → greater covalent character.
- Fajans' rules: polarisation ↑ for small, highly charged cation and large, highly charged, easily distorted anion.
- Cation electronic configuration also affects polarising power; compare like ions and charges where possible.

- Bond dipole magnitude: $\mu=qr$.
- Molecular dipole: vector sum of bond dipoles.
  - Ideal linear CO₂, trigonal-planar BF₃, tetrahedral CH₄: bond dipoles cancel; $\mu=0$.
  - Bent H₂O: $\mu\ne0$; polar.
- Approximate ionic character: $100\mu_{\rm obs}/(er)\%$; use consistent units and bond length $r$.
- Example: $\mu_{\rm obs}=1.0$ D, $er=5.0$ D → 20%.
- Model-dependent estimate; not a direct fractional-charge measurement for every molecule.

## 5. Covalent bonding: valence-bond approach

- VB theory: covalent bond = overlap of suitable AOs containing opposite-spin electrons.
- Head-on overlap → σ; side-on overlap → π (nodal plane contains bond axis).
- Double bond: σ + π; triple bond: σ + 2π.

- Hybridisation: mixing of same-atom orbitals into directional orbitals (elementary model).
- **Typical hybridisation–shape associations:**
  - sp → linear; sp² → trigonal planar; sp³ → tetrahedral.
  - dsp² → square planar; sp³d → trigonal bipyramidal; sp³d² → octahedral.
- These labels are models; modern bonding theory does not require literal d-orbital participation in hypervalent main-group molecules.

![NCERT hydrogen molecule energy curve](images/ncert_h2_energy.png)

*Source: NCERT Class XI Chemistry, Chemical Bonding, PDF p. 19, figure 4.8.*

## 6. VSEPR and molecular shapes

- Central-atom electron domains arrange to minimise repulsion; multiple bond = one domain.
- Repulsion: LP–LP > LP–BP > BP–BP; lone pairs normally occupy more space.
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

*Source: NCERT Class XI Chemistry, Chemical Bonding, PDF p. 23, figures 4.12–4.14.*

## 7. Resonance and resonance structures

- One Lewis structure insufficient → contributors with identical atomic connectivity, total electron count and charge, but different electron positions.
- Actual molecule: resonance hybrid; no oscillation between drawings.
- Complete octets and less charge separation often favour a contributor, subject to electronegativity and other factors; symmetry-equivalent contributors have equal weight.

- O₃: two equivalent contributors; alternating double bond → equal O–O bonds, intermediate between typical single and double bonds.
- CO₃²⁻, NO₃⁻: three equivalent principal contributors each; equal bonds in ideal structure.
- Benzene: delocalised π electrons; equivalent C–C bonds.
- Resonance stabilisation: energy lowering of hybrid relative to suitable hypothetical localised reference; not a difference between real interconverting forms.

## 8. Molecular orbital approach: LCAO foundations

- AOs combine → MOs extending over molecule; effective combination requires compatible symmetry, appreciable overlap and reasonably close AO energies.
- **MO combinations:**
  - Constructive → lower-energy bonding MO; increased internuclear electron density.
  - Destructive → antibonding MO (*); internuclear node.
- AO without effective partner may remain nonbonding; number of MOs = number of AOs combined.

- MO filling: Aufbau ordering, Pauli exclusion, Hund's rule.

$$\text{Bond order}=\frac{N_b-N_a}{2}$$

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

*Source: NCERT Chemical Bonding, PDF page 29, Figure 4.20.*

**Past-paper extension — dimer of transition metals:**
- Five d orbitals per metal → five bonding MOs (one σ, two π, two δ) + five matching antibonding MOs.
- Only five bonding MOs filled → formal maximum d-only bond order 5.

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

*Source: NCERT Class XI Chemistry, Chemical Bonding, PDF p. 32, figure 4.21.*

## 11. Heteronuclear diatomics: CO, NO and NO⁺

![Valence MO occupancies of CO, NO and NO plus](images/p01_co_no_mo.svg)

*The π* level is doubly degenerate; NO places one electron in this set. The sketch uses one common qualitative heteronuclear ordering and is not to scale.*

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
- MO: electrons in molecule-wide orbitals; simple treatment predicts bond order and unpaired electrons.
- Complementary quantum descriptions: elementary Lewis/VB alone does not readily explain O₂ paramagnetism; MO configuration does.
- VSEPR: approximate geometry from electron domains, not detailed electronic spectrum.

### Worked calculations and electron configurations

**Born–Haber example: NaCl**

- Illustrative values in $\mathrm{kJ\,mol^{-1}}$: $\Delta H_f^\circ=-411$, sublimation $=108$, $IE_1=496$, $D(\mathrm{Cl_2})=242$, and $\Delta H_{eg}=-349$.
- Use $\Delta H_f^\circ=108+496+\frac{242}{2}-349-U$.
- Therefore $U=787\ \mathrm{kJ\,mol^{-1}}$. Values are rounded; conventions determine the sign.

**Dipole example**

- $r=1.00\ Å, one full elementary charge: μ_ionic = 4.80 D
- $\mu_{\rm obs}=1.20\ \mathrm D$ → estimated ionic character $=100(1.20/4.80)=25\%$.

**Valence-MO configurations**

- Omit cancelling $1s$ core pair. Superscript = total electrons in indicated orbital or degenerate pair.
- $\mathrm{B_2}: (\sigma 2s)^2(\sigma^*2s)^2(\pi 2p)^2$; the two $\pi$ electrons occupy different orbitals.
- $\mathrm{C_2}: (\sigma 2s)^2(\sigma^*2s)^2(\pi 2p)^4$.
- $\mathrm{N_2}: (\sigma 2s)^2(\sigma^*2s)^2(\pi 2p)^4(\sigma 2p)^2$.
- $\mathrm{O_2}: (\sigma 2s)^2(\sigma^*2s)^2(\sigma 2p)^2(\pi 2p)^4(\pi^*2p)^2$.
- $\mathrm{F_2}: (\sigma 2s)^2(\sigma^*2s)^2(\sigma 2p)^2(\pi 2p)^4(\pi^*2p)^4$.

### Previous-paper anchors

- The local Teacher Chemistry 2026 paper asks about ionic charge and radius versus lattice energy (questions 6 and 46), LCAO normalisation (question 29), and the application of the Born–Haber cycle (question 35).
- Comparable crystal structures: larger ionic charges and smaller interionic separation generally raise the magnitude of lattice energy. The Born–Haber cycle uses Hess's law to calculate lattice enthalpy indirectly.
- These examples demonstrate question styles; one response sheet cannot establish the full future paper's depth or guarantee a pass.

### Fast recall: lattice energy, Born–Haber signs and LCAO

- **Lattice trend:** at comparable structure, larger ionic charges and shorter ion–ion distance increase $|U|$. If $U$ is defined as the positive **dissociation** enthalpy, lattice formation contributes $-U$ to the Born–Haber sum.
- **Born–Haber for `MX`:** $\Delta H_f^\circ=\Delta H_{sub}+\tfrac12D(X_2)+IE_1+\Delta H_{eg}-U$.
  - Keep each term's sign and stoichiometric coefficient.
  - Dissolution also depends on entropy: $\Delta G=\Delta H-T\Delta S$.
- **LCAO normalisation:** for individually normalised AOs with overlap $S=\langle\phi_A|\phi_B\rangle$, $N_+=[2(1+S)]^{-1/2}$ and $N_-=[2(1-S)]^{-1/2}$ for $\psi_+=N_+(\phi_A+\phi_B)$ and $\psi_-=N_-(\phi_A-\phi_B)$. If $S=0$, both reduce to $1/\sqrt2$.
- **Shape check:** $AX_4E$ has five electron domains; one equatorial lone pair in the trigonal-bipyramidal arrangement gives a seesaw molecular shape (e.g. $SF_4$).

