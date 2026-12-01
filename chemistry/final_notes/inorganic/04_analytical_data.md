# 04. Introductory analytical chemistry

**Method:** choose test/rule → state assumptions → calculate. Separate random uncertainty from systematic bias.

## 1. Errors, accuracy and precision

- **Accuracy and precision:**
  - Accuracy: closeness to a reference value.
  - Precision: agreement among replicate measurements.
  - Precision does not exclude shared systematic bias.
- **Systematic error:** consistent shift from calibration, blank, method, matrix or endpoint; check standards, blanks, recovery spikes, independent method.
- **Random error:** unpredictable variation; estimate via independent repeats, SD, confidence intervals.
- **Gross error:** mistake, e.g. wrong dilution / transcription; investigate and document.
- **Replication:** random uncertainty ↓; shared bias remains.
  - Repeatability: same defined conditions.
  - Reproducibility: changed conditions.
- **Error calculations:**
  $$e=x-x_{ref},\quad e_{rel}=\frac{e}{x_{ref}},\quad \%e_{rel}=100e_{rel}$$

- **Bias example:** burette consistently delivers `0.20 mL` too much → true `25.00 mL` endpoint gives titres near `25.20 mL`: precise, biased. Repeats reduce random scatter, not calibration bias; check traceable volume standard or blank.

## 2. Descriptive statistics and confidence interval

For $n$ independent results $x_i$:

$$\bar{x}=\frac{\sum x_i}{n},\qquad s^2=\frac{\sum(x_i-\bar{x})^2}{n-1},\qquad s=\sqrt{s^2}$$
$$d=\frac{\sum|x_i-\bar{x}|}{n},\qquad \mathrm{RSD}=100\frac{s}{|\bar{x}|},\qquad SE(\bar{x})=\frac{s}{\sqrt n}$$

- Units: $s^2$ in squared measurement units; $s,d$ in original units.
- RSD: compare precision across scales; avoid near-zero mean.
- Two-sided CI: independent, approximately normal data; unknown population SD:

$$\bar{x}\pm t_{1-\alpha/2,n-1}\frac{s}{\sqrt n}$$

- **Example:** 9.8, 9.9, 10.0, 10.1, 10.2 mg/L.
  - $\bar{x}=10.00$ mg/L.
  - $s=\sqrt{0.10/4}=0.1581$ mg/L.
  - $SE=0.07071$ mg/L.
- 95%: $t_{0.975,4}=2.776$; CI $=10.00\pm0.196=[9.80,10.20]$ mg/L.
- CI: random uncertainty in mean under model; hidden common bias remains.

## 3. Variance comparison and one-way ANOVA

- **F test:** compare two independent sample variances.
- **One-way ANOVA:** test equality of $k\ge3$ independent group means.
  - Null hypothesis: $\mu_1=\cdots=\mu_k$.
  - Assumptions: independent observations, approximately normal within-group errors, and equal population variances.
- Between-group / within-group sums of squares:

$$SS_B=\sum_j n_j(\bar{x}_j-\bar{x})^2,\quad SS_W=\sum_j\sum_i(x_{ij}-\bar{x}_j)^2$$
$$F=\frac{MS_B}{MS_W}=\frac{SS_B/(k-1)}{SS_W/(N-k)}$$

- Significant F → ≥1 mean differs; pair not identified.

**Small example:** groups A=(1,2,3), B=(2,3,4) and C=(3,4,5).
- Group means: 2, 3, 4; grand mean 3; $SS_B=6$, $SS_W=6$, $df=(2,6)$.
- $F=(6/2)/(6/6)=3.0< F_{crit}(2,6)\approx5.14$ at 5% → do not reject equal means.

## 4. Propagation of uncertainty

For $z=f(x_1,\ldots,x_k)$ and small uncertainties:

$$u^2(z)=\sum_i\left(\frac{\partial f}{\partial x_i}\right)^2u^2(x_i)+2\sum_{i<j}\frac{\partial f}{\partial x_i}\frac{\partial f}{\partial x_j}\operatorname{cov}(x_i,x_j)$$

| Operation | Independent-input rule |
|---|---|
| $z=x\pm y$ | $u(z)=\sqrt{u(x)^2+u(y)^2}$ |
| $z=xy$ or $x/y$ | $u(z)/|z|=\sqrt{(u(x)/x)^2+(u(y)/y)^2}$ |
| $z=x^ay^b$ | $u(z)/|z|=\sqrt{a^2(u(x)/x)^2+b^2(u(y)/y)^2}$ |
| $z=\log_{10}x$ | $u(z)\approx u(x)/(|x|\ln 10)$ |

- **Example:** $C_a=C_bV_b/V_a$; independent input standard uncertainties:
  - $C_b=0.1000\pm0.0005$ mol/L.
  - $V_b=20.00\pm0.04$ mL and $V_a=25.00\pm0.03$ mL.
  - $C_a=0.08000$ mol/L; $u(C_a)\approx0.00044$ mol/L.
- Standard uncertainty ≠ automatically a 95% interval; shared instrument errors require covariance.

- **Relative-uncertainty check for a product or quotient:**
  - `uᵣ(Ca)=√[(0.0005/0.1000)²+(0.04/20.00)²+(0.03/25.00)²]=0.00552=0.552%`.
  - `u(Ca)=0.08000×0.00552=0.00044 mol L⁻¹`.
  - Include denominator relative uncertainty.

## 5. Significance tests

- Before comparison: set $H_0$, alternative, significance $\alpha$, tail, degrees of freedom.
- p-value: tail probability under $H_0$; failure to reject does not prove equality.

![Choose the analytical statistics method](images/p04_statistics_map.svg)

### F test for two variances

$$F=\frac{s_1^2}{s_2^2},\qquad df=(n_1-1,n_2-1)$$

