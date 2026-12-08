# non equilibrium and colloids

### Near-equilibrium transport and electrokinetics

- Equilibrium: no net flux.
- Chemical, electrical or thermal potential gradient → transport.
- Near equilibrium: linear phenomenological relation (measured, macroscopic):
  $$
  J_i=\sum_j L_{ij}X_j,\qquad \dot{s}_{\rm prod}=\sum_iJ_iX_i\ge0,
  $$
- Here $J_i$ are fluxes and $X_i$ are their conjugate driving forces (the matching thermodynamic forces; often gradients).
- $L_{ij}$ are transport coefficients. $\dot{s}_{\rm prod}$ is the rate of entropy production per unit volume.
- Define each flux–force pair so the entropy-production expression uses matching directions; for diffusion, $X=-\nabla\mu/T$ pairs with flux down the chemical-potential gradient, giving $\dot{s}_{\rm prod}=JX\ge0$ for a single uncoupled process.
- **Examples:** a temperature gradient drives heat flux; a chemical-potential gradient drives diffusion; an electrochemical-potential gradient drives ionic current.
- Coupled fluxes → cross-effects; Onsager reciprocity requires microscopic reversibility and appropriate symmetry.
- **Electrokinetic terms** describe motion involving a charged surface and its liquid double layer:
  - Electro-osmosis: electric field moves liquid relative to fixed charged surface.
  - Electrophoresis: field moves charged particles relative to liquid.
  - Streaming potential: pressure-driven flow carries diffuse-layer charge, creating an opposing voltage.
  - Sedimentation potential: moving particles drag their counterion atmosphere and generate voltage.
- For one fixed geometry, volume flow $Q$ and current $I$ can be linked to pressure and voltage differences.
- The coefficients include the geometry and length of the system:
  $$
  \begin{pmatrix}Q\\ I\end{pmatrix}=
  \begin{pmatrix}L_{pp}&L_{pV}\\L_{Ip}&L_{IV}\end{pmatrix}
  \begin{pmatrix}\Delta P\\\Delta V\end{pmatrix}.
  $$
- **Open circuit** ($I=0$): $\Delta V_{str}/\Delta P=-L_{Ip}/L_{IV}$.
  - The resulting voltage opposes pressure-driven transport of net diffuse-layer charge.
- **Blocked flow** ($Q=0$): $\Delta P_{eo}/\Delta V=-L_{pV}/L_{pp}$.
  - The induced pressure opposes electro-osmotic flow.
- Onsager reciprocity makes the cross-coefficients equal only when fluxes and forces use the correct conjugate normalization (a matching choice of definitions and units).
- Reverse voltage/pressure direction → sign changes.
- For a thin double layer and a weak field, the Helmholtz–Smoluchowski mobility magnitude is:
  $$
  |\mu_e|=|v/E|\approx\epsilon|\zeta|/\eta,
  $$
- Here $\epsilon$ is permittivity, $\zeta$ is zeta potential and $\eta$ is viscosity.
- Applicability depends on geometry, ionic strength and double-layer thickness.
- **Capillary assumptions:**
  - Long tube with radius $a$ and length $L$.
  - Thin double layer; low Reynolds number; negligible surface conduction.
  - Electro-osmotic flow: $u_{eo}/E=-\epsilon\zeta/\eta$ with $E=-\nabla\phi$ (field points toward decreasing potential).
  - Open-circuit streaming-potential magnitude: $|\Delta V_{str}/\Delta P|=\epsilon|\zeta|/(\eta\kappa)$, with bulk conductivity $\kappa$.
  - The sign depends on wall charge, electrode orientation and the definitions of $\Delta P$ and $\Delta V$. State the convention before assigning a sign.
- Pressure-driven mean flow in the same capillary: $\bar u_p=-a^2\nabla P/(8\eta)$ (Poiseuille).
- Relations fail for non-thin double layer relative to $a$, significant surface conduction or strongly non-Newtonian liquid.

### Colloid stability and electrical double layer

- A **colloid** contains dispersed particles, often about 1 nm–1 µm across. The exact range depends on the classification. The particle–medium interface strongly affects its properties.
- **Lyophilic sols:** strong solvent attraction; often reversible.
- **Lyophobic sols:** weaker solvent interaction; more electrolyte/coagulation sensitive.
- Surface charge: ionization, selective adsorption or lattice dissolution.
- Counterions: compact Stern + diffuse layers; bulk solution electrically neutral overall.
- **Zeta potential** $\zeta$: shear/slipping-plane potential relative to bulk; not exactly surface potential.
- Large $|\zeta|$ often improves electrostatic stability; steric effects/specific ion adsorption also matter.
- Added electrolyte → double-layer compression → reduced repulsion, easier coagulation.
- **Hardy–Schulze rule:** under comparable conditions, a counterion's coagulating power usually increases strongly with its charge. Ion-specific adsorption can also affect the result.
- **Gold number:**
  - Minimum mass, in mg, of protective colloid that prevents colour change or coagulation in a standard gold sol after a specified amount of NaCl is added.
  - Smaller value → better protection in this test.
- Electrophoresis → particle mobility/charge; electro-osmosis → liquid flow through porous material. Both depend on pH, ionic strength and particle size.
- **Emulsion:** droplets of one liquid dispersed in another. Oil-in-water (O/W) has water as the continuous phase; water-in-oil (W/O) has oil as the continuous phase.
- Emulsifier lowers interfacial free energy and stabilizes droplets; failure by coalescence or creaming.
- **Gel:** liquid trapped in 3D network; **syneresis:** liquid release from network.

### Scheme: double layer and induced flow

```mermaid
flowchart LR
  S[Charged particle surface] -->|counterions adsorb| H[Stern / compact layer]
  H --> D[Diffuse counterion atmosphere]
  D --> Z[Zeta potential at shear plane]
  P[Pressure gradient] -->|moves liquid + excess countercharge| SP[Streaming potential]
  E[Applied electric field] -->|moves liquid along fixed surface| EO[Electro-osmosis]
  E -->|moves charged particle through liquid| EP[Electrophoresis]
```
