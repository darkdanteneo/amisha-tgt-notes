# Physical Chemistry: Syllabus-Bridge Supplement

> **Use with:** [14-chapter Physical Chemistry notes](../physical/README.md).
> - This supplement covers specific overlaps and gaps found in the curriculum crosswalk.
> - It does not replace the HPRCA exam chapters.
>
> **Scope labels:**
> - **Exam bridge:** extra support for a topic named in the HPRCA syllabus.
> - **School:** an added topic from HPBOSE Classes XI/XII.
> - **B.Sc. core:** an added topic from the 2018–19 comparison syllabus.
> - **M.Sc. core:** an added topic from HPU's common M.Sc. core.
> - **Optional:** SEC/DSE or specialist material; it is not part of every degree course.

## 1. Thermodynamics Foundations and Enthalpy Calculations

### 1.1 System, state variables and sign convention — School / B.Sc. core

- **System:** the part being studied. **Surroundings:** everything outside it. The boundary can be real or imaginary.
- **Types of system:**
  - Open: exchanges matter and energy with its surroundings.
  - Closed: exchanges energy, but not matter.
  - Isolated: exchanges neither.
- **Intensive properties** do not depend on the amount of material ($T,P,\rho$).
- **Extensive properties** change with the amount of material ($V,U,H,S$).
- A **state function** depends only on the system's current state ($U,H,S,G$), not on how it reached that state.
- Heat ($q$) and work ($w$) depend on the path taken.
- Chemistry sign convention:
  \[
  \Delta U=q+w,\qquad w=-P_{\rm ext}\Delta V\;\text{(reversible: }-\int P\,dV\text{)}.
  \]
  - Expansion: system does work; $w<0$. Compression: $w>0$.
  - Constant volume: $q_V=\Delta U$. Constant pressure with only $PV$ work: $q_P=\Delta H$.
- Enthalpy: $H=U+PV$; for ideal gases, $\Delta H=\Delta U+\Delta n_gRT$.
- **Heat capacity:**
  - Total: $C=q/\Delta T$.
  - Specific heat: $c=C/m$.
  - Molar heat capacity: $C_{m}=C/n$.
- Calorimeter balance:
  \[
  q_{\rm rxn}+q_{\rm solution}+q_{\rm cal}=0,
  \quad q_{\rm solution}=mc\Delta T,
  \quad q_{\rm cal}=C_{\rm cal}\Delta T.
  \]
- **Sign check:** if the solution warms, $q_{\rm solution}>0$. The reaction released heat, so $q_{\rm rxn}<0$.

**Quick calorimetry example:** 50.0 g water warms by 2.00 K; ignore cup heat capacity.

- $q_{\rm water}=50.0(4.184)(2.00)=418\,\mathrm J$.
- Thus reaction heat $q_{\rm rxn}=-418\,\mathrm J$; divide by reacted moles for molar enthalpy.
- For a real calorimeter, include $C_{\rm cal}\Delta T$. Do not omit this term in precise measurements.

**Solution-calorimetry example:**
- Dissolve 2.00 g KNO$_3$ ($M_r=101.10$ g mol$^{-1}$) in 100.0 g water.
- The solution cools by 1.13 K; $C_{\rm cal}=20$ J K$^{-1}$.
- Approximate the solution heat capacity by that of the water:

- $q_{\rm surr}=(100.0\times4.18+20)(-1.13)=-495$ J; therefore $q_{\rm rxn}=+495$ J.
- $n=2.00/101.10=0.0198$ mol; observed $\Delta_{\rm sol}H\approx+25.0$ kJ mol$^{-1}$ at this final concentration.
- This is an experimental value at a finite concentration.
- Heat loss, the solution's actual heat capacity and the chosen final concentration can all change the result.

### 1.2 Standard enthalpy terms and Hess cycles — School / B.Sc. core

| Quantity | Definition / exam cue |
|---|---|
| Formation, $\Delta_fH^\circ$ | Enthalpy change when 1 mol of a compound forms from its elements in their standard states. |
| Combustion, $\Delta_cH^\circ$ | Enthalpy change when 1 mol of a substance is completely oxidized in oxygen. |
| Atomization | Enthalpy change when 1 mol of gaseous atoms forms from an element or compound in its reference state. |
| Bond dissociation, $D(A-B)$ | Enthalpy needed to split 1 mol of gaseous A–B bonds evenly into radicals (homolytic cleavage); it is positive. |
| Solution / dilution | Enthalpy change when a stated amount dissolves, or when solvent is added to a stated solution. Give the amount and final concentration. |
| Hydration / lattice | Hydration: gaseous ions become hydrated. Lattice formation: gaseous ions form an ionic solid. State the sign convention used. |
| Neutralization | Enthalpy change for an acid–base reaction, often reported per mole of water formed. |
| Phase transition / ionization | Phase transition: a substance changes phase. Ionization: an electron is removed from a gaseous atom or ion. State the phase and charge. |

- **Hess's law:** $\Delta H$ does not depend on the reaction path.
  - Reverse a reaction: reverse the sign of $\Delta H$.
  - Multiply the equation: multiply $\Delta H$ by the same factor.
  - Add equations: add their enthalpy changes.
- Bond-enthalpy estimate:
  \[
  \Delta H_{\rm rxn}\approx\sum_{\text{bonds broken}}D-\sum_{\text{bonds formed}}D.
  \]
- Example $\mathrm{H_2+Cl_2\to2HCl(g)}$: using $D_{H-H}=436$, $D_{Cl-Cl}=243$, $D_{H-Cl}=431\;\mathrm{kJ\,mol^{-1}}$,
  $\Delta H\approx436+243-2(431)=-183\;\mathrm{kJ\,mol^{-1}}$.
- This gives an estimate. Tabulated mean bond enthalpies are averages, not exact values for each chemical environment.
- **Formation-enthalpy Hess cycle:**
  - Given $\Delta_fH^\circ[CO_2(g)]=-393.5$ kJ mol$^{-1}$ and $\Delta H^\circ[CO(g)+\tfrac12O_2(g)\to CO_2(g)]=-283.0$ kJ mol$^{-1}$.
  - Combine $\mathrm{C(graphite)+O_2\to CO_2}$ with the reverse of $\mathrm{CO+\tfrac12O_2\to CO_2}$:
  - $\Delta_fH^\circ[CO(g)]=-393.5-(-283.0)=-110.5$ kJ mol$^{-1}$.
- **Resonance-energy estimate:**
  - Benzene hydrogenation is about $-208$ kJ mol$^{-1}$.
  - Three isolated cyclohexene-like C=C bonds predict about $3(-120)=-360$ kJ mol$^{-1}$.
  - Stabilization relative to that localized-bond model is approximately $360-208=152$ kJ mol$^{-1}$.
  - This is a reference-model estimate, not a directly separable stored energy.
- **Integral vs differential enthalpy of solution:**
  - Integral enthalpy is reported per mole dissolved to a stated final concentration.
  - Differential enthalpy is the heat per infinitesimal mole added to a solution at a specified concentration.
  - Diluting $n_s$ moles from $c_i$ to $c_f$: $\Delta H_{\rm dil}=n_s[\Delta_{\rm sol}H_{\rm int}(c_f)-\Delta_{\rm sol}H_{\rm int}(c_i)]$, using the same reference state and temperature.
- Kirchhoff equation for temperature correction:
  \[
  \Delta_rH(T_2)=\Delta_rH(T_1)+\int_{T_1}^{T_2}\Delta_rC_p\,dT;
  \quad \Delta C_p=\sum\nu C_{p,\,products}-\sum\nu C_{p,\,reactants}.
  \]
  - If $\Delta C_p$ is nearly constant: $\Delta H(T_2)\approx\Delta H(T_1)+\Delta C_p(T_2-T_1)$.
  - Use kelvin for temperature differences; units of $\Delta C_p$ and $\Delta H$ must match.

### 1.3 First-law bridge to free energy — Exam bridge

- **First law:** energy is conserved. This law alone does not predict which way a change will occur.
- **Entropy:** for reversible heat transfer, $dS=\delta q_{rev}/T$.
- A spontaneous change in an isolated system has $\Delta S_{univ}>0$.
- At fixed $T,P$, $\Delta G=\Delta H-T\Delta S$.
- The forward change is spontaneous if $\Delta G<0$; the system is at equilibrium if $\Delta G=0$.
- At fixed $T,V$, the matching criterion is $\Delta A<0$ for Helmholtz energy $A=U-TS$.
- Use the [main thermodynamics chapters](../physical/08_chemical_thermodynamics_i.md) for Gibbs–Helmholtz and Clausius–Clapeyron derivations.
- Related practice cues in the different-post 26018 index:
  - Q14: affinity.
  - Q19: Gibbs–Helmholtz.
  - Q52: Clausius–Clapeyron.
  - These are not verified target-post keys.
- Different-post 26018 Q12 is an ionization-energy practice cue; it is not target-post weighting or a validated answer key.

## 2. General Chemical Equilibrium and Redox Toolkit

### 2.1 $K_c$, $K_p$, reaction quotient and shifts — School / B.Sc. core

- For $aA+bB\rightleftharpoons cC+dD$, write the equilibrium constants as:
  \[
  K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b};\qquad
  K_p=\frac{p_C^cp_D^d}{p_A^ap_B^b}.
  \]
  - Leave pure solids and pure liquids out of the expression.
  - Use equilibrium activities or concentrations, not initial values.
  - For an ideal-gas mixture, $K_x=\dfrac{x_C^cx_D^d}{x_A^ax_B^b}$ and $K_p=K_xP^{\Delta n_g}=K_c(RT)^{\Delta n_g}$.
  - $\Delta n_g=\sum\nu_{g,prod}-\sum\nu_{g,react}$.
  - These compact relations require consistent standard-state conventions.
  - For rigorous thermodynamics, use dimensionless activities.
- The reaction quotient $Q$ has the same form as $K$, but uses the current amounts. The system may not yet be at equilibrium.
  - If $Q<K$, the net reaction goes forward.
  - If $Q>K$, the net reaction goes in reverse.
  - If $Q=K$, the system is at equilibrium.
- **Example.** For $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$, $K_c=[NH_3]^2/([N_2][H_2]^3)$. If $[N_2]=0.10$ M, $[H_2]=0.50$ M and $[NH_3]=0.20$ M, then $Q=0.20^2/(0.10\times0.50^3)=3.2$. If $K_c=0.80$, $Q>K$: mixture shifts left.
- **Le Chatelier's principle:** a system shifts to reduce an imposed change.
  - Adding reactant or removing product shifts the reaction toward products. Adding product or removing reactant shifts it in reverse.
  - Compression (lower volume) favours the side with fewer gas moles. If both sides have the same number of gas moles, ideal-gas pressure change does not shift equilibrium.
  - Raising temperature shifts equilibrium in the endothermic direction. Temperature is the only change here that changes $K$.
  - A catalyst speeds up both directions. It does not change $K$, the equilibrium position or $\Delta G^\circ$.
  - Adding an inert gas at fixed volume does not change the reacting gases' partial pressures, so there is no ideal-gas shift.
  - At fixed total pressure, adding an inert gas increases volume. The reaction may then shift toward the side with more gas moles.

### 2.2 Redox balancing refresh — School support

- **Oxidation:** loss of electrons or an increase in oxidation number.
- **Reduction:** gain of electrons or a decrease in oxidation number.
- An oxidizing agent is reduced. A reducing agent is oxidized.
- Oxidation-number rules:
  - A free element has oxidation number 0.
  - A monatomic ion's oxidation number equals its charge.
  - The sum of oxidation numbers equals the total charge.
  - Oxygen is usually $-2$; in a peroxide it is $-1$.
  - Hydrogen is usually $+1$ with nonmetals and $-1$ in metal hydrides.
- **Half-reaction method in acid:**
  1. Balance atoms other than O and H.
  2. Balance O with H₂O, then H with H⁺.
  3. Balance charge with electrons.
  4. Make electron counts equal, then add and cancel terms.
- **In base:** first balance as if the solution were acidic. Add the same amount of OH⁻ to both sides to remove each H⁺. Then cancel extra water molecules.
- Example, acidic permanganate oxidation of Fe²⁺:
  \[
  \mathrm{MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O}
  \]
  \[
  \mathrm{5Fe^{2+}\to5Fe^{3+}+5e^-};\quad
  \mathrm{MnO_4^-+8H^++5Fe^{2+}\to Mn^{2+}+4H_2O+5Fe^{3+}}.
  \]
- **Check:** each side must have the same number of every atom and the same net charge.

## 3. Mole, Stoichiometry and Solutions

### 3.1 Mole, formula and reaction stoichiometry — School foundation

- **Amount of substance:** $n=m/M$, where $M$ is molar mass.
- **Number of particles:** $N=nN_A$, where $N_A=6.022\times10^{23}\;\mathrm{mol^{-1}}$.
- For a gas, use $pV=nRT$ at the given $T$ and $P$. Do not assume a molar volume unless the conditions are stated.
- **Empirical and molecular formula workflow:**
  1. Assume 100 g from the mass percentages.
  2. Convert each element to moles; divide by the smallest mole amount.
  3. Scale to whole-number ratios for the empirical formula.
  4. Divide the compound's molar mass by the empirical-formula mass. Multiply every subscript in the empirical formula by this result. Use the same units for both masses; the multiplier must be a whole number.
- **Reaction workflow:**
  1. Balance the equation.
  2. Convert each given amount to moles.
  3. Divide each mole amount $n_i$ by its stoichiometric coefficient $\nu_i$.
  4. The smallest $n_i/\nu_i$ identifies the limiting reagent.
  5. Use that reagent's coefficient ratio to find product moles and theoretical yield.
  - Percent yield $=100(\text{actual}/\text{theoretical})$.

**Worked empirical and molecular formula:** a compound is 40.0% C, 6.7% H and 53.3% O; molar mass is 180 g mol$^{-1}$.

- In 100 g: $n_C=40.0/12.01=3.33$, $n_H=6.7/1.008=6.65$, $n_O=53.3/16.00=3.33$ mol; ratio $1:2:1$ gives empirical formula CH$_2$O.
- $M_{CH_2O}=30.03$ g mol$^{-1}$; $180/30.03\approx6$, so molecular formula = C$_6$H$_{12}$O$_6$.

**Worked limiting-reagent yield:** $\mathrm{N_2+3H_2\to2NH_3}$; react 28.0 g N$_2$ with 3.00 g H$_2$.

- $n(N_2)=28.0/28.02=0.999$ mol; $n(H_2)=3.00/2.016=1.49$ mol.
- Compare $n/\nu$: N$_2$, $0.999/1=0.999$; H$_2$, $1.49/3=0.497$. H$_2$ limits; N$_2$ remains in excess.
- $n(NH_3)=2(0.497)=0.994$ mol; theoretical yield $=0.994(17.03)=16.9$ g NH$_3$ (3 s.f.). Actual yield must be measured; it cannot exceed this ideal value.

### 3.2 Concentration expressions — School / B.Sc. core

| Quantity | Definition | Best use / caution |
|---|---|---|
| Molarity ($c$ or $M$) | $n_{solute}/V_{solution}(L)$ | Changes with temperature because solution volume changes. |
| Molality ($m$) | $n_{solute}/m_{solvent}(kg)$ | Does not change with temperature; use it for $\Delta T_b,\Delta T_f$. |
| Mole fraction $x_i$ | $n_i/\sum n_i$ | Has no units; all mole fractions sum to 1. Use it in Raoult's and Henry's laws. |
| Mass fraction / % by mass | $m_i/m_{solution}$; multiply by 100 for % | Specify solute or solvent fraction. |
| % by volume | $100\,V_{solute}/V_{solution}$ | Use for liquid mixtures; volumes may contract/expand on mixing. |
| % mass/volume | grams solute per 100 mL final solution | State the final solution volume; do not substitute solvent volume. |
| ppm (dilute aqueous) | approximately mg solute/kg solution; often mg/L only when density $\approx1\,\mathrm{kg\,L^{-1}}$ | State approximation and matrix. |

- Dilution of same solute: $M_1V_1=M_2V_2$. It conserves solute moles; it does not mean total volume is always strictly additive.
- **Example.** Dissolve 10.0 g NaCl (58.44 g mol⁻¹) to make 250 mL of solution. Then $n=0.1711$ mol and $M=0.684$ mol L⁻¹.
- If you instead use exactly 250 g of water, the molality is $m=0.684$ mol kg⁻¹. Molality uses the mass of the solvent, not the mass of the final solution.
- For mixtures and analytical problems, first convert each solute amount to moles. Then use mole fractions or reaction stoichiometry.

### 3.3 Raoult, Henry and solid solutions — School foundation

- **Raoult's law:** for an ideal volatile component, $p_i=x_i p_i^\circ$. Total vapour pressure is the sum of the partial pressures.
- **Henry's law:** for a dilute gas dissolved in a liquid, one convention is $p_i=k_Hx_i$, so $k_H=p_i/x_i$.
  - State which convention you use; some tables define the constant as the reciprocal.
  - At fixed $T$, a higher gas partial pressure gives a roughly proportional increase in its dissolved mole fraction.
