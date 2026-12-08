# 4: Hyperfine Interaction
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/04%3A_Hyperfine_Interaction


## 4.1: Physical origin of the hyperfine interaction
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/04%3A_Hyperfine_Interaction/4.01%3A_Physical_origin_of_the_hyperfine_interaction

The magnetic moments of an electron and a nuclear spin couple by the magnetic dipole-dipole interaction; similar to the dipole-dipole interaction between nuclear spins discussed in the NMR part of the lecture course. The main difference to the NMR case is that, in many cases, a point-dipole description is not a good approximation for the electron spin, as the electron is distributed over the SOMO. The nucleus under consideration can be considered as well localized in space. We now picture the SOMO as a linear combination of atomic orbitals. Contributions from spin density in an atomic orbital of another nucleus (population of the unpaired electron in such an atomic orbital) can be approximated by assuming that the unpaired electron is a point-dipole localized at this other nucleus.

For spin density in atomic orbitals on the same nucleus, we have to distinguish between types of atomic orbitals. In \(s\) orbitals, the unpaired electron has finite probability density for residing at the nucleus, at zero distance \(r_{S I}\) to the nuclear spin. This leads to a singularity of the dipole-dipole interaction, since this interaction scales with \(r_{S I}^{-3}\). The singularity has been treated by Fermi. The contribution to the hyperfine coupling from spin density in \(s\) orbitals on the nucleus under consideration is therefor called Fermi contact interaction. Because of the spherical symmetry of \(s\) orbitals, the Fermi contact interaction is purely isotropic.

For spin density in other orbitals ( \(p, d, f\) orbitals) on the nucleus under consideration, the dipole-dipole interaction must be averaged over the spatial distribution of the electron spin in these orbitals. This average has no isotropic contribution. Therefore, spin density in \(p, d, f\) orbitals does not influence spectra of fast tumbling radicals or metal complexes in liquid solution and neither does spin density in \(s\) orbitals of other nuclei. The isotropic couplings detected in solution result only from the Fermi contact interaction.

Since the isotropic and purely anisotropic contributions to the hyperfine coupling have different physical origin, we separate these contributions in the hyperfine tensor \(\mathbf{A}_{k i}\) that describes the interaction between electron spin \(S_{k}\) and nuclear spin \(I_{i}\) :

\[\mathbf{A}_{k i}=A_{\mathrm{iso}, k i}\left(\begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array}\right)+\mathbf{T}_{k i}\]

where \(A_{\text {iso, } k i}\) is the isotropic hyperfine coupling and \(\mathbf{T}_{k i}\) the purely anisotropic coupling. In the following, we drop the electron and nuclear spin indices \(k\) and \(i\).

## Dipole-dipole hyperfine interaction

The anisotropic hyperfine coupling tensor \(\mathbf{T}\) of a given nucleus can be computed from the ground state wavefunction \(\psi_{0}\) by applying the correspondence principle to the classical interaction between two point dipoles

\[T_{i j}=\frac{\mu_{0}}{4 \pi \hbar} g_{e} \mu_{\mathrm{B}} g_{\mathrm{n}} \mu_{\mathrm{n}}\left\langle\psi_{0}\left|\frac{3 r_{i} r_{j}-\delta_{i j} r^{2}}{r^{5}}\right| \psi_{0}\right\rangle\]

Such computations are implemented in quantum chemistry programs such as ORCA, ADF, or Gaussian. If the SOMO is considered as a linear combination of atomic orbitals, the contributions from an individual orbital can be expressed as the product of spin density in this orbital with a spatial factor that can be computed once for all. The spatial factors have been tabulated [KM85]. In general, nuclei of elements with larger electronegativity have larger spatial factors. At the same spatial factor, such as for isotopes of the same element, the hyperfine coupling is proportional to the nuclear \(g\) value \(g_{\mathrm{n}}\) and thus proportional to the gyromagnetic ratio of the nucleus. Hence, a deuterium coupling can be computed from a known proton coupling or vice versa.

A special situation applies to protons, alkali metals and earth alkaline metals, which have no significant spin densities in \(p-, d-\), or \(f\)-orbitals. In this case, the anisotropic contribution can only arise from through-space dipole-dipole coupling to centers of spin density at other nuclei. In a point-dipole approximation the hyperfine tensor is then given by

