# 09. Inorganic hydrides

**Focus:** hydride classes, metal hydrides, borane/carborane preparation, bonding and electron counts.

## Hydride classification, reactions and applications

| Class | Typical examples | Bonding/properties | Uses or diagnostic behavior |
|---|---|---|---|
| Saline/ionic | LiH, NaH, CaH2 | Electropositive metal + H−; high lattice energy; strong bases/reductants | Drying/oxygen-free synthesis; water releases H2: `CaH2+2H2O→Ca(OH)2+2H2` |
| Covalent molecular | CH4, NH3, H2O, HF, B2H6 | Localized or multicentre covalent bonds; properties vary with polarity and intermolecular forces | Fuels/feedstocks, reducing agents, Lewis acid/base chemistry |
| Metallic/interstitial | PdHx, TiHx, LaNi5Hx | H occupies metal-lattice sites; often nonstoichiometric; H atoms diffuse through metal | Hydrogen storage, permeation and isotope separation research |
| Complex hydride | LiAlH4, NaBH4 | Discrete anion (e.g. `[AlH4]−`, `[BH4]−`) with hydridic H | Hydride transfer/reduction; water/acid reacts vigorously for LiAlH4 |

- **Saline hydride hydrolysis:** `H− + H2O → H2 + OH−`; acid–base and redox, H⁻ oxidation state −1 → 0.
- **Covalent hydrides:** electron-precise CH₄; electron-rich NH₃/H₂O; electron-deficient B₂H₆. Formula alone does not determine full bonding model.
- **Interstitial hydrides:** composition depends on pressure, temperature, metal structure; `PdH0.6` describes an approximate phase, not an integer-valence salt.

## Borane nomenclature and bonding

### Representative preparation routes

| Hydride or cage | Balanced overall route / preparation cue |
|---|---|
| Sodium hydride | `2Na + H₂ → 2NaH` (direct combination; conditions determine phase/purity) |
| Lithium aluminium hydride | `4LiH + AlCl₃ → LiAlH₄ + 3LiCl` (ether-solvent preparation summary) |
| Diborane | `3NaBH₄ + 4BF₃·OEt₂ → 2B₂H₆ + 3NaBF₄ + 4OEt₂`; alternatively, borohydride oxidation provides a compact route equation in Chapter 3. |
| Higher borane | Controlled diborane pyrolysis can give `2B₂H₆ → B₄H₁₀ + H₂`; further products depend on conditions. |
| Interstitial hydride | `Pd + x/2 H₂ ⇌ PdHₓ`; composition varies with conditions, so `x` need not be an integer. |
| Cobalt carbonyl hydride | `Co₂(CO)₈ + H₂ ⇌ 2HCo(CO)₄`; a representative reversible hydrogen-addition reaction. |
| 1,2-carborane | Decaborane is converted through a Lewis-base adduct and reaction with acetylene; idealized net balance: `B₁₀H₁₄ + C₂H₂ → closo-C₂B₁₀H₁₂ + 2H₂`. This is a multistep route, not a single elementary reaction. |

- General routes are cross-referenced to:
  - .
  - .
  - .
  - .
- Preparation conditions depend on the hydride and reagent set.

- Diborane(6), decaborane(14): prefix = B count; parenthesised number = **all** H including bridges, not skeletal electron pairs.
- Closo, nido and arachno describe idealised cage families. The prefix `μ` marks a bridging atom or ligand.

- `B₂H₆`: 12 valence electrons: 8 in four terminal B–H two-centre, two-electron (2c–2e) bonds and 4 in two B–H–B three-centre, two-electron (3c–2e) bridges.
- Each bridge: delocalised B–H–B bonding MO, not separate ordinary 2e bonds to both B atoms.

![Diborane geometry and approximate bond distances](images/epgp_diborane.png)

## Wade–Mingos skeletal electron-pair counting

![Schematic closo, nido and arachno cage openings](images/p09_wade_cages.svg)

- Typical borane/carborane: assume one terminal H per B/C cage vertex. `BH` → 2 skeletal e⁻; `CH` → 3; each extra H → 1.
  $$N_{\rm skeletal}=2n_{BH}+3n_{CH}+n_{H,\rm extra}-q,\qquad \text{skeletal pairs}=N_{\rm skeletal}/2$$
  - $q$: signed charge; $n=n_B+n_C$: cage vertices. Extra H includes bridging H or H beyond one per vertex.
  - Equivalent bookkeeping: count total valence e⁻; assign 2 to each terminal exo bond. Substituted cages / metal vertices require adjusted fragments.
