# Organic Chemistry — Curriculum Gap Supplement

**Scope**

- The 15 main Organic Chemistry chapters remain the HPRCA core.
- This supplement fills selected gaps from HPBOSE foundations, historical HPU B.Sc. topics and HPU M.Sc. extensions. It does not replace those full curricula.
- Labels distinguish **[HPBOSE]**, **[B.Sc. core 2018–19]**, **[optional SEC/DSE]** and **[M.Sc. core]**.
- Optional or degree-only material is extra study unless the target syllabus or a PYQ requires it.

## 1. Organic analysis and purification [HPBOSE XI]

### 1.1 Select a separation method

- Recrystallization
  - **Principle / when to choose:** The desired solid dissolves much better in hot solvent than in cold solvent. Impurities either stay dissolved or do not dissolve.
  - **Practical cue:** Choose a solvent that does not react with the sample.
    - Use the least hot solvent needed.
    - Hot-filter, cool slowly, collect crystals, wash with cold solvent and dry.
- Sublimation
  - **Principle / when to choose:** A volatile solid forms vapour, then deposits again as a solid
  - **Practical cue:** Separates solids such as naphthalene or camphor from material that does not evaporate.
- Simple distillation
  - **Principle / when to choose:** The boiling points are far apart, or one component does not evaporate
  - **Practical cue:** Collect vapour from the liquid that boils more easily. Place the thermometer bulb in the vapour path.
- Fractional distillation
  - **Principle / when to choose:** The liquids have similar boiling points
  - **Practical cue:** The column repeats evaporation and condensation. Collect the separated liquids in narrow fractions.
- Steam distillation
  - **Principle / when to choose:** The compound is steam-volatile (it evaporates with steam), water-immiscible (does not mix with water) and heat-sensitive
  - **Practical cue:** The combined vapour pressures let the mixture boil below the compound's normal boiling point.
- Reduced-pressure distillation
  - **Principle / when to choose:** The liquid has a high boiling point or breaks down when heated
  - **Practical cue:** Lower pressure lowers the boiling temperature. Use suitable vacuum apparatus and prevent bumping.
- Solvent extraction
  - **Principle / when to choose:** A solute distributes between two liquids that do not mix
  - **Practical cue:** For \(K_D=C_{org}/C_{aq}\), several small-volume extractions usually recover more solute than one extraction using the same total solvent volume.
    - Vent the funnel.
- Chromatography
  - **Principle / when to choose:** Components stick to or dissolve in the stationary and mobile phases to different extents
  - **Practical cue:** \(R_f=d_{spot}/d_{front}\), measured from the same origin; \(0<R_f<1\). Compare values only under the same conditions.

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
  1. Dry the sample and grind it to a fine powder. Fill a sealed-end capillary to about 2–3 mm.
  2. Heat quickly to about \(10^\circ C\) below the expected \(T_m\), then heat slowly (about 1–2°C min⁻¹).
  3. Record when melting starts (onset) and when the sample is fully liquid (clear point). Report the range.
  4. A narrow range suggests a pure sample. Impurities usually lower and widen the range. A wet, tightly packed or rapidly heated sample can give a false range.
- **Boiling point (microscale capillary/Siwoloboff):**
  1. Add sample to a small tube. Place an inverted capillary in it, with the open end below the liquid.
  2. Heat the bath slowly. A steady stream of bubbles appears near the boiling point.
  3. Stop heating. As the sample cools, record the temperature when bubbling stops and liquid just enters the capillary.
  4. Correct for air pressure if needed. Leaks, superheating or fast heating can distort the result.
- **Crystallization workflow:**
  1. Dissolve in the minimum near-boiling solvent.
  2. Hot gravity-filter if insoluble dirt is present.
  3. Cool undisturbed to room temperature, then use an ice bath.
  4. Vacuum-filter; rinse with a little ice-cold solvent.
  5. Dry to constant mass.
- **Purity check:** compare the melting range with a reference. TLC may show extra components.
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
  - Test separate portions of the resulting solution, called the Lassaigne extract.
- **Nitrogen:** \(Na+C+N\rightarrow NaCN\); add fresh FeSO₄, boil, cool and acidify → Prussian-blue ferric ferrocyanide (positive).
- **Sulphur:** \(2Na+S\rightarrow Na_2S\); lead acetate → black \(PbS\), or sodium nitroprusside → violet complex.
- **N + S together:** NaSCN can form; \(Fe^{3+}\) gives a blood-red ferric thiocyanate colour.
- **Cl/Br/I:** acidify extract with dilute HNO₃, then add AgNO₃:

| Ion | Precipitate | NH₃ behaviour |
|---|---|---|
| \(Cl^-\) | white \(AgCl\) | dissolves in dilute NH₃ |
| \(Br^-\) | cream \(AgBr\) | dissolves in concentrated NH₃, not dilute |
| \(I^-\) | yellow \(AgI\) | insoluble in NH₃ |

- Acidification removes interfering \(CN^-/S^{2-}/SO_3^{2-}\) before the silver-halide test. When possible, confirm a colour test with a second observation.

### 1.4 Quantitative elemental analysis and formulas

- For combustion analysis of a sample with mass \(m\) g:
  - \(\%C=(12.01/44.01)(m_{CO_2}/m)\times100\).
  - \(\%H=(2.016/18.015)(m_{H_2O}/m)\times100\).
  - For a sample containing only C, H and O, \(\%O=100-\%C-\%H\). Do not use this oxygen-by-difference method if other elements may be present.
- **Worked example:** 0.600 g sample gives 0.880 g CO₂ and 0.360 g H₂O.
  - Carbon mass \(=0.880(12/44)=0.240\) g → 40.0%.
  - Hydrogen mass \(=0.360(2/18)=0.0400\) g → 6.67%.
  - Oxygen by difference = 53.33%. Mole ratio \((40/12):(6.67/1):(53.33/16)\approx1:2:1\); empirical formula \(CH_2O\).
- **Dumas N:** measure dry \(N_2\) and use \(PV=nRT\), \(m_N=28.014n_{N_2}\). Correct for water vapour and for nonstandard \(T,P\).
- **Kjeldahl nitrogen:** digest organic N to make \(NH_4^+\), release NH₃, absorb it in a known amount of acid, then back-titrate the extra acid.
  - For acid-equivalent volume \(V_{eq}\) mL, normality \(N\), sample mass \(m\) g: \(\%N=1.4007NV_{eq}/m\).
  - Not suitable for nitro, azo, diazo and some ring-N compounds unless a validated modification is used.
- **Carius S:** oxidize S to sulfate and precipitate \(BaSO_4\): \(\%S=(32.06/233.39)(m_{BaSO_4}/m)\times100\).
- **Carius halogen:** precipitate \(AgX\): \(\%X=(A_r(X)/M_r(AgX))\times(m_{AgX}/m)\times100\).
- **Formula workflow:**
  1. Convert masses or percentages to moles.
  2. Divide each value by the smallest; multiply if needed to get whole numbers.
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
    - One carboxylate type gives a symmetrical product. This route was missing from the earlier map.
  - **Alkane via Grignard protonolysis:** \(RMgX+H_2O\to RH+Mg(OH)X\); this route was also missing from the earlier map.
  - **Alkene stereochemistry:** \(RC\equiv CR'\xrightarrow{H_2/Lindlar}cis\text{-}RCH=CHR'\); \(RC\equiv CR'\xrightarrow{Na/NH_3(l)}trans\text{-}RCH=CHR'\).
    - HPU calls the second reaction “Birch reduction.”
    - “Dissolving-metal reduction” is the precise name for this alkyne reaction. “Birch reduction” usually means reduction of an aromatic ring.
  - **Syllabus wording note:** CHEM101 lists “dehydration of alkenes” as an alkene preparation. The standard route is **dehydration of alcohols**, which these notes use.

- **Nomenclature:** choose the longest chain that contains the greatest number of multiple bonds.
  - Give the first double or triple bond the lowest position number (locant). List substituents alphabetically.
  - If there is a tie, compare substituent locants and follow the enyne numbering rule.
- **Isomerism:**
  - Alkanes can have different carbon chains and different conformations.
  - Alkenes can differ in their carbon chain or the position of the double bond. They show E/Z isomerism only if each C of the C=C bond has two different groups.
  - The C≡C unit in an ordinary alkyne is linear, so it does not show E/Z isomerism.
- **Physical trends:** hydrocarbons are nonpolar, insoluble in water and soluble in nonpolar solvents.
  - Boiling point usually rises as size and surface area increase. It usually falls as branching increases.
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

- **Ethane conformations:** rotation about the C–C sigma bond gives staggered and eclipsed forms. The staggered form has the least torsional strain; the eclipsed form has the most.
- The rotation barrier is about 12 kJ mol⁻¹ (2.9 kcal mol⁻¹). This is the energy needed to rotate the bond, not to break it.

~~~text
Newman view: front H at 12, 4, 8 o'clock.
Staggered: rear H between front H -> energy minimum.
Eclipsed:  rear H behind front H        -> energy maximum.
Energy around one turn: staggered minima alternate with eclipsed maxima.
~~~

![Ethane staggered and eclipsed Newman projections with torsional-energy profile](images/org_ethane_conformations.svg)

- **Combustion:** complete combustion follows \(C_xH_y+(x+y/4)O_2\rightarrow xCO_2+(y/2)H_2O\).
  - Too little oxygen can produce CO or soot. CO is highly toxic because it binds haemoglobin.
