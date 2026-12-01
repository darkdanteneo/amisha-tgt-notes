# 03. Aldehydes, ketones and carboxylic acids

## 1. Carbonyl structure and naming

- **Structures / suffixes:** aldehyde `R–CHO` (`-al`, terminal); ketone `R–CO–R′` (`-one`); carboxylic acid `R–COOH` (`-oic acid`).
- The carbonyl carbon is `sp²` and trigonal planar; `Cδ+ = Oδ−` is polarized.
- **How carbonyls react:**
  - Aldehydes and ketones react by **nucleophilic addition**: an electron-pair donor adds to the carbonyl carbon.
  - Aldehydes are usually more reactive than ketones because they have less steric crowding and less electron donation from alkyl groups.
  - Electron-withdrawing substituents increase electrophilicity; conjugation to aryl/alkenyl groups can reduce it.
- Examples: `CH₃CH₂CHO` = propanal; `CH₃COCH₂CH₃` = butan-2-one; `CH₃CH₂COOH` = propanoic acid.
- **Physical properties:**
  - C=O gives dipole–dipole forces.
  - Aldehydes/ketones accept H-bonds from water but cannot donate them.
  - Lower members are water-soluble.
  - Their b.p. exceeds alkane/ether analogues but is generally below alcohols.
  - Carboxylic acids form H-bonded dimers and have high b.p.; lower acids are water-soluble.

## 2. Preparation and reactions of aldehydes/ketones

| Starting material | Product / reagent cue |
|---|---|
| `1° RCH₂OH` | `RCHO` by controlled oxidation or dehydrogenation over Cu; strong/excess oxidant can continue to `RCOOH` |
| `2° R₂CHOH` | `R₂C=O` by oxidation/dehydrogenation |
| Acid chloride `RCOCl` | `RCHO` by Rosenmund reduction `H₂/Pd–BaSO₄` (poisoned catalyst) |
| Alkene | Ozonolysis cleaves C=C to carbonyl fragments; product depends on alkene substitution and work-up |
| Nitrile / acid derivative | Partial reduction can yield aldehyde under controlled reagent conditions; do not use full hydride excess |

### Nucleophilic addition mechanism

**Base/nucleophile route:**

1. `Nu:⁻` attacks planar `Cδ+`; `π(C=O)` electrons move to O → tetrahedral alkoxide.
2. Protonation → addition product.

**Acid route:**

1. Protonate carbonyl O, increasing electrophilicity.
2. Nucleophile attacks.
3. Deprotonate.

- Strong acid suppresses basic nucleophiles such as `OH⁻/NH₂⁻` by protonating them.

![Polar carbonyl and nucleophilic addition sequence](images/03_carbonyl_addition.svg)

| Reagent | Product / diagnostic cue |
|---|---|
| `NaBH₄` or `LiAlH₄`, then water | Aldehyde → 1° alcohol; ketone → 2° alcohol |
| `HCN` (generated from `CN⁻/H⁺`) | Cyanohydrin `R₂C(OH)CN` |
| `RMgX`, then `H₃O⁺` | New C–C bond; formaldehyde → 1° alcohol; aldehyde → 2°; ketone → 3° alcohol |
| `NH₂OH` | Oxime `C=NOH`; often E/Z forms possible |
| 2,4-DNPH | Yellow/orange hydrazone precipitate; confirms aldehyde/ketone carbonyl, not which one |
| Tollens reagent | Aldehyde oxidized to carboxylate; silver mirror. Most ketones negative |
| Fehling/Benedict | Many aliphatic aldehydes give brick-red `Cu₂O`; aromatic aldehydes often negative under standard conditions |
| Iodoform `I₂/OH⁻` | Yellow `CHI₃` for `CH₃CO–` methyl ketones and ethanal; some oxidizable `CH₃CH(OH)–` precursors also respond |

- Aldehyde oxidation: `RCHO + [O] → RCOOH`; ketones resist mild oxidation but strong oxidants cleave C–C bonds.
- Reduction:
  - `R₂C=O + 2[H] → R₂CHOH`.
  - Clemmensen: `Zn(Hg)/HCl`; acidic conditions reduce `C=O` to `CH₂`.
  - Wolff–Kishner: `NH₂NH₂, KOH, heat`; basic conditions reduce `C=O` to `CH₂`.
