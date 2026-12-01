# 06. Aliphatic nucleophilic substitution

## Core idea and mechanism choice

- Substitution: `R–X + Nu → R–Nu + X`; `X` takes bonding pair.
- Pathway depends on substrate, nucleophile/base, leaving group, solvent, temperature and available β-H.
  - Bulky groups near the reaction centre can slow a nucleophile's approach.
- Strong bulky base + heat often favour elimination; focus here: substitution.

![Decision map for aliphatic substitution pathways](images/06_sn_pathways.svg)

| Feature | `S_N2` | `S_N1` |
|---|---|---|
| Rate law | $v=k[\mathrm{RX}][\mathrm{Nu}]$ | $v=k[\mathrm{RX}]$ (solvolysis: solvent reacts, in excess) |
| Elementary steps | One-step backside attack; C–Nu forms as C–X breaks | C–X breaks → nucleophile attacks |
| Favoured substrate | methyl > 1° > 2°; allylic/benzylic also fast | 3° > 2°; allylic/benzylic if resonance-stabilized |
| Nucleophile | Strong, often anionic; concentration affects rate | Weak/neutral possible; concentration usually does not affect rate |
| Solvent | Polar aprotic (DMSO, DMF, acetone): reactive anions | Polar protic/ionizing: stabilize ions |
| Stereochemistry | Backside attack → inversion at reacting stereocentre | Planar carbocation → racemization, often partial inversion from ion-pair shielding |
| Rearrangement | No carbocation or 1,2-shifts | Possible hydride/alkyl shift before capture |

- `S_N2` steric order is not universal: allylic/benzylic activation; neopentyl unusually slow from β-branching.
- Leaving-group ability: generally `OTf ≈ OTs ≈ OMs > I⁻ > Br⁻ > Cl⁻ >> F⁻`. Strong bases (e.g. `HO⁻`): poor leaving groups; protonate or convert to sulfonate.
- **Nucleophilicity and basicity:**
  - Nucleophilicity: attack rate; solvent-dependent.
  - Basicity: equilibrium.
  - In polar protic solvents, larger halides are often better nucleophiles: `I⁻ > Br⁻ > Cl⁻ > F⁻`.
- **Stereochemistry:** `S_N2`: tetrahedral inversion; R/S may remain or change with CIP priorities.

## Borderline / mixed substitution

- Secondary substrates: competing `S_N1`/`S_N2` possible.
  - Report the conditions and evidence; “mixed” does not mean a single elementary mechanism halfway between the two.
- During ionization, the ions may stay close together as an **ion pair** before they separate: covalent `RX ⇌ [R⁺···X⁻] ⇌ [R⁺ || X⁻] ⇌ R⁺ + X⁻`.
- Returning leaving anion may slow solvolysis (**common-ion effect**); added salts change ion-pair separation (**special salt effect**).
- Pathway evidence: racemization, rearrangement, nucleophile rate dependence, solvent effect.

## Single-electron transfer and radical substitution

- SET: electron transfer → radical anion → C–X fragmentation → `R• + X⁻`; radical capture/chain → product.
- **`S_RN1`:** radical–nucleophilic chain, especially electron-poor aryl halides.
  - Initiation: electron transfer, then `ArX•⁻ → Ar• + X⁻`.
  - Radical capture: `Ar• + Nu⁻ → [ArNu]•⁻`.
  - Propagation: `[ArNu]•⁻` transfers an electron to another `ArX`.
- Radical clocks, radical inhibitors, light dependence and loss of stereospecificity support SET/radical involvement. Do not confuse `S_RN1` with polar `S_N1`.

## `S_Ni`: internal return and retention

- Alcohol + thionyl chloride gives an alkyl chlorosulfite: `ROH + SOCl₂ → ROS(O)Cl + HCl`; decomposition gives `RCl + SO₂`.
- Without external base: intimate ion-pair return can deliver chloride from same side → **retention** (`S_Ni`).
- With pyridine: external chloride attacks chlorosulfite by `S_N2` → usually **inversion**; solvent/substrate affect pathway.
- Exam: retention vs inversion under stated conditions; `SOCl₂` chlorinations do not all follow one mechanism.

