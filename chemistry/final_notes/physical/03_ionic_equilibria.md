# 03. Ionic Equilibria (Syllabus 1(c)(iii))

> - Use activities in equilibrium definitions.
> - Concentration formulae assume dilute solutions near 25 °C unless noted.
> - At 25 °C, \(K_w\approx1.00\times10^{-14}\) and \(pK_w\approx14.00\).

## 1. Electrolytes, Arrhenius Theory, and Non-Ideality in Ionic Solutions

### 1.1 Classification of Electrolytes

- **Strong:** essentially complete ionization at ordinary dilute concentrations (HCl, NaOH, NaCl); conductivity depends on interionic effects, not a small molecular \(\alpha\).
- **Weak:** partial ionization; equilibrium shifts with concentration (CH\(_3\)COOH, NH\(_3\), HF).
- **Moderate:** noticeable but incomplete ionization (e.g. H\(_3\)PO\(_4\), H\(_2\)SO\(_3\), some diprotic acids). Use the measured constant for each ionization step. Do not assume ionization is complete or absent.

### 1.2 Arrhenius Theory of Electrolytic Dissociation

- **Electrolyte in water:**
  - Produces mobile ions; current is carried by ions.
  - Cations migrate to the cathode; anions migrate to the anode.
- **Degree of ionization** \(\alpha\): fraction of analytical electrolyte units ionized.
  - For \(AB\rightleftharpoons A^++B^-\) with initial concentration \(C\):
  - \([AB]=C(1-\alpha)\); \([A^+]=[B^-]=C\alpha\).
- An Arrhenius acid produces \(H^+\) (more accurately, hydronium). A base produces \(OH^-\). Neutralization combines them to form water.

### 1.3 Limitations of Arrhenius Theory for Strong Electrolytes

- Complete-dissociation model alone cannot explain concentration-dependent ionic activity, strong electrolyte conductance decrease with concentration, or acid/base behaviour in nonaqueous solvents.
- In modern treatment, ions interact through an ionic atmosphere; equilibrium constants are activity-based. Arrhenius \(\alpha\) is not a useful small fraction for strong electrolytes.

## 2. Degree of Ionization (\(\alpha\)) and Ostwald's Dilution Law

### 2.1 Derivation of Ostwald's Dilution Law

- For weak 1:1 electrolyte \(AB\rightleftharpoons A^++B^-\), formal concentration \(C\) and dissociation \(\alpha\):
  \[
  K=\frac{[A^+][B^-]}{[AB]}=\frac{C\alpha^2}{1-\alpha}.
  \]
- If \(\alpha\ll1\), \(1-\alpha\approx1\): \(\alpha\approx\sqrt{K/C}\); ion concentration \(C\alpha\approx\sqrt{KC}\).
- For weak monoprotic acid \(HA\), substitute \(K_a\); weak base uses \(K_b\). This approximation fails at high \(\alpha\), very low \(C\), or where water autoionization/activity effects matter.

### 2.2 Comparison of Relative Strengths of Two Weak Acids at Equal Concentration

- At the same formal (total analytical) concentration, \(\alpha\approx\sqrt{K_a/C}\). So \(\alpha_1/\alpha_2\approx\sqrt{K_{a1}/K_{a2}}\).
- Example: if \(K_{a1}=4K_{a2}\), acid 1 ionizes about twice as much in the weak-ionization limit.

### 2.3 Factors Affecting Degree of Ionization (\(\alpha\))

- Dilution generally increases \(\alpha\) for weak electrolyte; total ion amount per unit volume can still fall.
- Higher \(K_a/K_b\), solvent dielectric/polarity and solvation favour ion formation; temperature effect follows the ionization enthalpy.
- Common ion suppresses ionization by mass action; added inert electrolyte changes activity coefficients and may alter apparent concentration equilibrium.

### 2.4 Worked Example: Ostwald's Dilution Law

