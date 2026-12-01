# 09. Aromatic nucleophilic substitution

## Why ordinary aryl halides resist substitution

- Aryl `C(sp²)–X`: short/strong, partial double-bond character by resonance; ordinary alkyl `S_N2` backside attack unavailable.
- Unactivated `Ar–X` ionization → highly unstable phenyl cation; ordinary aryl halides resist usual `S_N1`.
- Main routes:
  - Addition–elimination (`S_NAr`).
  - Elimination–addition through benzyne.
  - Radical chain (`S_RN1`).
  - Diazonium ionization followed by capture.

![Comparison of aromatic nucleophilic substitution pathways](images/09_aryl_nucleophilic_routes.svg)

## Mechanism comparison

| Path | Required substrate / conditions | Key intermediate | Diagnostic cue |
|---|---|---|---|
| `S_NAr` addition–elimination | `Ar–X` activated by an ortho/para electron-withdrawing group (EWG), such as `–NO₂`, `–CN` or `–CHO`; strong Nu | Meisenheimer σ-complex | Nu adds first; leaving group leaves after ring-charge stabilization |
| `S_N1` of aryl diazonium | `ArN₂⁺`, weak Nu/solvent | `Ar⁺` (often tight ion pair) + `N₂` | First-order N₂ loss; not `S_N1` of `ArCl` |
| Benzyne elimination–addition | Strong base, heat; an ortho-H is required | Aryne (benzyne) | HX elimination → Nu addition; cine/regioisomer mixtures; isotope evidence |
| `S_RN1` | SET donor, light/electrochemical/reductive conditions; often electron-poor `ArX` | Radical anion, `Ar•`, product radical anion | Radical inhibitor/light/SET evidence; chain propagation |

| Fast discriminator | `S_NAr` | Benzyne | Ullmann | Ziegler alkylation |
|---|---|---|---|---|
| Substrate | Haloarene activated by o/p EWG | Haloarene with ortho-H | Aryl halide + Cu; or aryl halide + O/N/S nucleophile/Cu catalyst | Pyridine/aza-arene + `RLi` |
| Net change | Replace X by Nu | Replace X by Nu after HX elimination/addition; cine mixtures possible | C–C biaryl coupling or C–O/C–N/C–S bond formation | Replace ring H by alkyl; no aryl leaving group required |
| Key intermediate | Meisenheimer anion | Aryne | Cu-mediated organometallic pathway (details vary) | Dihydro-aza-arene organolithium adduct |
| Example | `p-NO₂–C₆H₄–Cl + MeO⁻ → p-NO₂–C₆H₄–OMe` | `PhCl + NaNH₂ → PhNH₂` | `2 ArI + 2 Cu → Ar–Ar + 2 CuI`; phenoxide coupling gives Ar–O–Ar | `pyridine + BuLi —heat/work-up→ 2-n-butylpyridine` (classical example) |

### `S_NAr` (addition–elimination)

- Slow nucleophile addition (common): $v=k[\mathrm{ArX}][\mathrm{Nu^-}]$.
- Mechanism:
  1. `Nu⁻` attacks X-bearing C; often rate-determining.
  2. Non-aromatic Meisenheimer σ-adduct; negative charge delocalizes onto ortho/para EWGs.
  3. `X⁻` leaves → aromaticity restored.
- Example: `1-fluoro-2,4-dinitrobenzene + MeO⁻ → 1-methoxy-2,4-dinitrobenzene + F⁻`.
- Activated `S_NAr` often: `F > Cl > Br > I`; strong F `−I` accelerates addition (contrast alkyl `S_N2`).
  - Order is mechanism-dependent; not universal for aryl substitution.
- EWG position:
  - ortho/para EWG stabilizes σ-complex charge by resonance; meta EWG usually cannot.
  - More/stronger EWGs may increase reactivity.
- Polar aprotic solvents often favour anionic nucleophiles.
- **Azaarenes / Chichibabin:** azaarenes activated to nucleophilic attack; pyridine amination: addition–elimination at C2.
  - Formal reaction: `C₅H₅N + NaNH₂ → C₅H₆N₂ + NaH`.
  - In liquid ammonia: `NaH + NH₃ → NaNH₂ + H₂`.
  - Net: `C₅H₅N + NH₃ → C₅H₆N₂ + H₂`.
  - Hydride loss restores aromaticity; proton transfer to ammonia releases `H₂`.

![Original e-PG Pathshala Chichibabin addition–elimination mechanism](images/source_p05_m32_chichibabin.png)

*Source figure crop: e-PG Pathshala P05 M32, p. 7; use the balanced net equation above for recall.*

### `S_N1` of arenediazonium ions

- Diazonium preparation: `ArNH₂ + NaNO₂ + 2HX → ArN₂⁺X⁻ + NaX + 2H₂O`, typically `0–5 °C` (write salt-specific stoichiometry as needed).
- Ionization: `ArN₂⁺ → Ar⁺ + N₂`.
  - Slow N₂ loss → first-order rate.
  - Tight ion pair/solvent capture may occur.
  - High-energy aryl cation: not a normal long-lived free ion.
- Weak nucleophile traps aryl electrophile (e.g. water → phenol under suitable conditions); iodide and other substitutions also possible.
- Sandmeyer: Cu(I)-mediated with radical/SET character; distinguish from solvent capture after diazonium ionization.

### Benzyne (elimination–addition)

- Benzyne mechanism:
  1. Strong base removes ortho-H; `X⁻` leaves → benzyne.
  2. Nu can add to either aryne-bond end.
  3. Protonation → product.
