# 11. Atomic spectroscopy and electronic spectra

**Final exam notes:** atomic term symbols and microstates lead into ligand-field splitting, selection rules, correlation diagrams, Orgel/Tanabe–Sugano interpretation and Racah parameters.

## Angular momentum and term symbols

- **Single-electron angular momenta:**
  - `l = 0, 1, 2, 3` denotes s, p, d, f.
  - Orbital projections: `m_l = −l, …, +l`.
  - Spin projections: `m_s = ±½`.
- **LS (Russell–Saunders) coupling:** add the individual orbital angular momenta to get total `L`.
  - Add the electron spins to get total `S`.
  - Allowed total angular momenta: `J = |L−S|, |L−S|+1, …, L+S`.
- **Term symbol:** `$^{2S+1}L_J$`.
  - Orbital labels `S, P, D, F, G, H, I` represent `L = 0, 1, 2, 3, 4, 5, 6`.
  - The leading multiplicity is `2S+1`.
  - In the multiplicity, `S` means total spin; it is distinct from the orbital term letter `S`.
- **Spin–orbit coupling:** the interaction between spin and orbital motion splits a term into levels with different `J`.
  - A level with specified `J` has `2J+1` magnetic substates.

- **Closed subshell:** paired projections give total `L=0`, `S=0` and term `¹S₀`.
- **Microstate counts:**
  - A d subshell has `5` spatial orbitals × `2` spins = `10` spin orbitals.
  - For dⁿ, count microstates with `C(10,n) = 10!/[n!(10−n)!]`.
  - Thus d² has `45`, d³ has `120` and d⁸ has `45` microstates.
  - A p subshell has six spin orbitals; p² has `C(6,2) = 15` microstates.
- **Hole analogy:**
  - A configuration with `n` holes has the same allowed `L,S` terms as the corresponding n-electron configuration.
  - Energy ordering can differ, including spin–orbit `J` order.

### Worked term counting

- For p², antisymmetry permits `³P`, `¹D` and `¹S`.
- **State-count rule:** each term has `(2S+1)(2L+1)` states.
  - `³P`: `3×3 = 9`.
  - `¹D`: `1×5 = 5`.
  - `¹S`: `1×1 = 1`.
  - Total: `15`, the number of independent p² microstates.
- The `³P` term splits into levels with `J=0, 1, 2`.
  - The `J=0`, `J=1` and `J=2` levels have `1`, `3` and `5` states, in that order.
- **Hund's rules for a free-ion ground term:** favor maximum `S`, then maximum `L` among terms with the same `S`.
  - Less than half-filled shell: lowest `J=|L−S|`.
  - More than half-filled shell: lowest `J=L+S`.
  - Thus p² has free-ion ground level `³P₀`; the p⁴ hole counterpart has ground level `³P₂` in the simple LS scheme.
  - These ordering rules apply to the specified atomic situation, not every ligand-field ground state.

- **Spin–orbit spacing for p²:** within a single LS term, `E(J) = (A/2)[J(J+1) − L(L+1) − S(S+1)]`.
  - For `³P` (`L=S=1`): `E0=−2A`, `E1=−A`, `E2=+A`.
  - Adjacent spacings follow Landé's interval rule: `E(J)−E(J−1)=AJ`.
  - If `A=40 cm⁻¹`, the illustrative levels are −80, −40 and +40 cm⁻¹, with gaps of 40 and 80 cm⁻¹.
  - This is a model example, not an assigned atomic measurement.
  - For the more-than-half-filled p⁴ shell, the sign/order convention reverses.

#### d² term derivation from microstates

- Choose 2 of the 10 d spin-orbitals. Sum their individual `m_l` and `m_s` values.
- Read the determinant count for each total projection. `±k` means equal counts at `+k` and `−k`.

| `|M_L|` | 0 | 1 | 2 | 3 | 4 |
|---:|---:|---:|---:|---:|---:|
| `M_S=+1` | 2 | 2 | 1 | 1 | 0 |
| `M_S=0` | 5 | 4 | 3 | 2 | 1 |