- For \(0.100\ {\rm mol\,L^{-1}}\) acetic acid, \(K_a=1.80\times10^{-5}\ {\rm mol\,L^{-1}}\), let \(x=[H^+]=[A^-]\):
  \[
  K_a=\frac{x^2}{C-x};\qquad x\approx\sqrt{K_aC}
  =\sqrt{(1.80\times10^{-5})(0.100)}
  =1.34\times10^{-3}\ {\rm mol\,L^{-1}}.
  \]
- \(\alpha=x/C=1.34\times10^{-3}/0.100=0.0134=1.34\%\); \(\mathrm{pH}=-\log(1.34\times10^{-3})=2.87\).
- Approximation check: \(x/C=1.34\%<5\%\). Exact quadratic root \(x=[-K_a+\sqrt{K_a^2+4K_aC}]/2=1.33\times10^{-3}\ {\rm mol\,L^{-1}}\), confirming the estimate.

## 3. Acid–Base Theories, Auto-Ionization of Water (\(K_w\)), and the pH Scale

### 3.1 Review of Acid–Base Concepts (Context for Ionic Equilibria)

- Brønsted acid donates \(H^+\); base accepts \(H^+\). Conjugates differ by one proton: \(HA/A^-\), \(BH^+/B\).
- Lewis acid accepts an electron pair; Lewis base donates one. Useful for complexation, but aqueous pH calculations use proton-transfer equilibria.

### 3.2 Ionization Constant and Ionic Product of Water (\(K_w\))

- \(2H_2O\rightleftharpoons H_3O^++OH^-\); \(K_w=a_{H^+}a_{OH^-}\), approximately \([H^+][OH^-]\) in dilute water.
- \(K_aK_b=K_w\) for conjugate acid/base pair; \(pK_a+pK_b=pK_w\).
- \(K_w\) changes with temperature. Neutral means \(a_{H^+}=a_{OH^-}\), not always pH 7.

### 3.3 The pH Scale and Exact pH Calculations

- \(\mathrm{pH}=-\log_{10}a_{H^+}\), \(\mathrm{pOH}=-\log_{10}a_{OH^-}\), \(\mathrm{pH+pOH}=pK_w\).
- **Strong monoprotic acid/base:** acid concentration \(C\) gives \([H^+]\approx C\); strong base gives \([OH^-]\approx C\).
  - If \(C\) is comparable to \(10^{-7}\ {\rm M}\), include water ionization.
  - Acid: \([H^+]=(C+\sqrt{C^2+4K_w})/2\).
  - Base: \([OH^-]=(C+\sqrt{C^2+4K_w})/2\).
  - Do not just set pH \(=-\log C\).
- **Example:** \(1.0\times10^{-3}\ {\rm M}\) HCl gives pH \(=3.00\) at 25 °C (ideal dilute approximation). \(1.0\times10^{-8}\ {\rm M}\) strong acid requires exact water contribution; \([H^+]\ne10^{-8}\ {\rm M}\).
- Very concentrated solutions: pH is activity-based and can lie outside the simple 0–14 concentration mnemonic.

### 3.4 Worked Example: Strong-Base pH

- \(2.00\times10^{-3}\ {\rm mol\,L^{-1}}\ \mathrm{Ba(OH)_2}\) gives two hydroxides per formula unit:
  \[
  [OH^-]=2C=4.00\times10^{-3}\ {\rm mol\,L^{-1}},\quad
  \mathrm{pOH}=-\log(4.00\times10^{-3})=2.398,\quad
  \mathrm{pH}=14.000-2.398=11.602.
  \]
- At 25 °C, \([OH^-]/10^{-7}=4.0\times10^4\); water ionization is too small to matter. pH has no units; concentrations are in mol L\(^{-1}\).

## 4. Ionization of Weak Acids, Weak Bases, Polyprotic Acids, and Common Ion Effect

### 4.1 Monoprotic Weak Acids and Weak Bases

