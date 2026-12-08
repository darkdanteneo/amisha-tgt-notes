# Organometallic structures, hydrides and borane electron counting

This expands syllabus items vii and ix and the [earlier practical/hydride reference](04_practical_hydrides_and_reagents.md). These models explain structures and electron counts; classifications can overlap and a formal oxidation state is a bookkeeping convention.

## Classes of metal–carbon interaction

Organometallic compounds contain a metal–carbon bond. Highly polar or predominantly ionic descriptions are useful for some s-block compounds; simple σ-bond descriptions suit many metal alkyls; metal–alkene and metal–arene interactions involve π systems; electron-deficient aggregates can require multicenter descriptions. These are limiting descriptions, not mutually exclusive bins. Hapticity ηⁿ specifies the number of *contiguous atoms* of a ligand coordinated to the metal, whereas denticity counts donor atoms binding the metal in a ligand; do not confuse η with κ notation.

### Methyllithium

The empirical formula is CH3Li. It is strongly polarized toward carbon and behaves as a methyl nucleophile/base, but describing it as separate, unassociated Li+ and CH3− ions conceals its aggregation. A common structural motif is the tetramer `(CH3Li)4`, with Li and C atoms alternating around an approximately cubic Li4C4 core and methyl carbons interacting with several Li centers. Solvent, donor ligands and concentration influence aggregation; the tetramer is not a universal monomeric molecular formula for all solutions. Direct preparation from a methyl halide and lithium is represented overall by `CH3X + 2 Li → CH3Li + LiX`; actual aggregate formation, solvent coordination and retained lithium salts depend on preparation. [Local methyllithium reference, preparation and structure](../../raw_data/01_inorganic_chemistry/specialized_topics/Methyllithium.md).

### Zeise's salt and alkene bonding

Zeise's salt is `K[PtCl3(η²-C2H4)]·H2O`: the complex ion has a nearly square-planar Pt environment, three chloride ligands and ethene bound side-on through both carbon atoms. Ethene is a neutral L-type two-electron donor in ionic electron counting. Formal Pt oxidation state: `x + 3(−1) + 0 = −1`, so x = +2 and Pt(II) is d⁸. Electron count: `d⁸ + 3×2e(Cl−) + 2e(ethene) = 16e`. A 16-electron count is common for stable square-planar d⁸ complexes, so failure to reach 18 is not automatically instability.

The Dewar–Chatt–Duncanson picture has alkene π donation into a suitable empty metal orbital and metal dπ back-donation into alkene π*. The latter generally weakens and lengthens the C=C bond and makes the carbons more pyramidal, although measured changes depend on the complex. The metal–alkene linkage has both donor and back-donor components. The local source describes synthesis from tetrachloridoplatinate(II) and ethene with a suitable catalyst and the structure: [Zeise's salt, preparation and structure sections](<../../raw_data/01_inorganic_chemistry/specialized_topics/Zeise's_salt.md>).

### Ferrocene

Ferrocene is `Fe(η⁵-C5H5)2`. Each cyclopentadienyl ligand binds through five contiguous ring carbons; the rings sandwich the Fe center. In the ionic model each Cp is C5H5−, so Fe is formally +2, d⁶. Each Cp− is a 6-electron donor: `d⁶ + 6 + 6 = 18e`. This consistent count and observed diamagnetism support the low-spin description, but electron-count rules do not prove the whole bonding model. Both staggered D5d and eclipsed D5h limiting conformations are relevant; solid phase and temperature affect the observed conformation. One preparation is summarized as reaction of an alkali cyclopentadienide with FeCl2; a simplified stoichiometry is `2 NaC5H5 + FeCl2 → Fe(C5H5)2 + 2 NaCl`. See [ferrocene, structure/bonding and synthesis sections](../../raw_data/01_inorganic_chemistry/specialized_topics/Ferrocene.md).

## Transition-metal hydrides

A terminal hydride can be represented as M–H; a bridging hydride uses μ-H for an H associated with two or more metal centers. In the ionic electron-counting model H− is an X-type 2-electron donor to a single metal and raises the metal's formal oxidation state by one. A bridging hydride's electron allocation depends on the counting convention and bridge topology, so apply one method consistently rather than assigning two electrons to each metal indiscriminately.

Metal carbonyl hydrides combine H and CO ligands. Example `HCo(CO)4`: ionic counting assigns H− and neutral CO, giving Co(I), d⁸; add 2 electrons from H− and 4×2 from CO for 18 electrons. `[HFe(CO)4]−` is isoelectronic: Fe oxidation state 0 because −1 from H accounts for the anion charge; d⁸ + 2 + 8 = 18 electrons. A hydride complex can carry negative charge without implying that all metal–H bonds are purely ionic. Ligand substitution, protonation/deprotonation, migration and metal/ligand redox can all change reactivity; electron count alone does not establish a mechanism.

