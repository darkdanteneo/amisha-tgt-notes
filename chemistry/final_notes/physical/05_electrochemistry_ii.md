# 05. Electrochemistry-II (Electromotive Force, Reversible Cells, Concentration Cells, and pH)

> - Use **reduction potentials** consistently: \(E_{\rm cell}=E_{\rm right}-E_{\rm left}=E_{\rm cathode}-E_{\rm anode}\).
> - For a reversible cell with reaction as written, \(\Delta_rG=-nFE\).
> - At 298.15 K, \(2.303RT/F=0.05916\ {\rm V}\).

## 1. Reversible and Irreversible Cells

### 1.1 Thermodynamic Criteria of Reversibility

- Reversible operation requires an infinitesimal driving force, zero-current limit \(I\to0\), and equilibrium at each step.
- If the external opposing potential differs infinitesimally from cell EMF, the cell reaction proceeds one way; reverse the excess potential and reaction reverses without other change.
- **Electrical work:**
  - Reversible work delivered is maximum: \(w_{\rm el,rev}=-\Delta_rG=nFE\).
  - Finite current dissipates energy as heat/polarization; less electrical work is recovered.

### 1.2 Daniell Cell Behaviour Under Variable External Potential (\(E_{\rm ext}\))

- Cell: \(\mathrm{Zn|Zn^{2+}||Cu^{2+}|Cu}\); \(E^\circ_{\rm cell}\approx1.10\ {\rm V}\), with Zn left (anode), Cu right (cathode).
- Opposing source \(E_{\rm ext}<E_{\rm cell}\): galvanic discharge; Zn oxidizes, Cu\(^{2+}\) reduces; electrons flow Zn \(\to\) Cu through wire.
- \(E_{\rm ext}=E_{\rm cell}\): null balance, \(I=0\), no net reaction; reversible limit.
- \(E_{\rm ext}>E_{\rm cell}\): electrolytic direction; Cu oxidizes and Zn\(^{2+}\) reduces; electrode roles/current reverse.

![Daniell cell operating modes and potentiometer null method](images/05_cells_potentiometer.svg)

### 1.3 Irreversible Cells and Causes of Irreversibility

- Chemical irreversibility: reverse current triggers different reactions/products (e.g. Zn in acid evolves H\(_2\); reversing may dissolve Ag instead of restoring the initial state).
- Liquid junction adds a diffusion potential; reversing current does not simply reverse the prior diffusion/transport history.
- Polarization/overpotential, concentration gradients, gas bubbles, finite \(IR\) drop, side reactions, heat loss, and mass-transfer limitations all make real cells irreversible.

## 2. Concept of EMF and Experimental Measurement

### 2.1 Definition of Cell EMF (\(E_{\rm cell}\))

- **EMF:** open-circuit potential difference between terminals when no current is drawn.
  - At equilibrium \(E_{\rm cell}=E_{\rm cathode}-E_{\rm anode}\).
- If the voltmeter draws current, the measured voltage during discharge is about \(V=E_{\rm cell}-Ir_{\rm int}\). Polarization can add more error.
- EMF is a potential (V = J C\(^{-1}\)), not a force; define terminal comparison using same-metal leads to cancel metal/lead contact potentials.

### 2.2 Poggendorff Compensation (Potentiometer) Method

- Ordinary voltmeter draws current, causing \(Ir_{\rm int}\) drop and possible concentration polarization.
- Drive a uniform slide wire \(AB\) with a stable working battery; connect standard cell or test cell in opposition through galvanometer and jockey.
- At null point no current flows through the cell being measured. Along uniform wire with steady current, potential drop \(V\propto l\).
- First balance standard Weston cell \(E_s\) at length \(l_s\), then unknown \(E_x\) at \(l_x\):
  \[
  \frac{E_x}{E_s}=\frac{l_x}{l_s},\qquad E_x=E_s\,\frac{l_x}{l_s}.
  \]
- **Example:** \(E_s=1.0186\ {\rm V}, l_s=80.0\ {\rm cm}, l_x=64.5\ {\rm cm}\): \(E_x=0.821\ {\rm V}\). Same wire current and temperature are required between balances.

### 2.3 Weston Standard Cell

- A saturated Weston cell gives a voltage that is stable with temperature. It is a reference cell, not a source for a useful current.
- **Weston cell construction:** H-shaped glass cell.
  - Negative electrode: Cd–Hg amalgam.
  - Electrolyte: saturated CdSO\(_4\) solution with CdSO\(_4\cdot\frac83H_2O\) crystals.
  - Positive electrode: Hg in contact with Hg\(_2\)SO\(_4\) paste.
