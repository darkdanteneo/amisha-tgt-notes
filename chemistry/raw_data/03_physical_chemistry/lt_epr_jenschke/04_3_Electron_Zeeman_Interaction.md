# 3: Electron Zeeman Interaction
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/03%3A_Electron_Zeeman_Interaction


## 3.1: Physical origin of the \(g\) shift
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/03%3A_Electron_Zeeman_Interaction/3.01%3A_Physical_origin_of_the_(g)_shift

Bound electrons are found to have \(g\) values that differ from the value \(g_{e}\) for the free electron. They depend on the orientation of the paramagnetic center with respect to the magnetic field vector \(\vec{B}_{0}\). The main reason for this \(g\) value shift is coupling of spin to orbital angular momentum of the electron. Spin-orbit coupling \((\mathrm{SOC})\) is a purely relativistic effect and is thus larger if orbitals of heavy atoms contribute to the SOMO. In most molecules, orbital angular momentum is quenched in the ground state. For this reason, SOC leads only to small or moderate \(g\) shifts and can be treated as a perturbation. Such a perturbation treatment is not valid if the ground state is degenerate or near degenerate.

The perturbation treatment considers excited states where the unpaired electron is not in the SOMO of the ground state. Such excited states are slightly admixed to the ground state and the mixing arises from the orbital angular momentum operator. For simplicity, we consider a case where the main contribution to the \(g\) shift arises from orbitals localized at a single, dominating atom and by single-electron SOC. To second order in perturbation theory, the matrix elements of the \(g\) tensor can then be expressed as

\[g_{i j}=g_{e} \delta_{i j}+2 \lambda \Lambda_{i j}\]

where \(\delta_{i j}\) is a Kronecker delta, the factor \(\lambda\) in the shift term is the spin-orbit coupling constant for the dominating atom, and the matrix elements \(\Lambda_{i j}\) are computed as

\[\Lambda_{i j}=\sum_{n \neq 0} \frac{\left\langle 0\left|\hat{l}_{i}\right| n\right\rangle\left\langle n\left|\hat{l}_{j}\right| 0\right\rangle}{\epsilon_{0}-\epsilon_{n}}\]

where indices \(i\) and \(j\) run over the Cartesian directions \(x, y\), and \(z\). The operators \(\hat{l}_{x}, \hat{l}_{y}\), and \(\hat{l}_{z}\) are Cartesian components of the angular momentum operator, \(|n\rangle\) designates the orbital where the unpaired electron resides in an excited-state electron configuration, counted from \(n=0\) for the SOMO of the ground state configuration. The energy of that orbital is \(\epsilon_{n}\).

Since the product of the overlap integrals in the numerator on the right-hand side of Eq. (3.2) is usually positive, the sign of the \(g\) shift is determined by the denominator. The denominator is positive if a paired electron from a fully occupied orbital is promoted to the ground-state SOMO and negative if the unpaired electron is promoted to a previously unoccupied orbital (Figure 3.1). Because the energy gap between the SOMO and the lowest unoccupied orbital (LUMO) is usually larger than the one between occupied orbitals, terms with positive numerator dominate in the sum on the right-hand side of Eq. (3.2). Therefore, positive \(g\) shifts are more frequently encountered than negative ones.

Figure 3.1: Admixture of excited states by orbital angular momentum operators leads to a \(g\) shift by spin-orbit coupling. The energy difference in the perturbation expression is positive for excitation of a paired electron to the ground-state SOMO and negative for excitation of the paired electron to a higher energy orbital.

The relevant spin-orbit coupling constant \(\lambda\) depends on the element and type of orbital. It scales roughly with \(Z^{4}\), where \(Z\) is the nuclear charge. Unless there is a very low lying excited state (near degeneracy of the ground state), contributions from heavy nuclei dominate. If their are none, as in organic radicals consisting of only hydrogen and second-row elements, \(g\) shifts of only \(\Delta g<10^{-2}\) are observed, typical shifts are \(1 \ldots 3 \times 10^{-3}\). Note that this still exceeds typical chemical shifts in NMR by one to two orders magnitude. For first-row transition metals, \(g\) shifts are of the order of \(10^{-1}\).

