# 10: Bonding in Polyatomic Molecules
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules


## 10.1: Hybrid Orbitals Account for Molecular Shape
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.01%3A_Hybrid_Orbitals_Account_for_Molecular_Shape

- Introduce hybrid orbital to explain non-linear molecular structure

Valence bond (VB) theory is one of two basic theories, along with molecular orbital (MO) theory, that were developed to use the methods of quantum mechanics to explain chemical bonding. It focuses on how the atomic orbitals of the dissociated atoms combine to give individual chemical bonds when a molecule is formed. In contrast, molecular orbital theory, which will be discussed elsewhere, predict wavefunctions that cover the entire molecule.

## Review of Diatomics

Let us consider \(H_2\). Recall that the Lewis structure for a single \(H\) atom is \(H\cdot\) and for \(H_2\), it is \(H:H\). Thus, each hydrogen brings one unpaired electron to the bond. Let the two protons be denoted A and B and the two electrons 1 and 2. Now, consider the potential energy

\[\begin{align} V &= V_{ee}+V_{en}+V_{nn}\\[4pt] &=\dfrac{e^2}{4\pi \epsilon_0}\left [ \dfrac{1}{r_{12}}-\dfrac{1}{r_{1A}}-\dfrac{1}{r_{1B}}-\dfrac{1}{r_{2A}}-\dfrac{1}{r_{2B}}+\dfrac{1}{R_{AB}}\right ] \end{align} \nonumber \]

But as \(R_{AB}\rightarrow \infty\), the \(1/r_{12}\), \(1/r_{1B}\), \(1/r_{2A}\), and \(1/R_{AB}\) terms vanish and the potential energy becomes simply that of two noninteracting hydrogen atoms 

\[V\rightarrow -\dfrac{e^2}{4\pi \epsilon_0}\left [ \dfrac{1}{r_{1A}}+\dfrac{1}{r_{2B}}\right ] \nonumber \]

Since the potential energy becomes a simple sum of separate energies for electrons 1 and 2, the wavefunction should simply be a product \(\psi_{1s}(r_1 -r_A)\psi_{1s}(r_2 -r_B)\). But as we let \(R_{AB}\rightarrow R_e\), where \(R_e\) is the equilibrium bond length, the electrons mix, and we can no longer tell if electron 1 belongs to atom A or atom B and the same for electron 2. Thus, we need to construct a combination of products that is consistent with the Pauli exclusion principle. If we just consider the coordinates \(r_1\) and \(r_2\) of the electrons, then the only wavefunction we can construct from a product of 1s orbitals is 

\[\psi_u (r_1 ,r_2)=C_u [\psi_{1s}^{A}(r_1)\psi_{1s}^{B} (r_2)-\psi_{1s}^{A}(r_2)\psi_{1s}^{B}(r_1)] \nonumber \]

where the \(u\) designator indicates that this is an odd function. The constant \(C_u\) is the overall noramlization constant. Unfortunately, like in the LCAO method, such a wavefunction is antibonding and is not a good representation of the ground state. If, however, we construct the wavefunction 

\[\psi_g (r_1 ,r_2)=C_g [\psi_{1s}^{A} (r_1)\psi_{1s}^{B} (r_2)+\psi_{1s}^{A}(r_2) \psi_{1s}^{B} (r_1)] \nonumber \]

where \(g\) designates that this is an even function (even in German is gerade), we violate the Pauli exclusion principle, even though such a wavefunction leads to a stable chemical bond.

What is missing here is the fact that we have not considered the spins of the electrons. Since the electrons are identical, if we exchange coordinates and spins, then the wavefunction should change sign. Thus, we can make both wavefunctions above consistent with the Pauli exclusion principle by multiplying by an appropriate spin wavefunction. We obtain

\[\begin{align}\psi_u (r_1 ,r_2 ,s_1 ,s_2 ) &=\psi_u(x_1 ,x_2)=C_u [\psi_{1s}^{A}(r_1)\psi_{1s}^{B}(r_2)-\psi_{1s}^{A}(r_2)\psi_{1s}^{B}(r_1)][\psi_{\uparrow}(s_1)\psi_{\downarrow}(s_2)+\psi_{\uparrow}(s_2)\psi_{\downarrow}(s_1)]\\[4pt] \psi_g (r_1 ,r_2 ,s_1 ,s_2) &= \psi_g(x_1 ,x_2)=C_g[\psi_{1s}^{A}(r_1)\psi_{1s}{B}(r_2)+\psi_{1s}^{A}(r_2)\psi_{1s}^{B}(r_1)][\psi_{\uparrow}(s_1)\psi_{\downarrow}(s_2)-\psi_{\uparrow}(s_2)\psi_{\downarrow}(s_1)]\end{align} \nonumber \]

where \(s_1\) and \(s_2\) are the z-components of spin for electrons 1 and 2, respectively. We can now use \(\psi_g\) as an approximate 2-electron wavefunction that leads to a stable chemical bond in \(H_2\).

The fact that \(\psi_u\) is antibonding can be easily determined by looking for a nodal plane between the two atoms, in this case, in the plane that exactly bisects the line joining the two atoms, midway between them. That this is, indeed, a nodal plane can be seen by considering two points \(r_1\) and \(r_2\) for the two electrons that are taken to lie in this plane. By symmetry, the functions \(\psi_{1s}^{A}(r_1)\) and \(\psi_{1s}^{B}(r_1)\) have the same value for \(r_1\) in this plane, and the same for \(\psi_{1s}^{B}(r_2)\) and \(\psi_{1s}^{A}(r_2)\). Let us assign the following values:

\[\begin{align}\psi_{1s}^{A}(r_1) &= \psi_{1s}^{B}(r_1)=A\\[4pt] \psi_{1s}^{B}(r_2) &= \psi_{1s}^{A}(r_2)=A' \end{align} \nonumber \]

Substituting these into \(\psi_u (x_1 ,x_2)\), we obtain 

\[\psi_u (x_1 ,x_2)=C_u [AA' -A' A][\psi_{\uparrow}(s_1)\psi_{\downarrow}(s_2)+\psi_{\uparrow}(s_2)\psi_{\downarrow}(s_1)]=0 \nonumber \]

Since the wavefunction has a node midway between the two atoms, it is clearly antibonding and should have a higher energy than the corresponding bonding wavefunction \(\psi_g\).

A similar argument can be used for the molecule \(F_2\). Each \(F\) has an electronic configuration

\[1s^2 2s^2 2p_{x}^{2}2p_{y}^{2}2p_{z}^{1} \nonumber \]

and the Lewis structure of \(\ce{F_2}\) is

Figure 10.1.1 : Lewis structure of \(F_2\).

Most of the electrons are in lone pairs, but the \(2p_z\) electrons, which are unpaired in each \(\ce{F}\) atom come together to form the bond. Thus, the bonding wavefunction should be a 2-electron wavefunction constructed from \(2p_z\) orbitals. The bonding wavefunction takes the "gerade" form as in \(\ce{H_2}\): 

\[\psi_g (r_1 ,r_2 ,s_1 ,s_2)=C_g [\psi_{2p_z}^{A}(r_1)\psi_{2p_z}^{B}(r_2)+\psi_{2p_z}^{A}(r_2)\psi_{2p_z}^{B}(r_1)][\psi_{\uparrow}(s_1)\psi_{\downarrow}(s_2)-\psi_{\uparrow}(s_2)\psi_{\downarrow}(s_1)] \nonumber \]

For \(\ce{HF}\), the \(2p_z\) orbital on \(\ce{F}\) and \(1s\) orbital on \(\ce{H}\) come together to form the bonding wavefunction. To be consistent with the Pauli principle, we need a wavefunction of the form 

\[\psi (r_1 ,r_2 ,s_1 ,s_2)=[\psi_{1s}^{H}(1)\psi_{2p_z}^{F}(2)+\psi_{1s}^{H}(2)\psi_{2p_z}^{F}(1)][\psi_{\uparrow}(s_1)\psi_{\downarrow}(s_2)-\psi_{\uparrow}(s_2)\psi_{\downarrow}(s_1)] \label{1}) \]

Looking at the \(\ce{HF}\) example, it becomes clear how much valence bond theory attempts to appear as a "quantum version'' of the Lewis dot structure model. Valence bond theory attempts to construct very approximate wavefunctions for the bonding electrons in a Lewis structure, leaving the orbitals unused in the construction of the valence bond wavefunctions for the lone pair electrons. In the case of \(\ce{HF}\), we use the \(2p_z\) orbitals of \(\ce{F}\), which leaves the \(2s\), \(2p_x\) and \(2p_y\) orbitals unused. Since there are three lone pairs, these three orbitals are sufficient to hold each of the lone pairs as spin-up/spin-down couples.

## Hybridization

For polyatomic molecules, the valence bond theory becomes a very poor approximation because the directionalities of the \(2s\) and \(2p\) orbitals is too restrictive to describe molecules with steric numbers ranging between 2 and 4. The example considered above of \(\ce{H_2O}\) illustrates this rather dramatically! Let us consider an even simpler molecule, \(\ce{BeH_2}\), which has a steric number of 2 and is linear. Let the atoms lie entirely along the z-axis in the arrangement \(\ce{H-Be-H}\).

Although the \(\ce{Be}\) atom has a ground-state electronic configuration of \(1s^2 2s^2\), but if we "promote" one of the \(2s\) electrons to a state with higher energy and allow its electronic structure to be \(1s^2 2s 2p_z\), then the unpaired electrons in the \(2s\) and \(2p_z\) orbitals can combine with the unpaired electrons in each of the hydrogen atoms to form bonds. The energy needed to excite the electron in Be would be "repaid'' by the energy gained in the formation of stable bonds. The two valence-bond wavefunctions we would construct would be

\[\begin{align}\psi_1 (1,2) &= C_1 \left[\psi_{1s}^{H_1}(1)\psi_{2s}^{Be}(2)+\psi_{1s}^{H_1}(2)\psi_{2s}^{Be}(1) \right] \left[\psi_{\uparrow}(s_1)\psi_{\downarrow}(s_2)-\psi_{\uparrow}(s_2)\psi_{\downarrow}(s_1)\right]\\[4pt] \psi_2 (1,2) &= C_2 \left[\psi_{1s}^{H_2}(1)\psi_{2p_z}^{Be}(2)+\psi_{1s}^{H_2}(2)\psi_{2p_z}^{Be}(1)\right] \left[\psi_\uparrow (s_1)\psi_\downarrow (s_2)-\psi_\uparrow (s_2)\psi_\downarrow (s_1) \right]\end{align} \nonumber \]

Unfortunately, even this simple scheme does not work entirely because the two \(\ce{Be-H}\) bonds would be different due to their construction from different combinations of orbitals. By symmetry, however, we can see that the two \(\ce{Be-H}\) bonds should be equivalent. A solution to this problem was proposed by Linus Pauling in the 1930s in the form of orbital hybridization, a scheme that we still use today.

Pauling used the fact that in the first and second periods, the \(2s\) and \(2p\) orbitals have similar energies. Indeed, for the \(\ce{H}\) atom, the energies are exactly the same. Given that these energies are not that different, we can combine s and p orbitals and still have a valid solution of the Schrödinger equation. That is, a general orbital

\[\chi (r)=C_1 \psi_{2s}(r)+C_2 \psi_{2p_x}(r)+C_3 \psi_{2p_y}(r)+C_4 \psi_{2p_z}(r) \nonumber \]

is also a solution of the Schrödinger equation with the same energy as a \(2s\) or \(2p\) orbitals individually (this is exactly true for \(H\)). In the case of \(\ce{BeH_2}\), the external potential on the electrons in \(\ce{Be}\) by the two hydrogens changes the energy levels and creates a near degeneracy between the \(2s\) and \(2p_z\) orbitals, hence, we are now free to combine the into linear combinations that are more suitable to the construction both of valence bond wavefunctions and MOs via the LCAO procedure.

## \(sp\) Hybrid Orbitals

For Be, we now allow the s and p orbitals to mix and create two hybrid orbitals known as \(sp\) orbitals. The two new hybrid wavefunctions as linear combination of the functions for 2s and 2pz (using Dirac Notation):

\[| \chi_i \rangle = a_1|2s \rangle + b_1 |2p_z \rangle \label{sp1} \]

\[| \chi_j \rangle = a_2|2s \rangle + b_2 |2p_z \rangle \label{sp2} \]

These two wavefunctions must be orthogonal.

\[ \langle \chi_i | \chi_j \rangle = \delta_{ij} \nonumber \]

Which can be separated into the following relationships:

\[ \langle \chi_i | \chi_i \rangle = 1 \label{norm1} \]

and

\[\langle \chi_j | \chi_j \rangle = 1 \label{norm2} \]

and

\[ \langle \chi_i | \chi_j \rangle = \langle \chi_j | \chi_i \rangle = 0 \label{ortho} \]

Equations \(\ref{norm1}\) and \(\ref{norm2}\) are the normality requirement and Equation \(\ref{ortho}\) is the orthogonality requirement for the new hybrid wavefunctions. Substituting \(\ref{sp1}\) into \(\ref{norm1}\) results in

