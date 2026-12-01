# 11. Atomic spectroscopy and electronic spectra

**Focus:** terms/microstates, ligand-field splitting, selection rules, Orgel/Tanabe–Sugano diagrams, Racah parameters.

## Angular momentum and term symbols

- **Single-electron angular momenta:**
  - $l=0,1,2,3\leftrightarrow s,p,d,f$; $m_l=-l,\ldots,+l$; $m_s=\pm\tfrac12$.
- **LS coupling:** combine orbital momenta → $L$, spins → $S$; $J=|L-S|,|L-S|+1,\ldots,L+S$.
- **Term:** $^{2S+1}L_J$; orbital $L=0,1,2,3,4,5,6\leftrightarrow S,P,D,F,G,H,I$. Multiplicity $2S+1$ uses total spin $S$, distinct from orbital letter S.
- **Spin–orbit coupling:** splits term into different $J$ levels; each level has $2J+1$ magnetic substates.

- **Closed subshell:** paired projections → $L=S=0$, term `¹S₀`.
- **Microstate counts:**
  - d subshell: $5\times2=10$ spin orbitals; dⁿ microstates $=\binom{10}{n}=\frac{10!}{n!(10-n)!}$. d²: 45; d³: 120; d⁸: 45.
  - p subshell: 6 spin orbitals; p²: $\binom62=15$.
- **Hole analogy:** n holes and n electrons have same allowed $L,S$ terms; energy / spin–orbit $J$ ordering can differ.

### Worked term counting

- p² antisymmetric terms: `³P`, `¹D`, `¹S`.
- Term-state count $(2S+1)(2L+1)$: `³P` 3×3=9; `¹D` 1×5=5; `¹S` 1×1=1; total 15 p² microstates.
- `³P`: $J=0,1,2$ → 1, 3, 5 states respectively.
- **Hund's free-ion ground rules:** maximise $S$, then $L$ among equal-$S$ terms.
  - Less than half-filled shell: lowest `J=|L−S|`.
  - More than half-filled shell: lowest `J=L+S`.
  - p² ground `³P₀`; p⁴ hole counterpart `³P₂` (simple LS). Atomic rules do not apply to every ligand-field ground state.

- **p² spin–orbit spacing:** single LS term $E(J)=\frac A2[J(J+1)-L(L+1)-S(S+1)]$.
  - For `³P` (`L=S=1`): `E0=−2A`, `E1=−A`, `E2=+A`.
  - Landé interval rule: $E(J)-E(J-1)=AJ$.
  - Illustrative $A=40\ \mathrm{cm^{-1}}$: levels −80, −40, +40 cm⁻¹; gaps 40, 80 cm⁻¹. Model, not assigned measurement; p⁴ (> half-filled) reverses sign/order convention.

#### d² term derivation from microstates

- Choose 2 of 10 d spin orbitals; sum $m_l,m_s$. Table gives determinant counts for each total projection; `±k` = equal counts at +k and −k.

| `|M_L|` | 0 | 1 | 2 | 3 | 4 |
|---:|---:|---:|---:|---:|---:|
| `M_S=+1` | 2 | 2 | 1 | 1 | 0 |
| `M_S=0` | 5 | 4 | 3 | 2 | 1 |

- `M_S=+1`: one state per `M_L=−3…+3` → `³F`; extras at −1, 0, +1 → `³P`.
- `M_S=0`: subtract triplets (`³F`: −3…+3; `³P`: −1…+1) → `¹G` (−4…+4), `¹D` (−2…+2), final `M_L=0` → `¹S`.
- **d² result:**
  - Allowed terms: `³F, ³P, ¹G, ¹D, ¹S`.
  - Degeneracies: `21+9+9+5+1=45`, matching `C(10,2)=45`.
  - Hund's rules give the free-ion ground level `³F₂` for d².
  - For the corresponding d⁸ hole case, `³F₄` is the lowest J level in the LS approximation.

