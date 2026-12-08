# Mixtures, fugacity and colligative properties: derivations

Companion to [chemical thermodynamics](03_Chemical_Thermodynamics.md). Targeted local sources: [DeVoe, mixtures §§9.2.6, 9.5.2–9.5.3](../../raw_data/03_physical_chemistry/lt_devoe_thermo/10_9_Mixtures.md), [DeVoe, chemical potential and fugacity §7.8](../../raw_data/03_physical_chemistry/lt_devoe_thermo/08_7_Pure_Substances_in_Single_Phases.md), [LibreTexts, nonvolatile solutions §§25.3–25.4](../../raw_data/03_physical_chemistry/lt_physical_libretexts/26_25_Solutions_II_-_Nonvolatile_Solutes.md), and [NCERT Solutions, PDF pp. 16–22](../../raw_data/03_physical_chemistry/ncert_12_part1/lech101.pdf). The algebra below states the assumptions needed for each limiting result.

## 1. Ideal mixing from chemical potentials

For an extensive G of a homogeneous mixture, `G=Σnᵢμᵢ`, with `μᵢ=(∂G/∂nᵢ)_{T,P,n_j}`. For pure components initially separated at the final T and P, an ideal mixture has `μᵢ=μᵢ*+RT ln xᵢ`. Subtracting the initial pure-component Gibbs energy from that of the mixture gives

`Δ_mix G=RT Σnᵢ ln xᵢ`.

All xᵢ lie between 0 and 1, so the sum is negative for a nontrivial mixture. With temperature-independent ideal mole fractions at fixed composition, `Δ_mix S=−(∂Δ_mix G/∂T)_{P,n}=−R Σnᵢ ln xᵢ`, and `Δ_mix H=Δ_mix G+TΔ_mix S=0`. For ideal gas mixing at the same T and total P the same expressions use gas mole fractions. For real solutions nonzero excess G, H and V can arise; an ideal result is a reference model.

**Example:** Mix 1 mol A and 1 mol B ideally at 298.15 K. `x_A=x_B=0.5` and `Δ_mix S=2R ln2=11.53 J K⁻¹`; `Δ_mix G=−TΔ_mix S≈−3.44 kJ`. Positive entropy and negative Gibbs change here concern the whole two-mole mixture, not per mole of either component.

## 2. Gibbs–Duhem and activity conventions

The fundamental relation is `dG=−S dT+V dP+Σμᵢdnᵢ`. Differentiate `G=Σnᵢμᵢ`: `dG=Σμᵢdnᵢ+Σnᵢdμᵢ`. Equating them gives `Σnᵢdμᵢ=−S dT+V dP`, hence `Σxᵢdμᵢ=0` at fixed T,P. In a binary mixture, changing one component's chemical potential at fixed T,P requires a related change in the other; the chemical potentials are not independently variable at fixed total composition constraints.

A real liquid can be written `μᵢ=μᵢ*+RT ln aᵢ`, with `aᵢ=γᵢxᵢ` on the Raoult standard-state convention. A dilute solute often uses a different Henry standard state; the numerical activity coefficient depends on that choice. Taking differences with consistent standards is essential. For a solvent in an ideal dilute solution, `a₁≈x₁`; lowering solvent chemical potential by `RT ln x₁` underlies the colligative effects.

## 3. Real-gas fugacity

For a pure ideal gas, integration of `dμ=V_m dP=RT dP/P` at constant T gives `μ=μ°+RT ln(P/P°)`. Define fugacity f for a real gas by the same functional form `μ=μ°+RT ln(f/P°)`, with the ideal-gas standard state. Thus `φ=f/P` is dimensionless, approaches 1 as P→0, and measures departure from ideal pressure at fixed T.

At constant T, `RT d ln f=V_m dP`. Subtract the ideal-gas differential `RT d ln P` and integrate from zero pressure:

`ln φ=∫₀ᴾ [V_m/(RT)−1/P']dP' = ∫₀ᴾ [Z(P')−1]dP'/P'`, where `Z=PV_m/(RT)`.