- **Solid solutions:**
  - **Substitutional:** solute atoms replace atoms in the host lattice. This is favoured by similar atom size and crystal structure, and compatible valence. Cu–Ni alloys are a familiar example.
  - **Interstitial:** small atoms fit into gaps in the lattice, such as C in Fe or H in Pd.
  - A solid solution is one solid phase over a range of compositions. An ordered compound may instead have nearly fixed stoichiometry.
- Reuse the existing [solution VLE figure](../physical/images/01_solution_vle.svg) and [miscibility/CST diagrams](../physical/images/01_miscibility_cst.svg). The main note gives the full nonideal/azeotrope treatment.

### 3.4 Colligative properties, $i$, and molar mass — School / Exam bridge

- For dilute solutions with nonvolatile solute:
  \[
  \frac{p^\circ-p}{p^\circ}=x_{solute}\;\text{(dilute)};\quad
  \Delta T_b=iK_bm;\quad \Delta T_f=iK_fm;\quad \Pi=iCRT.
  \]
- $K_b$ and $K_f$ are constants for the solvent. In $\Pi=CRT$, $C$ is the solute molarity; this equation assumes an ideal dilute solution.
- For an ideal binary solution with a nonvolatile solute, relative lowering equals the solute mole fraction. At low concentration, this gives the particle-count relation used in colligative-property problems.
- **Van't Hoff factor:** $i$ is the observed colligative effect divided by the ideal prediction for an undissociated solute.
  - Dissociation into $\nu$ particles: $i=1+\alpha(\nu-1)$.
  - Association into $n$-mers: $i=1-\alpha(1-1/n)$.
- Real electrolyte solutions can differ from this prediction. Interactions between ions make the effective particle count depend on concentration.
- $\Delta T_f=iK_fm$ molar-mass workflow:
  1. Find $m=\Delta T_f/(iK_f)$.
  2. Moles solute $=m\times kg$ solvent.
  3. $M_r=mass_{solute}/n_{solute}$.
- **Example:** dissolve 1.00 g of a nonelectrolyte in 100.0 g of water. Let $\Delta T_f=0.186$ K and $K_f=1.86$ K kg mol⁻¹.
  - Then $m=0.100$, $n=0.0100$ mol and $M_r=100$ g mol⁻¹.
  - If fully dissociated with $i=2$, $m=0.0500$ and $n=0.00500$ mol; apparent $M_r=200$ unless $i$ is included.
- Related practice cues (different post, not target weighting): 26018 Q21 (ideal vapour pressure), Q31 (weak-acid $K_a$ and degree of dissociation $\alpha$); use the original paper image because the index can omit notation.
- Reuse [colligative-properties diagram](../physical/images/08_colligative.svg); detailed thermodynamic derivations are in Physical Ch. 8.

## 4. Electrolysis, Batteries, Fuel Cells and Corrosion

### 4.1 Faraday laws — School foundation

- Electrolysis uses electrical energy to drive a chemical change.
- Which reaction occurs at an electrode depends on its potential, concentration and overpotential (the extra potential needed to drive the reaction at a useful rate).
- **Faraday's first law:** deposited or consumed mass $m$ is proportional to charge $Q$.
- **Faraday's second law:** for the same charge, deposited masses are proportional to their equivalent weights.
- Combined equation:
  \[
  Q=It,\qquad n_{e^-}=Q/F,\qquad m=\frac{ItM}{zF},
  \]
  where $F=96485\;\mathrm{C\,mol^{-1}}$, $M$ is molar mass, and $z$ is the number of electrons per formula unit deposited.
- **Example.** Cu²⁺ + 2e⁻ → Cu, $I=1.93$ A for 1000 s:
  $m=1.93(1000)(63.55)/(2\times96485)=0.636$ g Cu (ideal current efficiency).
- If current efficiency is $\eta_c$, multiply the ideal mass by $\eta_c$ expressed as a fraction.
- To find a gas volume, first calculate $n=It/(zF)$, then use the stated gas conditions.

### 4.2 Representative cells — School foundation

| Cell | Main electrode reactions / total reaction | What to remember |
|---|---|---|
| Dry (Leclanché) cell | Anode: $\mathrm{Zn\to Zn^{2+}+2e^-}$. Simplified cathode: $\mathrm{2MnO_2+2NH_4^++2e^-\to Mn_2O_3+2NH_3+H_2O}$. Approximate net: $\mathrm{Zn+2MnO_2+2NH_4Cl\to ZnCl_2+Mn_2O_3+2NH_3+H_2O}$. | Zinc container is anode; carbon rod collects current; MnO$_2$ is depolarizer; NH$_4$Cl/ZnCl$_2$ paste is electrolyte. Primary, about 1.5 V; products vary by cell chemistry. |
| Lead–acid accumulator, discharge | Anode: $\mathrm{Pb+SO_4^{2-}\to PbSO_4+2e^-}$. Cathode: $\mathrm{PbO_2+4H^++SO_4^{2-}+2e^-\to PbSO_4+2H_2O}$. Net: $\mathrm{Pb+PbO_2+2H_2SO_4\to2PbSO_4+2H_2O}$. | Secondary; ~2.0 V per cell; recharge reverses the net reaction; acid concentration falls on discharge. |
| H₂–O₂ fuel cell (alkaline example) | Anode: $\mathrm{H_2+2OH^-\to2H_2O+2e^-}$. Cathode: $\mathrm{\tfrac12O_2+H_2O+2e^-\to2OH^-}$. Net: $\mathrm{H_2+\tfrac12O_2\to H_2O}$. | Reactants continuously fed; catalyst/electrolyte matter; efficiency is not limited by Carnot heat-engine conversion. |

- The [electrochemistry notes](../physical/04_electrochemistry_i.md) and [cell/measurement figures](../physical/images/05_cells_potentiometer.svg) show electron flow and the role of a salt bridge.
- Dry-cell and fuel-cell reactions depend on the design. Before writing half-reactions, check which cell and electrolyte the question names.

### 4.3 Corrosion: oxygenated neutral-water iron — School foundation

- Corrosion is the electrochemical oxidation of a metal, paired with a reduction reaction at the cathode.
- On a wet metal surface, small regions act as local anodes and cathodes.
- Iron anode: $\mathrm{Fe\to Fe^{2+}+2e^-}$.
- Neutral/alkaline oxygen cathode: $\mathrm{O_2+2H_2O+4e^-\to4OH^-}$.
- Then $\mathrm{Fe^{2+}+2OH^-\to Fe(OH)_2}$.
- Further oxidation and hydration produce a mixture of hydrated iron(III) oxides called rust. Rust is porous, so it does not protect (passivate) the iron underneath.
- Corrosion speeds up in the presence of water/electrolytes, oxygen, acidic conditions or contact with a different metal.
- Cracks and crevices can trap electrolyte and speed local corrosion.
- **Corrosion prevention:**
  - Barrier coatings and galvanizing (a sacrificial Zn layer).
  - Cathodic protection using sacrificial Mg/Zn or impressed current.
  - Inhibitors and suitable alloys/passive films.
- Paint and sacrificial protection work differently. Paint blocks the electrolyte; the sacrificial metal oxidizes in preference to the protected metal.

## 5. Elementary Chemical Kinetics

### 5.1 Rate, order, molecularity and units — School / B.Sc. core

- For $aA+bB\to products$, the rate of disappearance is $r=-(1/a)d[A]/dt=-(1/b)d[B]/dt$.
- Find the rate law from experiments: $r=k[A]^m[B]^n$.
- The overall reaction order is $m+n$. It need not match the equation's stoichiometric coefficients.
- **Molecularity** is the number of reactant particles in one elementary step. It is a whole number and is not assigned to an overall multistep reaction.
- Rate-constant units depend on the overall order:
  - Order 0: mol L⁻¹ s⁻¹.
  - Order 1: s⁻¹.
  - Order 2: L mol⁻¹ s⁻¹.
- Average rate over a time interval differs from the instantaneous rate (the tangent to the concentration–time curve).
- Comparing initial rates helps find the concentration exponents in the rate law.

**Initial-rates example.** Measured rates for $A+B\to P$:

| Run | $[A]_0$ (M) | $[B]_0$ (M) | $r_0$ (M s$^{-1}$) |
|---|---:|---:|---:|
| 1 | 0.10 | 0.10 | $2.0\times10^{-4}$ |
| 2 | 0.20 | 0.10 | $8.0\times10^{-4}$ |
| 3 | 0.20 | 0.20 | $1.6\times10^{-3}$ |

- Runs 1→2: doubling $[A]$ at fixed $[B]$ makes rate $4\times$; order in $A=2$.
- Runs 2→3: doubling $[B]$ at fixed $[A]$ makes rate $2\times$; order in $B=1$.
- $r=k[A]^2[B]$; $k=(2.0\times10^{-4})/(0.10^2\times0.10)=0.20$ M$^{-2}$ s$^{-1}$ (overall order 3).

### 5.2 Integrated laws and half-lives

| Order for a single reactant $A\to P$ | Integrated law | Half-life | Diagnostic plot |
|---|---|---|---|
| Zero | $[A]_t=[A]_0-kt$ | $t_{1/2}=[A]_0/(2k)$ | $[A]$ vs $t$; slope $-k$ |
| First | $\ln([A]_0/[A]_t)=kt$ | $t_{1/2}=\ln2/k$ | $\ln[A]$ vs $t$; slope $-k$ |
| Second, $2A\to P$ convention $-d[A]/dt=k[A]^2$ | $1/[A]_t-1/[A]_0=kt$ | $t_{1/2}=1/(k[A]_0)$ | $1/[A]$ vs $t$; slope $k$ |

- Check the second-order convention. If disappearance is written $-d[A]/dt=2k[A]^2$, the factor of 2 changes the integrated equation. Use the rate-law definition given in the question.
- **First-order example.** 75% reacted in 20 min means 25% remains, so $\ln(4)=kt$, $k=0.0693\;\mathrm{min^{-1}}$, $t_{1/2}=10.0$ min.
- If $A$ and $B$ start at unequal concentrations, do not use the simple $1/[A]$ form. Integrate the actual rate law or use initial-rate/graphical methods.

### 5.3 Arrhenius, collision theory and factors

- Arrhenius relation:
  \[
  k=Ae^{-E_a/(RT)};\qquad \ln k=\ln A-\frac{E_a}{RT};\qquad
  \ln\left(\frac{k_2}{k_1}\right)=\frac{E_a}{R}\left(\frac1{T_1}-\frac1{T_2}\right).
  \]
- On a plot of $\ln k$ against $1/T$, the slope is $-E_a/R$. Use kelvin and natural logarithms.
- On a plot of $\log_{10}k$ against $1/T$, the slope is $-E_a/(2.303R)$.
- **Temperature example.** $E_a=50.0\;\mathrm{kJ\,mol^{-1}}$, $T_1=300$ K, $T_2=310$ K:
  $k_2/k_1=\exp[(50000/8.314)(1/300-1/310)]\approx1.91$.
- **Collision theory:** rate depends on collision frequency, the fraction of collisions with energy $\ge E_a$, and the orientation factor.
- Activation energy alone does not describe orientation or solvent effects.
- **Activated-complex (Eyring) equation** for a unimolecular (one-molecule) first-order step:
  \[
  k=\kappa\frac{k_BT}{h}\exp\left(-\frac{\Delta G^\ddagger}{RT}\right)
  =\kappa\frac{k_BT}{h}\exp\left(\frac{\Delta S^\ddagger}{R}\right)\exp\left(-\frac{\Delta H^\ddagger}{RT}\right).
  \]
  - $\kappa$ is the transmission coefficient: the fraction of transition-state crossings that lead to products. Ideal transition-state theory often uses $\kappa\approx1$.
  - $\Delta G^\ddagger=\Delta H^\ddagger-T\Delta S^\ddagger$.
  - A bimolecular step needs standard-state concentration factors to give the right units. Do not use this first-order form unchanged.
- **Rate-affecting conditions:**
  - Concentration/pressure: more particles per volume → more encounters.
  - Temperature: larger high-energy fraction.
  - A catalyst provides an alternative pathway with a lower barrier.
  - More surface area speeds a heterogeneous reaction (one with reactants in different phases).
  - Solvent/pH/light may alter mechanism/speciation.
- Equilibrium and kinetics describe different things. $K$ gives the equilibrium ratio; $k$ describes how quickly equilibrium is reached.
- A catalyst changes the rate, not $K$.
- Study the exam-level complex reactions in [Physical Ch. 7](../physical/07_kinetics_of_complex_reactions.md). Review the school/B.Sc. rate laws here first if needed.

## 6. Gas Kinetic Theory, Surface Tension and Viscosity

### 6.1 Molecular speeds and mean free path — B.Sc. core

- **Ideal kinetic model:** molecules are treated as points.
  - They move in random straight lines between collisions.
  - Collisions are elastic.
  - Forces between molecules are negligible except during collisions.
- Gas pressure comes from molecules transferring momentum to the container walls. The kinetic relation is:
  \[
  p=\tfrac13\rho c_{rms}^2;\qquad
  c_{rms}=\sqrt{3RT/M},\quad c_{avg}=\sqrt{8RT/\pi M},\quad c_{mp}=\sqrt{2RT/M}.
  \]
  Thus $c_{mp}<c_{avg}<c_{rms}$; use molar mass $M\;\mathrm{kg\,mol^{-1}}$ with $R$.
- As $T$ rises, the Maxwell speed distribution broadens and shifts toward higher speeds.
- At the same $T$, a lighter gas has a distribution shifted toward higher speeds.
- The area under the curve gives the total number or fraction of molecules.
- ![Maxwell–Boltzmann speed distributions at two temperatures](images/phys_maxwell_speeds.svg)
- Q20 tests the relation between entropy and multiplicity: $W=\exp(S/k_B)$.
- See the [statistical-thermodynamics chapter](../physical/13_statistical_thermodynamics.md) for the difference between multiplicity and the Boltzmann population factor.
- Van der Waals equation for $n$ mol:
  \[
  \left(p+\frac{a n^2}{V^2}\right)(V-nb)=nRT.
  \]
  - $a$ corrects for attractions between molecules.
  - $b$ accounts for the volume occupied by molecules (excluded volume).
  - At the critical point (molar form): $V_{m,c}=3b$, $p_c=a/(27b^2)$, $T_c=8a/(27Rb)$, $Z_c=3/8$.
- For hard-sphere molecules of diameter $d$ and number density $N/V$, the mean free path is:
  \[
  \lambda=\frac{1}{\sqrt2\pi d^2(N/V)}=\frac{k_BT}{\sqrt2\pi d^2p}.
  \]
- **Scale check.** At 300 K, 1 bar, $d\approx0.37$ nm, $\lambda\approx7\times10^{-8}$ m (about 70 nm). Higher pressure shortens $\lambda$; higher T at fixed pressure lengthens it.

### 6.2 Surface tension — B.Sc. core

- **Surface tension:** $\gamma=F/L=dW/dA$; its units are N m⁻¹ or J m⁻².
- Molecules at a surface have excess free energy. Surfactants lower water's $\gamma$.
- Young–Laplace pressure: liquid drop $\Delta p=2\gamma/r$; soap bubble has two surfaces, $\Delta p=4\gamma/r$.
- Capillary rise/depression for circular tube:
  \[
  h=\frac{2\gamma\cos\theta}{\rho gr}.
  \]
  Water in clean glass wets ($\theta<90^\circ$), so it rises; mercury/nonwetting surfaces have $\cos\theta<0$ and show depression.
- Common measurement methods include capillary rise, drop weight or drop number with a stalagmometer, and the du Noüy ring.
- Control temperature and cleanliness. Even a trace of surfactant can affect a surface-tension result.

### 6.3 Viscosity and flow — B.Sc. core

- For a Newtonian fluid, dynamic viscosity is $\eta=\tau/(du/dy)$, measured in Pa·s.
- Kinematic viscosity is $\nu=\eta/\rho$, measured in m² s⁻¹.
- Poiseuille laminar flow through capillary:
  \[
  \frac{V}{t}=\frac{\pi r^4\Delta p}{8\eta l}.
  \]
  Flow depends on the fourth power of the capillary radius, so calibrating that radius is essential.
- At low Reynolds number, Stokes drag on a small sphere is $F_d=6\pi\eta r v$.
- Falling-sphere viscometry requires terminal speed and suitable corrections for the tube walls.
- Ostwald viscometer (same instrument): $\eta_1/\eta_2\approx\rho_1t_1/(\rho_2t_2)$; use calibration/temperature control and laminar-flow conditions.
- In liquids, $\eta$ usually decreases as $T$ rises because molecules flow past one another more easily.
- In gases, $\eta$ usually increases as $T$ rises because molecular momentum transport increases.

## 7. Phase Rule and Binary Phase Diagrams

### 7.1 Derivation and degrees of freedom — Exam bridge / B.Sc. core / M.Sc. core

