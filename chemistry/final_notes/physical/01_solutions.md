# Unit 1(c)(i): Solutions

> **Exam map:**
> - Ideal/non-ideal mixtures; vapour-pressure and phase diagrams.
> - Distillation, azeotropes and lever rule.
> - Partial miscibility and critical solution temperature (CST); distribution law and solvent extraction.
> - Activities: dimensionless; concentrations approximate activities only in dilute solutions.

## 1. Thermodynamics of Ideal Solutions and Raoult's Law

### 1.1 Definitions, Chemical Potential, and Ideal Solution Model

- An ideal solution obeys Raoult's law for every component at every composition, at the stated temperature and pressure.
- In the ideal model, $A-A$, $B-B$ and $A-B$ attractions are similar. Mixing causes no net change in interaction energy or volume.
- For component $i$, activity $a_i=x_i$, activity coefficient $\gamma_i=1$, and chemical potential $\mu_i(l)=\mu_i^*(l)+RT\ln x_i$.
- Ideal mixing: $\Delta H_{\rm mix}=\Delta V_{\rm mix}=0,\ \Delta S_{\rm mix}>0,\ \Delta G_{\rm mix}<0$ (both components present).
- Typical near-ideal pairs: benzene–toluene; $n$-hexane–$n$-heptane.

### 1.2 Raoult's Law for Volatile Binary Liquid Mixtures

- At fixed $T$, use the pure-component saturation pressures $p_A^*,p_B^*$; convert both to the same pressure unit before calculating $P=p_A+p_B$.
- Liquid composition $x_A+x_B=1$; equilibrium vapour $y_A+y_B=1$:
  $$
  p_A=x_Ap_A^*,\qquad p_B=x_Bp_B^*,\qquad P=p_A+p_B,\qquad y_i=p_i/P.
  $$
- $P=x_Ap_A^*+(1-x_A)p_B^*$: ideal $P-x_A$ bubble curve is linear.
- **Vapour composition:** $1/P=y_A/p_A^*+y_B/p_B^*$.
  - Calculation: $x_A\to p_A,p_B\to P\to y_A=p_A/P$.
  - Vapour richer in more volatile component (larger $p_i^*$).
- **Worked pattern at one temperature:**
  - Given: $x_A=0.40$, $p_A^*=80.0\ {\rm kPa}$, $p_B^*=40.0\ {\rm kPa}$.
  - Partial pressures: $p_A=32.0\ {\rm kPa}$, $p_B=24.0\ {\rm kPa}$.
  - Total: $P=56.0\ {\rm kPa}$; vapour: $y_A=32/56=0.571$.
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
  $$
  \Delta_{\rm mix}G=RT\sum_i n_i\ln x_i=nRT\sum_i x_i\ln x_i.
  $$
- $\Delta_{\rm mix}S=-(\partial\Delta G/\partial T)_{P,n}=-R\sum_i n_i\ln x_i>0$.
- From $\Delta G=\Delta H-T\Delta S$: $\Delta_{\rm mix}H=0$; from $(\partial G/\partial P)_T=V$: $\Delta_{\rm mix}V=0$. Hence $\Delta_{\rm mix}U=\Delta H-P\Delta V=0$.
- Equimolar binary mixture: per mole $\Delta_{\rm mix}S=R\ln2=5.76\ {\rm J\,mol^{-1}K^{-1}}$; at 298 K, $\Delta_{\rm mix}G=-RT\ln2=-1.72\ {\rm kJ\,mol^{-1}}$.

### 1.4 Worked Vapour-Pressure Numericals (Ideal Solutions)

- **Masses to vapour composition:**
  1. Mass → moles: $n_i=m_i/M_i$.
  2. $x_i=n_i/\sum n_i$ → Raoult law.
  3. $P=\sum p_i,\quad y_i=p_i/P$.
- **Reverse calculation:** $p_i=y_iP$; $x_i=p_i/p_i^*$. Check $\sum x_i=1$; failure → inconsistent data/model.
- **Repeated equilibrium condensation:** complete condensation: first vapour $y_i$ → next liquid $x_i$; recalculate vapour. Enrichment increases each stage.
- **Mixing functions:** use mole fractions in $\Delta G,\Delta S$; units: J or J mol$^{-1}$ K$^{-1}$, as appropriate.

## 2. Deviations from Raoult's Law — Non-Ideal Solutions & Henry's Law

### 2.1 Thermodynamic Basis of Non-Ideality (Activities and Excess Functions)

