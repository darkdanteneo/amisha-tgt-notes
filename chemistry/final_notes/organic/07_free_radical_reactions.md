# 07. Free-radical reactions

## Radical structure, stability and reaction classes

- Carbon radical: one unpaired electron; paramagnetic.
  - Usually near-trigonal planar (`sp²`-like); one electron in SOMO, usually p-like. Constrained radicals may be pyramidal.
  - Rapid inversion in many carbon radicals → frequent loss of configuration.
- **Stability:** resonance (allylic/benzylic), hyperconjugation and suitable electron-donating/withdrawing substituents stabilize radicals.
  - Qualitative order: `benzylic/allylic > 3° > 2° > 1° > methyl`.
  - Vinyl/aryl radicals: relatively difficult to form.
- **C–H bond-dissociation enthalpy:** C–H bond-breaking energy. Lower value usually → easier H removal, more stable product radical.
  - Check structure/resonance before applying stability order.
- Radical reactions: atom transfer/substitution, π addition, coupling, fragmentation/decarboxylation, chain polymerization.
  - Radical chain: **initiation → propagation → termination**.

![Free-radical chain sequence](images/07_radical_chain.svg)

## Alkane halogenation: chain mechanism and selectivity

- **Initiation:** `X₂ —hν/Δ→ 2 X•` (or initiator homolysis).
- **Propagation:** `X• + R–H → H–X + R•`; then `R• + X₂ → R–X + X•`.
- **Termination:** radical combination, e.g. `R• + X• → R–X`, `R• + R• → R–R`, or `X• + X• → X₂`.
- Radical halogenation:
  - Fluorination: very exothermic, difficult to control.
  - Chlorination: fast and less selective.
  - Bromination: slower and more selective.
  - Iodination: generally unfavourable/reversible.
- Alkane H-abstraction: `Br•` much more selective than `Cl•`.
- Product fraction: $x_i=\dfrac{n_i k_i}{\sum_j n_j k_j}$; $n_i$ = equivalent H count, $k_i$ = relative abstraction rate.
  - Multiply $x_i$ by 100 for percentage.
  - Reactivity order alone is insufficient.
- **Example method (2-methylbutane):** count distinct 1°/2°/3° H sets × abstraction factor; normalize.
  - Chlorination: broader mixture; bromination favours most stable radical site.
- **Worked chlorination check (illustrative; 2-methylbutane):** use relative `1°:2°:3°` abstraction rates `1:3.8:5.0`.
  - Six primary H on the two equivalent methyls attached to C2: weight `6`.
  - Three terminal methyl H: weight `3`.
  - Two secondary C3 H: weight `2×3.8 = 7.6`.
  - One tertiary C2 H: weight `5`; total weight `21.6`.
  - Approximate product shares: 1-chloro-2-methylbutane 28%; 1-chloro-3-methylbutane 14%; 2-chloro-3-methylbutane 35%; 2-chloro-2-methylbutane 23%.
  - Statistical estimates; actual composition depends on conditions/secondary reactions.
- **Hammond postulate:** transition state resembles nearest-in-energy species.
  - Exothermic chlorination: early reactant-like TS → less selective.
  - Endothermic bromination: later radical-like TS → more selective.

## Aromatic homolytic substitution and neighbouring assistance

- `Ar•`/`R•` + aromatic ring → cyclohexadienyl (σ) radical → H-atom loss/oxidation → aromaticity.
  - This is homolytic aromatic substitution (`S_HAr`), unlike EAS, which loses `H⁺`.
- Regioselectivity: σ-radical stability; substituted arenes may give mixtures.
  - Rate-limiting addition → large primary H/D kinetic isotope effect not expected.
- **Radical neighbouring-group participation (NGP):** adjacent bond/group stabilizes developing radical or forms bridged radical.
  - β-Halo participation → possible bridged halogen radical and retention.
  - β-Aryl participation → possible spiro-cyclohexadienyl radical and 1,2-aryl migration.
- Radical NGP evidence: rate acceleration, altered product stereochemistry; distinguish carbocationic phenonium pathway via radical conditions/evidence.

## Bridgehead and attacking-radical reactivity; solvent effects

- **Bridgehead reactivity:**
  - Bridgehead carbocation strongly disfavoured if cage prevents planarization.
  - Radicals better tolerate pyramidal geometry → bridgehead radical formation/reaction possible.
  - Rates also depend on cage strain, bond strength and radical stability.
- **Radical polarity:** substituents/SOMO energy → relatively nucleophilic or electrophilic radicals.
  - Nucleophilic carbon radicals: usually add to electron-poor π systems.
  - Electrophilic radicals (e.g. halogen/peroxyl): often react with electron-rich π systems or abstract H from suitable donors.
  - Trends, not universal rules.
- Neutral radical rates: often less polarity-dependent than ionic rates; solvent effects:
  - Nearby radicals can recombine in solvent cage before escape; higher viscosity can increase recombination.
  - Ethers, toluene and other H donors can intercept radicals by H transfer.
  - Polar/H-bonding solvents may alter polar radical TS and stabilize radical ions.
  - `CCl₄`: possible atom transfer; not always inert.
