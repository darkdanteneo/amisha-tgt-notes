# 15. Heterocyclic compounds

## 1. Classification, numbering and aromaticity

- **Heterocycle:** ring with ≥1 non-carbon atom, commonly N, O or S.
- Classify by ring size, heteroatom number/type, saturation, monocyclic/fused structure.
- **Conventional numbering:**
  - Pyrrole / furan / thiophene: heteroatom = 1; adjacent carbons = 2/5 (α), then 3/4 (β).
  - Pyridine: N = 1; adjacent carbons = 2/6, then 3/5, then 4.
- **Hantzsch–Widman numbering:** highest-priority heteroatom first (`O > S > N`); lowest locant set for all heteroatoms.
  - Number substituents afterwards.
- **Common names:** pyrrole, furan, thiophene, pyridine, indole, quinoline, isoquinoline.
  - Replacement prefixes: `oxa` (O), `thia` (S), `aza` (N).
  - Know common and systematic names.
- **Heteroatom-position examples:**
  - `1,3-oxazole`: O at 1, N at 3; retained name = oxazole.
  - `1,2-oxazole`: adjacent O/N; retained name = isoxazole.
  - `1,3-thiazole` vs `1,2-thiazole` (isothiazole): locants identify heteroatom positions.
  - Choose lower heteroatom locant set.
- **Fused-ring numbering:** identify parent before assigning reaction site.
  - Indole N = 1; C2/C3 are in the pyrrole ring.
  - Quinoline N = 1; isoquinoline N = 2.
  - `1-benzofuran` is a simple fusion-name example; complex polycyclic names need dedicated IUPAC rules and are outside these examples.
- Aromaticity: cyclic, near-planar, continuously conjugated, `4n+2` π electrons. Count lone pair only in perpendicular p orbital.

![Pyrrole, furan, thiophene and pyridine orbital/lone-pair comparison](images/15_heterocycle_orbitals.svg)

| Ring | π-electron count | Heteroatom lone pair in π system? | Main consequence |
|---|---:|---|---|
| Pyrrole | 4 C electrons + 2 from N lone pair = 6 | N lone pair occupies the perpendicular p orbital | N lone pair weakly basic; ring π-rich, strongly EAS-activated. |
| Furan | 4 C + 2 from one O lone pair = 6 | One O lone pair contributes; the other lies in-plane | Aromatic but less resonance-stabilized than benzene; EAS at C2. |
| Thiophene | 4 C + 2 from one S lone pair = 6 | One S lone pair contributes; the other lies in-plane | Aromatic; EAS at C2; less reactive than pyrrole/furan. |
| Pyridine | 5 C + 1 electron from N p orbital = 6 | N lone pair is in an in-plane `sp²` orbital, outside π sextet | Lone pair available for protonation; electron-poor ring resists EAS, permits NAS. |

## 2. Pyrrole, furan and thiophene

### Synthesis

| Method | Starting materials / conditions | Product cue |
|---|---|---|
| **Paal–Knorr pyrrole** | 1,4-dicarbonyl + `NH₃` or primary amine; acid/heat | Substituted pyrrole; amine supplies ring N. |
| **Paal–Knorr furan** | 1,4-dicarbonyl + acid/dehydrating agent (`H₂SO₄`, `P₂O₅`) | Furan via cyclization/dehydration. |
| **Paal–Knorr thiophene** | 1,4-dicarbonyl + sulfurizing reagent (`P₄S₁₀` or Lawesson reagent) | Thiophene via thionation and ring closure. |
| **Knorr pyrrole** | α-Aminoketone + β-dicarbonyl compound | Substituted pyrrole; condensation/cyclization. |
| **Feist–Benary furan** | α-Haloketone + β-dicarbonyl compound, base | Substituted furan; distinguish from Hantzsch pyrrole when NH₃/amine is present. |

### Electrophilic aromatic substitution (EAS)

1. Mild electrophile adds to electron-rich ring C → resonance-stabilized **σ-complex**; aromaticity temporarily lost.
2. Base removes H from attacked C → aromaticity restored.
3. C2 (α) usually faster than C3 (β): σ-complex has more resonance contributors, including positive charge on heteroatom.