- **Dimension check:** `³F=3×7=21`, `³P=3×3=9`, `¹G=1×9=9`, `¹D=1×5=5`, `¹S=1×1=1`; total 45. Cubic-component dimensions must sum to $2L+1$ per orbital term; catches missing/duplicate states.

## From free ions to ligand fields

- Cubic field: free-ion orbital terms → cubic symmetry components (S–I table below); add appropriate octahedral d-electron `g` parity, not for `T_d`.

- Simple octahedral d¹: ground `t2g¹ ²T2g` → excited `eg¹ ²Eg`, spin-allowed gap ≈ Δo. Tetrahedral d¹: reversed order, e below t2.
- Hole analogy connects some dⁿ / d¹⁰⁻ⁿ cases; check geometry and signs. d²–d⁸ electron repulsion gives multiple terms; one-electron CFSE cannot predict all band energies.

- **Selection rules:**
  - Spin: $\Delta S=0$ favoured. Laporte: g→g electric-dipole transition forbidden in ideal centrosymmetric complex.
  - Vibrations/distortion relax Laporte → octahedral d–d bands often weak, not necessarily absent. Tetrahedral lacks inversion → d–d often stronger. Charge-transfer bands often much stronger; different interpretation.
- $\Delta E=h\nu=hc/\lambda$; $\tilde\nu(\mathrm{cm^{-1}})=10^7/\lambda(\mathrm{nm})$.

## Orgel and Tanabe–Sugano diagrams

![Simplified Orgel-type correlation for a free-ion D term](images/p11_orgel_d_term.svg)

- Correlation diagrams: free-ion → same-symmetry crystal-field terms as field changes; avoid crossing same-symmetry states where interaction allowed. Use stated geometry/d count.
- Orgel: qualitative, mainly weak-field/high-spin, spin-allowed transitions; does not reliably show spin-forbidden states or full HS/LS crossover.

- Tanabe–Sugano (TS): $E/B$ vs $\Delta/B$; chart specific to d count and geometry; can show competing spin states. Worked d²: band ratio → $\Delta/B$ → $B$ → $\Delta_o$.
- Racah B/C: interelectronic repulsion; nephelauxetic ratio $\beta=B_{\rm complex}/B_{\rm free\ ion}$ often <1; empirical comparison, not direct covalency percentage.

- Similar HS/LS energies → possible crossover. Octahedral 3d d⁴–d⁷: Δo competes with pairing energy P; temperature, pressure, light, magnetic field, ligand substitution, crystal packing can shift populations.
- Tetrahedral 3d: usually high spin (small Δt). Regular octahedral d⁸ has no ordinary HS/LS pair; reported Ni(II) d⁸ cases involve distortion or different geometries.

![Gradual, abrupt-with-hysteresis and two-step spin-transition curves](images/p11_spin_transition_curves.png)

*Source: e-PG Pathshala P07 module 32, PDF p. 6. The vertical axis is high-spin fraction `γHS`; the horizontal axis is temperature. The three curves are schematic.*

- $\gamma_{HS}=[\mathrm{Fe}]_{HS}/([\mathrm{Fe}]_{HS}+[\mathrm{Fe}]_{LS})$; 3 HS centres of 10 → $\gamma_{HS}=0.30$.
- **Spin-transition curves:**
  - Gradual: transition spans a broad temperature range.
  - Abrupt: cooperative switching; hysteresis may occur.
  - Two-step: coupled centres may switch at different temperatures.
- **Worked d⁶ pair:** Fe²⁺ is d⁶.
  - Weak-field `[FeF₆]⁴⁻`: `t2g⁴eg²`, `⁵T2g`, `S=2` (4 unpaired).
  - Strong-field `[Fe(CN)₆]⁴⁻`: `t2g⁶`, `¹A1g`, `S=0` (0 unpaired).
  - Near crossover, both populations can coexist; magnetic susceptibility changes with temperature.
