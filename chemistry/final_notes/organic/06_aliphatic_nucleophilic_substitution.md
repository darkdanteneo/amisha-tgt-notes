# 06. Aliphatic nucleophilic substitution

## Core idea and mechanism choice

- General substitution: `R–X + Nu → R–Nu + X`; `X` leaves with the bonding pair.
- Competing pathways depend on the substrate, nucleophile/base, leaving group, solvent, temperature and available β-H atoms.
  - Bulky groups near the reaction centre can slow a nucleophile's approach.
- A strong bulky base and heat often favour elimination; this chapter focuses on substitution.

![Decision map for aliphatic substitution pathways](images/06_sn_pathways.svg)

| Feature | `S_N2` | `S_N1` |
|---|---|---|
| Rate law | `v = k[RX][Nu]` | `v = k[RX]` (solvolysis: the solvent also reacts and is in excess) |
| Elementary steps | Backside attack in one step; C–Nu forms as C–X breaks | C–X breaks first, then the nucleophile attacks |
| Favoured substrate | methyl > 1° > 2°; allylic/benzylic also fast | 3° > 2°; allylic/benzylic if resonance-stabilized |
| Nucleophile | Strong, often anionic; concentration affects rate | Weak/neutral can work; concentration usually does not affect rate |
| Solvent | Polar aprotic (DMSO, DMF, acetone) leaves anions reactive | Polar protic/ionizing solvents stabilize ions |
| Stereochemistry | Backside approach gives inversion at the reacting stereocentre | Planar carbocation gives racemization, often partial inversion from ion-pair shielding |
| Rearrangement | No carbocation; no 1,2-shifts | Hydride/alkyl shifts may occur before capture |

- `S_N2` steric order is not a universal rate table: allylic and benzylic substrates are activated; neopentyl is unusually slow from β-branching.
- Leaving-group ability generally follows `OTf ≈ OTs ≈ OMs > I⁻ > Br⁻ > Cl⁻ >> F⁻`. Strong bases such as `HO⁻` leave poorly unless first protonated or changed into sulfonates.
- **Nucleophilicity and basicity:**
  - Nucleophilicity describes attack rate and depends on the solvent.
  - Basicity describes an equilibrium.
  - In polar protic solvents, larger halides are often better nucleophiles: `I⁻ > Br⁻ > Cl⁻ > F⁻`.
- **Stereochemical check:** an `S_N2` event inverts the tetrahedral arrangement; the R/S label may or may not change because CIP priorities can change.

## Borderline / mixed substitution

- Secondary substrates can react through competing `S_N1` and `S_N2` channels.
  - Report the conditions and evidence; “mixed” does not mean a single elementary mechanism halfway between the two.
- During ionization, the ions may stay close together as an **ion pair** before they separate: covalent `RX ⇌ [R⁺···X⁻] ⇌ [R⁺ || X⁻] ⇌ R⁺ + X⁻`.
- Return of the leaving anion can reduce solvolysis rate (**common-ion effect**); added salts can change ion-pair separation (**special salt effect**).
- Product racemization, rearrangement, rate dependence on nucleophile and solvent effects help diagnose the pathway.

## Single-electron transfer and radical substitution

- In a SET pathway, electron transfer gives a radical anion, then C–X fragmentation gives `R• + X⁻`; radical capture or a chain pathway can form product.
- **`S_RN1`:** radical–nucleophilic chain process, especially for electron-poor aryl halides.
  - Initiation: electron transfer, then `ArX•⁻ → Ar• + X⁻`.
  - Radical capture: `Ar• + Nu⁻ → [ArNu]•⁻`.
  - Propagation: `[ArNu]•⁻` transfers an electron to another `ArX`.
- Radical clocks, radical inhibitors, light dependence and loss of stereospecificity support SET/radical involvement. Do not confuse `S_RN1` with polar `S_N1`.

## `S_Ni`: internal return and retention

- Alcohol + thionyl chloride gives an alkyl chlorosulfite: `ROH + SOCl₂ → ROS(O)Cl + HCl`; decomposition gives `RCl + SO₂`.
- Without external base, intimate ion-pair return can deliver chloride from the same side (**retention**, `S_Ni` description).
- With pyridine, external chloride attacks the chlorosulfite by `S_N2`, usually giving **inversion**; solvent and substrate can affect the observed pathway.
- The key exam cue is retention vs inversion under the stated conditions, not the claim that every `SOCl₂` chlorination follows one mechanism.

![SNi retention without pyridine contrasted with external SN2 inversion using pyridine](images/06_sni_stereochemistry.svg)

## Neighbouring-group participation (NGP; anchimeric assistance)

- **Neighbouring-group participation (NGP)** or **anchimeric assistance:**
  - A nearby σ bond, π bond or lone pair helps the leaving group depart.
  - It bonds to the reaction centre or helps stabilize the positive charge as it forms.
