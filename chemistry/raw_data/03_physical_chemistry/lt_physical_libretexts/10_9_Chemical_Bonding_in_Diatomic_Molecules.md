# 9: Chemical Bonding in Diatomic Molecules
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules


## 9.1: The Born-Oppenheimer Approximation Simplifies the Schrödinger Equation for Molecules
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.01%3A_The_Born-Oppenheimer_Approximation_Simplifies_the_Schrodinger_Equation_for_Molecules

- Understand the need to introduce an approximation like the Born-Oppenheimer approximation to solve multi-electron systems
    
- Understand the basis of parameterization involved in using the Born-Oppenheimer approximation

 

Using quantum mechanics to predict the chemical bonding patterns, optimal geometries, and physical and chemical properties of molecules is a large and active field of research known as molecular quantum mechanics or more commonly as quantum chemistry. The density functional theory referred to in the previous lecture, for which the chemistry Nobel prize was given in 1998, has had a tremendous impact in quantum chemistry, with some of the papers in this subject having acquired some 10,000 citations each since their publication. In fact, the 1998 chemistry Nobel prize was shared between Walter Kohn, one of the inventors of density functional theory and John Pople, the developer of a commonly used quantum chemistry software package.

Quantum chemistry calculations allow the geometries of molecules to be computed as well as a wide range of properties. Quantum chemistry can also be used in a novel way, in which the electrons are treated using quantum mechanics but the nuclei are treated as classical particles. We use quantum mechanics to calculate the internuclear forces but then use these forces in Newton's Second Law to study the motion of the nuclei during chemical reactions. This gives us a microscopic window into the specific motions, the complex dance, executed by the nuclei during a simple or complex chemical process.

The methods of quantum chemistry have become very sophisticated, and there are various software packages that can be downloaded for carrying out the calculations of quantum chemistry. It should be noted that these packages use a series of approximations to solve the Schrödinger equation because for all but the simplest of molecules, exact solutions are not available. We will discuss some of these methods, but first we need to introduce some of the underlying theory.

## The Born-Oppenheimer Approximation

The Born-Oppenheimer approximation is one of the basic concepts underlying the description of the quantum states of molecules. This approximation makes it possible to separate the motion of the nuclei and the motion of the electrons. This is not a new idea for us. We already made use of this approximation in the particle-in-a-box model when we explained the electronic absorption spectra of cyanine dyes without considering the motion of the nuclei. Then we discussed the translational, rotational and vibrational motion of the nuclei without including the motion of the electrons. In this chapter we will examine more closely the significance and consequences of this important approximation. Note, in this discussion nuclear refers to the atomic nuclei as parts of molecules not to the internal structure of the nucleus.

The Born-Oppenheimer approximation neglects the motion of the atomic nuclei when describing the electrons in a molecule. The physical basis for the Born-Oppenheimer approximation is the fact that the mass of an atomic nucleus in a molecule is much larger than the mass of an electron (more than 1000 times). Because of this difference, the nuclei move much more slowly than the electrons. In addition, due to their opposite charges, there is a mutual attractive force of \(Ze^2/r^2\) acting on an atomic nucleus and an electron. This force causes both particles to be accelerated. Since the magnitude of the acceleration is inversely proportional to the mass, a = F/m, the acceleration of the electrons is large and the acceleration of the atomic nuclei is small; the difference is a factor of more than 2000. Consequently, the electrons are moving and responding to forces very quickly, and the nuclei are not. You can imagine running a 100-yard dash against someone whose acceleration is a 2000 times greater than yours. That person could literally run circles around you.

 

If two particles interact in some way, and one is much heavier than the other, the light particle will move essentially as a "slave'' of the heavy particle. That is, it will simply follow the heavy particle wherever it goes, and, it will move rapidly in response to the heavy particle motion. As an illustration of this phenomenon, consider the simple mechanical system pictured below:

(CC BY-SA 3.0 Unported; Jim.belk via Wikipedia).