\[ \langle \chi_i | \chi_i \rangle = a_1^2 \cancelto{1}{\langle 2s | 2s \rangle } + a_1 b_1 \cancelto{0} {\langle 2s | 2p_z \rangle} + a_1 b_1 \cancelto{0} {\langle 2p_z | 2s} \rangle + b_1^2 \cancelto{1} {\langle 2p_z | 2p_z \rangle} =1 \nonumber \]

and similarly for \(\langle \chi_j | \chi_j \rangle\)

\[ \langle \chi_j | \chi_j \rangle = a_2^2 \cancelto{1}{\langle 2s | 2s \rangle } + a_2 b_2 \cancelto{0} {\langle 2s | 2p_z \rangle} + a_2 b_2 \cancelto{0} {\langle 2p_z | 2s} \rangle + b_2^2 \cancelto{1} {\langle 2p_z | 2p_z \rangle} =1 \nonumber \]

results in the following relationships

\[ \langle \chi_i | \chi_i \rangle = a_1^2 + b_1^2 = 1 \label{Con1} \]

\[ \langle \chi_j | \chi_j \rangle = a_2^2 + b_2^2 = 1 \label{Con2} \]

and

\[ \langle \chi_i | \chi_j \rangle = a_1a_2 + b_1b_2 = 0 \label{Con3} \]

These are four unknowns and three equations. The fourth "constraint" is that we assume contribution of \(|s\rangle\) is the same for both hybrid orbitals.

\[ a_1 = a_2 \nonumber \]

Equations \(\ref{Con1}\) to \(\ref{Con3}\) revert to

\[a_1^2 + b_1^2 = 1 \label{Con1a} \]

\[ a_1^2 + b_2^2 = 1 \label{Con2a} \]

\[ b_1^2 = b_2^2 \label{Con3a} \]

Therefore

\[ b_1 = -b_2 \nonumber \]

and

\[a_1 = b_1 \label{eq231} \]

Insert Equation \ref{eq231} into \(\ref{Con3a}\) to get

\[a_1= \dfrac{1}{\sqrt{2}} \nonumber \]

and the two hybrid orbitals are

\[\begin{align}\chi_1 (r) &= \dfrac{1}{\sqrt{2}}[\psi_{2s}(r)+\psi_{2p_z}(r)]\\[4pt] \chi_2 (r) &= \dfrac{1}{\sqrt{2}}[\psi_{2s}(r)-\psi_{2p_z}(r)]\end{align} \nonumber \]

Note that these orbitals are both normalized and orthogonal: 

\[\int |\chi_1 (r)|^2 dV=1 \ ; \ \int |\chi_2 (r)|^2 dV=1 \ ; \ \int \chi_{1}^{*}(r)\chi_2 (r)dV=0 \nonumber \]

These orbitals appear as shown in Figure 10.1.3

Figure 10.1.3 : The Formation of sp Hybrid Orbitals. Taking the sum and difference of an ns and an np atomic orbital where n = 2 gives two equivalent sp hybrid orbitals oriented at 180° to each other.

Given that the two \(sp\) hybrid orbitals are mirror images of each other, they can overlap with the \(1s\) orbital of \(H\) (shown in the figure) and create two equal bonds, as needed for \(BeH_2\). Using the valence bond formulation, now, one of the \(BeH\) bonds will be described by a wavefunction of the form: 

\[\begin{align}\psi_1 (1,2) &= C_1 [\psi_{1s}^{H_1}(1)\chi_{1}^{Be}(2)+\psi_{1s}^{H_1}(2)\chi_{1}^{Be}(1)][\psi_{\uparrow}(s_1)\psi_{\downarrow}(s_2)-\psi_{\uparrow}(s_2)\psi_{\downarrow}(s_1)]\\[4pt] \psi_2 (1,2) &= C_2 [\psi_{1s}^{H_2}(1)\chi_{2}^{Be}(2)+\psi_{1s}^{H_2}(2)\chi_{2}^{Be}(1)][\psi_{\uparrow}(s_1)\psi_\downarrow (s_2)-\psi_{\uparrow}(s_2)\psi_\downarrow (s_1)]\end{align} \nonumber \]

In the above wavefunctions, it is clear that \(H_1\) is on the right and \(H_2\) is on the left, based on the directionalities of \(\chi_1\) and \(\chi_2\).

## \(sp^2\) Hybrid Orbitals

For trigonal planar molecules such as \(\ce{BH_3}\), we start with the electronic configuration of \(B\), which is \(1s^2 2s^2 2p_x\), and we promote one of the \(2s\) electrons to a \(2p_y\) orbital, so that we have \(1s^2 2s 2p_x 2p_y\). Suppose the geometry of \(\ce{BH_3}\) is such that one of the hydrogen atoms lies along the positive x axis. The remaining hydrogen atoms would be in the 3rd and 4th quadrants, respectively (Figure 10.1.4).

Figure 10.1.4: Geometry of \(BH_3\).

If we simply combine the \(2s\) with the \(2p_x\) and \(2p_y\) orbitals of boron, the resulting hybrid orbitals will not point in the correct direction. For this reason, we will create rotated versions of the \(p_x\) and \(p_y\) orbitals, which, as we will see are tantamount to taking new combinations of \(2p_x\) and \(2p_y\) orbitals to combine with the \(2s\). Since the rotation occurs in the \(xy\) plane, the coordinate that controls this is the azimuthal angle \(\phi\). For the \(p_x\) and \(p_y\) orbitals, the \(\phi\) dependence is 

\[\psi_{2p_x}\sim \cos\phi \ ; \ \psi_{2p_y}\sim \sin\phi \nonumber \]

If we rotate \(2p_y\) by \(-30\) degrees (Figure 10.1.5 ; blue is positive and red is negative), the \(\phi\) dependence becomes

\[\psi_{2p_y}^{(rot)}\sim \sin(\phi +30) \nonumber \]

Figure 10.1.5: Rotation of a \(2p_y\) orbital by \(-30\) degrees.

Using the fact that 

\[\sin(\alpha \pm \beta)=\sin\alpha \cos\beta \pm cos\alpha sin\beta \nonumber \]

this rotation gives

\[\begin{align}\psi_{2p_y}^{(rot,1)} &\sim \sin\phi \cos30+\cos\phi \sin30\\[4pt] &\sim \left [ \dfrac{\sqrt{3}}{2}\sin\phi +\dfrac{1}{2}\cos\phi \right ] \\[4pt] &\sim \left [ \dfrac{\sqrt{3}}{2}\psi_{2p_y}+\dfrac{1}{2}\psi_{2p_x}\right ]\end{align} \nonumber \]

Similarly, consider rotating \(-\psi_{2p_y}\) by \(+30\) degrees (Figure 10.1.6 ). This gives 

﻿\[\begin{align}-\psi_{2p_y}^{(rot,2)} &\sim -\sin(\phi -30)\\[4pt] &\sim -\left [ \dfrac{\sqrt{3}}{2}\sin\phi -\dfrac{1}{2}\cos\phi \right ] \\[4pt] &\sim -\dfrac{\sqrt{3}}{2}\psi_{2p_y}+\dfrac{1}{2}\psi_{2p_x}\end{align} \nonumber \]

Figure 10.1.6: Rotation of a \(-2p_y\) orbital by \(30\) degrees.

So, we now take the hybrid orbitals to be of the form

\[\begin{align}\chi_1 (r) &= a\psi_{2s}(r)-b\psi_{2p_x}\\[4pt] \chi_2 (r) &= c\psi_{2s}(r)+d\psi_{2p_y}^{(rot,1)}(r)\\[4pt] \chi_3 (r) &=c\psi_{2s}(r)-d\psi_{2p_y}^{(rot,2)}(r)\end{align} \nonumber \]

The coefficients \(a\), \(b\), and \(c\) are determined by requiring that the orbitals are normalized and mutually orthogonal: 

\[\begin{align}\int |\chi_1 (r)|^2 dV=1 \ &; \ \int \chi_{1}^{*}(r)\chi_2 (r)dV=0\\[4pt] \int |\chi_2 (r)|^2 dV=1 \ &; \ \int \chi_{1}^{*}(r)\chi_3 (r)dV=0\\[4pt] \int |\chi_3 (r)|^2 dV=1 \ &; \ \int \chi_{2}^{*}(r)\chi_3 (r)dV=0\end{align} \nonumber \]

Carrying out the algebra, we obtain the following \(sp^2\) hybrid orbitals:

﻿\[\begin{align}\chi_1 (r) &= \dfrac{1}{\sqrt{3}}[\psi_{2s}(r)-\sqrt{2}\psi_{2p_x}(r)]\\[4pt] \chi_2 (r) &= \dfrac{1}{\sqrt{6}}[\sqrt{2}\psi_{2s}(r)+\psi_{2p_x}(r)+\sqrt{3}\psi_{2p_y} (r)]\\[4pt] \chi_3 (r) &= \dfrac{1}{\sqrt{6}}[\sqrt{2}\psi_{2s}(r)+\psi_{2p_x}(r)-\sqrt{3}\psi_{2p_y}(r)]\end{align} \nonumber \]

The \(sp^2\) hybrids allow bonding at \(120^\circ\) degrees, and these orbitals appear as shown in Figure 10.1.7:

Figure 10.1.7: Formation of sp2 Hybrid Orbitals. Combining one ns and two np atomic orbitals gives three equivalent sp2 hybrid orbitals in a trigonal planar arrangement; that is, oriented at 120° to one another.

The figure also shows the overlaps of these orbitals with the \(1s\) orbitals of \(\ce{H}\).

## \(sp^3\) Hybrid Orbitals

Finally, we consider the case of methane \(CH_4\). The electronic configuration of \(C\) is \(1s^2 2s^2 2p_x 2p_y\). We now promote one of the \(2s\) orbitals to the \(2p_z\) orbital and write \(C\) as \(1s^2 2s2p_x 2p_y 2p_z\). We can now hybridize the \(2s\) orbital with each of the \(2p\) orbitals to create four hybrids:

\[\begin{align}\chi_1 (r) &= \dfrac{1}{2} \left[\psi_{2s}(r)+\psi_{2p_x}(r)+\psi_{2p_y}(r)+\psi_{2p_z}(r)\right]\\[4pt] \chi_2 (r) &= \dfrac{1}{2}\left[\psi_{2s}(r)-\psi_{2p_x}(r)-\psi_{2p_y}(r)+\psi_{2p_z}(r)\right]\\[4pt] \chi_3 (r) &= \dfrac{1}{2}\left[\psi_{2s}(r)+\psi_{2p_x}(r)-\psi_{2p_y}(r)-\psi_{2p_z}(r)\right]\\[4pt] \chi_4 (r) &= \dfrac{1}{2}\left[\psi_{2s}(r)-\psi_{2p_x}(r)+\psi_{2p_y}(r)-\psi_{2p_z}(r)\right]\end{align} \nonumber \]

The large lobes of the hybridized orbitals are oriented toward the vertices of a tetrahedron, with 109.5° angles between them (Figure 10.1.8 ). Like all the hybridized orbitals discussed earlier, the sp3 hybrid atomic orbitals are predicted to be equal in energy.

Figure 10.1.8 : Formation of sp3 Hybrid Orbitals. Combining one ns and three np atomic orbitals results in four sp3 hybrid orbitals oriented at 109.5° to one another in a tetrahedral arrangement.

In addition to explaining why some elements form more bonds than would be expected based on their valence electron configurations, and why the bonds formed are equal in energy, valence bond theory explains why these compounds are so stable: the amount of energy released increases with the number of bonds formed. In the case of carbon, for example, much more energy is released in the formation of four bonds than two, so compounds of carbon with four bonds tend to be more stable than those with only two. Carbon does form compounds with only two covalent bonds (such as CH2 or CF2), but these species are highly reactive, unstable intermediates that form in only certain chemical reactions.

 

Hybridization is an often misconceived concept. It only is a mathematical interpretation, which explains a certain bonding situation (in an intuitive fashion). In a molecule the equilibrium geometry will result from various factors, such as steric and electronic interactions, and further more interactions with the surroundings like a solvent or external field. The geometric arrangement will not be formed because a molecule is hybridized in a certain way, it is the other way around, i.e. a result of the geometry or more precise and interpretation of the wavefunction for the given molecular arrangement.

The justification we gave for invoking hybridization in molecules such as BeH2, BF3 and CH4 was that the bonds in each are geometrically and chemically equivalent, whereas the atomic s- and p-orbitals on the central atoms are not. By combining these into new orbitals of sp, sp2 and sp3 types we obtain the required number of completely equivalent orbitals. This seemed easy enough to do on paper; we just drew little boxes and wrote “sp2” or whatever below them. But what is really going on here?

The full answer is beyond the scope of this course, so we can only offer the following very general explanation. First, recall what we mean by “orbital”: a mathematical function ψ having the character of a standing wave whose square ψ2 is proportional to the probability of finding the electron at any particular location in space. The latter, the electron density distribution, can be observed (by X-ray scattering, for example), and in this sense is the only thing that is “real”.

A given standing wave (ψ-function) can be synthesized by combining all kinds of fundamental wave patterns (that is, atomic orbitals) in much the same way that a color we observe can be reproduced by combining different sets of primary colors in various proportions. In neither case does it follow that these original orbitals (or colors) are actually present in the final product. So one could well argue that hybrid orbitals are not “real”; they simply turn out to be convenient for understanding the bonding of simple molecules at the elementary level, and this is why we use them.

