# 10. Common organic reactions and mechanisms

## Choose the reaction from the starting and product structures

![Named reactions grouped by their bond-forming pattern](images/10_named_reaction_map.svg)

- **Perkin condensation**
  - **Transformation:** Aromatic aldehyde + acid anhydride with α-H → α,β-unsaturated aromatic acid
  - **Reagents / mechanism:** Alkali carboxylate; anhydride enolate + aldehyde → dehydration → hydrolysis
  - **Example / cue:** `PhCHO + (CH₃CO)₂O —NaOAc, Δ; H₃O⁺→ PhCH=CHCO₂H` (cinnamic acid); salicylaldehyde → o-hydroxycinnamic acid → possible coumarin closure.
- **Michael addition**
  - **Transformation:** Enolate/carbanion donor + α,β-unsaturated carbonyl → 1,4-addition product (often 1,5-dicarbonyl)
  - **Reagents / mechanism:** Base → stabilized nucleophile → β-C attack → H⁺ addition
  - **Example / cue:** Diethyl malonate + methyl vinyl ketone → 1,5-dicarbonyl. Hard nucleophile: often 1,2-carbonyl attack; stabilized enolate: often 1,4-β-C attack.
- **Robinson annulation**
  - **Transformation:** Enolate donor + enone → cyclohexenone ring
  - **Reagents / mechanism:** Michael addition → intramolecular aldol ring closure → dehydration
  - **Example / cue:** Cyclohexanone + methyl vinyl ketone/base → fused enone. Identify Michael donor/acceptor before ring closure.
- **Dieckmann condensation**
  - **Transformation:** α,ω-diester → cyclic β-ketoester
  - **Reagents / mechanism:** Intramolecular Claisen, matching alkoxide; product enolate drives equilibrium; acid work-up
  - **Example / cue:** Diethyl adipate `NaOEt/EtOH`, then `H₃O⁺` → 5-membered β-ketoester. Five-/six-membered closures common.
- **Stobbe condensation**
  - **Transformation:** Aldehyde/ketone + dialkyl succinate → alkylidene-succinic acid half-ester
  - **Reagents / mechanism:** Strong base → succinate enolate → C–C addition → cyclization/cleavage → protonation
  - **Example / cue:** Benzaldehyde + diethyl succinate/alkoxide → benzylidene succinate half-ester after work-up; one ester becomes acid.
- **Mannich reaction**
  - **Transformation:** Enolizable carbonyl + formaldehyde + amine → β-aminocarbonyl (Mannich base)
  - **Reagents / mechanism:** Amine + `CH₂O` → iminium; carbonyl enol/enolate attacks iminium C
  - **Example / cue:** `RCOCH₃ + CH₂O + HNR₂ → RCOCH₂CH₂NR₂` (schematic). Iminium: electron-pair acceptor.
- **Knoevenagel condensation**
  - **Transformation:** Aldehyde/ketone + active methylene (`CH₂` between EWGs) → alkene
  - **Reagents / mechanism:** Weak amine/base → carbanion addition → dehydration
  - **Example / cue:** `PhCHO + CH₂(CN)₂ —piperidine→ PhCH=C(CN)₂ + H₂O`. Active methylene: malonates, cyanoacetates, malononitrile.
- **Benzoin condensation**
  - **Transformation:** Two aromatic aldehydes without α-H → α-hydroxy ketone
  - **Reagents / mechanism:** `CN⁻`, thiamine or N-heterocyclic carbene catalyst; aldehyde carbonyl polarity reversal (**umpolung**)
  - **Example / cue:** `2 PhCHO —CN⁻→ PhCOCH(OH)Ph` (benzoin). Catalyst makes one aldehyde C nucleophilic.
- **Wittig reaction**
  - **Transformation:** Aldehyde/ketone + phosphonium ylide → alkene + `Ph₃P=O`
  - **Reagents / mechanism:** Ylide + carbonyl → oxaphosphetane → collapse
  - **Example / cue:** `R₂C=O + Ph₃P=CHR′ → R₂C=CHR′ + Ph₃P=O`. Stabilized ylides often favour E; unstabilized often favour Z; substrate/conditions matter.
- **Hydroboration–oxidation**
  - **Transformation:** Alkene → alcohol; alkyne → carbonyl after tautomerization
  - **Reagents / mechanism:** Alkene: `BH₃·THF` or 9-BBN; alkyne: bulky borane (e.g. 9-BBN or `Sia₂BH`), then `H₂O₂, OH⁻`.
    - Syn H/B addition; oxidation: C–B → C–O with retention.
  - **Example / cue:** Terminal alkene → anti-Markovnikov alcohol; terminal alkyne → enol → aldehyde; internal alkyne usually → ketone mixture.
    - Bulky borane limits alkyne over-addition.
