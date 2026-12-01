# Unit 1(c)(xiv): Basic Quantum Chemistry

> - Use $\hbar=h/(2\pi)$; all energies below are nonrelativistic unless stated.
> - A solution specifies the Hamiltonian, boundary conditions, allowed wavefunctions, normalization and quantized energy—not only the final formula.

## 1. Why Quantum Mechanics Is Needed

- Classical theory cannot explain blackbody radiation (the Rayleigh–Jeans formula predicts an unphysical rise at short wavelengths), the photoelectric threshold, or discrete atomic line spectra.
- Planck: $E_n=nh\nu$; photon energy $E=h\nu$. Einstein photoelectric relation: $K_{max}=h\nu-\Phi$; emission requires $\nu\ge\Phi/h$.
- Bohr/Rydberg line spectrum motivated quantization.
  - For a one-electron hydrogen-like species: $\tilde\nu=Z^2R_\infty(1/n_1^2-1/n_2^2)$ for $n_2>n_1$.
  - Neglect reduced-mass and fine-structure corrections; for hydrogen use $R_H$ with $Z=1$.
- Matter wave (de Broglie): $\lambda=h/p$.
- Electron diffraction (Davisson–Germer) confirms wave behavior.
- Quantum mechanics predicts probabilities and allowed observables from wavefunctions.

## 2. Operators, Algebra, Eigenfunctions, and Hermitian Observables

- A linear operator keeps sums and scalar multiples unchanged: $\hat A(c_1f_1+c_2f_2)=c_1\hat Af_1+c_2\hat Af_2$. In an operator product, apply the right-hand operator first. Usually $\hat A\hat B\ne\hat B\hat A$.
- Correspondence operators: $\hat x=x$, $\hat{\mathbf r}=\mathbf r$; $\hat p_x=-i\hbar\partial_x$, $\hat{\mathbf p}=-i\hbar\nabla$; $\hat T=-\hbar^2\nabla^2/(2m)$; $\hat V=V(\mathbf r)$; $\hat H=\hat T+\hat V$.
- **Eigenvalue equation:** $\hat A\psi_n=a_n\psi_n$; measuring $A$ gives eigenvalue $a_n$.
  - A degenerate eigenvalue is shared by more than one independent eigenfunction.
  - Linear combinations of those eigenfunctions are also eigenfunctions.
- Commutator $[A,B]=AB-BA$; $[x,p_x]=i\hbar$, $[r_i,p_j]=i\hbar\delta_{ij}$; $[A,BC]=[A,B]C+B[A,C]$. Noncommuting observables cannot generally be simultaneously sharp.
- Robertson relation $\Delta A\Delta B\ge\tfrac12|\langle[A,B]\rangle|$; hence $\Delta x\Delta p_x\ge\hbar/2$.
- **Example:** $[x,p_x^2]=[x,p_x]p_x+p_x[x,p_x]=2i\hbar p_x$; $[d/dx,x^2]f=2xf$.
- **Hermitian operator:** $\langle\phi|A\psi\rangle=\langle A\phi|\psi\rangle$ under suitable boundary conditions.
  - Position, momentum and Hamiltonian are observables with Hermitian operators.
  - When boundary conditions make boundary terms zero, $d/dx$ is anti-Hermitian.
  - Real eigenvalues: if $A\psi=a\psi$, then $\langle\psi|A\psi\rangle=a\langle\psi|\psi\rangle$; Hermiticity makes this equal $a^*\langle\psi|\psi\rangle$, so $a=a^*$.
  - Orthogonality: for $A\psi_m=a_m\psi_m$, $A\psi_n=a_n\psi_n$, Hermiticity gives $(a_n-a_m)\langle\psi_m|\psi_n\rangle=0$; distinct eigenvalues imply orthogonality. Normalize to $\langle\psi_m|\psi_n\rangle=\delta_{mn}$.

## 3. Postulates and Schrödinger Equations

- **Wavefunction** $\Psi(\mathbf r,t)$ describes a state. It must be single-valued, continuous, finite and square-integrable.
  - **Born rule:** $|\Psi|^2d\tau$ is the probability of finding the particle in volume $d\tau$.
  - Normalize: $\int|\Psi|^2d\tau=1$.
- Every observable has a linear Hermitian operator.
  - A measurement gives one of its eigenvalues and, for an ideal measurement, leaves the system in that eigenstate.
  - Expansion $\Psi=\sum_nc_n\psi_n$ gives probability $|c_n|^2$ for eigenvalue $a_n$.
  - $\langle A\rangle=\int\Psi^*\hat A\Psi d\tau$.