- Volatile liquid component, Raoult standard state: $a_i=\gamma_i x_i,\quad p_i=a_i p_i^*=\gamma_i x_i p_i^*$.
- Ideal: $\gamma_i=1$; pure-liquid limit: $\gamma_i\to1$. $G^E=RT\sum_i n_i\ln\gamma_i$.
- **Positive deviation:**
  - Weaker unlike attractions: $\gamma_i>1$, $P>P_{\rm ideal}$.
  - Commonly $\Delta H_{\rm mix}>0$ and $\Delta V_{\rm mix}>0$.
  - Examples: ethanol–acetone (ethanol H-bonding is disrupted); acetone–CS$_2$.
- **Negative deviation:**
  - Stronger unlike attractions: $\gamma_i<1$, $P<P_{\rm ideal}$.
  - Commonly $\Delta H_{\rm mix}<0$, $\Delta V_{\rm mix}<0$.
  - Examples: chloroform–acetone (C–H···O attraction); HNO$_3$–water.
- Mixing $H,V$ signs: common trends, not guaranteed; mixture-dependent.
- Regular-solution model: $\Delta H_{\rm mix}=nw x_Ax_B$, $S^E=0$; $w>0$ gives positive deviation; $\ln\gamma_A=(w/RT)x_B^2$, $\ln\gamma_B=(w/RT)x_A^2$.

### 2.2 Positive Deviations from Raoult's Law

- $p_i-x_i$: partial-pressure curves above Raoult lines; total pressure may have a maximum.
- Sufficient positive deviation → maximum-pressure, minimum-boiling azeotrope.

### 2.3 Negative Deviations from Raoult's Law

- Partial-pressure curves below Raoult lines; total pressure may have a minimum.
- Sufficient negative deviation → minimum-pressure, maximum-boiling azeotrope.

| Mixture type | $A-B$ attraction | Vapour pressure vs ideal | Typical $\Delta H_{\rm mix}$ | Possible azeotrope |
|---|---|---|---|---|
| Ideal | similar to like pairs | same | 0 | none |
| Positive | weaker | higher | positive | $P_{\max}$, minimum-boiling |
| Negative | stronger | lower | negative | $P_{\min}$, maximum-boiling |

### 2.4 Henry's Law and Comparison with Raoult's Law

- Dilute solute $B$: $p_B=K_Hx_B$ as $x_B\to0$; $K_H$: pressure units in mole-fraction convention.
- Solvent: Raoult limit $x_A\to1$; solute: Henry limit at infinite dilution. $K_H$ depends on temperature and convention.
- Ideal solute: $K_H=p_B^*$; non-ideal solute: do not assume this equality.
- **Henry's law:**
  - Uses: dissolved gas in beverages and gas solubility in blood/diving when pressure changes.
  - Failure: gas reaction/ionization, sufficiently high pressure, or non-dilute conditions.

## 3. $P\text{–}x/y$ and $T\text{–}x/y$ Phase Diagrams of Ideal and Non-Ideal Solutions

### 3.1 Isothermal Vapour Pressure–Composition ($P\text{–}x/y$) Diagrams

- At fixed $T$, the bubble curve gives the pressure at which a liquid first produces vapour; the dew curve gives the pressure at which vapour first produces liquid.
- Above the bubble curve: liquid; below the dew curve: vapour; between them: liquid and vapour coexist.
- A horizontal tie line at fixed $T,P$ joins the compositions of the equilibrium liquid $x_A$ and vapour $y_A$. Overall composition $z_A$ lies between them.

### 3.2 Isobaric Temperature–Composition ($T\text{–}x/y$) Diagrams

- At fixed $P$, the lower curve gives the liquid's bubble point; the upper curve gives the vapour's dew point. Liquid and vapour coexist between them.
- The phase arrangement is reversed compared with the $P-x/y$ diagram. The more volatile component has a larger $p_i^*$, lower pure boiling point and higher fraction in the vapour.
- Horizontal tie line at stated $T$: intersections give coexisting phase compositions, not overall composition.
- Non-ideal curvature can give an azeotrope: bubble and dew curves meet at interior $x_A=y_A$.
  - Positive deviation → **minimum-boiling** point (temperature minimum).
  - Negative deviation → **maximum-boiling** point (temperature maximum).
  - Away from azeotrope: horizontal tie-line endpoints give $x_A,y_A$.
  - Azeotrope: no enrichment; ordinary fractional distillation cannot cross it.
- **Curve reading:** fixed external pressure: liquid feed boils at lower/bubble curve.
  - Equilibrium vapour composition: dew-curve intersection on same horizontal tie line.
  - Repeated stages → pure end or azeotrope.

