# Unit 1(c)(xiii): Statistical Thermodynamics

> Notation: $k_B$ is Boltzmann's constant, $R=N_Ak_B$, $\beta=(k_BT)^{-1}$; $q$ is a one-molecule partition function and $Q$ the system partition function.

## 1. Probability, Phase Space, Microstates, and Ensembles

- **Statistical thermodynamics:** links molecular energy levels and degeneracies to measurable $U,S,A,G,P,C_V$.
- For an isolated system with fixed $N,V,E$, treat every accessible microstate as equally likely before using other information (*a priori*).
- **Microstate:** a specific particle/state assignment.
- **Macrostate:** occupation numbers $n_i$ of energy levels $\epsilon_i$ with degeneracy $g_i$.
  - Constraints: $\sum_i n_i=N$ and $\sum_i n_i\epsilon_i=E$.
- **Thermodynamic probability** $W$ or $\Omega$: the number of microstates belonging to a macrostate.
  - It can exceed one, unlike an ordinary probability.
  - Probability of macrostate $k$: $P_k=W_k/\sum_jW_j$.
- **Degeneracy** $g_i$ counts distinct states at the same energy.
  - Example: 4 distinguishable particles occupy non-degenerate levels $0,\epsilon,2\epsilon,...$ with total energy $3\epsilon$.
  - Macrostate $(n_0,n_1,n_2,n_3)=(3,0,0,1)$ has 4 assignments.
  - Macrostate $(2,1,1,0)$ has $4!/(2!1!1!)=12$ assignments and is more probable because its multiplicity is larger.
- **Small multiplicity maximization:** four distinguishable particles occupy non-degenerate levels $0,\epsilon,2\epsilon$ with total energy $4\epsilon$.
  - Allowed occupancies and multiplicities: $(0,4,0)$, $W=4!/4!=1$; $(1,2,1)$, $W=4!/(1!2!1!)=12$; $(2,0,2)$, $W=4!/(2!0!2!)=6$.
  - $(1,2,1)$ is most probable, with probability $12/(1+12+6)=12/19$ when all 19 microstates are equally likely.
- If those particles are indistinguishable and each level is nondegenerate, each fixed occupancy pattern is one microstate; BE/FD multiplicities become nontrivial when a level has $g_i>1$ states.
- **Phase spaces:**
  - $\mu$-space: one particle's six coordinates $(x,y,z,p_x,p_y,p_z)$.
  - $\Gamma$-space: one point for the whole N-particle system in 6N dimensions.
  - Semiclassical state counting uses cells of volume $h^3$ per particle, or $h^{3N}$ for the system.
- An **assembly** is a set of $N$ weakly interacting particles or molecules whose distribution we count.
- An **ensemble** is a model collection of many identical copies of a system. We use it to calculate average properties.
- The **ergodic hypothesis** says that, for an ergodic system, a long-time average equals the average over the ensemble.

| Ensemble | Fixed variables / contact | Partition/counting function | Thermodynamic bridge |
|---|---|---|---|
| Microcanonical | $N,V,E$, isolated | $\Omega(N,V,E)$ | $S=k_B\ln\Omega$ |
| Canonical | $N,V,T$, heat bath | $Q=\sum_j e^{-\beta E_j}$ | $A=-k_BT\ln Q$ |
| Grand canonical | $\mu,V,T$, exchanges particles and heat | $\Xi=\sum_{N,j}e^{-\beta(E_j-\mu N)}$ | $-PV=-k_BT\ln\Xi$ |

## 2. Stirling Approximation and Lagrange Multipliers

- Stirling: $\ln N!=\sum_{r=1}^N\ln r\approx\int_1^N\ln x\,dx=N\ln N-N+1\approx N\ln N-N$; refined $N!\approx\sqrt{2\pi N}(N/e)^N$. For large N, $d\ln N!\approx\ln N\,dN$.
- To maximize $\ln W$ with fixed N and E, impose constraints through multipliers $\alpha,\beta$:
  $$\delta\left[\ln W-\alpha\sum_i n_i-\beta\sum_i n_i\epsilon_i\right]=0.$$
- Thus $\partial\ln W/\partial n_i=\alpha+\beta\epsilon_i$; normalization enforces particle count. From $S=k_B\ln W$ and $\partial S/\partial E=1/T$, $\beta=1/(k_BT)$; in quantum distributions $\alpha=-\beta\mu$.

## 3. Thermodynamic Probability W: MB, BE, FD

