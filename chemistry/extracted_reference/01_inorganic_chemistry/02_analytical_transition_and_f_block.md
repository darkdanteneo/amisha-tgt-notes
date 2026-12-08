# Data analysis, 3d elements, lanthanoids and actinoids

Syllabus items iv–vi. Formulas below specify assumptions because the same measurement can call for different statistical tests.

## Analytical measurements and errors

Accuracy is closeness to a reference value; precision is closeness among replicate results. Systematic error shifts results in a direction (calibration, method bias, reagent blank, analyst technique); random error produces scatter. Gross errors are mistakes, not automatically corrected by taking many replicates. Calibration against appropriate standards, blanks, method recovery, clean equipment and independent checks reduce or reveal bias; replication estimates random variability.

For n observations: `x̄ = Σxi/n`; sample variance `s² = Σ(xi − x̄)²/(n−1)`; sample standard deviation `s = √s²`; relative standard deviation `100s/|x̄|` percent. The standard error of the mean is `s/√n`. Example for 9.8, 10.0, 10.2: mean 10.0, sample s = 0.2, standard error ≈ 0.115. A two-sided confidence interval for the population mean when normality and independent observations are reasonable is `x̄ ± t_(1−α/2,n−1) s/√n`. More replicates shrink the random-error interval but do not remove systematic error.

For independent small uncertainties, addition/subtraction: `u_z² = u_x² + u_y²`; multiplication/division: `(u_z/z)² = (u_x/x)² + (u_y/y)²`. For `z = x^a y^b`, square relative uncertainty is `a²(u_x/x)² + b²(u_y/y)²`. Correlated variables require covariance terms.

The two-variance F test uses `F = s1²/s2²`, conventionally larger divided by smaller, and appropriate numerator/denominator degrees of freedom and significance level. A one-sample t test uses `t = |x̄ − μ0|/(s/√n)`, df n−1. For paired results compute within-pair differences `di`, then test `t = |d̄|/(sd/√n)`; pairing matters when common conditions affect each pair. A nonsignificant result is not proof that values are identical; check assumptions and table convention.

Dixon's Q test for a single suspected extreme value in a suitably small sample uses `Q = gap/range`; compare with the appropriate table for sample size and confidence. It is not a license to discard inconvenient points: document experimental grounds and evaluate the effect with and without the point. One local [collected reference](../../raw_data/01_inorganic_chemistry/specialized_topics/4d_2.5d_Q_test_data_rejection.md) defines d as the mean absolute deviation of retained observations, and compares a suspect's distance from that retained mean with 2.5d or 4d. Example: retained values 9.8, 10.0, 10.2 have mean 10.0 and `d = (0.2+0+0.2)/3 ≈ 0.133`; a suspect 10.6 differs by 0.6 ≈ 4.5d and meets either stated threshold. This is a classroom heuristic, not a universally calibrated confidence test: definitions and cutoffs vary, so apply the convention stated in the question and do not assume that 4d guarantees a particular confidence level.

Ordinary least squares for `y = a + bx` minimizes `Σ(yi − a − bxi)²`. `b = Σ(xi−x̄)(yi−ȳ)/Σ(xi−x̄)²`, `a = ȳ − bx̄`. Calibration assumes an appropriate linear region and that the fitted error model is suitable; do not extrapolate casually or infer causation from correlation.

## First transition series

Near-energy ns and (n−1)d orbitals support multiple oxidation states. Remove 4s electrons before 3d when forming cations: Fe [Ar]3d6 4s2 → Fe2+ [Ar]3d6, Fe3+ [Ar]3d5. Cr(II/III/VI), Fe(II/III), Co(II/III), Ni(II) and Cu(I/II) are common examples; which is stable depends on ligand, solvent and pH. Colors can arise from d–d or charge-transfer transitions; d0/d10 ions are not guaranteed colorless if charge transfer occurs. Many complexes are paramagnetic. Approximate spin-only magnetic moment `μ ≈ √[n(n+2)] BM` for n unpaired electrons; orbital contributions may matter. Variable oxidation states and adsorption explain many catalytic applications.