- Many chiral carbon radicals: near-planar; lose configuration before capture.
- Rigid bridged radicals/NGP may retain stereochemical information.

## Named syllabus reactions

- Allylic halogenation (NBS; Wohl–Ziegler)
  - **Reagents / net change:** Alkene + NBS, `hν`/peroxide/AIBN → allylic bromide
  - **Key mechanism or exam cue:** NBS maintains low steady-state `Br₂`; allylic H abstraction → resonance-stabilized radical → Br transfer.
    - Low `Br₂` suppresses ionic addition across `C=C`.
    - Benzylic bromination: analogous.
- Aldehyde autoxidation
  - **Reagents / net change:** `2 RCHO + O₂ → 2 RCO₂H` (overall)
  - **Key mechanism or exam cue:** Acyl radical + `O₂` → acylperoxyl radical/peracid → reaction with another aldehyde. Oxygen/metal traces affect storage stability.
- Autoxidation of hydrocarbons
  - **Reagents / net change:** `RH + O₂ → ROOH`
  - **Key mechanism or exam cue:** `R• + O₂ → ROO•`; `ROO• + RH → ROOH + R•`.
    - Susceptible: ethers (e.g. old THF/ether), allylic and benzylic sites.
    - Hindered phenol antioxidants donate H → resonance-stabilized phenoxyl radicals.
- Alkyne coupling
  - **Reagents / net change:** `2 RC≡CH + ½O₂ → RC≡C–C≡CR + H₂O`
  - **Key mechanism or exam cue:** Terminal-alkyne oxidative diyne coupling: Glaser Cu(I)/amine/O₂; Eglinton stoichiometric Cu(II) acetate; Hay CuCl/TMEDA/O₂.
- Gomberg–Bachmann
  - **Reagents / net change:** `ArN₂⁺X⁻ + Ar′H + base → Ar–Ar′ + N₂`
  - **Key mechanism or exam cue:** Diazonium-derived `Ar•` + arene → rearomatization → biaryl.
    - Yield/regioselectivity may be modest.
    - Pschorr: intramolecular radical cyclization analogue.
- Hofmann–Löffler–Freytag
  - **Reagents / net change:** N-haloamine, strong acid, `hν`/Δ; then base → cyclic amine
  - **Key mechanism or exam cue:** N-centred radical: intramolecular 1,5-H transfer from δ-C → halogen transfer → δ-haloamine → base-induced ring closure, commonly pyrrolidine.
- Hunsdiecker
  - **Reagents / net change:** `RCO₂Ag + Br₂ → RBr + CO₂ + AgBr`
  - **Key mechanism or exam cue:** Acyl hypobromite → acyloxy radical → rapid `CO₂` loss → `R•` + Br transfer.
    - Product: **one fewer C** than acid.
    - Kochi: `RCO₂H + Pb(OAc)₄ + LiCl/LiBr → RCl/RBr + CO₂`; Barton decarboxylation can replace `CO₂H` by H.

## Fast mechanism checks

1. NBS plus light targets allylic/benzylic C–H; `Br₂/FeBr₃` instead gives electrophilic aromatic bromination.
2. Carboxylate bromination with one fewer product C → Hunsdiecker decarboxylation.
3. HLF: N-haloamine, strong acid, intramolecular 1,5-H transfer, final five-membered-ring closure.
4. Aromatic radical attack → σ-radical → rearomatization by H•/electron–proton equivalent loss; EAS loses H⁺.
5. **NBS product check:** cyclohexene + NBS, light → 3-bromocyclohex-1-ene by allylic H replacement; C=C remains. Direct bromine addition instead makes a vicinal dibromide and consumes C=C.

## Syllabus coverage check

- Radical geometry, stability, radical-reaction types and chain substitution: opening sections.
- Aromatic homolytic substitution and radical neighbouring-group assistance: dedicated section.
- Bridgehead substrate reactivity, attacking-radical polarity and solvent effects: dedicated section.
- NBS allylic halogenation, aldehyde oxidation, autoxidation, alkyne coupling, Gomberg–Bachmann, HLF and Hunsdiecker: reaction table.

**Sources:** [chapter outline](../../organic_outline/07_free_radical_reactions.md); e-PG Pathshala P05 M08 and P09 M05; [Gomberg–Bachmann](../../raw_data/02_organic_chemistry/specialized_topics/Gomberg–Bachmann_reaction.md), [Hofmann–Löffler](../../raw_data/02_organic_chemistry/specialized_topics/Hofmann–Löffler_reaction.md), [Hunsdiecker](../../raw_data/02_organic_chemistry/specialized_topics/Hunsdiecker_reaction.md); [Morsch, overview of reactions](../../raw_data/02_organic_chemistry/lt_organic_morsch/07_6_An_Overview_of_Organic_Reactions.md).
