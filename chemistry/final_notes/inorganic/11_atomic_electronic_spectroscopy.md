# 11. Atomic spectroscopy and electronic spectra

**Focus:** terms/microstates, ligand-field splitting, selection rules, Orgel/Tanabe–Sugano diagrams, Racah parameters.

## Angular momentum and term symbols

- **Single-electron angular momenta:**
  - $l=0,1,2,3\leftrightarrow s,p,d,f$; $m_l=-l,\ldots,+l$; $m_s=\pm\tfrac12$.
- **LS coupling:** individual orbital angular momenta combine to give total $L$, and individual spins combine to give total $S$. The possible total angular momenta are $J=|L-S|,|L-S|+1,\ldots,L+S$.
- **Term:** $^{2S+1}L_J$; orbital $L=0,1,2,3,4,5,6\leftrightarrow S,P,D,F,G,H,I$. Multiplicity $2S+1$ uses total spin $S$, distinct from orbital letter S.
- **Spin–orbit coupling:** splits term into different $J$ levels; each level has $2J+1$ magnetic substates.

- **Closed subshell:** paired projections → $L=S=0$, term `¹S₀`.
- **Microstate counts:**
  - d subshell: $5\times2=10$ spin orbitals; dⁿ microstates $=\binom{10}{n}=\frac{10!}{n!(10-n)!}$. d²: 45; d³: 120; d⁸: 45.
  - p subshell: 6 spin orbitals; p²: $\binom62=15$.
- **Hole analogy:** configurations with $n$ holes and $n$ electrons have the same allowed $L,S$ terms, but their energy and spin–orbit $J$ orderings can differ.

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

- A cubic ligand field splits free-ion orbital terms into components of cubic symmetry (see S–I table below). Add the appropriate `g` parity for octahedral d-electron terms, but not for tetrahedral $T_d$.

- Simple octahedral d¹: ground `t2g¹ ²T2g` → excited `eg¹ ²Eg`, spin-allowed gap ≈ Δo. Tetrahedral d¹: reversed order, e below t2.
- Hole analogy connects some dⁿ / d¹⁰⁻ⁿ cases; check geometry and signs. d²–d⁸ electron repulsion gives multiple terms; one-electron CFSE cannot predict all band energies.

- **Selection rules:**
  - **Spin rule:** transitions with $\Delta S=0$ are favoured. **Laporte rule:** an electric-dipole transition between two gerade (g) states is forbidden in an ideal centrosymmetric complex.
  - Vibrations or distortion can relax the Laporte rule, so octahedral d–d bands are often weak rather than absent. Tetrahedral complexes lack an inversion centre and often have stronger d–d bands. Charge-transfer bands are often much stronger and have a different origin.
- $\Delta E=h\nu=hc/\lambda$; $\tilde\nu(\mathrm{cm^{-1}})=10^7/\lambda(\mathrm{nm})$.

## Orgel and Tanabe–Sugano diagrams

![Simplified Orgel-type correlation for a free-ion D term](images/p11_orgel_d_term.svg)

- Correlation diagrams: free-ion → same-symmetry crystal-field terms as field changes; avoid crossing same-symmetry states where interaction allowed. Use stated geometry/d count.
- Orgel diagrams are qualitative and mainly show spin-allowed transitions for weak-field, high-spin complexes. They do not reliably show spin-forbidden states or the full high-spin/low-spin crossover.

- A Tanabe–Sugano (TS) diagram plots $E/B$ against $\Delta/B$ for a specific d-electron count and geometry; it can show competing spin states. For d², a band ratio can give $\Delta/B$, then $B$ and $\Delta_o$.
- Racah B/C: interelectronic repulsion; nephelauxetic ratio $\beta=B_{\rm complex}/B_{\rm free\ ion}$ often <1; empirical comparison, not direct covalency percentage.

- Similar HS/LS energies → possible crossover. Octahedral 3d d⁴–d⁷: Δo competes with pairing energy P; temperature, pressure, light, magnetic field, ligand substitution, crystal packing can shift populations.
- Tetrahedral 3d: usually high spin (small Δt). Regular octahedral d⁸ has no ordinary HS/LS pair; reported Ni(II) d⁸ cases involve distortion or different geometries.

![Gradual, abrupt-with-hysteresis and two-step spin-transition curves](images/p11_spin_transition_curves.png)


- $\gamma_{HS}=[\mathrm{Fe}]_{HS}/([\mathrm{Fe}]_{HS}+[\mathrm{Fe}]_{LS})$; 3 HS centres of 10 → $\gamma_{HS}=0.30$.
- **Spin-transition curves:**
  - Gradual: transition spans a broad temperature range.
  - Abrupt: cooperative switching; hysteresis may occur.
  - Two-step: coupled centres may switch at different temperatures.
