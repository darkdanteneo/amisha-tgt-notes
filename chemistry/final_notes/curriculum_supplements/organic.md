# Organic Chemistry — Curriculum Gap Supplement

**Scope**

- 15 main organic chapters: HPRCA core.
- Supplement: selected HPBOSE foundations, historical HPU B.Sc. and HPU M.Sc. gaps; not full curricula.
- Labels: **[HPBOSE]**, **[B.Sc. core 2018–19]**, **[optional SEC/DSE]**, **[M.Sc. core]**.
- Optional/degree-only: extra unless target syllabus or PYQ requires it.

## 1. Organic analysis and purification [HPBOSE XI]

### 1.1 Select a separation method

- Recrystallization
  - **Principle / use:** Desired solid: much more soluble hot than cold. Impurities remain dissolved or insoluble.
  - **Cue:** Use nonreactive solvent.
    - Use minimum hot solvent.
    - Hot-filter → slow cooling → collect crystals → cold-solvent wash → dry.
- Sublimation
  - **Principle / use:** Volatile solid → vapour → solid deposit
  - **Cue:** Separates volatile solids (naphthalene/camphor) from nonvolatile material.
- Simple distillation
  - **Principle / use:** Widely separated b.p. or one nonvolatile component
  - **Cue:** Collect lower-b.p. component; thermometer bulb in vapour path.
- Fractional distillation
  - **Principle / use:** Liquids with close b.p.
  - **Cue:** Column: repeated evaporation/condensation; collect narrow fractions.
- Steam distillation
  - **Principle / use:** Steam-volatile, water-immiscible, heat-sensitive compound
  - **Cue:** The combined vapour pressures let the mixture boil below the compound's normal boiling point.
- Reduced-pressure distillation
  - **Principle / use:** High-b.p. or heat-sensitive liquid
  - **Cue:** Lower pressure → lower b.p.; suitable vacuum apparatus, prevent bumping.
- Solvent extraction
  - **Principle / use:** Solute partitions between immiscible liquids
  - **Cue:** For \(K_D=C_{org}/C_{aq}\), several small-volume extractions usually recover more solute than one extraction using the same total solvent volume.
    - Vent the funnel.
- Chromatography
  - **Principle / use:** Components partition/adsorb differently between stationary and mobile phases
  - **Cue:** \(R_f=d_{spot}/d_{front}\), same origin; \(0<R_f<1\). Compare under same conditions.

```mermaid
flowchart LR
  A[Mixture] --> B{Physical form?}
  B -->|solid, soluble hot| C[Recrystallize]
  B -->|volatile solid| D[Sublime]
  B -->|liquid| E{Boiling / stability}
  E -->|well separated| F[Simple distillation]
  E -->|close boiling points| G[Fractional distillation]
  E -->|heat sensitive / high b.p.| H[Reduced pressure]
  B -->|immiscible phases| I[Solvent extraction]
  B -->|many components / small sample| J[TLC or chromatography]
```

### 1.2 Practical melting point, boiling point and crystallization [HPBOSE practical enrichment]

- **Melting point (solid):**
  1. Dry, finely grind; fill sealed-end capillary ~2–3 mm.
  2. Heat quickly to ~\(10^\circ C\) below expected \(T_m\); then ~1–2°C min⁻¹.
  3. Record onset and clear point; report melting range.
  4. Narrow range suggests purity; impurities usually lower/widen range. Wet/tightly packed sample or rapid heating may give false range.
- **Boiling point (microscale capillary/Siwoloboff):**
  1. Sample in small tube; inverted capillary with open end below liquid.
  2. Heat bath slowly; steady bubbles appear near b.p.
  3. Stop heating; on cooling, record temperature when bubbling stops and liquid just enters capillary.
  4. Correct for air pressure if needed; leaks, superheating, fast heating distort result.
- **Crystallization workflow:**
  1. Dissolve in minimum near-boiling solvent.
  2. Hot gravity-filter insoluble dirt.
  3. Cool undisturbed to room temperature → ice bath.
  4. Vacuum-filter; rinse with little ice-cold solvent.
  5. Dry to constant mass.
- **Purity check:** compare melting range with reference; TLC may show extra components.
  - Low yield: too much solvent, incomplete cooling or product left in mother liquor.
  - Do not sacrifice purity by over-washing.
- **Yield:** \(\%\ yield=100\times m_{dry\ product}/m_{theoretical}\). Report recovered mass and purity evidence separately.
- **Safety:** get supervision for glass cutting, bending and distillation.
  - Wear eye protection and heat-resistant gloves.
  - Use a hood for volatile or toxic solvents.
  - Keep flames away from flammable solvents.

### 1.3 Qualitative elemental tests

- **C and H:** heat organic sample with dry CuO; C → CO₂ (limewater turns milky), H → H₂O (anhydrous CuSO₄ white → blue).
- **N, S, halogens:** sodium fusion changes these covalently bound elements into water-soluble salts.
  - Test separate portions of Lassaigne extract.
- **Nitrogen:** \(Na+C+N\rightarrow NaCN\); add fresh FeSO₄, boil, cool and acidify → Prussian-blue ferric ferrocyanide (positive).
- **Sulphur:** \(2Na+S\rightarrow Na_2S\); lead acetate → black \(PbS\), or sodium nitroprusside → violet complex.
- **N + S together:** NaSCN can form; \(Fe^{3+}\) gives a blood-red ferric thiocyanate colour.
- **Cl/Br/I:** acidify extract with dilute HNO₃, then add AgNO₃:

| Ion | Precipitate | NH₃ behaviour |
|---|---|---|
| \(Cl^-\) | white \(AgCl\) | dissolves in dilute NH₃ |
| \(Br^-\) | cream \(AgBr\) | dissolves in concentrated NH₃, not dilute |
| \(I^-\) | yellow \(AgI\) | insoluble in NH₃ |

- Acidification removes interfering \(CN^-/S^{2-}/SO_3^{2-}\); confirm colour test with second observation when possible.

### 1.4 Quantitative elemental analysis and formulas

- For combustion analysis of a sample with mass \(m\) g:
  - \(\%C=(12.01/44.01)(m_{CO_2}/m)\times100\).
  - \(\%H=(2.016/18.015)(m_{H_2O}/m)\times100\).
  - Only C/H/O: \(\%O=100-\%C-\%H\); invalid if other elements may be present.
- **Worked example:** 0.600 g sample gives 0.880 g CO₂ and 0.360 g H₂O.
  - Carbon mass \(=0.880(12/44)=0.240\) g → 40.0%.
  - Hydrogen mass \(=0.360(2/18)=0.0400\) g → 6.67%.
  - Oxygen by difference = 53.33%. Mole ratio \((40/12):(6.67/1):(53.33/16)\approx1:2:1\); empirical formula \(CH_2O\).
- **Dumas N:** measure dry \(N_2\) and use \(PV=nRT\), \(m_N=28.014n_{N_2}\). Correct for water vapour and for nonstandard \(T,P\).
- **Kjeldahl nitrogen:** digest organic N → \(NH_4^+\) → release NH₃ → absorb in known acid → back-titrate excess acid.
  - For acid-equivalent volume \(V_{eq}\) mL, normality \(N\), sample mass \(m\) g: \(\%N=1.4007NV_{eq}/m\).
  - Not suitable for nitro, azo, diazo and some ring-N compounds unless a validated modification is used.
- **Carius S:** oxidize S to sulfate and precipitate \(BaSO_4\): \(\%S=(32.06/233.39)(m_{BaSO_4}/m)\times100\).
- **Carius halogen:** precipitate \(AgX\): \(\%X=(A_r(X)/M_r(AgX))\times(m_{AgX}/m)\times100\).
- **Formula workflow:**
  1. Masses/percentages → moles.
  2. Divide by smallest; multiply if needed to obtain whole numbers.
  3. Molecular formula \(=(empirical\ unit)_n\), where \(n=M_r(compound)/M_r(empirical\ unit)\).

## 2. Hydrocarbons: unified reaction map [HPBOSE XI; some B.Sc. core]

### 2.1 Family map and preparations

| Family | Structure | Useful preparation routes |
|---|---|---|
| Alkane | \(C_nH_{2n+2}\), \(sp^3\) | Hydrogenate alkene/alkyne; soda-lime decarboxylation (one C shorter); Wurtz coupling; Kolbe electrolysis of carboxylate; Grignard protonolysis \(RMgX+H_2O\to RH+Mg(OH)X\). |
| Alkene | \(C_nH_{2n}\), one \(C=C\) | Alcohol dehydration; haloalkane dehydrohalogenation (alc. KOH); vic-dihalide dehalogenation with Zn; partial alkyne reduction (Lindlar → cis; dissolving metal → trans). |
| Alkyne | \(C_nH_{2n-2}\), one \(C\equiv C\) | \(CaC_2+2H_2O\rightarrow HC\equiv CH+Ca(OH)_2\); double dehydrohalogenation of vicinal/geminal dihalides; Zn dehalogenation of tetrahalides; acetylide alkylation makes higher alkynes. |
| Benzene/aromatic | Cyclic conjugated ring; benzene has 6 \(\pi\) e⁻ | Soda-lime decarboxylation of sodium benzoate; trimerization of ethyne over red-hot metal; dehydrogenation of cyclohexane (industrial route). |

- **Benzene preparations:**
  - Sodium benzoate decarboxylation: \(C_6H_5COONa+NaOH\xrightarrow{CaO,\Delta}C_6H_6+Na_2CO_3\).
  - Ethyne trimerization: \(3HC\equiv CH\xrightarrow{red-hot\ Fe/Ni}C_6H_6\).
  - Cyclohexane dehydrogenation: \(C_6H_{12}\xrightarrow{Pt/Al_2O_3,\Delta}C_6H_6+3H_2\).
  - The first two are traditional laboratory routes. Industry uses catalytic dehydrogenation.
- **HPU CHEM101 preparation trace** ([official 2018–19 syllabus, pp. 18–19](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf)):
  - Wurtz: \(2RX+2Na\to R-R+2NaX\); best for symmetrical alkane synthesis (mixed halides give mixtures).
  - **Alkane via Kolbe:** anode half-reaction \(2RCOO^-\to R-R+2CO_2+2e^-\); sodium-salt overall cue \(2RCOONa+2H_2O\to R-R+2CO_2+H_2+2NaOH\).
    - One carboxylate type → symmetrical product.
  - **Alkane via Grignard protonolysis:** \(RMgX+H_2O\to RH+Mg(OH)X\); this route was also missing from the earlier map.
  - **Alkene stereochemistry:** \(RC\equiv CR'\xrightarrow{H_2/Lindlar}cis\text{-}RCH=CHR'\); \(RC\equiv CR'\xrightarrow{Na/NH_3(l)}trans\text{-}RCH=CHR'\).
    - HPU calls the second reaction “Birch reduction.”
    - “Dissolving-metal reduction” is the precise name for this alkyne reaction. “Birch reduction” usually means reduction of an aromatic ring.
  - **Syllabus wording note:** CHEM101 lists “dehydration of alkenes” as an alkene preparation. The standard route is **dehydration of alcohols**, which these notes use.

- **Nomenclature:** longest chain containing greatest number of multiple bonds.
  - Lowest first double/triple bond locant; alphabetize substituents.
  - Tie: compare substituent locants; follow enyne numbering.
- **Isomerism:**
  - Alkanes: chain isomerism, conformations.
  - Alkenes can differ in their carbon chain or the position of the double bond. They show E/Z isomerism only if each C of the C=C bond has two different groups.
  - Ordinary alkyne C≡C linear; no E/Z.
- **Physical trends:** hydrocarbons: nonpolar; water-insoluble, soluble in nonpolar solvents.
  - b.p. usually ↑ with size/surface area; ↓ with branching.
  - Increasing chain length: gases → liquids → solids.

![Hydrocarbon family conversions and typical conditions](images/org_hydrocarbon_map.svg)

```mermaid
flowchart LR
  A[Haloalkane R-X] -->|alc KOH, heat; lose HX| B[Alkene]
  B -->|H2 / Ni, Pt or Pd| C[Alkane]
  B -->|X2 then 2 strong-base equivalents| D[Alkyne]
  D -->|H2, Lindlar| E[cis alkene]
  D -->|Na / NH3 liquid| F[trans alkene]
  D -->|excess H2 / metal| C
```

### 2.2 Alkanes

- **Ethane conformations:** C–C sigma-bond rotation → staggered and eclipsed forms. Torsional strain: staggered minimum; eclipsed maximum.
- Rotation barrier ≈12 kJ mol⁻¹ (2.9 kcal mol⁻¹): energy for rotation, not bond breaking.

~~~text
Newman view: front H at 12, 4, 8 o'clock.
Staggered: rear H between front H -> energy minimum.
Eclipsed:  rear H behind front H        -> energy maximum.
Energy around one turn: staggered minima alternate with eclipsed maxima.
~~~

![Ethane staggered and eclipsed Newman projections with torsional-energy profile](images/org_ethane_conformations.svg)

- **Combustion:** complete combustion follows \(C_xH_y+(x+y/4)O_2\rightarrow xCO_2+(y/2)H_2O\).
  - Insufficient O₂ → CO/soot; CO toxic via haemoglobin binding.
- **Pyrolysis / cracking:**
  - Thermal cracking: mainly radical chains.
  - Catalytic cracking: often carbocation pathways on acidic surfaces.
  - Both: long chains → smaller alkanes/alkenes.
  - Example balanced split: \(C_{10}H_{22}\rightarrow C_8H_{18}+C_2H_4\).
- **Free-radical halogenation** \(R-H+X_2\xrightarrow{h\nu/\Delta}R-X+HX\):

| Stage | Scheme | Point |
|---|---|---|
| Initiation | \(X_2\xrightarrow{h\nu}2X\cdot\) | Homolysis starts chain. |
| Propagation | \(X\cdot+R-H\rightarrow HX+R\cdot;\ R\cdot+X_2\rightarrow R-X+X\cdot\) | Radical regenerated. |
| Termination | \(X\cdot+X\cdot\rightarrow X_2;\ R\cdot+X\cdot\rightarrow RX;\ R\cdot+R\cdot\rightarrow R-R\) | Radicals removed. |

- Br·: slower and more selective than Cl·.
  - Its rough order for H abstraction is \(3^\circ>2^\circ>1^\circ\).
  - Product amounts also depend on H count of each type.
- Excess halogen → possible polyhalogenation.

### 2.3 Alkenes