\[\mathbf{T}=\frac{\mu_{0}}{4 \pi \hbar} g_{e} \mu_{\mathrm{B}} g_{\mathrm{n}} \mu_{\mathrm{n}} \sum_{j \neq i} \rho_{j} \frac{3 \vec{n}_{i j} \vec{n}_{i j}^{\mathrm{T}}-\overrightarrow{1}}{R_{i j}^{3}}\]

where the sum runs over all nuclei \(j\) with significant spin density \(\rho_{j}\) (summed over all orbitals at this nucleus) other than nucleus \(i\) under consideration. The \(R_{i j}\) are distances between the nucleus under consideration and the centers of spin density, and the \(\vec{n}_{i j}\) are unit vectors along the direction from the considered nucleus to the center of spin density. For protons in transition metal complexes it is often a good approximation to consider spin density only at the central metal ion. The distance \(R\) from the proton to the central ion can then be directly inferred from the anisotropic part of the hyperfine coupling.

Hyperfine tensor contributions \(\mathbf{T}\) computed by any of these ways must be corrected for the influence of \(\mathrm{SOC}\) if the \(g\) tensor is strongly anisotropic. If the dominant contribution to \(\mathrm{SOC}\) arises at a single nucleus, the hyperfine tensor at this nucleus \({ }^{1}\) can be corrected by

\[\mathbf{T}^{(\mathrm{g})}=\frac{\mathbf{g} \mathbf{T}}{g_{e}}\]

The product g \(\mathbf{T}\) may have an isotropic part, although \(\mathbf{T}\) is purely anisotropic. This isotropic pseudocontact contribution depends on the relative orientation of the \(g\) tensor and the spin-only dipole-dipole hyperfine tensor \(\mathbf{T}\). The correction is negligible for most organic radicals, but not for paramagnetic metal ions. If contributions to \(\mathrm{SOC}\) arise from several centers, the necessary correction cannot be written as a function of the \(g\) tensor.

## Fermi contact interaction

The Fermi contact contribution takes the form

\[A_{\text {iso }}=\rho_{s} \cdot \frac{2}{3} \frac{\mu_{0}}{\hbar} g_{e} \mu_{\mathrm{B}} g_{\mathrm{n}} \mu_{\mathrm{n}}\left|\psi_{0}(0)\right|^{2}\]

\({ }^{1}\) Most literature holds that the correction should be done for all nuclei. As pointed out by Frank Neese, this is not true. An earlier discussion of this point is found in [Lef67] where \(\rho_{s}\) is the spin density in the \(s\) orbital under consideration, \(g_{\mathrm{n}}\) the nuclear \(g\) value and \(\mu_{\mathrm{n}}=\beta_{\mathrm{n}}=5.05078317(20) \cdot 10^{-27} \mathrm{~J} \mathrm{~T}^{-1}\) the nuclear magneton \(\left(g_{\mathrm{n}} \mu_{\mathrm{n}}=\gamma_{\mathrm{n}} \hbar\right)\). The factor \(\left|\psi_{0}(0)\right|^{2}\) denotes the probability to find the electron at this nucleus in the ground state with wave function \(\psi_{0}\) and has been tabulated [KM85].

Figure 4.1: Transfer of spin density by the spin polarization mechanism. According to the Pauli principle, the two electrons in the C-H bond orbital must have opposite spin state. If the unpaired electron resides in a \(p_{z}\) orbital on the \(\mathrm{C}\) atom, for other electrons on the same \(\mathrm{C}\) atom the same spin state is slightly favored, as this minimizes electrostatic repulsion. Hence, for the electron at the \(\mathrm{H}\) atom, the opposite spin state (left panel) is slightly favored over the same spin state (right panel). Positive spin density in the \(p_{z}\) orbital on the \(\mathrm{C}\) atom induces some negative spin density in the \(s\) orbital on the \(\mathrm{H}\) atom.

## Spin polarization

