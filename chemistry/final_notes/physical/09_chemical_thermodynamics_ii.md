# 09. Chemical Thermodynamics II

**Exam map:**
- Extent of reaction and affinity.
- Partial molar properties, chemical potential and Gibbs–Duhem.
- Temperature/pressure dependence; pure-phase and ideal-gas chemical potentials.
- Mixing and real-gas fugacity.

## 1. Chemical affinity

- **Reaction extent:** stoichiometry: $\sum_i\nu_iB_i=0$.
  - Reactants: $\nu_i<0$; products: $\nu_i>0$.
  - Extent $\xi$: $n_i=n_{i,0}+\nu_i\xi$, $dn_i=\nu_i d\xi$.
- At fixed $T,P$, $dG=\sum_i\mu_i dn_i=(\sum_i\nu_i\mu_i)d\xi=\Delta_rG\,d\xi$.
- **De Donder affinity:** $A=-\Delta_rG=-\sum_i\nu_i\mu_i$ (J mol$^{-1}$ per reaction extent).
  - $A>0$: forward extent; $A<0$: reverse extent; $A=0$: equilibrium.
- Entropy-production rate: $\sigma=A\dot\xi/T\ge0$. Coupled reactions may have a negative individual contribution only if total $\sum_\rho A_\rho\dot\xi_\rho/T\ge0$.
- Dimensionless activity quotient $Q$, equilibrium constant $K$: $\Delta_rG=RT\ln(Q/K)$; $A=RT\ln(K/Q)$; $A^\circ=RT\ln K$.
- **Determining affinity:**
  1. Reversible cell EMF: $A=nFE_{cell}$ (J mol$^{-1}$ reaction; $n$ electrons, $F$ C mol$^{-1}$, $E$ V).
  2. Equilibrium composition → $K$ → $A^\circ=RT\ln K$.
  3. Calorimetry → $\Delta_rH^\circ$; Third-Law heat capacities → $\Delta_rS^\circ$; $A^\circ=-\Delta_rG^\circ=-\Delta_rH^\circ+T\Delta_rS^\circ$.
- **Example:** $K=10$, $Q=2$ at 298 K: $A=RT\ln(10/2)=3.99$ kJ mol$^{-1}$, forward spontaneous.

## 2. Partial molar properties and chemical potential

- Extensive property $X(T,P,n_1,\dots,n_c)$: partial molar value
  $$\bar X_i=\left(\frac{\partial X}{\partial n_i}\right)_{T,P,n_{j\ne i}}.$$
  - Incremental property per added $i$ at fixed $T,P$ and other component amounts.
  - Composition-dependent; need not equal pure-component molar value $X_i^*$.
- **Extensive properties:** Euler relation $X=\sum_i n_i\bar X_i$.
- **Example:** ethanol–water mixing reduces volume; partial molar volume may differ from both pure-liquid molar volumes.
- Gibbs: $\bar G_i=(\partial G/\partial n_i)_{T,P,n_j}=\mu_i$ = **chemical potential** (J mol$^{-1}$). Partial molar $U,H,A$ are not chemical potentials.
- Open-system fundamental equation:
  $$dG=-S\,dT+V\,dP+\sum_i\mu_i\,dn_i.$$
  - Phase equilibrium: each species has equal $\mu_i$ in coexisting phases; otherwise transfer lowers $G$.
  - Chemical equilibrium: $\sum_i\nu_i\mu_i=0$.

### Gibbs–Duhem equation

- Euler: $G=\sum_i n_i\mu_i$. Differentiate; compare fundamental equation:
  $$dG=\sum_i\mu_i\,dn_i+\sum_i n_i\,d\mu_i
  =-S\,dT+V\,dP+\sum_i\mu_i\,dn_i.$$
  Therefore
  $$\sum_i n_i\,d\mu_i=-S\,dT+V\,dP,$$
  fixed $T,P$: $\sum_i n_i\,d\mu_i=0$ or $\sum_i x_i\,d\mu_i=0$.