| Reagent | Product / pattern | Rule or common trap |
|---|---|---|
| \(H_2\), Ni/Pt/Pd | Alkane | Overall syn addition on metal surface. |
| \(Br_2/Cl_2\) | Vicinal (adjacent-carbon) dihalide | Usually anti addition through a halonium ion. |
| HX, no peroxide | Markovnikov haloalkane | H adds to the C that already has more H atoms. This forms the more stable carbocation, then \(X^-\) attacks. Rearrangement may occur. |
| HBr + ROOR, heat/light | Anti-Markovnikov bromoalkane | Radical chain; peroxide effect is reliable for HBr, not HCl/HI. |
| \(H_2O/H^+\) | Markovnikov alcohol | Carbocation path; rearrangements possible. |
| \(Hg(OAc)_2,H_2O\), then \(NaBH_4\) (oxymercuration–demercuration) | Markovnikov alcohol | The usual pathway avoids rearrangement through a free carbocation. |
| \(BH_3\cdot THF;\ H_2O_2/OH^-\) | Anti-Markovnikov alcohol | Syn overall; avoids free-carbocation rearrangement. |
| \(CH_2I_2,\ Zn(Cu)\) (Simmons–Smith) | Cyclopropane | Zinc carbenoid transfers \(CH_2\) to alkene in syn, stereospecific fashion; cis substituents stay cis. Practice-style Q70 tests this selectivity. |
| Cold dilute alkaline \(KMnO_4\) | Vicinal diol | Syn dihydroxylation; purple permanganate decolourizes / brown \(MnO_2\) forms. |
| \(O_3\), then \(Zn/H_2O\) or \(Me_2S\) | Breaks C=C into aldehyde/ketone fragments | Keep each alkene carbon and its substituents. Change each C=C carbon into C=O. Reductive work-up preserves aldehydes. |
| Hot \(KMnO_4\) or oxidative ozonolysis | Oxidative cleavage | Aldehyde fragments may oxidize to acids; terminal \(=CH_2\) may oxidize to CO₂. |

- **Ozonolysis check:** \(CH_3CH=CHCH_3\xrightarrow{1.\ O_3,\ 2.\ Me_2S}2CH_3CHO\).
  - Each alkene C: one H, one \(CH_3\).
  - Cleavage → ethanal on both sides, not acetone.
  - This is the product-counting idea in practice-style Q36.
- **Markovnikov/peroxide example:** without peroxide, \(CH_3CH=CH_2+HBr\to CH_3CHBrCH_3\). With \(ROOR,h\nu\), the major product is \(CH_3CH_2CH_2Br\).
  - Peroxide route: radical chain; reliable for HBr only.
- **Peroxide-effect chain (terminal alkene):**
  - Initiation: \(ROOR\xrightarrow{h\nu}2RO\cdot\); then \(RO\cdot+HBr\to ROH+Br\cdot\).
  - Addition: \(Br\cdot+CH_2=CHR\to BrCH_2-\dot{C}HR\).
  - H abstraction: \(BrCH_2-\dot{C}HR+HBr\to BrCH_2CH_2R+Br\cdot\).
  - Br· adds to terminal C → more stable internal radical; H abstraction regenerates Br·.

### 2.4 Alkynes

- A terminal alkyne, \(RC\equiv CH\), has \(pK_a\approx25\), compared with about 44 for an alkene and 50 for an alkane.
  - Acetylide stabilized by 50% s-character at charged C.
- \(RC\equiv CH+NaNH_2\rightarrow RC\equiv C^-Na^++NH_3\).
- Acetylide + **primary** haloalkane: \(S_N2\) chain extension; secondary/tertiary mainly eliminate.
- One equivalent \(H_2\)/Lindlar → cis-alkene; \(Na/NH_3(l)\) → trans-alkene; excess \(H_2\)/metal → alkane.
- \(HX\) (1 eq) → vinyl halide; excess → gem-dihalide (standard ionic addition to terminal alkyne is Markovnikov). \(X_2\) gives dihaloalkene (1 eq) or tetrahalide (excess).
- \(H_2O,H_2SO_4,HgSO_4\): enol → ketone; terminal alkyne usually → methyl ketone; acetylene → acetaldehyde.
- Terminal alkyne hydroboration–oxidation → enol → aldehyde (tautomerization).
- **CHEM101 alkyne oxidation / addition cues:**
  - One equivalent \(Br_2\): anti addition → trans-1,2-dibromoalkene; excess gives tetrahalide.
  - Cold, dilute alkaline \(KMnO_4\): \(\alpha\)-dicarbonyl in the mild-oxidation picture.
  - \(O_3/H_2O\) or hot alkaline \(KMnO_4\), then acid work-up: cleaves \(C\equiv C\) to carboxylic acids; terminal carbon may become \(CO_2\).
  - Product: substrate/oxidation severity dependent.

### 2.5 Benzene: EAS and directing effects

- Benzene: planar, cyclic, conjugated; 6 \(\pi\)-electrons (\(4n+2,n=1\)). Substitution favoured over addition: aromaticity restored.
- **Electrophilic aromatic substitution (EAS):**
  1. Electrophile formation.
  2. Ring attacks → resonance-stabilized, nonaromatic σ-complex.
  3. \(H^+\) loss → aromaticity restored.

~~~text
Ar-H + E+  ->  [Ar(H)(E)]+  ->  Ar-E + H+
               sigma complex     aromaticity restored
~~~

![Three steps of electrophilic aromatic substitution](images/org_eas_steps.svg)

![Original e-PG Pathshala source crop: two-step arenium-ion formation and deprotonation](images/org_eas_source_steps.png)

*Source crop: e-PG Pathshala P05 M28, p. 9; paired with the mechanism redraw above.*

| Reaction | Conditions / electrophile | Product cue |
|---|---|---|
| Nitration | \(HNO_3/H_2SO_4\), \(NO_2^+\) | \(ArNO_2\). |
| Sulfonation | \(SO_3/H_2SO_4\) / oleum | \(ArSO_3H\); reversible on heating in aqueous acid. |
| Halogenation | \(Cl_2/FeCl_3\) or \(Br_2/FeBr_3\) | Lewis acid polarizes \(X_2\). |
| Friedel–Crafts alkylation | \(RCl/AlCl_3\) or equivalent | Rearrangement/polyalkylation may occur; fails on strongly deactivated rings and amino groups complex Lewis acids. |
| Friedel–Crafts acylation | \(RCOCl/AlCl_3\) | Acylium \(RCO^+\), usually no rearrangement; ketone product deactivates ring. |

| Existing substituent | Directing effect | Why / caveat |
|---|---|---|
| \(-OH,-OR,-NH_2,-NHR,-NR_2\), alkyl | Mostly ortho/para; often activating | Lone-pair donation or hyperconjugation stabilizes o/p sigma complex. Acid protonates amines and can change effect. |
| Halogen | Ortho/para, but deactivating | \(-I\) deactivates; lone-pair resonance directs o/p. |
| \(-NO_2,-SO_3H,-CN,-CHO,-COR,-CO_2H,-CO_2R,-CONH_2,-NR_3^+\) | Mostly meta; deactivating | \(-I/-M\); o/p attack places destabilizing positive charge near the substituent. |

- Disubstituted ring: stronger activator often dominates.
  - Crowding/open positions also affect major product.
  - Ortho/para direction does not guarantee one isomer.
