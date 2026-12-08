# Analytical data: uncertainty, tests and calibration

This expands syllabus item 1(a)(iv). Numerical values below are constructed illustrations, not measurements from the source. Statistical procedures have assumptions: report the model, units, sample size and significance level alongside a result. Local sources: [e-PG analytical data, PDF pp. 3–9](<../../raw_data/01_inorganic_chemistry/epgp/Analyt_P01_Fundamentals/39_M-39._Evaluation_and_processing_of_analytical_data.pdf>) and Harvey, *Analytical Chemistry 2.1*, [§4.2–4.3, confidence intervals, significance testing and §5.4](<../../raw_data/01_inorganic_chemistry/lt_analytical_harvey/01_Analytical_Chemistry_2.1_(Harvey).md>).

## Errors and experimental design

An error is a result minus a reference or true value; an uncertainty expresses the dispersion of values reasonably attributed to a measurement. The exact true value is normally unknown. **Accuracy** concerns closeness to a reference, while **precision** concerns agreement between repeated values. Good precision can coexist with poor accuracy when results share the same bias.

- **Systematic or determinate error:** calibration bias, incomplete extraction, a contaminated blank, a persistent endpoint bias or a matrix effect. A fixed error contributes roughly the same amount; a proportional error grows with analyte amount. Repeating the same biased method reduces random uncertainty but does not eliminate shared bias.
- **Random or indeterminate variation:** unpredictable fluctuations in endpoint recognition, noise, temperature or sampling. Assess by independent replicates under defined conditions; independence is important because repeated readings on the same sample do not capture the full sampling uncertainty.
- **Gross error:** e.g. wrong flask, incorrect dilution factor or transposed number. Investigate and document the cause; use an outlier test as an aid rather than a substitute for scientific judgment.

Blank-correct a signal for background; use a certified reference material or recovery spike to check bias, and verify calibration standards and glassware. Standard addition can help assess matrix effects, but does not automatically remove all interferences. Repeatability uses the same defined conditions over a short interval; reproducibility includes changed conditions such as different laboratories or instruments. Both are conditional on how the experiment was designed. A recovery of 100% does not prove absence of all bias.

If measured result is `x = 9.80 mg/L` and a suitable reference is `x_ref = 10.00 mg/L`, signed error `x−xref = −0.20 mg/L`, relative error `−0.20/10.00 = −0.020`, and percent relative error −2.0%. These compare with a stated reference; the reference itself may also be uncertain.

## Descriptive statistics and confidence interval

For n independent replicates `x1,…,xn`, calculate `x̄ = Σxi/n`, `s² = Σ(xi−x̄)²/(n−1)`, `s = √s²`, and `SE(x̄) = s/√n`. The n−1 divisor gives the usual unbiased estimator of population variance under independent random sampling. The relative standard deviation is `100s/|x̄|` percent; it is not useful when the mean is near zero. A confidence interval for a normally distributed population mean with unknown σ is `x̄ ± t_(1−α/2,n−1) s/√n`.

**Worked example:** five independently prepared chloride samples give 9.8, 9.9, 10.0, 10.1 and 10.2 mg/L. Then x̄ = 10.00 mg/L; sum of squared deviations = 0.10 `(mg/L)²`; `s = √(0.10/4) = 0.1581 mg/L`; `SE = 0.07071 mg/L`. With `t0.975,4 = 2.776` the 95% interval is `10.00 ± 0.196`, approximately **9.80 to 10.20 mg/L**. This interval quantifies the random sampling uncertainty in the mean under the model, not a correction for an unrecognized common bias. In repeated independent applications, the construction has 95% coverage under its assumptions; it is not the probability that this fixed mean changes after observing the data.

## Propagating uncertainty

For `z = f(x1,…,xk)` and small uncertainties, the first-order general formula is `u²(z) = Σ(∂f/∂xi)²u²(xi) + 2Σ(i<j)(∂f/∂xi)(∂f/∂xj)cov(xi,xj)`. The covariance terms vanish for independent inputs, not merely because inputs have different names.

| Operation | Standard uncertainty for independent inputs |
|---|---|
| `z = x ± y` | `u(z) = √[u(x)²+u(y)²]` |
| `z = xy` or `x/y` | `u(z)/|z| = √[(u(x)/x)²+(u(y)/y)²]` |
| `z = x^a y^b` | `u(z)/|z| = √[a²(u(x)/x)²+b²(u(y)/y)²]` |
| `z = log10 x` | `u(z) ≈ u(x)/(|x| ln 10)` |

For a 1:1 acid–base titration with `Cacid = Cbase Vbase/Vacid`, suppose `Cbase = 0.1000 ± 0.0005 mol/L`, `Vbase = 20.00 ± 0.04 mL`, and `Vacid = 25.00 ± 0.03 mL`, where all stated uncertainties are independent **standard** uncertainties. Then `Cacid = 0.08000 mol/L` and relative standard uncertainty is `√[(0.0005/0.1000)² + (0.04/20.00)² + (0.03/25.00)²] = 0.00552`; hence `u(Cacid) ≈ 0.00044 mol/L`. Reporting `0.08000 ± 0.00044 mol/L` expresses a standard uncertainty, not automatically a 95% interval. For a burette volume computed as final minus initial reading, propagate both reading uncertainties and any covariance; do not silently treat two dependent readings as independent.

## Hypothesis tests

