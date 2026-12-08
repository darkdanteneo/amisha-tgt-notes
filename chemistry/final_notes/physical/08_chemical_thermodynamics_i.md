# 08. Chemical Thermodynamics I

**Exam map:**
- Laws and state functions $U,H,S$.
- Free energies $A,G$ and equilibrium criteria.
- Gibbs–Helmholtz relation and reaction equilibrium.
- Clapeyron/Clausius–Clapeyron relations.
- Colligative properties.

## 1. Laws of thermodynamics

- **Zeroth law:**
  - If A and B are each in thermal equilibrium with C, they are in thermal equilibrium with each other.
  - This defines temperature and forms the basis of thermometry.
- **First law:** energy conservation.
  - IUPAC convention: $\Delta U=q+w$; work *on* system positive.
  - $PV$ work: $\delta w=-P_{ext}dV$; reversible expansion: $\delta w_{rev}=-P dV$.
  - $U$ is a state function; heat and work depend on the path.
- **Enthalpy:** $H=U+PV$.
  - Only $PV$ work: constant $P$, $q_P=\Delta H$; constant $V$, $q_V=\Delta U$.
  - Ideal-gas reaction at one $T$: $\Delta H=\Delta U+\Delta n_gRT$.
- **Second law:** for an isolated universe, $\Delta S_{univ}\ge0$.
  - Reversible: $dS=\delta q_{rev}/T$.
  - Spontaneous irreversible: $\Delta S_{univ}>0$; equilibrium: $\Delta S_{univ}=0$.
  - Ideal-gas isothermal expansion: $\Delta S=nR\ln(V_2/V_1)$.
- **Third law:**
  - Perfect crystal: $S(0\,K)=0$.
  - Absolute entropy: $S(T)=\int_0^T(C_P/T)dT+\sum(\Delta H_{tr}/T_{tr})$.
  - Residual disorder may give $S(0)>0$.
- At thermodynamic equilibrium, the appropriate potential has a stable extremum under the imposed constraints, and no spontaneous change occurs.

## 2. Gibbs and Helmholtz free energies

- Helmholtz $A=U-TS$; Gibbs $G=H-TS=U+PV-TS$. Energy: J; molar energy: J mol$^{-1}$.
- Closed simple compressible system, only $PV$ work:
  $$dU=T\,dS-P\,dV,\quad dA=-S\,dT-P\,dV,$$
  $$dH=T\,dS+V\,dP,\quad dG=-S\,dT+V\,dP.$$
- **Maxwell relations:** mixed second derivatives of $U(S,V)$, $H(S,P)$, $A(T,V)$, $G(T,P)$:
  $$\left(\frac{\partial T}{\partial V}\right)_S=-\left(\frac{\partial P}{\partial S}\right)_V,\quad
  \left(\frac{\partial T}{\partial P}\right)_S=\left(\frac{\partial V}{\partial S}\right)_P,$$
  $$\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial P}{\partial T}\right)_V,\quad
  \left(\frac{\partial S}{\partial P}\right)_T=-\left(\frac{\partial V}{\partial T}\right)_P.$$
  **Application (ideal gas):**
  - $(\partial P/\partial T)_V=nR/V$.
  - Hence $(\partial S/\partial V)_T=nR/V$.
  - Isothermal volume change: integrate → $\Delta S=nR\ln(V_2/V_1)$.
  ![Thermodynamic potentials, natural variables and their Maxwell relations](images/08_maxwell_relations.svg)
- **Significance:**
  - Fixed $T,V$: spontaneous $\Delta A<0$; equilibrium $\Delta A=0$.
  - Fixed $T,P$, no other work: spontaneous $\Delta G<0$; equilibrium $\Delta G=0$.
  - Fixed $T,V$: maximum total work $=-\Delta A$.
  - Fixed $T,P$: maximum useful non-expansion work $=-\Delta G$.
- Reaction free energy at fixed $T,P$: $\Delta_rG=\Delta_rH-T\Delta_rS$.
  - $\Delta H<0,\Delta S>0$: favorable at all $T$.
  - $\Delta H>0,\Delta S<0$: unfavorable at all $T$.
  - When $\Delta H$ and $\Delta S$ have the same sign, the crossover temperature is $T^*=\Delta H/\Delta S$ when positive.

