# Chain kinetics: detailed steady-state derivations

Syllabus 1(c)(vii). Targeted local source: [Chain reaction, Detailed example: hydrogen–bromine and Acetaldehyde pyrolysis sections](../../raw_data/03_physical_chemistry/specialized_topics/Chain_reaction.md). The source supplies the mechanisms; algebra and numerical examples below are reconstructed. The separately collected [Rice–Herzfeld note](../../raw_data/03_physical_chemistry/specialized_topics/Rice_Herzfeld_Mechanism_Acetaldehyde.md) was also inspected, but writes an inconsistent intermediate `·CH₂CHO` where the atom-balanced propagation step requires acetyl `CH₃CO·`; use the atom-balanced mechanism below. `r_i` denotes event rates, and every elementary rate coefficient is defined by its listed event rate, which removes a common factor-of-two ambiguity.

## 1. Thermal hydrogen–bromine reaction

Overall: `H₂ + Br₂ → 2HBr`. In the usual elementary model:

| Step | Event | Rate of event |
|---|---|---|
| initiation | `Br₂ → 2Br·` | `r_i=k_i[Br₂]` |
| propagation 1 | `Br·+H₂ → HBr+H·` | `r_1=k_1[Br·][H₂]` |
| propagation 2 | `H·+Br₂ → HBr+Br·` | `r_2=k_2[H·][Br₂]` |
| inhibition | `H·+HBr → H₂+Br·` | `r_-1=k_-1[H·][HBr]` |
| termination | `2Br· → Br₂` | `r_t=k_t[Br·]²` |

The two propagation steps together consume H₂ and Br₂, form two HBr, and regenerate Br·. Inhibition is the reverse of propagation 1; it removes HBr while regenerating Br·. In a thermal treatment k_i can incorporate the pressure dependence and third-body details of bromine dissociation; we do not assume the elementary simplification is valid at all pressures.

After the initial transient, apply steady state to the H atoms:

`d[H·]/dt = r_1 − r_2 − r_-1 ≈ 0`, hence

`[H·] = k_1[Br·][H₂]/(k_2[Br₂]+k_-1[HBr])`.

For Br·, `d[Br·]/dt=2r_i−r_1+r_2+r_-1−2r_t≈0`. Substitute the H-atom balance to cancel the propagation and inhibition terms. Then `r_i=r_t` and

`[Br·]=√(k_i[Br₂]/k_t)`.

The **HBr formation rate** is `d[HBr]/dt=r_1+r_2−r_-1`. From the H steady-state balance this equals `2r_2`. Combining gives

`d[HBr]/dt = 2k_1√(k_i/k_t) [H₂][Br₂]^{1/2} / [1+(k_-1/k_2)[HBr]/[Br₂]]`.

The overall reaction rate defined stoichiometrically as `(1/2)d[HBr]/dt` is half this expression. Initially when HBr is negligible, formation is first order in H₂ and half order in Br₂: total initial order 3/2. At appreciable HBr the denominator increases, so product retards the reaction and fixed integer order is not appropriate. If `[HBr]/[Br₂]` is very large, the limiting expression is proportional to `[H₂][Br₂]^{3/2}/[HBr]`.

**Ratio example.** At constant H₂ and HBr≈0, quadrupling Br₂ doubles the initial rate. With the inhibition factor `k_-1/k_2=2`, if `[HBr]/[Br₂]=0.5`, the denominator is 2 and the rate is half its value at the same H₂ and Br₂ without HBr. This comparison treats temperature and rate coefficients as fixed.

## 2. Photochemical hydrogen–chlorine comparison

The analogous propagation steps are `Cl·+H₂→HCl+H·` and `H·+Cl₂→HCl+Cl·`, initiated by light-induced chlorine dissociation and ended by radical recombination or wall loss. Light intensity, wavelength, quantum yield, radical termination and wall reactions influence the rate. The fact that both processes are radical chains does not justify copying the H₂–Br₂ inhibition law to H₂–Cl₂. If radical production rate is Ri and bimolecular termination event rate is `k_t[R·]²`, a simple steady-state balance has `[R·]∝√Ri`; a rate proportional to `[R·]` can then show a square-root dependence on absorbed light intensity. Other termination mechanisms change the power.

## 3. Rice–Herzfeld acetaldehyde decomposition

Let `A=CH₃CHO`, `M=CH₃·`, and `Ac=CH₃CO·`. A representative thermal scheme is:

1. Initiation: `A → M+CHO·`, event rate `k_i[A]`.
2. Propagation: `M+A → CH₄+Ac`, event rate `k_p[M][A]`.
3. Propagation: `Ac → M+CO`, event rate `k_d[Ac]`.
4. Termination: `2M → C₂H₆`, event rate `k_t[M]²`.

The scheme treats secondary chemistry of `CHO·` and other radical loss paths as negligible or absorbed into the effective initiation rate; this is a model assumption. The acetyl intermediate carries the atoms required for the stated step. The two propagation steps sum to the observed principal net reaction `CH₃CHO→CH₄+CO`, and ethane is a possible minor product of termination.

Apply steady state first to acetyl: `0≈d[Ac]/dt=k_p[M][A]−k_d[Ac]`, so `k_d[Ac]=k_p[M][A]`. For methyl,

`0≈d[M]/dt=k_i[A]−k_p[M][A]+k_d[Ac]−2k_t[M]²`.

The propagation terms cancel, leaving `[M]=√(k_i[A]/(2k_t))`. Therefore

`d[CH₄]/dt=k_p√(k_i/(2k_t))[A]^{3/2}`.

The exponent 3/2 arises as one power of A in the methane-forming collision plus a half power from the radical steady state. The coefficient 2 comes from the convention `r_t=k_t[M]²` for a termination event consuming two methyl radicals; authors defining radical disappearance itself as k[M]² absorb the factor into k. The main aldehyde consumption rate is approximately the methane rate only when the initiation consumption is small compared with the chain propagation consumption and other reactions are negligible.

**Worked rate ratio.** If A is increased fourfold at the same temperature, the model predicts a rate ratio `4^{3/2}=8`. This tests the observed order only over conditions for which the same initiation and termination regimes hold.

## 4. Ethane and an illustrative half-order regime

A simplified ethane scheme takes initiation `C₂H₆→2CH₃·`, propagation `CH₃·+C₂H₆→CH₄+C₂H₅·`, then `C₂H₅·→C₂H₄+CH₃·`, and termination `2CH₃·→C₂H₆`. With initiation event rate `k_i[A]`, termination `k_t[M]²`, and steady state for both radicals, the chain terms cancel, `2k_i[A]≈2k_t[M]²`, and methane formation is `k_p√(k_i/k_t)[A]^{3/2}`. The ethane radical decomposition and termination products depend on temperature, pressure and competing channels; this is a mechanism-specific limiting model.

A half-order dependence requires a **different stated mechanism**. For an illustrative kinetic model, let an independent source supply chain radicals at a constant rate `R_i`, let their dominant removal be third-body-assisted radical recombination at event rate `k_t[R·]²[A]` (the third body A is regenerated), and let product-forming propagation have rate `k_p[R·][A]`. Then `R_i≈2k_t[R·]²[A]`, so `[R·]≈√(R_i/(2k_t[A]))` and product formation is `k_p√(R_i/(2k_t))[A]^{1/2}`. This constructed limiting example shows how a half-order law can arise, but it is **not evidence** that acetaldehyde or ethane follows this particular scheme. An actual reported 1/2-order case requires its specific initiation, inhibition and termination steps and the species varied to be verified from a reliable source; that remains a research gap in this collection.