## Summary

The shape and bonding valecies of polyatomic molecules can be accounted for by hybrid orbitals. Molecular orbitals are formed from linear combinations of atomic orbitals which are similar in energy. These atomic orbitals could come from different atoms, or from the same atom. For example, the 2 sand 2patomic orbitals are very close energetically. When a linear combo of more than one atomic orbital from the same atom is formed, we have a hybrid orbital.


## 10.2: Hybrid Orbitals in Water
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.02%3A_Hybrid_Orbitals_in_Water

The goal of applying Valence Bond Theory to water is to describe the bonding in \(\ce{H_2O}\) and account for its structure (i.e., appropriate bond angle and two lone pairs predicted from VSEPR theory).

The ground state electronic configuration of atomic oxygen atom is \(1s^2\,2s^2\,2p_x^2\,2p_y^1 \, 2p_z^1\) and of course the ground state electronic configuration of atomic hydrogen atom is \(1s^1\), i.e., a spherical atomic orbital with no preferential orientation. If only the unfilled \(2p_y\) and \(2p_z\) atomic orbitals of the oxygen were used as bonding orbitals, then two bonds would be predicted. These bonding wavefunctions would be mixture of only \(|2p_y \rangle\) and \(|2p_z \rangle\) orbitals on oxygen and the \(|1s \rangle\) orbitals on the hydrogens (\(H_1\) and \(H_2\)):

\[ | \chi_1 \rangle = a_1 |1s \rangle_{H_1} + b_1 |2p_y \rangle_O \label{wrong1} \]

\[ | \chi_2 \rangle = a_2 |1s \rangle_{H_2} + b_2 |2p_z \rangle_O \label{wrong2} \]

However, with a \(\ce{H-O-H}\) bond angle for these bonds would be expected to be 90° since \(2p_y\) and \(2p_z\) are oriented 90° with respect to each other. Note that \( | \chi_1 \rangle \) and \( | \chi_2 \rangle \) are two-center bonding orbitals common to Valence Bond theory.

Figure 10.2.1 : The three p-orbitals are aligned along perpendicular axis (CC-SA-BY-NC; Nick Greeves via ChemTube3D);

Using the oxygen atomic orbitals directly is obviously not a good model for describing bonding in water, since we know from experiment that the bond angle for water is 104.45° (Figure 10.2.2 ), which is also in agreement with VSEPR theory. Since the \(2s\) orbital is spherical, mixing some \(2s\) character into the \(2p_z\) orbitals can adjust the bond angle as discussed previously by creating new hybrid orbitals.

Figure 10.2.2 : Experimentally determined geometry of the water molecule (CC BY-SA 3.0; Booyabazooka).

Historically, Valence Bond theory was used to explain bend angles in small molecules. Of course, it was only qualitatively correct in doing this, as the following example shows. Let us construct the Valence Bond wavefunctions for the two bonding pairs in \(H_2O\) by mixing the \(|2s \rangle\), \(|2p_x \rangle\), \(|2p_y \rangle\), and \(|2p_z \rangle\) into four new \(sp^3\) hybrid orbitals:

\[\begin{align*}\chi_1 (r) &= \dfrac{1}{2} \left[\psi_{2s}(r)+\psi_{2p_x}(r)+\psi_{2p_y}(r)+\psi_{2p_z}(r)\right]\\ \chi_2 (r) &= \dfrac{1}{2}\left[\psi_{2s}(r)-\psi_{2p_x}(r)-\psi_{2p_y}(r)+\psi_{2p_z}(r)\right]\\ \chi_3 (r) &= \dfrac{1}{2}\left[\psi_{2s}(r)+\psi_{2p_x}(r)-\psi_{2p_y}(r)-\psi_{2p_z}(r)\right]\\ \chi_4 (r) &= \dfrac{1}{2}\left[\psi_{2s}(r)-\psi_{2p_x}(r)+\psi_{2p_y}(r)-\psi_{2p_z}(r)\right]\end{align*} \]

Hence, the three \(2p\) orbitals of the oxygen atom combined with the \(2s\) orbitals of the oxygen to form four \(sp^3\) hybrid orbitals (Figure 10.2.3 )﻿.

Figure 10.2.4: This would leave the \(2s\) and \(2p_z\) orbitals of oxygen left over for the two lone pairs on the oxygen.

The bond angle for four groups of electrons around a central atom is 109.5 degrees. However, for water the experimental bond angle is 104.45°. The VSPER picture (general chemistry) for this is that the smaller angle can be explained by the presence of the two lone-pairs of electrons on the oxygen atom. Since they take up more volume of space compared to a bonding pair of electrons the repulsions between lone pairs and bonding pairs is expected to be greater causing the H-O-H bond angle to be smaller than the ideal 109.5°.

Figure  10.2.4 : Among the four hybrid orbitals, two are half filled and the remaining two are completely filled.

We can rationalize this by thinking about the s and p characters of the hybrids. In a perfectly \(sp^3\) hybridized set of hybrid orbitals, each \(sp^3\) orbital should have: 25% s character and and 75% p character. Since the bond angle is not 109.5° in water, the hybrid orbitals cannot have exactly this ratio of s and p character. So there there is uneven distribution of s and p character between the 4 hybrid orbitals. First we will write down the wavefunction and see what this means and then we will rationalize it.

## Estimating Character of Hybrid Orbitals

The terminology we use for hybridization actually is just an abbreviation:

\[\mathrm{sp}^{x} = \mathrm{s}^{\frac{1}{x+1}}\mathrm{p}^{\frac{x}{x+1}} \nonumber \]

In theory \(x\) can have any value, hence any of the following combinations constitute valid hybridization schemes for 1 s orbital and 3 p orbitals:

\[\begin{align} 1\times\mathrm{s}, 3\times\mathrm{p} \nonumber &\leadsto 4\times\mathrm{sp}^3 \nonumber\\ &\leadsto 3\times\mathrm{sp}^2, 1\times\mathrm{p} \nonumber \\ &\leadsto 2\times\mathrm{sp}, 2\times\mathrm{p} \nonumber \\ &\leadsto 2\times\mathrm{sp}^3, 1\times\mathrm{sp}, 1\times\mathrm{p} \nonumber \\ &\leadsto \text{etc. pp.} \nonumber \\ &\leadsto 2\times\mathrm{sp}^4, 1\times\mathrm{p}, 1\times\mathrm{sp}^{(2/3)} \nonumber \end{align} \nonumber \]

There are virtually infinite possibilities of combinations. Which one is "valid" is only determined by experiment (e.g., structure or spectroscopy). The generic \(sp^x\) hybrid orbitals wavefunction can be roughly written in terms of atomic orbital character:

\[ |\chi_i \rangle = N ( p + \gamma s) \label{H1} \]

where \(N\) is a normalization constant and \(\gamma\) is the relative contribution of s character to the hybrid orbital. For a pure \(sp^3\) hybrid, \(\gamma\) would be 0.25 and for a pure \(sp\) hybrid, \(\gamma\) would be 1. The question is how to determine \(\gamma\) to get a better picture of the hybridization of water. Starting with the normalization criteria for wavefunctions:

\[ \langle \chi_i | \chi_i \rangle =1 \nonumber \]

and substituting Equation \(\ref{H1}\) into to get

\[ \langle N ( p + \gamma s) | N ( p + \gamma s) \rangle =1 \nonumber \]

which in integral notation is

\[ \int N^2 ( p + \gamma s)^2 d\tau =1 \nonumber \]

where \(d\tau\) represents all space. This is then expanded to

\[ N^2 \cancelto{1}{\int p^2\; d\tau} + N^2 2 \gamma \cancelto{0} {\int sp\; d\tau} + N^2 \gamma^2 \cancelto{1} {\int s^2 \; d\tau} =1\label{H3} \]

These terms simplify either due to orthogonality or normality of the constitute atomic orbitals. Equation \(\ref{H3}\) simplifies to

\[ N^2 + N^2 \gamma^2 =1 \nonumber \]

and thus the normalization factor can be expressed in terms of \(\gamma\)

\[ N = \dfrac{1}{\sqrt{1+\gamma^2}} \nonumber \]

and the generic normalized \(sp^x\) hybrid orbital (Equation \(\ref{H1}\)) is

\[ |\chi_i \rangle = \dfrac{1}{\sqrt{1+\gamma^2}} ( p + \gamma s) \label{H4} \]

The s and p characters to a hybrid orbital are now easy to obtain by squaring \( |\chi_i \rangle \)

    
- The magnitude of p-character is \[ \left(\dfrac{1}{\sqrt{1+\gamma^2}} \right)^2 = \dfrac{1}{1+\gamma^2} \label{p} \] as \(\gamma \rightarrow 0\), then the p character of the hybrid goes to 100%
    
- The magnitude of s-character is \[ \left(\dfrac{1}{\sqrt{1+\gamma^2}} \gamma ^2 \right)^2 = \dfrac{\gamma^2}{1+\gamma^2} \label{s} \] as \(\gamma \rightarrow 1\), then the s character of the hybrid goes to 50%

As mentioned above, the geometric arrangement will not be formed because a molecule is hybridized in a certain way, it is the other way around. How do we choose the correct value of \(\gamma\) for the hybrid orbitals? The mixing coefficient \(\gamma\) is clearly related to the bond angle θ. Using some simple trigonometric relationships, it can be proven that:

\[\cos θ = - \gamma^2 \label{angle} \]

Equation \(\ref{angle}\) is an important equation as it related experimentally determined structure to the nature of the bonding and specifically, the composition of the atomic orbitals that create the hybrid orbitals used in the bonding.

 

What is the s-character in the hybrid orbitals for \(\ce{CO_2}\).

###### Solution

We know from simple VSEPR theory that the geometry of \(\ce{CO_2}\) is a linear triatomic molecule.

Thus \(\theta = 180°\) and via Equation \(\ref{angle}\), \(\gamma = 1\) since \(\cos 180 ° = -1\). Hence, Equation \(\ref{s}\) argues that the hybrid orbitals used in the bonding of \(CO_2\) have 50% character; i.e., they are \(sp\) hybrid orbitals

\[ | \chi_1 \rangle = \dfrac{1}{\sqrt{2}} ( s + p) \nonumber \]

and

\[ | \chi_2 \rangle = \dfrac{1}{\sqrt{2}} ( s - p) \nonumber \]

Now, let's apply Equation \(\ref{s}\) to water to find the character of the hybrid orbitals in water. The bond angle in water is 104.45° (Figure 10.2.2) hence

\[ \cos 104.5° = -0.25 \nonumber \]

and

\[ \gamma = \sqrt{0.25} = 0.5 \nonumber \]

From Equation \(\ref{p}\), then the amount of p character in the hybrid orbitals are

\[ \dfrac{1}{1+\gamma^2} = \dfrac{1}{1+0.5^2} = 0.80\% \nonumber \]

which leave 20% for s character (Equation \(\ref{s}\)).

\[ \dfrac{\gamma^2}{1+\gamma^2} = \dfrac{0.5^2}{1+0.5^ 2} = 0.20 \nonumber \]

The two hybridized atomic orbitals of oxygen involved in bonding are each 80% p and 20% s character. This are not perfect \(sp^3\) hybrid orbitals, as expected. Actually, the orbitals involved in the bonds would be better described as \(sp^4\) hybridized. It does not mean that there are 4 p-orbitals in the hybrid orbital, but that each hybrid consists of 20% of s and 80% of p atomic orbitals.

## Lone Pairs

Water has two sets of non-bonding electron pairs (Figure 10.2.4 ). Without a bond angle to start from, we cannot derive \(\gamma\) that describes the nonbonding hybrid orbitals that they occupy. However, we do know that the O atom has three \(p\) orbitals. So the TOTAL absolute p-character in all hybrid orbitals must be 3.

Let \(x\) be the p-character in the lone pairs hybrid orbitals:

\[0.8 + 0.8 + x + x = 3 \nonumber \]

This is assuming the lone pairs are identical. Solving for this, x = 0.7 ( i.e. 70% p and 30% s ). From this we can estimate the angle between the lone pair using Equations \(\ref{p}\) and \(\ref{angle}\)

    
- p-character:

\[\dfrac{1}{1 +\gamma^2} = 0.7 \nonumber \]

so

\[-\gamma^2 = \dfrac{1}{0.7 -1} =-0.42 \nonumber \]

and \(\theta = 115° \).

The angle between the lone pairs is greater (115°) than the bond angle (104.5°). The \(sp^3\) hybrid atomic orbitals of the lone pairs have > 25% s-character. These hybrid orbitals are less directional and held more tightly to the O atom. The \(sp^3\) hybrid atomic orbitals of the bonding pairs have < 25% s-character. They are more directional (i.e., more p-character) and electron density found in the bonding region between O and H.

 

It should be noted that the valence bond theory application described above predicts that the two lone electron pairs are in the same hybrid orbitals and hence have the same energies. As discussed in the next sections, that is not experimentally observed in photoelectron spectroscopy, which is a shortcoming of valence bond theory's application to water.

## Contributors and Attributions

    
- Andrew Wolff  (     Adjunct Professor of Chemistry)
    
- Martin (Stackexchange)


