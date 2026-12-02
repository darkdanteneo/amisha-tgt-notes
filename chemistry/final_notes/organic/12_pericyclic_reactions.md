# 12. Pericyclic reactions

- A pericyclic reaction forms and breaks bonds in one concerted step through a cyclic arrangement of overlapping orbitals.
- Orbital symmetry indicates whether the concerted pathway is allowed; use it to predict the bonding pattern and stereochemistry.

![Frontier orbitals and phase patterns for ethylene, conjugated polyenes and allyl](images/12_frontier_orbitals.svg)

## 1. Orbitals, phase and the selection-rule shortcut

- **Phase:** the sign (`+`/`−`) of an orbital wave, not an electric charge. A node is a region where the wavefunction is zero; opposite phases lie on either side.
- Conjugated chain: `N` p orbitals → `N` π molecular orbitals (MOs); energy generally rises with node count; fill lowest MO first, 2 e⁻/MO.
- Ethylene: `ψ₁(+ +)` bonding; `ψ₂(+ −)` antibonding. Two π electrons occupy `ψ₁`.
- 1,3-butadiene: 4π electrons occupy `ψ₁(++++)` and `ψ₂(++−−)`; its lowest unoccupied molecular orbital (LUMO) is `ψ₃(+−−+)`.
- 1,3,5-hexatriene: 6π electrons occupy the lowest three MOs; the highest occupied molecular orbital (HOMO) is `ψ₃(++−−++)` and the LUMO is `ψ₄(+−−++−)`.
- Allyl system:
  - Orbitals: `ψ₁(+++)` bonding, `ψ₂(+0−)` nonbonding, `ψ₃(+−+)` antibonding.
  - Cation (2π): `ψ₁²`.
  - Radical (3π): `ψ₁²ψ₂¹`.
  - Anion (4π): `ψ₁²ψ₂²`.
- **Frontier molecular orbital (FMO) test:** new bond requires matching orbital-end phases.
  - HOMO/LUMO phase matching indicates concerted orbital-symmetry allowedness.
- **Perturbational molecular orbital (PMO) view:** favourable occupied–empty orbital overlap lowers energy.
  - Same selection rules as FMO/Woodward–Hoffmann.
- **Correlation-diagram view:** track reactant → product MOs as geometry changes.
- Thermally allowed ground-state path: occupied reactant MOs correlate with occupied product MOs.
  - Allowed path avoids symmetry-forbidden crossing.

![Schematic Woodward–Hoffmann orbital correlation for the thermal Diels–Alder reaction](images/12_diels_alder_correlation.svg)

*The S/A labels are symmetry with respect to the conserved mirror plane. The level spacing is qualitative; the figure shows symmetry-preserving correlation and ground-state occupancy, not measured orbital energies.*
- **Thermal vs photochemical:** light changes orbital occupancy and possibly allowed pathway.
  - Count electrons, then apply electrocyclic/cycloaddition rule.

## 2. Electrocyclic reactions

- A σ bond forms or breaks between the ends of a conjugated π system.
- The terminal p orbitals rotate during the reaction, so the starting geometry affects the product stereochemistry.

| Conjugated electrons | Thermal mode | Photochemical mode | Example |
|---:|---|---|---|
| `4n` | **Conrotatory** | Disrotatory | 4π butadiene ⇌ cyclobutene |
| `4n+2` | **Disrotatory** | Conrotatory | 6π hexatriene ⇌ cyclohexadiene |

![Terminal p-orbital phases and thermal versus photochemical electrocyclic rotations](images/12_electrocyclic_phase_modes.svg)

- Terminal rotation:
  - **Conrotation:** terminal groups rotate in same sense.
  - **Disrotation:** they rotate in opposite senses.
- Count all conjugated-array electrons: butadiene 4π, hexatriene 6π.
- **Worked cue:** heat 6π hexatriene derivative → disrotatory closure.
  - Starting `E/Z` plus terminal rotation → product cis/trans.
  - Draw the terminal rotations.
- **Allyl electrocyclization:** idealized closed-shell: allyl cation (2π, `4n+2`) disrotatory; allyl anion (4π) conrotatory.
- Open-shell allyl radical: state the occupation of its singly occupied molecular orbital (SOMO); a closed-shell rule alone is insufficient.

## 3. Cycloaddition and cheletropic reactions

| Thermal electron count | Symmetry-allowed topology | Typical example |
|---:|---|---|
| `4n+2` | Suprafacial on both components (`s,s`) | 6π Diels–Alder `[4+2]` |
| `4n` | One suprafacial and one antarafacial (`s,a`) | A simple alkene `[2+2]` is not thermally allowed `s,s`; `s,a` is geometrically difficult |

![Allowed thermal suprafacial Diels–Alder versus forbidden thermal suprafacial alkene [2+2]](images/12_cycloaddition_allowedness.svg)

- Bond formation on a π component:
  - **Suprafacial:** both new bonds on same face.
  - **Antarafacial:** they form on opposite faces.
- Alkene `[2+2]`: thermal `s,s` forbidden; photochemical `s,s` allowed → cyclobutane.
- **Diels–Alder:** 4π diene + 2π dienophile → cyclohexene ring.
  - Diene: s-cis; both components suprafacial.
  - Dienophile stereochemistry retained.
  - Normal-demand acceleration: electron-withdrawing dienophile and electron-donating diene substituents.
