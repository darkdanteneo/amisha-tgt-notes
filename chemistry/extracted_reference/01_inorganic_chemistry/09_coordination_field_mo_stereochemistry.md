# Coordination chemistry: worked fields, molecular orbitals and isomers

This expands [coordination and organometallic basics](03_coordination_and_organometallic.md). The qualitative MO descriptions concern idealized symmetry, and orbital energies change with metal, ligand and distortion. Source page numbers below refer to PDF pages.

## Crystal-field calculations from first principles

An octahedron places ligands along ±x, ±y, ±z. The `dz²` and `dx²−y²` orbitals point toward ligands and have greater electrostatic repulsion than `dxy`, `dxz`, `dyz`, which point between axes. Conservation of the weighted barycenter gives `3(−0.4Δo) + 2(+0.6Δo) = 0`. CFSE relative to the unsplit field is `−0.4 nt2g Δo + 0.6 neg Δo`; the number of paired electrons must be considered separately when comparing states. [e-PG module 2, PDF pp. 3–8](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/02_M-02._Crystal_Field_Theory-II.pdf>).

| Octahedral d count | High-spin occupancy | CFSE in Δo | Low-spin occupancy, where distinct | CFSE in Δo |
|---|---|---:|---|---:|
| d¹ | t2g¹ | −0.4 | — | — |
| d² | t2g² | −0.8 | — | — |
| d³ | t2g³ | −1.2 | — | — |
| d⁴ | t2g³ eg¹ | −0.6 | t2g⁴ | −1.6 |
| d⁵ | t2g³ eg² | 0 | t2g⁵ | −2.0 |
| d⁶ | t2g⁴ eg² | −0.4 | t2g⁶ | −2.4 |
| d⁷ | t2g⁵ eg² | −0.8 | t2g⁶ eg¹ | −1.8 |
| d⁸ | t2g⁶ eg² | −1.2 | — | — |
| d⁹ | t2g⁶ eg³ | −0.6 | — | — |
| d¹⁰ | t2g⁶ eg⁴ | 0 | — | — |

For d⁴, the high-spin state has no paired d electrons and the low-spin state has one. A simple comparison gives `E(LS) − E(HS) = P − Δo`; the low-spin state wins when Δo exceeds the effective pairing cost P. For d⁶, high spin has one pair and low spin three: `E(LS) − E(HS) = 2P − 2Δo` in this simple model. Real pairing energies and covalency require more detailed treatment. Taking Δo = 20,000 cm⁻¹, a low-spin d⁶ CFSE is −48,000 cm⁻¹ relative to the barycenter **before** adding pairing costs; this is not the total formation energy of the complex.

In ideal Td fields, four ligands approach between axes, and e is lower than t2: `E(e)=−0.6Δt`, `E(t2)=+0.4Δt`. The simple point-charge approximation predicts Δt ≈ 4Δo/9 for comparable metal–ligand systems, not an exact conversion for arbitrary different complexes. For tetrahedral high-spin d⁷, e⁴t2³ gives `4(−0.6) + 3(+0.4) = −1.2Δt` and three unpaired electrons. [e-PG module 3, PDF pp. 3–7](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/03_M-03._Crystal_Field_Theory-III.pdf>).

Crystal-field stabilization contributes to trends in lattice enthalpy, hydration and radii across 3d ions, but size, nuclear charge, solvation structure, covalent bonding and spin state also influence them. Compare experimental data with an appropriate hypothetical baseline; the absolute enthalpy is not just CFSE. A Jahn–Teller active octahedral d⁹ ion has an unevenly occupied eg set. Axial elongation decreases repulsion of orbitals with z character relative to the undistorted case, and the final splitting depends on the distortion. Not every distortion is uniquely explained by Jahn–Teller coupling.

## σ-only MO construction

1. Fix geometry and choose one ligand donor orbital on each ligand, directed toward the metal.
2. Form symmetry-adapted ligand combinations (SALCs). They interact with metal orbitals of the same symmetry and suitable energy; mismatch in symmetry gives no direct interaction.
3. Each significant two-orbital interaction gives a bonding and an antibonding combination. Fill molecular orbitals with the **total valence electrons**, not merely the metal d count.
4. Then add ligand π donor/acceptor effects if present. Orbital diagrams are qualitative; exact energy order is not universal.

### Octahedral ML6 (Oh)

The six σ-donor SALCs transform as `a1g + eg + t1u` (1+2+3 = 6). Metal s is a1g, metal p is t1u, and the metal d set divides into eg and t2g. Consequently, ligand a1g, t1u and eg combinations can mix with the corresponding metal s, p and eg orbitals. The metal t2g set has no matching ligand **σ** SALC and is approximately nonbonding in the σ-only picture. The metal-rich eg* orbitals point at ligands and are antibonding. Thus the splitting of metal-rich t2g and eg* resembles the CFT separation Δo, though the models have different physical assumptions. [e-PG module 5, PDF pp. 6–10](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/05_M-05._Molecular_Orbital_Theory.pdf>).