- **Hydrocarboxylation**
  - **Transformation:** Alkene/alkyne + `CO` + `H₂O` → carboxylic acid
  - **Reagents / mechanism:** Koch–Haaf acid/carbocation route may give branched acid.
    - Reppe/metal catalysis: regioselectivity depends on catalyst/ligand.
  - **Example / cue:** Net addition: `CO₂H` + H. **Not hydroformylation** (`CO + H₂` gives an aldehyde).
- **Ester hydrolysis**
  - **Transformation:** `RCO₂R′ + H₂O → RCO₂H + R′OH`
  - **Reagents / mechanism:** Acid: reversible `A_AC2` addition–elimination; excess water favours hydrolysis.
    - Base: `B_AC2` saponification, tetrahedral intermediate then carboxylate formation
  - **Example / cue:** `RCO₂R′ + OH⁻ → RCO₂⁻ + R′OH`; acid work-up gives `RCO₂H`. Base hydrolysis effectively irreversible: carboxylate formation.
- **Epoxidation**
  - **Transformation:** Alkene → three-membered cyclic ether
  - **Reagents / mechanism:** Peracid (`mCPBA`) transfers O concertedly; alternatively Sharpless `Ti(OiPr)₄/(±)-DET/TBHP` for allylic alcohols
  - **Example / cue:** Peracid epoxidation stereospecific: cis alkene → cis epoxide; trans → trans.
    - Enones: nucleophilic `HOO⁻` epoxidation via conjugate addition/cyclization.

## Mechanism snapshots

### Michael versus direct carbonyl addition

- α,β-Unsaturated carbonyl `O=C–Cα=Cβ`: resonance → electrophilic carbonyl C and β-C.
- **1,2-addition:** Nu attacks carbonyl C; strong basic organolithium/Grignard reagents often favour this.
- **1,4-addition:** stabilized enolate/carbanion attacks β-C → proton transfer/tautomerization restores carbonyl.
- Conjugate addition: β-C attack; track new bond and π-bond movement.

### Robinson annulation sequence

1. Ketone donor → enolate.
2. Michael 1,4-addition to an enone → 1,5-dicarbonyl.
3. Enolize appropriate C → intramolecular aldol ring (commonly six-membered).
4. β-Hydroxy carbonyl → dehydration → conjugated cyclohexenone.

### Dieckmann sequence and base equivalent

- Alkoxide removes ester α-H → enolate attacks second ester intramolecularly → tetrahedral intermediate → `RO⁻` loss → cyclic β-ketoester.
- β-Ketoester formation:
  - Product α-H more acidic; product deprotonation drives equilibrium.
  - Match alkoxide to ester `OR` to minimize transesterification.
  - Acid work-up → reprotonation.

### Wittig product logic

- Build the C=C between the carbonyl carbon and the ylide carbon. Replace `C=O` by `C=CR′`; carbonyl oxygen leaves as `Ph₃P=O`.
- If asked for the ylide, deprotonate a phosphonium salt: `[Ph₃P⁺–CH₂R]X⁻ + base → Ph₃P=CHR`.

### Perkin exam cue: salicylaldehyde to coumarin

- `o-HOC₆H₄CHO + (CH₃CO)₂O —NaOAc, Δ→ o-HOC₆H₄CH=CHCO₂H` after hydrolysis (o-hydroxycinnamic acid).
- Acid work-up → intramolecular lactonization → coumarin.
  - Phenolic OH becomes part of lactone.
  - Open-chain intermediate: possible positive neutral-FeCl₃; coumarin: negative.
- This is a useful product-sequence cue in the indexed 26018 paper (Q16; different post code); the index is a practice prompt, not an authenticated answer key.

![Salicylaldehyde Perkin sequence: open-chain intermediate, lactonization and ferric-chloride cue](images/10_perkin_coumarin_sequence.svg)

- **FeCl₃ interpretation:**
  - Open-chain o-hydroxycinnamic acid: free phenolic `OH` → possible coloured Fe(III) complex.
  - Lactonization: that O becomes coumarin ring ether.
  - Final lactone: no free phenolic `OH` → no phenolic colour test.
  - Test detects available functional groups, not carbon skeleton.

### Tetrahedral intermediate in ester hydrolysis

