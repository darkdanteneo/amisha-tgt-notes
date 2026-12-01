# 08. Aromatic electrophilic substitution

## Arenium-ion mechanism

- Net: `Ar–H + E⁺ → Ar–E + H⁺`; the ring replaces H and regains aromaticity.
- Step 1: π electrons attack `E⁺`. A resonance-stabilized **arenium (Wheland) σ-complex** forms, and the ring briefly loses aromaticity.
  - This is usually the slow step that controls the rate.
- Step 2: a base removes the proton from the attacked carbon; the C–H pair restores the π bond and aromaticity.
- Rate depends on the ring's electron density and on how much electrophile forms. Strongly activated rings react faster. Deactivated rings often need stronger conditions.

![Electrophilic aromatic substitution and directing effects](images/08_eas_map.svg)

![Original e-PG Pathshala figure: two-step arenium-ion formation and deprotonation](images/source_p05_m28_eas_steps.png)

*Source figure crop: e-PG Pathshala P05 M28, p. 9; paired with the concise directing-effects redraw above.*

## Orientation, reactivity and ortho/para ratio

| Ring substituent already present | Typical direction | Relative rate vs benzene | Why |
|---|---|---|---|
| `–OH, –OR, –NH₂, –NHR, –NR₂`, alkyl | ortho/para | activating | Lone-pair donation or hyperconjugation stabilizes o/p σ-complexes |
| Halogens `–F, –Cl, –Br, –I` | ortho/para | deactivating | Strong `−I` slows attack; lone-pair resonance directs o/p |
| `–NO₂, –SO₃H, –CN, –CHO, –COR, –CO₂H, –CO₂R, –NR₃⁺` | meta | deactivating | These electron-withdrawing groups (EWGs) destabilize o/p σ-complexes with positive charge next to or on the substituted carbon |

- **Ortho/para ratio:**
  - Two ortho sites and one para site give a statistical preference for the ortho product.
  - Crowding, electronic effects, reversibility and reaction conditions can change the ratio.
  - `o:p = 2:1` is not a general rule.
- **Why meta directing:** compare the σ-complex resonance structures.
  - o/p attack places positive charge at or near the EWG-bearing carbon, which is especially unfavourable.
  - Meta direction does not mean the meta σ-complex is most stabilized in isolation.
- Aniline and phenol strongly direct ortho/para.
  - In strongly acidic medium, amines may be protonated (`–NH₃⁺`) and become meta-directing/deactivated.
  - Protect the amino group if needed.
- For a ring with two substituents, note where each one directs the next group.
  - Choose a position favored by both when possible.
  - If they disagree, consider crowding and which group activates the ring more strongly.

## Quantitative reactivity and electrophile strength

- Compare reaction rates for a matched series to measure how substituents affect reactivity.
  - Hammett form: `log(kX/kH) = ρσ`.
  - `ρ < 0` commonly signals positive-charge build-up in the rate-limiting transition state.
  - Strong resonance donation may require `σ⁺` (Brown–Okamoto) rather than ordinary `σ` constants.
- Do not use one Hammett line for reactions with different mechanisms or very different conditions.
  - Compare rates at the same solvent, temperature and method of forming the electrophile.
- **Electrophiles often generated in situ:**
  - Nitration: `NO₂⁺`.
  - Bromination: `Br⁺`-equivalent (`Br₂/FeBr₃`).
  - Sulfonation: `SO₃` / protonated `SO₃`.
  - Friedel–Crafts acylation: `RCO⁺`.
  - Friedel–Crafts alkylation: `R⁺` / complexed alkyl donor.
- **Friedel–Crafts limits:**
  - Strongly deactivated rings react poorly; unprotected amines bind the Lewis acid catalyst.
  - Alkylation uses alkyl donors: aryl and vinyl halides cannot form the needed alkyl electrophile.
  - Check alkylation for rearrangement and addition of more than one alkyl group.
  - Acylation: an acylium ion reacts with the ring; work-up releases the ketone from the Lewis-acid complex.
- Greater effective electrophile concentration / strength generally accelerates ring attack; substrate still controls regioselectivity.

## Ipso attack and other aromatic systems

- **Ipso attack:** the electrophile attacks a ring carbon that already has a substituent.
  - That substituent may leave, move or be replaced, so the reaction does not have to replace H.
- **Concrete ipso example:** hot aqueous acid removes a temporary sulfonic-acid block: `p-CH₃C₆H₄SO₃H + H₂O → C₆H₅CH₃ + H₂SO₄`.
  - The ipso carbon loses `–SO₃H` and regains H (desulfonation): a reverse-EAS ipso displacement.
  - Install `–SO₃H` to block a position, then remove it after the desired substitution.
- Sulfonation is reversible: `Ar–SO₃H + H₂O —H⁺, heat→ Ar–H + H₂SO₄` (desulfonation). `–SO₃H` can therefore act as a temporary blocking/directing group.
- **Naphthalene:** attack at the α (1-) position is often faster because its σ-complex has a resonance form with one ring still aromatic.
  - Conditions and reversibility can change the product ratio.
