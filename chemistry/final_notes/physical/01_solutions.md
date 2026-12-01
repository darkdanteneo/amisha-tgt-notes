# Unit 1(c)(i): Solutions

> **Exam map:**
> - Ideal/non-ideal mixtures; vapour-pressure and phase diagrams.
> - Distillation, azeotropes and lever rule.
> - Partial miscibility/CST; distribution law and solvent extraction.
> - Activities: dimensionless; concentrations approximate activities only in dilute solutions.

## 1. Thermodynamics of Ideal Solutions and Raoult's Law

### 1.1 Definitions, Chemical Potential, and Ideal Solution Model

- Ideal solution: Raoult's law for every component at every composition, at stated \(T,P\).
- Ideal model: similar \(A-A\), \(B-B\), \(A-B\) attractions; mixing: no net interaction-energy or volume change.
- Component \(i\): \(a_i=x_i,\ \gamma_i=1,\ \mu_i(l)=\mu_i^*(l)+RT\ln x_i\).
- Ideal mixing: \(\Delta H_{\rm mix}=\Delta V_{\rm mix}=0,\ \Delta S_{\rm mix}>0,\ \Delta G_{\rm mix}<0\) (both components present).
- Typical near-ideal pairs: benzene–toluene; \(n\)-hexane–\(n\)-heptane.

### 1.2 Raoult's Law for Volatile Binary Liquid Mixtures

- Fixed \(T\): pure-component saturation pressures \(p_A^*,p_B^*\); use consistent pressure units.
- Liquid composition \(x_A+x_B=1\); equilibrium vapour \(y_A+y_B=1\):
  \[
  p_A=x_Ap_A^*,\qquad p_B=x_Bp_B^*,\qquad P=p_A+p_B,\qquad y_i=p_i/P.
  \]
- \(P=x_Ap_A^*+(1-x_A)p_B^*\): ideal \(P-x_A\) bubble curve is linear.
- **Vapour composition:** \(1/P=y_A/p_A^*+y_B/p_B^*\).
  - Calculation: \(x_A\to p_A,p_B\to P\to y_A=p_A/P\).
  - Vapour richer in more volatile component (larger \(p_i^*\)).
- **Worked pattern at one temperature:**
  - Given: \(x_A=0.40\), \(p_A^*=80.0\ {\rm kPa}\), \(p_B^*=40.0\ {\rm kPa}\).
  - Partial pressures: \(p_A=32.0\ {\rm kPa}\), \(p_B=24.0\ {\rm kPa}\).
  - Total: \(P=56.0\ {\rm kPa}\); vapour: \(y_A=32/56=0.571\).
  - Vapour enriched in A.

![Consistent ideal P–x/y and T–x/y examples with a positive-deviation pressure plot](images/01_solution_vle.svg)

- **Read the matching tie line (same ideal system):**
  - Pure boiling points: 60°C (A) and 80°C (B) at 101.3 kPa.
  - Simplified Clausius model uses common $\Delta H_{vap}=40\ {\rm kJ\,mol^{-1}}$.
  - At $T\approx69.7^\circ$C: $p_A^*\approx152.4$ kPa and $p_B^*\approx67.3$ kPa.
  - At liquid $x_A=0.400$: $p_A\approx60.9$ kPa, $p_B\approx40.4$ kPa, $P=101.3$ kPa and $y_A\approx0.602$.
  - Same equilibrium tie line on T–x/y; diagram ends give pure A/B boiling points.
  - Illustrative, internally consistent values; not measured data.

### 1.3 Thermodynamic Mixing Functions of Ideal Solutions

- From chemical potential:
  \[
  \Delta_{\rm mix}G=RT\sum_i n_i\ln x_i=nRT\sum_i x_i\ln x_i.
  \]
- \(\Delta_{\rm mix}S=-(\partial\Delta G/\partial T)_{P,n}=-R\sum_i n_i\ln x_i>0\).
- From \(\Delta G=\Delta H-T\Delta S\): \(\Delta_{\rm mix}H=0\); from \((\partial G/\partial P)_T=V\): \(\Delta_{\rm mix}V=0\). Hence \(\Delta_{\rm mix}U=\Delta H-P\Delta V=0\).
- Equimolar binary mixture: per mole \(\Delta_{\rm mix}S=R\ln2=5.76\ {\rm J\,mol^{-1}K^{-1}}\); at 298 K, \(\Delta_{\rm mix}G=-RT\ln2=-1.72\ {\rm kJ\,mol^{-1}}\).