- Time development follows TDSE:
  $$i\hbar\frac{\partial\Psi}{\partial t}=\hat H\Psi=\left[-\frac{\hbar^2}{2m}\nabla^2+V(\mathbf r,t)\right]\Psi.$$
- For time-independent $V$, set $\Psi=\psi(\mathbf r)\phi(t)$.
  - Separation constant $E$ gives TISE $\hat H\psi=E\psi$ and $\phi=e^{-iEt/\hbar}$.
  - A stationary state has time-independent $|\Psi|^2$.
  - Superpositions of unequal $E$ show interference at angular frequency $\Delta E/\hbar$.

## 4. Angular Momentum

- $\mathbf L=\mathbf r\times\mathbf p$; $L_x=-i\hbar(y\partial_z-z\partial_y)$ (cyclic forms for $L_y,L_z$). In spherical coordinates $L_z=-i\hbar\partial_\phi$ and
  $$L^2=-\hbar^2\left[\frac1{\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta)+\frac1{\sin^2\theta}\partial_\phi^2\right].$$
- Algebra: $[L_x,L_y]=i\hbar L_z$ (cyclic); $[L^2,L_i]=0$. So we can specify total $L^2$ and one component (usually $L_z$) at the same time. We cannot specify all three components at once.
- Ladder operators $L_\pm=L_x\pm iL_y$ raise/lower $m$ by one. Their finite chain requires $m=-l,-l+1,...,+l$ and gives $L^2=l(l+1)\hbar^2$, $L_z=m\hbar$; orbital $l$ is nonnegative integer. There are $2l+1$ values of m.

## 5. Complete Analytical Model Solutions

### 5.1 Particle in a 1D infinite box

- Potential: $V=0$ for $0<x<L$, $V=\infty$ outside. Inside, TISE gives $-\hbar^2\psi''/(2m)=E\psi$ or $\psi''+k^2\psi=0$, $k=\sqrt{2mE}/\hbar$.
- General solution $A\sin kx+B\cos kx$. Boundaries $\psi(0)=\psi(L)=0$ force $B=0$ and $kL=n\pi$, $n=1,2,...$.
- Normalize: $1=|A|^2\int_0^L\sin^2(n\pi x/L)dx=|A|^2L/2$, so
  $$\psi_n=\sqrt{2/L}\sin(n\pi x/L),\qquad E_n=\frac{n^2h^2}{8mL^2}.$$
- No $n=0$ state; ground energy is nonzero because boundaries + uncertainty. $\langle x\rangle=L/2$; nodes inside are $n-1$.
- **Example:** electron in $L=1.00$ nm box: $E_1=0.376$ eV; $E_2=4E_1=1.50$ eV; $\Delta E_{1\to2}=1.128$ eV, $\lambda=hc/\Delta E\approx1.10\,\mu$m.
- **Boundary/Hermiticity check:**
  - Hard-wall states obey $\psi(0)=\psi(L)=0$.
  - For $\hat H=-\hbar^2\partial_x^2/(2m)+V$, integration by parts gives
    $$\langle\phi|H\psi\rangle-\langle H\phi|\psi\rangle=-\frac{\hbar^2}{2m}[\phi^*\psi'-(\phi')^*\psi]_0^L=0.$$
  - Thus $H$ is Hermitian on this domain and distinct-energy eigenstates are orthogonal.
  - Each state is normalized by $\int_0^L|\psi|^2dx=1$.

![1D box waves and energy ladder](images/14_box_levels.svg)

### 5.2 Particle in a 3D rectangular box

- $V=0$ for $0<x<L_x,0<y<L_y,0<z<L_z$, infinite at walls. Separation $\psi=X(x)Y(y)Z(z)$ produces three 1D boundary-value problems.
- Normalized product states and energies:
  $$\psi_{n_xn_yn_z}=\sqrt{\frac8{L_xL_yL_z}}\sin\frac{n_x\pi x}{L_x}\sin\frac{n_y\pi y}{L_y}\sin\frac{n_z\pi z}{L_z},$$
  $$E=\frac{h^2}{8m}\left(\frac{n_x^2}{L_x^2}+\frac{n_y^2}{L_y^2}+\frac{n_z^2}{L_z^2}\right),\quad n_x,n_y,n_z=1,2,...$$
- **Cube of side $L$:** $E=E_1(n_x^2+n_y^2+n_z^2)$, where $E_1=h^2/(8mL^2)$.
  - Ground state 111: $3E_1$.
  - States 112, 121 and 211: $6E_1$, threefold degenerate.
  - Degeneracy comes from permutations; accidental coincidences may add more states.