![Non-ideal temperature–composition curves with minimum- and maximum-boiling azeotropes](images/01_nonideal_txy.svg)

- Both non-ideal T–x/y sketches: pure-component ends and azeotrope are shared bubble/dew points.
  - Tie-line ends lie on their respective curves.
  - The separate symmetric positive-deviation pressure sketch has an interior total-pressure maximum at $(x_A=y_A=0.50)$.

### 3.3 Konowaloff's Rule and Vapour-Enrichment Analysis

- Fixed $T$: vapour enriched in component whose addition raises total pressure:
  $$
  \operatorname{sgn}(y_B-x_B)=\operatorname{sgn}\!\left(\frac{dP}{dx_B}\right).
  $$
- Adding B: $P\uparrow\Rightarrow y_B>x_B$; $P\downarrow\Rightarrow y_B<x_B$. Pressure extremum: $y_B=x_B$, azeotrope.
- Predicts simple/fractional distillation direction from $P-x/y$ or $T-x/y$ plots.

## 4. Distillation of Solutions

### 4.1 Simple Distillation vs Fractional Distillation

- Simple distillation: one vaporization/condensation equilibrium; useful for widely separated boiling points or volatile solvent + nonvolatile impurity.
- Fractional distillation: repeated equilibrium stages + counter-current reflux. Each stage enriches vapour in more volatile component; descending condensate contacts rising vapour.
- $T-x/y$: alternate horizontal tie lines and vertical condensation/boiling steps; more steps (plates) → sharper separation.
- **Azeotropic distillation:**
  - Azeotrope: $x=y$; ordinary distillation cannot cross this composition.
  - Minimum-boiling: azeotrope distils first from feed on either side.
  - Maximum-boiling: non-azeotropic end tends to distil; azeotrope remains.

### 4.2 Theoretical Plates and Separation Efficiency

- One theoretical plate = one ideal vapour–liquid equilibrium stage. ${\rm HETP}=L/N$: packed height $L$ (m), plate count $N$; lower HETP → more efficient packing.
- Relative volatility: $\alpha_{AB}=K_A/K_B=(y_A/x_A)/(y_B/x_B)$; ideal Raoult mixture: $\alpha_{AB}=p_A^*/p_B^*$. Dimensionless; $\alpha>1$: A more volatile.
- At total reflux, minimum-stage Fenske equation:
  $$
  N_{\min}=\frac{\ln[(x_{A,D}/x_{B,D})(x_{B,B}/x_{A,B})]}{\ln\alpha_{AB}}.
  $$
  $D$=distillate, $B$=bottoms; use mole ratios and constant-$\alpha$ approximation.
- **Example.** $\alpha=2.5,\ x_{A,D}=0.95,\ x_{A,B}=0.05$. $N_{\min}=\ln[(0.95/0.05)^2]/\ln2.5=6.42$, so at least 7 ideal stages; finite reflux requires more.

## 5. The Lever Rule

### 5.1 Derivation of the Lever Rule in Binary Two-Phase Regions

- Overall mole fraction $z_A$, phase compositions $x_A$ (liquid), $y_A$ (vapour):
  $n_L+n_V=n$, $nz_A=n_Lx_A+n_Vy_A$.
- Solve:
  $$
  \frac{n_L}{n_V}=\frac{y_A-z_A}{z_A-x_A},\quad
  \frac{n_L}{n}=\frac{y_A-z_A}{y_A-x_A},\quad
  \frac{n_V}{n}=\frac{z_A-x_A}{y_A-x_A}.
  $$
  Phase fraction = opposite-segment length / total tie-line length.
- **Example.** $x_A=0.20,\ y_A=0.80,\ z_A=0.50$: liquid and vapour are each 50% of total. If $z_A=0.35$, vapour fraction $=(0.35-0.20)/(0.80-0.20)=0.25$.

### 5.2 Applicability, Phase Types, and Comparison with Ternary Systems

- Binary two-phase tie lines: same conserved composition basis (usually mole fraction); applies to $L-V$ and $L-L$.
- Ternary two-phase system: inverse-distance rule along tie line in composition triangle; total composition and endpoints on same basis.
- Three coexisting phases: two independent component balances + sum of phase fractions; alternatively triangle-area construction.

## 6. Azeotropes

### 6.1 Definition and Thermodynamic Condition of Existence

- Azeotrope: $x_i=y_i$ for every component at specified pressure/temperature; constant-composition boiling like a pure substance under that condition.
- Binary volatile mixture: interior total-pressure extremum → equal liquid and vapour compositions.

