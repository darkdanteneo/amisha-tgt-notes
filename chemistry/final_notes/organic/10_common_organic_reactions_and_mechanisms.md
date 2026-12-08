# 10. Common organic reactions and mechanisms

## Choose the reaction from the starting and product structures

![Named reactions grouped by their bond-forming pattern](images/10_named_reaction_map.svg)

- In the schemes, `Ph` means phenyl (`C₆H₅`), `Δ` means heating, and work-up is the final treatment used to isolate the product.

- **Perkin condensation**
  - **Transformation:** Aromatic aldehyde + acid anhydride with α-H → α,β-unsaturated aromatic acid
  - **Reagents / mechanism:** Alkali carboxylate; anhydride enolate + aldehyde → dehydration → hydrolysis
  - **Example / cue:** `PhCHO + (CH₃CO)₂O —NaOAc, Δ; H₃O⁺→ PhCH=CHCO₂H` (cinnamic acid); salicylaldehyde → o-hydroxycinnamic acid → possible coumarin closure.
- **Michael addition**
  - **Transformation:** Enolate/carbanion donor + α,β-unsaturated carbonyl → 1,4-addition product (often 1,5-dicarbonyl)
  - **Reagents / mechanism:** Base forms a stabilized nucleophile, which attacks the β-carbon; protonation gives the addition product.
  - **Example / cue:** Diethyl malonate + methyl vinyl ketone → 1,5-dicarbonyl. Hard nucleophile: often 1,2-carbonyl attack; stabilized enolate: often 1,4-β-C attack.
- **Robinson annulation**
  - **Transformation:** Enolate donor + enone → cyclohexenone ring
  - **Reagents / mechanism:** Michael addition → intramolecular aldol ring closure → dehydration
  - **Example / cue:** Cyclohexanone + methyl vinyl ketone/base → fused enone. Identify Michael donor/acceptor before ring closure.
- **Dieckmann condensation**
  - **Transformation:** α,ω-diester → cyclic β-ketoester
  - **Reagents / mechanism:** An intramolecular Claisen condensation uses an alkoxide matching the ester group. Deprotonation of the product drives the equilibrium; acid work-up protonates it.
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
  - **Transformation:** Aldehyde/ketone + active methylene (`CH₂` between electron-withdrawing groups, EWGs) → alkene
  - **Reagents / mechanism:** Weak amine/base → carbanion addition → dehydration
  - **Example / cue:** `PhCHO + CH₂(CN)₂ —piperidine→ PhCH=C(CN)₂ + H₂O`. Active methylene: malonates, cyanoacetates, malononitrile.
- **Benzoin condensation**
  - **Transformation:** Two aromatic aldehydes without α-H → α-hydroxy ketone
  - **Reagents / mechanism:** `CN⁻`, thiamine or an N-heterocyclic carbene catalyst reverses the usual polarity of one aldehyde carbonyl (**umpolung**).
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
  - **Reagents / mechanism:** A peracid such as meta-chloroperoxybenzoic acid (`mCPBA`) transfers O concertedly. For allylic alcohols, Sharpless epoxidation uses `Ti(OiPr)₄`, chiral diethyl tartrate (DET) and tert-butyl hydroperoxide (TBHP).
  - **Example / cue:** Peracid epoxidation stereospecific: cis alkene → cis epoxide; trans → trans.
    - Enones: nucleophilic `HOO⁻` epoxidation via conjugate addition/cyclization.

## Mechanism snapshots

### Michael versus direct carbonyl addition

- In an α,β-unsaturated carbonyl `O=C–Cα=Cβ`, resonance makes both the carbonyl C and β-C electrophilic; nucleophiles may attack either site.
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

- In a four-centred transition state (TS), H and B add **syn**. B generally attaches to the less substituted C (**anti-Markovnikov**).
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


## Aliphatic electrophilic substitution

  Electrophile replaces weakly held group, often metal, at saturated C.
  $S_E$ pathways often involve polar C–M bonds.

| Path | Schematic | Rate/stereochemical cue |
| --- | --- |
| $S_E1$ | $R-M\to R^-+M^+$ slow ionization; $R^-+E^+\to R-E$ | First order if ionization limits; stabilized carbanion supports path; stereochemical memory may be lost. |
| $S_E2$ front | $R M+E X\to[R\cdots E\cdots M\cdots X]^\ddagger\to R E+M X$ | Concerted front side path; often retention. |
| $S_E2$ back | Electrophile approaches opposite the leaving group as C–M breaks | Concerted inversion at a stereogenic carbon. |
| $S_Ei$ | Associated reagent delivers E internally as C–M cleaves | Bimolecular internal/cyclic delivery; often retention. |

  $E^+$ is the electrophile. M is the electrofuge: it leaves without the bonding electron pair, which remains with carbon in the limiting ionic picture.
    Mechanism depends on substrate, counterion, solvent, reagent; no universal diagram.
  **Stork enamine alkylation:** ketone → enamine → electrophile capture at carbon → iminium salt → acid hydrolysis regenerates α alkylated ketone.
    Primary/activated electrophiles preferred; tertiary halides often eliminate.
    Unsymmetrical ketones → possible regioisomeric enamines.
  Acid/base catalysed C=C migration: protonation/deprotonation; track proton transfers.