### 1.4 Worked Vapour-Pressure Numericals (Ideal Solutions)

- **Masses to vapour composition:**
  1. Mass → moles: \(n_i=m_i/M_i\).
  2. \(x_i=n_i/\sum n_i\) → Raoult law.
  3. \(P=\sum p_i,\quad y_i=p_i/P\).
- **Reverse calculation:** \(p_i=y_iP\); \(x_i=p_i/p_i^*\). Check \(\sum x_i=1\); failure → inconsistent data/model.
- **Repeated equilibrium condensation:** complete condensation: first vapour \(y_i\) → next liquid \(x_i\); recalculate vapour. Enrichment increases each stage.
- **Mixing functions:** use mole fractions in \(\Delta G,\Delta S\); units: J or J mol\(^{-1}\) K\(^{-1}\), as appropriate.

## 2. Deviations from Raoult's Law — Non-Ideal Solutions & Henry's Law

### 2.1 Thermodynamic Basis of Non-Ideality (Activities and Excess Functions)

- Volatile liquid component, Raoult standard state: \(a_i=\gamma_i x_i,\quad p_i=a_i p_i^*=\gamma_i x_i p_i^*\).
- Ideal: \(\gamma_i=1\); pure-liquid limit: \(\gamma_i\to1\). \(G^E=RT\sum_i n_i\ln\gamma_i\).
- **Positive deviation:**
  - Weaker unlike attractions: \(\gamma_i>1\), \(P>P_{\rm ideal}\).
  - Commonly \(\Delta H_{\rm mix}>0\) and \(\Delta V_{\rm mix}>0\).
  - Examples: ethanol–acetone (ethanol H-bonding is disrupted); acetone–CS\(_2\).
- **Negative deviation:**
  - Stronger unlike attractions: \(\gamma_i<1\), \(P<P_{\rm ideal}\).
  - Commonly \(\Delta H_{\rm mix}<0\), \(\Delta V_{\rm mix}<0\).
  - Examples: chloroform–acetone (C–H···O attraction); HNO\(_3\)–water.
- Mixing \(H,V\) signs: common trends, not guaranteed; mixture-dependent.
- Regular-solution model: \(\Delta H_{\rm mix}=nw x_Ax_B\), \(S^E=0\); \(w>0\) gives positive deviation; \(\ln\gamma_A=(w/RT)x_B^2\), \(\ln\gamma_B=(w/RT)x_A^2\).

### 2.2 Positive Deviations from Raoult's Law

- \(p_i-x_i\): partial-pressure curves above Raoult lines; total pressure may have a maximum.
- Sufficient positive deviation → maximum-pressure, minimum-boiling azeotrope.

### 2.3 Negative Deviations from Raoult's Law

- Partial-pressure curves below Raoult lines; total pressure may have a minimum.
- Sufficient negative deviation → minimum-pressure, maximum-boiling azeotrope.

| Mixture type | \(A-B\) attraction | Vapour pressure vs ideal | Typical \(\Delta H_{\rm mix}\) | Possible azeotrope |
|---|---|---|---|---|
| Ideal | similar to like pairs | same | 0 | none |
| Positive | weaker | higher | positive | \(P_{\max}\), minimum-boiling |
| Negative | stronger | lower | negative | \(P_{\min}\), maximum-boiling |

### 2.4 Henry's Law and Comparison with Raoult's Law

- Dilute solute \(B\): \(p_B=K_Hx_B\) as \(x_B\to0\); \(K_H\): pressure units in mole-fraction convention.
- Solvent: Raoult limit \(x_A\to1\); solute: Henry limit at infinite dilution. \(K_H\) depends on temperature and convention.
- Ideal solute: \(K_H=p_B^*\); non-ideal solute: do not assume this equality.
- **Henry's law:**
  - Uses: dissolved gas in beverages and gas solubility in blood/diving when pressure changes.
  - Failure: gas reaction/ionization, sufficiently high pressure, or non-dilute conditions.

## 3. \(P\text{–}x/y\) and \(T\text{–}x/y\) Phase Diagrams of Ideal and Non-Ideal Solutions

### 3.1 Isothermal Vapour Pressure–Composition (\(P\text{–}x/y\)) Diagrams

