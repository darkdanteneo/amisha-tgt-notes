# 11. Reagents in organic synthesis

Choose reagent by transformation; check substrate, solvent, temperature, moisture sensitivity and stereochemistry.

![Organic synthesis reagents grouped by main role](images/11_reagent_map.svg)

## Reagent map

- **BF₃·OEt₂**
  - **Form / preparation:** BF₃ Lewis acid coordinated to ether; industrial BF₃ from borates/fluoride and H₂SO₄
  - **Use:** Activates carbonyls, acetals and epoxides; promotes rearrangements and Prins cyclization
  - **Cue / limit:** Accepts O/N lone pair; water deactivates.
- **NBS (N-bromosuccinimide)**
  - **Form / preparation:** `succinimide + Br₂ + NaOH → NBS + NaBr + H₂O`
  - **Use:** Allylic/benzylic radical bromination; aqueous NBS can form bromohydrins
  - **Cue / limit:** Low steady [Br₂] favours allylic C–H substitution over alkene addition.
- **CH₂N₂** (diazomethane)
  - **Form / preparation:** Dilute ethereal solution; precursor: **Diazald** (`N`-methyl-`N`-nitroso-`p`-toluenesulfonamide) + base
  - **Use:** Carboxylic acids → methyl esters; homologation via diazoketone/Wolff rearrangement
  - **Cue / limit:** Highly toxic/explosive; specialist controls required. N₂ loss drives reactions.
- **Pb(OAc)₄** (lead tetraacetate, LTA)
  - **Form / preparation:** Pb(IV) acetate: Pb₃O₄ + acetic acid/acetic anhydride
  - **Use:** Vicinal diol cleavage → carbonyls; oxidative decarboxylation; α-acetoxylation
  - **Cue / limit:** Compare periodic acid; cyclic Pb(IV) diester formation controls cleavage.
- **OsO₄**
  - **Form / preparation:** Os metal + O₂ → volatile Os(VIII) oxide
  - **Use:** Syn dihydroxylation of alkenes
  - **Cue / limit:** Cyclic osmate ester → reducing work-up → cis-1,2-diol. Highly toxic.
- **Prevost / Woodward**
  - **Form / preparation:** I₂ + AgOAc, dry vs wet conditions
  - **Use:** Anti vs syn hydroxylation of alkenes, respectively
  - **Cue / limit:** **Dry Prevost → anti diol; wet Woodward → syn diol** after hydrolysis.
- **LiAlH₄ (lithium aluminium hydride, LAH)**
  - **Form / preparation:** LiH + AlCl₃, dry; ether or tetrahydrofuran (THF)
  - **Use:** Strong hydride reduction: aldehydes/ketones → alcohols; acids/esters/acyl derivatives → alcohols; nitriles/amides → amines
  - **Cue / limit:** Violent reaction with water; controlled aqueous work-up after reaction.
- **NaBH₄**
  - **Form / preparation:** Commercial borohydride; often compatible with alcohol/water
  - **Use:** Aldehydes and ketones → alcohols
  - **Cue / limit:** Milder than LAH; esters, acids, amides usually unchanged under routine conditions.
- **RMgX** (Grignard)
  - **Form / preparation:** `R–X + Mg → RMgX` in rigorously dry ether/THF
  - **Use:** Carbonyl addition → C–C bond; CO₂, work-up → carboxylic acid
  - **Cue / limit:** Strong base/nucleophile; quenched by water, alcohol, acid, amine N–H or terminal alkyne.
- **RZnX / R₂Zn**
  - **Form / preparation:** RX + activated Zn; or transfer R from another metal to Zn (**transmetallation**)
  - **Use:** C–C coupling/addition; `CH₂I₂/Zn(Cu)` forms a zinc carbenoid for stereospecific cyclopropanation (Simmons–Smith)
  - **Cue / limit:** Less basic/reactive than RLi/RMgX; often fewer side reactions. Cis alkene → cis-disubstituted cyclopropane.
- **RLi** (organolithium)
  - **Form / preparation:** `R–X + 2Li → RLi + LiX` in dry hydrocarbon/ether; or directed metalation
  - **Use:** Strong base and nucleophile; metal–halogen exchange; carbonyl addition; deprotonation
  - **Cue / limit:** Very moisture/air sensitive; more basic/reactive than Grignard.