![SNi retention without pyridine contrasted with external SN2 inversion using pyridine](images/06_sni_stereochemistry.svg)

## Neighbouring-group participation (NGP; anchimeric assistance)

- **Neighbouring-group participation (NGP)** or **anchimeric assistance:**
  - Nearby σ/π bond or lone pair assists leaving-group departure.
  - Bonds to reaction centre or stabilizes developing positive charge.
- Consequences: faster than unassisted analogue; bridged/cyclic intermediate; rearrangement or two substitutions → net retention.
- **Lone pair:** neighbouring S/N → cyclic sulfonium/aziridinium ion; external nucleophile opens ring, often at less hindered C.
- **π bond:** neighbouring alkene stabilizes cationic TS/intermediate; aryl → bridged **phenonium ion** → rearranged/regioisomeric products.
- **σ bond:** aligned C–C/C–H bond participates; 2-norbornyl solvolysis: classic nonclassical ion.
- **Phenonium example:** β-phenyl alkyl sulfonate → three-membered bridged cation; nucleophilic opening → possible unrearranged and rearranged skeletons.
- **Norbornyl example:**
  - 2-Norbornyl cation: 3-centre/2-electron C–C–C bond.
  - Exo/endo substrates: strongly unequal solvolysis rates.
  - Not an ordinary localized secondary carbocation.
