# 07. Kinetics of Complex Reactions

**Exam map:**
- Elementary rates and intermediate balances.
- Reversible, consecutive and parallel limits.
- Product selection: kinetic control by formation rate versus thermodynamic control by product stability.
- Radical-chain laws via steady state.
- Rates, equilibrium, Arrhenius activation energy and activated-complex theory.

## 1. Elementary rates, intermediates and approximations

- **Rate convention:** for $aA+bB\to pP$, $r=-\frac1a\frac{d[A]}{dt}=-\frac1b\frac{d[B]}{dt}=\frac1p\frac{d[P]}{dt}$.
  - For an elementary step, rate-law exponents equal the reactant stoichiometric coefficients.
  - Overall reaction order must come from experiment or a valid mechanism.
- A complex reaction occurs through a sequence of elementary steps. Write a differential balance for each intermediate before simplifying; a rate-determining-step shortcut needs a valid prior-equilibrium or steady-state assumption.
- **Steady-state approximation (SSA/Bodenstein):**
  - After the initial transient, the low-concentration intermediate changes slowly: $d[I]/dt\approx0$.
  - Its formation and consumption rates are approximately equal; this does not require equilibrium.
- **Pre-equilibrium:** $A\rightleftharpoons I\to P$. If $k_{-1}\gg k_2$, $K_1=[I]/[A]=k_1/k_{-1}$ and $r=k_2K_1[A]$. Otherwise SSA gives $[I]\approx k_1[A]/(k_{-1}+k_2)$ and $r=k_1k_2[A]/(k_{-1}+k_2)$.

## 2. Reversible and consecutive first-order reactions

### Opposing reaction $A\underset{k_{-1}}{\stackrel{k_1}{\rightleftharpoons}}B$

- With $A_0+B_0=C_T$, $d[A]/dt=-k_1[A]+k_{-1}[B]$. At equilibrium $K_c=[B]_{eq}/[A]_{eq}=k_1/k_{-1}$.
- Deviation from equilibrium relaxes exponentially:
  $$[A]_t-[A]_{eq}=([A]_0-[A]_{eq})e^{-(k_1+k_{-1})t},\qquad \tau=(k_1+k_{-1})^{-1}.$$
  - $\ln|[A]_t-[A]_{eq}|$ vs $t$: slope $-(k_1+k_{-1})$.
  - Given $K_c$ and slope magnitude $s$:
    - $k_{-1}=s/(1+K_c)$.
    - $k_1=K_cs/(1+K_c)$.
- **Example:** $K_c=3$, observed slope $-0.080\ \mathrm{s^{-1}}$. Then $k_{-1}=0.020\ \mathrm{s^{-1}}$, $k_1=0.060\ \mathrm{s^{-1}}$ and $\tau=12.5$ s.

### Consecutive $A\xrightarrow{k_1}B\xrightarrow{k_2}C$

- Initially $[A]_0$ only: $[A]+[B]+[C]=[A]_0$. Rate equations: $d[A]/dt=-k_1[A]$, $d[B]/dt=k_1[A]-k_2[B]$, $d[C]/dt=k_2[B]$.
- For $k_1\ne k_2$ (integrating factors):
  $$[A]=[A]_0e^{-k_1t},\quad
  [B]=[A]_0\frac{k_1}{k_2-k_1}(e^{-k_1t}-e^{-k_2t}),\quad
  [C]=[A]_0-[A]-[B].$$
  If $k_1=k_2=k$, $[B]=[A]_0kt e^{-kt}$. $B$ rises then falls; $C$ changes curvature at $d[B]/dt=0$.
- Intermediate maximum: inflow = outflow ($k_1[A]=k_2[B]$):
  $$t_{max}=\frac{\ln(k_2/k_1)}{k_2-k_1},\qquad
  [B]_{max}=[A]_0\left(\frac{k_1}{k_2}\right)^{k_2/(k_2-k_1)}.$$