## 3. Gibbs–Helmholtz and thermodynamic equilibrium

- From $G=H-TS$ and $(\partial G/\partial T)_P=-S$:
  $$\left(\frac{\partial(G/T)}{\partial T}\right)_P
  =\frac{T(\partial G/\partial T)_P-G}{T^2}
  =\frac{-TS-G}{T^2}=-\frac{H}{T^2}.$$
  Reaction form: $G,H\to\Delta_rG,\Delta_rH$; units J mol$^{-1}$ K$^{-2}$.
- Since $\Delta_rG^\circ=-RT\ln K$, Gibbs–Helmholtz gives van ’t Hoff:
  $$\frac{d\ln K}{dT}=\frac{\Delta_rH^\circ}{RT^2},\qquad
  \ln\frac{K_2}{K_1}=-\frac{\Delta_rH^\circ}{R}
  \left(\frac1{T_2}-\frac1{T_1}\right),$$
  for nearly constant $\Delta_rH^\circ$. Endothermic reaction: generally $K$ rises with $T$.
- **Reaction isotherm:** $\Delta_rG=\Delta_rG^\circ+RT\ln Q=RT\ln(Q/K)$.
  - $Q<K$: forward spontaneous.
  - $Q>K$: reverse spontaneous.
  - $Q=K$: equilibrium.
- **Example:** at 298 K, $\Delta_rG^\circ=-5.71$ kJ mol$^{-1}$. $K=\exp(5710/(8.314\times298))=10.0$ (dimensionless standard-state equilibrium constant).

## 4. Phase equilibrium: Clapeyron and Clausius–Clapeyron

- Coexistence: $\mu_\alpha=\mu_\beta$; along boundary, equal $d\mu=-S_m dT+V_m dP$ for each phase:
  $$\boxed{\frac{dP}{dT}=\frac{\Delta_{tr}S_m}{\Delta_{tr}V_m}
  =\frac{\Delta_{tr}H_m}{T\Delta_{tr}V_m}}\quad\text{(Clapeyron)}.$$
  This applies to any first-order transition. Ice has $\Delta V<0$ on melting, so increasing pressure lowers its melting point.
- **Clausius–Clapeyron:** liquid–vapour or solid–vapour equilibrium; assumptions:
  - Ideal vapour; negligible condensed-phase volume.
  - $\Delta H_{vap}$ nearly constant.
  - Then $d\ln P/dT=\Delta H_{vap}/(RT^2)$; integrate:
  $$\boxed{\ln(P_2/P_1)=-\frac{\Delta H_{vap}}R
  \left(\frac1{T_2}-\frac1{T_1}\right)}.$$
  $T$: K; consistent pressure units; $\Delta H$: J mol$^{-1}$. $\ln P$ vs $1/T$: slope $=-\Delta H_{vap}/R$.
- **Example:** water, $\Delta H_{vap}\approx40.7$ kJ mol$^{-1}$; starting at 1 atm, 373.15 K, estimate $P$ at 363.15 K: equation gives about 0.70 atm.

![Phase-boundary and vapour-pressure relations](images/08_phase_equilibrium.svg)

## 5. Colligative properties: dilute-solution derivations

- **Assumptions:**
  - Dilute ideal solution.
  - Nonvolatile solute.
  - Solvent activity ≈ mole fraction.
  - For electrolytes, use van ’t Hoff factor $i$ for the effective number of dissolved particles.

- Solvent: $\mu_1^{soln}=\mu_1^*(T,P)+RT\ln x_1$. $x_1<1$ → lower solvent chemical potential and vapour pressure.
- **Boiling elevation:** boiling: solution vapour pressure = external pressure. Combine $\ln x_1\approx-x_2$, Clausius–Clapeyron and $x_2\approx n_2/n_1$:
  $$\Delta T_b=\frac{RT_b^2M_1}{1000\Delta H_{vap}}m=K_bm,\qquad
  K_b=\frac{RT_b^2M_1}{1000\Delta H_{vap}}.$$
