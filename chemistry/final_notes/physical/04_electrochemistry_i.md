# Electrochemistry-I (Syllabus 1.c.iv)

> - Conductivity \(\kappa\) is a property per volume; molar conductivity \(\Lambda_m\) is per mole.
> - Use consistent units and distinguish electrolyte formula-unit concentration from equivalent concentration.

## 1. Electrical Conductance in Electrolytic Solutions

### 1.1 Metallic (Electronic) vs. Electrolytic (Ionic) Conduction

- Metals conduct by electron motion; electrolytes conduct by cation/anion migration and carry matter/chemical change at electrodes.
- Electrolytic conductivity depends on ion concentration, charge, mobility, solvent viscosity, temperature, and ion interactions.

### 1.2 Resistance (\(R\)), Conductance (\(G\)), Resistivity (\(\rho\)), and Specific Conductance (\(\kappa\))

- \(R=V/I\) in \(\Omega\); \(G=1/R\) in S; \(\rho=RA/l\) in \(\Omega\,{\rm m}\) or \(\Omega\,{\rm cm}\).
- Conductivity \(\kappa=1/\rho=Gl/A\), units S m\(^{-1}\) or S cm\(^{-1}\). Higher \(\kappa\) means better conducting solution.

### 1.3 Cell Constant (\(G^* = l/A\)) and Experimental Measurement of Conductance

- For parallel electrodes, cell constant \(K_{\rm cell}=l/A\) (cm\(^{-1}\) or m\(^{-1}\)); calibrate with standard electrolyte because real cell geometry is imperfect.
- \(\kappa=K_{\rm cell}G=K_{\rm cell}/R\). AC bridge measurement reduces electrode polarization/electrolysis.
- The full resistance → conductivity → molar-conductivity calculation is shown in §1.5.

### 1.4 Equivalent Conductivity (\(\Lambda_{\rm eq}\)) and Molar Conductivity (\(\Lambda_m\))

- \(\Lambda_m=\kappa/c\) in SI when \(c\) is mol m\(^{-3}\), giving S m\(^2\) mol\(^{-1}\).
- Common laboratory units:
  \[
  \Lambda_m({\rm S\,cm^2\,mol^{-1}})=\frac{1000\,\kappa({\rm S\,cm^{-1}})}{c({\rm mol\,L^{-1}})}.
  \]
- Equivalent conductivity \(\Lambda_{\rm eq}=1000\kappa/N\) in S cm\(^2\) eq\(^{-1}\), where \(N\) is eq L\(^{-1}\); for CaCl\(_2\), \(c_{\rm eq}=2c\), so \(\Lambda_{\rm eq}=\Lambda_m/2\).
- For the common-unit conversion, use \(\Lambda_m=1000\kappa/c\) with \(\kappa\) in S cm\(^{-1}\) and \(c\) in mol L\(^{-1}\).

| Quantity | SI route | Common laboratory route | Unit check |
|---|---|---|---|
| Conductivity | \(\kappa=K_{cell}G\) | same; \(K_{cell}\) in cm\(^{-1}\) gives S cm\(^{-1}\) | Geometry belongs in \(K_{cell}\) |
| Molar conductivity | \(\Lambda_m=\kappa/c\), \(c\) in mol m\(^{-3}\) | \(\Lambda_m=1000\kappa/c\), \(c\) in mol L\(^{-1}\) | S m\(^2\) mol\(^{-1}\) or S cm\(^2\) mol\(^{-1}\) |
| Equivalent conductivity | \(\Lambda_{eq}=\kappa/c_{eq}\) | \(1000\kappa/N\), \(N\) in eq L\(^{-1}\) | S cm\(^2\) eq\(^{-1}\) |

- Do not mix \(\kappa\) in S m\(^{-1}\) with \(c\) in mol L\(^{-1}\); convert either one before dividing.