Considering this as a classical system, we expect that the motion will be dominated by the large heavy particle (\(m_1\)), which is attached to a fixed wall by a spring. The small, light particle (\(m_2\), which is attached to the heavy particle by a spring will simply follow the heavy particle and execute rapid oscillations around it.

So a good approximation is to describe the electronic states of a molecule by thinking that the nuclei are not moving, i.e. that they are stationary. The nuclei, however, can be stationary at different positions so the electronic wavefunction can depend on the positions of the nuclei even though their motion is neglected.

Now we look at the mathematics to see what is done in solving the Schrödinger equation after making the Born-Oppenheimer approximation. For a diatomic molecule as an example, the Hamiltonian operator is grouped into three terms

\[\hat {H} (r, R) = \hat {T}_{nuc} (R) + \dfrac {e^2}{4\pi \epsilon _0} \dfrac {Z_A Z_B}{R} + \hat {H} _{elec} (r,R) \label {9.1.1}        \]

where

\[\hat{T}_{nuc} (R) = -\dfrac {\hbar^2}{2m_A} \nabla ^2_A - \dfrac {\hbar ^2}{2m_B} \nabla ^2_B \label {9.1.2}        \]

and

\[\hat {H} _{elec} (\vec{r}, \vec{R}) = \dfrac {- \hbar ^2}{2m} \sum \limits _i \nabla ^2_i + \dfrac {e^2}{4 \pi \epsilon _0} \left ( -\sum \limits _i \dfrac {Z_A}{r_{Ai}} - \sum \limits _i \dfrac {Z_B}{r_{Bi}} + \dfrac {1}{2} \sum \limits _i \sum \limits _{j \ne i} \dfrac {1}{r_{ij}}\right ) \label{9.1.3}        \]

In Equation \ref{9.1.1}, the first term represents the kinetic energy of the nuclei, the second term represents the Coulomb repulsion of the two nuclei, and the third term represents the contribution to the energy from the electrons, which consists of their kinetic energy, mutual repulsion for each other, and attraction for the nuclei. \(\vec{r}\) and \(\vec{R}\) are vectors specifying the positions of all the electrons and all the nuclei, respectively.

 

Define all the symbols in Equations \ref{9.1.1} through \ref{9.1.3}.

    Answer
    
    
\begin{align*}

    \hat{H}(r,R) &= \underbrace{\hat{T}_{nuc}(R)}_\text{Kinetic Energy Term for nuclei} + \underbrace{\frac{e^2}{4\pi\epsilon_o}\frac{Z_AZ_B}{R}}_\text{Repulsion Term for nuclei} + \underbrace{\hat{H}_{elec}(r,R)}_\text{Hamiltonian for electrons}\\

    \hat{T}_{nuc}(R) &= \underbrace{\frac{\hslash^2}{2m_A}\nabla^2_A}_\text{Kinetic Energy Term for nuclei A} - \underbrace{\frac{\hslash^2}{2m_b}\nabla^2_B}_\text{Kinetic Energy Term for nuclei B}\\

    \hat{H}_{elec}(\vec{r},\vec{R}) &= \underbrace{\frac{-\hslash^2}{2m}\sum_{i}\nabla_i^2}_\text{Kinetic Energy Term for electrons} + \frac{e^2}{4\pi\epsilon_o}\left(-\underbrace{\sum_{i}\frac{Z_A}{r_{Ai}}}_\text{Attraction Term between nuclei A and electron i} - \underbrace{\sum_{i}\frac{Z_B}{R_{Bi}}}_\text{Attraction Term between nuclei B and electron i} + \underbrace{\frac{1}{2}\sum_{i}\sum_{j \neq i}\frac{1}{r_{ij}}}_\text{Repulsion Term between electrons}\right)

    \end{align*}

    
where, \(Z_x \)is the charge of particle x, \(m_x\) is the mass of particle x and \(r_{xz}\) is the distance between particle x and z.
    

 

Explain why the factor of 1/2 appears in the last term in Equation \ref{9.1.3}.

    Answer
    
    
The 1/2 term is there to make sure we do not double count the potential energies via the two summations. Otherwise, we would independently add the potential energy of electron 1 with electron 2 and the potential energy of electron 2 with electron 1. These are the same and hence one has to be removed.
    

The Born-Oppenheimer approximation says that the nuclear kinetic energy terms in the complete Hamiltonian, Equation \ref{9.1.1}, can be neglected in solving for the electronic wavefunctions and energies. Consequently, the electronic wavefunction \(\varphi _e (r,R)\) is found as a solution to the electronic Schrödinger equation

\[\hat {H} _{elec} (r, R) \varphi _e (r, R) = E_e (R) \varphi _e (r, R) \label {9.1.4}        \]

Even though the nuclear kinetic energy terms are neglected, the Born-Oppenheimer approximation still takes into account the variation in the positions of the nuclei in determining the electronic energy and the resulting electronic wavefunction depends upon the nuclear positions, \(R\). As a result of the Born-Oppenheimer approximation, the molecular wavefunction can be written as a product

\[\psi _{ne} (r, R) = X_{ne} (R) \varphi _e (r, R) \label {9.1.5}        \]

This product wavefunction is called the Born-Oppenheimer wavefunction. The function \(X_{ne} (R)\) is the vibrational wavefunction, which is a function of the nuclear coordinates \(R\) and depends upon both the vibrational and electronic quantum numbers or states, n and e, respectively. The electronic function, \(\varphi _e (r, R) \), is a function of both the nuclear and electronic coordinates, but only depends upon the electronic quantum number or electronic state, e. Translational and rotational motion is not included here. The translational and rotational wavefunctions simply multiply the vibrational and electronic functions in Equation \ref{9.1.5} to give the complete molecular wavefunction when the translational and rotational motions are not coupled to the vibrational and electronic motion.

In the Crude Born-Oppenheimer Approximation, \(R\) is set equal to \(R_o\), the equilibrium separation of the nuclei, and the electronic wavefunctions are taken to be the same for all positions of the nuclei (i.e., the nuclei never move). The electronic energy, \(E_e (R)\), in Equation \ref{9.1.4} combines with the repulsive Coulomb energy of the two nuclei, to form the potential energy function that controls the nuclear motion as shown in Figure 9.1.1
.

\[ V_e (R) = E_e (R) + \dfrac {e^2}{4\pi \epsilon _0} \dfrac {Z_A Z_B}{R} \label {9.1.6}        \]

Consequently the Schrödinger equation for the vibrational motion is

\[( \hat {T} _{nuc} (R) + V (R) ) X_{ne} (R) = E_{ne} X_{ne} (R) \label {9.1.7}        \]

## Potential Energy Curves and Surfaces

Previously, the potential energy was approximated as a harmonic potential or Morse potential depending on the displacement, \(R\), of the nuclei from their equilibrium positions.

Figure 9.1.1
: The potential energy function for a diatomic molecule.

In practice the electronic Schrödinger equation is solved using approximations at particular values of \(R\) to obtain the wavefunctions \(\varphi _e (r,R)\) and potential energies \(V_e (R)\). The potential energies can be graphed as illustrated in Figure 9.1.1
.

The graph in Figure 9.1.1
 is the energy of a diatomic molecule as a function of internuclear separation, which serves as the potential energy function for the nuclei. When R is very large there are two atoms that are weakly interacting. As \(R\) becomes smaller, the interaction becomes stronger, the energy becomes a large negative value, and we say a bond is formed between the atoms. At very small values of \(R\), the internuclear repulsion is very large so the energy is large and positive. This energy function controls the motion of the nuclei. Previously, we approximated this function by a harmonic potential to obtain the description of vibrational motion in terms of the harmonic oscillator model. Other approximate functional forms could be used as well, e.g. the Morse potential. The equilibrium position of the nuclei is where this function is a minimum, i.e. at \(R = R_0\). If we obtain the wavefunction at \(R = R_0\) and use this function for all values of \(R\), we have employed the Crude Born-Oppenheimer approximation.

 

Relate Equation \ref{9.1.7} to the one previously used in our description of molecular vibrations in terms of the harmonic oscillator model.

While the potential energy function, \(V_e (R)\), for a diatomic molecule is a 1-D curve (Figure 9.1.1
), molecules with more than two atoms will have multi-dimensional potential energy surfaces with 3N-6 (or 3N-5 for linear molecule) dimensions for the number of internal degrees of freedom.

Figure 9.1.2
: The potential energy surface for a water molecule: Shows the energy minimum corresponding to optimized molecular structure for water- O-H bond length of 0.0958 nm and H-O-H bond angle of 104.5°. from Wikipeda (AimNature)

The potential energy surface concept can be used to theoretically explore properties of structures composed of atoms, for example, finding the minimum energy shape of a molecule or computing the rates of a chemical reaction. Qualitatively the reaction coordinate diagrams (one-dimensional slices through the potential energy surfaces) have numerous applications. Chemists use reaction coordinate diagrams as both an analytical and pedagogical aid for rationalizing and illustrating kinetic and thermodynamic events. The purpose of energy profiles and surfaces is to provide a qualitative representation of how potential energy varies with molecular motion for a given reaction or process.

 

Explain the difference between the Born-Oppenheimer approximation and the Crude Born-Oppenheimer approximation.

## Summary

In this section we started with the Schrödinger equation for a diatomic molecule and separated it into two equations, an electronic Schrödinger equation and a nuclear Schrödinger equation. In order to make the separation, we had to make an approximation. We had to neglect the effect of the nuclear kinetic energy on the electrons. The fact that this assumption works can be traced to the fact that the nuclear masses are much larger than the electron mass. We then used the solution of the electronic Schrödinger equation to provide the potential energy function for the nuclear motion. The solution to the nuclear Schrödinger equation provides the vibrational wavefunctions and energies.

## Contributors and Attributions

David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski ("Quantum States of Atoms and Molecules")


## 9.2: The H₂⁺ Prototypical Species
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.02%3A_The_H_Prototypical_Species

Molecular orbital theory is a conceptual extension of the orbital model, which was so successfully applied to atomic structure. As was once playfully remarked, "a molecule is nothing more than an atom with more nuclei." This may be overly simplistic, but we do attempt, as far as possible, to exploit analogies with atomic structure. Our understanding of atomic orbitals began with the exact solutions of a prototype problem – the hydrogen atom. We will begin our study of homonuclear diatomic molecules beginning with another exactly solvable prototype, the hydrogen molecule-ion \(\ce{H2^{+}}\).

## The Hydrogen Molecular Ion

The simplest conceivable molecule would be made of two protons and one electron, namely \(\ce{H2^{+}}\). This species actually has a transient existence in electrical discharges through hydrogen gas and has been detected by mass spectrometry and it also has been detected in outer space. The Schrödinger equation for \(\ce{H2^{+}}\) can be solved exactly within the Born-Oppenheimer approximation (i.e., fixed nuclei). This ion consists of two protons held together by the electrostatic force of a single electron. Clearly the two protons, two positive charges, repeal each other. The protons must be held together by an attractive Coulomb force that opposes the repulsive Coulomb force. A negative charge density between the two protons would produce the required counter-acting Coulomb force needed to pull the protons together. So intuitively, to create a chemical bond between two protons or two positively charged nuclei, a high density of negative charge between them is needed. We expect the molecular orbitals that we find to reflect this intuitive notion.

Figure 9.2.1
: Hydrogen molecular ion \(\ce{H2^{+}}\) with fixed nuclei \(A\) and \(B\), internuclear distance \(R\). (CC BY-NC; Ümit Kaya via LibreTexts)

The electronic Hamiltonian for \(\ce{H2^{+}}\) is

\[\hat {H}_{elec} (r, R) = -\dfrac {\hbar ^2}{2m} \nabla ^2 - \dfrac {e^2}{4 \pi \epsilon _0 r_A} - \dfrac {e^2}{4 \pi \epsilon _0 r_B} + \dfrac {e^2}{4 \pi \epsilon _0 R} \label{9.2.1}        \]

where \(r_A\) and \(r_B\) are the distances electron from the \(A\) and \(B\) hydrogen nuclei, respectively and \(R\) is the distance between the two protons.

Although the Schrödinger equation for \(\ce{H2^{+}}\) can be solved exactly (albeit within the Born-Oppenheimer approximation where the nuclei are fixed) because there is only one electron, we will develop approximate solutions in a manner applicable to other diatomic molecules that have more than one electron.

## Linear Combination of Atomic Orbitals

For the case where the protons in H2+ are infinitely far apart, we have a hydrogen atom and an isolated proton when the electron is near one proton or the other. The electronic wavefunction would just be \(1s_A(r)\) or \(1s_B(r)\) depending upon which proton, labeled \(A\) or \(B\), the electron is near. Here \(1s_A\) denotes a 1s hydrogen atomic orbital with proton A serving as the origin of the spherical polar coordinate system in which the position \(r\) of the electron is specified. Similarly \(1s_B\) has proton B as the origin. A useful approximation for the molecular orbital when the protons are close together therefore is a linear combination of the two atomic orbitals. The general method of using

\[\psi (r) = C_A 1s_A (r) + C_B1s_B (r) \label{9.2.2}        \]

i.e. of finding molecular orbitals as linear combinations of atomic orbitals is called the Linear Combination of Atomic Orbitals - Molecular Orbital (LCAO-MO) Method. In this case we have two basis functions in our basis set, the hydrogenic atomic orbitals \(1s_A\) and \(1s_B\).

 

The LCAO approximation is an example of the linear variational method discussed previously with the true molecular orbital wavefunction approximated as an expansion of a basis set of atomic orbitals on each atom of the molecule with variable coefficients that can be optimized (e.g., via the secular equations). As discussed previously, the number of wavefunctions (solutions) extracted from solving the secular determinant is equal the number of elements in the expansion. So for the expansion in Equation \ref{9.2.2} with two atomic orbitals contributing result in two molecule orbitals.

This method yields a approximate picture of the molecular orbitals in a molecules. The figure below shows two atoms approaching along the axis of one of their \(2p\) states. In the top row, the two lobes facing one another have the same sign; in the bottom row they have opposite sign. These are two different linear combinations of the same two atomic states, on different atoms and with difference phases (i.e., signs of \(C_A\) vs. \(C_B\) in the expansion). In the first example, the electron density increases between the nuclei and in the second example, a very steep-sided node between the two nuclei causes all the probability density to face away from the atom opposite.

For \(\ce{H2^{+}}\), the simplest molecule, the starting function is given by Equation \(\ref{9.2.2}\). We must determine the values for the coefficients, \(C_A\) and \(C_B\). We could use the variational method to find a value for these coefficients, but for the case of \(\ce{H2^{+}}\) evaluating these coefficients is easy. Since the two protons are identical, the probability that the electron is near \(A\) must equal the probability that the electron is near \(B\). These probabilities are given by \(|C_A|^2\) and \(|C_B|^2\), respectively. Consider two possibilities that satisfy the condition \(|C_A|^2 = |C_B|^2\); namely, \(C_A = C_B = C_{+}\) and \(C_A = -C_B = C_{-}\). These two cases produce two molecular orbitals:

\[\psi _+ = C_+(1s_A + 1s_B) \label{9.2.3a}        \]

\[\psi _{-} = C_{-}(1s_A - 1s_B) \label{9.2.3b}        \]

The probability density for finding the electron at any point in space is given by \(|{\psi}^2|\) and the electronic charge density is just \(|e{\psi}^2|\). The important difference between \(\psi _+\) and \(\psi _{-}\) is that the charge density for \(\psi _+\) is enhanced (Figure 9.2.2
 (bottom) between the two protons, whereas it is diminished for \(\psi _{-}\) as shown in Figures 9.2.2
 (top). \(\psi _{-}\) has a node in the middle while \(\psi _+\) corresponds to our intuitive sense of what a chemical bond must be like. The electronic charge density is enhanced in the region between the two protons.

Figure 9.2.2
: Electron wavefunctions for the 1s orbital of a lone hydrogen atom (left and right) and the corresponding bonding (bottom) and antibonding (top) molecular orbitals of the \(H_2^+\) ion. The real part of the wavefunction is the blue curve, and the imaginary part is the red curve. The red dots mark the locations of the nuclei. The electron wavefunction oscillates according to the Schrödinger wave equation, and orbitals are its standing waves. The standing wave frequency is proportional to the orbital's kinetic energy. (This plot is a one-dimensional slice through the three-dimensional .)

So \(\psi _+\) is called a bonding molecular orbital. If the electron were described by \(\psi _{-}\), the low charge density between the two protons would not balance the Coulomb repulsion of the protons, so \(\psi _{-}\) is called an antibonding molecular orbital.

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")
    
- Rudolf Winter (Aberystwyth University)


## 9.3: The Overlap Integral
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.03%3A_The_Overlap_Integral

For \(\ce{H2^{+}}\), the simplest molecule, we must determine the values for the coefficients, \(C_A\) and \(C_B\) for the LCAO approximation for the molecular orbital as a linear combination of the two atomic orbitals

\[ |\psi (r) \rangle = C_A 1s_A (r) + C_B1s_B (r)  \nonumber \]

We could use the linear variational method to find a value for these coefficients, but for the case of \(\ce{H2^{+}}\) evaluating these coefficients is easy. Since the two protons are identical, the probability that the electron is near \(A\) must equal the probability that the electron is near \(B\). These probabilities are given by \(|C_A|^2\) and \(|C_B|^2\), respectively. Consider two possibilities that satisfy the condition

\[|C_A|^2 = |C_B|^2 \nonumber \]

so \(C_A = C_B = C_{+}\) and \(C_A = -C_B = C_{-}\). These two cases produce two molecular orbitals:

\[\underbrace{| \psi _+ \rangle = C_+(1s_A + 1s_B)}_{\text{bonding molecular orbital}} \label{9.3.1a}        \]

and

\[\underbrace{| \psi _{-} \rangle = C_{-}(1s_A - 1s_B)}_{\text{antibonding molecular orbital}} \label{9.3.1b}        \]

The probability density for finding the electron at any point in space is given by \(|{\psi}^2|\) and the electronic charge density is just \(|e{\psi}^2|\). The important difference between \(\psi _+\) and \(\psi _{-}\) is that the charge density for \(| \psi_+ \rangle\) is enhanced between the two protons, whereas it is diminished for \(|\psi _{-} \rangle\) as shown in Figures 9.3.1
. \(\psi _{-}\) has a node in the middle while \(| \psi_+ \rangle\) corresponds to our intuitive sense of what a chemical bond must be like. The electronic charge density is enhanced in the region between the two protons. So \(|\psi_+ \rangle\) is called a bonding molecular orbital. If the electron were described by \(|\psi _{-} \rangle\), the low charge density between the two protons would not balance the Coulomb repulsion of the protons, so \(|\psi _{-} \rangle\) is called an antibonding molecular orbital.

Now we want to evaluate \(C_+\) and \(C_-\) and then calculate the energy. The bonding and antibonding character of \(\psi _+\) and \(\psi _{-}\) also should be reflected in the energy. If \( |\psi _+ \rangle\) indeed describes a bonding orbital, then the energy of this state should be less than that of a proton and hydrogen atom that are separated. The calculation of the energy will tell us whether this simple theory predicts H2+ to be stable or not and also how much energy is required to dissociate this molecule.

The constants \(C_+\) and \(C_-\) are evaluated from the standard normalization condition:

\[ \begin{align} \int \psi ^*_{\pm} \psi _{\pm} d\tau = \left \langle \psi _{\pm} | \psi _{\pm} \right \rangle &= 1 \label {9.3.1} \\[4pt] \left \langle C_{\pm} ( 1s_A \pm 1s_B ) | C_{\pm} ( 1s_A \pm 1s_B ) \right \rangle &= 1 \label {9.3.2} \\[4pt] |C_\pm|^2 [ \underbrace{\langle1s_A | 1s_A \rangle }_{1} + \underbrace{\langle 1s_B | 1s_B \rangle}_{1} \pm \underbrace{ \langle1s_B | 1s_A\rangle}_{S} \pm \underbrace{ \langle1s_A | 1s_B \rangle}_{S^*}] &= 1 \label {9.3.3} \end{align}         \]

Since the atomic orbitals are normalized, the first two integrals are just 1. The last two integrals are called overlap integrals and are symbolized by \(S\) and \(S^*\), respectively, since one is the complex conjugate of the other.

The overlap integrals are telling us to take the value of 1sB at a point multiply by the value of 1sA at that point and sum (integrate) such a product over all of space (Figure 9.3.1
). If the functions do not overlap, i.e. if one is zero when the other one is not and vice versa, these integrals then will be zero. It also is possible in general for such integrals to be zero even if the functions overlap because of the cancelation of positive and negative contributions.

Figure 9.3.1
: The wavefunctions of atomic orbitals decrease exponentially with distance. Orbital overlap is non-zero when two atoms are close together, as illustrated for 1s orbitals in the upper figure. The lower figure shows orbitals that are too far away to interact. In this case both \(S\) is close to zero.

If the overlap integral is zero, for whatever reason, the functions are said to be orthogonal. Notice that the overlap integral ranges from 0 to 1 as the separation between the protons varies from \(R = ∞\) to \(R = 0\). Clearly when the protons are infinite distance apart, there is no overlap, and when \(R = 0\) both functions are centered on one nucleus and \(\left \langle 1s_A | 1s_B \right \rangle\) becomes identical to \(\left \langle 1s_B | 1s_A \right \rangle\), which is normalized to 1, because \(1s_A = 1s_B\).

With these considerations and using the fact that \(1s\) wavefunctions are real so

\[ \left \langle 1s_A | 1s_B \right \rangle = \left \langle 1s_B | 1s_A \right \rangle = S \label {9.3.4}        \]

Equation \(\ref{9.3.3}\) becomes

\[|C_{\pm}|^2 (2 \pm 2S ) = 1 \label {9.3.5}        \]

The solution to Equation \(\ref{9.3.5}\) is given by

\[ C_{\pm} = \dfrac{1}{\sqrt{2(1 \pm S )}} \label {9.3.6}        \]

Hence, the normalized molecular orbitals in Equations \(\ref{9.3.1a}\) and \(\ref{9.3.1a}\) are

\[| \psi _+\rangle = \dfrac{1}{\sqrt{2(1 + S )}} (1s_A + 1s_B) \label{9.3.7a}        \]

and

\[|\psi _{-} \rangle = \dfrac{1}{\sqrt{2(1 - S )}} (1s_A - 1s_B) \label{9.3.7b}        \]

The energies associated with these wavefunctions requires a bit more effort to calculate though as demonstrated in the following section.

For the overlap integral of two 1s orbitals from the hydrogen dimer discussed above is difficult to evaluate analytically and is explained here. The final answer is:

\[ \begin{align} S(R) &= \left \langle 1s_A | 1s_B \right \rangle \\[4pt] &= e^{-R/a_o} \left( 1 +\dfrac{R}{a_o} + \dfrac{R^2}{3a_o^2} \right) \label{overlap} \end{align}        \]

The overlap integral for two 1s atomic orbitals of hydrogen is graphically displayed below

Figure 9.3.2
: The overlap integral at different proton separations.

 

Calculate the difference in the electronic charge density (C/pm3) at a point halfway between the two nuclei for \(\ce{H2^{+}}\) for an electron in the bonding molecular orbital compared to one in the antibonding molecular orbital.

###### Solution

The electronic charge  density is calculated with the formula \(|e{\psi}^2|\) where \(e = 1.602 \times 10^{-19} C\)

a: Bonding Molecular Orbital

First, squaring the bonding molecular orbital (Equation \ref{9.3.7a}) gives us:

\[ \begin{align*} \psi_+^2 &=\dfrac{1}{2(1 + S )} (1s_A+1s_B)^2 \\[4pt] &= \dfrac{1}{2(1 + S )} \dfrac{1}{\pi a_0^3}\Big(e^{-r_A/a_0}+e^{-r_B/a_0}\Big)^2 \\[4pt] &= \dfrac{1}{2(1 + S )} \dfrac{1}{\pi a_0^3} \\[4pt] &= (0.561)^2\times\left(\dfrac{1}{\pi\times(52.9\;\text{pm})^3}\right)=6.7672\times10^{-7}\;\text{pm}^{-3} \end{align*} \]

(Note: The value of \(C^2\) is obtained from equation 9.3.12 and the value of S is from Equation \ref{overlap})

To find the density at halfway between A and B for the bonding orbital evalulate at 1/2 R, 

\(r_A=\dfrac{1}{2}R\) and \(r_B=\dfrac{1}{2}R\)

\[\psi_+^2=3.7\times10^{-7}\;\text{pm}^{-3} \nonumber \]

Now multiply this answer by e to generate the electronic charge density,

\[P = \Big(3.7\times10^{-7}\;\text{pm}^{-3}\Big)\times\Big(1.602\times10^{-19}\Big)\;\text{C} = 5.93\times10^{-26} C/pm^{3} \nonumber \]

b: Antibonding Molecular Orbital

To find the halfway between A and B for the anti-bonding orbital at \(r_A=\dfrac{1}{2}R\) and \(r_B=\dfrac{1}{2}R\). However, simple inspection of Equation \ref{9.3.7b}  or Figure 9.3.1
 shows this will be zero.

\[\text{e}\psi_-^2=0 \nonumber \]

Obviously, when multiplied by e, the answer is still zero. This makes logical sense as there would be no charge density between the two atoms as there lies a node with no probability of finding an electron. 

 

Show that for two arbitrary functions \(\left \langle \varphi _B | \varphi _A \right \rangle \) is the complex conjugate of \(\left \langle \varphi _A | \varphi _B \right \rangle \) and that these two integrals are equal if the functions are real.

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")


## 9.4: Chemical Bond Stability
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.04%3A_Chemical_Bond_Stability

- Identify the nature of the energy of molecular orbitals of a diatomic as a function of intermolecular distance
    
- Identify the three integrals involved in calculation the total Molecular Orbital Energy: coulomb Integral, exchange integral, and overlap integral

As shown previously, we can construct two molecular orbitals for the \(\ce{H_2^{+}}\) system using the LCAO approximation with a basis set of two 1s atomic orbitals (i.e., the \(1s\) orbitals on hydrogen \(A\) (\(1s_A\)) and hydrogen \(B\) (\(1s_B\)):

\[| \psi _\pm\rangle = \dfrac{1}{\sqrt{2(1 \pm S )}} (1s_A \pm 1s_B) \label{9.3.7a}        \]

The energy of these two molecular orbitals can be calculated from the expectation value integral of the Hamiltonian,

\[E_{\pm} = \left \langle \psi _{\pm} | \hat {H} _{elec} | \psi _{\pm} \right \rangle \label {9.4.1}        \]

which can be expanded using the expanded molecular orbital wavefunctions in Equations \ref{9.3.7a} to give

\[E_{\pm} = \dfrac {1}{2(1 \pm S)} \left[ \underbrace{\left \langle 1s_A |\hat {H} _{elec} | 1s_A \right \rangle}_{H_{AA}} + \underbrace{\left \langle 1s_B |\hat {H} _{elec} | 1s_B \right \rangle }_{H_{BB}}\pm \underbrace{\left \langle 1s_A |\hat {H} _{elec} | 1s_B \right \rangle}_{H_{AB}} \pm \underbrace{\left \langle 1s_B |\hat {H} _{elec} | 1s_A \right \rangle}_{H_{BA}} \right] \label {9.4.2a}         \]

where \(S\) is the overlap integral between the two atomic orbitals of the basis. The four integrals in Equation \(\ref{9.4.2a}\) can be represented by \(H_{AA}\), \(H_{BB}\), \(H_{AB}\), and \(H_{BA}\), respectively.

\[E_{\pm} = \dfrac {1}{2(1 \pm S)} \left[ H_{AA} + H_{BB} \pm H_{AB} \pm H_{BA} \right] \label {9.4.2b}         \]

 

Show that Equation \(\ref{9.4.1}\) expands to give Equation \(\ref{9.4.2a}\) within the LCAO approximation that uses a basis set of only two 1s atomic orbitals.

    Answer
    
    
Here we have the wavefunction within the LCAO approximation that uses a basis set of only two 1s atomic orbitals (Equation \ref{9.3.7a}).

    
\[| \psi_{\pm} \rangle =\frac{1}{\sqrt{2(1 \pm S)}}\left(1_{S a} \pm 1_{S b}\right) \nonumber \]

    
And our LCAO approximation is equivalent to this if we plug in the wavefunction directly.

    
\[E_{\pm}= \langle \psi_{\pm}|\hat{H}| \psi_{\pm} \rangle =N^{2} \langle \left(1_{S a} \pm 1_{S b}\right)|\hat{H}|\left(1_{S a}-1_{S b}\right) \rangle \nonumber \]

    
We can see form above that the normalization constant squared results in:

    
\[N^{2}=\frac{1}{2(1 \pm S)} \nonumber \]

    
We now FOIL the mulitple (i.e., expaned term by term):

    
\[ \langle 1_{S a}|\hat{H}| 1_{S a} \rangle + \langle1_{S b}|\hat{H}| 1_{S b} \rangle \pm \langle 1_{S a}|\hat{H}| 1_{S b} \rangle \pm \langle 1_{S b}|\hat{H}| 1_{S a} \rangle \nonumber \]

    
Now we can see this is now equivalent to Equation \ref{9.4.2a} if the equation above is inserted (and adding a subscript to emphasize this only applies to the electronic wavefunction):

    
\[E_{\pm} = \dfrac {1}{2(1 \pm S)} \left[ \underbrace{\left \langle 1s_A |\hat {H} _{elec} | 1s_A \right \rangle}_{H_{AA}} + \underbrace{\left \langle 1s_B |\hat {H} _{elec} | 1s_B \right \rangle }_{H_{BB}}\pm \underbrace{\left \langle 1s_A |\hat {H} _{elec} | 1s_B \right \rangle}_{H_{AB}} \pm \underbrace{\left \langle 1s_B |\hat {H} _{elec} | 1s_A \right \rangle}_{H_{BA}} \right] \nonumber \]
    

Notice that \(A\) and \(B\) appear equivalently in the Hamiltonian operator for \(\ce{H_2^{+}}\). This equivalence means that integrals involving \(1s_A\) must be the same as corresponding integrals involving \(1s_B\), i.e.

\[ H_{AA} = H_{BB} \label {9.4.3}        \]

and since the wavefunctions are real

\[ | A \rangle = \langle A | \nonumber \]

so

\[H_{AB} = H_{BA} \label {9.4.4}        \]

These two equalities simplify Equation \ref{9.4.2b}:

\[ E_{\pm} = \dfrac {1}{1 \pm S} (H_{AA} \pm H_{AB}) \label {9.4.5}        \]

Now examine the details of \(H_{AA}\) after inserting the Hamiltonian operator for \(\ce{H_2^{+}}\) (Equation 9.2.1):

\[H_{AA} = \underbrace{ \left \langle 1s_A \left| - \dfrac {\hbar ^2}{2m} \nabla ^2 - \dfrac {e^2}{4\pi \epsilon _0 r_A} \right| 1s_A \right \rangle }_{\color{red}{E_H}} + \dfrac {e^2}{4\pi \epsilon _0 R} \cancelto{ \color{red} {1}}{ \left \langle 1s_A | 1s_A \right \rangle} \underbrace{ - \left \langle 1s_A \left| \dfrac {e^2}{4 \pi \epsilon _0 r_B } \right| 1s_A \right \rangle}_{ \color{red} {J_{AB}}} \label {9.4.6}        \]

    
- The first term is just the integral for the energy of the hydrogen atom of the 1s orbital, \(E_H\).
    
- The second integral is equal to 1 by normalization; the prefactor is just the Coulomb repulsion of the two protons.
    
- The last integral,  including the minus sign , is represented by \(J\) and is called the  Coulomb integral .

Physically \(J_{AB}\) is the potential energy of interaction of the electron located around proton \(A\) with proton \(B\). It is negative because it is an attractive interaction. It is the average interaction energy of an electron described by the \(1s_A\) function with proton \(B\).

 

The Coulomb Integral is the potential energy of electrostatic repulsion between the electron with the electron density in \(1S_A\) and the the electron with the electron density function \(1S_B\)

Now consider \(H_{AB}\).

\[H_{AB} = \underbrace{ \left \langle 1s_A \left| - \dfrac {\hbar ^2}{2m} \nabla ^2 - \dfrac {e^2}{4\pi \epsilon _0 r_B} \right| 1s_B \right \rangle}_{\color{red}{E_HS}} + \dfrac {e^2}{4\pi \epsilon _0 R} \cancelto{\color{red}{S}}{\left \langle 1s_A | 1s_B \right \rangle} - \underbrace{ \left \langle 1s_A \left| \dfrac {e^2}{4 \pi \epsilon _0 r_A } \right| 1s_B \right \rangle }_ {\color{red} {K_{AB}}}\label {9.4.7S}        \]

    
- In the first integral we have the hydrogen atom Hamiltonian and the H atom function 1s B . The function 1s B  is an eigenfunction of the operator with eigenvalue \(E_H\). Since \(E_H\) is a constant it factors out of the integral, which then becomes the overlap integral, \(S\). The first integral therefore reduces to \(E_HS\).
    
- The second term is just the Coulombic energy of the two protons times the overlap integral.
    
- The third term,  including the minus sign , is given the symbol \(K\) and is called the  exchange integral  because the electron is described by the 1s A  orbital on one side and by the 1s B  orbital on the other side of the operator. The electron changes or exchanges position in the molecule.

 

In a coulomb integral, the electron always is in the same orbital; whereas, in an Exchange Integral, the electron is in one orbital on one side of the operator and in a different orbital on the other side.

Using the expressions for \(H_{AA}\) (Equation \ref{9.4.6}) and \(H_{AB}\) (Equation \ref{9.4.7S}) and substituting into Equation \(\ref{9.4.5}\) produces:

\[ \begin{align} E_{\pm} &= \dfrac {1}{1 \pm S} \left[ \left(E_H + \dfrac {e^2}{4\pi \epsilon_0 R}\right) (1 \pm S ) + J \pm K \right] \label {9.4.8} \\[4pt] &= E_H + \dfrac {e^2}{4\pi \epsilon _0 R} + \dfrac {J \pm K}{1 \pm S} \label {9.4.9} \end{align}        \]

Equation \(\ref{9.4.9}\) tells us that the energy of the \(\ce{H_2^+}\) molecule is the energy of a hydrogen atom plus the repulsive energy of two protons plus some additional electrostatic interactions of the electron with the protons. These additional interactions are given by the last term

\[ \dfrac {J \pm K}{1 \pm S} \nonumber. \nonumber \]

If the protons are infinitely far apart then only \(E_H\) is nonzero, which we can set to zero by subtracting off:

\[ \begin{align} \Delta E_{\pm} &= E_{\pm} - E_H \\[4pt] &= \dfrac {e^2}{4\pi \epsilon _0 R} + \dfrac {J \pm K}{1 \pm S} \label {9.4.10} \end{align}        \]

To get a chemical bond and a stable \(\ce{H_2^+}\) molecule \(\Delta E_{\pm}\) must be less than zero and have a minimum, i.e. \( \dfrac {J \pm K}{1 \pm S}\) must be sufficiently negative to overcome the positive repulsive energy of the two protons \(\dfrac {e^2}{4 \pi \epsilon _0R }\) for some value of \(R\). For large \(R\), these terms are zero, and for small \(R\), the Coulomb repulsion of the protons rises to infinity.

 

Show that Equation 9.2.1 follows from Equation \(\ref{9.4.5}\)

## The Coulomb and Exchange Integrals

We will examine more closely how the Coulomb repulsion term and the integrals \(J\), \(K\), and \(S\) depend on the separation of the protons, but first we want to discuss the physical significance of \(J\), the Coulomb integral, and \(K\), the exchange integral. \(J\) and \(K\) have been defined as

\[ J_{AB} = \left \langle 1s_A \left| \dfrac {-e^2}{4 \pi \epsilon _0 r_B } \right|1s_A \right \rangle = - \int \varphi ^*_{1s_A} (r) \varphi _{1s_A} (r) \dfrac {e^2}{4 \pi \epsilon _0 r_B } d\tau \label {9.4.11}        \]

\[ K_{AB} = \left \langle 1s_A \left| \dfrac {-e^2}{4 \pi \epsilon _0 r_A } \right|1s_B \right \rangle = - \int \varphi ^*_{1s_A} (r) \varphi _{1s_B} (r) \dfrac {e^2}{4 \pi \epsilon _0 r_A } d\tau \label {9.4.12}        \]

Figure 9.4.2
 shows graphs of the four terms contributing to the energy of \(\ce{H_2^{+}}\) (Equation \(\ref{9.4.10}\)). In Figure 9.4.2
, you can see that as the internuclear distance \(R\) approaches zero,

    
- the Coulomb repulsion of the two protons goes from near zero to a large positive number,
    
- the overlap integral goes for zero to one, and
    
- \(J\) and \(K\) become increasingly negative.

Figure 9.4.2
: (a) The electrostatic energy (in hartrees, 27.2 eV) of two protons separated by a distance \(R\) in units of the Bohr radius (52.92 pm). (b) The overlap (\(S\)), Coulomb (\(J\)), and exchange (K) integrals at different proton separations. The units for \(J\) and \(K\) are hartrees; \(S\) has no units. (CC BY-SA-NC; David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski via ChemEdDL)

Note that both \(J\) and \(K\) integrals are negative since all quantities in the integrands of Equation \ref{9.4.11} and \ref{9.4.12} are positive. In the Coulomb integral, \(e \varphi ^*_{1s_A} (r) \varphi _{1a_A} (r)\) is the charge density of the electron around proton A, since r represents the coordinates of the electron relative to proton A. Since rB is the distance of this electron to proton B, the Coulomb integral gives the potential energy of the charge density around proton A interacting with proton B. \(J\) can be interpreted as an average potential energy of this interaction because \(e \varphi ^*_{1s_A} (r) \varphi _{1a_A} (r)\) is the probability density for the electron at point \(r\), and \(\dfrac {e^2}{4 \pi \epsilon _0 r_B }\) is the potential energy of the electron at that point due to the interaction with proton B. Essentially, J accounts for the attraction of proton B to the electron density of hydrogen atom A. As the two protons get further apart, this integral goes to zero because all values for rB become very large and all values for 1/rB become very small.

In the exchange integral, \(K\), the product of the two functions is nonzero only in the regions of space where the two functions overlap. If one function is zero or very small at some point then the product will be zero or small. The exchange integral also approaches zero as internuclear distances increase because the both the overlap and the \(1/r\) values become zero. The product \(e \varphi ^*_{1s_A} (r) \varphi _{1a_B} (r)\) is called the overlap charge density. Since the overlap charge density is significant in the region of space between the two nuclei, it makes an important contribution to the chemical bond. The exchange integral, \(K\), is the potential energy due to the interaction of the overlap charge density with one of the protons. While \(J\) accounts for the attraction of proton \(B\) to the electron density of hydrogen atom \(A\), \(K\) accounts for the added attraction of the proton due the build-up of electron charge density between the two protons.

 

Write a paragraph describing in your own words the physical significance of the Coulomb and exchange integrals for \(\ce{H_2^{+}}\).

Figure 9.4.3
 shows the energy of H2+ relative to the energy of a separated hydrogen atom and a proton as given by Equation \(\ref{9.4.9}\). For the electron in the \(\psi_-\) orbital, the energy of the molecule, \(E_{el}(R)\), always is greater than the energy of the separated atom and proton.

Figure 9.4.3
 : Energy of the \(\ce{H2^{+}}\) bonding molecular orbital \(\Delta E_+\) and the molecular orbital \(\Delta E_-\), relative to the energy of a separated hydrogen atom and proton.

For the electron in the \(\psi _+\) orbital, you can see that the big effect for the energy of the bonding orbital, \(E_+(R)\), is the balance between the repulsion of the two protons \(\dfrac {e^2}{4 \pi \epsilon _0R }\) and J and K, which are both negative. J and K manage to compensate for the repulsion of the two protons until their separation is less than 100 pm (i.e the energy is negative up until this point), and a minimum in the energy is produced at 134 pm. This minimum represents the formation of a chemical bond. The effect of S is small. It only causes the denominator in Equation \(\ref{9.4.9}\) to increase from 1 to 2 as R approaches 0.

For the antibonding orbital, \(-K\) is a positive quantity and essentially cancels J so there is not sufficient compensation for the Coulomb repulsion of the protons. The effect of the -K in the expression, Equation \(\ref{9.4.9}\), for \(E_-\) is to account for the absence of overlap charge density and the enhanced repulsion because the charge density between the protons for \(\psi _-\) is even lower than that given by the atomic orbitals.

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")


## 9.5: Bonding and Antibonding Orbitals
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.05%3A_Bonding_and_Antibonding_Orbitals

- Characterize the bonding and anti-bonding molecular orbitals in \(\ce{H^{+}}\)

 

The two molecular orbitals of the \(\ce{H^{+}}\) ion were created via the linear combinations of atomic orbitals (LCAOs) approximation were created from the sum and the difference of two atomic orbitals. Within this approximation, the jth molecular orbital can be expressed as a linear combination of many atomic orbitals {\(\phi_i\)}:

\[| \psi_J \rangle = \sum_i^N c_{J,i} | \phi_i \rangle \label{9.5.12}        \]

A molecule will have as many molecular orbitals as there are atomic orbitals used in the basis set (\(N\) in Equation \(\ref{9.5.12}\)). Adding two atomic orbitals corresponds to constructive interference between two waves, thus reinforcing their intensity; the internuclear electron probability density is increased. The molecular orbital corresponding to the sum of the two H 1s orbitals is called a σ1s combination (parts (a) and (b) of Figure 9.5.1
).

Figure 9.5.1
: Molecular Orbitals for the \(H_2\) Molecule. (a) This diagram shows the formation of a bonding \(σ_{1s}\) molecular orbital for \(H_2\) as the sum of the wavefunctions (\(Ψ\)) of two H 1s atomic orbitals. (b) This plot of the square of the wavefunction (\(Ψ^2\)) for the bonding σ1s molecular orbital illustrates the increased electron probability density between the two hydrogen nuclei. (Recall that the probability density is proportional to the square of the wavefunction.) (c) This diagram shows the formation of an antibonding \( \sigma _{1s}^{*} \) molecular orbital for \(H_2\) as the difference of the atomic orbital wavefunctions (\(Ψ\)) of two H 1s atomic orbitals. (d) This plot of the square of the wavefunction (Ψ2) for the \( \sigma _{1s}^{*} \) antibonding molecular orbital illustrates the node corresponding to zero electron probability density between the two hydrogen nuclei. (CC BY-SA-NC; anonymous).

In the sigma (\(σ\)) orbital, the electron density along the internuclear axis and between the nuclei has cylindrical symmetry; that is, all cross-sections perpendicular to the internuclear axis are circles. The subscript 1s denotes the atomic orbitals from which the molecular orbital was derived.

\[ | \sigma _{1s} \rangle = \dfrac{1}{\sqrt{2(1 + S )}} \left( | 1s_A \rangle + | 1s_B \rangle \right) \label{9.7.2}         \]

Conversely, subtracting one atomic orbital from another corresponds to destructive interference between two waves, which reduces their intensity and causes a decrease in the internuclear electron probability density (part (c) and part (d) in Figure 9.5.1
). The resulting pattern contains a node where the electron density is zero. The molecular orbital corresponding to the difference is called \( \sigma _{1s}^{*} \) and has a region of zero electron probability, a nodal plane, perpendicular to the internuclear axis:

\[ | \sigma _{1s}^* \rangle = \dfrac{1}{\sqrt{2(1 - S )}} \left( | 1s_A \rangle - | 1s_B \rangle \right) \label{9.7.3}         \]

The electron density in the σ1s molecular orbital is greatest between the two positively charged nuclei, and the resulting electron–nucleus electrostatic attractions reduce repulsions between the nuclei. Thus the σ1s orbital represents a bonding molecular orbital. A molecular orbital that forms when atomic orbitals or orbital lobes with the same sign interact to give increased electron probability between the nuclei due to constructive reinforcement of the wavefunctions. In contrast, electrons in the \( \sigma _{1s}^{\star } \) orbital are generally found in the space outside the internuclear region. Because this allows the positively charged nuclei to repel one another, the \( \sigma _{1s}^{\star } \) orbital is an antibonding molecular orbital (a molecular orbital that forms when atomic orbitals or orbital lobes of opposite sign interact to give decreased electron probability between the nuclei due to destructive reinforcement of the wavefunctions).

Antibonding orbitals contain a node perpendicular to the internuclear axis; bonding orbitals do not.

Because electrons in the σ1s orbital interact simultaneously with both nuclei, they have a lower energy than electrons that interact with only one nucleus. This means that the σ1s molecular orbital has a lower energy than either of the hydrogen 1s atomic orbitals. Conversely, electrons in the \( \sigma _{1s}^{\star } \) orbital interact with only one hydrogen nucleus at a time. In addition, they are farther away from the nucleus than they were in the parent hydrogen 1s atomic orbitals. Consequently, the \( \sigma _{1s}^{\star } \) molecular orbital has a higher energy than either of the hydrogen 1s atomic orbitals. The σ1s (bonding) molecular orbital is stabilized relative to the 1s atomic orbitals, and the \( \sigma _{1s}^{\star } \) (antibonding) molecular orbital is destabilized. The relative energy levels of these orbitals are shown in the energy-level diagram (a schematic drawing that compares the energies of the molecular orbitals (bonding, antibonding, and nonbonding) with the energies of the parent atomic orbitals) in Figure 9.5.2

Figure 9.5.2
: Molecular Orbital Energy-Level Diagram for H2. The two available electrons (one from each H atom) in this diagram fill the bonding σ1s molecular orbital. Because the energy of the σ1s molecular orbital is lower than that of the two H 1s atomic orbitals, the H2 molecule is more stable (at a lower energy) than the two isolated H atoms.

A bonding molecular orbital is always lower in energy (more stable) than the component atomic orbitals, whereas an antibonding molecular orbital is always higher in energy (less stable).

## Expanding Beyond the 1s Orbital Basis Set

This picture of bonding in H2+ in the previous section is very simple, but gives reasonable results when compared to an exact calculation. The equilibrium bond distance is 134 pm compared to 106 pm (exact), and a dissociation energy is 1.8 eV compared to 2.8 eV (exact). To better describe chemical bonding we need to account for the increase in electron density between the two nuclei. The 1s orbitals alone are not particularly good for this purpose because they are spherically symmetric and show no preference for the space between the atomic nuclei. The use of additional atomic orbitals can correct this situation and provide additional parameters, which can be optimized by the linear variational method, to give a better function with a lower energy and more accurate description of the charge density.

The energy of the non-normalized molecular orbital can be calculated from the expectation value integral of the Hamiltonian,

\[E_{J} = \dfrac{\left \langle \psi _{J} | \hat {H} _{elec} | \psi _{J} \right \rangle}{\left \langle \psi _{J} | \psi _{J} \right \rangle} \label {9.5.13}        \]

This is the variational energy using \(| \psi _{J} \rangle\) as the trail wavefunction. After substituting the LCAO expansion for \(| \psi _{J} \rangle\) (Equation \ref{9.5.12}) into the energy expression of Equation \ref{9.5.13} results in:

\[\begin{align} E_{J} &= \dfrac{\left \langle \displaystyle \sum_i c_{J,i}^* \phi_i \right | \hat {H} _{elec} \left |  \displaystyle \sum_j c_{J,i} \phi_j \right \rangle}{\left \langle  \displaystyle  \sum_i c_{J,i}^* \phi_j |  \displaystyle \sum_j c_{J,j} \phi_j\right \rangle} \label {9.5.14} \\[4pt] &= \dfrac{ \displaystyle  \sum_{i,j} c_{J,i}^* c_{J,j} \left \langle \phi_i \right| \hat {H} _{elec} \left| \phi_j \right \rangle}{  \displaystyle\sum_{i,j} c_{J,i}^* c_{J,j} \left \langle \phi_i | \phi_j\right \rangle} \label {9.5.15} \\[4pt] &= \dfrac{  \displaystyle \sum_{i,j} c_{J,i}^* c_{J,j} H_{ij}}{  \displaystyle  \sum_{i,j} c_{J,i}^* c_{J,j} S_{ij} } \label {9.5.16} \end{align}        \]

where \(H_{ij}\) is the Hamiltonian matrix element.

\[H_{ij} = \langle \phi_i | \hat {H} _{elec} | \phi_j \rangle \nonumber \]

Following the variational theorem, to determine the coefficients of the LCAO expansion \(c_i\), we need to minimize \(E_J\)

\[ \dfrac{\partial E_J}{\partial c_k} = 0 \label{9.5.17}        \]

for all \(k\). This requires solving \(N\) linear equations to hold true (where \(N\) is the number of atomic orbitals in the basis)

\[ \sum_{i=1}^{N} c_i (H_{ki} - ES_{ki}) = 0 \label{9.5.18}        \]

These equations are the secular equations and were discussed previously in the context of the linear variational method approximation. For the two basis set expansion (\(N\)) in Figure 9.5.1
, these are

\[\begin{array}{rcl} c_1(H_{11} - ES_{11}) + c_2(H_{12} - ES_{12}) & = & 0 \\ c_1(H_{12} - ES_{12}) + c_2(H_{22} - ES_{22}) & = & 0 \end{array} \label{9.5.19}        \]

where \(c_1\) and \(c_2\) are the coefficients in the linear combination of the atomic orbitals used to construct the molecular orbital. Writing this set of homogeneous linear equations in matrix form gives 

\[\begin{pmatrix} H_{11} - ES_{11} & H_{12} - ES_{12} \\ H_{12} - ES_{12} & H_{22} - ES_{22} \end{pmatrix} \begin{pmatrix} c_1 \\ c_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \label{9.5.20}        \]

Solving these secular equations with N different atomic orbitals in the expansion (Equation \(\ref{9.5.12}\)) requires finding the N roots of an N order polynomial.

\[\left|\begin{array}{lcc} H_{11} - ES_{11} & H_{12} - ES_{12} & \ldots\\ H_{12} - ES_{12} & H_{22} - ES_{22} &\ldots \\ \ldots &\ldots &\ldots \end{array}\right|=0\label{23}        \]

Each molecular orbital (\(| \psi_J \rangle\)) from this treatment has an energy \(E_J\) that is given by a different set of coefficients, \(\{c_{ij}\}\) where \(i\) runs over all \(N\) functions in the basis (i.e., number of the atomic orbitals in the LCAO approximation of Equation \(\ref{9.5.12}\)), and \(J\) runs over molecular orbitals. Solve the set of linear equations using that specific \(E_J\) to determine \(c_{ij}\) values.

 

    
- Select a set of N basis functions
    
- Determine all N( N –1)/2 values of both \(H_{ij}\) and \(S_{ij}\)
    
- Form the secular determinant; determine N roots \(E_j\) of secular equation
    
- For each \(E_J\) solve the set of linear equations to determine the basis set coefficients \(c_{ij\}) for the j-th molecular orbital

For more information on solving the Secular equations check here.

The greater the number of atomic orbitals \(N\) that combine to genera the molecular orbitals (Equation \(\ref{9.5.12}\)), the more accurate the LCAO approximation is. This is expected based on our discussions of the variational method examples. Hence, the \(\psi_+\) and \(\psi_-\) molecular orbitals for \(H_2^+\) are better expressed with higher energy hydrogenic wavefunctions

\[| \psi_J \rangle = c_{J,1} 1s_A + c_{J,2} 1s_B + c_{J,3} 2s_A + c_{J,4} 2s_B + c_{J,5} 2p_{z,A} + c_{J,6} 2p_{z,B} \label{9.5.24}        \]

The reasons that only the \(p_z\) atomic orbitals are included in this expansion are discussed later.

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")


## 9.6: A Simple Molecular-Orbital Treatment of H₂ Places Both Electrons in a Bonding Orbital
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.06%3A_A_Simple_Molecular-Orbital_Treatment_of_H_Places_Both_Electrons_in_a_Bonding_Orbital

To describe the electronic states of molecules, we construct wavefunctions for the electronic states by using molecular orbitals. These wavefunctions are approximate solutions to the Schrödinger equation. A mathematical function for a molecular orbital is constructed, \(\psi _i\), as a linear combination of other functions, \(\varphi _j\), which are called basis functions because they provide the basis for representing the molecular orbital.

\[ | \psi _i \rangle = \sum _j c_{ij} \varphi _j \label{9.6.1}        \]

where

    
- \(j\) is the index for the \(j^{th}\) basis function (e.g., atomic orbital)
    
- \(i\) is the \(i^{th}\) molecular orbitals and
    
- \(c_{ij}\) is the expansion coefficient of the \(j^{th}\) basis function for the \(i^{th}\) molecular orbital.

The variational method is used to find values for parameters in the basis functions and for the constant coefficients in the linear combination that optimize these functions, i.e. make them as good as possible. The criterion for quality in the variational method is making the ground state energy of the molecule as low as possible. Here and in the rest of this chapter, the following notation is used: \(\sigma\) is a general spin function (can be either \(\alpha\) or \(\beta\)), \(\varphi \) is the basis function (this usually represents an atomic orbital), \(\psi\) is a molecular orbital, and \(\Psi\) is the electronic state wavefunction (representing a single Slater determinant or linear combination of Slater determinants).

The ultimate goal is a mathematical description of electrons in molecules that enables chemists and other scientists to develop a deep understanding of chemical bonding and reactivity, to calculate properties of molecules, and to make predictions based on these calculations. Just as for atoms, each electron in a molecule can be described by a product of spin-orbitals. Since electrons are fermions, the electronic wavefunction must be antisymmetric with respect to the permutation of any two electrons. A Slater determinant containing the molecular spin orbitals produces the antisymmetric wavefunction. For example for two electrons,

\[\Psi (r_1, r_2) = \dfrac{1}{\sqrt{2}} \begin {vmatrix} \psi _A (r_1) \alpha (1) & \psi _B (r_1) \beta (1) \\ \psi _A (r_2) \alpha (2) & \psi _B (r_2) \beta (2) \end {vmatrix} \label{9.6.2}        \]

Solving the Schrödinger equation in the orbital approximation will produce a set of spatial molecular orbitals, each with a specific energy, \(\epsilon\). Following the Aufbau Principle, two electrons with different spins ( \(\alpha\) and \(\beta\), consistent with the Pauli Exclusion Principle discussed for muliti-electron atoms) are assigned to each spatial molecular orbital in order of increasing energy. For the ground state of the 2n electron molecule, the n lowest energy spatial orbitals will be occupied, and the electron configuration will be given as \(\psi ^2_1 \psi ^2_2 \psi ^2_3 \dots \psi ^2_n\). The electron configuration also can be specified by an orbital energy level diagram as shown in Figure 9.6.1
. Higher energy configurations exist as well, and these configurations produce excited states of molecules. Some examples are shown in Figure 9.6.1
.

Figure 9.6.1
: a) The lowest energy configuration of a closed-shell system. b) The lowest energy configuration of an open-shell radical. c) An excited singlet configuration. d) An excited triplet configuration.

