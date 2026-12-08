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
| `–NO₂, –SO₃H, –CN, –CHO, –COR, –CO₂H, –CO₂R, –CONH₂, –NR₃⁺` | meta | deactivating | Electron-withdrawing groups (EWGs) destabilize o/p σ-complexes with positive charge at/near substituted C |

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
  - Acylation: acylium + ring → ketone without rearrangement; the ketone deactivates the ring. Work-up releases it from the Lewis-acid complex.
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

## Named reactions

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


## Benzene properties and toxicity

- Benzene: planar, cyclic, conjugated; 6 π electrons ($4n+2$, $n=1$). Substitution restores aromaticity.
- Benzene is carcinogenic to humans (IARC Group 1) and toxic to bone marrow. Some PAHs, such as benzo[a]pyrene from incomplete combustion, are carcinogenic. Hazard varies by compound.

![Three steps of electrophilic aromatic substitution](images/org_eas_steps.svg)

## Aromatic hydrocarbons

| Reaction | Example |
| --- | --- |
| Benzene from phenol | $C_6H_5OH+Zn\xrightarrow{\Delta}C_6H_6+ZnO$ (Zn dust deoxygenation) |
| Benzene by decarboxylation | $C_6H_5CO_2Na+NaOH\xrightarrow{CaO,\Delta}C_6H_6+Na_2CO_3$ |
| Benzene from acetylene | $3HC\equiv CH\xrightarrow{\Delta,\ catalyst}C_6H_6$ (cyclotrimerization) |
| Benzene from benzenesulfonic acid | $C_6H_5SO_3H+H_2O\xrightarrow{steam,\Delta}C_6H_6+H_2SO_4$ (desulfonation) |
| Nitration | $C_6H_6\to C_6H_5NO_2$ ($HNO_3/H_2SO_4$, electrophilic substitution) |
| Halogenation | $C_6H_6\to C_6H_5Br$ ($Br_2/FeBr_3$) |
| Sulfonation | $C_6H_6\to C_6H_5SO_3H$ ($SO_3/H_2SO_4$); reversible on heating with water |
| Friedel–Crafts alkylation (≤C4) | $ArH+RCl\to ArR$ ($AlCl_3$); rearrangement/polyalkylation may occur |
| Friedel–Crafts acylation (≤C4) | $ArH+RCOCl\to ArCOR$ ($AlCl_3$); acyl group does not rearrange and deactivates ring |
| Alkylbenzene side chain oxidation (≤C4) | Any benzylic H permits $ArCH_2R\xrightarrow{KMnO_4,\ heat;\ H^+}ArCO_2H$; no benzylic H → no usual oxidation |


## PAHs and dyes

## Fused aromatic reactivity

  Naphthalene
    **Favoured site:** C 1 (alpha) for many EAS
    **Why / product:** σ complex can retain one benzenoid sextet (benzene like aromatic ring).
      Sulfonation: low $T$ often 1 sulfonic acid (kinetic); higher $T$ often 2 sulfonic acid (reversible/thermodynamic).
  Anthracene
    **Favoured site:** C 9 for substitution; 9,10 for addition/oxidation
    **Why / product:** Central ring reaction can retain two aromatic outer rings; oxidation → anthraquinone.
  Phenanthrene
    **Favoured site:** C 9/C 10 region
    **Why / product:** Central region reaction retains aromatic outer rings; oxidation may → phenanthrene 9,10 quinone.

~~~text
Naphthalene: alpha C1 often wins EAS; heat may equilibrate to beta C2 sulfonate.
Anthracene: central 9,10 region unusually reactive.
Phenanthrene: central 9/10 region unusually reactive.
Substitution/addition may select differently; draw the sigma complex/aromatic sextets.
~~~

