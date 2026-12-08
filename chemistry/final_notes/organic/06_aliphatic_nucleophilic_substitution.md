# 06. Aliphatic nucleophilic substitution

## Core idea and mechanism choice

- Substitution: a nucleophile (`Nu`) replaces leaving group `X` in `R–X`; `X` takes the bonding electron pair: `R–X + Nu → R–Nu + X` (charges depend on the species).
- Pathway depends on substrate, nucleophile/base, leaving group, solvent, temperature and available β-H.
  - Bulky groups near the reaction centre can slow a nucleophile's approach.
- Strong bulky base + heat often favour elimination; focus here: substitution.

![Decision map for aliphatic substitution pathways](images/06_sn_pathways.svg)

| Feature | `S_N2` | `S_N1` |
|---|---|---|
| Rate law | $v=k\mathrm{RX}$ | $v=k[\mathrm{RX}]$ (solvolysis: solvent reacts, in excess) |
| Elementary steps | One-step backside attack; C–Nu forms as C–X breaks | C–X breaks → nucleophile attacks |
| Favoured substrate | methyl > 1° > 2°; allylic/benzylic also fast | 3° > 2°; allylic/benzylic if resonance-stabilized |
| Nucleophile | Strong, often anionic; concentration affects rate | Weak/neutral possible; concentration usually does not affect rate |
| Solvent | Polar aprotic (DMSO, DMF, acetone): reactive anions | Polar protic/ionizing: stabilize ions |
| Stereochemistry | Backside attack → inversion at reacting stereocentre | Planar carbocation → racemization, often partial inversion from ion-pair shielding |
| Rearrangement | No carbocation or 1,2-shifts | Possible hydride/alkyl shift before capture |

- Solvent abbreviations: DMSO = dimethyl sulfoxide; DMF = dimethylformamide.
- `S_N2` steric order is not universal: allylic/benzylic activation increases reactivity, while β-branching makes neopentyl substrates unusually slow.
- Leaving-group ability: generally `OTf ≈ OTs ≈ OMs > I⁻ > Br⁻ > Cl⁻ >> F⁻`. Strong bases (e.g. `HO⁻`): poor leaving groups; protonate or convert to sulfonate.
- **Nucleophilicity and basicity:**
  - Nucleophilicity describes how readily a species attacks an electrophile; it concerns rate and depends on solvent.
  - Basicity concerns the equilibrium for accepting a proton.
  - In polar protic solvents, larger halides are often better nucleophiles: `I⁻ > Br⁻ > Cl⁻ > F⁻`.
- **Stereochemistry:** `S_N2`: tetrahedral inversion; R/S may remain or change with CIP priorities.

## Borderline / mixed substitution

- Secondary substrates: competing `S_N1`/`S_N2` possible.
  - Report the conditions and evidence; “mixed” does not mean a single elementary mechanism halfway between the two.
- During ionization, the ions may stay close together as an **ion pair** before they separate: covalent `RX ⇌ [R⁺···X⁻] ⇌ [R⁺ || X⁻] ⇌ R⁺ + X⁻`.
- Returning leaving anion may slow solvolysis (**common-ion effect**); added salts change ion-pair separation (**special salt effect**).
- To distinguish pathways, examine racemization, rearrangement, the effect of nucleophile concentration on rate, and solvent effects.

## Single-electron transfer and radical substitution

- **Single-electron transfer (SET):** electron transfer forms a radical anion; C–X fragmentation can then give `R• + X⁻`, followed by radical capture or a chain reaction.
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
  - For the 2,2-difluoro substrate in the 2024 HPPSC paper, look for both unchanged-ring acetate and ring-opened allylic acetate. 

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


## Special carbon centres

- **Allylic carbon:** resonance stabilizes the transition state (TS) or carbocation.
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