- **Base route:**
  1. `OH⁻` attacks ester carbonyl C; `C=O` π electrons → O.
  2. Tetrahedral oxyanion `[R–C(O⁻)(OH)(OR′)]`.
  3. Oxyanion reforms `C=O` as `R′O⁻` leaves; proton transfer gives `RCO₂⁻ + R′OH`.
- **Acid route:**
  1. Carbonyl O protonation; water addition → tetrahedral intermediate.
  2. Proton transfer turns `OR′` into a leaving group; it leaves as `R′OH`.
  3. H⁺ loss → acid. Reversible; excess water favours hydrolysis.
- **Exam check:** intermediate acyl C: four σ bonds; former carbonyl O negative; nucleophile attached.
  - Carboxylate formation drives base hydrolysis.

![Addition–elimination steps and tetrahedral intermediate in base-promoted ester hydrolysis](images/10_ester_hydrolysis.svg)

### Hydroboration stereochemistry/regiochemistry

- Four-centred TS: H/B add **syn**; B generally to less substituted C (**anti-Markovnikov**).
- Alkaline peroxide: C–B → C–OH with retention; net H/OH addition syn.
- Example: `CH₃CH=CH₂ →[1. BH₃·THF; 2. H₂O₂/OH⁻] CH₃CH₂CH₂OH`.
- Terminal alkyne: bulky 9-BBN/`Sia₂BH` favours single hydroboration; peroxide → enol → aldehyde.

### Epoxide-forming routes

- **Prilezhaev:** alkene + peroxyacid → epoxide + carboxylic acid; concerted, geometry retained.
- **Sharpless asymmetric epoxidation:** allylic alcohol + `Ti(OiPr)₄`, chiral DET, `t-BuOOH` → enantioenriched epoxy alcohol; allylic OH required for coordination/delivery control.
- **Enone epoxidation:** `HOO⁻` 1,4-addition to electron-poor enone → enolate → epoxide. Stepwise: peracid-like stereospecificity not implied.

## Common exam traps

- Michael = 1,4-addition; Aldol = carbonyl 1,2-addition followed by possible dehydration; Robinson = Michael + intramolecular aldol.
- Dieckmann: intramolecular Claisen → cyclic **β-ketoester**, not directly cycloalkanone.
- Mannich uses an **iminium** electrophile; Knoevenagel uses an **active-methylene** nucleophile and gives a C=C.
- Benzoin: catalytic umpolung of aldehyde polarity; not standard aldol.
- Hydroboration–oxidation is anti-Markovnikov and syn overall; oxymercuration is Markovnikov and not the same sequence.
- Hydrocarboxylation uses `CO + H₂O`; hydroformylation uses `CO + H₂` and produces aldehydes.
- Base-promoted ester hydrolysis yields a carboxylate; protonate in work-up to isolate the acid.
- Peracid epoxidation preserves alkene cis/trans geometry; nucleophilic enone epoxidation proceeds through an enolate intermediate.

## Syllabus coverage check

- Perkin, Michael, Robinson, Dieckmann, Stobbe, Mannich, Knoevenagel, Benzoin, Wittig: reaction table and mechanism snapshots.
- Hydroboration, hydrocarboxylation, ester hydrolysis and epoxidation: table and dedicated mechanism notes.

**Sources:** [chapter outline](../../organic_outline/10_common_organic_reactions_and_mechanisms.md); e-PG Pathshala P09 modules 04, 07, 10, 12, 20; [Morsch, carbonyl condensations](../../raw_data/02_organic_chemistry/lt_organic_morsch/24_23_Carbonyl_Condensation_Reactions.md); local named-reaction notes: [Perkin](../../raw_data/02_organic_chemistry/specialized_topics/Perkin_reaction.md), [Michael](../../raw_data/02_organic_chemistry/specialized_topics/Michael_reaction.md), [Robinson](../../raw_data/02_organic_chemistry/specialized_topics/Robinson_annulation.md), [Dieckmann](../../raw_data/02_organic_chemistry/specialized_topics/Dieckmann_condensation.md), [Stobbe](../../raw_data/02_organic_chemistry/specialized_topics/Stobbe_condensation.md), [Mannich](../../raw_data/02_organic_chemistry/specialized_topics/Mannich_reaction.md), [Knoevenagel](../../raw_data/02_organic_chemistry/specialized_topics/Knoevenagel_condensation.md), [Benzoin](../../raw_data/02_organic_chemistry/specialized_topics/Benzoin_condensation.md), [Wittig](../../raw_data/02_organic_chemistry/specialized_topics/Wittig_reaction.md), [Hydroboration](../../raw_data/02_organic_chemistry/specialized_topics/Hydroboration–oxidation_reaction.md).
