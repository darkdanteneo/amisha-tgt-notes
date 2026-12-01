# 07. Kinetics of Complex Reactions

**Exam map:**
- Write elementary rates and intermediate balances.
- Solve reversible, consecutive and parallel limits.
- Distinguish product selection by rate from product stability.
- Derive radical-chain laws using steady state.
- Connect rates to equilibrium, Arrhenius activation energy and activated-complex theory.

## 1. Elementary rates, intermediates and approximations

- **Rate convention:** for $aA+bB\to pP$, $r=-\frac1a\frac{d[A]}{dt}=-\frac1b\frac{d[B]}{dt}=\frac1p\frac{d[P]}{dt}$.
  - An elementary step's orders equal its stoichiometric exponents.
  - An overall rate order is measured or derived from the mechanism.
- A complex reaction is a sequence of elementary steps. Write one differential balance for each intermediate before simplifying. A rate-determining-step shortcut requires a valid prior equilibrium/steady-state assumption.
- **Steady-state approximation (SSA/Bodenstein):**
  - For a low-concentration intermediate after its initial transient, set $d[I]/dt\approx0$.
  - Formation and consumption approximately balance; equilibrium is not assumed.
- **Pre-equilibrium:** $A\rightleftharpoons I\to P$. If $k_{-1}\gg k_2$, $K_1=[I]/[A]=k_1/k_{-1}$ and $r=k_2K_1[A]$. Otherwise SSA gives $[I]\approx k_1[A]/(k_{-1}+k_2)$ and $r=k_1k_2[A]/(k_{-1}+k_2)$.

## 2. Reversible and consecutive first-order reactions

### Opposing reaction $A\underset{k_{-1}}{\stackrel{k_1}{\rightleftharpoons}}B$

- With $A_0+B_0=C_T$, $d[A]/dt=-k_1[A]+k_{-1}[B]$. At equilibrium $K_c=[B]_{eq}/[A]_{eq}=k_1/k_{-1}$.
- Deviation from equilibrium relaxes exponentially:
  $$[A]_t-[A]_{eq}=([A]_0-[A]_{eq})e^{-(k_1+k_{-1})t},\qquad \tau=(k_1+k_{-1})^{-1}.$$
  - The slope of $\ln|[A]_t-[A]_{eq}|$ vs $t$ is $-(k_1+k_{-1})$.
  - Given $K_c$ and slope magnitude $s$:
    - $k_{-1}=s/(1+K_c)$.
    - $k_1=K_cs/(1+K_c)$.
- **Example:** $K_c=3$, observed slope $-0.080\ \mathrm{s^{-1}}$. Then $k_{-1}=0.020\ \mathrm{s^{-1}}$, $k_1=0.060\ \mathrm{s^{-1}}$ and $\tau=12.5$ s.

### Consecutive $A\xrightarrow{k_1}B\xrightarrow{k_2}C$

- Start with $[A]_0$ only: $[A]+[B]+[C]=[A]_0$. Rate equations: $d[A]/dt=-k_1[A]$, $d[B]/dt=k_1[A]-k_2[B]$, $d[C]/dt=k_2[B]$.
- Integrating factors give, for $k_1\ne k_2$:
  $$[A]=[A]_0e^{-k_1t},\quad
  [B]=[A]_0\frac{k_1}{k_2-k_1}(e^{-k_1t}-e^{-k_2t}),\quad
  [C]=[A]_0-[A]-[B].$$
  If $k_1=k_2=k$, $[B]=[A]_0kt e^{-kt}$. $B$ rises then falls; $C$ changes curvature when $d[B]/dt=0$.
- At the intermediate maximum, inflow = outflow ($k_1[A]=k_2[B]$):
  $$t_{max}=\frac{\ln(k_2/k_1)}{k_2-k_1},\qquad
  [B]_{max}=[A]_0\left(\frac{k_1}{k_2}\right)^{k_2/(k_2-k_1)}.$$
- **Example:** $k_1=0.20\ \mathrm{min^{-1}}$, $k_2=0.10\ \mathrm{min^{-1}}$: $t_{max}=6.93$ min and $[B]_{max}=0.50[A]_0$. The slower second step allows intermediate to build up.
- **Equal-rate limit:** if $k_1=k_2=k=0.20\ \mathrm{min^{-1}}$, then $[B]=[A]_0kt e^{-kt}$, $t_{max}=1/k=5.00$ min, and $[B]_{max}=[A]_0/e=0.368[A]_0$. This is the finite limit of the unequal-rate formula.
- **Limits:**
  - $k_1\ll k_2$: $B$ remains low. SSA often works; the slow first step limits supply.
  - $k_1\gg k_2$: $B$ fills quickly. Slower consumption then controls product formation.