- **Example:** $111\to112$ energy gap $3E_1$; degeneracy of upper level = 3. Unequal side lengths generally remove permutation degeneracy.

### 5.3 Simple harmonic oscillator

- $V(x)=\tfrac12kx^2=\tfrac12\mu\omega^2x^2$, $\omega=\sqrt{k/\mu}$. TISE:
  $$-\frac{\hbar^2}{2\mu}\psi''+\frac12\mu\omega^2x^2\psi=E\psi.$$
- Dimensionless coordinate $\xi=\sqrt{\mu\omega/\hbar}x$ gives $[-\tfrac12d^2/d\xi^2+\tfrac12\xi^2]\psi=(E/\hbar\omega)\psi$.
  - Require finite wavefunction at $|\xi|\to\infty$.
  - Write $\psi=e^{-\xi^2/2}H(\xi)$; polynomial termination yields Hermite polynomials $H_v$ and
  $$E_v=(v+\tfrac12)\hbar\omega,\quad v=0,1,...;\qquad \psi_v=\frac{(\mu\omega/\pi\hbar)^{1/4}}{\sqrt{2^v v!}}H_v(\xi)e^{-\xi^2/2}.$$
- ZPE $E_0=\hbar\omega/2$; spacing is constant $\hbar\omega$. $\psi_v$ has v nodes; dipole-allowed harmonic transition $\Delta v=\pm1$.
- **Example:** mode at 3,000 cm$^{-1}$: molar ZPE $=\tfrac12N_Ahc\tilde\nu=17.94$ kJ mol$^{-1}$ (using $N_Ahc=0.0119627$ kJ mol$^{-1}$ cm).

![Harmonic oscillator potential and levels](images/14_oscillator.svg)

### 5.4 Rigid rotor

- Diatomic bond fixed at $r_0$; reduced mass $\mu=m_1m_2/(m_1+m_2)$, moment $I=\mu r_0^2$. Rotational Hamiltonian $\hat H=\hat L^2/(2I)$.
- Separate the spherical-coordinate angular equation with $Y(\theta,\phi)=\Theta(\theta)\Phi(\phi)$.
  - Periodicity $\Phi(\phi+2\pi)=\Phi(\phi)$ gives $\Phi_m=e^{im\phi}/\sqrt{2\pi}$ and integer $m$.
  - The polar equation is the associated Legendre equation; finite solutions require $J\ge|m|$.
- Normalized eigenfunctions are spherical harmonics $Y_{Jm}$; e.g. $Y_{00}=1/\sqrt{4\pi}$, $Y_{10}=\sqrt{3/(4\pi)}\cos\theta$, $Y_{1,\pm1}=\mp\sqrt{3/(8\pi)}\sin\theta e^{\pm i\phi}$.
- Rotational energy: $E_J=\hbar^2J(J+1)/(2I)=hcB J(J+1)$; $B=h/(8\pi^2Ic)$.
  - Degeneracy is $2J+1$ from $m$ values; $E_{J=0}=0$ (no rotational ZPE).
  - For heteronuclear diatomic electric-dipole transitions, $\Delta J=\pm1$; adjacent absorption lines are spaced $2B$ in cm$^{-1}$.
- **Example CO:** $\mu=12\times16/(12+16)=6.857$ u; with $r_0=1.128$ Å, $I\approx1.45\times10^{-46}$ kg m$^2$, $B\approx1.93$ cm$^{-1}$; 0→1 line $2B\approx3.86$ cm$^{-1}$ ($\nu\approx116$ GHz).

![Rigid-rotor geometry and levels](images/14_rotor.svg)

### 5.5 Hydrogen atom / hydrogen-like ion

- Two-body electron–nucleus motion separates into center-of-mass translation and relative coordinate with $\mu=m_em_N/(m_e+m_N)$. Internal Hamiltonian:
  $$\hat H=-\frac{\hbar^2}{2\mu}\nabla^2-\frac{Ze^2}{4\pi\epsilon_0r}.$$
- In spherical coordinates set $\psi=R_{nl}(r)Y_{lm}(\theta,\phi)$. Angular solution gives $l=0,...,n-1$ and $m=-l,...,+l$. Radial equation:
  $$-\frac{\hbar^2}{2\mu r^2}\frac{d}{dr}\left(r^2\frac{dR}{dr}\right)+\left[\frac{l(l+1)\hbar^2}{2\mu r^2}-\frac{Ze^2}{4\pi\epsilon_0r}\right]R=ER.$$
