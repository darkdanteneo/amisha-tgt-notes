# Quantum chemistry and statistical thermodynamics

Syllabus 1(c)(xiii)–(xiv). Sources: [particle in a box](../../raw_data/03_physical_chemistry/lt_physical_libretexts/04_3_The_Schrödinger_Equation_and_a_Particle_in_a_Box.md), [quantum postulates](../../raw_data/03_physical_chemistry/lt_physical_libretexts/05_4_Postulates_and_Principles_of_Quantum_Mechanics.md), [oscillator and rotor](../../raw_data/03_physical_chemistry/lt_physical_libretexts/06_5_The_Harmonic_Oscillator_and_the_Rigid_Rotor.md), [hydrogen atom](../../raw_data/03_physical_chemistry/lt_physical_libretexts/07_6_The_Hydrogen_Atom.md), [Boltzmann factor](../../raw_data/03_physical_chemistry/lt_physical_libretexts/18_17_Boltzmann_Factor_and_Partition_Functions.md), [ideal-gas partition functions](../../raw_data/03_physical_chemistry/lt_physical_libretexts/19_18_Partition_Functions_and_Ideal_Gases.md).

## Operators, states and postulates

A state is represented by a normalisable wavefunction ψ; `|ψ|² dτ` is probability of finding the system in the volume element. An observable is represented by a Hermitian operator; its allowed measurement results are eigenvalues in `Âψ=aψ`. An expectation value is `⟨A⟩=∫ψ* Âψ dτ/∫ψ*ψ dτ`. Hermiticity guarantees real eigenvalues for allowed states and orthogonality of eigenfunctions belonging to distinct eigenvalues. Operators need not commute: `[Â,B̂]=ÂB̂−B̂Â`. For x and momentum, `[x,p_x]=iℏ` and `Δx Δp_x≥ℏ/2`.

Time-dependent Schrödinger equation: `iℏ ∂Ψ/∂t = ĤΨ`. For a time-independent Hamiltonian, a stationary state has `Ψ=ψ exp(−iEt/ℏ)` and satisfies `Ĥψ=Eψ`; its probability density is time-independent. Linear momentum `p̂_x=−iℏ ∂/∂x`, kinetic energy `T̂=−ℏ²∇²/(2m)`, and `Ĥ=T̂+V`. Angular-momentum operators obey `[L_x,L_y]=iℏ L_z` cyclically; simultaneous eigenfunctions of `L²` and `L_z` have eigenvalues `ℏ²l(l+1)` and `m_lℏ`, with integer l ≥ 0 and `m_l=−l,…,+l` for orbital motion.

## Analytically soluble models

**Particle in an infinite 1-D box**, 0 < x < L: inside, solve `−ℏ²ψ''/(2m)=Eψ` with ψ(0)=ψ(L)=0. Normalisation gives `ψ_n=√(2/L) sin(nπx/L)` and `E_n=n²h²/(8mL²)`, n = 1,2,… . Zero energy is excluded; ψn has n−1 internal nodes. In a rectangular 3-D box, products of three 1-D functions have energy `h²/(8m)(n_x²/L_x²+n_y²/L_y²+n_z²/L_z²)`. In a cube, (1,1,2) and permutations are degenerate; accidental degeneracy depends on geometry.

**Harmonic oscillator**, `V=½kx²`: reduced mass μ gives `ω=√(k/μ)`, `E_v=ℏω(v+½)`, v = 0,1,… . The nonzero zero-point energy is ½ℏω. Ideal harmonic-oscillator electric-dipole vibrational selection rule is Δv = ±1; anharmonicity admits weak overtones. Ground-state probability is Gaussian, with nonzero probability beyond the classical turning points.

**Rigid rotor:** for two particles separated by fixed r, moment of inertia `I=μr²` and `E_J=ℏ²J(J+1)/(2I)`, degeneracy `2J+1`, J = 0,1,… . A linear molecule with a permanent dipole has rotational transitions ΔJ = ±1 in the simple rigid-rotor approximation. Orbital eigenfunctions are spherical harmonics `Y_JM`.

