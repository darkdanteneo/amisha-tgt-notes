# 08. Chemical Thermodynamics I

**Exam map:**
- Laws and state functions $U,H,S$.
- Free energies $A,G$ and equilibrium criteria.
- Gibbs–Helmholtz relation and reaction equilibrium.
- Clapeyron/Clausius–Clapeyron relations.
- Colligative properties.

## 1. Laws of thermodynamics

- **Zeroth law:**
  - A and B each in thermal equilibrium with C → A and B in thermal equilibrium.
  - Defines temperature; basis of thermometry.
- **First law:** energy conservation.
  - IUPAC convention: $\Delta U=q+w$; work *on* system positive.
  - $PV$ work: $\delta w=-P_{ext}dV$; reversible expansion: $\delta w_{rev}=-P dV$.
  - $U$: state function; heat/work: path-dependent.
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
- Thermodynamic equilibrium: stable extremum of potential under imposed constraints; no spontaneous change.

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
  - Like signs: crossover $T^*=\Delta H/\Delta S$ when positive.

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
  Any first-order transition. Ice fusion: $\Delta V<0$ → pressure lowers melting point.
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

## Syllabus coverage check

- [x] Zeroth, First, Second and Third laws; $U,H,S$ and sign convention.
- [x] $G$ and $A$, physical significance, fixed-condition spontaneity and equilibrium.
- [x] Gibbs–Helmholtz derivation and applications to $K$, van ’t Hoff and reaction isotherm.
- [x] Clapeyron/Clausius–Clapeyron, assumptions and numerical example.
- [x] Thermodynamic derivations of $\Delta T_b$, $\Delta T_f$, $\pi$, and both dilute-limit $\pi$–$\Delta T$ relations, with boiling/freezing/osmotic diagrams.

## Local sources

- [Chapter outline/source map](../../physical_outline/08_chemical_thermodynamics_i.md)
- [e-PG Pathshala: Zeroth and First Laws (PDF)](../../raw_data/03_physical_chemistry/epgp/P10_Physical_III_Thermo_Surface_FastKinetics/02_M-02._Zeroth_and_first_law_of_thermodynamics.pdf)
- [e-PG Pathshala: free energies and partial molar properties (PDF)](../../raw_data/03_physical_chemistry/epgp/P10_Physical_III_Thermo_Surface_FastKinetics/10_M-10._Free_energy_functions_and_Partial_molar_properties.pdf)
- [Gibbs–Helmholtz reference](../../raw_data/03_physical_chemistry/specialized_topics/Gibbs–Helmholtz_equation.md)
- [Clausius–Clapeyron reference](../../raw_data/03_physical_chemistry/specialized_topics/Clausius–Clapeyron_relation.md)
- [DeVoe: multicomponent equilibrium and colligative properties](../../raw_data/03_physical_chemistry/lt_devoe_thermo/13_12_Equilibrium_Conditions_in_Multicomponent_Systems.md)
- [LibreTexts: nonvolatile-solute solutions](../../raw_data/03_physical_chemistry/lt_physical_libretexts/26_25_Solutions_II_-_Nonvolatile_Solutes.md)
