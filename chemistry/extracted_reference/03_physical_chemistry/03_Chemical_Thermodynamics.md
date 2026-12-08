# Chemical thermodynamics and mixtures

Syllabus 1(c)(viii)–(ix). Sources: [DeVoe, thermodynamic potentials](../../raw_data/03_physical_chemistry/lt_devoe_thermo/06_5_Thermodynamic_Potentials.md), [mixtures](../../raw_data/03_physical_chemistry/lt_devoe_thermo/10_9_Mixtures.md), [phase transitions](../../raw_data/03_physical_chemistry/lt_devoe_thermo/09_8_Phase_Transitions_and_Equilibria_of_Pure_Substances.md), [LibreTexts, Gibbs and Helmholtz energies](../../raw_data/03_physical_chemistry/lt_physical_libretexts/23_22_Helmholtz_and_Gibbs_Energies.md), [fugacity](../../raw_data/03_physical_chemistry/specialized_topics/Fugacity.md), [Gibbs–Duhem equation](../../raw_data/03_physical_chemistry/specialized_topics/Gibbs–Duhem_equation.md).

## Laws, potentials and criteria

With work done on the system positive, `dU=δq+δw`, and reversible expansion work `δw=−P dV`. The second law states `dS ≥ δq/T` for a system exchanging heat with a reservoir at T, with equality for a reversible path. An isolated system evolves toward increasing total entropy. The third law sets S = 0 for a perfect crystal at 0 K. Define `H=U+PV`, `A=U−TS` (also F) and `G=H−TS`.

For a closed simple compressible system undergoing reversible change: `dU=T dS−P dV`, `dH=T dS+V dP`, `dA=−S dT−P dV`, `dG=−S dT+V dP`. For processes with only PV work, a closed system at fixed T,V tends toward lower A; at fixed T,P it tends toward lower G. At equilibrium the appropriate potential is stationary and stable equilibrium is a minimum under its constraints. A change can be spontaneous without being fast.

Gibbs–Helmholtz: `∂(G/T)/∂T |_P = −H/T²`; for a reaction `∂(Δ_rG/T)/∂T |_P = −Δ_rH/T²`. Derivation: differentiate G/T at fixed P, use `(∂G/∂T)_P=−S`, then `G+TS=H`. Similarly `∂(A/T)/∂T |_V = −U/T²`. If ΔH° is constant over a range, integration and `ΔG°=−RT ln K` yield `ln(K₂/K₁)=−ΔH°/R (1/T₂−1/T₁)` (van't Hoff equation).

## Phase equilibrium and dilute-solution properties

Equality of molar chemical potentials of two phases at equilibrium yields the Clapeyron equation `dP/dT = Δ_trans H/(T Δ_trans V)`. For liquid–vapour equilibrium, ideal vapour and negligible liquid volume give `d ln P/dT = Δ_vap H/(RT²)` and, for constant ΔvapH, `ln(P₂/P₁)=−Δ_vapH/R(1/T₂−1/T₁)`.

For a dilute solution of a nonvolatile, nonelectrolyte solute, the ideal limiting results are `ΔT_b=K_b m`, `ΔT_f=K_f m`, and `Π≈cRT`; m is molality and c is molarity. `K_b=R T_b² M_1/Δ_vap H_m` and `K_f=R T_f² M_1/Δ_fus H_m` when solvent molar mass M₁ is in kg mol⁻¹ and transition enthalpy in J mol⁻¹. An effective van't Hoff factor i accounts approximately for dissociation/association: replace m or c by i times the analytical concentration, subject to nonideality.

To connect them, for dilute solute `m≈c/ρ₁` with density ρ₁ in kg L⁻¹ and c in mol L⁻¹. Hence `ΔT_b≈K_b Π/(ρ₁RT)` and `ΔT_f≈K_f Π/(ρ₁RT)` if R uses L-compatible units and osmotic T is specified. These are dilute approximations, not exact relations across concentrations. For an ideal solvent, `μ_1(solution)=μ_1*(T,P)+RT ln x_1`; equating solvent chemical potentials across the phase boundary and linearising leads to the colligative expressions.

## Partial molar properties and chemical potential

Partial molar X of component i is `X̄_i=(∂X/∂n_i)_{T,P,n_j}`. For an extensive property of a homogeneous phase, `X=Σ n_i X̄_i`; partial molar volume measures the incremental volume when an infinitesimal amount is added at fixed T, P and other amounts, and is not necessarily the pure-liquid molar volume. Chemical potential `μ_i=(∂G/∂n_i)_{T,P,n_j}` is the partial molar Gibbs energy. `dG=−S dT+V dP+Σμ_i dn_i` and `G=Σn_i μ_i`. Gibbs–Duhem at constant T,P is `Σ n_i dμ_i=0`.

For each component, `(∂μ_i/∂T)_P,n=−S̄_i` and `(∂μ_i/∂P)_T,n=V̄_i`. For a pure incompressible condensed phase, `μ(T,P)≈μ(T,P°)+V_m(P−P°)` at fixed T. For an ideal gas, `μ=μ°(T)+RT ln(P/P°)`; for gas i in an ideal gas mixture, replace P by its partial pressure. For ideal liquid mixtures, `μ_i=μ_i*+RT ln x_i`, `Δ_mix G=RT Σn_i ln x_i`, `Δ_mix S=−R Σn_i ln x_i`, and `Δ_mix H=0`. The sums assume fixed T and P and an ideal solution standard state.

## Fugacity, affinity and reaction equilibrium

Fugacity f is defined so a real gas has `μ(T,P)=μ°(T)+RT ln(f/P°)` with a compatible standard state. Fugacity coefficient `φ=f/P` tends to 1 as pressure tends to zero for a pure gas. At fixed T, `d ln f = V_m dP/(RT)`; consequently `ln φ = ∫₀ᴾ [V_m/(RT)−1/P'] dP'`. It can be obtained from a reliable equation of state or integrated P–V–T data. At fixed P, using the residual enthalpy `H^R=H−H^ideal` at the same T,P, `∂ ln φ/∂T=−H^R/(RT²)`. Fugacity is a thermodynamic effective pressure, not generally the measured pressure.

For reaction extent ξ, `Δ_rG=(∂G/∂ξ)_{T,P}=Σν_i μ_i`, with products positive and reactants negative. Chemical affinity `A_chem=−Δ_rG`; A > 0 favours forward change at the specified state. `Δ_rG=Δ_rG°+RT ln Q`, and equilibrium `Δ_rG=0` gives `Δ_rG°=−RT ln K`. Affinity can be inferred from composition and activities or from reversible cell EMF for a suitable electrochemical reaction, `A=nFE`. At equilibrium forward and reverse microscopic processes can continue at equal rates.
