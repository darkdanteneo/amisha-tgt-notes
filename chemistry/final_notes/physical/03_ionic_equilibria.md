# 03. Ionic Equilibria(iii))

> - Equilibrium definitions: use activities.
> - Concentration formulae: dilute solutions near 25 °C unless stated.
> - At 25 °C, $K_w\approx1.00\times10^{-14}$ and $pK_w\approx14.00$.

## 1. Electrolytes, Arrhenius Theory, and Non-Ideality in Ionic Solutions

### 1.1 Classification of Electrolytes

- **Strong:** essentially complete ionization at ordinary dilute concentrations (HCl, NaOH, NaCl); conductivity depends on interionic effects, not small molecular $\alpha$.
- **Weak:** partial ionization; equilibrium concentration-dependent (CH$_3$COOH, NH$_3$, HF).
- **Moderate:** appreciable but incomplete ionization (e.g. H$_3$PO$_4$, H$_2$SO$_3$, some diprotic acids). Use measured constant for each step; do not assume complete or zero ionization.

### 1.2 Arrhenius Theory of Electrolytic Dissociation

- **Electrolyte in water:**
  - Mobile ions carry electric current.
  - Cations move to the cathode; anions move to the anode.
- **Degree of ionization** $\alpha$ = ionized analytical electrolyte units / total units.
  - $AB\rightleftharpoons A^++B^-$, initial concentration $C$:
  - $[AB]=C(1-\alpha)$; $[A^+]=[B^-]=C\alpha$.
- An Arrhenius acid produces $H^+$ in water (more accurately hydronium); an Arrhenius base produces $OH^-$. Neutralization forms water.

### 1.3 Limitations of Arrhenius Theory for Strong Electrolytes

- Complete-dissociation model alone: cannot explain concentration-dependent activity, strong-electrolyte conductance decrease with concentration, or nonaqueous acid/base behaviour.
- The modern model accounts for the ionic atmosphere: each ion is surrounded, on average, by an excess of oppositely charged ions. Interionic attraction affects activity and conductance.
- Equilibrium constants use activities. Arrhenius $\alpha$ is not a useful small ionized fraction for strong electrolytes.

## 2. Degree of Ionization ($\alpha$) and Ostwald's Dilution Law

### 2.1 Derivation of Ostwald's Dilution Law

- For weak 1:1 electrolyte $AB\rightleftharpoons A^++B^-$, formal concentration $C$ and dissociation $\alpha$:
  $$
  K=\frac{A^+}{[AB]}=\frac{C\alpha^2}{1-\alpha}.
  $$
- If $\alpha\ll1$, $1-\alpha\approx1$: $\alpha\approx\sqrt{K/C}$; ion concentration $C\alpha\approx\sqrt{KC}$.
- Weak monoprotic acid: use $K_a$; weak base: $K_b$. Approximation fails at high $\alpha$, very low $C$, or significant water autoionization/activity effects.

### 2.2 Comparison of Relative Strengths of Two Weak Acids at Equal Concentration

- Equal formal (total analytical) concentration: $\alpha\approx\sqrt{K_a/C}$; $\alpha_1/\alpha_2\approx\sqrt{K_{a1}/K_{a2}}$.
- Example: $K_{a1}=4K_{a2}$ → acid 1 ionizes about twice as much in weak-ionization limit.

### 2.3 Factors Affecting Degree of Ionization ($\alpha$)

- Weak electrolyte: dilution generally increases $\alpha$, but total ion concentration may fall.
- Higher $K_a/K_b$, solvent dielectric/polarity and solvation favour ion formation; temperature effect depends on ionization enthalpy.
- A common ion suppresses ionization by mass action. An inert electrolyte changes activity coefficients and may change the apparent concentration equilibrium.

### 2.4 Worked Example: Ostwald's Dilution Law