![Conductivity cell, Hittorf compartments and moving-boundary setup](images/04_conductance_methods.svg)

### 1.5 Worked Example: Cell Constant and Molar Conductivity

- Given \(R=250\ \Omega\), \(K_{\rm cell}=1.20\ {\rm cm^{-1}}\), \(c=0.0200\ {\rm mol\,L^{-1}}\):
  \[
  G=1/R=1/(250\ \Omega)=0.00400\ {\rm S};
  \]
  \[
  \kappa=K_{\rm cell}G=(1.20\ {\rm cm^{-1}})(0.00400\ {\rm S})
  =0.00480\ {\rm S\,cm^{-1}};
  \]
  \[
  \Lambda_m=\frac{1000\kappa}{c}
  =\frac{1000(0.00480\ {\rm S\,cm^{-1}})}{0.0200\ {\rm mol\,L^{-1}}}
  =240\ {\rm S\,cm^2\,mol^{-1}}.
  \]
- Check: \(G\) is conductance, \(\kappa\) includes cell geometry, and the \(1000\) factor converts L to cm\(^3\). Use calibrated cell constant; no equilibrium approximation is used.

## 2. Variation of \(\kappa\), \(\Lambda_{\text{eq}}\), and \(\Lambda_m\) with Dilution & Debye–Hückel–Onsager Theory

### 2.1 Concentration Dependence of Specific Conductivity (\(\kappa\)) vs. Molar/Equivalent Conductivity (\(\Lambda_m, \Lambda_{\text{eq}}\))

- **On dilution:**
  - Fewer ions per unit volume: \(\kappa\) generally decreases.
  - Ions interact less and weak electrolytes dissociate more: \(\Lambda_m,\Lambda_{\rm eq}\) increase toward limiting values.
- At infinite dilution, interionic interactions vanish; \(\Lambda_m\to\Lambda_m^\circ\).

### 2.2 \(\Lambda_m\) vs. \(\sqrt{c}\) Plots for Strong and Weak Electrolytes

- Strong electrolyte at low \(c\): nearly straight line \(\Lambda_m=\Lambda_m^\circ-K\sqrt c\); extrapolate to \(c=0\) for \(\Lambda_m^\circ\).
- Weak electrolyte: pronounced upward curvature on dilution because \(\alpha\) itself rises; do not extrapolate a strong-electrolyte line through it.
- For weak 1:1 electrolyte: \(\alpha\approx\Lambda_m/\Lambda_m^\circ\) and \(K_a=C\alpha^2/(1-\alpha)\).

### 2.3 Debye–Hückel Ionic Atmosphere & Limiting Law Foundation

- **Ionic atmosphere:**
  - A central ion is statistically surrounded by oppositely charged ions.
  - An applied field distorts the atmosphere.
  - Relaxation and electrophoretic effects retard ion motion.
- Dilution weakens this atmosphere and reduces the mobility correction.
  - \(H^+\) and \(OH^-\) have exceptionally high mobility in water due to proton-transfer (Grotthuss) hopping.
  - Li\(^+\) is slower than its small bare radius suggests because it is strongly hydrated.

### 2.4 Debye–Hückel–Onsager Conductance Equation

- For dilute strong 1:1 electrolyte:
  \[
  \Lambda_m=\Lambda_m^\circ-(A+B\Lambda_m^\circ)\sqrt c.
  \]
- \(A,B\) depend on solvent, temperature, charge type and unit convention; use supplied constants if numerical values are requested. Limiting law is not valid for concentrated solutions.

### 2.5 Worked Example: Debye–Hückel–Onsager Equation

