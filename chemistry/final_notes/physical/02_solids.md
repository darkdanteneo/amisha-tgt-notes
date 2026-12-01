# Unit 1(c)(ii): Solids

> **Core workflow:**
> 1. Identify crystal/lattice geometry.
> 2. Index the plane and calculate \(d_{hkl}\).
> 3. Apply Bragg's law.
> 4. Interpret allowed reflections and structure.
> - Keep \(\theta\) (beam-to-plane angle) distinct from instrument \(2\theta\).

## 1. Forms and Classification of Solids

### 1.1 Crystalline vs Amorphous Solids

| Property | Crystalline | Amorphous |
|---|---|---|
| Order | long-range periodic | short-range only |
| Melting | sharp \(T_m\) | softens over a range |
| Cleavage/XRD | definite planes; sharp diffraction peaks | irregular fracture; diffuse halos |
| Examples | NaCl, quartz | glass, many polymers |

### 1.2 Anisotropy vs Isotropy

- **Anisotropy:** a measured property depends on direction in the crystal (e.g. refractive index, electrical/thermal conductivity); follows directional lattice order.
- **Isotropy:** a property is the same in all directions.
  - Amorphous solids are generally isotropic.
  - A cubic single crystal may be isotropic for some second-rank properties.
- A polycrystalline aggregate often appears isotropic when grain directions are random.

### 1.3 Polymorphism and Isomorphism

- **Polymorphism:** same chemical composition, different crystal structures (e.g. CaCO\(_3\): calcite/aragonite; carbon: diamond/graphite); properties differ.
- **Isomorphism:** different substances adopt the same structure and can sometimes form mixed crystals (e.g. alum family); similar ionic size/charge encourages substitution.
- Allotropy is polymorphism for an element.

## 2. Symmetry Elements in Crystals

### 2.1 Fundamental Symmetry Elements and Operations

- **Rotation axis \(n\):** rotation by \(360^\circ/n\) leaves the crystal unchanged; crystallographic lattices permit \(n=1,2,3,4,6\).
- **Mirror plane \(m\):** reflection across plane leaves pattern unchanged.
- **Centre of inversion \(i\):** \((x,y,z)\mapsto(-x,-y,-z)\).
- **Rotation–inversion axis \(\bar n\):** rotation followed by inversion.
- Distinguish an element (axis/plane/centre) from the operation performed about/across it. A general crystal has identity operation as well.

### 2.2 Total 23 Symmetry Elements in a Cube (Holohedral Cubic Class \(O_h\) / \(m\bar{3}m\))

- Cubic holohedral point class: **23 non-identity geometrical symmetry elements**.
  - 3 fourfold axes; 4 threefold body-diagonal axes; 6 twofold axes.
  - 9 mirror planes; 1 inversion centre.
- Count: \(3+4+6+9+1=23\). The group has 48 symmetry operations including identity; do not confuse operations with geometrical elements.

## 3. Space Lattices, Unit Cells, Crystal Systems, and Bravais Lattices

### 3.1 Space Lattice, Basis, and Unit Cell Parameters

- **Lattice:** periodic array of equivalent points. **Crystal structure = lattice + motif/basis** (atom, ion, or group attached to every point).
- Unit cell edge lengths \(a,b,c\); interaxial angles \(\alpha=\angle(b,c),\ \beta=\angle(a,c),\ \gamma=\angle(a,b)\).
- Lattice point contribution: corner \(1/8\), face \(1/2\), edge \(1/4\), interior \(1\).
- Cubic conventional cell: simple cubic (SC) \(Z=1\); body-centred cubic (BCC) \(Z=2\); face-centred cubic (FCC) \(Z=4\).
- Cubic packing efficiencies \(=\) occupied sphere volume / cell volume: SC 0.52, BCC 0.68, FCC 0.74 (FCC/CCP and HCP are close-packed).

### 3.2 The 7 Crystal Systems and 14 Bravais Lattices

| System | Edge/angle constraints | Bravais lattices |
|---|---|---|
| Triclinic | \(a\ne b\ne c;\ \alpha\ne\beta\ne\gamma\ne90^\circ\) | P |
| Monoclinic | \(a\ne b\ne c;\ \alpha=\gamma=90^\circ,\ \beta\ne90^\circ\) | P, C |
| Orthorhombic | \(a\ne b\ne c;\ \alpha=\beta=\gamma=90^\circ\) | P, C, I, F |
| Tetragonal | \(a=b\ne c;\) all angles \(90^\circ\) | P, I |
| Trigonal (rhombohedral) | \(a=b=c;\ \alpha=\beta=\gamma\ne90^\circ\) (rhombohedral cell) | R |
| Hexagonal | \(a=b\ne c;\ \alpha=\beta=90^\circ,\ \gamma=120^\circ\) | P |
| Cubic | \(a=b=c;\) all angles \(90^\circ\) | P, I, F |