## 10.3: BeH₂ is Linear and H₂O is Bent
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.03%3A_BeH_is_Linear_and_HO_is_Bent

In this section, we will construct approximate molecular orbitals for a water molecule by considering a simple linear triatomic of the general form \(HXH\), where \(X\) is a second row element. We will take a multi-centered molecular orbital approach instead of the two-centered valence bond/hybrid approach discussed previously. As with previous discussions of Molecular Orbitals, we approximate them as a linear combinations of atomic orbitals (LCAO). In molecular orbital theory linear combinations of all available (atomic) orbitals will form molecular orbitals. These are spread over the whole molecule, or delocalized, and in a quantum chemical interpretation they are called canonical orbitals. Since it is absolutely wrong to assume that there are only three types of \(sp^x\) hybrid orbitals, it is possible, that there are multiple different types of orbitals involved in bonding for a certain atom.

## AH₂ Molecules

We want to construct a reasonable argument for the energetic ordering and structure of the molecular orbitals. We first note that each \(H\) will donate a \(1s\) orbital in the LCAO scheme, and \(A\) will likely donate at least \(2s\) and possible \(2p\) orbitals, depending on its chemical identity. In general, if we consider only the first row \(A\) elements, the molecule orbitals (via the LCAO) can be expressed as combination of \(1s\) orbitals on the two Hydrogens (\(H_1\) and \(H_2\)) and the four n=2 orbitals (\(2s\; 2p_x\; 2p_y; 2p_z\)) on the \(A\) atom:

\[ | \chi \rangle = a_1 | 1s \rangle _{H_1} + a_2 | 1s \rangle _{H_2} + a_3 | 2s \rangle _{A} + a_4 | 2p_x \rangle _{A} + a_5 | 2p_y \rangle _{A} + a_6 | 2p_z \rangle _{A} \label{MO1} \]

These molecular orbitals were created with six atomic orbitals and hence six different \( | \chi \rangle \) molecular orbitals can be created. As with previous molecular orbitals problems, the coefficients of this expansion (\(\{a_i\}\)) are determined by solving the secular determinant.

If we consider only linear \(AH_2\) molecules, then Equation \(\ref{MO1}\) can be simplified by ignoring \( 2p_x\) and \(2p_y\) atomic orbitals since they are perpendicular to the bonds and are hence non-bonding (only for linear \(AH_2\) molecules). Moreover, the molecule is symmetric about the center (the position of \(A\)), hence the orbitals have to have the same symmetry.

Only the \(2p\) orbital of \(A\) that will overlap with \(1s\) of \(H\) is the \(2p_z\). Hence, Equation \(\ref{MO1}\) can be simplified to consider the combination

\[ | \chi \rangle = a_1 | 1s \rangle _{H_1} + a_1 | 1s \rangle _{H_2} + a_3 | 2s \rangle _{A} + a_6 | 2p_z \rangle _{A} \label{MO2} \]

Note that the two coefficients in front of the \(1s\) orbitals of hydrogen are the same by symmetry. This since no hydrogen is "special" and they must have the same contribution to the molecular orbital.

 

How big should the \(2s\) orbital contributors of \(A\) be compared to the \(1s\) orbital of \(H\)?

This depends on several things. First, is the nuclear charge on \(A\) and the second is the electronegativity difference between \(H\) and \(A\). The first determines how quickly the \(2s\) orbitals, remembering that the exponential part is \(exp(-Zr/a_0)\), and the electronegativity difference determines the relative magnitude of \(H_1\) compared to \(H_2\).

The six \(| \chi \rangle \) molecular orbitals from Equation \(\ref{MO1}\) are shown in Figure 10.3.1 . 

Figure 10.3.1 : The six molecular orbitals for the \(\ce{AH2}\) molecule constrained to a linear geometry. The symmetry labels for each molecular orbital are indicated.

The first molecular orbital \(|\chi_1 \rangle\) constructed from Equation \(\ref{MO1}\) is purely bonding because the \(2s\) orbital is positive near the \(A\) nucleus, but becomes negative as we go away from the nucleus. This orbital is also even (garade symmetry), so we can denote it as a \(2\sigma_{g}\) orbital signifying that it is constructed from a \(2s\) orbital of \(A\) combined with the two \(1s\) orbitals of \(H\). The only other MO that can be constructed that has the right symmetry is \(|\chi_6 \rangle\) which is denoted as \(2\sigma_{u}\). This is an antibonding molecular orbital and is also even (garade symmetry). The corresponding wavefunctions are:

\[ | \chi_1 \rangle = a_1 | 1s \rangle _{H_1} + a_1 | 1s \rangle _{H_2} + a_3 | 2s \rangle _{A} \nonumber \]

\[ | \chi_6 \rangle = a_1 | 1s \rangle _{H_1} + a_1 | 1s \rangle _{H_2} - a_3 | 2s \rangle _{A} \nonumber \]

Next, if we combine a \(2p_z\) orbital of \(A\) with the \(1s\) of \(H\), there are two possibilities that have the right symmetry. The first is

\[ | \chi_2 \rangle = a_1 | 1s \rangle _{H_1} + a_1 | 1s \rangle _{H_2} + a_6 | 2p_z \rangle_{A} \nonumber \]

which is a bonding orbital and denoted as \(1\sigma_{u}\). This is purely antibonding and has an odd symmetry (ungarede). The other combination is 

\[ | \chi_5 \rangle = a_1 | 1s \rangle _{H_1} - a_1 | 1s \rangle _{H_2} + a_6 | 2p_z \rangle_{A} \nonumber \]

Hence, we denote this as \(2\sigma_{g}\). The orbitals \(2p_x\) and \(2p_y\) from \(X\) are nonbonding and become \(\pi_{2p_x}\) and \(\pi_{2p_y}\) nonbonding orbitals and designated as \(1\pi_u\) orbitals:

\[ | \chi_3 \rangle = | 2p_x \rangle_{A} \nonumber \]

\[ | \chi_4 \rangle = | 2p_y \rangle_{A} \nonumber \]

## Beryllium Hydride (\(BeH_2\)) is Linear

Consider the \(\ce{BeF_2}\) molecule: Be has a \(1s^2\, 2s^2\) electron configuration with is no unpaired electrons available for bonding. From a perspective of using only atomic orbitals to generate the bonding orbitals, we would conclude that the molecule could not exist since no free orientals exist on \(\ce{Be}\) atom to bond. Clearly, atomic orbitals are not adequate to describe orbitals in molecules, but this can be solved by allowing the 2s and one 2p orbital on \(\ce{Be}\) to mix to form \(sp\) hybrid orbitals. The experimental \(\ce{H-Be-H}\) bond angle is 180°. Presumably, one electron from Be is shared with each unpaired electrons from \(\ce{H}\). We could promote and electron from the 2s orbital on Be to the 2p orbital to get two unpaired electrons for bonding (predicting 90° bond angles, not 180°). Thus the geometry is still not explained with atomic orbitals alone.

\(\ce{Be}\) has 2s and 2p orbitals, and it is in the middle. \(\ce{H}\) has 1s orbitals; there are two \(\ce{H}\) atoms on the outside. We initially make combinations of the \(\ce{H}\) atomic orbitals that we previously used to make diatomic hydrogen, except there is no overlap (i.e., \(S=0\)). These combinations will mix with the 2s and 2pz on Be, as shown in Figure 10.3.2.

Figure 10.3.2: Forming molecular orbitals for \(\ce{BeH2}\).

Then we can put the Molecular Orbital diagram together, starting with the outside, drawing in bonding, non-bonding and anti-bonding MOs, and filling the electrons (Figure 10.3.3). The bond order is 2.

Figure 10.3.3: Molecular orbitals diagram for \(\ce{BeH2}\).

 Walsh diagrams, often called angular coordinate diagrams or correlation diagrams, are representations of calculated orbital energies of a molecule versus a distortion coordinate, used for making quick predictions about the geometries of small molecules. By plotting the change in molecular orbital levels of a molecule as a function of geometrical change, Walsh diagrams explain why molecules are more stable in certain spatial configurations (i.e. why water adopts a bent conformation).

 

A major application of Walsh diagrams is to explain the regularity in structure observed for related molecules having identical numbers of valence electrons (i.e. why \(\ce{H2O}\) and \(\ce{H2S}\) look similar), and to account for how molecules alter their geometries as their number of electrons or spin state changes. Additionally, Walsh diagrams can be used to predict distortions of molecular geometry from knowledge of how the LUMO (Lowest Unoccupied Molecular Orbital) affects the HOMO (Highest Occupied Molecular Orbital) when the molecule experiences geometrical perturbation. Walsh's rule for predicting shapes of molecules states that a molecule will adopt a structure that best provides the most stability for its HOMO. If a particular structural change does not perturb the HOMO, the closest occupied molecular orbital governs the preference for geometrical orientation.

Figure 10.3.4: A Walsh diagram for an \(\ce{AH_2}\) molecule. (public domain).

For the \(\ce{AH_2}\) molecular system, Walsh produced the first angular correlation diagram by plotting the orbital energy curves for the canonical molecular orbitals while changing the bond angle from 90° to 180° (Figure 10.3.4). As the bond angle is distorted, the energy for each of the orbitals can be followed along the lines, allowing a quick approximation of molecular energy as a function of conformation.

A typical prediction result for water is an bond angle of 90°, which is not even close to the experimental value of 104°. At best, the method is able to differentiate between a bent and linear molecule.

Walsh's rule for predicting shapes of molecules states that a molecule will adopt a structure that best provides the most stability for its HOMO. If a particular structural change does not perturb the HOMO, the closest occupied molecular orbital governs the preference for geometrical orientation.

Figure 10.3.4 illustrates the difference between the actual linear case we just analyzed and the truly bent molecule, e.g. \(\ce{H_2O}\). The geometry changes the ordering somewhat, but the qualitative picture we obtain from the linear case makes it a useful construction. The oxygen atomic orbitals are labeled according to their symmetry (Figure 10.3.5) as \(a_1\) for the 2s orbital and \(b_1\) (\(2p_x\)), \(b_2\) (\(2p_y\)) and \(a_1\) (\(2p_z\)) for the three 2p orbitals. The two hydrogen 1s orbitals are premixed to form \(a_1\) and \(b_2\) molecular orbitals.

Figure 10.3.5: MO diagram for water. (CC-SA-BY-3.0; Officer781 via Wikipedia).

Mixing takes place between same-symmetry orbitals of comparable energy resulting a new set of MO's for water:

    
- 2a 1  MO from mixing of the oxygen 2s atomic orbital and the hydrogen σ MO. Small oxygen 2p z  atomic orbital admixture strengthens bonding and lowers the orbital energy.
    
- 1b 2  MO from mixing of the oxygen 2p y  atomic orbital and the hydrogen σ* MO.
    
- 3a 1  MO from mixing of the oxygen 2p z  atomic orbital and the hydrogen σ MO. Small oxygen 2s atomic orbital admixture weakens bonding and raises the orbital energy.
    
- 1b 1  nonbonding MO from the oxygen 2p x  atomic orbital (the p-orbital perpendicular to the molecular plane).

In the water molecule the highest occupied orbital, (\(1b_1\)) is non-bonding and highly localized on the oxygen atom, similar to the non-bonding orbitals of hydrogen fluoride. The next lowest orbital (\(2a_1\)) can be thought of as a non-bonding orbital, as it has a lobe pointing away from the two hydrogens. From the lower energy bonding orbitals, it is possible to see that oxygen also takes more than its "fair share" of the total electron density. The electronic configuration of water in the ground state (Figure 10.3.5) is therefore

\[(a_1)^2(b_2)^2(a_1)^2(b_1)^2 \nonumber \]

Figure 10.3.5. Image from Anna Krylov (USC)

Table 10.3.1 list the respective LCAO coefficients for the six atomic orbitals. Table 10.3.1 combines the energy values with the description derived from the character table for molecules of point group C2v

    Table 10.3.1: LCAO Coefficients of first six molecular orbitals of water
     | 
        

             | Energy
             | Symbol
             | s(H) 
             | s(O) 
             | px(O) 
             | py(O) 
             | pz(O) 
             | s(H) 
        
    
    
        

             | 
            
6.728
            
             | 2b2
             | 
            
0.525
            
             | 
            
0
            
             | 
            
0
            
             | 
            
-0.669
            
             | 
            
0
            
             | 
            
-0.525
            
        
        

             | 
            
5.440
            
             | 3a1
             | 
            
-0.553
            
             | 
            
0.306
            
             | 
            
0
            
             | 
            
0
            
             | 
            
-0.544
            
             | 
            
0.553
            
        
        

             | 
            
-12.191
            
             | 1b1
             | 
            
0
            
             | 
            
0
            
             | 
            
-1.000
            
             | 
            
0
            
             | 
            
0
            
             | 
            
0
            
        
        

             | 
            
-14.467
            
             | 2a1
             | 
            
-0.309
            
             | 
            
0.354
            
             | 
            
0
            
             | 
            
0
            
             | 
            
0.827
            
             | 
            
-0.309
            
        
        

             | 
            
-19.113
            
             | 1b2
             | 
            
-0.473
            
             | 
            
0
            
             | 
            
0
            
             | 
            
-0.743
            
             | 
            
0
            
             | 
            
0.473
            
        
        

             | 
            