The contributions to the hyperfine coupling discussed up to this point can be understood and computed in a single-electron picture. Further contributions arise from correlation of electrons in a molecule. Assume that the \(p_{z}\) orbital on a carbon atom contributes to the SOMO, so that the \(\alpha\) spin state of the electron is preferred in that orbital (Fig. 4.1). Electrons in other orbitals on the same atom will then also have a slight preference for the \(\alpha\) state (left panel), as electrons with the same spin tend to avoid each other and thus have less electrostatic repulsion. \({ }^{2}\) In particular, this means that the spin configuration in the left panel of Fig. \(4.1\) is slightly more preferable than the one in the right panel. According to the Pauli principle, the two electrons that share the \(s\) bond orbital of the \(\mathrm{C}-\mathrm{H}\) bond must have antiparallel spin. Thus, the electron in the \(s\) orbital of the hydrogen atom that is bound to the spin-carrying carbon atom has a slight preference for the \(\beta\) state. This corresponds to a negative isotropic hyperfine coupling of the directly bound \(\alpha\) proton, which is induced by the positive hyperfine coupling of the adjacent carbon atom. The effect is termed "spin polarization", although it has no physical relation to the polarization of electron spin transitions in an external magnetic field.

Spin polarization is important, as it transfers spin density from \(p\) orbitals, where it is invisible in liquid solution and from carbon atoms with low natural abundance of the magnetic isotope \({ }^{13} \mathrm{C}\) to \(s\) orbitals on protons, where it can be easily observed in liquid solution. This transfer occurs, both, in \(\sigma\) radicals, where the unpaired electron is localized on a single atom, and in \(\pi\) radicals, where it is distributed over the \(\pi\) system. The latter case is of larger interest, as the distribution of the \(\pi\) orbital over the nuclei can be mapped by measuring and assigning the isotropic proton hyperfine couplings. This coupling can be predicted by the McConnell equation

\[A_{\mathrm{iso}, \mathrm{H}}=Q_{\mathrm{H}} \rho_{\pi}\]

where \(\rho_{\pi}\) is the spin density at the adjacent carbon atom and \(Q_{\mathrm{H}}\) is a parameter of the order of \(-2.5 \mathrm{mT}\), which slightly depends on structure of the \(\pi\) system.

\({ }^{2}\) This preference for electrons on the same atom to have parallel spin is also the basis of Hund’s rule.

Figure 4.2: Mapping of the LUMO and HOMO of an aromatic molecule via measurements of hyperfine couplings after one-electron reduction or oxidation. Reduction leads to an anion radical, whose SOMO is a good approximation to the lowest unoccupied molecular orbital (LUMO) of the neutral parent molecule. Oxidation leads to an cation radical, whose SOMO is a good approximation to the highest occupied molecular orbital (HOMO) of the neutral parent molecule.

The McConnell equation is mainly applied for mapping the LUMO and HOMO of aromatic molecules (Figure 4.2). An unpaired electron can be put into these orbitals by one-electron reduction or oxidation, respectively, without perturbing the orbitals too strongly. The isotropic hyperfine couplings of the hydrogen atom directly bound to a carbon atom report on the contribution of the \(p_{z}\) orbital of this carbon atom to the \(\pi\) orbital. The challenges in this mapping are twofold. First, it is hard to assign the observed couplings to the hydrogen atoms unless a model for the distribution of the \(\pi\) orbital is already available. Second, the method is blind to carbon atoms without a directly bonded hydrogen atom.


## 4.2: Hyperfine Hamiltonian
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/04%3A_Hyperfine_Interaction/4.02%3A_Hyperfine_Hamiltonian

We consider the interaction of a single electron spin \(S\) with a single nuclear spin \(I\) and thus drop the sums and indices \(k\) and \(i\) in \(\hat{\mathcal{H}}_{\mathrm{HFI}}\) in Eq. (2.4). In general, all matrix elements of the hyperfine tensor \(\mathbf{A}\) will be non-zero after the Bleaney transformation to the frame where the electron Zeeman interaction is along the \(z\) axis (see Eq. 3.5). The hyperfine Hamiltonian is then given by

\[\begin{aligned} \hat{\mathcal{H}}_{\mathrm{HFI}}=&\left(\begin{array}{lll} \hat{S}_{x} & \hat{S}_{y} & \hat{S}_{z} \end{array}\right)\left(\begin{array}{ccc} A_{x x} & A_{x y} & A_{x z} \\ A_{y x} & A_{y y} & A_{y z} \\ A_{z x} & A_{z y} & A_{z z} \end{array}\right)\left(\begin{array}{c} \hat{I}_{x} \\ \hat{I}_{y} \\ \hat{I}_{z} \end{array}\right) \\ =& A_{x x} \hat{S}_{x} \hat{I}_{x}+A_{x y} \hat{S}_{x} \hat{I}_{y}+A_{x y} \hat{S}_{x} \hat{I}_{z} \\ &+A_{y x} \hat{S}_{y} \hat{I}_{x}+A_{y y} \hat{S}_{y} \hat{I}_{y}+A_{y z} \hat{S}_{y} \hat{I}_{z} \\ &+A_{z x} \hat{S}_{z} \hat{I}_{x}+A_{z y} \hat{S}_{z} \hat{I}_{y}+A_{z z} \hat{S}_{z} \hat{I}_{z} \end{aligned}\]