- `[Fe(phen)₂(NCS)₂]`: source reports sharp moment drop near 175 K as HS fraction falls. HS→LS contraction shortens metal–ligand bonds; magnetism and visible absorption change.

## Local sources

- Landskron, [electronic spectra and microstates](<../../raw_data/01_inorganic_chemistry/lt_coordination_landskron/09_8_Coordination_Chemistry_IV_-_Electronic_Spectra.md>), beginning with sections 8.1 and following.
- e-PG Pathshala, [Electronic spectra of coordination complexes I](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/09_M-09._Electronic_spectra_of_coordination_complexes-I.pdf>) and related modules II–X in the same folder.
- Configuration-specific source charts: P14 Orgel comparison (PDF p. 10), P15 octahedral d¹–d³ examples and worked d² read (pp. 5–9), P16 octahedral d⁴–d⁹ charts (pp. 4–10), P18 tetrahedral correlation guidance (pp. 8–9), and P32 spin crossover (pp. 3–6); all are in the linked e-PG folder above.
- The source modules include configuration-specific correlation and Tanabe–Sugano charts. Read energy values from the correct d-count and geometry chart; different diagrams use defined ratios/axes and are not interchangeable.

## Octahedral configurations and useful ground terms

- Ideal octahedral field: table gives weak-field ground terms and d⁴–d⁷ strong-field terms where spin changes. Distortion, strong spin–orbit coupling or unusual ligands can change labels.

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

- `[Mn(H₂O)₆]²⁺`: HS d⁵, `⁶A1g` ground; no excited sextet within d⁵ → d–d spin- and Laporte-forbidden in ideal Oₕ → weak bands, pale colour, not necessarily zero absorption.
- The e-PG treatment gives this example on [module 16, PDF pp. 5–6](<../../raw_data/01_inorganic_chemistry/epgp/P07_Inorganic_II/16_M-16._Electronic_spectra_of_coordination_complexes_-_VIII.pdf>).

- `[Cr(H₂O)₆]³⁺`: Cr(III) d³; first spin-allowed `⁴A2g(F) → ⁴T2g(F)` ≈ Δo.
- `[Ni(H₂O)₆]²⁺`: d⁸; ideal Oₕ `³A2g(F)` ground → normally three spin-allowed excitations: `³T2g(F)`, `³T1g(F)`, `³T1g(P)`.
- Real bands can overlap, mix with charge transfer, split by distortion; peak count need not equal theoretical transition count. Octahedral Cu(II) d⁹: `²Eg → ²T2g`; Jahn–Teller distortion can broaden/split envelope.

- Tetrahedral: reversed orbital order, no inversion; electron–hole analogy useful but omit octahedral g subscripts. d–d bands often stronger (no centrosymmetric Laporte restriction); spin rule remains.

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

- Tᵈ dⁿ ↔ Oₕ d¹⁰⁻ⁿ correlation: qualitative state map (e.g. Tᵈ d³ ↔ Oₕ d⁷); translate geometry labels, omit `g/u`. Oₕ `Δo/B` axis is not Tᵈ `Δt/B`; local sources lack complete quantitative Tᵈ d¹–d⁹ TS charts.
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

- Illustrative $B_{free}=1000$, $B_{complex}=800\ \mathrm{cm^{-1}}$ → $\beta=0.80$; not measured values for a specific ion.
- Racah B/C: electron–electron repulsion; two bands do not always determine Δ, B, C uniquely. Use additional transitions or a stated C/B assumption.

![Source d2 band-ratio plot for estimating Δo/B](images/p07_spectra15-08.png)

*e-PG Pathshala, P07 module 15, PDF p. 8. Use the plot only with the worked d² example and the stated transition assignments; retain the source's approximate graphical precision.*


## Cubic-field splitting of free-ion orbital terms

- Cubic orbital-symmetry reductions conserve term dimension; add Oₕ parity (`g/u`) per configuration; Tᵈ lacks inversion and parity labels.