## Symmetry

Molecular orbitals usually are identified by their symmetry or angular momentum properties. For example, a typical symbol used to represent an orbital in an electronic configuration of a diatomic molecule is \(2\sigma ^2_g\). The superscript in symbol means that this orbital is occupied by two electrons; the prefix means that it is the second sigma orbital with gerade symmetry.

Diatomic molecules retain a component of angular momentum along the internuclear axis. The molecular orbitals of diatomic molecule therefore can be identified in terms of this angular momentum. A Greek letter, e.g. \(\sigma\) or \(\pi\), encodes this information, as well as information about the symmetry of the orbital. A \(\sigma\) means the component of angular momentum is 0, and there is no node in any plane containing the internuclear axis, so the orbital must be symmetric with respect to reflection in such a plane. A \(\pi\) means there is a node and the wavefunction is antisymmetric with respect to reflection in a plane containing the internuclear axis. For homonuclear diatomic molecules, a g or a u is added as a subscript to designate whether the orbital is symmetric or antisymmetric with respect to the center of inversion of the molecule.

A homonuclear diatomic molecule has a center of inversion in the middle of the bond. This center of inversion means that \(\psi (x, y, z) = \pm \psi (-x, -y, -z)\) with the origin at the inversion center. Inversion takes you from \((x, y, z )\) to \((-x, -y, -z )\). For a heteronuclear diatomic molecule, there is no center of inversion so the symbols g and u are not used. A prefix 1, 2, 3, etc. simply means the first, second, third, etc. orbital of that type. We can specify an electronic configuration of a diatomic molecule by these symbols by using a superscript to denote the number of electrons in that orbital, e.g. the lowest energy configuration of N2 is