### Competitive/parallel $A\xrightarrow{k_1}B,\quad A\xrightarrow{k_2}C$

- $d[A]/dt=-(k_1+k_2)[A]$, so $[A]=[A]_0e^{-(k_1+k_2)t}$. Products:
  $$[B]=[A]_0\frac{k_1}{k_1+k_2}(1-e^{-(k_1+k_2)t}),\quad
  [C]=[A]_0\frac{k_2}{k_1+k_2}(1-e^{-(k_1+k_2)t}).$$
- Branching ratio is constant: $[B]/[C]=k_1/k_2$; product fractions are $\Phi_B=k_1/(k_1+k_2)$, $\Phi_C=k_2/(k_1+k_2)$. Temperature can change selectivity when activation energies differ.
- **Example:** $k_1=3.0\times10^{-3}$, $k_2=1.0\times10^{-3}\ \mathrm{s^{-1}}$. Overall $t_{1/2}=\ln2/0.004=173$ s; $B:C=3:1$, so 75% of converted A is B.

![Consecutive and parallel first-order reaction profiles](images/07_kinetic_profiles.svg)

## 3. Kinetic versus thermodynamic control

- **Kinetic control:**
  - Products form irreversibly, or are cooled/removed before they can change into each other.
  - The product ratio reflects the rate constants and activation barriers.
  - The product with smaller $\Delta G^\ddagger$ forms faster.
- **Thermodynamic control:** reversible pathways reach equilibrium after enough time; the product with lower final $G$ predominates, and ratio follows equilibrium constants.
- Example: HBr addition to 1,3-butadiene can give 1,2- and 1,4-addition products.
  - The 1,2 product is often kinetic at low temperature.
  - The more substituted 1,4 product is often favored after warmer, reversible equilibration.
  - Solvent and conditions matter.
- Test the regime by changing temperature/time or quenching: evolving ratio toward the more stable product signals equilibration. High temperature alone does not guarantee thermodynamic control.

## 4. Radical-chain reactions

### Chain steps

- **Chain steps:**
  - **Initiation** makes radicals.
  - **Propagation** consumes one chain carrier and regenerates another while forming product.
  - **Branching** multiplies carriers; **termination** removes carriers; **inhibition** scavenges a carrier or reverses a productive step.
- Chain length $\nu$ is the mean number of propagation cycles per initiation event.
- Quantum yield $\Phi$ is molecules transformed per photon absorbed; it can greatly exceed 1 for a long chain.
  - State whether the counted molecule is product or cycle.

### Thermal $H_2+Br_2\to2HBr$: Bodenstein–Lind mechanism

1. Initiation: $Br_2\xrightarrow{k_i}2Br\cdot$.
2. Propagation: $Br\cdot+H_2\xrightarrow{k_2}HBr+H\cdot$; $H\cdot+Br_2\xrightarrow{k_3}HBr+Br\cdot$.
3. Inhibition: $H\cdot+HBr\xrightarrow{k_4}H_2+Br\cdot$; this consumes product and competes with the second propagation step.
4. Termination: $2Br\cdot\xrightarrow{k_t}Br_2$ (often wall/third-body assisted).
- SSA for H atoms: $[H\cdot]=k_2[Br\cdot][H_2]/(k_3[Br_2]+k_4[HBr])$. With $[Br\cdot]\propto[Br_2]^{1/2}$ under bimolecular termination, the familiar rate form is
  $$r_{HBr}\propto\frac{[H_2][Br_2]^{1/2}}{1+K[HBr]/[Br_2]},\qquad K=k_4/k_3.$$
  Ignore the denominator only when product inhibition is small. Half-order dependence on bromine and inhibition by HBr are clues about the mechanism.

### Photochemical $H_2+Cl_2\to2HCl$

- Initiation: $Cl_2+h\nu\to2Cl\cdot$. Propagation cycle: $Cl\cdot+H_2\to HCl+H\cdot$; $H\cdot+Cl_2\to HCl+Cl\cdot$. Radical recombination/wall loss terminates chains.
- A photon starts many propagation cycles, so $\Phi\gg1$. Under bimolecular termination, radical concentration commonly scales as $I_{abs}^{1/2}$; other termination modes change this intensity exponent.
- **Example:** $I_{abs}=1.0\times10^{-6}\ \mathrm{mol\ photons\ s^{-1}}$; HCl formation $=2.0\times10^{-3}\ \mathrm{mol\ s^{-1}}$.
  - $\Phi=2000$ HCl molecules per photon.
  - With two HCl per propagation cycle, chain length is about $1000$ cycles/photon.