- **Example (KCl in water, 25 °C; dilute strong 1:1 electrolyte):**
  - Use the supplied unit convention.
  - \(\Lambda_m^\circ=149.86\ {\rm S\,cm^2\,mol^{-1}}\), \(c=1.00\times10^{-3}\ {\rm mol\,L^{-1}}\).
  - \(A=60.2\ {\rm S\,cm^2\,mol^{-1}}({\rm mol\,L^{-1}})^{-1/2}\), \(B=0.229({\rm mol\,L^{-1}})^{-1/2}\).
    \[
    \Lambda_m=149.86-[60.2+(0.229)(149.86)]\sqrt{1.00\times10^{-3}}
    =149.86-(94.52)(0.03162)
    =146.87\ {\rm S\,cm^2\,mol^{-1}}.
    \]
  - Check: decrement \(=2.99\ {\rm S\,cm^2\,mol^{-1}}\), \(2.0\%\) of \(\Lambda_m^\circ\).
  - Use this dilute limiting law only with matching solvent/temperature/concentration units; do not extrapolate it to concentrated solutions.

## 3. Kohlrausch's Law of Independent Migration of Ions

### 3.1 Statement, Mathematical Form, and Experimental Basis

- At infinite dilution each ion contributes independently:
  \[
  \Lambda_m^\circ=\sum_i \nu_i\lambda_i^\circ,
  \]
  where \(\nu_i\) is the number of each ion per formula unit; \(\lambda_i^\circ\) is its limiting ionic molar conductivity.
- Limiting ionic values can be combined from strong-electrolyte measurements sharing ions.

### 3.2 Calculation of \(\Lambda_m^\circ\) for Weak Electrolytes

- Weak-acid limit from strong electrolytes:
  \[
  \Lambda^\circ({\rm CH_3COOH})=
  \Lambda^\circ({\rm HCl})+\Lambda^\circ({\rm CH_3COONa})-\Lambda^\circ({\rm NaCl}).
  \]
- See the worked combination and weak-acid application in §3.4.

### 3.3 Limiting Molar Ionic Conductivities (\(\lambda_i^\circ\)) and Hydration Trends

| Ion at 25 °C | \(\lambda_i^\circ\) (S cm\(^2\) mol\(^{-1}\)) | Interpretation |
|---|---:|---|
| H\(^+\) | 349.8 | proton hopping |
| OH\(^-\) | 198.6 | proton-transfer network |
| Li\(^+\) | 38.6 | strong hydration |
| Na\(^+\) | 50.1 | hydrated |
| K\(^+\) | 73.5 | less hydrated |
| Cl\(^-\) | 76.4 | weak-to-moderate hydration |
- \(\lambda_i^\circ=|z_i|Fu_i^\circ\) when \(u_i\) is electrical mobility in m\(^2\) V\(^{-1}\) s\(^{-1}\) and \(\lambda\) is in S m\(^2\) mol\(^{-1}\).

### 3.4 Worked Example: Kohlrausch Combination and \(K_a\)

- At 25 °C, \(\Lambda^\circ(\mathrm{HCl})=426.0\), \(\Lambda^\circ(\mathrm{CH_3COONa})=91.0\), and \(\Lambda^\circ(\mathrm{NaCl})=126.4\ {\rm S\,cm^2\,mol^{-1}}\). Cancel \(Na^+\) and \(Cl^-\):
  \[
  \Lambda^\circ(\mathrm{CH_3COOH})=
  426.0+91.0-126.4=390.6\ {\rm S\,cm^2\,mol^{-1}}.
  \]
- For \(0.0100\ {\rm mol\,L^{-1}}\) acetic acid at 25 °C, a self-consistent dilute-limit value is \(\Lambda_m\approx16.2\ {\rm S\,cm^2\,mol^{-1}}\) (using \(K_a=1.80\times10^{-5}\) and \(\Lambda_m^\circ=390.6\)):
  \[
  \alpha\approx\Lambda_m/\Lambda_m^\circ=16.2/390.6=0.0415;
  \quad K_a=\frac{C\alpha^2}{1-\alpha}
  =\frac{(0.0100)(0.0415)^2}{1-0.0415}
  \approx1.80\times10^{-5}\ {\rm mol\,L^{-1}}.
  \]