- Weak acid \(HA\rightleftharpoons H^++A^-\): \(K_a=[H^+][A^-]/[HA]\). For \(C\) and small dissociation \(x\), \([H^+]\approx x\approx\sqrt{K_aC}\); \(\mathrm{pH}\approx\frac12(pK_a-\log C)\).
- Weak base \(B+H_2O\rightleftharpoons BH^++OH^-\): \(K_b=[BH^+][OH^-]/[B]\); \([OH^-]\approx\sqrt{K_bC}\); \(\mathrm{pOH}\approx\frac12(pK_b-\log C)\).
- **Example:** 0.10 M acetic acid, \(K_a=1.8\times10^{-5}\): \([H^+]\approx1.34\times10^{-3}\) M, pH \(\approx2.87\); \(\alpha\approx0.0134\).

### 4.2 Polyprotic (Polybasic) Acids and Polyacidic Bases

- Dissociation is stepwise: \(H_2A\rightleftharpoons H^++HA^-\) (\(K_{a1}\)); \(HA^-\rightleftharpoons H^++A^{2-}\) (\(K_{a2}\)); generally \(K_{a1}>K_{a2}>\cdots\).
- When constants are well separated, pH is usually dominated by first dissociation; later steps set species fractions/buffer regions. Do not multiply \(K_{a1}K_{a2}\) as if proton loss were one-step.
- **Phosphate cue (25°C):** approximate \(pK_{a1}=2.15,\ pK_{a2}=7.20,\ pK_{a3}=12.35\).
  - At pH 7.20, \([HPO_4^{2-}]/[H_2PO_4^-]=10^{pH-pK_{a2}}=1\).
  - \([PO_4^{3-}]/[HPO_4^{2-}]=10^{pH-pK_{a3}}\approx7.1\times10^{-6}\).
  - Use the constant for the matching proton-loss step. Near neutral pH, the third proton loss is too small to matter.
- Amphiprotic intermediate \(HA^-\) in water: if adjacent \(K_a\)'s are separated and no other equilibria dominate, \(\mathrm{pH}\approx\frac12(pK_{a1}+pK_{a2})\).

### 4.3 Common Ion Effect in Ionization of Weak Acids and Bases

- Adding \(A^-\) to \(HA\) shifts \(HA\rightleftharpoons H^++A^-\) left; adding \(BH^+\) to weak base \(B\) suppresses its protonation/ionization.
- **Example:** 0.10 M \(HA\) + 0.10 M \(A^-\), \(pK_a=4.76\): \(\mathrm{pH}\approx4.76\). Relative to 0.10 M acid alone (pH about 2.87), common ion greatly lowers \([H^+]\).

### 4.4 Worked Examples: Common Ion and Amphiprotic Ion

- **Common ion suppresses acid ionization.** For \(0.100\ {\rm M}\ HA\) plus \(0.100\ {\rm M}\ A^-\), \(K_a=1.80\times10^{-5}\ {\rm mol\,L^{-1}}\):
  \[
  [H^+]\approx K_a\frac{[HA]}{[A^-]}
  =(1.80\times10^{-5})\frac{0.100}{0.100}
  =1.80\times10^{-5}\ {\rm mol\,L^{-1}};\quad \mathrm{pH}=4.745.
  \]
  - Both concentrations change by only about \(0.018\%\); treating them as initial values is safe.
  - Acid alone: \([H^+]\approx\sqrt{K_aC}=1.34\times10^{-3}\ {\rm M}\), pH \(2.87\).
  - The common ion lowers \([H^+]\) about \(74\)-fold.
- **Amphiprotic bicarbonate.** With \(pK_{a1}=6.35,\ pK_{a2}=10.33\):
  \[
  \mathrm{pH}(HCO_3^-)\approx\tfrac12(pK_{a1}+pK_{a2})
  =\tfrac12(6.35+10.33)=8.34.
  \]
  This approximation assumes a dilute solution and well-separated adjacent \(K_a\)'s; use \(pK_{a1},pK_{a2}\), not \(pK_{a2},pK_{a3}\).

## 5. Salt Hydrolysis and pH of Salt Solutions

### 5.1 General Concept of Salt Hydrolysis

- Hydrolysis occurs when a salt ion reacts with water and forms a weak acid or base. This differs from the salt simply dissolving into ions.
- Let \(C\) be salt concentration and \(h\) fraction hydrolysed. Check \(h\ll1\) before using square-root formulas.