- **Binary Gibbs–Duhem relation:** $x_1d\mu_1+x_2d\mu_2=0$.
  - Chemical potentials composition-linked; not independent.
  - One component potential/activity → other component; check mixture-data consistency.
- **Tangent readout (binary):** at $x_1=0.40$, let measured $M=30.0\ {\rm cm^3\,mol^{-1}}$ and tangent slope $dM/dx_1=10.0\ {\rm cm^3\,mol^{-1}}$.
  - $\bar M_1=M+x_2(dM/dx_1)=30+0.60(10)=36.0\ {\rm cm^3\,mol^{-1}}$.
  - $\bar M_2=M-x_1(dM/dx_1)=30-0.40(10)=26.0\ {\rm cm^3\,mol^{-1}}$.
  - Euler check: $0.40(36)+0.60(26)=30.0$.
  - Tangent intercepts at $x_1=1$ and $x_1=0$, respectively.

## 3. Temperature and pressure variation

- $dG$ + partial molar definition, fixed composition:
  $$\left(\frac{\partial\mu_i}{\partial T}\right)_{P,x}=-\bar S_i,\qquad
  \left(\frac{\partial\mu_i}{\partial P}\right)_{T,x}=\bar V_i.$$
  - Usually $\bar S_i,\bar V_i>0$: $\mu_i$ decreases with $T$, increases with $P$.
  - Temperature slope magnitude: gas usually larger than liquid/solid.
  - Pressure: strong gas effect; modest condensed-phase effect.
- Gibbs–Helmholtz form:
  $$\left(\frac{\partial(\mu_i/T)}{\partial T}\right)_{P,x}
  =-\frac{\bar H_i}{T^2}.$$
  Fixed $T$: $\Delta\mu_i=\int\bar V_i\,dP$.

## 4. Chemical potential of pure substances and ideal gases

- **Pure solid/liquid:** exact at fixed $T$: $\mu^*(T,P)-\mu^*(T,P^\circ)=\int_{P^\circ}^{P}V_m\,dP$. For nearly incompressible phases:
  $$\mu^*(T,P)\approx\mu^\circ(T)+V_m^*(P-P^\circ).$$
  Small $V_m$: moderate pressure changes have small effect; pure solid/liquid activity = 1 at standard state.
- **Pure ideal gas:** using $d\mu=V_m dP=RT\,dP/P$:
  $$\mu(T,P)=\mu^\circ(T)+RT\ln(P/P^\circ).$$
- **Ideal-gas mixture:** component $i$ responds to partial pressure $p_i=y_iP$:
  $$\mu_i(T,P,y)=\mu_i^\circ(T)+RT\ln(y_iP/P^\circ).$$
  Ideal-gas chemical potential at component partial pressure, not total pressure alone.
- **Ideal mixing:** ideal gases mixed at constant $T,P$: $\Delta H_{mix}=\Delta V_{mix}=0$;
  $$\Delta S_{mix}=-R\sum_i n_i\ln x_i,\qquad
  \Delta G_{mix}=RT\sum_i n_i\ln x_i<0.$$
  $RT\ln x_i$ term in each $\mu_i$ → entropy rises, free energy falls.
- **Mixing example:** 1 mol each of ideal gases A and B at 298 K.
  - $\Delta G_{mix}=2RT\ln(0.5)=-3.44$ kJ.
  - $\Delta S_{mix}=2R\ln2=11.5$ J K$^{-1}$.

![Chemical-potential response to temperature and pressure](images/09_chemical_potential.svg)

## 5. Fugacity and fugacity coefficient

- Real gas: $pV_m\ne RT$ generally. Fugacity $f$ preserves ideal-gas chemical-potential form:
  $$\mu(T,P)=\mu^\circ(T)+RT\ln(f/P^\circ),\qquad
  f=\phi P.$$
  - Fugacity coefficient $\phi=f/P$: dimensionless.
  - Ideal-gas limit $P\to0$: $f\to P$, $\phi\to1$.
  - Mixture component $i$: $f_i=\phi_i y_iP$.