| Free-ion orbital term | Oh reduction (without parity suffix) | Dimension check |
|---|---|---:|
| S (L=0) | A1 | 1 |
| P (L=1) | T1 | 3 |
| D (L=2) | E + T2 | 2+3=5 |
| F (L=3) | A2 + T1 + T2 | 1+3+3=7 |
| G (L=4) | A1 + E + T1 + T2 | 1+2+3+3=9 |
| H (L=5) | E + 2T1 + T2 | 2+6+3=11 |
| I (L=6) | A1 + A2 + E + T1 + 2T2 | 1+1+2+3+6=13 |

- Tᵈ has same cubic orbital representations without g/u. Reduction gives allowed components, not energy order; use a correlation/energy diagram for the ground component.

### Free-ion to cubic-field ground-state crosswalk, d¹–d⁹

- Orbital term → cubic component set; Hund/spin filling and geometry-specific correlation select ground component. Oₕ/Tᵈ share component set but may differ in lowest; not a substitute for excited-state curves.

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

- Oₕ: `t2g` lower, `eg` higher; weak field favours maximum spin, strong field favours pairing when Δo exceeds pairing cost.
- Tᵈ: `e` lower, `t2` higher; Δt usually too small for low-spin 3d complexes.

- The preceding octahedral table consolidates d¹–d⁹ occupancies, unpaired-electron counts and weak-/strong-field ground terms.
- Tᵈ high-spin examples: d³ `e²t₂¹` (3 unpaired), d⁵ `e²t₂³` (5), d⁸ `e⁴t₂⁴` (2). No inversion → d–d bands often stronger; spin rule still applies.


### Two transition examples

- Octahedral d¹: ²D → ²T2g (lower) + ²Eg (upper); spin-allowed absorption ≈ Δo. Tᵈ d¹ reverses order: e < t2.
- Octahedral d⁹: one d hole, analogous one-electron splitting; interactions and distortion matter. Uneven eg occupancy commonly causes Jahn–Teller elongation. d²–d⁸ have multiple interacting terms → full correlation/TS charts.

## Selection rules and spectra calculations

- Spin selection: usually ΔS=0; spin–orbit mixing can permit weak spin-forbidden bands.
- Laporte: centrosymmetric `g↔g`, `u↔u` forbidden; vibrations/distortion relax rule. Oₕ d–d weak; Tᵈ lacks inversion → often stronger; charge-transfer generally stronger.
- $\Delta E=h\nu=hc/\lambda$; $\tilde\nu(\mathrm{cm^{-1}})=10^7/\lambda(\mathrm{nm})$; $1\ \mathrm{cm^{-1}}\approx1.23984\times10^{-4}\ \mathrm{eV}$.
- **d¹ estimate:** 500 nm → $\tilde\nu=20{,}000\ \mathrm{cm^{-1}}$, $\Delta E\approx2.48$ eV. Ideal Oₕ d¹ `²T2g → ²Eg` → Δo ≈ 20,000 cm⁻¹; vibronic structure, distortion and charge transfer mean this is a model assignment, not automatic peak label.
- Racah B/C: interelectronic repulsion; $\beta=B_{complex}/B_{free-ion}$ typically <1 for cloud expansion/delocalisation via covalency. Lower B alone does not give unique numerical covalency.
- d² band ratios → Δo/B; E/B → B → Δo. Both B and C require sufficient independent spectral data and stated model; one transition insufficient.
- **How C enters a d² free-ion term fit:** in the simple Racah model, `E(³F)=A−8B`, `E(³P)=A+7B`, and `E(¹D)=A−3B+2C`.
  - $B=[E(^3P)-E(^3F)]/15$; $C=[E(^1D)-E(^3F)-5B]/2$.
  - Illustrative free-ion separations 12,000 and 10,400 cm⁻¹ → B=800, C=3,200 cm⁻¹; C/B=4. For complex spectra, model/remove field splitting and term mixing first.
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