- Approximate reactivity: `pyrrole > furan > thiophene > benzene >> pyridine` (conditions/substitution may alter rates).
- Pyrrole/furan: acid-sensitive; strong mineral acid may cause polymerization/resinification. Use mild electrophiles/conditions.
- Typical products: bromination/nitration/sulfonation/acylation at C2. Strongly activated pyrrole + excess reagent → possible multiple substitution.
- **Vilsmeier–Haack:** `DMF + POCl₃` → chloroiminium electrophile; pyrrole/furan/thiophene → C2 aldehyde after hydrolysis.
- Mechanism cue: generate `E⁺` → ring π attack at C2 → σ-complex resonance → remove C2–H, restore aromaticity.
  - Strong acid protonates heterocycle and may cause polymerization.

## 3. Pyridine: EAS, NAS and basicity

### Why its reactions differ

- Pyridine: aromatic 6π system; N lone pair in `sp²` orbital, outside π sextet.
- **Basicity:**
  - Pyridine accepts H⁺ via N lone pair.
  - `sp²` N holds that pair more tightly than piperidine's `sp³` N, so pyridine is less basic.
  - Pyrrole much less basic: lone pair in aromatic sextet.
- **EAS:** slow; requires harsh conditions and favours C3.
  - C2/C4 attack → especially unstable σ-complex contributors with positive charge on electronegative N.
  - Friedel–Crafts often fails: pyridine N binds Lewis acid.
- **NAS:** C2/C4 activated: addition → anionic σ-complex, negative charge delocalized onto N → leaving-group loss.
- **Pyridine EAS:** activate electrophile (e.g. nitronium) → C3 attack → σ-complex → deprotonation restores aromaticity.
  - C2/C4 attack → positive N resonance contributor, less favourable.
- **Pyridine `S_NAr`:**
  1. `Nu⁻` adds at C2/C4 of activated halopyridine.
  2. Anionic σ-complex; N stabilizes charge.
  3. `X⁻` leaves → aromaticity restored.
  - Chichibabin replaces H: `NH₂⁻` adds at C2 → hydride loss → proton transfer/work-up → 2-aminopyridine.

### Named reactions and comparisons

- **Chichibabin amination:** `NH₂⁻` attacks C2; hydride loss → 2-aminopyridine.
  - Net in liquid ammonia: `C₅H₅N + NH₃ → C₅H₆N₂ + H₂`.
  - NaNH₂ initiates / mediates: `C₅H₅N + NaNH₂ → C₅H₆N₂ + NaH`; then `NaH + NH₃ → NaNH₂ + H₂`.
  - C2/C6 blocked → possible C4 substitution.

![Pyridine C3 electrophilic substitution, activated 2-halopyridine SNAr and Chichibabin amination mechanisms](images/15_pyridine_eas_nas.svg)

- 2-/4-halopyridines: faster addition–elimination NAS than 3-halopyridines. Strong base may produce pyridyne at less activated positions.
- **Hantzsch pyridine synthesis:** aldehyde + 2 β-ketoester + NH₃ → 1,4-dihydropyridine → oxidation → substituted pyridine.
- **Basicity order:** `piperidine > pyridine >> pyrrole`.
  - Piperidine: N lone pair in `sp³` orbital.
  - Pyridine: N lone pair in `sp²` orbital.
  - Pyrrole: N lone pair supplies 2 aromatic electrons.

## 4. Fused heterocycles and syllabus syntheses

- **Indole**
  - **Synthesis:** **Fischer indole:** arylhydrazine + aldehyde/ketone → hydrazone; acid/heat
  - **Mechanism / site:** Hydrazone → enehydrazine → `[3,3]` rearrangement → ring closure → NH₃ loss/aromatization. EAS usually C3: σ-complex retains benzene aromaticity.
- **Quinoline**
  - **Synthesis:** **Skraup:** aniline + glycerol + conc. `H₂SO₄`, oxidant (e.g. nitrobenzene)
  - **Mechanism / site:** Glycerol dehydration → acrolein.
    - Aniline adds → ring closure.
    - Further dehydration → dihydroquinoline → oxidation → quinoline. EAS usually C5/C8; NAS C2/C4 of N-containing ring.