- **Worked d⁶ pair:** Fe²⁺ is d⁶.
  - Weak-field `[FeF₆]⁴⁻`: `t2g⁴eg²`, `⁵T2g`, `S=2` (4 unpaired).
  - Strong-field `[Fe(CN)₆]⁴⁻`: `t2g⁶`, `¹A1g`, `S=0` (0 unpaired).
  - Near crossover, both populations can coexist; magnetic susceptibility changes with temperature.
- `[Fe(phen)₂(NCS)₂]`: sharp magnetic-moment drop near 175 K as the high-spin fraction falls. High-spin → low-spin contraction shortens metal–ligand bonds and changes magnetism / visible absorption.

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

- `[Cr(H₂O)₆]³⁺`: Cr(III) d³; first spin-allowed `⁴A2g(F) → ⁴T2g(F)` ≈ Δo.
- `[Ni(H₂O)₆]²⁺`: d⁸; ideal Oₕ `³A2g(F)` ground → normally three spin-allowed excitations: `³T2g(F)`, `³T1g(F)`, `³T1g(P)`.
- Real bands can overlap, mix with charge transfer, split by distortion; peak count need not equal theoretical transition count. Octahedral Cu(II) d⁹: `²Eg → ²T2g`; Jahn–Teller distortion can broaden/split envelope.

- Tetrahedral: reversed orbital order, no inversion; electron–hole analogy useful but omit octahedral g subscripts. d–d bands often stronger (no centrosymmetric Laporte restriction); spin rule remains.

![Tanabe–Sugano diagram and absorption spectrum for octahedral d¹](images/p07_spectra15-05.png)

- d¹: `²T₂g → ²Eᵍ`; the ideal one-electron gap estimates Δo. Distortion can broaden or split the band; assign transitions from the term diagram, not peak count alone.

### Octahedral excited-state charts: d³ and d⁸

![Octahedral d³ Tanabe–Sugano chart and Cr³⁺ absorption example](images/p11_tanabe_sugano_d3.png)

- d³: axes `E/B` vs `Δo/B`; free-ion ground `⁴F`; Oₕ ground `⁴A₂g(F)`; first quartet excitation `⁴T₂g(F)` lies about Δo above it. Include `g` on Oₕ state labels.

![Octahedral d⁸ Tanabe–Sugano chart and Ni²⁺ absorption example](images/p11_tanabe_sugano_d8.png)

- d⁸: ground `³A₂g(F)`; spin-allowed states `³T₂g(F)`, `³T₁g(F)`, `³T₁g(P)`. Real bands can overlap or distort.

### Additional octahedral charts

![Tanabe–Sugano chart and absorption example for octahedral d⁴](images/p11_tanabe_sugano_d4.png)

- High-spin d⁴ ground: `⁵Eᵍ`; first spin-allowed band: about `⁵Eᵍ → ⁵T₂g`. Stronger fields favour low spin.

![Tanabe–Sugano chart and spin-state comparison for octahedral d⁶](images/p11_tanabe_sugano_d6.png)

- d⁶ limits: high spin `⁵T₂g`, low spin `¹A₁g`; `[Fe(H₂O)₆]²⁺` is high spin. Include `g` in Oₕ state labels.

![Tanabe–Sugano chart and Co²⁺ spectrum for octahedral d⁷](images/p11_tanabe_sugano_d7.png)

- Weak-field Oₕ d⁷ ground: `⁴T₁g(F)`; spin-allowed states: `⁴T₂g(F)`, `⁴A₂g(F)`, `⁴T₁g(P)`. Axes: `E/B` vs `Δo/B`.

![One-transition chart and Cu²⁺ spectrum for octahedral d⁹](images/p11_tanabe_sugano_d9.png)

- d⁹ parent transition: `²Eᵍ → ²T₂g`; its gap estimates Δo in the ideal Oₕ model. This one transition cannot determine Racah parameters. Jahn–Teller distortion can split / broaden the band.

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

- Tᵈ dⁿ ↔ Oₕ d¹⁰⁻ⁿ is a qualitative state map (e.g. Tᵈ d³ ↔ Oₕ d⁷); translate geometry labels and omit `g/u`. An Oₕ `Δo/B` axis is not a Tᵈ `Δt/B` axis.

### Tetrahedral correlation example and chart limit

![Orgel chart comparing d³/d⁸ octahedral and tetrahedral cases](images/p11_orgel_d3_d8_oh_td.png)

- Qualitative Orgel plot: energy vs `Dq`; d³/d⁸ Tᵈ cases on one field-strength side and Oₕ cases on the other. It is not a quantitative Tanabe–Sugano chart.

