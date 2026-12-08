# Kinetics of complex reactions

Syllabus 1(c)(vii). Sources: [LibreTexts rate laws](../../raw_data/03_physical_chemistry/lt_physical_libretexts/29_28_Chemical_Kinetics_I_-_Rate_Laws.md), [reaction mechanisms](../../raw_data/03_physical_chemistry/lt_physical_libretexts/30_29_Chemical_Kinetics_II-_Reaction_Mechanisms.md), [steady-state approximation](<../../raw_data/03_physical_chemistry/specialized_topics/Steady_state_(chemistry).md>), [acetaldehyde Rice–Herzfeld mechanism](../../raw_data/03_physical_chemistry/specialized_topics/Rice_Herzfeld_Mechanism_Acetaldehyde.md), [microscopic reversibility](../../raw_data/03_physical_chemistry/specialized_topics/Microscopic_reversibility.md).

## Competing and consecutive reactions

For irreversible parallel first-order paths `A → B` (k₁) and `A → C` (k₂), `A=A₀ exp[−(k₁+k₂)t]`; rates have ratio `v_B/v_C=k₁/k₂`. If B=C=0 initially, `B=A₀ k₁/(k₁+k₂)[1−e^{−(k₁+k₂)t}]`, with the corresponding expression for C. The kinetic product arises faster through the path with the lower relevant activation barrier. The thermodynamic product is favoured at equilibrium by lower free energy; product ratio then reflects ΔG°, provided reversible equilibration occurs. Temperature, time and reversibility determine which regime is observed.

For `A → B → C`, first-order constants k₁ and k₂ with A initially A₀, B=C=0, `A=A₀e^(−k₁t)` and `B=A₀k₁/(k₂−k₁)[e^(−k₁t)−e^(−k₂t)]` for k₁ ≠ k₂. Integration follows from `dB/dt=k₁A−k₂B` using an integrating factor. `t_max = ln(k₂/k₁)/(k₂−k₁)`; for equal constants, `B=A₀kt e^(−kt)` and `t_max=1/k`. Total A+B+C=A₀ for this closed 1:1 scheme.

## Chain mechanisms

Initiation creates radicals, propagation consumes one radical while regenerating another, and termination removes chain carriers. The steady-state approximation sets radical concentration derivatives approximately zero after the initial transient; it does not imply each elementary rate is zero.

For H₂ + Br₂ → 2HBr a representative mechanism has Br₂ dissociation, propagation `Br·+H₂→HBr+H·` and `H·+Br₂→HBr+Br·`, inhibition `H·+HBr→H₂+Br·`, and radical recombination. Its characteristic rate form is `v=k[H₂][Br₂]^{1/2}/(1+k'[HBr]/[Br₂])` under the assumptions of that mechanism and appropriately defined constants. Accumulated HBr inhibits propagation. Thermal formation of HBr differs from photochemical H₂–Cl₂, where light creates Cl radicals and a chain can proceed rapidly; illumination and termination rates affect observed kinetics.

Rice–Herzfeld treatment of acetaldehyde decomposition uses initiation `CH₃CHO→CH₃·+HCO·`, propagation `CH₃·+CH₃CHO→CH₄+CH₃CO·` and `CH₃CO·→CH₃·+CO`, with radical recombination terminating chains. Under the simplest steady-state assumptions, `[CH₃·]∝[CH₃CHO]^{1/2}` and methane production `v∝[CH₃CHO]^{3/2}`. Derivation: initiation proportional to aldehyde concentration balances bimolecular termination proportional to radical concentration squared; methane-forming propagation multiplies radical concentration by aldehyde concentration. Alternative mechanisms, chain-breaking conditions, and choice of measured product can produce other apparent orders, including half-order dependencies; do not assume one order is universal. Ethane dissociation similarly involves initiation, radical propagation and termination; actual products and rate law depend on the mechanism and conditions.

## Temperature, activation and reversibility

Arrhenius form `k=Ae^(−E_a/RT)` gives `ln(k₂/k₁)=−E_a/R(1/T₂−1/T₁)` for temperature-independent A and Ea over the range. Transition-state theory gives `k≈κ(k_BT/h)e^(−ΔG‡/RT)=κ(k_BT/h)e^(ΔS‡/R)e^(−ΔH‡/RT)` using consistent standard states and transmission coefficient κ. An activated complex is a transition-state configuration, not generally a stable, isolable intermediate.

For reversible elementary `A ⇌ B`, `K=k_f/k_r` with consistent concentration and standard-state definitions. At equilibrium forward and reverse fluxes are equal, not absent. Microscopic reversibility requires each elementary route and its reverse to balance at equilibrium in the absence of symmetry-breaking external conditions; it does not imply identical forward and reverse activation energies.