**Hydrogen-like ion:** for nuclear charge Z and electron–nucleus reduced mass μ, `E_n=−μ Z²e⁴/[2(4πε₀)²ℏ² n²]` (n ≥ 1); one-electron Coulomb energies depend only on n without fine structure. Allowed `l=0,…,n−1` and `m_l=−l,…,+l`. Total orbital degeneracy at a given n is n² excluding electron spin. Radial nodes = n−l−1 and angular nodes = l. Hydrogen orbitals are products `R_nl(r)Y_lm(θ,φ)`.

**Tunnelling:** a finite barrier with E < V₀ has an exponentially decaying, not identically zero, wavefunction inside: decay constant `κ=√[2m(V₀−E)]/ℏ`. For a sufficiently thick rectangular barrier transmission roughly decreases as `exp(−2κa)`; exact transmission also depends on boundary matching. Greater width and mass reduce transmission.

These model results identify boundary conditions and spectra. See [quantum model derivations](07_Quantum_Derivations.md) for the ladder method, rotor separation and hydrogen radial recurrence. Full barrier boundary matching and further mathematical detail remain to be developed.

## Microstates, ensembles and distributions

A microstate specifies the microscopic configuration; a macrostate is specified by bulk constraints. Multiplicity W counts compatible microstates and `S=k_B ln W` for an isolated equally probable ensemble. A phase-space point specifies positions and momenta of all particles; an ensemble is a conceptual collection of systems subject to common macroscopic constraints. Microcanonical, canonical and grand-canonical ensembles fix respectively (N,V,E), (N,V,T), and (μ,V,T).

For occupation `n_i` of levels with degeneracy `g_i`, `Σn_i=N` and `Σn_i ε_i=E`, the standard multiplicities are `W_MB=N! ∏[g_i^{n_i}/n_i!]`, `W_BE=∏[(n_i+g_i−1)!/(n_i!(g_i−1)!)]`, and `W_FD=∏[g_i!/(n_i!(g_i−n_i)!)]`. MB assumes distinguishable particles in this counting convention; BE allows any number in a state for indistinguishable bosons; FD allows at most one fermion in each one-particle state. Maximising ln W with Lagrange multipliers subject to number and energy gives `n_i/g_i=1/[exp(α+βε_i)−1]` for BE, `1/[exp(α+βε_i)+1]` for FD, and approximately `exp(−α−βε_i)` for dilute MB statistics; β = 1/(kBT). Stirling's approximation for large n is `ln n!≈n ln n−n`.

## Partition functions and applications

The molecular partition function is `q=Σ_i g_i exp(−ε_i/kBT)`, using a consistently chosen zero of energy. Fraction in level i is `g_i exp(−ε_i/kBT)/q`. Under separability, `q=q_trans q_rot q_vib q_elec q_nuc`. For an ideal gas in the classical translational limit, `q_trans=V(2πmkBT/h²)^{3/2}`. A linear rigid rotor at high T has `q_rot≈8π²IkBT/(σh²)`, σ being the rotational symmetry number. An oscillator with ground level chosen as zero has `q_vib=1/[1−exp(−hν/kBT)]`; include `exp(−hν/2kBT)` when the potential minimum is zero. A nonlinear rotor needs all three principal moments, and a polyatomic molecule has separate normal-mode factors (3N−5 for linear, 3N−6 for nonlinear molecules).

Electronic and nuclear contributions depend on accessible levels and degeneracies; nuclear-spin conventions must be handled consistently with rotational symmetry and equilibrium. For N indistinguishable, noninteracting ideal-gas molecules in the classical limit, `Q≈q^N/N!`. Canonical expressions include `A=−kBT ln Q`, `U=kBT²(∂ ln Q/∂T)_{V,N}`, and `P=kBT(∂ ln Q/∂V)_{T,N}`. Example: if two levels have energies 0 and Δ with degeneracies 1 and 3, `q=1+3e^(−Δ/kBT)` and the excited population is the second term divided by q.