- **Exam trap:** 2,4-DNPH alone cannot distinguish aldehyde from ketone; use Tollens/Fehling or another selective test.

## 3. α-Hydrogen, aldol and Cannizzaro reactions

- **Keto–enol tautomerism:**
  - α-H is on the carbon next to `C=O`.
  - Base removes α-H to form a resonance-stabilized enolate.
  - Protonation at O gives an enol.
  - The electron-withdrawing carbonyl stabilizes the conjugate base.
- **Acid-catalysed α-bromination of acetone:**
  1. Add H⁺ to the carbonyl O.
  2. Remove an α-H (on the carbon next to C=O) to form an enol. This is the slow step under usual conditions.
  3. The enol reacts quickly with Br₂.
  - In this regime, rate is about proportional to `[acetone][H⁺]` and does not depend on `[Br₂]`. [Kinetic study](https://pubs.rsc.org/en/content/articlelanding/1969/c2/c29690000478)
- **Aldol:** aldehyde / ketone with at least one α-H forms an enolate.
  - Enolate adds to another carbonyl, then protonates → β-hydroxy carbonyl.
  - Heat often dehydrates it to an α,β-unsaturated carbonyl.
- **Example:** `2 CH₃CHO → CH₃CH(OH)CH₂CHO →[−H₂O, heat] CH₃CH=CHCHO` (3-hydroxybutanal → crotonaldehyde).
  - Crossed aldol is selective if one partner lacks α-H or serves as a controlled electrophile; otherwise mixtures can form.
- **Cannizzaro:** an aldehyde without an α-H reacts in concentrated base. One molecule is oxidized to carboxylate while another is reduced to alcohol.
  - `2 HCHO + NaOH → HCOONa + CH₃OH`; benzaldehyde gives benzoate + benzyl alcohol.
  - Aldehydes with α-H generally undergo aldol instead.

## 4. Carboxylic acids

- **Acidity:** `RCOOH ⇌ RCOO⁻ + H⁺`; equivalent resonance contributors delocalize charge over both O atoms.
  - Electron-withdrawing groups stabilize `RCOO⁻` and increase acidity; the effect decreases with distance.
  - `ClCH₂COOH > CH₃COOH`; formic acid is stronger than acetic acid because methyl `+I` destabilizes carboxylate.

| Acid (aqueous, about 25 °C) | Approx. pKa | Relative acidity / explanation |
|---|---:|---|
| 4-nitrobenzoic acid | 3.44 | Stronger than benzoic acid; para group has `−I` and resonance withdrawal |
| 3-nitrobenzoic acid | 3.47 | Stronger than benzoic acid; meta nitro acts mainly by `−I` |
| Benzoic acid | 4.20 | Reference; benzoate conjugate base is resonance-stabilized |

- **Matched nitrobenzoic-acid comparison:**
  - Lower pKa means stronger acid; order: `p-NO₂ ≳ m-NO₂ > H`.
  - The similar meta/para values hide a mechanistic distinction: para nitro withdraws by resonance and induction; meta nitro acts mainly by induction because it cannot directly stabilize the carboxylate by resonance.
  - Values are approximate and solvent-dependent.
- **Preparation:**
  - Oxidize 1° alcohols or aldehydes.
  - Hydrolyse nitriles, esters, amides or acyl halides.
  - Carboxylate a Grignard reagent: `RMgX + CO₂`, then acidic work-up → `RCOOH` with one added carbon.
- **Reactions:**
  - Salt formation: `RCOOH + NaOH → RCOONa + H₂O`; bicarbonate releases `CO₂` (distinguishes typical carboxylic acid from phenol).
  - Esterification: `RCOOH + R′OH ⇌ RCOOR′ + H₂O` (`H⁺`, heat); equilibrium shifts with excess reagent/removal of water.
  - Ester hydrolysis: acid (`H⁺/H₂O`) is reversible; base (`OH⁻`, heat) gives alcohol + carboxylate (saponification).
    - Nucleophilic addition gives a tetrahedral intermediate; elimination restores `C=O`.
    - Carboxylate formation drives the basic reaction forward.
  - Acyl substitution: `RCOOH → RCOCl` (`SOCl₂`); acid chloride gives ester/amide/anhydride with appropriate nucleophile.
  - Reduction: `LiAlH₄`, then water → primary alcohol; `NaBH₄` usually does not reduce carboxylic acids.
  - Decarboxylation: β-keto acids readily lose `CO₂` on heating; sodium salts can decarboxylate with soda lime under suitable conditions.
- **Uses:**
  - Carboxylic acids: food acids (acetic/citric); polymer and pharmaceutical intermediates; soaps/surfactants as carboxylate salts.
  - Formaldehyde solution: resin feedstock/preservative; hazardous and not for casual exposure.
  - Benzaldehyde: fragrance/flavour manufacture.
  - Acetone and other ketones: solvents and synthesis feedstocks.

### Worked product selection

- `CH₃CH₂CHO + NaBH₄ → CH₃CH₂CH₂OH` (propanal → propan-1-ol).
- `CH₃COCH₃ + CH₃MgBr`, then `H₃O⁺` → `(CH₃)₃COH` (three-carbon ketone + one-carbon nucleophile → tertiary alcohol).
- `C₆H₅CHO + conc. NaOH` → `C₆H₅COO⁻ + C₆H₅CH₂OH` (no α-H: Cannizzaro).
- A ketone-positive 2,4-DNPH test plus negative Tollens test supports a ketone; rule out special reducing ketones/conditions if the question specifies them.
- PYQ-style cues: compare aldehyde/ketone boiling points from dipole forces and identify the tetrahedral intermediate in base-promoted ester hydrolysis (26018 Q40/Q25; different post code).

### Short prediction checks

- **Ozonolysis is a bond cut:** replace each alkene C=C by C=O; each alkene carbon keeps its original substituents.
- Example: `CH₃–CH=CH–CH₃ —1. O₃; 2. Zn/H₂O→ 2 CH₃CHO`.
- For a terminal alkene, `RCH=CH₂` gives `RCHO + HCHO` under reductive work-up.
- Oxidative work-up can further oxidize the aldehydes.

- **Boiling-point comparison (similar molar mass):** propane (~−42 °C) < propanal (~49 °C) < propan-1-ol (~97 °C).
  - Propane has dispersion forces only.
  - Carbonyl dipole raises aldehyde b.p. above an alkane.
  - Alcohols donate intermolecular H-bonds, so propanal remains below propan-1-ol.

| Starting aldehyde | α-H? | Preferred base reaction | Product cue |
|---|---:|---|---|
| Propanal, `CH₃CH₂CHO` | Yes | Aldol (dilute base, controlled conditions) | `2 CH₃CH₂CHO → CH₃CH₂CH(OH)CH(CH₃)CHO` (β-hydroxy aldehyde; dehydration on heating) |
| Benzaldehyde, `PhCHO` | No | Cannizzaro (concentrated `OH⁻`) | `2 PhCHO → PhCOO⁻ + PhCH₂OH` |

- **Decision:** inspect the carbon adjacent to `C=O`.
  - At least one α-H enables enolate / aldol chemistry.
  - A non-enolizable aldehyde can disproportionate by Cannizzaro.
  - Mixed aldol requires selectivity control to avoid product mixtures.

## Syllabus check

- Naming, carbonyl polarity, preparation and properties: §§1–2.
- Nucleophilic addition mechanism and key tests/reactions: §2.
- α-H reactivity, aldol and Cannizzaro: §3.
- Carboxylic-acid naming/acidity/preparation/properties/uses: §§1 and 4.

**Sources:** [NCERT Class XII, Aldehydes, Ketones and Carboxylic Acids](../../raw_data/02_organic_chemistry/ncert_12_part2/lech203.pdf); [LibreTexts Morsch, Aldehydes and Ketones](../../raw_data/02_organic_chemistry/lt_organic_morsch/20_19_Aldehydes_and_Ketones-_Nucleophilic_Addition_Reactions.md); [LibreTexts Morsch, Carboxylic Acids](../../raw_data/02_organic_chemistry/lt_organic_morsch/21_20_Carboxylic_Acids_and_Nitriles.md); [3-nitrobenzoic acid pKa](https://pubchem.ncbi.nlm.nih.gov/compound/3-Nitrobenzoic-acid) and [4-nitrobenzoic acid pKa](https://pubchem.ncbi.nlm.nih.gov/compound/6108); [chapter outline](../../organic_outline/03_aldehydes_ketones_and_carboxylic_acids.md). PYQ-style practice: [26018 question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md), Q25/Q40 (different post code; extracted index, not answer key).