- Cell reaction:
  \[
  \mathrm{Cd(Hg)+Hg_2SO_4(s)+\tfrac83H_2O(l)
  \rightleftharpoons CdSO_4\cdot\tfrac83H_2O(s)+2Hg(l)}.
  \]
- At \(293\ {\rm K}\), standard saturated-cell EMF \(\approx1.0186\ {\rm V}\); near this temperature \(dE/dT\approx-4.06\times10^{-5}\ {\rm V\,K^{-1}}\). Apply exact certificate/type/temperature where supplied.
- Saturated type has excess crystals maintaining electrolyte saturation; unsaturated type omits excess crystals and its potential depends more directly on electrolyte composition. Never use reference cell under sustained load.

## 3. The Nernst Equation and Its Applications

### 3.1 Thermodynamic Derivation of the Nernst Equation

- For reaction quotient \(Q\), \(\Delta_rG=\Delta_rG^\circ+RT\ln Q\).
- Reversible electrochemical work: \(\Delta_rG=-nFE\), \(\Delta_rG^\circ=-nFE^\circ\); substitute:
  \[
  E=E^\circ-\frac{RT}{nF}\ln Q
  =E^\circ-\frac{0.05916\ {\rm V}}{n}\log_{10}Q\quad(298.15\ {\rm K}).
  \]
- \(Q\) is dimensionless and built from activities/fugacities; omit pure solids/liquids. For dilute solution, \(a_i\approx[i]/c^\circ\); for gas, \(a_i=f_i/p^\circ\approx p_i/p^\circ\).
- \(RT/F=0.02569\ {\rm V}\) at 298.15 K for natural-log form. Use actual \(T\) in the general equation.

### 3.2 Single-Electrode and Full-Cell Forms

- Reduction half-reaction \(\mathrm{Ox}+ne^-\rightleftharpoons\mathrm{Red}\):
  \[
  E=E^\circ-\frac{RT}{nF}\ln\frac{a_{\rm Red}}{a_{\rm Ox}}.
  \]
- Metal-ion electrode \(\mathrm{M^{n+}+ne^-\rightleftharpoons M(s)}\):
  \[
  E_{\mathrm{M^{n+}/M}}=E^\circ+\frac{RT}{nF}\ln a_{\mathrm{M^{n+}}}.
  \]
- Daniell cell: \(\mathrm{Zn+Cu^{2+}\to Zn^{2+}+Cu}\), \(Q=a_{\rm Zn^{2+}}/a_{\rm Cu^{2+}}\),
  \(E=E^\circ-(RT/2F)\ln(a_{\rm Zn^{2+}}/a_{\rm Cu^{2+}})\).
- **Example:** \(E^\circ=1.100\ {\rm V}, a_{\rm Zn^{2+}}=1,\ a_{\rm Cu^{2+}}=0.0100\). \(Q=100\), \(E=1.100-(0.05916/2)\log100=1.041\ {\rm V}\); \(\Delta_rG=-2FE=-201\ {\rm kJ\,mol^{-1}}\).
- Multiplying a balanced cell reaction by factor \(k\) multiplies \(n,\Delta G\) by \(k\), but \(E\) is unchanged.

| Choose the written direction first | Formula / sign cue |
|---|---|
| Reduction half-cell | \(E=E^\circ-(RT/nF)\ln Q_{red}\); pure solids/liquids have unit activity |
| Full cell, cell notation left \(\to\) right | \(E_{cell}=E_{right}-E_{left}=E_{cathode}-E_{anode}\); use the overall reaction's \(Q\) |
| Free energy and spontaneity | \(\Delta_rG=-nFE_{cell}\); forward direction is spontaneous when \(E_{cell}>0\) |
| Reverse reaction | Invert \(Q\), change \(E^\circ\)'s sign and replace \(K\) by \(1/K\); do not add electrode potentials directly |

### 3.3 Importance and Analytical/Thermodynamic Applications

- Sign of \(E\) for chosen reaction predicts direction: \(E>0\) forward spontaneous; \(E=0\) equilibrium; \(E<0\) reverse spontaneous.
- At equilibrium \(Q=K\) and
  \[
  \ln K=\frac{nFE^\circ}{RT},\qquad
  \log_{10}K=\frac{nE^\circ}{0.05916\ {\rm V}}\quad(298.15\ {\rm K}).
  \]