- For $0.100\ {\rm mol\,L^{-1}}$ acetic acid, $K_a=1.80\times10^{-5}\ {\rm mol\,L^{-1}}$, let $x=[H^+]=[A^-]$:
  $$
  K_a=\frac{x^2}{C-x};\qquad x\approx\sqrt{K_aC}
  =\sqrt{(1.80\times10^{-5})(0.100)}
  =1.34\times10^{-3}\ {\rm mol\,L^{-1}}.
  $$
- $\alpha=x/C=1.34\times10^{-3}/0.100=0.0134=1.34\%$; $\mathrm{pH}=-\log(1.34\times10^{-3})=2.87$.
- Check: $x/C=1.34\%<5\%$. Exact quadratic root $x=[-K_a+\sqrt{K_a^2+4K_aC}]/2=1.33\times10^{-3}\ {\rm mol\,L^{-1}}$, confirming estimate.

## 3. Acid–Base Theories, Auto-Ionization of Water ($K_w$), and the pH Scale

### 3.1 Review of Acid–Base Concepts (Context for Ionic Equilibria)

- Brønsted acid: $H^+$ donor; base: $H^+$ acceptor. Conjugates differ by one $H^+$: $HA/A^-$, $BH^+/B$.
- Lewis acid: electron-pair acceptor; Lewis base: electron-pair donor. Complexation: Lewis theory; aqueous pH: proton-transfer equilibria.

### 3.2 Ionization Constant and Ionic Product of Water ($K_w$)

- $2H_2O\rightleftharpoons H_3O^++OH^-$; $K_w=a_{H^+}a_{OH^-}$, approximately $H^+$ in dilute water.
- $K_aK_b=K_w$ for conjugate acid/base pair; $pK_a+pK_b=pK_w$.
- $K_w$: temperature-dependent. Neutral: $a_{H^+}=a_{OH^-}$; pH not always 7.

### 3.3 The pH Scale and Exact pH Calculations

- $\mathrm{pH}=-\log_{10}a_{H^+}$, $\mathrm{pOH}=-\log_{10}a_{OH^-}$, $\mathrm{pH+pOH}=pK_w$.
- **Strong monoprotic acid/base:** acid $[H^+]\approx C$; base $[OH^-]\approx C$.
  - If $C\sim10^{-7}\ {\rm M}$, include water ionization.
  - Acid: $[H^+]=(C+\sqrt{C^2+4K_w})/2$.
  - Base: $[OH^-]=(C+\sqrt{C^2+4K_w})/2$.
  - Do not simply set pH $=-\log C$.
- **Example:** $1.0\times10^{-3}\ {\rm M}$ HCl gives pH $=3.00$ at 25 °C (ideal dilute approximation). $1.0\times10^{-8}\ {\rm M}$ strong acid requires exact water contribution; $[H^+]\ne10^{-8}\ {\rm M}$.
- Very concentrated solutions: activity-based pH can lie outside 0–14.

### 3.4 Worked Example: Strong-Base pH

- $2.00\times10^{-3}\ {\rm mol\,L^{-1}}\ \mathrm{Ba(OH)_2}$ gives two hydroxides per formula unit:
  $$
  [OH^-]=2C=4.00\times10^{-3}\ {\rm mol\,L^{-1}},\quad
  \mathrm{pOH}=-\log(4.00\times10^{-3})=2.398,\quad
  \mathrm{pH}=14.000-2.398=11.602.
  $$
- At 25 °C, $[OH^-]/10^{-7}=4.0\times10^4$; water ionization negligible. pH: dimensionless; concentrations: mol L$^{-1}$.

## 4. Ionization of Weak Acids, Weak Bases, Polyprotic Acids, and Common Ion Effect

### 4.1 Monoprotic Weak Acids and Weak Bases

- Weak acid $HA\rightleftharpoons H^++A^-$: $K_a=H^+/[HA]$. For $C$ and small dissociation $x$, $[H^+]\approx x\approx\sqrt{K_aC}$; $\mathrm{pH}\approx\frac12(pK_a-\log C)$.
- Weak base $B+H_2O\rightleftharpoons BH^++OH^-$: $K_b=BH^+/[B]$; $[OH^-]\approx\sqrt{K_bC}$; $\mathrm{pOH}\approx\frac12(pK_b-\log C)$.
- **Example:** 0.10 M acetic acid, $K_a=1.8\times10^{-5}$: $[H^+]\approx1.34\times10^{-3}$ M, pH $\approx2.87$; $\alpha\approx0.0134$.