- In the `M_S=+1` row, one state for each `M_L=−3…+3` gives `³F`; the extra states at `−1, 0, +1` give `³P`.
- **For the `M_S=0` row:**
  - Subtract triplet states: `³F` contributes once across `−3…+3`, and `³P` once across `−1…+1`.
  - Residual counts give `¹G` across `−4…+4` and `¹D` across `−2…+2`.
  - The final `M_L=0` state gives `¹S`.
- **d² result:**
  - Allowed terms: `³F, ³P, ¹G, ¹D, ¹S`.
  - Degeneracies: `21+9+9+5+1=45`, matching `C(10,2)=45`.
  - Hund's rules give the free-ion ground level `³F₂` for d².
  - For the corresponding d⁸ hole case, `³F₄` is the lowest J level in the LS approximation.

- **Dimension audit when deriving terms:** the d² count is not just the number of terms.
  - Include spin multiplicity and orbital degeneracy: `³F=3×7=21`, `³P=3×3=9`, `¹G=1×9=9`, `¹D=1×5=5`, `¹S=1×1=1`; total `45`.
  - In a field, the cubic-component dimensions must also sum to `2L+1` for each orbital term (see the S–I table below).
  - This catches lost or duplicated states.

## From free ions to ligand fields

- In a cubic field, free-ion orbital terms reduce to cubic symmetry components.
- The complete S–I decomposition and dimension checks appear below; add the appropriate `g` parity label for an octahedral d-electron configuration, but not for `T_d`.

- For a simple octahedral d¹ ion, `t2g¹` gives ground `²T2g` and excited `eg¹` gives `²Eg`; the spin-allowed transition is approximately Δo in the simplest model.
- A tetrahedral d¹ field has the reversed one-electron order, e lower than t2.
- Hole analogies connect some dⁿ and d¹⁰⁻ⁿ cases, but geometry and signs must be treated correctly.
- For d² through d⁸, electron repulsion produces multiple terms; one-electron CFSE alone cannot predict all band energies.

- **Selection rules:**
  - Spin selection favors `ΔS = 0`.
  - Laporte selection forbids g→g electric-dipole transitions in an ideal centrosymmetric complex.
  - Vibrations and distortions can relax the Laporte rule. Octahedral d–d bands are often weak rather than necessarily absent.
  - Tetrahedral complexes lack an inversion center and often show more intense d–d bands.
  - Charge-transfer transitions are often much stronger and do not obey the same simple d–d interpretation.
- Absorbed energy and frequency are related by `ΔE = hν = hc/λ`; in wavenumbers, `ν̃(cm−1) = 10^7/λ(nm)`.

## Orgel and Tanabe–Sugano diagrams

![Simplified Orgel-type correlation for a free-ion D term](images/p11_orgel_d_term.svg)

- Correlation diagrams connect free-ion terms to crystal-field terms of the same symmetry as field strength changes.
- Avoid crossing states of the same symmetry when interaction is allowed; interpret each plot for its stated geometry and d count.
- Orgel diagrams give a qualitative picture. They are mainly for high-spin, weak-field cases and show spin-allowed transitions.
- They do not reliably furnish spin-forbidden states or the full high-spin/low-spin crossover.

- Tanabe–Sugano (TS) diagrams plot energy divided by Racah `B` against `Δ/B`.
  - Each chart is for a specific d-electron count and geometry.
  - A chart can show competing spin states.
- The worked d² example below shows the full ratio → `Δ/B` → `B` → `Δo` read.
- Racah B and C quantify interelectronic repulsion; the nephelauxetic ratio `β = Bcomplex/Bfree ion` is often below 1 and is an empirical comparison, not a direct percentage covalent character.

- A high-spin/low-spin crossover can occur when the two states have similar energies.
- For octahedral 3d `d⁴–d⁷`, `Δo` competes with pairing energy `P`; temperature, pressure, light, magnetic field, ligand substitution and crystal packing can shift spin-state populations.
- Tetrahedral 3d complexes usually remain high spin because `Δt` is small.
- A regular octahedral d⁸ ion has no ordinary HS/LS pair; reported Ni(II) d⁸ cases involve distortion or distinct geometries.

