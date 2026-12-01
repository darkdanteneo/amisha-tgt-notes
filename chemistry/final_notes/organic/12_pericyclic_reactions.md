# 12. Pericyclic reactions

- A pericyclic reaction happens in one concerted step (bonds form and break together) through a ring-like group of overlapping orbitals.
- Use orbital symmetry to predict **allowedness**, then determine product connectivity and stereochemistry.

![Frontier orbitals and phase patterns for ethylene, conjugated polyenes and allyl](images/12_frontier_orbitals.svg)

## 1. Orbitals, phase and the selection-rule shortcut

- **Phase** is the sign (`+` or `−`) of the orbital wave, not electrical charge. A node is a boundary between opposite phases.
- A conjugated chain with `N` p orbitals has `N` π molecular orbitals (MOs). Their energy generally rises with the number of nodes. Fill from the lowest MO; each holds 2 e⁻.
- Ethylene: `ψ₁(+ +)` bonding; `ψ₂(+ −)` antibonding. Two π electrons occupy `ψ₁`.
- 1,3-butadiene: four π electrons occupy `ψ₁(++++)` and `ψ₂(++−−)`; `ψ₃(+−−+)` is the lowest unoccupied molecular orbital (LUMO).
- 1,3,5-hexatriene: six π electrons occupy the three lowest MOs. Its highest occupied MO (HOMO) is `ψ₃(++−−++)`; its LUMO is `ψ₄(+−−++−)`.
- Allyl system:
  - Orbitals: `ψ₁(+++)` bonding, `ψ₂(+0−)` nonbonding, `ψ₃(+−+)` antibonding.
  - Cation (2π): `ψ₁²`.
  - Radical (3π): `ψ₁²ψ₂¹`.
  - Anion (4π): `ψ₁²ψ₂²`.
- **Frontier molecular orbital (FMO) test:** at each new bond, the orbital ends should overlap with matching phases.
  - Matching HOMO and LUMO phases show whether the concerted pathway is allowed by orbital symmetry.
- **Perturbational molecular orbital (PMO) view:** reactions are favored when occupied and empty orbitals overlap in a way that lowers energy.
  - It gives the same selection rules as FMO/Woodward–Hoffmann analysis.
- **Correlation-diagram view:** follow reactant MOs into product MOs as geometry changes.
- For a thermally allowed ground-state reaction, occupied reactant MOs connect to occupied product MOs as the geometry changes.
  - The allowed pathway avoids a symmetry-forbidden crossing.

![Schematic Woodward–Hoffmann orbital correlation for the thermal Diels–Alder reaction](images/12_diels_alder_correlation.svg)

*The S/A labels are symmetry with respect to the conserved mirror plane. The level spacing is qualitative; the figure shows symmetry-preserving correlation and ground-state occupancy, not measured orbital energies.*
- **Thermal vs photochemical:** light changes which orbitals contain electrons, so the allowed reaction can change.
  - Apply the matching electrocyclic or cycloaddition rule below after counting the electrons.

## 2. Electrocyclic reactions

- One σ bond forms / opens at the termini of a conjugated π system.
- Terminal p lobes rotate; the product retains stereochemical memory.

| Conjugated electrons | Thermal mode | Photochemical mode | Example |
|---:|---|---|---|
| `4n` | **Conrotatory** | Disrotatory | 4π butadiene ⇌ cyclobutene |
| `4n+2` | **Disrotatory** | Conrotatory | 6π hexatriene ⇌ cyclohexadiene |

![Terminal p-orbital phases and thermal versus photochemical electrocyclic rotations](images/12_electrocyclic_phase_modes.svg)

- Terminal rotation:
  - **Conrotation:** both terminal groups rotate in the same sense.
  - **Disrotation:** they rotate in opposite senses.
- Count all electrons in the conjugated electrocyclic array: e.g. 4π for butadiene, 6π for hexatriene.
- **Worked cue:** heating a 6π hexatriene derivative gives disrotatory ring closure.
  - Use the starting `E/Z` arrangement to see whether the substituents end up cis or trans.
  - Draw the terminal rotations.
- **Allyl electrocyclization:** in the idealized closed-shell model, allyl cation (2π, `4n+2`) is disrotatory; allyl anion (4π) is conrotatory.
- For open-shell allyl-radical reactions, state SOMO occupation; do not apply a closed-shell rule alone.

## 3. Cycloaddition and cheletropic reactions

| Thermal electron count | Symmetry-allowed topology | Typical example |
|---:|---|---|
| `4n+2` | Suprafacial on both components (`s,s`) | 6π Diels–Alder `[4+2]` |
| `4n` | One suprafacial and one antarafacial (`s,a`) | A simple alkene `[2+2]` is not thermally allowed `s,s`; `s,a` is geometrically difficult |

![Allowed thermal suprafacial Diels–Alder versus forbidden thermal suprafacial alkene [2+2]](images/12_cycloaddition_allowedness.svg)

- Bond formation on a π component:
  - **Suprafacial:** both new bonds form on the same face.
  - **Antarafacial:** they form on opposite faces.
- Thermal alkene `[2+2]` is photochemically allowed `s,s`; this is the basis of photochemical cyclobutane formation.
- **Diels–Alder:** 4π diene + 2π dienophile → cyclohexene ring.
  - The diene must be in an s-cis conformation; both components react suprafacially.
  - Dienophile substituent stereochemistry is retained.
  - Electron-withdrawing dienophile and electron-donating diene substituents commonly accelerate normal-demand reactions.
