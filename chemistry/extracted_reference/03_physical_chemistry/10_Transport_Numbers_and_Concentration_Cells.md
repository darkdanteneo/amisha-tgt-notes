# Ion transport experiments and concentration cells

Syllabus 1(c)(iv)–(v). The derivations below are limited to the specified cells and assumptions. Sources inspected in targeted chunks: [ion transport number, Experimental measurement §§ Hittorf and moving boundary](../../raw_data/03_physical_chemistry/specialized_topics/Ion_transport_number.md); [liquid junction potential, Calculation](../../raw_data/03_physical_chemistry/specialized_topics/Liquid_junction_potential.md); [NCERT Electrochemistry PDF pp. 14–15 and 19–20](../../raw_data/03_physical_chemistry/ncert_12_part1/lech102.pdf) for conductivity and limiting ionic conductivity, and pp. 8–9 for Nernst equation. The local ion-transport file has some garbled extracted equations in its concentration-cell section; cell convention and formulas below are independently stated and should not be read as universal for all cells.

## 1. What a transference number measures

For an electrolyte carrying total current I, the transport number `t_i=I_i/I` represents the fraction of electric current carried by ionic species i under the stated experimental conditions. For a binary electrolyte with only two current carriers, `t_+ + t_−=1`. A transport number is not the fraction of ions moving in one direction: a small number of highly mobile ions can carry a large fraction of current. Ionic concentrations, interactions, temperature and reference frame matter. At infinite dilution, `t_+°=ν_+λ_+°/Λ_m°`, `t_−°=ν_−λ_−°/Λ_m°`, where stoichiometric coefficients count ions per formula unit and `Λ_m°=ν_+λ_+°+ν_−λ_−°`.

## 2. Hittorf experiment: copper electrodes in copper sulfate

Place CuSO₄ solution in an electrolysis cell with anode, middle and cathode regions separated in a way that limits mixing while permitting conduction. Use copper electrodes, pass a measured charge Q, then determine changes in CuSO₄ amount in the electrode compartments. A coulometer or integrated current may determine Q; the middle compartment serves as a check that gross mixing or depletion has not invalidated the analysis. Electrode reactions are

`anode: Cu(s) → Cu²⁺ + 2e−`; `cathode: Cu²⁺ + 2e− → Cu(s)`.

Let `N=Q/(2F)` moles of copper be deposited at the cathode. Since the cation carries fraction t+ of the charge, the electrical migration contribution bringing Cu²⁺ into the cathode region is `t_+ Q/(2F)=t_+N`. Electrode reduction removes N. Therefore `Δn_Cu²⁺,cathode=−N+t_+N=−t_−N`, neglecting diffusion, convection and solvent-transport corrections. Sulfate migration away makes the corresponding neutral-salt decrease consistent with charge balance. At the copper anode, dissolution supplies N moles and cation migration removes t+N, giving `Δn_Cu²⁺,anode=+t_−N` in this idealised arrangement.

**Worked calculation.** Take Q=193.0 C and F=96,485 C mol⁻¹. `N=193/(2×96485)=1.000×10⁻³ mol` Cu. If corrected analysis finds a cathode-region loss of `6.00×10⁻⁴ mol` CuSO₄, then `t_−=0.600` and `t_+=0.400`. The anode region should gain approximately the same quantity of salt. Use amounts in the entire compartment, not just a concentration difference, when volume or solvent transfer changes.

Different electrode reactions produce different correction terms. For example inert electrodes can create H⁺ or OH⁻ as new species, invalidating the two-carrier accounting unless those products are included. Concentration gradients, density-driven mixing, electro-osmosis, water transport and electrode side reactions introduce errors. The simple t+N expression assumes an appropriate solvent-fixed frame and effectively uniform transport number during the measurement.

## 3. Moving boundary method

For cation transport, place a leading electrolyte containing the ion of interest next to an indicator electrolyte with a common anion and a less mobile cation. A sharp visible boundary is moved through a tube of calibrated cross-section by a measured current. In an HCl example, CdCl₂ can serve as indicator electrolyte, and the arrangement must avoid mixing through suitable density ordering and electrode choices. A coloured indicator may mark the interface; it should not significantly change the transport behaviour.

If the leading solution has cation molar concentration c, ionic charge magnitude z, and the interface travels distance L through a tube of area A in time Δt, then `cAL` moles of that cation are swept past the reference cross-section. Its charge is `zFcAL`, so

`t_+ = zFcAL/(IΔt) = zFcAL/Q`.

Use c in mol m⁻³, A in m², L in m and Q in coulombs; for nonconstant current integrate `Q=∫I dt`. The indicator must trail instead of overtaking the leading ion, the interface must remain sharp, and side reactions or diffusion must be sufficiently small for its motion to represent migration. Determine cross-sectional area, electrolyte concentrations and temperature carefully.

**Worked calculation.** In 0.0100 mol L⁻¹ HCl, let tube area be 0.100 cm², boundary displacement 5.00 cm, and charge 1.00 C. Volume swept is 0.500 cm³ = 0.000500 L; this contains `5.00×10⁻⁶ mol H⁺` and charge `0.4824 C`. Thus `t_H+≈0.482` for this illustrative dataset. The numerical value is hypothetical, not a claim about measured HCl transport.

## 4. Electrolyte concentration cells: specify the electrodes

Consider a 1:1 electrolyte MCl with the same pure metal M electrodes and activities increasing from left to right:

`M(s) | MCl(a₁) | MCl(a₂) | M(s)`, with `a₂>a₁`.

The vertical line between solutions represents a direct junction. Denote mean ionic activity by `a±` and take the right electrode potential relative to left. Both electrodes are reversible to M⁺, the temperature is uniform, no side reactions occur, and a simple binary-electrolyte liquid-junction model applies. Concentration means activity in the logarithms; replacing it by molarity is a dilute approximation.

For an idealised comparison cell **without transference**, where the junction contribution is eliminated or a properly constructed no-transference cell is used, the 1:1 Nernst result is `E_no=(RT/F)ln(a±,2/a±,1)`. Expressing the cation-electrode contribution directly in terms of mean ionic activity requires a compatible single-ion activity convention or the simplifying assumption that the cation and mean activity ratios coincide; individual-ion activities and junction-potential separation are convention-dependent. In the idealised direct-junction model, liquid-junction field and electrode potentials together give

`E_with=(2RT/F)∫[a±,1→a±,2] t_− d ln a±`.

If t− is effectively constant, `E_with=2t_−(RT/F)ln(a±,2/a±,1)` and the junction contribution in the same sign convention is `E_j=E_with−E_no=(t_−−t_+)(RT/F)ln(a±,2/a±,1)`. One way to see the factor is that the electrode contribution supplies the `RT/F` logarithm while the diffusion potential adds `(t_−−t_+)RT/F` times the logarithm, giving `1+t_−−t_+=2t_−`. The transport number appearing here is the **anion** because the electrodes are reversible to the cation; changing electrodes or cell orientation changes the expression and signs. t± may vary with activity, in which case retain the integral. Real junctions are transport systems; the junction potential can depend on the model, composition profile and experimental setup and is not a universal equilibrium state function.

**Worked calculation.** At 298.15 K, an activity ratio of 10 gives `E_no=0.05916 V`. If t−≈0.60 throughout this range, `E_with≈2(0.60)(0.05916)=0.0710 V` and `E_j≈+0.0118 V` under the stated right-minus-left convention. Reversing the electrodes reverses the signed EMF. When t+=t−=0.5, this simplified junction correction vanishes. A salt bridge such as concentrated KCl often reduces junction potentials because its ions have similar mobilities, but does not guarantee zero.
