# 04. Introductory analytical chemistry

**Use:** choose the test/rule first, state assumptions and show the calculation. Keep random uncertainty separate from systematic bias.

## 1. Errors, accuracy and precision

- **Accuracy and precision:**
  - Accuracy: closeness to a reference value.
  - Precision: agreement among replicate measurements.
  - Precise results can share a systematic bias.
- **Systematic error:** a consistent shift caused by calibration, blank, method, sample matrix or endpoint.
  - Check standards, blanks, recovery spikes and an independent method.
- **Random error:** unpredictable variation between results.
  - Estimate it from independent repeats, SD and confidence intervals.
- **Gross error:** a mistake such as wrong dilution or transcribed value; investigate and document it.
- **Replication:** reduces uncertainty from random variation, not a shared bias.
  - Repeatability uses the same defined conditions.
  - Reproducibility includes changed conditions.
- **Error calculations:**
  - Signed error: $e=x-x_{ref}$.
  - Relative error: $e/x_{ref}$.
  - Percent relative error: multiply relative error by 100.

- **Bias versus repeatability:** suppose a burette delivers `0.20 mL` too much each time.
  - A true `25.00 mL` endpoint then gives repeated titres near `25.20 mL`.
  - The results are precise, but biased.
  - Repeating reduces random scatter; it does not remove this calibration bias.
  - Check a traceable volume standard or blank before calling the result accurate.

## 2. Descriptive statistics and confidence interval

For $n$ independent results $x_i$:

$$\bar{x}=\frac{\sum x_i}{n},\qquad s^2=\frac{\sum(x_i-\bar{x})^2}{n-1},\qquad s=\sqrt{s^2}$$
$$d=\frac{\sum|x_i-\bar{x}|}{n},\qquad \mathrm{RSD}=100\frac{s}{|\bar{x}|},\qquad SE(\bar{x})=\frac{s}{\sqrt n}$$

- $s^2$ has squared measurement units. $s$ and $d$ have the original units.
- RSD compares precision when results have different scales. Avoid it when the mean is close to zero.
- With independent, about normal data and unknown population SD, a two-sided confidence interval is:

$$\bar{x}\pm t_{1-\alpha/2,n-1}\frac{s}{\sqrt n}$$

- **Worked example:** results are 9.8, 9.9, 10.0, 10.1 and 10.2 mg/L.
  - $\bar{x}=10.00$ mg/L.
  - $s=\sqrt{0.10/4}=0.1581$ mg/L.
  - $SE=0.07071$ mg/L.
- At 95%, $t_{0.975,4}=2.776$, so CI $=10.00\pm0.196=[9.80,10.20]$ mg/L.
- It quantifies random uncertainty in the mean under the model, not a hidden common bias.

## 3. Variance comparison and one-way ANOVA

- **F test:** compares two independent sample variances; it does not compare several means.
- **One-way ANOVA:** tests whether $k\ge3$ independent group means are all equal.
  - Null hypothesis: $\mu_1=\cdots=\mu_k$.
  - Assumptions: independent observations, approximately normal within-group errors, and equal population variances.
- Partition total variability into between-group and within-group sums of squares:

$$SS_B=\sum_j n_j(\bar{x}_j-\bar{x})^2,\quad SS_W=\sum_j\sum_i(x_{ij}-\bar{x}_j)^2$$
$$F=\frac{MS_B}{MS_W}=\frac{SS_B/(k-1)}{SS_W/(N-k)}$$

- A significant F indicates at least one mean differs; it does not identify which pair.

**Small example:** groups A=(1,2,3), B=(2,3,4) and C=(3,4,5).
- Group means are 2, 3 and 4. The grand mean is 3.
- $SS_B=6$, $SS_W=6$ and $df=(2,6)$.
- $F=(6/2)/(6/6)=3.0$. At 5%, $F_{crit}(2,6)\approx5.14$.
- Since 3.0 is below 5.14, do not reject equal means.

## 4. Propagation of uncertainty

For $z=f(x_1,\ldots,x_k)$ and small uncertainties:

$$u^2(z)=\sum_i\left(\frac{\partial f}{\partial x_i}\right)^2u^2(x_i)+2\sum_{i<j}\frac{\partial f}{\partial x_i}\frac{\partial f}{\partial x_j}\operatorname{cov}(x_i,x_j)$$

| Operation | Independent-input rule |
|---|---|
| $z=x\pm y$ | $u(z)=\sqrt{u(x)^2+u(y)^2}$ |
| $z=xy$ or $x/y$ | $u(z)/|z|=\sqrt{(u(x)/x)^2+(u(y)/y)^2}$ |
| $z=x^ay^b$ | $u(z)/|z|=\sqrt{a^2(u(x)/x)^2+b^2(u(y)/y)^2}$ |
| $z=\log_{10}x$ | $u(z)\approx u(x)/(|x|\ln 10)$ |

- **Example:** $C_a=C_bV_b/V_a$. Inputs have independent standard uncertainties:
  - $C_b=0.1000\pm0.0005$ mol/L.
  - $V_b=20.00\pm0.04$ mL and $V_a=25.00\pm0.03$ mL.
  - The result is $C_a=0.08000$ mol/L with $u(C_a)\approx0.00044$ mol/L.
- This is a standard uncertainty, not automatically a 95% interval.
- Shared instrument errors require covariance.