Use the experimental P–V–T equation of state along an isotherm or a suitable virial equation to evaluate the integral. If `Z≈1+BP/(RT)` at sufficiently low P, with B the second virial coefficient, `ln φ≈BP/(RT)`. For example B=−100 cm³ mol⁻¹, P=10 bar, T=300 K, and R=83.14 cm³ bar mol⁻¹ K⁻¹ give lnφ≈−0.0401 and φ≈0.961. The model must be valid over the whole integrated pressure range.

At fixed P, comparing Gibbs–Helmholtz for the actual gas and ideal gas at the same T,P gives `∂ln φ/∂T|P=−H^R/(RT²)`, where `H^R=H−H^ideal`. This is a residual, not total, enthalpy. For a gas mixture each constituent requires a partial fugacity and consistent reference state; setting `fᵢ=yᵢP` is only the ideal-gas-mixture limit.

## 4. Boiling-point elevation

Let solvent 1 be in equilibrium with its vapour, with a nonvolatile solute and an ideal dilute liquid. At solution boiling temperature T and fixed pressure,

`μ₁*(gas,T)−μ₁*(liquid,T)=RT ln x₁`.

At the pure-solvent boiling temperature T_b*, the left side is zero. Linearise it around T_b*: `(∂/∂T)(μ_g*−μ_l*)_P=−Δ_vap S≈−Δ_vap H/T_b*`. With `T=T_b*+ΔT_b`, `ln x₁≈−x₂`, and small ΔT_b,

`−(Δ_vap H/T_b*)ΔT_b≈−RT_b* x₂`, so `ΔT_b≈R(T_b*)²x₂/Δ_vap H`.

For solvent molar mass M₁ in kg mol⁻¹ and dilute solute molality m, `x₂≈mM₁`, giving `ΔT_b=K_bm`, `K_b=R(T_b*)²M₁/Δ_vap H`. Enthalpy is per mole of solvent; constant pressure and small temperature change are assumed.

## 5. Freezing-point depression

Assume pure solid solvent separates, and at solution freezing temperature `μ₁*(solid)=μ₁*(liquid)+RT ln x₁`. At the pure freezing point T_f*, `μ_s*=μ_l*`; near it, `μ_s*−μ_l*≈Δ_fus S(T−T_f*)`, with `Δ_fus S=Δ_fus H/T_f*`. Let `ΔT_f=T_f*−T>0`: the left side is approximately `−Δ_fus H ΔT_f/T_f*`. Equating to `−RT_f*x₂` yields

`ΔT_f≈R(T_f*)²x₂/Δ_fus H=K_fm`, with `K_f=R(T_f*)²M₁/Δ_fus H`.

If solid solution formation, crystallisation of solute, or significant nonideality occurs, the pure-solid ideal-dilute derivation is not sufficient.

**Worked example:** 45 g ethylene glycol (molar mass ≈62 g mol⁻¹) in 0.600 kg water gives m≈1.21 mol kg⁻¹. Using `K_f=1.86 K kg mol⁻¹`, `ΔT_f≈2.25 K`; pure water at 0 °C therefore gives approximately −2.25 °C. The NCERT example on PDF p.20 rounds input differently to about −2.2 °C.

## 6. Osmotic pressure and the links between properties

At T, a semipermeable membrane permits solvent but excludes solute. At equilibrium between pure solvent at P and solution at P+Π, `μ₁*(P)=μ₁(solution,P+Π)`. Approximate the solvent partial molar volume by constant `V̄₁≈V₁*` and use ideal solvent activity: `0≈V₁*Π+RT ln x₁`. For dilute solution, `Π≈RT x₂/V₁*≈c₂RT`; the last approximation identifies `x₂/V₁*` with solute molarity. Π uses absolute pressure units compatible with R. Real solutions and membranes with incomplete selectivity require corrections.

For dilute solutions of density ρ₁ in kg L⁻¹, `c₂≈ρ₁m` when m is mol kg⁻¹ and c₂ is mol L⁻¹. Consequently `ΔT_b≈K_bΠ/(ρ₁RT)` and `ΔT_f≈K_fΠ/(ρ₁RT)` when R is expressed in L-pressure units, Π is in matching pressure units, and T is the osmotic-measurement temperature. These relations apply to the same dilute solution. An effective van't Hoff factor i may multiply ideal results to represent particle dissociation or association; i can depend on concentration and nonideal activities.