## Haloalkanes: properties and environmental impact

  In the polar bond $C^{\delta+} X^{\delta }$, carbon is electrophilic and can be attacked by a nucleophile.
  Bond strength and leaving group ability:
    Bond strength: $C F>C Cl>C Br>C I$.
    Leaving group/substitution reactivity usually: $RI>RBr>RCl\gg RF$.
    Bond strength: resistance to cleavage; leaving group ability: ease of X departure. Orders differ.
  Heavier halogen often ↑ b.p.; branching usually ↓ b.p. Haloalkanes: poorly soluble in water, soluble in many organic solvents.
  Chiral substrate: $S_N2$ usually inversion; $S_N1$ planar carbocation → racemization/partial racemization.

  $CH_2Cl_2$, dichloromethane
    **Use:** Solvent, extraction, paint removal
    **Hazard:** Volatile CNS depressant; avoid inhalation, use ventilation.
  $CHCl_3$, chloroform
    **Use:** Solvent; historical anaesthetic
    **Hazard:** Hepato /nephrotoxic; light/air may form toxic phosgene; not modern anaesthetic.
  $CCl_4$, carbon tetrachloride
    **Use:** Historical solvent/fire extinguisher fluid
    **Hazard:** Liver toxicity; persistent ozone depleting substance; tightly restricted.
  $CHI_3$, iodoform
    **Use:** Historical antiseptic; product in haloform test
    **Hazard:** Limited modern use; odorous. A positive test does not establish sample safety.
  CFC/HCFC freons
    **Use:** Chlorofluorocarbons (CFCs) and hydrochlorofluorocarbons (HCFCs); refrigerants/propellants (many uses phased out)
    **Hazard:** CFCs and HCFCs deplete stratospheric ozone.
      Hydrofluorocarbons (HFCs) have zero ozone depletion potential, but some have high global warming potential.
  DDT
    **Use:** Persistent insecticide
    **Hazard:** Listed under Stockholm Convention Annex B: production/use are restricted.
      The acceptable purpose is disease vector control when no equally effective and efficient alternative is available, under WHO guidance.
      National status/use requirements vary. DDT is lipophilic, persistent and bioaccumulative and can harm wildlife.


## Alkyl and aryl halides

  $S_N1, S_N2, S_Ni$
    **Cue:** $S_N1$: stepwise carbocation; $S_N2$: one step backside attack/inversion; $S_Ni$: internal return/retention
  Alkyl halides from alkenes / alcohols
    **Cue:** $C=C+HX\to RX$ (regioselectivity depends on conditions); $ROH+HX\to RX+H_2O$
  Hydrolysis
    **Cue:** $RX+OH^- \to ROH+X^-$ (aqueous hydroxide)
  Nitrite formation
    **Cue:** $RX+KNO_2\to RONO$ (alkyl nitrite; O attack favoured by ionic nitrite)
  Nitro formation
    **Cue:** $RX+AgNO_2\to RNO_2$ (nitroalkane; ambident nitrite N attack)
  Nitrile formation
    **Cue:** $RX+KCN\to RCN$ (C attack; chain length +1)
  Isonitrile formation
    **Cue:** $RX+AgCN\to RNC$ (N attack by largely covalent AgCN)
  Williamson ether synthesis
    **Cue:** $RO^-+R'X\to ROR'+X^-$; primary/methyl $R'X$ favours $S_N2$
  Aryl halide from phenol
    **Cue:** Indirect route to chlorobenzene/bromobenzene: phenol $\xrightarrow{Zn,\Delta}$ benzene $\xrightarrow{Cl_2/FeCl_3\ or\ Br_2/FeBr_3}$ haloarene.
      Iodobenzene: use diazonium + $I^-$.
      Phenolic $OH$: usually no direct halide substitution.
  Aryl chloride/bromide: Sandmeyer
    **Cue:** $ArN_2^+X^- \xrightarrow{CuCl\ or\ CuBr}ArCl/ArBr+N_2$
  Aryl chloride/bromide: Gattermann
    **Cue:** $ArN_2^+X^- \xrightarrow{Cu,\ HX}ArX+N_2$ (distinct from Gattermann–Koch formylation)
  Aryl iodide
    **Cue:** $ArN_2^++I^- \to ArI+N_2$
  Chlorobenzene → phenol; nitro effect
    **Cue:** Activated case: $p\text{-}NO_2C_6H_4Cl+OH^- \to p\text{-}NO_2C_6H_4OH+Cl^-$ (addition–elimination); o/p $NO_2$ stabilizes the anionic intermediate.
  Benzyne route
    **Cue:** $C_6H_5Cl+NaNH_2\xrightarrow{liq.\ NH_3,\Delta}C_6H_5NH_2+NaCl$ via aryne; an ortho H is required
  Relative C–X bond/reactivity: alkyl, allyl, benzyl, vinyl, aryl
    **Cue:** Benzylic/allylic C–X is relatively labile in substitution; vinyl/aryl C(sp²)–X is stronger and resists ordinary $S_N1/S_N2$.
      Alkyl rates depend on substitution/mechanism; qualitative cue, not universal bond dissociation ranking.