| Salt class | Hydrolysing ion / \(K_h\) | Dilute pH shortcut (25°C) | Assumption |
|---|---|---|---|
| Strong acid + strong base | Neither; \(K_h\) is too small to matter | \(pH\approx pK_w/2\) | Neutral solution; include water at very high dilution |
| Weak acid + strong base | \(A^-\); \(K_h=K_w/K_a\) | \(\tfrac12(pK_w+pK_a+\log C)\) | \(h\ll1\), concentration approximation |
| Strong acid + weak base | \(BH^+\); \(K_h=K_w/K_b\) | \(\tfrac12(pK_w-pK_b-\log C)\) | \(h\ll1\), concentration approximation |
| Weak acid + weak base | Both; \(K_h=K_w/(K_aK_b)\) | \(\tfrac12(pK_w+pK_a-pK_b)\) | Equimolar salt; ideal dilute model |
| Amphiprotic intermediate \(HA^-\) | Donates or accepts \(H^+\) | \(\tfrac12(pK_{a1}+pK_{a2})\) | Adjacent constants separated; no dominant side reaction |

- **Strong-acid/strong-base salt:** 0.100 M NaCl at 25 °C: neither ion hydrolyses appreciably, so \(\mathrm{pH}\approx pK_w/2=14/2=7.00\).
- **Weak-acid/weak-base salt:** equimolar \(\mathrm{NH_4F}\), with \(pK_a(\mathrm{HF})=3.17\) and \(pK_b(\mathrm{NH_3})=4.75\): \(\mathrm{pH}\approx\tfrac12(14+3.17-4.75)=6.21\) (acidic); assumes an ideal dilute solution and the equimolar salt model.
- Use the exact mass-action relation when \(h\) is not small; do not use a row's shortcut outside its stated assumptions.

### 5.2 Class 1: Salt of Strong Acid + Strong Base (e.g., \(\text{NaCl}, \text{KNO}_3\))

- Neither ion hydrolyses appreciably; pH \(\approx pK_w/2\) (7.00 at 25 °C) in ideal dilute water.

### 5.3 Class 2: Salt of Weak Acid + Strong Base (e.g., \(\text{CH}_3\text{COONa}, \text{NaCN}\)) — Anionic Hydrolysis

- \(A^-+H_2O\rightleftharpoons HA+OH^-\); \(K_h=K_w/K_a\).
- \(K_h=[HA][OH^-]/[A^-]\). For \(C\) and \(h\ll1\): \([OH^-]\approx\sqrt{K_hC}\), \(h\approx\sqrt{K_h/C}\).
- Approximate pH relation: \(\mathrm{pH}\approx\frac12(pK_w+pK_a+\log C)\) (with C in mol L\(^{-1}\), ideal approximation).
- **Example:** 0.10 M sodium acetate, \(K_a=1.8\times10^{-5}\). \(K_h=5.56\times10^{-10}\); \([OH^-]\approx7.45\times10^{-6}\) M; pOH 5.13, pH 8.87.

### 5.4 Class 3: Salt of Strong Acid + Weak Base (e.g., \(\text{NH}_4\text{Cl}, \text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-\)) — Cationic Hydrolysis

- \(BH^++H_2O\rightleftharpoons B+H_3O^+\); \(K_h=K_w/K_b\).
- For small hydrolysis: \([H^+]\approx\sqrt{K_hC}\), \(h\approx\sqrt{K_h/C}\), \(\mathrm{pH}\approx\frac12(pK_w-pK_b-\log C)\).
- **Example:** 0.10 M NH\(_4\)Cl, \(K_b(\mathrm{NH_3})=1.8\times10^{-5}\): \(K_h=5.56\times10^{-10}\), \([H^+]=7.45\times10^{-6}\) M, pH \(\approx5.13\).

### 5.5 Class 4: Salt of Weak Acid + Weak Base (e.g., \(\text{CH}_3\text{COONH}_4, \text{NH}_4\text{CN}\)) — Simultaneous Cationic & Anionic Hydrolysis