- Check: \(\alpha\approx4.15\%\); use the concentration-constant convention and treat the conductivity-derived value as approximate because finite-concentration mobility/activity effects are neglected.

## 4. Transference (Transport) Number (\(t_+, t_-\))

### 4.1 Definition, Sum Rule, and Relation to \(\lambda_i^\circ\)

- \(t_i=I_i/I_{\rm total}\): fraction of current carried by ion \(i\); for binary electrolyte \(t_++t_-=1\), \(0\le t_i\le1\).
- At infinite dilution: \(t_+^\circ=\nu_+\lambda_+^\circ/\Lambda_m^\circ\), \(t_-^\circ=\nu_-\lambda_-^\circ/\Lambda_m^\circ\).
- Transport number is not mole fraction; a less numerous ion can carry more current if its mobility is high.

### 4.2 Experimental Determination: Hittorf's Method

- **Hittorf method:**
  - Use three compartments: anode, middle and cathode.
  - Pass known charge \(Q=It\); assay concentration changes near the electrodes.
  - Account separately for electrode reaction and migration.
- **CuSO\(_4\) with Cu electrodes:** \(N=Q/(2F)\) mol Cu reacts.
  - At the cathode, \(N\) mol Cu\(^{2+}\) is deposited while \(t_+N\) mol migrates in.
  - Observed salt decrease: \((1-t_+)N=t_-N\).
  - At the anode, Cu dissolves and gives corresponding salt gain \(t_-N\).
- **Example:** \(Q=193.0\ {\rm C}\), \(F=96485\ {\rm C\,mol^{-1}}\); \(N=193/(2F)=1.000\times10^{-3}\) mol. If cathode-region CuSO\(_4\) loss is \(6.00\times10^{-4}\) mol, \(t_-=0.600,\ t_+=0.400\).
- Central compartment is a mixing check. Diffusion, convection, solvent transfer or side reactions invalidate simple bookkeeping.

### 4.3 Experimental Determination: Moving Boundary Method

- **Moving-boundary method:**
  - Leading electrolyte contains the ion of interest.
  - Indicator electrolyte shares the counterion but has a slower same-sign ion; the boundary must stay sharp.
  - Example for \(t_{H^+}\): HCl leading electrolyte and CdCl\(_2\) indicator.
- Charge crossing the measured boundary sweeps \(cAL\) mol of ion:
  \[
  t_i=\frac{|z_i|FcAL}{Q}=\frac{|z_i|FcAL}{I\Delta t}.
  \]
- Use \(c\) in mol m\(^{-3}\), \(A\) in m\(^2\), \(L\) in m, \(Q\) in C. Keep density ordering, suppress diffusion/convection, avoid electrode side reactions.
- **Moving-boundary example:** 0.0100 M monovalent ion; \(A=0.100\ {\rm cm^2}\), \(L=8.50\ {\rm cm}\), \(Q=1.00\) C.
  - Swept volume: \(0.850\ {\rm cm^3}=8.50\times10^{-4}\) L.
  - Moles: \(8.50\times10^{-6}\).
  - Transport number: \(t=F n/Q=0.820\).

### 4.4 Abnormal Transference Numbers

- In an ideal binary electrolyte, \(0\le t_i\le1\) and \(t_++t_-=1\).
  - An apparent Hittorf value outside this range flags an invalid simple account: possible causes include electrode products, solvent transport, diffusion, concentration-dependent complexation or analysis error.
  - It does not indicate a negative physical current fraction.

### 4.5 Worked Examples: Hittorf and Moving Boundary

