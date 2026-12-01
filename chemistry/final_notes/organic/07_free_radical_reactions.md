# 07. Free-radical reactions

## Radical structure, stability and reaction classes

- A carbon radical has one unpaired electron and is paramagnetic (it is attracted to a magnetic field).
  - It is commonly near-trigonal planar (`sp²`-like), with one electron in a singly occupied molecular orbital (SOMO), usually a p-like orbital. A constrained radical can be pyramidal.
  - Many carbon radicals invert rapidly, so a stereogenic radical often loses configuration.
- **Stability:** resonance (allylic / benzylic), hyperconjugation and suitable electron-donating or electron-withdrawing substituents can stabilize a radical.
  - Qualitative order: `benzylic/allylic > 3° > 2° > 1° > methyl`.
  - Vinyl / aryl radicals are relatively difficult to form.
- **C–H bond-dissociation enthalpy** is the energy needed to break a C–H bond. A lower value usually means easier H-atom removal and a more stable product radical.
  - Check the structure and resonance before using a single stability order.
- Radical reactions include atom transfer/substitution, addition to π bonds, coupling, fragmentation/decarboxylation and chain polymerization.
  - Radical chains have **initiation, propagation, termination**.

![Free-radical chain sequence](images/07_radical_chain.svg)

## Alkane halogenation: chain mechanism and selectivity

- **Initiation:** `X₂ —hν/Δ→ 2 X•` (or initiator homolysis).
- **Propagation:** `X• + R–H → H–X + R•`; then `R• + X₂ → R–X + X•`.
- **Termination:** radical combination, e.g. `R• + X• → R–X`, `R• + R• → R–R`, or `X• + X• → X₂`.
- Radical halogenation:
  - Fluorination: very exothermic and difficult to control.
  - Chlorination: fast and less selective.
  - Bromination: slower and more selective.
  - Iodination: generally unfavourable/reversible.
- In typical alkane H-abstraction, `Br•` is much more selective than `Cl•`.
- Estimate each product amount as **number of equivalent H atoms × relative abstraction rate**.
  - Divide each result by the total to get the product proportions.
  - Do not use reactivity order alone.
- **Example method (2-methylbutane):** count each distinct 1° / 2° / 3° H set, multiply by its abstraction factor, then normalize.
  - Chlorination gives a broader mixture; bromination emphasizes the most stable radical site.
- **Worked chlorination check (illustrative; 2-methylbutane):** use relative `1°:2°:3°` abstraction rates `1:3.8:5.0`.
  - Six primary H on the two equivalent methyls attached to C2: weight `6`.
  - Three terminal methyl H: weight `3`.
  - Two secondary C3 H: weight `2×3.8 = 7.6`.
  - One tertiary C2 H: weight `5`; total weight `21.6`.
  - Approximate product shares: 1-chloro-2-methylbutane 28%; 1-chloro-3-methylbutane 14%; 2-chloro-3-methylbutane 35%; 2-chloro-2-methylbutane 23%.
  - Statistical estimates only; actual composition depends on conditions and secondary reactions.
- **Hammond postulate:** the transition state resembles the species closest to it in energy.
  - Exothermic chlorination: early, reactant-like transition state → less selective.
  - Endothermic bromination: later, more radical-like transition state → more selective.

## Aromatic homolytic substitution and neighbouring assistance

- `Ar•` or `R•` can add to an aromatic ring → cyclohexadienyl (σ) radical → H-atom loss/oxidation restores aromaticity.
  - This is homolytic aromatic substitution (`S_HAr`), unlike EAS, which loses `H⁺`.
- Regioselectivity depends on which σ-radical is stabilized; substituted arenes may give mixtures.
  - If addition is rate-limiting, a large primary H/D kinetic isotope effect is not expected.
- **Radical neighbouring-group participation (NGP):** adjacent bond / group stabilizes the developing radical or forms a bridged radical.
  - β-Halo participation can form a bridged halogen radical and give retention.
  - β-Aryl participation can give a spiro-cyclohexadienyl radical and 1,2-aryl migration.
- Radical NGP is supported by rate acceleration and altered product stereochemistry; distinguish it from a carbocationic phenonium-ion pathway by radical conditions/evidence.

## Bridgehead and attacking-radical reactivity; solvent effects

- **Bridgehead reactivity:**
  - A bridgehead carbocation is strongly disfavoured if the cage prevents planarization.
  - A radical tolerates pyramidal geometry better, so bridgehead radical formation/reaction is possible.
  - Rates still depend on cage strain, bond strength and radical stability.
- **Radical polarity:** substituents / SOMO energy make radicals relatively nucleophilic or electrophilic.
  - Nucleophilic carbon radicals tend to add to electron-poor π systems.
  - Electrophilic radicals (e.g. halogen / peroxyl) tend to react with electron-rich π systems or abstract H from suitable donors.
  - These are trends, not universal rules.
- Neutral radical rates often depend less on solvent polarity than ionic reaction rates, but the solvent still matters:
  - Radicals formed close together can recombine inside the solvent cage before they escape. Higher viscosity can increase this cage recombination.
  - Ethers, toluene and other H donors can intercept radicals by H transfer.
  - Polar/H-bonding solvents can alter polar radical transition states and stabilize radical ions.
  - `CCl₄` can participate in atom transfer, so it is not always inert.