### 4.2 Polyprotic (Polybasic) Acids and Polyacidic Bases

- Stepwise dissociation: $H_2A\rightleftharpoons H^++HA^-$ ($K_{a1}$); $HA^-\rightleftharpoons H^++A^{2-}$ ($K_{a2}$); generally $K_{a1}>K_{a2}>\cdots$.
- Well-separated constants: first dissociation usually dominates pH; later steps set species fractions/buffer regions. Do not treat proton loss as one-step using $K_{a1}K_{a2}$.
- **Phosphate cue (25°C):** approximate $pK_{a1}=2.15,\ pK_{a2}=7.20,\ pK_{a3}=12.35$.
  - At pH 7.20, $[HPO_4^{2-}]/[H_2PO_4^-]=10^{pH-pK_{a2}}=1$.
  - $[PO_4^{3-}]/[HPO_4^{2-}]=10^{pH-pK_{a3}}\approx7.1\times10^{-6}$.
  - Use constant for matching proton-loss step. Near neutral pH: third proton loss negligible.
- Amphiprotic $HA^-$ in water: separated adjacent $K_a$, no dominant side equilibrium: $\mathrm{pH}\approx\frac12(pK_{a1}+pK_{a2})$.

### 4.3 Common Ion Effect in Ionization of Weak Acids and Bases

- Add $A^-$ to $HA$: $HA\rightleftharpoons H^++A^-$ shifts left. Add $BH^+$ to weak base $B$: protonation/ionization suppressed.
- **Example:** 0.10 M $HA$ + 0.10 M $A^-$, $pK_a=4.76$: $\mathrm{pH}\approx4.76$. Relative to 0.10 M acid alone (pH about 2.87), common ion greatly lowers $[H^+]$.

### 4.4 Worked Examples: Common Ion and Amphiprotic Ion

- **Common ion suppresses acid ionization.** For $0.100\ {\rm M}\ HA$ plus $0.100\ {\rm M}\ A^-$, $K_a=1.80\times10^{-5}\ {\rm mol\,L^{-1}}$:
  $$
  [H^+]\approx K_a\frac{[HA]}{[A^-]}
  =(1.80\times10^{-5})\frac{0.100}{0.100}
  =1.80\times10^{-5}\ {\rm mol\,L^{-1}};\quad \mathrm{pH}=4.745.
  $$
  - Both concentrations change only ≈$0.018\%$; initial values acceptable.
  - Acid alone: $[H^+]\approx\sqrt{K_aC}=1.34\times10^{-3}\ {\rm M}$, pH $2.87$.
  - Common ion lowers $[H^+]$ ≈$74$-fold.
- **Amphiprotic bicarbonate.** With $pK_{a1}=6.35,\ pK_{a2}=10.33$:
  $$
  \mathrm{pH}(HCO_3^-)\approx\tfrac12(pK_{a1}+pK_{a2})
  =\tfrac12(6.35+10.33)=8.34.
  $$
  Assumptions: dilute solution, well-separated adjacent $K_a$. Use $pK_{a1},pK_{a2}$, not $pK_{a2},pK_{a3}$.

## 5. Salt Hydrolysis and pH of Salt Solutions

### 5.1 General Concept of Salt Hydrolysis

- Hydrolysis: a salt ion reacts with water to form a weak acid or base, changing the solution's pH. This reaction is distinct from dissolving the salt into ions.
- $C$: salt concentration; $h$: fraction hydrolysed. Square-root formulas require $h\ll1$.