- **Phase:** a physically distinct, uniform region that can be separated mechanically. Ice and liquid water are two phases.
- **Component $C$:** the smallest number of independent chemical substances needed to describe every phase. Reactions can make $C$ smaller than the number of species.
- **Degree of freedom $F$:** the number of independent intensive variables that can change without changing the number of phases.
- For $P$ phases and $C$ components:
  - Independent intensive variables before equilibrium constraints: $T,P$ plus $P(C-1)$ independent composition variables, totaling $2+P(C-1)$.
- For each component, equilibrium across phases requires the same chemical potential (tendency to transfer) in each phase. This gives $C(P-1)$ equalities.
  - Therefore $F=[2+P(C-1)]-C(P-1)=2+C-P$ (Gibbs phase rule).
- If pressure fixed: $F'=C-P+1$. If both $T,P$ are fixed: $F''=C-P$.
- **Reacting system using species count:** $F=2+S-r-P$.
  - $S$: number of species; $r$: number of independent reaction/other constraints.
  - Equivalently, use independent components $C=S-r$.
- **Examples for a pure substance:** phases are not components.
  - Three phases: $C=1,P=3$, so $F=0$ at the invariant triple point.
  - One phase: $F=2$.

### 7.2 Binary systems and lever rule

- At fixed $P$, a binary system has $F'=3-P$: one phase → 2 variables; two phases → 1; three-phase invariant point → 0.
- On a $T$–composition diagram at fixed pressure, horizontal tie-line endpoints give coexisting phase compositions $x_\alpha,x_\beta$; overall composition $z$ gives amounts:
  \[
  \frac{n_\alpha}{n_\beta}=\frac{x_\beta-z}{z-x_\alpha};\quad
  f_\alpha=\frac{x_\beta-z}{x_\beta-x_\alpha};\quad
  f_\beta=\frac{z-x_\alpha}{x_\beta-x_\alpha}.
  \]
- **Example.** $x_\alpha=0.20,x_\beta=0.80,z=0.50$: equal phase amounts. If total is 10 mol, each phase has 5 mol.
- The lever rule is a mass-balance ratio along the tie line.
- Use it to find phase amounts only after the equilibrium composition of each phase is known.
- This single tie-line form does not apply directly to ternary diagrams.
- Related proxy stem: Teacher 26018 Q55 asks which data the lever rule needs; the index is a different-post cue, not a validated target item.

![Schematic binary eutectic phase diagram](images/phys_binary_eutectic.svg)

### 7.3 Canonical diagrams and what to read

| System / diagram | Phases and invariant/equilibrium cue |
|---|---|
| Pure water | $C=1$. Ice, liquid, vapour coexist at triple point: $P=3,F=0$. Fusion line slopes negatively because ice is less dense than liquid water. |
| Sulphur | $C=1$; rhombic and monoclinic solid allotropes, liquid and vapour; diagram has transition/melting/boiling boundaries and triple points. At fixed P, apply $F'=2-P$. |
| Pb–Ag / simple binary eutectic | Two liquidus curves meet at eutectic $E$; at $E$: $L+\alpha+\beta$, fixed $T,x_E$ at fixed $P$. Cooling curves show arrests at liquidus crossing and eutectic halt. |
| NaCl–H₂O | Binary solution with ice/aqueous solution and salt-containing solids; eutectic (cryohydric) point is three-phase and invariant at fixed P. Some diagrams also include hydrate/peritectic regions; read the actual given diagram. |
| Mg–Zn | Binary metallic system; inspect for terminal solid solutions/intermetallic compounds and liquidus/eutectic/peritectic features. Count only phases actually present at the stated point; use the diagram rather than assuming a simple eutectic. |
| Partially miscible liquids | Two liquid phases in miscibility gap; tie-line ends are conjugate compositions. At fixed $T,P$, both phase compositions are fixed; overall composition changes relative amounts. UCST/LCST marks merging of liquid phases. |

- Existing figures: [one-component water phase boundary](../physical/images/08_phase_equilibrium.svg), [UCST/LCST miscibility](../physical/images/01_miscibility_cst.svg), [binary VLE](../physical/images/01_solution_vle.svg).
- In a two-phase region, the bulk composition is not the composition of either phase.
- PYQ cue: 26018 Q55 lever rule. Target syllabus lists partial miscibility/CST, diagrams and phase compositions, but does not explicitly name Gibbs phase rule; include this as a supporting formula.

## 8. Separation Processes: Distillation, Extraction and Industry

### 8.1 Distillation and solvent extraction — B.Sc. process supplement

- **Distillation:** when components have different volatilities, the vapour is richer in the more volatile component.
- A fractionating column repeats vapour–liquid equilibration. Use a VLE diagram to read bubble-point and dew-point compositions.
- **Simple distillation:** widely separated boiling points or volatile product from nonvolatile material.
- **Fractional distillation:** closer boiling points.
- **Azeotrope:** vapour and liquid compositions are equal at the azeotropic point; ordinary fractionation cannot cross that limit.
- **Solvent extraction:** choose a solvent that does not mix with the first solvent and dissolves the solute selectively.
- It must form two layers, be chemically compatible and recoverable, and have suitable volatility and safety properties.
- For dilute neutral solute $S$, the distribution law is $K_D=C_{org}/C_{aq}$ at fixed $T$.
- This form assumes the same molecular species is present in both phases, with no association or ionization. For aqueous volume $V_a$ and organic volume $V_o$:
  \[
  \text{fraction left after one extraction}=\frac{V_a}{V_a+K_DV_o};
  \quad \text{after }n\text{ equal extractions}=
  \left(\frac{V_a}{V_a+K_D(V_o/n)}\right)^n.
  \]
- **Example:** $K_D=4$, $V_a=100$ mL, total organic solvent = 100 mL.
  - One extraction leaves $100/(100+400)=0.20$ of the solute.
  - Two extractions with 50 mL each leave $[100/(100+200)]^2=0.111$.
  - Under ideal partition conditions, splitting the solvent into smaller portions extracts more solute.
- For an ionizable solute, adjust pH to favour its neutral form.
- If several species are present, use a distribution ratio instead of the simple $K_D$.
- Avoid emulsions. Vent the separatory funnel often.

### 8.2 Process operations — B.Sc. SEC enrichment

| Operation | What transfers | Simple equipment / design cue |
|---|---|---|
| Absorption | A gas solute moves into a liquid solvent. | Use a packed or tray column. Interfacial area and gas–liquid equilibrium control transfer. |
| Adsorption | A fluid species collects on a solid surface. | Use batch contact or a fixed bed. A breakthrough curve shows when the bed is becoming exhausted. Plan for regeneration or replacement. |
| Leaching | A soluble part of a solid feed moves into a solvent. | Agitate or percolate the mixture, then filter the solids. Countercurrent stages save solvent. Particle size and contact time matter. |
| Distillation | A volatile component moves between liquid and vapour. | A reboiler, trays/packing and condenser form the main equipment. Energy use and relative volatility determine the number of stages needed. |
| Equipment named in CHEM307 | Reactors; pumps; mills; extruders; emulsifiers/emulgators | Reactors need controlled mixing, heat removal and residence time. Pumps move fluids at the required flow and pressure. Mills reduce particle size but use power and can produce heat and dust. Extruders continuously mix and shape viscous materials. Emulgators use shear to disperse immiscible liquids. An emulsifier is the surfactant; an emulgator is the mixing device. |

- Scale-up changes mixing, heat and mass transfer, pressure drop, safety and residence-time distributions.
- Where possible, preserve the conditions that control these effects. Simply making the vessel larger may not work.
- **Cleaner process choices:**
  - Use less and safer solvent; recover and reuse solvent.
  - Save energy through heat integration and prevent waste at its source.
  - Choose regenerable adsorbents and set safe operating limits.
- Separate chemistry from commercial claims: SEC extension covers process principles, equipment, scale-up, clean technology and IP awareness; this is not required by the printed HPRCA topic list.

## 9. Non-equilibrium Thermodynamics and Colloids

### 9.1 Near-equilibrium transport and electrokinetics — M.Sc. core

- At equilibrium, there is no net flux.
- A gradient in chemical, electrical or thermal potential can drive transport.
- Near equilibrium, fluxes often follow this linear phenomenological relation (a measured, macroscopic relation):
  \[
  J_i=\sum_j L_{ij}X_j,\qquad \dot{s}_{\rm prod}=\sum_iJ_iX_i\ge0,
  \]
- Here $J_i$ are fluxes and $X_i$ are their conjugate driving forces (the matching thermodynamic forces; often gradients).
- $L_{ij}$ are transport coefficients. $\dot{s}_{\rm prod}$ is the rate of entropy production per unit volume.
- Keep the chosen sign convention for forces consistent.
- **Examples:** a temperature gradient drives heat flux; a chemical-potential gradient drives diffusion; an electrochemical-potential gradient drives ionic current.
- Coupled fluxes can create cross-effects. Onsager reciprocal relations apply when microscopic reversibility and the required symmetry conditions hold.
- **Electrokinetic terms** describe motion involving a charged surface and its liquid double layer:
  - Electro-osmosis: electric field moves liquid relative to fixed charged surface.
  - Electrophoresis: field moves charged particles relative to liquid.
  - Streaming potential: pressure-driven flow carries diffuse-layer charge, creating an opposing voltage.
  - Sedimentation potential: moving particles drag their counterion atmosphere and generate voltage.
- For one fixed geometry, volume flow $Q$ and current $I$ can be linked to pressure and voltage differences.
- The coefficients include the geometry and length of the system:
  \[
  \begin{pmatrix}Q\\ I\end{pmatrix}=
  \begin{pmatrix}L_{pp}&L_{pV}\\L_{Ip}&L_{IV}\end{pmatrix}
  \begin{pmatrix}\Delta P\\\Delta V\end{pmatrix}.
  \]
- **Open circuit** ($I=0$): $\Delta V_{str}/\Delta P=-L_{Ip}/L_{IV}$.
  - The resulting voltage opposes pressure-driven transport of net diffuse-layer charge.
- **Blocked flow** ($Q=0$): $\Delta P_{eo}/\Delta V=-L_{pV}/L_{pp}$.
  - The induced pressure opposes electro-osmotic flow.
- Onsager reciprocity makes the cross-coefficients equal only when fluxes and forces use the correct conjugate normalization (a matching choice of definitions and units).
- Reversing the voltage or pressure direction changes the signs.
- For a thin double layer and a weak field, the Helmholtz–Smoluchowski mobility magnitude is:
  \[
  |\mu_e|=|v/E|\approx\epsilon|\zeta|/\eta,
  \]
- Here $\epsilon$ is permittivity, $\zeta$ is zeta potential and $\eta$ is viscosity.
- Geometry, ionic strength and double-layer thickness determine whether this relation applies.
- **Capillary assumptions:**
  - Long tube with radius $a$ and length $L$.
  - Thin double layer; low Reynolds number; negligible surface conduction.
  - Electro-osmotic flow: $u_{eo}/E=-\epsilon\zeta/\eta$ with $E=-\nabla\phi$ (field points toward decreasing potential).
  - Open-circuit streaming-potential magnitude: $|\Delta V_{str}/\Delta P|=\epsilon|\zeta|/(\eta\kappa)$, with bulk conductivity $\kappa$.
  - The sign depends on wall charge, electrode orientation and the definitions of $\Delta P$ and $\Delta V$. State the convention before assigning a sign.
- Pressure-driven mean flow in the same capillary: $\bar u_p=-a^2\nabla P/(8\eta)$ (Poiseuille).
- These relations fail if the double layer is not thin compared with $a$, surface conduction is important, or the liquid is strongly non-Newtonian.

### 9.2 Colloid stability and electrical double layer — M.Sc. core

- A **colloid** contains dispersed particles, often about 1 nm–1 µm across. The exact range depends on the classification. The particle–medium interface strongly affects its properties.
- **Lyophilic sols** have a strong attraction to the solvent and are often reversible.
- **Lyophobic sols** have weaker solvent interactions and are more sensitive to electrolytes and coagulation.
- Surface charge can form through ionization, selective ion adsorption or lattice dissolution.
- Counterions form a compact Stern layer and a diffuse layer. The bulk solution remains electrically neutral overall.
- **Zeta potential** $\zeta$ is the potential at the shear (slipping) plane relative to the bulk liquid. It is not exactly the surface potential.
- A large $|\zeta|$ often improves electrostatic stability. Steric effects and specific ion adsorption also matter.
- Added electrolyte compresses the double layer. This reduces repulsion and makes coagulation easier.
- **Hardy–Schulze rule:** under comparable conditions, a counterion's coagulating power usually increases strongly with its charge. Ion-specific adsorption can also affect the result.
- **Gold number:**
  - Minimum mass, in mg, of protective colloid that prevents colour change or coagulation in a standard gold sol after a specified amount of NaCl is added.
  - A smaller value means better protection in this test.
- Electrophoresis estimates particle mobility or charge. Electro-osmosis estimates liquid flow through porous material. Both depend on pH, ionic strength and particle size.
- An **emulsion** is a liquid dispersed in another liquid. O/W and W/O identify which liquid is continuous.
- An emulsifier lowers interfacial free energy and stabilizes droplets. Coalescence and creaming are different ways an emulsion can fail.
- A **gel** traps liquid in a three-dimensional network. **Syneresis** is the release of liquid from that network.

### 9.3 Scheme: double layer and induced flow

```mermaid
flowchart LR
  S[Charged particle surface] -->|counterions adsorb| H[Stern / compact layer]
  H --> D[Diffuse counterion atmosphere]
  D --> Z[Zeta potential at shear plane]
  P[Pressure gradient] -->|moves liquid + excess countercharge| SP[Streaming potential]
  E[Applied electric field] -->|moves liquid along fixed surface| EO[Electro-osmosis]
  E -->|moves charged particle through liquid| EP[Electrophoresis]
```

## 10. Rotational and Rovibrational Spectra of Symmetric Tops

### 10.1 Rigid symmetric-top rotor — M.Sc. core

- A symmetric top has two equal principal moments of inertia and one different moment.
- A prolate top is cigar-shaped; an oblate top is disk-shaped.
- $J=0,1,2,...$; $K=-J,...,+J$ gives the angular-momentum projection along the unique symmetry axis.
- For a prolate top with $A>B=C$, in wavenumber units:
  \[
  \tilde E_{J,K}=B J(J+1)+(A-B)K^2,\quad
  A=\frac{h}{8\pi^2cI_a},\;B=\frac{h}{8\pi^2cI_b}.
  \]
- For an oblate top, use the rotational constant and convention for that top. Do not use the prolate-top formula with $A>B$.
- For an oblate top with $A=B>C$ and $K$ on the unique $c$ axis, $\tilde E_{J,K}=B J(J+1)+(C-B)K^2$.
- **Parallel rotational spectrum:** the dipole lies along the symmetry axis. Allowed changes are $\Delta J=\pm1,\Delta K=0$; energy gaps depend on $J$.
- **Perpendicular transitions:** allowed changes are $\Delta K=\pm1$ and usually $\Delta J=0,\pm1$. The $J=0\leftrightarrow0$ transition is excluded.
- Apply any additional molecular-symmetry restrictions for the molecule being studied.
- **Rigid prolate top, parallel absorption:** $J,K\to J+1,K$ gives $\tilde\nu=2B(J+1)$, independent of $K$.
  - If $B=1.00\ \mathrm{cm^{-1}}$, the first two lines are 2.00 and 4.00 cm$^{-1}$.
- **Perpendicular transition:** $J,K\to J+1,K\pm1$ gives $\tilde\nu=2B(J+1)+(A-B)(\pm2K+1)$; retain only branches allowed by molecular symmetry.
- Some symmetric tops have no permanent dipole along an allowed transition axis. They do not absorb pure rotational microwave radiation.
- Raman spectroscopy can still show rotational information because of polarizability anisotropy.
- **Example:** for a prolate top with $A=3B$, $E/B=J(J+1)+2K^2$.
  - At $J=2$, the $K=0,1,2$ levels are $6B,8B,14B$.
  - Each $K$ ladder has a different energy.

![Rigid symmetric-top energy ladders and parallel transitions](images/phys_symmetric_top_levels.svg)

### 10.2 Non-rigid diatomic rotation and vibration–rotation structure — M.Sc. core

- Centrifugal stretching reduces the spacing between levels at high $J$.
- With centrifugal distortion constant $D$:
  \[
  \tilde F(J)=BJ(J+1)-DJ^2(J+1)^2.
  \]
- Pure rotational transition $J\to J+1$:
  \[
  \tilde\nu_J=2B(J+1)-4D(J+1)^3.
  \]
- At low $J$, the line spacings are nearly equal. Their decreasing spacing at high $J$ can be used to estimate $D$.
- For a diatomic vibration–rotation band in the harmonic approximation, $Δv=+1$ and $Δ J=\pm1$.
  - P branch: $ΔJ=-1$; R branch: $ΔJ=+1$.
  - The Q branch ($ΔJ=0$) is forbidden for a simple diatomic electric-dipole band.
- For a symmetric top, band type depends on transition-dipole direction:
  - Parallel band: $\Delta K=0$, P/R structure; selection rules and degeneracies differ from diatomic case.