- **Wilkinson catalyst** `RhCl(PPh₃)₃`
  - **Form / preparation:** RhCl₃ + PPh₃, followed by reduction and ligand assembly
  - **Use:** Homogeneous alkene hydrogenation with H₂ (same phase as catalyst)
  - **Cue / limit:** Syn H addition; phosphine loss opens reactive Rh site.
- **1,3-Dithiane**
  - **Form / preparation:** Carbonyl + 1,3-propanedithiol under acid → thioacetal
  - **Use:** Corey–Seebach **umpolung** reverses the usual polarity of carbonyl carbon: the protected carbon acts as an acyl-anion equivalent for alkylation, then sulfur removal restores C=O.
  - **Cue / limit:** Protects the carbonyl while its carbon becomes a nucleophile after losing H⁺.
- **Grubbs catalyst**
  - **Form / preparation:** Ru alkylidene complex; used in small catalytic amounts
  - **Use:** Alkene metathesis: ring-closing (RCM), cross-metathesis, ring-opening metathesis polymerization (ROMP)
  - **Cue / limit:** C=C exchange via four-membered metallacyclobutane; ethylene removal may drive RCM.
- **DCC** `Cy–N=C=N–Cy`
  - **Form / preparation:** Dicyclohexylcarbodiimide
  - **Use:** Acids + amines/alcohols → amides/esters; DCC with dimethyl sulfoxide (DMSO) can oxidize alcohols.
  - **Cue / limit:** Acid → O-acylisourea intermediate; dicyclohexylurea (DCU) by-product.
- **LDA (lithium diisopropylamide)** `LiN(i-Pr)₂`
  - **Form / preparation:** Diisopropylamine + n-BuLi, dry THF, low temperature
  - **Use:** Strong bulky, usually non-nucleophilic base → kinetic (faster-forming) enolate
  - **Cue / limit:** Low-temperature enolate formation, then electrophile addition → less self-aldol.
- **DDQ (2,3-dichloro-5,6-dicyano-1,4-benzoquinone)**
  - **Form / preparation:** Electron-poor chlorocyanobenzoquinone
  - **Use:** Dehydrogenation/aromatization; oxidative removal of para-methoxybenzyl (PMB) protecting groups
  - **Cue / limit:** Hydride/electron acceptor; DDQH₂ often precipitates.

## Selectivity comparisons that solve common questions

### Reductions

| Substrate | NaBH₄ | LiAlH₄ |
|---|---|---|
| Aldehyde / ketone | Primary/secondary alcohol | Primary/secondary alcohol |
| Ester / carboxylic acid | Usually unchanged | Primary alcohol (after work-up) |
| Amide / nitrile | Usually unchanged | Amine (after work-up) |

- **Example:** ethyl benzoate → benzyl alcohol with another ketone present?
  - LAH reduces ester and ketone.
  - NaBH₄ selectively reduces ketone; protection/sequence required to obtain benzyl alcohol.

### Alkene to vicinal diol

| Conditions | Outcome at the two newly formed C–O bonds |
|---|---|
| `OsO₄`, then reductive hydrolysis | **Syn** addition; cis diol on a ring |
| `I₂/AgOAc`, dry, then hydrolysis (Prevost) | **Anti** diol |
| `I₂/AgOAc`, wet conditions (Woodward) | **Syn** diol |

- Cyclohexene: syn product = cis-1,2-cyclohexanediol; anti product = trans-1,2-cyclohexanediol.
- Check dry/wet conditions for syn/anti outcome.

![Syn and anti dihydroxylation outcomes on a cyclohexene ring](images/11_syn_anti_diol.svg)

![Stereospecific Simmons–Smith cyclopropanation of cis and trans alkenes](images/11_simmons_smith_stereochemistry.svg)

### Carbonyl C–C bond formation

