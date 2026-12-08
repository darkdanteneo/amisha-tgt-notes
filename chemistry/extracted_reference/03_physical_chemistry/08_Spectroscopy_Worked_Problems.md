# Spectroscopy: worked interpretation problems

These examples use individual pages extracted with PyMuPDF, then checked against the source where the structure was graphical. Exact PDF page numbers below are one-based. Relative intensities, chemical shifts and absorption frequencies vary with conditions; examples illustrate interpretation rather than a guarantee of unique identification.

## 1. A mass-88 compound with three proton signals

The local e-PG Pathshala [combined-problems module I, PDF page 6, Q7](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/29_M-29._Combined_problem_on_UV,_IR,_1H_NMR,_13C_NMR_and_Mass-_Part_I.pdf) gives molecular mass 88 and proton NMR δ 1.22 (triplet, 3H), 2.00 (singlet, 3H), 3.99 (quartet, 2H).

1. The 3H triplet and 2H quartet suggest an ethyl group: each methyl proton is coupled to two equivalent methylene neighbours, and each methylene proton to three methyl neighbours. A common J value would support this pairing.
2. A methylene at δ≈4 is consistent with an ethyl group attached to oxygen. The 3H singlet near δ 2 is consistent with a methyl adjacent to a carbonyl and having no neighbouring hydrogen across that carbonyl.
3. Ethyl acetate, `CH₃COOCH₂CH₃`, has formula C₄H₈O₂, nominal mass 88 and the proposed environments. IR carbonyl and ester C–O absorptions, plus a suitable mass spectrum, would provide independent support.

The even nominal mass excludes an **odd** number of nitrogen atoms for the applicable molecular-ion form; it does not prove nitrogen is absent or exclude two nitrogens. NMR alone with mass is generally insufficient for an unconditional unique assignment.

## 2. Diol with three carbon environments

The same module, [PDF page 6, Q6](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/29_M-29._Combined_problem_on_UV,_IR,_1H_NMR,_13C_NMR_and_Mass-_Part_I.pdf), gives C₄H₁₀O₂, IR around 3400 cm⁻¹, carbon signals at δ 66, 37 and 17 ppm, and a proton doublet for 3H plus an apparent octet for 1H.

DBE = `(2C+2−H)/2 = (8+2−10)/2 = 0`, so a neutral acyclic saturated structure is consistent. The 3400 cm⁻¹ band supports O–H; the δ 66 carbon is compatible with CH₂OH. Three carbon environments for four carbons suggest a pair of equivalent carbons. The proposed structure is `HOCH₂–CH(CH₃)–CH₂OH` (2-methylpropane-1,3-diol). Two equivalent CH₂OH groups explain one carbon signal; the methine and methyl account for the other two. The methyl is split by the adjacent methine into a doublet. Coupling of the methine to three methyl and four methylene hydrogens can resemble eight lines **if the coupling constants happen to be sufficiently similar**; in general it is a more complicated multiplet. Exchangeable OH signals may broaden and are not reliably predicted by n+1.

![Source's proposed diol and carbon chemical shifts](images/spectroscopy_diol_structure.png)

Figure: e-PG Pathshala module I, PDF page 6, Q6; source page crop rendered using PyMuPDF. The two δ 66 labels represent the equivalent CH₂OH carbons.

## 3. Distinguish propanal and propanone

Adapted from [combined-problems module II, PDF page 7, Q8](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/30_M-30._Combined_problem_on_UV,_IR,_1H_NMR,_13C_NMR_and_Mass_-_Part_II.pdf). Both C₃H₆O isomers have one degree of unsaturation and show carbonyl IR absorption; that fact alone is insufficient. Propanal has three proton environments, including a characteristic aldehydic proton often near δ 9–10 ppm, whereas symmetric propanone has one methyl proton environment and ordinarily one singlet integrating to 6H. Propanal also has three distinct carbons; propanone has two. Use all available evidence, since aldehydic CH splitting and chemical shift depend on conditions.

## 4. Acetone electronic transitions

[Module II, PDF page 4, Q2](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/30_M-30._Combined_problem_on_UV,_IR,_1H_NMR,_13C_NMR_and_Mass_-_Part_II.pdf) associates the weaker 280 nm absorption with n→π* and the stronger 190 nm band with π→π*. Since energy is inversely proportional to wavelength, the 190 nm transition has higher energy. If ε values and path lengths are the same as assumed by Beer–Lambert, the band with larger ε is more intense; numerical ε and maxima depend on solvent and experimental conditions.

## 5. Homonuclear diatomic molecules and isotope patterns

[Module II, PDF page 4, Q3](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/30_M-30._Combined_problem_on_UV,_IR,_1H_NMR,_13C_NMR_and_Mass_-_Part_II.pdf): H₂, N₂, O₂ and Cl₂ each have one vibrational normal mode, but stretching preserves zero dipole moment, so their fundamental stretches are IR inactive in the electric-dipole approximation. Their polarisability changes with bond length, so they may be Raman active. Linearity by itself does not make a molecule IR inactive: HCl is linear and its stretching dipole changes.

For a molecule containing one bromine atom, [module I, PDF page 7, Q9](../../raw_data/02_organic_chemistry/epgp/P12_Organic_Spectroscopy/29_M-29._Combined_problem_on_UV,_IR,_1H_NMR,_13C_NMR_and_Mass-_Part_I.pdf) identifies two molecular-ion isotope peaks separated by 2 Da and of approximately equal intensity. Verify that the pair belongs to the same molecular ion or fragment and consider other isotope contributions. One chlorine atom instead commonly gives an approximate 3:1 pattern.

## 6. Formula to structure: a reliable sequence

For C,H,N and halogens X, `DBE=(2C+2+N−H−X)/2`; O and S do not enter this common valence formula. Determine whether the recorded ion is M+·, [M+H]+ or another adduct; use isotope pattern and exact mass to constrain formula. Use DBE to count rings plus π bonds, IR to identify groups, ¹H NMR shifts/integrals/coupling to assemble fragments, and ¹³C NMR equivalence and shifts as an independent check. UV indicates accessible chromophores or conjugation; fragment ions test substructures. Confirm all atoms, total proton count, multiplicities and possible competing isomers before assigning a structure.