For an octahedral d⁶ complex of six two-electron σ donors, first fill the ligand–metal bonding combinations with 12 electrons, then place the six metal d-derived electrons in the metal-rich levels. A sufficiently strong field gives t2g⁶ eg*⁰ and no unpaired electron; a weaker field gives t2g⁴ eg*² and four unpaired. Treat these as electron-counting models, not proof that every MO is located entirely on one atom.

### π effects and spectrochemical trends

Ligand π-donor orbitals of appropriate t2g symmetry can mix with metal t2g. Filled donor orbitals often push the metal-rich t2g level upward, tending to reduce Δo; halides are typical π donors. Empty ligand π* acceptor orbitals can receive electron density from metal t2g and tend to lower the occupied metal-rich t2g level, increasing Δo; CO is a strong π acceptor. These are common qualitative trends rather than exact predictions independent of oxidation state or geometry. Metal-to-CO back-donation fills a C–O antibonding orbital, weakening C–O and often lowering ν(CO); compare like complexes and account for terminal versus bridging CO. [e-PG module 6, π bonding sections](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/06_M-06._Molecular_Orbital_Theory-II.pdf>).

### Tetrahedral ML4 (Td) and square planar ML4 (D4h)

In Td, the four σ donor SALCs are `a1 + t2`. Metal s has a1 symmetry, metal p has t2 symmetry, and metal d orbitals split into e and t2. The e set has no ligand σ partner and is approximately nonbonding in a σ-only model; metal-rich t2* is antibonding. This accounts for the lower e / higher t2 pattern without confusing the ligand SALC `t2` with a single atomic p or d orbital. [e-PG module 8, PDF pp. 5–8](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/08_M-08._Molecular_Orbital_Theory(Tetrahedral_Complexes).pdf>).

For ideal square planar D4h, four ligand σ combinations transform as `a1g + b1g + eu`. Metal s and dz² have a1g symmetry, dx²−y² has b1g symmetry, and px/py have eu symmetry. Strong in-plane overlap often places metal-rich dx²−y² antibonding highest. dxy, dxz and dyz have no matching σ SALC of these four in-plane donors, although π interactions and other orbitals alter the detailed order. A d⁸ square-planar complex such as [Ni(CN)4]²− can have the highest dx²−y² orbital empty and be diamagnetic; tetrahedral [NiCl4]²− has two unpaired electrons. Geometry depends on the entire ligand/metal environment. [e-PG module 7, PDF pp. 5–11](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/07_M-07._Molecular_Orbital_Theory(Square-Planar_Complexes).pdf>).

## Worked structures and stereochemistry

| Entity | Charge/geometry | Distinct possibilities |
|---|---|---|
| [Pt(NH3)2Cl2] | Pt(II), square planar | cis: Cl adjacent; trans: Cl opposite. They are constitutional formula equals but distinct geometric arrangements. |
| [Co(NH3)4Cl2]+ | Co(III), octahedral | cis and trans, depending on the angle between Co–Cl bonds. |
| [Co(NH3)3Cl3] | Co(III), octahedral | fac: three identical ligands on one face (all mutually cis); mer: on a meridian with one trans pair. |
| [Co(en)3]3+ | Co(III), octahedral | Δ and Λ non-superposable mirror images. |
| [Co(en)2Cl2]+ | Co(III), octahedral | cis has Δ/Λ optical pair; trans is achiral in idealized geometry. |
| Tetrahedral [MABCD] | four different monodentates | Mirror-image forms can be chiral; tetrahedral [MA2B2] has no cis/trans pair. |

In [Co(en)2Cl2]Cl, en is neutral and the two coordinated chlorides have total −2; because the complex cation is +1, Co is +3. Its name is dichloridobis(ethane-1,2-diamine)cobalt(III) chloride. The final chloride is outside the bracket and is a counterion. A pair such as `[Co(NH3)5Br]SO4` and `[Co(NH3)5SO4]Br` illustrates ionization isomerism; `[Co(NH3)5(NO2)]2+` and its O-bound nitrito counterpart illustrate linkage isomerism. Complex-ion charge and mode of attachment should be specified to avoid confusing these categories.

Source: Landskron's local [coordination structures and isomers, sections 5.1–5.6](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/06_5_Coordination_Chemistry_I_-_Structures_and_Isomers.md>) and [bonding, section 7.1](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/08_7_Coordination_Chemistry_III_-_Bonding.md>).

**Remaining work:** full labeled, source-verified energy diagrams for specific π-donor/acceptor square-planar and tetrahedral examples; quantitative covalency and thermodynamic correction terms; exhaustive isomer counting with less symmetric polydentate ligands.
