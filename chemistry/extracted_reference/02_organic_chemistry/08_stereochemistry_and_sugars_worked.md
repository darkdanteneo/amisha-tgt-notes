# Worked stereochemistry and carbohydrate configuration

Targeted sources: [P01 M20, erythro/threo, PDF pp. 3–5](<../../raw_data/02_organic_chemistry/epgp/P01_Organic_I_Bonding_Stereo/20_M-20._Threo_and_erythro_ismores.pdf>); [P01 M21, resolution, PDF pp. 3–5](<../../raw_data/02_organic_chemistry/epgp/P01_Organic_I_Bonding_Stereo/21_M-21._Methods_of_resolution.pdf>); [P01 M29, allenes, PDF pp. 3–5](<../../raw_data/02_organic_chemistry/epgp/P01_Organic_I_Bonding_Stereo/29_M-29._Chirality_Axis-_Stereochemistry_of_Allenes.pdf>); [Morsch chapter 5, stereochemistry and resolution](<../../raw_data/02_organic_chemistry/lt_organic_morsch/06_5_Stereochemistry_at_Tetrahedral_Centers.md>); [Morsch chapter 25, carbohydrates](<../../raw_data/02_organic_chemistry/lt_organic_morsch/26_25_Biomolecules-_Carbohydrates.md>). File pages count from the first page of each PDF.

## Fischer projections: a reliable sequence

In a Fischer projection, horizontal bonds point toward the observer and vertical bonds point away. Put the most oxidized carbon near the top for ordinary sugar drawings. Rotating a Fischer projection **180° in the page** preserves configuration; rotating it 90° changes the represented configuration. Swapping any two substituents at a centre inverts its configuration; two swaps restore it.

To assign R/S, (1) rank substituents using CIP atomic number and subsequent atoms; (2) read the sequence 1→2→3; (3) if priority 4 is on a vertical bond, clockwise is R; if priority 4 is on a horizontal bond, reverse that result. Always compare atom lists at the first difference; an aldehyde carbon is treated as bonded to O, O, H for this comparison.

**Example: D-glyceraldehyde.**

```text
   CHO                 vertical = behind
    |                  horizontal = toward
H — C — OH
    |
  CH2OH
```

Priorities at C2: OH (O) = 1; CHO carbon attached to O,O,H = 2; CH₂OH carbon attached to O,H,H = 3; H = 4. The 1→2→3 order on the page is anticlockwise, but H points toward us, so reverse: **R**. D designation here comes from OH at the right on the reference stereocentre. It is not a general claim that every D sugar has R at every stereocentre.

## Erythro, threo, enantiomers and meso

For a molecule with adjacent stereocentres bearing a comparable pair of groups, place the carbon chain vertically in a Fischer projection. The comparable groups on the same side are called erythro; on opposite sides, threo. This is a relative-configuration convention, not a general synonym for R,R or R,S.

```text
 D-erythrose                D-threose
     CHO                        CHO
      |                          |
 H — C — OH                OH — C — H
      |                          |
 H — C — OH                 H — C — OH
      |                          |
    CH2OH                      CH2OH
```

In D-erythrose, the two specified OH groups point to the same side; in D-threose, opposite sides. Each has a mirror-image L enantiomer; D-erythrose and D-threose are diastereomers. The maximum for two stereocentres is four configurations, but an internal symmetry plane can reduce the number in other molecules, producing an achiral meso form. Example: meso-tartaric acid has stereocentres but its mirror image is superimposable; it is not a racemate.

## Optical rotation and resolution

Specific rotation is `[α]ᵀ_λ = αobs/(l c)`, with `l` in dm and `c` in g/mL; record solvent, temperature and wavelength. A racemate has 50% each enantiomer and zero net rotation under these conditions. A pure enantiomer can have either sign; (+)/(−) are experimental rotation signs, distinct from D/L and R/S.

**Worked calculation:** a 1 dm tube containing 0.10 g/mL gives `αobs = +0.80°`. The specific rotation of the sample is `+0.80/(1 × 0.10) = +8.0°`. If the pure (+) enantiomer has `[α] = +20.0°` under identical conditions and only two enantiomers are present, ee = `8/20 × 100 = 40%`; composition is 70% (+), 30% (−). Optical purity and ee coincide in this ideal two-enantiomer case with no other optically active substances and matching conditions.

**Diastereomeric-salt resolution:** combine a racemic carboxylic acid `(R)-A + (S)-A` with one enantiomer of a chiral base `(S)-B`. The salts `(R)-A·(S)-B` and `(S)-A·(S)-B` are diastereomers and can have different solubilities. Fractional crystallization can enrich one; acidification then liberates the corresponding acid enantiomer and allows recovery of the resolving agent. One crystallization need not produce pure material. Other approaches include chiral chromatography and enzyme-based kinetic resolution. Mechanical separation of enantiomorphic crystals is exceptional and requires a suitable conglomerate; it is not a universal property of racemates. [P01 M21, pp. 4–5](<../../raw_data/02_organic_chemistry/epgp/P01_Organic_I_Bonding_Stereo/21_M-21._Methods_of_resolution.pdf>).

## Axial chirality: allenes and biphenyls