- **Example:** $k_1=0.20\ \mathrm{min^{-1}}$, $k_2=0.10\ \mathrm{min^{-1}}$: $t_{max}=6.93$ min and $[B]_{max}=0.50[A]_0$. Slower second step → intermediate accumulation.
- **Equal-rate limit:** if $k_1=k_2=k=0.20\ \mathrm{min^{-1}}$, then $[B]=[A]_0kt e^{-kt}$, $t_{max}=1/k=5.00$ min, and $[B]_{max}=[A]_0/e=0.368[A]_0$. Finite limit of unequal-rate formula.
- **Limits:**
  - $k_1\ll k_2$: $B$ remains low; SSA often valid; slow first step limits supply.
  - $k_1\gg k_2$: $B$ builds quickly; slower consumption controls product formation.

### Competitive/parallel $A\xrightarrow{k_1}B,\quad A\xrightarrow{k_2}C$

- $d[A]/dt=-(k_1+k_2)[A]$, so $[A]=[A]_0e^{-(k_1+k_2)t}$. Products:
  $$[B]=[A]_0\frac{k_1}{k_1+k_2}(1-e^{-(k_1+k_2)t}),\quad
  [C]=[A]_0\frac{k_2}{k_1+k_2}(1-e^{-(k_1+k_2)t}).$$
- Constant branching ratio: $[B]/[C]=k_1/k_2$; product fractions: $\Phi_B=k_1/(k_1+k_2)$, $\Phi_C=k_2/(k_1+k_2)$. Different activation energies → temperature-dependent selectivity.
- **Example:** $k_1=3.0\times10^{-3}$, $k_2=1.0\times10^{-3}\ \mathrm{s^{-1}}$. Overall $t_{1/2}=\ln2/0.004=173$ s; $B:C=3:1$, so 75% of converted A is B.

![Consecutive and parallel first-order reaction profiles](images/07_kinetic_profiles.svg)

## 3. Kinetic versus thermodynamic control

- **Kinetic control:**
  - Irreversible products, or cooling/removal before interconversion.
  - Product ratio reflects rate constants/activation barriers.
  - Smaller $\Delta G^\ddagger$ → faster product.
- **Thermodynamic control:** reversible paths reach equilibrium. The product with lower final Gibbs energy $G$ predominates; equilibrium constants determine the ratio.
- Example: HBr + 1,3-butadiene → 1,2- and 1,4-addition products.
  - 1,2 product: often kinetic at low temperature.
  - More substituted 1,4 product: often favored after warm, reversible equilibration.
  - Solvent and conditions matter.
- Test temperature/time or quench: ratio moving toward stable product signals equilibration. High temperature alone does not guarantee thermodynamic control.

## 4. Radical-chain reactions

### Chain steps

- **Chain steps:**
  - **Initiation:** radicals form.
  - **Propagation:** one chain carrier is consumed and another regenerated while product forms.
  - **Branching:** increases carriers; **termination:** removes carriers; **inhibition:** scavenges carriers or reverses a productive step.
- Chain length $\nu$ = mean propagation cycles / initiation event.
- Quantum yield $\Phi$ = molecules transformed / photon absorbed; long chain can give $\Phi\gg1$.
  - State whether counting product molecules or cycles.

### Thermal $H_2+Br_2\to2HBr$: Bodenstein–Lind mechanism

1. Initiation: $Br_2\xrightarrow{k_i}2Br\cdot$.
2. Propagation: $Br\cdot+H_2\xrightarrow{k_2}HBr+H\cdot$; $H\cdot+Br_2\xrightarrow{k_3}HBr+Br\cdot$.
3. Inhibition: $H\cdot+HBr\xrightarrow{k_4}H_2+Br\cdot$; consumes product; competes with second propagation step.
4. Termination: $2Br\cdot\xrightarrow{k_t}Br_2$ (often wall/third-body assisted).
- SSA for H atoms: $[H\cdot]=k_2[Br\cdot][H_2]/(k_3[Br_2]+k_4[HBr])$. With $[Br\cdot]\propto[Br_2]^{1/2}$ under bimolecular termination, the familiar rate form is
  $$r_{HBr}\propto\frac{[H_2][Br_2]^{1/2}}{1+K[HBr]/[Br_2]},\qquad K=k_4/k_3.$$
  Ignore denominator only for small product inhibition. Bromine half-order and HBr inhibition → mechanistic clues.

### Photochemical $H_2+Cl_2\to2HCl$

