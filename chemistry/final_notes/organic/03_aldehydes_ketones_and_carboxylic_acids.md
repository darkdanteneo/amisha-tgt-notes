# 03. Aldehydes, ketones and carboxylic acids

## 1. Carbonyl structure and naming

- **Structures / suffixes:** aldehyde `R–CHO` (`-al`, terminal); ketone `R–CO–R′` (`-one`); carboxylic acid `R–COOH` (`-oic acid`).
- Carbonyl carbon: `sp²`, trigonal planar; polarized `Cδ+ = Oδ−`.
- **Reactivity:**
  - Aldehydes/ketones: **nucleophilic addition**; electron-pair donor attacks carbonyl C.
  - Aldehydes usually > ketones: less steric crowding and alkyl electron donation.
  - Electron-withdrawing groups ↑ electrophilicity; aryl/alkenyl conjugation can ↓ it.
- Examples: `CH₃CH₂CHO` = propanal; `CH₃COCH₂CH₃` = butan-2-one; `CH₃CH₂COOH` = propanoic acid.
- **Physical properties:**
  - C=O: dipole–dipole forces.
  - Aldehydes/ketones: H-bond acceptors from water; not donors.
  - Lower members: water-soluble.
  - b.p.: above alkane/ether analogues; generally below alcohols.
  - Carboxylic acids: H-bonded dimers, high b.p.; lower acids water-soluble.

## 2. Preparation and reactions of aldehydes/ketones

| Starting material | Product / reagent cue |
|---|---|
| `1° RCH₂OH` | `RCHO`: controlled oxidation or Cu dehydrogenation; strong/excess oxidant → `RCOOH` |
| `2° R₂CHOH` | `R₂C=O` by oxidation/dehydrogenation |
| Acid chloride `RCOCl` | `RCHO` by Rosenmund reduction `H₂/Pd–BaSO₄` (poisoned catalyst) |
| Alkene | Ozonolysis: C=C cleavage → carbonyls; products depend on substitution/work-up |
| Nitrile / acid derivative | Controlled partial reduction → aldehyde; avoid excess hydride |

### Nucleophilic addition mechanism

**Base/nucleophile route:**

1. `Nu:⁻` → planar `Cδ+`; `π(C=O)` → O → tetrahedral alkoxide.
2. Protonation → addition product.

**Acid route:**

1. Carbonyl O protonation → greater electrophilicity.
2. Nucleophile attacks.
3. Deprotonation.

- Strong acid protonates/suppresses basic nucleophiles, e.g. `OH⁻/NH₂⁻`.

![Polar carbonyl and nucleophilic addition sequence](images/03_carbonyl_addition.svg)

| Reagent | Product / diagnostic cue |
|---|---|
| `NaBH₄` or `LiAlH₄`, then water | Aldehyde → 1° alcohol; ketone → 2° alcohol |
| `HCN` (generated from `CN⁻/H⁺`) | Cyanohydrin `R₂C(OH)CN` |
| `RMgX`, then `H₃O⁺` | New C–C bond; formaldehyde → 1° alcohol; aldehyde → 2°; ketone → 3° alcohol |
| `NH₂OH` | Oxime `C=NOH`; often E/Z forms possible |
| 2,4-DNPH | Yellow/orange hydrazone precipitate: aldehyde/ketone carbonyl, no distinction |
| Tollens reagent | Aldehyde → carboxylate; silver mirror. Most ketones negative |
| Fehling/Benedict | Many aliphatic aldehydes: brick-red `Cu₂O`; aromatic aldehydes often negative under standard conditions |
| Iodoform `I₂/OH⁻` | Yellow `CHI₃`: methyl ketones `CH₃CO–`, ethanal and some oxidizable `CH₃CH(OH)–` precursors |

- Oxidation: `RCHO + [O] → RCOOH`; ketones resist mild oxidants, strong oxidants cleave C–C.
- Reduction:
  - `R₂C=O + 2[H] → R₂CHOH`.
  - Clemmensen: `Zn(Hg)/HCl`; acidic `C=O → CH₂`.
  - Wolff–Kishner: `NH₂NH₂, KOH, heat`; basic `C=O → CH₂`.
