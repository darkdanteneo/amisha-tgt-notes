# 09. Inorganic hydrides

**Final exam notes:** concise tables cover hydride classes, transition-metal hydrides, and borane/carborane preparation, bonding and electron counts.

## Hydride classification, reactions and applications

| Class | Typical examples | Bonding/properties | Uses or diagnostic behavior |
|---|---|---|---|
| Saline/ionic | LiH, NaH, CaH2 | Electropositive metal + H−; high lattice energy; strong bases/reductants | Drying/oxygen-free synthesis; water releases H2: `CaH2+2H2O→Ca(OH)2+2H2` |
| Covalent molecular | CH4, NH3, H2O, HF, B2H6 | Localized or multicentre covalent bonds; properties vary with polarity and intermolecular forces | Fuels/feedstocks, reducing agents, Lewis acid/base chemistry |
| Metallic/interstitial | PdHx, TiHx, LaNi5Hx | H occupies metal-lattice sites; often nonstoichiometric; H atoms diffuse through metal | Hydrogen storage, permeation and isotope separation research |
| Complex hydride | LiAlH4, NaBH4 | Discrete anion (e.g. `[AlH4]−`, `[BH4]−`) with hydridic H | Hydride transfer/reduction; water/acid reacts vigorously for LiAlH4 |

- **Saline hydride hydrolysis:** `H− + H2O → H2 + OH−`.
  - This is a redox acid–base process; hydrogen in H− changes oxidation state −1 to 0.
- **Covalent hydrides:**
  - Electron-precise: CH4.
  - Electron-rich: NH3, H2O.
  - Electron-deficient: B2H6.
  - The formula alone does not tell the full bonding model.
- **Interstitial hydrides:**
  - Composition depends on pressure, temperature and metal structure.
  - A formula such as `PdH0.6` describes an approximate phase, not a simple integer-valence salt.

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
  - [Barron, hydrides §2.6](<../../raw_data/01_inorganic_chemistry/lt_main_group_barron/03_2_Hydrogen.md>).
  - [Ghosh, metal hydrides §7.2](<../../raw_data/01_inorganic_chemistry/lt_organometallic_ghosh/08_7_Metal_Alkyls_and_Metal_Hydrides.md>).
  - [e-PG module 21, PDF pp. 4–5](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/21_M-21._Bonding_in_higher_boranes.pdf>).
  - [Carborane preparation module 22, PDF pp. 4–6](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/22_M-22._Carboranes_and_general_routes_for_their_preparation.pdf>).
- Exact preparations depend on controlled conditions; use the source for a named procedure.

- In names such as diborane(6) and decaborane(14), the prefix gives the number of B atoms.
- The number in parentheses gives the total number of H atoms.
- The parentheses count **all** H, including bridge H; they do not count skeletal electron pairs.
- Prefixes closo, nido and arachno describe idealized cage families; `μ` indicates a bridge.
- [e-PG module 19, PDF pp. 4–8](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/19_M-19._Nomenclature_and_classification_of_higher_boranes.pdf>).

- Diborane `B₂H₆` has 12 valence electrons.
  - Eight electrons form four terminal B–H 2-center, 2-electron bonds.
  - Four electrons form two B–H–B 3-center, 2-electron bridge bonds.
- Its hydrogen bridges are not ordinary two-electron bonds to each of two B atoms.
- A qualitative orbital model treats each bridge as a bonding MO delocalized over B–H–B.
- The image below was extracted from [e-PG bonding in higher boranes, PDF p. 4](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/21_M-21._Bonding_in_higher_boranes.pdf>); it labels terminal and bridge B–H distances and the 3D arrangement.

![Diborane geometry and approximate bond distances](images/epgp_diborane.png)

## Wade–Mingos skeletal electron-pair counting

![Schematic closo, nido and arachno cage openings](images/p09_wade_cages.svg)

- For a typical borane or carborane, first assume one terminal H on each B/C cage vertex.
  - Each `BH` contributes 2 skeletal electrons.
  - Each `CH` contributes 3.
  - Each extra H contributes 1.
  - Add electrons for a negative charge. Subtract electrons for a positive charge.