- **Hittorf (CuSO\(_4\), Cu electrodes):** with \(Q=193.0\ {\rm C}\), \(F=96485\ {\rm C\,mol^{-1}}\), copper reaction \(Cu^{2+}+2e^-\rightleftharpoons Cu\):
  \[
  n_{\rm Cu}=Q/(2F)=193.0/[2(96485)]=1.000\times10^{-3}\ {\rm mol}.
  \]
  - Cathode-compartment CuSO\(_4\) loss: \(6.00\times10^{-4}\ {\rm mol}\).
  - \(t_-=6.00\times10^{-4}/1.000\times10^{-3}=0.600\); \(t_+=1-t_-=0.400\).
  - Each ratio is mol/mol (dimensionless); verify both values lie in \([0,1]\).
- **Moving boundary:** for \(c=0.0100\ {\rm mol\,L^{-1}}\), \(A=0.100\ {\rm cm^2}\), \(L=8.50\ {\rm cm}\), \(z=1\), \(Q=1.00\ {\rm C}\):
  \[
  V=AL=0.850\ {\rm cm^3}=8.50\times10^{-4}\ {\rm L};
  \quad n=cV=(0.0100)(8.50\times10^{-4})=8.50\times10^{-6}\ {\rm mol};
  \]
  \[
  t_+=\frac{zFn}{Q}
  =\frac{(1)(96485\ {\rm C\,mol^{-1}})(8.50\times10^{-6}\ {\rm mol})}{1.00\ {\rm C}}
  =0.820.
  \]
  Check: \(t_+\) is dimensionless and between 0 and 1. Convert concentration and swept volume to matching units before multiplying.

## 5. Ionic Mobility (\(u_i\)) and Walden's Rule

### 5.1 Ionic Mobility (\(u_i\)) and Relation to \(\lambda_i^\circ\)

- Mobility \(u_i=v_i/E\), drift velocity per field, units m\(^2\) V\(^{-1}\) s\(^{-1}\).
- \(\lambda_i=|z_i|Fu_i\) in consistent SI units. Higher charge/mobility gives greater ionic conductivity.
- **Example:** \(\lambda^\circ_{H^+}=349.8\ {\rm S\,cm^2\,mol^{-1}}=0.03498\ {\rm S\,m^2\,mol^{-1}}\); \(u=0.03498/F=3.63\times10^{-7}\ {\rm m^2\,V^{-1}s^{-1}}\).

### 5.2 Stokes' Law, Solvated Radius (\(r_s\)), and Walden's Rule

- Continuum estimate for spherical solvated ion: \(u\approx |z|e/(6\pi\eta r_s)\); \(r_s\) is effective hydrodynamic/solvated radius, not crystal radius.
- Walden rule: \(\lambda_i^\circ\eta\approx\) constant for same ion across comparable dilute solutions; changes in solvent viscosity and ion solvation modify mobility.

### 5.3 Worked Examples: Mobility and Walden Estimate

- **Mobility from limiting conductivity:** for \(H^+\), \(\lambda^\circ=349.8\ {\rm S\,cm^2\,mol^{-1}}=349.8\times10^{-4}=0.03498\ {\rm S\,m^2\,mol^{-1}}\):
  \[
  u^\circ=\frac{\lambda^\circ}{|z|F}
  =\frac{0.03498\ {\rm S\,m^2\,mol^{-1}}}{(1)(96485\ {\rm C\,mol^{-1}})}
  =3.63\times10^{-7}\ {\rm m^2\,V^{-1}\,s^{-1}}.
  \]
- **Walden estimate:** if \(Na^+\) has \(\lambda^\circ_1=50.1\ {\rm S\,cm^2\,mol^{-1}}\) in water (\(\eta_1=0.890\ {\rm mPa\,s}\)), then for a solvent with \(\eta_2=1.78\ {\rm mPa\,s}\):
  \[
  \lambda^\circ_2\approx\lambda^\circ_1\eta_1/\eta_2
  =(50.1)(0.890)/(1.78)=25.1\ {\rm S\,cm^2\,mol^{-1}}.
  \]
- Check: \(\lambda\eta\) units match on both sides. Walden scaling is an estimate only when ion solvation/association remain comparable.