- **Tᵈ d³ example:** ground term `⁴T1(F)`; use the Oₕ d⁷ correlation as a qualitative transition-pattern guide, as module 18 p. 9 directs. The Tᵈ ground-state mapping is also in the table above.
- Use an Oₕ chart quantitatively only for an Oₕ complex; do not fit Tᵈ bands on an unconverted Oₕ axis.

## A practical Tanabe–Sugano reading

![d² Tanabe–Sugano diagram and band spectrum](images/p07_spectra15-06.png)


![d⁵ Tanabe–Sugano diagram and spin-state comparison](images/p07_spectra16-06.png)

- For d⁵, compare high-spin and low-spin terms and their spin-allowed transitions.

- For `[V(H₂O)₆]³⁺`, V³⁺ is d²; observed spin-allowed bands are `ν̃₁ = 17,800` and `ν̃₂ = 25,700 cm⁻¹`, while a third near `38,000 cm⁻¹` is outside the plot and usually obscured by charge transfer.
- Read the **d² octahedral** ratio plot and TS chart:

1. `ν̃₂/ν̃₁ = 25,700/17,800 = 1.444`.
2. From the ratio plot, `Δo/B ≈ 31` (approximate graphical interpolation).
3. At that x-value, the TS chart gives `E₁/B ≈ 29`; hence `B ≈ 17,800/29 = 614 cm⁻¹` (about `610 cm⁻¹`).
4. `Δo ≈ 31 × 614 = 19,000 cm⁻¹` (about `2.36 eV`).

- The chart read is approximate; report only about two significant figures.
- State-label check: d² ground `³T₁g(F)`; d⁷ ground `⁴T₁g(F)`. Convert wavelength with `ν̃(cm⁻¹)=10⁷/λ(nm)`.

- Illustrative $B_{free}=1000$, $B_{complex}=800\ \mathrm{cm^{-1}}$ → $\beta=0.80$; not measured values for a specific ion.
- Racah B/C: electron–electron repulsion; two bands do not always determine Δ, B, C uniquely. Use additional transitions or a stated C/B assumption.

![d² band-ratio plot for estimating Δo/B](images/p07_spectra15-08.png)

- Read graphical ratios as estimates; report about two significant figures.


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
- Orgel charts are qualitative weak-field/high-spin correlation guides, usually showing spin-allowed transitions. They do not replace TS charts for strong-field/low-spin states or quantitative B/C extraction.


- **Previous-paper practice:** light-atom L–S coupling (Q17), Mössbauer isomer shift (Q10), zero-field splitting (Q51), visible absorption/crystal-field shift (Q37), and spin crossover (Q53).


## PES / ESCA / Auger spectroscopy

- In photoelectron spectroscopy (PES), a photon ejects an electron. The measured kinetic energy helps determine its binding energy:

$$E_B=h\nu-E_K-\Phi$$

- **PES energy terms:** $h\nu$ is photon energy; $E_K$ is photoelectron kinetic energy; $\Phi$ corrects for the work function of the instrument/sample.
- **Ultraviolet photoelectron spectroscopy (UPS):** usually uses UV photons to probe valence orbitals and ionization energies.
- **X-ray photoelectron spectroscopy (XPS), also called electron spectroscopy for chemical analysis (ESCA):** X-rays eject core electrons; binding-energy shifts indicate elemental identity and chemical environment or oxidation state.
- Peaks: occupied orbitals/core levels; spin–orbit splitting and molecular geometry affect splitting/shape.
- **Koopmans:** closed-shell Hartree–Fock vertical ionisation $I_i\approx-\epsilon_i$; relaxation, correlation, satellite peaks cause deviations.
- **Auger:** higher electron fills core hole → released energy ejects another electron. Auger $E_K$ reflects element/local environment, depends far less on photon energy than XPS photoelectron $E_K$.
- Compare absolute binding energies only with calibration / charging reference; chemical shifts are not universal constants.

**Named spectral examples**

- **N₂:** outer-valence UV PES bands come from $\sigma_g(2p)$, $\pi_u(2p)$ and $\sigma_u(2s)$. The highest occupied molecular orbital (HOMO), $\sigma_g(2p)$, is ionised first. The degenerate $\pi_u$ pair gives one electronic band system, possibly with vibrational structure.
- **O₂:** HOMO $\pi_g^*(2p)$; first ionisation removes antibonding electron, changing open-shell configuration.
- **10-electron series:** Ne, HF, H₂O, NH₃, CH₄; different nuclear-charge distributions, bonding/lone pairs, symmetry → different PES patterns. Use calibrated spectra + MO symmetry; equal electron count ≠ equal energies.

![Qualitative PES examples and Auger relaxation sequence](images/inorg_pes_auger.svg)

