# 05. Electrochemistry-II (Electromotive Force, Reversible Cells, Concentration Cells, and pH)

> - Use **reduction potentials**: $E_{\rm cell}=E_{\rm right}-E_{\rm left}=E_{\rm cathode}-E_{\rm anode}$.
> - Reversible cell, reaction as written: $\Delta_rG=-nFE$.
> - At 298.15 K, $2.303RT/F=0.05916\ {\rm V}$.

## 1. Reversible and Irreversible Cells

### 1.1 Thermodynamic Criteria of Reversibility

- A cell operates reversibly when the driving force is infinitesimal, current $I\to0$, and equilibrium holds at each step.
- An opposing external potential infinitesimally above or below the cell electromotive force (EMF) reverses the reaction direction without other change.
- **Electrical work:**
  - Maximum delivered reversible work: $w_{\rm el,rev}=-\Delta_rG=nFE$.
  - Finite current → heat/polarization losses → less electrical work.

### 1.2 Daniell Cell Behaviour Under Variable External Potential ($E_{\rm ext}$)

- Cell: $\mathrm{Zn|Zn^{2+}||Cu^{2+}|Cu}$; $E^\circ_{\rm cell}\approx1.10\ {\rm V}$, with Zn left (anode), Cu right (cathode).
- $E_{\rm ext}<E_{\rm cell}$: galvanic discharge; Zn oxidized, Cu$^{2+}$ reduced; electrons Zn $\to$ Cu through wire.
- $E_{\rm ext}=E_{\rm cell}$: null balance, $I=0$, no net reaction; reversible limit.
- $E_{\rm ext}>E_{\rm cell}$: electrolytic direction; Cu oxidizes and Zn$^{2+}$ reduces; electrode roles/current reverse.

![Daniell cell operating modes and potentiometer null method](images/05_cells_potentiometer.svg)

### 1.3 Irreversible Cells and Causes of Irreversibility

- A cell is chemically irreversible if reversing the current produces different reactions or products. For example, Zn in acid evolves H$_2$; reversal may dissolve Ag instead of restoring the initial state.
- A liquid junction develops a diffusion potential; reversing the current does not simply reverse its diffusion and transport history.
- Irreversibility: polarization/overpotential, concentration gradients, gas bubbles, finite $IR$ drop, side reactions, heat loss, mass-transfer limits.

## 2. Concept of EMF and Experimental Measurement

### 2.1 Definition of Cell EMF ($E_{\rm cell}$)

- **EMF:** open-circuit terminal potential difference; zero current.
  - At equilibrium $E_{\rm cell}=E_{\rm cathode}-E_{\rm anode}$.
- Current-drawing voltmeter, discharge: $V\approx E_{\rm cell}-Ir_{\rm int}$; polarization adds error.
- EMF is a potential difference (V = J C$^{-1}$), not a mechanical force. Same-metal leads cancel metal/lead contact potentials.

### 2.2 Poggendorff Compensation (Potentiometer) Method

- Ordinary voltmeter draws current → $Ir_{\rm int}$ drop and possible concentration polarization.
- Stable battery drives uniform slide wire $AB$; connect standard/test cell in opposition via galvanometer and jockey.
- At the null point no current flows through the measured cell. For a uniform wire with steady current, potential drop $V\propto l$.
- Balance Weston standard $E_s$ at $l_s$, then unknown $E_x$ at $l_x$:
  $$
  \frac{E_x}{E_s}=\frac{l_x}{l_s},\qquad E_x=E_s\,\frac{l_x}{l_s}.
  $$
- **Example:** $E_s=1.0186\ {\rm V}, l_s=80.0\ {\rm cm}, l_x=64.5\ {\rm cm}$: $E_x=0.821\ {\rm V}$. Same wire current and temperature for both balances.

### 2.3 Weston Standard Cell

- Saturated Weston cell: temperature-stable reference voltage; not a useful-current source.
- **Weston cell construction:** H-shaped glass cell.
  - Negative electrode: Cd–Hg amalgam.
  - Electrolyte: saturated CdSO$_4$ solution with CdSO$_4\cdot\frac83H_2O$ crystals.
  - Positive electrode: Hg in contact with Hg$_2$SO$_4$ paste.
- Cell reaction:
  $$
  \mathrm{Cd(Hg)+Hg_2SO_4(s)+\tfrac83H_2O(l)
  \rightleftharpoons CdSO_4\cdot\tfrac83H_2O(s)+2Hg(l)}.
  $$
