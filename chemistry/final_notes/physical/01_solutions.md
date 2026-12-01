# Unit 1(c)(i): Solutions

> **Exam map:**
> - Ideal/non-ideal mixtures; vapour-pressure and phase diagrams.
> - Distillation, azeotropes and lever rule.
> - Partial miscibility/CST; distribution law and solvent extraction.
> - Activities are dimensionless; use concentrations as activity approximations only for dilute solutions.

## 1. Thermodynamics of Ideal Solutions and Raoult's Law

### 1.1 Definitions, Chemical Potential, and Ideal Solution Model

- An ideal solution follows Raoult's law for every component at every composition at the stated \(T,P\).
- The model works when \(A-A\), \(B-B\), and \(A-B\) attractions are similar. Mixing then causes no net change in interaction energy or volume.
- For component \(i\): \(a_i=x_i\), \(\gamma_i=1\), and \(\mu_i(l)=\mu_i^*(l)+RT\ln x_i\).
- Ideal mixing: \(\Delta H_{\rm mix}=0\), \(\Delta V_{\rm mix}=0\), and \(\Delta S_{\rm mix}>0\). So \(\Delta G_{\rm mix}<0\) when both components are present.
- Typical near-ideal pairs: benzene–toluene; \(n\)-hexane–\(n\)-heptane.

### 1.2 Raoult's Law for Volatile Binary Liquid Mixtures

- At fixed \(T\), pure-component saturation pressures are \(p_A^*,p_B^*\) (Pa, kPa, or bar; keep one unit throughout).
- Liquid composition \(x_A+x_B=1\); equilibrium vapour \(y_A+y_B=1\):
  \[
  p_A=x_Ap_A^*,\qquad p_B=x_Bp_B^*,\qquad P=p_A+p_B,\qquad y_i=p_i/P.
  \]
- Therefore \(P=x_Ap_A^*+(1-x_A)p_B^*\). The \(P-x_A\) bubble curve is linear for an ideal mixture.
- **Vapour composition:** \(1/P=y_A/p_A^*+y_B/p_B^*\).
  - Given \(x_A\), calculate partial pressures, then total pressure, then \(y_A=p_A/P\).
  - Vapour is richer in the more volatile component, which has the larger \(p_i^*\).
- **Worked pattern at one temperature:**
  - Given: \(x_A=0.40\), \(p_A^*=80.0\ {\rm kPa}\), \(p_B^*=40.0\ {\rm kPa}\).
  - Partial pressures: \(p_A=32.0\ {\rm kPa}\), \(p_B=24.0\ {\rm kPa}\).
  - Total: \(P=56.0\ {\rm kPa}\); vapour: \(y_A=32/56=0.571\).
  - Vapour is enriched in A.

![Consistent ideal P–x/y and T–x/y examples with a positive-deviation pressure plot](images/01_solution_vle.svg)

- **Read the matching tie line (same ideal system):**
  - Pure boiling points: 60°C (A) and 80°C (B) at 101.3 kPa.
  - Simplified Clausius model uses common $\Delta H_{vap}=40\ {\rm kJ\,mol^{-1}}$.
  - At $T\approx69.7^\circ$C: $p_A^*\approx152.4$ kPa and $p_B^*\approx67.3$ kPa.
  - At liquid $x_A=0.400$: $p_A\approx60.9$ kPa, $p_B\approx40.4$ kPa, $P=101.3$ kPa and $y_A\approx0.602$.
  - The same tie line appears on T–x/y; endpoints are the pure A/B boiling points.
  - Values are an internally consistent illustration, not measured data.

### 1.3 Thermodynamic Mixing Functions of Ideal Solutions

- Chemical potential gives
  \[
  \Delta_{\rm mix}G=RT\sum_i n_i\ln x_i=nRT\sum_i x_i\ln x_i.
  \]
- Then \(\Delta_{\rm mix}S=-(\partial\Delta G/\partial T)_{P,n}=-R\sum_i n_i\ln x_i>0\).
- Since \(\Delta G=\Delta H-T\Delta S\), \(\Delta_{\rm mix}H=0\); from \((\partial G/\partial P)_T=V\), \(\Delta_{\rm mix}V=0\). Thus \(\Delta_{\rm mix}U=\Delta H-P\Delta V=0\).
- Equimolar binary mixture: per mole \(\Delta_{\rm mix}S=R\ln2=5.76\ {\rm J\,mol^{-1}K^{-1}}\); at 298 K, \(\Delta_{\rm mix}G=-RT\ln2=-1.72\ {\rm kJ\,mol^{-1}}\).

### 1.4 Worked Vapour-Pressure Numericals (Ideal Solutions)

- **Masses to vapour composition:**
  1. Convert each mass to moles: \(n_i=m_i/M_i\).
  2. Find \(x_i=n_i/\sum n_i\), then apply Raoult's law.
  3. Sum partial pressures and calculate \(y_i=p_i/P\).