- **Maxwell–Boltzmann (MB):** distinguishable classical particles, unrestricted occupancy. Choose which particles go into levels and which degenerate state each occupies:
  $$W_{MB}=N!\prod_i\frac{g_i^{n_i}}{n_i!};\qquad W_{MB,corr}=\prod_i\frac{g_i^{n_i}}{n_i!}$$
  The $1/N!$ correction is required for indistinguishable ideal-gas molecules (Gibbs paradox/extensivity).
- **Bose–Einstein (BE):** indistinguishable integer-spin bosons; symmetric wavefunction, unrestricted occupancy. Stars-and-bars gives
  $$W_{BE}=\prod_i\frac{(n_i+g_i-1)!}{n_i!(g_i-1)!}.$$
- **Fermi–Dirac (FD):** indistinguishable half-integer-spin fermions; antisymmetric wavefunction and Pauli exclusion, $n_i\le g_i$:
  $$W_{FD}=\prod_i\frac{g_i!}{n_i!(g_i-n_i)!}.$$
- Most probable mean occupancy per state, from Stirling + constrained maximization:

  - MB: $\ln W$ varies as $\sum_i\ln(g_i/n_i)\,\delta n_i$; setting $\ln(g_i/n_i)=\alpha+\beta\epsilon_i$ gives $n_i/g_i=e^{-\alpha-\beta\epsilon_i}$. Summing over levels yields $e^{-\alpha}=N/q$, so $n_i/N=g_ie^{-\beta\epsilon_i}/q$.
  - BE: Stirling gives $\partial\ln W/\partial n_i\simeq\ln[(n_i+g_i)/n_i]$; equate to $\alpha+\beta\epsilon_i$ and solve for $n_i/g_i=1/(e^{\alpha+\beta\epsilon_i}-1)$.
  - FD: $\partial\ln W/\partial n_i\simeq\ln[(g_i-n_i)/n_i]$; equate to $\alpha+\beta\epsilon_i$ and solve for $n_i/g_i=1/(e^{\alpha+\beta\epsilon_i}+1)$.

| Statistics | Occupancy $\bar n_i=n_i/g_i$ | Limiting behavior |
|---|---|---|
| MB | $e^{-\alpha-\beta\epsilon_i}=e^{\beta\mu}e^{-\beta\epsilon_i}$ | dilute/high T classical limit |
| BE | $[e^{\alpha+\beta\epsilon_i}-1]^{-1}=[e^{\beta(\epsilon_i-\mu)}-1]^{-1}$ | bosons can macroscopically occupy lowest level; photons have $\mu=0$ |
| FD | $[e^{\alpha+\beta\epsilon_i}+1]^{-1}=[e^{\beta(\epsilon_i-\mu)}+1]^{-1}$ | at 0 K, states below $\epsilon_F$ filled and above empty |

- For $g_i\gg n_i$ (equivalently $n\Lambda^3\ll1$, $\Lambda=h/\sqrt{2\pi mk_BT}$), both BE/FD denominators reduce to $e^{\beta(\epsilon_i-\mu)}$; both approach MB.
- Classical ideal-gas speed distribution: $f(v)=4\pi(m/2\pi k_BT)^{3/2}v^2e^{-mv^2/(2k_BT)}$. $v_{mp}=\sqrt{2k_BT/m}$; $\bar v=\sqrt{8k_BT/(\pi m)}$; $v_{rms}=\sqrt{3k_BT/m}$.

## 4. Molecular/System Partition Functions and Thermodynamic Functions

- **Molecular partition function:** $q=\sum_i g_i e^{-\beta\epsilon_i}=\sum_{states}e^{-\beta\epsilon}$, a dimensionless state sum.
  - If ground energy is zero, $q\to g_0$ as $T\to0$.
  - A constant shift $\epsilon_i\mapsto\epsilon_i+C$ multiplies $q$ by $e^{-\beta C}$; populations stay unchanged.
- Independent distinguishable particles: $Q=q^N$. Indistinguishable ideal gas: $Q=q^N/N!$.
- **Boltzmann entropy:** independent systems multiply weights ($W_{AB}=W_AW_B$) while entropies add, requiring $S=k_B\ln W$.
  - Invert to find the multiplicity of the macrostate: $W=\exp(S/k_B)$. Example: $S=k_B\ln 6$ gives six compatible microstates.
  - Perfect unique ground state: $S(0)=0$.
  - Residual disorder: $S_0=k_B\ln W_0$ (e.g. orientational disorder in CO).