- At $293\ {\rm K}$, standard saturated-cell EMF $\approx1.0186\ {\rm V}$; near this temperature $dE/dT\approx-4.06\times10^{-5}\ {\rm V\,K^{-1}}$. Apply exact certificate/type/temperature where supplied.
- Saturated type: excess crystals maintain saturation. Unsaturated type: no excess crystals; potential depends more directly on electrolyte composition. Avoid sustained load.

## 3. The Nernst Equation and Its Applications

### 3.1 Thermodynamic Derivation of the Nernst Equation

- Reaction quotient $Q$: $\Delta_rG=\Delta_rG^\circ+RT\ln Q$.
- Reversible work: $\Delta_rG=-nFE$, $\Delta_rG^\circ=-nFE^\circ$; substitute:
  $$
  E=E^\circ-\frac{RT}{nF}\ln Q
  =E^\circ-\frac{0.05916\ {\rm V}}{n}\log_{10}Q\quad(298.15\ {\rm K}).
  $$
- $Q$: dimensionless, from activities/fugacities; omit pure solids/liquids. Dilute solution: $a_i\approx[i]/c^\circ$; for gas, $a_i=f_i/p^\circ\approx p_i/p^\circ$.
- $RT/F=0.02569\ {\rm V}$ at 298.15 K for natural-log form. General equation: use actual $T$.

### 3.2 Single-Electrode and Full-Cell Forms

- Reduction half-reaction $\mathrm{Ox}+ne^-\rightleftharpoons\mathrm{Red}$:
  $$
  E=E^\circ-\frac{RT}{nF}\ln\frac{a_{\rm Red}}{a_{\rm Ox}}.
  $$
- Metal-ion electrode $\mathrm{M^{n+}+ne^-\rightleftharpoons M(s)}$:
  $$
  E_{\mathrm{M^{n+}/M}}=E^\circ+\frac{RT}{nF}\ln a_{\mathrm{M^{n+}}}.
  $$
- Daniell cell: $\mathrm{Zn+Cu^{2+}\to Zn^{2+}+Cu}$, $Q=a_{\rm Zn^{2+}}/a_{\rm Cu^{2+}}$,
  $E=E^\circ-(RT/2F)\ln(a_{\rm Zn^{2+}}/a_{\rm Cu^{2+}})$.
- **Example:** $E^\circ=1.100\ {\rm V}, a_{\rm Zn^{2+}}=1,\ a_{\rm Cu^{2+}}=0.0100$. $Q=100$, $E=1.100-(0.05916/2)\log100=1.041\ {\rm V}$; $\Delta_rG=-2FE=-201\ {\rm kJ\,mol^{-1}}$.
- Reaction ×$k$: $n,\Delta G$ ×$k$; $E$ unchanged.

| Choose the written direction first | Formula / sign cue |
|---|---|
| Reduction half-cell | $E=E^\circ-(RT/nF)\ln Q_{red}$; pure solids/liquids have unit activity |
| Full cell, cell notation left $\to$ right | $E_{cell}=E_{right}-E_{left}=E_{cathode}-E_{anode}$; use the overall reaction's $Q$ |
| Free energy and spontaneity | $\Delta_rG=-nFE_{cell}$; forward direction is spontaneous when $E_{cell}>0$ |
| Reverse reaction | Invert $Q$, change $E^\circ$'s sign and replace $K$ by $1/K$; do not add electrode potentials directly |

### 3.3 Importance and Analytical/Thermodynamic Applications

- Chosen-reaction $E$: $E>0$ forward spontaneous; $E=0$ equilibrium; $E<0$ reverse spontaneous.
- Equilibrium: $Q=K$,
  $$
  \ln K=\frac{nFE^\circ}{RT},\qquad
  \log_{10}K=\frac{nE^\circ}{0.05916\ {\rm V}}\quad(298.15\ {\rm K}).
  $$