For rare-earth ions, the perturbation treatment breaks down. The Landé factor \(g_{J}\) can then be computed from the term symbol for a doublet of levels

\[g_{J}=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2 J(J+1)}\]

where \(J\) is the quantum number for total angular momentum and \(L\) the quantum number for orbital angular momentum. The principal values of the \(g\) tensor are \(\epsilon_{x} g_{J}, \epsilon_{y} g_{J}\), and \(\epsilon_{z} g_{J}\), where the \(\epsilon_{i}\) with \(i=x, y, z\) are differences between the eigenvalues of \(\hat{L}_{i}\) for the two levels.

If the structure of a paramagnetic center is known, the \(g\) tensor can be computed by quantum chemistry. This works quite well for organic radicals and reasonably well for most first-row transition metal ions. Details are explained in [KBE04].

The \(g\) tensor is a global property of the SOMO and is easily interpretable only if it is dominated by the contribution at a single atom, which is often, but not always, the case for transition metal and rare earth ion complexes. If the paramagnetic center has a \(C_{n}\) symmetry axis with \(n \geq 3\), the \(g\) tensor has axial symmetry with principal values \(g_{x}=g_{y}=g_{\perp}, g_{z}=g_{\|}\). For cubic or tetrahedral symmetry the \(g\) value is isotropic, but not necessarily equal to \(g_{e}\). Isotropic \(g\) values are also encountered to a very good approximation for transition metal and rare earth metal ions with half-filled shells, such as in Mn(II) complexes ( \(3 d^{5}\) electron configuration) and Gd(III) complexes \(\left(4 f^{7}\right)\).


## 3.2: Electron Zeeman Hamiltonian
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/03%3A_Electron_Zeeman_Interaction/3.02%3A_Electron_Zeeman_Hamiltonian

We consider a single electron spin \(S\) and thus drop the sum and index \(k\) in \(\hat{\mathcal{H}}_{\mathrm{EZ}}\) in Eq. (2.4). In the principal axes system (PAS) of the \(g\) tensor, we can then express the electron Zeeman Hamiltonian as

\[\begin{aligned} \hat{\mathcal{H}}_{\mathrm{EZ}} &=\frac{\mu_{\mathrm{B}}}{\hbar} B_{0}(\cos \phi \sin \theta \quad \sin \phi \sin \theta \quad \cos \theta)\left(\begin{array}{ccc} g_{x} & 0 & 0 \\ 0 & g_{y} & 0 \\ 0 & 0 & g_{z} \end{array}\right)\left(\begin{array}{c} \hat{S}_{x} \\ \hat{S}_{y} \\ \hat{S}_{z} \end{array}\right) \\ &=\frac{\mu_{\mathrm{B}}}{\hbar} B_{0}\left(g_{x} \cos \phi \sin \theta \hat{S}_{x}+g_{y} \sin \phi \sin \theta \hat{S}_{y}+g_{z} \cos \theta \hat{S}_{z}\right) \end{aligned}\]

where \(B_{0}\) is the magnetic field, \(g_{x}, g_{y}\), and \(g_{z}\) are the principal values of the \(g\) tensor and the polar angles \(\phi\) and \(\theta\) determine the orientation of the magnetic field in the PAS.

This Hamiltonian is diagonalized by the Bleaney transformation, providing

\[\hat{\mathcal{H}}_{\mathrm{EZ}}^{B T}=\frac{\mu_{\mathrm{B}}}{\hbar} g_{\mathrm{eff}} B_{0} \hat{S}_{z}\]

with the effective \(g\) value at orientation \((\phi, \theta)\)

\[g_{\mathrm{eff}}(\phi, \theta)=\sqrt{g_{x}^{2} \sin ^{2} \theta \cos ^{2} \phi+g_{y}^{2} \sin ^{2} \theta \sin ^{2} \phi+g_{z}^{2} \cos ^{2} \theta}\]

If anisotropy of the \(g\) tensor is significant, the \(z\) axis in Eq. (3.5) is tilted from the direction of the magnetic field. This effect is negligible for most organic radicals, but not for transition metal ions or rare earth ions. Eq. (3.6) for the effective \(g\) values describes an ellipsoid (Figure \(3.2\) ).