## Borane nomenclature and bonding

Names such as diborane(6), pentaborane(9), pentaborane(11), hexaborane(10) and decaborane(14) show the number of B atoms in the prefix and the total number of H atoms in parentheses. The parentheses count **all** H, including bridge H; they do not count skeletal electron pairs. Prefixes closo, nido and arachno describe idealized cage families; μ indicates a bridge. [e-PG module 19, PDF pp. 4–8](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/19_M-19._Nomenclature_and_classification_of_higher_boranes.pdf>).

Diborane B2H6 has 12 valence electrons in total: 8 in four normal terminal B–H 2-center 2-electron bonds and 4 in two B–H–B 3-center 2-electron bridges. Its hydrogen bridges are not ordinary two-electron bonds to each of two B atoms. A qualitative orbital model treats each bridge as a bonding MO delocalized over B–H–B. The image below was extracted from [e-PG bonding in higher boranes, PDF p. 4](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/21_M-21._Bonding_in_higher_boranes.pdf>); it labels terminal and bridge B–H distances and the 3D arrangement.

![Diborane geometry and approximate bond distances](images/p11_m21_borane_bond_p04_3.png)

## Wade–Mingos skeletal electron-pair counting

For a typical borane or carborane with one terminal H on each skeletal B/C vertex, a convenient accounting is: each BH contributes 2 skeletal electrons, each CH contributes 3, each additional H contributes 1, and negative charge adds electrons (positive charge subtracts). This comes from counting total valence electrons and assigning two to each terminal exo bond; additional H includes bridging H or other H beyond one per vertex. Substituted cages and metal vertices need adjusted fragment accounting. Divide skeletal electrons by two and compare with n, the number of B plus C vertices.

| Example | Skeletal electron calculation | Pairs and n | Classification / parent cage |
|---|---|---|---|
| `[B7H7]²−` | `7×2 + 2 = 16` | 8; n=7 | closo: n+1; 7-vertex pentagonal bipyramid |
| `B6H10` | `6×2 + 4 = 16` | 8; n=6 | nido: n+2; derived from a 7-vertex closo polyhedron with one vertex omitted |
| `B5H11` | `5×2 + 6 = 16` | 8; n=5 | arachno: n+3; derived from a 7-vertex parent with two vertices omitted |
| `B5H9` | `5×2 + 4 = 14` | 7; n=5 | nido: n+2; related to a 6-vertex closo parent |
| `C2B10H12` | `2×3 + 10×2 = 26` | 13; n=12 | closo: n+1; 12-vertex icosahedral cage |
| `C2B4H8` | `2×3 + 4×2 + 2 = 16` | 8; n=6 | nido: n+2; 7-vertex parent less one vertex |

See [e-PG module 20, PDF pp. 9–10](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/20_M-20._STYX_rules_and_structure_of_higher_boranes.pdf>) and [module 23, PDF pp. 7–8](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/23_M-23._Structure_and_bonding_of_carboranes.pdf>). Module 20 p. 10 says the arachno parent has n+3 vertices; its own figure and arithmetic show **n+2** when two vertices are missing. Here n is the number of remaining skeletal vertices, and the rules refer to electron pairs n+3. The distinction is critical.

Carborane locants identify carbon-vertex positions. For icosahedral C2B10H12, 1,2-, 1,7- and 1,12- are commonly called ortho-, meta- and para-carborane; these describe cage positions rather than substitution positions on a benzene ring. A route to the 1,2 isomer uses decaborane, a Lewis-base adduct and acetylene; thermal isomerization can yield other isomers. The source details the route and conditions on [e-PG module 22, PDF pp. 4–6](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/22_M-22._Carboranes_and_general_routes_for_their_preparation.pdf>).

STYX is a localized bookkeeping model for borane bonding: s counts B–H–B 3c–2e bridges, t counts B–B–B 3c–2e bonds, y counts normal 2c–2e B–B bonds, and x counts terminal BH2 groups in the model. Electron-density delocalization means such a localized representation is not the only possible bonding description. The summary of e-PG module 20 p. 11 misprints y as a 3-center B–B bond; compare the definitions in [module 21, PDF p. 5](<../../raw_data/01_inorganic_chemistry/epgp/P11_Inorganic_III/21_M-21._Bonding_in_higher_boranes.pdf>), where y is correctly a 2-center 2-electron B–B bond.

**Remaining work:** systematic transition-metal hydride synthesis and spectroscopic identification, detailed bridging-hydride electron counting for polynuclear examples, additional substituted/metallaborane cluster counts, and independently verified schemes for higher-borane syntheses.
