# Solutions and solids — physical chemistry reference

Coverage: syllabus 1(c)(i)–(ii). Equations use equilibrium quantities and absolute temperature unless stated otherwise. These are study references, not an assertion that every local source has been reviewed.

Local background sources for further study (not reviewed in full in this pass): [LibreTexts, Solutions I](../../raw_data/03_physical_chemistry/lt_physical_libretexts/25_24_Solutions_I_-_Volatile_Solutes.md), [Solutions II](../../raw_data/03_physical_chemistry/lt_physical_libretexts/26_25_Solutions_II_-_Nonvolatile_Solutes.md), [Solids](../../raw_data/03_physical_chemistry/lt_physical_libretexts/32_31_Solids_and_Surface_Chemistry.md), [DeVoe, phase diagrams](../../raw_data/03_physical_chemistry/lt_devoe_thermo/14_13_The_Phase_Rule_and_Phase_Diagrams.md), [Bragg's law](../../raw_data/03_physical_chemistry/specialized_topics/Bragg's_law.md), [Miller index](../../raw_data/03_physical_chemistry/specialized_topics/Miller_index.md).

## Ideal liquid mixtures and vapour–liquid equilibrium

For a liquid component i obeying Raoult's law, `p_i = x_i p_i*`, where `p_i*` is pure-component vapour pressure at the same T. For a binary mixture, `P = x_A p_A* + (1−x_A)p_B*`; equilibrium vapour composition is `y_i = p_i/P`. If `p_A* > p_B*` and both occur in the mixture, the vapour is richer in A than the liquid. Ideal solutions satisfy the law throughout composition, have `ΔH_mix = 0` and `ΔV_mix = 0`, but have positive entropy of mixing.

The liquid chemical potential is `μ_i = μ_i*(l) + RT ln x_i`; vapour and liquid chemical potentials are equal at equilibrium. Henry's law instead describes an infinitely dilute solute: `p_i = K_H x_i` for a specified convention. Solvent approaches Raoult behaviour as its mole fraction approaches 1, whereas solute may approach Henry behaviour as its mole fraction approaches 0.

At fixed temperature, the P–x–y diagram has a liquid bubble-pressure curve and a vapour dew-pressure curve; between them two phases coexist. At fixed pressure the corresponding T–x–y curves delimit the boiling range. A tie line at a specified T and P connects equilibrium phase compositions, not the overall composition. If liquid and vapour amounts are `n_L` and `n_V`, with compositions `x` and `y` and overall composition `z`, material balance gives `n_L/n_V = (y−z)/(z−x)`. This is the lever rule, applicable on a consistent mole basis.

## Deviations, distillation, and partial miscibility

Positive deviations mean observed partial pressures exceed Raoult predictions, often when unlike interactions are less favourable. A sufficiently large positive deviation produces a pressure maximum and a minimum-boiling azeotrope; sufficiently negative deviation produces a pressure minimum and a maximum-boiling azeotrope. At an azeotrope the equilibrium vapour and liquid compositions coincide, so ordinary fractional distillation at that pressure cannot separate beyond that composition. Azeotropic composition can change with pressure. Simple distillation enriches the distillate in the more volatile component; repeated equilibrium stages in fractional distillation sharpen separation.

![Vapour pressure curves showing positive and negative Raoult-law deviations](images/ncert_raoult_deviations.png)

Figure: NCERT Chemistry Part I, [Solutions](../../raw_data/03_physical_chemistry/ncert_12_part1/lech101.pdf), PDF page 14, Fig. 1.6; extracted as a page crop with PyMuPDF. Dashed lines show the ideal reference curves.

Partially miscible liquids give a two-liquid region with compositions given by endpoints of a tie line. At the upper critical solution temperature (UCST), miscibility becomes complete above the consolute temperature in the relevant range; for a lower CST, complete miscibility is attained below it. Some mixtures exhibit both. An impurity preferentially soluble in one component commonly decreases mutual solubility; an impurity soluble in both can increase it. The effect depends on the specific interactions and cannot be assigned universally.

## Nernst distribution and extraction

At fixed temperature, a dilute solute with the same molecular form in two immiscible phases has distribution ratio `K_D = c_org/c_aq` at equilibrium. Association, dissociation, ionisation, complexation or concentration dependence invalidates the simple constant-concentration ratio; use an experimentally defined distribution ratio including all species instead. For volume `V_aq` extracted once with `V_org`, the fraction remaining in the aqueous phase is `V_aq/(V_aq + K_D V_org)`. For n identical fresh extractions each of volume v, it is `[V_aq/(V_aq + K_D v)]^n`. Example: K_D = 4, 100 mL aqueous phase, two 25 mL fresh portions: fraction remaining = `(100/200)^2 = 0.25`; a single 50 mL portion leaves `100/300 = 0.333`.

## Crystals, planes, and diffraction

A lattice is a periodic array of points; a crystal structure is a lattice plus its basis. The seven crystal systems are triclinic, monoclinic, orthorhombic, tetragonal, trigonal, hexagonal and cubic. Their allowed distinct lattice types total 14 Bravais lattices. Symmetry elements include identity, rotation axis, reflection plane, inversion centre and rotation–inversion axis. Constancy of interfacial angles applies to corresponding faces of a given crystalline substance under the same conditions; rational indices express crystal-face intercept ratios in small rational multiples of lattice parameters.

Find Miller indices by writing intercepts in lattice units, taking their reciprocals and reducing to the smallest integers. A parallel axis has infinite intercept and index 0; a negative intercept receives a bar. Example intercepts `a, 2b, ∞c` give reciprocals `(1, 1/2, 0)` and plane `(210)`. For a cubic lattice, `d_hkl = a/√(h²+k²+l²)`; this shortcut is not general for noncubic crystals.

Bragg's condition `nλ = 2d sin θ` follows by setting the path difference between rays reflected by neighbouring planes equal to an integer wavelength. θ is the angle between incident beam and planes, whereas diffractometer angle is commonly `2θ`. With `λ = 0.154 nm`, `θ = 30°`, n = 1, `d = 0.154 nm`.

| Structure | Coordination | Description |
|---|---:|---|
| NaCl / KCl | 6:6 | Interpenetrating fcc sublattices; each ion has octahedral neighbours; 4 formula units per conventional cell. |
| CsCl | 8:8 | One species at corners and the other at body centre, giving 1 formula unit per conventional cubic cell; the chemical structure is not a one-species bcc Bravais lattice. |

Schottky defects are paired cation and anion vacancies preserving charge neutrality and reduce density. A Frenkel defect moves an ion from a normal site to an interstitial site, creating a vacancy–interstitial pair and ideally preserving density. Nonstoichiometric defects can involve variable oxidation states and vacancies; defects influence conductivity, colour and mechanical properties.