- **Ketene `[2+2]`:** ketenes can undergo thermal `[2+2]` cycloaddition with alkenes because the ketene’s orthogonal π systems permit a favorable orbital interaction unavailable to a simple pair of alkenes.
- **1,3-Dipolar `[3+2]`:** 4π dipole + 2π alkene → five-membered ring; thermal `s,s` allowed (e.g. azide + alkyne → triazole).
  - Regioselectivity depends on substituent polarization/FMO coefficients.
- **Cheletropic reaction:** two σ bonds form to, or break from, one atom at one end of a π system.
  - Examples: SO₂ addition to/elimination from a diene; carbene addition to an alkene.
  - Treat both bonds as one cyclic orbital event.

**Diels–Alder example:** cyclopentadiene + maleic anhydride → norbornene dicarboxylic anhydride; the endo adduct is commonly the kinetic product. A suprafacial reaction preserves cis substituents on the dienophile in the product.

## 4. Sigmatropic rearrangements and ene reaction

- A σ bond migrates across a π system while the π bonds shift.
- `[i,j]` locants identify the two ends of the reorganized framework.
- Total cyclic electron count controls thermal topology.

| Shift | Cyclic electrons | Thermal allowed topology | Photochemical topology | Exam example |
|---|---:|---|---|---|
| `[1,3]` H | 4 | Antarafacial; usually geometrically difficult in an ordinary open chain | Suprafacial | Compare thermal vs light-promoted H shift |
| `[1,5]` H | 6 | Suprafacial | Antarafacial | Thermal H migration across a pentadienyl system |
| `[1,7]` H | 8 | Antarafacial | Suprafacial | Usually difficult thermally unless the chain reaches both faces |
| `[3,3]` | 6 | Suprafacial on both ends | One component antarafacial | Cope, Claisen and aza-Cope |
| `[2,3]` | 6 | Suprafacial on both ends | One component antarafacial | Wittig `[2,3]` rearrangement |

- In a `[3,3]` shift, a six-electron ring-like array rearranges in one step. Orbital phases match at both ends.
- **Worked pattern: thermal `[1,5]-H` shift:** draw the five p centres and the migrating C–H σ bond as one six-electron ring-like array.
  - On heating, H leaves one terminus and bonds to the other from the same face (**suprafacial**).
  - π bonds shift by one position to give the isomeric diene.
  - A thermal `[1,3]-H` shift instead requires antarafacial overlap, usually inaccessible to a short, planar chain.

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
- **Cope:** 1,5-diene → rearranged 1,5-diene; equilibrium favors the lower-energy alkene arrangement.
- **Claisen:** allyl vinyl ether → γ,δ-unsaturated carbonyl compound after tautomerization. The six-membered chair-like transition state gives predictable stereochemistry.
- **Aza-Cope:** a nitrogen-containing `[3,3]` analogue; iminium formation and hydrolysis can trap the rearranged carbonyl product.
- **Ene (Alder–ene):** alkene with an allylic H (ene) + enophile → new C–C bond, shifted C=C and transferred H in one concerted, normally suprafacial six-electron process.
  - Heat or a Lewis acid may promote it.

## 5. Quick reaction-prediction routine

1. Draw the complete cyclic array of p orbitals; count electrons (σ-bond pair plus participating π electrons).
2. Mark orbital phases at each forming/breaking bond.
3. State thermal or photochemical conditions.
4. Apply the correct mode: electrocyclic rotation, cycloaddition topology, or sigmatropic supra/antara shift.
5. Carry substituent stereochemistry through the concerted geometry; include the regioisomer and major product only when the substrate permits a unique prediction.

### Mini-checks

- Heat 4π diene ring closure: **conrotatory**.
- Irradiate 6π triene ring closure: **conrotatory** (photochemical rule reverses thermal disrotation).
- Thermal ethylene + ethylene `[2+2]`: **forbidden suprafacial/suprafacial**; UV irradiation permits the s,s pathway.
- Thermal 4π + 2π `[4+2]`: **allowed s,s**; hence the Diels–Alder reaction.
- Thermal `[1,5]`-H shift: **suprafacial**, six-electron process.

## Syllabus coverage check

- MO symmetry, ethylene/butadiene/hexatriene/allyl frontier orbitals, reaction classes, correlation/FMO/PMO logic: §1 and figure.
- Electrocyclic conrotation/disrotation, `4n`/`4n+2`, thermal/photo rules and allyl cases: §2.
- Suprafacial/antarafacial cycloadditions, `4n`/`4n+2`, ketene `[2+2]`, 1,3-dipolar and cheletropic reactions: §3.
- H shifts, carbon shifts, Claisen, Cope, aza-Cope and ene reaction: §4.

**Sources:** [chapter outline and source map](../../organic_outline/12_pericyclic_reactions.md); [LibreTexts Morsch, Orbitals and Pericyclic Reactions](../../raw_data/02_organic_chemistry/lt_organic_morsch/30_29_Orbitals_and_Organic_Chemistry_-_Pericyclic_Reactions.md); [e-PG Pathshala P09 M26, Molecular orbital symmetry and frontier orbitals](../../raw_data/02_organic_chemistry/epgp/P09_Organic_III_Mech2/26_M-26._Molecular_orbital_symmetry_and_Frontier_molecular_orbitals.pdf); [Woodward–Hoffmann rules](../../raw_data/02_organic_chemistry/specialized_topics/Woodward–Hoffmann_rules.md); [Sigmatropic reactions](../../raw_data/02_organic_chemistry/specialized_topics/Sigmatropic_reaction.md).