-40.032
            
             | 1a1
             | 
            
0.315
            
             | 
            
0.884
            
             | 
            
0
            
             | 
            
0
            
             | 
            
-0.143
            
             | 
            
0.315
            
        
    

Note in contrast to the valence bond theory discussed previous for water, the two lone electron pairs are not in identical orbitals. The 1b1 MO is a lone pair, while the 3a1, 1b2 and 2a1 MO's can be localized to give two O−H bonds and an in-plane lone pair. This is in agreement with the experimentally measured photoelectron spectrum discussed in the next section.

## Summary

Walsh correlation diagram is a plot of molecular orbital energy as a function of some systematic change in molecular geometry. For example, the correlation between orbital energies and bond angle for an \(\ce{AH_2}\) molecule. The geometry of a molecule is determined by which possible structure is lowest in energy. We can use the Walsh diagram to determine the energy trends based on which orbitals are occupied.


## 10.4: Photoelectron Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.04%3A_Photoelectron_Spectroscopy

- Demonstrate how photoelectron spectroscopy can be used to resolve the absolute energies of molecular orbitals.

Photoelectron spectroscopy (PES) utilizes photo-ionization and analysis of the kinetic energy distribution of the emitted photoelectrons to study the composition and electronic state of the surface region of a sample.

    
- X-ray Photoelectron Spectroscopy  (XPS) uses soft x-rays (with a photon energy of 200-2000 eV) to examine electrons in  core -levels.
    
- Ultraviolet Photoelectron Spectroscopy  (UPS) using vacuum UV radiation (with a photon energy of 10-45 eV) to examine electrons in  valence  levels.

Both photoelectron spectroscopies are based upon a single photon in/electron out process. The energy of a photon of all types of electromagnetic radiation is given by the Planck–Einstein relation:

\[E = h \nu \label{5.3.1} \]

where \(h\) is Planck constant and \(\nu\) is the frequency (Hz) of the radiation. UPS is a powerful technique to exam molecular electron structure since we are interested in the molecular orbitals from polyatomic molecules (especially the valence orbitals) and is the topic of this page.

Photoelectron spectroscopy uses monochromatic sources of radiation (i.e. photons of fixed energy). In UPS the photon interacts with valence levels of the molecule or solid, leading to ionization by removal of one of these valence electrons. The kinetic energy distribution of the emitted photoelectrons (i.e. the number of emitted photoelectrons as a function of their kinetic energy) can be measured using any appropriate electron energy analyzer and a photoelectron spectrum can thus be recorded.

Figure 10.4.1: Diagram of a basic, typical PES instrument used in UPS, where the radiation source is an UV light source. When the sample is irradiated, the released photoelectrons pass through the lens system which slows them down before they enter the energy analyzer. The analyzer shown is a spherical deflection analyzer which the photoelectrons pass through before they are collected at the collector slit. (CC BY 4.0; Ümit Kaya via LibreTexts)

The process of photoionization can be considered in several ways. One way is to look at the overall process for a species \(A\):

\[A + \text{photon} \rightarrow A^+ + e^- \label{5.3.2} \]

Conservation of energy then requires that (after using Equation \(\ref{5.3.1}\)):

\[E(A) + h\nu = E(A^+ ) + E(e^-) \label{5.3.3} \]

Since the free electron's energy is present solely as kinetic energy (\(KE\)) (i.e., there is no internal energy in a free electron)

\[ E(e^-) = KE \nonumber \]

Equation \(\ref{5.3.3}\) can then be rearranged to give the following expression for the KE of the photoelectron:

\[KE = h\nu - \left[ E(A^+ ) - E(A) \right] \label{5.3.4} \]

The final term in brackets represents the difference in energy between the ionized and neutral species and is generally called the vertical ionization energy (\(IE\)) of the ejected electron; this then leads to the following commonly quoted equations:

\[KE = h\nu - IE \label{5.3.5} \]

or

\[IE= h\nu - KE \label{Big} \]

The vertical ionization energy is a direct measure of the energy required to just remove the electron concerned from its initial level to the vacuum level (i.e., a free electron). Photoelectron spectroscopy measures the relative energies of the ground and excited positive ion states that are obtained by removal of single electrons from the neutral molecule.

 

Equation \ref{5.3.5} may look familiar to you as it the same equation Einstein used to describe the photoelectric effect except the vertical ionization energy (\(IE\)) is substituted for workfunction \(\Phi\). Both vertical ionization energy and workfunctions are metrics for the binding energy of an electron in the sample.

At a fundamental level, ionization energies are well-defined thermodynamic quantities related to the heats of protonation, oxidation/reduction chemistry, and ionic and covalent bond energies. Ionization energies are closely related to the concepts of electronegativity, electron-richness, and the general reactivity of molecules. The energies and other characteristic features of the ionization bands observed in photoelectron spectroscopy provide some of the molecular orbitals detailed and specific quantitative information regarding the electronic structure and bonding in molecules.

Figure 10.4.2: Vertical ionization process for molecular hydrogen. (CC BY 4.0; Ümit Kaya via LibreTexts)

Ionization is explicitly defined in terms of transitions between the ground state of a molecule and ion states as shown in Equation \(\ref{Big}\) and as illustrated in the Figure 10.4.2. Nonetheless, the information obtained from photoelectron spectroscopy is typically discussed in terms of the electronic structure and bonding in the ground states of neutral molecules, with ionization of electrons occurring from bonding molecular orbitals, lone pairs, antibonding molecular orbitals, or atomic cores. These descriptions reflect the relationship of ionization energies to the molecular orbital model of electronic structure.

Ionization energies are directly related to the energies of molecular orbitals by Koopmans' theorem, which states that the negative of the eigenvalue of an occupied orbital from a Hartree-Fock calculation is equal to the vertical ionization energy to the ion state formed by removal of an electron from that orbital (Figure 10.4.3 ), provided the distributions of the remaining electrons do not change (i.e., frozen).

\[ I_j = - \epsilon_j \label{Koopman} \]

There are many limitations to Koopmans' theorem, but in a first order approximation each ionization of a molecule can be considered as removal of an electron from an individual orbital. The ionization energies can then be considered as measures of orbital stabilities, and shifts can be interpreted in terms of orbital stabilizations or destabilizations due to electron distributions and bonding. Koopmans' theorem is implicated whenever an orbital picture is involved, but is not necessary when the focus is on the total electronic states of the positive ions.

Figure 10.4.3: Within Koopmans' Theorem, the energies of the orbitals \(\epsilon\) have an attractively simple physical interpretation: they give the amount of energy necessary to remove (ionize) the electron out of the molecular orbital, which corresponds to the negative of the experimentally observable ionization potential (\(I\)). (CC BY 4.0; Ümit Kaya via LibreTexts)

 

Koopmans' theorem argues that the negative of the eigenvalue of an occupied orbital from a Hartree-Fock calculation is equal to the vertical ionization energy to the ion state formed by removal of an electron from that orbital.

Several different ionization energies can be defined, depending on the degree of vibrational excitation of the cations. In general, the following two types of ionization energies are considered (Figure 10.4.4 ):

    
- Adiabatic ionization energy corresponds to the ionization energy associated with this transition \[M(X, v” = 0) + h\nu \rightarrow M^+(x, v’ = 0) + e^- \nonumber \] Adiabatic ionization energy that is, the minimum energy required to eject an electron from a molecule in its ground vibrational state and transform it into a cation in the lowest vibrational level of an electronic state x of the cation.
    
- Vertical ionization energy  corresponds to the ionization energy associated with this transition \[ M(X, v” = 0) + h\nu \rightarrow M^+(x, v’ = n) + e^- \nonumber \] where, the value n of the vibrational quantum number v’ corresponds to the vibrational level whose wavefunction gives the largest overlap with the v” = 0 wavefunction. This is the most probable transition and usually corresponds to the vertical transition where the internuclear separations of the ionic state are similar to those of the ground state.

Figure 10.4.4: Difference between vertical and adiabatic ionization energies for a simple harmonic oscillator system. (CC BY 4.0; Ümit Kaya via LibreTexts)

The geometry of an ion may be different from the neutral molecule. The measured ionzation energy in a PES experiment can refer to the vertical ionization energy, in which case the ion is in the same geometry as the neutral, or to the adiabatic ionzaiton energy, in which case the ion is in its lowest energy, relaxed geometry (mostly the former though). This is illustrated in the Figure 10.4.4. For a diatomic the only geometry change possible is the bond length. The figure shows an ion with a slightly longer bond length than the neutral. The harmonic potential energy surfaces are shown in green (neutral) and red (ion) with vibrational energy levels. The vertical ionzation energy is always greater than the adiabatic ionzation energy.

 

You have been exposed to three metrics of ionization energies already, which are similar, but with distinct differences:

    
- The  ionization energy  (also called  adiabatic ionization energy ) is the lowest energy required to effect the removal of an electron from a molecule or atom, and corresponds to the transition from the lowest electronic, vibrational and rotational level of the isolated molecule to the lowest electronic, vibrational and rotational level of the isolated ion.
    
- The  binding energy  (also called  vertical ionization energy ) is the energy change corresponding to an ionization reaction leading to formation of the ion in a configuration which is the same as that of the equilibrium geometry of the ground state neutral molecule.
    
- The  workfunction  is the minimum energy needed to remove an electron from a (bulk) solid to a point in the vacuum.

 

As you remember, the molecular orbital description of molecular hydrogen involves two \(|1s \rangle\) atomic orbitals generating a bonding \(1\sigma_g\) and antibonding \(2\sigma_u^*\) molecular orbitals. The two electrons that are responsible for the \(\ce{H_2}\) bond are occupied in the \(1\sigma_g\).

MO diagram and PES spectrum of \(\ce{H2}\). (CC BY 4.0; Ümit Kaya via LibreTexts)

The PES spectrum has a single band that corresponds to the ionization of a 1σg electron. The multiple peaks are due to electrons ejecting from a range of stimulated vibrational energy levels. When extensive vibrational structure is resolved in a PES molecular orbital, then the removal of an electron from that molecular orbital induces a significant change in the bonding (in this case an increase in the bond length since the bond order has been reduced).

 

Diatomic nitrogen is more complex than hydrogen since multiple molecular orbitals are occupied. Four molecular orbitals are occupied (the two \(1\pi_u\) orbitals are both occupied). The UV photoelectron spectrum of \(N_2\), has three bands corresponding to \(3σ_g\), \(1π_u\) and \(2σ_u\) occupied molecular orbitals. Both \(3σ_g\) and \(2σ_u\) are weakly bonding and antibonding. The \(1\sigma_g\) orbital is not resolved in this spectrum since the incident light \(h\nu\) used did not have sufficient energy to ionize electrons in that deeply stabilized molecular orbital.

MO diagram and PES spectrum of \(\ce{N2}\). (CC BY 4.0; Ümit Kaya via LibreTexts)

Note that extensive vibrational structure for the \(1π_u\) band indicates that the removal of an electron from this molecular orbital causes a significant change in the bonding.

## Hydrogen Chloride

The molecular energy level diagram for \(\ce{HCl}\) is reproduced in Figure 10.4.5

Figure 10.4.5: Molecular Orbital Energy-Level Diagram for HCl. The hydrogen 1s atomic orbital interacts molecular orbitals strongly with the 3pz orbital on chlorine, producing a bonding/antibonding pair of molecular orbitals. The other electrons on Cl are best viewed as nonbonding. As a result, only the bonding σ orbital is occupied by electrons, giving a bond order of 1. (CC BY 4.0; Ümit Kaya via LibreTexts)

Important aspects of molecular orbital diagram in Figure 10.4.5:

    
- The  H 1 s   energy lies well above the  Cl 2 s   and  2 p   atomic orbitals;
    
- The valence electron configuration can be written  3σ 2 1π 4  ;
    
- The  H 1 s   orbital contributes only to the  σ  molecular orbitals, as does one of the  Cl 2 p   orbitals (hence the lines in Figure 10.4.5 connecting these atomic orbitals and the  3σ  and  4σ  molecular orbitals);
    
- The remaining  Cl   2 p   orbitals (ie those perpendicular to the bond axis) are unaffected by bonding, and these form the  1π  molecular orbitals;
    
- The  1π  orbitals are  nonbonding  - they are not affected energetically by the interaction between the atoms, and are hence neither bonding nor antibonding;
    
- The  3σ  orbital is weakly bonding, and largely  Cl 2 p  ;
    
- The  3σ*  orbital is antibonding, and primarily of  H 1 s   character;

Figure 10.4.6 shows the analogous MO diagram and photoelectron spectrum for \(\ce{HCl}\). The spectrum has two bands corresponding to non-bonding 1p (or \(1\pi\)) molecular orbitals (with negligible vibrational structure) and the 3s bonding molecular orbital (vibrational structure).

Figure 10.4.6: Photoelectron spectrum \(\ce{HCl}\). (CC BY 4.0; Ümit Kaya via LibreTexts)

The higher energy (more stabilized) core molecular orbitals are not observed since the incident photon energy \(h\nu\) is below their ionization energies.

## Water