- **Relative-uncertainty check for a product or quotient:**
  - `uᵣ(Ca)=√[(0.0005/0.1000)²+(0.04/20.00)²+(0.03/25.00)²]=0.00552=0.552%`.
  - `u(Ca)=0.08000×0.00552=0.00044 mol L⁻¹`.
  - Include the denominator's relative uncertainty too.

## 5. Significance tests

- Set $H_0$, the alternative, significance $\alpha$, the tail and degrees of freedom before comparing.
- A p-value measures tail probability under $H_0$. Failure to reject leaves equality unproven.

![Choose the analytical statistics method](images/p04_statistics_map.svg)

### F test for two variances

$$F=\frac{s_1^2}{s_2^2},\qquad df=(n_1-1,n_2-1)$$

- A common two-sided convention puts the larger variance on top ($F\ge1$); use the correct table tail and matching degrees of freedom.
- Example: $s_1=0.20$ and $s_2=0.10$ mg/L, with $n=5$ each.
  - $F=4.00$, $df=(4,4)$.
  - The upper 2.5% critical value is about 9.60.
  - Since 4.00 is lower, do not reject equal variances at two-sided 5%.
- F tests assume about normal samples and are sensitive to outliers.

### One-sample and paired t tests

- One mean vs reference $\mu_0$:
  $$t=\frac{\bar{x}-\mu_0}{s/\sqrt n},\quad df=n-1.$$
  For the five chloride results above vs 9.90 mg/L, $t=1.414$, $df=4$; since $|t|<2.776$, do not reject at two-sided 5%.
- Paired data: calculate within-pair differences $d_i=A_i-B_i$, then use:
  $$t=\frac{\bar d}{s_d/\sqrt n},\quad df=n-1.$$
  Differences are 0.10, 0.20, 0.10, 0.30 and 0.20 mg/L.
  - $\bar d=0.18$, $s_d=0.08367$ and $t=4.81$.
  - Reject a zero mean difference at two-sided 5% ($df=4$).

### Two independent means

- Equal variances justified: $s_p^2=[(n_1-1)s_1^2+(n_2-1)s_2^2]/(n_1+n_2-2)$; use $t=(\bar{x}_1-\bar{x}_2)/(s_p\sqrt{1/n_1+1/n_2})$, $df=n_1+n_2-2$.
- Unequal variances: Welch $t=(\bar{x}_1-\bar{x}_2)/\sqrt{s_1^2/n_1+s_2^2/n_2}$; use Welch–Satterthwaite df or the question's stated convention.
- Example: both $n=5$, $s=0.20$, means 10.00 and 9.80 mg/L: pooled $t=1.58$, $df=8$, below two-sided 5% $t_{crit}\approx2.306$.

## 6. Rejection criteria and outliers

- Preserve original observations and investigate flagged values before considering exclusion.

| Rule | Use / assumptions to state | Decision and example |
|---|---|---|
| `2.5d` classroom screen | Apply only the stated local convention: temporarily omit one suspected value; from retained results calculate `d = Σ|xi−x̄|/n`; compare its distance from the retained mean with `2.5d`. Not a confidence-calibrated test. | Retained `9.8, 10.0, 10.2`: `x̄=10.0`, `d=0.133`; suspect `10.6` is `0.6=4.5d`, so exceeds the cutoff. |
| `4d` classroom screen | Use the same `d` definition and retained-data convention. Do not silently switch to SD or another definition of average deviation. | Same data: `0.6>4d=0.533`, so exceeds this stated screen too. |
| Dixon `Q` | One suspected extreme in a small ordered sample; `Q=gap/range`. Require the correct `n`, one-/two-tail convention and confidence table. | `10.00, 10.10, 10.20, 10.30, 11.00`: `Q=0.70`. If the supplied 95% table gives `Qcrit=0.710`, keep; another table/convention may change the decision. |
| Stated `k·s` / SD rule | Use only the problem's specified multiplier `k`, sample `s` or population `σ`, and inclusion convention; no universal rejection cutoff. | `10,10,10,10,10,12`: `x̄=10.333`, sample `s=0.816`, distance `1.667=2.04s`; exceeds a stated `k=2` sample-SD rule. |

- Average deviation and SD describe different spread measures. A classroom `2.5d/4d` screen is not a confidence-calibrated replacement for Dixon Q or a formal test.

## 7. Least-squares calibration

For unweighted linear response $y=a+bx$, ordinary least squares minimizes $\sum(y_i-a-bx_i)^2$:

$$b=\frac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sum(x_i-\bar{x})^2},\qquad a=\bar{y}-b\bar{x}$$

| Concentration x (mg/L) | Signal y |
|---:|---:|
| 0 | 0.12 |
| 1 | 0.31 |
| 2 | 0.53 |
| 3 | 0.72 |

- Calculate $\bar{x}=1.5$, $\bar{y}=0.42$, $S_{xx}=5.0$ and $S_{xy}=1.01$.
- Fit $b=0.202$ and $a=0.117$, giving $y=0.117+0.202x$.
- For signal 0.615, $x=(0.615-0.117)/0.202=2.47$ mg/L, within the calibration range.

- **Calibration fit:**
  - Check residuals and the calibration range.
  - A high correlation alone does not establish linearity or absence of bias.
  - If response variance changes with concentration, a weighted fit may be needed.
- This point estimate is not a full uncertainty interval; include calibration, signal, blank, dilution and matrix contributions where required.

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