Note that the \(z\) axis of the nuclear spin coordinate system is parallel to the magnetic field vector \(\vec{B}_{0}\) whereas the one of the electron spin system is tilted, if \(g\) anisotropy is significant. Hence, the hyperfine tensor is not a tensor in the strict mathematical sense, but rather an interaction matrix.

In Eq. (4.7), the term \(A_{z z} \hat{S}_{z} \hat{I}_{z}\) is secular and must always be kept. Usually, the high-field approximation does hold for the electron spin, so that all terms containing \(\hat{S}_{x}\) or \(\hat{S}_{y}\) operators are non-secular and can be dropped. The truncated hyperfine Hamiltonian thus reads

\[\hat{\mathcal{H}}_{\mathrm{HFI}, \text { trunc }}=A_{z x} \hat{S}_{z} \hat{I}_{x}+A_{z y} \hat{S}_{z} \hat{I}_{y}+A_{z z} \hat{S}_{z} \hat{I}_{z}\]

The first two terms on the right-hand side can be considered as defining an effective transverse coupling that is the sum of a vector with length \(A_{z x}\) along \(x\) and a vector of length \(A_{z y}\) along \(y\). The length of the sum vector is \(B=\sqrt{A_{z x}^{2}+A_{z y}^{2}}\). The truncated hyperfine Hamiltonian simplifies if we take the laboratory frame \(x\) axis for the nuclear spin along the direction of this effective transverse hyperfine coupling. In this frame we have

\[\hat{\mathcal{H}}_{\text {HFI,trunc }}=A \hat{S}_{z} \hat{I}_{z}+B \hat{S}_{z} \hat{I}_{x}\]

where \(A=A_{z z}\) quantifies the secular hyperfine coupling and \(B\) the pseudo-secular hyperfine coupling. The latter coupling must be considered if and only if the hyperfine coupling violates the high-field approximation for the nuclear spin (see Chapter 6).

If \(g\) anisotropy is very small, as is the case for organic radicals, the \(z\) axes of the two spin coordinate systems are parallel. In this situation and for a hyperfine tensor with axial symmetry, \(A\) and \(B\) can be expressed as

\[\begin{aligned} &A=A_{\mathrm{iso}}+T\left(3 \cos ^{2} \theta_{\mathrm{HFI}}-1\right) \\ &B=3 T \sin \theta_{\mathrm{HFI}} \cos \theta_{\mathrm{HFI}} \end{aligned}\]

where \(\theta_{\text {HFI }}\) is the angle between the static magnetic field \(\vec{B}_{0}\) and the symmetry axis of the hyperfine tensor and \(T\) is the anisotropy of the hyperfine coupling. The principal values of the hyperfine tensor are \(A_{x}=A_{y}=A_{\perp}=A_{\text {iso }}-T\) and \(A_{z}=A_{\|}=A_{\text {iso }}+2 T\). The pseudo-secular contribution \(B\) vanishes along the principal axes of the hyperfine tensor, where \(\theta_{\mathrm{HFI}}\) is either \(0^{\circ}\) or \(90^{\circ}\) or for a purely isotropic hyperfine coupling. Hence, the pseudo-secular contribution can also be dropped when considering fast tumbling radicals in the liquid state. We now consider the point-dipole approximation, where the electron spin is well localized on the length scale of the electron-nuclear distance \(r\) and assume that \(T\) arises solely from through-space interactions. This applies to hydrogen, alkali and earth alkali ions. We then find

\[T=\frac{1}{r^{3}} \frac{\mu_{0}}{4 \pi \hbar} g_{e} \mu_{\mathrm{B}} g_{\mathrm{n}} \mu_{\mathrm{n}}\]