- Perpendicular band: $\Delta K=\pm1$; a Q branch with $\Delta J=0$ may occur, subject to symmetry/transition-moment constraints.
- When matching line positions, use separate rotational constants for the upper and lower vibrational states.
- Isotope substitution changes moments of inertia and shifts the lines.

### 10.3 Rotational and vibrational Raman — M.Sc. core

- Raman activity requires a change in polarizability, not a permanent dipole.
- Symmetric-top molecules and symmetric vibrations can give strong Raman signals even when they are IR inactive.
- For a linear rotor or a parallel symmetric-top component, the main rotational Raman rule is $\Delta J=0,\pm2$.
  - Stokes/anti-Stokes lines form O/S branches around Rayleigh; spacing gives rotational constants.
  - Additional $K$-selection depends on polarizability-tensor symmetry; state the model/component used.
- Vibrational Raman activity requires $(\partial\alpha/\partial Q)_0\ne0$.
- Rotational lines sit on each allowed vibrational band. Compare the Raman and IR selection rules, including molecular symmetry.
- Reuse [IR/Raman fundamentals and rotational Raman rules](../physical/11_infrared_raman_spectroscopy.md); this section adds the symmetric-top and non-rigid-rotor degree-level extension.
- **Homonuclear diatomic bond length:** a homonuclear molecule has no permanent dipole and therefore no pure microwave rotational spectrum.
- Find $B$ from rotational Raman spacing or from resolved rotational lines in an allowed electronic band.
- Then calculate $I=h/(8\pi^2cB)$, with $B$ in wavenumbers, and $r=\sqrt{I/\mu}$.

### 10.4 Advanced kinetics and catalysis — HPU M.Sc. CHEM 103

- **Diffusion control:** $k_D=4\pi R(D_A+D_B)N_A$ in $\mathrm{m^3\,mol^{-1}\,s^{-1}}$ for a spherical encounter radius $R$ and fully reactive encounters in dilute solution.
- Higher viscosity usually slows diffusion and reduces this limiting rate.
- **Lindemann–Hinshelwood mechanism:** $A+M\rightleftharpoons A^*+M$, followed by $A^*\to P$.
- At steady state, $v=k_1k_2[A][M]/(k_{-1}[M]+k_2)$.
  - At low pressure, $v\propto[A][M]$.
  - At high pressure, $v\propto[A]$.
- **Surface pathways:** Langmuir–Hinshelwood uses two adsorbed reactants ($v\propto\theta_A\theta_B$ for an elementary surface step).
- Eley–Rideal uses one gas-phase reactant and one adsorbed reactant ($v\propto p_A\theta_B$).
- **Fast reactions:** stopped-flow equipment mixes the reagents quickly, then measures a signal after the flow stops.
- Flash photolysis uses a short light pulse to create a short-lived species, then measures its decay. [HPU M.Sc. syllabus, CHEM 103 units IV–V](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf)

## 11. Physical-Chemistry Practical Guide

> Use the prescribed local procedure and instructor safety sheet first. These are exam-revision outlines, not substitutes for laboratory supervision.

### 11.1 Standard solution and volumetric titration — School

- **Primary-standard preparation:**
  1. Calculate $m=CVM_r$. Weigh by difference: weigh the container before and after removing the solid.
  2. Dissolve the solid, then transfer all of it through a funnel into a volumetric flask.
  3. Rinse the beaker and funnel into the flask. Fill to the mark at eye level.
  4. Invert to mix; label with substance, concentration, date and preparer.
- Standard candidates in HPBOSE practicals include oxalic acid and sodium carbonate. Dry/condition only as prescribed; hygroscopic NaOH is not a primary standard.
- **Named standardizations in the HPBOSE Class XII practical list:**

| Primary standard → standardize | Balanced reaction | End point and relation |
|---|---|---|
| Oxalic acid dihydrate → NaOH | $\mathrm{H_2C_2O_4\cdot2H_2O+2NaOH\to Na_2C_2O_4+4H_2O}$ | Phenolphthalein: colourless → first persistent pale pink. $C_{NaOH}=2C_{acid}V_{acid}/V_{NaOH}$. Prepare NaOH approximately; protect it from moisture/CO$_2$ and standardize it. |
| Anhydrous sodium carbonate → HCl | $\mathrm{Na_2CO_3+2HCl\to2NaCl+H_2O+CO_2\uparrow}$ | Methyl orange at the complete acid endpoint: yellow → orange/red. $C_{HCl}=2C_{Na_2CO_3}V_{Na_2CO_3}/V_{HCl}$. Condition the carbonate as prescribed; swirl and allow CO$_2$ to escape near endpoint if the method specifies. |