- Consequences: faster reaction than an unassisted analogue; a bridged/cyclic intermediate; rearranged products or two substitutions with net retention.
- **Lone pair:** sulfur or nitrogen in a neighbouring group forms a cyclic sulfonium/aziridinium ion; external nucleophile opens it, often at the less hindered carbon.
- **π bond:** a neighbouring alkene stabilizes the cationic transition state/intermediate; an aryl ring can form a bridged **phenonium ion**, giving rearranged/regioisomeric substitution products.
- **σ bond:** a suitably aligned C–C/C–H bond participates; 2-norbornyl solvolysis is the classic nonclassical-ion case.
- **Phenonium example:** a β-phenyl alkyl sulfonate can cyclize to a three-membered bridged cation; nucleophilic opening may give both unrearranged and rearranged skeletons.
- **Norbornyl example:**
  - The 2-norbornyl cation is represented by a 3-centre/2-electron C–C–C bond.
  - Exo and endo substrates show strongly unequal solvolysis rates.
  - It is not an ordinary localized secondary carbocation.
- **Cyclopropylcarbinyl example:**
  - Direct displacement of primary cyclopropylmethyl tosylate keeps the three-membered ring.
  - If the substrate ionizes first, positive charge spreads and the ring can open to an allylic cation before capture.
  - For the 2,2-difluoro substrate in the 2024 HPPSC paper, look for both unchanged-ring acetate and ring-opened allylic acetate. [Acetolysis study](https://pubs.acs.org/orlef7/article/1/2/193/81935/Reactivity-and-Regiochemical-Behavior-of-the-2-2)

## Carbocation rearrangements

- A 1,2-hydride or 1,2-alkyl shift moves the bonding pair to the adjacent empty `p` orbital; it often converts a less stable cation to a more stable one or relieves ring strain.
- **Competing-shift example:** protonated 3-methylbutan-2-ol loses water to a 2° C2 carbocation.
  - From adjacent C3, hydride shift gives a 3° C3 carbocation.
  - Methyl shift instead gives a less stable 2° C3 carbocation.
  - Hydride shift is favoured; water capture gives rearranged alcohol, or base loss gives alkene.
  - Draw both cations; compare stability / strain and migration geometry before predicting the major path.
- **Prediction steps:** draw the cation → identify an adjacent bond aligned with the vacant orbital → migrate → trap / deprotonate.
- Rearrangement competes with direct nucleophile capture.

- Wagner–Meerwein
  - **Conditions and representative outcome:** Cation-forming solvolysis, acid-catalysed dehydration, or alkene addition.
    - Neopentyl sulfonate in ionizing solvent can rearrange to a tert-amyl cation, then give 2-methyl-2-butanol on water capture.
  - **Stereochemical/product cue:** Migrating σ bond must align with the empty p orbital; migration is concerted with its electron pair. A stereogenic migrating center retains configuration; a planar cation center can racemize on capture.
- Pinacol–pinacolone
  - **Conditions and representative outcome:** `H⁺, Δ`: protonate OH → lose `H₂O` → adjacent C–C/C–H migration while the other O forms `C=O` → deprotonate. `pinacol → pinacolone + H₂O`.
  - **Stereochemical/product cue:** In cyclic diols, the bond anti to the leaving OH migrates preferentially; a trans alkyl group migrates faster than a cis one.
    - Configuration at a stereogenic migrating carbon is retained.
    - Unsymmetrical diols also depend on cation stability and migratory aptitude.
- Demjanov
  - **Conditions and representative outcome:** A primary cycloalkylamine + aqueous `HNO₂` (`NaNO₂/H⁺`) → loss of `N₂`, rearrangement/capture by water.
    - Cyclobutylmethylamine can give cyclopentanol (expansion); cyclobutylamine can give cyclopropylmethanol (contraction).
  - **Stereochemical/product cue:** Product mixtures are possible: unrearranged alcohol, expansion/contraction, elimination and stereoisomers.
    - Carbocation capture from either face means no universal stereospecific product.
- Tiffeneau–Demjanov
  - **Conditions and representative outcome:** A 1-(aminomethyl)cycloalkanol + `NaNO₂/H⁺` → `N₂` loss and 1,2-shift; e.g. 1-(aminomethyl)cyclobutanol → cyclopentanone.
  - **Stereochemical/product cue:** Ring expansion is the diagnostic outcome; exact stereochemical result depends on substrate conformation and which bond migrates.

![Conditions, representative products and stereochemical checks for carbocation rearrangements](images/06_carbocation_rearrangements.svg)

**Source limit:** local teaching sources do not develop Demjanov / Tiffeneau–Demjanov in depth.

- Treat these as syllabus-level product cues.
- Check a standard named-reaction text before extending conditions, regioselectivity or stereochemical predictions.

## Special carbon centres

- **Allylic carbon:** resonance stabilizes the transition state / carbocation.
  - `RCH=CHCH₂X + Nu⁻` can undergo direct `S_N2` or remote-end `S_N2′` with double-bond shift.
  - Regioisomeric products may form; draw both termini.
- **Aliphatic trigonal (acyl) carbon:** nucleophilic acyl substitution is addition–elimination at `C=O`, not backside `S_N2`.
  - `Nu⁻ + RCO–LG → [R–C(O⁻)(Nu)(LG)] → RCONu + LG⁻`.
  - Carbonyl activation / proton transfers determine whether addition or leaving-group loss is rate-limiting.
- **Vinylic carbon:** ordinary `S_N2` is strongly disfavoured at `sp²` carbon.
  - C–X is shorter / stronger; backside trajectory is blocked.
  - Replacement may need activated addition–elimination or harsh elimination–addition (e.g. aryne / vinyne chemistry).
  - Do not apply alkyl-halide trends blindly.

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