- **Reverse calculation:** \(p_i=y_iP\); \(x_i=p_i/p_i^*\). Check \(\sum x_i=1\); disagreement signals inconsistent data/model.
- **Repeated equilibrium condensation:** use first vapour \(y_i\) as next liquid composition after complete condensation; recalculate next vapour. Enrichment compounds stage by stage.
- **Mixing functions:** use mole fractions in \(\Delta G,\Delta S\); units are J or J mol\(^{-1}\) K\(^{-1}\) as appropriate.

## 2. Deviations from Raoult's Law — Non-Ideal Solutions & Henry's Law

### 2.1 Thermodynamic Basis of Non-Ideality (Activities and Excess Functions)

- Replace \(x_i\) by activity \(a_i=\gamma_i x_i\): \(p_i=a_i p_i^*=\gamma_i x_i p_i^*\) for a volatile liquid component on the Raoult standard state.
- \(\gamma_i=1\) is ideal; \(\gamma_i\to1\) as the component approaches pure liquid. \(G^E=RT\sum_i n_i\ln\gamma_i\).
- **Positive deviation:**
  - Unlike attractions are weaker; \(\gamma_i>1\), \(P>P_{\rm ideal}\).
  - Commonly \(\Delta H_{\rm mix}>0\) and \(\Delta V_{\rm mix}>0\).
  - Examples: ethanol–acetone (ethanol H-bonding is disrupted); acetone–CS\(_2\).
- **Negative deviation:**
  - Unlike attractions are stronger; \(\gamma_i<1\), \(P<P_{\rm ideal}\).
  - Commonly \(\Delta H_{\rm mix}<0\), \(\Delta V_{\rm mix}<0\).
  - Examples: chloroform–acetone (C–H···O attraction); HNO\(_3\)–water.
- These signs are common, but not guaranteed. Non-ideal \(H,V\) depend on the mixture.
- Regular-solution model: \(\Delta H_{\rm mix}=nw x_Ax_B\), \(S^E=0\); \(w>0\) gives positive deviation; \(\ln\gamma_A=(w/RT)x_B^2\), \(\ln\gamma_B=(w/RT)x_A^2\).

### 2.2 Positive Deviations from Raoult's Law

- In a \(p_i\)-versus-\(x_i\) plot, actual partial-pressure curves lie above Raoult straight lines; total pressure may have a maximum.
- A large enough positive deviation gives a maximum-pressure, minimum-boiling azeotrope.

### 2.3 Negative Deviations from Raoult's Law

- Actual partial-pressure curves lie below Raoult lines; total pressure may have a minimum.
- A large enough negative deviation gives a minimum-pressure, maximum-boiling azeotrope.

| Mixture type | \(A-B\) attraction | Vapour pressure vs ideal | Typical \(\Delta H_{\rm mix}\) | Possible azeotrope |
|---|---|---|---|---|
| Ideal | similar to like pairs | same | 0 | none |
| Positive | weaker | higher | positive | \(P_{\max}\), minimum-boiling |
| Negative | stronger | lower | negative | \(P_{\min}\), maximum-boiling |

### 2.4 Henry's Law and Comparison with Raoult's Law

- For dilute solute \(B\), \(p_B=K_Hx_B\) as \(x_B\to0\); \(K_H\) has pressure units for this mole-fraction convention.
- Solvent tends to Raoult behaviour as \(x_A\to1\); solute tends to Henry behaviour at infinite dilution. \(K_H\) depends on temperature and convention.
- For an ideal solute, \(K_H=p_B^*\). Do not use the pure vapour pressure as the Henry constant for a non-ideal solute.
- **Henry's law:**
  - Uses: dissolved gas in beverages and gas solubility in blood/diving when pressure changes.
  - It fails when gas reacts or ionizes, at sufficiently high pressure, or in non-dilute conditions.

## 3. \(P\text{–}x/y\) and \(T\text{–}x/y\) Phase Diagrams of Ideal and Non-Ideal Solutions

### 3.1 Isothermal Vapour Pressure–Composition (\(P\text{–}x/y\)) Diagrams

- At fixed \(T\): bubble curve \(P(x_A)\) is pressure where liquid first forms vapour; dew curve \(P(y_A)\) is pressure where vapour first forms liquid.
- Above bubble curve: single liquid; below dew curve: single vapour; between: \(L+V\).
- A horizontal tie line at one \(T,P\) joins equilibrium \(x_A\) (liquid) and \(y_A\) (vapour). Overall composition \(z_A\) lies between them.

### 3.2 Isobaric Temperature–Composition (\(T\text{–}x/y\)) Diagrams