- Fixed \(T\): bubble curve \(P(x_A)\): first vapour from liquid; dew curve \(P(y_A)\): first liquid from vapour.
- Above bubble: liquid; below dew: vapour; between: \(L+V\).
- Horizontal tie line at fixed \(T,P\): equilibrium liquid \(x_A\) ↔ vapour \(y_A\); overall \(z_A\) lies between.

### 3.2 Isobaric Temperature–Composition (\(T\text{–}x/y\)) Diagrams

- Fixed \(P\): lower boundary = bubble/boiling (\(x_A\)); upper = dew/condensation (\(y_A\)); between = \(L+V\).
- Placement reversed from \(P-x/y\). More volatile component: larger \(p_i^*\), lower pure boiling point, higher vapour fraction.
- Horizontal tie line at stated \(T\): intersections give coexisting phase compositions, not overall composition.
- Non-ideal curvature can give an azeotrope: bubble and dew curves meet at interior \(x_A=y_A\).
  - Positive deviation → **minimum-boiling** point (temperature minimum).
  - Negative deviation → **maximum-boiling** point (temperature maximum).
  - Away from azeotrope: horizontal tie-line endpoints give \(x_A,y_A\).
  - Azeotrope: no enrichment; ordinary fractional distillation cannot cross it.
- **Curve reading:** fixed external pressure: liquid feed boils at lower/bubble curve.
  - Equilibrium vapour composition: dew-curve intersection on same horizontal tie line.
  - Repeated stages → pure end or azeotrope.

![Non-ideal temperature–composition curves with minimum- and maximum-boiling azeotropes](images/01_nonideal_txy.svg)

- Both non-ideal T–x/y sketches: pure-component ends and azeotrope are shared bubble/dew points.
  - Tie-line ends lie on their respective curves.
  - The separate symmetric positive-deviation pressure sketch has an interior total-pressure maximum at $(x_A=y_A=0.50)$.

### 3.3 Konowaloff's Rule and Vapour-Enrichment Analysis

- Fixed \(T\): vapour enriched in component whose addition raises total pressure:
  \[
  \operatorname{sgn}(y_B-x_B)=\operatorname{sgn}\!\left(\frac{dP}{dx_B}\right).
  \]
- Adding B: \(P\uparrow\Rightarrow y_B>x_B\); \(P\downarrow\Rightarrow y_B<x_B\). Pressure extremum: \(y_B=x_B\), azeotrope.
- Predicts simple/fractional distillation direction from \(P-x/y\) or \(T-x/y\) plots.

## 4. Distillation of Solutions

### 4.1 Simple Distillation vs Fractional Distillation

- Simple distillation: one vaporization/condensation equilibrium; useful for widely separated boiling points or volatile solvent + nonvolatile impurity.
- Fractional distillation: repeated equilibrium stages + counter-current reflux. Each stage enriches vapour in more volatile component; descending condensate contacts rising vapour.
- \(T-x/y\): alternate horizontal tie lines and vertical condensation/boiling steps; more steps (plates) → sharper separation.
- **Azeotropic distillation:**
  - Azeotrope: \(x=y\); ordinary distillation cannot cross this composition.
  - Minimum-boiling: azeotrope distils first from feed on either side.
  - Maximum-boiling: non-azeotropic end tends to distil; azeotrope remains.

### 4.2 Theoretical Plates and Separation Efficiency

- One theoretical plate = one ideal vapour–liquid equilibrium stage. \({\rm HETP}=L/N\): packed height \(L\) (m), plate count \(N\); lower HETP → more efficient packing.
- Relative volatility: \(\alpha_{AB}=K_A/K_B=(y_A/x_A)/(y_B/x_B)\); ideal Raoult mixture: \(\alpha_{AB}=p_A^*/p_B^*\). Dimensionless; \(\alpha>1\): A more volatile.
- At total reflux, minimum-stage Fenske equation:
  \[
  N_{\min}=\frac{\ln[(x_{A,D}/x_{B,D})(x_{B,B}/x_{A,B})]}{\ln\alpha_{AB}}.
  \]
  \(D\)=distillate, \(B\)=bottoms; use mole ratios and constant-\(\alpha\) approximation.
- **Example.** \(\alpha=2.5,\ x_{A,D}=0.95,\ x_{A,B}=0.05\). \(N_{\min}=\ln[(0.95/0.05)^2]/\ln2.5=6.42\), so at least 7 ideal stages; finite reflux requires more.

## 5. The Lever Rule

### 5.1 Derivation of the Lever Rule in Binary Two-Phase Regions