- **Pyrolysis / cracking:**
  - Thermal cracking proceeds mainly by radical chains.
  - Catalytic cracking often uses carbocation pathways on acidic surfaces.
  - Both break long chains into smaller alkanes or alkenes.
  - Example balanced split: \(C_{10}H_{22}\rightarrow C_8H_{18}+C_2H_4\).
- **Free-radical halogenation** \(R-H+X_2\xrightarrow{h\nu/\Delta}R-X+HX\):

| Stage | Scheme | Point |
|---|---|---|
| Initiation | \(X_2\xrightarrow{h\nu}2X\cdot\) | Homolysis starts chain. |
| Propagation | \(X\cdot+R-H\rightarrow HX+R\cdot;\ R\cdot+X_2\rightarrow R-X+X\cdot\) | Radical regenerated. |
| Termination | \(X\cdot+X\cdot\rightarrow X_2;\ R\cdot+X\cdot\rightarrow RX;\ R\cdot+R\cdot\rightarrow R-R\) | Radicals removed. |

- Br· reacts more slowly and is more selective than Cl·.
  - Its rough order for H abstraction is \(3^\circ>2^\circ>1^\circ\).
  - Product amounts also depend on how many H atoms of each type are present.
- Excess halogen can produce polyhalogenated products.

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
  - Each alkene carbon has one H and one \(CH_3\) group.
  - Cleavage therefore gives ethanal on both sides, not acetone.
  - This is the product-counting idea in practice-style Q36.
- **Markovnikov/peroxide example:** without peroxide, \(CH_3CH=CH_2+HBr\to CH_3CHBrCH_3\). With \(ROOR,h\nu\), the major product is \(CH_3CH_2CH_2Br\).
  - The peroxide route follows a radical-chain mechanism. It works reliably with HBr only.
- **Peroxide-effect chain (terminal alkene):**
  - Initiation: \(ROOR\xrightarrow{h\nu}2RO\cdot\); then \(RO\cdot+HBr\to ROH+Br\cdot\).
  - Addition: \(Br\cdot+CH_2=CHR\to BrCH_2-\dot{C}HR\).
  - H abstraction: \(BrCH_2-\dot{C}HR+HBr\to BrCH_2CH_2R+Br\cdot\).
  - Br· adds to the terminal C and leaves the more stable internal radical. The next H-abstraction step regenerates Br·.

### 2.4 Alkynes

- A terminal alkyne, \(RC\equiv CH\), has \(pK_a\approx25\), compared with about 44 for an alkene and 50 for an alkane.
  - Its acetylide is more stable because the charged carbon has 50% s-character.
- \(RC\equiv CH+NaNH_2\rightarrow RC\equiv C^-Na^++NH_3\).
- Acetylides extend carbon chains by \(S_N2\) reactions with **primary** haloalkanes. Secondary and tertiary haloalkanes mainly eliminate.
- One equivalent \(H_2\)/Lindlar → cis-alkene; \(Na/NH_3(l)\) → trans-alkene; excess \(H_2\)/metal → alkane.
- \(HX\) (1 eq) → vinyl halide; excess → gem-dihalide (standard ionic addition to terminal alkyne is Markovnikov). \(X_2\) gives dihaloalkene (1 eq) or tetrahalide (excess).
- With \(H_2O,H_2SO_4,HgSO_4\), the enol changes into a ketone. A terminal alkyne usually gives a methyl ketone; acetylene gives acetaldehyde.
- Hydroboration–oxidation of a terminal alkyne gives an aldehyde after its enol changes into the carbonyl form (tautomerization).
- **CHEM101 alkyne oxidation / addition cues:**
  - One equivalent \(Br_2\): anti addition → trans-1,2-dibromoalkene; excess gives tetrahalide.
  - Cold, dilute alkaline \(KMnO_4\): \(\alpha\)-dicarbonyl in the mild-oxidation picture.
  - \(O_3/H_2O\) or hot alkaline \(KMnO_4\), then acid work-up: cleaves \(C\equiv C\) to carboxylic acids; terminal carbon may become \(CO_2\).
  - Product depends on substrate and oxidation severity.

### 2.5 Benzene: EAS and directing effects

- Benzene is planar, cyclic and conjugated. It has 6 \(\pi\)-electrons (\(4n+2,n=1\)). Substitution is favoured over addition because substitution restores aromaticity.
- **Electrophilic aromatic substitution (EAS):**
  1. Form the electrophile.
  2. The ring attacks it → resonance-stabilized sigma complex, a short-lived nonaromatic intermediate.
  3. Remove \(H^+\) to restore aromaticity.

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

- In a ring with two substituents, the stronger activator often has more effect.
  - Crowding and the open positions also affect the major product.
  - Ortho/para direction does not guarantee a single isomer.