- P = primitive; C = base-centred; I = body-centred; F = face-centred; R = rhombohedral. Count: \(1+2+4+2+1+1+3=14\).
- HCP describes a common structure, not an additional Bravais lattice (its lattice is primitive hexagonal with a two-atom basis).

### 3.3 Identification of Lattice Planes and Cubic Packing Fractions

- A lattice plane is a regularly repeated set of equivalent points/atoms. In cubic cells, sphere-contact geometry:
  - SC: atoms touch along edge, \(4r=a\).
  - BCC: touch along body diagonal, \(4r=\sqrt3a\).
  - FCC: touch along face diagonal, \(4r=\sqrt2a\).
- Derive packing fraction as \(Z(4\pi r^3/3)/a^3\): SC \(=\pi/6=0.524\); BCC \(=\sqrt3\pi/8=0.680\); FCC \(=\pi/(3\sqrt2)=0.740\).

## 4. Laws of Crystallography

### 4.1 Law of Constancy of Interfacial Angles (Steno's Law, 1669)

- Matching faces of the same crystal substance meet at the same angles under the same conditions. These angles do not depend on crystal size or shape.
- Use a contact goniometer to compare angles; external face size may vary, internal lattice symmetry fixes the angle.

### 4.2 Law of Rational Indices (Haüy's Law, 1784) & Weiss Indices

- Intercepts of crystal faces on crystallographic axes are simple rational multiples of unit translations \(a,b,c\).
- Weiss intercept form \((pa,qb,rc)\); Miller indices are reciprocals of \(p,q,r\), reduced to the smallest integer ratio.
- Parallel axis \(=\infty\) intercept \(\to0\) index; a negative intercept is shown with a bar (e.g. \(\bar1\)).

### 4.3 Law of Symmetry

- Crystals of the same substance possess the same combination of symmetry elements, even when individual faces are unequal in size/development.
- Symmetry constrains equivalent faces, directions, and diffraction reflections.

## 5. Miller Indices and Interplanar Spacing (\(d_{hkl}\))

### 5.1 Step-by-Step Determination of Miller Indices \((hkl)\)

1. Express axis intercepts in units of \(a,b,c\).
2. Take reciprocals.
3. Clear fractions; reduce to smallest integer triplet.
4. Put \((hkl)\) in parentheses; use a bar for negative integer. A zero index means plane is parallel to that axis.
- **Example:** intercepts \(a,2b,\infty c\to(1,2,\infty)\to(1,\frac12,0)\to(210)\).
- Intercepts \(-a,b,c\to(-1,1,1)\to(\bar111)\).
- **Notation:**
  - \((hkl)\): one plane/family of parallel planes; \(\{hkl\}\): symmetry-equivalent plane family.
  - \([uvw]\): direction; \(\langle uvw\rangle\): equivalent directions.
  - In cubic crystals \([hkl]\) is normal to \((hkl)\); generally this is not true.

![Intercept method, Miller indices, and Bragg geometry](images/02_crystal_planes.svg)

### 5.2 Interplanar Spacing (\(d_{hkl}\)) Formulas

- Cubic:
  \[
  \frac{1}{d_{hkl}^2}=\frac{h^2+k^2+l^2}{a^2},\qquad
  d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}.
  \]
- Orthorhombic: \(1/d^2=h^2/a^2+k^2/b^2+l^2/c^2\).
- Tetragonal: \(1/d^2=(h^2+k^2)/a^2+l^2/c^2\).
- Hexagonal: \(1/d^2=\frac{4}{3}(h^2+hk+k^2)/a^2+l^2/c^2\).
- **Cubic \(d\)-spacings:** (100) \(a\); (110) \(a/\sqrt2\); (111) \(a/\sqrt3\); (200) \(a/2\).
  - Close-packed plane families: FCC includes \(\{111\}\); BCC includes \(\{110\}\).

### 5.3 Plane Families and \(d\)-Spacing Ratios in SC, BCC, and FCC

- Geometric \(d_{hkl}\) formula is same for all cubic lattices; **reflection intensity/allowedness** differs due to lattice-centering structure factor.
- Relative \(d\) for (100):(110):(111):(200) is \(1:1/\sqrt2:1/\sqrt3:1/2\) in any cubic cell; for BCC the (100) reflection is systematically absent; for FCC (100),(110) absent.

## 6. X-Ray Diffraction by Crystals and Bragg's Law

### 6.1 X-Rays as Probes of Crystal Lattices and Bragg's Law Derivation