- **Isoquinoline**
  - **Synthesis:** **Bischler–Napieralski:** β-phenethylamide + `POCl₃`/`P₂O₅` → dihydroisoquinoline → oxidation
  - **Mechanism / site:** Amide activation/dehydration → cyclic iminium/nitrilium-like intermediate.
    - Dehydrogenation → isoquinoline. EAS mainly benzenoid ring; NAS favours C1 of pyridine-like ring.

- Indole:
  - Fused 10π aromatic system; pyrrolic N lone pair contributes to aromaticity.
  - Electrophile generally attacks C3.
  - N-protection may be needed.
- Quinoline and isoquinoline: fused benzene + pyridine-like rings; N withdraws electron density, affecting basicity/orientation.
  - N-containing ring differs from benzene in reactivity.
- **Fused-ring EAS:**
  - Indole: mainly C3 attack; σ-complex delocalizes in pyrrole part, benzenoid ring stays aromatic.
  - Strong-acid quinoline/isoquinoline nitration: N protonation → C5/C8 benzenoid attack → dicationic σ-complex.
  - C5 attack: charge at C6, C8, C4a.
  - C6⁺/C8⁺ contributors retain pyridinium aromaticity; C4a⁺ disrupts it, less favourable.
- **Observed regioselectivity:**
  - Local Morsch §24.9: quinoline nitration gives roughly comparable C5/C8 products; isoquinoline favours C5 with a smaller C8 product.
  - Qualitative: substituents, electrophile and conditions alter ratio.
  - Pyridine-like ring remains EAS-deactivated.
- Numbering cue: indole N is 1, C2 α and C3 β; quinoline N is 1; isoquinoline N is 2. Use a numbered structure before assigning a locant.

### Fused-ring EAS versus NAS: where does the charge go?

- **Indole:** C3 attack → σ-complex, positive charge delocalized through C2/N; fused benzene stays aromatic.
  - C2 attack loses favourable delocalization; C3 deprotonation restores pyrrole ring.
- **Quinoline C2:**
  - EAS disfavoured on N-containing ring; mainly benzenoid C5/C8.
  - `Nu⁻` attack at C2 may place negative charge on N.
  - C2–X: `X⁻` loss restores aromaticity; C2–H: Chichibabin `NH₂⁻` addition → hydride loss.
  - Unsubstituted quinoline has no `X⁻` to lose.
- **Isoquinoline:** N at C2; EAS mainly benzenoid, nucleophilic addition/substitution favoured at C1 in suitable substrates.

![Indole C3 electrophilic attack and quinoline C2 electrophilic versus nucleophilic charge pathways](images/15_heterocycle_mechanisms.svg)

![Curved-arrow attack and actual sigma-complex structures for indole C3 and benzenoid C5 attack on quinoline/isoquinoline](images/15_fused_eas_contributors.svg)