## 6. Applications of Conductance Measurements

### 6.1 Degree of Ionization (\(\alpha\)) and Dissociation Constant (\(K_a, K_b\)) of Weak Electrolytes

- For a weak electrolyte at concentration \(C\), \(\alpha=\Lambda_m/\Lambda_m^\circ\). For a 1:1 acid, \(K_a=C\alpha^2/(1-\alpha)\). Use the matching form for \(K_b\) for a weak base.
- Use extrapolated \(\Lambda_m^\circ\) from Kohlrausch's law, not a direct weak-electrolyte extrapolation.

### 6.2 Solubility (\(S\)) and Solubility Product (\(K_{sp}\)) of Sparingly Soluble Salts

- Measure saturated solution \(\kappa\), subtract pure-water/background conductivity; \(S\approx1000\kappa/\Lambda_m^\circ\) if \(\kappa\) in S cm\(^{-1}\), \(\Lambda^\circ\) in S cm\(^2\) mol\(^{-1}\), \(S\) in mol L\(^{-1}\).
- For 1:1 AgCl, \(K_{sp}\approx S^2\). **Example:** corrected \(\kappa=2.00\times10^{-6}\ {\rm S\,cm^{-1}}\), \(\Lambda^\circ=138.3\ {\rm S\,cm^2\,mol^{-1}}\): \(S=1.45\times10^{-5}\) M; \(K_{sp}=2.10\times10^{-10}\).
- Assumptions: the saturated solution is very dilute, no complexing agent or common ion is present, and activity effects are small enough to ignore.

### 6.3 Ionic Product of Water (\(K_w\))

- \(\Lambda^\circ(H_2O)=\lambda^\circ_{H^+}+\lambda^\circ_{OH^-}=548.4\ {\rm S\,cm^2\,mol^{-1}}\).
- Correct pure-water \(\kappa\) for CO\(_2\)/impurities; \(c\approx1000\kappa/\Lambda^\circ\), \(K_w\approx c^2\).
- **Example:** \(\kappa=5.5\times10^{-8}\ {\rm S\,cm^{-1}}\): \(c\approx1.00\times10^{-7}\) M and \(K_w\approx1.0\times10^{-14}\).

### 6.4 Hydrolysis Constant (\(K_h\)) and Degree of Hydrolysis (\(h\)) of a Salt

- For \(A^-+H_2O\rightleftharpoons HA+OH^-\), \(K_h=K_w/K_a=C h^2/(1-h)\). Conductance distinguishes replacement of weakly conducting \(A^-\) by faster \(OH^-\):
  \[
  h=\frac{\Lambda_{\rm obs}-\Lambda^\circ_{\rm salt}}{\lambda^\circ_{OH^-}-\lambda^\circ_{A^-}}.
  \]
- Calculate \(K_h=C h^2/(1-h)\).
  - The calculation assumes limiting ionic mobilities, their values at extreme dilution, and ignores activity corrections.
  - For a salt with a weak-base cation, use \(H^+\) in the corresponding expression instead of \(BH^+\).

### 6.5 Worked Example: Conductance-Derived Hydrolysis

- **Conductance-derived acetate hydrolysis:**
  - \(C=1.00\times10^{-3}\ {\rm mol\,L^{-1}}\) sodium acetate.
  - Limiting ionic values: \(\Lambda^\circ_{\rm NaOAc}=91.0\), \(\lambda^\circ_{\rm Na^+}=50.1\), and \(\lambda^\circ_{\rm OH^-}=198.6\ {\rm S\,cm^2\,mol^{-1}}\).
  - Therefore, \(\lambda^\circ_{\rm Ac^-}=91.0-50.1=40.9\ {\rm S\,cm^2\,mol^{-1}}\).
  - Given limiting-mobility-corrected \(\Lambda_{\rm obs}=91.118\ {\rm S\,cm^2\,mol^{-1}}\):
    \[
    h=\frac{\Lambda_{\rm obs}-\Lambda^\circ_{\rm NaOAc}}
    {\lambda^\circ_{\rm OH^-}-\lambda^\circ_{\rm Ac^-}}
    =\frac{91.118-91.0}{198.6-40.9}
    =7.48\times10^{-4}.
    \]