![Gradual, abrupt-with-hysteresis and two-step spin-transition curves](images/p11_spin_transition_curves.png)

*Source: e-PG Pathshala P07 module 32, PDF p. 6. The vertical axis is high-spin fraction `γHS`; the horizontal axis is temperature. The three curves are schematic.*

- `γHS = [Fe]HS / ([Fe]HS + [Fe]LS)`; if 3 of 10 metal centres are HS, `γHS = 0.30`.
- **Spin-transition curves:**
  - Gradual: transition spans a broad temperature range.
  - Abrupt: cooperative switching; hysteresis may occur.
  - Two-step: coupled centres may switch at different temperatures.
- **Worked d⁶ pair:** Fe²⁺ is d⁶.
  - Weak-field `[FeF₆]⁴⁻`: `t2g⁴eg²`, `⁵T2g`, `S=2` (4 unpaired).
  - Strong-field `[Fe(CN)₆]⁴⁻`: `t2g⁶`, `¹A1g`, `S=0` (0 unpaired).
  - Near crossover, both populations can coexist; magnetic susceptibility changes with temperature.
- In `[Fe(phen)₂(NCS)₂]`, the local source reports a sharp magnetic-moment drop near 175 K as the high-spin population falls. HS→LS contraction shortens metal–ligand bonds; magnetism and visible absorption also change.

## Local sources

- Landskron, [electronic spectra and microstates](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/09_8_Coordination_Chemistry_IV_-_Electronic_Spectra.md>), beginning with sections 8.1 and following.
- e-PG Pathshala, [Electronic spectra of coordination complexes I](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/09_M-09._Electronic_spectra_of_coordination_complexes-I.pdf>) and related modules II–X in the same folder.
- Configuration-specific source charts: P14 Orgel comparison (PDF p. 10), P15 octahedral d¹–d³ examples and worked d² read (pp. 5–9), P16 octahedral d⁴–d⁹ charts (pp. 4–10), P18 tetrahedral correlation guidance (pp. 8–9), and P32 spin crossover (pp. 3–6); all are in the linked e-PG folder above.
- The source modules include configuration-specific correlation and Tanabe–Sugano charts. Read energy values from the correct d-count and geometry chart; different diagrams use defined ratios/axes and are not interchangeable.

## Octahedral configurations and useful ground terms

- Assume an ideal octahedral field. The table shows weak-field ground terms and d⁴–d⁷ strong-field terms where spin changes.
- Distortion, strong spin–orbit coupling and unusual ligands can alter the labels.

| d count | Weak-field electron distribution; unpaired | Weak-field ground term | Strong-field distribution; unpaired / ground term |
|---|---|---|---|
| d¹ | t2g¹; 1 | ²T2g | t2g¹; 1 / ²T2g |
| d² | t2g²; 2 | ³T1g(F) | t2g²; 2 / ³T1g(F) |
| d³ | t2g³; 3 | ⁴A2g(F) | t2g³; 3 / ⁴A2g(F) |
| d⁴ | t2g³eg¹; 4 | ⁵Eg | t2g⁴; 2 / ³T1g(H) |
| d⁵ | t2g³eg²; 5 | ⁶A1g | t2g⁵; 1 / ²T2g |
| d⁶ | t2g⁴eg²; 4 | ⁵T2g | t2g⁶; 0 / ¹A1g |
| d⁷ | t2g⁵eg²; 3 | ⁴T1g(F) | t2g⁶eg¹; 1 / ²Eg |
| d⁸ | t2g⁶eg²; 2 | ³A2g(F) | t2g⁶eg²; 2 / ³A2g(F) |
| d⁹ | t2g⁶eg³; 1 | ²Eg | t2g⁶eg³; 1 / ²Eg |