## 5. Rice–Herzfeld mechanisms

- **Fractional orders:** radical concentrations depend on the balance between initiation and radical termination.
  - Work out fractional reaction orders from intermediate balances, not from the balanced overall equation.

### Ethane dissociation $C_2H_6\to C_2H_4+H_2$

1. Initiation: $C_2H_6\xrightarrow{k_1}2CH_3\cdot$.
2. Chain transfer: $CH_3\cdot+C_2H_6\xrightarrow{k_2}CH_4+C_2H_5\cdot$ (minor methane).
3. Propagation: $C_2H_5\cdot\xrightarrow{k_3}C_2H_4+H\cdot$; $H\cdot+C_2H_6\xrightarrow{k_4}H_2+C_2H_5\cdot$.
4. Cross-termination: $H\cdot+C_2H_5\cdot\xrightarrow{k_5}C_2H_6$.
- SSA for methyl radicals gives $k_2[CH_3\cdot][C_2H_6]\approx2k_1[C_2H_6]$. Adding H and ethyl-radical SSA balances gives $k_1[C_2H_6]=k_5[H\cdot][C_2H_5\cdot]$. For a long chain, $[H\cdot]\approx k_3[C_2H_5\cdot]/(k_4[C_2H_6])$.
- Combining:
  $$[C_2H_5\cdot]\approx\left(\frac{k_1k_4}{k_3k_5}\right)^{1/2}[C_2H_6],\qquad
  r_{C_2H_4}=k_3[C_2H_5\cdot]\propto[C_2H_6]^1.$$
  - Alternative termination: $2C_2H_5\cdot\to C_4H_{10}$.
  - A square-root radical pool gives half-order ethane dependence in the low-pressure limit.

### Acetaldehyde pyrolysis $CH_3CHO\to CH_4+CO$

1. Initiation: $CH_3CHO\xrightarrow{k_1}CH_3\cdot+CHO\cdot$.
2. Propagation: $CH_3\cdot+CH_3CHO\xrightarrow{k_2}CH_4+CH_3CO\cdot$; $CH_3CO\cdot\xrightarrow{k_3}CH_3\cdot+CO$.
3. Standard termination: $2CH_3\cdot\xrightarrow{k_4}C_2H_6$.
- SSA for acetyl radical: $[CH_3CO\cdot]=k_2[CH_3\cdot][CH_3CHO]/k_3$. Adding methyl and acetyl SSA balances gives $k_1[CH_3CHO]=2k_4[CH_3\cdot]^2$, so $[CH_3\cdot]=(k_1/(2k_4))^{1/2}[CH_3CHO]^{1/2}$.
- Methane formation rate (step 2) and CO formation rate (step 3) are equal in this propagation cycle:
  $$r_{CH_4}=k_2[CH_3\cdot][CH_3CHO]
  =k_2\left(\frac{k_1}{2k_4}\right)^{1/2}[CH_3CHO]^{3/2};\qquad
  r_{CO}=k_3[CH_3CO\cdot]=r_{CH_4}.$$
- **Alternate $\mu\mu$ termination, giving half order:**
  - If acetyl radicals terminate by $2CH_3CO\cdot\xrightarrow{k_t}(CH_3CO)_2$, acetyl balance is
    $$k_2[CH_3\cdot][CH_3CHO]-k_3[CH_3CO\cdot]-2k_t[CH_3CO\cdot]^2=0.$$
  - Add this to the methyl-radical balance; propagation terms cancel, leaving $k_1[CH_3CHO]=2k_t[CH_3CO\cdot]^2$.
  - Thus $[CH_3CO\cdot]=(k_1/(2k_t))^{1/2}[CH_3CHO]^{1/2}$.
  - **CO formation:** $r_{CO}=k_3[CH_3CO\cdot]\propto[CH_3CHO]^{1/2}$.
  - Cross-termination or alternate initiation regimes can produce first order; always name the product rate and dominant termination assumed.

### Chain-kinetic assumptions and rate fingerprints