Figure 3.2: Ellipsoid describing the orientation dependence of the effective \(g\) value in the PAS of the \(g\) tensor. At a given direction of the magnetic field vector \(\vec{B}_{0}\) (red), \(g_{\text {eff }}\) corresponds to distance between the origin and the point where \(\vec{B}_{0}\) intersects the ellipsoid surface.

## Concept 3.2.1 - Energy levels in the high-field approximation.

In the high-field approximation the energy contribution of a Hamiltonian term to the level with magnetic quantum numbers \(m_{S, k}\) and \(m_{I, i}\) can be computed by replacing the \(\hat{J}_{z, j}\) operators \((J=S, I, j=k, i)\) by the corresponding magnetic quantum numbers. This is because the magnetic quantum numbers are the eigenvalues of the \(\hat{J}_{z, j}\) operators, all \(\hat{J}_{z, j}\) operators commute with each other, and contributions with all other Cartesian spin operators are negligible in this approximation. For the electron Zeeman energy contribution is \(m_{S} g_{\mathrm{eff}} \mu_{\mathrm{B}} B_{0} / \hbar\). If the high-field approximation is slightly violated, this expression corresponds to a first-order perturbation treatment.

The selection rule for transitions in EPR spectroscopy is \(\left|\Delta m_{S}\right|=1,\left|\Delta m_{I}\right|=0\) and it applies strictly as long as the high-field approximation applies strictly to all spins. This selection rule results from conservation of angular momentum on absorption of a microwave photon and from the fact that the microwave photon interacts with electron spin transitions. It follows that the first-order contribution of the electron Zeeman interaction to the frequencies of all electron spin transitions is the same, namely \(g_{\mathrm{eff}} \mu_{\mathrm{B}} B_{0} / \hbar\). As we shall see in Chapter 7 , EPR spectra are usually measured at constant microwave frequency \(\nu_{\mathrm{mw}}\) by sweeping the magnetic field \(B_{0}\). The resonance field is then given by

\[B_{0, \mathrm{res}}=\frac{h \nu_{\mathrm{mw}}}{g_{\mathrm{eff}} \mu_{\mathrm{B}}}\]

For nuclear spin transitions, \(\left|\Delta m_{S}\right|=0,\left|\Delta m_{I}\right|=1\), the electron Zeeman interaction does not contribute to the transition frequency


## 3.3: Spectral manifestation of the electron Zeeman interaction
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/03%3A_Electron_Zeeman_Interaction/3.03%3A_Spectral_manifestation_of_the_electron_Zeeman_interaction

## Liquid solution

In liquid solution, molecules tumble due to Brownian rotational diffusion. The time scale of this motion can be characterized by a rotational correlation time \(\tau_{\text {rot }}\) that in non-viscous solvents is of the order of \(10 \mathrm{ps}\) for small molecules, and of the order of \(1 \mathrm{~ns}\) to 100 ns for proteins and other macromolecules. For a globular molecule with radius \(r\) in a solvent with viscosity \(\eta\), the rotational correlation time can be roughly estimated by the Stokes-Einstein law

\[\tau_{\mathrm{r}}=\frac{4 \pi \eta r^{3}}{3 k_{\mathrm{B}} T}\]

If this correlation time and the maximum difference \(\Delta \omega\) between the transition frequencies of any two orientations of the molecule in the magnetic field fulfill the relation \(\tau_{\mathrm{r}} \Delta \omega \ll 1\), anisotropy is fully averaged and only the isotropic average of the transition frequencies is observed. For somewhat slower rotation, modulation of the transition frequency by molecular tumbling leads to line broadening as it shortens the transverse relaxation time \(T_{2}\). In the slow-tumbling regime, where \(\tau_{\mathrm{r}} \Delta \omega \approx 1\), anisotropy is incompletely averaged and line width attains a maximum. For \(\tau_{\mathrm{r}} \Delta \omega \gg 1\), the solid-state spectrum is observed. The phenomena can be described as a multi-site exchange between the various orientations of the molecule (see Section 10.1.4), which is analogous to the chemical exchange discussed in the NMR part of the lecture course.

For the electron Zeeman interaction, fast tumbling leads to an average resonance field

