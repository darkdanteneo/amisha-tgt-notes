# Statistical thermodynamics: counting, distributions and partition functions

Companion to [quantum and statistical thermodynamics](04_Quantum_and_Statistical_Thermodynamics.md). Targeted PDF pages inspected with PyMuPDF: e-PG Pathshala [MB counting, pp. 4–10](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/02_M-02._Fundamentals_of_Maxwell_Boltzmann_Statistics.pdf), [most probable distribution, pp. 4–9](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/03_M-03._Most_probable_Distribution_and_Concept_of_Partition_function.pdf), [quantum statistics, pp. 4–13](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/04_M-04._Quantum_Statistics.pdf), [translation, pp. 7–11](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/07_M-07._Translational_Partition_functions_and_Thermodynamic_properties.pdf), [rotation, pp. 10–15](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/10_M-10._Rotational_Partition_Function_and_Thermodynamic_Properties.pdf), [vibration, pp. 7–11](../../raw_data/03_physical_chemistry/epgp/P06_Physical_II_StatThermo_Dynamics_Electro_Polymers/11_M-11._Vibrational_Partition_Function_and_Thermodynamic_properties.pdf). Formula extraction is imperfect and the source's multiplier signs are inconsistent in places; expressions below use a consistent convention and correct limiting checks.

## 1. Counting microstates

Let level i have energy εᵢ, gᵢ distinct one-particle states of that same energy, and nᵢ particles. A macrostate specifies all occupation numbers nᵢ; a microstate specifies how particles occupy the individual states. Require `Σnᵢ=N` and `Σεᵢnᵢ=E`. The number W of microstates for a chosen macrostate depends on particle distinguishability and permitted occupation of each one-particle state.

- **Maxwell–Boltzmann (MB), labelled particles:** select which nᵢ particles enter each level in `N!/∏nᵢ!` ways and place each of the nᵢ labelled particles in one of gᵢ states. Thus `W_MB=N! ∏(gᵢ^{nᵢ}/nᵢ!)`.
- **Bose–Einstein (BE), indistinguishable bosons:** any number can occupy one state. The stars-and-bars count for distributing nᵢ identical particles over gᵢ states is `(nᵢ+gᵢ−1)!/[nᵢ!(gᵢ−1)!]`; multiply over i.
- **Fermi–Dirac (FD), indistinguishable fermions:** no state can contain more than one identical fermion. Choose nᵢ occupied states from gᵢ: `W_FD=∏gᵢ!/[nᵢ!(gᵢ−nᵢ)!]`, with nᵢ≤gᵢ.

**Small counting check.** For n=2 and g=3, MB gives `3²=9` labelled assignments, BE gives `4!/(2!2!)=6` occupation patterns, FD gives `3!/(2!1!)=3`. Level degeneracy counts states; it does not mean all particles are forced to have distinct energies. In an isolated equally probable ensemble S=kB ln W refers to the total accessible multiplicity under the specified macroscopic constraints; the most probable macrostate is an approximation that becomes exceptionally sharp in large systems.

## 2. Lagrange-multiplier derivation

For large occupancies use Stirling `ln n!≈n ln n−n`. Maximise `Φ=ln W−α(Σnᵢ−N)−β(Σεᵢnᵢ−E)` while treating the nᵢ as continuous. At a stationary point `∂ ln W/∂nᵢ=α+βεᵢ` for every i. The multipliers enforce fixed total particles and energy; they are not arbitrary independent physical observables.

For MB, `∂ln W/∂nᵢ≈ln(gᵢ/nᵢ)`. Hence `nᵢ=gᵢe^{−α−βεᵢ}`. Summing gives `e^{−α}=N/q` with `q=Σgᵢe^{−βεᵢ}`, so `nᵢ/N=gᵢe^{−βεᵢ}/q`. Thermodynamic comparison yields `β=1/(kBT)` for an ordinary positive-temperature canonical reservoir.

For BE, Stirling applied to the exact combinatorial result gives `∂ln W/∂nᵢ≈ln[(gᵢ+nᵢ)/nᵢ]`, so `nᵢ/gᵢ=1/[e^{α+βεᵢ}−1]`. For FD, the derivative is `ln[(gᵢ−nᵢ)/nᵢ]`, giving `nᵢ/gᵢ=1/[e^{α+βεᵢ}+1]`. Equilibrium with a reservoir gives `α=−μ/(kBT)` for conserved particle number; hence exponent `(εᵢ−μ)/(kBT)`. Photons in ordinary thermal equilibrium do not have conserved total number and have μ=0. In the dilute limit `e^{(ε−μ)/kBT}≫1`, both quantum distributions reduce to the MB exponential. The large-occupancy Stirling derivation is a thermodynamic-limit argument; individual low-degeneracy levels require care.