- **Freezing depression:** freezing: solid solvent and solution solvent chemical potentials equal. Linearize liquid/solid difference near pure-solvent $T_f$:
  $$\Delta T_f=\frac{RT_f^2M_1}{1000\Delta H_{fus}}m=K_fm,\qquad
  K_f=\frac{RT_f^2M_1}{1000\Delta H_{fus}}.$$
  $M_1$: solvent molar mass (g mol$^{-1}$); $\Delta H$: J mol$^{-1}$; $K_b,K_f$: K kg mol$^{-1}$. Electrolytes: $\Delta T=iKm$.
- **Osmotic pressure:** semipermeable-membrane equilibrium:
  $$\mu_1^*(T,P)=\mu_1^*(T,P+\pi)+RT\ln x_1.$$
  - Incompressible solvent: $\mu_1^*(P+\pi)-\mu_1^*(P)\approx V_{m,1}\pi$.
  - Thus $\pi=-RT\ln x_1/V_{m,1}\approx RTc_2$ (van ’t Hoff’s law).
  - $c_2$: mol m$^{-3}$ → $\pi$: Pa.
- **Connect osmotic pressure and temperature shifts:** in the dilute limit, $\pi\approx RTx_2/V_{m,1}$, $\Delta T_b\approx RT_b^2x_2/\Delta H_{vap}$, $\Delta T_f\approx RT_f^2x_2/\Delta H_{fus}$. Therefore
  $$\pi\approx\frac{\Delta H_{vap}}{V_{m,1}T_b}\Delta T_b,\qquad
  \pi\approx\frac{\Delta H_{fus}}{V_{m,1}T_f}\Delta T_f.$$
  Use solvent molar volume at relevant transition; dilute-limit relations.
- **Boiling-point example:** $m=0.20$ mol kg$^{-1}$ in water; $K_b=0.512$ K kg mol$^{-1}$.
  - Non-electrolyte: $\Delta T_b=0.102$ K.
  - Ideal 1:1 electrolyte with $i\approx2$: $\Delta T_b=0.205$ K.
  - Real solutions: $i$ concentration-dependent.

![Boiling, freezing and osmotic effects in dilute solutions](images/08_colligative.svg)
![Chemical-potential diagram for freezing-point depression](images/08_freezing.svg)

### Van't Hoff factor and molar mass

- **Van't Hoff factor:** $i$ is the observed colligative effect divided by the ideal prediction for an undissociated solute.
  - Dissociation into $\nu$ particles: $i=1+\alpha(\nu-1)$.
  - Association into $n$-mers: $i=1-\alpha(1-1/n)$.
- Real electrolytes may differ: ion interactions make effective particle count concentration-dependent.
- $\Delta T_f=iK_fm$ molar-mass workflow:
  1. Find $m=\Delta T_f/(iK_f)$.
  2. Moles solute $=m\times kg$ solvent.
  3. $M_r=mass_{solute}/n_{solute}$.
- **Example:** dissolve 1.00 g of a nonelectrolyte in 100.0 g of water. Let $\Delta T_f=0.186$ K and $K_f=1.86$ K kg mol⁻¹.
  - Then $m=0.100$, $n=0.0100$ mol and $M_r=100$ g mol⁻¹.
  - If fully dissociated with $i=2$, $m=0.0500$ and $n=0.00500$ mol; apparent $M_r=200$ unless $i$ is included.




## Additional concepts and applications

### System, state variables and sign convention

- **System:** the part being studied. **Surroundings:** everything outside it. The boundary may be real or imaginary.
- **Types of system:**
  - Open: exchanges matter + energy.
  - Closed: exchanges energy, not matter.
  - Isolated: exchanges neither matter nor energy.
- **Intensive properties:** independent of material amount ($T,P,\rho$).
- **Extensive properties:** depend on material amount ($V,U,H,S$).
- Expansion: system does work, $w<0$; compression: $w>0$.
- **Heat capacity:**
  - Total: $C=q/\Delta T$.
  - Specific heat: $c=C/m$.
  - Molar heat capacity: $C_{m}=C/n$.