| Salt class | Hydrolysing ion / $K_h$ | Dilute pH shortcut (25°C) | Assumption |
|---|---|---|---|
| Strong acid + strong base | Neither; $K_h$ is too small to matter | $pH\approx pK_w/2$ | Neutral solution; include water at very high dilution |
| Weak acid + strong base | $A^-$; $K_h=K_w/K_a$ | $\tfrac12(pK_w+pK_a+\log C)$ | $h\ll1$, concentration approximation |
| Strong acid + weak base | $BH^+$; $K_h=K_w/K_b$ | $\tfrac12(pK_w-pK_b-\log C)$ | $h\ll1$, concentration approximation |
| Weak acid + weak base | Both; $K_h=K_w/(K_aK_b)$ | $\tfrac12(pK_w+pK_a-pK_b)$ | Equimolar salt; ideal dilute model |
| Amphiprotic intermediate $HA^-$ | Donates or accepts $H^+$ | $\tfrac12(pK_{a1}+pK_{a2})$ | Adjacent constants separated; no dominant side reaction |

- **Strong-acid/strong-base salt:** 0.100 M NaCl at 25 °C: neither ion hydrolyses appreciably, so $\mathrm{pH}\approx pK_w/2=14/2=7.00$.
- **Weak-acid/weak-base salt:** equimolar $\mathrm{NH_4F}$, with $pK_a(\mathrm{HF})=3.17$ and $pK_b(\mathrm{NH_3})=4.75$: $\mathrm{pH}\approx\tfrac12(14+3.17-4.75)=6.21$ (acidic); assumes an ideal dilute solution and the equimolar salt model.
- Non-small $h$: exact mass action. Apply each shortcut only under stated assumptions.

### 5.2 Class 1: Salt of Strong Acid + Strong Base (e.g., $\text{NaCl}, \text{KNO}_3$)

- Neither ion hydrolyses appreciably; ideal dilute water: pH $\approx pK_w/2$ (7.00 at 25 °C).

### 5.3 Class 2: Salt of Weak Acid + Strong Base (e.g., $\text{CH}_3\text{COONa}, \text{NaCN}$) — Anionic Hydrolysis

- $A^-+H_2O\rightleftharpoons HA+OH^-$; $K_h=K_w/K_a$.
- $K_h=HA/[A^-]$. For $C$ and $h\ll1$: $[OH^-]\approx\sqrt{K_hC}$, $h\approx\sqrt{K_h/C}$.
- Approximate pH relation: $\mathrm{pH}\approx\frac12(pK_w+pK_a+\log C)$ (with C in mol L$^{-1}$, ideal approximation).
- **Example:** 0.10 M sodium acetate, $K_a=1.8\times10^{-5}$. $K_h=5.56\times10^{-10}$; $[OH^-]\approx7.45\times10^{-6}$ M; pOH 5.13, pH 8.87.

### 5.4 Class 3: Salt of Strong Acid + Weak Base (e.g., $\text{NH}_4\text{Cl}, \text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-$) — Cationic Hydrolysis

- $BH^++H_2O\rightleftharpoons B+H_3O^+$; $K_h=K_w/K_b$.
- For small hydrolysis: $[H^+]\approx\sqrt{K_hC}$, $h\approx\sqrt{K_h/C}$, $\mathrm{pH}\approx\frac12(pK_w-pK_b-\log C)$.
- **Example:** 0.10 M NH$_4$Cl, $K_b(\mathrm{NH_3})=1.8\times10^{-5}$: $K_h=5.56\times10^{-10}$, $[H^+]=7.45\times10^{-6}$ M, pH $\approx5.13$.

### 5.5 Class 4: Salt of Weak Acid + Weak Base (e.g., $\text{CH}_3\text{COONH}_4, \text{NH}_4\text{CN}$) — Simultaneous Cationic & Anionic Hydrolysis

- For $BH^++A^-\rightleftharpoons B+HA$, $K_h=K_w/(K_aK_b)$.
- Equimolar ideal salt: $K_h=h^2/(1-h)^2$, $h=\sqrt{K_h}/(1+\sqrt{K_h})$; $h$ need not be small.
- $\mathrm{pH}\approx\frac12(pK_w+pK_a-pK_b)$ under ideal/equimolar assumptions. Acid/base strengths decide acidic/basic/near-neutral outcome.