### 6.2 Minimum-Boiling (Positive) vs Maximum-Boiling (Negative) Azeotropes

- Positive deviation → possible $P_{\max},T_{\min}$, minimum-boiling azeotrope (ethanol–water near ordinary pressure).
- Negative deviation → possible $P_{\min},T_{\max}$, maximum-boiling azeotrope (HCl–water).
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
- Liquid–liquid tie-line endpoints $x_A^{(1)},x_A^{(2)}$: layer compositions; lever rule → amounts.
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

- Equilibrium: equal solute chemical potentials in immiscible phases. Dilute solutions, same molecular species, fixed $T$: constant partition ratio $K_D=C_{\rm org}/C_{\rm aq}$.
- Same concentration units in both phases. Ratio independent of total solute only for dilute solutions with unchanged molecular form.

### 8.2 Limitations and Modifications for Association / Dissociation

- Association in one phase: compare appropriate species. For $2S\rightleftharpoons S_2$, $C_{S_2,\rm org}/C_{S,\rm aq}^2$ may be constant; $C_{\rm org}/C_{\rm aq}$ need not be.
- Apparent distribution depends on ionization, complex formation, pH, concentration, temperature and mutual solvent solubility; state speciation or use total distribution ratio.

### 8.3 Applications of Nernst Distribution Law

- Partition chromatography; extraction of solute from aqueous to organic phase; estimating association/complexation; analytical separation via solvent and pH choice.
- Useful solvent: immiscible with feed; target-selective, chemically inert, recoverable and suitable for the application.

### 8.4 Solvent Extraction: Single-Step vs Multi-Step Extraction Efficiency

- Initial solute $m_0$, aqueous volume $V_a$, organic extractant volume $V_o$; $K_D=C_o/C_a$.
- Equilibrium: $m_{\rm aq}=m_0\,V_a/(V_a+K_DV_o)$; fraction remaining $q=V_a/(V_a+K_DV_o)$.
- **Repeated extraction:**
  - For $n$ equal fresh portions $v$: $m_n/m_0=[V_a/(V_a+K_Dv)]^n$.
  - Several small extractions remove more solute than one extraction with the same total solvent volume.
- **Example:** $K_D=4,\ V_a=100\ {\rm mL}$.
  - One 50 mL extraction leaves $100/(100+200)=1/3$: 66.7% extracted.
  - Two fresh 25 mL portions leave $[100/(100+100)]^2=1/4$: 75% extracted.

## Additional concepts and applications

### Mole, formula and reaction stoichiometry

- **Amount:** $n=m/M$; $M$ molar mass.
- **Particles:** $N=nN_A$; $N_A=6.022\times10^{23}\;\mathrm{mol^{-1}}$.
- Gas: $pV=nRT$ at stated $T,P$; assume molar volume only when conditions given.
- **Empirical and molecular formula workflow:**
  1. Mass percentages → assume 100 g.
  2. Element masses → moles → divide by smallest mole amount.
  3. Scale to whole-number ratio → empirical formula.
  4. Calculate the dimensionless ratio $M_{\rm molecular}/M_{\rm empirical}$ using the same mass units for both molar masses. It should be a whole number; multiply every empirical-formula subscript by it.
- **Reaction workflow:**
  1. Balance equation.
  2. Convert amounts to moles.
  3. Divide each mole amount $n_i$ by its stoichiometric coefficient $\nu_i$.
  4. Smallest $n_i/\nu_i$ → limiting reagent.
  5. Limiting reagent coefficient ratio → product moles and theoretical yield.
  - Percent yield $=100(\text{actual}/\text{theoretical})$.

**Worked empirical and molecular formula:** a compound is 40.0% C, 6.7% H and 53.3% O; molar mass is 180 g mol$^{-1}$.

- In 100 g: $n_C=40.0/12.01=3.33$, $n_H=6.7/1.008=6.65$, $n_O=53.3/16.00=3.33$ mol; ratio $1:2:1$ gives empirical formula CH$_2$O.
- $M_{CH_2O}=30.03$ g mol$^{-1}$; $180/30.03\approx6$, so molecular formula = C$_6$H$_{12}$O$_6$.

**Worked limiting-reagent yield:** $\mathrm{N_2+3H_2\to2NH_3}$; react 28.0 g N$_2$ with 3.00 g H$_2$.