- **Toxicity:**
  - IARC classifies benzene as carcinogenic to humans (Group 1); it is also a bone-marrow toxicant.
  - Some PAHs (e.g. benzo[a]pyrene from incomplete combustion) are carcinogenic.
  - Hazard varies by compound; avoid inhalation / skin contact. [IARC benzene evaluation](https://publications.iarc.who.int/Benzene-2018)

## 3. Haloalkanes: properties and environmental impact [HPBOSE XII]

- Bond polarity: \(C^{\delta+}-X^{\delta-}\); carbon is electrophilic in substitution.
- Bond strength and leaving-group ability:
  - Bond strength: \(C-F>C-Cl>C-Br>C-I\).
  - Leaving-group/substitution reactivity usually: \(RI>RBr>RCl\gg RF\).
  - Bond strength describes how hard a bond is to break; leaving-group ability describes how easily X departs. Their orders differ.
- A heavier halogen often raises the boiling point; branching usually lowers it. Haloalkanes dissolve poorly in water but dissolve in many organic solvents.
- A chiral substrate usually inverts in an \(S_N2\) reaction. An \(S_N1\) reaction passes through a planar carbocation and gives racemization or partial racemization.

- \(CH_2Cl_2\), dichloromethane
  - **Common/historical use:** Solvent, extraction, paint removal
  - **Hazard / impact:** Volatile CNS depressant; avoid inhalation, use ventilation.
- \(CHCl_3\), chloroform
  - **Common/historical use:** Solvent; historical anaesthetic
  - **Hazard / impact:** Hepato-/nephrotoxic; light/air may form toxic phosgene; not modern anaesthetic.
- \(CCl_4\), carbon tetrachloride
  - **Common/historical use:** Historical solvent/fire-extinguisher fluid
  - **Hazard / impact:** Liver toxicity; persistent ozone-depleting substance; tightly restricted.
- \(CHI_3\), iodoform
  - **Common/historical use:** Historical antiseptic; product in haloform test
  - **Hazard / impact:** Limited modern use; odorous. A positive test does not establish sample safety.
- CFC/HCFC freons
  - **Common/historical use:** Chlorofluorocarbons (CFCs) and hydrochlorofluorocarbons (HCFCs); refrigerants/propellants (many uses phased out)
  - **Hazard / impact:** CFCs and HCFCs deplete stratospheric ozone.
    - Hydrofluorocarbons (HFCs) have zero ozone-depletion potential, but some have high global-warming potential. [UNEP](https://ozone.unep.org/20-questions-and-answers) · [EPA](https://www.epa.gov/hfcs/frequent-questions-phasedown-hydrofluorocarbons)
- DDT
  - **Common/historical use:** Persistent insecticide
  - **Hazard / impact:** Listed under Stockholm Convention Annex B: production/use are restricted.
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
  - Glucose supplies quick energy.
  - Starch and glycogen store energy.
  - Cellulose provides structure.
  - Ribose and deoxyribose are part of nucleic acids.
  - Glycoproteins and glycolipids help cells recognize one another.
- Glycogen branching raises solubility and enzyme-accessible ends, so glucose can be released rapidly.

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

- **Nucleophilic acyl substitution:** a nucleophile attacks \(C=O\) and forms a tetrahedral intermediate. The leaving group then departs as the carbonyl reforms.

~~~text
R-C(=O)-LG + Nu-  <=>  R-C(O-)(Nu)(LG)  ->  R-C(=O)-Nu + LG-
                         tetrahedral intermediate
~~~

- Typical reactivity: \(RCOCl>(RCO)_2O>RCOOR'\approx RCO_2H>RCONH_2>RCO_2^-\).
- A derivative reacts faster if its leaving group departs more easily or if resonance donation into the carbonyl is weaker.
- Amides react more slowly because N donates electron density into \(C=O\). Also, \(NH_2^-\) is a poor leaving group.
- Converting a more reactive derivative into a less reactive one is usually easier.
  - The reverse conversion needs activation or special reagents.
  - Conditions and protonation also matter.
- **Amide resonance:** \(R-C(=O)-NH_2 \leftrightarrow R-C(-O^-)=NH_2^+\).
  - The N lone pair donates into C=O. This weakens C=O and gives the acyl C partial double-bond character.
  - This partial double bond limits rotation and makes nucleophilic acyl substitution slower.
  - Do not show only the charge-separated form.

### 5.2 HVZ and Reformatsky

- **Hell–Volhard–Zelinsky:** adds a halogen at the \(\alpha\)-carbon of a carboxylic acid that has an \(\alpha\)-H.
  - \(RCH_2CO_2H\xrightarrow{PBr_3,Br_2}RCHBrCOBr\xrightarrow{H_2O}RCHBrCO_2H\).
  - The acid first forms an acyl bromide. It changes to an enol, then to an alpha-bromo acyl bromide. Hydrolysis gives the acid.
  - Example: propanoic acid → 2-bromopropanoic acid (racemic if stereogenic centre forms in achiral conditions).
- **Reformatsky:** \(\alpha\)-haloester + Zn + aldehyde/ketone → beta-hydroxy ester after acid work-up.
  - \(BrCH_2CO_2Et+Zn+PhCHO\xrightarrow{ether}PhCH(OZnBr)CH_2CO_2Et\xrightarrow{H_3O^+}PhCH(OH)CH_2CO_2Et\).
  - The ester-stabilized carbon nucleophile adds to the aldehyde or ketone. It avoids the repeated addition to an ester carbonyl that can occur with Grignard reagents.

### 5.3 Amine routes, tests and diazonium selectivity

| Goal | Route | Selectivity/check |
|---|---|---|
| 1° alkylamine | Gabriel: potassium phthalimide + primary \(RX\), then hydrazinolysis/hydrolysis (cleavage using hydrazine or water) | Not suitable for aryl/tertiary halides. |
| 1° amine, one C fewer | Hofmann bromamide: \(RCONH_2+Br_2+4NaOH\to RNH_2+Na_2CO_3+2NaBr+2H_2O\) | Carbonyl carbon is lost as carbonate. |
| Aromatic amine | Reduce nitroarene: \(ArNO_2\xrightarrow{Fe/HCl\ or\ Sn/HCl;\ workup}ArNH_2\) | Basify after acid reduction to liberate free amine. |
| Carbonyl → amine | Reductive amination: imine/iminium formation, then \(NaBH_3CN\), \(NaBH(OAc)_3\) or \(H_2\)/catalyst | Reagent/equivalents limit overalkylation. |
| Identify 1°, 2°, 3° | Carbylamine and Hinsberg | See §4; tests are complementary, not universal. |
| Diazonium comparison | \(NaNO_2/HCl,\ 0{-}5^\circ C\) | Aryl diazonium persists cold and couples; aliphatic diazonium rapidly loses \(N_2\), often giving alcohol/alkene mixtures. |

### 5.4 CHEM102 reaction trace [optional historical HPU B.Sc. core]

- The [HPU CBCS 2018–19 syllabus, CHEM102 pp. 19–21](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf) lists the preparations and reactions below.
- “Core” links each item to one of the 15 chapter notes. The equations add short exam cues where a chapter does not show that exact reaction.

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
  - **Representative cue:** \(S_N1\): stepwise carbocation; \(S_N2\): one-step backside attack/inversion; \(S_Ni\): internal return/retention
  - **Core:** Ch. 6
- Alkyl halides from alkenes / alcohols
  - **Representative cue:** \(C=C+HX\to RX\) (regioselectivity depends on conditions); \(ROH+HX\to RX+H_2O\)
  - **Core:** Ch. 6
- Hydrolysis
  - **Representative cue:** \(RX+OH^-\to ROH+X^-\) (aqueous hydroxide)
  - **Core:** Ch. 6
- Nitrite formation
  - **Representative cue:** \(RX+KNO_2\to RONO\) (alkyl nitrite; O-attack favoured by ionic nitrite)
  - **Core:** Ch. 6
- Nitro formation
  - **Representative cue:** \(RX+AgNO_2\to RNO_2\) (nitroalkane; ambident nitrite N-attack)
  - **Core:** Ch. 6
- Nitrile formation
  - **Representative cue:** \(RX+KCN\to RCN\) (C-attack; chain length +1)
  - **Core:** Ch. 6
- Isonitrile formation
  - **Representative cue:** \(RX+AgCN\to RNC\) (N-attack by largely covalent AgCN)
  - **Core:** Ch. 6
- Williamson ether synthesis
  - **Representative cue:** \(RO^-+R'X\to ROR'+X^-\); primary/methyl \(R'X\) favours \(S_N2\)
  - **Core:** Ch. 2, 6
- Aryl halide “from phenol” (HPU wording)
  - **Representative cue:** One reasonable indirect route to chlorobenzene or bromobenzene: phenol \(\xrightarrow{Zn,\Delta}\) benzene \(\xrightarrow{Cl_2/FeCl_3\ or\ Br_2/FeBr_3}\) haloarene.
    - This route does not make iodobenzene; use diazonium + \(I^-\) below.
    - Phenolic \(OH\) cannot usually be replaced directly by halide.
  - **Core:** Ch. 2, 4, 8
- Aryl chloride/bromide: Sandmeyer
  - **Representative cue:** \(ArN_2^+X^-\xrightarrow{CuCl\ or\ CuBr}ArCl/ArBr+N_2\)
  - **Core:** Ch. 4
- Aryl chloride/bromide: Gattermann
  - **Representative cue:** \(ArN_2^+X^-\xrightarrow{Cu,\ HX}ArX+N_2\) (distinct from Gattermann–Koch formylation)
  - **Core:** Ch. 4
- Aryl iodide
  - **Representative cue:** \(ArN_2^++I^-\to ArI+N_2\)
  - **Core:** Ch. 4
- Chlorobenzene → phenol; nitro effect
  - **Representative cue:** Activated case: \(p\text{-}NO_2C_6H_4Cl+OH^-\to p\text{-}NO_2C_6H_4OH+Cl^-\) (addition–elimination); o/p \(NO_2\) stabilizes the anionic intermediate
  - **Core:** Ch. 9
- Benzyne route
  - **Representative cue:** \(C_6H_5Cl+NaNH_2\xrightarrow{liq.\ NH_3,\Delta}C_6H_5NH_2+NaCl\) via aryne; an ortho-H is required
  - **Core:** Ch. 9
- Relative C–X bond/reactivity: alkyl, allyl, benzyl, vinyl, aryl
  - **Representative cue:** Benzylic/allylic C–X is relatively labile in substitution; vinyl/aryl C(sp²)–X is stronger and resists ordinary \(S_N1/S_N2\).
    - Simple alkyl rates depend on substitution and mechanism; this is a qualitative cue, not a universal bond-dissociation ranking.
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
| Gattermann–Koch formylation | \(ArH+CO+HCl\xrightarrow{AlCl_3/CuCl}ArCHO\). This is aromatic formylation; HPU places it in its phenol list, but it is not general phenol-specific chemistry. | Ch. 8 |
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
  - This section follows the historical CHEM102 list. Use the core notes as the main study path.

## 6. PAHs and dyes [optional HPU B.Sc. DSE]

### 6.1 Fused aromatic reactivity

- Naphthalene
  - **Favoured site:** C-1 (alpha) for many EAS
  - **Why / product:** The sigma complex can retain one benzenoid sextet (a benzene-like aromatic ring).
    - Sulfonation depends on temperature: low \(T\) often gives 1-sulfonic acid (kinetic product); higher \(T\) often gives 2-sulfonic acid (reversible/thermodynamic product).
- Anthracene
  - **Favoured site:** C-9 for substitution; 9,10 for addition/oxidation
  - **Why / product:** Reaction at the central ring can leave the two outer rings aromatic. Oxidation gives anthraquinone.
- Phenanthrene
  - **Favoured site:** C-9/C-10 region
  - **Why / product:** The central region reacts while the outer benzene-like rings remain aromatic. Oxidation can give phenanthrene-9,10-quinone.

~~~text
Naphthalene: alpha C1 often wins EAS; heat may equilibrate to beta C2 sulfonate.
Anthracene: central 9,10 region unusually reactive.
Phenanthrene: central 9/10 region unusually reactive.
Substitution/addition may select differently; draw the sigma-complex/aromatic sextets.
~~~

### 6.2 Dye chemistry

- **Chromophore:** a conjugated part of a molecule that absorbs visible light (e.g. azo, quinonoid or polymethine groups).
- **Auxochrome:** a group such as \(-NH_2,-OH,-SO_3^-\) that changes the absorbed wavelength, colour strength or solubility.
- A **dye** binds to a fibre. A pigment is usually insoluble and is spread through a material.
  - Colour also depends on conjugation, protonation, aggregation and the surrounding medium.

- **CHEM301 one-to-one synthesis trace** ([official HPU DSE list, pp. 32–33](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf)):

- Methyl orange
  - **Route cue: key starting materials / conditions:** Diazotize sulfanilic acid/sodium sulfanilate with \(NaNO_2/HCl\) cold (about 0–5°C); couple with \(N,N\)-dimethylaniline at controlled weakly acidic pH
  - **Product, class and recognition cue:** \(NaO_3S-p-C_6H_4-N=N-p-C_6H_4-NMe_2\); water-soluble azo dye and acid–base indicator (red in acid, yellow in base).
- Congo red
  - **Route cue: key starting materials / conditions:** Conceptual/safety-limited: benzidine-derived diazonium core + two naphthionic-acid coupling units → bis-azo direct dye; no operating conditions or handling directions
  - **Product, class and recognition cue:** Benzidine biphenyl core, two azo links and sulfonates; water-soluble direct dye. **IARC distinction:** Group 1 applies to benzidine and the separately named category “dyes metabolized to benzidine”; this is not an individual IARC evaluation of Congo Red.
    - The 2025–29 Advisory Group says Congo Red had not previously been evaluated, notes its metabolism to benzidine, and recommends a future Monographs evaluation.
    - That recommendation is not a classification. [IARC Volume 99](https://publications.iarc.who.int/117); [2025–29 Advisory Group report](https://monographs.iarc.who.int/wp-content/uploads/2024/11/AGP_Report_2025-2029.pdf).
- Malachite green
  - **Route cue: key starting materials / conditions:** Benzaldehyde + 2 \(N,N\)-dimethylaniline; acid/Lewis-acid condensation (e.g. \(ZnCl_2\)) → leuco base; oxidation in acidic medium → dye salt
  - **Product, class and recognition cue:** \([(p-Me_2N-C_6H_4)_2C(C_6H_5)]^+\) (commonly chloride/oxalate salt); triarylmethane basic dye, green cation.
- Crystal violet
  - **Route cue: key starting materials / conditions:** Michler’s ketone + \(N,N\)-dimethylaniline; condensation (e.g. \(POCl_3\)) → leuco base; acid-assisted oxidation → dye salt
  - **Product, class and recognition cue:** \([(p-Me_2N-C_6H_4)_3C]^+Cl^-\); triarylmethylium basic dye, violet.
- Phenolphthalein
  - **Route cue: key starting materials / conditions:** Phthalic anhydride + 2 phenol; acid-catalysed condensation with heat → closed lactone
  - **Product, class and recognition cue:** Phthalein (triarylmethane-derived) indicator; colourless lactone ⇌ pink quinonoid form in base.
- Fluorescein
  - **Route cue: key starting materials / conditions:** Phthalic anhydride + 2 resorcinol; strong acid/Lewis acid and heat → condensation/dehydration to fluorescein
  - **Product, class and recognition cue:** Fused xanthene framework with two phenolic OH groups and a lactone; intense yellow-green fluorescence in alkaline solution.
- Alizarin
  - **Route cue: key starting materials / conditions:** Historical route: anthraquinone → anthraquinone-2-sulfonic acid (oleum) → alkaline fusion with oxidant → alizarin
  - **Product, class and recognition cue:** 1,2-Dihydroxyanthraquinone; adjacent OH groups chelate mordant metals, giving a mordant dye.
- Indigo
  - **Route cue: key starting materials / conditions:** Baeyer–Drewson route: o-nitrobenzaldehyde + acetone in dilute alkali → indoxyl intermediate; air oxidation/dimerization → indigotin
  - **Product, class and recognition cue:** Indigoid (two indole-2-one units joined at C=C) vat dye; reduction gives soluble leuco form, reoxidation on fibre restores insoluble blue dye.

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

- **Dye design path:** make a conjugated chromophore, then add auxochrome or ionic groups.
  - Apply it by direct adsorption, mordant chelation or redox vatting.
  - Restore the insoluble colour on the fibre.

## 7. Polymer extension [optional HPU B.Sc. CHEM305]

### 7.1 Chain-growth radical kinetics

1. Initiation: \(I\xrightarrow{k_d}2R\cdot\); radical rate \(R_i=2fk_d[I]\).
2. Propagation: \(P_n\cdot+M\xrightarrow{k_p}P_{n+1}\cdot\); \(R_p=k_p[M][P\cdot]\).
3. Termination: combination or disproportionation; \(P\cdot+P\cdot\xrightarrow{k_t}\) dead polymer.
4. Steady state: \([P\cdot]\approx\sqrt{fk_d[I]/k_t}\) (convention may change factor 2), so \(R_p\propto[M][I]^{1/2}\).
- Polymerization effects:
  - An inhibitor traps radicals. Polymerization begins after it is used up; this delay is the **induction period**.
  - Chain transfer shortens polymer chains but does not always stop monomer from reacting.
- \(M_n=\sum N_iM_i/\sum N_i\); \(M_w=\sum N_iM_i^2/\sum N_iM_i\); dispersity \(Đ=M_w/M_n\ge1\).

### 7.2 Step-growth and properties

- Balanced bifunctional step-growth: \(X_n=1/(1-p)\), with conversion \(p\). At 0.98, \(X_n=50\); at 0.99, \(X_n=100\). High molar mass requires near-complete conversion.
- Stoichiometric imbalance \(r\le1\): \(X_n=(1+r)/(1+r-2rp)\); imbalance caps chain length even at high conversion.
- Average functionality \(>2\) causes branching. Above the gel point, the first connected network forms.
- Regular, linear chains pack more easily.
  - Branching or atactic arrangements lower crystallinity.
  - Higher crystallinity often increases stiffness, density and barrier performance, but can reduce clarity and impact resistance.
- Polymer transition temperatures:
  - \(T_g\): segmental mobility transition in amorphous regions.
  - Rigid groups/crosslinks raise \(T_g\); plasticizers usually lower it.
  - \(T_m\): melting of crystalline regions.
- WLF shift near \(T_g\): \(\log_{10}a_T=-C_1(T-T_g)/(C_2+T-T_g)\); constants are material/reference dependent.
- Flory–Huggins model: \(\Delta G_{mix}/RT=n_1\ln\phi_1+n_2\ln\phi_2+\chi n_1\phi_2\). The interaction parameter \(\chi\) describes unlike polymer-segment/solvent contacts.
- SEC/GPC separates polymers by their size in solution (hydrodynamic size).
  - Solvent and standards affect calibration.
  - Do not treat \(M_n\), \(M_w\) and viscosity-average mass as the same quantity.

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

- A triacylglycerol contains glycerol joined to three fatty acids. Saturated chains pack tightly. Cis double bonds bend the chains and lower the melting point.
- Phospholipids/glycolipids have polar headgroups and hydrophobic tails; amphiphiles form bilayers/micelles.
- Omega-n names the position of the first C=C bond counted from the methyl end. Cis and trans geometry changes packing; trans fats pack more like saturated fats.
- Iodine value = g \(I_2\) absorbed per 100 g fat; generally increases with unsaturation.
- **Saponification value:** mg KOH needed per 1 g fat.
  - Pure triacylglycerol of molar mass \(M\): \(SV\approx3(56.11)(1000)/M\ \mathrm{mg\,KOH\,g^{-1}}\).
  - Higher value usually indicates shorter average fatty-acid chains.
- \((RCOO)_3C_3H_5+3KOH\rightarrow C_3H_5(OH)_3+3RCO_2K\).

### 8.2 Heme, myoglobin and nitrogenase

- **Heme:** Fe is coordinated by porphyrin N atoms. Protein ligands bind at the axial positions and adjust redox and ligand binding. CO competes strongly with O₂.
- Myoglobin: one globin/heme; muscle O₂ storage; hyperbolic binding.
- Haemoglobin: \(\alpha_2\beta_2\) tetramer; cooperative O₂ binding is sigmoidal. 2,3-BPG, \(H^+\) and \(CO_2\) lower affinity and help tissue release (Bohr effect).
- Nitrogenase is damaged by oxygen. Its standard overall equation is:
  \[
  N_2+8H^++8e^-+16ATP\rightarrow2NH_3+H_2+16ADP+16P_i.
  \]
  ATP is coupled to electron transfer; protect enzyme from O₂. This is not a whole-cell energy yield.

### 8.3 Peptides, enzymes and metabolism

- **Edman degradation:** phenyl isothiocyanate labels the N-terminal residue.
  - Acid cleavage releases an identifiable phenylthiohydantoin derivative and shortens peptide by one residue.
  - Repeat N→C; cleave long chains into overlapping fragments first.
- **Protease mapping:** trypsin cleaves mainly after Lys/Arg (usually not before Pro); chymotrypsin after aromatic residues. Reduce/alkylate disulfides before full sequencing.
- Enzyme inhibition:

| Type | Binding | \(V_{max}^{app}\) | \(K_m^{app}\) | Cue |
|---|---|---:|---:|---|
| Competitive | Free enzyme/active site | same | rises | High substrate can overcome; same y-intercept in Lineweaver–Burk. |
| Pure noncompetitive | E and ES equally | falls | same | Not overcome by high substrate. |
| Uncompetitive | ES only | falls | falls by same factor | Parallel Lineweaver–Burk lines. |

- Real inhibitors may be mixed; infer from data, not drug name. Drug action includes target, exposure, metabolism and off-target binding.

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
- Fermentation oxidizes NADH back to NAD⁺ so glycolysis continues without a respiratory chain.
- TCA turns twice per glucose; ATP totals vary with shuttle/coupling assumptions. State the convention instead of treating one number as universal.

### 8.4 M.Sc. CHEM204 Life Science bridge [optional GE, not organic core/HPRCA]

- The official [HPU M.Sc.
  - Chemistry syllabus (2022–23), CHEM204 p. 16](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf) lists this as a three-credit **General Elective (GE)**.
- This bridge covers only the organic-chemistry overlap. It is outside the M.Sc. Organic Chemistry core and HPRCA organic requirement.
- It does not replace a cell-biology course.

- Chitin
  - **Compact exam cue:** Linear \(\beta(1\to4)\)-polymer of N-acetyl-D-glucosamine; structural material in arthropod exoskeletons/fungal walls.
    - Distinguish from cellulose, a glucose polymer.
    - Hydrolysis yields amino-sugar units: \((C_8H_{13}O_5N)_n+nH_2O\to nC_8H_{15}NO_6\) (idealized repeat-unit balance).
- Glycolysis / ATP
  - **Compact exam cue:** \(Glucose+2NAD^++2ADP+2P_i\to2pyruvate+2NADH+2H^++2ATP+2H_2O\) (net). ATP hydrolysis: \(ATP+H_2O\to ADP+P_i+H^+\), \(\Delta G^{\circ'}\approx-30.5\,kJ\,mol^{-1}\); cellular \(\Delta G\) depends on concentrations.
- Krebs/TCA cycle
  - **Compact exam cue:** Aerobic pyruvate → acetyl-CoA → TCA.
    - Per acetyl-CoA: \(2CO_2+3NADH+FADH_2+GTP\) (plus \(CoA\)); reduced cofactors feed the respiratory chain, which builds a proton gradient for ATP synthase.
    - Anaerobic fermentation regenerates \(NAD^+\); ATP yield is convention-dependent.
- Lipid aggregates / membranes
  - **Compact exam cue:** Amphipathic phospholipids orient heads to water and tails inward → bilayer; micelles have tails inward.
    - Bilayers compartmentalize cells; embedded proteins mediate transport/signaling.
    - Cis-unsaturation loosens packing; sterols buffer fluidity.
- Protein biosynthesis
  - **Compact exam cue:** Ribosome reads mRNA 5′→3′; tRNA anticodons deliver amino acids; peptide bonds join residues and the chain grows N→C.
    - Translation uses aminoacyl-tRNA and GTP; misfolding/denaturation changes higher structure, usually not primary sequence.
- DNA/RNA and information flow
  - **Compact exam cue:** DNA: A–T, G–C; RNA: A–U, G–C.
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

- Pesticides can be natural or synthetic.
  - They protect crops and control disease vectors.
  - Possible harms include resistance, residues, toxicity to non-target species and long-term persistence in ecosystems.
- **Current approach:** rely less on persistent, broad-spectrum pesticides.
  - Use integrated pest management, selective targets, biological or shorter-lived alternatives, rotation of modes of action and careful stewardship.
- **Structure–activity relationship (SAR):** compare related compounds or isomers to see how structure changes activity.
  - Activity and risk depend on target fit, ionization, lipophilicity (preference for fats over water), uptake, metabolic activation or detoxification, and persistence.
  - A structural change can improve efficacy while worsening exposure or environmental persistence.

- Organochlorines: DDT; Gammexene (HPU spelling; commonly Gammexane/lindane, γ-HCH)
  - **Exam-level structural cue:** DDT: \((p\text{-}ClC_6H_4)_2CHCCl_3\); γ-HCH: active stereoisomer of \(C_6H_6Cl_6\).
  - **Action/use cue:** Insecticides. DDT modulates (changes) insect voltage-gated Na⁺-channel activity. γ-HCH antagonizes (blocks) Cl⁻ channels controlled by γ-aminobutyric acid (GABA). HCH activity depends on the isomer.
- Organophosphates: malathion; parathion
  - **Exam-level structural cue:** Malathion: \((MeO)_2P(=S)-S-CH(CO_2Et)-CH_2CO_2Et\); parathion: \((EtO)_2P(=S)-O-p\text{-}C_6H_4NO_2\).
  - **Action/use cue:** Insecticides; acetylcholinesterase (AChE) inhibitors.
    - Oxidation activates them: malathion → malaoxon; parathion → paraoxon (P=S→P=O).
    - The active oxons phosphylate AChE (form a covalent P-containing link).
    - The balance of activation and detoxification affects selectivity and hazard.
- Carbamates: carbaryl; carbofuran
  - **Exam-level structural cue:** Carbaryl: 1-naphthyl-O-C(O)-NHMe; carbofuran: 2,3-dihydro-2,2-dimethylbenzofuran-7-yl-O-C(O)-NHMe.
  - **Action/use cue:** Insecticides; they reversibly carbamylate AChE (transfer a carbamyl group to it). Substituents affect target fit, uptake and breakdown.
- Quinone: chloranil
  - **Exam-level structural cue:** Chloranil = tetrachloro-p-benzoquinone, \(C_6Cl_4O_2\).
  - **Action/use cue:** Fungicide (including seed/foliar treatment); redox-active quinone. The syllabus names the class but does not specify one molecular target.
- Anilides: alachlor; butachlor
  - **Exam-level structural cue:** 2-chloro-N-(2,6-diethylphenyl)-N-(methoxymethyl)acetamide (alachlor); replace methoxymethyl with butoxymethyl for butachlor.
  - **Action/use cue:** Pre-emergence herbicides. They inhibit very-long-chain fatty-acid synthesis (HRAC 15), which disrupts seedling growth.

- **SAR cues (compound-specific, not universal):**
  - HCH isomerism changes activity.
  - Many P=S organophosphates need oxidative activation.
  - Carbamate substituents affect AChE interaction / breakdown.
  - Alachlor / butachlor N-alkoxy groups affect uptake and environmental fate.
- **Structural / bond cues:**
  - DDT can be disconnected conceptually to chloral + two p-chlorophenyl units.
  - Organophosphates feature P–S / P–O ester links; carbamates feature \(ArO-C(O)-NHMe\).
  - Alachlor / butachlor share a 2-chloroacetanilide core.
- These are bond-logic cues, not operating conditions.
- References: [IRAC insecticide classification](https://irac-online.org/documents/moa-structures-poster-english/) and [HRAC herbicide classification](https://hracglobal.com/tools/2026-hrac-global-herbicide-moa-classification).

### Drug discovery, design and representative medicines

- **Drug-development path:**
  1. Identify a treatment need and target; test compounds.
  2. Choose a promising lead series and improve its structure–activity relationship (SAR).
  3. Study absorption, distribution, metabolism, excretion and toxicity (ADME/Tox).
  4. Complete preclinical, clinical and regulatory development.
  - A **lead** is a promising starting compound. Recheck potency, selectivity, solubility, permeability, metabolic stability and toxicity together as it is improved.
  - \(IC_{50}\) depends on the assay. It is not automatically the same as \(K_i\).
- **Retrosynthesis:** work backwards from the target.
  1. Choose a retron: a structure that suggests a bond to disconnect.
  2. Identify synthons and real reagents.
  3. Check stereochemistry, functional-group compatibility, safety and convergence.
  4. Test the plan by drawing the forward synthesis.
  - Compare matched molecular pairs to see which structural change caused an SAR effect.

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

- **Aerobic fermentation:** oxygen supply supports respiration, cell growth and many product pathways.
- **Anaerobic fermentation:** oxygen is absent or limited. NADH is reoxidized (converted back to NAD⁺) while reduced products form.
  - The organism and product determine the process. Some vitamin fermentations use different oxygen levels at different stages.
- **Representative net equations:**
  - Yeast ethanol fermentation (anaerobic): \(\mathrm{C_6H_{12}O_6\rightarrow2C_2H_5OH+2CO_2}\).
  - Citric-acid production (idealized aerobic): \(\mathrm{C_6H_{12}O_6+\tfrac32O_2\rightarrow C_6H_8O_7+2H_2O}\).
- The citric-acid equation shows the overall balance. It is not one reaction step.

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

- Recovery depends on the product. A common sequence is: clarify the broth → extract or concentrate → purify or crystallize → formulate and check identity and purity.
- Control contamination, oxygen and heat transfer, and waste. The table is not a scale-up protocol.

## Optional HPU B.Sc. CHEM204 SEC extension [historical 2018–19 comparator]

- The official [HPU CBCS syllabus](https://hpuniv.ac.in/upload/syllabus/5b86487c95480FinalsyllabusB.Scchemistry201819.pdf) lists **Fuel Chemistry & Chemistry of Cosmetics & Perfumes (CHEM204 SEC)** on pp. 28–30.
- The points below summarize its topics on fuels, coal, petroleum and petrochemicals, lubricants, consumer products and essential oils.
- This is an exam-revision map, not the full course or its practicals.

### Fuel, coal and petroleum

- **Energy / fuel:**
  - Primary sources: coal, crude oil, natural gas, sunlight, wind and biomass.
  - Electricity, hydrogen and refined fuels are secondary energy carriers.
  - Classify fuels as solid / liquid / gas and renewable / non-renewable.
  - Combustion is exothermic:
  \[
  \mathrm{C_xH_y+(x+y/4)O_2\rightarrow xCO_2+(y/2)H_2O},\qquad \Delta H_{comb}<0.
  \]
- **Calorific values:** gross / higher value includes condensation heat of product water; net / lower value excludes it.
  - Let \(H\) and \(M\) be hydrogen and moisture mass fractions: \(\mathrm{NCV\approx GCV-(9H+M)L_v}\).
  - Example: \(H=0.06\), \(M=0.02\), \(\mathrm{GCV}=30\,MJ\,kg^{-1}\), \(L_v=2.44\,MJ\,kg^{-1}\) → \(\mathrm{NCV\approx30-(0.56)(2.44)=28.6\,MJ\,kg^{-1}}\).
  - Use the heat-of-vaporization convention stated in the problem.
- **Coal:**
  - **Coalification:** peat (the starting material) → lignite → bituminous coal → anthracite.
  - Assess composition by moisture, volatile matter, ash and fixed carbon.
  - Carbonization without air yields coke, coal gas, coal tar and aqueous / ammoniacal products.
  - Coal fuels heat / power and industry; coke is a metallurgical reductant.
  - Good blast-furnace coke has high fixed carbon, low ash and sulfur, and a strong, porous structure.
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
- **Coal tar:** distillation separates light / middle / heavy oils and pitch.
  - Products include aromatic and phenolic feedstocks (benzene, naphthalene, phenol) and basic nitrogen compounds called “coal-tar bases” (e.g. pyridine and quinoline).
    - These are used as chemical intermediates.
- **Further coal processing:**
  - Gasification makes syngas; catalytic gasification speeds coal / char conversion to fuel gas.
  - Hydrogasification uses H₂ and favours methane; products depend on conditions.
  - Liquefaction converts coal to liquid hydrocarbons.
  - Solvent refining dissolves some coal-derived material and separates it from mineral-rich or heteroatom-rich residue.
- **Crude oil:** mixture of alkanes, cycloalkanes and aromatics, plus sulfur-, nitrogen- and oxygen-containing compounds.
- Refining separates and converts these components:

- **Fractional distillation:** separates liquids by their boiling ranges (relative volatility).
  - Vapour rises and meets liquid flowing down trays or packing.
  - Repeated evaporation and condensation send more of the lower-boiling material to the top.
  - Higher-boiling material leaves lower in the column, through side outlets or the bottom.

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
  - Cracking breaks large hydrocarbons into smaller molecules: \(\mathrm{C_{10}H_{22}\rightarrow C_8H_{18}+C_2H_4}\).
  - Thermal cracking uses heat. Catalytic cracking can make useful gasoline-range and olefin products with less severe conditions.
  - Reforming rearranges and removes hydrogen from naphthenes and paraffins to raise gasoline octane: \(\mathrm{n\!\text{-}C_6H_{14}\rightarrow C_6H_6+4H_2}\) (idealized ring formation and dehydrogenation).
  - Reforming is not cracking.
- **Petrochemical and product map:**
  - Ethylene → vinyl acetate (with acetic acid / O₂) and polyethylene.
  - Propylene → propylene oxide and polypropylene. Industry makes propylene oxide by oxidation or epoxidation, depending on the process.
  - Butadiene / isoprene → synthetic rubbers; toluene → solvent / chemical feed.
  - p-Xylene → terephthalic acid → PET; o-xylene → phthalic anhydride.
  - Balanced vinyl-acetate net equation: \(\mathrm{C_2H_4+CH_3COOH+\tfrac12O_2\rightarrow CH_3COOCH{=}CH_2+H_2O}\); commercial routes / catalysts vary.
- **Other fuels:**
  - LPG = liquefied propane / butane; CNG = compressed methane-rich gas; LNG = methane-rich gas liquefied for storage / transport.
  - Biogas contains mainly CH₄ and CO₂. Biomass or waste can be digested, fermented, gasified or converted to liquid fuels.
  - Fischer–Tropsch paraffin from syngas: \(\mathrm{nCO+(2n+1)H_2\rightarrow C_nH_{2n+2}+nH_2O}\).
  - Cleaner fuels can reduce some pollutants, such as sulfur compounds or soot. Burning fossil fuels still emits CO₂.

### Lubricants

- **Lubricant types:** mineral / synthetic oils; vegetable oils; semisolids (greases); solids (e.g. graphite, MoS₂).
  - Lubricants reduce friction and wear. They can also remove heat, seal surfaces and limit corrosion.
  - HPU lists “conducting/non-conducting” oils but does not define the difference. Use the course examples. Many mineral oils are electrical insulators.
- **Key properties / tests:**
  - Viscosity = resistance to flow; measure kinematic viscosity at 40 and 100 °C.
  - For viscosity index `VI ≤ 100`: \(\mathrm{VI=100(L-U)/(L-H)}\); `U` = sample 40 °C viscosity, `L/H` = reference oils with the same 100 °C viscosity at VI 0 / 100.
  - Use the standard high-VI method when VI > 100.
  - Cloud point = first visible wax cloud during controlled cooling.
  - Pour point = lowest test temperature where oil still flows (tilt jar at prescribed intervals).
  - HPU PDF prints “pore point”; this is treated as standard **pour point**. Report method / units with measurements.

### Cosmetics, perfumes and essential oils

- Shampoo
  - **Formulation chemistry / function:** Surfactants (cleaning agents) form micelles (small clusters that trap oil) and lift sebum (skin oil) and dirt.
    - Conditioning agents, viscosity control, pH adjustment and preservatives help the product work and remain stable.
- Cold, vanishing, shaving creams
  - **Formulation chemistry / function:** These soften or protect skin, or lubricate shaving and form foam.
    - Cold cream is usually water-in-oil; vanishing cream is usually oil-in-water.
    - Shaving cream also has a foam-forming surfactant.
    - An emulsifier keeps the oil and water mixed.
- Hair dye
  - **Formulation chemistry / function:** Hair dye adds colour.
    - Oxidative dyes use aromatic starting materials and couplers with peroxide, often in alkaline conditions, to form larger coloured molecules in hair.
    - Direct dyes deposit colour that is already formed.
    - These products can cause skin sensitization (an allergic response); follow label directions and patch-test advice.
- Hairspray
  - **Formulation chemistry / function:** A polymer film-former (e.g. PVP/copolymer) holds hair in place after the solvent evaporates. Aerosol and ethanol products can catch fire.
- Suntan lotion
  - **Formulation chemistry / function:** Organic UV filters absorb UV light; ZnO/TiO₂ reduce UV exposure as mineral filters.
    - Choose labelled broad-spectrum UVA/UVB protection.
    - An SPF claim alone does not describe all UV protection.
- Face/talcum powder
  - **Formulation chemistry / function:** Reduces shine and friction, and absorbs moisture or oil.
    - Talc, starch or mineral fillers are mixed with pigments and flow agents to control spread and coverage.
    - Avoid breathing loose powder.
- Lipstick; nail enamel
  - **Formulation chemistry / function:** Lipstick colours and protects lips.
    - It uses waxes/oils, softening agents (emollients) and pigments.
    - Nail enamel decorates and protects nails with a film-forming polymer (often nitrocellulose), solvent, plasticizer/resin and pigments.
    - Solvent vapours may catch fire.
- Antiperspirant
  - **Formulation chemistry / function:** Aluminum salts reduce sweat reaching the skin surface; deodorants mask odor or limit odor-causing microbes and are not the same function.
- Perfume/artificial flavor
  - **Formulation chemistry / function:** Perfume imparts scent; artificial flavors impart food aroma/taste.
    - Volatile odor/flavor molecules in a carrier; ethanol/water and fixatives tune evaporation/persistence.
    - Example flavor ester: ethyl butanoate, \(\mathrm{CH_3CH_2CH_2COOCH_2CH_3}\).

- **Representative preparation principles (formulation maps, not recipes):**
  - **Shampoo:** water-based surfactant cleanser → conditioning and viscosity components → pH adjustment and preservative system. Micelles trap oil and dirt.
  - **Creams:** combine oil and water with an emulsifier.
    - Vanishing cream is usually oil-in-water (O/W); cold cream is usually water-in-oil (W/O).
    - Shaving cream also has a foam-forming surfactant.
    - The emulsifier keeps the droplets mixed.
  - **Hairspray:** distribute a film-forming polymer in a compatible volatile carrier; application leaves a thin polymer film as carrier evaporates.
    - Aerosol/solvent products can be flammable.
  - **Perfume:** blend selected odorants/essential oils in a suitable carrier; fixatives slow loss of volatile notes. Balance top/middle/base notes for the scent profile.

- **Perfume structure:**
  - Top notes evaporate first. Middle notes form the main scent. Less-volatile base materials and fixatives last longer.
  - Natural essential oils are mixtures and can vary. They are often obtained by steam distillation or expression (pressing).
  - Fragrances can use isolated natural molecules or synthetic odorants.
- **Named syllabus examples / uses:**
  - Eugenol: clove; geraniol / 2-phenylethanol: rose / floral.
  - Eucalyptus oil (often 1,8-cineole-rich): fresh; sandalwood oil (santalol-rich): woody base.
  - Jasmone: jasmine; civetone / muscone: macrocyclic musk (synthetic versions are also used).
  - These are fragrance materials, not all single-component essential oils; natural oils are mixtures.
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

- A lone pair alone does not make heteroatom chirality stable enough to isolate.
  - The inversion barrier and configurational persistence matter.
  - Axial chirality (in the main notes) is a separate type.
- **Prochiral centre:** an achiral atom becomes stereogenic if one of two identical groups changes.
  - Temporarily replace each group and assign R/S to label them pro-R or pro-S.
- **Prochiral face:** view one face of a trigonal atom.
  - Priorities 1→2→3 clockwise → Re; counterclockwise → Si.
  - Reaction on the two faces can form enantiomers.
- Replacing enantiotopic groups gives enantiomers. Replacing diastereotopic groups gives diastereomers; these often have different NMR shifts even in an achiral solvent.
- **Asymmetric induction:** a chiral environment makes the competing transition states diastereomeric. They have different energies, so one product can form more than the other.
- \(ee=|n_R-n_S|/(n_R+n_S)\times100\%\). A 90:10 ratio is 80% ee.
- \(\mathrm{ee}_{fractional}=\tanh(\Delta\Delta G^\ddagger/2RT)\); use \(ee/100\) in this equation.
- **Strategies:**
  - Resolution or chiral-pool starting materials.
  - Chiral auxiliary: attach it, use it to control the reaction, then remove it.
  - Chiral reagent or asymmetric catalyst.
- **Asymmetric-synthesis example — Sharpless epoxidation:** allylic alcohol + \(Ti(OiPr)_4\), tert-butyl hydroperoxide and chiral tartrate → enantioenriched epoxide.
  - Ligand enantiomer controls which alkene face reacts.
  - Check the drawn substrate orientation against the mnemonic / stated conditions.

### Ring-conformation decision

- In a cyclohexane chair, a ring flip changes axial groups to equatorial and vice versa. It keeps each group's up/down direction.
- Bulky groups prefer equatorial positions because this reduces 1,3-diaxial contacts.
  - Rough order: \(t\)-Bu \(>i\)-Pr \(>Ph\approx CH_3\).
  - Use the assigned table if exact A-values are needed.
- Cis/trans and axial/equatorial describe different features. For example, trans-1,2 and cis-1,3 can each have a diequatorial conformer.
- Cis-decalin is more flexible; trans-decalin is more rigid. Check the ring-junction stereochemistry. Do not assume “cis” means diaxial.

~~~text
Chair check: ring flip changes axial <-> equatorial; up/down is conserved.
Draw both chairs -> mark cis/trans up/down -> label axial/equatorial -> compare strain.
~~~

![Re and Si face assignment at a prochiral trigonal centre](images/org_prochiral_faces.svg)

## 11. Mechanism evidence and Taft correlations [HPU M.Sc. core extension]

| Evidence | Supports | Limitation |
|---|---|---|
| Rate law/order | Shows which species take part before or during the rate-limiting (slow) step | Does not prove the full mechanism by itself. |
| Solvent effect | Gives clues about charge development, ion pairing and polarity | Specific solvation or ionic strength can also affect the result. |
| Isotope effect | A primary \(k_H/k_D\) effect supports C–H cleavage near the rate-limiting step | Secondary effects can reflect hybridization; this is not proof on its own. |
| Stereochemistry | Gives clues about concerted/stepwise paths, geometry, inversion and retention | Ion pairs can preserve stereochemical information; racemization may be incomplete. |
| Rearrangement/trapping | Gives clues about where an intermediate forms and how long it lasts | No rearrangement does not rule out a short-lived intermediate. |
| Product/regioselectivity | Gives clues about relative pathway energies and intermediate stability | Reversibility or work-up can change the products. |

- **Hammett:** \(\log_{10}(k_X/k_H)=\rho\sigma_X\) (or use \(K\)). \(\sigma\) measures the substituent's electronic effect; \(\rho\) measures how strongly the reaction responds to it.
  - \(\rho>0\): EWG accelerates, often when negative charge develops/stabilizes.
  - \(\rho<0\): EDG accelerates, often when positive charge develops/stabilizes.
  - Check actual charge/resonance path before assigning sign; standard constants may fail with direct conjugation/sterics.
- **Taft (aliphatic):** \(\log_{10}(k/k_0)=\rho^*\sigma^*+\delta E_s\). \(\sigma^*\) measures the polar/inductive effect; \(E_s\) measures steric effects.
  - The relation separates effects that Hammett's aromatic relation does not.

## 12. Aliphatic electrophilic substitution [HPU M.Sc. core extension]

- An electrophile replaces a weakly held group, often a metal, on a saturated carbon (a carbon with no multiple bond).
- These are \(S_E\) pathways. Many involve polar C–M bonds.

| Path | Schematic | Rate/stereochemical cue |
|---|---|---|
| \(S_E1\) | \(R-M\to R^-+M^+\) slow ionization; \(R^-+E^+\to R-E\) | First order if ionization limits; stabilized carbanion supports path; stereochemical memory may be lost. |
| \(S_E2\) front | \(R-M+E-X\to[R\cdots E\cdots M\cdots X]^\ddagger\to R-E+M-X\) | Concerted front-side path; often retention. |
| \(S_E2\) back | Electrophile approaches opposite the leaving group as C–M breaks | Concerted inversion at a stereogenic carbon. |
| \(S_Ei\) | Associated reagent delivers E internally as C–M cleaves | Bimolecular internal/cyclic delivery; often retention. |

- \(E^+\) is the electrophile. M is the electrofuge (the group that leaves with the electron pair) in a polar C–M bond.
  - The substrate, counterion, solvent and reagent can change the mechanism; no single diagram fits every case.
- **Stork enamine alkylation:** ketone → enamine → electrophile capture at carbon → iminium salt → acid hydrolysis regenerates α-alkylated ketone.
  - Primary / activated electrophiles work best; tertiary halides often eliminate.
  - Unsymmetrical ketones may give regioisomeric enamines.
- Acid- or base-catalysed double-bond migration occurs through protonation and deprotonation. Track the proton transfers before naming the pathway.

## 13. Elimination mechanisms [HPU M.Sc. core extension]

- E1
  - **Elementary sequence:** Leaving group leaves → carbocation; base removes beta-H
  - **Conditions/selectivity:** \(v=k[RX]\); rearrangement possible; weak base/polar protic; often Zaitsev.
- E2
  - **Elementary sequence:** Base removes beta-H as C–X breaks/C=C forms in one step
  - **Conditions/selectivity:** \(v=k[RX][B^-]\); anti-periplanar preferred; strong base; no carbocation rearrangement.
- E1cB
  - **Elementary sequence:** Base removes acidic alpha-H → stabilized carbanion; leaving group departs
  - **Conditions/selectivity:** Base-first; poor LG plus conjugation/EWG stabilization.
- E2C
  - **Elementary sequence:** An E2-like limit: a strong nucleophile/weak base interacts strongly with carbon as the C–H bond breaks and the \(\pi\) bond forms
  - **Conditions/selectivity:** Bimolecular.
    - Anti/product trends are reported for selected substrates, but the mechanism is debated. A separate free carbocation is not required.
    - Do not call ordinary bulky-base E2 “E2C.”
- Pyrolytic/Ei
  - **Elementary sequence:** Intramolecular cyclic transition state; no external strong base
  - **Conditions/selectivity:** Often syn/cis elimination; examples include Cope and ester pyrolysis (Chugaev-type).

- **E2 anti geometry:** the C–H and C–X bonds point in opposite directions and line up so their orbitals can overlap.
  - In cyclohexane, the H and leaving group usually must be trans-diaxial. A ring flip can make the only beta-H available or unavailable.
- **Eclipsing effect:** anti-periplanar E2 uses a staggered C–C conformation.
  - Syn-periplanar alignment is eclipsed and usually has higher torsional energy.
  - A constrained cyclic substrate can make alignment decisive; pyrolytic eliminations may use a cyclic, often syn, transition state.
- **Zaitsev:** the more substituted alkene often dominates with accessible sites and a small base.
- **Hofmann:** the less substituted alkene may dominate with a bulky base or quaternary ammonium elimination.
  - Geometry / sterics can override either rule.
- **Cis / syn elimination:** H and leaving group depart from the same side when substrate / transition-state geometry enforces it (common in pyrolytic routes).
  - This names the pathway; a “cis product” alone does not prove syn elimination.

~~~text
E2 anti: H(beta)-C(beta)-C(alpha)-X aligned on opposite faces.
B- -> H; C-H electrons form C=C; C-X electrons leave simultaneously.
One concerted transition state; no carbocation rearrangement.
~~~

![Anti-periplanar E2 geometry and the cyclohexane trans-diaxial rule](images/org_e2_antiperiplanar.svg)

### Named elimination routes

- **Hofmann:** exhaustive methylation forms a quaternary ammonium hydroxide. Heating often gives the least-substituted alkene because of steric access and orientation.
- **Shapiro reaction:**
  1. Convert a ketone to a tosylhydrazone; strong base forms a dianion.
  2. Loss of N₂ gives an alkenyllithium.
  3. Proton or electrophile quench gives an alkene or substituted alkene.
  - Substrate and conditions control regioselectivity.
- **Oxime / nitrile wording:**
  - Acyclic aldoxime dehydration gives nitrile: \(RCH=NOH\to RCN+H_2O\).
  - Ketoximes more commonly undergo Beckmann rearrangement to amides / lactams.
  - HPU CHEM 202 Unit IV says “Conversion of Ketoxime to nitriles” but gives no substrate or conditions ([official syllabus, PDF p. 14](https://hpuniv.ac.in/upload/syllabus/630f31a8d3213FinalMScChem.pdf#page=14)).
  - A **second-type Beckmann fragmentation** can produce nitrile from selected ketoximes when C–C cleavage is favourable (reported for camphor-oxime systems); this is not a general dehydration rule.
  - If structure / reagents are absent, flag the ambiguity; do not treat \(R_2C=NOH\to RCN\) as universal. [Nagata & Takeda, 1952](https://doi.org/10.1248/yakushi1947.72.12_1566)
- **E2C uncertainty:** the syllabus uses this label, but chemists have debated its detailed transition-state description.
  - For exams, state the convention taught in your course. Include its bimolecular nature, substrate, leaving-group and base effects, and the observed anti/product trend.
  - Do not invent an isolable intermediate. Links below give the original JACS study and later physical-organic analyses.

## 14. M.Sc. elective reagents, advanced NMR and photochemistry

### 14.1 Optional organic-synthesis reagents [M.Sc. DSE]

- Gilman \(R_2CuLi\)
  - **Representative use:** 1,4-conjugate addition to enones; coupling with primary \(R'X\); acyl chloride → ketone
  - **Selectivity / limitation:** Softer and less reactive than Grignard reagents.
    - Coupling works best with primary, allylic or benzylic \(R'X\).
    - Tertiary \(R'X\) often eliminates.
    - Results depend on organocuprate mixture and conditions.
- TMSI
  - **Representative use:** Cleaves/dealkylates many ethers/esters; iodide attacks the alkyl group, leaving a silylated oxygen product
  - **Selectivity / limitation:** Sensitive to water. The reaction site depends on the substrate. Protect groups that are acid-sensitive or iodide-sensitive.
- \(SeO_2\)
  - **Representative use:** Allylic oxidation (Riley) and some alpha-oxidations of carbonyl compounds
  - **Selectivity / limitation:** Needs an allylic H. The reaction site depends on alkene substitution and conditions. Overoxidation and selenium waste are possible.
- \(Bu_3SnH\) + radical initiator
  - **Representative use:** Radical dehalogenation; radical-chain reductions/cyclizations
  - **Selectivity / limitation:** A weak C–H donor.
    - It can also reduce other groups that react with radicals.
    - Organotin is toxic and hard to remove; use alternatives where possible and manage waste.

- These are elective extensions. The core notes cover the target-syllabus reagents.
- Learn what each reagent does, whether its pathway is radical or ionic, and which groups it affects. Do not memorize reagent names alone.

### 14.2 Advanced NMR additions [M.Sc.]

| Method | What it reveals | Interpretation |
|---|---|---|
| \(^{13}C\) NMR | Shows different carbon environments; decoupled spectra usually give one signal per distinct C | Symmetry reduces the number of signals. Carbonyl signals are far downfield. DEPT/APT helps distinguish CH, CH₂, CH₃ and quaternary C. |
| NOE / NOESY | Shows through-space dipolar cross-relaxation, not a through-bond path | A cross-peak supports spatial closeness. The result depends on molecular motion, field and mixing time. No cross-peak does not prove that atoms are far apart. |
| Double resonance / INDOR | Irradiate one line while observing another | Shows or removes coupling. Exact terms and instrument designs vary. |
| Spin tickling | Weak irradiation changes transitions in a coupled multiplet | Helps assign strongly coupled or second-order spin systems. It is not ordinary broadband decoupling. |
| Lanthanide shift reagent | Binds reversibly to a Lewis-basic site and creates paramagnetic shifts | Site-dependent shifts help with assignments. Binding geometry and concentration affect shift size. |
| Contact shift | Spin density is transmitted through bonds in paramagnetic complexes | Paramagnetic shifts include contact and pseudocontact parts. Geometry, temperature and exchange also matter. |
| 2D NMR | Shows frequency correlations on two axes | COSY/TOCSY: through-bond H–H; HSQC: one-bond H–C; HMBC: long-range H–C; NOESY/ROESY: through-space. |
| 3D NMR | A third frequency/correlation axis separates overlapping cross-peaks | Often used for labelled proteins. H–N–H or H–N–C correlation series combine 2D maps to separate overlapping signals. Isotopic labels and pulse-sequence design matter. |

~~~text
Through-bond: COSY/TOCSY H-H; HSQC direct H-C; HMBC long-range H-C.
Through-space: NOESY/ROESY nearby nuclei, even when not bonded.
~~~

![NMR methods grouped by through-bond and through-space correlations](images/org_nmr_correlations.svg)

### 14.3 Photochemistry [M.Sc. core]

- Grotthuss–Draper law: only light that the molecule absorbs can start a photochemical reaction.
- Stark–Einstein law: one absorbed photon activates one molecule in the primary event (the first photochemical step).
- \(E=h\nu=hc/\lambda\); molar photon energy \(=N_Ahc/\lambda\). Shorter wavelength = higher energy.
- Quantum yield \(\Phi=(\text{molecules reacted/events})/(\text{photons absorbed})\).
  - It can exceed 1 in a chain reaction, or fall below 1 when energy is lost through deactivation or side reactions.

~~~text
S0 --absorption--> S1/Sn --internal conversion--> S1(v=0)
                         |                            |-- fluorescence --> S0
                         |                            |-- photochemistry
                         +-- intersystem crossing --> T1 --phosphorescence --> S0
                                                     +-- nonradiative/quenching
~~~

![Jablonski diagram of singlet and triplet photophysical pathways](images/org_jablonski.svg)

- **Kasha rule:** after rapid relaxation, emission usually comes from the lowest excited state of a given multiplicity. Exceptions exist.
- **Sensitization:** a sensitizer absorbs light, then transfers energy or an electron. **Quenching** deactivates an excited state through collisions or complex formation.
- **Dynamic Stern–Volmer relation:** \(I_0/I=\tau_0/\tau=1+K_{SV}[Q]\) for simple diffusion-controlled quenching.
  - Static quenching can lower intensity without the same lifetime change.
- A **photostationary state** is a steady state set by reaction rates, not thermal equilibrium. Its composition depends on wavelength, absorption and quantum yields.
- **Excimer:** an excited molecule paired with the same molecule in its ground state. **Exciplex:** an excited molecule paired with a different ground-state molecule.
- E-type delayed fluorescence uses reverse intersystem crossing (triplet → singlet). P-type uses triplet–triplet annihilation (two triplets combine).
- **Chemiluminescence** is light emitted by an excited species formed in a chemical reaction.
- **Representative photoreactions:**
  - trans-Stilbene ↔ cis-stilbene photoisomerization.
  - Excited alkene pairs may undergo photochemical \([2+2]\) cycloaddition; thermal selection rules differ.
  - Carbonyl \(n\to\pi^*\) excitation may cause Norrish-I α-cleavage (radical formation) or Norrish-II γ-H abstraction and fragmentation when the geometry allows it.

## 15. HPBOSE XII practical organic preparations [optional practical enrichment]

**Safety:** supervised school-lab preparations, not production procedures.

- Use microscale quantities, goggles and gloves.
- Use a hood for volatile / corrosive reagents; keep open flames away from organic compounds.
- Use teacher-approved neutralization and waste handling.

- Acetanilide
  - **Overall reaction / reagents:** \(C_6H_5NH_2+(CH_3CO)_2O\to C_6H_5NHCOCH_3+CH_3CO_2H\); acetic anhydride, controlled warming
  - **Work-up, crystallization and checkpoints:** Pour into water to destroy excess anhydride and precipitate product.
    - Cool, filter and wash.
    - Recrystallize from the least hot water needed.
    - Aniline is toxic; anhydride is corrosive.
    - Check dry mass and melting point; incomplete acetylation lowers purity.
- Dibenzalacetone
  - **Overall reaction / reagents:** \(2PhCHO+CH_3COCH_3\to PhCH=CHCOCH=CHPh+2H_2O\); dilute NaOH in ethanol/water, controlled stirring
  - **Work-up, crystallization and checkpoints:** Base-catalysed Claisen–Schmidt condensation forms a yellow solid.
    - Filter and wash until near-neutral.
    - Recrystallize from ethanol.
    - Control temperature and catalyst; too much base or reaction time can cause side reactions.
- p-Nitroacetanilide
  - **Overall reaction / reagents:** Acetanilide \(+HNO_3\to\) o-/p-nitroacetanilide (p major) \(+H_2O\); cold \(HNO_3/H_2SO_4\)
  - **Work-up, crystallization and checkpoints:** Add the nitrating mixture slowly while cooling (0–10°C), then quench on ice and filter.
    - Recrystallization from ethanol enriches the para product.
    - Nitration is exothermic and corrosive: use a hood, follow supervised addition, and never scale up.
- Aniline yellow (p-aminoazobenzene)
  - **Overall reaction / reagents:** \(C_6H_5N_2^+Cl^-+C_6H_5NH_2\to p\text{-}H_2NC_6H_4N=NC_6H_5+H^+\); diazotize aniline \(NaNO_2/HCl\), 0–5°C, then couple with aniline
  - **Work-up, crystallization and checkpoints:** Keep the mixture cold during diazotization.
    - Controlled, mildly acidic coupling limits diazoamino by-product.
    - Precipitate, wash and recrystallize as directed.
    - Aniline/diazonium reagents are toxic; do not dry diazonium salts.
- 2-Naphthol aniline dye
  - **Overall reaction / reagents:** \(C_6H_5N_2^+Cl^-+\beta\text{-naphthol}\to 1\text{-phenylazo-2-naphthol}+HCl\); diazotize aniline cold, couple in alkaline naphthol solution
  - **Work-up, crystallization and checkpoints:** Add diazonium slowly while stirring. pH controls naphthoxide coupling.
    - Filter the coloured solid, wash and recrystallize if assigned.
    - Avoid skin contact; the dye stains.
- Iodoform
  - **Overall reaction / reagents:** Haloform: \(RCOCH_3+3I_2+4NaOH\to RCOONa+CHI_3+3NaI+3H_2O\); acetone is a model substrate
  - **Work-up, crystallization and checkpoints:** Add iodine/base gradually and warm gently.
    - Yellow \(CHI_3\) forms.
    - Cool, filter, wash and recrystallize from a suitable solvent.
    - Ethanol first oxidizes to ethanal.
    - Iodine stains and irritates; base is caustic.
    - Use a hood and separate the waste.

### Practical yield and identity checklist

1. Weigh dry starting material; identify limiting reagent; calculate theoretical product moles from balanced equation.
2. Record actual dry mass; \(\%\ yield=100(m_{actual}/m_{theoretical})\).
3. Purify by suitable crystallization; do not report wet crystals as product yield.
4. Check identity/purity with melting range and a functional-group/TLC test where available.
5. **Common errors:**
   - Too much hot solvent (low yield); cooling too fast (small / impure crystals).
   - Too little washing leaves reagent contamination; too much washing can lose product.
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
