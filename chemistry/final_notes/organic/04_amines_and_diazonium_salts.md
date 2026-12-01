# 04. Amines and diazonium salts

## 1. Amines: classification, structure and naming

- Amine classes count carbon groups bonded to N:
  - `RNH₂`: primary (1°).
  - `R₂NH`: secondary (2°).
  - `R₃N`: tertiary (3°).
  - Do not count alkyl groups elsewhere. Quaternary ammonium salts `R₄N⁺X⁻` are not amines.
- Name as alkanamine (`propan-1-amine`) or as `N`-substituted derivatives (`N-methylethanamine`); common names list alkyl groups + amine. Aromatic `C₆H₅NH₂` = benzenamine/aniline.
- Amine nitrogen:
  - Usually `sp³` and trigonal pyramidal, with a lone pair.
  - Rapidly flips between two pyramidal shapes, so ordinary amines do not usually have separable N-enantiomers.
  - Amide N is planar because its lone pair is shared with the carbonyl.
- **Physical properties:**
  - Lower 1°/2° amines donate and accept H-bonds; 3° amines accept but do not donate.
  - Boiling points generally fall between comparable alkanes and alcohols.
  - Water solubility falls as the hydrocarbon portion grows.
  - Amines are basic; acids form water-soluble ammonium salts.
- Uses: amines are building blocks for medicines, dyes, polymers, agrochemicals and surfactants; aniline is an industrial intermediate for dyes and other aromatic products.
  - Toxicity and use are compound-specific.

## 2. Basicity and preparation

- Base equilibrium: `RNH₂ + H₂O ⇌ RNH₃⁺ + OH⁻`.
  - Basicity depends on N lone-pair availability, solvation (how well water surrounds the ion), and steric effects (crowding around N).
- **Alkylamine basicity:**
  - Alkyl groups donate by `+I`.
  - In water, hydration affects methyl/ethyl amine order; a common textbook trend is `2° > 1° > 3° > NH₃`.
  - Gas-phase proton affinity rises with alkyl substitution; state the medium.
- **Aromatic amines:**
  - Aniline is less basic than an alkylamine because its N lone pair delocalizes into the ring.
  - Ring electron-withdrawing groups lower basicity; electron donors usually raise it.
  - Pyrrole’s N lone pair supplies the aromatic sextet, so pyrrole is very weakly basic.

| Preparation | Transformation / exam cue |
|---|---|
| Alkyl halide + ammonia | `RX + 2NH₃ → RNH₂ + NH₄X`; further alkylation can give mixtures |
| Nitro reduction | `ArNO₂ → ArNH₂` (`Sn/HCl`, `Fe/HCl`, or catalytic `H₂`); basify to free amine |
| Nitrile reduction | `RCN → RCH₂NH₂` (`LiAlH₄` or `H₂/Ni`); adds methylene relative to corresponding acid chain |
| Amide reduction | `RCONH₂ → RCH₂NH₂` (`LiAlH₄`); carbonyl O removed |
| Hofmann bromamide | `RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O`; product has one fewer C |
| Gabriel synthesis | Potassium phthalimide + primary alkyl halide → hydrolysis → primary aliphatic amine; unsuitable for aryl halides/tertiary amines |
| Reductive amination | Carbonyl + NH₃/amine → imine/iminium, then reduction → amine; useful controlled C–N formation |

## 3. Chemical reactions and identification

- **Salt formation:** `RNH₂ + HCl → RNH₃⁺Cl⁻`; base restores free amine.
- **Alkylation:** amine + `RX` → a more substituted amine. Further reaction can add too many alkyl groups and form a quaternary ammonium salt. This is a common limitation.
- **Acylation:** 1°/2° amines react with acyl chloride/anhydride → amide; 3° amines lack N–H and do not form a neutral amide by this route.
- **Carbylamine/isocyanide test:** only 1° amines react: `RNH₂ + CHCl₃ + 3KOH (alc., heat) → RNC + 3KCl + 3H₂O`.
  - The product has a foul smell.
  - Treat this as a theory/test question, not a home experiment.
- **Hinsberg test** (`C₆H₅SO₂Cl`, aqueous base):
  - 1° → sulfonamide with N–H; soluble as a salt in base, then precipitates on acidification.
  - 2° → N,N-disubstituted sulfonamide; insoluble in base.
  - 3° → no sulfonamide; insoluble in base, but dissolves in acid as ammonium salt.
  - Use solubility observations to distinguish the classes.