- Initiation: $Cl_2+h\nu\to2Cl\cdot$. Propagation cycle: $Cl\cdot+H_2\to HCl+H\cdot$; $H\cdot+Cl_2\to HCl+Cl\cdot$. Radical recombination/wall loss terminates chains.
- One photon → many propagation cycles, $\Phi\gg1$. Bimolecular termination: radical concentration commonly $\propto I_{abs}^{1/2}$; other termination changes intensity exponent.
- **Example:** $I_{abs}=1.0\times10^{-6}\ \mathrm{mol\ photons\ s^{-1}}$; HCl formation $=2.0\times10^{-3}\ \mathrm{mol\ s^{-1}}$.
  - $\Phi=2000$ HCl molecules per photon.
  - Two HCl per propagation cycle → chain length ≈ $1000$ cycles/photon.

## 5. Rice–Herzfeld mechanisms

- **Fractional orders:** radical concentration set by initiation/termination balance.
  - Derive fractional orders from intermediate balances, not overall equation.

### Ethane dissociation $C_2H_6\to C_2H_4+H_2$

1. Initiation: $C_2H_6\xrightarrow{k_1}2CH_3\cdot$.
2. Chain transfer: $CH_3\cdot+C_2H_6\xrightarrow{k_2}CH_4+C_2H_5\cdot$ (minor methane).
3. Propagation: $C_2H_5\cdot\xrightarrow{k_3}C_2H_4+H\cdot$; $H\cdot+C_2H_6\xrightarrow{k_4}H_2+C_2H_5\cdot$.
4. Cross-termination: $H\cdot+C_2H_5\cdot\xrightarrow{k_5}C_2H_6$.
- Methyl-radical SSA: $k_2CH_3\cdot\approx2k_1[C_2H_6]$. H + ethyl SSA balances: $k_1[C_2H_6]=k_5H\cdot$. Long-chain limit: $[H\cdot]\approx k_3[C_2H_5\cdot]/(k_4[C_2H_6])$.
- Combining:
  $$[C_2H_5\cdot]\approx\left(\frac{k_1k_4}{k_3k_5}\right)^{1/2}[C_2H_6],\qquad
  r_{C_2H_4}=k_3[C_2H_5\cdot]\propto[C_2H_6]^1.$$
  - Alternative termination: $2C_2H_5\cdot\to C_4H_{10}$.
  - Square-root radical pool → half-order ethane dependence in low-pressure limit.

### Acetaldehyde pyrolysis $CH_3CHO\to CH_4+CO$

1. Initiation: $CH_3CHO\xrightarrow{k_1}CH_3\cdot+CHO\cdot$.
2. Propagation: $CH_3\cdot+CH_3CHO\xrightarrow{k_2}CH_4+CH_3CO\cdot$; $CH_3CO\cdot\xrightarrow{k_3}CH_3\cdot+CO$.
3. Standard termination: $2CH_3\cdot\xrightarrow{k_4}C_2H_6$.
- Acetyl-radical SSA: $[CH_3CO\cdot]=k_2CH_3\cdot/k_3$. Methyl + acetyl SSA balances: $k_1[CH_3CHO]=2k_4[CH_3\cdot]^2$, so $[CH_3\cdot]=(k_1/(2k_4))^{1/2}[CH_3CHO]^{1/2}$.
- Propagation cycle: methane (step 2) and CO (step 3) formation rates equal:
  $$r_{CH_4}=k_2CH_3\cdot
  =k_2\left(\frac{k_1}{2k_4}\right)^{1/2}[CH_3CHO]^{3/2};\qquad
  r_{CO}=k_3[CH_3CO\cdot]=r_{CH_4}.$$
- **Alternate $\mu\mu$ termination, giving half order:**
  - Acetyl termination $2CH_3CO\cdot\xrightarrow{k_t}(CH_3CO)_2$: acetyl balance
    $$k_2CH_3\cdot-k_3[CH_3CO\cdot]-2k_t[CH_3CO\cdot]^2=0.$$
  - Add methyl-radical balance; propagation terms cancel: $k_1[CH_3CHO]=2k_t[CH_3CO\cdot]^2$.
  - Thus $[CH_3CO\cdot]=(k_1/(2k_t))^{1/2}[CH_3CHO]^{1/2}$.
  - **CO formation:** $r_{CO}=k_3[CH_3CO\cdot]\propto[CH_3CHO]^{1/2}$.
  - Cross-termination or alternate initiation can yield first order; state product rate and dominant termination.