- **Ketene `[2+2]`:** ketenes can undergo thermal `[2+2]` cycloaddition with alkenes because the ketene’s orthogonal π systems permit a favorable orbital interaction unavailable to a simple pair of alkenes.
- **1,3-Dipolar `[3+2]`:** 4π dipole + 2π alkene → five-membered ring; thermal `s,s` allowed (e.g. azide + alkyne → triazole).
  - Regioselectivity: substituent polarization/FMO coefficients.
- **Cheletropic reaction:** two σ bonds form/break at one atom at one end of π system.
  - Examples: SO₂ addition to/elimination from a diene; carbene addition to an alkene.
  - Both bonds: one cyclic orbital event.

**Diels–Alder example:** cyclopentadiene + maleic anhydride → norbornene dicarboxylic anhydride; the endo adduct is commonly the kinetic product. A suprafacial reaction preserves cis substituents on the dienophile in the product.

## 4. Sigmatropic rearrangements and ene reaction

- A σ bond moves across a π system while the π bonds shift at the same time.
- In `[i,j]`, count atoms along each of the two paths from the original σ-bond ends to the new bond ends; the numbers identify the rearrangement.
- Cyclic electron count controls thermal topology.

| Shift | Cyclic electrons | Thermal allowed topology | Photochemical topology | Exam example |
|---|---:|---|---|---|
| `[1,3]` H | 4 | Antarafacial; usually geometrically difficult in an ordinary open chain | Suprafacial | Compare thermal vs light-promoted H shift |
| `[1,5]` H | 6 | Suprafacial | Antarafacial | Thermal H migration across a pentadienyl system |
| `[1,7]` H | 8 | Antarafacial | Suprafacial | Usually difficult thermally unless the chain reaches both faces |
| `[3,3]` | 6 | Suprafacial on both ends | One component antarafacial | Cope, Claisen and aza-Cope |
| `[2,3]` | 6 | Suprafacial on both ends | One component antarafacial | Wittig `[2,3]` rearrangement |

- `[3,3]`: concerted six-electron cyclic array; orbital phases match at both ends.
- **Worked pattern: thermal `[1,5]-H` shift:** five p centres + migrating C–H σ bond = six-electron cyclic array.
  - Heat: H migrates between termini on same face (**suprafacial**).
  - π bonds shift one position → isomeric diene.
  - Thermal `[1,3]-H`: antarafacial overlap, usually inaccessible to short planar chain.

![Suprafacial topology of a thermal [1,5]-hydrogen sigmatropic shift](images/12_sigmatropic_15H.svg)

### Five more pathway checks

![Compact substrate-to-product sketches for ene, cheletropic, 1,3-dipolar, ketene [2+2] and aza-Cope reactions](images/12_named_pathways.svg)

| Pathway | Minimal pattern to draw | Check before naming the product |
|---|---|---|
| Alder–ene | Alkene with allylic H + enophile → new C–C bond, shifted alkene, transferred H | One concerted six-electron array |
| Cheletropic | Diene + SO₂ (or carbene) → two bonds to one atom | Both bonds form/break at the same terminus in one cyclic event |
| 1,3-dipolar [3+2] | Azide + alkyne → five-membered triazole | 4π dipole + 2π dipolarophile; regioselectivity may vary |
| Ketene [2+2] | R₂C=C=O + alkene → cyclobutanone | Ketene has two orthogonal π systems; do not apply simple alkene–alkene rule |
| Aza-Cope [3,3] | Allylic amine/iminium framework → rearranged iminium; hydrolysis can trap carbonyl | Six-electron suprafacial shift; identify the N-containing tether and hydrolysis product |
- **Cope:** 1,5-diene → rearranged 1,5-diene; equilibrium favours lower-energy alkene arrangement.
- **Claisen:** allyl vinyl ether → γ,δ-unsaturated carbonyl after tautomerization. Six-membered chair-like TS gives predictable stereochemistry.
- **Aza-Cope:** N-containing `[3,3]` analogue; iminium formation/hydrolysis may trap rearranged carbonyl product.
- **Ene (Alder–ene):** ene (alkene with allylic H) + enophile → C–C bond, shifted C=C, transferred H; concerted, normally suprafacial 6e⁻ process.
  - Heat/Lewis acid may promote.

## 5. Quick reaction-prediction routine

1. Draw cyclic p-orbital array; count σ pair + participating π electrons.
2. Mark phases at forming/breaking bonds.
3. State thermal/photochemical conditions.
4. Apply electrocyclic rotation, cycloaddition topology or sigmatropic supra/antara mode.
5. Track substituent stereochemistry; predict regioisomer/major product only when uniquely supported.

### Mini-checks

- Heat 4π diene ring closure: **conrotatory**.
- Irradiate 6π triene ring closure: **conrotatory** (photochemical rule reverses thermal disrotation).
- Thermal ethylene + ethylene `[2+2]`: **forbidden suprafacial/suprafacial**; UV irradiation permits the s,s pathway.
- Thermal 4π + 2π `[4+2]`: **allowed s,s**; hence the Diels–Alder reaction.
- Thermal `[1,5]`-H shift: **suprafacial**, six-electron process.