- Conditions: `NaNH₂`/liquid `NH₃`, often heat; industrial Dow process uses chlorobenzene + concentrated `NaOH` at about `300–350 °C` and high pressure.
- Free ortho-H required; both positions blocked → no usual benzyne route.
- Chlorobenzene-1-`¹⁴C` → aniline-1-`¹⁴C` + aniline-2-`¹⁴C`; scrambling supports symmetric benzyne.
- Substituted benzynes: compare ortho deprotonations, aryne C polarization, sterics, protonation.
  - Mixtures likely unless symmetry/strong bias selects one site.

![Original e-PG Pathshala benzyne trapping example](images/source_p05_m32_benzyne_regio.png)

*Source figure crop: e-PG Pathshala P05 M32, physical PDF p. 9 (printed footer p. 8); this illustrates aryne trapping, not a universal regioselectivity rule.*

### `S_RN1` radical–nucleophilic chain

- Initiation: `ArX + e⁻ → [ArX]•⁻ → Ar• + X⁻`.
- Propagation: `Ar• + Nu⁻ → [ArNu]•⁻`; the product radical anion transfers an electron to another `ArX`, generating `[ArX]•⁻` and neutral `ArNu`.
- Initiation: light, solvated electrons, electrochemical reduction or donor; oxygen/radical scavengers often inhibit. Chain process; distinct from polar `S_N1`.

## Reactions and rearrangements specifically named in the syllabus

- Von Richter
  - **Overall cue:** Nitroarene + `KCN`, aqueous ethanol, heat → carboxylic acid
  - **Key step / product:** Cine substitution; cyanide C becomes `CO₂H` C.
    - Example: `p`-chloronitrobenzene → `m`-chlorobenzoic acid.
    - Yield may be low.
- Sommelet–Hauser
  - **Overall cue:** Benzyl quaternary ammonium salt + `NaNH₂`/liq. `NH₃` → ortho-alkylated benzylamine
  - **Key step / product:** Base → ammonium ylide → `[2,3]`-sigmatropic rearrangement → rearomatization; N-alkyl moves to ortho position. `PhCH₂NMe₃⁺ → o-Me–PhCH₂NMe₂` (schematic).
- Smiles
  - **Overall cue:** Tethered nucleophile displaces an aryl-linked leaving group
  - **Key step / product:** Intramolecular `S_NAr`: possible spiro-Meisenheimer intermediate → elimination/rearomatization → aryl transfer. EWG activation/tether geometry matter.
- Ullmann
  - **Overall cue:** `2 ArX + 2 Cu → Ar–Ar + 2 CuX` (classical, heat)
  - **Key step / product:** Cu-mediated aryl–aryl coupling; modern Cu catalysis also forms `Ar–OR`, `Ar–NR₂`, `Ar–SR`. No single universal mechanism.
- Ziegler alkylation
  - **Overall cue:** Pyridine/aza-arene + alkyllithium → C-alkylated aza-arene
  - **Key step / product:** Pyridine + `RLi` at C2 → 1,2-dihydropyridyl lithium → heat, LiH loss/rearomatization → 2-alkylpyridine.
    - Example: pyridine + BuLi, elevated T, aqueous work-up → 2-n-butylpyridine.
    - Scope/intermediates vary with substrate; not N-alkylation by `RX` or haloarene `S_NAr`.
- Balz–Schiemann
  - **Overall cue:** `ArNH₂ →[NaNO₂/HBF₄, 0–5 °C] ArN₂⁺BF₄⁻ →[Δ] ArF + N₂ + BF₃`
  - **Key step / product:** Diazonium tetrafluoroborate isolation → thermolysis → fluoroarenes.

## Short selection problems

1. **p-Nitrochlorobenzene + `NaOCH₃`:** `S_NAr`; `NO₂` is para to the leaving group and stabilizes the Meisenheimer anion; methoxy replaces chloride.
2. **Chlorobenzene + `NaNH₂`/liq. `NH₃`:** no ortho EWG, so choose benzyne elimination–addition; aniline is formed, with isotope/regioisomer considerations for substituted substrates.
3. **Arenediazonium salt + warm water:** diazonium solvolysis can replace `N₂⁺` with `OH`; do not call it `S_N1` of a haloarene.
4. **Aryl halide + light/electron donor + nucleophile:** test for `S_RN1`; radical inhibition and chain behavior distinguish it from polar `S_NAr`.

## Syllabus coverage check

- `S_NAr`, diazonium `S_N1`, benzyne, `S_RN1`; substrate/leaving-group/nucleophile effects: mechanism table and sections above.
- Von Richter, Sommelet–Hauser, Smiles, Ullmann, Ziegler alkylation and Schiemann: named-reaction table.

**Sources:** [chapter outline](../../organic_outline/09_aromatic_nucleophilic_substitution.md); e-PG Pathshala P05 modules 32–35; [NCERT, Haloalkanes and Haloarenes](../../raw_data/02_organic_chemistry/ncert_12_part2/lech201.pdf); [Von Richter](../../raw_data/02_organic_chemistry/specialized_topics/Von_Richter_reaction.md), [Sommelet–Hauser](../../raw_data/02_organic_chemistry/specialized_topics/Sommelet–Hauser_rearrangement.md), [Smiles](../../raw_data/02_organic_chemistry/specialized_topics/Smiles_rearrangement.md), [Ullmann](../../raw_data/02_organic_chemistry/specialized_topics/Ullmann_reaction.md), [Balz–Schiemann](../../raw_data/02_organic_chemistry/specialized_topics/Balz–Schiemann_reaction.md). Ziegler alkylation is named in the syllabus; the local outline maps it to organolithium addition at C2/LiH loss, but local teaching sources do not establish complete scope/conditions. See the original [Ziegler–Zeiser paper](https://doi.org/10.1002/jlac.19314850111) before extending the schematic.