- Overall mole fraction \(z_A\), phase compositions \(x_A\) (liquid), \(y_A\) (vapour):
  \(n_L+n_V=n\), \(nz_A=n_Lx_A+n_Vy_A\).
- Solve:
  \[
  \frac{n_L}{n_V}=\frac{y_A-z_A}{z_A-x_A},\quad
  \frac{n_L}{n}=\frac{y_A-z_A}{y_A-x_A},\quad
  \frac{n_V}{n}=\frac{z_A-x_A}{y_A-x_A}.
  \]
  Phase fraction = opposite-segment length / total tie-line length.
- **Example.** \(x_A=0.20,\ y_A=0.80,\ z_A=0.50\): liquid and vapour are each 50% of total. If \(z_A=0.35\), vapour fraction \(=(0.35-0.20)/(0.80-0.20)=0.25\).

### 5.2 Applicability, Phase Types, and Comparison with Ternary Systems

- Binary two-phase tie lines: same conserved composition basis (usually mole fraction); applies to \(L-V\) and \(L-L\).
- Ternary two-phase system: inverse-distance rule along tie line in composition triangle; total composition and endpoints on same basis.
- Three coexisting phases: two independent component balances + sum of phase fractions; alternatively triangle-area construction.

## 6. Azeotropes

### 6.1 Definition and Thermodynamic Condition of Existence

- Azeotrope: \(x_i=y_i\) for every component at specified pressure/temperature; constant-composition boiling like a pure substance under that condition.
- Binary volatile mixture: interior total-pressure extremum → equal liquid and vapour compositions.

### 6.2 Minimum-Boiling (Positive) vs Maximum-Boiling (Negative) Azeotropes

- Positive deviation → possible \(P_{\max},T_{\min}\), minimum-boiling azeotrope (ethanol–water near ordinary pressure).
- Negative deviation → possible \(P_{\min},T_{\max}\), maximum-boiling azeotrope (HCl–water).
- Composition depends on pressure; distillation → pure end or azeotrope, depending on feed side.

### 6.3 Methods for Breaking Azeotropes

- **Possible separation strategies:**
  - Pressure swing: change pressure if azeotropic composition shifts enough.
  - Entrainer: change relative volatility/form heteroazeotrope.
  - Extractive distillation: selective high-boiling solvent.
  - Membrane/pervaporation or chemical drying where appropriate.
- Method depends on pressure sensitivity, solvent recovery, purity and mixture chemistry; ordinary fractionation alone cannot pass azeotrope.

## 7. Partial Miscibility of Liquids and Critical Solution Temperature (CST)

### 7.1 Thermodynamics of Partial Miscibility and Phase Equilibrium

- Two liquid phases form when more stable than one homogeneous liquid. Equilibrium: each component has equal chemical potential across layers.
- Liquid–liquid tie-line endpoints \(x_A^{(1)},x_A^{(2)}\): layer compositions; lever rule → amounts.
- UCST systems: mutual solubility commonly increases with temperature as mixing entropy overcomes enthalpic separation.

### 7.2 Types of Critical Solution Temperature (CST / Consolute Temperature)

- **UCST:** above upper consolute temperature: one liquid phase at all compositions; below: miscibility gap (e.g. phenol–water).
- **LCST:** below lower consolute temperature: one liquid phase; above: miscibility gap (e.g. triethylamine–water over its LCST range).
- Some systems: both UCST and LCST; miscibility gap between them.

![Schematic UCST, LCST and closed-loop miscibility diagrams](images/01_miscibility_cst.svg)

- **Anchor values:**
  - Phenol–water UCST ≈ 338.8 K (65.7°C), near 36% phenol.
  - Triethylamine–water LCST ≈ 291.5 K (18.4°C).
  - Nicotine–water: reported LCST ≈ 334 K, UCST ≈ 483 K; high-temperature point requires pressure sufficient to keep water liquid.
- **Tie line:**
  - Below UCST or above LCST: endpoints give equilibrium liquid-layer compositions.
  - Mixture between endpoints → two layers.
  - Lever rule → amount of each layer.

### 7.3 Effect of Impurities on Partial Miscibility and CST

- Impurity soluble preferentially in one layer: commonly salts out the other component → lower mutual solubility; soluble in both layers: may increase it.
- CST shift: system-specific; consider partitioning/interactions before predicting direction and magnitude.
- **Phenol–water examples:**
  - 1% NaCl in the water-rich phase raises the UCST by about 12°C.
  - 1% sodium oleate, soluble in both phases, lowers the UCST by about 45°C.
  - Reported shifts: examples, not universal values.