## 3. Canonical partition function and translation

The single-molecule function `q=Σ_i gᵢe^{−εᵢ/kBT}` is dimensionless. For noninteracting identical molecules in the nondegenerate ideal-gas limit, `Q≈q^N/N!`; distinguishable independent particles instead give `q^N`. The factorial matters for extensive entropy. With consistent energy zeros, `A=−kBT ln Q`, `U=kBT²(∂ln Q/∂T)_{V,N}`, `P=kBT(∂ln Q/∂V)_{T,N}` and `S=kB ln Q+U/T`.

For a particle in a 1-D box, `q_x=Σ_{n=1}∞ exp[−n²h²/(8mL²kBT)]`. If level spacing is tiny compared with kBT, approximate the sum by `∫₀∞e^{−an²}dn=½√(π/a)` and obtain `q_x≈L√(2πmkBT)/h`. Multiplying independent x,y,z factors gives `q_trans=V(2πmkBT/h²)^{3/2}=V/Λ³`, with thermal wavelength `Λ=h/√(2πmkBT)`.

For one monatomic ideal gas, `ln Q≈N ln(V/Λ³)−ln N!`. Stirling then gives `U=(3/2)NkBT`, `P=NkBT/V`, `C_V=(3/2)NkB`, and `S≈NkB[ln(V/(NΛ³))+5/2]` (Sackur–Tetrode translational result). The local translation PDF p.12 writes entropy without the N! correction; do not use that expression for an indistinguishable ideal gas. Internal-state degeneracy contributes additional entropy.

## 4. Rotation, symmetry, vibration and electronic states

For a linear rigid rotor define `θ_r=h²/(8π²IkB)`; ignoring nuclear-spin weights, `q_rot=Σ_{J=0}∞(2J+1)exp[−θ_rJ(J+1)/T]` for a distinguishable-end rotor. At T≫θr replace the sum by an integral with `u=J(J+1)`, `du=(2J+1)dJ`, yielding approximately `T/θr`. The high-temperature rotational symmetry correction gives `q_rot≈T/(σθr)`. σ counts proper rotations that map indistinguishable nuclei onto an equivalent orientation: HCl has σ=1; homonuclear H₂ and CO₂ have σ=2; nonlinear H₂O has σ=2. It is **not** generally the presence of a centre of inversion. At low temperatures and for homonuclear molecules, nuclear-spin weights and allowed J levels must be treated explicitly rather than blindly dividing the exact quantum sum by σ.

For a nonlinear rigid rotor with principal moments I_A,I_B,I_C, define `θ_i=h²/(8π²I_i kB)`. In the high-temperature limit `q_rot≈(√π/σ)[T³/(θ_Aθ_Bθ_C)]^{1/2}`. Classical rotational contributions are `U_rot≈NkBT`, `C_V,rot≈NkB` for linear molecules, and `(3/2)NkBT`, `(3/2)NkB` for nonlinear ones; these limits fail when rotational levels are sparsely populated.

For a harmonic mode with `θ_v=hν/kB`, the energies relative to the potential minimum are `hν(v+½)`. Summing the geometric series gives `q_vib=e^{−θ_v/(2T)}/[1−e^{−θ_v/T}]`. Differentiating ln q gives `U_vib/N=hν/2+hν/[e^{θ_v/T}−1]` and `C_V,vib/N=kB(θ_v/T)²e^{θ_v/T}/(e^{θ_v/T}−1)²`. At low T the thermal contribution tends to zero; at high T it tends to kB per mode, while the zero-point term is independent of T. For a stable N-atom molecule there are 3N−5 normal vibrations if linear and 3N−6 if nonlinear; independent-mode factors multiply. Electronic `q_el=Σg_j exp(−ε_j/kBT)` is often approximately the ground-state degeneracy if excited levels lie well above kBT. Nuclear factors and their coupling to rotational symmetry must be counted consistently.

**Two-level numerical example.** If the excited level is twofold degenerate, Δ=kBT ln 4 and the ground level is nondegenerate, `q=1+2(1/4)=1.5`; the excited population is `(2/4)/1.5=1/3`. Using degeneracy only once is essential.
