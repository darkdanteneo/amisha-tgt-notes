# Quantum model derivations and worked examples

Companion to [quantum and statistical thermodynamics](04_Quantum_and_Statistical_Thermodynamics.md). Consult the local [particle-in-box chapter](../../raw_data/03_physical_chemistry/lt_physical_libretexts/04_3_The_Schrödinger_Equation_and_a_Particle_in_a_Box.md), [oscillator and rotor](../../raw_data/03_physical_chemistry/lt_physical_libretexts/06_5_The_Harmonic_Oscillator_and_the_Rigid_Rotor.md), and [hydrogen chapter](../../raw_data/03_physical_chemistry/lt_physical_libretexts/07_6_The_Hydrogen_Atom.md) for additional intermediate mathematical steps.

Targeted PDF checks: e-PG Pathshala [particle in a box, PDF pp. 4–5 and 10–11](../../raw_data/03_physical_chemistry/epgp/P02_Physical_I_Quantum/05_M-05._Particle_in_a_box.pdf); [harmonic oscillator I, pp. 6–15](../../raw_data/03_physical_chemistry/epgp/P02_Physical_I_Quantum/06_M-06._Linear_Harmonic_Oscillator_I.pdf); [rigid rotor I, pp. 4–8](../../raw_data/03_physical_chemistry/epgp/P02_Physical_I_Quantum/08_M-08._Rigid_Rotor_I.pdf); [hydrogen atom I, pp. 6–11](../../raw_data/03_physical_chemistry/epgp/P02_Physical_I_Quantum/10_M-10._Hydrogen_atom_I.pdf). PDF extraction of equations can lose glyphs; the expressions below are reconstructed and should be checked against the printed source when using it.

## Particle in a one-dimensional box

Let `V=0` for 0<x<L and infinite outside. The finite, continuous wavefunction is zero outside and at both walls. Inside, `−ℏ²ψ''/(2m)=Eψ`, or `ψ''+k²ψ=0`, where `k²=2mE/ℏ²`. The general solution is `ψ=A sin kx+B cos kx`. The boundary at x=0 sets B=0; at x=L a nonzero A requires `sin kL=0`, so `k=nπ/L`, n a positive integer. Then `E=ℏ²k²/(2m)=n²h²/(8mL²)`. Normalize using `∫₀ᴸ sin²(nπx/L)dx=L/2`: `ψ_n=√(2/L)sin(nπx/L)`. Orthogonality follows from the sine integral for different positive integers. State n=0 gives the zero function, which cannot be normalised.

In three dimensions with hard walls at x=0,Lx; y=0,Ly; z=0,Lz, separation `ψ=XYZ` turns the equation into three 1-D problems. Thus `ψ_nx,ny,nz=√[8/(LxLyLz)] sin(nxπx/Lx) sin(nyπy/Ly) sin(nzπz/Lz)` and energies are the sum of the three 1-D energies. A cubic box has a threefold excited energy from permutations of (1,1,2); the ground (1,1,1) is nondegenerate for a single spinless particle. Transitions depend on the perturbation and selection rules, not only energy spacings.

## Harmonic oscillator by ladder operators

For `Ĥ=p̂²/(2μ)+½μω²x²`, define `a=√(μω/(2ℏ)) x + i p̂/√(2μℏω)` and its Hermitian adjoint `a†`; `[a,a†]=1` and `Ĥ=ℏω(a†a+½)`. The number operator N=a†a is nonnegative because `⟨ψ|N|ψ⟩=||aψ||²`. Applying a repeatedly lowers energy by ℏω; the ladder must terminate at a normalisable ground state satisfying `aψ₀=0`. In the x representation, integration gives `ψ₀=(μω/πℏ)^{1/4} exp[−μωx²/(2ℏ)]`, and `E₀=ℏω/2`. Repeated application of a† gives `E_v=ℏω(v+½)` and normalised Hermite-polynomial wavefunctions. The operator x is proportional to a+a†, giving the harmonic dipole selection rule Δv=±1 if the dipole changes linearly with x.

To make the ladder explicit, `[N,a]=−a` and `[N,a†]=a†`. If `N|v⟩=v|v⟩`, then `a|v⟩=√v |v−1⟩` and `a†|v⟩=√(v+1)|v+1⟩`; positivity of the norm forces v to be a nonnegative integer. Set `ξ=√(μω/ℏ)x`. The full normalised family is `ψ_v=(μω/πℏ)^{1/4}[2^v v!]^{−1/2}H_v(ξ)e^(−ξ²/2)`, with physicists' Hermite polynomials `H₀=1`, `H₁=2ξ`, `H₂=4ξ²−2`. For example `ψ₁=√2 ξ ψ₀` and has one node at x=0.