- Compare skeletal pairs with $n$: closo $n+1$, nido $n+2$, arachno $n+3$.

| Example | Skeletal electron calculation | Pairs and n | Classification / parent cage |
|---|---|---|---|
| `[B7H7]²−` | `7×2 + 2 = 16` | 8; n=7 | closo: n+1; 7-vertex pentagonal bipyramid |
| `B6H10` | `6×2 + 4 = 16` | 8; n=6 | nido: n+2; derived from a 7-vertex closo polyhedron with one vertex omitted |
| `B5H11` | `5×2 + 6 = 16` | 8; n=5 | arachno: n+3; derived from a 7-vertex parent with two vertices omitted |
| `B5H9` | `5×2 + 4 = 14` | 7; n=5 | nido: n+2; related to a 6-vertex closo parent |
| `C2B10H12` | `2×3 + 10×2 = 26` | 13; n=12 | closo: n+1; 12-vertex icosahedral cage |
| `C2B4H8` | `2×3 + 4×2 + 2 = 16` | 8; n=6 | nido: n+2; 7-vertex parent less one vertex |

- Module 20 p. 10 says arachno parent has `n+3` vertices; its figure/arithmetic give **n+2** for two omitted vertices. Here `n` = remaining vertices; arachno electron pairs = `n+3`.

- **Vertex check:** `BH` contributes 2 skeletal e⁻; `CH` contributes 3. `C₂B₄H₈`: `2×3 + 4×2 + 2 = 16` e⁻ = 8 pairs; counting C vertices as BH gives incorrect 14 e⁻ / 7 pairs and wrong classification.

- Carborane locants = carbon-vertex positions. Icosahedral `C₂B₁₀H₁₂`: 1,2- ortho; 1,7- meta; 1,12- para. Cage locants, not benzene substitution positions.
- 1,2-isomer: decaborane → Lewis-base adduct + acetylene; thermal isomerisation can yield other isomers.

![Icosahedral closo-carborane with two carbon vertices highlighted](images/p09_carborane_icosahedron.svg)

- **STYX:** borane-bond/group bookkeeping:
  - `s`: B–H–B 3-center, 2-electron bridges.
  - `t`: B–B–B 3-center, 2-electron bonds.
  - `y`: ordinary B–B 2-center, 2-electron bonds.
  - `x`: terminal `BH₂` groups.
- Delocalised electron density permits other bonding descriptions.

## Transition-metal hydrides: recognition and chemistry

![Terminal, bridging and dihydrogen metal coordination modes](images/p09_metal_hydride_modes.svg)

*Schematic only: bond angles, metal identity and electron count vary by complex. A side-on `η²-H₂` ligand keeps an H–H bond and is not two classical hydrides.*

- **Terminal hydride:** one M–H bond.
- **Bridging hydride:** `μ₂-H` or `μ₃-H`, shared by two or three metals.
- **Dihydrogen ligand:** intact H₂ side-on, H–H bond retained. Distinguish modes via structure, H–H distance, NMR, vibrations.
- Preparation: H₂ oxidative addition to low-valent metal; protonate metal–alkyl/metalate; hydride transfer; reduction under H₂. Choice depends on metal, ligands, oxidation state.
- Reactions: insertion into coordinated CO/alkene, H⁻ transfer, H₂ release, ligand protonation; metal hydrides often occur in catalytic hydrogenation. Electron count alone does not prove mechanism steps.
- Terminal hydride: ionic count H⁻ = X ligand, metal oxidation state +1, 2e donor; covalent count = 1e X ligand. Consistent methods give same total count.

### Spectrum-recognition example and limits

| Signal pattern | Likely assignment cue | Check / caveat |
|---|---|---|
| Weak IR band near `1900 cm⁻¹` plus a metal-bound H `¹H NMR` resonance | Compatible with a classical `M–H` stretch and hydrido ligand; typical `M–H` range is about `1500–2200 cm⁻¹`. | Bands can overlap and be weak. The band alone cannot distinguish terminal from bridging; use structure, isotope substitution, coupling or diffraction evidence. |
| Broad `¹H` feature from `0` to about `−10 ppm`, an `H–H` stretch around `2300–2900 cm⁻¹`, and `J(HD)≈20–34 Hz` after H/D substitution | Supports a coordinated, intact `η²-H₂` ligand rather than a classical M–H. | Ranges vary with ligand, metal and temperature; a broad peak alone is insufficient. |

