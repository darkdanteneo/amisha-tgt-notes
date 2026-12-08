# molecular physical properties

### Molecular speeds and mean free path

- **Ideal kinetic model:** point molecules:
  - Random straight-line motion between collisions.
  - Elastic collisions.
  - Intermolecular forces negligible except during collisions.
- Gas pressure: molecular momentum transfer to walls. Kinetic relation:
  $$
  p=\tfrac13\rho c_{rms}^2;\qquad
  c_{rms}=\sqrt{3RT/M},\quad c_{avg}=\sqrt{8RT/\pi M},\quad c_{mp}=\sqrt{2RT/M}.
  $$
  Thus $c_{mp}<c_{avg}<c_{rms}$; use molar mass $M\;\mathrm{kg\,mol^{-1}}$ with $R$.
- Higher $T$ → broader Maxwell speed distribution, shifted to higher speeds.
- Same $T$: lighter gas → distribution shifted to higher speeds.
- Curve area: total number or fraction of molecules.
- ![Maxwell–Boltzmann speed distributions at two temperatures](images/phys_maxwell_speeds.svg)
- Q20 tests the relation between entropy and multiplicity: $W=\exp(S/k_B)$.
- See the statistical-thermodynamics chapter for the difference between multiplicity and the Boltzmann population factor.
- Van der Waals equation for $n$ mol:
  $$
  \left(p+\frac{a n^2}{V^2}\right)(V-nb)=nRT.
  $$
  - $a$: intermolecular attraction correction.
  - $b$: molecular excluded-volume correction.
  - At the critical point (molar form): $V_{m,c}=3b$, $p_c=a/(27b^2)$, $T_c=8a/(27Rb)$, $Z_c=3/8$.
- For hard-sphere molecules of diameter $d$ and number density $N/V$, the mean free path is:
  $$
  \lambda=\frac{1}{\sqrt2\pi d^2(N/V)}=\frac{k_BT}{\sqrt2\pi d^2p}.
  $$
- **Scale check.** At 300 K, 1 bar, $d\approx0.37$ nm, $\lambda\approx7\times10^{-8}$ m (about 70 nm). Higher pressure shortens $\lambda$; higher T at fixed pressure lengthens it.

### Surface tension

- **Surface tension:** $\gamma=F/L=dW/dA$; its units are N m⁻¹ or J m⁻².
- Molecules at a surface have excess free energy compared with those in the bulk; surfactants lower water's surface tension $\gamma$.
- Young–Laplace pressure: liquid drop $\Delta p=2\gamma/r$; soap bubble has two surfaces, $\Delta p=4\gamma/r$.
- Capillary rise/depression for circular tube:
  $$
  h=\frac{2\gamma\cos\theta}{\rho gr}.
  $$
  Water in clean glass: wetting ($\theta<90^\circ$) → rise; mercury/nonwetting: $\cos\theta<0$ → depression.
- Measurements: capillary rise, stalagmometer drop weight/number, du Noüy ring.
- Control temperature/cleanliness; trace surfactant affects surface tension.

### Viscosity and flow

- Newtonian fluid: dynamic viscosity $\eta=\tau/(du/dy)$ (Pa·s).
- Kinematic viscosity $\nu=\eta/\rho$ (m² s⁻¹).
- Poiseuille laminar flow through capillary:
  $$
  \frac{V}{t}=\frac{\pi r^4\Delta p}{8\eta l}.
  $$
  Flow $\propto r^4$; radius calibration essential.
- Low Reynolds number: small-sphere Stokes drag $F_d=6\pi\eta r v$.
- Falling-sphere viscometry: terminal speed + tube-wall corrections.
- Ostwald viscometer (same instrument): $\eta_1/\eta_2\approx\rho_1t_1/(\rho_2t_2)$; use calibration/temperature control and laminar-flow conditions.
- Liquids: $T\uparrow$ usually → $\eta\downarrow$ (easier molecular flow).
- Gases: $T\uparrow$ usually → $\eta\uparrow$ (greater momentum transport).