- Many chiral carbon radicals are approximately planar and lose configuration before capture.
- Rigid bridged radicals and neighbouring-group participation can retain stereochemical information.

## Named syllabus reactions

- Allylic halogenation (NBS; Wohl–Ziegler)
  - **Reagents / net change:** Alkene + NBS, `hν`/peroxide/AIBN → allylic bromide
  - **Key mechanism or exam cue:** NBS maintains low steady-state `Br₂`; allylic H abstraction → resonance-stabilized radical → Br transfer.
    - Low `Br₂` suppresses ionic addition across `C=C`.
    - Benzylic bromination is analogous.
- Aldehyde autoxidation
  - **Reagents / net change:** `2 RCHO + O₂ → 2 RCO₂H` (overall)
  - **Key mechanism or exam cue:** Acyl radical traps `O₂` to acylperoxyl radical/peracid; peracid reacts with another aldehyde. Oxygen/metal traces affect storage stability.
- Autoxidation of hydrocarbons
  - **Reagents / net change:** `RH + O₂ → ROOH`
  - **Key mechanism or exam cue:** `R• + O₂ → ROO•`; `ROO• + RH → ROOH + R•`.
    - Ethers (e.g. old THF/ether), allylic and benzylic sites are susceptible.
    - Hindered phenol antioxidants donate H and form resonance-stabilized phenoxyl radicals.
- Alkyne coupling
  - **Reagents / net change:** `2 RC≡CH + ½O₂ → RC≡C–C≡CR + H₂O`
  - **Key mechanism or exam cue:** Glaser: Cu(I)/amine/O₂; Eglinton: stoichiometric Cu(II) acetate; Hay: CuCl/TMEDA/O₂. Terminal alkynes give oxidative diyne coupling.
- Gomberg–Bachmann
  - **Reagents / net change:** `ArN₂⁺X⁻ + Ar′H + base → Ar–Ar′ + N₂`
  - **Key mechanism or exam cue:** Diazonium-derived `Ar•` adds to arene; rearomatization gives biaryl.
    - Yields/regioselectivity can be modest.
    - Pschorr is the intramolecular radical cyclization analogue.
- Hofmann–Löffler–Freytag
  - **Reagents / net change:** N-haloamine, strong acid, `hν`/Δ; then base → cyclic amine
  - **Key mechanism or exam cue:** N-centred radical performs intramolecular 1,5-H atom transfer to a δ-carbon; halogen transfer → δ-haloamine; base promotes ring closure, commonly a pyrrolidine.
- Hunsdiecker
  - **Reagents / net change:** `RCO₂Ag + Br₂ → RBr + CO₂ + AgBr`
  - **Key mechanism or exam cue:** Acyl hypobromite → acyloxy radical → rapid `CO₂` loss → `R•` abstracts Br.
    - Product has **one fewer carbon** than the acid.
    - Kochi: `RCO₂H + Pb(OAc)₄ + LiCl/LiBr → RCl/RBr + CO₂`; Barton decarboxylation can replace `CO₂H` by H.

## Fast mechanism checks

1. NBS plus light targets allylic/benzylic C–H; `Br₂/FeBr₃` instead gives electrophilic aromatic bromination.
2. If the product skeleton is one carbon shorter after carboxylate bromination, identify Hunsdiecker decarboxylation.
3. HLF is recognized by N-haloamine, strong acid, intramolecular 1,5-H transfer and final five-membered-ring closure.
4. An aromatic radical attack first makes a σ-radical; rearomatization removes H•/an electron-proton equivalent, not simply H⁺ as in EAS.
5. **NBS product check:** cyclohexene + NBS, light → 3-bromocyclohex-1-ene by allylic H replacement; C=C remains. Direct bromine addition instead makes a vicinal dibromide and consumes C=C.

## Syllabus coverage check

- Radical geometry, stability, radical-reaction types and chain substitution: opening sections.
- Aromatic homolytic substitution and radical neighbouring-group assistance: dedicated section.
- Bridgehead substrate reactivity, attacking-radical polarity and solvent effects: dedicated section.
- NBS allylic halogenation, aldehyde oxidation, autoxidation, alkyne coupling, Gomberg–Bachmann, HLF and Hunsdiecker: reaction table.

**Sources:** [chapter outline](../../organic_outline/07_free_radical_reactions.md); e-PG Pathshala P05 M08 and P09 M05; [Gomberg–Bachmann](../../raw_data/02_organic_chemistry/specialized_topics/Gomberg–Bachmann_reaction.md), [Hofmann–Löffler](../../raw_data/02_organic_chemistry/specialized_topics/Hofmann–Löffler_reaction.md), [Hunsdiecker](../../raw_data/02_organic_chemistry/specialized_topics/Hunsdiecker_reaction.md); [Morsch, overview of reactions](../../raw_data/02_organic_chemistry/lt_organic_morsch/07_6_An_Overview_of_Organic_Reactions.md).