- \(K_h=C h^2/(1-h)=(1.00\times10^{-3})(7.48\times10^{-4})^2/(1-7.48\times10^{-4})=5.60\times10^{-10}\ {\rm mol\,L^{-1}}\).
  - Compare \(K_w/K_a=1.00\times10^{-14}/(1.80\times10^{-5})=5.56\times10^{-10}\ {\rm mol\,L^{-1}}\); the \(0.7\%\) difference is rounding.
- **Checks and assumptions:**
  - \(h\ll1\), and \(Ch\approx7.5\times10^{-7}\ {\rm mol\,L^{-1}}\) exceeds \(10^{-7}\ {\rm mol\,L^{-1}}\) water ionization.
  - This textbook illustration assumes dilute solution and correction/extrapolation for finite-concentration mobility effects.
  - For the \(K_{sp}\), \(K_w\) and solubility examples above, subtract solvent/background conductivity first.

## 7. Conductometric Titrations (Acid–Base)

### 7.1 General Principle & Volume Correction

- **Conductometric titration:**
  - Measure conductance after each titrant addition; ionic identities and mobilities change during neutralization.
  - The endpoint is the intersection of pre- and post-equivalence trends. No indicator is needed.
- Dilution correction (if comparing concentration at original volume): \(G_{\rm corr}=G_{\rm meas}(V_0+V)/V_0\), if cell constant unchanged and added titrant volume is \(V\). Alternatively use direct trends when dilution small.

![Conductometric acid–base titration shapes](images/04_conductometric_titrations.svg)

### 7.2 Strong Acid vs. Strong Base (SA–SB, e.g., \(\text{HCl}\) vs. \(\text{NaOH}\))

- **Strong acid–strong base curve:**
  - Fast \(H^+\) gives high initial conductance.
  - Added base replaces \(H^+\) with slower \(Na^+\); conductance falls to a minimum near equivalence.
  - Excess \(OH^-\) makes conductance rise steeply.

### 7.3 Weak Acid vs. Strong Base (WA–SB, e.g., \(\text{CH}_3\text{COOH}\) vs. \(\text{NaOH}\))

- **Weak acid–strong base curve:**
  - Initial conductance is low. Dissociated sodium acetate forms during neutralization, so conductance rises gradually.
  - After equivalence, excess highly mobile \(OH^-\) causes a steeper rise.

### 7.4 Strong Acid vs. Weak Base (SA–WB, e.g., \(\text{HCl}\) vs. \(\text{NH}_4\text{OH}\))

- \(H^+\) is replaced by \(NH_4^+\), causing a decrease to equivalence; beyond equivalence, weakly ionized NH\(_4\)OH adds little conductance, giving a flatter/slight rise.

### 7.5 Weak Acid vs. Weak Base (WA–WB, e.g., \(\text{CH}_3\text{COOH}\) vs. \(\text{NH}_4\text{OH}\))

- Conductance generally increases as ammonium acetate forms, but weakly ionized titrant causes small post-equivalence change; endpoint is poorly defined conductometrically.

### 7.6 Mixture of Strong Acid + Weak Acid vs. Strong Base (SA + WA vs. SB, e.g., \(\text{HCl} + \text{CH}_3\text{COOH}\) vs. \(\text{NaOH}\))

- First break: HCl neutralized; fast \(H^+\) replaced by \(Na^+\), conductance decreases.
- Between breaks: acetic acid is converted to acetate salt; conductance rises gradually.
- Second break: both acids consumed; excess \(OH^-\) produces a sharp rise. Two intersection volumes give amounts of strong and weak acid by stoichiometry.