- Set $u=rR$ to remove the first derivative. The solution must stay finite at $r=0$ and approach zero at infinity. These conditions make the associated-Laguerre series stop after a finite number of terms. Define $a_0=4\pi\epsilon_0\hbar^2/(\mu e^2)$ and $\rho=2Zr/(na_0)$:
  $$R_{nl}=\left(\frac{2Z}{na_0}\right)^{3/2}\sqrt{\frac{(n-l-1)!}{2n(n+l)!}}e^{-\rho/2}\rho^lL_{n-l-1}^{2l+1}(\rho).$$
- Series termination quantizes energy: $E_n=-\mu Z^2e^4/[2(4\pi\epsilon_0)^2\hbar^2n^2]\approx-13.606Z^2/n^2$ eV.
  - In the Coulomb model, $E$ depends only on $n$, giving $n^2$ orbital degeneracy ($2n^2$ including electron spin).
  - Fine structure removes some degeneracy.
- **Radial-shell probability:**
  - Normalize radial functions with $\int_0^\infty |R_{nl}|^2r^2dr=1$.
  - $P_r(r)dr=r^2|R_{nl}|^2dr$ (equivalently $4\pi r^2|\psi_{1s}|^2dr$ for full spherically symmetric $\psi=R_{10}Y_{00}$).
  - For 1s, $R=2(Z/a_0)^{3/2}e^{-Zr/a_0}$.
  - $P_r\propto r^2e^{-2Zr/a_0}$ has maximum $r_{mp}=a_0/Z$, while $\langle r\rangle=3a_0/(2Z)$.
- **Node counts:** radial $n-l-1$; angular $l$; total $n-1$.
  - 3s: 2 radial; 3p: 1 radial + 1 angular.
  - 4d: 1 radial + 2 angular; 5f: 1 radial + 3 angular.
- Orbital shapes: s spherical; p dumbbell with one nodal plane; d five real combinations ($d_{z^2}$, $d_{xy}$, $d_{xz}$, $d_{yz}$, $d_{x^2-y^2}$) with two angular nodes. Real p orbitals are linear combinations of complex $m=\pm1$ functions.
- **Example:** H 1s: $r_{mp}=a_0=0.529$ Å and $\langle r\rangle=3a_0/2=0.794$ Å. For He$^+$ (Z=2), radius halves and energy is four times more negative than H for the same n (reduced-mass correction small).

![Hydrogen radial shells and orbital nodes](images/14_hydrogen_orbitals.svg)

### 5.6 Rectangular-barrier tunnelling

- Barrier $V=V_0$ for $0<x<a$, zero outside; incident energy $E<V_0$. Solve $\psi''+k^2\psi=0$ outside ($k=\sqrt{2mE}/\hbar$) and $\psi''-\kappa^2\psi=0$ inside ($\kappa=\sqrt{2m(V_0-E)}/\hbar$).
- Wavefunctions: I: $Ae^{ikx}+Be^{-ikx}$; II: $Ce^{\kappa x}+De^{-\kappa x}$; III: $Fe^{ikx}$ (no wave incident from right). Match both $\psi$ and $d\psi/dx$ at $x=0,a$:
  - At $x=0$: $A+B=C+D$, $ik(A-B)=\kappa(C-D)$.
  - At $x=a$: $Ce^{\kappa a}+De^{-\kappa a}=Fe^{ika}$, $\kappa(Ce^{\kappa a}-De^{-\kappa a})=ikFe^{ika}$. Elimination gives the transmission probability. Outside the barrier $k$ is the same on both sides, so the flux ratio is $T=|F/A|^2$:
  $$T=\left[1+\frac{V_0^2\sinh^2(\kappa a)}{4E(V_0-E)}\right]^{-1}.$$
- Thick/high barrier ($\kappa a\gg1$): $T\approx[16E(V_0-E)/V_0^2]e^{-2\kappa a}\propto e^{-2\kappa a}$. For a varying barrier, WKB: $T\sim\exp[-2\int_{x_1}^{x_2}\sqrt{2m(V(x)-E)}dx/\hbar]$.
- **Worked 1 Å rectangular barrier:** $E=1.00$ eV, $V_0=3.00$ eV and $a=1.00$ Å.
  - For an electron, $\kappa a=a\sqrt{2m_e(V_0-E)}/\hbar=0.7247$.
  - Exact formula: $T=[1+9\sinh^2(0.7247)/8]^{-1}=0.588$ (about 0.59).
  - The thick-barrier exponential approximation is invalid because $\kappa a<1$.
  - For a proton, $\kappa a=31.05$ and $T\approx(32/9)e^{-62.1}\approx3.8\times10^{-27}$.
  - For a deuteron, $\kappa a\approx43.9$ and $T\approx(32/9)e^{-87.8}\approx2.6\times10^{-38}$.
  - Proton/deuteron estimates use the thick-barrier limit, accurate at these large $\kappa a$.