- **Exam trap:** 2,4-DNPH cannot distinguish aldehyde/ketone; use Tollens/Fehling or another selective test.

## 3. α-Hydrogen, aldol and Cannizzaro reactions

- **Keto–enol tautomerism:**
  - α-H: H on carbon adjacent to `C=O`.
  - Base removes α-H → resonance-stabilized enolate.
  - O protonation → enol.
  - Electron-withdrawing carbonyl stabilizes conjugate base.
- **Acid-catalysed α-bromination of acetone:**
  1. Protonate carbonyl O.
  2. Remove α-H → enol (usually slow step).
  3. Enol + Br₂: fast.
  - Rate ≈ $k[\mathrm{acetone}][\mathrm{H^+}]$; independent of $[\mathrm{Br_2}]$ in this regime. [Kinetic study](https://pubs.rsc.org/en/content/articlelanding/1969/c2/c29690000478)
- **Aldol:** aldehyde/ketone with ≥1 α-H → enolate.
  - Enolate + carbonyl, then protonation → β-hydroxy carbonyl.
  - Heat often dehydrates → α,β-unsaturated carbonyl.
- **Example:** `2 CH₃CHO → CH₃CH(OH)CH₂CHO →[−H₂O, heat] CH₃CH=CHCHO` (3-hydroxybutanal → crotonaldehyde).
  - Crossed aldol: selective if one partner lacks α-H or is a controlled electrophile; otherwise mixtures.
- **Cannizzaro:** aldehyde without α-H + concentrated base → disproportionation: carboxylate + alcohol.
  - `2 HCHO + NaOH → HCOONa + CH₃OH`; benzaldehyde gives benzoate + benzyl alcohol.
  - Aldehydes with α-H generally undergo aldol.

## 4. Carboxylic acids

- **Acidity:** `RCOOH ⇌ RCOO⁻ + H⁺`; equivalent resonance contributors delocalize charge over both O atoms.
  - Electron-withdrawing groups stabilize `RCOO⁻` → ↑ acidity; effect decreases with distance.
  - `ClCH₂COOH > CH₃COOH`; formic > acetic acid: methyl `+I` destabilizes carboxylate.

| Acid (aqueous, about 25 °C) | Approx. pKa | Relative acidity / explanation |
|---|---:|---|
| 4-nitrobenzoic acid | 3.44 | Stronger than benzoic acid; para group has `−I` and resonance withdrawal |
| 3-nitrobenzoic acid | 3.47 | Stronger than benzoic acid; meta nitro acts mainly by `−I` |
| Benzoic acid | 4.20 | Reference; benzoate conjugate base is resonance-stabilized |

- **Matched nitrobenzoic-acid comparison:**
  - Lower pKa → stronger acid: `p-NO₂ ≳ m-NO₂ > H`.
  - Similar values; para nitro: resonance and induction withdrawal. Meta nitro: mainly induction; no direct resonance stabilization of carboxylate.
  - Values: approximate, solvent-dependent.
- **Preparation:**
  - Oxidation: 1° alcohols/aldehydes.
  - Hydrolysis: nitriles, esters, amides, acyl halides.
  - Grignard carboxylation: `RMgX + CO₂`, acid work-up → `RCOOH` (+1 C).
- **Reactions:**
  - Salt formation: `RCOOH + NaOH → RCOONa + H₂O`; bicarbonate → `CO₂` (typical acid vs phenol test).
  - Esterification: `RCOOH + R′OH ⇌ RCOOR′ + H₂O` (`H⁺`, heat); excess reagent/water removal shifts equilibrium.
  - Ester hydrolysis: acid (`H⁺/H₂O`), reversible; base (`OH⁻`, heat) → alcohol + carboxylate (saponification).
    - Nucleophilic addition → tetrahedral intermediate → elimination restores `C=O`.
    - Carboxylate formation drives basic hydrolysis forward.
  - Acyl substitution: `RCOOH → RCOCl` (`SOCl₂`); acid chloride + appropriate nucleophile → ester/amide/anhydride.
  - Reduction: `LiAlH₄`, then water → primary alcohol; `NaBH₄` usually does not reduce carboxylic acids.
  - Decarboxylation: β-keto acids: heat → `CO₂` loss; sodium salts: soda-lime decarboxylation under suitable conditions.
- **Uses:**
  - Carboxylic acids: food acids (acetic/citric); polymer and pharmaceutical intermediates; soaps/surfactants as carboxylate salts.
  - Formaldehyde solution: resin feedstock/preservative; hazardous and not for casual exposure.
  - Benzaldehyde: fragrance/flavour manufacture.
  - Acetone and other ketones: solvents and synthesis feedstocks.

### Worked product selection

- `CH₃CH₂CHO + NaBH₄ → CH₃CH₂CH₂OH` (propanal → propan-1-ol).
- `CH₃COCH₃ + CH₃MgBr`, then `H₃O⁺` → `(CH₃)₃COH` (three-carbon ketone + one-carbon nucleophile → tertiary alcohol).
- `C₆H₅CHO + conc. NaOH` → `C₆H₅COO⁻ + C₆H₅CH₂OH` (no α-H: Cannizzaro).
- Positive 2,4-DNPH + negative Tollens → supports ketone; check for reducing ketones/special conditions.
- PYQ-style cues: compare aldehyde/ketone boiling points from dipole forces and identify the tetrahedral intermediate in base-promoted ester hydrolysis (26018 Q40/Q25; different post code).

### Short prediction checks

- **Ozonolysis:** C=C → C=O at each C; original substituents retained.
- Example: `CH₃–CH=CH–CH₃ —1. O₃; 2. Zn/H₂O→ 2 CH₃CHO`.
- Terminal alkene: `RCH=CH₂ → RCHO + HCHO` (reductive work-up).
- Oxidative work-up can further oxidize aldehydes.

- **Boiling-point comparison (similar molar mass):** propane (~−42 °C) < propanal (~49 °C) < propan-1-ol (~97 °C).
  - Propane: dispersion forces only.
  - Carbonyl dipole → aldehyde b.p. above alkane.
  - Alcohol intermolecular H-bond donation → propanal b.p. below propan-1-ol.

| Starting aldehyde | α-H? | Preferred base reaction | Product cue |
|---|---:|---|---|
| Propanal, `CH₃CH₂CHO` | Yes | Aldol (dilute base, controlled conditions) | `2 CH₃CH₂CHO → CH₃CH₂CH(OH)CH(CH₃)CHO` (β-hydroxy aldehyde; dehydration on heating) |
| Benzaldehyde, `PhCHO` | No | Cannizzaro (concentrated `OH⁻`) | `2 PhCHO → PhCOO⁻ + PhCH₂OH` |

- **Decision:** inspect C adjacent to `C=O`.
  - ≥1 α-H enables enolate/aldol chemistry.
  - Non-enolizable aldehyde: possible Cannizzaro disproportionation.
  - Mixed aldol: selectivity control avoids mixtures.

## Syllabus check

- Naming, carbonyl polarity, preparation and properties: §§1–2.
- Nucleophilic addition mechanism and key tests/reactions: §2.
- α-H reactivity, aldol and Cannizzaro: §3.
- Carboxylic-acid naming/acidity/preparation/properties/uses: §§1 and 4.

**Sources:** [NCERT Class XII, Aldehydes, Ketones and Carboxylic Acids](../../raw_data/02_organic_chemistry/ncert_12_part2/lech203.pdf); [LibreTexts Morsch, Aldehydes and Ketones](../../raw_data/02_organic_chemistry/lt_organic_morsch/20_19_Aldehydes_and_Ketones-_Nucleophilic_Addition_Reactions.md); [LibreTexts Morsch, Carboxylic Acids](../../raw_data/02_organic_chemistry/lt_organic_morsch/21_20_Carboxylic_Acids_and_Nitriles.md); [3-nitrobenzoic acid pKa](https://pubchem.ncbi.nlm.nih.gov/compound/3-Nitrobenzoic-acid) and [4-nitrobenzoic acid pKa](https://pubchem.ncbi.nlm.nih.gov/compound/6108); [chapter outline](../../organic_outline/03_aldehydes_ketones_and_carboxylic_acids.md). PYQ-style practice: [26018 question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md), Q25/Q40 (different post code; extracted index, not answer key).