- For \(BH^++A^-\rightleftharpoons B+HA\), \(K_h=K_w/(K_aK_b)\).
- Equimolar ideal salt: \(K_h=h^2/(1-h)^2\), so \(h=\sqrt{K_h}/(1+\sqrt{K_h})\); not necessarily small.
- \(\mathrm{pH}\approx\frac12(pK_w+pK_a-pK_b)\) under ideal/equimolar assumptions. Acid/base strengths decide acidic/basic/near-neutral outcome.

### 5.6 Amphiprotic Salts (Salts of Polyprotic Acids, e.g., \(\text{NaHCO}_3, \text{NaH}_2\text{PO}_4, \text{Na}_2\text{HPO}_4, \text{KHS}\))

- An amphiprotic ion can donate or accept \(H^+\). For intermediate \(HA^-\), \(\mathrm{pH}\approx\frac12(pK_{a1}+pK_{a2})\) under separated-constant/dilute assumptions.
- Thus bicarbonate is mildly basic (pH near \(\frac12(pK_{a1}+pK_{a2})\)); dihydrogen phosphate is mildly acidic. Use the correct adjacent dissociation constants.

### 5.7 Worked Example: Non-Small Hydrolysis

- For \(1.00\times10^{-3}\ {\rm mol\,L^{-1}}\) sodium phenoxide, take \(K_a(\mathrm{phenol})=1.00\times10^{-10}\ {\rm mol\,L^{-1}}\), \(K_w=1.00\times10^{-14}\ {\rm mol^2\,L^{-2}}\):
  \[
  K_h=K_w/K_a=1.00\times10^{-4}\ {\rm mol\,L^{-1}},\qquad
  K_h=\frac{C h^2}{1-h}.
  \]
- Solve \(C h^2+K_hh-K_h=0\):
  \[
  h=\frac{-K_h+\sqrt{K_h^2+4CK_h}}{2C}
  =\frac{-1.00\times10^{-4}+
  \sqrt{(1.00\times10^{-4})^2+4(1.00\times10^{-3})(1.00\times10^{-4})}}
  {2.00\times10^{-3}}=0.270.
  \]
- \([OH^-]\approx Ch=2.70\times10^{-4}\ {\rm mol\,L^{-1}}\); \(\mathrm{pOH}=3.568\), \(\mathrm{pH}=10.432\) at 25 °C. Water's \(10^{-7}\ {\rm M}\) contribution is too small to matter.
- Check: \(h=27.0\%\), so the small-\(h\) estimate \(\sqrt{K_h/C}=0.316\) is not acceptable. Substitution gives \(C h^2/(1-h)\approx1.00\times10^{-4}\ {\rm mol\,L^{-1}}\).

![Salt hydrolysis classes and buffer response](images/03_ionic_equilibria.svg)

## 6. Buffer Solutions

### 6.1 Definition and Classification of Buffers

- Buffer resists pH change when small acid/base is added.
- Acidic buffer: weak acid \(HA\) + soluble salt supplying \(A^-\) (e.g. CH\(_3\)COOH/CH\(_3\)COONa).
- Basic buffer: weak base \(B\) + salt supplying \(BH^+\) (e.g. NH\(_3\)/NH\(_4\)Cl).
- Conjugate pair consumes added reagent: \(A^-+H^+\to HA\); \(HA+OH^-\to A^-+H_2O\).

### 6.2 Derivation of the Henderson–Hasselbalch Equation

- From \(K_a=[H^+][A^-]/[HA]\), rearrange: \([H^+]=K_a[HA]/[A^-]\).
- Taking \(-\log_{10}\):
  \[
  \mathrm{pH}=pK_a+\log_{10}\frac{[A^-]}{[HA]}.
  \]
- For basic buffer: \(\mathrm{pOH}=pK_b+\log([BH^+]/[B])\); equivalently \(\mathrm{pH}=pK_a(BH^+)+\log([B]/[BH^+])\).
- **Example:** 0.20 mol acetate and 0.10 mol acetic acid in the same final volume; \(pK_a=4.76\).
  - Initial pH: \(4.76+\log2=5.06\).
  - After adding 0.010 mol strong acid: \(A^-=0.190\) mol, \(HA=0.110\) mol.
  - New pH: \(4.76+\log(1.727)=5.00\).
  - Use stoichiometry first, then the ratio.