```mermaid
flowchart LR
  P[Photon hν] -->|absorbed| C[Core / valence electron]
  C -->|ejected with E_K| E[Photoelectron detector]
  E --> B[Calculate E_B = hν − E_K − Φ]
  H[Core hole] -->|higher electron fills hole| R[Relaxation energy]
  R -->|second electron ejected| A[Auger electron]
```

## Nuclear binding, decay and reaction energy

- Atomic mass defect (mass missing when nucleons bind together) for a neutral atom:

$$\Delta m=Zm(^{1}\mathrm{H})+Nm_n-m_{\rm atom},\qquad E_b=\Delta m c^2$$

- $1\,u\,c^2\approx931.5$ MeV.
- $E_b/A$: broad stability measure, not a full decay predictor. Use atomic masses with H-atom masses, or nuclear masses with proton masses, to account correctly for electrons.
- Reaction energy:

$$Q=(\sum m_{initial}-\sum m_{final})c^2$$

  $Q>0$: energy is released; $Q<0$: energy must be supplied. This does not yet include kinetic-threshold details.

**Worked fusion Q-value:** $^{2}H+{}^{3}H\to{}^{4}He+n$.

- $m_i=2.014102+3.016049=5.030151\,u$.
- $m_f=4.002603+1.008665=5.011268\,u$.
- Δm $=0.018883\,u$; $Q\approx0.018883\times931.5=17.6$ MeV.

| Decay | Nuclear change | Charge / mass-number change |
|---|---|---|
| $\alpha$ | Emit $^{4}He^{2+}$ | $Z-2, A-4$ |
| $\beta^-$ | $n\to p+e^-+\bar\nu_e$ | $Z+1, A$ |
| $\beta^+$ | $p\to n+e^++\nu_e$ | $Z-1, A$ |
| Electron capture | $p+e^-\to n+\nu_e$ | $Z-1, A$ |
| $\gamma$ | Excited nucleus emits photon | $Z,A$ unchanged |

- Radioactive decay follows first-order kinetics: $N=N_0e^{-\lambda t}$, $A_{activity}=\lambda N$, $t_{1/2}=\ln2/\lambda$.
- Short-lived daughter of longer-lived parent can reach parent–daughter equilibrium; daughter activity is linked to parent, not a new independent constant.
- **Fission:** heavy nucleus splits into fragments + neutrons; neutron economy/criticality governs a chain reaction.
- **Fusion:** light nuclei combine; Coulomb-barrier/tunnelling and confinement conditions matter.
- **Nuclear structure models:**
  - Liquid-drop model captures bulk volume/surface/Coulomb/asymmetry/pairing contributions and explains gross binding trends/fission.
  - Shell model adds quantized single-particle levels and magic proton/neutron numbers 2, 8, 20, 28, 50, 82, 126.
  - Collective model couples shell motion to nuclear rotations/vibrations, especially in deformed nuclei.
- **Cross-section (σ):** effective interaction measure per target nucleus; 1 barn = 10⁻²⁸ m². Depends on projectile energy, target, channel; not literal hard-sphere area.
- **Fission yield:** the fraction of fissions that produce a certain fragment or mass range.
  - **Independent yield:** the fragment forms directly in fission.
  - **Cumulative yield:** includes fragments formed later by radioactive decay.
  - Low-energy actinide fission often gives a mass-yield curve with two broad peaks. Yield is not the total $Q$-value.
- Tracer: follows labelled atom/isotope. Neutron activation: identify element from characteristic decay radiation after capture.
- **Detectors:** an ionisation chamber collects ion pairs; a proportional counter amplifies the signal in proportion to the number of ion pairs. A Geiger–Müller (GM) counter gives large pulses with little energy information.

## NQR and advanced instrument cues

- **Nuclear quadrupole resonance (NQR):** nuclei with $I\ge1$ and a nonzero quadrupole moment interact with the local electric-field gradient. No external magnetic field is required.
- For $I=3/2$, asymmetry parameter $\eta\in[0,1]$:

$$\nu_Q=\frac{eQ V_{zz}}{2h}\sqrt{1+\eta^2/3}$$

- Sensitive to local bonding/crystal symmetry; absent for spin-½ nuclei e.g. $^{1}H$, $^{19}F$.
- Instrumental methods to recognize:
  - **Atomic absorption spectroscopy (AAS):** measures element-specific absorption by ground-state atoms.
  - **Inductively coupled plasma optical emission spectroscopy (ICP-OES):** measures light emitted by excited atoms and ions in a plasma.
  - **UV–visible colorimetry:** measures absorption by a colored species.
  - **Flame photometry:** measures light emitted by easily excited metals in a flame.
- Instrument results require standards, blanks, calibration range and matrix-interference checks; instrument name alone does not establish quantitation.