Set the null hypothesis H0, the alternative, significance α and the applicable distribution before inspecting the comparison. A p value is the probability, under H0 and the assumed model, of a result at least as extreme as observed; it is not the probability that H0 is true. Rejecting H0 can produce a type-I error; failing to reject can conceal a type-II error. A two-sided test and a one-sided test use different critical values. Statistical significance and practical analytical relevance are different questions.

### One-sample and paired t tests

One-sample test against a reference `μ0`: `t = (x̄−μ0)/(s/√n)` with n−1 degrees of freedom, assuming independent approximately normal observations. Using the five chloride measurements above and `μ0 = 9.90 mg/L`, `t = (10.00−9.90)/0.07071 = 1.414`. The two-sided 5% critical value is 2.776 for 4 df, so **do not reject** equality to that reference on these data. This is not proof of equality; power and reference uncertainty matter.

For matched analyses of the same samples, define each `di = A_i−B_i`, then apply a one-sample t test to the differences: `t = d̄/(sd/√n)`. Suppose differences are 0.10, 0.20, 0.10, 0.30, 0.20 mg/L. Then `d̄ = 0.18`, `sd = 0.08367`, `t = 4.811`, df 4. Against zero, 4.811 exceeds 2.776, so reject zero mean difference at the two-sided 5% level under the model. Pairing removes common sample-to-sample variation only when the same specimens or other justified matched units are used; do not treat independent measurements as paired.

### F test for precision

For independent approximately normal samples, test H0: `σA² = σB²` using `F = sA²/sB²` and the corresponding `(nA−1, nB−1)` degrees of freedom. A common convention puts the larger sample variance in the numerator, so F ≥ 1. For a *two-sided* test, use the correct upper-tail critical value associated with α/2 when a single upper comparison is used with this convention, and match numerator and denominator df; tables may encode this differently.

Example: two independent methods each have five replicates, `sA = 0.20`, `sB = 0.10 mg/L`, so `F = 0.20²/0.10² = 4.00`, df (4,4). For the upper 2.5% point `F0.975(4,4) ≈ 9.60`, 4.00 is smaller: do not reject equal variances at two-sided 5%. With only five replicates a substantial difference may still be plausible. The F test is sensitive to departures from normality; changing method or using a more robust approach may be appropriate if the data are not approximately normal.

## Outlier criteria and provenance

Sort `10.00, 10.10, 10.20, 10.30, 11.00`; the upper suspect's gap is 0.70 and total range is 1.00 mg/L, so `Q = 0.70`. Compare with the exact critical value for n=5, one suspect and the selected confidence level. For example, if the supplied 95% table gives Qcrit = 0.710, 0.70 does not reach that cutoff; retain under that criterion. A 90% table can yield a different decision. Repeated sequential deletion and multiple testing require different handling. Record the unmodified dataset and perform sensitivity analysis. Harvey's local source discusses the Q test under **Outliers → Dixon's Q-Test**.

The local [4d/2.5d collected reference](../../raw_data/01_inorganic_chemistry/specialized_topics/4d_2.5d_Q_test_data_rejection.md) describes one convention: temporarily omit a suspect; obtain the mean of the remaining n values and `d = Σ|xi−x̄|/n`; flag if the suspect's absolute deviation from that mean is at least 2.5d or 4d respectively. For retained 9.8, 10.0, 10.2, mean 10.0 and d = 0.1333; a suspect 10.6 has deviation 0.6 = 4.5d and exceeds both thresholds. The lower 2.5d threshold rejects more readily. These are classroom rules, and conventions for d and sample treatment vary; they are not a substitute for a specified test or a defensible investigation, and 4d does not by itself establish a universal confidence percentage.

## Least-squares calibration worked from measurements

For unweighted ordinary least squares, fit signal `y = a + bx` by minimizing `Σ(yi−a−bxi)²`. Define `Sxx = Σ(xi−x̄)²`, `Sxy = Σ(xi−x̄)(yi−ȳ)`, `b = Sxy/Sxx`, `a = ȳ−bx̄`. The usual model treats standard concentrations as known, independent y errors as having common variance, and response as linear over the fitted range.

| Standard concentration x (mg/L) | Instrument signal y |
|---:|---:|
| 0 | 0.12 |
| 1 | 0.31 |
| 2 | 0.53 |
| 3 | 0.72 |

Here `x̄ = 1.5`, `ȳ = 0.42`, `Sxx = 5.0`, `Sxy = 1.01`, so `b = 0.202 signal/(mg/L)` and `a = 0.117 signal`. The fitted equation is `y = 0.117 + 0.202x`. The residual sum of squares is `0.000180 signal²`; residual standard deviation `sy/x = √[SSE/(n−2)] = 0.00949 signal`. An unknown giving `y = 0.615` has fitted `x = (0.615−0.117)/0.202 = 2.47 mg/L`, within the standards' range. This point estimate is **not** a full uncertainty interval: uncertainty in the calibration line, unknown-signal repeatability, blank, dilution and possible matrix effects should be propagated. A high correlation coefficient alone does not validate linearity, homoscedasticity, absence of outliers or lack of bias. Check residuals and use weighted regression or another model where variance changes with concentration.

**Remaining work:** full derivation of calibration prediction intervals, additional two-sample Welch/pooled t examples, published critical-value tables for all sample sizes, and method-specific chemical data sets. The statistics in this file are illustrative and were independently recomputed; raw textbook examples should still be checked for typography and assumptions.