- Example: [Mn(H2O)6]2+ is high-spin d5.
- Its ⁶A1g ground state has no excited sextet within the d5 configuration, so d–d transitions are spin-forbidden as well as Laporte-forbidden in ideal Oh symmetry.
- That explains weak bands and a pale color without asserting zero absorption.
- The e-PG treatment gives this example on [module 16, PDF pp. 5–6](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/16_M-16._Electronic_spectra_of_coordination_complexes_-_VIII.pdf>).

- For [Cr(H2O)6]3+, chromium(III) is d³.
- The simple first spin-allowed transition is ⁴A2g(F) → ⁴T2g(F), often approximated as Δo.
- For `[Ni(H₂O)₆]²⁺`, Ni(II) is d⁸; ideal Oₕ has `³A2g(F)` ground state and normally three spin-allowed d–d excitations to `³T2g(F)`, `³T1g(F)` and `³T1g(P)`.
- Real bands may overlap, mix with charge transfer or split by distortion; a visual peak count need not equal the theoretical number of transitions.
- For octahedral Cu(II), d⁹ gives the parent transition `²Eg → ²T2g`; Jahn–Teller distortion can broaden or split its envelope.

- For a tetrahedral complex, orbital ordering changes and inversion symmetry is absent.
- Correspondences based on a reversed sign of splitting and electron–hole analogy are useful, but do not copy an octahedral diagram with g subscripts into Td.
- Tetrahedral d–d transitions are often stronger because Laporte's centrosymmetric restriction does not apply, though the spin rule still matters.

![Source Tanabe–Sugano and absorption-spectrum example for octahedral d¹](images/p07_spectra15-05.png)

*e-PG Pathshala P07 module 15, PDF p. 5. For d¹, the simple Oh assignment is `²T2g → ²Eg`; the ideal one-electron gap estimates Δo. Real band envelopes can broaden or split under distortion, so count assignments from the term diagram rather than raw maxima alone.*

### Octahedral excited-state charts: d³ and d⁸

![Source octahedral d³ Tanabe–Sugano chart and Cr³⁺ absorption example](images/p11_tanabe_sugano_d3.png)

*e-PG Pathshala P07 module 15, PDF p. 9. The chart axes are `E/B` versus `Δo/B`; its free-ion ground is `⁴F`, and the octahedral ground state is `⁴A2g(F)`. The first quartet excitation, `⁴T2g(F)`, is separated by about Δo. The source chart omits `g` on its plotted state labels; restore it for ideal Oh states.*

![Source octahedral d⁸ Tanabe–Sugano chart and Ni²⁺ absorption example](images/p11_tanabe_sugano_d8.png)

*e-PG Pathshala P07 module 16, PDF p. 9. The axes are `E/B` versus `Δo/B`; the ground state is `³A2g(F)`, followed by triplet states `³T2g(F)`, `³T1g(F)` and `³T1g(P)`. The source image also shows the `A2g`–`T2g` gap as Δo; real bands can overlap or distort.*

### More octahedral charts from the source set

![Source Tanabe–Sugano chart and absorption example for octahedral d⁴](images/p11_tanabe_sugano_d4.png)

*e-PG Pathshala P07 module 16, PDF p. 4. The `E/B` versus `Δo/B` plot marks the weak-/strong-field boundary; high-spin d⁴ has `⁵Eg` ground state and its first spin-allowed band is approximately `⁵Eg → ⁵T2g`. The chart becomes low spin at stronger field. The source's separate prose gives a wavelength and wavenumber that do not agree numerically; use the plotted trend, not that mismatched pair as a calibration.*

![Source Tanabe–Sugano chart and spin-state comparison for octahedral d⁶](images/p11_tanabe_sugano_d6.png)

*e-PG Pathshala P07 module 16, PDF p. 7. The source compares high-spin `⁵T2g` and low-spin `¹A1g` limits and plots an Fe²⁺ absorption example. Read only the weak-field side for a high-spin aqua ion; strong-field d⁶ assignments belong on the other side. The plotted state labels omit `g`, restored here for ideal Oₕ symmetry.*