- $n(N_2)=28.0/28.02=0.999$ mol; $n(H_2)=3.00/2.016=1.49$ mol.
- Compare $n/\nu$: N$_2$, $0.999/1=0.999$; H$_2$, $1.49/3=0.497$. H$_2$ limits; N$_2$ remains in excess.
- $n(NH_3)=2(0.497)=0.994$ mol; theoretical yield $=0.994(17.03)=16.9$ g NH$_3$ (3 s.f.). Actual yield must be measured; it cannot exceed this ideal value.

### Concentration expressions

| Quantity | Definition | Best use / caution |
|---|---|---|
| Molarity ($c$ or $M$) | $n_{solute}/V_{solution}(L)$ | Changes with temperature because solution volume changes. |
| Molality ($m$) | $n_{solute}/m_{solvent}(kg)$ | Does not change with temperature; use it for $\Delta T_b,\Delta T_f$. |
| Mole fraction $x_i$ | $n_i/\sum n_i$ | Has no units; all mole fractions sum to 1. Use it in Raoult's and Henry's laws. |
| Mass fraction / % by mass | $m_i/m_{solution}$; multiply by 100 for % | Specify solute or solvent fraction. |
| % by volume | $100\,V_{solute}/V_{solution}$ | Use for liquid mixtures; volumes may contract/expand on mixing. |
| % mass/volume | grams solute per 100 mL final solution | State the final solution volume; do not substitute solvent volume. |
| ppm (dilute aqueous) | approximately mg solute/kg solution; often mg/L only when density $\approx1\,\mathrm{kg\,L^{-1}}$ | State approximation and matrix. |

- Dilution of same solute: $M_1V_1=M_2V_2$. Solute moles conserved; total volume need not be strictly additive.
- **Example.** Dissolve 10.0 g NaCl (58.44 g mol⁻¹) to make 250 mL of solution. Then $n=0.1711$ mol and $M=0.684$ mol L⁻¹.
- If you instead use exactly 250 g of water, the molality is $m=0.684$ mol kg⁻¹. Molality uses the mass of the solvent, not the mass of the final solution.
- Mixtures/analysis: convert solutes to moles → mole fractions or reaction stoichiometry.

### Solid solutions

- **Solid solutions:**
  - **Substitutional:** solute atoms replace atoms in the host lattice. This is favoured by similar atom size and crystal structure, and compatible valence. Cu–Ni alloys are a familiar example.
  - **Interstitial:** small atoms in lattice gaps, e.g. C in Fe, H in Pd.
  - A solid solution is one solid phase over a range of compositions. An ordered compound may instead have nearly fixed stoichiometry.

### Solvent extraction: practical points and example

- Select immiscible, chemically compatible solvents; consider recoverability, volatility and safety.
- **Example:** $K_D=4$, $V_a=100$ mL, total organic solvent = 100 mL.
  - One extraction leaves $100/(100+400)=0.20$ of the solute.
  - Two extractions with 50 mL each leave $[100/(100+200)]^2=0.111$.
- Ionizable solute: adjust pH to favor the neutral form. Multiple species: use the distribution ratio instead of simple $K_D$.
- Avoid emulsions; vent the separatory funnel often.

### Process operations

| Operation | What transfers | Simple equipment / design cue |
|---|---|---|
| Absorption | A gas solute moves into a liquid solvent. | Use a packed or tray column. Interfacial area and gas–liquid equilibrium control transfer. |
| Adsorption | A fluid species collects on a solid surface. | Use batch contact or a fixed bed. A breakthrough curve shows when the bed is becoming exhausted. Plan for regeneration or replacement. |
| Leaching | A soluble part of a solid feed moves into a solvent. | Agitate or percolate the mixture, then filter the solids. Countercurrent stages save solvent. Particle size and contact time matter. |
| Distillation | A volatile component moves between liquid and vapour. | A reboiler, trays/packing and condenser form the main equipment. Energy use and relative volatility determine the number of stages needed. |
| Equipment named in CHEM307 | Reactors; pumps; mills; extruders; emulsifiers/emulgators | Reactors need controlled mixing, heat removal and residence time. Pumps move fluids at the required flow and pressure. Mills reduce particle size but use power and can produce heat and dust. Extruders continuously mix and shape viscous materials. Emulgators use shear to disperse immiscible liquids. An emulsifier is the surfactant; an emulgator is the mixing device. |

- Scale-up changes mixing, heat/mass transfer, pressure drop, safety and residence-time distribution.
- Preserve controlling conditions where possible; increasing vessel size alone may fail.
- **Cleaner process choices:**
  - Use less and safer solvent; recover and reuse solvent.
  - Save energy through heat integration and prevent waste at its source.
  - Choose regenerable adsorbents and set safe operating limits.