*For the azaarenes, the displayed strong-acid pathway keeps N–H⁺ in every contributor; C5 is a numbered illustrative site. The local Morsch excerpt supports the qualitative quinoline/isoquinoline nitration products, while the charge-pathway drawing is cross-checked against [Clayden et al., *Essentials of Organic Chemistry*, §11.8.1](https://kewi.go.ke/sites/default/files/Academic%20Affairs/Library/Chemistry/Essentials%20of%20Organic%20Chemistry_%20For%20Students%20of%20Pharmacy%2C%20Medicinal%20Chemistry%20and%20Biological%20Chemistry%20%28%20PDFDrive%20%29.pdf).*

### Basicity ranking with reasons

- **Aqueous basicity:** `piperidine ≫ pyridine ≫ pyrrole`.
  - Approximate conjugate-acid pKa: piperidinium 11.2; pyridinium 5.2; pyrrolium very low (around 0; source / solvent varies).
  - Piperidine N: `sp³`, available lone pair.
  - Pyridine N: available `sp²` lone pair.
  - Pyrrole N lone pair supplies aromatic sextet; N protonation loses aromatic stabilization.
  - Compare pKaH on a stated solvent scale.

### Named fused-ring syntheses: substrate → closure → position

| Target | Example substrate / conditions | Ring-forming logic and product locant |
|---|---|---|
| 2-Methylindole (Fischer) | Phenylhydrazone of acetaldehyde; acid/heat | Tautomerize to enehydrazine; [3,3] shift creates the aryl–C bond; ortho cyclization closes five-membered ring; loss of NH₃/aromatization gives 2-methylindole |
| Quinoline (Skraup) | Aniline + glycerol, conc. H₂SO₄, oxidant | Glycerol → acrolein; aniline adds, then an ortho ring carbon closes onto the side chain; dehydration gives dihydroquinoline; oxidation gives quinoline |
| 1-Methylisoquinoline (Bischler–Napieralski) | N-phenethylacetamide, POCl₃ or P₂O₅; then oxidation | Amide activation/cyclodehydration closes at an ortho aryl carbon to form 1-methyl-3,4-dihydroisoquinoline; dehydrogenation gives 1-methylisoquinoline |
- Related routes: Doebner–Miller/Friedländer syntheses can make quinolines; Pomeranz–Fritsch can make isoquinolines. The three bolded names are the syllabus anchors.

![Preferred electrophilic and nucleophilic sites on heterocycles](images/15_heterocycle_reactivity.svg)

## 5. Exam comparison table

| Question cue | Answer with reason |
|---|---|
| Which lone pair is basic in pyridine? | In-plane `sp²` lone pair; it is not part of the π sextet. |
| Why is pyrrole weakly basic? | Protonation at N withdraws the lone pair from the aromatic 6π system and loses aromatic stabilization. |
| Where does EAS occur on pyrrole/furan/thiophene? | Usually C2 (α position): the σ-complex is more favorably delocalized. |
| Where does direct EAS occur on pyridine? | C3 under harsh conditions; C2/C4 σ-complexes place positive charge on N. |
| Where does nucleophilic addition/substitution prefer on pyridine? | C2/C4; anionic σ-complex can delocalize negative charge onto N. |
| What is the pyridine/piperidine/pyrrole basicity order? | Piperidine > pyridine >> pyrrole, from lone-pair hybridization and aromatic participation. |
| Which route makes indole/quinoline/isoquinoline? | Fischer / Skraup / Bischler–Napieralski, respectively. |

## Syllabus coverage check

- Classification/nomenclature, MO/aromaticity of pyrrole/furan/thiophene/pyridine, heterocycle synthesis, EAS mechanisms, pyridine NAS and basicity order: §§1–3.
- Indole, quinoline and isoquinoline synthesis and preferred EAS positions/mechanisms: §4.

**Sources:** [chapter outline and source map](../../organic_outline/15_heterocyclic_compounds.md); [IUPAC Blue Book P-22.2.2, Hantzsch–Widman names](https://iupac.qmul.ac.uk/BlueBook/P2.html); [IUPAC fused-ring heterocycle components and numbering, FR-2.2 and FR-5.4](https://iupac.qmul.ac.uk/fusedring/FR22.html) ([peripheral numbering rules](https://iupac.qmul.ac.uk/fusedring/FR53.html)); [Morsch §24.9 heterocycle excerpt](../../raw_data/02_organic_chemistry/lt_organic_morsch/25_24_Amines_and_Heterocycles.md); [e-PG Pathshala P01 M06, Aromaticity](../../raw_data/02_organic_chemistry/epgp/P01_Organic_I_Bonding_Stereo/06_M-06._Aromaticity_–Part-1.pdf); [e-PG Pathshala P05 M31, Vilsmeier and diazonium chemistry](../../raw_data/02_organic_chemistry/epgp/P05_Organic_II_Mech1/31_M-31._Diazonium_coupling,_Vilsmeir_reaction_and_Gattermann-Koch_reaction.pdf); [e-PG Pathshala P05 M32, Aromatic nucleophilic substitution](../../raw_data/02_organic_chemistry/epgp/P05_Organic_II_Mech1/32_M-32._Aromatic_nucleophilic_substitution.pdf); [Paal–Knorr pyrrole synthesis](../../raw_data/02_organic_chemistry/organic_chemistry_portal_named_reactions/paal-knorr-pyrrole-synthesis.md), [Fischer indole synthesis](../../raw_data/02_organic_chemistry/organic_chemistry_portal_named_reactions/fischer-indole-synthesis.md), [Skraup reaction](../../raw_data/02_organic_chemistry/specialized_topics/Skraup_reaction.md), [Bischler–Napieralski reaction](../../raw_data/02_organic_chemistry/organic_chemistry_portal_named_reactions/bischler-napieralski-reaction.md).