- At fixed \(P\): lower boundary is bubble/boiling curve (\(x_A\)); upper boundary is dew/condensation curve (\(y_A\)); between is \(L+V\).
- Placement reverses from \(P-x/y\): more volatile component has larger \(p_i^*\), lower pure boiling point, and greater vapour fraction.
- Read a tie line by drawing horizontal at the specified \(T\): intersections give coexisting phase compositions, not overall composition.
- Non-ideal curvature can create an azeotrope where bubble and dew curves meet at an interior \(x_A=y_A\).
  - Positive deviation gives a **minimum-boiling** point (temperature minimum).
  - Negative deviation gives a **maximum-boiling** point (temperature maximum).
  - Away from the azeotrope, horizontal tie-line endpoints still give \(x_A\) and \(y_A\).
  - At the azeotrope no enrichment occurs; ordinary fractional distillation cannot cross it.
- **Curve reading:** at fixed external pressure, a liquid feed boils at the lower/bubble curve.
  - Read equilibrium vapour composition at the dew-curve intersection on the same horizontal tie line.
  - Repeated stages move composition toward a pure end or azeotrope.

![Non-ideal temperature–composition curves with minimum- and maximum-boiling azeotropes](images/01_nonideal_txy.svg)

- On both non-ideal (T-x/y) sketches, pure-component ends and azeotrope are shared bubble/dew points.
  - Tie-line ends lie on their respective curves.
  - The separate symmetric positive-deviation pressure sketch has an interior total-pressure maximum at $(x_A=y_A=0.50)$.

### 3.3 Konowaloff's Rule and Vapour-Enrichment Analysis

- At fixed \(T\), vapour is richer in the component whose addition to liquid raises total vapour pressure:
  \[
  \operatorname{sgn}(y_B-x_B)=\operatorname{sgn}\!\left(\frac{dP}{dx_B}\right).
  \]
- Where \(P\) rises with added B, \(y_B>x_B\); where it falls, \(y_B<x_B\). At a pressure extremum \(y_B=x_B\): azeotrope.
- This predicts direction of simple/fractional distillation from \(P-x/y\) or \(T-x/y\) plots.

## 4. Distillation of Solutions

### 4.1 Simple Distillation vs Fractional Distillation

- Simple distillation = one vaporization/condensation equilibrium; useful when boiling points differ substantially or volatile solvent is removed from a nonvolatile impurity.
- Fractional distillation = repeated equilibrium stages plus counter-current reflux. At each stage vapour is richer in the more volatile component; condensate returns down the column and contacts rising vapour.
- On \(T-x/y\), trace alternating horizontal tie lines and vertical condensation/boiling steps. More steps (plates) sharpen separation.
- **Azeotropic distillation:**
  - At the azeotrope, \(x=y\). Ordinary distillation cannot cross this composition.
  - Minimum-boiling: the azeotrope distils first from a feed on either side.
  - Maximum-boiling: the non-azeotropic end tends to distil; the azeotrope remains.

### 4.2 Theoretical Plates and Separation Efficiency

- One theoretical plate = one ideal vapour–liquid equilibrium stage. \({\rm HETP}=L/N\), where packed height \(L\) is in m and \(N\) is plate count; smaller HETP means more efficient packing.
- Relative volatility: \(\alpha_{AB}=K_A/K_B=(y_A/x_A)/(y_B/x_B)\). For ideal Raoult mixture, \(\alpha_{AB}=p_A^*/p_B^*\), dimensionless; \(\alpha>1\) means A is more volatile.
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
  Each phase amount is the opposite-segment length divided by total tie-line length.
- **Example.** \(x_A=0.20,\ y_A=0.80,\ z_A=0.50\): liquid and vapour are each 50% of total. If \(z_A=0.35\), vapour fraction \(=(0.35-0.20)/(0.80-0.20)=0.25\).

### 5.2 Applicability, Phase Types, and Comparison with Ternary Systems

- Applies to binary two-phase tie lines when compositions use the same conserved basis (usually mole fraction); applies to \(L-V\) or \(L-L\) equilibrium.
- A ternary two-phase system also obeys the inverse-distance rule along its tie line in the composition triangle. Use the total composition and both tie-line endpoints on the same basis.
- For three coexisting phases, use two independent component balances plus the sum of phase fractions, or the equivalent triangle-area construction.

## 6. Azeotropes

### 6.1 Definition and Thermodynamic Condition of Existence

- Azeotrope: \(x_i=y_i\) for every component at specified pressure/temperature; boils at constant composition like a pure substance under that condition.
- For binary volatile mixtures, an interior extremum in total-pressure curve gives vapour and liquid compositions that coincide.

### 6.2 Minimum-Boiling (Positive) vs Maximum-Boiling (Negative) Azeotropes