\[B_{0, \mathrm{res}}=\frac{h \nu_{\mathrm{mw}}}{g_{\mathrm{iso}} \mu_{\mathrm{B}}}\]

with the isotropic \(g\) value \(g_{\text {iso }}=\left(g_{x}+g_{y}+g_{z}\right) / 3\). For small organic radicals in non-viscous solvents at X-band frequencies around \(9.5 \mathrm{GHz}\), line broadening from \(g\) anisotropy is negligible. At W-band frequencies of \(94 \mathrm{GHz}\) for organic radicals and already at X-band frequencies for small transition metal complexes, such broadening can be substantial. For large macromolecules or in viscous solvents, solid-state like EPR spectra can be observed in liquid solution.

## Solid state

For a single-crystal sample, the resonance field at any given orientation can be computed by Eq. (3.7). Often, only microcrystalline powders are available or the sample is measured in glassy frozen solution. Under such conditions, all orientations contribute equally. With respect to the

Figure 3.3: Powder line shape for a \(g\) tensor with axial symmetry. (a) The probability density to find an orientation with polar angle \(\theta\) is proportional to the circumference of a circle a angle \(\theta\) on a unit sphere. (b) Probability density \(P(\theta)\). The effective \(g\) value at angle \(\theta\) is \(\sqrt{g_{\perp}^{2}+g_{\|}^{2}+\cos (2 \theta)\left(g_{\|}^{2}-g_{\perp}^{2}\right) / 2}\). (c) Schematic powder line shape. The pattern corresponds to \(g_{\perp}>g_{\|}\)for a field sweep and to \(g_{\perp}<g_{\|}\)for a frequency sweep. Because of the frame tilting, the isotropic value \(g_{\text {iso }}=\left(2 g_{\perp}+g_{\|}\right) / 3\) is not encountered at the magic angle, although the shift is small if \(\Delta g=2\left(g_{\|}-g_{\perp}\right) / 3 \ll g_{\text {iso }}\).

polar angles, this implies that \(\phi\) is uniformly distributed, whereas the probability to encounter a certain angle \(\theta\) is proportional to \(\sin \theta\) (Figure 3.3). The line shape of the absorption spectrum is most easily understood for axial symmetry of the \(g\) tensor. Transitions are observed only in the range between the limiting resonance fields at \(g_{\|}\)and \(g_{\perp}\). The spectrum has a global maximum at \(g_{\perp}\) and a minimum at \(g_{\|}\).

In CW EPR spectroscopy we do not observe the absorption line shape, but rather its first derivative (see Chapter 7). This derivative line shape has sharp features at the line shape singularities of the absorption spectrum and very weak amplitude in between (Figure \(3.4\) ).

### Concept 3.3.1 - Orientation selection.

The spread of the spectrum of a powder sample or glassy frozen solution allows for selecting molecules with a certain orientation with respect to the magnetic field. For an axial \(g\) tensor only orientations near the \(z\) axis of the \(g\) tensor PAS are selected when observing near the resonance field of \(g_{\|}\). In contrast, when observing near the resonance field for \(g_{\perp}\), orientations withing the whole \(x y\) plane of the PAS contribute. For the case of orthorhombic symmetry with three distinct principal values \(g_{x}, g_{y}\), and \(g_{z}\), narrow sets of orientations can be observed at the resonance fields corresponding to the extreme \(g\) values \(g_{x}\) and \(g_{z}\) (see right top panel in Figure 3.4). At the intermediate principal value \(g_{y}\) a broad range of orientations contributes, because the same resonance field can be realized by orientations other than \(\phi=90^{\circ}\) and \(\theta=90^{\circ}\). Such orientation selection can enhance the resolution of ENDOR and ESEEM spectra (Chapter 8) and simplify their interpretation.

Figure 3.4: Simulated X-band EPR spectra for systems with only \(g\) anisotropy. The upper panels show absorption spectra as they can be measured by echo-detected field-swept EPR spectroscopy. The lower panels show the first derivative of the absorption spectra as they are detected by continuous-wave EPR. The unit-sphere pictures in the right upper panel visualize the orientations that are selected at the resonance fields corresponding to the principal values of the \(g\) tensor.