- **Shift sign:** negative δ (ppm) = upfield of reference (often TMS), not negative oxidation state or proof of H⁻. Hydride shifts are broad, metal-dependent and may overlap; state reference, solvent, temperature.
- **Example:** `δH=−6 ppm` alone cannot distinguish M–H / η²-H₂. `2600 cm⁻¹` H–H + `J(HD)=28 Hz` support η²-H₂; separate `1900 cm⁻¹` M–H band supports classical hydride but does not distinguish terminal / μ₂ bridge.

### Carbonyl hydrides and hydride anions

- **`HCo(CO)₄`:** ionic count Co(I) d⁸ + H⁻ 2e + 4 CO 8e = 18e. Volatile/reactive; CO loss and hydroformylation under controlled catalytic conditions.
- **`[HFe(CO)₄]⁻`:** Fe(0) d⁸ + H⁻ 2e + 4 CO 8e = 18e, as for neutral `HCo(CO)₄`.
- Complex hydride anions: `[BH₄]⁻`, `[AlH₄]⁻`, `[FeH(CO)₄]⁻`; balance charge and oxidation state. “Hydride anion” can mean free H⁻ or H bonded in complex anion.


- **Previous-paper practice:** example of a saline hydride (Q26) and the meaning of a terminal hydride ligand (Q67).


## Position, isotopes and production

- H: $1s^1$; loses e⁻ → H⁺, gains → H⁻ in ionic hydride, or shares e⁻ covalently. Similarities to alkali metals and halogens, typical member of neither.
- Isotopes: protium $^{1}H$ (0 neutrons), deuterium $^{2}H=D$ (1), tritium $^{3}H=T$ (2; radioactive β⁻ emitter).
- Ordinary water contains mainly H₂O with a small natural D fraction; heavy water is D₂O.
- Industrial hydrogen: steam reforming followed by water-gas shift:

$$\mathrm{CH_4+H_2O(g)\rightleftharpoons CO+3H_2}\quad(\text{endothermic})$$
$$\mathrm{CO+H_2O(g)\rightleftharpoons CO_2+H_2}\quad(\text{shift})$$

- Electrolysis: $2H_2O\to2H_2+O_2$; low-carbon hydrogen depends on the electricity source.
- Heavy water: isotope exchange / multiple separation steps. Electrolysis decomposes ordinary H-containing water more readily → residual water enriched in D; one ordinary distillation cannot give useful purity.

## Ortho- and para-hydrogen

- Each proton: nuclear spin $1/2$; total $I=1$ ortho triplet or $I=0$ para singlet. Identical H₂ nuclei link spin symmetry to rotational parity.
- **Ortho-H₂:** parallel nuclear spins, odd rotational quantum number $J=1,3,…$; three spin substates.
- **Para-H₂:** antiparallel coupled spins, even $J=0,2,…$; one spin state.
- Room-temperature equilibrium ≈ 3:1 ortho:para; $J=1$ ortho has 3 nuclear-spin substates. Low T: para dominates ($J=0$ ground); conversion toward para-rich equilibrium releases heat relevant to liquefaction/storage.

## Heavy water, hydrates and hydrogen bonds

| Topic | Core facts | Use / caution |
|---|---|---|
| D₂O | Higher molar mass, lower zero-point vibration than H₂O; isotope effects change rates/equilibria. | Neutron moderator/research solvent; excessive replacement of body water harmful; not radioactive. |
| Hydrate | Crystalline solid containing definite/variable water; e.g. CuSO₄·5H₂O, MgSO₄·7H₂O. | Heat may remove water, change colour/structure; hydration need not be fixed integer. |
| Clathrate hydrate | Water cages contain guest molecules without ordinary covalent guest bond. | Natural methane hydrate; hydrate can obstruct pipelines; H₂ enclathration is specialised high-pressure case. |
| Hydrogen bond | $X-H\cdots Y$ association. | Explains water’s unusually high bp, ice lattice/low density, solubility and many hydrate structures. |

- **Water of crystallisation:** part of crystal formula, unlike surface/adsorbed moisture. Heat cautiously with prescribed apparatus: decomposition may release toxic/corrosive material.