- Follow the burette sheet to see which solution is the fixed aliquot (measured portion) and which is the titrant.
- The concentration relation comes from the 1:2 reaction stoichiometry. Do not assume $M_1V_1=M_2V_2$.
- The Class XII syllabus names these two standardization pairings; see the [official practical syllabus](https://www.hpbose.org/Admin/Upload/Sylla.Chem.12.04.08.2025.pdf).
- **Titration:** rinse the burette with titrant, then pipette a fixed aliquot.
- Add a suitable indicator and titrate until the endpoint colour persists.
- Repeat until the titre readings (volumes delivered from the burette) agree closely; these are concordant titres.
- For $aA+bB\to products$:
  \[
  \frac{C_AV_A}{a}=\frac{C_BV_B}{b};
  \quad\text{equivalently }bC_AV_A=aC_BV_B.
  \]
  Use stoichiometric coefficients, not an unexamined $M_1V_1=M_2V_2$.
- Both initial and final burette readings contribute to uncertainty.
- Concordant titres improve repeatability, but do not remove a systematic calibration error.
- Avoid parallax. For a clear liquid, read the bottom of the meniscus (curved liquid surface).

### 11.2 pH and equilibrium-shift observations — School

| Experiment | Principle / manipulation | Observation / interpretation |
|---|---|---|
| pH of fruit juice / acid, base, salt | Indicator colour or calibrated pH meter relates response to $a_{H^+}$; rinse electrode, blot gently. | Compare strong vs weak acid at equal concentration; pH also depends on concentration and activity. |
| Strong-base titration | Add base in measured increments; use indicator/pH probe. | Plot pH vs added volume; steep region marks equivalence neighborhood; indicator range should lie in the sharp change. |
| Common-ion effect | Add acetate to weak acetic acid or NH₄⁺ to NH₃/NH₄OH buffer. | Weak ionization is suppressed; pH shift matches equilibrium expression, not a change in $K_a/K_b$. |
| Fe³⁺/SCN⁻ equilibrium | $\mathrm{Fe^{3+}+SCN^-\rightleftharpoons FeSCN^{2+}}$, red complex. | Increasing either reactant deepens red; dilution/reagent removal shifts according to $Q$ vs $K$. |
| Cobalt aquo/chloro equilibrium | $\mathrm{[Co(H_2O)_6]^{2+}+4Cl^-\rightleftharpoons[CoCl_4]^{2-}+6H_2O}$. | Pink aquo ↔ blue chloro complex; heat/concentration changes may affect colour; do not infer thermodynamics without controlling dilution and temperature. |

- Record temperature, concentrations, volumes, colour or pH, and the order of additions.
- Use dilute solutions, goggles and gloves. Follow disposal rules for cobalt and iron reagents.

### 11.3 Kinetics experiment — School

- Common thiosulfate–acid method: $\mathrm{S_2O_3^{2-}+2H^+\to S(s)+SO_2+H_2O}$; sulfur cloudiness obscures a marked cross.
- Keep total volume and optical path fixed. Change only one factor at a time: initial concentration or temperature.
- Mix the same way each time and start the timer as soon as mixing begins.
- The endpoint is when the cross disappears. This is not a universal measure of complete reaction.
- Use relative rate $\propto1/t$ only when endpoint, light path and mixing are the same.
- Record run, $[S_2O_3^{2-}]_0$, acid volume/concentration, temperature, time and $1/t$.
- Repeat trials and report the mean and spread.
- Higher temperature usually makes the reaction faster. Use a water bath and let reagents and equipment reach the set temperature.
- Never seal a mixture that produces gas.

**Alternative clock practicals listed in school practical sets:**

| System | Vary / hold fixed | Record and infer |
|---|---|---|
| I$^-$ + H$_2$O$_2$ iodine clock (acid + starch/thiosulfate endpoint) | Vary initial iodide or peroxide concentration, one at a time; hold total volume, acid, thiosulfate, temperature and mixing fixed. | Time to persistent blue starch–iodine colour after thiosulfate is consumed; under fixed endpoint conditions, compare relative rates using $1/t$. |
| KIO$_3$ + Na$_2$SO$_3$ starch clock | Vary iodate or sulfite concentration as prescribed; hold other concentrations, acid, starch, total volume and temperature fixed. | Measure induction time to blue-black starch–iodine endpoint; use $1/t$ only for relative comparisons at identical endpoint conditions. |

- Keep peroxide/iodate and acid solutions dilute. Wear eye protection and follow the prescribed waste route.
- A clock time is not an elementary rate constant.

### 11.4 Thermochemistry experiment — School

- Typical permitted choices: enthalpy of dissolution of CuSO₄/KNO₃; strong-acid/strong-base neutralization; interaction enthalpy of acetone/chloroform.
- Use an insulated cup or calorimeter. Measure reagent masses/volumes and starting temperatures, then mix.
- Record temperature often enough to find the maximum or minimum. Correct for heat capacity and heat loss if the method requires it.
- $q_{surr}=(m c+C_{cal})\Delta T$; $\Delta H_{rxn}=-q_{surr}/n_{limiting}$. Endothermic dissolution: solution cools, $\Delta H_{diss}>0$ after sign is handled.
- Reduce heat loss and use clean, dry vessels. Record the actual mass and temperature resolution.
- Avoid splashes and breathing volatile solvent vapour. Use the required ventilation for acetone/chloroform experiments.

### 11.5 Daniell-cell concentration-response experiment — School

- A Zn/Cu Daniell cell is **not** a concentration cell: $\mathrm{Zn|Zn^{2+}||Cu^{2+}|Cu}$, with salt bridge and voltmeter. At 298 K:
  \[
  E=E^\circ-\frac{0.05916}{2}\log_{10}\frac{a_{Zn^{2+}}}{a_{Cu^{2+}}}.
  \]
- Change one electrolyte concentration at a time and let the open-circuit reading stabilize.
- Keep temperature, electrode polish/area, salt bridge and immersion depth constant.
- Plot $E$ against $\log Q$ to check the Nernst relation.
- Do not short-circuit the cell or contaminate stock solutions. Dispose of Cu/Zn salts as instructed.
- **True concentration-cell example:** use identical electrodes and redox couples at different activities, e.g. $\mathrm{Cu|Cu^{2+}(a_1)||Cu^{2+}(a_2)|Cu}$.
  - At 298 K, $E=(0.05916/2)\log_{10}(a_2/a_1)$ when the right-hand activity is higher.
  - Reverse the cell and the sign reverses.

### 11.6 Paper chromatography and $R_f$ — School / analysis bridge

- Draw a pencil baseline above the solvent level and apply a small, concentrated sample spot.
- Place the paper in the chamber with the solvent below the baseline; cover the chamber.
- Remove the paper before the solvent reaches the top. Mark the solvent front at once, then dry and visualize as directed.
- $R_f=\dfrac{\text{distance baseline to spot centre}}{\text{distance baseline to solvent front}}$, where $0<R_f<1$.
- $R_f$ depends on the stationary phase, mobile phase, solvent mix, temperature and chamber saturation.
- Compare $R_f$ values only under matching conditions. A smeared spot may mean too much sample was applied or the solvent is unsuitable.
- For plant pigments: separation reflects different adsorption/partition; use gloves and avoid UV visualization without shielding.

### 11.7 Uncertainty and recordkeeping — B.Sc. applied-lab bridge

- **Random error** causes scatter; estimate it from the standard deviation of repeat measurements.
- **Systematic error** causes a consistent bias. Check calibration, blanks, temperature, endpoint and sampling.
- Significant figures reflect instrument resolution. Keep extra digits during calculations and round once at the end.
- For product/quotient $y=ab/c$, independent relative uncertainties approximately add in quadrature:
  $(u_y/y)^2\approx(u_a/a)^2+(u_b/b)^2+(u_c/c)^2$.
- For $y=a+b$, absolute uncertainties add in quadrature: $u_y^2=u_a^2+u_b^2$ (independent random uncertainties).
- A non-uniform sample can cause more error than the instrument. Mix it, take representative portions, preserve and label samples, and record blanks/standards.
- Practice cue: 26018 Q2 uncertainty propagation and Q24 precision-vs-accuracy; different post code, do not use marked options as validated answers.

### 11.8 Illustrative student project: compare water hardness — School foundation / practical enrichment

> - One teacher-approved project example, not an exhaustive project catalogue.
> - HPBOSE Class XI suggests testing regional drinking-water hardness/ions.
> - Class XII describes investigatory work using laboratory testing plus information from other sources and permits another roughly 10-period project with teacher approval.

- **Objective:** compare total hardness of three local water sources; report as mg L$^{-1}$ CaCO$_3$ equivalent. This is a comparison exercise, not a potability test.
- **Sampling:**
  - Choose and label 3 sources.
  - Collect a fresh, representative 250 mL sample at each; note date/time/location.
  - Rinse bottles with sample, cap and test promptly.
  - Take three titration aliquots per source; keep storage and handling consistent.
- **Measurement:**
  1. Pipette 50.0 mL sample; add pH-10 buffer and Eriochrome Black T.
  2. Titrate with standardized 0.0100 M EDTA to wine-red → blue.
  3. Record three concordant titres; use instructor-approved reagents/procedure.
- **Background:** check a cited local/utility water-quality source or textbook for the supply context and what hardness measures; keep those published values separate from your own measurements.

| Illustrative sample data only | EDTA titres (mL) | Mean (mL) | Hardness (mg L$^{-1}$ as CaCO$_3$) |
|---|---:|---:|---:|
| Source A | 8.10, 8.20, 8.30 | 8.20 | 164 |
| Source B | 4.50, 4.60, 4.70 | 4.60 | 92.1 |
| Source C | 12.40, 12.50, 12.60 | 12.50 | 250 |

- **Calculation:** 1 mol EDTA complexes 1 mol total Ca$^{2+}$/Mg$^{2+}$. For $V_s=50.0$ mL, $C_{EDTA}=0.0100$ mol L$^{-1}$:
  \[
  n_{EDTA}=C_{EDTA}V_{EDTA}/1000,\qquad H=\frac{n_{EDTA}(100.09\;\mathrm{g\,mol^{-1}})(1000\;\mathrm{mg/g})}{V_s/1000\;\mathrm L}.
  \]
  - Use $V_{EDTA}$ and $V_s$ in mL in the first expression.
  - Source A: $n_{EDTA}=0.0100(8.20)/1000=8.20\times10^{-5}$ mol.
  - $H=(8.20\times10^{-5})(100.09)(1000)/(50.0/1000)=164$ mg L$^{-1}$ as CaCO$_3$ (3 s.f.).
  - The displayed rows are example values; replace them with measured data.
- **Plot/report:**
  - Bar chart of mean hardness by source (y-axis: mg L$^{-1}$ as CaCO$_3$); show replicate spread/error bars.
  - Discuss which source is hardest and whether differences exceed replicate scatter.
  - Include method, units and a brief source-location map/table.
- **Limits and safety:**
  - EDTA endpoint can be affected by metals, color/turbidity, pH and indicator judgement.
  - Hardness is not microbial/chemical safety.
  - Use clean labeled bottles, goggles and gloves; avoid tasting.
  - Follow teacher instructions for buffer/indicator and collect metal-containing titration waste as directed.
  - Obtain teacher approval before sampling or testing.

## 12. Optional Degree-Level Physical Extensions

> These short maps cover physical-chemistry topics named in the curriculum crosswalk.
> They are enrichment unless the target course or post explicitly includes them.

### 12.1 Instrumental analysis and specialist spectroscopy — Optional

| Method family | Measured signal / basic principle | Typical output or use |
|---|---|---|
| UV–visible | Absorption during electronic transitions; $A=\varepsilon lc$ in the linear range. | Estimate concentration and study chromophores/conjugation. Check the blank, path length and calibration range. |
| IR / Raman | Molecular vibrations absorb IR or scatter light inelastically; activity depends on dipole change or polarizability change. | Identify functional groups, bonding and symmetry. Use both spectra because their selection rules differ. |
| NMR / EPR | NMR detects nuclear-spin resonance; EPR detects unpaired-electron spin resonance in a magnetic field. | Study chemical environments and structures, or radicals and paramagnetic species. |
| NQR | Nuclei with $I\ge1$ resonate in local electric-field gradients, usually without an applied magnetic field. | Study local symmetry and bonding in solids. Frequency depends on the quadrupole moment and field-gradient tensor. |
| Mass spectrometry | Separates ions by $m/z$ using electric/magnetic fields or analyzer timing. | Measure mass/isotope patterns and fragmentation. Ionization may fragment analytes or ionize some selectively. |
| Chromatography | Separates substances by differences in partitioning or adsorption as the mobile phase moves. | Measure retention, separate components and quantify them. Select suitable stationary/mobile phases. |
| Electroanalysis | Analyte activity/concentration changes a measured potential, current, charge or conductance. | Includes potentiometry, voltammetry, coulometry and conductivity measurements. |
| X-ray diffraction | Lattice planes scatter X-rays constructively: $n\lambda=2d\sin\theta$ (Bragg law). | Find crystal spacing, identify phases and refine crystal structure. |
| Thermal analysis | Measure mass or heat flow as temperature changes in a controlled program (TGA, DSC/DTA). | Study decomposition, phase changes, oxidation and heat-capacity events. |

- Different-post 26018 Q34 (NMR) and Q42 (UV solvent effects) are practice cues, not target-post weighting; use the original paper and compare with the spectroscopy chapters.

### 12.2 Advanced quantum and solid-state bridge — Optional

- **Free-electron polyene model:** treat the conjugated $π$ electrons approximately as particles in a one-dimensional box of effective length $L$:
  \[
  E_n=\frac{n^2h^2}{8m_eL^2},\qquad \Delta E_{H\to L}=E_{n_H+1}-E_{n_H}=\frac{(2n_H+1)h^2}{8m_eL^2},\qquad \lambda_{max}\approx\frac{hc}{\Delta E}.
  \]
  - For an even $N_\pi$ chain, two electrons fill each level: $n_H=N_\pi/2$. Butadiene ($N_\pi=4$) has $n_H=2$, $n_L=3$, and a box-model gap $5h^2/(8m_eL^2)$; hexatriene ($N_\pi=6$) has $n_H=3$, $n_L=4$, and gap $7h^2/(8m_eL^2)$.
  - A longer conjugated chain lowers the HOMO–LUMO gap and shifts absorption to a longer wavelength.
  - This trend model has limited quantitative accuracy because of endpoint length, electron interactions and bond alternation.
  - For a particle in a symmetric box, dipole-allowed transitions have opposite parity (in particular $Δ n$ odd).
- **Variational principle:** any normalized trial wavefunction gives an upper bound for the ground-state energy, $E_0\le\langle\psi_{trial}|\hat H|\psi_{trial}\rangle$.
- Improve the estimate by adjusting the trial-function parameters to lower the energy.
- **First-order non-degenerate perturbation:** $E_n^{(1)}=\langle n^{(0)}|\hat H'|n^{(0)}\rangle$.
- This approximation works when the perturbation is small compared with the relevant energy-level separations.
- Degenerate levels need a matrix treatment within the degenerate subspace.
- **Quantum tunnelling:**
  - A classically forbidden barrier still has a finite transmission probability.
  - Transmission falls roughly exponentially with barrier width and $\sqrt{m(V-E)}$.
  - Revisit [the original tunnelling diagram](../physical/images/14_tunnelling.svg) and the particle-in-a-box, oscillator and rotor models in Physical Ch. 14.
- **Crystal structure:**
  - A lattice plus basis generates a repeating solid.
  - The unit cell carries the minimum translational description.
  - Miller indices label lattice planes; use the existing [crystal-plane diagram](../physical/images/02_crystal_planes.svg) with Bragg’s law above.
- **Band picture:**
  - Overlapping or partly filled bands allow metals to conduct.
  - Small band gap: semiconductor behaviour.
  - Large band gap: insulator behaviour.
  - For a simple intrinsic semiconductor, $\sigma=e(n\mu_e+p\mu_h)$; defects/doping can dominate real carrier densities.
- **Einstein/Debye heat-capacity models:**
  - Einstein's model assigns the same characteristic oscillator frequency to every oscillator.
  - Debye integrates acoustic modes to a cutoff and gives low-$T$ $C_V\propto T^3$.
  - Full derivations are specialist depth.

### 12.3 Biophysical and macromolecular physical chemistry — Optional

- For a dilute polymer solution, osmotic pressure gives the number-average molar mass: $\Pi/c\approx RT/M_n$.
- Here $c$ is polymer mass concentration and $M_n$ is the average that weights each molecule by number. Extrapolate to $c\to0$ to reduce non-ideal effects.
- Intrinsic viscosity gives information about the size of a polymer coil in solution.
- The Mark–Houwink relation $[\eta]=K M_v^a$ is empirical and depends on solvent and temperature. Do not use the same $K,a$ under different conditions.
- Diffusion, sedimentation, light scattering, electrophoretic mobility, osmometry and viscometry can estimate macromolecular size, mass, charge or association.
- Membrane transport can be driven by both concentration and electrical gradients.
  - Ion gradients can drive osmotic water movement and electrical potential.
  - Biological macromolecules add shape, hydration, pH and ionic-strength dependence to colloid behavior.
- Use earlier double-layer/electrophoresis, spectroscopy and instrumental-method sections as the physical basis.
  - Detailed protein, nucleic-acid and polymer synthesis/structure belongs to the relevant inorganic/organic or biochemistry notes.

## 13. Optional HPU B.Sc. CHEM302: Industrial Chemistry and Environment

> **Historical elective:** CHEM302 is a choice-based HPU B.Sc. DSE in the 2018–19 syllabus.
> - It is not part of the supplied HPRCA chemistry list or a universal/current B.Sc. requirement.
> - This is a concise survey of each named unit, not a plant-design, safety, environmental-law or full industrial-chemistry course.
> - Never use the equations as operating instructions.

### 13.1 Industrial gases: production, uses, storage and hazards

| Gas | Large-scale route / key idea | Main uses; storage and control cue |
|---|---|---|
| O$_2$, N$_2$, Ar, Ne | Dry, compress and cool air. Cryogenic fractional distillation (at very low temperatures) separates gases by volatility. Pressure-swing adsorption (PSA) and membranes can also produce N$_2$/O$_2$ streams. Recover Ne from the rare-gas fraction. | Uses include steelmaking and medical/oxidation processes (O$_2$); ammonia production and inerting (preventing unwanted reactions by displacing air, N$_2$); welding (Ar); signs/lasers (Ne). O$_2$ speeds combustion, so keep it away from oil and grease. Cryogenic liquids can cause cold burns. N$_2$, Ar and Ne can displace oxygen. Use purpose-built storage/venting systems and ventilate confined spaces. |
| He | Recover He from helium-rich natural gas. Remove water and CO$_2$, separate it by cryogenic or adsorption methods, then purify it. | Used in cryogenic systems, leak detection, shielding gas and balloons. Store at high pressure or in cryogenic form. He can cause asphyxiation and is a scarce, nonrenewable resource; recover and recycle it where practical. |
| H$_2$ | Steam-methane reforming (endothermic, Ni catalyst, high $T$): $\mathrm{CH_4+H_2O\rightleftharpoons CO+3H_2}$. Shift reaction: $\mathrm{CO+H_2O\rightleftharpoons CO_2+H_2}$. Then remove CO$_2$ and other impurities. Water electrolysis: $\mathrm{2H_2O\to2H_2+O_2}$. | Used to make ammonia, in refining and hydrogenation, and in fuel cells. Store as compressed gas, liquid or an approved carrier. Leak detection, ventilation and ignition control are essential. Fossil-based steam-methane reforming releases CO$_2$ unless it is captured. Electrolysis is low-carbon only if its electricity is low-carbon. |
| C$_2$H$_2$ (acetylene) | Calcium carbide hydrolysis: $\mathrm{CaC_2+2H_2O\to C_2H_2+Ca(OH)_2}$. Industrial hydrocarbon routes also exist. | Used for welding/cutting and as a chemical feedstock. Never store it as a simple compressed gas. Cylinders hold acetylene dissolved in solvent inside a porous mass. Avoid copper- or silver-rich materials, which can form explosive acetylides. |
| CO | Syngas by steam reforming or partial oxidation; producer gas: $\mathrm{C+CO_2\rightleftharpoons2CO}$ at high temperature. | Reducing agent and chemical feedstock. Colorless, odorless, acutely toxic; closed systems, leak alarms and catalytic oxidation/combustion control. |
| Cl$_2$ | Membrane chlor-alkali electrolysis of purified brine: $\mathrm{2NaCl+2H_2O\to Cl_2+H_2+2NaOH}$. | Used for water disinfection, PVC and chemical synthesis. Cl$_2$ is a toxic oxidizer stored as a pressurized liquid. Keep it separate from H$_2$ and organic materials. Use leak detection, containment and caustic scrubbers. |
| F$_2$ | Electrolysis of anhydrous HF/KF melt: $\mathrm{2HF\to H_2+F_2}$. Production needs a specialized, dry, corrosion-resistant, closed plant. | Used in fluorination, fluorochemicals and semiconductor processing. F$_2$ is extremely reactive and toxic. Use remote operation, compatible materials, interlocks and dedicated scrubbing. It is not a laboratory gas. |
| SO$_2$ | Burn sulfur or roast sulfide ores: $\mathrm{S+O_2\to SO_2}$; e.g. $\mathrm{4FeS_2+11O_2\to2Fe_2O_3+8SO_2}$. | Sulfuric-acid intermediate, bleaching/preservation. Toxic respiratory irritant; capture at source, convert to sulfuric acid or scrub; avoid venting and control sulfide-ore roasting emissions. |
| Phosgene (COCl$_2$) | Catalytic combination in a sealed plant: $\mathrm{CO+Cl_2\to COCl_2}$. | Used as an intermediate to make isocyanates and polycarbonates. It is highly toxic. Production and transfer must be closed, with continuous detection, small inventories and backup scrubbers. Never use it in study demonstrations. |

- **Industrial storage checklist:** identify the gas's:
  - Pressure/cryogenic state.
  - Oxidizing/flammable/toxic class and compatible materials.
  - Leak detection and ventilation requirements.
  - Segregation and emergency-capture requirements.
  - Odor is not a safe warning method.

### 13.2 Industrial inorganic chemicals: route, use, assay and hazard

| Chemical | Representative manufacture / process cue | Use and simple quality check | Main hazard / environmental control |
|---|---|---|---|
| Hydrochloric acid | Direct synthesis $\mathrm{H_2+Cl_2\to2HCl}$, followed by absorption in water. It can also be recovered as a by-product. | Used for pickling, pH control and chloride chemistry. Measure its concentration by titration with a standardized base. | Fuming and corrosive. Use a closed absorber and scrubber, and store it in acid-resistant tanks. |
| Nitric acid | Ostwald process: $\mathrm{4NH_3+5O_2\to4NO+6H_2O}$ over hot Pt–Rh gauze; then $\mathrm{2NO+O_2\to2NO_2}$. Absorb and recycle: $\mathrm{3NO_2+H_2O\to2HNO_3+NO}$. | Used in fertilizers, nitration and metal processing. Check concentration by acid–base assay. | Strong oxidizer. NO$_x$ gases are toxic and can cause acidification. Recover NO$_x$, contain the acid and use compatible tanks. |
| Sulfuric acid | Contact process: $\mathrm{S+O_2\to SO_2}$; then $\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}$ over V$_2$O$_5$ near 400–450°C. Absorb SO$_3$ in concentrated acid to make oleum, then dilute it under controlled conditions. | Used in fertilizers, batteries and chemical manufacture. Use titration or density to check concentration and purity. | Strongly corrosive and dehydrating. Dilution releases much heat, so add acid to water. Capture SO$_2$ and acid mist. |
| Caustic soda (NaOH) | Made as a co-product by membrane chlor-alkali electrolysis; see the net equation in §13.1. | Used in pulp/paper, soaps, alumina and pH control. Measure by standardized acid titration; protect NaOH from CO$_2$ and moisture. | Strongly corrosive. Treat caustic waste under controlled conditions and prevent high-pH discharge. |
| Common salt (NaCl) | Obtain it by rock-salt mining, solution mining, or solar/evaporative crystallization. Purify brine before electrolysis. | Used in food, water softening and as chlor-alkali feed. Measure chloride by Mohr titration (AgNO$_3$/chromate endpoint). | Brine and tailings can make soil and water too saline. Contain brine and manage its discharge. |
| Borax, Na$_2$B$_4$O$_7\cdot10$H$_2$O | Recover it from borate brines/minerals by evaporation and crystallization. It can also crystallize from boric acid and sodium carbonate: $\mathrm{4H_3BO_3+Na_2CO_3+4H_2O\to Na_2B_4O_7\cdot10H_2O+CO_2}$. | Used in glass/enamel, as a flux and in buffers. Check purity by the prescribed acidimetric or gravimetric method. After proper conditioning, it can be a primary standard. | Dust can irritate. Contain borate waste and avoid unnecessary discharge. |
| Bleaching powder (commercial chlorinated lime, idealized CaOCl$_2$) | Pass dry chlorine through slaked lime: $\mathrm{Ca(OH)_2+Cl_2\to CaOCl_2+H_2O}$. The commercial product is a mixture. | Used for disinfection and bleaching. Measure available chlorine by iodometry: $\mathrm{OCl^-+2I^-+2H^+\to I_2+Cl^-+H_2O}$; titrate $\mathrm{I_2}$ with thiosulfate. | It is an oxidizer; acid contact releases chlorine. Keep it dry and cool, away from acids and organic materials. Control residual chlorine in treated effluent. |
| Sodium thiosulfate | Make it from sulfur and sodium sulfite: $\mathrm{Na_2SO_3+S\to Na_2S_2O_3}$, then crystallize the hydrate. | Used in photography, dechlorination and iodometry. Standardize by iodine assay: $\mathrm{2S_2O_3^{2-}+I_2\to S_4O_6^{2-}+2I^-}$. | Acid decomposes thiosulfate and releases SO$_2$/sulfur: $\mathrm{S_2O_3^{2-}+2H^+\to SO_2+S+H_2O}$. Keep it away from acids and contain sulfurous waste. |
| Hydrogen peroxide | Anthraquinone carrier cycle: hydrogenate carrier, oxidize it with air to regenerate carrier and form H$_2$O$_2$, then extract and concentrate. Net: $\mathrm{H_2+O_2\to H_2O_2}$ (carrier-mediated, not direct mixing). | Bleaching, disinfection, oxidant; assay by acidified permanganate/iodometry. | Concentrated product is a strong oxidizer; decomposition $\mathrm{2H_2O_2\to2H_2O+O_2}$ can pressurize containers. Use stabilizers/compatible materials and prevent metal contamination. |
| Potash alum, KAl(SO$_4$)$_2\cdot12$H$_2$O | Crystallize aqueous potassium sulfate and aluminum sulfate together at controlled composition and temperature. | Used in coagulation/flocculation, as a mordant and in teaching. Measure Al or sulfate with the prescribed complexometric or gravimetric method. | Do not release aluminum-rich wastewater. Collect and characterize treatment sludge. |
| Chrome alum, KCr(SO$_4$)$_2\cdot12$H$_2$O | Crystallize potassium sulfate together with a Cr(III) sulfate solution. | Used in tanning, as a mordant and as a teaching salt. Use a validated speciation test to distinguish Cr(III) from Cr(VI). | Cr(III) is not chromate, but chromium waste still needs collection or recovery. Colour alone does not show that it is safe. |
| Potassium dichromate, K$_2$Cr$_2$O$_7$ | Roast chromite with soda ash in air: $\mathrm{4FeCr_2O_4+8Na_2CO_3+7O_2\to8Na_2CrO_4+2Fe_2O_3+8CO_2}$; acidify chromate and crystallize: $\mathrm{2Na_2CrO_4+H_2SO_4\to Na_2Cr_2O_7+Na_2SO_4+H_2O}$; convert: $\mathrm{Na_2Cr_2O_7+2KCl\to K_2Cr_2O_7+2NaCl}$. | Oxidant, volumetric standard and pigment intermediate; assay redox purity. | Cr(VI) is highly toxic/carcinogenic; closed handling and collection, reduce to Cr(III) under controlled treatment, then precipitate/contain chromium sludge. |
| Potassium permanganate, KMnO$_4$ | Fuse MnO$_2$/alkali with oxidant to manganate: $\mathrm{2MnO_2+4KOH+O_2\to2K_2MnO_4+2H_2O}$; oxidize manganate electrochemically or by controlled disproportionation: $\mathrm{3MnO_4^{2-}+2H_2O\to2MnO_4^-+MnO_2+4OH^-}$. | Oxidimetric titrant, water treatment; standardize against a suitable primary standard (e.g. oxalate in acid with warming). | Strong oxidizer; segregate from organics/reductants and collect Mn-bearing residues. |

> **Assay cue:**
> - Know the measured species and stoichiometric endpoint.
> - For redox titrations, balance the half-reaction in the stated medium.
> - For hydrates, account for water of crystallization.
> - Use the reagent’s actual commercial composition and prescribed standardization method.

