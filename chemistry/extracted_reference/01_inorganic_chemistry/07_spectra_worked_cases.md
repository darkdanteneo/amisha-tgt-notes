# Worked electronic-spectra and term-symbol cases

This supplements [atomic terms and spectra](05_atomic_terms_and_electronic_spectra.md). References use PDF page numbers; the e-PG modules are useful but include transcription and conceptual mistakes, identified below rather than silently reproduced.

## Orbital and spin addition

For two distinct orbital angular momenta l1 and l2, allowed total L values run from `|l1−l2|` to `l1+l2` in integer steps. Two electron spins can combine to S = 1 (triplet) or S = 0 (singlet). For equivalent electrons, Pauli exclusion eliminates some combinations, so simply taking the Cartesian product of all L and S values overcounts. Each allowed `²S+1L` term has `(2S+1)(2L+1)` ML/MS microstates before spin–orbit splitting; its J levels together contain the same total number.

For example two distinguishable p electrons formally allow L = 0, 1, 2 and S = 0, 1, but for **equivalent** p² electrons only ¹S, ³P and ¹D remain. Fill the six spin orbitals (ml = −1, 0, +1 and ms = ±½) two at a time. There are 15 unique choices. The ¹D term accounts for ML = −2 to +2 at MS = 0 (5 states); ³P for ML = −1, 0, +1 and MS = −1, 0, +1 (9); ¹S for ML = MS = 0 (1). Sum 15. A closed p6 shell has ML = MS = 0 and therefore ¹S0.

The equivalent-electron d² terms ³F, ³P, ¹G, ¹D, ¹S account for 21 + 9 + 9 + 5 + 1 = 45 states. From ³F, S = 1 and L = 3; possible J values are 2, 3, 4, containing 5 + 7 + 9 = 21 states. Hund's third rule selects J = 2 for the free-ion d² ground level, whereas the same ³F term in a more-than-half-full d⁸ configuration has J = 4 as the free-ion lowest level, assuming ordinary LS ordering applies.

In an octahedral field, total free-ion orbital terms decompose into cubic representations. In addition to S through G listed in the main file, H → E + 2T1 + T2 (2+6+3 = 11) and I → A1 + A2 + E + T1 + 2T2 (1+1+2+3+6 = 13). Add g where inversion parity of a d-electron configuration applies. Decomposition is a symmetry statement and does not specify the energy ordering of the components.

## Octahedral configurations and useful ground terms

The table assumes an idealized octahedral field and the usual weak-field ground terms. Strong-field terms are included for d4–d7 where spin changes. Distortions, strong spin–orbit coupling and unusual ligands can complicate the labels.

| d count | Weak-field electron distribution; unpaired | Weak-field ground term | Strong-field distribution; unpaired / ground term |
|---|---|---|---|
| d¹ | t2g¹; 1 | ²T2g | same spin count |
| d² | t2g²; 2 | ³T1g(F) | same spin count |
| d³ | t2g³; 3 | ⁴A2g(F) | same spin count |
| d⁴ | t2g³eg¹; 4 | ⁵Eg | t2g⁴; 2 / ³T1g |
| d⁵ | t2g³eg²; 5 | ⁶A1g | t2g⁵; 1 / ²T2g |
| d⁶ | t2g⁴eg²; 4 | ⁵T2g | t2g⁶; 0 / ¹A1g |
| d⁷ | t2g⁵eg²; 3 | ⁴T1g(F) | t2g⁶eg¹; 1 / ²Eg |
| d⁸ | t2g⁶eg²; 2 | ³A2g(F) | same spin count in octahedral geometry |
| d⁹ | t2g⁶eg³; 1 | ²Eg | same spin count |

Example: [Mn(H2O)6]2+ is high-spin d5. Its ⁶A1g ground state has no excited sextet within the d5 configuration, so d–d transitions are spin-forbidden as well as Laporte-forbidden in ideal Oh symmetry. That explains weak bands and a pale color without asserting zero absorption. The e-PG treatment gives this example on [module 16, PDF pp. 5–6](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/16_M-16._Electronic_spectra_of_coordination_complexes_-_VIII.pdf>).

For [Cr(H2O)6]3+, chromium(III) is d³. The simple first spin-allowed transition is ⁴A2g(F) → ⁴T2g(F), often approximated as Δo. For [Ni(H2O)6]2+, Ni(II) is d⁸; ideal Oh has ³A2g(F) ground state and normally three spin-allowed d–d excitations to ³T2g(F), ³T1g(F), and ³T1g(P). Real bands may overlap, mix with charge transfer, or split by distortion; a visual count of peaks need not equal the theoretical number of transitions. For octahedral Cu(II), d⁹ gives the ²Eg → ²T2g parent transition; Jahn–Teller distortion can broaden or split its envelope.

For a tetrahedral complex, orbital ordering changes and inversion symmetry is absent. Correspondences based on a reversed sign of splitting and electron–hole analogy are useful, but do not copy an octahedral diagram with g subscripts into Td. Tetrahedral d–d transitions are often stronger because Laporte's centrosymmetric restriction does not apply, though the spin rule still matters.

## A practical Tanabe–Sugano reading

For [V(H2O)6]3+, V3+ is d². The module's worked spectrum gives bands at 17,800 and 25,700 cm−1; their ratio is `25,700/17,800 = 1.444`. Locate this ratio on a **d² octahedral** transition-ratio plot or try the d² TS diagram iteratively: choose `x = Δo/B`, read the two dimensionless transition ordinates `y1 = ν̃1/B`, `y2 = ν̃2/B`, and adjust x until `y2/y1 ≈ 1.444`. Then calculate `B = 17,800/y1 cm−1`, `Δo = xB`. If a diagram read yields x and y1 only approximately, report correspondingly limited precision. A third transition may be hidden by an intense charge-transfer band.

The module's printed running text contains conflicting labels: it correctly refers elsewhere to d² ³T1g(F) as the ground state, but calls it ³T2g(F) on p. 6, and incorrectly maps ³P to A2g on p. 5. Also p. 5 lists Cr(II) and Cu(II) as d¹ examples, though they are d⁴ and d⁹ respectively. Do not copy those statements. The band values and ratio come from [e-PG module 15, PDF pp. 5–8](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/15_M-15._Electronic_spectra_of_coordination_complexes_-_VII.pdf>); verify exact band assignments against the plotted diagram and more reliable sources before using them to calculate fitted parameters. [Landskron's electronic-spectra chapter](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/09_8_Coordination_Chemistry_IV_-_Electronic_Spectra.md>) provides an independent local conceptual comparison.

For free-ion and complex values `Bfree = 1000 cm−1` and `Bcomplex = 800 cm−1`, the illustrative nephelauxetic ratio is β = 0.80. These numbers illustrate the calculation and are not experimental values for a particular ion. Racah B and C both parameterize electron–electron repulsion; two bands do not always uniquely determine Δ, B and C. Use additional transitions or explicitly assume the C/B ratio.

**Remaining gaps:** a measured d¹–d⁹ Oh/Td transition table, verified diagrams for each configuration, and an independent numerical fit including C are still needed. Figures in the source PDF may contain labels embedded as images that text extraction misses.