![Source Tanabe–Sugano chart and Co²⁺ spectrum for octahedral d⁷](images/p11_tanabe_sugano_d7.png)

*e-PG Pathshala P07 module 16, PDF p. 8. In weak-field Oₕ d⁷, the ground state is `⁴T1g(F)` and spin-allowed bands lead to `⁴T2g(F)`, `⁴A2g(F)` and `⁴T1g(P)`. The adjacent source prose mistakenly calls `⁴T2g(F)` the ground state; follow the plotted ground branch and corrected assignment above. The chart axes are `E/B` and `Δo/B`.*

![Source one-transition chart and Cu²⁺ spectrum for octahedral d⁹](images/p11_tanabe_sugano_d9.png)

*e-PG Pathshala P07 module 16, PDF p. 10. The one-hole d⁹ parent transition is `²Eg → ²T2g`; its gap estimates `Δo` in the ideal octahedral model, with no independent Racah-parameter fit from this one transition. Cu²⁺ Jahn–Teller distortion can split or broaden the observed band.*

- These are octahedral charts. Use their labels, axes and geometry only for Oₕ; they do not supply calibrated Tᵈ `Δt/B` curves.

### Weak-field tetrahedral ground terms and chart mapping

- For the Tᵈ dⁿ weak-field ground term, use the high-spin Oₕ d¹⁰⁻ⁿ ground term and drop g/u parity labels.
- Use the correlation diagrams for excited states.

| Tᵈ count | High-spin filling (`e` lower); unpaired | Weak-field Tᵈ ground term | Corresponding Oₕ case |
|---:|---|---|---|
| d¹ | e¹; 1 | ²E | d⁹: ²Eᵍ |
| d² | e²; 2 | ³A₂(F) | d⁸: ³A₂g(F) |
| d³ | e²t₂¹; 3 | ⁴T₁(F) | d⁷: ⁴T₁g(F) |
| d⁴ | e²t₂²; 4 | ⁵T₂ | d⁶: ⁵T₂g |
| d⁵ | e²t₂³; 5 | ⁶A₁ | d⁵: ⁶A₁g |
| d⁶ | e³t₂³; 4 | ⁵E | d⁴: ⁵Eᵍ |
| d⁷ | e⁴t₂³; 3 | ⁴A₂(F) | d³: ⁴A₂g(F) |
| d⁸ | e⁴t₂⁴; 2 | ³T₁(F) | d²: ³T₁g(F) |
| d⁹ | e⁴t₂⁵; 1 | ²T₂ | d¹: ²T₂g |