Chromate–dichromate equilibrium is pH-dependent: `2 CrO4²− + 2 H+ ⇌ Cr2O7²− + H2O` (yellow → orange on acidification). In acid dichromate is an oxidant: `Cr2O7²− + 14 H+ + 6 e− → 2 Cr3+ + 7 H2O`. Purple permanganate is reduced in acidic solution by `MnO4− + 8 H+ + 5e− → Mn2+ + 4 H2O`; in neutral or weakly alkaline media MnO2 commonly forms and in sufficiently alkaline conditions manganate may form. Products must be tied to conditions. Potassium dichromate can be prepared industrially from chromite via chromate; permanganate can be made from MnO2 via alkaline oxidation to manganate followed by conversion to permanganate.

K4[Fe(CN)6] contains Fe(II), six cyanide ligands and a low-spin d6 ion; it is called potassium hexacyanidoferrate(II), not a source of free cyanide under every condition. Sodium nitroprusside is commonly written Na2[Fe(CN)5NO]·2H2O and gives a violet response with sulfide in suitable solution. [Co(NH3)6]Cl3 contains the octahedral complex cation [Co(NH3)6]3+ and three counterions. Sodium hexanitritocobaltate(III), Na3[Co(NO2)6], can act as a reagent for K+ under suitable conditions, precipitating sparingly soluble potassium-containing cobaltinitrite.

Chromium(VI) plus acidified hydrogen peroxide gives a transient blue peroxo species commonly formulated CrO5, extractable into ether under prescribed conditions. Its stability is limited. Reactions of Cr(VI) compounds, peroxides, cyanide complexes and nitroprusside must be considered in the context of a supervised laboratory procedure.

In a Latimer diagram adjacent standard reduction potentials apply to the written species and the specified medium. If `A → B` involves n1 electrons at E1 and `B → C` involves n2 at E2, their combined potential is `(n1 E1 + n2 E2)/(n1+n2)` because standard Gibbs energies, not potentials directly, add. For `A → B → C`, B is thermodynamically prone to disproportionation under standard conditions if Eright > Eleft. Actual concentrations, pH and kinetics can change the outcome.

## Lanthanoids and actinoids

Lanthanoid atoms approximately fill 4f, while actinoids fill 5f; individual neutral configurations have exceptions. The dominant lanthanoid aqueous state is +3. Ce(IV), Eu(II) and Yb(II) are useful cases where other states can be stabilized; 4f0, 4f7 and 4f14 arrangements help explain some preferences but are not the sole factor. Many Ln3+ ions are colored by weak f–f absorption and paramagnetic if f electrons are unpaired. Shielded 4f orbitals give relatively narrow bands; spin-only moments alone are often insufficient because orbital angular momentum is important.

Lanthanoid contraction is the general decrease in Ln3+ radii across the series caused by imperfect shielding by added 4f electrons as nuclear charge increases. It contributes to close 4d/5d homolog sizes and makes separation of adjacent lanthanoids difficult. Actinoids are all radioactive and show a wider range of oxidation states, particularly earlier members, as 5f/6d/7s energies are comparable; 5f electrons are generally less shielded than 4f and can participate more in bonding.

Ion-exchange separation: load a mixture of Ln3+ onto a cation exchanger, then elute with an appropriate complexing agent at controlled pH. Slight differences in conditional complex stability and resin affinity give different migration rates; collect and identify separate fractions. The ordering depends on resin and eluent conditions rather than a universal elution rule.

## Local sources and coverage

- e-PG Pathshala, [Evaluation and processing of analytical data](<../../raw_data/01_inorganic_chemistry/epgp/Analyt_P01_Fundamentals/39_M-39._Evaluation_and_processing_of_analytical_data.pdf>), especially PDF pp. 6–12. Verify each rejection criterion against the examination's intended convention.
- Saito, [transition-metal chemistry](<../../raw_data/01_inorganic_chemistry/lt_inorganic_saito/07_6_Chemistry_of_Transition_Metals.md>) and [lanthanoids and actinoids](<../../raw_data/01_inorganic_chemistry/lt_inorganic_saito/08_7_Lanthanoids_and_Actinoids.md>). The latter contains a contradictory claim that promethium forms a stable isotope; **promethium has no stable isotope**. Raw-source claims should not be accepted uncritically.
- **Gaps:** individual detailed preparations/reactions for all named complexes, numerical Mn/Fe/Cu Latimer diagrams and full worked statistical tables need further extraction and cross-checking.