- **Determine from PVT data:** $d\mu=V_m dP=RT\,d\ln f$:
  $$\ln\phi=\int_0^P(Z-1)\frac{dP}{P},\qquad Z=\frac{PV_m}{RT}.$$
  - Integrate compressibility-factor data at fixed $T$; alternatively use equation of state/fugacity chart.
  - Low pressure: second virial coefficient $B(T)$, $Z\approx1+BP/(RT)$:
  $$\ln\phi\approx\frac{BP}{RT}.$$
- **Worked low-pressure virial example:** at 300 K, use $B=-120\ {\rm cm^3\,mol^{-1}}=-1.20\times10^{-4}\ {\rm m^3\,mol^{-1}}$ and $P=10.0$ bar $=1.00\times10^6$ Pa.
  - $\ln\phi\approx BP/(RT)=-0.0481$.
  - $\phi=e^{-0.0481}=0.953$ and $f=\phi P=9.53$ bar.
  - Negative correction: consistent with attraction-dominated behavior.
  - Truncated second-virial result: low pressure, pure gas, fixed $T$.
- Pressure variation: $\left(\frac{\partial\ln\phi}{\partial P}\right)_T=(Z-1)/P$; sign of $Z-1$ gives local slope, while $f/P=\phi$ depends on the integral from zero pressure.
- Temperature variation (pure-fluid residual enthalpy $H^R=H-H^{ideal}$):
  $$\left(\frac{\partial\ln\phi}{\partial T}\right)_P=-\frac{H^R}{RT^2}.$$
  Fugacity coefficient temperature response depends on residual enthalpy; ideal gas $\phi=1$: no correction.
- **Fugacity in equilibrium:** use fugacity in gas-phase equilibrium constants/reaction quotients at elevated pressure.
  - Ideal gas: $f_i\approx y_iP$.
  - Real gas: $f_i=\phi_i y_iP$.

![Tangent-intercept interpretation of partial molar properties](images/09_partial_molar.svg)

![Fugacity coefficient trend with pressure](images/09_fugacity.svg)

## Syllabus coverage check

- [x] Chemical affinity definition, direction/equilibrium, entropy production, and EMF/equilibrium/calorimetric determination.
- [x] Partial molar property meaning/additivity; chemical potential as partial molar Gibbs energy.
- [x] Gibbs–Duhem derivation and binary implication.
- [x] $T/P$ dependence; pure condensed phase, pure ideal gas and ideal mixture chemical potentials.
- [x] Mixing $\Delta G,\Delta S$ and ideal-gas example.
- [x] Fugacity, attraction/repulsion trends, PVT/virial $\to\phi\to f$ example, held-fixed $T/P$ derivatives, and partial-molar tangent intercepts.

## Local sources

- [Chapter outline/source map](../../physical_outline/09_chemical_thermodynamics_ii.md)
- [e-PG Pathshala: free-energy functions and partial molar properties (PDF)](../../raw_data/03_physical_chemistry/epgp/P10_Physical_III_Thermo_Surface_FastKinetics/10_M-10._Free_energy_functions_and_Partial_molar_properties.pdf)
- [e-PG Pathshala: thermodynamic potential (PDF)](../../raw_data/03_physical_chemistry/epgp/P10_Physical_III_Thermo_Surface_FastKinetics/13_M-13._Thermodynamic_potential.pdf)
- [Chemical affinity](../../raw_data/03_physical_chemistry/specialized_topics/Chemical_affinity.md)
- [Partial molar properties](../../raw_data/03_physical_chemistry/specialized_topics/Partial_molar_property.md)
- [Gibbs–Duhem equation](../../raw_data/03_physical_chemistry/specialized_topics/Gibbs–Duhem_equation.md)
- [Fugacity](../../raw_data/03_physical_chemistry/specialized_topics/Fugacity.md)
- [DeVoe: mixtures](../../raw_data/03_physical_chemistry/lt_devoe_thermo/10_9_Mixtures.md)
- [DeVoe: pure phases](../../raw_data/03_physical_chemistry/lt_devoe_thermo/08_7_Pure_Substances_in_Single_Phases.md)