For the moment we assume that the pseudo-secular contribution is either negligible or can be considered as a small perturbation. The other case is treated in Chapter 6 . To first order, the contribution of the hyperfine interaction to the energy levels is then given by \(m_{S} m_{I} A\). In the EPR spectrum, each nucleus with spin \(I\) generates \(2 I+1\) electron spin transitions with \(\left|\Delta m_{S}\right|=1\) that can be labeled by the values of \(m_{I}=-I,-I+1, \ldots I\). In the nuclear frequency spectrum, each nucleus exhibits \(2 S+1\) transitions with \(\left|\Delta m_{I}\right|=1\). For nuclear spins \(I>1 / 2\) in the solid state, each transition is further split into \(2 I\) transitions by the nuclear quadrupole interaction. The contribution of the secular hyperfine coupling to the electron transition frequencies is \(m_{I} A\), whereas it is \(m_{S} A\) for nuclear transition frequencies. In both cases, the splitting between adjacent lines of a hyperfine multiplet is given by \(A\).


## 4.3: Spectral manifestation of the hyperfine interaction
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Electron_Paramagnetic_Resonance_(Jenschke)/04%3A_Hyperfine_Interaction/4.03%3A_Spectral_manifestation_of_the_hyperfine_interaction

## Liquid-solution EPR spectra

Since each nucleus splits each electron spin transition into \(2 I+1\) transitions with different frequencies, the number of EPR transitions is \(\prod_{i}\left(2 I_{i}+1\right)\). Some of these transitions may coincide if hyperfine couplings are the same or integer multiples of each other. An important case, where hyperfine couplings are exactly the same are chemically equivalent nuclei. For instance, two nuclei \(I_{1}=I_{2}=1 / 2\) can have spin state combinations \(\alpha_{1} \alpha_{2}, \alpha_{1} \beta_{2}, \beta_{1} \alpha_{2}\), and \(\beta_{1} \beta_{2}\). The contributions to the transition frequencies are \(\left(A_{1}+A_{2}\right) / 2,\left(A_{1}-A_{2}\right) / 2,\left(-A_{1}+A_{2}\right) / 2\), and

Figure 4.3: Hyperfine splitting in the EPR spectrum of the phenyl radical. The largest hyperfine coupling for the two equivalent ortho protons generates a triplet of lines with relative intensities \(1: 2: 1\). The medium coupling to the two equivalent meta proton splits each line again into a \(1: 2: 1\) pattern, leading to 9 lines with an intensity ratio of \(1: 2: 1: 2: 4: 2: 1: 2: 1\). Finally, each line is split into a doublet by the small hyperfine coupling of the para proton, leading to 18 lines with intensity ratio \(1: 1: 2: 2: 1: 1: 2: 2: 4: 4: 2: 2: 1: 1: 2: 2: 1\).

\(\left(-A_{1}-A 2\right) / 2\). For equivalent nuclei with \(A_{1}=A_{2}=A\) only three lines are observed with hyperfine shifts of \(A, 0\), and \(-A\) with respect to the electron Zeeman frequency. The unshifted center line has twice the amplitude than the shifted lines, leading to a \(1: 2: 1\) pattern with splitting \(A\). For \(k\) equivalent nuclei with \(I_{i}=1 / 2\) the number of lines is \(k+1\) and the relative intensities can be inferred from Pascal’s triangle. For a group of \(k_{i}\) equivalent nuclei with arbitrary spin quantum number \(I_{i}\) the number of lines is \(2 k_{i} I_{i}+1\). The multiplicities of groups of equivalent nuclei multiply. Hence, the total number of EPR lines is

\[n_{\mathrm{EPR}}=\prod_{i}\left(2 k_{i} I_{i}+1\right)\]

where index \(i\) runs over the groups of equivalent nuclei.

Figure \(4.3\) illustrates on the example of the phenyl radical how the multiplet pattern arises. For radicals with more extended \(\pi\) systems, the number of lines can be very large and it may become impossible to fully resolve the spectrum. Even if the spectrum is fully resolved, analysis of the multiplet pattern may be a formidable task. An algorithm that works well for analysis of patterns with a moderate number of lines is given in [CCM16].

## Liquid-solution nuclear frequency spectra

As mentioned in Section \(4.2\) the secular hyperfine coupling \(A\) can be inferred from nuclear frequency spectra as well as from EPR spectra. Line widths are smaller in the nuclear frequency spectra, since nuclear spins have longer transverse relaxation times \(T_{2, i}\). Another advantage of nuclear frequency spectra arises from the fact that the electron spin interacts with all nuclear spins whereas each nuclear spin interacts with only one electron spin (Figure 4.4). The number of lines in nuclear frequency spectra thus grows only linearly with the number of nuclei, whereas