- For canonical system, with derivatives at stated fixed variables:
  $$U=-\left(\frac{\partial\ln Q}{\partial\beta}\right)_{N,V}=k_BT^2\left(\frac{\partial\ln Q}{\partial T}\right)_{N,V};\quad C_V=\left(\frac{\partial U}{\partial T}\right)_{N,V}=\frac{\langle(\Delta E)^2\rangle}{k_BT^2}.$$
  $$A=-k_BT\ln Q;\quad S=k_B(\ln Q+\beta U);\quad P=k_BT\left(\frac{\partial\ln Q}{\partial V}\right)_{N,T};\quad H=U+PV;\quad G=A+PV;\quad\mu=\left(\frac{\partial A}{\partial N}\right)_{T,V}.$$
- For an ideal gas, $Q=q^N/N!$.
  - Stirling yields $A\approx-Nk_BT\ln(qe/N)$ and $\mu\approx-k_BT\ln(q/N)$.
  - Statistical equilibrium constants use molecular partition functions and standard-state factors; include ground-state energy factor $e^{-\Delta E_0/RT}$.

## 5. Ideal-Gas Partition-Function Factorization

- Under Born–Oppenheimer / rigid-rotor harmonic-oscillator approximations, $\epsilon=\epsilon_{trans}+\epsilon_{rot}+\epsilon_{vib}+\epsilon_{elec}+\epsilon_{nuc}$, so
  $$q=q_{trans}q_{rot}q_{vib}q_{elec}q_{nuc}.$$
- Independent contributions multiply in $q$; their $U,C_V,S$ contributions add.
  - For a molecule with $N$ atoms, vibrations are $3N-6$ (nonlinear) or $3N-5$ (linear).
  - Electronic excited states are often frozen out at ordinary $T$, but ground degeneracy matters.
  - Nuclear-spin factor: $q_{nuc}=\sum_I g_Ie^{-E_I/k_BT}$; it often reduces to a spin degeneracy when nuclear levels are unresolved.

### 5.1 Translation

- 3D box levels: $\epsilon_{n_xn_yn_z}=\frac{h^2}{8m}(n_x^2/a^2+n_y^2/b^2+n_z^2/c^2)$; for a macroscopic container, sum → integral:
  $$q_{trans}=V\left(\frac{2\pi m k_BT}{h^2}\right)^{3/2}=V/\Lambda^3.$$
- $U_{trans}=\tfrac32Nk_BT$, $C_{V,trans}=\tfrac32Nk_B$, $C_{P,trans}=\tfrac52Nk_B$, $PV=Nk_BT$.
- Sackur–Tetrode, molar form: $S_{m,trans}=R[\ln((2\pi m k_BT)^{3/2}V_m/(h^3N_A))+5/2]$; ideal gas substitution $V_m=k_BT N_A/P$ provides pressure form.

### 5.2 Rotation

- **Linear rigid rotor:**
  - Moment of inertia: $I=\mu r^2$.
  - Energy: $E_J=\hbar^2J(J+1)/(2I)=hcB J(J+1)$; degeneracy $2J+1$.
  - Rotational temperature: $\theta_r=hcB/k_B$.
  - Symmetry number $\sigma=1$ for heteronuclear linear species and 2 for homonuclear linear species.
- High T ($T\gg\theta_r$): $q_{rot}=T/(\sigma\theta_r)$; $U_{rot}=Nk_BT$, $C_V=Nk_B$, $S_m=R[\ln(T/(\sigma\theta_r))+1]$. Low T: keep discrete terms $1+3e^{-2\theta_r/T}+5e^{-6\theta_r/T}+...$.
- Nonlinear rotor (principal moments $I_A,I_B,I_C$; spherical/symmetric/asymmetric tops):
  $$q_{rot}=\frac{\sqrt\pi}{\sigma}\left(\frac{8\pi^2k_BT}{h^2}\right)^{3/2}(I_AI_BI_C)^{1/2};\quad U_{rot}=\tfrac32Nk_BT,\; C_V=\tfrac32Nk_B.$$
- **Ortho/para H$_2$:** proton spin $I=1/2$ is fermionic.
  - Para: antisymmetric singlet, $g=1$, with even $J$.
  - Ortho: symmetric triplet, $g=3$, with odd $J$.
  - $N_o/N_p=3\sum_{odd}(2J+1)e^{-\theta_rJ(J+1)/T}/\sum_{even}(2J+1)e^{-\theta_rJ(J+1)/T}$.
  - High $T$: 3:1; low $T$: para dominates.
  - Spin conversion can be slow, so “normal” H$_2$ may retain a quenched 3:1 mixture.

### 5.3 Vibration, electronic and nuclear terms; molecule classes