## Rigid rotor

For a rigid diatomic at fixed internuclear distance r, the relative kinetic-energy Hamiltonian is `Ĥ=L̂²/(2I)` with `I=μr²`. Eigenfunctions `Y_JM(θ,φ)` of L² and Lz give `E_J=ℏ²J(J+1)/(2I)`, with M=−J,…,J and `2J+1` states. In wavenumber units `F(J)=B̃J(J+1)`, `B̃=h/(8π²Ic)`. If a permanent molecular dipole is present, ΔJ=+1 absorption gives `ṽ=2B̃(J+1)` and neighbouring line spacing 2B̃ in the rigid-rotor limit. Isotopic substitution changes μ and I, shifting the lines, but centrifugal distortion and vibration make the real spectrum deviate.

Separation `Y=Θ(θ)Φ(φ)` gives `Φ''+M²Φ=0`; single-valuedness after φ→φ+2π requires integer M. The polar equation is `(1/sinθ)d/dθ(sinθ dΘ/dθ)+[J(J+1)−M²/sin²θ]Θ=0`. Requiring finite solutions at both poles yields integer J≥|M| and associated Legendre functions, forming the spherical harmonics. Normalisation uses the solid-angle element `sinθ dθ dφ`, not simply dθ dφ. Thus the degeneracy 2J+1 follows from the allowed M values, independent of an external field.

## Hydrogenic separation and radial quantisation

Use relative electron–nucleus mass μ and Coulomb potential `V(r)=−Ze²/(4πε₀r)`. Separation `ψ=R(r)Y_lm(θ,φ)` yields the spherical-harmonic angular equation and

`−(ℏ²/2μ)[(1/r²)d/dr(r² dR/dr)−l(l+1)R/r²]−Ze²R/(4πε₀r)=ER`.

Setting `u=rR` gives `−ℏ²u''/(2μ)+[ℏ²l(l+1)/(2μr²)−Ze²/(4πε₀r)]u=Eu`. For a bound state E<0, demand regularity at r=0 and square integrability at infinity. The exponential asymptotic solution times a polynomial terminates only when `n=n_r+l+1`, with n_r a nonnegative integer; this gives `E_n=−μZ²e⁴/[2(4πε₀)²ℏ²n²]`. The normalised radial functions can be expressed using associated Laguerre polynomials, and angular functions by spherical harmonics. For 1s, `ψ₁₀₀=(Z³/πa_μ³)^{1/2} exp(−Zr/a_μ)`, where `a_μ=4πε₀ℏ²/(μe²)`; radial probability is `4πr²|ψ₁₀₀|²` and peaks at r=a_μ/Z.

More explicitly, set `ρ=2Zr/(na_μ)` and use `u=e^(−ρ/2)ρ^(l+1)v(ρ)`. The radial equation reduces to `ρv''+(2l+2−ρ)v'+(n−l−1)v=0`. For `v=Σc_jρ^j`, the recurrence is `c_(j+1)=(j+l+1−n)c_j/[(j+1)(j+2l+2)]`. A finite-degree polynomial terminates at `j=n−l−1`; a nonterminating solution generally grows too rapidly at infinity to normalise. This gives integer n>l and `v ∝ L_{n−l−1}^{2l+1}(ρ)`. A normalised expression is `R_nl=(2Z/(na_μ))^{3/2}√[(n−l−1)!/(2n(n+l)!)]e^(−ρ/2)ρ^l L_{n−l−1}^{2l+1}(ρ)`, with the standard associated-Laguerre convention.

## Finite rectangular barrier

For barrier V₀ over 0<x<a and E<V₀, the stationary solution has incident and reflected travelling waves to the left, exponentials `Ae^{κx}+Be^{−κx}` inside, and a transmitted travelling wave to the right, with `k=√(2mE)/ℏ` and `κ=√[2m(V₀−E)]/ℏ`. Match ψ and ψ′ continuously at both interfaces. For identical exterior potentials the transmission probability is

`T=[1+V₀² sinh²(κa)/(4E(V₀−E))]^{−1}`.

For κa≫1, `T≈[16E(V₀−E)/V₀²]e^{−2κa}`. This exact formula is for a 1-D rectangular barrier with constant mass and E between 0 and V₀; it does not describe an arbitrary reaction barrier without further approximations.

## Worked check

In a cubic box, compare states (1,1,1) and (1,1,2). Their energies in units `h²/(8mL²)` are 3 and 6. Their energy gap is `3h²/(8mL²)`, and the second level is triply degenerate from the three coordinate permutations. Degeneracy counts independent states at the same energy, not the number of quantum numbers.