Allene has an sp central carbon and two mutually perpendicular π bonds; the substituent plane at one terminal carbon is perpendicular to that at the other. For `abC=C= Ccd` (spaced only for legibility), each terminal carbon must bear two different groups (`a ≠ b` and `c ≠ d`) for the simple substituted allene to have an axis of chirality. Example **2,3-pentadiene**, `CH₃CH=C=CHCH₃`, has H and CH₃ at each terminal carbon and can exist as axial enantiomers. Allene `CH₂=C=CH₂` is achiral because each end has identical substituents. Three-dimensional drawings are needed to assign axial Rₐ/Sₐ reliably; the mere presence of an allene does not guarantee chirality. [P01 M29, pp. 3–5](<../../raw_data/02_organic_chemistry/epgp/P01_Organic_I_Bonding_Stereo/29_M-29._Chirality_Axis-_Stereochemistry_of_Allenes.pdf>).

For suitably ortho-substituted biphenyls, steric hindrance twists the rings and can make rotation about the aryl–aryl bond slow enough to isolate atropisomeric enantiomers. Different substituent arrangements on each ring are required to eliminate relevant symmetry. Twisting alone is not sufficient proof of configurationally stable, isolable enantiomers; the rotational barrier and timescale matter. See local [axial chirality topic](../../raw_data/02_organic_chemistry/specialized_topics/Axial_chirality.md).

## D-glucose and D-fructose configurations

```text
 D-glucose                    D-fructose
    CHO                         CH2OH
     |                            |
 H — C — OH                      C=O
     |                            |
 OH— C — H                  OH — C — H
     |                            |
 H — C — OH                  H — C — OH
     |                            |
 H — C — OH                  H — C — OH
     |                            |
   CH2OH                         CH2OH
```

Glucose is an aldohexose: the C1 aldehyde is at the top and the C2–C5 OH pattern is **right–left–right–right**. Fructose is a ketohexose: C2 is ketone and the C3–C5 OH pattern is **left–right–right**. Both are D because the OH at the highest numbered stereocentre (C5) is on the right. Open-chain D-glucose is `(2R,3S,4R,5R)`; open-chain D-fructose is `(3S,4R,5R)`. These R/S assignments use the stated structures and numbering, and do not apply unchanged to every ring stereocentre after cyclization.

**Worked C2 assignment in D-glucose:** OH has priority 1 and H priority 4. Between carbon chains, the C1 aldehyde side is `[O,O,H]`; the C3 side starts `[O,C,H]`, so C1 is priority 2 and C3 priority 3. On the drawing 1→2→3 is anticlockwise, but H points toward us, so reverse to R. Repeat independently for other stereocentres: never copy a D/L sign as an R/S assignment. [Morsch carbohydrate §§25.2–25.4](<../../raw_data/02_organic_chemistry/lt_organic_morsch/26_25_Biomolecules-_Carbohydrates.md>).

## Ring formation, anomers and reducing behaviour

For D-glucose, C5 OH attacks C1 aldehyde to give a six-membered cyclic hemiacetal, D-glucopyranose; C1 is the anomeric carbon. In a conventional Haworth with ring oxygen at upper right and C5–CH₂OH up, Fischer groups on the right point down, those on the left point up. Thus C2 OH down, C3 OH up and C4 OH down. At C1, α has anomeric OH down (trans to CH₂OH) and β has OH up (cis). The ring is not actually flat: conformations such as a chair affect substituent orientation.

Fructose can cyclize when an OH attacks its C2 ketone to form a hemiketal; fructofuranose is a five-membered ring, fructopyranose a six-membered ring. The anomeric carbon is C2. α/β distinguish the relative configuration at this new centre; do not confuse these anomers with enantiomers. In water, α and β interconvert through an open-chain form, changing optical rotation until equilibrium: **mutarotation**.

Free hemiacetal or hemiketal anomeric centres can equilibrate with open forms. Glucose reduces Tollens/Benedict reagents. Fructose is also a reducing sugar in alkaline test conditions because enediol-mediated isomerization can yield aldoses; its ketose class does not automatically make the test negative. Sucrose's glycosidic linkage joins both anomeric carbons and is nonreducing; lactose and maltose retain an anomeric centre and are reducing.

## Ascending, descending and epimers

**Kiliani–Fischer extension:** cyanide adds to an aldose carbonyl; the newly formed cyanohydrin centre can have either configuration. Transforming the nitrile into an aldehyde gives two aldoses one carbon longer that differ at the newly formed C2: C2 epimers. Example D-arabinose → D-glucose + D-mannose by this configuration relationship. Because the starting D sugar is already chiral, these two cyanohydrins and product sugars are **diastereomers**, not a racemic pair. The local Morsch text incorrectly calls the cyanohydrin pair racemic; its structural example should be read with this correction. [Morsch chapter 25, §25.6](<../../raw_data/02_organic_chemistry/lt_organic_morsch/26_25_Biomolecules-_Carbohydrates.md>).

**Ruff degradation:** oxidize an aldose to an aldonic acid, then perform oxidative decarboxylation to remove its original aldehyde carbon. D-glucose and its C2 epimer D-mannose both yield D-arabinose because the differing C2 stereocentre becomes the new aldehyde carbon and loses stereogenicity. **Wohl degradation** instead forms an aldoxime, dehydrates and eliminates HCN to shorten the chain. These are different reagent sequences that reach the same carbon-count objective.

Epimers differ at exactly one stereogenic centre in a specified constitutional skeleton: D-glucose/D-mannose are C2 epimers, D-glucose/D-galactose C4 epimers. α- and β-D-glucopyranose are anomers, specifically epimers at the anomeric carbon. A cyclic/open-chain equilibrium can contain several forms, so a single Haworth structure should not be mistaken for the sole solution species.