- Calorimeter balance:
  $$
  q_{\rm rxn}+q_{\rm solution}+q_{\rm cal}=0,
  \quad q_{\rm solution}=mc\Delta T,
  \quad q_{\rm cal}=C_{\rm cal}\Delta T.
  $$
- **Sign check:** solution warms → $q_{\rm solution}>0$; reaction releases heat → $q_{\rm rxn}<0$.

**Quick calorimetry example:** 50.0 g water warms by 2.00 K; ignore cup heat capacity.

- $q_{\rm water}=50.0(4.184)(2.00)=418\,\mathrm J$.
- Reaction heat $q_{\rm rxn}=-418\,\mathrm J$; divide by reacted moles for molar enthalpy.
- Real calorimeter: include $C_{\rm cal}\Delta T$, especially in precise measurements.

**Solution-calorimetry example:**
- Dissolve 2.00 g KNO$_3$ ($M_r=101.10$ g mol$^{-1}$) in 100.0 g water.
- Solution cools by 1.13 K; $C_{\rm cal}=20$ J K$^{-1}$.
- Approximate solution heat capacity by water heat capacity:

- $q_{\rm surr}=(100.0\times4.18+20)(-1.13)=-495$ J; therefore $q_{\rm rxn}=+495$ J.
- $n=2.00/101.10=0.0198$ mol; observed $\Delta_{\rm sol}H\approx+25.0$ kJ mol$^{-1}$ at this final concentration.
- Experimental value at finite concentration.
- Result depends on heat loss, actual solution heat capacity and final concentration.

### Standard enthalpy terms and Hess cycles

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

- **Hess's law:** the enthalpy change $\Delta H$ depends on the initial and final states, not on the path between them.
  - Reverse reaction → reverse $\Delta H$ sign.
  - Multiply equation → multiply $\Delta H$ by same factor.
  - Add equations → add enthalpy changes.
- Bond-enthalpy estimate:
  $$
  \Delta H_{\rm rxn}\approx\sum_{\text{bonds broken}}D-\sum_{\text{bonds formed}}D.
  $$
- Example $\mathrm{H_2+Cl_2\to2HCl(g)}$: using $D_{H-H}=436$, $D_{Cl-Cl}=243$, $D_{H-Cl}=431\;\mathrm{kJ\,mol^{-1}}$,
  $\Delta H\approx436+243-2(431)=-183\;\mathrm{kJ\,mol^{-1}}$.
- Estimate only: tabulated mean bond enthalpies are averages, not exact for each chemical environment.
- **Formation-enthalpy Hess cycle:**
  - Given $\Delta_fH^\circ[CO_2(g)]=-393.5$ kJ mol$^{-1}$ and $\Delta H^\circ[CO(g)+\tfrac12O_2(g)\to CO_2(g)]=-283.0$ kJ mol$^{-1}$.
  - Combine $\mathrm{C(graphite)+O_2\to CO_2}$ with the reverse of $\mathrm{CO+\tfrac12O_2\to CO_2}$:
  - $\Delta_fH^\circ[CO(g)]=-393.5-(-283.0)=-110.5$ kJ mol$^{-1}$.
- **Resonance-energy estimate:**
  - Benzene hydrogenation ≈ $-208$ kJ mol$^{-1}$.
  - Three isolated cyclohexene-like C=C bonds predict ≈ $3(-120)=-360$ kJ mol$^{-1}$.
  - Stabilization relative to localized-bond model ≈ $360-208=152$ kJ mol$^{-1}$.
  - Reference-model estimate; not directly separable stored energy.
- **Integral vs differential enthalpy of solution:**
  - Integral enthalpy: per mole dissolved to stated final concentration.
  - Differential enthalpy: heat per infinitesimal mole added at specified concentration.
  - Diluting $n_s$ moles from $c_i$ to $c_f$: $\Delta H_{\rm dil}=n_s[\Delta_{\rm sol}H_{\rm int}(c_f)-\Delta_{\rm sol}H_{\rm int}(c_i)]$, using the same reference state and temperature.
