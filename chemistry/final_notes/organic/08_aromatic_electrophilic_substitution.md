# 08. Aromatic electrophilic substitution

## Arenium-ion mechanism

- Net: `Ar–H + E⁺ → Ar–E + H⁺`; H replaced, aromaticity restored.
- 1. π electrons attack `E⁺` → resonance-stabilized **arenium (Wheland) σ-complex**; temporary loss of aromaticity.
  - Usually rate-limiting.
- 2. Base removes H⁺ from attacked C; C–H pair restores π bond/aromaticity.
- Rate depends on ring electron density and electrophile formation. Strong activation → faster; deactivation → often stronger conditions.

![Electrophilic aromatic substitution and directing effects](images/08_eas_map.svg)

![Two-step arenium-ion formation and deprotonation](images/source_p05_m28_eas_steps.png)


## Orientation, reactivity and ortho/para ratio

| Ring substituent already present | Typical direction | Relative rate vs benzene | Why |
|---|---|---|---|
| `–OH, –OR, –NH₂, –NHR, –NR₂`, alkyl | ortho/para | activating | Lone-pair donation/hyperconjugation stabilizes o/p σ-complexes |
| Halogens `–F, –Cl, –Br, –I` | ortho/para | deactivating | Strong `−I` slows attack; lone-pair resonance directs o/p |
| `–NO₂, –SO₃H, –CN, –CHO, –COR, –CO₂H, –CO₂R, –NR₃⁺` | meta | deactivating | Electron-withdrawing groups (EWGs) destabilize o/p σ-complexes with positive charge at/near substituted C |

- **Ortho/para ratio:**
  - Two ortho sites vs one para → statistical ortho preference.
  - Crowding, electronic effects, reversibility and conditions affect ratio.
  - `o:p = 2:1` is not a general rule.
- **Why meta directing:** compare σ-complex resonance structures.
  - o/p attack: positive charge at/near EWG-bearing C, especially unfavourable.
  - Meta direction does not imply isolated meta σ-complex is most stabilized.
- Aniline/phenol: strong ortho/para directors.
  - Strong acid may protonate amines (`–NH₃⁺`) → deactivation/meta direction.
  - Protect amino group if needed.
- Two substituents: compare directing effects.
  - Prefer site favoured by both when possible.
  - If directions disagree: consider steric crowding and stronger activator.

## Quantitative reactivity and electrophile strength

- Matched-series rates measure substituent effects.
  - Hammett equation: $\log(k_X/k_H)=\rho\sigma$, where σ describes the substituent and ρ describes the reaction's sensitivity to substitution.
  - `ρ < 0` commonly indicates positive-charge buildup in the rate-limiting transition state (TS).
  - Strong resonance donation: `σ⁺` (Brown–Okamoto) may replace ordinary `σ`.
- Separate Hammett lines for different mechanisms or very different conditions.
  - Compare rates at same solvent, temperature and electrophile-generation method.
- **Electrophiles often generated in situ:**
  - Nitration: `NO₂⁺`.
  - Bromination: `Br⁺`-equivalent (`Br₂/FeBr₃`).
  - Sulfonation: `SO₃` / protonated `SO₃`.
  - Friedel–Crafts acylation: `RCO⁺`.
  - Friedel–Crafts alkylation: `R⁺` / complexed alkyl donor.
- **Friedel–Crafts limits:**
  - Strongly deactivated rings: poor reaction; unprotected amines bind Lewis acid.
  - Alkylation requires alkyl donors; aryl/vinyl halides cannot form required alkyl electrophile.
  - Alkylation: possible rearrangement/polyalkylation.
  - Acylation: acylium + ring → ketone; work-up releases ketone from Lewis-acid complex.
- Higher effective electrophile concentration/strength generally accelerates attack; substrate controls regioselectivity.

## Ipso attack and other aromatic systems

- **Ipso attack:** electrophile attacks substituted ring carbon.
  - Substituent may leave, move or be replaced; H replacement not required.
- **Concrete ipso example:** hot aqueous acid removes temporary sulfonic-acid block: `p-CH₃C₆H₄SO₃H + H₂O → C₆H₅CH₃ + H₂SO₄`.
  - Ipso C loses `–SO₃H`, gains H: desulfonation, reverse-EAS ipso displacement.
  - Install `–SO₃H` to block a site; remove after substitution.