- This method counts total valence electrons and assigns two to each terminal exo bond; additional H includes bridging H or other H beyond one per vertex.
- Substituted cages and metal vertices need adjusted fragment accounting.
- Divide skeletal electrons by two and compare with n, the number of B plus C vertices.

| Example | Skeletal electron calculation | Pairs and n | Classification / parent cage |
|---|---|---|---|
| `[B7H7]²−` | `7×2 + 2 = 16` | 8; n=7 | closo: n+1; 7-vertex pentagonal bipyramid |
| `B6H10` | `6×2 + 4 = 16` | 8; n=6 | nido: n+2; derived from a 7-vertex closo polyhedron with one vertex omitted |
| `B5H11` | `5×2 + 6 = 16` | 8; n=5 | arachno: n+3; derived from a 7-vertex parent with two vertices omitted |
| `B5H9` | `5×2 + 4 = 14` | 7; n=5 | nido: n+2; related to a 6-vertex closo parent |
| `C2B10H12` | `2×3 + 10×2 = 26` | 13; n=12 | closo: n+1; 12-vertex icosahedral cage |
| `C2B4H8` | `2×3 + 4×2 + 2 = 16` | 8; n=6 | nido: n+2; 7-vertex parent less one vertex |

- See [e-PG module 20, PDF pp. 9–10](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/20_M-20._STYX_rules_and_structure_of_higher_boranes.pdf>) and [module 23, PDF pp. 7–8](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/23_M-23._Structure_and_bonding_of_carboranes.pdf>).
- Module 20 p. 10 says the arachno parent has `n+3` vertices; its own figure and arithmetic show **n+2** when two vertices are missing.
- Here n is the number of remaining skeletal vertices, and the rules refer to electron pairs n+3.
- The distinction is critical.

- **Vertex-count check:** a terminal `BH` vertex contributes `2` skeletal electrons, but a `CH` vertex contributes `3`.
- For `C₂B₄H₈`:
  - Count `2×3 + 4×2 + 2 = 16` skeletal electrons (`8` pairs).
  - Treating both carbon vertices as `BH` incorrectly gives `14` electrons (`7` pairs), so the cage would be misclassified.

- Carborane locants identify carbon-vertex positions.
- **Icosahedral `C₂B₁₀H₁₂`:**
  - 1,2-: ortho-carborane.
  - 1,7-: meta-carborane.
  - 1,12-: para-carborane.
  - These are cage locants, not benzene-ring substitution positions.
- A route to the 1,2 isomer uses decaborane, a Lewis-base adduct and acetylene; thermal isomerization can yield other isomers.
- The source details the route and conditions on [e-PG module 22, PDF pp. 4–6](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/22_M-22._Carboranes_and_general_routes_for_their_preparation.pdf>).

![Icosahedral closo-carborane with two carbon vertices highlighted](images/p09_carborane_icosahedron.svg)

- **STYX** is a bookkeeping model that labels types of borane bonds and groups.
  - `s`: B–H–B 3-center, 2-electron bridges.
  - `t`: B–B–B 3-center, 2-electron bonds.
  - `y`: ordinary B–B 2-center, 2-electron bonds.
  - `x`: terminal `BH₂` groups.
- Electron-density delocalization means such a localized representation is not the only possible bonding description.
- The summary of e-PG module 20 p. 11 misprints `y` as a 3-center B–B bond; module 21, PDF p. 5 defines it as a 2-center 2-electron B–B bond ([source](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/21_M-21._Bonding_in_higher_boranes.pdf>)).

## Transition-metal hydrides: recognition and chemistry

![Terminal, bridging and dihydrogen metal coordination modes](images/p09_metal_hydride_modes.svg)

*Schematic only: bond angles, metal identity and electron count vary by complex. A side-on `η²-H₂` ligand keeps an H–H bond and is not two classical hydrides.*

- **Terminal hydride:** one M–H bond.
- **Bridging hydride:** `μ₂-H` or `μ₃-H`, shared by two or three metals.
- **Dihydrogen ligand:** intact H₂ binds side-on and keeps its H–H bond.
  - Use structure, H–H distance, NMR and vibration data to tell these forms apart.