- Positive deviation can give \(P_{\max},T_{\min}\), a minimum-boiling azeotrope (ethanol–water near ordinary pressure).
- Negative deviation can give \(P_{\min},T_{\max}\), a maximum-boiling azeotrope (HCl–water).
- Composition changes with pressure; distillation proceeds toward a pure end or azeotrope according to which side the feed occupies.

### 6.3 Methods for Breaking Azeotropes

- **Possible separation strategies:**
  - Change pressure (pressure swing) if azeotropic composition shifts enough.
  - Add entrainer to change relative volatility/form a heteroazeotrope.
  - Use extractive distillation with a selective high-boiling solvent.
  - Use membrane/pervaporation or chemical drying where appropriate.
- Method depends on pressure sensitivity, solvent recovery, product purity, and mixture chemistry; ordinary fractionation alone cannot pass the azeotrope.

## 7. Partial Miscibility of Liquids and Critical Solution Temperature (CST)

### 7.1 Thermodynamics of Partial Miscibility and Phase Equilibrium

- Two liquid phases form when one homogeneous liquid is less stable than two compositions. At equilibrium, chemical potentials of each component are equal across layers.
- Liquid–liquid tie-line endpoints \(x_A^{(1)},x_A^{(2)}\) are compositions of two layers; lever rule gives their amounts.
- In UCST systems, mutual solubility commonly increases with temperature as mixing entropy overcomes enthalpic separation.

### 7.2 Types of Critical Solution Temperature (CST / Consolute Temperature)

- **UCST:** above the upper consolute temperature, one liquid phase at all compositions; below it a miscibility gap exists (e.g. phenol–water).
- **LCST:** below lower consolute temperature, one liquid phase; above it a miscibility gap appears (e.g. triethylamine–water over its LCST range).
- Some systems have both UCST and LCST, with a miscibility gap between them.

![Schematic UCST, LCST and closed-loop miscibility diagrams](images/01_miscibility_cst.svg)

- **Anchor values:**
  - Phenol–water UCST ≈ 338.8 K (65.7°C), near 36% phenol.
  - Triethylamine–water LCST ≈ 291.5 K (18.4°C).
  - Nicotine–water has reported LCST ≈ 334 K and UCST ≈ 483 K; the high-temperature point requires pressure high enough to keep water liquid.
- **Tie line:**
  - Below a UCST or above an LCST, its endpoints give the compositions of the two liquid layers in equilibrium.
  - A mixture between the endpoints separates into two layers.
  - The lever rule gives the amount of each layer.

### 7.3 Effect of Impurities on Partial Miscibility and CST

- Impurity preferentially soluble in one layer commonly salts out the other component and lowers mutual solubility; an impurity soluble in both may increase it.
- Direction and magnitude of CST shift are system-specific; state partitioning/interactions before predicting a shift.
- **Phenol–water examples:**
  - 1% NaCl in the water-rich phase raises the UCST by about 12°C.
  - 1% sodium oleate, soluble in both phases, lowers the UCST by about 45°C.
  - These reported shifts are examples, not universal values.

## 8. Nernst Distribution Law and Solvent Extraction

### 8.1 Thermodynamic Derivation and Statement of Nernst Distribution Law

- At equilibrium, solute chemical potentials in immiscible phases are equal. For dilute solutions with the same molecular species, this gives constant partition ratio \(K_D=C_{\rm org}/C_{\rm aq}\) at fixed \(T\).
- Use identical concentration units in numerator and denominator. Ratio is independent of total solute only in dilute solutions with unchanged molecular form.

### 8.2 Limitations and Modifications for Association / Dissociation

- If solute associates in one phase, compare appropriate species: for \(2S\rightleftharpoons S_2\), \(C_{S_2,\rm org}/C_{S,\rm aq}^2\) may be constant, not \(C_{\rm org}/C_{\rm aq}\).
- Ionization, complex formation, pH, concentration, temperature, and mutual solvent solubility may change apparent distribution. State speciation or use total distribution ratio.

### 8.3 Applications of Nernst Distribution Law

- Partition chromatography; extraction of solute from aqueous to organic phase; estimating association/complexation; analytical separation via solvent and pH choice.
- A useful solvent is immiscible with feed, selective for target, chemically inert, recoverable, and appropriate for the application.

### 8.4 Solvent Extraction: Single-Step vs Multi-Step Extraction Efficiency

- Start with \(m_0\) solute in aqueous volume \(V_a\); extract using organic volume \(V_o\), \(K_D=C_o/C_a\).
- At equilibrium \(m_{\rm aq}=m_0\,V_a/(V_a+K_DV_o)\); fraction remaining \(q=V_a/(V_a+K_DV_o)\).
- **Repeated extraction:**
  - For \(n\) equal fresh portions \(v\): \(m_n/m_0=[V_a/(V_a+K_Dv)]^n\).
  - Several small extractions remove more than one extraction using the same total solvent volume.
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