## Dye chemistry

  **Chromophore:** conjugated group absorbing visible light, e.g. azo, quinonoid, polymethine.
  **Auxochrome:** group changing absorbed wavelength, colour strength or solubility, e.g. $-NH_2$, $-OH$, $-SO_3^-$.
  **Dye:** binds fibre. **Pigment:** usually insoluble, dispersed through material.
    Colour also depends on conjugation, protonation, aggregation, medium.

  **Dye synthesis:**

  Methyl orange
    **Route / conditions:** Sulfanilic acid/sodium sulfanilate + $NaNO_2/HCl$, 0–5°C → diazonium; couple with $N,N$ dimethylaniline, controlled weakly acidic pH
    **Product / class:** $NaO_3S p C_6H_4 N=N p C_6H_4 NMe_2$; water soluble azo dye and acid–base indicator (red in acid, yellow in base).
  Congo red
    **Route / conditions:** Conceptual/safety limited: benzidine derived diazonium core + two naphthionic acid coupling units → bis azo direct dye; no operating conditions or handling directions
    **Product / class:** Benzidine biphenyl core, two azo links and sulfonates; water soluble direct dye. **IARC distinction:** Group 1 applies to benzidine and the separately named category “dyes metabolized to benzidine”; this is not an individual IARC evaluation of Congo Red.
      The 2025–29 Advisory Group says Congo Red had not previously been evaluated, notes its metabolism to benzidine, and recommends a future Monographs evaluation.
      That recommendation is not a classification. ; .
  Malachite green
    **Route / conditions:** Benzaldehyde + 2 $N,N$ dimethylaniline; acid/Lewis acid condensation (e.g. $ZnCl_2$) → leuco base; oxidation in acidic medium → dye salt
    **Product / class:** $[(p Me_2N C_6H_4)_2C(C_6H_5)]^+$ (commonly chloride/oxalate salt); triarylmethane basic dye, green cation.
  Crystal violet
    **Route / conditions:** Michler’s ketone + $N,N$ dimethylaniline; condensation (e.g. $POCl_3$) → leuco base; acid assisted oxidation → dye salt
    **Product / class:** $[(p\text{-}Me_2N\text{-}C_6H_4)_3C]^+Cl^-$; triarylmethylium basic dye, violet.
  Phenolphthalein
    **Route / conditions:** Phthalic anhydride + 2 phenol; acid catalysed condensation with heat → closed lactone
    **Product / class:** Phthalein (triarylmethane derived) indicator; colourless lactone ⇌ pink quinonoid form in base.
  Fluorescein
    **Route / conditions:** Phthalic anhydride + 2 resorcinol; strong acid/Lewis acid and heat → condensation/dehydration to fluorescein
    **Product / class:** Fused xanthene, two phenolic OH and lactone; intense yellow green fluorescence in alkali.
  Alizarin
    **Route / conditions:** Historical route: anthraquinone → anthraquinone 2 sulfonic acid (oleum) → alkaline fusion with oxidant → alizarin
    **Product / class:** 1,2 Dihydroxyanthraquinone; adjacent OH chelate mordant metals → mordant dye.
  Indigo
    **Route / conditions:** Baeyer–Drewson route: o nitrobenzaldehyde + acetone in dilute alkali → indoxyl intermediate; air oxidation/dimerization → indigotin
    **Product / class:** Indigoid vat dye (two indole 2 one units joined at C=C); reduction → soluble leuco → fibre reoxidation → insoluble blue dye.

```mermaid
flowchart LR
  sulfanilate[Diazotized sulfanilate]   >|couple with dimethylaniline| MO[Methyl orange: azo]
  benzidine[Conceptual benzidine diazonium core]   >|double coupling; safety limited| CR[Congo red: bis azo]
  aldehyde[Benzaldehyde + 2 dimethylaniline]   >|acid or ZnCl2| leucoMG[Leuco triarylmethane]
  michler[Michler ketone + dimethylaniline]   >|POCl3 route| leucoCV[Leuco triarylmethane]
  leucoMG   >|oxidize| MG[Malachite green cation]
  leucoCV   >|oxidize| CV[Crystal violet cation]
  phthalic[Phthalic anhydride]   >|+ 2 phenol| PP[Phenolphthalein: phthalein lactone]
  phthalic   >|+ 2 resorcinol| FL[Fluorescein: xanthene]
  anthra[Anthraquinone sulfonate]   >|alkaline oxidative fusion| AL[Alizarin: anthraquinone]
  nitro[o Nitrobenzaldehyde + acetone]   >|dilute alkali; then air oxidation| ID[Indigo: indigoid vat dye]
```

  **Dye design path:** conjugated chromophore + auxochrome/ionic groups.
    Apply by direct adsorption, mordant chelation or redox vatting.
    Restore insoluble colour on fibre.