- **Example:** \(n=2,E^\circ=1.10\ {\rm V}\) gives \(\log_{10}K=37.2\), \(K\approx1.6\times10^{37}\).
- For a solubility equilibrium, write the cell reaction exactly. If the cell reaction is precipitation and \(K_{\rm form}=1/K_{sp}\), then \(\log K_{sp}=-nE^\circ/0.05916\) at 298 K; reversing the reaction reverses the sign.
- Mean ionic activity coefficient measurement (1:1 electrolyte): for H\(_2\)|HCl(m)|AgCl|Ag with standard gas pressure,
  \(E=E^\circ-\frac{2RT}{F}\ln(m\gamma_\pm)\).
  Plot \(E'=E+\frac{2RT}{F}\ln m\) against \(m\) (or dilute-limit extrapolation); as \(m\to0,\gamma_\pm\to1\), intercept \(E^\circ\). Then
  \(\ln\gamma_\pm=(E^\circ-E')F/(2RT)\).
- Potentiometry: Nernst response gives ion activity or pH from measured zero-current cell EMF.

## 4. Types of Electrodes (Half-Cells)

### 4.1 Metal–Metal Ion Electrode (\(M(s)\mid M^{n+}(aq)\))

- Metal strip in solution of its ions: \(\mathrm{M^{n+}+ne^-\rightleftharpoons M(s)}\); examples Zn|Zn\(^{2+}\), Cu|Cu\(^{2+}\), Ag|Ag\(^+\).
- \(E=E^\circ+(RT/nF)\ln a_{M^{n+}}\). Pure solid \(M\) activity is 1.

### 4.2 Gas Electrode and Standard Hydrogen Electrode (SHE)

- Gas electrode uses inert Pt with gas and its ions: e.g. \(\mathrm{H_2|H^+}\), \(\mathrm{Cl_2|Cl^-}\), \(\mathrm{O_2|H^+,H_2O}\).
- SHE: platinized Pt, H\(_2\) at \(1\ {\rm bar}\), \(a_{H^+}=1\), specified \(T\); \(E^\circ_{\rm H^+/H_2}\equiv0.000\ {\rm V}\) by convention.
- Pt black adsorbs H\(_2\), catalyses \(\mathrm{H_2\rightleftharpoons2H^++2e^-}\), and supplies large surface area; Pt is not consumed.

### 4.3 Metal–Insoluble Salt–Anion Electrodes (Reference Electrodes)

- **Calomel:** \(\mathrm{Hg(l)|Hg_2Cl_2(s)|Cl^-(aq)}\);
  \(\mathrm{Hg_2Cl_2+2e^-\rightleftharpoons2Hg+2Cl^-}\),
  \(E=E^\circ-(RT/F)\ln a_{\rm Cl^-}\).
  At 298 K: saturated calomel (SCE) \(+0.2415\) V; 1 M KCl \(+0.280\) V; 0.1 M KCl \(+0.3338\) V vs SHE (approximate values).
- **Ag/AgCl:** \(\mathrm{Ag(s)|AgCl(s)|Cl^-(aq)}\);
  \(\mathrm{AgCl+e^-\rightleftharpoons Ag+Cl^-}\),
  \(E=E^\circ-(RT/F)\ln a_{\rm Cl^-}\); \(E^\circ\approx+0.2222\) V vs SHE at 298 K.
- Insoluble salt fixes solid-phase activity; reference potential is set mainly by chloride activity. Use frit/salt bridge and account for junction potential.

![Weston standard cell, saturated calomel electrode and Ag/AgCl electrode](images/05_weston_reference_electrodes.svg)

### 4.4 Redox (Oxidation–Reduction) Electrodes

- Inert Pt/Au contacts dissolved oxidized/reduced species; metal does not enter reaction.
- Examples: \(\mathrm{Pt|Fe^{3+},Fe^{2+}}\), \(\mathrm{Pt|Sn^{4+},Sn^{2+}}\), \(\mathrm{Pt|MnO_4^-,Mn^{2+},H^+}\).
- For \(\mathrm{Ox}+ne^-\to Red\), \(E=E^\circ-(RT/nF)\ln(a_{\rm Red}/a_{\rm Ox})\).

### 4.5 Amalgam Electrodes

- Reactive metal dissolved in mercury: \(M(\mathrm{Hg},a_M)|M^{n+}(aq)\); half-reaction \(M^{n+}+ne^-+\mathrm{Hg}\rightleftharpoons M(\mathrm{Hg})\).
- \(E=E^\circ-(RT/nF)\ln[a_M(\mathrm{Hg})/a_{M^{n+}}]\). Amalgamation lowers metal activity and suppresses rapid direct reaction with water; used in concentration cells.

| Electrode type | Notation | Reduction potential pattern | Use |
|---|---|---|---|
| Metal/ion | \(M\mid M^{n+}\) | \(E^\circ+(RT/nF)\ln a_{M^{n+}}\) | metal-ion activity |
| Gas | \(\mathrm{Pt}\mid\text{gas}\mid\text{ions}\) | Nernst includes gas fugacity | SHE, gas/redox systems |
| Metal/insoluble salt/anion | \(\mathrm{Hg}\mid\mathrm{Hg_2Cl_2}\mid\mathrm{Cl^-};\ Ag\mid\mathrm{AgCl}\mid\mathrm{Cl^-}\) | \(E^\circ-(RT/F)\ln a_{\rm Cl^-}\) | reference |
| Redox | \(\mathrm{Pt}\mid\mathrm{Ox,Red}\) | \(E^\circ-(RT/nF)\ln(a_{\rm Red}/a_{\rm Ox})\) | redox ratio/pH |
| Amalgam | \(M(\mathrm{Hg})\mid M^{n+}\) | includes \(a_M(\mathrm{Hg})\) | reactive metals/concentration cell |

## 5. Standard Electrode Potential (\(E^\circ\)), IUPAC Convention, and Electrochemical Series

### 5.1 IUPAC (Stockholm) Sign Convention and Cell Notation

- \(E^\circ\) is a **reduction** potential relative to SHE, for a specified standard state (unit activity, gases at standard fugacity, pure solids/liquids).
- Cell notation: anode left, cathode right; \(|\) phase boundary, comma same phase, \(\parallel\) salt bridge/neglected liquid junction, \(\vdots\) direct liquid junction.
- \(E^\circ_{\rm cell}=E^\circ_{\rm right}-E^\circ_{\rm left}=E^\circ_{\rm cathode}-E^\circ_{\rm anode}\). Do not multiply electrode potential by stoichiometric coefficients.
- Unknown standard potential is measured against SHE with salt bridge and zero-current potentiometry; cell polarity identifies sign relative to SHE.

### 5.2 The Electrochemical Series

- Decreasing reduction potential down the table means the oxidizing form weakens and the reducing form strengthens. Values are approximate 298 K vs SHE.

| Reduction half-reaction | \(E^\circ\) / V |
|---|---:|
| F\(_2\)+2e\(^{-}\)\(\to\)2F\(^{-}\) | +2.87 |
| Cl\(_2\)+2e\(^{-}\)\(\to\)2Cl\(^{-}\) | +1.36 |
| Ag\(^+\)+e\(^{-}\)\(\to\)Ag | +0.80 |
| Cu\(^{2+}\)+2e\(^{-}\)\(\to\)Cu | +0.34 |
| 2H\(^+\)+2e\(^{-}\)\(\to\)H\(_2\) | 0.00 |
| Pb\(^{2+}\)+2e\(^{-}\)\(\to\)Pb | −0.13 |
| Fe\(^{2+}\)+2e\(^{-}\)\(\to\)Fe | −0.44 |
| Zn\(^{2+}\)+2e\(^{-}\)\(\to\)Zn | −0.76 |
| Al\(^{3+}\)+3e\(^{-}\)\(\to\)Al | −1.66 |
| Mg\(^{2+}\)+2e\(^{-}\)\(\to\)Mg | −2.37 |
| Na\(^+\)+e\(^{-}\)\(\to\)Na | −2.71 |
| Li\(^+\)+e\(^{-}\)\(\to\)Li | −3.05 |

### 5.3 Applications of the Electrochemical Series

- More positive reduction potential: stronger oxidizing agent on left of reduction half-reaction. Reduced form of more negative couple is stronger reducing agent.
- Choose higher \(E^\circ\) as cathode; \(E^\circ_{\rm cell}>0\) predicts standard-state spontaneous direction.
- Metal with \(E^\circ_{M^{n+}/M}<0\) can generally displace H\(_2\) from non-oxidizing acid; actual passivation/overpotential may slow it.
- **Non-additivity:** add \(\Delta G^\circ=-nFE^\circ\), then divide by total \(nF\).
  - Example: Fe\(^{3+}\)+e\(\to\)Fe\(^{2+}\), \(E_1^\circ=+0.771\) V; Fe\(^{2+}\)+2e\(\to\)Fe, \(E_2^\circ=-0.440\) V.
  - Overall 3-electron \(E_3^\circ=[1(0.771)+2(-0.440)]/3=-0.0363\) V.

## 6. Thermodynamics of a Reversible Cell

### 6.1 Relation Between EMF and Gibbs Free Energy (\(\Delta G\))

- Maximum non-expansion electrical work delivered by reversible cell: \(-\Delta_rG=nFE\); standard \(\Delta_rG^\circ=-nFE^\circ\).
- For \(n=2,E=1.100\) V, \(\Delta G=-212.3\ {\rm kJ\,mol^{-1}}\).

### 6.2 Gibbs–Helmholtz Link: Calculation of \(\Delta S\) and \(\Delta H\) from EMF and \((\partial E/\partial T)_P\)

- Gibbs–Helmholtz: \([\partial(\Delta G/T)/\partial T]_P=-\Delta H/T^2\), giving \(\Delta G=\Delta H+T(\partial\Delta G/\partial T)_P\).
- From \(\Delta G=-nFE\):
  \[
  \Delta S=nF\left(\frac{\partial E}{\partial T}\right)_P,\qquad
  \Delta H=nF\left[T\left(\frac{\partial E}{\partial T}\right)_P-E\right],
  \qquad q_{\rm rev}=T\Delta S.
  \]
- **Worked example:** \(n=2,\ E=1.100\) V, \(T=298.15\) K, \(dE/dT=-4.00\times10^{-4}\ {\rm V\,K^{-1}}\).
  \(\Delta S=-77.2\ {\rm J\,mol^{-1}K^{-1}}\);
  \(\Delta H=2F[298.15(-4.00\times10^{-4})-1.100]=-235.3\ {\rm kJ\,mol^{-1}}\);
  \(q_{\rm rev}=T\Delta S=-23.0\ {\rm kJ\,mol^{-1}}\) (heat released by the cell under this sign convention).
- Compare \(\Delta H\) with calorimetry; the EMF method requires reversible operation, known reaction and temperature coefficient at constant pressure.

### 6.3 Calculation of Equilibrium Constant (\(K_{\rm eq}\)) from \(E^\circ\)

- \(\Delta_rG^\circ=-RT\ln K=-nFE^\circ\), so \(\ln K=nFE^\circ/(RT)\).
- At 298.15 K, \(\log_{10}K=nE^\circ/0.05916\) with \(E^\circ\) in volts. Specify reaction direction; reversing changes \(E^\circ\) sign and \(K\to1/K\).
- For a sparingly soluble salt, combine half-cell potentials for the exact dissolution/precipitation reaction; dissolution \(K_{sp}\) and precipitation \(1/K_{sp}\) have opposite signs in \(\log K\).

## 7. Concentration Cells

### 7.1 General Principle and Classification

- Identical redox couples, electrodes, and \(T\); only activities differ, so \(E^\circ_{\rm cell}=0\) but \(E\ne0\) until concentration equalizes.
- Driving force is mixing/dilution and increased entropy; cell converts ambient heat to electrical work while free energy of concentration gradient falls.
- **Electrode concentration cell:** same electrolyte, differing electrode activity or gas pressure. **Electrolyte concentration cell:** identical electrodes, differing electrolyte activity; with or without transference.

### 7.2 Electrode Concentration Cells

- Metal-ion cell \(M|M^{n+}(a_1)||M^{n+}(a_2)|M\), \(a_2>a_1\):
  \(E=(RT/nF)\ln(a_2/a_1)\); high-ion-activity side is cathode.
- Amalgam cell with common \(M^{n+}\): \(M(Hg,a_1)|M^{n+}|M(Hg,a_2)\), \(a_1>a_2\), \(E=(RT/nF)\ln(a_1/a_2)\); dilute amalgam side is cathode.
- Hydrogen pressure cell, \(p_1>p_2\):
  \[
  \mathrm{Pt|H_2(p_1)|H^+(a)|H_2(p_2)|Pt},\qquad
  E=\frac{RT}{2F}\ln\frac{p_1}{p_2}.
  \]
- **Example:** 10-fold pressure ratio at 298 K gives \(E=(0.05916/2)\log10=0.02958\) V.

### 7.3 Electrolyte Concentration Cells Without Transference (Double Cells)

- Remove direct contact between different concentrations by coupling two single-ion-reversible cells back-to-back, e.g.
  \(\mathrm{Pt|H_2|HCl(a_1)|AgCl|Ag-Ag|AgCl|HCl(a_2)|H_2|Pt}\).
- For 1:1 electrolyte and matched standard electrode arrangement:
  \[
  E_{\rm nt}=\frac{RT}{F}\ln\frac{a_{H^+,2}a_{Cl^-,2}}{a_{H^+,1}a_{Cl^-,1}}
  =\frac{2RT}{F}\ln\frac{a_{\pm,2}}{a_{\pm,1}}.
  \]
- General \(M_{\nu_+}X_{\nu_-}\): \(E_{\rm nt}=\frac{\nu RT}{\nu_+z_+F}\ln(a_{\pm,2}/a_{\pm,1})\), \(\nu=\nu_++\nu_-\), using compatible stoichiometric/charge convention.

### 7.4 Electrolyte Concentration Cells With Transference

- Direct liquid junction \(a_1<a_2\): cell EMF includes ion migration and junction potential; specify which ion the electrodes are reversible to.
- For the standard 1:1 HCl convention in this outline:
  - Cation-reversible hydrogen-electrode cell: \(E_{\rm wt}=2t_- (RT/F)\ln(a_{\pm,2}/a_{\pm,1})\);
  - Anion-reversible Ag/AgCl cell: \(E_{\rm wt}=2t_+ (RT/F)\ln(a_{\pm,2}/a_{\pm,1})\).
- With the matched no-transference cell above:
  - \(t_-=E_{\rm wt}/E_{\rm nt}\) for cation-reversible arrangement.
  - \(t_+=E_{\rm wt}/E_{\rm nt}\) for anion-reversible arrangement.
  - Use the same orientation and activity convention for numerator/denominator.
- **Matched HCl limiting example:**
  - At 298.15 K and \(a_{\pm,2}/a_{\pm,1}=10\), \(E_{\rm nt}=0.1183\) V.
  - Limiting ionic conductivities: \(\lambda^\circ_{H^+}=349.8\) and \(\lambda^\circ_{Cl^-}=76.3\ {\rm S\,cm^2\,mol^{-1}}\).
  - Thus \(t_-^\circ=76.3/(349.8+76.3)=0.179\).
  - Constant-\(t_-\) dilute-limit estimate: \(E_{\rm wt}\approx0.179(0.1183)=0.0212\) V.
  - At finite concentration, use measured activity-dependent \(t_-\) (or its integral), not this limiting estimate.
- **Matched-cell rule:** compare this \(E_{\rm nt}\) only with a with-transference cell built using the same:
  - HCl activity ratio and temperature.
  - Electrode reversibility and left/right orientation.
  - This ratio gives the matching transport number. Reversing only one cell reverses its sign.

![Concentration cells, liquid junction, and pH electrodes](images/05_concentration_pH.svg)

## 8. Liquid Junction Potential (\(E_j\)) and Salt Bridge

### 8.1 Origin and Physical Nature of Liquid Junction Potential

- At a concentration/composition boundary, ions diffuse at unequal mobilities.
  - In HCl, H\(^+\) moves faster than Cl\(^{-}\), so the dilute side becomes relatively positive and the concentrated side negative.
  - The electric field opposes further separation.
- \(E_j\) is a steady-state diffusion potential, not an equilibrium state function; it depends on ion mobilities, composition profile and junction geometry.
- Measured cell EMF includes the junction contribution: \(E_{\rm meas}=E_{\rm electrode\ terms}+E_j\); for reversible cell thermodynamics aim to minimize/characterize it.

### 8.2 Quantitative Expressions for \(E_j\)

- For a dilute binary 1:1 junction, a common Henderson limiting form is
  \[
  E_j=\frac{RT}{F}(t_--t_+)\ln\frac{a_{\pm,R}}{a_{\pm,L}},
  \]
  - Sign convention: \(E_j=\phi_R-\phi_L\); reversing junction order reverses the sign.
  - HCl example: with dilute left, concentrated right and \(t_+>t_-\), the dilute side becomes positive, so \(E_j<0\).
  - If \(t_+=t_-=0.5\), this approximate diffusion potential is zero.
- Multi-ion Henderson treatment integrates mobility-weighted ionic fluxes across an assumed concentration profile.
  - Use the supplied equation/convention in a numerical problem.
  - A junction is not generally computed by equilibrium thermodynamics.
- **Matched-cell difference:** \(E_{wt}-E_{nt}\) compares two cell EMFs; it is not automatically the local Galvani junction potential \(\phi_R-\phi_L\).
  - For the limiting HCl example, \(E_{wt}-E_{nt}=0.0212-0.1183=-0.0971\) V.
  - Henderson gives \(E_j=(0.05916)(0.179-0.821)\log_{10}(10)=-0.0380\) V.
  - Use the quantity and sign convention defined by the question.
  - Do not mix mean activity \(a_\pm\) with electrolyte activity product \(a_+a_-\).

### 8.3 Minimization of \(E_j\) Using a Salt Bridge

- Concentrated KCl is near-equitransferent (\(t_{K^+}\approx0.49,\ t_{Cl^-}\approx0.51\)); NH\(_4\)NO\(_3\) is used if chloride precipitates/interferes (e.g. Ag\(^+\)).
- **Salt bridge:**
  - Its concentrated electrolyte lets bridge ions carry most of the charge.
  - The two junction potentials often oppose each other and nearly cancel.
  - The bridge reduces the junction potentials but does not always make them zero.
- Agar/agarose gel in U-tube limits bulk mixing; cell notation uses \(\parallel\) for bridge.

## 9. Determination of \(\text{pH}\)

### 9.1 \(\text{pH}\) Determination Using the Hydrogen Electrode

- Sample electrode: \(\mathrm{Pt|H_2(1\,bar)|H^+(sample)}\); pair with SCE via salt bridge. Half-reaction \(\mathrm{2H^++2e^-\rightleftharpoons H_2}\).
- Nernst:
  \[
  E_H=E_H^\circ+\frac{RT}{F}\ln a_{H^+}-\frac{RT}{2F}\ln(p_{H_2}/p^\circ)
  =-0.05916\,\mathrm{pH}-0.02958\log_{10}(p_{H_2}/p^\circ)
  \]
  at 298.15 K; \(E_H^\circ=0\) V vs SHE.
- For cell notation \(\mathrm{Pt|H_2|H^+(sample)||SCE}\): \(E_{\rm cell}=E_{\rm SCE}-E_H=0.2415+0.05916\,\mathrm{pH}\) V at 1 bar.
- **Example:** \(E_{\rm cell}=0.5367\) V gives pH \(=(0.5367-0.2415)/0.05916=4.99\).
- Limitations: H\(_2\) handling, poisoned Pt (S, As, CN\(^{-}\), Hg\(^{2+}\)), oxidants/reductants, gas equilibrium/mass transfer, unsuitable with volatile/unbuffered solutions.

### 9.2 \(\text{pH}\) Determination Using the Quinhydrone Electrode

- Quinhydrone is an equimolar cocrystal of quinone \(Q\) and hydroquinone \(QH_2\); dip Pt/Au into sample saturated with it.
- \(\mathrm{Q+2H^++2e^-\rightleftharpoons QH_2}\):
  \[
  E_Q=E_Q^\circ-\frac{RT}{2F}\ln\frac{a_{QH_2}}{a_Qa_{H^+}^2}.
  \]
- Since \(a_Q\approx a_{QH_2}\), \(E_Q=E_Q^\circ+(RT/F)\ln a_{H^+}=0.6996-0.05916\,\mathrm{pH}\) V vs SHE at 298 K.
- For cell notation \(\mathrm{SCE||Pt|Q,QH_2,H^+(sample)}\), right minus left gives \(E_{\rm cell}=E_Q-E_{\rm SCE}=0.4581-0.05916\,\mathrm{pH}\); pH \(=(0.4581-E_{\rm cell})/0.05916\).
- **Example:** measured \(E_{\rm cell}=0.1623\) V in this orientation gives pH \(=5.00\).
- Fast/simple but unreliable above pH \(\sim8\) (hydroquinone deprotonates/air oxidation); strong oxidants/reductants, proteins/high salt can interfere. Hydrogen electrode works over a wider chemical range but needs gas control.

| pH electrode | Half-reaction / 298 K response | Strength | Limitation |
|---|---|---|---|
| Hydrogen | \(E_H=-0.05916\,\mathrm{pH}\) V vs SHE at 1 bar H\(_2\) | fundamental, broad range | gas, slow response/poisoning, redox interference |
| Quinhydrone | \(E_Q=0.6996-0.05916\,\mathrm{pH}\) V vs SHE | simple, quick | best in acidic/neutral range; unreliable above pH \(\sim8\), redox-sensitive |

- **Quinhydrone:** use only when the quinone/hydroquinone ratio is controlled by pH.
  - Avoid alkaline samples (hydroquinone deprotonates).
  - Avoid samples containing oxidants/reductants that change the ratio.
- **Hydrogen electrode:** consider only if \(H_2\) pressure is controlled and Pt is not poisoned or redox-interfered.
- If neither electrode meets its conditions, neither gives a reliable sample pH.

## 10. Numerical Problem-Solving Checklist and Worked-Example Index


| Problem | Checklist | Worked example |
|---|---|---|
| Potentiometer / unknown EMF | Compare balance lengths on the same uniform wire; keep wire current and temperature unchanged; apply the standard-cell correction if specified. | Weston-cell calibration and unknown EMF, §2.2 |
| Non-standard cell EMF and free energy | Balance the reaction; count electrons; write dimensionless \(Q\) from activities; fix left/right orientation; calculate \(E\), then \(\Delta_rG=-nFE\). | Daniell cell with \(a_{\rm Zn^{2+}}=1,\ a_{\rm Cu^{2+}}=0.0100\), §3.2 |
| \(K_{\rm eq}\) from \(E^\circ\) | Use the reaction as written; \(\log_{10}K=nE^\circ/0.05916\) at 298.15 K. Reversing the reaction changes \(E^\circ\)'s sign and gives \(1/K\). | Daniell standard EMF, §3.3 |
| Combine successive standard potentials | Potentials do not add: calculate each \(\Delta G_i^\circ=-n_iFE_i^\circ\), add \(\Delta G^\circ\), then divide by total \(nF\). | Fe\(^{3+}\)/Fe\(^{2+}\)/Fe sequence, §5.3 |
| \(\Delta G,\Delta S,\Delta H,q_{\rm rev}\) | Use the same reaction direction throughout; check \(dE/dT\) units; convert joules to kilojoules only at the end. | Temperature-coefficient calculation, §6.2 |
| Concentration cell / transport number | Identify what differs (electrode activity, gas pressure or electrolyte activity); orient the high/low side; for transference identify the ion to which the electrodes are reversible and use the matched cell convention. | Pressure-ratio EMF, §7.2; \(t_-\) from matched HCl cells, §7.4 |
| Junction potential | State the left/right convention and whether \(E_j\) is defined directly or as a difference of matched EMFs; keep activity-product conventions consistent. | Sign, limiting assumptions and bridge treatment, §8.2–§8.3 |
| pH from cell EMF | Write cell notation first; calculate \(E_{\rm right}-E_{\rm left}\); then solve the matching SCE relation at 298 K. | Hydrogen–SCE, §9.1; quinhydrone–SCE, §9.2 |

### Syllabus check

- **Covered:**
  - Reversible/irreversible cells; Daniell external-potential modes; EMF and potentiometer/Weston measurement.
  - Nernst derivation/forms/applications; five electrode families; IUPAC \(E^\circ\), cell notation/series and predictions.
  - \(\Delta G,\Delta S,\Delta H,q_{\rm rev},K\); concentration cells with/without transference.
  - Junction potential/salt bridge; hydrogen and quinhydrone pH methods.
- **Diagrams:** [Daniell modes/potentiometer](images/05_cells_potentiometer.svg); [concentration, junction, and pH cells](images/05_concentration_pH.svg); electrode comparison table above.
- **Application patterns:** balance-length EMF; non-standard Daniell EMF; \(K\)/thermodynamics; transport-number cell ratio; pH from SCE cell; electrode/sign selection.

### Local sources and outline

- [Syllabus checklist](../../physical_outline/SYLLABUS_COVERAGE.md#v-electrochemistry-ii)
- [Detailed topic outline and source map](../../physical_outline/05_electrochemistry_ii.md)
- [NCERT Electrochemistry](../../raw_data/03_physical_chemistry/ncert_12_part1/lech102.pdf); [DeVoe: Galvanic Cells](../../raw_data/03_physical_chemistry/lt_devoe_thermo/15_14_Galvanic_Cells.md)
- [Concentration cell](../../raw_data/03_physical_chemistry/specialized_topics/Concentration_cell.md); [liquid junction potential](../../raw_data/03_physical_chemistry/specialized_topics/Liquid_junction_potential.md); [quinhydrone electrode](../../raw_data/03_physical_chemistry/specialized_topics/Quinhydrone_electrode.md)
- [Transport numbers and concentration-cell derivations](../../extracted_reference/03_physical_chemistry/10_Transport_Numbers_and_Concentration_Cells.md); [Gibbs–Helmholtz equation](../../raw_data/03_physical_chemistry/specialized_topics/Gibbs–Helmholtz_equation.md)