| System / product measured | Key steady-state / termination assumption | Predicted cue | What changes the result |
|---|---|---|---|
| $H_2+Br_2\to2HBr$ | H-atom SSA; $Br\cdot$ loss is bimolecular | $r_{HBr}\propto[H_2][Br_2]^{1/2}/(1+K[HBr]/[Br_2])$ | Product HBr inhibits; wall loss changes radical scaling |
| Photochemical $H_2+Cl_2\to2HCl$ | Radical recombination; absorbed photons initiate chains | Large quantum yield; often radical pool $\propto I_{abs}^{1/2}$ | Different termination changes intensity exponent; state product-per-photon convention |
| Ethane $\to C_2H_4$ (Rice–Herzfeld) | Long chain with H/ethyl cross-termination | $r_{C_2H_4}\propto[C_2H_6]^1$ | Ethyl self-termination can give half-order in the stated low-pressure limit |
| Acetaldehyde $\to CH_4+CO$ | Methyl-radical recombination termination | Both propagation products have $3/2$ order | Acetyl self-termination gives $1/2$ order for CO; report the product-specific rate |

- Fractional orders are mechanistic limits, not universal empirical laws; name the SSA and dominant termination before using them.

## 6. Rates, equilibrium, microscopic reversibility and activation

- For elementary $A\underset{k_r}{\stackrel{k_f}{\rightleftharpoons}}B$, equilibrium requires $k_f[A]_{eq}=k_r[B]_{eq}$, so $K_c=k_f/k_r$.
  - Thermodynamic $K$ uses standard states and is dimensionless.
  - A catalyst lowers forward and reverse barriers, changing rates but not $K$.
- **Microscopic reversibility/detailed balance:**
  - At equilibrium each elementary pathway is balanced by its reverse, which follows the same transition-state path in reverse.
  - For a multistep mechanism, elementary $k_f/k_r$ ratios combine consistently to overall $K$.
  - There is no sustained cyclic net flux at equilibrium.
- **Arrhenius equation:** $k=Ae^{-E_a/RT}$. Plot $\ln k$ vs $1/T$; slope $=-E_a/R$. From two temperatures:
  $$E_a=\frac{R\ln(k_2/k_1)}{1/T_1-1/T_2}.$$
  $T$ is in K, $E_a$ in J mol$^{-1}$ (divide by 1000 for kJ mol$^{-1}$).
- **Activated-complex/transition-state theory:** reactants equilibrate with saddle-point configuration $X^\ddagger$, which crosses to products with transmission coefficient $\kappa$:
  $$k=\kappa\frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}
   =\kappa\frac{k_BT}{h}e^{\Delta S^\ddagger/R}e^{-\Delta H^\ddagger/RT}.$$
  - $k_BT/h$ has s$^{-1}$ units; observed $k$ units also depend on molecularity and standard concentration.
  - An Eyring plot of $\ln(k/T)$ vs $1/T$ has:
    - Slope $-\Delta H^\ddagger/R$.
    - Intercept $\ln(\kappa k_B/h)+\Delta S^\ddagger/R$.
  - The activated complex is not an isolable intermediate.
- **Example:** $k_1=1.0\times10^{-3}$ and $k_2=4.0\times10^{-3}\ \mathrm{s^{-1}}$ at 300 and 320 K gives $E_a\approx55.3\ \mathrm{kJ\ mol^{-1}}$.

![Energy profiles for kinetic and thermodynamic control](images/07_control_profiles.svg)

## Syllabus coverage check

- [x] Consecutive and competitive first-order reactions, equations, branching and worked examples.
- [x] Kinetic vs thermodynamic control and a conjugated-addition example.
- [x] Thermal $H_2-Br_2$ and photochemical $H_2-Cl_2$ radical mechanisms, SSA and quantum yield.
- [x] Rice–Herzfeld ethane dissociation; acetaldehyde $3/2$ and explicit $1/2$-order derivations with product rates.
- [x] Rate/equilibrium relation, microscopic reversibility, activation energy and activated-complex theory.

## Local sources

- [Chapter outline/source map](../../physical_outline/07_kinetics_of_complex_reactions.md)
- [LibreTexts: reaction mechanisms](../../raw_data/03_physical_chemistry/lt_physical_libretexts/30_29_Chemical_Kinetics_II-_Reaction_Mechanisms.md)
- [Kinetics chapter: consecutive and parallel reactions](../../raw_data/03_physical_chemistry/github_pchem1/_bookdown-archive/15_Kinetics.Rmd)
- [Chain-reaction mechanisms](../../raw_data/03_physical_chemistry/specialized_topics/Chain_reaction.md)
- [Rice–Herzfeld acetaldehyde/ethane source](../../raw_data/03_physical_chemistry/specialized_topics/Rice_Herzfeld_Mechanism_Acetaldehyde.md)
- [e-PG Pathshala: thermodynamic transition-state theory (PDF)](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/18_M-18._Transition_State_Theory__Thermodynamic_Approach.pdf)
- [Microscopic reversibility](../../raw_data/03_physical_chemistry/specialized_topics/Microscopic_reversibility.md)