\[1 \sigma ^2_g 1 \sigma ^2_u 2 \sigma ^2_g 2 \sigma ^2_u 1 \pi ^4_u 3 \sigma ^2_g \label{9.6.3}        \]

 

As we have already seen, the LCAO approach is very approximate, yielding only qualitative results. It should be noted that the Hartree-Fock method discussed earlier for atoms can also be used for molecules. For example, the molecule \(He_{2}^{+}\) has three electrons, and the Li atom also has three electrons. As usual with Hartree-Fock, the idea is to optimize the shapes of the single-electron orbitals \(\psi_1 (r)\), \(\psi_2 (r)\) and \(\psi_3 (r)\) by minimizing the guess to the ground state energy \(E_g\). Of course, we will not get the same answer as for \(Li\) because there is a different \(V_{en}\) energy for \(He_{2}^{+}\) due to the presence of two positively charge nuclei \((charge=+2e)\) separated by a distance \(R\) in contrast to the single \(+3e\) charged nucleus for \(Li\). When the shapes of the orbitals are optimized, we also obtain three energy \(\varepsilon_1\), \(\varepsilon_2\) and \(\varepsilon_3\). Not unexpectedly, we find that two of the HF orbitals resemble \(1\sigma_g\) while the third resembles \(1\sigma_{u}^{*}\) and the first two energies \(\varepsilon_1\) and \(\varepsilon_2\) will be nearly equal, while the third \(\varepsilon_3\) will be noticeably higher. To contrast with the LCAO approach, in LCAO, we do not optimize the shapes of the orbitals (these are assumed a priori to be \(1s\) shaped). All we do is choose the mixing coefficients so as to minimize the guess to the ground-state energy \(E_g\).

We note, finally, that the density functional theory alluded to earlier can also be used for molecules. It is often the case that density functional theory yields a more accurate description than Hartree-Fock, but this depends on the molecule. In any case, both are more accurate than LCAO. There is also a hierarchy of methods called post Hartree-Fock methods, all of which are based on the wavefunction rather than the electron density, that can be used to improve upon the HF approximation systematically. The greater the accuracy that is desired for the calculation, the more costly computationally the post HF methods become, so quantum chemistry is often a trade-off between accuracy and efficiency, an issue that becomes more critical to take into account when calculations on large molecules must be carried out!

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")
    
- Mark Tuckerman   (  New York University  )


## 9.7: Molecular Orbitals Can Be Ordered According to Their Energies
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.07%3A_Molecular_Orbitals_Can_Be_Ordered_According_to_Their_Energies

The LCAO-MO method that we used for H2+ can be applied qualitatively to homonuclear diatomic molecules to provide additional insight into chemical bonding. A more quantitative approach also is helpful, especially for more complicated situations, like heteronuclear diatomic molecules and polyatomic molecules. When two atoms are close enough for their valence orbitals to overlap significantly, the filled inner electron shells are largely unperturbed; hence they are often ignored in constructing molecular orbitals. This means that we can focus our attention on the molecular orbitals derived from valence atomic orbitals.

## Molecular Orbitals Formed from ns Orbitals

The molecular orbitals diagrams formatted for the dihydrogen species are similar to the diagrams to any homonuclear diatomic molecule with two identical alkali metal atoms (Li2 and Cs2, for example) is shown in part (a) in Figure 9.7.1
, where M represents the metal atom. Only two energy levels are important for describing the valence electron molecular orbitals of these species: a σns bonding molecular orbital and a σ*ns antibonding molecular orbital. Because each alkali metal (M) has an ns1 valence electron configuration, the M2 molecule has two valence electrons that fill the σns bonding orbital. As a result, a bond order of 1 is predicted for all homonuclear diatomic species formed from the alkali metals (Li2, Na2, K2, Rb2, and Cs2). The general features of these M2 diagrams are identical to the diagram for the H2 molecule. Experimentally, all are found to be stable in the gas phase, and some are even stable in solution.

Figure 9.7.1
: Molecular Orbital Energy-Level Diagrams for Alkali Metal and Alkaline Earth Metal Diatomic (\(M_2\)) Molecules. (a) For alkali metal diatomic molecules, the two valence electrons are enough to fill the σns (bonding) level, giving a bond order of 1. (b) For alkaline earth metal diatomic molecules, the four valence electrons fill both the \(σ_{ns}\) (bonding) and the \(σ_{ns}^*\) (nonbonding) levels, leading to a predicted bond order of 0. (CC BY-SA-NC; anonymous).

Similarly, the molecular orbital diagrams for homonuclear diatomic compounds of the alkaline earth metals (such as Be2), in which each metal atom has an ns2 valence electron configuration, resemble the diagram for the He2 molecule. As shown in Figure \(\PageIndex{1b}\), this is indeed the case. All the homonuclear alkaline earth diatomic molecules have four valence electrons, which fill both the σns bonding orbital and the σns* antibonding orbital and give a bond order of 0. Thus Be2, Mg2, Ca2, Sr2, and Ba2 are all expected to be unstable, in agreement with experimental data.In the solid state, however, all the alkali metals and the alkaline earth metals exist as extended lattices held together by metallic bonding. At low temperatures, \(Be_2\) is stable.

 