### 5.6 Amphiprotic Salts (Salts of Polyprotic Acids, e.g., $\text{NaHCO}_3, \text{NaH}_2\text{PO}_4, \text{Na}_2\text{HPO}_4, \text{KHS}$)

- Amphiprotic ion: donates or accepts $H^+$. Intermediate $HA^-$: $\mathrm{pH}\approx\frac12(pK_{a1}+pK_{a2})$ under separated-constant/dilute assumptions.
- Bicarbonate: mildly basic (pH near $\frac12(pK_{a1}+pK_{a2})$); dihydrogen phosphate: mildly acidic. Use correct adjacent dissociation constants.

### 5.7 Worked Example: Non-Small Hydrolysis

- For $1.00\times10^{-3}\ {\rm mol\,L^{-1}}$ sodium phenoxide, take $K_a(\mathrm{phenol})=1.00\times10^{-10}\ {\rm mol\,L^{-1}}$, $K_w=1.00\times10^{-14}\ {\rm mol^2\,L^{-2}}$:
  $$
  K_h=K_w/K_a=1.00\times10^{-4}\ {\rm mol\,L^{-1}},\qquad
  K_h=\frac{C h^2}{1-h}.
  $$
- Solve $C h^2+K_hh-K_h=0$:
  $$
  h=\frac{-K_h+\sqrt{K_h^2+4CK_h}}{2C}
  =\frac{-1.00\times10^{-4}+
  \sqrt{(1.00\times10^{-4})^2+4(1.00\times10^{-3})(1.00\times10^{-4})}}
  {2.00\times10^{-3}}=0.270.
  $$
- $[OH^-]\approx Ch=2.70\times10^{-4}\ {\rm mol\,L^{-1}}$; $\mathrm{pOH}=3.568$, $\mathrm{pH}=10.432$ at 25 °C. Water's $10^{-7}\ {\rm M}$ contribution is too small to matter.
- Check: $h=27.0\%$, so the small-$h$ estimate $\sqrt{K_h/C}=0.316$ is not acceptable. Substitution gives $C h^2/(1-h)\approx1.00\times10^{-4}\ {\rm mol\,L^{-1}}$.

![Salt hydrolysis classes and buffer response](images/03_ionic_equilibria.svg)

## 6. Buffer Solutions

### 6.1 Definition and Classification of Buffers

- Buffer: resists pH change on small acid/base addition.
- Acidic buffer: weak acid $HA$ + soluble salt supplying $A^-$ (e.g. CH$_3$COOH/CH$_3$COONa).
- Basic buffer: weak base $B$ + salt supplying $BH^+$ (e.g. NH$_3$/NH$_4$Cl).
- Conjugate pair consumes added acid/base: $A^-+H^+\to HA$; $HA+OH^-\to A^-+H_2O$.

### 6.2 Derivation of the Henderson–Hasselbalch Equation

- Rearrange $K_a=H^+/[HA]$: $[H^+]=K_a[HA]/[A^-]$.
- Take $-\log_{10}$:
  $$
  \mathrm{pH}=pK_a+\log_{10}\frac{[A^-]}{[HA]}.
  $$
- For basic buffer: $\mathrm{pOH}=pK_b+\log([BH^+]/[B])$; equivalently $\mathrm{pH}=pK_a(BH^+)+\log([B]/[BH^+])$.
- **Example:** 0.20 mol acetate and 0.10 mol acetic acid in the same final volume; $pK_a=4.76$.
  - Initial pH: $4.76+\log2=5.06$.
  - After adding 0.010 mol strong acid: $A^-=0.190$ mol, $HA=0.110$ mol.
  - New pH: $4.76+\log(1.727)=5.00$.
  - Stoichiometry first → ratio.

### 6.3 Buffer Capacity ($\beta$), Buffer Range, and Dilution Effect

