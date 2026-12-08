# Ionic equilibrium and electrochemistry

Syllabus 1(c)(iii)–(v). Sources: [DeVoe, electrolyte solutions](../../raw_data/03_physical_chemistry/lt_devoe_thermo/11_10_Electrolyte_Solutions.md), [galvanic cells](../../raw_data/03_physical_chemistry/lt_devoe_thermo/15_14_Galvanic_Cells.md), [Kohlrausch's law](../../raw_data/03_physical_chemistry/specialized_topics/Kohlrausch's_Law.md), [transport number](../../raw_data/03_physical_chemistry/specialized_topics/Ion_transport_number.md), [concentration cell](../../raw_data/03_physical_chemistry/specialized_topics/Concentration_cell.md), [liquid junction potential](../../raw_data/03_physical_chemistry/specialized_topics/Liquid_junction_potential.md). Formulae involving concentrations approximate activities in dilute solutions.

## Weak electrolytes, pH, salt hydrolysis

For monoprotic acid HA of formal concentration C and degree of dissociation α, `K_a = Cα²/(1−α)`; when α ≪ 1, `[H+] ≈ √(K_a C)` and `α ≈ √(K_a/C)`. For weak base B, use the analogous `K_b = [BH+][OH−]/[B]`. The exact equilibrium expression should be used when the approximation fails. For water, `K_w = a_H+ a_OH−` (approximately concentration product in dilute solution); `pH = −log10 a_H+`, `pH + pOH = pK_w`, and `pK_w ≈ 14.00` at 25 °C only. Addition of a common ion suppresses dissociation at fixed temperature.

For the conjugate pair HA/A−, `K_a K_b = K_w`. Weak acid plus its salt gives `pH = pK_a + log10([A−]/[HA])`; weak base plus conjugate-acid salt gives `pOH = pK_b + log10([BH+]/[B])`. These are Henderson–Hasselbalch forms; the buffer components must be present in appreciable concentrations. Buffer capacity falls on dilution and is generally greatest near `pH = pK_a` for a fixed total buffer concentration.

| Salt in water | Hydrolysing species | Approximate hydrolysis constant and pH |
|---|---|---|
| Weak acid + strong base | A− | `K_h = K_w/K_a`; `[OH−] ≈ √(K_h C)` |
| Strong acid + weak base | BH+ | `K_h = K_w/K_b`; `[H+] ≈ √(K_h C)` |
| Weak acid + weak base | both | `K_h = K_w/(K_a K_b)` for `BH+ + A− ⇌ B + HA`; `pH ≈ ½(pK_w + pK_a − pK_b)` under suitable assumptions |
| Strong acid + strong base | neither appreciably | approximately neutral, subject to temperature and activity |

For a weak acid/strong base salt, `h ≈ √(K_h/C)` when hydrolysis is small; analogous expression holds for weak base/strong acid salt. For the weak/weak salt under idealised equimolar conditions, `K_h = h²/(1−h)²`. High dilution and extreme concentrations can make water autoionisation and activity corrections important.

For `A_mB_n(s) ⇌ m A + n B`, `K_sp = a_A^m a_B^n`. If pure water solubility is s and activities are approximated by concentrations, `K_sp=(ms)^m(ns)^n`; for AB, `K_sp=s²`, and for AB₂, `K_sp=4s³`. Compare the ionic activity product Q with Ksp: Q > Ksp favours precipitation, Q < Ksp dissolution, Q = Ksp equilibrium. Common ions decrease solubility in the simplest case; complexation, pH and ionic strength may alter this.

## Conductance and ion transport

Resistance `R=ρl/A`; conductance `G=1/R`; conductivity `κ=Gl/A`. Cell constant `l/A` is normally calibrated with a standard solution. `Λ_m=κ/c` if c is in mol m⁻³; if κ is in S cm⁻¹ and c in mol L⁻¹, `Λ_m=1000κ/c` in S cm² mol⁻¹. On dilution κ commonly decreases as ions per volume decrease, while Λm increases. Strong electrolyte dilute-limit behaviour is approximately `Λ_m = Λ_m° − K√c`; a weak electrolyte's Λm rises sharply because dissociation increases.

Kohlrausch's independent migration law at infinite dilution is `Λ_m° = Σν_i λ_i°`. Thus `Λ°(CH₃COOH)=Λ°(HCl)+Λ°(CH₃COONa)−Λ°(NaCl)`. For a weak 1:1 electrolyte, `α≈Λ_m/Λ_m°`, with `K_a≈Cα²/(1−α)`. The conductivity of a saturated sparingly soluble 1:1 salt, after correction for water/background, can estimate its solubility via `c≈κ/Λ_m°`, provided units agree and limiting behaviour is reasonable.

The transference number `t_i` is the fraction of total current carried by species i, with `Σt_i=1`; in a simple binary electrolyte, `t_+ = λ_+/(λ_+ + λ_−)` at the corresponding conditions. Hittorf's method infers transport from concentration changes in electrode compartments after a measured charge, while accounting for electrode reactions. In a moving-boundary experiment, charge transported across a boundary gives `t_i = z_i F c_i A l/Q` when consistent units and the method's sharp-boundary assumptions apply. Acid–base conductometric titrations identify the endpoint at intersection of two conductance-versus-volume trends; dilution corrections may be needed. Strong acid–strong base conductance usually falls as highly mobile H+ is replaced and rises after equivalence due to excess OH−.

## Cells and thermodynamics

Write reduction potentials as tabulated: `E_cell = E_cathode − E_anode`. For a reversible cell reaction involving n electrons, `Δ_rG = −nFE`, `Δ_rG° = −nFE°`, and `E=E°−(RT/nF)ln Q`. At 298.15 K this is `E=E°−(0.05916/n)log10 Q` volts. At equilibrium E = 0 and `ln K = nFE°/(RT)` when standard-state conventions are consistent.

At constant pressure, `Δ_rS = nF(∂E/∂T)_p` and `Δ_rH=−nFE+nFT(∂E/∂T)_p`. These expressions presume a reversible cell with a well-defined reaction and temperature-dependent EMF. A potentiometric null method measures EMF with negligible current; a working cell with current flow has losses and may be irreversible. Primary reference is the standard hydrogen electrode, with conventional standard potential zero. Other electrodes include metal/metal ion, gas, metal–insoluble salt and inert redox electrodes.

A concentration cell uses identical electrodes differing in activities. For an ideal metal ion cell without transference, `E=(RT/zF)ln(a_high/a_low)` when written for spontaneous discharge. Liquid junction potentials occur because ions diffuse at different rates; a concentrated salt bridge with similar ion mobilities reduces, but need not eliminate, the junction potential. Concentration cells with transference include ion-transport contributions, so their EMF differs from the corresponding no-transference form.

At 1 bar H₂ and 25 °C, the hydrogen electrode reduction potential versus SHE is approximately `−0.05916 pH` V. The quinhydrone electrode uses the quinone/hydroquinone redox couple; under suitable equal-activity assumptions its potential depends on pH, but oxidising/reducing media, strongly alkaline solutions and solubility or activity changes can make it unreliable.