### 6.3 Buffer Capacity (\(\beta\)), Buffer Range, and Dilution Effect

- Buffer range is about \(pK_a\pm1\), where \([A^-]/[HA]\approx0.1\)–10.
- Buffer capacity \(\beta=d n_{\rm strong\ base}/(V\,d\mathrm{pH})\); units: mol L\(^{-1}\) per pH unit.
  - For a monoprotic buffer, \(\beta=2.303C_TK_a[H^+]/(K_a+[H^+])^2\).
  - Capacity is greatest near pH \(=pK_a\) and increases with total concentration \(C_T=[HA]+[A^-]\).
- At fixed total buffer concentration \(C_T\), ideal maximum capacity \(\beta_{\max}\approx2.303C_T/4\).
- **Effect on a buffer:**
  - Dilution changes the acid/base ratio little, so pH stays about the same. Buffer capacity falls.
  - A large acid or base addition uses up one component. The Henderson–Hasselbalch equation then no longer applies.

### 6.4 Worked Example: Buffer After Neutralization

- Start with \(0.200\ {\rm mol}\ CH_3COO^-\) and \(0.100\ {\rm mol}\ CH_3COOH\); add \(0.0100\ {\rm mol}\ HCl\). Use \(pK_a=4.76\).
- Neutralize first: \(CH_3COO^-+H^+\to CH_3COOH\). Remaining \(n(A^-)=0.190\ {\rm mol}\), \(n(HA)=0.110\ {\rm mol}\).
- Both share the final volume, so use mole ratio:
  \[
  \mathrm{pH}=pK_a+\log\frac{n(A^-)}{n(HA)}
  =4.76+\log\frac{0.190}{0.110}=5.00.
  \]
- Before addition, \(\mathrm{pH}=4.76+\log(0.200/0.100)=5.06\).
  - The \(0.0100\)-mol strong-acid dose lowers pH by only \(0.06\).
  - Both buffer components remain; ratio \(1.73\) is within the useful \(0.1\)–10 range.
  - Assume ideal dilute behaviour and negligible volume change.

## 7. Solubility and Solubility Product (\(K_{sp}\)) of Sparingly Soluble Salts

### 7.1 Solubility Equilibria and \(K_{sp}\)–\(S\) Relations

- For \(A_mB_n(s)\rightleftharpoons mA+nB\), \(K_{sp}=a_A^m a_B^n\); omit pure solid activity. In dilute solutions approximate activities by molar concentrations.
- If molar solubility in pure water is \(s\): AB gives \(K_{sp}=s^2\); AB\(_2\) gives \(K_{sp}=4s^3\); A\(_2\)B\(_3\) gives \(K_{sp}=108s^5\).
- **Example:** AgCl, \(K_{sp}=1.8\times10^{-10}\): \(s=\sqrt{K_{sp}}=1.34\times10^{-5}\ {\rm M}\) in pure water.

### 7.2 Factors Affecting Solubility of Sparingly Soluble Salts

- **Factors affecting solubility:**
  - A common ion usually lowers solubility.
  - pH changes solubility when an ion reacts with \(H^+\) or \(OH^-\).
  - Complexing ligands can increase apparent solubility.
- Temperature follows dissolution enthalpy; ionic strength changes activities. Use \(K_{sp}\) with activities for non-dilute conditions.
- Compare ion product \(Q\) with \(K_{sp}\): \(Q<K_{sp}\), unsaturated/dissolution possible; \(Q=K_{sp}\), saturated equilibrium; \(Q>K_{sp}\), precipitation is thermodynamically favoured.
- **After mixing and dilution:** mix 50.0 mL of 0.0100 M AgNO\(_3\) with 50.0 mL of 0.0100 M NaCl.
  - Each ion has \(n=5.00\times10^{-4}\) mol in 0.100 L.
  - Thus \([Ag^+]=[Cl^-]=0.00500\) M and \(Q=[Ag^+][Cl^-]=2.50\times10^{-5}\gg K_{sp}(AgCl)=1.8\times10^{-10}\): AgCl precipitates.
  - At equilibrium with solid present and equal residual ions, \([Ag^+]=[Cl^-]\approx\sqrt{K_{sp}}=1.34\times10^{-5}\) M.
  - Apply dilution before comparing \(Q\) with \(K_{sp}\).