- **Five-membered heteroarenes:**
  - Pyrrole, furan and thiophene generally react at C2 (α); the σ-complex has more resonance stabilization.
  - Pyrrole is most activated and acid-sensitive; thiophene is more robust.
- **Pyridine:** the ring is deactivated toward EAS; if forced, substitution tends toward C3 to avoid a σ-complex with positive charge on N.
  - Protonation makes it still less reactive.

## Named reactions in the syllabus

- Azo coupling
  - **Reagents / transformation:** `ArN₂⁺ + activated Ar′H → Ar–N=N–Ar′ + H⁺` (mildly acidic for aniline; alkaline for phenoxide)
  - **Key point:** EAS on an activated aromatic ring; para product often predominates unless blocked. Azo dyes are conjugated.
- Vilsmeier–Haack
  - **Reagents / transformation:** `ArH + DMF/POCl₃`, then hydrolysis → `Ar–CHO`
  - **Key point:** DMF/POCl₃ forms an iminium electrophile `[(CH₃)₂N=CHCl]⁺`; ring substitution then hydrolysis gives aldehyde. Formylates activated arenes/heteroarenes.
- Scholl coupling
  - **Reagents / transformation:** Biaryl/PAH precursor + oxidant/Lewis acid (e.g. DDQ, FeCl₃) → new intramolecular C–C bond
  - **Key point:** Oxidative aryl–aryl cyclodehydrogenation; regiochemistry and mechanism depend on substrate/conditions.
- Electrophilic amination
  - **Reagents / transformation:** Arene + an N-electrophile (classical `NH₂OSO₃H`, `NH₂OH`/Lewis acid conditions) → arylamine
  - **Key point:** Direct amination can be low-yield/polyamination-prone; nitration–reduction is a common synthetic alternative.
    - Keep distinct from Chichibabin `S_NAr` amination of pyridine.
- Fries rearrangement
  - **Reagents / transformation:** `ArOCO–R + AlCl₃, Δ → o-/p-HO–Ar–COR`
  - **Key point:** Acyl group migrates from phenoxy oxygen to the ring; temperature/solvent influence o:p distribution.
- Hofmann–Martius rearrangement
  - **Reagents / transformation:** `Ar–N(R)₂` / arylalkylamine + strong acid, heat → o-/p-alkylated arene + amine
  - **Key point:** N-bound alkyl group migrates to ring; distinguish from Fries acyl migration.
- Reverse Friedel–Crafts alkylation
  - **Reagents / transformation:** Alkylbenzene + strong acid/Lewis acid, heat → less-alkylated arene + alkene/cation-derived product
  - **Key point:** Reversible alkylation/transalkylation; tertiary alkyl groups are especially prone to cleavage.

### Quick mechanism examples

- **Nitration:** `HNO₃ + H₂SO₄ ⇌ NO₂⁺ + HSO₄⁻ + H₂O`; benzene attacks `NO₂⁺`, then loses `H⁺` to give nitrobenzene.
- **Bromination:** `Br₂ + FeBr₃ ⇌ Br⁺-equivalent + FeBr₄⁻`; anisole gives mainly o-/p-bromoanisole, with para often favoured sterically.
- **Sulfonation/desulfonation:** install `–SO₃H` reversibly to block a site; remove by hot aqueous acid after the desired substitution.
- **Vilsmeier exam cue:** active electrophile is the chloroiminium species from DMF + POCl₃; aqueous workup converts the formylated iminium intermediate to `–CHO`.

![Vilsmeier electrophile formation, sigma-complex sequence and hydrolysis](images/08_vilsmeier_mechanism.svg)

## Syllabus coverage check

- Arenium mechanism; orientation/reactivity; o:p ratio; ipso attack; other ring systems; quantitative substrate/electrophile reactivity: sections above.
- Diazonium coupling, Vilsmeier–Haack, Scholl, amination, Fries, Hofmann–Martius and reverse Friedel–Crafts: named-reaction table.

**Sources:** [chapter outline](../../organic_outline/08_aromatic_electrophilic_substitution.md); e-PG Pathshala P05 module 28 (arenium-ion mechanism) and module 31 (diazonium coupling/Vilsmeier); [Morsch, electrophilic aromatic substitution](../../raw_data/02_organic_chemistry/lt_organic_morsch/17_16_Chemistry_of_Benzene_-_Electrophilic_Aromatic_Substitution.md); [Vilsmeier–Haack](../../raw_data/02_organic_chemistry/specialized_topics/Vilsmeier–Haack_reaction.md), [Fries](../../raw_data/02_organic_chemistry/specialized_topics/Fries_rearrangement.md), [Scholl](../../raw_data/02_organic_chemistry/specialized_topics/Scholl_reaction.md), [Hofmann–Martius](../../raw_data/02_organic_chemistry/specialized_topics/Hofmann–Martius_rearrangement.md).

- **PYQ-style cues:** indexed 26018 Q72 asks for an EAS step / intermediate; Q69 asks for the active Vilsmeier electrophile.
- The 26018 index is a different post and an unverified response-sheet extraction; use only as practice prompts, not an answer key.