- X-ray wavelength (\(\sim0.1\) nm) is comparable with interatomic spacing. Scattered waves from repeated planes interfere.
- Rays reflected from adjacent planes at glancing angle \(\theta\) have extra path \(AB+BC=d\sin\theta+d\sin\theta=2d\sin\theta\).
- Constructive interference requires path difference \(n\lambda\):
  \[
  n\lambda=2d\sin\theta,\qquad
  d=\frac{n\lambda}{2\sin\theta},\qquad
  \lambda=\frac{2d\sin\theta}{n}.
  \]
  \(n=1,2,\dots\), \(\lambda,d\) same length units. \(\theta\) is measured from planes; diffractometer peak is often reported as \(2\theta\).
- **Worked Bragg calculation:** Cu K\(\alpha\), \(\lambda=0.1540\ {\rm nm}\), first-order peak at \(2\theta=40.0^\circ\).
  - Use \(\theta=20.0^\circ\): \(d=0.1540/[2\sin20^\circ]=0.225\ {\rm nm}\).
  - If this is cubic (111), \(a=d\sqrt3=0.390\ {\rm nm}\).
- Always convert instrument \(2\theta\) to \(\theta\), identify order \(n\), and check \(n\lambda\le2d\).

### 6.2 Experimental Methods: Laue Method vs Bragg / Debye–Scherrer Powder Method

| Method | Sample/radiation | Pattern/use |
|---|---|---|
| Laue | stationary single crystal, polychromatic X-rays | spots; symmetry/orientation and crystal quality |
| Rotating-crystal / Bragg spectrometer | single crystal with monochromatic X-rays; vary angle | reflections at Bragg conditions; lattice spacing |
| Debye–Scherrer powder | finely powdered/randomly oriented sample, monochromatic beam | cones recorded as rings; phase identification and lattice constants |

- A powder supplies many crystallite orientations, so some grains meet each Bragg condition without rotating the whole sample.

### 6.3 Structure Factor and Systematic Absences (Selection Rules) for SC, BCC, FCC

- Scattered amplitude is \(F_{hkl}=\sum_j f_j\exp[2\pi i(hx_j+ky_j+lz_j)]\), where \((x_j,y_j,z_j)\) are fractional atom positions and \(f_j\) scattering factors.
- SC: no centering cancellation; all \(hkl\) geometrically allowed.
- BCC lattice points \((0,0,0),(1/2,1/2,1/2)\): \(F=f[1+(-1)^{h+k+l}]\); allowed only when \(h+k+l\) is even.
- FCC lattice points at corners and face centres: allowed when \(h,k,l\) are all even or all odd; mixed parity reflections cancel.
- These are lattice-centering rules; a multi-atom basis can add further extinctions/intensity changes. A missing peak is not proof that the plane spacing does not exist.

### 6.4 Worked Bragg Angle Numericals

- **Cubic lattice example:** \(a=0.400\ {\rm nm}\), plane (200).
  - \(d=0.400/\sqrt4=0.200\ {\rm nm}\).
  - For \(\lambda=0.154\ {\rm nm}, n=1\): \(\sin\theta=\lambda/(2d)=0.385\).
  - \(\theta=22.6^\circ\); instrument angle \(2\theta=45.2^\circ\).
- **(110) route + extinction check:**
  - For cubic BCC \(a=0.400\ {\rm nm}\): \(d_{110}=a/\sqrt{1^2+1^2}=0.283\ {\rm nm}\).
  - With Cu K\(\alpha\), \(\sin\theta=0.154/(2\times0.283)=0.272\), so \(\theta=15.8^\circ\) and \(2\theta=31.6^\circ\).
  - BCC permits (110), since \(h+k+l=2\) is even.
  - FCC extinguishes (110), since its indices have mixed parity.
  - The spacing exists geometrically in both, but an FCC (110) peak is systematically absent.
- If a calculated \(\sin\theta>1\), that order/plane cannot diffract at the chosen wavelength.

## 7. Qualitative Structures of \(\text{NaCl}\), \(\text{KCl}\), and \(\text{CsCl}\)

### 7.1 Ionic Crystal Packing and Radius-Ratio Rules

- Radius ratio \(r_+/r_-\) estimates the largest anion coordination possible for rigid spheres; it is a guide, not a law (polarization/covalency and packing matter).
- Approximate thresholds: tetrahedral CN 4 \(0.225\)–\(0.414\); octahedral CN 6 \(0.414\)–\(0.732\); cubic CN 8 \(>0.732\).

### 7.2 Rock-Salt Structure (\(\text{NaCl}\) and \(\text{KCl}\))

- Cl\(^{-}\) forms an FCC array; Na\(^{+}\) occupies all octahedral holes (edge centres + body centre), or exchange ion roles.
- Each ion has 6 nearest neighbours of opposite charge (octahedral coordination); 4 NaCl formula units per conventional FCC cell.
- KCl has the same rock-salt arrangement under ordinary conditions. Contact along cube edge: \(a=2(r_++r_-)\).