- Common two-sided convention: larger variance on top ($F\ge1$); match table tail and degrees of freedom.
- Example: $s_1=0.20$, $s_2=0.10$ mg/L, $n=5$ each → $F=4.00$, $df=(4,4)$; upper 2.5% critical value ≈ 9.60 → do not reject equal variances at two-sided 5%.
- F test: approximately normal samples; sensitive to outliers.

### One-sample and paired t tests

- One mean vs reference $\mu_0$:
  $$t=\frac{\bar{x}-\mu_0}{s/\sqrt n},\quad df=n-1.$$
  For the five chloride results above vs 9.90 mg/L, $t=1.414$, $df=4$; since $|t|<2.776$, do not reject at two-sided 5%.
- Paired data: within-pair differences $d_i=A_i-B_i$:
  $$t=\frac{\bar d}{s_d/\sqrt n},\quad df=n-1.$$
  Differences are 0.10, 0.20, 0.10, 0.30 and 0.20 mg/L.
  - $\bar d=0.18$, $s_d=0.08367$ and $t=4.81$.
  - Reject a zero mean difference at two-sided 5% ($df=4$).

### Two independent means

- Equal variances justified: $s_p^2=[(n_1-1)s_1^2+(n_2-1)s_2^2]/(n_1+n_2-2)$; use $t=(\bar{x}_1-\bar{x}_2)/(s_p\sqrt{1/n_1+1/n_2})$, $df=n_1+n_2-2$.
- Unequal variances: Welch $t=(\bar{x}_1-\bar{x}_2)/\sqrt{s_1^2/n_1+s_2^2/n_2}$; use Welch–Satterthwaite df or the question's stated convention.
- Example: both $n=5$, $s=0.20$, means 10.00 and 9.80 mg/L: pooled $t=1.58$, $df=8$, below two-sided 5% $t_{crit}\approx2.306$.

## 6. Rejection criteria and outliers

- Preserve original observations; investigate flagged values before exclusion.

| Rule | Use / assumptions to state | Decision and example |
|---|---|---|
| `2.5d` classroom screen | Apply only the stated local convention: temporarily omit one suspected value; from retained results calculate `d = Σ|xi−x̄|/n`; compare its distance from the retained mean with `2.5d`. Not a confidence-calibrated test. | Retained `9.8, 10.0, 10.2`: `x̄=10.0`, `d=0.133`; suspect `10.6` is `0.6=4.5d`, so exceeds the cutoff. |
| `4d` classroom screen | Use the same `d` definition and retained-data convention. Do not silently switch to SD or another definition of average deviation. | Same data: `0.6>4d=0.533`, so exceeds this stated screen too. |
| Dixon `Q` | One suspected extreme in a small ordered sample; `Q=gap/range`. Require the correct `n`, one-/two-tail convention and confidence table. | `10.00, 10.10, 10.20, 10.30, 11.00`: `Q=0.70`. If the supplied 95% table gives `Qcrit=0.710`, keep; another table/convention may change the decision. |
| Stated `k·s` / SD rule | Use only the problem's specified multiplier `k`, sample `s` or population `σ`, and inclusion convention; no universal rejection cutoff. | `10,10,10,10,10,12`: `x̄=10.333`, sample `s=0.816`, distance `1.667=2.04s`; exceeds a stated `k=2` sample-SD rule. |

- Average deviation ≠ SD. Classroom `2.5d/4d` screens are not confidence-calibrated replacements for Dixon Q / formal tests.

## 7. Least-squares calibration

Unweighted linear response $y=a+bx$: ordinary least squares minimises $\sum(y_i-a-bx_i)^2$:

$$b=\frac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sum(x_i-\bar{x})^2},\qquad a=\bar{y}-b\bar{x}$$

| Concentration x (mg/L) | Signal y |
|---:|---:|
| 0 | 0.12 |
| 1 | 0.31 |
| 2 | 0.53 |
| 3 | 0.72 |

- $\bar{x}=1.5$, $\bar{y}=0.42$, $S_{xx}=5.0$, $S_{xy}=1.01$ → $b=0.202$, $a=0.117$ → $y=0.117+0.202x$.
- Signal 0.615 → $x=(0.615-0.117)/0.202=2.47$ mg/L, within calibration range.

- **Calibration fit:**
  - Check residuals and calibration range; high correlation alone proves neither linearity nor absence of bias.
  - Changing response variance with concentration → weighted fit may be needed.
- Point estimate ≠ full uncertainty interval; include calibration, signal, blank, dilution, matrix contributions where required.

## 8. Syllabus coverage check

- Error types/sources, accuracy/precision, detection/minimization, mean, average deviation, variance, SD, RSD and confidence interval: §§1–2.
- Variance comparison, one-way ANOVA, F, one-sample, independent and paired t tests: §§3 and 5.
- Propagation of errors: §4. Rejection: §6. Least squares: §7.

- **Sources:** [Harvey, Analytical Chemistry](<../../raw_data/01_inorganic_chemistry/lt_analytical_harvey/01_Analytical_Chemistry_2.1_(Harvey).md>);
- e-PG Pathshala, *Evaluation and processing of analytical data*, module 39;
- [local 2.5d/4d/Q-rule compilation](../../raw_data/01_inorganic_chemistry/specialized_topics/4d_2.5d_Q_test_data_rejection.md).
- The latter's 2.5d/4d convention is presented as a classroom rule, not an independently established confidence test.

- **Previous-paper practice:** the indexed 26018 response sheet includes a product-uncertainty question and an accuracy/precision interpretation item.
- It is a different post code; its marked responses are not an authenticated key.
- See the [question index](../../extracted_reference/00_previous_papers/02_teacher_26018_question_index.md).