- **Harmonic vibration:**
  - Levels: $E_v=(v+\tfrac12)h\nu$; $\theta_v=h\nu/k_B=hc\tilde\nu/k_B$.
  - Including ZPE: $q_{vib}=e^{-\theta_v/(2T)}/(1-e^{-\theta_v/T})$; with zero set at $v=0$, omit numerator.
  - Thermal energy excluding ZPE: $U_{vib}=Nk_B\theta_v/(e^{\theta_v/T}-1)$.
  - $C_V/Nk_B=(\theta_v/T)^2e^{\theta_v/T}/(e^{\theta_v/T}-1)^2$.
- **Polyatomic vibration:** $q_{vib}=\prod_s[1-e^{-\theta_s/T}]^{-1}$ (or include each ZPE factor); degeneracies count repeated frequencies.
  - High-$T$ equipartition: $k_BT$ energy per vibrational mode (½ kinetic + ½ potential), $C_V=k_B$ per mode.
  - At low $T$, vibration freezes out.
- $q_{elec}=\sum_j g_j e^{-E_j/k_BT}$; when only the ground electronic level is populated, $q_{elec}\simeq g_0$.
  - $q_{nuc}$ similarly sums nuclear spin states.
  - Treat ortho/para restrictions explicitly when exchange symmetry couples nuclear spin to rotation.

| Ideal gas model | Rotations | Vibrations | High-T classical $C_V$ (ignoring electronic/nuclear excitation) |
|---|---:|---:|---:|
| Monatomic | none | none | $3R/2$; $C_P=5R/2$ |
| Linear diatomic | 2 active | 1 stretch | $5R/2$ if vibration frozen; $7R/2$ if vibrational mode fully excited |
| Linear polyatomic | 2 | $3N-5$ | $5R/2+(3N-5)R$ when all modes excited |
| Nonlinear polyatomic | 3 | $3N-6$ | $3R+(3N-6)R$ when all modes excited |

## 6. Worked Checks

1. **N$_2$ rotational q at 300 K:** use $\theta_r\approx2.9$ K, $\sigma=2$: $q_{rot}\approx300/(2\times2.9)=51.7$ (many J levels occupied).
2. **N$_2$ vibration:**
   - $\tilde\nu\approx2,330$ cm$^{-1}$ gives $\theta_v=(hc/k_B)\tilde\nu\approx1.4388\times2,330=3,352$ K.
   - At 300 K, $x=\theta_v/T=11.17$.
   - $C_{V,vib}/R=x^2e^x/(e^x-1)^2\approx0.0017$; vibration is nearly frozen.
3. **Occupancy comparison:** at $x=(\epsilon-\mu)/kT=3$, MB $=e^{-3}=0.0498$, BE $=1/(e^3-1)=0.0524$, FD $=1/(e^3+1)=0.0474$: dilute tail is classical.

![Occupancy curves and partition-function factorization](images/13_statistics_partition.svg)

## Syllabus coverage check

- [x] Probability, phase space, micro/macrostate, degeneracy, assembly, ensembles, ergodic hypothesis and a multiplicity-maximization exercise.
- [x] MB/BE/FD $W$ counts and distributions; Stirling/Lagrange derivation; classical limit and speed distribution.
- [x] $q,Q$, entropy and thermodynamic derivatives; factorization and $q_{trans},q_{rot},q_{vib},q_{elec},q_{nuc}$.
- [x] Translational Sackur–Tetrode, rotor symmetry and ortho/para hydrogen, oscillator ZPE convention, mono/di/polyatomic degrees of freedom and worked checks.

## Sources

- [Outline and source map](../../physical_outline/13_statistical_thermodynamics.md)
- [ePGP Physical II, Statistical Thermodynamics M-01–M-15](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/)
- [LibreTexts, Boltzmann Factor and Partition Functions](../../raw_data/03_physical_chemistry/lt_physical_libretexts/18_17_Boltzmann_Factor_and_Partition_Functions.md)
- [LibreTexts, Partition Functions and Ideal Gases](../../raw_data/03_physical_chemistry/lt_physical_libretexts/19_18_Partition_Functions_and_Ideal_Gases.md)
- [Specialized notes on MB / BE / FD statistics](../../raw_data/03_physical_chemistry/specialized_topics/)

> **Source caveat:**
> - Local sources emphasize counting and partition-function calculations but provide less formal treatment of $\mu$-space/$\Gamma$-space and the ergodic hypothesis.
> - Those definitions are included as concise theory connections; a full dynamical proof is outside this syllabus note.