## Elimination mechanisms

  E1
    **Sequence:** LG leaves → carbocation; base removes β H
    **Conditions / selectivity:** $v=k[RX]$; rearrangement possible; weak base/polar protic; often Zaitsev.
  E2
    **Sequence:** Base removes β H as C–X breaks/C=C forms, one step
    **Conditions / selectivity:** $v=kRX$; anti periplanar preferred; strong base; no carbocation rearrangement.
  E1cB
    **Sequence:** Base removes acidic α H → stabilized carbanion → LG departure
    **Conditions / selectivity:** Base first; poor LG plus conjugation/EWG stabilization.
  E2C
    **Sequence:** E2 like limit: strong nucleophile/weak base interacts with C as C–H breaks and $\pi$ bond forms
    **Conditions / selectivity:** Bimolecular.
      Anti/product trends are reported for selected substrates, but the mechanism is debated. A separate free carbocation is not required.
      Do not call ordinary bulky base E2 “E2C.”
  Pyrolytic/Ei
    **Sequence:** Intramolecular cyclic TS; no external strong base
    **Conditions / selectivity:** Often syn/cis elimination; examples include Cope and ester pyrolysis (Chugaev type).

  **E2 anti geometry:** the C–H and C–X bonds point in opposite directions and line up so their orbitals can overlap.
    Cyclohexane: H/LG usually trans diaxial; ring flip changes β H availability.
  **Eclipsing effect:** anti periplanar E2: staggered C–C conformation.
    Syn periplanar: eclipsed, usually higher torsional energy.
    Cyclic constraints may decide alignment; pyrolysis may use cyclic, often syn, TS.
  **Zaitsev:** more substituted alkene often major with accessible sites/small base.
  **Hofmann:** less substituted alkene may dominate with bulky base/quaternary ammonium elimination.
    Geometry/sterics may override either rule.
  **Cis / syn elimination:** H and LG depart same side when substrate/TS geometry requires (common in pyrolysis).
    This names the pathway; a “cis product” alone does not prove syn elimination.

~~~text
E2 anti: H(beta) C(beta) C(alpha) X aligned on opposite faces.
B   > H; C H electrons form C=C; C X electrons leave simultaneously.
One concerted transition state; no carbocation rearrangement.
~~~

![Anti periplanar E2 geometry and the cyclohexane trans diaxial rule](images/org_e2_antiperiplanar.svg)

## Named elimination routes

  **Hofmann:** exhaustive methylation → quaternary ammonium hydroxide → heat → often least substituted alkene (steric access/orientation).
  **Shapiro reaction:**
  1. Ketone → tosylhydrazone; strong base → dianion.
  2. N₂ loss → alkenyllithium.
  3. Proton/electrophile quench → alkene/substituted alkene.
    Regioselectivity: substrate/conditions.
  **Oxime / nitrile wording:**
    Acyclic aldoxime dehydration gives nitrile: $RCH=NOH\to RCN+H_2O$.
    Ketoximes more commonly → Beckmann rearrangement → amides/lactams.

    **Second type Beckmann fragmentation:** selected ketoximes → nitrile when C–C cleavage favourable (e.g. camphor oxime systems); not a general dehydration rule.
    If structure / reagents are absent, flag the ambiguity; do not treat $R_2C=NOH\to RCN$ as universal. 
  **E2C uncertainty:** its detailed transition state description is debated.
    Bimolecular; consider substrate, leaving group, base and observed anti/product trend.
    Do not invent an isolable intermediate.


## Photochemistry

  Grotthuss–Draper: only absorbed light can start photochemical reaction.
  Stark–Einstein: one absorbed photon activates one molecule in primary photochemical event.
  $E=h\nu=hc/\lambda$; molar photon energy $=N_Ahc/\lambda$. Shorter wavelength → higher energy.
  Quantum yield $\Phi=(\text{molecules reacted/events})/(\text{photons absorbed})$.
    May exceed 1 in chain reactions; below 1 with deactivation/side reactions.

~~~text
S0   absorption  > S1/Sn   internal conversion  > S1(v=0)
                         |                            |   fluorescence   > S0
                         |                            |   photochemistry
                         +   intersystem crossing   > T1   phosphorescence   > S0
                                                     +   nonradiative/quenching
~~~

![Jablonski diagram of singlet and triplet photophysical pathways](images/org_jablonski.svg)

  **Kasha rule:** after rapid relaxation, emission usually from lowest excited state of given multiplicity; exceptions exist.
  **Sensitization:** sensitizer absorbs light → energy/electron transfer. **Quenching:** excited state deactivation by collision/complex formation.
  **Dynamic Stern–Volmer relation:** $I_0/I=\tau_0/\tau=1+K_{SV}[Q]$ for simple diffusion controlled quenching.
    Static quenching may lower intensity without same lifetime change.
  A **photostationary state** is steady state set by reaction rates, not thermal equilibrium; composition depends on wavelength, absorption, quantum yields.
  **Excimer:** excited + identical ground state molecule. **Exciplex:** excited + different ground state molecule.
  E type delayed fluorescence: reverse intersystem crossing (triplet → singlet); P type: triplet–triplet annihilation.
  **Chemiluminescence:** light emission from excited species formed in chemical reaction.
  **Representative photoreactions:**
    trans Stilbene ↔ cis stilbene photoisomerization.
    Excited alkenes may undergo photochemical $[2+2]$; thermal selection rules differ.
    Carbonyl $n\to\pi^*$ excitation → possible Norrish I α cleavage (radicals) or Norrish II γ H abstraction/fragmentation if geometry permits.