### Chain-kinetic assumptions and rate fingerprints

| System / product measured | Key steady-state / termination assumption | Predicted cue | What changes the result |
|---|---|---|---|
| $H_2+Br_2\to2HBr$ | H-atom SSA; $Br\cdot$ loss is bimolecular | $r_{HBr}\propto[H_2][Br_2]^{1/2}/(1+K[HBr]/[Br_2])$ | Product HBr inhibits; wall loss changes radical scaling |
| Photochemical $H_2+Cl_2\to2HCl$ | Radical recombination; absorbed photons initiate chains | Large quantum yield; often radical pool $\propto I_{abs}^{1/2}$ | Different termination changes intensity exponent; state product-per-photon convention |
| Ethane $\to C_2H_4$ (Rice–Herzfeld) | Long chain with H/ethyl cross-termination | $r_{C_2H_4}\propto[C_2H_6]^1$ | Ethyl self-termination can give half-order in the stated low-pressure limit |
| Acetaldehyde $\to CH_4+CO$ | Methyl-radical recombination termination | Both propagation products have $3/2$ order | Acetyl self-termination gives $1/2$ order for CO; report the product-specific rate |

- Fractional orders: mechanistic limits, not universal laws; state SSA and dominant termination.

## 6. Rates, equilibrium, microscopic reversibility and activation

- Elementary $A\underset{k_r}{\stackrel{k_f}{\rightleftharpoons}}B$: equilibrium $k_f[A]_{eq}=k_r[B]_{eq}$, so $K_c=k_f/k_r$.
  - Thermodynamic $K$: dimensionless, standard-state based.
  - Catalyst lowers forward/reverse barriers → rates change; $K$ unchanged.
- **Microscopic reversibility/detailed balance:**
  - At equilibrium, each elementary pathway is balanced by its reverse through the same transition-state path.
  - In a multistep mechanism, elementary $k_f/k_r$ ratios combine consistently to give the overall $K$.
  - At equilibrium there is no sustained cyclic net flux.
- **Arrhenius equation:** $k=Ae^{-E_a/RT}$. $\ln k$ vs $1/T$: slope $=-E_a/R$. Two temperatures:
  $$E_a=\frac{R\ln(k_2/k_1)}{1/T_1-1/T_2}.$$
  $T$: K; $E_a$: J mol$^{-1}$ (÷1000 for kJ mol$^{-1}$).
- **Activated-complex/transition-state theory:** reactants equilibrate with saddle-point $X^\ddagger$ → products, transmission coefficient $\kappa$:
  $$k=\kappa\frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}
   =\kappa\frac{k_BT}{h}e^{\Delta S^\ddagger/R}e^{-\Delta H^\ddagger/RT}.$$
  - $k_BT/h$: s$^{-1}$; observed $k$ units also depend on molecularity/standard concentration.
  - Eyring plot $\ln(k/T)$ vs $1/T$:
    - Slope $-\Delta H^\ddagger/R$.
    - Intercept $\ln(\kappa k_B/h)+\Delta S^\ddagger/R$.
  - Activated complex ≠ isolable intermediate.
- **Example:** $k_1=1.0\times10^{-3}$ and $k_2=4.0\times10^{-3}\ \mathrm{s^{-1}}$ at 300 and 320 K gives $E_a\approx55.3\ \mathrm{kJ\ mol^{-1}}$.

![Energy profiles for kinetic and thermodynamic control](images/07_control_profiles.svg)

## Additional concepts and applications

### Rate, order, molecularity and units


- Experimental rate law: $r=k[A]^m[B]^n$.
- Overall order $=m+n$; need not match stoichiometric coefficients.
- **Molecularity:** reactant particles in one elementary step; whole number, not assigned to overall multistep reaction.
- Rate-constant units depend on overall order:
  - Order 0: mol L⁻¹ s⁻¹.
  - Order 1: s⁻¹.
  - Order 2: L mol⁻¹ s⁻¹.
- Average rate over interval ≠ instantaneous rate (concentration–time tangent).
- Compare initial rates → concentration exponents.