Figure 4.4: Topologies of an electron-nuclear spin system for EPR spectroscopy (a) and of a nuclear spin system typical for NMR spectroscopy (b). Because of the much larger magnetic moment of the electron spin, the electron spin "sees" all nuclei, while each nuclear spin in the EPR case sees only the electron spin. In the NMR case, each nuclear spin sees each other nuclear spin, giving rise to very rich, but harder to analyze information.

it grows exponentially in EPR spectra. In liquid solution, each group of equivalent nuclear spins adds \(2 S+1\) lines, so that the number of lines for \(N_{\text {eq }}\) such groups is

\[n_{\mathrm{NMR}}=(2 S+1) N_{\mathrm{eq}}\]

The nuclear frequency spectra in liquid solution can be measured by CW ENDOR, a technique that is briefly discussed in Section 8.1.2.

Figure 4.5: Energy level schemes (a,c) and nuclear frequency spectra (b,d) in the weak hyperfine coupling \((\mathrm{a}, \mathrm{b})\) and strong hyperfine coupling (c,d) cases for an electron-nuclear spin system \(S=1 / 2\), \(I=1 / 2\). Here, \(\omega_{I}\) is assumed to be negative and \(A\) is assumed to be positive. (a) In the weak-coupling case, \(|A| / 2<\left|\omega_{I}\right|\), the two nuclear spin transitions (green) have frequencies \(\left|\omega_{I}\right| \pm|A| / 2\). (b) In the weak-coupling case, the doublet is centered at frequency \(\left|\omega_{I}\right|\) and split by \(|A|\). (c) In the strong-coupling case, \(|A| / 2>\left|\omega_{I}\right|\), levels cross for one of the electron spin states. The two nuclear spin transitions (green) have frequencies \(|A| / 2 \pm\left|\omega_{I}\right|\). (d) In the strong-coupling case, the doublet is centered at frequency \(|A| / 2\) and split by \(2\left|\omega_{I}\right|\).

A complication in interpretation of nuclear frequency spectra can arise from the fact that the hyperfine interaction may be larger than the nuclear Zeeman interaction. This is illustrated in Figure 4.5. Only in the weak-coupling case with \(|A| / 2<\left|\omega_{I}\right|\) the hyperfine doublet in nuclear frequency spectra is centered at \(\left|\omega_{I}\right|\) and split by \(|A|\). In the strong-coupling case, hyperfine sublevels cross for one of the electron spin states and the nuclear frequency \(\left|\omega_{I}\right|-|A| / 2\) becomes negative. As the sign of the frequency is not detected, the line is found at frequency \(|A| / 2-\left|\omega_{I}\right|\) instead, i.e., it is "mirrored" at the zero frequency. This results in a doublet centered at frequency \(|A| / 2\) and split by \(2\left|\omega_{I}\right|\). Recognition of such cases in well resolved liquid-state spectra is simplified by the fact that the nuclear Zeeman frequency \(\left|\omega_{I}\right|\) can only assume a few values that are known if the nuclear isotopes in the molecule and the magnetic field are known. Figure \(4.6\) illustrates how the nuclear frequency spectrum of the phenyl radical is constructed based on such considerations. The spectrum has only 6 lines, compared to the 18 lines that arise in the EPR spectrum in Figure 4.3.

Figure 4.6: Schematic ENDOR (nuclear frequency) spectrum of the phenyl radical at an X-band frequency where \(\omega_{I} /(2 \pi) \approx 14 \mathrm{MHz}\). (a) Subspectrum of the two equivalent ortho protons. The strong-coupling case applies. (b) Subspectrum of the two equivalent meta protons. The weak-coupling case applies. (c) Subspectrum of the para proton. The weak-coupling case applies. (d) Complete spectrum.

## Solid-state EPR spectra

In the solid state, construction of the EPR spectra is complicated by the fact that the electron Zeeman interaction is anisotropic. At each individual orientation of the molecule, the spectrum looks like the pattern in liquid state, but both the central frequency of the multiplet and the hyperfine splittings depend on orientation. As these frequency distributions are continuous, resolved splittings are usually observed only at the singularities of the line shape pattern of the interaction with the largest anisotropy. For organic radicals at X-band frequencies, often hyperfine anisotropy dominates. At high frequencies or for transition metal ions, often electron Zeeman anisotropy dominates. The exact line shape depends not only on the principal values of the \(g\) tensor and the hyperfine tensors, but also on relative orientation of their PASs. The general case is complicated and requires numerical simulations, for instance, by EasySpin.