![Mix, dilute, calculate the ion product, then compare with Ksp](images/03_qsp_decision.svg)

### 7.3 Selective (Fractional) Precipitation and Qualitative Inorganic Analysis Applications

- Precipitation begins when \(Q=K_{sp}\). Calculate the precipitating ion concentration threshold for each salt; selective precipitation requires a useful difference between thresholds.
- **Example: chloride separation:** initially \([Ag^+]=[Pb^{2+}]=0.010\ {\rm M}\).
  - AgCl starts at \([Cl^-]\approx K_{sp}/[Ag^+]=1.8\times10^{-8}\ {\rm M}\).
  - For PbCl\(_2\), \(K_{sp}\approx1.6\times10^{-5}=[Pb^{2+}][Cl^-]^2\).
  - Its onset is \([Cl^-]\approx\sqrt{1.6\times10^{-5}/0.010}=0.040\ {\rm M}\).
  - AgCl precipitates first; filter before increasing chloride to precipitate PbCl\(_2\).
- Real separation must account for activity, complexation, co-precipitation, and finite reagent addition.

### 7.4 Worked Example: \(K_{sp}\) with a Common Ion

- AgCl dissolves as \(AgCl(s)\rightleftharpoons Ag^++Cl^-\). In \(0.100\ {\rm mol\,L^{-1}}\) NaCl, let its molar solubility be \(s\):
  \[
  K_{sp}=s(0.100+s)=1.80\times10^{-10}\ {\rm mol^2\,L^{-2}}.
  \]
- Since \(s\ll0.100\), \(s\approx K_{sp}/0.100=1.80\times10^{-9}\ {\rm mol\,L^{-1}}\). Exact positive root \(s=[-0.100+\sqrt{0.100^2+4K_{sp}}]/2\) gives the same rounded value.
- Check: \(s/[Cl^-]_0=1.8\times10^{-8}\ll0.05\), so neglecting \(s\) in \(0.100+s\) is valid. Compare \(Q\), not \(K_{sp}\), to assess precipitation in a mixed solution.

### Syllabus check

- **Covered:**
  - Electrolyte strengths and Arrhenius limits; \(\alpha\), Ostwald law/factors.
  - \(K_a,K_b,K_w\), pH; weak/polyprotic acids/bases and common ion.
  - All four salt-hydrolysis classes and amphiprotic ions (\(K_h,h,\mathrm{pH}\)).
  - Buffer derivation/capacity/range; \(K_{sp}\), solubility factors, \(Q\) test and fractional precipitation.
- **Diagram:** [hydrolysis classes and buffer response](images/03_ionic_equilibria.svg).
- **Application patterns:** weak-acid pH/\(\alpha\); strong acid/base stoichiometry; hydrolysis pH; buffer after neutralization; solubility/common-ion/precipitation-onset calculations.

### Local sources and outline

- [Syllabus checklist](../../physical_outline/SYLLABUS_COVERAGE.md#iii-ionic-equilibria)
- [Detailed topic outline and source map](../../physical_outline/03_ionic_equilibria.md)
- [Local ionic-equilibria source summary](../../extracted_reference/03_physical_chemistry/02_Ionic_Equilibrium_and_Electrochemistry.md)
- [LibreTexts electrolyte solutions](../../raw_data/03_physical_chemistry/lt_devoe_thermo/11_10_Electrolyte_Solutions.md)
- [NCERT Solutions and Electrochemistry](../../raw_data/03_physical_chemistry/ncert_12_part1/lech101.pdf); [conductance/Kohlrausch application topics](../../raw_data/03_physical_chemistry/specialized_topics/Kohlrausch's_Law.md)
