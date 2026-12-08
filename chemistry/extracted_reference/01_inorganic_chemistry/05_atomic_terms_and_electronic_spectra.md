# Atomic terms and electronic spectra of coordination compounds

Syllabus item xi. This is a conceptual and calculation reference: use actual correlation and Tanabe–Sugano plots for detailed d¹–d⁹ assignments rather than inferring a whole spectrum from one electron promotion.

## Angular momentum and term symbols

For an electron `l = 0, 1, 2, 3` denotes s, p, d, f. The orbital projections are `ml = −l, …, +l`, and spin projections are `ms = ±½`. In LS (Russell–Saunders) coupling individual orbital angular momenta combine to L and electron spins to S; total `J = |L−S|, |L−S|+1, …, L+S`. A term is written `²S+1 L_J`, where orbital labels `S, P, D, F, G, H, I` stand for L = 0, 1, 2, 3, 4, 5, 6. The leading multiplicity is 2S+1; S in the multiplicity is total spin, not the orbital letter S. Spin–orbit coupling splits a term into levels with different J, with 2J+1 magnetic substates for a specified J.

A full subshell has paired projections, total L = 0 and S = 0, so its term is ¹S0. For a d subshell there are 5 spatial orbitals × 2 spins = 10 spin orbitals; the number of dⁿ microstates is `C(10,n) = 10!/[n!(10−n)!]`. Thus d² has 45, d³ has 120 and d⁸ has 45. A p subshell has six spin orbitals; p² has `C(6,2) = 15`. A configuration with n holes has the same allowed L,S terms as the corresponding n-electron configuration, but their energy ordering, including spin–orbit J order, can differ.

### Worked term counting

For p², antisymmetry permits ³P, ¹D and ¹S. Their numbers of states are `(2S+1)(2L+1)`: 3×3 = 9; 1×5 = 5; 1×1 = 1. Sum = 15, the number of independent microstates. The triplet ³P splits into J = 0, 1, 2 with 1, 3 and 5 states. Hund's rules for a free-ion ground term favor maximum S, then maximum L among terms of the same S. For a shell less than half full, the lowest J = |L−S|; more than half full, the lowest J = L+S. Thus p² free-ion ground level is ³P0; its p⁴ hole counterpart has ground level ³P2 in the simple LS scheme. These ordering rules refer to the specified atomic situation, not every ligand-field ground state.

For d² the allowed terms are ³F, ³P, ¹G, ¹D and ¹S. Their degeneracies are 21, 9, 9, 5 and 1, summing to 45. Hund's rules give ³F as the ground term and J = 2, 3, 4, with ³F2 lowest for a less-than-half-filled free ion. This counting confirms completeness but does not itself derive all the term energies. One explicit derivation is to tabulate all allowed pairs of (ml,ms), accumulate their ML and MS sums, then subtract the pattern of states belonging to each term until all 45 microstates are assigned.

## From free ions to ligand fields

In an octahedral field, orbital degeneracy of free-ion terms is reduced. Ignoring parity labels where convenient: S → A1; P → T1; D → E + T2; F → A2 + T1 + T2; G → A1 + E + T1 + T2. Their dimensions add to 1, 3, 5, 7 and 9 respectively. For d-electron configurations in centrosymmetric octahedral complexes attach appropriate g labels, e.g. a D term gives Eg + T2g; the detailed energies and terms of electronic configurations also depend on electron repulsion and ligand field. The labels here are orbital representations, not one-electron orbital populations.

For a simple octahedral d¹ ion, the ground configuration t2g¹ gives ²T2g and the excited eg¹ gives ²Eg; the spin-allowed transition is approximately Δo in the simplest model. A tetrahedral d¹ field has the reversed one-electron order, e lower than t2. Hole analogies connect some dⁿ and d¹⁰⁻ⁿ cases, but geometry and signs must be treated correctly. For d² through d⁸, electron repulsion produces multiple terms; one-electron CFSE alone cannot predict all band energies.

Spin selection favors `ΔS = 0`; Laporte selection forbids g→g electric-dipole transitions in an ideal centrosymmetric complex. Vibrations and distortions can relax the latter, so octahedral d–d bands are often weak rather than necessarily absent. Tetrahedral complexes lack an inversion center and often show more intense d–d bands. Charge-transfer transitions are often much stronger and do not obey the same simple d–d interpretation. Absorbed frequency is related to energy by `ΔE = hν = hc/λ`; in wavenumbers, `ν̃(cm−1) = 10^7/λ(nm)`.

## Orgel and Tanabe–Sugano diagrams

Correlation diagrams connect free-ion terms to crystal-field terms of the same symmetry as field strength changes. Avoid crossing states of the same symmetry when interaction is allowed; plots are interpreted in the appropriate geometry and d count. Orgel diagrams are qualitative, chiefly for high-spin weak-field cases, and emphasize spin-allowed transitions. They do not reliably furnish spin-forbidden states or the full high-spin/low-spin crossover.

Tanabe–Sugano (TS) diagrams plot energies normalized by Racah B against `Δ/B`; unlike a qualitative Orgel plot, each diagram includes relevant spin multiplicities and can depict a change of ground state. For a d² or d⁸ case one can form a ratio of observed spin-allowed band wavenumbers, locate a matching point on the correct TS diagram, read Δ/B and the plotted transition energy E/B, then compute `B = ν̃observed/(E/B)` and `Δ = (Δ/B)B`. If C/B is assumed or the diagram fixes it, that assumption must be stated; there is not enough information to extract an independent C from every pair of bands. The nephelauxetic ratio `β = Bcomplex/Bfree ion` is often below 1 and indicates reduced interelectronic repulsion in the complex, commonly associated with electron delocalization/covalency. It is an empirical comparison, not a direct percentage covalent character.

High-spin/low-spin crossover becomes possible when competing states are close in energy; temperature, pressure, ligand field and lattice cooperativity can change their relative populations. A thermally induced crossover is a change in equilibrium populations, and hysteresis is possible but not guaranteed.

## Local sources and open work

- Landskron, [electronic spectra and microstates](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/09_8_Coordination_Chemistry_IV_-_Electronic_Spectra.md>), beginning with sections 8.1 and following.
- e-PG Pathshala, [Electronic spectra of coordination complexes I](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/09_M-09._Electronic_spectra_of_coordination_complexes-I.pdf>) and related modules II–X in the same folder.
- **Gaps:** detailed H/I decomposition, fully worked d¹–d⁹ Oh/Td correlation diagrams, individual numerical Racah B/C derivations, and examples read from verified TS charts remain to be developed. The existing source extracts and PDF pages should be consulted for figures rather than presenting an unchecked figure as a calibrated diagram.