- Common preparation routes include:
  - Adding H₂ to a low-valent metal (oxidative addition).
  - Adding a proton to a metal–alkyl or metalate.
  - Transferring hydride from a donor.
  - Reducing under H₂.
  - The best route depends on the metal, ligands and oxidation state.
- Hydrides can insert into coordinated CO or alkenes, transfer `H⁻`, release H₂ or protonate a ligand.
  - Catalytic hydrogenation often uses metal hydrides in its cycle.
  - Electron counting alone does not prove the steps in a mechanism.
- In ionic counting, terminal `H⁻` is an X-type ligand. It raises the formal metal oxidation state by one and donates 2e.
- In covalent counting, it is a 1e X ligand. Both methods give the same total electron count when used consistently.

### Spectrum-recognition example and limits

| Signal pattern | Likely assignment cue | Check / caveat |
|---|---|---|
| Weak IR band near `1900 cm⁻¹` plus a metal-bound H `¹H NMR` resonance | Compatible with a classical `M–H` stretch and hydrido ligand; local source gives a broad `M–H` range of about `1500–2200 cm⁻¹`. | Overlap and weak intensity are common. The band alone does not tell terminal from bridging; use structure, isotope substitution, coupling or diffraction evidence. |
| Broad `¹H` feature from `0` to about `−10 ppm`, an `H–H` stretch around `2300–2900 cm⁻¹`, and `J(HD)≈20–34 Hz` after H/D substitution | Supports a coordinated, intact `η²-H₂` ligand rather than a classical M–H. | These are source-reported ranges, not universal limits; ligand/metal and temperature affect the signal. A broad peak alone is insufficient. |

- **Shift sign:**
  - On the usual `δ` scale, negative ppm is upfield of the chosen reference, often TMS.
  - It is not a negative oxidation state or proof of `H⁻`.
  - Metal-hydride shifts span broad, metal-dependent regions and can overlap. State reference, solvent and temperature when interpreting a reported shift.
- **Example:** `δH=−6 ppm` alone cannot tell `M–H` from `η²-H₂`.
  - A `2600 cm⁻¹` H–H band and `J(HD)=28 Hz` together support `η²-H₂`.
  - A separate `1900 cm⁻¹` M–H band supports a classical hydride.
  - This still does not tell whether the hydride is terminal or `μ₂`-bridging.

### Carbonyl hydrides and hydride anions

- **`HCo(CO)₄`:** ionic counting gives `H⁻`, Co(I) `d⁸` and four neutral CO ligands.
  - Electron count: `8 + 2 + 8 = 18e`.
  - It is a volatile, reactive hydride carbonyl. It can lose CO and take part in hydroformylation under controlled catalytic conditions.
- **`[HFe(CO)₄]⁻`:** Fe(0) `d⁸` + `H⁻` (2e) + four CO ligands (8e) = 18e.
  - It has the same electron count as neutral `HCo(CO)₄`.
- Common complex hydride anions include `[BH₄]⁻`, `[AlH₄]⁻` and `[FeH(CO)₄]⁻`.
  - Balance charge and oxidation state explicitly.
  - “Hydride anion” can mean free `H⁻` or H bonded within a complex anion.

### Coverage check

- Hydride classification, preparation, bonding and applications: classification table and reactions above.
- Transition-metal M–H compounds, carbonyl hydrides and hydrido anions: dedicated sections above.
- Borane/carborane classification, nomenclature, Wade counting, preparation, structure and bonding: preceding sections and counting recipe.

- **References:** e-PG Pathshala P11 Inorganic III, modules 17–23;
- [borane](../../raw_data/01_inorganic_chemistry/specialized_topics/Borane.md), [carborane](../../raw_data/01_inorganic_chemistry/specialized_topics/Carborane.md), [Wade rules](../../raw_data/01_inorganic_chemistry/specialized_topics/Polyhedral_skeletal_electron_pair_theory.md);
- [chapter outline](../../inorganic_outline/09_inorganic_hydrides.md).

- **Previous-paper practice:** the indexed 26018 paper asks for an example of a saline hydride (Q26) and the meaning of a terminal hydride ligand (Q67).
- Use these to rehearse class identification and M–H notation; the post code differs from the current syllabus, and marked choices are not authenticated.
- See the [question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md).