- **Nitrous acid test** (`NaNO₂ + HCl`, cold):
  - 1° aliphatic: releases `N₂`.
  - 1° aromatic: forms diazonium salt at `0–5 °C`.
  - 2°: forms N-nitrosamine.
  - 3°: no analogous N–H nitrosation; aromatic 3° amines may undergo ring nitrosation.
- Overall for a primary aliphatic amine: `RNH₂ + HNO₂ → ROH + N₂↑ + H₂O`; the unstable aliphatic diazonium intermediate is not isolated.
- **Example:** a positive carbylamine test identifies a primary amine, but does not alone distinguish aliphatic from aromatic; combine with nitrous-acid behaviour.

## 4. Aromatic diazonium salts

### Preparation

- Balanced diazotization: `ArNH₂ + NaNO₂ + 2HCl → ArN₂⁺Cl⁻ + NaCl + 2H₂O` at `0–5 °C`.
- Keep the salt cold in aqueous solution; many dry diazonium salts are unstable / explosive.
- Aliphatic diazonium ions usually lose `N₂` readily; aryl diazonium salts are the useful synthetic intermediates.

### Substitution and coupling

| Reagent / condition | Replacement of `–N₂⁺` or coupling product |
|---|---|
| `CuCl`, `CuBr` (Sandmeyer) | `ArCl`, `ArBr` + `N₂` |
| `KI` | `ArI` + `N₂` |
| `HBF₄`, then heat (Schiemann) | `ArF` + `N₂` + `BF₃` (overall substitution) |
| `CuCN` | `ArCN` + `N₂` |
| Warm water | `ArOH` + `N₂` |
| `H₃PO₂` | `ArH` (deamination) |
| Benzene, `Cu` | biaryl formation in Gomberg–Bachmann context; radical pathway and side products possible |
| Activated phenol/aniline, mildly basic/weakly acidic conditions | Azo coupling `Ar–N=N–Ar′`; usually para to activating group, ortho if para blocked; colored azo dye |

- **Why this route is useful:** `–N₂⁺` can be replaced by groups that are hard to add directly to benzene.
  1. Nitrate benzene.
  2. Reduce `–NO₂` to `–NH₂`.
  3. Form the diazonium salt.
  4. Choose the reagent for the desired replacement group.
- **Synthetic sequence:** `C₆H₆ →[HNO₃/H₂SO₄] C₆H₅NO₂ →[Sn/HCl] C₆H₅NH₂ →[NaNO₂/HCl, 0–5°C] C₆H₅N₂⁺Cl⁻ →[CuCN] C₆H₅CN`.

![Aryl diazonium salt as a synthetic branching point](images/04_diazonium_map.svg)

### One starting material, choose the target

- Start from aniline; diazotize at `0–5 °C` to `PhN₂⁺Cl⁻`.
- Choose the product branch: `CuBr` → bromobenzene; `CuCN` → benzonitrile; warm water → phenol; `H₃PO₂` replaces `N₂⁺` by H → benzene.
- Diazotization is useful when direct aromatic substitution is unreliable. Keep the salt cold until use.

- **Coupling position decision:**
  - Phenyldiazonium + phenol / phenoxide couples mainly para when that position is free.
  - If para is occupied (e.g. p-cresol), coupling shifts mainly to the less hindered ortho site.
  - Example major product: `PhN₂⁺ + 4-methylphenoxide → 2-(phenyldiazenyl)-4-methylphenol`.
  - Check the directing group and blocked positions before choosing the isomer; mixtures can occur.

## Syllabus check

- Amine nomenclature, classification, structure, preparation, physical/chemical properties, uses and 1°/2°/3° identification: §§1–3.
- Diazonium preparation, transformations/coupling and synthetic importance: §4.

**Sources:** [NCERT Class XII, Amines](../../raw_data/02_organic_chemistry/ncert_12_part2/lech204.pdf); [LibreTexts Morsch, Amines and Heterocycles](../../raw_data/02_organic_chemistry/lt_organic_morsch/25_24_Amines_and_Heterocycles.md); e-PG Pathshala P05/P09 amine and diazonium material; [chapter outline](../../organic_outline/04_amines_and_diazonium_salts.md).