- Sulfonation is reversible: `Ar–SO₃H + H₂O —H⁺, heat→ Ar–H + H₂SO₄` (desulfonation). `–SO₃H` can therefore act as a temporary blocking/directing group.
- **Naphthalene:** α (1-) attack often faster: σ-complex has resonance form retaining one aromatic ring.
  - Conditions/reversibility may alter product ratio.
- **Five-membered heteroarenes:**
  - Pyrrole, furan, thiophene: generally C2 (α) attack; greater σ-complex resonance stabilization.
  - Pyrrole: most activated, acid-sensitive; thiophene: more robust.
- **Pyridine:** deactivated towards electrophilic aromatic substitution (EAS). Under forcing conditions substitution tends to occur at C3, avoiding a σ-complex with positive charge on N.
  - Protonation further lowers reactivity.

## Named reactions in the syllabus

- Azo coupling
  - **Reagents / transformation:** `ArN₂⁺ + activated Ar′H → Ar–N=N–Ar′ + H⁺` (mildly acidic for aniline; alkaline for phenoxide)
  - **Key point:** EAS on activated ring; para often major unless blocked. Azo dyes: conjugated.
- Vilsmeier–Haack
  - **Reagents / transformation:** `ArH + DMF/POCl₃`, then hydrolysis → `Ar–CHO` (DMF = dimethylformamide)
  - **Key point:** DMF/POCl₃ → iminium electrophile `[(CH₃)₂N=CHCl]⁺` → ring substitution → hydrolysis → aldehyde. Formylates activated arenes/heteroarenes.
- Scholl coupling
  - **Reagents / transformation:** Biaryl/PAH precursor + oxidant/Lewis acid (e.g. DDQ, FeCl₃) → new intramolecular C–C bond
  - **Key point:** Oxidative aryl–aryl cyclodehydrogenation; regiochemistry/mechanism depend on substrate/conditions.
- Electrophilic amination
  - **Reagents / transformation:** Arene + an N-electrophile (classical `NH₂OSO₃H`, `NH₂OH`/Lewis acid conditions) → arylamine
  - **Key point:** Direct amination: possible low yield/polyamination; nitration–reduction is a common alternative.
    - Distinct from Chichibabin `S_NAr` amination of pyridine.
- Fries rearrangement
  - **Reagents / transformation:** `ArOCO–R + AlCl₃, Δ → o-/p-HO–Ar–COR`
  - **Key point:** Acyl migration phenoxy O → ring; temperature/solvent affect o:p ratio.
- Hofmann–Martius rearrangement
  - **Reagents / transformation:** `Ar–N(R)₂` / arylalkylamine + strong acid, heat → o-/p-alkylated arene + amine
  - **Key point:** N-bound alkyl → ring; Fries moves acyl.
- Reverse Friedel–Crafts alkylation
  - **Reagents / transformation:** Alkylbenzene + strong acid/Lewis acid, heat → less-alkylated arene + alkene/cation-derived product
  - **Key point:** Reversible alkylation/transalkylation; tertiary alkyl especially prone to cleavage.

### Quick mechanism examples

- **Nitration:** `HNO₃ + H₂SO₄ ⇌ NO₂⁺ + HSO₄⁻ + H₂O`; benzene + `NO₂⁺`, then `−H⁺` → nitrobenzene.
- **Bromination:** `Br₂ + FeBr₃ ⇌ Br⁺-equivalent + FeBr₄⁻`; anisole → mainly o-/p-bromoanisole; para often sterically favoured.
- **Sulfonation/desulfonation:** `–SO₃H`: reversible site block; remove with hot aqueous acid after substitution.
- **Vilsmeier exam cue:** active electrophile is the chloroiminium species from DMF + POCl₃; aqueous workup converts the formylated iminium intermediate to `–CHO`.

![Vilsmeier electrophile formation, sigma-complex sequence and hydrolysis](images/08_vilsmeier_mechanism.svg)


- **PYQ-style cues:** Q72 asks for an EAS step / intermediate; Q69 asks for the active Vilsmeier electrophile.