### 7.7 Summary Table and Worked Endpoint Example

| Titration | Before equivalence | After equivalence | Endpoint |
|---|---|---|---|
| SA–SB | sharp fall | steep rise | clear minimum |
| WA–SB | gradual rise | steeper rise | clear slope change |
| SA–WB | fall | nearly flat/slight rise | slope change |
| WA–WB | gradual rise | little change | weak/uncertain |
| SA+WA–SB | fall, then gradual rise | sharp rise | two breaks |

- Plot corrected \(G\) (or \(\kappa\)) versus titrant volume; use straight-line segments and their intersection, not the highest/lowest noisy point.
- **Strong acid–strong base endpoint from line intersections:**
  - Corrected readings after adding \(0.100\ {\rm mol\,L^{-1}}\) NaOH:
    - \(G=12.0\ {\rm mS}\) at \(0.0\ {\rm mL}\); \(5.60\ {\rm mS}\) at \(20.0\ {\rm mL}\).
    - \(4.64\ {\rm mS}\) at \(30.0\ {\rm mL}\); \(7.20\ {\rm mS}\) at \(50.0\ {\rm mL}\).
  - Pre-equivalence line through the first two points: \(G=12.0-0.320V\).
  - Post-equivalence line through the last two points: \(G=0.800+0.128V\), with \(V\) in mL and \(G\) in mS.
- Set the lines equal: \(12.0-0.320V=0.800+0.128V\), so \(V_{\rm eq}=11.2/0.448=25.0\ {\rm mL}\).
  - For \(25.0\ {\rm mL}\) monoprotic HCl, \(n_{\rm acid}=C_bV_{\rm eq}=(0.100\ {\rm mol\,L^{-1}})(0.0250\ {\rm L})=2.50\times10^{-3}\ {\rm mol}\).
  - Therefore, \(C_{\rm acid}=2.50\ {\rm mmol}/25.0\ {\rm mL}=0.100\ {\rm mol\,L^{-1}}\).
  - Equivalence is an intersection, not necessarily the lowest noisy reading.

### Syllabus check

- **Covered:**
  - \(R,G,\rho,\kappa\), cell constant/measurement and molar/equivalent conductivity units.
  - Dilution trends, Debye–Hückel–Onsager, Kohlrausch law and weak-electrolyte limit.
  - Transference definitions, Hittorf/moving boundary, abnormal values and mobility/Walden relation.
  - \(\alpha,K_a,K_{sp},K_w,K_h,h\) applications; all acid–base conductometric titrations.
- **Diagrams:** [conductance cell and transport methods](images/04_conductance_methods.svg); [conductometric titration curves](images/04_conductometric_titrations.svg).
- **Application patterns:**
  - Cell-constant conversion; Onsager and Kohlrausch calculations.
  - Hittorf and moving-boundary calculations; mobility/Walden estimate.
  - Conductivity-derived \(K_{sp},K_w,K_h\); endpoint reading and titration calculation.

### Local sources and outline

- [Syllabus checklist](../../physical_outline/SYLLABUS_COVERAGE.md#iv-electrochemistry-i)
- [Detailed topic outline and source map](../../physical_outline/04_electrochemistry_i.md)
- [Local ionic-equilibrium/conductance summary](../../extracted_reference/03_physical_chemistry/02_Ionic_Equilibrium_and_Electrochemistry.md); [transport number worked reference](../../extracted_reference/03_physical_chemistry/10_Transport_Numbers_and_Concentration_Cells.md)
- [NCERT Electrochemistry](../../raw_data/03_physical_chemistry/ncert_12_part1/lech102.pdf); [Kohlrausch's law](../../raw_data/03_physical_chemistry/specialized_topics/Kohlrausch's_Law.md); [ion transport number](../../raw_data/03_physical_chemistry/specialized_topics/Ion_transport_number.md)