Use a qualitative molecular orbital energy-level diagram to predict the valence electron configuration, bond order, and likely existence of the Na2− ion.

Given: chemical species

Asked for: molecular orbital energy-level diagram, valence electron configuration, bond order, and stability

Strategy

    
- Combine the two sodium valence atomic orbitals to produce bonding and antibonding molecular orbitals. Draw the molecular orbital energy-level diagram for this system.
    
- Determine the total number of valence electrons in the Na 2  −  ion. Fill the molecular orbitals in the energy-level diagram beginning with the orbital with the lowest energy. Be sure to obey the Pauli principle and Hund’s rule while doing so.
    
- Calculate the bond order and predict whether the species is stable.

Solution

A Because sodium has a [Ne]3s1 electron configuration, the molecular orbital energy-level diagram is qualitatively identical to the diagram for the interaction of two 1s atomic orbitals.

B The Na2− ion has a total of three valence electrons (one from each Na atom and one for the negative charge), resulting in a filled σ3s molecular orbital, a half-filled σ3s* and a \( \left ( \sigma _{3s} \right )^{2}\left ( \sigma _{3s}^{\star } \right )^{1} \) electron configuration.

(CC BY-SA-NC; anonymous).

C The bond order is (2-1)÷2=1/2 With a fractional bond order, we predict that the Na2− ion exists but is highly reactive.

 

Use a qualitative molecular orbital energy-level diagram to predict the valence electron configuration, bond order, and likely existence of the Ca2+ ion.

    Answer
    
    
Ca2+ has a \( \left ( \sigma _{4s} \right )^{2}\left ( \sigma _{4s}^{\star } \right )^{1} \) electron configurations and a bond order of 1/2 and should exist.
    

## Molecular Orbitals Formed from np Orbitals

Atomic orbitals other than ns orbitals can also interact to form molecular orbitals. Because individual p, d, and f orbitals are not spherically symmetrical, however, we need to define a coordinate system so we know which lobes are interacting in three-dimensional space. Recall that for each np subshell, for example, there are npx, npy, and npz orbitals. All have the same energy and are therefore degenerate, but they have different spatial orientations.

\[ \sigma _{np_{z}}=np_{z}\left ( A \right )-np_{z}\left ( B \right ) \label{9.7.1}        \]

Just as with ns orbitals, we can form molecular orbitals from np orbitals by taking their mathematical sum and difference. When two positive lobes with the appropriate spatial orientation overlap, as illustrated for two npz atomic orbitals in part (a) in Figure 9.7.2
, it is the mathematical difference of their wavefunctions that results in constructive interference, which in turn increases the electron probability density between the two atoms. The difference therefore corresponds to a molecular orbital called a \( \sigma _{np_{z}} \) bonding molecular orbital because, just as with the σ orbitals discussed previously, it is symmetrical about the internuclear axis (in this case, the z-axis):

\[ \sigma _{np_{z}}=np_{z}\left ( A \right )-np_{z}\left ( B \right ) \label{9.7.2}        \]

The other possible combination of the two npz orbitals is the mathematical sum:

\[ \sigma _{np_{z}}=np_{z}\left ( A \right )+np_{z}\left ( B \right ) \label{9.7.3}        \]

In this combination, shown in part (b) in Figure 9.7.2
, the positive lobe of one npz atomic orbital overlaps the negative lobe of the other, leading to destructive interference of the two waves and creating a node between the two atoms. Hence this is an antibonding molecular orbital. Because it, too, is symmetrical about the internuclear axis, this molecular orbital is called a \( \sigma _{np_{z}}=np_{z}\left ( A \right )-np_{z}\left ( B \right ) \) antibonding molecular orbital. Whenever orbitals combine, the bonding combination is always lower in energy (more stable) than the atomic orbitals from which it was derived, and the antibonding combination is higher in energy (less stable).

Figure 9.7.2
: Formation of Molecular Orbitals from npz Atomic Orbitals on Adjacent Atoms.(a) By convention, in a linear molecule or ion, the z-axis always corresponds to the internuclear axis, with +z to the right. As a result, the signs of the lobes of the npz atomic orbitals on the two atoms alternate − + − +, from left to right. In this case, the σ (bonding) molecular orbital corresponds to the mathematical difference, in which the overlap of lobes with the same sign results in increased probability density between the nuclei. (b) In contrast, the σ* (antibonding) molecular orbital corresponds to the mathematical sum, in which the overlap of lobes with opposite signs results in a nodal plane of zero probability density perpendicular to the internuclear axis. (CC BY-SA-NC; anonymous).

The remaining p orbitals on each of the two atoms, npx and npy, do not point directly toward each other. Instead, they are perpendicular to the internuclear axis. If we arbitrarily label the axes as shown in Figure 9.7.3
, we see that we have two pairs of np orbitals: the two npx orbitals lying in the plane of the page, and two npy orbitals perpendicular to the plane. Although these two pairs are equivalent in energy, the npx orbital on one atom can interact with only the npx orbital on the other, and the npy orbital on one atom can interact with only the npy on the other. These interactions are side-to-side rather than the head-to-head interactions characteristic of σ orbitals. Each pair of overlapping atomic orbitals again forms two molecular orbitals: one corresponds to the arithmetic sum of the two atomic orbitals and one to the difference. The sum of these side-to-side interactions increases the electron probability in the region above and below a line connecting the nuclei, so it is a bonding molecular orbital that is called a pi (π) orbital (a bonding molecular orbital formed from the side-to-side interactions of two or more parallel np atomic orbitals). The difference results in the overlap of orbital lobes with opposite signs, which produces a nodal plane perpendicular to the internuclear axis; hence it is an antibonding molecular orbital, called a pi star (π*) orbital An antibonding molecular orbital formed from the difference of the side-to-side interactions of two or more parallel np atomic orbitals, creating a nodal plane perpendicular to the internuclear axis..

\[ \pi _{np_{x}}=np_{x}\left ( A \right )+np_{x}\left ( B \right ) \label{9.7.4}        \]

\[ \pi ^{\star }_{np_{x}}=np_{x}\left ( A \right )-np_{x}\left ( B \right ) \label{9.7.5}        \]

The two npy orbitals can also combine using side-to-side interactions to produce a bonding \( \pi _{np_{y}} \) molecular orbital and an antibonding \( \pi _{np_{y}}^{\star } \) molecular orbital. Because the npx and npy atomic orbitals interact in the same way (side-to-side) and have the same energy, the \( \pi _{np_{x}} \) and \( \pi _{np_{y}} \)molecular orbitals are a degenerate pair, as are the \( \pi _{np_{x}}^{\star } \) and \( \pi _{np_{y}}^{\star } \) molecular orbitals.

Figure 9.7.3
: Formation of π Molecular Orbitals from npx and npy Atomic Orbitals on Adjacent Atoms.(a) Because the signs of the lobes of both the npx and the npy atomic orbitals on adjacent atoms are the same, in both cases the mathematical sum corresponds to a π (bonding) molecular orbital. (b) In contrast, in both cases, the mathematical difference corresponds to a π* (antibonding) molecular orbital, with a nodal plane of zero probability density perpendicular to the internuclear axis. (CC BY-SA-NC; anonymous).

## Energies for Homonuclear Diatomic Molecules

We now describe examples of systems involving period 2 homonuclear diatomic molecules, such as N2, O2, and F2. When we draw a molecular orbital diagram for a molecule, there are four key points to remember:

    
- The number of molecular orbitals produced is the same as the number of atomic orbitals used to create them.
    
- As the overlap between two atomic orbitals increases, the difference in energy between the resulting bonding and antibonding molecular orbitals increases.
    
- When two atomic orbitals combine to form a pair of molecular orbitals, the bonding molecular orbital is stabilized about as much as the antibonding molecular orbital is destabilized.
    
- The interaction between atomic orbitals is greatest when they have the same energy.

Figure 9.7.4
 is an energy-level diagram that can be applied to two identical interacting atoms that have three np atomic orbitals each. There are six degenerate p atomic orbitals (three from each atom) that combine to form six molecular orbitals, three bonding and three antibonding. The bonding molecular orbitals are lower in energy than the atomic orbitals because of the increased stability associated with the formation of a bond. Conversely, the antibonding molecular orbitals are higher in energy, as shown. The energy difference between the σ and σ* molecular orbitals is significantly greater than the difference between the two π and π* sets. The reason for this is that the atomic orbital overlap and thus the strength of the interaction are greater for a σ bond than a π bond, which means that the σ molecular orbital is more stable (lower in energy) than the π molecular orbitals.

Figure 9.7.4
: The Relative Energies of the σ and π Molecular Orbitals Derived from npx, npy, and npz Orbitals on Identical Adjacent Atoms. Because the two npz orbitals point directly at each other, their orbital overlap is greater, so the difference in energy between the σ and σ* molecular orbitals is greater than the energy difference between the π and π* orbitals. (CC BY-SA-NC; anonymous).

The number of molecular orbitals is always equal to the total number of atomic orbitals we started with.

We illustrate how to use these points by constructing a molecular orbital energy-level diagram for F2. We use the diagram in Figure \(\PageIndex{5a}\); the n = 1 orbitals (σ1s and σ1s*) are located well below those of the n = 2 level and are not shown. As illustrated in the diagram, the σ2s and σ2s* molecular orbitals are much lower in energy than the molecular orbitals derived from the 2p atomic orbitals because of the large difference in energy between the 2s and 2p atomic orbitals of fluorine. The lowest-energy molecular orbital derived from the three 2p orbitals on each F is \( \sigma _{2p_{z}} \) and the next most stable are the two degenerate orbitals, \( \pi _{2p_{x}} \) and \( \pi _{2p_{y}} \). For each bonding orbital in the diagram, there is an antibonding orbital, and the antibonding orbital is destabilized by about as much as the corresponding bonding orbital is stabilized. As a result, the \( \sigma ^{\star }_{2p_{z}} \) orbital is higher in energy than either of the degenerate \( \pi _{2p_{x}}^{\star } \) and \( \pi _{2p_{y}}^{\star } \) orbitals. We can now fill the orbitals, beginning with the one that is lowest in energy.

Each fluorine has 7 valence electrons, so there are a total of 14 valence electrons in the F2 molecule. Starting at the lowest energy level, the electrons are placed in the orbitals according to the Pauli principle and Hund’s rules. Two electrons each fill the σ2s and σ2s* orbitals, 2 fill the \( \sigma _{2p_{z}} \) orbital, 4 fill the two degenerate π orbitals, and 4 fill the two degenerate π* orbitals, for a total of 14 electrons.

Figure 9.7.5
: Molecular Orbital Energy-Level Diagrams for Homonuclear Diatomic Molecules.(a) For C2, with 8 valence electrons (4 from each F atom). This diagram shows 6 electrons in bonding orbitals and 2 in antibonding orbitals, resulting in a bond order of 2. (b) For O2, with 12 valence electrons (6 from each O atom), there are only 2 electrons to place in the \( \left ( \pi ^{\star }_{np_{x}},\; \pi ^{\star }_{np_{y}} \right ) \) pair of orbitals. Hund’s rule dictates that one electron occupies each orbital, and their spins are parallel, giving the O2 molecule two unpaired electrons. This diagram shows 8 electrons in bonding orbitals and 4 in antibonding orbitals, resulting in a predicted bond order of 2. (CC BY-SA-NC; anonymous).

For period 2 diatomic molecules to the left of N2 in the periodic table, a slightly different molecular orbital energy-level diagram is needed because the \( \sigma _{2p_{z}} \) molecular orbital is slightly higher in energy than the degenerate \( \pi ^{\star }_{np_{x}} \) and \( \pi ^{\star }_{np_{y}} \) orbitals. The difference in energy between the 2s and 2p atomic orbitals increases from Li2 to F2 due to increasing nuclear charge and poor screening of the 2s electrons by electrons in the 2p subshell. The bonding interaction between the 2s orbital on one atom and the 2pz orbital on the other is most important when the two orbitals have similar energies. This interaction decreases the energy of the σ2s orbital and increases the energy of the \( \sigma _{2p_{z}} \) orbital. Thus for Li2, Be2, B2, C2, and N2, the \( \sigma _{2p_{z}} \) orbital is higher in energy than the \( \sigma _{3p_{z}} \) orbitals, as shown in Figure 9.7.6
. Experimentally, the energy gap between the ns and np atomic orbitals increases as the nuclear charge increases (Figure 9.7.6
). Thus for example, the \( \sigma _{2p_{z}} \) molecular orbital is at a lower energy than the \( \pi _{2p_{x,y}} \) pair.

Figure 9.7.6
: Molecular Orbital Energy-Level Diagrams for the Diatomic Molecules of the Period 2 Elements. Unlike earlier diagrams, only the molecular orbital energy levels for the molecules are shown here. For simplicity, the atomic orbital energy levels for the component atoms have been omitted. For Li2 through N2, the \( \sigma _{2p_{z}} \) orbital is higher in energy than the \( \pi _{2p_{x,y}} \) orbitals. In contrast, the \( \sigma _{2p_{z}} \) orbital is lower in energy than the \( \pi _{2p_{x,y}} \) orbitals for O2 and F2 due to the increase in the energy difference between the 2s and 2p atomic orbitals as the nuclear charge increases across the row. (CC BY-SA-NC; anonymous).

 

Use a qualitative molecular orbital energy-level diagram to predict the electron configuration, the bond order, and the number of unpaired electrons in S2, a bright blue gas at high temperatures.

Given: chemical species

Asked for: molecular orbital energy-level diagram, bond order, and number of unpaired electrons

Strategy:

    
- Write the valence electron configuration of sulfur and determine the type of molecular orbitals formed in S 2 . Predict the relative energies of the molecular orbitals based on how close in energy the valence atomic orbitals are to one another.
    
- Draw the molecular orbital energy-level diagram for this system and determine the total number of valence electrons in S 2 .
    
- Fill the molecular orbitals in order of increasing energy, being sure to obey the Pauli principle and Hund’s rule.
    
- Calculate the bond order and describe the bonding.

Solution:

A Sulfur has a [Ne]3s23p4 valence electron configuration. To create a molecular orbital energy-level diagram similar to those in Figures 9.7.6
 and 9.7.7
, we need to know how close in energy the 3s and 3p atomic orbitals are because their energy separation will determine whether the \( \pi _{3p_{x,y}} \) or the \( \sigma _{3p_{z}} \)> molecular orbital is higher in energy. Because the ns–np energy gap increases as the nuclear charge increases, the \( \sigma _{3p_{z}} \) molecular orbital will be lower in energy than the \( \pi _{3p_{x,y}} \) pair.

B The molecular orbital energy-level diagram is as follows:

(CC BY-SA-NC; anonymous).

Each sulfur atom contributes 6 valence electrons, for a total of 12 valence electrons.

C Ten valence electrons are used to fill the orbitals through \( \pi _{3p_{x}} \) and \( \pi _{3p_{y}} \), leaving 2 electrons to occupy the degenerate \( \pi ^{\star }_{3p_{x}} \) and \( \pi ^{\star }_{3p_{y}} \) pair. From Hund’s rule, the remaining 2 electrons must occupy these orbitals separately with their spins aligned. With the numbers of electrons written as superscripts, the electron configuration of S2 is \( \left ( \sigma _{3s} \right )^{2}\left ( \sigma ^{\star }_{3s} \right )^{2}\left ( \sigma _{3p_{z}} \right )^{2}\left ( \pi _{3p_{x,y}} \right )^{4}\left ( \pi _{3p ^{\star }_{x,y}} \right )^{2} \) with 2 unpaired electrons. The bond order is (8 − 4) ÷ 2 = 2, so we predict an S=S double bond.

 

Use a qualitative molecular orbital energy-level diagram to predict the electron configuration, the bond order, and the number of unpaired electrons in the peroxide ion (O22−).

    Answer
    
    
\( \left ( \sigma _{2s} \right )^{2}\left ( \sigma ^{\star }_{2s} \right )^{2}\left ( \sigma _{2p_{z}} \right )^{2}\left ( \pi _{2p_{x,y}} \right )^{4}\left ( \pi _{2p ^{\star }_{x,y}} \right )^{4} \) bond order of 1; no unpaired electrons
    

## Molecular Orbitals Formed from ns with np Orbitals

Although many combinations of atomic orbitals form molecular orbitals, we will discuss only one other interaction: an ns atomic orbital on one atom with an npz atomic orbital on another. As shown in Figure 9.7.7
, the sum of the two atomic wavefunctions (ns + npz) produces a σ bonding molecular orbital. Their difference (ns − npz) produces a σ* antibonding molecular orbital, which has a nodal plane of zero probability density perpendicular to the internuclear axis.