- Buffer range ≈ $pK_a\pm1$: $[A^-]/[HA]\approx0.1$–10.
- Buffer capacity $\beta=d n_{\rm strong\ base}/(V\,d\mathrm{pH})$; units: mol L$^{-1}$ per pH unit.
  - For a monoprotic buffer, $\beta=2.303C_TK_a[H^+]/(K_a+[H^+])^2$.
  - Maximum capacity near pH $=pK_a$; increases with total concentration $C_T=[HA]+[A^-]$.
- At fixed total buffer concentration $C_T$, ideal maximum capacity $\beta_{\max}\approx2.303C_T/4$.
- **Effect on a buffer:**
  - Dilution: little acid/base ratio change → pH nearly constant; buffer capacity decreases.
  - Large acid/base addition exhausts one component → Henderson–Hasselbalch no longer applies.

### 6.4 Worked Example: Buffer After Neutralization

- Start with $0.200\ {\rm mol}\ CH_3COO^-$ and $0.100\ {\rm mol}\ CH_3COOH$; add $0.0100\ {\rm mol}\ HCl$. Use $pK_a=4.76$.
- Neutralize first: $CH_3COO^-+H^+\to CH_3COOH$. Remaining $n(A^-)=0.190\ {\rm mol}$, $n(HA)=0.110\ {\rm mol}$.
- Same final volume → mole ratio:
  $$
  \mathrm{pH}=pK_a+\log\frac{n(A^-)}{n(HA)}
  =4.76+\log\frac{0.190}{0.110}=5.00.
  $$
- Before addition, $\mathrm{pH}=4.76+\log(0.200/0.100)=5.06$.
  - $0.0100$-mol strong-acid dose: pH decreases only $0.06$.
  - Both buffer components remain; ratio $1.73$ within useful $0.1$–10 range.
  - Assume ideal dilute behaviour; negligible volume change.

## 7. Solubility and Solubility Product ($K_{sp}$) of Sparingly Soluble Salts

### 7.1 Solubility Equilibria and $K_{sp}$–$S$ Relations

- For $A_mB_n(s)\rightleftharpoons mA+nB$, $K_{sp}=a_A^m a_B^n$; omit pure solid activity. In dilute solutions approximate activities by molar concentrations.
- If molar solubility in pure water is $s$: AB gives $K_{sp}=s^2$; AB$_2$ gives $K_{sp}=4s^3$; A$_2$B$_3$ gives $K_{sp}=108s^5$.
- **Example:** AgCl, $K_{sp}=1.8\times10^{-10}$: $s=\sqrt{K_{sp}}=1.34\times10^{-5}\ {\rm M}$ in pure water.

### 7.2 Factors Affecting Solubility of Sparingly Soluble Salts

- **Factors affecting solubility:**
  - Common ion: usually lowers solubility.
  - pH affects solubility if ion reacts with $H^+$ or $OH^-$.
  - Complexing ligands: can increase apparent solubility.
- Temperature effect depends on dissolution enthalpy; ionic strength changes activities. Non-dilute solutions: use activities in $K_{sp}$.
- Compare ion product $Q$ with $K_{sp}$: $Q<K_{sp}$, unsaturated/dissolution possible; $Q=K_{sp}$, saturated equilibrium; $Q>K_{sp}$, precipitation is thermodynamically favoured.
- **After mixing and dilution:** mix 50.0 mL of 0.0100 M AgNO$_3$ with 50.0 mL of 0.0100 M NaCl.
  - Each ion has $n=5.00\times10^{-4}$ mol in 0.100 L.
  - Thus $[Ag^+]=[Cl^-]=0.00500$ M and $Q=Ag^+=2.50\times10^{-5}\gg K_{sp}(AgCl)=1.8\times10^{-10}$: AgCl precipitates.
  - At equilibrium with solid present and equal residual ions, $[Ag^+]=[Cl^-]\approx\sqrt{K_{sp}}=1.34\times10^{-5}$ M.
  - Dilution first → compare $Q$ with $K_{sp}$.

![Mix, dilute, calculate the ion product, then compare with Ksp](images/03_qsp_decision.svg)