- **Cyclopropylcarbinyl example:**
  - Direct displacement of primary cyclopropylmethyl tosylate retains three-membered ring.
  - Prior ionization → charge delocalization; ring may open to allylic cation before capture.
  - For the 2,2-difluoro substrate in the 2024 HPPSC paper, look for both unchanged-ring acetate and ring-opened allylic acetate. [Acetolysis study](https://pubs.acs.org/orlef7/article/1/2/193/81935/Reactivity-and-Regiochemical-Behavior-of-the-2-2)

## Carbocation rearrangements

- 1,2-H/alkyl shift: bonding pair → adjacent empty `p` orbital; often stabilizes cation or relieves ring strain.
- **Competing-shift example:** protonated 3-methylbutan-2-ol − H₂O → 2° C2 carbocation.
  - Adjacent C3 hydride shift → 3° C3 carbocation.
  - Methyl shift → less stable 2° C3 carbocation.
  - Favoured hydride shift; water capture → rearranged alcohol, base loss → alkene.
  - Compare both cations: stability, strain and migration geometry → major path.
- **Prediction steps:** cation → adjacent bond aligned with vacant orbital → migration → trapping/deprotonation.
- Rearrangement competes with direct nucleophile capture.

- Wagner–Meerwein
  - **Conditions and representative outcome:** Cation-forming solvolysis, acid-catalysed dehydration or alkene addition.
    - Neopentyl sulfonate, ionizing solvent → tert-amyl cation → water capture → 2-methyl-2-butanol.
  - **Stereochemical/product cue:** Migrating σ bond aligned with empty p orbital; electron pair migrates concertedly. Migrating stereogenic centre retains configuration; planar cation centre may racemize on capture.
- Pinacol–pinacolone
  - **Conditions and representative outcome:** `H⁺, Δ`: protonate OH → lose `H₂O` → adjacent C–C/C–H migration while the other O forms `C=O` → deprotonate. `pinacol → pinacolone + H₂O`.
  - **Stereochemical/product cue:** In cyclic diols, the bond anti to the leaving OH migrates preferentially; a trans alkyl group migrates faster than a cis one.
    - Stereogenic migrating C retains configuration.
    - Unsymmetrical diols: consider cation stability and migratory aptitude.
- Demjanov
  - **Conditions and representative outcome:** 1° cycloalkylamine + aqueous `HNO₂` (`NaNO₂/H⁺`) → `N₂` loss → rearrangement/water capture.
    - Cyclobutylmethylamine can give cyclopentanol (expansion); cyclobutylamine can give cyclopropylmethanol (contraction).
  - **Stereochemical/product cue:** Possible mixture: unrearranged alcohol, expansion/contraction, elimination products, stereoisomers.
    - Carbocation capture from either face → no universal stereospecific product.
- Tiffeneau–Demjanov
  - **Conditions and representative outcome:** A 1-(aminomethyl)cycloalkanol + `NaNO₂/H⁺` → `N₂` loss and 1,2-shift; e.g. 1-(aminomethyl)cyclobutanol → cyclopentanone.
  - **Stereochemical/product cue:** Diagnostic: ring expansion; stereochemistry depends on conformation and migrating bond.

![Conditions, representative products and stereochemical checks for carbocation rearrangements](images/06_carbocation_rearrangements.svg)

**Source limit:** local teaching sources do not develop Demjanov / Tiffeneau–Demjanov in depth.

- Treat these as syllabus-level product cues.
- Check a standard named-reaction text before extending conditions, regioselectivity or stereochemical predictions.

## Special carbon centres

- **Allylic carbon:** resonance stabilizes TS/carbocation.
  - `RCH=CHCH₂X + Nu⁻` can undergo direct `S_N2` or remote-end `S_N2′` with double-bond shift.
  - Possible regioisomers: inspect both termini.
- **Aliphatic trigonal (acyl) carbon:** nucleophilic acyl substitution is addition–elimination at `C=O`, not backside `S_N2`.
  - `Nu⁻ + RCO–LG → [R–C(O⁻)(Nu)(LG)] → RCONu + LG⁻`.
  - Carbonyl activation/proton transfers determine rate-limiting addition or leaving-group loss.
- **Vinylic carbon:** ordinary `S_N2` strongly disfavoured at `sp²` C.
  - C–X shorter/stronger; backside trajectory blocked.
  - Replacement may require activated addition–elimination or harsh elimination–addition (e.g. aryne/vinyne).
  - Alkyl-halide trends do not necessarily apply.

## Short exam checks

1. `CH₃I + CN⁻` in DMSO: fast `S_N2`, `CH₃CN + I⁻`; no stereochemical issue and rate doubles if either reactant concentration doubles.
2. `2-bromobutane + H₂O/EtOH`: ionization is plausible; expect solvolysis with partial racemization and check for rearrangement/elimination.
3. `1-bromo-2-methylpropane` vs neopentyl bromide with `CN⁻`: ordinary primary is faster; β-branching slows neopentyl `S_N2`.
4. Chiral alcohol + `SOCl₂`: state solvent/base. Ether/no pyridine can retain by internal return; pyridine commonly switches to inversion by external `S_N2`.

## Syllabus coverage check

- Substrate, leaving-group and nucleophile effects: comparison table and mechanism-choice section.
- `S_N2`, `S_N1`, mixed pathways, SET and `S_Ni`: dedicated sections above.
- π/σ NGP, anchimeric assistance, phenonium and norbornyl ions: NGP section.
- Wagner–Meerwein, Pinacol–Pinacolone, Demjanov expansion/contraction: rearrangements section.
- Allylic, aliphatic trigonal/acyl and vinylic substitution: special-centres section.

**Sources:** [chapter outline](../../organic_outline/06_aliphatic_nucleophilic_substitution.md); e-PG Pathshala P05 modules 11–17 and 20; [Morsch, alkyl-halide substitutions/eliminations](../../raw_data/02_organic_chemistry/lt_organic_morsch/12_11_Reactions_of_Alkyl_Halides-_Nucleophilic_Substitutions_and_Eliminations.md); [NGP reference](../../raw_data/02_organic_chemistry/specialized_topics/Neighboring_group_participation.md); [SNi note](../../raw_data/02_organic_chemistry/specialized_topics/SNi.md); [Pinacol rearrangement](../../raw_data/02_organic_chemistry/specialized_topics/Pinacol_rearrangement.md); [Demjanov rearrangement](../../raw_data/02_organic_chemistry/specialized_topics/Demjanov_rearrangement.md).