In the simplified valence bond theory perspective of the water molecule, the oxygen atom form four \(sp^3\) hybrid orbitals. Two of these are occupied by the two lone pairs on the oxygen atom, while the other two are used for bonding. Within the molecular orbital picture, the electronic configuration of the \(\ce{H_2O^{+}}\) molecule is \((1a_1)^2 (2a_1)^2 (1b_2)^2 (3a_1)^2 (1b_1)^2\) where the symbols \(a_1\), \(b_2\) and \(b_1\) are orbital labels based on molecular symmetry that will be discussed later (Figure 10.4.7 ). Within Koopmans' theorem:

    
- The energy of the 1b 1  HOMO corresponds to the ionization energy to form the \(\ce{H_2O^{+}}\) ion in its ground state \((1a_1)^2 (2a_1)^2 (1b_2)^2 (3a_1)^2 (1b_1)^1\).
    
- The energy of the second-highest molecular orbitals \(3a_1\) refers to the ion in the excited state \((1a_1)^2 (2a_1)^2 (1b_2)^2 (3a_1)^1 (1b_1)^2\).

Figure 10.4.7: MO diagram for water. (CC BY 4.0; Ümit Kaya via LibreTexts)

The Hartree–Fock orbital energies (with sign changed) of these orbitals are tabulated below and compared to the experimental ionization energies.

     | 
        

             | Molecular orbital
             | Hartree–Fock orbital Energies (eV)
             | Experimental Ionization Energies (eV)
        
    
    
        

             | 2a1
             | 36.7
             | 32.2
        
        

             | 1b2
             | 19.5
             | 18.5
        
        

             | 3a1
             | 15.9
             | 14.7
        
        

             | 1b1
             | 13.8
             | 12.6
        
    

As explained above, the deviations between orbital energy and ionization energy is small and due to the effects of orbital relaxation as well as differences in electron correlation energy between the molecular and the various ionized states.

The molecular orbital perspective has the lone pair in different orbitals (one in a non-bonding orbital (\(1b_1\) and one in the bonding orbitals). We tern to the photoelectron spectroscopy to help identify which theory is more accurate (i.e., describes reality better). The photoelectron spectrum of water in Figure 10.4.6 can be interpreted as having three major peaks with some fine structure arises from vibrational energy changes. The light source used in this experiment is not sufficiently energetic to ionize electrons from the lowest lying molecular orbitals.

Figure 10.4.8: Photoelectron spectrum of water. Note the energy axes is flipped compared to other spectra on this page. This spectrum does not go to high enough energy to show the deep \(2a_1\) molecular orbital.

If water was formed two identical O-H bonds and two lone pairs on the oxygen atom line valence bond theory predicts, then the PES in Figure 10.4.8 would have two (degenerate) peaks, one for the two bonds and one for the two lone pairs. The photoelectron spectrum clearly shows three peaks in the positions expected for the molecular orbitals in Figure 10.4.8.

If the molecular orbitals in Figure 10.4.7 represent the real electronic structure, how do we view the bonding? These molecular orbitals are delocalized and bare little relationship to the familiar 2-center bonds used in valence bond theory. For example, the \(2a_1\) \(1b_1\) and \(3a_1\) molecular orbitals all have contributions from all three atoms, they are really 3-centered molecular orbitals. The bonds however can be thought of as representing a build up of the total electron density which loosely put is a total of all the orbital contributions. Despite this, we keep the ideas of hybridization and 2-center bonds because they are useful NOT because they represent reality

## Summary

A photoelecton spectrum can show the relative energies of occupied molecular orbitals by ionization. (i.e. ejection of an electron). A photoelectron spectrum can also be used to determine energy spacing between vibrational levels of a given electronic state. Each orbital energy band has a structure showing ionization to different vibrational levels.


## 10.5: The pi-Electron Approximation of Conjugation (Hückel Theory)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.05%3A_The_pi-Electron_Approximation_of_Conjugation_(Huckel_Theory)

- Demonstrate how Hü​ckel's theory approximates the full molecular orbital picture of molecules by treating the \(\sigma\)-bonding and \(\pi\)-bonding networks independently.

Molecular orbital theory has been very successfully applied to large conjugated systems, especially those containing chains of carbon atoms with alternating single and double bonds. An approximation introduced by Hü​ckel in 1931 considers only the delocalized p electrons moving in a framework of \(\pi\)-bonds. This is, in fact, a more sophisticated version of a free-electron model.

The simplest hydrocarbon to consider that exhibits \(\pi\) bonding is ethylene (ethene), which is made up of four hydrogen atoms and two carbon atoms. Experimentally, we know that the \(\ce{H–C–H}\) and \(\ce{H–C–C}\) angles in ethylene are approximately 120°. This angle suggests that the carbon atoms are sp2 hybridized, which means that a singly occupied sp2 orbital on one carbon overlaps with a singly occupied s orbital on each H and a singly occupied sp2 lobe on the other C. Thus each carbon forms a set of three \(\sigma\) bonds: two C–H (sp2 + s) and one C–C (sp2 + sp2) (part a of Figure 10.5.1 ).

Figure 10.5.1 : (a) The σ-bonded framework is formed by the overlap of two sets of singly occupied carbon sp2 hybrid orbitals and four singly occupied hydrogen 1s orbitals to form electron-pair bonds. This uses 10 of the 12 valence electrons to form a total of five \(σ\) bonds (four C–H bonds and one C–C bond). (b) One singly occupied unhybridized 2pz orbital remains on each carbon atom to form a carbon–carbon \(π\) bond. (Note: by convention, in planar molecules the axis perpendicular to the molecular plane is the z-axis.) (CC BY-NC; Ümit Kaya via LibreTexts)

The Hückel approximation is used to determine the energies and shapes of the \(\pi\) molecular orbitals in conjugated systems. Within the Hückel approximation, the covalent bonding in these hydrocarbones can be separated into two independent "frameworks": the \(\sigma\)-bonding framework and the the \(\sigma\)-bonding framework. The wavefunctions used to describe the bonding orbitals in each framework results from different combinations of atomic orbitals. The method limits itself to addressing conjugated hydrocarbons and specifically only \(\pi\) electron molecular orbitals are included because these determine the general properties of these molecules; the sigma electrons are ignored. This is referred to as sigma-pi separability and is justified by the orthogonality of \(\sigma\) and \(\pi\) orbitals in planar molecules. For this reason, the Hückel method is limited to planar systems. Hückel approximation assumes that the electrons in the \(\pi\) bonds “feel” an electrostatic potential due to the entire \(\sigma\)-bonding framework in the molecule (i.e. it focuses only on the formation of \(\pi\) bonds, given that the \(\sigma\) bonding framework has already been formed).

 

A conjugated system has a region of overlapping p-orbitals, bridging the interjacent single bonds, that allow a delocalization of \(\pi\) electrons across all the adjacent aligned p-orbitals. These \(\pi\) electrons do not belong to a single bond or atom, but rather to a group of atoms.

## Ethylene

Before considering the Hückel treatment for ethylene (\(\ce{C2H4}\)), it is beneficial to review the general bonding picture of the molecule. Bonding in ethylene involves the \(sp^2\) hybridization of the \(2s\), \(2p_x\), and \(2p_y\) atomic orbitals on each carbon atom; leaving the \(2p_z\) orbitals untouched (Figure 10.5.2 ).

Figure 10.5.2 : Hybridizing of the carbon atomic orbitals to give \(sp^2\) hybrid orbitals for bonding to hydrogen atoms in ethylene. (CC BY-NC; Ümit Kaya via LibreTexts)

The use of hybrid orbitals in the molecular orbital approach describe here is merely a convenience and not invoking valence bond theory (directly). An identical description can be extracted using exclusively atomic orbitals on carbon, but the interpretation of the resulting wavefunctions is less intuitive. For example, the ith molecular orbital can be described via hybrid orbitals

\[ | \psi_1\rangle = c_1 | sp^2_1 \rangle + c_2 | 1s_a \rangle \nonumber \nonumber \]

or via atomic orbitals.

\[ | \psi_1\rangle = a_1 | 2s \rangle + a_1 | 2p_x \rangle + a_1 | 2p_y \rangle + a_4| 1s_a \rangle \nonumber \nonumber \]

where \(\{a_i\}\) and \(\{c_i\}\) are coefficients of the expansion. Either describe will work and both are identical approaches since

\[| sp^2_1 \rangle = b_1 | 2s \rangle + b_1 | 2p_x \rangle + b_1 | 2p_y \rangle \nonumber \nonumber \]

where \(\{c_i\}\) are coefficients describing the hybridized orbital.

The bonding occurs via the mixing of the electrons in the \(sp^2\) hybrid orbitals on carbon and the electrons in the \(1s\) atomic orbitals of the four hydrogen atoms (Figure 10.5.1 ; left) resulting in the \(\sigma\)-bonding framework. The \(\pi\)-bonding framework results from the unhybridized \(2p_z\) orbitals (Figure 10.5.2 ; right). The independence of these two frameworks is demonstrated in the resulting molecular orbital diagram in Figure 10.5.3 ; Hückel theory is concerned only with describing the molecular orbitals and energies of the \(\pi\) bonding framework.

Figure 10.5.3 : Molecular orbitals demonstrating the sigma-pi separability of the \(\pi\)-bonding framework (blue) and the \(\sigma\)-bonding frameworks (red) of ethylene. (CC BY-NC; Ümit Kaya via LibreTexts)

Hückel treatment is concerned only with describing the molecular orbitals and energies of the \(\pi\) bonding framework.

Since Hückel theory is a special consideration of molecular orbital theory, the molecular orbitals \(| \psi_i \rangle\) can be described as a linear combination of the \(2p_z\) atomic orbitals \(\phi\) at carbon with their corresponding \(\{c_i\}\) coefficients:

\[ | \psi_i \rangle =c_1 | \phi_{1} \rangle +c_2 | \phi_2 \rangle \label{LCAO} \]

This equation is substituted in the Schrödinger equation:

\[ \hat{H} | \psi_i \rangle =E_i | \psi_i \rangle \nonumber \]

with \(\hat{H}\) the Hamiltonian and \(E_i\) the energy corresponding to the molecular orbital ﻿to give:

\[ \hat{H} c_{1} | \phi _{1} \rangle +\hat{H} c_{2} | \phi _{2} \rangle =E c_{1} | \phi _{1} \rangle +E c_{2} | \phi _{2} \rangle \label{SEq} \]

If Equation \(\ref{SEq}\) is multiplied by \(\langle \phi _{1}| \) (and integrated), then

\[c_1(H_{11} - ES_{11}) + c_2(H_{12} - ES_{12}) = 0 \label{Eq1} \]

where \( H_{ij}\) are the Hamiltonian matrix elements (see note below)

\[ H_{ij} = \langle \phi_i | \hat{H} | \phi_j \rangle = \int \phi _{i}H\phi _{j}\mathrm {d} v\nonumber \]

and \( S_{ij} \) are the overlap integrals.

\[ S_{ij}= \langle \phi_i | \phi_j \rangle = \int \phi _{i}\phi _{j}\mathrm {d} v\nonumber \]

If Equation \(\ref{SEq}\) is multiplied by \( \langle \phi _{2} | \) (and integrated), then

\[c_1(H_{21} - ES_{21}) + c_2(H_{22} - ES_{22}) = 0 \label{Eq2} \]

Both Equations \(\ref{Eq1}\) and \(\ref{Eq2}\) can better represented in matrix notation,

\[ {\begin{bmatrix}c_{1}(H_{11}-ES_{11})+c_{2}(H_{12}-ES_{12})\\c_{1}(H_{21}-ES_{21})+c_{2}(H_{22}-ES_{22})\\\end{bmatrix}}=0\nonumber \]

or more simply as a product of matrices.

\[\begin{bmatrix} H_{11} - ES_{11} & H_{12} - ES_{12} \\ H_{21} - ES_{21} & H_{22} - ES_{22} \\ \end{bmatrix} \times \begin{bmatrix} c_1 \\ c_2 \\ \end{bmatrix}= 0 \label{master} \]

All diagonal Hamiltonian integrals \( H_{ii}\) are called Coulomb integrals and those of type \(H_{ij}\) are called resonance integrals. Both integrals are negative and the resonance integrals determines the strength of the bonding interactions. The equations described by Equation \(\ref{master}\) are called the secular equations and will also have the trivial solution of

\[ c_1 = c_2 = 0 \nonumber \]

Within linear algebra, the secular equations in Equation \(\ref{master}\) will also have a non-trivial solution, if and only if, the secular determinant is zero

\[ \left| \begin{array} {cc} H_{11} - ES_{11} & H_{12} - ES_{12} \\ H_{21} - ES_{21} & H_{22} - ES_{22} \\ \end{array}\right| = 0 \label{SecDet} \]

or in shorthand notation

\[ \text{det}(H -ES) =0\nonumber \]

Everything in Equation \(\ref{SecDet}\) is a known number except \(E\). Since the secular determinant for ethylene is a \(2 \times 2\) matrix, finding \(E\), requires solving a quadratic equation (after expanding the determinant)

\[ ( H_{11} - ES_{11} ) ( H_{22} - ES_{22} ) - ( H_{21} - ES_{21} )( H_{12} - ES_{12} ) = 0\nonumber \]

There will be two values of \(E\) which satisfy this equation and they are the molecular orbital energies. For ethylene, one will be the bonding energy and the other the antibonding energy for the \(\pi\)-orbitals formed by the combination of the two carbon \(2p_z\) orbitals (Equation \(\ref{LCAO}\)). However, if more than two \(| \phi \rangle\) atomic orbitals were used, e.g., in a bigger molecule, then more energies would be estimated by solving the secular determinant.

Solving the secular determinant is simplified within Hückel method via the following four assumptions:

    
- All overlap integrals \(S_{ij}\) are set equal to zero. This is quite reasonable since the \(\pi-\) orbitals are directed perpendicular to the direction of their bonds (Figure 10.5.1 ). This assumption is often call neglect of differential overlap (NDO).
    
- All resonance integrals \(H_{ij}\) between non-neighboring atoms are set equal to zero.
    
- All resonance integrals \(H_{ij}\) between neighboring atoms are equal and set to \(\beta\).
    
- All coulomb integrals \(H_{ii}\) are set equal to \(\alpha\).

These assumptions are mathematically expressed as

\[ H_{11}=H_{22}=\alpha\nonumber \]

\[ H_{12}=H_{21}=\beta\nonumber \]

Assumptions 1 means that the overlap integral between the two atomic orbitals is 0

\[ S_{11}=S_{22}=1\nonumber \]

\[ S_{12}=S_{21}=0\nonumber \]

 

The Coulomb integrals

\[H_{ii}= \langle \phi _i|H| \phi _i \rangle \nonumber \nonumber \]

and resonance integrals.

\[H_{ij}= \langle \phi _i|H| \phi _j \rangle \,\,\, (i \neq i) \nonumber \nonumber \]

are often described within the matrix representation of the Hamiltonian (specifically within the \( | \phi \rangle\) basis):

\[ \hat{H} = \begin{bmatrix} H_{11} & H_{12} \\ H_{21} & H_{22} \end {bmatrix} \nonumber \nonumber \]

or within the Hückel assumptions

\[ \hat{H} = \begin{bmatrix} \alpha & \beta \\ \beta & \alpha \end {bmatrix} \nonumber \nonumber \]

The Hückel assumptions reduces Equation \(\ref{master}\) in two homogeneous equations:

\[\begin{bmatrix} \alpha - E & \beta \\ \beta & \alpha - E \\ \end{bmatrix} \times \begin{bmatrix} c_1 \\ c_2 \\ \end{bmatrix}= 0 \label{Eq12} \]

if Equation \(\ref{Eq12}\) is divided by \(\beta\):

\[\begin{bmatrix} \dfrac{\alpha - E}{\beta} & 1 \\ 1 & \dfrac{\alpha - E}{\beta} \\ \end{bmatrix} \times \begin{bmatrix} c_1 \\ c_2 \\ \end{bmatrix}= 0\nonumber \]

and then a new variable \(x\) is defined

\[ x = \dfrac {\alpha -E}{\beta} \label{new} \]

then Equation \(\ref{Eq12}\) simplifies to

\[\begin{bmatrix} x & 1 \\ 1 & x \\ \end{bmatrix} \times \begin{bmatrix} c_1 \\ c_2 \\ \end{bmatrix}= 0 \label{seceq} \]

The trivial solution gives both wavefunction coefficients equal to zero and the other (non-trivial) solution is determined by solving the secular determinant

\[ \begin{vmatrix}x&1\\1&x\\\end{vmatrix}=0\nonumber \]

which when expanded is \(x^{2}-1=0\) so \( x=\pm 1\).

Knowing that \(E=\alpha -x\beta \) from Equation \(\ref{new}\), the energy levels can be found to be

\[ E=\alpha -\pm 1\times \beta \nonumber \]

or

\[ E=\alpha \mp \beta \nonumber \]

Since \(\beta\) is negative, the two energies are ordered (Figure 10.5.4 )

    
- For \(\pi_1\): \(E_1 =\alpha + \beta\)
    
- For \(\pi_2\): \(E_2 =\alpha - \beta\)

Figure 10.5.4 : \(\pi\) energies of ethylene with occupation. (CC BY-NC; Ümit Kaya via LibreTexts)

To extract the coefficients attributed to these energies, the corresponding \(x\) values can be substituted back into the Secular Equations (Equation \(\ref{seceq}\)). For the lower energy state (\(x=-1\))

\[\begin{bmatrix} -1 & 1 \\ 1 & -1 \\ \end{bmatrix} \times \begin{bmatrix} c_1 \\ c_2 \\ \end{bmatrix}= 0 \nonumber \]

This gives \(c_1=c_2\) and the molecular orbitals attributed to this energy is then (based off of Equation \(\ref{LCAO}\)):

\[ |\psi_1 \rangle = N_1 (\phi_1 \rangle + | \phi_2 \rangle ) \label{HOMO} \]

where \(N_1\) is the normalization constant for this molecular orbital; this is the bonding molecular orbital.

For the higher energy molecular orbital (\(x=-1\)) and then

\[\begin{bmatrix} 1 & 1 \\ 1 & 1 \\ \end{bmatrix} \times \begin{bmatrix} c_1 \\ c_2 \\ \end{bmatrix}= 0 \nonumber \]

This gives \(c_1=-c_2\) and the molecular orbitals attributed to this energy is then (based off of Equation \(\ref{LCAO}\)):

\[ \psi_2 \rangle = N_2 (\phi_1 \rangle - | \phi_2 \rangle ) \label{LUMO} \]

where \(N_2\) is the normalization constant for this molecular orbital; this is the anti-bonding molecular orbital.

The normalization constants for both molecular orbitals can obtained via the standard normalization approach (i.e., \(\langle \psi_i | \psi_i \rangle =1\)) to obtain

\[N_1 = N_2 = \dfrac{1}{\sqrt{2}}\nonumber \]

These molecular orbitals form the \(\pi\)-bonding framework and since each carbon contributes one electron to this framework, only the lowest molecular orbital (\( | \psi_1 \rangle\)) is occupied (Figure 10.5.5 ) in the ground state. The corresponding electron configuration is then \( \pi_1^2\).

Figure 10.5.5 : Schemetic representation of the \(\pi\) molecular orbitals framework for ethylene . Notice that the antibonding molecular orbital has one more node than the bonding molecular orbital as expected since it is higher in energy. (CC BY-NC; Ümit Kaya via LibreTexts)

HOMO and LUMO are acronyms for highest occupied molecular orbital and lowest unoccupied molecular orbital, respectively and are often referred to as frontier orbitals. The energy difference between the HOMO and LUMO is termed the HOM﻿O–LUMO gap. 

Ψ =  1 2  ( ϕ 1  + ϕ 2  )   \psi ={\dfrac {1}{\sqrt {2}}}(\phi _{1}+\phi _{2})\,} The 3-D calculated \(\pi\) molecular orbitals are shown in Figure 10.5.6 .