**Initial-rates example.** Measured rates for $A+B\to P$:

| Run | $[A]_0$ (M) | $[B]_0$ (M) | $r_0$ (M s$^{-1}$) |
|---|---:|---:|---:|
| 1 | 0.10 | 0.10 | $2.0\times10^{-4}$ |
| 2 | 0.20 | 0.10 | $8.0\times10^{-4}$ |
| 3 | 0.20 | 0.20 | $1.6\times10^{-3}$ |

- Runs 1→2: doubling $[A]$ at fixed $[B]$ makes rate $4\times$; order in $A=2$.
- Runs 2→3: doubling $[B]$ at fixed $[A]$ makes rate $2\times$; order in $B=1$.
- $r=k[A]^2[B]$; $k=(2.0\times10^{-4})/(0.10^2\times0.10)=0.20$ M$^{-2}$ s$^{-1}$ (overall order 3).

### Integrated laws and half-lives

| Order for a single reactant $A\to P$ | Integrated law | Half-life | Diagnostic plot |
|---|---|---|---|
| Zero | $[A]_t=[A]_0-kt$ | $t_{1/2}=[A]_0/(2k)$ | $[A]$ vs $t$; slope $-k$ |
| First | $\ln([A]_0/[A]_t)=kt$ | $t_{1/2}=\ln2/k$ | $\ln[A]$ vs $t$; slope $-k$ |
| Second, $2A\to P$ convention $-d[A]/dt=k[A]^2$ | $1/[A]_t-1/[A]_0=kt$ | $t_{1/2}=1/(k[A]_0)$ | $1/[A]$ vs $t$; slope $k$ |

- Check the second-order convention. If disappearance is written $-d[A]/dt=2k[A]^2$, the factor of 2 changes the integrated equation. Use the rate-law definition given in the question.
- **First-order example.** 75% reacted in 20 min means 25% remains, so $\ln(4)=kt$, $k=0.0693\;\mathrm{min^{-1}}$, $t_{1/2}=10.0$ min.
- Unequal initial $A,B$: do not use simple $1/[A]$ form; integrate actual rate law or use initial-rate/graphical methods.

### Arrhenius, collision theory and factors

- $\log_{10}k$ vs $1/T$: slope $-E_a/(2.303R)$.
- **Temperature example.** $E_a=50.0\;\mathrm{kJ\,mol^{-1}}$, $T_1=300$ K, $T_2=310$ K:
  $k_2/k_1=\exp[(50000/8.314)(1/300-1/310)]\approx1.91$.
- **Collision theory:** rate depends on collision frequency, fraction with energy $\ge E_a$, orientation factor.
- Activation energy alone omits orientation/solvent effects.
- **Rate-affecting conditions:**
  - Concentration/pressure: more particles per volume → more encounters.
  - Temperature: larger high-energy fraction.
  - Catalyst → alternative pathway, lower barrier.
  - More surface area speeds heterogeneous reaction (reactants in different phases).
  - Solvent/pH/light may alter mechanism/speciation.
- Equilibrium constant $K$: equilibrium ratio; rate constant $k$: approach rate.


### Advanced kinetics and catalysis

- **Diffusion control:** $k_D=4\pi R(D_A+D_B)N_A$ in $\mathrm{m^3\,mol^{-1}\,s^{-1}}$ for a spherical encounter radius $R$ and fully reactive encounters in dilute solution.
- Higher viscosity usually slows diffusion → lower limiting rate.
- **Lindemann–Hinshelwood mechanism:** $A+M\rightleftharpoons A^*+M$, followed by $A^*\to P$.
- Steady state: $v=k_1k_2[A][M]/(k_{-1}[M]+k_2)$.
  - Low pressure: $v\propto[A][M]$.
  - High pressure: $v\propto[A]$.
- **Surface pathways:** Langmuir–Hinshelwood: two adsorbed reactants ($v\propto\theta_A\theta_B$ for an elementary surface step).
- Eley–Rideal: one gas-phase and one adsorbed reactant ($v\propto p_A\theta_B$).
- **Fast reactions:** stopped-flow mixes reagents rapidly → measures signal after flow stops.
- Flash photolysis: short light pulse creates transient species → measure decay.