### 7.3 Cesium Chloride Structure (\(\text{CsCl}\))

- One ion at cube corners, other at body centre; 8:8 coordination. One formula unit per conventional cubic cell.
- CsCl is **not** a one-species BCC Bravais lattice: it is a primitive cubic lattice plus two-ion basis; the two positions carry different species.
- Nearest-neighbour contact along body diagonal: \(\sqrt3\,a/2=r_++r_-\).

![NaCl, KCl, and CsCl coordination and unit-cell basis](images/02_ionic_structures.svg)

### 7.4 XRD Comparison of \(\text{NaCl}\) vs \(\text{KCl}\) (Isoelectronic \(\text{K}^+\) / \(\text{Cl}^-\) Effect)

- NaCl and KCl have the rock-salt/FCC Bravais arrangement, but diffraction intensities depend on the basis scattering factors.
- K\(^{+}\) and Cl\(^{-}\) are isoelectronic (18 electrons each); their X-ray scattering factors are similar.
  - Reflections whose amplitudes involve their difference become very weak.
  - The pattern can resemble simple-cubic spacing \(a/2\); do not infer a different coordination structure from weak peaks alone.

## 8. Defects in Crystals

### 8.1 Thermodynamic Origin of Point Defects

- Defects cost formation energy but increase configurational entropy; at \(T>0\) equilibrium crystals contain a finite defect population.
- Defects affect density, diffusion, colour, ionic/electronic conductivity, and mechanical properties.

### 8.2 Stoichiometric Point Defects (Intrinsic Defects)

- **Stoichiometric** means that the solid keeps the same ratio of ions as its ideal formula.
- **Intrinsic** means the defect forms within the pure crystal, without a foreign impurity.

- **Schottky:** paired cation and anion vacancies in an ionic lattice; stoichiometry/charge preserved, density decreases (e.g. NaCl, KCl).
- **Frenkel defect:**
  - An ion leaves its normal lattice site and moves to an interstitial site.
  - This creates a vacancy–interstitial pair.
  - Ion ratio and bulk density stay nearly the same.
  - It often involves small cations, e.g. AgCl.
- In a Frenkel pair, one species' site count changes but composition does not. At a fixed temperature, defect population rises with \(T\).

### 8.3 Non-Stoichiometric Defects

- **Metal excess:** anion vacancy with trapped electron (F-centre; often colour) or extra cation in interstitial site plus electron compensation.
- **Metal deficiency:** cation vacancies balanced by some neighbouring cations in higher oxidation states (e.g. FeO has Fe\(^{2+}\)/Fe\(^{3+}\) with cation vacancies).
- Charge neutrality still holds overall; formula ratios depart from simple integer stoichiometry.

### 8.4 Impurity and Doping Defects

- Substitutional impurity replaces a host ion; interstitial impurity occupies a void. Aliovalent dopant requires compensating vacancies/electrons/holes.
- Example: Sr\(^{2+}\) replacing Na\(^{+}\) in NaCl requires charge compensation (e.g. cation vacancies); Y\(^{3+}\) in ZrO\(_2\) creates oxygen vacancies, enhancing oxide-ion conductivity.

### Syllabus check

- **Covered:**
  - Solid forms, anisotropy/isotropy, polymorphism and symmetry.
  - Unit-cell counts, crystal systems and all 14 Bravais lattices; crystallographic laws.
  - Miller indices and \(d\)-spacings; X-ray methods, Bragg derivation/calculation and selection rules.
  - NaCl/KCl/CsCl packing and structures; intrinsic, non-stoichiometric and impurity defects.
- **Diagrams:** [plane indexing/Bragg geometry](images/02_crystal_planes.svg) and [ionic unit cells](images/02_ionic_structures.svg).
- **Application patterns:** index a plane from intercepts; calculate \(d,a,\theta,2\theta\); use structure-factor selection rules; distinguish formula units and coordination.

### Local sources and outline

- [Syllabus checklist](../../physical_outline/SYLLABUS_COVERAGE.md#ii-solids)
- [Detailed topic outline and source map](../../physical_outline/02_solids.md)
- [Local solids and diffraction source summary](../../extracted_reference/03_physical_chemistry/01_Solutions_and_Solids.md)
- [Bragg's law source](../../raw_data/03_physical_chemistry/specialized_topics/Bragg's_law.md); [Miller index source](../../raw_data/03_physical_chemistry/specialized_topics/Miller_index.md)
- [LibreTexts solids chapter](../../raw_data/03_physical_chemistry/lt_physical_libretexts/32_31_Solids_and_Surface_Chemistry.md); [NCERT structure/diffraction source](../../raw_data/03_physical_chemistry/ncert_12_part1/lech101.pdf)