However, simple cases, where the hyperfine interaction of only one nucleus dominates and the PASs of the \(g\) and hyperfine tensor coincide, are quite often encountered. For instance, Cu(II) complexes are often square planar and, if all four ligands are the same, have a \(C_{4}\) symmetry axis. The \(g\) tensor than has axial symmetry with the \(C_{4}\) axis being the unique axis. The hyperfine tensors of \({ }^{63} \mathrm{Cu}\) and \({ }^{65} \mathrm{Cu}\) have the same symmetry and the same unique axis. The two isotopes both have spin \(I=3 / 2\) and very similar gyromagnetic ratios. The spectra can thus be understood by considering one electron spin \(S=1 / 2\) and one nuclear spin \(I=3 / 2\) with axial \(g\) and hyperfine tensors with a coinciding unique axis.

In this situation, the subspectra for each of the nuclear spin states \(m_{I}=-3 / 2,-1 / 2,+1 / 2\), and \(+3 / 2\) take on a similar form as shown in Figure \(3.3\). The resonance field can be computed by solving

\[\hbar \omega_{\mathrm{mw}}=\frac{\mu_{\mathrm{B}}}{B_{0, \mathrm{res}}}\left(2 g_{\perp}^{2} \sin ^{2} \theta+g_{\|}^{2} \cos ^{2} \theta\right)+m_{I}\left[A_{\text {iso }}+T\left(3 \cos ^{2} \theta-1\right)\right]\]

where \(\theta\) is the angle between the \(C_{4}\) symmetry axis and the magnetic field vector \(\vec{B}_{0}\). The singularities are encountered at \(\theta=0^{\circ}\) and \(\theta=90^{\circ}\) and correspond to angular frequencies \(\mu_{\mathrm{B}} B_{0} g_{\|}+m_{I} A_{\|}\)and \(\mu_{\mathrm{B}} B_{0} g_{\perp}+m_{I} A_{\perp}\).

Figure 4.7: Construction of a solid-state EPR spectrum for a copper(II) complex with four equivalent ligands and square planar coordination. The \(g_{\|}\)and \(A_{\|}\)principal axes directions coincide with the \(C_{4}\) symmetry axis of the complex (inset). (a) Subspectra for the four nuclear spin states with different magnetic spin quantum number \(m_{I}\). (b) Absorption spectrum. (c) Derivative of the absorption spectrum.

The construction of a Cu(II) EPR spectrum according to these considerations is shown in Figure 4.7. The values of \(g_{\|}\)and \(A_{\|}\)can be inferred by analyzing the singularities near the low-field edge of the spectrum. Near the high-field edge, the hyperfine splitting \(A_{\perp}\) is usually not resolved. Here, \(g_{\perp}\) corresponds to the maximum of the absorption spectrum and to the zero crossing of its derivative.

## Solid-state nuclear frequency spectra

Again, a simpler situation is encountered in nuclear frequency spectra, as the nuclear Zeeman frequency is isotropic and chemical shift anisotropy is negligibly small compared to hyperfine anisotropy. Furthermore, resolution is much better for the reasons discussed above, so that smaller hyperfine couplings and anisotropies can be detected. If anisotropy of the hyperfine coupling is dominated by through-space dipole-dipole coupling to a single center of spin density, as is often the case for protons, or by contribution from spin density in a single \(p\) or \(d\) orbital, as is often the case for other nuclei, the hyperfine tensor has nearly axial symmetry. In this case, one can infer from the line shapes whether the weak-or strong-coupling case applies and whether the isotropic hyperfine coupling is positive or negative (Figure 4.8). The case with \(A_{\text {iso }}=0\) corresponds to the Pake pattern discussed in the NMR part of the lecture course.

Figure 4.8: Solid-state nuclear frequency spectra for cases with negative nuclear Zeeman frequency \(\omega_{I}\). (a) Weak-coupling case with \(A_{\text {iso }}>0\) and \(A_{\text {iso }}>T\). (b) Weak-coupling case with \(A_{\text {iso }}<0\) and \(\left|A_{\text {iso }}\right|>T\). (a) Strong-coupling case with \(A_{\text {iso }}>0\) and \(A_{\text {iso }}>T\). (b) Strong-coupling case with \(A_{\text {iso }}<0\) and \(\left|A_{\text {iso }}\right|>T\).