Figure 9.7.7
: Formation of Molecular Orbitals from an ns Atomic Orbital on One Atom and an npz Atomic Orbital on an Adjacent Atom.(a) The mathematical sum results in a σ (bonding) molecular orbital, with increased probability density between the nuclei. (b) The mathematical difference results in a σ* (antibonding) molecular orbital, with a nodal plane of zero probability density perpendicular to the internuclear axis. (CC BY-SA-NC; anonymous).


## 9.8: Molecular-Orbital Theory Does not Predict a Stable Diatomic Helium Molecule
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.08%3A_Molecular-Orbital_Theory_Does_not_Predict_a_Stable_Diatomic_Helium_Molecule

- Using bond order as a metric for the existance of molecules

 

## Bond Order

In the Lewis electron structures, the number of electron pairs holding two atoms together was called the bond order. Within the molecular orbital approach, bond order is defined as one-half the net number of bonding electrons:

\[ \text{bond order}=\dfrac{\text{number of bonding electrons} - \text{number of antibonding electrons}}{2} \label{9.8.1}         \]

To calculate the bond order of \(H_2\), we know that the \(σ_{1s}\) (bonding) molecular orbital contains two electrons, while the \( \sigma _{1s}^{\star } \) (antibonding) molecular orbital is empty. The bond order of \(H_2\) is therefore

\[ \text{bond order}=\dfrac{2-0}{2}=1 \label{9.8.2}         \]

This result corresponds to the single covalent bond; double and triple bonds contain four or six electrons, respectively, and correspond to bond orders of 2 and 3.

We can use energy-level diagrams to describe the bonding in other pairs of atoms and ions where n = 1, such as the H2+ ion, the He2+ ion, and the He2 molecule. Again, we fill the lowest-energy molecular orbitals first while being sure not to violate the Pauli principle or Hund's Rules.

Figure 9.8.1
: Molecular Orbital Energy-Level Diagrams for Diatomic Molecules with Only 1s Atomic Orbitals. (a) The H2+ ion, (b) the He2+ ion, and (c) the He2 molecule are shown here. (CC BY-SA-NC; anonymous)

Figure \(\PageIndex{1a}\) shows the energy-level diagram for the H2+ ion, which contains two protons and only one electron. The single electron occupies the \(σ_{1s}\) bonding molecular orbital, giving a (σ1s)1 electron configuration. The number of electrons in an orbital is indicated by a superscript. In this case, the bond order is (via Equation \ref{9.8.1})

\[\text{bond order}=\dfrac{1-0}{2}=1/2 \nonumber \]

Because the bond order is greater than zero, the H2+ ion should be more stable than an isolated H atom and a proton. We can therefore use a molecular orbital energy-level diagram and the calculated bond order to predict the relative stability of species such as H2+. With a bond order of only 1/2 the bond in H2+ should be weaker than in the H2 molecule, and the H–H bond should be longer. As shown in Table 9.8.1
, these predictions agree with the experimental data.

    Table 9.8.1
: Molecular Orbital Electron Configurations, Bond Orders, Bond Lengths, and Bond Energies for some Simple Homonuclear Diatomic Molecules and Ions
     | 
        

             | Species
             | Electron Configuration
             | Bond Order
             | Bond Length (pm)
             | Bond Energy (kJ/mol)
        
    
    
        

             | H2+
             | \((σ_{1s})^1\)
             | 1/2
             | 106
             | 269
        
        

             | H2
             | \((σ_{1s})^2\)
             | 1
             | 74
             | 436
        
        

             | He2+
             | \( \left (\sigma _{1s} \right )^{2}\left (\sigma _{1s}^{\star } \right )^{1} \)
             | 1/2
             | 108
             | 251
        
        

             | He2
             | \( \left (\sigma _{1s} \right )^{2}\left (\sigma _{1s}^{\star } \right )^{2} \)
             | 0
             | 5,500
             | \(4.6 \times 10^{−5}\)
        
    

Figure \(\PageIndex{1b}\) is the molecular orbital energy-level diagram for \(\ce{He_2^{2+}}\). This ion has a total of three valence electrons. Because the first two electrons completely fill the \(σ_{1s}\) molecular orbital, the Pauli principle states that the third electron must be in the \( \sigma _{1s}^{\star} \) antibonding orbital, giving a \( \left (\sigma _{1s} \right )^{2}\left (\sigma _{1s}^{\star } \right )^{1} \) electron configuration. This electron configuration gives a bond order (via Equation \ref{9.8.1}) of

\[\text{bond order}=\dfrac{2-1}{2}=1/2 \nonumber \]

As with H2+, the He2+ ion should be stable, but the He–He bond should be weaker and longer than in H2. In fact, the He2+ ion can be prepared, and its properties are consistent with our predictions (Table 9.8.1
).

 

Use a molecular orbital energy-level diagrams to predict the bond order and stability of the \(\ce{He_2^{2+}}\) ion.

Given: chemical species

Asked for: molecular orbital energy-level diagram, bond order, and stability

Strategy:

    
- Combine the two He valence atomic orbitals to produce bonding and antibonding molecular orbitals. Draw the molecular orbital energy-level diagram for the system.
    
- Determine the total number of valence electrons in the He 2  2  +  ion. Fill the molecular orbitals in the energy-level diagram beginning with the orbital with the lowest energy. Be sure to obey the Pauli principle and Hund’s rule while doing so.
    
- Calculate the bond order and predict whether the species is stable.

Solution:

A Two He 1s atomic orbitals combine to give two molecular orbitals: a \(σ_{1s}\) bonding orbital at lower energy than the atomic orbitals and a \( \sigma _{1s}^{\star } \) antibonding orbital at higher energy. The bonding in any diatomic molecule with two He atoms can be described using the following molecular orbital diagram:

B The He22+ ion has only two valence electrons (two from each He atom minus two for the +2 charge). We can also view He22+ as being formed from two He+ ions, each of which has a single valence electron in the 1s atomic orbital. We can now fill the molecular orbital diagram:

The two electrons occupy the lowest-energy molecular orbital, which is the bonding (\(σ_{1s}\)) orbital, giving a (σ1s)2 electron configuration. To avoid violating the Pauli principle, the electron spins must be paired.

C So the bond order is (via Equation \ref{9.8.1})

\[ \dfrac{2-0}{2} =1 \nonumber \]

He22+ is therefore predicted to contain a single He–He bond. Thus it should be a stable species.

 

Use a molecular orbital energy-level diagram to predict the valence-electron configuration and bond order of the \(\ce{H_2^{2−}}\) ion. Is this a stable species?

    Answer
    
    
\(\ce{H_2^{2−}}\) has a valence electron configuration of \( \left (\sigma _{1s} \right )^{2}\left (\sigma _{1s}^{\star } \right )^{2} \) with a bond order of 0. It is therefore predicted to be unstable.
    

## The Helium Dimer

Finally, we examine the He2 molecule, formed from two He atoms with 1s2 electron configurations. Figure \(\PageIndex{1c}\) is the molecular orbital energy-level diagram for He2. With a total of four valence electrons, both the \( \sigma _{1s} \) bonding and \( \sigma _{1s}^{\star } \) antibonding orbitals must contain two electrons. This gives a \( \left (\sigma _{1s} \right )^{2}\left (\sigma _{1s}^{\star } \right )^{1} \) electron configuration, with a predicted bond order (via Equation \ref{9.8.1}) of

\[\text{bond order}= \dfrac{2 − 2}{2} = 0 \label{heliumdimer}        \]

which indicates that the \(He_2\) molecule has no net covalent bond and is not a stable species.

The ability to track bond order to bond strength is due to the fact that the energy difference between the anti-bonding \( \sigma _{1s}^{\star } \) molecular orbital and the original \(1s\) atomic orbital is larger than the energy difference between the bonding \( \sigma _{1s} \) molecular orbital and the \(1s\) atomic orbitals. This was derived previously where the stabilization energy (\(\Delta E_{+}\)) of the \( \sigma _{1s} \) molecular orbital is less than the destabilization energy (\(\Delta E_{-}\)) of the anti-bonding \( \sigma _{1s}^{\star } \) molecular orbital:

\[ \begin{align} \Delta E_{\pm} &= E_{\pm} - E_H \\[4pt] &= \dfrac {e^2}{4\pi \epsilon _0 R} + \dfrac {J \pm K}{1 \pm S} \label {10.31} \end{align}        \]