## 8. Nernst Distribution Law and Solvent Extraction

### 8.1 Thermodynamic Derivation and Statement of Nernst Distribution Law

- Equilibrium: equal solute chemical potentials in immiscible phases. Dilute solutions, same molecular species, fixed \(T\): constant partition ratio \(K_D=C_{\rm org}/C_{\rm aq}\).
- Same concentration units in both phases. Ratio independent of total solute only for dilute solutions with unchanged molecular form.

### 8.2 Limitations and Modifications for Association / Dissociation

- Association in one phase: compare appropriate species. For \(2S\rightleftharpoons S_2\), \(C_{S_2,\rm org}/C_{S,\rm aq}^2\) may be constant; \(C_{\rm org}/C_{\rm aq}\) need not be.
- Apparent distribution depends on ionization, complex formation, pH, concentration, temperature and mutual solvent solubility; state speciation or use total distribution ratio.

### 8.3 Applications of Nernst Distribution Law

- Partition chromatography; extraction of solute from aqueous to organic phase; estimating association/complexation; analytical separation via solvent and pH choice.
- Useful solvent: immiscible with feed; target-selective, chemically inert, recoverable and suitable for the application.

### 8.4 Solvent Extraction: Single-Step vs Multi-Step Extraction Efficiency

- Initial solute \(m_0\), aqueous volume \(V_a\), organic extractant volume \(V_o\); \(K_D=C_o/C_a\).
- Equilibrium: \(m_{\rm aq}=m_0\,V_a/(V_a+K_DV_o)\); fraction remaining \(q=V_a/(V_a+K_DV_o)\).
- **Repeated extraction:**
  - For \(n\) equal fresh portions \(v\): \(m_n/m_0=[V_a/(V_a+K_Dv)]^n\).
  - Several small extractions remove more solute than one extraction with the same total solvent volume.
- **Example:** \(K_D=4,\ V_a=100\ {\rm mL}\).
  - One 50 mL extraction leaves \(100/(100+200)=1/3\): 66.7% extracted.
  - Two fresh 25 mL portions leave \([100/(100+100)]^2=1/4\): 75% extracted.

### Syllabus check

- **Covered:**
  - Ideal-solution thermodynamics/Raoult; deviations and Henry law.
  - \(P-x/y\), \(T-x/y\), Konowaloff enrichment; simple/fractional distillation, plates and azeotrope limits.
  - Lever rule; partial miscibility, UCST/LCST and impurity effects.
  - Distribution law/speciation and extraction efficiency.
- **Diagrams:** [solution vapour-pressure and VLE phase diagrams](images/01_solution_vle.svg); [UCST/LCST miscibility curves, tie lines and impurity examples](images/01_miscibility_cst.svg).
- **Application patterns:** Raoult/vapour composition, mixing functions, Fenske stage count, lever rule, and one-step/multi-step extraction.

### Local sources and outline

- [Syllabus checklist](../../physical_outline/SYLLABUS_COVERAGE.md#i-solutions)
- [Detailed topic outline and source map](../../physical_outline/01_solutions.md)
- [NCERT Solutions, Class XII Part I](../../raw_data/03_physical_chemistry/ncert_12_part1/lech101.pdf)
- [LibreTexts: volatile solutions](../../raw_data/03_physical_chemistry/lt_physical_libretexts/25_24_Solutions_I_-_Volatile_Solutes.md); [DeVoe mixtures](../../raw_data/03_physical_chemistry/lt_devoe_thermo/10_9_Mixtures.md)
- [DeVoe phase diagrams](../../raw_data/03_physical_chemistry/lt_devoe_thermo/14_13_The_Phase_Rule_and_Phase_Diagrams.md); [distribution law](../../raw_data/03_physical_chemistry/specialized_topics/Distribution_law.md); [lever rule](../../raw_data/03_physical_chemistry/specialized_topics/Lever_rule.md); [azeotropes](../../raw_data/03_physical_chemistry/specialized_topics/Azeotrope.md)
- [IGNOU eGyanKosh, *Solutions and Phase Rule*, Unit 11, Figs. 11.1–11.3 and impurity effects](https://egyankosh.ac.in/bitstream/123456789/15674/1/Unit-11.pdf)