- Kirchhoff equation for temperature correction:
  $$
  \Delta_rH(T_2)=\Delta_rH(T_1)+\int_{T_1}^{T_2}\Delta_rC_p\,dT;
  \quad \Delta C_p=\sum\nu C_{p,\,products}-\sum\nu C_{p,\,reactants}.
  $$
  - Nearly constant $\Delta C_p$: $\Delta H(T_2)\approx\Delta H(T_1)+\Delta C_p(T_2-T_1)$.
  - Temperature differences: kelvin; match $\Delta C_p$ and $\Delta H$ units.

### Derivation and degrees of freedom

- **Phase:** physically distinct, uniform, mechanically separable region; ice + liquid water = two phases.
- **Component $C$:** minimum independent substances describing all phases; reactions can make $C$ < species count.
- **Degree of freedom $F$:** independent intensive variables changeable without changing phase count.
- For $P$ phases and $C$ components:
  - Before equilibrium constraints: $T,P$ + $P(C-1)$ independent compositions = $2+P(C-1)$ variables.
- Each component: equal chemical potential across phases → $C(P-1)$ equalities.
  - Therefore $F=[2+P(C-1)]-C(P-1)=2+C-P$ (Gibbs phase rule).
- If pressure fixed: $F'=C-P+1$. If both $T,P$ are fixed: $F''=C-P$.
- **Reacting system using species count:** $F=2+S-r-P$.
  - $S$: number of species; $r$: number of independent reaction/other constraints.
  - Equivalently, use independent components $C=S-r$.
- **Examples for a pure substance:** phases are not components.
  - Three phases: $C=1,P=3$, so $F=0$ at the invariant triple point.
  - One phase: $F=2$.

### Binary systems and lever rule

- At fixed $P$, a binary system has $F'=3-P$: one phase → 2 variables; two phases → 1; three-phase invariant point → 0.
- On a $T$–composition diagram at fixed pressure, horizontal tie-line endpoints give coexisting phase compositions $x_\alpha,x_\beta$; overall composition $z$ gives amounts:
  $$
  \frac{n_\alpha}{n_\beta}=\frac{x_\beta-z}{z-x_\alpha};\quad
  f_\alpha=\frac{x_\beta-z}{x_\beta-x_\alpha};\quad
  f_\beta=\frac{z-x_\alpha}{x_\beta-x_\alpha}.
  $$
- **Example.** $x_\alpha=0.20,x_\beta=0.80,z=0.50$: equal phase amounts. If total is 10 mol, each phase has 5 mol.
- Lever rule: mass-balance ratio along tie line.
- Determine equilibrium phase compositions before phase amounts.
- This single tie-line form does not directly apply to ternary diagrams.


![Schematic binary eutectic phase diagram](images/phys_binary_eutectic.svg)

### Canonical diagrams and what to read

| System / diagram | Phases and invariant/equilibrium cue |
|---|---|
| Pure water | $C=1$. Ice, liquid, vapour coexist at triple point: $P=3,F=0$. Fusion line slopes negatively because ice is less dense than liquid water. |
| Sulphur | $C=1$; rhombic and monoclinic solid allotropes, liquid and vapour; diagram has transition/melting/boiling boundaries and triple points. At fixed P, apply $F'=2-P$. |
| Pb–Ag / simple binary eutectic | Two liquidus curves meet at eutectic $E$; at $E$: $L+\alpha+\beta$, fixed $T,x_E$ at fixed $P$. Cooling curves show arrests at liquidus crossing and eutectic halt. |
| NaCl–H₂O | Binary solution with ice/aqueous solution and salt-containing solids; eutectic (cryohydric) point is three-phase and invariant at fixed P. Some diagrams also include hydrate/peritectic regions; read the actual given diagram. |
| Mg–Zn | Binary metallic system; inspect for terminal solid solutions/intermetallic compounds and liquidus/eutectic/peritectic features. Count only phases actually present at the stated point; use the diagram rather than assuming a simple eutectic. |
| Partially miscible liquids | Two liquid phases in miscibility gap; tie-line ends are conjugate compositions. At fixed $T,P$, both phase compositions are fixed; overall composition changes relative amounts. UCST/LCST marks merging of liquid phases. |

- Two-phase region: bulk composition differs from each phase composition.
- Gibbs phase rule supports phase-diagram interpretation; apply it when the number of components, phases and variables are given.