### 7.3 Selective (Fractional) Precipitation and Qualitative Inorganic Analysis Applications

- Precipitation onset: $Q=K_{sp}$. Calculate precipitant concentration thresholds; selective precipitation requires sufficiently different thresholds.
- **Example: chloride separation:** initially $[Ag^+]=[Pb^{2+}]=0.010\ {\rm M}$.
  - AgCl starts at $[Cl^-]\approx K_{sp}/[Ag^+]=1.8\times10^{-8}\ {\rm M}$.
  - For PbCl$_2$, $K_{sp}\approx1.6\times10^{-5}=[\mathrm{Pb}^{2+}][\mathrm{Cl}^-]^2$.
  - Its onset is $[Cl^-]\approx\sqrt{1.6\times10^{-5}/0.010}=0.040\ {\rm M}$.
  - AgCl precipitates first; filter before increasing chloride to precipitate PbCl$_2$.
- Real separation: account for activity, complexation, co-precipitation and finite reagent addition.

### 7.4 Worked Example: $K_{sp}$ with a Common Ion

- AgCl dissolves as $AgCl(s)\rightleftharpoons Ag^++Cl^-$. In $0.100\ {\rm mol\,L^{-1}}$ NaCl, let its molar solubility be $s$:
  $$
  K_{sp}=s(0.100+s)=1.80\times10^{-10}\ {\rm mol^2\,L^{-2}}.
  $$
- Since $s\ll0.100$, $s\approx K_{sp}/0.100=1.80\times10^{-9}\ {\rm mol\,L^{-1}}$. Exact positive root $s=[-0.100+\sqrt{0.100^2+4K_{sp}}]/2$ gives the same rounded value.
- Check: $s/[Cl^-]_0=1.8\times10^{-8}\ll0.05$, so neglecting $s$ in $0.100+s$ is valid. Compare $Q$, not $K_{sp}$, to assess precipitation in a mixed solution.

## Additional concepts and applications

### $K_c$, $K_p$, reaction quotient and shifts

- For $aA+bB\rightleftharpoons cC+dD$, write the equilibrium constants as:
  $$
  K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b};\qquad
  K_p=\frac{p_C^cp_D^d}{p_A^ap_B^b}.
  $$
  - Omit pure solids/liquids.
  - Use equilibrium activities/concentrations, not initial values.
  - For an ideal-gas mixture, $K_x=\dfrac{x_C^cx_D^d}{x_A^ax_B^b}$ and $K_p=K_xP^{\Delta n_g}=K_c(RT)^{\Delta n_g}$.
  - $\Delta n_g=\sum\nu_{g,prod}-\sum\nu_{g,react}$.
  - Compact relations require consistent standard states.
  - Rigorous thermodynamics: dimensionless activities.
- Reaction quotient $Q$: same form as $K$, using current amounts; system may be away from equilibrium.
  - $Q<K$: net forward.
  - $Q>K$: net reverse.
  - $Q=K$: equilibrium.
- **Example.** For $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$, $K_c=[NH_3]^2/([N_2][H_2]^3)$. If $[N_2]=0.10$ M, $[H_2]=0.50$ M and $[NH_3]=0.20$ M, then $Q=0.20^2/(0.10\times0.50^3)=3.2$. If $K_c=0.80$, $Q>K$: mixture shifts left.
- **Le Chatelier's principle:** a system shifts to reduce an imposed change.
  - Add reactant/remove product → forward; add product/remove reactant → reverse.
  - Compression (lower volume) favours the side with fewer gas moles. If both sides have the same number of gas moles, ideal-gas pressure change does not shift equilibrium.
  - Raise temperature → endothermic direction; temperature alone changes $K$ among these changes.
  - Catalyst speeds both directions; $K$, equilibrium position and $\Delta G^\circ$ unchanged.
  - Adding an inert gas at fixed volume does not change the reacting gases' partial pressures, so there is no ideal-gas shift.
  - At fixed total pressure, adding an inert gas increases volume. The reaction may then shift toward the side with more gas moles.