- **Example:** $n=2,E^\circ=1.10\ {\rm V}$ gives $\log_{10}K=37.2$, $K\approx1.6\times10^{37}$.
- Solubility: write exact cell reaction. Precipitation with $K_{\rm form}=1/K_{sp}$: $\log K_{sp}=-nE^\circ/0.05916$ at 298 K; reaction reversal reverses sign.
- Mean ionic activity coefficient measurement (1:1 electrolyte): for H$_2$|HCl(m)|AgCl|Ag with standard gas pressure,
  $E=E^\circ-\frac{2RT}{F}\ln(m\gamma_\pm)$.
  Plot $E'=E+\frac{2RT}{F}\ln m$ against $m$ (or dilute-limit extrapolation); as $m\to0,\gamma_\pm\to1$, intercept $E^\circ$. Then
  $\ln\gamma_\pm=(E^\circ-E')F/(2RT)$.
- Potentiometry uses the Nernst response to find ion activity or pH from the zero-current EMF.

## 4. Types of Electrodes (Half-Cells)

### 4.1 Metal–Metal Ion Electrode ($M(s)\mid M^{n+}(aq)$)

- Metal strip in own-ion solution: $\mathrm{M^{n+}+ne^-\rightleftharpoons M(s)}$; examples Zn|Zn$^{2+}$, Cu|Cu$^{2+}$, Ag|Ag$^+$.
- $E=E^\circ+(RT/nF)\ln a_{M^{n+}}$. Pure solid $M$: activity 1.

### 4.2 Gas Electrode and Standard Hydrogen Electrode (SHE)

- Gas electrode: inert Pt + gas + ions; e.g. $\mathrm{H_2|H^+}$, $\mathrm{Cl_2|Cl^-}$, $\mathrm{O_2|H^+,H_2O}$.
- SHE: platinized Pt, H$_2$ at $1\ {\rm bar}$, $a_{H^+}=1$, specified $T$; $E^\circ_{\rm H^+/H_2}\equiv0.000\ {\rm V}$ by convention.
- Platinum black has a large surface area, adsorbs H$_2$, and catalyses $\mathrm{H_2\rightleftharpoons2H^++2e^-}$. The platinum is not consumed.

### 4.3 Metal–Insoluble Salt–Anion Electrodes (Reference Electrodes)

- **Calomel:** $\mathrm{Hg(l)|Hg_2Cl_2(s)|Cl^-(aq)}$;
  $\mathrm{Hg_2Cl_2+2e^-\rightleftharpoons2Hg+2Cl^-}$,
  $E=E^\circ-(RT/F)\ln a_{\rm Cl^-}$.
  At 298 K: saturated calomel (SCE) $+0.2415$ V; 1 M KCl $+0.280$ V; 0.1 M KCl $+0.3338$ V vs SHE (approximate values).
- **Ag/AgCl:** $\mathrm{Ag(s)|AgCl(s)|Cl^-(aq)}$;
  $\mathrm{AgCl+e^-\rightleftharpoons Ag+Cl^-}$,
  $E=E^\circ-(RT/F)\ln a_{\rm Cl^-}$; $E^\circ\approx+0.2222$ V vs SHE at 298 K.
- Insoluble salt fixes solid activity; reference potential mainly set by chloride activity. Use frit/salt bridge; account for junction potential.

![Weston standard cell, saturated calomel electrode and Ag/AgCl electrode](images/05_weston_reference_electrodes.svg)

### 4.4 Redox (Oxidation–Reduction) Electrodes

- Inert Pt/Au contacts dissolved oxidized/reduced species; metal not consumed.
- Examples: $\mathrm{Pt|Fe^{3+},Fe^{2+}}$, $\mathrm{Pt|Sn^{4+},Sn^{2+}}$, $\mathrm{Pt|MnO_4^-,Mn^{2+},H^+}$.
- For $\mathrm{Ox}+ne^-\to Red$, $E=E^\circ-(RT/nF)\ln(a_{\rm Red}/a_{\rm Ox})$.

### 4.5 Amalgam Electrodes

- Reactive metal in mercury: $M(\mathrm{Hg},a_M)|M^{n+}(aq)$; half-reaction $M^{n+}+ne^-+\mathrm{Hg}\rightleftharpoons M(\mathrm{Hg})$.
- $E=E^\circ-(RT/nF)\ln[a_M(\mathrm{Hg})/a_{M^{n+}}]$. Amalgamation lowers metal activity and suppresses rapid direct water reaction; used in concentration cells.

| Electrode type | Notation | Reduction potential pattern | Use |
|---|---|---|---|
| Metal/ion | $M\mid M^{n+}$ | $E^\circ+(RT/nF)\ln a_{M^{n+}}$ | metal-ion activity |
| Gas | $\mathrm{Pt}\mid\text{gas}\mid\text{ions}$ | Nernst includes gas fugacity | SHE, gas/redox systems |
| Metal/insoluble salt/anion | $\mathrm{Hg}\mid\mathrm{Hg_2Cl_2}\mid\mathrm{Cl^-};\ Ag\mid\mathrm{AgCl}\mid\mathrm{Cl^-}$ | $E^\circ-(RT/F)\ln a_{\rm Cl^-}$ | reference |
| Redox | $\mathrm{Pt}\mid\mathrm{Ox,Red}$ | $E^\circ-(RT/nF)\ln(a_{\rm Red}/a_{\rm Ox})$ | redox ratio/pH |
| Amalgam | $M(\mathrm{Hg})\mid M^{n+}$ | includes $a_M(\mathrm{Hg})$ | reactive metals/concentration cell |

## 5. Standard Electrode Potential ($E^\circ$), IUPAC Convention, and Electrochemical Series

### 5.1 IUPAC (Stockholm) Sign Convention and Cell Notation

- $E^\circ$: **reduction** potential relative to SHE; standard state: unit activity, standard gas fugacity, pure solids/liquids.
- Cell notation: anode left, cathode right; $|$ phase boundary, comma same phase, $\parallel$ salt bridge/neglected liquid junction, $\vdots$ direct liquid junction.
- $E^\circ_{\rm cell}=E^\circ_{\rm right}-E^\circ_{\rm left}=E^\circ_{\rm cathode}-E^\circ_{\rm anode}$. Do not multiply electrode potential by stoichiometric coefficients.
- Unknown standard potential: SHE + salt bridge + zero-current potentiometry; polarity → sign relative to SHE.

### 5.2 The Electrochemical Series

- Lower reduction potential: weaker oxidized-form oxidant, stronger reduced-form reductant. Approximate values: 298 K vs SHE.

| Reduction half-reaction | $E^\circ$ / V |
|---|---:|
| $F_2+2e^-\rightarrow2F^-$ | +2.87 |
| $Cl_2+2e^-\rightarrow2Cl^-$ | +1.36 |
| $Ag^++e^-\rightarrow Ag$ | +0.80 |
| $Cu^{2+}+2e^-\rightarrow Cu$ | +0.34 |
| $2H^++2e^-\rightarrow H_2$ | 0.00 |
| $Pb^{2+}+2e^-\rightarrow Pb$ | −0.13 |
| $Fe^{2+}+2e^-\rightarrow Fe$ | −0.44 |
| $Zn^{2+}+2e^-\rightarrow Zn$ | −0.76 |
| $Al^{3+}+3e^-\rightarrow Al$ | −1.66 |
| $Mg^{2+}+2e^-\rightarrow Mg$ | −2.37 |
| $Na^++e^-\rightarrow Na$ | −2.71 |
| $Li^++e^-\rightarrow Li$ | −3.05 |

### 5.3 Applications of the Electrochemical Series

- More positive reduction potential → stronger oxidant (left side); reduced form of more negative couple → stronger reductant.
- Higher $E^\circ$ → cathode; $E^\circ_{\rm cell}>0$ → standard-state forward spontaneity.
- Metal with $E^\circ_{M^{n+}/M}<0$: generally displaces H$_2$ from non-oxidizing acid; passivation/overpotential may slow reaction.
- **Non-additivity:** add $\Delta G^\circ=-nFE^\circ$, then divide by total $nF$.
  - Example: Fe$^{3+}$+e$\to$Fe$^{2+}$, $E_1^\circ=+0.771$ V; Fe$^{2+}$+2e$\to$Fe, $E_2^\circ=-0.440$ V.
  - Overall 3-electron $E_3^\circ=[1(0.771)+2(-0.440)]/3=-0.0363$ V.

## 6. Thermodynamics of a Reversible Cell

### 6.1 Relation Between EMF and Gibbs Free Energy ($\Delta G$)

- Reversible cell: maximum delivered non-expansion electrical work $-\Delta_rG=nFE$; standard $\Delta_rG^\circ=-nFE^\circ$.
- For $n=2,E=1.100$ V, $\Delta G=-212.3\ {\rm kJ\,mol^{-1}}$.

### 6.2 Gibbs–Helmholtz Link: Calculation of $\Delta S$ and $\Delta H$ from EMF and $(\partial E/\partial T)_P$

- Gibbs–Helmholtz: $[\partial(\Delta G/T)/\partial T]_P=-\Delta H/T^2$, giving $\Delta G=\Delta H+T(\partial\Delta G/\partial T)_P$.
- From $\Delta G=-nFE$:
  $$
  \Delta S=nF\left(\frac{\partial E}{\partial T}\right)_P,\qquad
  \Delta H=nF\left[T\left(\frac{\partial E}{\partial T}\right)_P-E\right],
  \qquad q_{\rm rev}=T\Delta S.
  $$
- **Worked example:** $n=2,\ E=1.100$ V, $T=298.15$ K, $dE/dT=-4.00\times10^{-4}\ {\rm V\,K^{-1}}$.
  $\Delta S=-77.2\ {\rm J\,mol^{-1}K^{-1}}$;
  $\Delta H=2F[298.15(-4.00\times10^{-4})-1.100]=-235.3\ {\rm kJ\,mol^{-1}}$;
  $q_{\rm rev}=T\Delta S=-23.0\ {\rm kJ\,mol^{-1}}$ (heat released by the cell under this sign convention).
- Compare $\Delta H$ with calorimetry. EMF method: reversible operation, known reaction, constant-pressure temperature coefficient.

### 6.3 Calculation of Equilibrium Constant ($K_{\rm eq}$) from $E^\circ$

- $\Delta_rG^\circ=-RT\ln K=-nFE^\circ$, so $\ln K=nFE^\circ/(RT)$.
- At 298.15 K, $\log_{10}K=nE^\circ/0.05916$ with $E^\circ$ in volts. Specify direction; reversal changes $E^\circ$ sign and $K\to1/K$.
- Sparingly soluble salt: combine half-cell potentials for exact dissolution/precipitation reaction; dissolution $K_{sp}$, precipitation $1/K_{sp}$: opposite $\log K$ signs.

## 7. Concentration Cells

### 7.1 General Principle and Classification

- A concentration cell uses identical redox couples and electrodes at the same temperature but different activities. Thus $E^\circ_{\rm cell}=0$, while $E\ne0$ until activities equalize.
- Mixing or dilution drives the cell and increases entropy. As gradient free energy falls, ambient heat can be converted into electrical work.
- **Electrode concentration cell:** same electrolyte, differing electrode activity or gas pressure. **Electrolyte concentration cell:** identical electrodes, differing electrolyte activity; with or without transference.

### 7.2 Electrode Concentration Cells

- Metal-ion cell $M|M^{n+}(a_1)||M^{n+}(a_2)|M$, $a_2>a_1$:
  $E=(RT/nF)\ln(a_2/a_1)$; high-ion-activity side is cathode.
- Amalgam cell with common $M^{n+}$: $M(Hg,a_1)|M^{n+}|M(Hg,a_2)$, $a_1>a_2$, $E=(RT/nF)\ln(a_1/a_2)$; dilute amalgam side is cathode.
- Hydrogen pressure cell, $p_1>p_2$:
  $$
  \mathrm{Pt|H_2(p_1)|H^+(a)|H_2(p_2)|Pt},\qquad
  E=\frac{RT}{2F}\ln\frac{p_1}{p_2}.
  $$
- **Example:** 10-fold pressure ratio at 298 K gives $E=(0.05916/2)\log10=0.02958$ V.

### 7.3 Electrolyte Concentration Cells Without Transference (Double Cells)

- Remove direct contact between different concentrations by coupling two single-ion-reversible cells back-to-back, e.g.
  $\mathrm{Pt|H_2|HCl(a_1)|AgCl|Ag-Ag|AgCl|HCl(a_2)|H_2|Pt}$.
- For 1:1 electrolyte and matched standard electrode arrangement:
  $$
  E_{\rm nt}=\frac{RT}{F}\ln\frac{a_{H^+,2}a_{Cl^-,2}}{a_{H^+,1}a_{Cl^-,1}}
  =\frac{2RT}{F}\ln\frac{a_{\pm,2}}{a_{\pm,1}}.
  $$
- General $M_{\nu_+}X_{\nu_-}$: $E_{\rm nt}=\frac{\nu RT}{\nu_+z_+F}\ln(a_{\pm,2}/a_{\pm,1})$, $\nu=\nu_++\nu_-$, using compatible stoichiometric/charge convention.

### 7.4 Electrolyte Concentration Cells With Transference

- Direct junction $a_1<a_2$: EMF includes ion migration and junction potential; specify electrode-reversible ion.
- For the standard 1:1 HCl convention in this outline:
  - Cation-reversible hydrogen-electrode cell: $E_{\rm wt}=2t_- (RT/F)\ln(a_{\pm,2}/a_{\pm,1})$;
  - Anion-reversible Ag/AgCl cell: $E_{\rm wt}=2t_+ (RT/F)\ln(a_{\pm,2}/a_{\pm,1})$.
- With the matched no-transference cell above:
  - $t_-=E_{\rm wt}/E_{\rm nt}$ for cation-reversible arrangement.
  - $t_+=E_{\rm wt}/E_{\rm nt}$ for anion-reversible arrangement.
  - Same orientation and activity convention for numerator/denominator.
- **Matched HCl limiting example:**
  - At 298.15 K and $a_{\pm,2}/a_{\pm,1}=10$, $E_{\rm nt}=0.1183$ V.
  - Limiting ionic conductivities: $\lambda^\circ_{H^+}=349.8$ and $\lambda^\circ_{Cl^-}=76.3\ {\rm S\,cm^2\,mol^{-1}}$.
  - Thus $t_-^\circ=76.3/(349.8+76.3)=0.179$.
  - Constant-$t_-$ dilute-limit estimate: $E_{\rm wt}\approx0.179(0.1183)=0.0212$ V.
  - Finite concentration: use measured activity-dependent $t_-$ (or its integral), not limiting estimate.
- **Matched-cell rule:** compare this $E_{\rm nt}$ only with a with-transference cell built using the same:
  - HCl activity ratio and temperature.
  - Electrode reversibility and left/right orientation.
  - Ratio → matching transport number; reversing one cell reverses sign.

![Concentration cells, liquid junction, and pH electrodes](images/05_concentration_pH.svg)

## 8. Liquid Junction Potential ($E_j$) and Salt Bridge

### 8.1 Origin and Physical Nature of Liquid Junction Potential

- At a concentration or composition boundary, ions diffuse at different rates because their mobilities differ.
  - In HCl, H$^+$ moves faster than Cl$^{-}$, so the dilute side becomes relatively positive and the concentrated side negative.
  - Electric field opposes further separation.
- $E_j$ is a steady-state diffusion potential, not an equilibrium state function; it depends on ion mobilities, composition profile and junction geometry.
- Measured EMF includes junction: $E_{\rm meas}=E_{\rm electrode\ terms}+E_j$; reversible-cell thermodynamics: minimize/characterize junction contribution.

### 8.2 Quantitative Expressions for $E_j$

- For a dilute binary 1:1 junction, a common Henderson limiting form is
  $$
  E_j=\frac{RT}{F}(t_--t_+)\ln\frac{a_{\pm,R}}{a_{\pm,L}},
  $$
  - Sign convention: $E_j=\phi_R-\phi_L$; reversing junction order reverses the sign.
  - HCl example: with dilute left, concentrated right and $t_+>t_-$, the dilute side becomes positive, so $E_j<0$.
  - $t_+=t_-=0.5$ → approximate diffusion potential zero.
- Multi-ion Henderson treatment integrates mobility-weighted ionic fluxes across an assumed concentration profile.
  - Numericals: use supplied equation/convention.
  - Junction: generally not computed by equilibrium thermodynamics.
- **Matched-cell difference:** $E_{wt}-E_{nt}$ compares two cell EMFs; it is not automatically the local Galvani junction potential $\phi_R-\phi_L$.
  - For the limiting HCl example, $E_{wt}-E_{nt}=0.0212-0.1183=-0.0971$ V.
  - Henderson gives $E_j=(0.05916)(0.179-0.821)\log_{10}(10)=-0.0380$ V.
  - Use question-defined quantity and sign convention.
  - Distinguish mean activity $a_\pm$ and electrolyte activity product $a_+a_-$.

### 8.3 Minimization of $E_j$ Using a Salt Bridge

- Concentrated KCl is near-equitransferent ($t_{K^+}\approx0.49,\ t_{Cl^-}\approx0.51$); NH$_4$NO$_3$ is used if chloride precipitates/interferes (e.g. Ag$^+$).
- **Salt bridge:**
  - Concentrated bridge ions carry most charge.
  - Two junction potentials often oppose and nearly cancel.
  - Bridge reduces junction potentials; not always to zero.
- U-tube agar/agarose gel limits bulk mixing; bridge notation $\parallel$.

## 9. Determination of $\text{pH}$

### 9.1 $\text{pH}$ Determination Using the Hydrogen Electrode

- Sample electrode: $\mathrm{Pt|H_2(1\,bar)|H^+(sample)}$; pair with SCE via salt bridge. Half-reaction $\mathrm{2H^++2e^-\rightleftharpoons H_2}$.
- Nernst:
  $$
  E_H=E_H^\circ+\frac{RT}{F}\ln a_{H^+}-\frac{RT}{2F}\ln(p_{H_2}/p^\circ)
  =-0.05916\,\mathrm{pH}-0.02958\log_{10}(p_{H_2}/p^\circ)
  $$
  at 298.15 K; $E_H^\circ=0$ V vs SHE.
- For cell notation $\mathrm{Pt|H_2|H^+(sample)||SCE}$: $E_{\rm cell}=E_{\rm SCE}-E_H=0.2415+0.05916\,\mathrm{pH}$ V at 1 bar.
- **Example:** $E_{\rm cell}=0.5367$ V gives pH $=(0.5367-0.2415)/0.05916=4.99$.
- Limitations: H$_2$ handling, poisoned Pt (S, As, CN$^{-}$, Hg$^{2+}$), oxidants/reductants, gas equilibrium/mass transfer, unsuitable with volatile/unbuffered solutions.

### 9.2 $\text{pH}$ Determination Using the Quinhydrone Electrode

- Quinhydrone: equimolar quinone $Q$/hydroquinone $QH_2$ cocrystal; Pt/Au in saturated sample.
- $\mathrm{Q+2H^++2e^-\rightleftharpoons QH_2}$:
  $$
  E_Q=E_Q^\circ-\frac{RT}{2F}\ln\frac{a_{QH_2}}{a_Qa_{H^+}^2}.
  $$
- Since $a_Q\approx a_{QH_2}$, $E_Q=E_Q^\circ+(RT/F)\ln a_{H^+}=0.6996-0.05916\,\mathrm{pH}$ V vs SHE at 298 K.
- For cell notation $\mathrm{SCE||Pt|Q,QH_2,H^+(sample)}$, right minus left gives $E_{\rm cell}=E_Q-E_{\rm SCE}=0.4581-0.05916\,\mathrm{pH}$; pH $=(0.4581-E_{\rm cell})/0.05916$.
- **Example:** measured $E_{\rm cell}=0.1623$ V in this orientation gives pH $=5.00$.
- Fast/simple but unreliable above pH $\sim8$ (hydroquinone deprotonates/air oxidation); strong oxidants/reductants, proteins/high salt can interfere. Hydrogen electrode works over a wider chemical range but needs gas control.

| pH electrode | Half-reaction / 298 K response | Strength | Limitation |
|---|---|---|---|
| Hydrogen | $E_H=-0.05916\,\mathrm{pH}$ V vs SHE at 1 bar H$_2$ | fundamental, broad range | gas, slow response/poisoning, redox interference |
| Quinhydrone | $E_Q=0.6996-0.05916\,\mathrm{pH}$ V vs SHE | simple, quick | best in acidic/neutral range; unreliable above pH $\sim8$, redox-sensitive |

- **Quinhydrone:** use only when pH controls quinone/hydroquinone ratio.
  - Avoid alkaline samples: hydroquinone deprotonates.
  - Avoid oxidants/reductants changing the ratio.
- **Hydrogen electrode:** requires controlled $H_2$ pressure; no Pt poisoning/redox interference.
- Neither electrode gives reliable pH unless its conditions are met.

## 10. Numerical Problem-Solving Checklist and Worked-Example Index


| Problem | Checklist | Worked example |
|---|---|---|
| Potentiometer / unknown EMF | Compare balance lengths on the same uniform wire; keep wire current and temperature unchanged; apply the standard-cell correction if specified. | Weston-cell calibration and unknown EMF, §2.2 |
| Non-standard cell EMF and free energy | Balance the reaction; count electrons; write dimensionless $Q$ from activities; fix left/right orientation; calculate $E$, then $\Delta_rG=-nFE$. | Daniell cell with $a_{\rm Zn^{2+}}=1,\ a_{\rm Cu^{2+}}=0.0100$, §3.2 |
| $K_{\rm eq}$ from $E^\circ$ | Use the reaction as written; $\log_{10}K=nE^\circ/0.05916$ at 298.15 K. Reversing the reaction changes $E^\circ$'s sign and gives $1/K$. | Daniell standard EMF, §3.3 |
| Combine successive standard potentials | Potentials do not add: calculate each $\Delta G_i^\circ=-n_iFE_i^\circ$, add $\Delta G^\circ$, then divide by total $nF$. | Fe$^{3+}$/Fe$^{2+}$/Fe sequence, §5.3 |
| $\Delta G,\Delta S,\Delta H,q_{\rm rev}$ | Use the same reaction direction throughout; check $dE/dT$ units; convert joules to kilojoules only at the end. | Temperature-coefficient calculation, §6.2 |
| Concentration cell / transport number | Identify what differs (electrode activity, gas pressure or electrolyte activity); orient the high/low side; for transference identify the ion to which the electrodes are reversible and use the matched cell convention. | Pressure-ratio EMF, §7.2; $t_-$ from matched HCl cells, §7.4 |
| Junction potential | State the left/right convention and whether $E_j$ is defined directly or as a difference of matched EMFs; keep activity-product conventions consistent. | Sign, limiting assumptions and bridge treatment, §8.2–§8.3 |
| pH from cell EMF | Write cell notation first; calculate $E_{\rm right}-E_{\rm left}$; then solve the matching SCE relation at 298 K. | Hydrogen–SCE, §9.1; quinhydrone–SCE, §9.2 |

## Additional concepts and applications

### Faraday laws

- Electrolysis: electrical energy drives chemical change.
- Which reaction occurs at an electrode depends on its potential, concentration and overpotential (the extra potential needed to drive the reaction at a useful rate).
- **Faraday first law:** deposited/consumed mass $m\propto Q$.
- **Faraday second law:** same charge → deposited masses proportional to equivalent weights.
- Combined equation:
  $$
  Q=It,\qquad n_{e^-}=Q/F,\qquad m=\frac{ItM}{zF},
  $$
  where $F=96485\;\mathrm{C\,mol^{-1}}$, $M$ is molar mass, and $z$ is the number of electrons per formula unit deposited.
- **Example.** Cu²⁺ + 2e⁻ → Cu, $I=1.93$ A for 1000 s:
  $m=1.93(1000)(63.55)/(2\times96485)=0.636$ g Cu (ideal current efficiency).
- Current efficiency $\eta_c$: actual mass = ideal mass × $\eta_c$ (fraction).
- Gas volume: $n=It/(zF)$ → use stated gas conditions.

### Representative cells

| Cell | Main electrode reactions / total reaction | What to remember |
|---|---|---|
| Dry (Leclanché) cell | Anode: $\mathrm{Zn\to Zn^{2+}+2e^-}$. Simplified cathode: $\mathrm{2MnO_2+2NH_4^++2e^-\to Mn_2O_3+2NH_3+H_2O}$. Approximate net: $\mathrm{Zn+2MnO_2+2NH_4Cl\to ZnCl_2+Mn_2O_3+2NH_3+H_2O}$. | Zinc container is anode; carbon rod collects current; MnO$_2$ is depolarizer; NH$_4$Cl/ZnCl$_2$ paste is electrolyte. Primary, about 1.5 V; products vary by cell chemistry. |
| Lead–acid accumulator, discharge | Anode: $\mathrm{Pb+SO_4^{2-}\to PbSO_4+2e^-}$. Cathode: $\mathrm{PbO_2+4H^++SO_4^{2-}+2e^-\to PbSO_4+2H_2O}$. Net: $\mathrm{Pb+PbO_2+2H_2SO_4\to2PbSO_4+2H_2O}$. | Secondary; ~2.0 V per cell; recharge reverses the net reaction; acid concentration falls on discharge. |
| H₂–O₂ fuel cell (alkaline example) | Anode: $\mathrm{H_2+2OH^-\to2H_2O+2e^-}$. Cathode: $\mathrm{\tfrac12O_2+H_2O+2e^-\to2OH^-}$. Net: $\mathrm{H_2+\tfrac12O_2\to H_2O}$. | Reactants continuously fed; catalyst/electrolyte matter; efficiency is not limited by Carnot heat-engine conversion. |

- The electrochemistry notes and cell/measurement figures show electron flow and the role of a salt bridge.
- Dry/fuel-cell reactions depend on design; identify cell/electrolyte before half-reactions.

### Corrosion: oxygenated neutral-water iron

- Corrosion: electrochemical oxidation of a metal coupled with a reduction reaction at a cathodic region.
- Wet metal surface: local anode/cathode regions.
- Iron anode: $\mathrm{Fe\to Fe^{2+}+2e^-}$.
- Neutral/alkaline oxygen cathode: $\mathrm{O_2+2H_2O+4e^-\to4OH^-}$.
- Then $\mathrm{Fe^{2+}+2OH^-\to Fe(OH)_2}$.
- Further oxidation/hydration → hydrated Fe(III) oxide mixture (rust); porous rust does not passivate underlying iron.
- Faster corrosion: water/electrolytes, O₂, acid or different-metal contact.
- Cracks/crevices trap electrolyte → faster local corrosion.
- **Corrosion prevention:**
  - Barrier coatings and galvanizing (a sacrificial Zn layer).
  - Cathodic protection using sacrificial Mg/Zn or impressed current.
  - Inhibitors and suitable alloys/passive films.
- Paint blocks electrolyte; sacrificial metal oxidizes preferentially.