Figure 10.5.6 : Calculated \(\pi\) molecular orbitals for ethylene . (left) the bonding orbital (|\psi_1 \rangle\) and (right) the antibonding \( (|\psi_2 \rangle\) orbital.

 

Hückel theory was developed in the 1930's when computers were unavailable and a simple mathematical approaches were very important for understanding experiment. Although the assumptions in Hückel theory are drastic they enabled the early calculations of molecular orbitals to be performed with mechanical calculators or by hand. Hückel Theory can be extended to address other types of atoms in conjugated molecules (e.g., nitrogen and oxygen). Moreover, it can be extended to also treat \(\sigma\) orbitals and this "Extended Hückel Theory" is still used today. Despite the utility of Hückel Theory, it is highly qualitative and we should remember the limitations of Hückel Theory:

    
- Hückel Theory is very approximate
    
- Hückel Theory cannot calculate energies accurately (electron-electron repulsion is not calculated)
    
- Hückel Theory typically overestimates predicted dipole moments

Hückel Theory is best used to provide simplified models for understanding chemistry and for a detailed understanding modern ab initio molecular methods discussed in Chapter 11 are needed. ﻿


## 10.6: Butadiene is Stabilized by a Delocalization Energy
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.06%3A_Butadiene_is_Stabilized_by_a_Delocalization_Energy

- Apply Hückel theory to an extended \(\pi\)-bonding network
    
- Identify the origin of delocalization energy from Hückel theory and relate it to resonances structures in valence bond theory

1,3-Butadiene is a simple conjugated diene with the formula \(\ce{C_4H_6}\) and can be viewed structurally as two vinyl groups (\(\ce{CH_2=CH_2}\)) joined together with a single bond. Butadiene can occupy either a cis or trans conformers and at room temperature, 96% of butadiene exists as the trans conformer, which is 2.3 kcal/mole more stable than the cis structure.

trans-1,3-Butadiene

For the simple application of applying Hückel theory for understanding the electronic structure of butadiene, we will ignore the energetic differences between the two conformers. As discussed previously, the molecular orbitals are linear combination of the four \(|p \rangle\) atomic orbitals on the carbon atoms that are not participating in the \(\sigma\) bonding network:

\[|\psi_i \rangle = \sum_j^4 c_{ij} |p_{i} \rangle \nonumber \]

or explicitly

\[|\psi_i \rangle =c_{i1} |p_1 \rangle+ c_ {i2} | p_2 \rangle + c_ {i3} | p_3 \rangle + c_ {i4} | p_4 \rangle \label{general} \]

for the ith molecular orbital \(|\psi_i \rangle \). The secular equations that need to be solved are

\[\begin{bmatrix} H_{11} - ES_{11} & H_{12} - ES_{12} & H_{13} - ES_{13} & H_{14} - ES_{14} \\ H_{12} - ES_{12} & H_{22} - ES_{22} & H_{23} - ES_{23} & H_{24} - ES_{24} \\ H_{13} - ES_{13} & H_{23} - ES_{23} & H_{33} - ES_{33} & H_{34} - ES_{34} \\ H_{14} - ES_{14} & H_{24} - ES_{24} & H_{34} - ES_{34} & H_{44} - ES_{44} \\ \end{bmatrix} \times\begin{bmatrix} c_1 \\ c_2 \\ c_3 \\ c_4 \\ \end{bmatrix}= 0 \label{complete} \]

If the standard Hückel theory approximations were used

\[ H_{ii}- ES_{ii} = \alpha\nonumber \]

and

\[ H_{ij}- ES_{ij} = \beta\nonumber \]

when \(i=j\pm 1\), otherwise

\[ H_{ij}- ES_{ij} = 0\nonumber \]

then the secular equations for butadiene in Equation \(\ref{complete}\) become

\[\begin{bmatrix} \alpha - E & \beta & 0 & 0 \\ \beta & \alpha - E & \beta & 0 \\ 0 & \beta & \alpha - E & \beta \\ 0 & 0 & \beta & \alpha - E \\ \end{bmatrix} \times\begin{bmatrix} c_1 \\ c_2 \\ c_3 \\ c_4 \\ \end{bmatrix}= 0 \label{Huckel1} \]

Solving Equation \(\ref{Huckel1}\) for \(\{c_i\}\) coefficients and energy secular equation requires extracting the roots of the secular determinant:

\[\left|\begin{array}{cccc}\alpha-E&\beta&0&0\\\beta&\alpha-E&\beta&0\\0&\beta&\alpha-E&\beta\\0&0&\beta&\alpha-E\end{array}\right|=0\label{24} \]

If both sides of Equation \(\ref{24}\) were divided by \(\beta^{4}\) and a new variable \(x\) is defined

\[x=\dfrac{\alpha-E}{\beta}\label{25} \]

then Equation \(\ref{24}\) simplifies further to

\[\left|\begin{array}{cccc}x&1&0&0\\1&x&1&0\\0&1&x&1\\0&0&1&x\end{array}\right|=0\label{26} \]

This is essentially the connection matrix for the butadiene molecule. Each pair of connected atoms is represented by 1, each non-connected pair by 0 and each diagonal element by \(x\). Expansion of the determinant in Equation \(\ref{26}\) gives the 4th order polynomial equation

\[x^{4}-3x^{2}+1=0 \label{27} \]

While solving 4th order equations typically require numerical estimation, Equation \(\ref{27}\) can be further simplified by recognizing that it is a quadratic equation in terms of \(x^{2}\). Therefore, the roots are

\[x^{2}= \dfrac{3\pm\sqrt{5}}{2} \nonumber \]

or \(x=\pm\; 0.618\) and \(x= \pm\; 1.618\). Since \(\alpha\) and \(\beta\) are negative, these molecular orbital energies can ordered in terms of energy (from lowest to highest):

\[E_1=\alpha+1.618\beta \label{E1} \]

\[E_2=\alpha+0.618\beta \label{E2} \]

\[E_3=\alpha-0.618\beta \label{E3} \]

\[E_4=\alpha-1.618\beta \label{E4} \]

This sequence of energies is displayed in the energy diagram of Figure 10.6.1 .

Figure 10.6.1 : The \(\pi\) molecular orbital energies from Hückel theory for butadiene with ground-state configuration. Structures calculated and images produced using HF/6-31G* (Public Domain; Ben Mills).

Each p atomic orbital of carbon contributes a single electron to the \(\pi\) manifold, so the ground-state occupation of the resulting four \(\pi\) electrons have a \(\pi_1^{2}\pi_2^{2}\) configuration (Figure 10.6.1 ). The the total \(\pi\)-electron energy is then determined by adding up the energies in Equations \(\ref{E1}\)-\(\ref{E4}\) and scaling by their occupations to get

\[\begin{align} E_{\pi} (\text{butadiene}) &= 2 \times E_1 + 2 \times E_2 + 0 \times E_3 + 0 \times E_4 \nonumber \\[4pt] &=2(\alpha+1.618\beta)+2(\alpha+0.618\beta) \nonumber \\[4pt] &=4\alpha + 4.472\beta \label{29} \end{align} \]

If the bonding of butadiene were described only as two localized double bond as in its dominant valence-bond structure (Figure 10.6.1 ), then its \(\pi\)-electron energy would be given by twice the \(E_{\pi}\) predicted for the ethlyene molecule:

\[\begin{align} E_{\pi} (\text{butadiene}) &= 2 \times E_{\pi} (\text{ethylene}) \nonumber \\[4pt] &=2 \times 2(\alpha+\beta) \nonumber \\[4pt] &= 4\alpha + 4\beta \label{ 30}\end{align} \]

Comparing Equation \(\ref{29}\) with Equation \(\ref{29}\), the total \(\pi\) energy of butadiene lies lower than the total \(\pi\) energy of two double bonds by \(0.48\beta\) (the \(\sigma\) bond does not contribute). This difference is known as the delocalization energy; a typical estimate of \(\beta\) is around -75 kJ/mol, which results in a delocalization energy for butadiene of -35 kJ/mol.

The delocalization energy is the extra stabilization resulting from the electrons extending over the whole molecule.

 

Delocalization energy is intrinsic to molecular orbital theory, since it results from breaking the two-center bond concept with the molecular orbitals that spread over more that just one pair of atoms. However, within the two-center theory of valence bond theory, the delocalization energy results from a stabilization energy attributed to resonance. Several conventional valence bond resonance structures that can be written for 1,3-butadiene, four of which are shown in Figure 10.6.2 . However, while structure \(2a\) dominates, the other resonance structures also contribute to describing the total molecule and hence predict a corresponding stabilization energy akin to the delocalization energy in molecular orbital theory.

Figure 10.6.2 : Several resonance structures that can be written for 1,3-butadiene. The resonance structure in the upper left dominates, but does not exclusively describe the system since a delocalization energy is experimentally observed compared to two ethylene molecules. (CC BY-NC; Ümit Kaya via LibreTexts)

In general, the true description of the bonding within the valence bond theory is a superposition of resonance structures with amplitudes that are determined via a variational optimization to find the lowest possible energy for the valence bond wavefunctions.

The solving the secular equations (Equation \ref{complete}) gives the \(\{c_{ij}\}\) coefficients for the molecular orbitals in Equation \(\ref{general}\) (not demonstrated):

\[|\psi_1 \rangle =0.37 |p_1 \rangle + 0.60 | p_2 \rangle + 0.60 | p_3 \rangle + 0.37 | p_4 \rangle \label{MO1} \]

\[|\psi_3 \rangle =0.60 |p_1 \rangle + 0.37 | p_2 \rangle -0.37 | p_3 \rangle - 0.60 | p_4 \rangle \label{MO2} \]

\[|\psi_3 \rangle =0.60 |p_1 \rangle - 0.37 | p_2 \rangle -0.37 | p_3 \rangle + 0.60 | p_4 \rangle \label{MO3} \]

\[|\psi_4 \rangle =0.37 |p_1 \rangle - 0.60 | p_2 \rangle + 0.60 | p_3 \rangle - 0.37 | p_4 \rangle \label{MO4} \]

These are depicted in Figure 10.6.3 .

Figure 10.6.3 : Energy level diagram and decomposition of the \(\pi\) molecular orbitals of butadiene. This is view three-dimensionally in Figure 10.6.1 . (CC BY-NC; Ümit Kaya via LibreTexts)

Note the correlation of the energy of the \(\pi\) molecular orbitals of butadiene to the number of nodes in the wavefunction; this is the general trend observed in previous systems like the particle in the box and atomic orbitals. The four 3-D calculated molecular orbitals are contrasted in Figure 10.6.1 .

 

What would Hückel theory predict for the energy levels and \(\pi\) molecular orbitals of cis-butadiene? Do you believe this approach adequately describes the energy levels of the cis-trans isomerization reaction of butadiene?


## 10.7: Benzene and Aromaticity
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.07%3A_Benzene_and_Aromaticity

- Apply Hü​ckel theory to describing the pi bonding in cyclical conjugated system
    
- Identify the origin of aromaticity within Hü​ckel theory to describe extra stabilization in certain cyclical conjugated systems

The previous sections addressed the \(\pi\) orbitals of linear conjugated system. Here we address conjugated systems of cyclic conjugated hydrocarbons with the general formula of \(\ce{C_nH_n}\) where \(n\) is the number of carbon atoms in the ring. The molecule from this important class of organic molecule that you are most familiar with is benzene (\(\ce{C_6H_6}\)) with \(n=6\), although many other molecules exist like cyclobutadiene (\(\ce{C_4H_4}\)) with \(n=4\) (Figure 10.7.1 ).

Figure 10.7.1 : Space-filling model of benzene (left) and cyclobutadiene (right). Carbon atoms are indicated in black, while hydrogen atoms are indicated in white. (Public domain; Benjah-bmm27﻿ and ﻿ Edgar181, respectively).

 

The structure of benzene is an interesting historical topic. In 1865, the German chemist Friedrich August Kekulé published a paper suggesting that the structure of benzene contained a ring of six carbon atoms with alternating single and double bonds. Within this argument, two resonance structures can be formulated.

Figure 10.7.2 : Resonance structures of benzene.

However, X-ray diffraction shows that all six carbon-carbon bonds in benzene are of the same length, at 140 pm. The C–C bond lengths are greater than a double bond (135 pm), but shorter than a typical single bond (147 pm). This means that neither of the structures in Figure 10.7.2 are correct and the true 'structure' of benzene is a mixture of the two. As discussed previously, that such a valence bond perspective results in a delocalization energy within a molecular orbital approach.

Aromatic systems provide the most significant applications of Hü​ckel theory. For benzene, we find the secular determinant

\[\left|\begin{array}{cccccc}x&1&0&0&0&1\\1&x&1&0&0&0\\0&1&x&1&0&0\\0&0&1&x&1&0\\0&0&0&1&x&1\\1&0&0&0&1&x\end{array}\right|=0\label{31} \]

with the six roots \(x=\pm2,\pm1,\pm1\). This corresponds to the following energies (ordered from most stable to least since \(\beta < 0\)):

    
- \(E_1 = α + 2β\)
    
- \(E_2 = α + β\)
    
- \(E_3 = α + β\)
    
- \(E_4 = α − β\)
    
- \(E_5 = α − β\)
    
- \(E_6 = α − 2β\)

The two pairs of \(E=\alpha\pm\beta\) energy levels are two-fold degenerate (Figure 10.7.3 ).

Figure 10.7.3 : The \(\pi\) molecular orbitals for benzene. The dashed lines represent the energy of an isolated p orbitals and all orbitals below this line are bonding. All orbitals above it are antibonding. (CC BY-NC-SA 4.0; Nick Greeves via ChemTube3D)

The resulting wavefunctions are below (expanded in terms of carbon \(| 2p\rangle\) atomic orbitals).

\[ \begin{align*} | \psi_1 \rangle &= \dfrac{1}{\sqrt{6}} \left[ | 2p_{z1} \rangle+ | 2p_{z2} \rangle + | 2p_{z3} \rangle + | 2p_{z4} \rangle + | 2p_{z5} \rangle + | 2p_{z6} \rangle \right] \\ | \psi_2 \rangle &= \dfrac{1}{\sqrt{4}} \left[ | 2p_{z2} \rangle + | 2p_{z3} \rangle - | 2p_{z4} \rangle - | 2p_{z5} \rangle \right] \\ | \psi_3 \rangle &= \dfrac{1}{\sqrt{3}} \left[ | 2p_{z1} \rangle + \dfrac{1}{2}| 2p_{z2} \rangle - \dfrac{1}{2} | 2p_{z3} \rangle - | 2p_{z4} \rangle - \dfrac{1}{2} | 2p_{z5} \rangle + \dfrac{1}{2} | 2p_{z6} \rangle \right] \\ | \psi_4 \rangle &= \dfrac{1}{\sqrt{4}} \left[ | 2p_{z2} \rangle - | 2p_{z3} \rangle + | 2p_{z4} \rangle - | 2p_{z5} \rangle \right] \\ | \psi_5 \rangle &= \dfrac{1}{\sqrt{3}} \left[ | 2p_{z1} \rangle - \dfrac{1}{2}| 2p_{z2} \rangle - \dfrac{1}{2} | 2p_{z3} \rangle + | 2p_{z4} \rangle - \dfrac{1}{2} | 2p_{z5} \rangle - \dfrac{1}{2} | 2p_{z6} \rangle \right] \\ | \psi_6 \rangle &= \dfrac{1}{\sqrt{6}} \left[ | 2p_{z1} \rangle- | 2p_{z2} \rangle + | 2p_{z3} \rangle - | 2p_{z4} \rangle + | 2p_{z5} \rangle - | 2p_{z6} \rangle \right] \end{align*}  \]

Each of the carbons in benzene contributes one electron to the \(\pi\)-bonding framework (Figure 10.7.3 ). This means that all bonding molecular orbitals are fully occupied and benzene then has an electron configuration of \(\pi_1^2 \pi_2^2 \pi_3^2 \). With the three lowest molecular orbitals occupied, the total \(\pi\)-bonding energy is

\[\begin{align}  E_{tot} (\text{benzene}) &=2(\alpha+2\beta)+4(\alpha+\beta) \nonumber \\[4pt] &=6\alpha + 8\beta \label{32} \end{align} \]

Since the energy of a localized double bond is \( 2(\alpha+\beta)\), as determined from the analysis of ethylene, the delocalization energy of benzene is

\[\begin{align*} \Delta E &= E_{tot} (\text{benzene}) - 3 E_{tot} (\text{ethylene}) \\[4pt] &= (6\alpha+8\beta ) - 3 \times 2 (\alpha+\beta) \\[4pt] &= 2\beta \end{align*} \]

The experimental thermochemical value is -152 kJ mol-1.

## Aromaticity

In general,  cyclic polyenes are only closed shell (i.e., each electron paired up) and extra stable for with \((4n+2)\pi\) electrons (n=0,1,2…). These special molecules have the highest delocalization energies and are said to be “aromatic”. For benzene this is \( 2\beta\) (Equation \(\ref{32}\)), which is the energy by which the delocalized \(\pi\) electrons in benzene are more stable than those in three isolated double bonds.

 

A stable, closed-shell conjugated cyclic structure is obtained for molecules with \((4n+2)\pi\) electrons with n=2, 6, 10, .... electrons.

Evidence for the enhanced thermodynamic stability of benzene was obtained from measurements of the heat released when double bonds in a six-carbon ring are hydrogenated (hydrogen is added catalytically) to give cyclohexane as a common product.

\[\ce{C6H6 + 3H2 -> C6H12}\nonumber \]

In the following diagram cyclohexane represents a low-energy reference point. Addition of hydrogen to cyclohexene produces cyclohexane and releases heat amounting to 11.9 kJ mol-1. If we take this value to represent the energy cost of introducing one double bond into a six-carbon ring, we would expect a cyclohexadiene to release 23.9 kJ mol-1 on complete hydrogenation, and 1,3,5-cyclohexatriene to release 35.9 kJ mol-1. These heats of hydrogenation \(\Delta H_{hyd}\) reflect the relative thermodynamic stability of the compounds (Figure 10.7.4 ).

Figure 10.7.4 : Experimental evidence for aromatic stabilization energy in benzene from the heat of hydrogenation. Energies are in kcal/mol. (CC BY-NC-SA 4.0; William Resuch);

In practice, 1,3-cyclohexadiene is slightly more stable than expected, by about 8.1 kJ mol-1, presumably due to conjugation of the double bonds. Benzene, however, is an extraordinary 15 kJ mol-1 more stable than expected. This additional stability is a characteristic of all aromatic compounds.


## 10.S: Bonding in Polyatomic Molecules (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/10%3A_Bonding_in_Polyatomic_Molecules/10.S%3A_Bonding_in_Polyatomic_Molecules_(Summary)

In this part of the text, we have discussed now how the basics of quantum mechanics apply to molecular systems. In particular we’ve found that no one knows how to solve the Schrödinger equation analytically for any molecule, but have introduced several approximations that help us get a handle on how chemical bonding and molecular structure come about. We’ve discussed brute-force ab-initio methods of solving the Schrödinger equation, and discussed some of the tradeoffs inherent in calculations. Finally, we talked about a couple approximate methods, hybridization and Hückel theory, that can give us quick ideas about structure and energetics in special cases, at the expense of accuracy and (sometimes) fidelity to reality. Armed with all of these tools, we now have a conceptual understanding of the electronic structure of molecules and how chemical bonding works. We have not yet looked at the internal degrees of freedom for molecules, so we don’t know anything about molecular vibration or rotation in polyatomic molecules. We will study those later as we learn more about spectroscopy, because those topics are intimately linked. But first, we will take a look at the connection between symmetry and quantum mechanics, which will in turn lead naturally to spectroscopy.