- **Related CHEM302 synthesis routes:**
  - [Inorganic supplement §7.4](inorganic.md#74-industrial-chemicals-and-environment-hpu-bsc-chem302-dse-optional) has representative Haber–Bosch, Contact and Solvay process cues.
  - This section focuses on the industrial and environmental curriculum comparison.

### 13.3 Industrial metallurgy and high-purity metals

- **Occurrence and standard potential:**
  - Metals with more positive $E^\circ(M^{n+}/M)$ are harder to oxidize. They may occur in the native state, as Au does and Cu sometimes does.
  - More reactive metals are usually found in compounds such as oxides, sulfides, halides or silicates.
  - Geological redox conditions, ligand chemistry and abundance also matter. $E^\circ$ alone cannot identify every ore.
- **Example at 25°C vs SHE:** $E^\circ(\mathrm{Zn^{2+}/Zn})\approx-0.76$ V; $E^\circ(\mathrm{Cu^{2+}/Cu})\approx+0.34$ V.
  - Zn is more readily oxidized and is found as ores.
  - Cu is more noble and can occur native, though most Cu is still mined in compounds.
- **Ellingham diagram:**
  - Plot standard $\Delta G^\circ$ for oxide formation against temperature $T$.
  - The slope is $-\Delta S^\circ$; the intercept is $\Delta H^\circ$.
  - Compare lines using the same oxygen basis. If the carbon-to-CO line is below a metal-oxide line, carbon oxidation can thermodynamically drive that oxide's reduction at that temperature.
  - Where two lines cross, this standard-state comparison changes.
  - Before using the diagram, check actual $p_{CO}/p_{CO_2}$, activities, phases and reaction rates.

![Schematic Ellingham comparison: a carbon oxidation line crossing a metal-oxide formation line](images/phys_chem302_ellingham.svg)
- Example blast-furnace sequence: $\mathrm{C+O_2\to CO_2}$; $\mathrm{CO_2+C\rightleftharpoons2CO}$; $\mathrm{Fe_2O_3+3CO\to2Fe+3CO_2}$. Flux: $\mathrm{CaCO_3\to CaO+CO_2}$; $\mathrm{CaO+SiO_2\to CaSiO_3}$ slag.
- **Hydrometallurgy workflow:**
  1. Dissolve the metal or ore in a selective aqueous complex/salt.
  2. Separate the solids; purify and concentrate the solution.
  3. Recover the metal by cementation, precipitation or electrowinning.
  - Oxide-copper leach: $\mathrm{CuO+H_2SO_4\to CuSO_4+H_2O}$.
  - Cement with iron: $\mathrm{Fe+CuSO_4\to FeSO_4+Cu}$.
  - SX–EW can replace cementation for suitable ores.
  - Manage acid drainage, tailings and metal-bearing spent liquor.

| Named refining / preparation method | Representative route and fit | Environmental / safety cue |
|---|---|---|
| Electrolytic refining | Impure metal anode $\mathrm{M\to M^{n+}+ne^-}$; pure-metal cathode $\mathrm{M^{n+}+ne^-\to M}$. Used for Cu, Ni, Zn, Pb and high-purity Al (Hoopes three-layer process). | Treat electrolyte and anode slime; recover valuable/toxic metals; use guarded DC equipment and ventilation. |
| Oxidative refining | Air/O$_2$ oxidizes impurities into gas or slag; steel example: $\mathrm{Si+O_2\to SiO_2}$; $\mathrm{4P+5O_2\to2P_2O_5}$, then oxide enters basic slag. | Dust, CO/CO$_2$, SO$_x$ and hot slag; capture fumes, recover heat and characterize slag. |
| Kroll process (Ti) | Chlorinate rutile/slag with carbon: $\mathrm{TiO_2+2Cl_2+2C\to TiCl_4+2CO}$; purify TiCl$_4$; reduce with molten Mg under inert atmosphere: $\mathrm{TiCl_4+2Mg\to Ti+2MgCl_2}$; remove Mg/MgCl$_2$ under vacuum. | Energy-intensive; chlorine/TiCl$_4$/Mg fire hazards; recover Mg/Cl streams and contain corrosive residues. |
| Parting (Au/Ag) | Nitric-acid parting dissolves Ag while Au remains; e.g. $\mathrm{3Ag+4HNO_3(dil)\to3AgNO_3+NO+2H_2O}$. Quartation first raises Ag:Au ratio when needed; electrolytic parting is another route. | NO$_x$ and nitrate/Ag waste; closed acid handling, fume capture and metal recovery. |
| van Arkel–de Boer (Ti/Zr/Hf) | Impure metal + iodine forms volatile iodide; hot filament decomposes it: $\mathrm{Ti+2I_2\rightleftharpoons TiI_4(g)}$; $\mathrm{TiI_4(g)\to Ti+2I_2}$. Net deposits ultra-pure metal. | High-energy vacuum process; iodine/metal-halide containment and recycle. |
| Mond (Ni) | $\mathrm{Ni+4CO\rightleftharpoons Ni(CO)_4}$ at relatively low temperature; thermal decomposition at hotter surface: $\mathrm{Ni(CO)_4\to Ni+4CO}$. | Ni(CO)$_4$ is extremely toxic and volatile; only closed, monitored systems with CO recovery. |

- **Metal-preparation examples:**
  - Fe: blast furnace (above).
  - Al: molten-alumina electrolysis in cryolite; idealized net $\mathrm{2Al_2O_3+3C\to4Al+3CO_2}$ (actual anode gases include CO$_2$/CO).
  - Zn: roasting and reduction, $\mathrm{2ZnS+3O_2\to2ZnO+2SO_2}$ then $\mathrm{ZnO+C\to Zn+CO}$.
  - Cu: smelting or leach/SX–EW.
  - Ti: Kroll process.
  - Match route to oxide stability; avoid carbide formation where problematic.
- **Semiconductor purity:**
  - Silica carbothermic reduction gives metallurgical Si: $\mathrm{SiO_2+2C\to Si+2CO}$.
  - Convert to volatile chlorosilane, purify by distillation, then deposit high-purity poly-Si (e.g. Siemens chemistry: $\mathrm{HSiCl_3+H_2\to Si+3HCl}$).
  - Zone refining/controlled crystal growth reduce impurities further.
  - High energy, CO/CO$_2$, HCl and chlorosilane residues require recovery and emission control.

### 13.4 Ecosystems and biogeochemical cycles

- **Ecosystem:** organisms and their physical environment exchange energy and matter.
- Producers capture solar energy; consumers pass energy through food webs; decomposers return mineral nutrients.
- Matter cycles, but usable energy flows through the system and dissipates as heat.
- **Carbon cycle:** atmospheric/dissolved CO$_2$ ↔ biomass/soil/ocean carbon ↔ carbonate/fossil stores.
  - Photosynthesis: $\mathrm{6CO_2+6H_2O\xrightarrow{light}C_6H_{12}O_6+6O_2}$.
  - Respiration/combustion reverse the net direction.
  - Fossil-fuel extraction moves geologic carbon to the atmosphere faster than natural sinks remove it.
- **Nitrogen cycle:** industry fixes nitrogen by $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$; microbes also fix N biologically.
- Organisms take up NH$_4^+$. Decay returns nitrogen by ammonification; nitrification converts it to oxidized forms.
- Plants can take up these forms, or denitrification can return nitrogen to the atmosphere.
  - Nitrification: $\mathrm{NH_4^++1.5O_2\to NO_2^-+2H^++H_2O}$; $\mathrm{NO_2^-+0.5O_2\to NO_3^-}$.
  - Denitrification: $\mathrm{2NO_3^-+12H^++10e^-\to N_2+6H_2O}$.
  - Fertilizer runoff adds nitrate and promotes eutrophication.
- **Sulfur cycle:** sulfide minerals/fossil S → oxidation/combustion → SO$_2$/sulfate → biological uptake and microbial sulfate reduction back to sulfide.
  - Example oxidation: $\mathrm{2H_2S+3O_2\to2SO_2+2H_2O}$.
  - Atmospheric oxidation/hydration forms sulfuric acid and deposition.
  - Mining/combustion disrupts the cycle; sulfur recovery and flue-gas treatment reduce release.

### 13.5 Air pollution, atmospheric chemistry and controls

- **Atmospheric layers:** troposphere (weather and most emissions) → stratosphere (protective ozone layer) → mesosphere → thermosphere.
- Risk depends on pollutant concentration, exposure route (how contact occurs), particle size and exposure time.
- Controlling a pollutant at its source is usually more effective than diluting it.

| Pollutant | Common sources / effects | Monitoring cue and control |
|---|---|---|
| CO | Incomplete fuel combustion. CO reduces the blood's ability to carry oxygen. | Measure with a nondispersive infrared (NDIR) or electrochemical monitor. Improve combustion and ventilation. Catalytic oxidation: $\mathrm{2CO+O_2\to2CO_2}$. |
| CO$_2$ | Fossil fuels, cement production and land-use change. It is a long-lived greenhouse gas. | Measure by NDIR/IR. Reduce emissions through efficiency, low-carbon energy, process changes and suitable carbon capture. |
| SO$_2$/SO$_x$ | Coal/oil, smelters and sulfur-bearing fuels. These gases irritate airways and contribute to acid deposition. | Measure by UV fluorescence/absorption. Use low-sulfur fuel, coal washing for pyritic sulfur, or flue-gas desulfurization (FGD). Overall limestone-scrubbing reaction: $\mathrm{CaCO_3+SO_2+\tfrac12O_2+2H_2O\to CaSO_4\cdot2H_2O+CO_2}$. |
| NO$_x$ | High-temperature combustion and nitric-acid plants. NO$_x$ contributes to smog, acid deposition and ozone chemistry. | Measure by chemiluminescence (light produced by a chemical reaction). Use low-NO$_x$ burners or selective catalytic reduction (SCR): $\mathrm{4NH_3+4NO+O_2\to4N_2+6H_2O}$ with a catalyst and controlled NH$_3$ feed. |
| H$_2$S / odorous reduced gases | Petroleum/natural-gas processing, sewers and anaerobic decay. These gases are toxic and odorous. | Measure by electrochemical or colorimetric methods. Use closed collection, amine treatment and Claus sulfur recovery: $\mathrm{2H_2S+SO_2\to3S+2H_2O}$. |
| PM$_{10}$/PM$_{2.5}$ and fumes | Combustion, grinding, roads, construction and smelting. Smaller particles can travel deeper into the lungs. | Measure mass with a gravimetric filter sampler or use a size-selective monitor. Use cyclones for coarse particles; baghouses/HEPA filters, wet scrubbers or electrostatic precipitators (ESPs) for finer or charged particles. |
| O$_3$ (ground-level) | Forms in sunlight from NO$_x$ and volatile organic compounds (VOCs). It irritates the respiratory system and plants. | Measure by UV photometry. Reduce VOC and NO$_x$ emissions that form it. Do not confuse ground-level ozone with stratospheric ozone. |

- **Photochemical smog:**
  - Sunlight splits NO$_2$ (photolysis) and helps form ozone: $\mathrm{NO_2+h\nu\to NO+O}$; $\mathrm{O+O_2+M\to O_3+M}$.
  - Without VOC reactions, $\mathrm{NO+O_3\to NO_2+O_2}$ limits the net ozone increase.
  - VOC oxidation produces peroxy radicals. For example, $\mathrm{RO_2\cdot+NO\to RO\cdot+NO_2}$ forms NO$_2$ without using up O$_3$.
  - Repeated photolysis lets ozone, PAN (peroxyacetyl nitrate) and aldehydes build up.
  - Reduce traffic and solvent/fuel evaporation emissions, and prevent industrial precursor leaks.
- **Acid deposition:** oxidized SO$_2$/NO$_x$ form acids.
  - $\mathrm{2SO_2+O_2\to2SO_3}$; $\mathrm{SO_3+H_2O\to H_2SO_4}$.
  - $\mathrm{4NO_2+2H_2O+O_2\to4HNO_3}$.
  - Acid deposition can acidify soils and lakes, remove nutrients, corrode materials and injure foliage.
  - Reduce emissions at their source. Neutralize affected water only after assessing ecological effects.
- **Ozone chemistry:**
  - Stratospheric O$_3$ absorbs harmful UV radiation. Ground-level O$_3$ damages lungs and vegetation.
  - CFC photolysis releases Cl radicals: $\mathrm{Cl\cdot+O_3\to ClO\cdot+O_2}$; $\mathrm{ClO\cdot+O\to Cl\cdot+O_2}$ (net $\mathrm{O_3+O\to2O_2}$).
  - NO$_x$ can also catalyze ozone loss aloft.
  - Control ozone-depleting substances under applicable phaseout/containment rules; replace and recover refrigerants responsibly.
- **Greenhouse effect:** greenhouse gases absorb and re-emit outgoing infrared radiation. Higher concentrations change Earth's energy balance and climate.
  - Source examples: CO$_2$ from combustion/cement; CH$_4$ leaks/agriculture; N$_2$O fertilizer/industry; refrigerants from leakage.
  - Controls: efficiency, methane-leak repair, cleaner energy/processes and verified capture.
  - Ozone depletion and global warming occur through different mechanisms.
- **Sulfur removal and particulate control:**
  - Cleaning coal before combustion removes mineral and pyritic sulfur, but not all organic sulfur.
  - Low-sulfur fuel and post-combustion FGD reduce the remaining emissions.
  - Cyclones remove coarse dust. Bag filters and ESPs capture finer particles.
  - Manage spent sorbent and ash safely; do not shift the pollution to water or land.
- **Instrument cue:**
  - For stack gases, use NDIR for CO, chemiluminescence for NO$_x$, and UV fluorescence/absorption for SO$_2$.
  - Use calibrated gravimetric or optical methods for particulate matter (PM).
  - Results require representative sampling, calibration, blank/zero/span checks and correction for moisture and flow.
  - Measuring with an instrument does not itself control emissions.

### 13.6 Water pollution, treatment and industrial effluents

- **Hydrologic cycle:**
  1. Solar energy drives evaporation and plant transpiration.
  2. Water condenses and falls as precipitation.
  3. Water runs off or infiltrates into streams, lakes, aquifers and the ocean.
  - Local water supplies are limited. Water withdrawal, dams, land use and pollution change its flow, storage and quality.
- **Aquatic ecosystem:** water chemistry and flow support microbes, plants and animals.
  - Excess nutrients cause eutrophication and lower dissolved oxygen. Toxic metals and pesticides harm organisms. Hot or salty effluent can damage habitats.
  - Sample point-source effluent at its discharge. Monitor diffuse farm or urban runoff across the watershed.
- **Water-quality measures:**
  - pH and temperature; turbidity and total suspended solids (TSS).
  - Conductivity and total dissolved solids (TDS); alkalinity and hardness; chloride, sulfate and salinity.
  - Dissolved oxygen (DO), biochemical oxygen demand (BOD), chemical oxygen demand (COD) and total organic carbon (TOC).
  - Nutrients, oil/grease, pathogens, and relevant metals and organic chemicals.
  - For household water, check pathogens, turbidity, salinity, and toxic substances.
  - Industrial process water may require low hardness/silica/chloride or defined conductivity.
  - No single measurement proves that water is safe to drink or suitable for a process.
- **Treatment train:**
  1. Screen and remove grit; equalize the flow.
  2. Settle, skim and neutralize; apply secondary biological treatment.
  3. Polish and disinfect; monitor for reuse or permitted discharge.
  - Secondary treatment uses an activated-sludge process or trickling filter. It adds air and separates biomass (microbial solids).
  - Tertiary polishing removes nutrients by adsorption, membranes or ion exchange as needed.
  - Primary treatment removes solids that settle or float.
  - Secondary treatment biodegrades much of the organic load.
  - Tertiary treatment targets remaining nutrients, salts, colour, metals or pathogens.
  - Separate and characterize sludge from primary, biological and chemical treatment.

![Industrial air and water control flow: capture pollutants, treat water, manage sludge, then verify the outlet](images/phys_chem302_industry_environment.svg)

| Industry named in CHEM302 | Typical wastewater | Treatment logic (select to analysis) |
|---|---|---|
| Electroplating | Acids/alkalis, Cr(VI), Ni/Cu/Zn, cyanide or complexing agents. | Keep different waste streams separate. Reduce Cr(VI), e.g. $\mathrm{Cr_2O_7^{2-}+14H^++6Fe^{2+}\to2Cr^{3+}+6Fe^{3+}+7H_2O}$. Precipitate hydroxides at controlled pH: $\mathrm{M^{2+}+2OH^-\to M(OH)_2(s)}$. Recover metals or use ion exchange. Treat cyanide with a validated oxidation process. |
| Textile | Dyes/colour, salts, surfactants, and variable pH/COD. | Equalize the flow and adjust pH. Remove colour by coagulation, adsorption or oxidation. Biologically treat biodegradable waste. Use membranes or advanced oxidation for dyes that resist breakdown. |
| Tannery | Chromium, sulfide, high organic load and suspended solids. | Keep chromium and sulfide streams separate. Recover Cr(III) and oxidize sulfide under controlled conditions. Remove solids first, then apply biological treatment. Characterize chromium sludge. |
| Dairy | Fats/proteins, cleaning agents and high biodegradable BOD/COD. | Use screens, a fat trap and dissolved-air flotation (DAF); then equalize and apply anaerobic or aerobic biological treatment. Control sudden high loads and reuse recovered biogas where suitable. |
| Petroleum/petrochemical | Free or emulsified oil, hydrocarbons, phenols, salts and toxic organic chemicals. | Use an oil–water separator (API) followed by dissolved-air flotation. Apply biological treatment, adsorption or advanced treatment as needed. Recover oil and monitor volatile/toxic components. |
| Agro/fertilizer | Nitrate/ammonia, phosphate, salts, pesticides and solids. | Keep concentrated streams separate. Recover nutrients, precipitate them or remove nitrogen biologically. Use pesticide-specific adsorption/oxidation. Prevent eutrophication and salinity. |

- **Reverse osmosis (RO):** pressure above the effective osmotic pressure pushes water through a semipermeable membrane. Salts and organic material concentrate in the brine.
  - Pretreatment prevents scale and fouling. Plan how to recover or dispose of the concentrate.
- **Electrodialysis:** a direct-current (DC) field moves ions through alternating cation- and anion-exchange membranes. It produces dilute and concentrated streams.
  - It works for ionic solutes, not neutral organic molecules.
- **Ion exchange:** a functionalized resin trades H$^+$/Na$^+$ or OH$^-$ for ions in the water.
  - Regeneration produces concentrated acid/alkali brine that still needs treatment.
- **Industrial waste/sludge hierarchy:** first prevent, reuse or recycle waste. Keep incompatible or hazardous streams separate, characterize residues and recover metals/solvents.
  - Then stabilize the waste or use controlled thermal destruction/landfill where allowed.
  - Incineration needs combustion and air-pollution controls, plus ash testing. It does not remove every contaminant.

### 13.7 Energy and environment; nuclear pollution

| Source | Conversion / representative equation | Environmental trade-off and control |
|---|---|---|
| Coal / petroleum / natural gas | Chemical energy becomes heat/work; methane combustion: $\mathrm{CH_4+2O_2\to CO_2+2H_2O}$. | Impacts include CO$_2$, NO$_x$, SO$_x$, PM, ash, spills and extraction damage. Improve efficiency, use cleaner fuel, capture sulfur/particles and assess the full life cycle. |
| Fission | Example: $\mathrm{^{235}U+n\to^{141}Ba+^{92}Kr+3n+energy}$. Fission fragments and neutrons sustain a controlled chain reaction. | Low operational CO$_2$, but produces radioactive spent fuel and decay heat, and carries accident risk. Use physical barriers, cooling, monitoring, emergency planning and long-term waste isolation. |
| Fusion | $\mathrm{^2H+^3H\to ^4He+n+17.6\ MeV}$. | Fusion does not have a fission-chain runaway, but neutron activation, tritium, materials and heat remain challenges. Environmental performance depends on the final engineering. |
| Solar | Photovoltaic cells turn light into electricity. Solar-thermal systems collect heat. | Consider mining and manufacturing over the full life cycle, land use and old panels. Choose siting, recycling and storage carefully. |
| Hydrogen | Hydrogen is an energy carrier made from fossil feedstocks, biomass or water electrolysis. Fuel-cell net reaction: $\mathrm{2H_2+O_2\to2H_2O}$. | Hydrogen is not a primary energy source. Its climate impact depends on how it is made and on leakage. Account for compression, flammability and infrastructure. |
| Geothermal | Heat from Earth produces steam/hot fluid to drive a turbine or heat pump. | Impacts depend on the site. Manage brines, released gases, induced earthquakes and reinjection. |
| Tidal / hydel | Water-level or flow energy drives a turbine. | These sources have low direct combustion emissions. Dams and tidal structures can change sediment flow, migration, habitat and communities. Siting and environmental flow matter. |

- **Nuclear waste:**
  - Separate it by radioactivity, half-life and heat. Regulators may define low-, intermediate- and high-level waste differently.
  - Characterize, shield and condition the waste. Provide cooling and containment where needed.
  - Choose disposal to match the hazard and how long it lasts.
  - Reprocessing can recover fuel, but it creates additional waste streams.
- **Nuclear-incident management:**
  - Use several layers of prevention, detection and containment, with trained responders.
  - Monitor radiation, food and water. Communicate clearly and protect responders.
  - Follow competent authorities on sheltering, evacuation and other protective actions.
  - Assess contamination and long-term cleanup. Do not improvise radiation treatment.

### 13.8 Biocatalysis in green chemistry and industry

- **Biocatalyst:** an enzyme or whole cell speeds a defined chemical conversion.
- It can give high chemo-, regio- or enantioselectivity (selecting a reaction, position or stereoisomer) at moderate temperature and pressure.
- Green/process benefits can include fewer protection/deprotection steps and by-products, and use of water or safer solvents.
- Renewable feedstocks and immobilized/reusable enzymes may reduce energy use and simplify separation.
- **Representative fermentation:**
  - Yeast, anaerobic: $\mathrm{C_6H_{12}O_6\to2C_2H_5OH+2CO_2}$.
  - Aerobic citric-acid theoretical balance: $\mathrm{C_6H_{12}O_6+\tfrac32O_2\to C_6H_8O_7+2H_2O}$; real yield also depends on biomass/by-products.
  - Lipase can catalyze $\mathrm{triglyceride+3CH_3OH\rightleftharpoons glycerol+3RCO_2CH_3}$ for biodiesel.
- Enzyme activity depends on pH, temperature, solvent, substrate inhibition and mass transfer.
- Assess feedstock, sterilization, product recovery, enzyme lifetime and wastewater. Mild reaction conditions alone do not show that a process is green.

### 13.9 CHEM302 practical cues

> These are measurement principles and calculation cues, not laboratory protocols.
> Follow the instructor's safety, sampling, preservation and disposal methods.

| Practical named in HPU syllabus | Core principle / equation / reporting cue |
|---|---|
| Dissolved oxygen (Winkler) | Fix the sample promptly. Dissolved O$_2$ first forms MnO$_2$: $\mathrm{2Mn^{2+}+O_2+4OH^-\to2MnO_2+2H_2O}$. Acid and iodide release iodine: $\mathrm{MnO_2+2I^-+4H^+\to Mn^{2+}+I_2+2H_2O}$. Titrate the iodine: $\mathrm{I_2+2S_2O_3^{2-}\to2I^-+S_4O_6^{2-}}$. Report mg O$_2$/L. Avoid bubbles and delays before fixing the sample. |
| COD | Reflux the sample with a known excess of acidified dichromate. Back-titrate the unused oxidant with FAS. Use a blank and the prescribed catalyst/chloride masking. Reduction half-reaction: $\mathrm{Cr_2O_7^{2-}+14H^++6e^-\to2Cr^{3+}+7H_2O}$. $\mathrm{COD\ (mg/L)=(A-B)N\times8000/V_s}$; $A$ and $B$ are the blank and sample FAS volumes (mL), $N$ is FAS normality, and $V_s$ is sample volume (mL). Dichromate/acid/metal waste is hazardous. |
| BOD$_5$ | Measure DO before and after incubating the sample for 5 days in the dark at the prescribed $20^\circ$C. Apply dilution, seed and blank corrections where needed. Simplified form: $\mathrm{BOD_5=(D_i-D_f)/P}$ mg/L, where $P$ is the sample-volume fraction. Do not let bottles gain or lose air. |
| Available chlorine in bleach | Acidify an aliquot with excess KI. Titrate the released I$_2$ with standard thiosulfate. Available Cl$_2$ equivalent: $n(Cl_2)=n(I_2)=\tfrac12n(S_2O_3^{2-})$. Convert this to mass % of the sample. Protect the sample from light and acid fumes; use the actual sample mass and a blank. |
| Chloride / salinity estimate | Mohr titration measures chloride: $\mathrm{Ag^++Cl^-\to AgCl(s)}$. The first excess Ag$^+$ forms the red-brown $\mathrm{Ag_2CrO_4}$ endpoint. In a suitable known matrix, chloride can estimate salinity; it does not measure all salts in mixed water. AgNO$_3$/chromate is **not** a sulfate assay. |
| Sulfate | Use the sulfate method prescribed in the course. A common screening method forms BaSO$_4$ precipitate/turbidity: $\mathrm{Ba^{2+}+SO_4^{2-}\to BaSO_4(s)}$. Control pH and interferences; report calibration and recovery. |
| Total alkalinity | Titrate to the phenolphthalein endpoint $P$ and total endpoint $T$ (methyl-orange/mixed indicator). Use equivalents: if $P=0$, all alkalinity is bicarbonate; if $0<P<T/2$, $CO_3^{2-}=2P$, $HCO_3^-=T-2P$; if $P=T/2$, all is $CO_3^{2-}$ (no OH$^-$ or HCO$_3^-$); if $P>T/2$, $OH^-=2P-T$, $CO_3^{2-}=2(T-P)$. Convert consistently, often to mg/L as CaCO$_3$. |
| Dissolved CO$_2$ | Titrate promptly with standard NaOH to the prescribed phenolphthalein endpoint: $\mathrm{CO_2+OH^-\to HCO_3^-}$. For this one-equivalent endpoint, $\mathrm{CO_2\ (mg/L)=V_{NaOH}N\times44000/V_s}$, with volumes in mL. Alkalinity, interferences and CO$_2$ loss can change the result. |
| Bioindicators | Observe defined communities of macroinvertebrates/diatoms or lichens. Sensitive and tolerant species show cumulative ecological conditions, not one specific pollutant concentration. Identify organisms to the level required by the course; compare similar sites and seasons. |
| Suspended particulate matter (SPM) | Condition and weigh a filter before and after sampling a known, calibrated volume of air: $\mathrm{SPM\ (mg/m^3)=(m_2-m_1-blank)/V_{air}}$. Use a size-selective sampler for PM$_{10}$/PM$_{2.5}$. Moisture, flow and handling affect the mass. |
| Borax / boric acid preparation | Acidify borax to crystallize boric acid: $\mathrm{Na_2B_4O_7\cdot10H_2O+H_2SO_4\to4H_3BO_3+Na_2SO_4+5H_2O}$. Cool to form crystals, then check yield/purity. The reverse boric-acid/carbonate crystallization reaction is balanced in §13.2. |

> **Completeness marker:**
> - Gases and 13 named inorganic chemicals.
> - Metallurgy and each named refining method.
> - Ecosystems and C/N/S cycles; atmospheric regions, pollutant chemistry, smog, ozone, warming, measurement and controls.
> - Water pollution, named effluents/treatment and all three desalination/polishing methods; energy/nuclear waste; biocatalysis.
> - All ten laboratory items are represented. The chloride/sulfate/salinity practical is one syllabus entry, shown as separate analyte-method rows here.

- **Worked COD example:** 25.0 mL sample uses 8.60 mL of 0.0250 N FAS; blank uses 12.40 mL.
  - $\mathrm{COD=(12.40-8.60)(0.0250)(8000)/25.0=30.4\ mg\ O_2/L}$.
  - Higher sample oxidant demand leaves less dichromate and therefore uses less FAS than the blank.
- **Worked BOD$_5$ example:** a diluted bottle has $D_i=8.4$ and $D_f=4.8$ mg O$_2$/L, $P=0.25$ sample fraction and no seed correction.
  - $\mathrm{BOD_5=(8.4-4.8)/0.25=14.4\ mg/L}$.
  - If the bottle gains/loses air or the DO drop is outside the method’s valid range, reject/repeat per the prescribed method.

## 14. Optional HPU B.Sc. CHEM307 SEC: Chemical Technology, Society and Business Skills

> **Historical SEC comparator:** CHEM307 in the HPU 2018–19 B.Sc. syllabus combines chemical technology with social, business and IP topics.
> - It is outside the supplied HPRCA chemistry list.
> - This is a short concept map, not a business, investment or legal course.

- **Related topics:**
  - For distillation, extraction, leaching, absorption/adsorption, equipment, scale-up and clean technology, see [§8 Separation Processes](#8-separation-processes-distillation-extraction-and-industry).
  - CHEM302 chemical/manufacturing examples are in [§13](#13-optional-hpu-bsc-chem302-industrial-chemistry-and-environment).
  - Related inorganic products are cross-linked in [Inorganic supplement §7.4](inorganic.md#74-industrial-chemicals-and-environment-hpu-bsc-chem302-dse-optional).

### 14.1 Society and chemical literacy

| CHEM307 lens | Useful chemistry question |
|---|---|
| Air and water; trace pollutants | Which chemical species is present, at what concentration, and how can people or organisms contact it? How does it change, and how uncertain is the measurement? Distinguish a substance's hazard from the risk at a given dose/exposure. See the pollutant, monitoring and treatment maps in §13.5–13.6. |
| Natural/renewable, fossil and nuclear energy | Compare energy conversion, material/feed needs, life-cycle emissions, waste, reliability and local/ecosystem effects. Do not compare only emissions where energy is used. See §13.7. |
| Plastics and natural analogues; proteins and nucleic acids | Compare monomers/building blocks, how structure affects properties and function, production route, durability, biodegradation and disposal. See the [Organic supplement](organic.md) for polymers and biomolecules. |
| Reactivity: combustion, drugs and genetic engineering | Trace structure → chemical change → product/use → exposure and waste. Compare benefits, selectivity, safety, environmental fate, evidence and alternatives. Being “natural” or “synthetic” alone does not prove safety. |

**Chemical-literacy checklist:**
- Read units and concentration basis.
- Ask how a sample was collected.
- Distinguish correlation from causation.
- Check uncertainty and source quality.
- Track material and energy through a process.
- Identify who benefits, who is exposed and where wastes go.

### 14.2 Business basics, project management and routes to market

- **Need and plan:**
  - State who the user is and what problem the product/service solves. Show evidence that people need it, define its specifications and compare alternatives.
  - Estimate raw materials (feedstock), equipment, labour, energy, safety controls, quality testing, waste treatment, capital and cost per unit.
- **Project management:** define scope, owner, milestones, budget, dependencies and risks.
  - Typical stages: check literature and prior art (known or disclosed inventions) → test at bench scale → screen for hazards and environmental impacts → run a pilot and scale up → validate quality/regulatory needs → decide whether to launch.
  - Set clear stop/go rules before spending money on scale-up.
- **Route to market:** choose among own manufacture, contract manufacture, licensing, technical service or joint venture.
  - Plan quality assurance (QA), packaging, distribution, customer support, returns and end-of-life.
  - The route depends on process know-how, capital, production scale, IP, regulation and supply-chain capacity.
- **Chemistry industry and economies:**
  - Fertilizers, pharmaceuticals, polymers, specialty chemicals, energy, metals, food and environmental services support agriculture, health, infrastructure and exports.
  - Challenges include raw-material/energy costs, imported technology, failed scale-up, skills, process safety, emissions/water use, waste liability, product quality and changing markets.
  - Opportunities include cleaner processes, local resource recovery, better catalysts, diagnostics and high-value materials.
  - India/global comparisons need dated trade, jobs and market data; this note makes no current market-size claim.

**Small break-even example:** a pilot product has fixed annual cost ₹2,00,000, variable cost ₹40 per unit and selling price ₹65 per unit.

- Contribution per unit = ₹65 − ₹40 = ₹25.
- Break-even quantity: $Q_{BE}=F/(p-v)$.
  - $F$ is fixed cost; $p$ is selling price per unit; $v$ is variable cost per unit.
  - Here: ₹2,00,000/(₹65−₹40) = **8,000 units**.
- At 10,000 units, simple contribution after fixed cost = 10,000 × ₹25 − ₹2,00,000 = ₹50,000.
- This simplified example excludes taxes, interest, depreciation, price changes, capacity limits, unsold stock, quality failures, safety/environmental rules and market response.
- It is not an investment forecast.

### 14.3 Intellectual property and patents (concept only)

- **IP families:** patents (technical inventions), copyright (original expression), trademarks (brand/source identifiers), industrial designs (appearance), and trade secrets/confidential know-how.
- Choose protection based on what the work is. A brand name cannot patent a chemical process.
- In India, IP India summarizes patent criteria as a **new** product/process, an **inventive step** and **industrial applicability**, subject to legal exclusions.
  - Patent claims state the protection requested. A patent applies only in its territory and lasts for a limited time; filing requires public disclosure.
  - Public disclosure can affect novelty. Check the current rule before presenting or publishing an invention.
- Do not assume a known molecule, natural discovery, business idea or routine formulation is patentable.
  - Search prior art, record who invented and owns the work, and consult a qualified IP professional for real cases.
  - This is an exam-level overview, not legal advice.

## 15. Optional HPU M.Sc. CHEM205 GE: Environmental Chemistry

> **Scope:** CHEM205 is a Semester II General Elective in HPU M.Sc. CBCS 2022–23.
> - It is not part of the supplied HPRCA topic list or a universal M.Sc. core requirement.
> - Official course outline: [p. 17 of the HPU M.Sc. syllabus](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf).
> - This short extension covers its named subtopics for comparison; CHEM302's separate industrial-environment course is in [§13](#13-optional-hpu-bsc-chem302-industrial-chemistry-and-environment).
> - The same HPU source labels CHEM205 GE, while CHEM203 is a core paper.

![Sources, environmental compartments, pollutant fate, exposure, analysis and control](images/phys_chem205_fate.svg)

### 15.1 Air, water and soil: source → fate → effect

- **Air:** know the atmospheric layers and composition, and how the atmosphere balances radiation.
  - Study how particles, ions/radicals and photochemical reactions relate to carbon, nitrogen and sulfur oxides, acid rain, smog, greenhouse warming, ozone depletion and controls.
  - Atmospheric chemistry and control examples: [§13.5](#135-air-pollution-atmospheric-chemistry-and-controls).
  - Use the HPU/HPBOSE level required by the question.
- **Water bodies:** lake, river, stream, sea and groundwater composition changes with geology, flow, salinity, temperature and dissolved organic matter.
  - Trace the hydrological cycle and catchment inputs.
- **Natural-water complexation:** ligands (ions or molecules that bind a metal) include natural organic matter, carbonate and chloride. They bind dissolved metals:
  \[
  \mathrm{M^{z+}+L^{n-}\rightleftharpoons ML^{(z-n)+}}.
  \]
  - Complexation changes the activity of free ions, solubility, transport, bioavailability (how available a substance is to organisms) and analytical recovery.
  - A total-metal measurement and a free-metal measurement describe different amounts; do not treat them as interchangeable.
- **Microbially mediated redox:** microbes can oxidize organic matter while reducing other substances.
  - The electron acceptors can be used in sequence: dissolved O$_2$, nitrate, Mn(IV)/Fe(III) oxides, sulfate and CO$_2$.
  - Examples of reduction half-reactions:
  \[
  \mathrm{NO_3^-+2H^++2e^-\to NO_2^-+H_2O};\qquad
  \mathrm{SO_4^{2-}+10H^++8e^-\to H_2S+4H_2O}.
  \]
  - These equations show linked electron transfer by microbes. Actual products depend on pH, substrates, organisms and redox conditions.
- **Water pollution:** identify whether the pollutant is an inorganic ion/metal, organic chemical/pesticide, industrial/domestic effluent, radioactive material or oil.
  - Include eutrophication and acid-mine drainage.
  - Excess N/P promotes algal growth. When the algae decay, microbes consume O$_2$, which can cause hypoxia (low dissolved oxygen).
  - Acid mine drainage forms when sulfide minerals oxidize. The resulting acidity and dissolved Fe/metals can mobilize other contaminants.
  - Treat domestic wastewater by removing solids, oxidizing waste aerobically in activated sludge/trickling filters, then settling and disinfecting it.
  - Sludge can be digested without oxygen (anaerobically) to make biogas.
  - Select industrial treatment for the pollutant and matrix; see [§13.6](#136-water-pollution-treatment-and-industrial-effluents).
- **Soil/lithosphere:** mineral particles, organic matter, water, air and biota.
  - Essential macronutrients: N, P, K, Ca, Mg, S; smaller-amount nutrients: Fe, Mn, Zn, Cu, B, Mo, Cl and Ni.
  - Excess fertilizer salinizes/acidifies soil or leaches nutrients; pesticides may persist, sorb or transform.
  - Risk depends on dose, chemical form (speciation), soil pH/organic matter, mobility and transfer through the food chain.

### 15.2 Water-quality measurement and biological effects

**Water-quality standards:** HPU names parameters and standards, but its syllabus outline gives no numeric limits.
- Compare measured values with the current standard for the intended use (e.g., drinking, ecosystem protection, recreation or effluent discharge).
- Do not apply one threshold to every water.

| Course analyte / concern | Measurement cue | Environmental or biological effect cue |
|---|---|---|
| DO, BOD, COD | Winkler, oxygen-demand tests and calculated dilution corrections; see [§13.9](#139-chem302-practical-cues). | Low DO stresses aquatic organisms; high BOD/COD signals oxygen-consuming load (COD can include non-biodegradable oxidizable material). |
| Fluoride | Ion-selective electrode or validated colorimetric method; calibrate, control pH/interferences. | Deficiency/excess have different effects; chronic excess can cause dental/skeletal fluorosis. |
| Oil and grease | Solvent extraction plus gravimetric or instrumental determination; matrix blanks/recovery matter. | Coating, oxygen-transfer disruption and toxic hydrocarbons; effects depend on composition and exposure. |
| As, Cd, Hg, Pb, Zn, Cu, Cr | Total/dissolved distinction + digestion/speciation as required; AAS/ICP methods are common (see §15.3). | As: chronic systemic toxicity; Cd: kidney/bone; Hg: nervous system/kidney; Pb: nervous system/blood; Cr(VI): toxic/carcinogenic; Zn/Cu are essential but harmful in excess. Oxidation state and dose matter. |
| Cyanide, pesticides | Use compound-specific validated methods; preserve/handle samples as prescribed. | Cyanide inhibits cellular respiration; pesticide effects are class/compound-specific and may include nervous-system, developmental or ecological toxicity. Do not infer a specific hazard from “pesticide” alone. |

- **Biochemical mechanism cues:**
  - As(III) binds enzyme/protein thiols; As(V) can mimic phosphate.
  - Cd and Hg bind thiol-containing proteins; methylmercury is strongly neurotoxic and bioaccumulative.
  - Pb can mimic Ca and disrupt haem synthesis/neurodevelopment.
  - Cr(VI) enters cells as a chromate-like oxyanion; intracellular reduction can cause oxidative/genotoxic stress.
  - Cyanide inhibits cytochrome-c oxidase.
  - Many organophosphates/carbamates inhibit acetylcholinesterase; pesticide mode of action remains compound-specific.

**Quick calculation cue:**
- Bottle dilution fraction: $P=V_{sample}/V_{bottle}$.
- Simple unseeded relation: $\mathrm{BOD_5=(D_i-D_f)/P}$.
- Example: $D_i-D_f=2.0$ mg L$^{-1}$ and $P=0.20$ gives 10 mg L$^{-1}$.
- Apply seed/blank corrections and method validity limits where required.

### 15.3 Instrument choice for pollution monitoring

| Method | Signal / good first choice | Key caveat |
|---|---|---|
| AAS | Atomic absorption spectroscopy measures metals such as Pb, Cd, Cu, Zn or Cr after suitable sample preparation. | Calibrate with standards. Digestion measures total recoverable metal; speciation requires a separate method. |
| UV–visible | Absorbance of a coloured species or validated derivatized analyte (e.g., nutrient/metal complexes). | Selective reagent, blank and matrix correction are essential; a UV–Vis signal is not automatically analyte-specific. |
| IR | Molecular vibration bands for functional groups/organic contaminant fingerprints, especially concentrated or isolated samples. | Mixtures/water and overlapping bands complicate trace quantification; often pair with separation. |
| HPLC | High-performance liquid chromatography suits non-volatile, polar or heat-sensitive organic pollutants, including many pesticides and their transformation products. | Choose a detector/mobile phase. Check extraction, recovery and matrix effects. |
| GC | Gas chromatography suits volatile/semi-volatile organic compounds such as many hydrocarbons and solvents; use a suitable detector or MS. | Non-volatile or heat-sensitive compounds may need derivatization or another method. Control headspace and sample loss. |

**Method selection:**
1. Define the sample matrix and measurand (total, dissolved, free or speciated). Estimate the concentration range and detection limit.
2. Collect and preserve a representative sample.
3. Choose a separation and detection method.
4. Use blanks, calibration, spikes/duplicates and certified reference material where available.
5. Report units, uncertainty, recovery and method limits.
- See Inorganic supplement §8 for general sampling/matrix effects and Physical §13.9 for course-listed wet-chemistry practicals.

### 15.4 Green Chemistry: the 12 principles

- **Why prevention is needed:** managing pollution after it forms can shift contaminants between air, water and solids and consume extra energy/materials.
- **Goal:** design chemical products and processes that reduce or eliminate hazardous substances throughout their life cycle.
- Prevention and good design conserve raw materials and energy, reduce waste and exposure, and support sustainable development while keeping the product useful.

| # | Principle | Exam cue for an environmental/analytical process |
|---:|---|---|
| 1 | Prevent waste | Prevent waste at its source. Avoiding waste is better than treating it after it forms. |
| 2 | Maximize atom economy | Choose reactions that put more reactant atoms into the desired product. $\%AE=100M_r(\text{desired product})/\sum M_r(\text{stoichiometric reactants})$. |
| 3 | Less hazardous chemical syntheses | Reduce the toxicity of reagents/by-products while keeping the process useful. |
| 4 | Design safer chemicals | Keep the needed performance while reducing the chemical's inherent toxicity. |
| 5 | Safer solvents and auxiliaries | Avoid extra materials where possible. Choose solvents/materials with lower hazards. |
| 6 | Energy efficiency | Use room temperature and pressure when practical; reduce energy use. |
| 7 | Renewable feedstocks | Prefer materials that can be replenished when practical and affordable. |
| 8 | Reduce derivatives | Avoid unnecessary protecting groups, activation steps and temporary chemical changes. |
| 9 | Catalysis | Prefer selective catalytic routes to routes that use stoichiometric reagents. |
| 10 | Design for degradation | After use, products should break down into harmless substances. |
| 11 | Real-time analysis for pollution prevention | Monitor the process early enough to prevent hazardous products and waste. |
| 12 | Inherently safer chemistry for accident prevention | Choose substances, forms and conditions that reduce fire, explosion and release risks. Build safety into the process from the start. |

- **Atom-economy example:** $\mathrm{C_2H_5OH+CH_3CO_2H\to CH_3CO_2C_2H_5+H_2O}$.
  - For the ideal 1:1 equation, $\%AE\approx100(88.11)/(46.07+60.05)=83.0\%$.
  - This is theoretical atom placement, not isolated yield or a complete sustainability score; solvent, energy, toxicity and waste still matter.
- Green chemistry is a prevention/design framework, not a substitute for exposure assessment, environmental monitoring or wastewater controls.
  - Compare these 12 principles with the narrower industrial examples in [CHEM302 §13.8](#138-biocatalysis-in-green-chemistry-and-industry).

## Coverage Checklist

- [x] **HPBOSE XI/B.Sc. foundation:**
  - Mole/stoichiometry, empirical/molecular formula and limiting-reagent yield.
  - Systems, laws, calorimetry, enthalpy terms, Hess/Kirchhoff; $K_c/K_p/Q$, Le Chatelier and redox balancing.
- [x] **HPBOSE XII:** concentration forms, solid solutions, gas solubility, Raoult and all colligative/molar-mass/$i$ problems; electrolysis/Faraday, battery/fuel-cell chemistry, corrosion; elementary kinetics and half-lives.
- [x] **HPU B.Sc. physical:** gas kinetic theory, Maxwell speeds, van der Waals/critical constants, mean free path, surface tension, viscosity, thermochemistry, reaction order, phase diagrams and separations/process fundamentals.
- [x] **HPU M.Sc. core:** phase-rule derivation/binary applications; non-equilibrium/electrokinetic terms; colloid stability/double layer/zeta; symmetric-top, non-rigid and rovibrational/Raman extensions.
- [x] **HPBOSE physical practicals:** standards/titration, pH/equilibrium shifts, kinetics, thermochemistry, cell potential and chromatography/$R_f$.
  - Includes one illustrative teacher-approved water-hardness project, with controls, observations and safety cues.
- [x] **Additional named crosswalk items:**
  - Resonance/solution enthalpy; $K_x$ equilibrium; order-from-rates and transition-state kinetics.
  - Electro-osmotic/streaming-potential coupling; I$^-$–H$_2$O$_2$ and KIO$_3$–Na$_2$SO$_3$ clocks; dry-cell reactions.
  - Free-electron polyene model; instrumental families, NQR, advanced quantum/solid-state and biophysical/macromolecular extensions.
- [x] **Optional CHEM302 DSE extension:**
  - Industrial gases/inorganic chemicals and production/use/safety/assay cues.
  - Metallurgy/purification routes, environmental units, water-effluent industries/treatment, energy/nuclear pollution, biocatalysis and practicals.
  - Labeled historical/elective and summary depth.
- [x] **Optional CHEM307 SEC extension:**
  - Process principles/equipment, society/chemical literacy, syllabus example domains.
  - Business plan/market/project management/routes to market, India/global industry role, finance/break-even example and IP/patents.
  - Labeled historical/concept-summary depth.
- [x] **Optional HPU M.Sc. CHEM205 GE:** atmosphere/hydrosphere/lithosphere, natural-water complexation and microbial redox, water quality/toxic effects, AAS/UV–Vis/IR/HPLC/GC monitoring choices, and all 12 Green Chemistry principles.
  - This is a concise optional GE bridge, not full-course or HPRCA-core coverage.
- [x] Reused VLE, miscibility, phase-equilibrium, colligative, electrochemical-cell and kinetic figures; added Maxwell-speed, binary-eutectic, symmetric-top, Ellingham and industrial/environmental-flow diagrams.

> **Limit:** The checklist is complete for physical items named in the curriculum crosswalk.
> - It is not an exhaustive substitute for full university syllabi, textbooks, specialist electives or laboratory manuals.
> - Optional sections are syllabus-summary depth; follow the course specification where deeper derivations are required.

## Sources and exam alignment

- Official HPBOSE Class XI Chemistry 2025–26, Unit I and its practical/project section, covers mole and formula calculations, stoichiometry, and water hardness/ions. Class XII practicals include standardizing NaOH with oxalic acid and HCl with sodium carbonate. Its project section requires a teacher-approved investigation. These sources support the foundations and paired standardizations in §11.1. [Class XI syllabus](https://www.hpbose.org/Admin/Upload/Sylla.Chem.11.04.08.2025.pdf) · [Class XII syllabus](https://www.hpbose.org/Admin/Upload/Sylla.Chem.12.04.08.2025.pdf)
- Historical official [HPU B.Sc. Chemistry CBCS 2018–19](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf): core phase/thermochemistry/gas kinetics and optional SEC process material; not a full current NEP syllabus.
- Official HPU B.Sc. PDF, **CHEM307 SEC pp. 29–30**: [Chemical Technology, Society and Business Skills for Chemistry](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf); prescribed reference includes Hill, McCreary & Kolb, *Chemistry for Changing Times*. The section is historical course-summary depth.
- The historical HPU B.Sc. syllabus lists **CHEM302TH/PR, pp. 34–35**, as Industrial Chemistry and Environment. Its references include Stocchi, Felder and Rousseau, Kent, Khopkar, and Manahan. This section summarizes those course topics. [HPU B.Sc. syllabus](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf)
- Official [HPU M.Sc. Chemistry CBCS 2022–23 onward](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf): CHEM 203 phase rule, non-equilibrium thermodynamics and colloids; CHEM 103 rotational/rovibrational/Raman spectra; optional Semester II GE CHEM205 Environmental Chemistry (p. 17), summarized selectively in §15.
- Technical cross-checks: U.S. DOE [steam-methane reforming](https://www.energy.gov/cmei/fuels/hydrogen-production-natural-gas-reforming); U.S. EPA [wastewater treatment train](https://www.epa.gov/sites/default/files/2020-10/documents/c4s03.pdf), [air-emission measurement methods](https://www.epa.gov/sites/default/files/2015-05/documents/part_75_cems_field_audit_manual.pdf), and [electrostatic precipitators](https://www.epa.gov/air-emissions-monitoring-knowledge-base/monitoring-control-technique-electrostatic-precipitators); USGS [hydrologic cycle](https://www.usgs.gov/faqs/what-earths-water-cycle) and [BOD](https://www.usgs.gov/water-science-school/science/biochemical-oxygen-demand-bod-and-water); NRC [nuclear emergency preparedness](https://www.nrc.gov/regulations-legislation/fact-sheets-brochures/backgrounder-on-emergency-preparedness-at-nuclear-power-plants); UNEP [ozone science and protection](https://ozone.unep.org/20-questions-and-answers).
- Official IP India [patentability overview](https://ipindia.gov.in/pages/patents/learn/basics-of-patents/which-inventions-can-be-patented): included for the high-level India criteria only; consult current law and qualified counsel for an actual IP question.
- [HPRCA supplied syllabus](../../syllabus.pdf); [physical outline and source maps](../../physical_outline/SYLLABUS_COVERAGE.md); [DeVoe phase-rule chapter](../../raw_data/03_physical_chemistry/lt_devoe_thermo/14_13_The_Phase_Rule_and_Phase_Diagrams.md); [molecular-spectroscopy notes](../../raw_data/03_physical_chemistry/lt_physical_libretexts/14_13_Molecular_Spectroscopy.md); [chemical-thermodynamics notes](../../raw_data/03_physical_chemistry/lt_physical_libretexts/20_19_The_First_Law_of_Thermodynamics.md).
- [Teacher Chemistry 26018 question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md): Q2, Q12, Q14, Q19–21, Q24, Q31, Q52, Q55 and Q62 are practice cues only. The paper is a **different post code**, auto-extracted and not a verified answer key; it does not establish target-post topic weighting.

> **Source note:** HPU B.Sc. 2018–19 content is a historical comparator; its SEC/DSE material is optional.
> - HPU M.Sc. electives are specialization-dependent.
> - The supplied HPRCA exam syllabus is narrower than these full curricula; the supplement labels extended material so it can be revised selectively.