- **Toxicity:**
  - IARC classifies benzene as carcinogenic to humans (Group 1); it is also a bone-marrow toxicant.
  - Some PAHs (e.g. benzo[a]pyrene from incomplete combustion) are carcinogenic.
  - Hazard varies by compound; avoid inhalation / skin contact. [IARC benzene evaluation](https://publications.iarc.who.int/Benzene-2018)

## 3. Haloalkanes: properties and environmental impact [HPBOSE XII]

- Bond polarity: \(C^{\delta+}-X^{\delta-}\); carbon is electrophilic in substitution.
- Bond strength and leaving-group ability:
  - Bond strength: \(C-F>C-Cl>C-Br>C-I\).
  - Leaving-group/substitution reactivity usually: \(RI>RBr>RCl\gg RF\).
  - Bond strength: resistance to cleavage; leaving-group ability: ease of X departure. Orders differ.
- Heavier halogen often ↑ b.p.; branching usually ↓ b.p. Haloalkanes: poorly soluble in water, soluble in many organic solvents.
- Chiral substrate: \(S_N2\) usually inversion; \(S_N1\) planar carbocation → racemization/partial racemization.

- \(CH_2Cl_2\), dichloromethane
  - **Use:** Solvent, extraction, paint removal
  - **Hazard:** Volatile CNS depressant; avoid inhalation, use ventilation.
- \(CHCl_3\), chloroform
  - **Use:** Solvent; historical anaesthetic
  - **Hazard:** Hepato-/nephrotoxic; light/air may form toxic phosgene; not modern anaesthetic.
- \(CCl_4\), carbon tetrachloride
  - **Use:** Historical solvent/fire-extinguisher fluid
  - **Hazard:** Liver toxicity; persistent ozone-depleting substance; tightly restricted.
- \(CHI_3\), iodoform
  - **Use:** Historical antiseptic; product in haloform test
  - **Hazard:** Limited modern use; odorous. A positive test does not establish sample safety.
- CFC/HCFC freons
  - **Use:** Chlorofluorocarbons (CFCs) and hydrochlorofluorocarbons (HCFCs); refrigerants/propellants (many uses phased out)
  - **Hazard:** CFCs and HCFCs deplete stratospheric ozone.
    - Hydrofluorocarbons (HFCs) have zero ozone-depletion potential, but some have high global-warming potential. [UNEP](https://ozone.unep.org/20-questions-and-answers) · [EPA](https://www.epa.gov/hfcs/frequent-questions-phasedown-hydrofluorocarbons)
- DDT
  - **Use:** Persistent insecticide
  - **Hazard:** Listed under Stockholm Convention Annex B: production/use are restricted.
    - The acceptable purpose is disease-vector control when no equally effective and efficient alternative is available, under WHO guidance.
    - National status/use requirements vary. DDT is lipophilic, persistent and bioaccumulative and can harm wildlife. [Convention text](https://chm.pops.int/Portals/0/download.aspx?e=UNEP-POPS-COP-CONVTEXT-2025.English.pdf)

## 4. Carbohydrate extensions and practical organic tests [HPBOSE XII]

| Polymer | Monomer/linkage | Distribution/function |
|---|---|---|
| Glycogen | \(\alpha\)-D-glucose, \(\alpha(1\to4)\) chains with frequent \(\alpha(1\to6)\) branches | Animal/fungal storage; liver supports blood-glucose reserve, muscle supplies local fuel. Many nonreducing ends permit rapid mobilization. |
| Starch | Plant \(\alpha\)-D-glucose; amylose mainly \(\alpha(1\to4)\), amylopectin also \(\alpha(1\to6)\) | Plant energy storage. |
| Cellulose | Linear \(\beta(1\to4)\)-D-glucose | Plant cell-wall structure; humans lack cellulase. |

![Glycogen alpha 1-to-4 chains and alpha 1-to-6 branch points](images/org_glycogen_branch.svg)

- Roles of carbohydrates:
  - Glucose: quick energy.
  - Starch/glycogen: energy storage.
  - Cellulose: structure.
  - Ribose/deoxyribose: nucleic acids.
  - Glycoproteins/glycolipids: cell recognition.
- Glycogen branching → increased solubility and enzyme-accessible ends → rapid glucose release.

| Group | Test / positive result | Interpretation / limitation |
|---|---|---|
| C=C/C≡C | Bromine water decolourizes; cold dilute \(KMnO_4\) loses purple colour / brown \(MnO_2\) appears | Other reducing agents react too; confirm by a second test. |
| 1°, 2°, 3° alcohol | Lucas \(conc.\ HCl/ZnCl_2\): turbidity from insoluble chloride | 3° rapid, 2° slower, 1° usually none at room temperature; benzylic/allylic exceptions. |
| Phenol | Neutral \(FeCl_3\): coloured complex; bromine water → white 2,4,6-tribromophenol | Colour depends on structure; not a sole identification test. |
| Aldehyde | Tollens → silver mirror; Fehling/Benedict → brick-red \(Cu_2O\) for many aliphatic aldehydes | Some ketoses/alpha-hydroxy ketones reduce alkaline reagents; many aromatic aldehydes fail Fehling. |
| Carbonyl | 2,4-DNP → yellow/orange hydrazone precipitate | Positive for both aldehydes and ketones. |
| Carboxylic acid | \(NaHCO_3\) effervescence; CO₂ turns limewater milky | Phenols do not ordinarily effervesce with bicarbonate. |
| Primary amine | Carbylamine: \(CHCl_3+3KOH\) (alc., heat) → foul isocyanide | 1° amines only; use hood. |
| 1°, 2°, 3° amines | Hinsberg \(PhSO_2Cl/NaOH\) | 1° sulfonamide dissolves in base and reprecipitates on acid; 2° sulfonamide insoluble; 3° does not sulfonylate but dissolves in dilute acid. Check solubility/steric exceptions. |

### Food tests

| Component | Reagent | Positive |
|---|---|---|
| Starch | Iodine/KI | Blue-black complex; weakens on heating, returns on cooling. |
| Reducing sugar | Benedict/Fehling, heat | Green → yellow/orange → brick-red \(Cu_2O\); qualitative only. |
| Protein | Biuret: alkaline \(Cu^{2+}\) | Violet peptide-bond complex; free amino acids do not give a strong response. |
| Fat/oil | Ethanol emulsion | White/cloudy emulsion after water; other hydrophobes can also cloud. |

- **Record:** sample, concentration, temperature, reaction time, observation, blank / control and conclusion.
- Use eye protection and teacher-approved disposal; use a hood for volatile / toxic reagents.

## 5. B.Sc. core reaction extensions [HPU 2018–19 CHEM101/201]

### 5.1 Acyl derivatives

- **Nucleophilic acyl substitution:** Nu attacks \(C=O\) → tetrahedral intermediate → LG loss as carbonyl reforms.

~~~text
R-C(=O)-LG + Nu-  <=>  R-C(O-)(Nu)(LG)  ->  R-C(=O)-Nu + LG-
                         tetrahedral intermediate
~~~

- Typical reactivity: \(RCOCl>(RCO)_2O>RCOOR'\approx RCO_2H>RCONH_2>RCO_2^-\).
- Faster with better leaving group or weaker carbonyl resonance donation.
- Amides: slow; N donates into \(C=O\), \(NH_2^-\) poor leaving group.
- More reactive → less reactive derivative: usually easier.
  - Reverse conversion requires activation/special reagents.
  - Conditions/protonation also matter.
- **Amide resonance:** \(R-C(=O)-NH_2 \leftrightarrow R-C(-O^-)=NH_2^+\).
  - N lone pair → C=O; weaker C=O and partial C–N double-bond character.
  - Partial C–N double bond → restricted rotation, slower nucleophilic acyl substitution.
  - Include both neutral and charge-separated contributors.

### 5.2 HVZ and Reformatsky

- **Hell–Volhard–Zelinsky:** α-halogenation of carboxylic acid with α-H.
  - \(RCH_2CO_2H\xrightarrow{PBr_3,Br_2}RCHBrCOBr\xrightarrow{H_2O}RCHBrCO_2H\).
  - Acid → acyl bromide → enol → α-bromo acyl bromide → hydrolysis → acid.
  - Example: propanoic acid → 2-bromopropanoic acid (racemic if stereogenic centre forms in achiral conditions).
- **Reformatsky:** \(\alpha\)-haloester + Zn + aldehyde/ketone → beta-hydroxy ester after acid work-up.
  - \(BrCH_2CO_2Et+Zn+PhCHO\xrightarrow{ether}PhCH(OZnBr)CH_2CO_2Et\xrightarrow{H_3O^+}PhCH(OH)CH_2CO_2Et\).
  - Ester-stabilized carbon nucleophile adds to aldehyde/ketone; avoids repeated ester-carbonyl addition possible with Grignard reagents.

### 5.3 Amine routes, tests and diazonium selectivity

| Goal | Route | Selectivity/check |
|---|---|---|
| 1° alkylamine | Gabriel: potassium phthalimide + primary \(RX\), then hydrazinolysis/hydrolysis (cleavage using hydrazine or water) | Not suitable for aryl/tertiary halides. |
| 1° amine, one C fewer | Hofmann bromamide: \(RCONH_2+Br_2+4NaOH\to RNH_2+Na_2CO_3+2NaBr+2H_2O\) | Carbonyl C lost as carbonate. |
| Aromatic amine | Reduce nitroarene: \(ArNO_2\xrightarrow{Fe/HCl\ or\ Sn/HCl;\ workup}ArNH_2\) | Basify acid reduction mixture → free amine. |
| Carbonyl → amine | Reductive amination: imine/iminium formation, then \(NaBH_3CN\), \(NaBH(OAc)_3\) or \(H_2\)/catalyst | Reagent/equivalents limit overalkylation. |
| Identify 1°, 2°, 3° | Carbylamine and Hinsberg | See §4; tests are complementary, not universal. |
| Diazonium comparison | \(NaNO_2/HCl,\ 0{-}5^\circ C\) | Aryl diazonium persists cold and couples; aliphatic rapidly loses \(N_2\) → often alcohol/alkene mixtures. |

### 5.4 CHEM102 reaction trace [optional historical HPU B.Sc. core]

- The [HPU CBCS 2018–19 syllabus, CHEM102 pp. 19–21](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf) lists the preparations and reactions below.
- “Core” links each item to one of the 15 chapter notes. Equations supply exact reaction cues absent from core chapters.

#### Aromatic hydrocarbons

| Syllabus item | Representative cue | Core |
|---|---|---|
| Benzene from phenol | \(C_6H_5OH+Zn\xrightarrow{\Delta}C_6H_6+ZnO\) (Zn-dust deoxygenation) | Ch. 2 |
| Benzene by decarboxylation | \(C_6H_5CO_2Na+NaOH\xrightarrow{CaO,\Delta}C_6H_6+Na_2CO_3\) | Ch. 3 |
| Benzene from acetylene | \(3HC\equiv CH\xrightarrow{\Delta,\ catalyst}C_6H_6\) (cyclotrimerization) | Ch. 1 |
| Benzene from benzenesulfonic acid | \(C_6H_5SO_3H+H_2O\xrightarrow{steam,\Delta}C_6H_6+H_2SO_4\) (desulfonation) | Ch. 8 |
| Nitration | \(C_6H_6\to C_6H_5NO_2\) (\(HNO_3/H_2SO_4\), electrophilic substitution) | Ch. 8 |
| Halogenation | \(C_6H_6\to C_6H_5Br\) (\(Br_2/FeBr_3\)) | Ch. 8 |
| Sulfonation | \(C_6H_6\to C_6H_5SO_3H\) (\(SO_3/H_2SO_4\)); reversible on heating with water | Ch. 8 |
| Friedel–Crafts alkylation (≤C4) | \(ArH+RCl\to ArR\) (\(AlCl_3\)); rearrangement/polyalkylation may occur | Ch. 8 |
| Friedel–Crafts acylation (≤C4) | \(ArH+RCOCl\to ArCOR\) (\(AlCl_3\)); acyl group does not rearrange and deactivates ring | Ch. 8 |
| Alkylbenzene side-chain oxidation (≤C4) | Any benzylic H permits \(ArCH_2R\xrightarrow{KMnO_4,\ heat;\ H^+}ArCO_2H\); no benzylic H → no usual oxidation | Ch. 8 |

#### Alkyl and aryl halides

- \(S_N1, S_N2, S_Ni\)
  - **Cue:** \(S_N1\): stepwise carbocation; \(S_N2\): one-step backside attack/inversion; \(S_Ni\): internal return/retention
  - **Core:** Ch. 6
- Alkyl halides from alkenes / alcohols
  - **Cue:** \(C=C+HX\to RX\) (regioselectivity depends on conditions); \(ROH+HX\to RX+H_2O\)
  - **Core:** Ch. 6
- Hydrolysis
  - **Cue:** \(RX+OH^-\to ROH+X^-\) (aqueous hydroxide)
  - **Core:** Ch. 6
- Nitrite formation
  - **Cue:** \(RX+KNO_2\to RONO\) (alkyl nitrite; O-attack favoured by ionic nitrite)
  - **Core:** Ch. 6
- Nitro formation
  - **Cue:** \(RX+AgNO_2\to RNO_2\) (nitroalkane; ambident nitrite N-attack)
  - **Core:** Ch. 6
- Nitrile formation
  - **Cue:** \(RX+KCN\to RCN\) (C-attack; chain length +1)
  - **Core:** Ch. 6
- Isonitrile formation
  - **Cue:** \(RX+AgCN\to RNC\) (N-attack by largely covalent AgCN)
  - **Core:** Ch. 6
- Williamson ether synthesis
  - **Cue:** \(RO^-+R'X\to ROR'+X^-\); primary/methyl \(R'X\) favours \(S_N2\)
  - **Core:** Ch. 2, 6
- Aryl halide “from phenol” (HPU wording)
  - **Cue:** Indirect route to chlorobenzene/bromobenzene: phenol \(\xrightarrow{Zn,\Delta}\) benzene \(\xrightarrow{Cl_2/FeCl_3\ or\ Br_2/FeBr_3}\) haloarene.
    - Iodobenzene: use diazonium + \(I^-\).
    - Phenolic \(OH\): usually no direct halide substitution.
  - **Core:** Ch. 2, 4, 8
- Aryl chloride/bromide: Sandmeyer
  - **Cue:** \(ArN_2^+X^-\xrightarrow{CuCl\ or\ CuBr}ArCl/ArBr+N_2\)
  - **Core:** Ch. 4
- Aryl chloride/bromide: Gattermann
  - **Cue:** \(ArN_2^+X^-\xrightarrow{Cu,\ HX}ArX+N_2\) (distinct from Gattermann–Koch formylation)
  - **Core:** Ch. 4
- Aryl iodide
  - **Cue:** \(ArN_2^++I^-\to ArI+N_2\)
  - **Core:** Ch. 4
- Chlorobenzene → phenol; nitro effect
  - **Cue:** Activated case: \(p\text{-}NO_2C_6H_4Cl+OH^-\to p\text{-}NO_2C_6H_4OH+Cl^-\) (addition–elimination); o/p \(NO_2\) stabilizes the anionic intermediate
  - **Core:** Ch. 9
- Benzyne route
  - **Cue:** \(C_6H_5Cl+NaNH_2\xrightarrow{liq.\ NH_3,\Delta}C_6H_5NH_2+NaCl\) via aryne; an ortho-H is required
  - **Core:** Ch. 9
- Relative C–X bond/reactivity: alkyl, allyl, benzyl, vinyl, aryl
  - **Cue:** Benzylic/allylic C–X is relatively labile in substitution; vinyl/aryl C(sp²)–X is stronger and resists ordinary \(S_N1/S_N2\).
    - Alkyl rates depend on substitution/mechanism; qualitative cue, not universal bond-dissociation ranking.
  - **Core:** Ch. 6, 9

#### Alcohols, phenols and ethers

| Syllabus item | Representative cue | Core |
|---|---|---|
| 1°/2°/3° alcohols from Grignard reagents | \(RMgX+HCHO\xrightarrow{H_3O^+}RCH_2OH\); + aldehyde → 2°; + ketone → 3° alcohol | Ch. 2, 11 |
| Alcohols from ester hydrolysis | \(RCOOR'+H_2O\xrightarrow{H^+}RCO_2H+R'OH\) (or carboxylate + alcohol under base) | Ch. 2, 3 |
| Alcohols by carbonyl / acid / ester reduction | \(RCHO\to RCH_2OH\); \(R_2CO\to R_2CHOH\) (e.g. \(NaBH_4\)); acids/esters \(\to\) alcohols with strong hydride donor then work-up | Ch. 2, 3, 11 |
| With sodium | \(2ROH+2Na\to2RONa+H_2\) | Ch. 2 |
| With HX / Lucas test | \(ROH+HX\to RX+H_2O\); Lucas conc. \(HCl/ZnCl_2\): 3° clouding fastest, 2° slower, 1° slowest | Ch. 2 |
| Esterification | \(RCO_2H+R'OH\rightleftharpoons RCO_2R'+H_2O\) (acid-catalysed) | Ch. 2 |
| PCC oxidation | 1° alcohol → aldehyde under controlled conditions; 2° → ketone | Ch. 2, 11 |
| Alkaline \(KMnO_4\) oxidation | Strong oxidation: 1° → acid; 2° → ketone; exact product depends on conditions | Ch. 2, 11 |
| Acidic dichromate oxidation | 1° → acid with excess oxidant; 2° → ketone; 3° resists mild oxidation | Ch. 2, 11 |
| Conc. \(HNO_3\) oxidation | Strong oxidant; alcohol product depends on substrate/severity; no single universal endpoint | Ch. 2, 11 |
| Oppenauer oxidation | \(R_2CHOH+(CH_3)_2CO\rightleftharpoons R_2CO+(CH_3)_2CHOH\) (Al(OiPr)\(_3\), transfer of H) | Ch. 2 |
| Diol oxidation (≤C6) | Vicinal diol + periodic acid/lead(IV) reagent → two carbonyl fragments by C–C cleavage | Ch. 2, 11 |
| Pinacol–Pinacolone rearrangement | Pinacol \(\xrightarrow{H^+,\Delta}\) pinacolone + \(H_2O\) (1,2-shift) | Ch. 6 |
| Phenol from cumene hydroperoxide | Cumene + \(O_2\) → cumene hydroperoxide \(\xrightarrow{H^+}\) phenol + acetone | Ch. 2 |
| Phenol from diazonium salt | \(ArN_2^++H_2O\xrightarrow{warm}ArOH+N_2\) | Ch. 4 |
| Phenol nitration | Dilute \(HNO_3\) → o-/p-nitrophenol; stronger conditions may further nitrate | Ch. 2, 8 |
| Phenol halogenation | \(Br_2(aq)\) → 2,4,6-tribromophenol (white precipitate) | Ch. 2, 8 |
| Phenol sulfonation | \(SO_3/H_2SO_4\) → o-/p-phenolsulfonic acids; ratio depends on conditions | Ch. 2, 8 |
| Reimer–Tiemann | \(PhOH+CHCl_3+3NaOH\to o\text{-}HOC_6H_4CHO+3NaCl+2H_2O\) (then acid work-up; salicylaldehyde major) | Ch. 2 |
| Gattermann–Koch formylation | \(ArH+CO+HCl\xrightarrow{AlCl_3/CuCl}ArCHO\). Aromatic formylation; HPU lists under phenols, but not general phenol-specific chemistry. | Ch. 8 |
| Houben–Hoesch condensation | \(PhOH+CH_3CN\xrightarrow{HCl,\ ZnCl_2;\ H_2O}p\text{-}HOC_6H_4COCH_3\) (para-hydroxyacetophenone major) | Ch. 2, 8 |
| Schotten–Baumann benzoylation | \(PhOH+PhCOCl+NaOH\to PhOCOPh+NaCl+H_2O\) (phenyl benzoate); aqueous base traps HCl | Ch. 2 |
| Ether cleavage with HI | \(Et_2O+HI\xrightarrow{heat}EtOH+EtI\); aryl–alkyl ether \(PhOEt+HI\to PhOH+EtI\) because the aryl–O bond remains | Ch. 2 |

#### Aldehydes and ketones

| Syllabus item | Representative cue | Core |
|---|---|---|
| Named carbonyl examples | Formaldehyde \(HCHO\), acetaldehyde \(CH_3CHO\), acetone \((CH_3)_2CO\), benzaldehyde \(PhCHO\); classify α-H before predicting reaction | Ch. 3 |
| Carbonyl from acid chloride | Aldehyde: \(RCOCl\xrightarrow{H_2,\ poisoned\ Pd}RCHO\) (Rosenmund); ketone: \(RCOCl+R'_2CuLi\to RCOR'\) | Ch. 3, 11 |
| Carbonyl from nitrile | Aldehyde: \(RCN\xrightarrow{DIBAL-H;\ hydrolysis}RCHO\); ketone: \(RCN+R'MgX\xrightarrow{hydrolysis}RCOR'\) | Ch. 3, 11 |
| HCN addition | \(R_2CO+HCN\rightleftharpoons R_2C(OH)CN\) (cyanohydrin) | Ch. 3 |
| Alcohol addition | \(R_2CO+2ROH\rightleftharpoons R_2C(OR)_2+H_2O\) (acid; hemiacetal intermediate) | Ch. 3 |
| Sodium bisulfite addition | \(R_2CO+NaHSO_3\rightleftharpoons R_2C(OH)SO_3Na\) (crystalline adduct for suitable carbonyls) | Ch. 3 |
| \(NH_2-G\) carbonyl derivatives | \(R_2CO+H_2N-Z\rightleftharpoons R_2C=N-Z+H_2O\); e.g. oxime (\(NH_2OH\)), hydrazone (\(NH_2NH_2\)), semicarbazone | Ch. 3 |
| Iodoform | \(RCOCH_3+3I_2+4OH^-\to RCOO^-+CHI_3+3I^-+3H_2O\); yellow precipitate for methyl ketones/ethanal | Ch. 3 |
| Aldol condensation | Carbonyl with α-H + second carbonyl → β-hydroxy carbonyl; heat may dehydrate to enone/enal | Ch. 3, 10 |
| Cannizzaro reaction | Non-enolizable aldehyde + concentrated base → carboxylate + alcohol (disproportionation) | Ch. 3 |
| Wittig reaction | \(R_2C=O+Ph_3P=CHR'\to R_2C=CHR'+Ph_3P=O\) | Ch. 10 |
| Benzoin condensation | \(2PhCHO\xrightarrow{CN^-\ or\ NHC}PhCOCH(OH)Ph\) (umpolung) | Ch. 10 |
| Clemmensen reduction | \(R_2C=O\xrightarrow{Zn(Hg)/HCl}R_2CH_2\) (acidic) | Ch. 3 |
| Wolff–Kishner reduction | \(R_2C=O\xrightarrow{NH_2NH_2/KOH,\Delta}R_2CH_2\) (basic) | Ch. 3 |
| Meerwein–Ponndorf–Verley (MPV) reduction | \(R_2CO+(CH_3)_2CHOH\rightleftharpoons R_2CHOH+(CH_3)_2CO\) (Al(OiPr)\(_3\), transfer hydrogenation; complementary to Oppenauer) | Ch. 3 |

**Scope note:**

- The syllabus places “Gattermann–Koch” under phenols, which is chemically broad / ambiguous; the standard reaction is aromatic formylation.
  - Historical CHEM102 list; core notes are main study path.

## 6. PAHs and dyes [optional HPU B.Sc. DSE]

### 6.1 Fused aromatic reactivity

- Naphthalene
  - **Favoured site:** C-1 (alpha) for many EAS
  - **Why / product:** σ-complex can retain one benzenoid sextet (benzene-like aromatic ring).
    - Sulfonation: low \(T\) often 1-sulfonic acid (kinetic); higher \(T\) often 2-sulfonic acid (reversible/thermodynamic).
- Anthracene
  - **Favoured site:** C-9 for substitution; 9,10 for addition/oxidation
  - **Why / product:** Central-ring reaction can retain two aromatic outer rings; oxidation → anthraquinone.
- Phenanthrene
  - **Favoured site:** C-9/C-10 region
  - **Why / product:** Central-region reaction retains aromatic outer rings; oxidation may → phenanthrene-9,10-quinone.

~~~text
Naphthalene: alpha C1 often wins EAS; heat may equilibrate to beta C2 sulfonate.
Anthracene: central 9,10 region unusually reactive.
Phenanthrene: central 9/10 region unusually reactive.
Substitution/addition may select differently; draw the sigma-complex/aromatic sextets.
~~~

### 6.2 Dye chemistry

- **Chromophore:** conjugated group absorbing visible light, e.g. azo, quinonoid, polymethine.
- **Auxochrome:** group changing absorbed wavelength, colour strength or solubility, e.g. \(-NH_2,-OH,-SO_3^-\).
- **Dye:** binds fibre. **Pigment:** usually insoluble, dispersed through material.
  - Colour also depends on conjugation, protonation, aggregation, medium.

- **CHEM301 one-to-one synthesis trace** ([official HPU DSE list, pp. 32–33](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf)):

- Methyl orange
  - **Route / conditions:** Sulfanilic acid/sodium sulfanilate + \(NaNO_2/HCl\), 0–5°C → diazonium; couple with \(N,N\)-dimethylaniline, controlled weakly acidic pH
  - **Product / class:** \(NaO_3S-p-C_6H_4-N=N-p-C_6H_4-NMe_2\); water-soluble azo dye and acid–base indicator (red in acid, yellow in base).
- Congo red
  - **Route / conditions:** Conceptual/safety-limited: benzidine-derived diazonium core + two naphthionic-acid coupling units → bis-azo direct dye; no operating conditions or handling directions
  - **Product / class:** Benzidine biphenyl core, two azo links and sulfonates; water-soluble direct dye. **IARC distinction:** Group 1 applies to benzidine and the separately named category “dyes metabolized to benzidine”; this is not an individual IARC evaluation of Congo Red.
    - The 2025–29 Advisory Group says Congo Red had not previously been evaluated, notes its metabolism to benzidine, and recommends a future Monographs evaluation.
    - That recommendation is not a classification. [IARC Volume 99](https://publications.iarc.who.int/117); [2025–29 Advisory Group report](https://monographs.iarc.who.int/wp-content/uploads/2024/11/AGP_Report_2025-2029.pdf).
- Malachite green
  - **Route / conditions:** Benzaldehyde + 2 \(N,N\)-dimethylaniline; acid/Lewis-acid condensation (e.g. \(ZnCl_2\)) → leuco base; oxidation in acidic medium → dye salt
  - **Product / class:** \([(p-Me_2N-C_6H_4)_2C(C_6H_5)]^+\) (commonly chloride/oxalate salt); triarylmethane basic dye, green cation.
- Crystal violet
  - **Route / conditions:** Michler’s ketone + \(N,N\)-dimethylaniline; condensation (e.g. \(POCl_3\)) → leuco base; acid-assisted oxidation → dye salt
  - **Product / class:** \([(p-Me_2N-C_6H_4)_3C]^+Cl^-\); triarylmethylium basic dye, violet.
- Phenolphthalein
  - **Route / conditions:** Phthalic anhydride + 2 phenol; acid-catalysed condensation with heat → closed lactone
  - **Product / class:** Phthalein (triarylmethane-derived) indicator; colourless lactone ⇌ pink quinonoid form in base.
- Fluorescein
  - **Route / conditions:** Phthalic anhydride + 2 resorcinol; strong acid/Lewis acid and heat → condensation/dehydration to fluorescein
  - **Product / class:** Fused xanthene, two phenolic OH and lactone; intense yellow-green fluorescence in alkali.
- Alizarin
  - **Route / conditions:** Historical route: anthraquinone → anthraquinone-2-sulfonic acid (oleum) → alkaline fusion with oxidant → alizarin
  - **Product / class:** 1,2-Dihydroxyanthraquinone; adjacent OH chelate mordant metals → mordant dye.
- Indigo
  - **Route / conditions:** Baeyer–Drewson route: o-nitrobenzaldehyde + acetone in dilute alkali → indoxyl intermediate; air oxidation/dimerization → indigotin
  - **Product / class:** Indigoid vat dye (two indole-2-one units joined at C=C); reduction → soluble leuco → fibre reoxidation → insoluble blue dye.

```mermaid
flowchart LR
  sulfanilate[Diazotized sulfanilate] -->|couple with dimethylaniline| MO[Methyl orange: azo]
  benzidine[Conceptual benzidine diazonium core] -->|double coupling; safety-limited| CR[Congo red: bis-azo]
  aldehyde[Benzaldehyde + 2 dimethylaniline] -->|acid or ZnCl2| leucoMG[Leuco triarylmethane]
  michler[Michler ketone + dimethylaniline] -->|POCl3 route| leucoCV[Leuco triarylmethane]
  leucoMG -->|oxidize| MG[Malachite green cation]
  leucoCV -->|oxidize| CV[Crystal violet cation]
  phthalic[Phthalic anhydride] -->|+ 2 phenol| PP[Phenolphthalein: phthalein lactone]
  phthalic -->|+ 2 resorcinol| FL[Fluorescein: xanthene]
  anthra[Anthraquinone sulfonate] -->|alkaline oxidative fusion| AL[Alizarin: anthraquinone]
  nitro[o-Nitrobenzaldehyde + acetone] -->|dilute alkali; then air oxidation| ID[Indigo: indigoid vat dye]
```

- **Dye design path:** conjugated chromophore + auxochrome/ionic groups.
  - Apply by direct adsorption, mordant chelation or redox vatting.
  - Restore insoluble colour on fibre.

## 7. Polymer extension [optional HPU B.Sc. CHEM305]

### 7.1 Chain-growth radical kinetics

1. Initiation: \(I\xrightarrow{k_d}2R\cdot\); radical rate \(R_i=2fk_d[I]\).
2. Propagation: \(P_n\cdot+M\xrightarrow{k_p}P_{n+1}\cdot\); \(R_p=k_p[M][P\cdot]\).
3. Termination: combination or disproportionation; \(P\cdot+P\cdot\xrightarrow{k_t}\) dead polymer.
4. Steady state: \([P\cdot]\approx\sqrt{fk_d[I]/k_t}\) (convention may change factor 2), so \(R_p\propto[M][I]^{1/2}\).
- Polymerization effects:
  - Inhibitor traps radicals; polymerization starts after depletion → **induction period**.
  - Chain transfer shortens chains; monomer reaction may continue.
- \(M_n=\sum N_iM_i/\sum N_i\); \(M_w=\sum N_iM_i^2/\sum N_iM_i\); dispersity \(Đ=M_w/M_n\ge1\).

### 7.2 Step-growth and properties

- Balanced bifunctional step-growth: \(X_n=1/(1-p)\), with conversion \(p\). At 0.98, \(X_n=50\); at 0.99, \(X_n=100\). High molar mass requires near-complete conversion.
- Stoichiometric imbalance \(r\le1\): \(X_n=(1+r)/(1+r-2rp)\); imbalance caps chain length even at high conversion.
- Functionality \(>2\) → branching; above gel point → connected network.
- Regular linear chains pack more easily.
  - Branching/atactic arrangement ↓ crystallinity.
  - Higher crystallinity often ↑ stiffness, density, barrier performance; may ↓ clarity/impact resistance.
- Polymer transition temperatures:
  - \(T_g\): segmental mobility transition in amorphous regions.
  - Rigid groups/crosslinks ↑ \(T_g\); plasticizers usually ↓ it.
  - \(T_m\): melting of crystalline regions.
- WLF shift near \(T_g\): \(\log_{10}a_T=-C_1(T-T_g)/(C_2+T-T_g)\); constants are material/reference dependent.
- Flory–Huggins model: \(\Delta G_{mix}/RT=n_1\ln\phi_1+n_2\ln\phi_2+\chi n_1\phi_2\). \(\chi\): polymer-segment/solvent contacts.
- SEC/GPC separates by solution hydrodynamic size.
  - Calibration depends on solvent/standards.
  - \(M_n\), \(M_w\), viscosity-average mass are distinct.

```mermaid
flowchart LR
  A[Initiator] --> B[Radicals: initiation]
  B --> C[Growing chain: propagation]
  C --> D{Termination or transfer}
  D -->|combination| E[one dead longer chain]
  D -->|disproportionation| F[two dead chains]
  D -->|transfer| G[short chain plus new radical]
  C --> H[conversion p rises]
  H --> I[step growth needs high p for high Xn]
```

![Initiation, propagation, termination and chain transfer](images/org_polymer_kinetics.svg)

## 8. Biomolecules/life-science extensions [optional HPU B.Sc. CHEM306]

### 8.1 Lipids

- Triacylglycerol: glycerol + three fatty acids. Saturated chains pack tightly; cis C=C bends chains → lower m.p.
- Phospholipids/glycolipids have polar headgroups and hydrophobic tails; amphiphiles form bilayers/micelles.
- Omega-n: first C=C position from methyl end. Cis/trans geometry affects packing; trans fats pack like saturated fats.
- Iodine value = g \(I_2\) absorbed per 100 g fat; generally increases with unsaturation.
- **Saponification value:** mg KOH needed per 1 g fat.
  - Pure triacylglycerol of molar mass \(M\): \(SV\approx3(56.11)(1000)/M\ \mathrm{mg\,KOH\,g^{-1}}\).
  - Higher value usually → shorter average fatty-acid chains.
- \((RCOO)_3C_3H_5+3KOH\rightarrow C_3H_5(OH)_3+3RCO_2K\).

### 8.2 Heme, myoglobin and nitrogenase

- **Heme:** Fe coordinated by porphyrin N; axial protein ligands tune redox/ligand binding. CO strongly competes with O₂.
- Myoglobin: one globin/heme; muscle O₂ storage; hyperbolic binding.
- Haemoglobin: \(\alpha_2\beta_2\) tetramer; cooperative O₂ binding is sigmoidal. 2,3-BPG, \(H^+\) and \(CO_2\) lower affinity and help tissue release (Bohr effect).
- Nitrogenase: oxygen-sensitive. Standard overall equation:
  \[
  N_2+8H^++8e^-+16ATP\rightarrow2NH_3+H_2+16ADP+16P_i.
  \]
  ATP coupled to electron transfer; protect enzyme from O₂. Equation is not whole-cell energy yield.

### 8.3 Peptides, enzymes and metabolism

- **Edman degradation:** phenyl isothiocyanate labels N-terminal residue.
  - Acid cleavage → identifiable phenylthiohydantoin derivative; peptide shortened by one residue.
  - Repeat N→C; cleave long chains into overlapping fragments first.
- **Protease mapping:** trypsin cleaves mainly after Lys/Arg (usually not before Pro); chymotrypsin after aromatic residues. Reduce/alkylate disulfides before full sequencing.
- Enzyme inhibition:

| Type | Binding | \(V_{max}^{app}\) | \(K_m^{app}\) | Cue |
|---|---|---:|---:|---|
| Competitive | Free enzyme/active site | same | rises | High substrate can overcome; same y-intercept in Lineweaver–Burk. |
| Pure noncompetitive | E and ES equally | falls | same | Not overcome by high substrate. |
| Uncompetitive | ES only | falls | falls by same factor | Parallel Lineweaver–Burk lines. |

- Inhibitors may be mixed; infer type from data. Drug action: target, exposure, metabolism, off-target binding.

~~~text
Glucose --glycolysis--> 2 pyruvate + 2 ATP(net) + 2 NADH
   | anaerobic                    | aerobic
   v                              v
lactate/ethanol + NAD+       acetyl-CoA -> TCA -> respiratory chain
                                      per acetyl-CoA:
                               3 NADH + 1 FADH2 + 1 GTP + 2 CO2
                                      |
                                proton gradient -> ATP synthase
~~~

- Glycolysis net: \(glucose+2NAD^++2ADP+2P_i\rightarrow2pyruvate+2NADH+2H^++2ATP+2H_2O\) (ATP net).
- Fermentation: NADH → NAD⁺, allowing glycolysis without respiratory chain.
- TCA: two turns/glucose; ATP total depends on shuttle/coupling assumptions; state convention.

### 8.4 M.Sc. CHEM204 Life Science bridge [optional GE, not organic core/HPRCA]

- The official [HPU M.Sc.
  - Chemistry syllabus (2022–23), CHEM204 p. 16](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf) lists this as a three-credit **General Elective (GE)**.
- This bridge covers only the organic-chemistry overlap. It is outside the M.Sc. Organic Chemistry core and HPRCA organic requirement.
- It does not replace a cell-biology course.

- Chitin
  - **Cue:** Linear \(\beta(1\to4)\)-polymer of N-acetyl-D-glucosamine; structural material in arthropod exoskeletons/fungal walls.
    - Cellulose: glucose polymer.
    - Hydrolysis yields amino-sugar units: \((C_8H_{13}O_5N)_n+nH_2O\to nC_8H_{15}NO_6\) (idealized repeat-unit balance).
- Glycolysis / ATP
  - **Cue:** \(Glucose+2NAD^++2ADP+2P_i\to2pyruvate+2NADH+2H^++2ATP+2H_2O\) (net). ATP hydrolysis: \(ATP+H_2O\to ADP+P_i+H^+\), \(\Delta G^{\circ'}\approx-30.5\,kJ\,mol^{-1}\); cellular \(\Delta G\) depends on concentrations.
- Krebs/TCA cycle
  - **Cue:** Aerobic pyruvate → acetyl-CoA → TCA.
    - Per acetyl-CoA: \(2CO_2+3NADH+FADH_2+GTP\) (plus \(CoA\)); reduced cofactors feed the respiratory chain, which builds a proton gradient for ATP synthase.
    - Anaerobic fermentation regenerates \(NAD^+\); ATP yield is convention-dependent.
- Lipid aggregates / membranes
  - **Cue:** Amphipathic phospholipids: heads to water, tails inward → bilayer; micelles: tails inward.
    - Bilayers compartmentalize cells; embedded proteins mediate transport/signalling.
    - Cis-unsaturation loosens packing; sterols buffer fluidity.
- Protein biosynthesis
  - **Cue:** Ribosome reads mRNA 5′→3′; tRNA anticodons deliver amino acids; peptide bonds join residues and the chain grows N→C.
    - Translation uses aminoacyl-tRNA and GTP; misfolding/denaturation changes higher structure, usually not primary sequence.
- DNA/RNA and information flow
  - **Cue:** DNA: A–T, G–C; RNA: A–U, G–C.
    - Standard genetic code is triplet and degenerate (AUG start; UAA/UAG/UGA stops).
    - Replication copies DNA semi-conservatively; transcription copies a DNA template to RNA; translation decodes mRNA to protein.

```mermaid
flowchart LR
  DNA[DNA duplex] -->|semi-conservative replication| copies[Two DNA duplexes]
  DNA -->|transcription| RNA[mRNA 5-to-3]
  RNA -->|codons read by ribosome; tRNA supplies amino acids| peptide[Polypeptide N-to-C]
  peptide --> protein[Folded protein]
```

**Scope:** this is a molecular-chemistry map of the syllabus overlap; cell organelles, full enzymology and detailed metabolic regulation remain outside these notes.

## 9. Pesticide and pharmaceutical chemistry, fermentation [optional HPU B.Sc. CHEM308 SEC4]

- The official [HPU CBCS syllabus (2018–19), CHEM308 pp. 30–31](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf) names the agents / products below.
- The notes give concise exam maps and conceptual disconnections, not technical manufacture or laboratory procedures.
- No doses or application instructions are included.

### Pesticides: class, structure, action and SAR

- Pesticides: natural/synthetic.
  - Crop protection and disease-vector control.
  - Possible harms: resistance, residues, non-target toxicity, long-term environmental persistence.
- **Current approach:** rely less on persistent, broad-spectrum pesticides.
  - Integrated pest management: selective targets, biological/shorter-lived alternatives, mode-of-action rotation, stewardship.
- **Structure–activity relationship (SAR):** compare related compounds/isomers: structure → activity.
  - Activity/risk: target fit, ionization, lipophilicity, uptake, activation/detoxification, persistence.
  - Structural change may improve efficacy but worsen exposure/persistence.

- Organochlorines: DDT; Gammexene (HPU spelling; commonly Gammexane/lindane, γ-HCH)
  - **Structure:** DDT: \((p\text{-}ClC_6H_4)_2CHCCl_3\); γ-HCH: active stereoisomer of \(C_6H_6Cl_6\).
  - **Action / use:** Insecticides: DDT modulates voltage-gated Na⁺ channels; γ-HCH blocks GABA-controlled Cl⁻ channels. HCH activity is isomer-dependent.
- Organophosphates: malathion; parathion
  - **Structure:** Malathion: \((MeO)_2P(=S)-S-CH(CO_2Et)-CH_2CO_2Et\); parathion: \((EtO)_2P(=S)-O-p\text{-}C_6H_4NO_2\).
  - **Action / use:** Insecticides; acetylcholinesterase (AChE) inhibitors.
    - Oxidative activation: malathion → malaoxon; parathion → paraoxon (P=S→P=O).
    - Active oxons phosphylate AChE (covalent P-containing link).
    - Activation/detoxification balance affects selectivity/hazard.
- Carbamates: carbaryl; carbofuran
  - **Structure:** Carbaryl: 1-naphthyl-O-C(O)-NHMe; carbofuran: 2,3-dihydro-2,2-dimethylbenzofuran-7-yl-O-C(O)-NHMe.
  - **Action / use:** Insecticides; reversible AChE carbamylation. Substituents affect target fit, uptake, breakdown.
- Quinone: chloranil
  - **Structure:** Chloranil = tetrachloro-p-benzoquinone, \(C_6Cl_4O_2\).
  - **Action / use:** Fungicide (seed/foliar); redox-active quinone. Syllabus specifies no single molecular target.
- Anilides: alachlor; butachlor
  - **Structure:** 2-chloro-N-(2,6-diethylphenyl)-N-(methoxymethyl)acetamide (alachlor); replace methoxymethyl with butoxymethyl for butachlor.
  - **Action / use:** Pre-emergence herbicides. Inhibit very-long-chain fatty-acid synthesis (HRAC 15) → disrupted seedling growth.

- **SAR cues (compound-specific, not universal):**
  - HCH activity: isomer-dependent.
  - Many P=S organophosphates require oxidative activation.
  - Carbamate substituents affect AChE interaction/breakdown.
  - Alachlor/butachlor N-alkoxy groups affect uptake/environmental fate.
- **Structural / bond cues:**
  - DDT conceptual disconnection: chloral + two p-chlorophenyl units.
  - Organophosphates: P–S/P–O ester links; carbamates: \(ArO-C(O)-NHMe\).
  - Alachlor/butachlor: shared 2-chloroacetanilide core.
- These are bond-logic cues, not operating conditions.
- References: [IRAC insecticide classification](https://irac-online.org/documents/moa-structures-poster-english/) and [HRAC herbicide classification](https://hracglobal.com/tools/2026-hrac-global-herbicide-moa-classification).

### Drug discovery, design and representative medicines

- **Drug-development path:**
  1. Identify treatment need/target; test compounds.
  2. Select lead series; improve structure–activity relationship (SAR).
  3. Study absorption, distribution, metabolism, excretion, toxicity (ADME/Tox).
  4. Preclinical → clinical → regulatory development.
  - **Lead:** promising starting compound. Reassess potency, selectivity, solubility, permeability, metabolic stability and toxicity together.
  - \(IC_{50}\) assay-dependent; not automatically equal to \(K_i\).
- **Retrosynthesis:** work backwards from target.
  1. Choose retron: structure suggesting bond disconnection.
  2. Identify synthons/real reagents.
  3. Check stereochemistry, functional-group compatibility, safety, convergence.
  4. Test via forward synthesis.
  - Matched molecular pairs: relate structural change to SAR effect.

~~~mermaid
flowchart LR
  need[Therapeutic need and target] --> assay[Validate target and assay]
  assay --> hit[Screen and confirm hit]
  hit --> lead[Lead series and SAR]
  lead --> opt[Optimize potency selectivity and ADME-Tox]
  opt --> dev[Preclinical and clinical development]
~~~

| Syllabus class/example | Recognition structure / action or use |
|---|---|
| Analgesic/antipyretic/anti-inflammatory — aspirin | Acetylsalicylic acid, \(o\text{-}CH_3COOC_6H_4CO_2H\); irreversibly acetylates cyclooxygenase (COX). |
| Analgesic/antipyretic — paracetamol (acetaminophen) | \(p\text{-}HOC_6H_4NHCOCH_3\); central analgesic/antipyretic; precise mechanism remains incompletely resolved. |
| NSAID — ibuprofen | 2-(4-isobutylphenyl)propanoic acid; reversible COX inhibitor. |
| Antibiotic — chloramphenicol (Chloromycetin) | p-NO₂-phenyl + stereodefined 1,3-diol + dichloroacetamide; inhibits bacterial 50S peptidyl-transferase. |
| Sulphonamide — sulfamethoxazole (HPU spelling: Sulphanethoxazol) | p-Aminobenzenesulfonamide linked to methylisoxazole; para-aminobenzoic acid (PABA) mimic and dihydropteroate synthase (DHPS) inhibitor. |
| Sulphonamide — sulphacetamide | p-Aminobenzenesulfonamide with N-acetyl group; PABA mimic/DHPS inhibitor; antibacterial. |
| Antifolate — trimethoprim | 2,4-Diaminopyrimidine–trimethoxybenzyl scaffold; bacterial dihydrofolate reductase (DHFR) inhibitor; paired with sulfamethoxazole for sequential folate blockade. It is not a sulphonamide. |
| Antiviral — acyclovir | Acyclic guanosine analogue; viral thymidine kinase activation → viral DNA-polymerase inhibition/chain termination. |
| CNS — phenobarbital | 5-Ethyl-5-phenylbarbituric acid; GABA\(_A\) positive allosteric modulator; anticonvulsant/sedative. |
| CNS — diazepam | 1,4-Benzodiazepin-2-one scaffold; potentiates GABA at the GABA\(_A\) benzodiazepine site; anxiolytic/sedative/anticonvulsant. |
| Cardiovascular — glyceryl trinitrate | Glycerol tri-nitrate ester, \(C_3H_5(ONO_2)_3\); nitric-oxide (NO) donor → soluble guanylate cyclase (sGC)/cGMP smooth-muscle relaxation/anti-anginal action. Energetic material: structure recognition only, no synthesis route. |
| Antileprosy — dapsone | 4,4′-Diaminodiphenyl sulfone, \(p\text{-}H_2NC_6H_4SO_2C_6H_4NH_2\text{-}p\); PABA antagonist/DHPS inhibitor. |
| HIV/AIDS — AZT (zidovudine) | 3′-Azido-3′-deoxythymidine; triphosphate inhibits HIV reverse transcriptase and terminates DNA chain. |

- **Conceptual retrosynthetic cues (no reaction conditions):**
  - Aspirin \(\Leftarrow\) salicylic acid + acetyl donor; paracetamol \(\Leftarrow\) p-aminophenol + acetyl donor.
  - Ibuprofen \(\Leftarrow\) p-isobutylphenyl scaffold + propionic-acid side chain; chloramphenicol \(\Leftarrow\) chiral nitroaryl-diol + dichloroacetyl fragment.
  - Sulfamethoxazole/sulphacetamide \(\Leftarrow\) p-aminobenzenesulfonyl core + heteroaryl/acetyl nitrogen fragments; trimethoprim \(\Leftarrow\) diaminopyrimidine + trimethoxybenzyl fragments.
  - Acyclovir \(\Leftarrow\) guanine + acyclic N9 side chain; AZT \(\Leftarrow\) thymine nucleoside + 3′-azido sugar cue.
  - Phenobarbital \(\Leftarrow\) substituted malonate + urea ring-forming fragments; diazepam \(\Leftarrow\) o-aminobenzophenone + glycine-derived ring fragment.
  - Dapsone \(\Leftarrow\) two p-aminophenyl units + sulfone bridge. Glyceryl trinitrate has structure recognition only; its energetic hazard rules out a synthesis route here.
- **CHEM308 named-route cross-check:** exam-level disconnections only.
  - The syllabus names pesticide synthesis / technical manufacture and drug synthesis.
  - These maps identify bond construction and key fragments; they are not manufacturing instructions.
  - Hazardous entries omit operating details.

| Named pesticide | Conceptual route map / structural change |
|---|---|
| DDT | Chloral + 2 chlorobenzene units → triarylmethane framework \((p\text{-}ClPh)_2CHCCl_3\) (formal condensation disconnection). |
| Gammexene (HPU spelling; γ-HCH) | Benzene + chlorine-addition framework → HCH stereoisomer mixture; γ-HCH is the selected stereoisomer. This is a structure/isomer map, not a photochlorination procedure. |
| Malathion | Diethyl maleate + dimethyl phosphorodithioate fragment → S–C bond formation across the activated alkene; retain the two ethyl ester groups. |
| Parathion | p-Nitrophenol fragment + O,O-diethyl phosphorothioate fragment → P–OAr bond; preserve P=S in the parent compound. |
| Carbaryl | 1-Naphthol + methylcarbamoyl fragment → naphthyl-O-C(O)-NHMe. Methyl isocyanate is acutely toxic; fragment map only. |
| Carbofuran | 7-Hydroxycarbofuran scaffold + methylcarbamoyl fragment → aryl O-carbamate. No technical synthesis conditions. |
| Chloranil | p-Benzoquinone skeleton → ring chlorination at four positions → tetrachloro-p-benzoquinone; oxidation state of the quinone core is retained. |
| Alachlor | 2,6-Diethylaniline → 2-chloroacetamide framework → N-methoxymethyl substituent (N-alkoxyalkyl amide). |
| Butachlor | Same 2,6-diethyl-2-chloroacetanilide framework as alachlor; N-butoxymethyl replaces N-methoxymethyl. |

| Named medicine | Conceptual route map / key bond construction |
|---|---|
| Aspirin | Salicylic acid O-acetylation → acetylsalicylic acid (balanced example below). |
| Paracetamol | p-Aminophenol N-acetylation → p-hydroxyacetanilide (balanced example below). |
| Ibuprofen | Isobutylbenzene → para-acylated arene → propionic-acid side-chain homologation/carbonylation → ibuprofen skeleton. |
| Chloramphenicol | p-Nitrobenzaldehyde + stereodefined 1,3-diol synthon → nitroaryl diol; add dichloroacetyl amide fragment. Stereochemistry is essential. |
| Sulfamethoxazole (HPU: Sulphanethoxazol) | p-Aminobenzenesulfonyl core + 3-amino-5-methylisoxazole-derived nitrogen fragment → sulfonamide; protect/deprotect the para amino group conceptually. |
| Sulphacetamide | p-Aminobenzenesulfonyl core + acetamide-derived N fragment → N-acetyl sulfonamide; preserve para-NH₂. |
| Trimethoprim | 2,4-Diaminopyrimidine fragment + trimethoxybenzyl fragment → C–C-linked diaminopyrimidine drug scaffold. |
| Acyclovir | Guanine N9 + acyclic hydroxyethoxymethyl side-chain fragment → acyclic guanosine analogue. |
| Phenobarbital | 2-Ethyl-2-phenylmalonate fragment + urea → barbiturate ring closure. |
| Diazepam | 2-Amino-5-chlorobenzophenone + glycine-derived fragment → seven-membered 1,4-benzodiazepin-2-one ring; add N-methyl substituent. |
| Glyceryl trinitrate | Formal structure disconnection only: glycerol + three nitrate-ester O–N linkages. Energetic product; preparation route intentionally omitted. |
| Dapsone | Two para-aminophenyl units joined through an oxidized sulfur (sulfone) bridge. |
| AZT (zidovudine) | Thymidine nucleoside → replace the 3′-OH-derived substituent with azide by a conceptual inversion/substitution step; azide chemistry is not operationalized here. |

- **Two balanced illustration reactions:**
  - Aspirin: \(o\text{-}HOC_6H_4CO_2H+(CH_3CO)_2O\xrightarrow{H^+}o\text{-}CH_3COOC_6H_4CO_2H+CH_3CO_2H\).
  - Paracetamol: \(p\text{-}H_2NC_6H_4OH+(CH_3CO)_2O\to p\text{-}CH_3CONHC_6H_4OH+CH_3CO_2H\).
  These show ester/amide-forming disconnections; no broader drug synthesis protocol is implied.
- HPU groups the sulphonamides under “antibacterial and antifungal agents,” but does not name a separate antifungal molecule here.
  - The examples above explain the listed antifolate antibacterials.
- The structures and actions are study cues, not medical advice.
- Official-label sources for the [acyclovir](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cd6e902d-5753-49ec-bec8-b27176ed978e) and [zidovudine](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4ccc8192-fc3a-4671-a7ce-5565a7b5aaef) activation / chain-termination summaries.

### Fermentation and listed products

- **Aerobic fermentation:** oxygen supports respiration, growth, many product pathways.
- **Anaerobic fermentation:** oxygen absent/limited; NADH → NAD⁺ as reduced products form.
  - Process depends on organism/product; some vitamin fermentations vary oxygen by stage.
- **Representative net equations:**
  - Yeast ethanol fermentation (anaerobic): \(\mathrm{C_6H_{12}O_6\rightarrow2C_2H_5OH+2CO_2}\).
  - Citric-acid production (idealized aerobic): \(\mathrm{C_6H_{12}O_6+\tfrac32O_2\rightarrow C_6H_8O_7+2H_2O}\).
- Citric-acid equation: overall balance, not single step.

  ```mermaid
  flowchart LR
    seed[Selected strain and seed culture] --> medium[Sterile medium and feed]
    medium --> reactor[Aerobic or anaerobic bioreactor]
    reactor --> monitor[Monitor growth product pH and oxygen as needed]
    monitor --> harvest[Harvest broth]
    harvest --> clarify[Separate cells and solids]
    clarify --> recover[Recover and purify product]
    recover --> finish[Formulate and quality-check]
  ```

| HPU product | Representative production cue | Use/product class |
|---|---|---|
| Ethyl alcohol | *Saccharomyces* yeast, anaerobic sugar fermentation | Solvent/fuel; equation above. |
| Citric acid | *Aspergillus niger*, aerobic sugar fermentation | Food/pharmaceutical acid; idealized equation above. |
| Penicillin | *Penicillium* species, aerobic secondary-metabolite fermentation | β-Lactam antibiotic. |
| Cephalosporin | *Acremonium chrysogenum* (formerly *Cephalosporium*), aerobic fermentation | β-Lactam antibiotic. |
| Chloromycetin (chloramphenicol) | Historical microbial production by *Streptomyces venezuelae*; modern supply is commonly chemical synthesis | Antibiotic; same molecule as chloramphenicol above. |
| Streptomycin | *Streptomyces griseus*, aerobic fermentation | Aminoglycoside antibiotic. |
| Lysine; glutamic acid | Coryneform bacteria, commonly *Corynebacterium glutamicum*, aerobic fermentation | Amino-acid products for nutrition/food and industrial use. |
| Vitamin B₂ (riboflavin) | Microbial aerobic fermentation (e.g., *Ashbya*/*Bacillus* strains) | Vitamin product. |
| Vitamin B₁₂ (cobalamin) | Microbial fermentation (e.g., *Propionibacterium* or *Pseudomonas*); oxygen regime is strain/process-specific and can be staged | Vitamin product. |
| Vitamin C (ascorbic acid) | Multi-stage fermentation/bioconversion of carbohydrate feedstocks to a 2-keto-L-gulonic-acid intermediate, followed by finishing | Vitamin product; not a single-step fermentation. |

- Product-dependent recovery: clarify broth → extract/concentrate → purify/crystallize → formulate → identity/purity check.
- Control contamination, oxygen/heat transfer and waste; table is not a scale-up protocol.

## Optional HPU B.Sc. CHEM204 SEC extension [historical 2018–19 comparator]

- The official [HPU CBCS syllabus](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf) lists **Fuel Chemistry & Chemistry of Cosmetics & Perfumes (CHEM204 SEC)** on pp. 28–30.
- Topics: fuels, coal, petroleum/petrochemicals, lubricants, consumer products, essential oils.
- Exam-revision map; full course/practicals not included.

### Fuel, coal and petroleum

- **Energy / fuel:**
  - Primary sources: coal, crude oil, natural gas, sunlight, wind and biomass.
  - Secondary carriers: electricity, hydrogen, refined fuels.
  - Fuel classification: solid/liquid/gas; renewable/non-renewable.
  - Combustion is exothermic:
  \[
  \mathrm{C_xH_y+(x+y/4)O_2\rightarrow xCO_2+(y/2)H_2O},\qquad \Delta H_{comb}<0.
  \]
- **Calorific values:** gross/higher value includes product-water condensation heat; net/lower excludes it.
  - Let \(H\) and \(M\) be hydrogen and moisture mass fractions: \(\mathrm{NCV\approx GCV-(9H+M)L_v}\).
  - Example: \(H=0.06\), \(M=0.02\), \(\mathrm{GCV}=30\,MJ\,kg^{-1}\), \(L_v=2.44\,MJ\,kg^{-1}\) → \(\mathrm{NCV\approx30-(0.56)(2.44)=28.6\,MJ\,kg^{-1}}\).
  - Use stated heat-of-vaporization convention.
- **Coal:**
  - **Coalification:** peat → lignite → bituminous coal → anthracite.
  - Composition: moisture, volatile matter, ash, fixed carbon.
  - Carbonization without air → coke, coal gas, coal tar, aqueous/ammoniacal products.
  - Coal: heat/power/industry; coke: metallurgical reductant.
  - Blast-furnace coke: high fixed C, low ash/S, strong porous structure.
- **Coal-gas products:**
  - Coal / coke-oven gas: H₂ / CH₄ / CO-rich (composition varies); heating fuel.
  - Producer gas: mainly CO diluted with N₂ from air-blown gasification; furnace fuel.
  - Water gas: mainly CO + H₂ from steam over hot carbon; fuel / syngas.
  - Simplified reactions:
  \[
  \mathrm{2C+O_2\rightarrow2CO}\;(producer\ gas),\qquad
  \mathrm{C+H_2O(g)\rightarrow CO+H_2}\;(water\ gas).
  \]
- CO is highly toxic.
- **Coal tar:** distillation → light/middle/heavy oils and pitch.
  - Products include aromatic and phenolic feedstocks (benzene, naphthalene, phenol) and basic nitrogen compounds called “coal-tar bases” (e.g. pyridine and quinoline).
    - Chemical intermediates.
- **Further coal processing:**
  - Gasification → syngas; catalysis accelerates coal/char → fuel gas.
  - Hydrogasification: H₂, favours methane; products depend on conditions.
  - Liquefaction: coal → liquid hydrocarbons.
  - Solvent refining: dissolve selected coal-derived material; separate mineral-/heteroatom-rich residue.
- **Crude oil:** mixture of alkanes, cycloalkanes and aromatics, plus sulfur-, nitrogen- and oxygen-containing compounds.
- Refining separates and converts these components:

- **Fractional distillation:** separates liquids by b.p. range (relative volatility).
  - Rising vapour meets descending liquid on trays/packing.
  - Repeated evaporation/condensation → lower-b.p. material enriched at top.
  - Higher-b.p. material exits lower side outlets/bottom.

  ```mermaid
  flowchart LR
    crude[Crude petroleum] --> desalt[Desalting]
    desalt --> column[Atmospheric fractionation]
    column --> fuelgas[Refinery fuel gas]
    column --> lpg[LPG]
    column --> naphtha[Naphtha]
    column --> kerosene[Kerosene and jet range]
    column --> gasoil[Diesel and gasoil]
    column --> residue[Residue]
    residue --> vacuum[Vacuum fractionation]
    vacuum --> lube[Lube-stock and wax feed]
    vacuum --> asphalt[Asphalt residue]
    vacuum --> vgo[Vacuum gasoil]
    vgo --> crack[Cracking or hydrocracking]
    gasoil --> crack
    crack --> blend[Gasoline range blendstocks]
    naphtha --> reform[Catalytic reforming]
    reform --> reformate[High-octane gasoline blendstock]
    reform --> aromatics[Toluene and xylenes]
    naphtha --> steam[Steam cracking]
    steam --> olefins[Ethylene propylene C4 and C5 streams]
    olefins --> va[Ethylene acetic acid and oxygen to vinyl acetate]
    olefins --> po[Propylene to propylene oxide]
    olefins --> rubber[Butadiene and isoprene to synthetic rubber]
  ```

| Stream/product | Main use or next step |
|---|---|
| Refinery fuel gas (mainly H₂/C₁–C₂) | Refinery/process fuel |
| LPG (mainly propane/butane) | Cooking/heating; petrochemical feed |
| Naphtha | Reforming/blending feed; steam-cracker feed |
| Gasoline | Motor fuel blended from refinery streams, including conversion products |
| Kerosene | Jet fuel/heating/lighting, subject to grade |
| Diesel/gasoil | Compression-ignition fuel; cracking feed |
| Vacuum residue | Asphalt/bitumen, heavy fuel, or conversion feed |

- **Conversion examples:**
  - Cracking: large → smaller hydrocarbons: \(\mathrm{C_{10}H_{22}\rightarrow C_8H_{18}+C_2H_4}\).
  - Thermal cracking: heat; catalytic cracking: gasoline-range/olefin products under less severe conditions.
  - Reforming rearranges and removes hydrogen from naphthenes and paraffins to raise gasoline octane: \(\mathrm{n\!\text{-}C_6H_{14}\rightarrow C_6H_6+4H_2}\) (idealized ring formation and dehydrogenation).
  - Reforming ≠ cracking.
- **Petrochemical and product map:**
  - Ethylene → vinyl acetate (with acetic acid / O₂) and polyethylene.
  - Propylene → propylene oxide and polypropylene. Propylene oxide: oxidation/epoxidation, process-dependent.
  - Butadiene / isoprene → synthetic rubbers; toluene → solvent / chemical feed.
  - p-Xylene → terephthalic acid → PET; o-xylene → phthalic anhydride.
  - Balanced vinyl-acetate net equation: \(\mathrm{C_2H_4+CH_3COOH+\tfrac12O_2\rightarrow CH_3COOCH{=}CH_2+H_2O}\); commercial routes/catalysts vary.
- **Other fuels:**
  - LPG = liquefied propane / butane; CNG = compressed methane-rich gas; LNG = methane-rich gas liquefied for storage / transport.
  - Biogas: mainly CH₄/CO₂. Biomass/waste: digestion, fermentation, gasification or liquid-fuel conversion.
  - Fischer–Tropsch paraffin from syngas: \(\mathrm{nCO+(2n+1)H_2\rightarrow C_nH_{2n+2}+nH_2O}\).
  - Cleaner fuels may reduce S compounds/soot; fossil combustion still emits CO₂.

### Lubricants

- **Lubricant types:** mineral / synthetic oils; vegetable oils; semisolids (greases); solids (e.g. graphite, MoS₂).
  - Lubricants ↓ friction/wear; also heat removal, sealing, corrosion control.
  - HPU lists “conducting/non-conducting” oils but does not define the difference. Use the course examples. Many mineral oils are electrical insulators.
- **Key properties / tests:**
  - Viscosity: flow resistance; measure kinematic viscosity at 40 and 100 °C.
  - For viscosity index `VI ≤ 100`: \(\mathrm{VI=100(L-U)/(L-H)}\); `U` = sample 40 °C viscosity, `L/H` = reference oils with the same 100 °C viscosity at VI 0 / 100.
  - VI > 100: standard high-VI method.
  - Cloud point: first visible wax cloud during controlled cooling.
  - Pour point: lowest test T with oil flow (tilt jar at prescribed intervals).
  - HPU PDF prints “pore point”; this is treated as standard **pour point**. Report method / units with measurements.

### Cosmetics, perfumes and essential oils

- Shampoo
  - **Formulation / use:** Surfactants form micelles → lift sebum and dirt.
    - Conditioners, viscosity/pH control, preservatives → performance/stability.
- Cold, vanishing, shaving creams
  - **Formulation / use:** Soften/protect skin or lubricate shaving; form foam.
    - Cold cream: usually water-in-oil; vanishing cream: usually oil-in-water.
    - Shaving cream: foam-forming surfactant.
    - Emulsifier stabilizes oil/water mixture.
- Hair dye
  - **Formulation / use:** Hair dye: colour.
    - Oxidative dyes: aromatic precursors/couplers + peroxide, often alkaline → larger coloured molecules in hair.
    - Direct dyes deposit preformed colour.
    - These products can cause skin sensitization (an allergic response); follow label directions and patch-test advice.
- Hairspray
  - **Formulation / use:** Polymer film-former (e.g. PVP/copolymer) holds hair after solvent evaporation. Aerosol/ethanol products flammable.
- Suntan lotion
  - **Formulation / use:** Organic UV filters absorb UV; ZnO/TiO₂ reduce exposure as mineral filters.
    - Choose labelled broad-spectrum UVA/UVB protection.
    - SPF alone does not describe all UV protection.
- Face/talcum powder
  - **Formulation / use:** Reduces shine/friction; absorbs moisture/oil.
    - Talc/starch/mineral fillers + pigments/flow agents → spread and coverage.
    - Avoid breathing loose powder.
- Lipstick; nail enamel
  - **Formulation / use:** Lipstick: lip colour/protection.
    - Waxes/oils, emollients, pigments.
    - Nail enamel: film-former (often nitrocellulose), solvent, plasticizer/resin, pigments → decoration/protection.
    - Solvent vapours may ignite.
- Antiperspirant
  - **Formulation / use:** Aluminium salts ↓ sweat reaching skin; deodorants mask odour or limit odour-causing microbes.
- Perfume/artificial flavor
  - **Formulation / use:** Perfume: scent; artificial flavours: food aroma/taste.
    - Volatile odour/flavour molecules in carrier; ethanol/water and fixatives tune evaporation/persistence.
    - Example flavor ester: ethyl butanoate, \(\mathrm{CH_3CH_2CH_2COOCH_2CH_3}\).

- **Representative preparation principles (formulation maps, not recipes):**
  - **Shampoo:** water-based surfactant → conditioners/viscosity components → pH adjustment/preservatives; micelles trap oil/dirt.
  - **Creams:** oil + water + emulsifier.
    - Vanishing cream is usually oil-in-water (O/W); cold cream is usually water-in-oil (W/O).
    - Shaving cream: foam-forming surfactant.
    - Emulsifier keeps droplets mixed.
  - **Hairspray:** film-forming polymer in volatile compatible carrier → carrier evaporates, thin polymer film remains.
    - Aerosol/solvent products can be flammable.
  - **Perfume:** odorants/essential oils + carrier; fixatives slow volatile-note loss. Balance top/middle/base notes.

- **Perfume structure:**
  - Top notes evaporate first; middle notes form main scent; less-volatile base notes/fixatives last longer.
  - Natural essential oils: variable mixtures, often obtained by steam distillation/expression (pressing).
  - Fragrances: isolated natural molecules or synthetic odorants.
- **Named syllabus examples / uses:**
  - Eugenol: clove; geraniol / 2-phenylethanol: rose / floral.
  - Eucalyptus oil (often 1,8-cineole-rich): fresh; sandalwood oil (santalol-rich): woody base.
  - Jasmone: jasmine; civetone / muscone: macrocyclic musk (synthetic versions are also used).
  - Fragrance materials; natural essential oils are mixtures, not necessarily single compounds.
- **Quality and safety checks:**
  - Check identity and purity, pH where relevant, viscosity, emulsion separation, colour or odour change, light/oxygen stability, microbial preservation, packaging compatibility and batch consistency.
  - Fragrance allergens and oxidation products can irritate skin or cause sensitization.
  - Follow product-specific precautions for hair-dye oxidants, flammable aerosols/solvents and loose powders.
  - Follow labels and applicable standards. Safety depends on concentration and exposure.

## 10. M.Sc. stereochemistry and conformations [HPU core extension]

| Chirality type | Structural source | Example/cue |
|---|---|---|
| Planar | Substituents have non-superposable arrangement relative to a constrained plane | [2.2]Paracyclophanes/ansa compounds; assign planar descriptor using adopted CIP/plane convention. |
| Helical | Twisted fused/conjugated framework | Helicenes: \(P\) right-handed, \(M\) left-handed. |
| Heteroatom | S/P/N stereogenicity with configurational persistence | Sulfoxides/phosphines; ordinary pyramidal tertiary amines invert rapidly unless constrained/quaternized. |

- Lone pair alone does not ensure isolable heteroatom chirality.
  - Inversion barrier/configurational persistence matter.
  - Axial chirality (in the main notes) is a separate type.
- **Prochiral centre:** achiral atom becomes stereogenic when one of two identical groups changes.
  - Temporarily replace each group, assign R/S → pro-R/pro-S.
- **Prochiral face:** one face of trigonal atom.
  - Priorities 1→2→3 clockwise → Re; counterclockwise → Si.
  - Reaction at opposite faces can form enantiomers.
- Enantiotopic replacement → enantiomers; diastereotopic replacement → diastereomers, often different NMR shifts even in achiral solvent.
- **Asymmetric induction:** chiral environment → diastereomeric transition states with different energies → unequal product amounts.
- \(ee=|n_R-n_S|/(n_R+n_S)\times100\%\). A 90:10 ratio is 80% ee.
- \(\mathrm{ee}_{fractional}=\tanh(\Delta\Delta G^\ddagger/2RT)\); use \(ee/100\) in this equation.
- **Strategies:**
  - Resolution or chiral-pool starting materials.
  - Chiral auxiliary: attach → control reaction → remove.
  - Chiral reagent or asymmetric catalyst.
- **Asymmetric-synthesis example — Sharpless epoxidation:** allylic alcohol + \(Ti(OiPr)_4\), tert-butyl hydroperoxide and chiral tartrate → enantioenriched epoxide.
  - Ligand enantiomer controls reacting alkene face.
  - Check substrate orientation against mnemonic/conditions.

### Ring-conformation decision

- Cyclohexane chair flip: axial ⇌ equatorial; up/down retained.
- Bulky groups favour equatorial positions: fewer 1,3-diaxial contacts.
  - Rough order: \(t\)-Bu \(>i\)-Pr \(>Ph\approx CH_3\).
  - Exact A-values: use assigned table.
- Cis/trans ≠ axial/equatorial: trans-1,2 and cis-1,3 may each be diequatorial.
- Cis-decalin more flexible; trans-decalin more rigid. Check ring junction; cis does not imply diaxial.

~~~text
Chair check: ring flip changes axial <-> equatorial; up/down is conserved.
Draw both chairs -> mark cis/trans up/down -> label axial/equatorial -> compare strain.
~~~

![Re and Si face assignment at a prochiral trigonal centre](images/org_prochiral_faces.svg)

## 11. Mechanism evidence and Taft correlations [HPU M.Sc. core extension]

| Evidence | Supports | Limitation |
|---|---|---|
| Rate law/order | Species participating before/during rate-limiting step | Does not prove full mechanism. |
| Solvent effect | Charge development, ion pairing, polarity cues | Specific solvation/ionic strength also affect result. |
| Isotope effect | Primary \(k_H/k_D\) effect supports C–H cleavage near rate-limiting step | Secondary effects may reflect hybridization; not proof alone. |
| Stereochemistry | Concerted/stepwise, geometry, inversion/retention cues | Ion pairs may preserve stereochemistry; racemization may be incomplete. |
| Rearrangement/trapping | Intermediate location/lifetime cues | No rearrangement does not rule out short-lived intermediate. |
| Product/regioselectivity | Relative pathway energies/intermediate stability cues | Reversibility/work-up may change products. |

- **Hammett:** \(\log_{10}(k_X/k_H)=\rho\sigma_X\) (or use \(K\)). \(\sigma\) measures the substituent's electronic effect; \(\rho\) measures how strongly the reaction responds to it.
  - \(\rho>0\): EWG accelerates, often when negative charge develops/stabilizes.
  - \(\rho<0\): EDG accelerates, often when positive charge develops/stabilizes.
  - Check actual charge/resonance path before assigning sign; standard constants may fail with direct conjugation/sterics.
- **Taft (aliphatic):** \(\log_{10}(k/k_0)=\rho^*\sigma^*+\delta E_s\). \(\sigma^*\): polar/inductive effect; \(E_s\): steric effect.
  - The relation separates effects that Hammett's aromatic relation does not.

## 12. Aliphatic electrophilic substitution [HPU M.Sc. core extension]

- Electrophile replaces weakly held group, often metal, at saturated C.
- \(S_E\) pathways often involve polar C–M bonds.

| Path | Schematic | Rate/stereochemical cue |
|---|---|---|
| \(S_E1\) | \(R-M\to R^-+M^+\) slow ionization; \(R^-+E^+\to R-E\) | First order if ionization limits; stabilized carbanion supports path; stereochemical memory may be lost. |
| \(S_E2\) front | \(R-M+E-X\to[R\cdots E\cdots M\cdots X]^\ddagger\to R-E+M-X\) | Concerted front-side path; often retention. |
| \(S_E2\) back | Electrophile approaches opposite the leaving group as C–M breaks | Concerted inversion at a stereogenic carbon. |
| \(S_Ei\) | Associated reagent delivers E internally as C–M cleaves | Bimolecular internal/cyclic delivery; often retention. |

- \(E^+\) is the electrophile. M is the electrofuge (the group that leaves with the electron pair) in a polar C–M bond.
  - Mechanism depends on substrate, counterion, solvent, reagent; no universal diagram.
- **Stork enamine alkylation:** ketone → enamine → electrophile capture at carbon → iminium salt → acid hydrolysis regenerates α-alkylated ketone.
  - Primary/activated electrophiles preferred; tertiary halides often eliminate.
  - Unsymmetrical ketones → possible regioisomeric enamines.
- Acid/base-catalysed C=C migration: protonation/deprotonation; track proton transfers.

## 13. Elimination mechanisms [HPU M.Sc. core extension]

- E1
  - **Sequence:** LG leaves → carbocation; base removes β-H
  - **Conditions / selectivity:** \(v=k[RX]\); rearrangement possible; weak base/polar protic; often Zaitsev.
- E2
  - **Sequence:** Base removes β-H as C–X breaks/C=C forms, one step
  - **Conditions / selectivity:** \(v=k[RX][B^-]\); anti-periplanar preferred; strong base; no carbocation rearrangement.
- E1cB
  - **Sequence:** Base removes acidic α-H → stabilized carbanion → LG departure
  - **Conditions / selectivity:** Base-first; poor LG plus conjugation/EWG stabilization.
- E2C
  - **Sequence:** E2-like limit: strong nucleophile/weak base interacts with C as C–H breaks and \(\pi\) bond forms
  - **Conditions / selectivity:** Bimolecular.
    - Anti/product trends are reported for selected substrates, but the mechanism is debated. A separate free carbocation is not required.
    - Do not call ordinary bulky-base E2 “E2C.”
- Pyrolytic/Ei
  - **Sequence:** Intramolecular cyclic TS; no external strong base
  - **Conditions / selectivity:** Often syn/cis elimination; examples include Cope and ester pyrolysis (Chugaev-type).

- **E2 anti geometry:** the C–H and C–X bonds point in opposite directions and line up so their orbitals can overlap.
  - Cyclohexane: H/LG usually trans-diaxial; ring flip changes β-H availability.
- **Eclipsing effect:** anti-periplanar E2: staggered C–C conformation.
  - Syn-periplanar: eclipsed, usually higher torsional energy.
  - Cyclic constraints may decide alignment; pyrolysis may use cyclic, often syn, TS.
- **Zaitsev:** more substituted alkene often major with accessible sites/small base.
- **Hofmann:** less substituted alkene may dominate with bulky base/quaternary ammonium elimination.
  - Geometry/sterics may override either rule.
- **Cis / syn elimination:** H and LG depart same side when substrate/TS geometry requires (common in pyrolysis).
  - This names the pathway; a “cis product” alone does not prove syn elimination.

~~~text
E2 anti: H(beta)-C(beta)-C(alpha)-X aligned on opposite faces.
B- -> H; C-H electrons form C=C; C-X electrons leave simultaneously.
One concerted transition state; no carbocation rearrangement.
~~~

![Anti-periplanar E2 geometry and the cyclohexane trans-diaxial rule](images/org_e2_antiperiplanar.svg)

### Named elimination routes

- **Hofmann:** exhaustive methylation → quaternary ammonium hydroxide → heat → often least-substituted alkene (steric access/orientation).
- **Shapiro reaction:**
  1. Ketone → tosylhydrazone; strong base → dianion.
  2. N₂ loss → alkenyllithium.
  3. Proton/electrophile quench → alkene/substituted alkene.
  - Regioselectivity: substrate/conditions.
- **Oxime / nitrile wording:**
  - Acyclic aldoxime dehydration gives nitrile: \(RCH=NOH\to RCN+H_2O\).
  - Ketoximes more commonly → Beckmann rearrangement → amides/lactams.
  - HPU CHEM 202 Unit IV says “Conversion of Ketoxime to nitriles” but gives no substrate or conditions ([official syllabus, PDF p. 14](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf#page=14)).
  - **Second-type Beckmann fragmentation:** selected ketoximes → nitrile when C–C cleavage favourable (e.g. camphor-oxime systems); not a general dehydration rule.
  - If structure / reagents are absent, flag the ambiguity; do not treat \(R_2C=NOH\to RCN\) as universal. [Nagata & Takeda, 1952](https://doi.org/10.1248/yakushi1947.72.12_1566)
- **E2C uncertainty:** the syllabus uses this label, but chemists have debated its detailed transition-state description.
  - Exam: state course convention, bimolecular nature, substrate/LG/base effects and observed anti/product trend.
  - Do not invent an isolable intermediate. Links below give the original JACS study and later physical-organic analyses.

## 14. M.Sc. elective reagents, advanced NMR and photochemistry

### 14.1 Optional organic-synthesis reagents [M.Sc. DSE]

- Gilman \(R_2CuLi\)
  - **Representative use:** 1,4-conjugate addition to enones; coupling with primary \(R'X\); acyl chloride → ketone
  - **Selectivity / limitation:** Softer/less reactive than Grignard.
    - Coupling favours primary, allylic or benzylic \(R'X\).
    - Tertiary \(R'X\) often eliminates.
    - Results depend on organocuprate mixture/conditions.
- TMSI
  - **Representative use:** Ether/ester cleavage/dealkylation; iodide attacks alkyl → silylated oxygen product
  - **Selectivity / limitation:** Water-sensitive; site depends on substrate. Protect acid-/iodide-sensitive groups.
- \(SeO_2\)
  - **Representative use:** Allylic oxidation (Riley) and some alpha-oxidations of carbonyl compounds
  - **Selectivity / limitation:** Requires allylic H; site depends on substitution/conditions. Overoxidation and selenium waste possible.
- \(Bu_3SnH\) + radical initiator
  - **Representative use:** Radical dehalogenation; radical-chain reductions/cyclizations
  - **Selectivity / limitation:** Weak C–H donor.
    - May reduce other radical-reactive groups.
    - Organotin toxic, difficult to remove; use alternatives where possible, manage waste.

- Elective extensions; target-syllabus reagents in core notes.
- Learn each reagent transformation, radical/ionic pathway and affected groups.

### 14.2 Advanced NMR additions [M.Sc.]

| Method | What it reveals | Interpretation |
|---|---|---|
| \(^{13}C\) NMR | Carbon environments; decoupled spectra usually one signal per distinct C | Symmetry reduces signals; carbonyl far downfield; DEPT/APT distinguishes CH, CH₂, CH₃, quaternary C. |
| NOE / NOESY | Through-space dipolar cross-relaxation; not through-bond | Cross-peak supports proximity; depends on motion, field, mixing time. Missing cross-peak does not prove separation. |
| Double resonance / INDOR | Irradiate one line while observing another | Shows/removes coupling; terms/instrument designs vary. |
| Spin tickling | Weak irradiation changes transitions in a coupled multiplet | Assigns strongly coupled/second-order spin systems; not ordinary broadband decoupling. |
| Lanthanide shift reagent | Binds reversibly to a Lewis-basic site and creates paramagnetic shifts | Site-dependent shifts aid assignment; binding geometry/concentration affect size. |
| Contact shift | Spin density transmitted through bonds in paramagnetic complexes | Paramagnetic shifts: contact + pseudocontact; geometry, temperature, exchange matter. |
| 2D NMR | Frequency correlations on two axes | COSY/TOCSY: through-bond H–H; HSQC: one-bond H–C; HMBC: long-range H–C; NOESY/ROESY: through-space. |
| 3D NMR | Third frequency/correlation axis separates overlapping cross-peaks | Often labelled proteins: H–N–H/H–N–C correlation series combine 2D maps to separate overlaps; isotope labels/pulse sequence matter. |

~~~text
Through-bond: COSY/TOCSY H-H; HSQC direct H-C; HMBC long-range H-C.
Through-space: NOESY/ROESY nearby nuclei, even when not bonded.
~~~

![NMR methods grouped by through-bond and through-space correlations](images/org_nmr_correlations.svg)

### 14.3 Photochemistry [M.Sc. core]

- Grotthuss–Draper: only absorbed light can start photochemical reaction.
- Stark–Einstein: one absorbed photon activates one molecule in primary photochemical event.
- \(E=h\nu=hc/\lambda\); molar photon energy \(=N_Ahc/\lambda\). Shorter wavelength → higher energy.
- Quantum yield \(\Phi=(\text{molecules reacted/events})/(\text{photons absorbed})\).
  - May exceed 1 in chain reactions; below 1 with deactivation/side reactions.

~~~text
S0 --absorption--> S1/Sn --internal conversion--> S1(v=0)
                         |                            |-- fluorescence --> S0
                         |                            |-- photochemistry
                         +-- intersystem crossing --> T1 --phosphorescence --> S0
                                                     +-- nonradiative/quenching
~~~

![Jablonski diagram of singlet and triplet photophysical pathways](images/org_jablonski.svg)

- **Kasha rule:** after rapid relaxation, emission usually from lowest excited state of given multiplicity; exceptions exist.
- **Sensitization:** sensitizer absorbs light → energy/electron transfer. **Quenching:** excited-state deactivation by collision/complex formation.
- **Dynamic Stern–Volmer relation:** \(I_0/I=\tau_0/\tau=1+K_{SV}[Q]\) for simple diffusion-controlled quenching.
  - Static quenching may lower intensity without same lifetime change.
- A **photostationary state** is steady state set by reaction rates, not thermal equilibrium; composition depends on wavelength, absorption, quantum yields.
- **Excimer:** excited + identical ground-state molecule. **Exciplex:** excited + different ground-state molecule.
- E-type delayed fluorescence: reverse intersystem crossing (triplet → singlet); P-type: triplet–triplet annihilation.
- **Chemiluminescence:** light emission from excited species formed in chemical reaction.
- **Representative photoreactions:**
  - trans-Stilbene ↔ cis-stilbene photoisomerization.
  - Excited alkenes may undergo photochemical \([2+2]\); thermal selection rules differ.
  - Carbonyl \(n\to\pi^*\) excitation → possible Norrish-I α-cleavage (radicals) or Norrish-II γ-H abstraction/fragmentation if geometry permits.

## 15. HPBOSE XII practical organic preparations [optional practical enrichment]

**Safety:** supervised school-lab preparations, not production procedures.

- Use microscale quantities, goggles and gloves.
- Use a hood for volatile / corrosive reagents; keep open flames away from organic compounds.
- Use teacher-approved neutralization and waste handling.

- Acetanilide
  - **Reaction / reagents:** \(C_6H_5NH_2+(CH_3CO)_2O\to C_6H_5NHCOCH_3+CH_3CO_2H\); acetic anhydride, controlled warming
  - **Work-up / checks:** Pour into water → destroy excess anhydride, precipitate product.
    - Cool → filter → wash.
    - Recrystallize from minimum hot water.
    - Aniline is toxic; anhydride is corrosive.
    - Check dry mass/m.p.; incomplete acetylation lowers purity.
- Dibenzalacetone
  - **Reaction / reagents:** \(2PhCHO+CH_3COCH_3\to PhCH=CHCOCH=CHPh+2H_2O\); dilute NaOH in ethanol/water, controlled stirring
  - **Work-up / checks:** Base-catalysed Claisen–Schmidt → yellow solid.
    - Filter; wash near neutral.
    - Recrystallize from ethanol.
    - Control temperature/catalyst; excess base/time → possible side reactions.
- p-Nitroacetanilide
  - **Reaction / reagents:** Acetanilide \(+HNO_3\to\) o-/p-nitroacetanilide (p major) \(+H_2O\); cold \(HNO_3/H_2SO_4\)
  - **Work-up / checks:** Add the nitrating mixture slowly while cooling (0–10°C), then quench on ice and filter.
    - Ethanol recrystallization enriches para product.
    - Nitration is exothermic and corrosive: use a hood, follow supervised addition, and never scale up.
- Aniline yellow (p-aminoazobenzene)
  - **Reaction / reagents:** \(C_6H_5N_2^+Cl^-+C_6H_5NH_2\to p\text{-}H_2NC_6H_4N=NC_6H_5+H^+\); diazotize aniline \(NaNO_2/HCl\), 0–5°C, then couple with aniline
  - **Work-up / checks:** Keep cold during diazotization.
    - Mildly acidic controlled coupling limits diazoamino by-product.
    - Precipitate → wash → recrystallize as directed.
    - Aniline/diazonium reagents are toxic; do not dry diazonium salts.
- 2-Naphthol aniline dye
  - **Reaction / reagents:** \(C_6H_5N_2^+Cl^-+\beta\text{-naphthol}\to 1\text{-phenylazo-2-naphthol}+HCl\); diazotize aniline cold, couple in alkaline naphthol solution
  - **Work-up / checks:** Add diazonium slowly with stirring; pH controls naphthoxide coupling.
    - Filter coloured solid → wash → recrystallize if assigned.
    - Avoid skin contact; the dye stains.
- Iodoform
  - **Reaction / reagents:** Haloform: \(RCOCH_3+3I_2+4NaOH\to RCOONa+CHI_3+3NaI+3H_2O\); acetone is a model substrate
  - **Work-up / checks:** Add iodine/base gradually; warm gently.
    - Yellow \(CHI_3\) forms.
    - Cool → filter → wash → recrystallize in suitable solvent.
    - Ethanol first oxidizes to ethanal.
    - Iodine stains and irritates; base is caustic.
    - Use a hood and separate the waste.

### Practical yield and identity checklist

1. Weigh dry reactant → identify limiting reagent → theoretical product moles from balanced equation.
2. Record actual dry mass; \(\%\ yield=100(m_{actual}/m_{theoretical})\).
3. Purify by crystallization; do not report wet mass as yield.
4. Identity/purity: melting range and functional-group/TLC test where available.
5. **Common errors:**
   - Too much hot solvent (low yield); cooling too fast (small / impure crystals).
   - Insufficient washing → contamination; excess washing → product loss.
   - Incomplete reaction or wet product; uncorrected balance / filter tare.

## 16. Coverage and PYQ trace

- **HPBOSE additions:**
  - Purification and analysis; hydrocarbon reactions, conformations and toxicity.
  - Haloalkane uses and environmental effects; glycogen and carbohydrate roles.
  - Organic spot tests and food tests; melting/boiling point and crystallization practice; listed organic preparations.
- **HPU B.Sc. course map:**
  - **CHEM101, pp. 18–19, aliphatic hydrocarbons:** Section 2 covers alkane formation by catalytic hydrogenation, Wurtz, Kolbe electrolysis, decarboxylation and Grignard protonolysis.
    - Alkene/alkyne preparations and named additions/oxidations link to the relevant chapters.
    - The syllabus labels “dehydration of alkenes” and “Birch reduction” are flagged as chemically imprecise.
  - **CHEM102, pp. 19–21, reaction list:** Section 5.4 covers named reactions and preparations for aromatic hydrocarbons, alkyl/aryl halides, alcohols, phenols, ethers and carbonyls.
    - Each item links to a core chapter. Short equations fill gaps.
  - **CHEM201:** Section 5 covers HVZ/Reformatsky reactions, acyl reactivity and amine routes/tests.
  - **CHEM301 DSE:** Section 6.2 gives reaction cues and recognizable structures/class patterns for seven dyes other than Congo Red.
    - It also gives a conceptual, safety-limited Congo Red route.
    - IARC lists benzidine and “dyes metabolized to benzidine” as Group 1. This is not an individual evaluation of Congo Red.
    - The 2025–29 Advisory Group recommended a future evaluation of Congo Red. A recommendation is not a classification.
    - Other PAH, heterocycle and spectroscopy topics are in the core notes or other sections.
  - Optional polymers and biomolecules are included.
    - The historical optional CHEM204 SEC topics on fuel/petrochemicals, lubricants, cosmetics/perfumes and essential oils have a short map above.
    - This is not the full course or its practicals.
- **HPU M.Sc. GE map:** CHEM204 Chemistry of Life Science (2022–23 syllabus, p. 16) has an organic-overlap section in §8.4.
  - It covers chitin, glycolysis/TCA/ATP, membranes, protein biosynthesis and DNA/RNA information flow.
  - This is optional GE content, not part of the M.Sc. Organic Chemistry core or HPRCA syllabus. Full cell biology is outside these notes.
- **Historical CHEM308 SEC4 map** (optional; §9 is a concise guide, not a full course/manual):
  - **Pesticides:** Section 9 gives an exam-level route map for each of the nine named products: DDT, Gammexene, malathion, parathion, carbofuran, carbaryl, chloranil, alachlor and butachlor.
  - **Medicines:** Section 9 gives conceptual routes or safety-limited bond disconnections for:
    - Aspirin, paracetamol, ibuprofen, chloramphenicol, Sulphanethoxazol / sulfamethoxazole and sulphacetamide.
    - Trimethoprim, acyclovir, phenobarbital, diazepam, glyceryl trinitrate, dapsone and AZT / zidovudine.
- **Fermentation:** Section 9 gives an aerobic/anaerobic overview and covers ethanol, citric acid, penicillin, cephalosporin, chloromycetin, streptomycin, lysine, glutamic acid, and vitamins B₂/B₁₂/C.
  - Technical pesticide manufacturing, full active pharmaceutical ingredient (API) syntheses and industrial fermentation conditions are outside this short supplement.
- **HPU M.Sc.
  - Organic Chemistry core additions:** extended stereochemistry/prochirality/conformations; mechanism evidence and Hammett–Taft; \(S_E\); elimination; elective reagents; advanced NMR; photochemistry.
  - The separate CHEM204 Life Science GE bridge (§8.4) is not an organic-chemistry core requirement.
- Study the 15 core chapters first for HPRCA. A course extension is not automatically an exam requirement.
- This supplement fills selected gaps. It does not cover every HPBOSE practical, optional B.Sc. SEC/DSE course, or HPU M.Sc. reaction/spectroscopy topic.
- Use the linked syllabi and course texts when preparing for the full courses.
- The available [Teacher Chemistry 26018 question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md) is for a **different post code**.
  - Its answer key is not validated.
- Use this index only for practice-style questions:
  - Q5 oxime geometry (core Ch. 5); Q11 amide resonance (§5.1 and core Ch. 1); Q16 salicylaldehyde/coumarin sequence (core Ch. 10); Q18 heterocycle numbering (core Ch. 15).
  - Q23 qualitative tests (§4); Q25 ester hydrolysis (core Ch. 3/10); Q27 alcohol oxidation (core Ch. 2); Q28 quinoline substitution (core Ch. 15).
  - Q33 pericyclic selection (core Ch. 12); Q36 ozonolysis (§2.3); Q70 Simmons–Smith stereochemistry (§2.3).
- Do not use those questions to estimate topic frequency for the target post. Add actual target-post PYQs when available.

### Source limits and unresolved wording

- The HPBOSE source PDFs found are titled 2025–26. Practical coverage may differ by course or year.
- The HPU B.Sc. comparison uses the historical 2018–19 CBCS syllabus. The crosswalk audit did not locate the full current NEP Chemistry syllabus.
- Section 9 maps the historical CHEM308 named list with structures, actions and conceptual bond disconnections.
- This is not a pesticide-manufacturing or pharmaceutical-synthesis manual. It omits scale-up conditions and process specifications.
- Dye routes in §6.2 are short exam maps, not manufacturing procedures. The Congo Red route is conceptual and safety-limited.
- IARC Volume 99 classifies benzidine and “dyes metabolized to benzidine” as Group 1.
- The 2025–29 Advisory Group report says Congo Red had not been evaluated. It notes that Congo Red can be metabolized to benzidine and recommends a future evaluation.
- A recommendation is not a Congo Red classification.
- The HPU M.Sc. syllabus found here is effective from 2022–23. DSE reagent topics are optional and depend on specialization.
- Teacher Chemistry 26018 is for a different post code. Its extracted answer key is unvalidated, so use its questions only as practice prompts.
- The M.Sc. syllabus phrase “ketoxime to nitriles” does not state a substrate or conditions.
  - Dehydration of ordinary aldoximes gives nitriles. Ketoximes usually undergo Beckmann rearrangement.
  - If an examiner expects a special ketoxime route, follow a course-specific source.

## Sources and cross-links

- Supplied [HPRCA Chemistry syllabus](../../syllabus.pdf); [organic chapter index](../organic/README.md); [organic outline coverage map](../../organic_outline/SYLLABUS_COVERAGE.md).
- The [Curriculum crosswalk](../CURRICULUM_CROSSWALK.md) lists the source gaps and scope labels used for this supplement.
- [HPBOSE Class XI Chemistry 2025–26](https://www.hpbose.org/Admin/Upload/Sylla.Chem.11.04.08.2025.pdf); [Class XII Chemistry 2025–26](https://www.hpbose.org/Admin/Upload/Sylla.Chem.12.04.08.2025.pdf).
- [HPU B.Sc. Chemistry CBCS 2018–19](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf) (historical comparison; DSE/SEC options do not apply to every student).
- [HPU M.Sc. Chemistry CBCS 2022–23 onward](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf).
- [Nagata & Takeda, “Some Considerations on the Second Type Beckmann Rearrangement,” *Yakugaku Zasshi* 72 (1952), 1566–1570](https://doi.org/10.1248/yakushi1947.72.12_1566): reports nitrile formation from selected ketoximes by substrate-dependent fragmentation. It does not support a general ketoxime-to-nitrile reaction.
- e-PG Pathshala P05 M28, [arenium-ion mechanism, orientation and reactivity](../../raw_data/02_organic_chemistry/epgp/P05_Organic_II_Mech1/28_M-28._Arenium_ion_mechanism_in_electrophilic_aromatic_substitution,_orientation_and_reactivity,_energy_profile.pdf) (source crop shown in §2.5).
- [Original E2C mechanistic study, JACS](https://pubs.acs.org/doi/10.1021/ja00704a019); HPU lists E₂C, but chemists have proposed different mechanisms.
- [McLennan, E2C and E2H reactions of cyclohexyl tosylate, *J. Chem. Soc., Perkin Trans. 2* (1977)](https://doi.org/10.1039/P29770000293): studies the proposed carbon interaction. For that system, it argues for an electrostatic contribution rather than a strongly SN2-like one.
- [Local 26018 PYQ index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md): use for practice only. It does not show target-post weighting, and its answer key is not validated.