- At finite rectangular steps with the same mass on each side:
  - Match both $\psi$ and $d\psi/dx$ at $x=0,a$.
  - Matching the wavefunction and its derivative gives a continuous scattering solution. Current conservation gives $T=j_{trans}/j_{inc}=|F/A|^2$, because $k$ is the same in Regions I and III.
  - For bound states, the corresponding boundary term is zero when the stated boundary conditions hold.
- **Applications:**
  - Alpha decay through Coulomb barrier (Geiger–Nuttall trend).
  - STM current $I\propto e^{-2\kappa d}$ gives atomic-scale height contrast.
  - Proton/H transfer can show low-temperature non-Arrhenius rates and large H/D kinetic isotope effects.

![Barrier tunnelling wave and evanescent amplitude](images/14_tunnelling.svg)

## 6. Model Comparison for Exam Recall

| System | Boundary / potential | Quantum labels | Energy hallmark |
|---|---|---|---|
| 1D box | Zero inside, infinite at endpoints | $n=1,2,...$ | $n^2/L^2$, nonzero ground state |
| 3D box | Rectangular infinite walls | $n_x,n_y,n_z$ | Sum of three squared quantum numbers; degeneracy by equal sums |
| Harmonic oscillator | Parabolic $\tfrac12\mu\omega^2x^2$ | $v=0,1,...$ | $(v+1/2)\hbar\omega$, equal gaps, ZPE |
| Rigid rotor | Fixed r, free angular motion | $J,m$ | $J(J+1)$; $(2J+1)$ degeneracy |
| Hydrogenic atom | Coulomb $-Ze^2/(4\pi\epsilon_0r)$ | $n,l,m$ | $-13.606Z^2/n^2$ eV; radial/angular nodes |
| Barrier | Finite rectangular $V_0>E$ | scattering waves | Exponential attenuation $e^{-2\kappa a}$ |

## Syllabus coverage check

- [x] Operators/operator algebra, commutators, Hermitian properties, eigenvalues/eigenfunctions, angular momentum and measurement postulates.
- [x] TDSE/TISE, separation and stationary states; classical failure and wave–particle motivation.
- [x] Analytical setup, boundary/separation steps, normalization, eigenfunctions and energy spectra for 1D/3D boxes, oscillator, rotor and hydrogen atom; hard-wall Hermiticity check included.
- [x] Radial/orbital nodes and probability, rectangular-barrier boundary matching/flux, exact 1 Å electron $T$ and heavy-particle estimates, and tunnelling applications.

## Sources

- [Outline and source map](../../physical_outline/14_basic_quantum_chemistry.md)
- [ePGP Quantum Chemistry modules P02 M-01–M-17](../../raw_data/03_physical_chemistry/epgp/P02_Physical_I_Quantum/)
- [LibreTexts, Schrödinger Equation and Particle in a Box](../../raw_data/03_physical_chemistry/lt_physical_libretexts/04_3_The_Schrödinger_Equation_and_a_Particle_in_a_Box.md)
- [LibreTexts, Postulates and Principles of Quantum Mechanics](../../raw_data/03_physical_chemistry/lt_physical_libretexts/05_4_Postulates_and_Principles_of_Quantum_Mechanics.md)
- [LibreTexts, Harmonic Oscillator and Rigid Rotor](../../raw_data/03_physical_chemistry/lt_physical_libretexts/06_5_The_Harmonic_Oscillator_and_the_Rigid_Rotor.md)
- [LibreTexts, Hydrogen Atom](../../raw_data/03_physical_chemistry/lt_physical_libretexts/07_6_The_Hydrogen_Atom.md)
- [IntroQChem, one-electron atoms and postulates](../../raw_data/03_physical_chemistry/github_IntroQChem/ipynb/)
- [Specialized note, Quantum Tunnelling](../../raw_data/03_physical_chemistry/specialized_topics/Quantum_tunnelling.md)

> **Source caveat:**
> - The local EPGP quantum collection does not have a dedicated rectangular-barrier tunnelling module.
> - The barrier solution above uses standard stationary-state boundary matching and agrees with the local specialized tunnelling summary.
> - Exact chemistry-specific tunnelling rates require a measured/validated barrier profile.