Hence, the anti-bonding \( \sigma _{1s}^{\star }\) molecular orbital is more destabilized relative to the atomic orbitals than the bonding \( \sigma _{1s} \) molecular orbital is stabilized relative to the \(1s\) atomic orbitals (\(E_H\).

The fact that the anti-bonding MO energy difference is larger than the bonding \( \sigma _{1s} \) molecular orbital energy difference is the true reason that helium dimer is not predicted to exist with a covalent bond. Of the four valence electrons in helium dimer, two will fill the bonding \( \sigma _{1s}\) molecular orbital, and the other two will fill the anti-bonding \( \sigma _{1s}^{\star }\) molecular orbital. The two electrons in the bonding \( \sigma _{1s} \) molecular orbital will achieve some stabilization relative to the \(1s\) atomic orbitals, but the two electrons in the anti-bonding \( \sigma _{1s}^{\star } \) molecular orbital will achieve greater de-stabilization relative to their position in the atomic orbitals. The net result is a less stable molecule than if the electrons remained in their respective \(1s\) atomic orbitals.

The electrons in antibonding orbitals cancel (and exceed) the stabilization resulting from electrons in bonding orbitals. Consequently, any system that has equal numbers of bonding and antibonding electrons will have a bond order of 0, and it is predicted to be unstable and therefore not to exist in nature (at least as a covalently bonding complex).

 

Based on molecular orbital theory discussed above, the \(\ce{He_2}\) molecule should not exist since no covalent bond formed between the helium atoms (Equation \ref{heliumdimer}). However, the molecular orbital description above neglects the van der Waals force that exists between the atoms as demonstrated by the existence of liquid helium (at 4 K). So a "molecule" composed of two helium atoms bound by the van der Waals force may exist by this attractive force instead - and it does.

A helium dimer molecule bound by Van der Waals forces was first proposed by John Clarke Slater in 1928 and observed in 1993 by Gentry and coworkers. Interestingly, \(\ce{He_2}\) is the largest known molecule of two atoms when in its ground state with an extremely long bond length with a separation of about 5,200 pm. The binding energy is only \(4.6 \times 10^{−5}\, kJ/mol\), so the \(\ce{He-He}\) bond is 5,000 times weaker than the covalent bond in the hydrogen molecule (Table 9.8.1
).

Figure 9.8.2
: The weak helium-helium Van der Waals potential decrease leads to the particle probability density distribution leaking more into the classically forbidden region (i..e, tunneling). This effect allows the wavefunction to extend to sizes of fullerenes, the diameter of DNA and even small viruses (\(\ce{He_2}\) potential and wavefunction taken from Przybytek 2010), while the classical turning point is located at 13.6 Å, the overall wavefunction extends to more than 200 Å. (Inspire; http://inspirehep.net/record/1415151/plots)

## Conclusion

The decrease in energy caused by the bonding orbital (constructive interference of the atomic orbitals) is canceled by the increase in energy caused by the antibonding orbital (destructive interference of the atomic orbitals), so it is not energetically favorable for the helium atoms to be in such proximity, so if that situation arises, they'll separate quickly since there's no force keeping them there.


## 9.9: Electrons Populate Molecular Orbitals According to the Pauli Exclusion Principle
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.09%3A_Electrons_Populate_Molecular_Orbitals_According_to_the_Pauli_Exclusion_Principle

Just like with multielectron atoms, there are restrictions on how electrons occupy molecular orbitals. The most important of these rules is the Pauli exclusion principle, which we will not try to prove but will take as a fact. In general chemistry, you were told that the Pauli exclusion principle means that electrons in the same orbital must have opposite spin, and that only two electrons can be in each orbital. That is close, but not entirely accurate. The true statement of the Pauli exclusion principle is this: wavefunctions must be antisymmetric with respect to exchange of identical fermions, and symmetric with respect to exchange of identical bosons. A is a particle with half-integer spin, and a is a particle with integer spin. Recall that electrons are fermions (spin 1/2): we represent the two possible spin states as \(\ket{\alpha}\) (\(m_z = 1/2\)) and \(\ket{\beta}\) (\(m_z = -1/2\)), according to their spin projections.

Because all electrons are identical, the Pauli exclusion principle requires that the electronic wavefunction be antisymmetric with respect to exchanging any of them.2 The word “antisymmetric” in this context means that if we swap two electrons (i.e., exchange their labels), the wavefunction must change sign. To denote both the orbital of an electron and its spin, we use a product of , each of the form \(\ket{\psi\sigma}\), where \(\psi\) depends only on the spatial coordinates of the electrons, and \(\sigma\) depends only on their spins.

In the ground electronic state of , the electrons both occupy the \(\ket{1\sigma}\) spatial orbital. Naively, we could write the following product of spin orbitals:

\[\ket{\psi} = \ket{1\sigma^1\alpha^1}\ket{1\sigma^2\beta^2}\]

where the superscript refers to the electron number. Note that since the spatial and spin coordinates are independent of one another, we can group them into kets in whichever way is most convenient for us at the time. Let us define the permutation operator \(\hat{p}_{12}\), which swaps the labels of electrons 1 and 2, in order to test the wavefunction for asymmetry in accordance with the Pauli Exclusion Principle. It is clear that the electronic wavefunction we wrote above does not change sign under this permutation operation!

\[\hat{p}_{12}\ket{\psi} = \ket{1\sigma^2\alpha^2}\ket{1\sigma^1\beta^1} \neq -\ket{\psi}.\]

Instead, we can take a linear combination of spin functions to make a new wavefunction:

\[\ket{\psi} = \frac{1}{\sqrt{2}}\left(\ket{1\sigma^1\alpha^11\sigma^2\beta^2} - \ket{1\sigma^2\alpha^21\sigma^1\beta^1} \right)\]

Since the Hamiltonian did not contain any terms that depend on spin, the energy of this new wavefunction is equal to the energy of our original wavefunction.3 We can use the permutation operator \(\hat{p}_{12}\) to see that this wavefunction is in fact antisymmetric:

\[\begin{aligned} \hat{p}_{12}\ket{\psi} & = \frac{1}{\sqrt{2}}\left(\ket{1\sigma^2\alpha^21\sigma^1\beta^1} - \ket{1\sigma^1\alpha^11\sigma^2\beta^2} \right) \nonumber \\[4pt] & = -\frac{1}{\sqrt{2}}\left(\ket{1\sigma^1\alpha^11\sigma^2\beta^2} - \ket{1\sigma^2\alpha^21\sigma^1\beta^1} \right) \nonumber \\[4pt] & = -\ket{\psi}.\end{aligned}\]

We see here that the orbital is not occupied by one electron of each spin, but in fact it is occupied electrons in a superposition of spin states. In larger systems, antisymmetrized wavefunctions show that each orbital is occupied by a superposition of all electrons in the system in both spin states. Although that is difficult to conceptualize, in most practical cases the electrons can still be thought of as localized in one particular orbital with one particular spin.

There is a standard procedure to generate an appropriately antisymmetrized electronic wavefunction from any set of single-electron functions. Like in multi-electron atoms, the general method for doing this is by use of a Slater determinant: a determinant in which each column contains the product of one molecular orbital and spin function for each possible labeling of the electrons. For our system above (two electrons in \(\ket{1\sigma}\), one with spin \(\alpha\), and the other with spin \(\beta\)), we would write

\[\ket{\psi} = \frac{1}{\sqrt{2!}} \left| \begin{array}{cc} \ket{1\sigma^1\alpha^1} & \ket{1\sigma^1\beta^1} \\[4pt] \ket{1\sigma^2\alpha^2} & \ket{1\sigma^2\beta^2} \end{array} \right|,\]

where once again the superscript indicated the label on the electron. The Slater determinant therefore contains all of the possible ways that we could assign numbers to the electrons in the system.

##### Note

A few things to know about Slater determinants:

    
- If two columns are swapped, the determinant changes sign (this is why it satisfies the exclusion principle!).
    
- If any two columns in a determinant are the same, the determinant is 0. This is why the Pauli exclusion principle only allows one electron of each spin to occupy a single orbital, which you learned way back in Gen Chem. It also directly leads to the “Aufbau” principle: when populating molecular orbitals, we fill up orbitals in order of increasing energy with two electrons each.
    
- The energy of a Slater determinant (in the independent particle approximation) is simply the sum of the orbitals that make it up (i.e., add up the energy of each electron in the MO diagram).
    
- The wavefunction described by a Slater determinant is normalized if the individual orbitals that make it up are normalized.
    
- Two Slater determinants are orthogonal if they differ in any single orbital.

Given an MO diagram, it is easy to generate a Slater determinant for the ground electronic state of a closed-shell molecule using general chemistry rules: the Aufbau principle and the Pauli exclusion principle. Each orbital can accommodate one electrons of each spin, and electrons are placed into orbitals from lowest to highest energy. A system with \(N\) electrons in the orbitals \(\ket{\phi_1}\), \(\ket{\phi_2}\), etc., will generate an \(N\times N\) dimensional Slater determinant, and the general form is (if \(N\) is even):

\[\ket{\psi} = \frac{1}{\sqrt{N!}} \begin{vmatrix} \ket{\phi_1^1\alpha^1} & \ket{\phi_1^1\beta^1} & \ket{\phi_2^1\alpha^1} & \ket{\phi_2^1\beta^1} & \cdots & \ket{\phi_{N/2}^1\alpha^1} & \ket{\phi_{N/2}^1\beta^1} \\[4pt] \ket{\phi_1^2\alpha^2} & \ket{\phi_1^2\beta^2} & \ket{\phi_2^2\alpha^2} & \ket{\phi_2^2\beta^2} & \cdots & \ket{\phi_{N/2}^2\alpha^2} & \ket{\phi_{N/2}^2\beta^2} \\[4pt] \vdots&\vdots & \vdots& \vdots & \ddots&\vdots&\vdots \\[4pt] \ket{\phi_1^N\alpha^N} & \ket{\phi_1^N\beta^N} & \ket{\phi_2^N\alpha^N} & \ket{\phi_2^N\beta^N} & \cdots & \ket{\phi_{N/2}^N\alpha^N} & \ket{\phi_{N/2}^N\beta^N} \end{vmatrix}\]

Once again, each column contains the orbital and spin state of one of the electrons in the diagram, and each row in the column corresponds to a different choice of label (1, 2, 3, etc...). Evaluating the determinant yields a normalized, antisymmetrized wavefunction. Therefore, an MO diagram can stand as an effective substitute for an electronic wavefunction; it is implied that the true wavefunction used in calculations comes from the Slater determinant described by the diagram.


## 9.10: Molecular Orbital Theory Predicts that Molecular Oxygen is Paramagnetic
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.10%3A_Molecular_Orbital_Theory_Predicts_that_Molecular_Oxygen_is_Paramagnetic

- To describe the connection between bond order, bond length and bond energy in diatomic molecules
    
- To explain the observed paramagnetic properties of molecular oxygen with Molecular Orbital theory

 

In general chemistry courses, students learn that covalent bonds can come as either single, double or triple bonds, which are identifies by their bond order. Both bond length and bond energy changes as the bond order increases and as the number of electrons shared between two atoms in a molecule increases, the bond order of a bond increases, the strength of the bond increases and the distance between nuclei decreases (Table 9.10.1
).

    Table 9.10.1
: General Correlation between Bond Strength, length and order in Covalent bonds
     | 
        

             | Bond
             | Bond Order
             | Bond Enthalpy (kJ/mol)
             | Bond Length (Å)
        
    
    
        

             | \(\ce{C-C}\)
             | 1
             | 348
             | 1.54
        
        

             | \(\ce{C=C}\)
             | 2
             | 614
             | 1.34
        
        

             | \(\ce{C#C}\)
             | 3
             | 839
             | 1.20
        
        

             | \(\ce{N-N}\)
             | 1
             | 163
             | 1.47
        
        

             | \(\ce{N=N}\)
             | 2
             | 418
             | 1.24
        
        

             | \(\ce{N#N}\)
             | 3
             | 941
             | 1.10
        
    

The above trend can be observed in the first row diatomics in Figure 9.10.1
. The bond order can be determined directly form the molecular orbital electron configurations. For diatomics, the occupations can correlate to bond length, bond energies (Figure 9.10.1
).

Figure 9.10.1
: Plot of bond length (left) and bond energy (right) for first row diatomics. (CC BY-NC; Ümit Kaya via LibreTexts)

The trends in Figure 9.10.1
 and Table 9.10.1
 extend to molecular ions.

Figure 9.10.2
: Plot of bond length (left) and bond energy (right) for first row diatomics. (CC BY-NC; Ümit Kaya via LibreTexts)

 

Arrange the following four molecular oxygen species in order of increasing bond length: \(\ce{O_2^+}\), \(\ce{O_2}\), \(\ce{O_2^-}\), and \(\ce{O_2^{2-}}\).

###### Solution

The bond length in the oxygen species can be explained by the positions of the electrons in molecular orbital theory. To obtain the molecular orbital energy-level diagram for \(\ce{O2}\), we need to place 12 valence electrons (6 from each O atom) in the energy-level diagram shown in Figure 9.10.1
. We again fill the orbitals according to Hund’s rules and the Pauli principle, beginning with the orbital that is lowest in energy. Two electrons each are needed to fill the σ2s and σ2s* orbitals, two more to fill the \( \sigma _{2p_{z}} \) orbital, and 4 to fill the degenerate \( \pi _{2p_{x}}^{\star }\) and \( \pi _{2p_{y}}^{\star}\) orbitals. According to Hund’s first rule, the last 2 electrons must be placed in separate \(π^*\) orbitals with their spins parallel, giving a multiplicity of 3 (a triplet state) with two unpaired electrons. This leads to a predicted bond order of

\[\dfrac{8 − 4}{2} = 2 \nonumber \]

which corresponds to a double bond, in agreement with experimental data: the O–O bond length is 120.7 pm, and the bond energy is 498.4 kJ/mol at 298 K.

Figure 9.10.3
: Molecular Orbital Energy-Level Diagrams for \(\ce{O2}\). With 12 valence electrons (6 from each O atom), there are only 2 electrons to place in the \( \left ( \pi ^{\star }_{np_{x}},\; \pi ^{\star }_{np_{y}} \right ) \) pair of orbitals. Hund’s first rule dictates that one electron occupies each orbital, and their spins are parallel, giving the \(\ce{ O2}\) molecule two unpaired electrons. This diagram shows 8 electrons in bonding orbitals and 4 in antibonding orbitals, resulting in a predicted bond order of 2. (CC BY-SA-NC; Anonymous by request).

The bond order is determined from the the electron configurations. The electron configurations for the four species are contrasted below.

    
- \(\ce{O_2}\): \[σ_{1s}^2 {σ^*_{1s}}^2 σ_{2s}^2 {σ^*_{2s}}^2 σ_{2p}^2 π_{2p_y}^2 {π^*_{2p_y}}^2 π_{2p_x}^1 {π^*_{2p_y}}^1 \nonumber \] From Equation \ref{BO}, the bond order for \(\ce{O_2}\) is 2 (i.e., a double bond).
    
- \(\ce{O_2^{+}}\): \[σ_{1s}^2 {σ^*_{1s}}^2 σ_{2s}^2 {σ^*_{2s}}^2 σ_{2p}^2 π_{2p_y}^2 {π^*_{2p_y}}^2 π_{2p_x}^1 {π^*_{2p_y}}^0 \nonumber \] From Equation \ref{BO}, the bond order for \(\ce{O_2^{+}}\) is 2.5. An alternative and equally valid configuration is \[σ_{1s}^2 {σ^*_{1s}}^2 σ_{2s}^2 {σ^*_{2s}}^2 σ_{2p}^2 π_{2p_y}^2 {π^*_{2p_y}}^2 π_{2p_x}^0 {π^*_{2p_y}}^1 \nonumber \]
    
- \(\ce{O_2^{-}}\): \[σ_{1s}^2 {σ^*_{1s}}^2 σ_{2s}^2 {σ^*_{2s}}^2 σ_{2p}^2 π_{2p_y}^2 {π^*_{2p_y}}^2 π_{2p_x}^2 {π^*_{2p_y}}^1 \nonumber \] From Equation \ref{BO}, the bond order for \(\ce{O_2^{-}}\) is 1.5. An alternative and equally valid configuration is \[σ_{1s}^2 {σ^*_{1s}}^2 σ_{2s}^2 {σ^*_{2s}}^2 σ_{2p}^2 π_{2p_y}^2 {π^*_{2p_y}}^2 π_{2p_x}^1 {π^*_{2p_y}}^2 \nonumber \]
    
- \(\ce{O_2^{2-}}\): \[σ_{1s}^2 {σ^*_{1s}}^2 σ_{2s}^2 {σ^*_{2s}}^2 σ_{2p}^2 π_{2p_y}^2 {π^*_{2p_y}}^2 π_{2p_x}^2 {π^*_{2p_y}}^2 \nonumber \] From Equation \ref{BO}, the bond order for \(\ce{O_2^{2-}}\) is 1.

The bond order decreases and the bond length increases in the order. The predicted order of increasing bondlength then is \(\ce{O_2^+}\) < \(\ce{O_2}\) < \(\ce{O_2^-}\) < \(\ce{O_2^{2-}}\). This trend is confirmed experimentally with \(\ce{O_2^+}\) (112.2 pm), \(\ce{O_2}\) (121 pm), \(\ce{O_2^-}\) (128 pm) and \(\ce{O_2^{2-}}\) (149 pm).

## Molecular Oxygen is Paramagnetic

We now turn to a molecular orbital description of the bonding in \(\ce{O2}\). It so happens that the molecular orbital description of this molecule provided an explanation for a long-standing puzzle that could not be explained using other bonding models. None of the other bonding models (e.g., Valence Bond theory or Lewis bonding) can predict the presence of two unpaired electrons in \(\ce{O_2}\). Chemists had long wondered why, unlike most other substances, liquid \(\ce{O_2}\) is attracted into a magnetic field. As shown in Video 9.10.1
, it actually remains suspended between the poles of a magnet until the liquid boils away. The only way to explain this behavior was for \(\ce{O_2}\) to have unpaired electrons, making it paramagnetic. This result was one of the earliest triumphs of molecular orbital theory over the other bonding approaches.

Video 9.10.1
: Liquid \(\ce{O2}\) Suspended between the Poles of a Magnet. Because the \(\ce{O2}\) molecule has two unpaired electrons, it is paramagnetic. Consequently, it is attracted into a magnetic field, which allows it to remain suspended between the poles of a powerful magnet until it evaporates.

 

The magnetic properties of \(\ce{O2}\) are not just a laboratory curiosity; they are absolutely crucial to the existence of life. Because Earth’s atmosphere contains 20% oxygen, all organic compounds, including those that compose our body tissues, should react rapidly with air to form H2O, CO2, and N2 in an exothermic reaction. Fortunately for us, however, this reaction is very, very slow. The reason for the unexpected stability of organic compounds in an oxygen atmosphere is that virtually all organic compounds, as well as H2O, CO2, and N2, have only paired electrons, whereas oxygen has two unpaired electrons. Thus the reaction of \(\ce{O2}\) with organic compounds to give H2O, CO2, and N2 would require that at least one of the electrons on \(\ce{O2}\) change its spin during the reaction. This would require a large input of energy, an obstacle that chemists call a spin barrier.


## 9.11: Photoelectron Spectra Support the Existence of Molecular Orbitals
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.11%3A_Photoelectron_Spectra_Support_the_Existence_of_Molecular_Orbitals

In the mid 1920's the German physicist Werner Heisenberg showed that if we try to locate an electron within a region \(Δx\); e.g. by scattering light from it, some momentum is transferred to the electron, and it is not possible to determine exactly how much momentum is transferred, even in principle. Heisenberg showed that consequently there is a relationship between the uncertainty in position \(Δx\) and the uncertainty in momentum \(Δp\).

\[\Delta p \Delta x \ge \frac {\hbar}{2} \label {5-22}\]

You can see from Equation \(\ref{5-22}\) that as \(Δp\) approaches 0, \(Δx\) must approach ∞, which is the case of the free particle discussed previously.

This uncertainty principle, which also is discussed in Chapter 4, is a consequence of the wave property of matter. A wave has some finite extent in space and generally is not localized at a point. Consequently there usually is significant uncertainty in the position of a quantum particle in space. Activity 1 at the end of this chapter illustrates that a reduction in the spatial extent of a wavefunction to reduce the uncertainty in the position of a particle increases the uncertainty in the momentum of the particle. This illustration is based on the ideas described in the next section.

##### Exercise \(\PageIndex{1}\)

Compare the minimum uncertainty in the positions of a baseball (mass = 140 gm) and an electron, each with a speed of 91.3 miles per hour, which is characteristic of a reasonable fastball, if the standard deviation in the measurement of the speed is 0.1 mile per hour. Also compare the wavelengths associated with these two particles. Identify the insights that you gain from these comparisons.


## 9.12: Molecular-Orbital Theory Also Applies to Heteronuclear Diatomic Molecules
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.12%3A_Molecular-Orbital_Theory_Also_Applies_to_Heteronuclear_Diatomic_Molecules

Diatomic molecules with two different atoms are called heteronuclear diatomic molecules. When two nonidentical atoms interact to form a chemical bond, the interacting atomic orbitals do not have the same energy. If, for example, element B is more electronegative than element A (χB > χA), the net result is a “skewed” molecular orbital energy-level diagram, such as the one shown for a hypothetical A–B molecule in Figure \(\PageIndex{4}\). The atomic orbitals of element B are uniformly lower in energy than the corresponding atomic orbitals of element A because of the enhanced stability of the electrons in element B. The molecular orbitals are no longer symmetrical, and the energies of the bonding molecular orbitals are more similar to those of the atomic orbitals of B. Hence the electron density of bonding electrons is likely to be closer to the more electronegative atom. In this way, molecular orbital theory can describe a polar covalent bond.

Figure \(\PageIndex{4}\): Molecular Orbital Energy-Level Diagram for a Heteronuclear Diatomic Molecule AB, Where χB > χA. The bonding molecular orbitals are closer in energy to the atomic orbitals of the more electronegative B atom. Consequently, the electrons in the bonding orbitals are not shared equally between the two atoms. On average, they are closer to the B atom, resulting in a polar covalent bond.

A molecular orbital energy-level diagram is always skewed toward the more electronegative atom.

##### An Odd Number of Valence Electrons: NO

Nitric oxide (NO) is an example of a heteronuclear diatomic molecule. The reaction of O2 with N2 at high temperatures in internal combustion engines forms nitric oxide, which undergoes a complex reaction with O2 to produce NO2, which in turn is responsible for the brown color we associate with air pollution. Recently, however, nitric oxide has also been recognized to be a vital biological messenger involved in regulating blood pressure and long-term memory in mammals.

Because NO has an odd number of valence electrons (5 from nitrogen and 6 from oxygen, for a total of 11), its bonding and properties cannot be successfully explained by either the Lewis electron-pair approach or valence bond theory. The molecular orbital energy-level diagram for NO (Figure \(\PageIndex{13}\)) shows that the general pattern is similar to that for the O2 molecule (Figure \(\PageIndex{11}\)). Because 10 electrons are sufficient to fill all the bonding molecular orbitals derived from 2p atomic orbitals, the 11th electron must occupy one of the degenerate π* orbitals. The predicted bond order for NO is therefore (8-3) ÷ 2 = 2 1/2 . Experimental data, showing an N–O bond length of 115 pm and N–O bond energy of 631 kJ/mol, are consistent with this description. These values lie between those of the N2 and O2 molecules, which have triple and double bonds, respectively. As we stated earlier, molecular orbital theory can therefore explain the bonding in molecules with an odd number of electrons, such as NO, whereas Lewis electron structures cannot.

Figure \(\PageIndex{13}\): Molecular Orbital Energy-Level Diagram for \(\ce{NO}\). Because \(\ce{NO}\) has 11 valence electrons, it is paramagnetic, with a single electron occupying the \( \left ( \pi ^{\star }_{2p_{x}},\; \pi ^{\star }_{2p_{y}} \right) \) pair of orbitals.

Note that electronic structure studies show the ground state configuration of \(\ce{NO}\) to be \( \left ( \sigma _{2s} \right)^{2}\left ( \sigma ^{\star }_{2s} \right)^{2}\left ( \pi _{2p_{x,y}} \right)^{4} \left ( \sigma _{2p_{z}} \right)^{2} \left ( \pi _{2p ^{\star }_{x,y}} \right)^{1} \) in order of increasing energy. Hence, the \( \pi _{2p_{x,y}}\) orbitals are lower in energy than the \(\sigma _{2p_{z}}\) orbital. This is because the \(\ce{NO}\) molecule is near the transition of flipping energies levels observed in homonuclear diatomics where the sigma bond drops below the pi bond (Figure \(\PageIndex{11}\)).

Molecular orbital theory can also tell us something about the chemistry of \(NO\). As indicated in the energy-level diagram in Figure \(\PageIndex{13}\), NO has a single electron in a relatively high-energy molecular orbital. We might therefore expect it to have similar reactivity as alkali metals such as Li and Na with their single valence electrons. In fact, \(NO\) is easily oxidized to the \(NO^+\) cation, which is isoelectronic with \(N_2\) and has a bond order of 3, corresponding to an N≡O triple bond.

## Nonbonding Molecular Orbitals

Molecular orbital theory is also able to explain the presence of lone pairs of electrons. Consider, for example, the HCl molecule, whose Lewis electron structure has three lone pairs of electrons on the chlorine atom. Using the molecular orbital approach to describe the bonding in HCl, we can see from Figure \(\PageIndex{6}\) that the 1s orbital of atomic hydrogen is closest in energy to the 3p orbitals of chlorine. Consequently, the filled Cl 3s atomic orbital is not involved in bonding to any appreciable extent, and the only important interactions are those between the H 1s and Cl 3p orbitals. Of the three p orbitals, only one, designated as 3pz, can interact with the H 1s orbital. The 3px and 3py atomic orbitals have no net overlap with the 1s orbital on hydrogen, so they are not involved in bonding. Because the energies of the Cl 3s, 3px, and 3py orbitals do not change when HCl forms, they are called nonbonding molecular orbitals. A nonbonding molecular orbital occupied by a pair of electrons is the molecular orbital equivalent of a lone pair of electrons. By definition, electrons in nonbonding orbitals have no effect on bond order, so they are not counted in the calculation of bond order. Thus the predicted bond order of HCl is (2 − 0) ÷ 2 = 1. Because the σ bonding molecular orbital is closer in energy to the Cl 3pz than to the H 1s atomic orbital, the electrons in the σ orbital are concentrated closer to the chlorine atom than to hydrogen. A molecular orbital approach to bonding can therefore be used to describe the polarization of the H–Cl bond to give \( H^{\delta +} -- Cl^{\delta -} \).

Figure \(\PageIndex{6}\): Molecular Orbital Energy-Level Diagram for HCl. The hydrogen 1s atomic orbital interacts most strongly with the 3pz orbital on chlorine, producing a bonding/antibonding pair of molecular orbitals. The other electrons on Cl are best viewed as nonbonding. As a result, only the bonding σ orbital is occupied by electrons, giving a bond order of 1.

Electrons in nonbonding molecular orbitals have no effect on bond order.

##### Example \(\PageIndex{4}\): The Cyanide Ion

Use a “skewed” molecular orbital energy-level diagram like the one in Figure \(\PageIndex{4}\) to describe the bonding in the cyanide ion (CN−). What is the bond order?

Given: chemical species

Asked for: “skewed” molecular orbital energy-level diagram, bonding description, and bond order

Strategy:

    
- Calculate the total number of valence electrons in CN − . Then place these electrons in a molecular orbital energy-level diagram like Figure \(\PageIndex{4}\) in order of increasing energy. Be sure to obey the  Pauli principle  and  Hund’s rule  while doing so.
    
- Calculate the bond order and describe the bonding in CN − .

Solution:

A The CN− ion has a total of 10 valence electrons: 4 from C, 5 from N, and 1 for the −1 charge. Placing these electrons in an energy-level diagram like Figure \(\PageIndex{4}\) fills the five lowest-energy orbitals, as shown here:

Because \(\chi_N > \chi_C\), the atomic orbitals of N (on the right) are lower in energy than those of C.

B The resulting valence electron configuration gives a predicted bond order of (8 − 2) ÷ 2 = 3, indicating that the CN− ion has a triple bond, analogous to that in N2.

##### Exercise \(\PageIndex{4}\): The Hypochlorite Ion

Use a qualitative molecular orbital energy-level diagram to describe the bonding in the hypochlorite ion (OCl−). What is the bond order?

    Answer
    
    
All molecular orbitals except the highest-energy σ* are filled, giving a bond order of 1.
    

Although the molecular orbital approach reveals a great deal about the bonding in a given molecule, the procedure quickly becomes computationally intensive for molecules of even moderate complexity. Furthermore, because the computed molecular orbitals extend over the entire molecule, they are often difficult to represent in a way that is easy to visualize. Therefore we do not use a pure molecular orbital approach to describe the bonding in molecules or ions with more than two atoms. Instead, we use a valence bond approach and a molecular orbital approach to explain, among other things, the concept of resonance, which cannot adequately be explained using other methods.

## Summary

Molecular orbital energy-level diagrams for diatomic molecules can be created if the electron configuration of the parent atoms is known, following a few simple rules. Most important, the number of molecular orbitals in a molecule is the same as the number of atomic orbitals that interact. The difference between bonding and antibonding molecular orbital combinations is proportional to the overlap of the parent orbitals and decreases as the energy difference between the parent atomic orbitals increases. With such an approach, the electronic structures of virtually all commonly encountered homonuclear diatomic molecules, molecules with two identical atoms, can be understood. The molecular orbital approach correctly predicts that the O2 molecule has two unpaired electrons and hence is attracted into a magnetic field. In contrast, most substances have only paired electrons. A similar procedure can be applied to molecules with two dissimilar atoms, called heteronuclear diatomic molecules, using a molecular orbital energy-level diagram that is skewed or tilted toward the more electronegative element. Molecular orbital theory is able to describe the bonding in a molecule with an odd number of electrons such as NO and even to predict something about its chemistry.


## 9.14: Molecular Term Symbols Describe Electronic States of Molecules
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.14%3A_Molecular_Term_Symbols_Describe_Electronic_States_of_Molecules

Molecular term symbols specify molecular electronic energy levels. Term symbols for diatomic molecules are based on irreducible representations in linear symmetry groups, derived from spectroscopic notations. They usually consist of four parts: spin multiplicity, azimuthal angular momentum, total angular momentum and symmetry. All molecular term symbols discussed here are based on Russel-Saunders coupling.

## Introduction

Molecular term symbols mark different electronic energy levels of a diatomic molecule. These symbols are similar to atomic term symbols, since both follow the Russell-Saunders coupling scheme. Molecular term symbols employ symmetry labels from group theory. The possibility of an electronic transition can be deducted from molecular term symbols following selection rules. For multi-atomic molecules, symmetry labels play most of term symbols' roles.

For homonuclear diatomics, the term symbol has the following form:

\[ ^{2S+1}\Lambda_{\Omega,(g/u)}^{(+/-)} \]

whereas Λ is the projection of the orbital angular momentum along the internuclear axis: Ω is the projection of the total angular momentum along the internuclear axis; g/u is the parity; and +/− is the reflection symmetry along an arbitrary plane containing the internuclear axis. Λ may be one of the greek letters in the sequence: Σ Π Δ Φ... when Λ = 0, 1, 2, 3..., respectively. For heteronuclear diatomics, the term symbol does not include the g/u part, for there is not inversion center in the molecule.

## Determining term symbols of diatomics

Let's start with CO again. As we have seen before, the molecule has a close-shell configuration. Its ground state is a totally symmetric singlet, 1Σ+, since the only possible values of (S, Λ) are (0, 0). If one of the HOMO electrons on the 5σ+ orbital has jumped to the LUMO, this molecule will be in an excited state as follows.

Suppose a CO molecule is in the excited state shown above. In order to know the term symbol of this state, a direct product of the labels is required for the two MO's with unpaired electrons. The multiplication is such as \(\Pi \times \Sigma^+ = \Pi\). According to Pauli's exclusion rule, these two unpaired electrons can never share the same set of quantum numbers, therefore the spin degeneracy S can reach its maximum 3. The resulting term symbols are 1Π and 3Π.

Now if we look at O2, it does not have a close-shell configuration at its ground state. There are two unpaired electrons each occupying one of the two degenerate 2π orbitals, which can be seen in the diagram below.

The term symbol for oxygen molecule at its ground state is therefore derived such as Π x Π = Σ+ + Σ- + [Δ], as the symbol in brackets does not allow the oxygen atoms to commute.

## Transition between electronic states of diatomics

We'll focus on selection rules. Like atomic electronic states, different selection rules apply when differently incurred transitions occur. Usually for electric dipole field induced transitions, the selection rules are the same as for atoms.

    
- Δ Λ    = 0, ±1 except  Λ  = 0 ‡  Λ ' = 0
    
- Δ S  = 0
    
- Δ Ω  = 0; ±1 except  Ω  = 0 ‡  Ω ' = 0

## References

    
- Harris, Daniel C. (republished in 1989).   Symmetry and Spectroscopy: An Introduction to Vibrational and Electronic Spectroscopy.   Dover Publications. pp. 421-478. ISBN  0-486-66144-X
    
- D. J. Willock (2009).  Molecular Symmetry . John Wiley & Sons Ltd. ISBN 0-470-85348-4


## 9.15: Molecular Term Symbols Designate Symmetry
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.15%3A_Molecular_Term_Symbols_Designate_Symmetry

The quantum numbers for diatomic molecules are similar from the atomic quantum numbers. Be cautious, because the rules for finding the possible combinations are different. The total orbital angular momentum quantum number For the molecular case, this number is called \(Λ\) instead of \(L\). It follows the same naming convention as \(L\), except that instead of using capital English letters, it uses capital Greek letters:

    
- \(Λ = 0 \rightarrow Σ \)
    
- \(Λ = 1 \rightarrow Π\)
    
- \(Λ = 2 \rightarrow Δ \)
    
- \(Λ = 3 \rightarrow Φ \)

Unlike \(L\), there is not a general formula for finding the possible combinations of \(Λ\). You have to examine the individual microstates. This is easier than it sounds.

    
- The total magnetic quantum number  \(M_L\): \(M_L\) works like \(M_l\) with atoms, except that there is no formula for finding the combinations.
    
- The total spin magnetic quantum number  \(M_S\): \(M_S\) works exactly like \(M_s\). Electrons can either point with or against the z ‐ axis, and being in a molecular orbital versus an atomic orbital doesn’t change this. \(M_S\) can range from \(m_{s1} + m_{s2}\) to \(m_{s1} ‐ m_{s2}\).

## Two New Symmetries: Parity and Reflection

Molecular orbitals are more complex than atomic ones and require more modifiers to completely define. Parity (sometimes called “inversion”) tells you if the orbital is symmetric or anti‐symmetric when an inversion operation is performed. The symmetry notation u and g are sometimes used when describing molecular orbitals. This refers to the operation of inversion, which requires starting at an arbitrary point in the orbital, traveling straight through the center, and then continuing outwards an equal distance from the center. The orbital is designated g (for gerade, even) if the phase is the same, and u (for ungerade, uneven) if the phase changes sign.

To determine whether or not a given state is \(g\) or \(u\), find the parity of each individual open‐shell electron and uses these simple (Laporte rules):

    
- \(g + g \rightarrow g \)
    
- \(g + u \rightarrow u \)
    
- \(u + u \rightarrow g \)

 

What is the parity of the state \(1σ_g^21σ_u^22σ_g^22σ_u^22π_u^12π_u^1\) ?

###### Solution

Since both open shell electrons are ungerade, the overall parity is g. Helpful hint: bonding sigma orbitals and anti ‐ bonding pi orbitals are always gerade. Anti ‐ bonding sigmas and bonding pis are always ungerade. Draw them and see for yourself.

Reflection determines if a given orbital is symmetric or anti‐symmetric upon reflection through a plane that contains both nuclei. The choice of symmetry planes is arbitrary. As long as you pick a plane and stick with it, you will always get the right answer. When an orbital is symmetric, it is labeled +. When an orbital is anti ‐ symmetric, it is labeled ‐ . To find the overall reflection of a state, use these rules:

    
- (+)(+) \rightarrow +
    
- (+)(‐) \rightarrow ‐
    
- (‐)(‐) \rightarrow +

Reflection only applies to Σ states! For Λ > 0, there are no reflection labels! If you experiment with the rules, you will quickly realize why this is the case.

 

What is the reflection of the state \(1σ_g^21σ_u^22σ_g^22σ_u^22π_u^12π_u^1\) ?

###### Solution

You need to know what the orbitals look like. Draw a picture and then pick a plane. For this example, the plane of the page is selcted, but the orthogonal plane would have worked just as well.

The “vertical” orbital is + The “horizontal” orbital is ‐ Since one is + and one is ‐ , the overall reflection is ‐ . Try using the orthogonal plane and convince yourself that you still get the same answer.

 

What are the term symbols for \(O_2\) ?

###### Solution

The molecular orbital diagram for \(O_2\) is

Where I chose arbitrary configurations for the last two electrons.

There are two open ‐ shell electrons occupying the anti‐bonding \(π_g\) orbitals. These are the only electrons that matter. It is easiest to simply draw all of the permutations and figure out the bounds on \(Λ\) and \(M_L\) by inspection. If we do this, it is easy to see that \(Λ = 2,0\) and that \(M_L = 2,0, ‐ 2\)

    
        

             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= 2\)
        
        

             | 0
             | 1
             | 0
        
        

             | 1
             | 2
             | 1
        
        

             | 0
             | 1
             | 0
        
    

The top row is a \(Λ=2\) \(M_S =0\) state, so it is \(^1Δ\). Both electrons are in the rightmost orbital. This orbital is gerade, and (g)(g) = g, so the parity label is g. We do not assign reflection labels to non Σ states, so the term symbol is \(^1Δ_g\). After removing the used up microstates, the chart becomes

    
        

             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= 2\)
        
        

             | 1
             | 1
             | 0
        
    

This is a Λ =0 state with three possible spin configurations, so it is \(^3Σ\). We know that the electrons are in different sub‐orbitals (if you cannot see this, try drawing all of the possible combinations that give \(Λ =0\)). Both of the orbitals are gerade, so the overall parity is gerade. One of the orbitals will be +, the other will be ‐ . The final answer is \(^1Δ_g \(^3Σ^+_g\)

 

Write the term symbols for \(O_2^‐\)

###### Solution

First draw the electron configuration diagram.

There are only two possible configurations. It should be easy to see that the term symbol is \(^2\Pi_g\).


## 9.S: Chemical Bonding in Diatomic Molecules (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/09%3A_Chemical_Bonding_in_Diatomic_Molecules/9.S%3A_Chemical_Bonding_in_Diatomic_Molecules_(Summary)

- While not 100% accurate, molecular orbital theory provides intuitive and qualitative picture of bonding.
    
- When atomic orbitals overlap, they can do so in-phase (bonding orbitals) or out-of-phase (antibonding orbitals).
    
- Net stabilization occurs when atomic orbitals overlap in-phase from an “exchange integral” term– purely quantum-mechanical effect.
    
- Many atomic orbitals can be combined to produce bonding, antibonding, and non-bonding orbitals (LCAO–MO); these can be sorted by energy and filled in like atomic orbitals.
    
- Antibonding orbitals have nodal planes perpendicular to the internuclear axis.
    
- Bond order is estimated as the number of electrons in bonding orbitals minus number of electrons in antibonding orbitals, all divided by two. A bond order of 0 means that the bond is not predicted to be stable.
    
- \(\sigma\)  orbitals are cylindrically symmetric about the internuclear axis,  \(\pi\)  orbitals have one nodal plane along the internuclear axis,  \(\delta\)  orbitals have two nodal planes along the internuclear axis, etc...
    
- Molecular term symbols, like atomic term symbols, describe electron configurations.  \(L\)  is replaced by a Greek letter  \(\Lambda\)  in a molecular term symbol, and the  \(2J+1\)  is gone because the total angular momentum now depends on the rotational state of the molecule in addition to the electron angular momentum.
    
- For homonuclear diatomics, the parity subscripts  \(g\)  and  \(u\)  tell whether the wavefunction is centrosymmetric ( \(g\)  is,  \(u\)  is not).
    
- For  \(\Sigma\)  states, a superscript  \(+/-\)  indicates the symmetry with respect to a plane containing the internuclear axis. This only applies when  \(\pi\)  or higher MOs are involved. For each set of degenerate  \(\pi\)  MOs, one is symmetric and the other is not, so the net symmetry can be calculated by looking at the number of singly-occupied  \(\pi\)  orbitals. Similar logic applies for the  \(\delta\)  and higher orbitals.