- `RMgX`/`RLi`: `R⁻` equivalent adds to carbonyl; `R'₂C=O → R'₂C(OH)R` after aqueous work-up.
- Formaldehyde → 1° alcohol; aldehyde → 2°; ketone → 3°.
- `R₂Zn`: milder; useful as less basic carbon nucleophile.
- 1,3-Dithiane umpolung: protect carbonyl → deprotonate → C attacks electrophile → deprotect to restore C=O.
- **Simmons–Smith:** zinc carbenoid `ICH₂ZnI`: concerted `CH₂` transfer to one alkene face; substituent relationships retained.
  - cis-2-butene → **meso cis**-1,2-dimethylcyclopropane.
  - trans-2-butene → a **racemic trans** pair.
  - See the organozinc row in the `Reagent map`.

- Figure: cyclohexene cis/trans ring faces.
- Cyclopentene: syn → cis-1,2-cyclopentanediol; anti → trans-1,2-cyclopentanediol.

![Syn versus anti dihydroxylation on cyclopentene](images/11_cyclopentene_syn_anti.svg)

## Representative mechanisms

- **NBS allylic bromination:**
  - `Br·` removes allylic H → resonance-stabilized allyl radical.
  - The radical takes Br from a low concentration of `Br₂`.
  - NBS + HBr makes more `Br₂`.
  - Resonance → possible Br substitution at different allylic sites.
- **Diazomethane esterification:** `RCO₂H + CH₂N₂ → RCO₂⁻ + CH₃N₂⁺ → RCO₂CH₃ + N₂`.
  1. Acid protonates diazomethane.
  2. Carboxylate displaces N₂ from methyl diazonium.
- **DCC coupling:**
  1. `RCO₂H + DCC → O-acylisourea`.
  2. `R'NH₂` attacks its acyl carbonyl → `RCONHR' + DCU`.
  - Activated chiral amino acids may racemize; hydroxybenzotriazole (HOBt) additives reduce racemization in peptide coupling.
- **LDA enolate:**
  - Low T: LDA rapidly/irreversibly removes less crowded α-H → kinetic enolate.
  - `R–X` → α-alkylation.
  - Warmer, reversible conditions favour more substituted, more stable thermodynamic enolate.
- **Wilkinson hydrogenation:** alkene binds Rh → H₂ oxidative addition → sequential H transfer → alkane release/catalyst regeneration.
- **Grubbs metathesis:** alkene + Ru=CHR → four-membered metallacyclobutane → cycloreversion exchanges alkene fragments.
  - RCM: dilution and ethylene removal often favour ring closure.

## Short exam checks

1. **Need syn hydroxylation of cyclohexene?** `OsO₄` work-up or wet Woodward conditions. **Need anti?** dry Prevost conditions.
2. **Which reagent reduces an ester but usually not an isolated alkene?** LAH reduces the ester; the alkene usually remains.
3. **A Grignard reagent is made in ether, then exposed to water.** It is quenched to `RH`; exclude protic groups until the final work-up.
4. **How to make a ketone carbon act as a nucleophile?** Convert it to a 1,3-dithiane, deprotonate/alkylate, then regenerate the carbonyl.
5. **Which reagent is a non-nucleophilic base for a kinetic enolate?** LDA at low temperature.


## Organic synthesis reagents

  Gilman $R_2CuLi$
    **Representative use:** 1,4 conjugate addition to enones; coupling with primary $R'X$; acyl chloride → ketone
    **Selectivity / limitation:** Softer/less reactive than Grignard.
      Coupling favours primary, allylic or benzylic $R'X$.
      Tertiary $R'X$ often eliminates.
      Results depend on organocuprate mixture/conditions.
  TMSI
    **Representative use:** Ether/ester cleavage/dealkylation; iodide attacks alkyl → silylated oxygen product
    **Selectivity / limitation:** Water sensitive; site depends on substrate. Protect acid /iodide sensitive groups.
  $SeO_2$
    **Representative use:** Allylic oxidation (Riley) and some alpha oxidations of carbonyl compounds
    **Selectivity / limitation:** Requires allylic H; site depends on substitution/conditions. Overoxidation and selenium waste possible.
  $Bu_3SnH$ + radical initiator
    **Representative use:** Radical dehalogenation; radical chain reductions/cyclizations
    **Selectivity / limitation:** Weak C–H donor.
      May reduce other radical reactive groups.
      Organotin toxic, difficult to remove; use alternatives where possible, manage waste.

  Learn each reagent transformation, radical/ionic pathway and affected groups.