- For Tᵈ `dⁿ`, e-PG module 18 recommends the corresponding Oₕ `d¹⁰⁻ⁿ` correlation diagram as a qualitative state map (e.g. Tᵈ d³ ↔ Oₕ d⁷); translate geometry labels and omit `g/u`.
- This does **not** make the Oₕ `Δo/B` axis a Tᵈ `Δt/B` axis.
- The local sources do not provide complete, quantitative Tᵈ TS charts for d¹–d⁹.
- [eGyanKosh, Unit 14, Table 14.6](https://egyankosh.ac.in/bitstream/123456789/104604/1/Unit-14.pdf).

### Tetrahedral correlation example and chart limit

![Source Orgel chart comparing d³/d⁸ octahedral and tetrahedral cases](images/p11_orgel_d3_d8_oh_td.png)

*e-PG Pathshala P07 module 14, PDF p. 10. This qualitative Orgel plot labels energy versus `Dq`; the right-hand field-strength side includes d³/d⁸ Tᵈ cases, while the left includes d³/d⁸ Oₕ cases. It omits full spin/parity notation and is not a quantitative Tanabe–Sugano chart.*

- **Tᵈ d³ example:** ground term `⁴T1(F)`; use the Oₕ d⁷ correlation as a qualitative transition-pattern guide, as module 18 p. 9 directs. The Tᵈ ground-state mapping is also in the table above.
- Use an Oₕ chart quantitatively only for an Oₕ complex. The supplied local pages have representative Tᵈ Orgel/correlation guidance, but no stand-alone, calibrated Tᵈ TS chart; do not invent one or fit Tᵈ bands on an unconverted Oₕ axis.

## A practical Tanabe–Sugano reading

![Source d² Tanabe–Sugano diagram and band spectrum](images/p07_spectra15-06.png)

*e-PG Pathshala P07 module 15, PDF p. 6. Read it with the corrected d² state labels in these notes; some neighboring source-page prose contains term-label errors.*

![Source d⁵ Tanabe–Sugano diagram and spin-state comparison](images/p07_spectra16-06.png)

*e-PG Pathshala P07 module 16, PDF p. 6. The chart shows high-/low-spin d⁵ states and transitions; use it as the configuration-specific example.*

- For `[V(H₂O)₆]³⁺`, V³⁺ is d²; observed spin-allowed bands are `ν̃₁ = 17,800` and `ν̃₂ = 25,700 cm⁻¹`, while a third near `38,000 cm⁻¹` is outside the plot and usually obscured by charge transfer.
- Read the **d² octahedral** ratio plot and TS chart:

1. `ν̃₂/ν̃₁ = 25,700/17,800 = 1.444`.
2. From the ratio plot, `Δo/B ≈ 31` (approximate graphical interpolation).
3. At that x-value, the TS chart gives `E₁/B ≈ 29`; hence `B ≈ 17,800/29 = 614 cm⁻¹` (source rounds to about `610 cm⁻¹`).
4. `Δo ≈ 31 × 614 = 19,000 cm⁻¹` (about `2.36 eV`).

- The chart read is approximate; report only about two significant figures.
- **Source check — P15:** p. 6 prose mislabels the d² ground as `³T2g(F)` (correct: `³T1g(F)`); p. 5 also mislabels the `³P` component and lists d⁴ Cr²⁺/d⁹ Cu²⁺ as d¹ examples.
- P16 p. 8 calls `⁴T2g(F)` the d⁷ ground, but the plotted ground branch and term correlation give `⁴T1g(F)`.
- P16 p. 5 also pairs 14,100 cm⁻¹ with 680 nm; those values are inconsistent (`680 nm ≈ 14,700 cm⁻¹`).
- Use the corrected state labels and explicit equation `ν̃(cm⁻¹)=10⁷/λ(nm)` when converting.
- Cross-check the worked bands against:
  - [e-PG module 15, PDF pp. 5–9](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/15_M-15._Electronic_spectra_of_coordination_complexes_-_VII.pdf>).
  - [e-PG module 16, PDF pp. 4–10](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/16_M-16._Electronic_spectra_of_coordination_complexes_-_VIII.pdf>).
  - [Landskron's electronic-spectra chapter](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/09_8_Coordination_Chemistry_IV_-_Electronic_Spectra.md>).

- For free-ion and complex values `Bfree = 1000 cm−1` and `Bcomplex = 800 cm−1`, the illustrative nephelauxetic ratio is β = 0.80.
- These numbers illustrate the calculation and are not experimental values for a particular ion.
- Racah B and C parameterize electron–electron repulsion; two bands do not always uniquely determine Δ, B and C.
- Use additional transitions or explicitly assume the C/B ratio.

![Source d2 band-ratio plot for estimating Δo/B](images/p07_spectra15-08.png)

*e-PG Pathshala, P07 module 15, PDF p. 8. Use the plot only with the worked d² example and the stated transition assignments; retain the source's approximate graphical precision.*


## Cubic-field splitting of free-ion orbital terms

- The following are orbital-symmetry reductions for cubic fields.
- For octahedral complexes, attach parity (`g`/`u`) according to the electronic configuration; tetrahedral complexes have no inversion centre and omit parity.
- A term's dimension is conserved.

| Free-ion orbital term | Oh reduction (without parity suffix) | Dimension check |
|---|---|---:|
| S (L=0) | A1 | 1 |
| P (L=1) | T1 | 3 |
| D (L=2) | E + T2 | 2+3=5 |
| F (L=3) | A2 + T1 + T2 | 1+3+3=7 |
| G (L=4) | A1 + E + T1 + T2 | 1+2+3+3=9 |
| H (L=5) | E + 2T1 + T2 | 2+6+3=11 |
| I (L=6) | A1 + A2 + E + T1 + 2T2 | 1+1+2+3+6=13 |

- In Td, the same cubic orbital irreducible representations occur but there are no g/u labels.
- Reduction gives allowed symmetry components, not their energy order; an actual correlation/energy diagram is needed to identify the lowest component for a given configuration and field.

### Free-ion to cubic-field ground-state crosswalk, d¹–d⁹

- The orbital term gives the set of cubic components; Hund/spin filling and geometry-specific energy correlations select the ground component.
- The component set is shared by Oₕ and Tᵈ, but the lowest component can differ.
- This is a label/filling check, not a substitute for full excited-state curves.

| dⁿ | Free-ion ground term | Cubic components of its orbital term | Weak-field Oₕ ground | Weak-field Tᵈ ground |
|---:|---|---|---|---|
| d¹ | ²D | E + T₂ | ²T₂g | ²E |
| d² | ³F | A₂ + T₁ + T₂ | ³T₁g(F) | ³A₂(F) |
| d³ | ⁴F | A₂ + T₁ + T₂ | ⁴A₂g(F) | ⁴T₁(F) |
| d⁴ | ⁵D | E + T₂ | ⁵Eᵍ | ⁵T₂ |
| d⁵ | ⁶S | A₁ | ⁶A₁g | ⁶A₁ |
| d⁶ | ⁵D | E + T₂ | ⁵T₂g | ⁵E |
| d⁷ | ⁴F | A₂ + T₁ + T₂ | ⁴T₁g(F) | ⁴A₂(F) |
| d⁸ | ³F | A₂ + T₁ + T₂ | ³A₂g(F) | ³T₁(F) |
| d⁹ | ²D | E + T₂ | ²Eᵍ | ²T₂ |

- The corresponding Oₕ weak/high-spin and strong-field electron fillings are tabulated above; tetrahedral high-spin fillings are tabulated below.
- Tetrahedral 3d fields are usually too small to stabilize low spin, but configuration-specific correlation charts are still needed for excited terms and band assignments.

## Weak-field, strong-field and spin-state map

- For an octahedral field, `t2g` is lower and `eg` higher.
- Weak field favors maximum spin; strong field favors additional pairing when `Δo` exceeds the pairing cost.
- Tetrahedral ordering reverses (`e` lower, `t2` higher), and `Δt` is usually too small to produce low-spin 3d complexes.

- The preceding octahedral table consolidates d¹–d⁹ occupancies, unpaired-electron counts and weak-/strong-field ground terms.
- In `T_d`, fill lower `e` before higher `t₂`; because `Δ_t` is usually small, 3d complexes are generally high spin.
- Examples: d³ = `e²t₂¹` (3 unpaired), d⁵ = `e²t₂³` (5), and d⁸ = `e⁴t₂⁴` (2).
- Tetrahedral fields lack inversion symmetry, so d–d bands are often more intense; the spin rule still applies.


### Two transition examples

- Octahedral d1: free-ion ²D splits to ²T2g (lower) + ²Eg (upper) in the simple field model; one spin-allowed absorption is approximately `Δo`. Td d1 reverses the one-electron order, e lower then t2.
- Octahedral d9 is one hole in a d shell and has analogous one-electron orbital splitting, but electron–electron interactions and distortion matter.
  - Its uneven eg occupancy leads to common Jahn–Teller elongation.
  - d¹ and d⁹ are useful edge cases; d²–d⁸ contain multiple interacting terms and require full correlation/Tanabe–Sugano charts.

## Selection rules and spectra calculations

- Spin selection: electric-dipole transitions usually require `ΔS=0`; spin-forbidden bands are weak, not mathematically impossible when spin–orbit mixing occurs.
- Laporte selection: in a centrosymmetric complex, `g↔g` and `u↔u` are forbidden; octahedral d–d transitions are therefore weak. Vibrational coupling/distortion relaxes the rule. Td has no inversion center, so d–d bands are often more intense. Charge-transfer bands are generally stronger.
- Energy conversion: `ΔE=hν=hc/λ`; `ν̃(cm−1)=10^7/λ(nm)`. For a band at 500 nm, `ν̃=20,000 cm−1`; `1 cm−1 = 1.23984×10−4 eV` approximately.
- **Worked d¹ field estimate:** a single broad band at 500 nm gives `ν̃ = 10^7/500 = 20,000 cm⁻¹` and `ΔE ≈ 2.48 eV`.
  - For an ideal octahedral d¹ ion, `²T2g → ²Eg` is the one-electron `t2g → eg` transition, so this first band estimates `Δo ≈ 20,000 cm⁻¹`.
  - Real spectra can include vibronic structure, distortion and charge transfer, so treat the estimate as a model assignment, not an automatic peak label.
- Racah B and C quantify interelectronic repulsion in a free ion/complex. The nephelauxetic ratio `β=Bcomplex/Bfree-ion`; typically β<1 when the electron cloud expands/delocalizes through metal–ligand covalency. Lower B alone is not a unique numerical covalency measure.
- The worked d² example uses band ratios to find `Δo/B`.
  - The `E/B` value then gives `B`, and therefore `Δo`.
  - Finding both `B` and `C` needs enough independent spectral data and a stated model.
  - One transition is not enough.
- **How C enters a d² free-ion term fit:** in the simple Racah model, `E(³F)=A−8B`, `E(³P)=A+7B`, and `E(¹D)=A−3B+2C`.
  - Hence `B=[E(³P)−E(³F)]/15` and `C={E(¹D)−E(³F)−5B}/2`.
  - Example: fitted term separations of 12,000 and 10,400 cm⁻¹ give `B=800 cm⁻¹` and `C=3,200 cm⁻¹` (`C/B=4`).
  - These are illustrative free-ion data; for complex spectra, model/remove field splitting and term mixing before using these differences.
  - See [MIT's Wulfsberg Racah-parameter notes](https://web.mit.edu/5.03/www/readings/tanabe_sugano/racah_notes.pdf).
- Orgel charts are qualitative weak-field/high-spin correlation guides, usually showing spin-allowed transitions. They do not replace TS charts for strong-field/low-spin states or quantitative B/C extraction.

### Coverage check

- Atomic energy levels; L/S/J coupling, p2 spin–orbit, Hund rules, hole formulation, closed shell, d2 term and microstate count: opening sections and worked derivation.
- S–I term splitting, d¹–d⁹ weak/strong fields and Oₕ/Tᵈ ground terms: tables above.
  - Source Tanabe–Sugano/absorption examples now cover all Oₕ counts d¹–d⁹.
  - Tᵈ has a qualitative d³/d⁸ Orgel comparison and d³ correlation mapping, but no quantitative Tᵈ TS chart set in the checked local sources.
  - Spin crossover and selection rules are included.
- Orgel/TS diagram reading, d² B and Δo calculation, and Racah B/C/β: worked examples above.

- **References:** e-PG Pathshala P07 Inorganic II, modules 14–18 and 32 (electronic spectra and spin crossover);
- e-PG Pathshala Analyt P06 (atomic spectroscopy);
- Landskron, coordination chemistry IV (electronic spectra);
- [outline](../../inorganic_outline/11_atomic_electronic_spectroscopy.md).
- Source TS examples and axes are identified by d count and geometry; summary tables give electron filling and symmetry decomposition, not fitted spectral energies.
- Complete calibrated Tᵈ TS charts are not present in the checked local source pages.

- **Previous-paper practice:** the indexed 26018 paper includes light-atom L–S coupling (Q17), Mössbauer isomer shift (Q10), zero-field splitting (Q51), visible absorption/crystal-field shift (Q37), and spin crossover (Q53).
- The extracted index flags Q10 for isotope/reference/sign-convention review; check its stem in the original PDF before using it as an answer-key item.
- See the [question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md).
