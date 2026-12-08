# 8: Multielectron Atoms
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms


## 8.1: Atomic and Molecular Calculations are Expressed in Atomic Units
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.01%3A_Atomic_and_Molecular_Calculations_are_Expressed_in_Atomic_Units

- Demonstrate how solving electron structure problems are less cluttered by switching to atomic units instead of SI units.

Atomic units (au or a.u.) form a system of natural units which is especially convenient for atomic physics calculations. Atomic units, like SI units, have a unit of mass, a unit of length, and so on. However, the use and notation is somewhat different from SI. Suppose a particle with a mass of m has 3.4 times the mass of electron. The value of mass \(m\) can be written in three ways:

    
- \(m=3.4\; m_e\): This is the clearest notation (but least common), where the atomic unit is included explicitly as a symbol.
    
- \(m=3.4\; a.u.\): This notation is ambiguous, but is common. Here, it means that the mass \(m\) is 3.4 times the atomic unit of mass. If considering a length \(L\) of 3.4 times the atomic unit of length, the equation would look the same, \(L= 3.4 \;a.u.\) The dimension needs to be inferred from context, which is sloppy.
    
- \(m = 3.4\): This notation is similar to the previous one, and has the same dimensional ambiguity. It comes from formally setting the atomic units to 1 (Table 8.1.1
).

This article deals with "Hartree type" of atomic units, where the numerical values of the following four fundamental physical constants are all unity by definition:

     | 
        

             | Dimension
             | Name
             | Symbol/Definition
             | Value in SI units
             | Value in Atomic Units
        
    
    Table 8.1.1
: Fundamental atomic units
    
        

             | mass
             | electron rest mass
             | \(m_e\)
             | 9.109×10−31 kg
             | 1
        
        

             | charge
             | elementary charge
             | \(e\)
             | 1.602×10−19 C﻿
             | 1
        
        

             | action
             | red﻿uced Planck's constant
             | \(\hbar = \dfrac{h}{2\pi}\)
             | 1.054×10−34 J·s
             | 1
        
        

             | electric constant−1
             | Coulomb force constant
             | \(\displaystyle k_e = \frac{1}{4 \pi \epsilon_o}\)
             | 8.987 x 109 kg·m3·s−2·C−2
             | 1
        
    

 

Use the atomic units definitions in Table 8.1.1
 to contrast the Hamiltonian for a Helium atom in Si units and in atomic units.

###### Solution

In SI units, the Hamiltonian for a Helium atom is

\[ \hat {H} = -\dfrac {\hbar ^2}{2m_e} (\nabla ^2_1 + \nabla ^2_2) -\dfrac {2e^2}{4 \pi \epsilon _0 r_1} - \dfrac {2e^2}{4 \pi \epsilon _0 r_2} + \dfrac {e^2}{4 \pi \epsilon _0 r_{12}} \nonumber \]

In atomic units, the same Hamiltonian

\[ \hat {H} = -\dfrac {1}{2} (\nabla ^2_1 + \nabla ^2_2) - \dfrac {2}{r_1} - \dfrac {2}{r_2} + \dfrac {1}{r_{12}} \nonumber \]

All the units that make the SI version of the Hamiltonian disappear to emphasize the key aspects of the operator.

Atomic units are derived from certain fundamental properties of the physical world, and are free of anthropocentric considerations. It should be kept in mind that atomic units were designed for atomic-scale calculations in the present-day universe, with units normalize the reduced Planck constant and also mass and charge of the electron are set to 1, and, as a result, the speed of light in atomic units is a large value, \(1/\alpha \approx 137\). For example, the orbital velocity of an electron around a small atom is of the order of 1 in atomic units. Table 8.1.2
 give a few derived units. Some of them have proper names and symbols assigned, as indicated in the table.

    Table 8.1.2
: Derived atomic units
     | 
        

             | Dimension
             | Name
             | Symbol
             | Expression
             | Value in SI units
             | Value in more common units
        
    
    
        

             | length
             | bohr
             | \(a_o\)
             | \(4\pi \epsilon_0 \hbar^2 / (m_\mathrm{e} e^2) = \hbar / (m_\mathrm{e} c \alpha) \)
             | 5.291×10−11 m
             | 0.052 nm = 0.529 Å
        
        

             | energy
             | hartree
             | \(E_h\)
             | \(m_\mathrm{e} e^4/(4\pi\epsilon_0\hbar)^2 = \alpha^2 m_\mathrm{e} c^2 \)
             | 4.359×10−18 J
             | 27.2 eV = 627.5 kcal·mol−1
        
        

             | time
             |  
             |  
             | \(\hbar / E_\mathrm{h}\)
             | 2.418×10−17 s
             |  
        
        

             | velocity
             |  
             |  
             | \( a_0 E_\mathrm{h} / \hbar = \alpha c\)
             | 2.187×106 m·s−1
             |  
        
    

 

Atomic units are chosen to reflect the properties of electrons in atoms. This is particularly clear from the classical Bohr model of the hydrogen atom in its ground state. The ground state electron orbiting the hydrogen nucleus has (in the classical Bohr model):

    
- Orbital velocity = 1
    
- Orbital radius = 1
    
- Angular momentum = 1
    
- Orbital period = 2π
    
- Ionization energy =   1 ⁄ 2
    
- Electric field (due to nucleus) = 1
    
- Electrical attractive force (due to nucleus) = 1


## 8.2: Perturbation Theory and the Variational Method for Helium
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.02%3A_Perturbation_Theory_and_the_Variational_Method_for_Helium

- Demonstrate that both perturbation theory and variational methods can be used to solve the electron structure of the helium atom.

Both perturbation theory and variation method (especially the linear variational method) provide good results in approximating the energy and wavefunctions of multi-electron atoms. Below we address both approximations with respect to the helium atom.

## Perturbation Theory of the Helium Atom

We use perturbation theory to approach the analytically unsolvable helium atom Schrödinger equation by focusing on the Coulomb repulsion term that makes it different from the simplified Schrödinger equation that we have just solved analytically. The electron-electron repulsion term is conceptualized as a correction, or perturbation, to the Hamiltonian that can be solved exactly, which is called a zero-order Hamiltonian. The perturbation term corrects the previous Hamiltonian to make it fit the new problem. In this way the Hamiltonian is built as a sum of terms, and each term is given a name. For example, we call the simplified or starting Hamiltonian, \(\hat {H} ^0\), the zero order term, and the correction term \(\hat {H} ^1\).

\[ \hat {H} = \hat {H} ^0 + \hat {H} ^1 \label {9-17}      \]

The Hamilonian for the helium atom (in atomic units) is:

\[\begin{align} \hat {H} ^0 &= \underbrace{-\dfrac {1}{2} \nabla ^2_1 - \dfrac {2}{r_1}}_{\text{H atom Hamiltonian}} - \underbrace{\dfrac {1}{2} \nabla ^2_2 - \dfrac {2}{r_2}}_{\text{H atom Hamiltonian}} \label {9-18} \\[4pt] \hat {H} ^1 &= \dfrac {1}{r_{12}} = \dfrac{1}{|r_1-r_2|} \label {9-19} \end{align}      \]

The expression for the first-order correction to the energy is

\[ \begin{align} E^1 &= \langle \psi ^{0} | \hat {H} ^1 | \psi ^{0} \rangle \nonumber \\[4pt] &= \int \psi ^{0*} \hat {H} ^1 \psi ^0 \,d\tau \nonumber \end{align} \label {9-28}      \]

Equation \(\ref{9-28}\) is a general expression for the first-order perturbation energy, which provides an improvement or correction to the zero-order energy we already obtained. Hence, \(E^1\) is the average interaction energy of the two electrons calculated using wavefunctions that assume there is no interaction.

The solution to \(\hat{H}^{0}\) (Equation \ref{9-18}) is the product of two single-electron hydrogen wavefunctions (scaled by the increased nuclear charge) since \(\hat{H}^{0}\) can be separated into independent functions of each electron (i.e., Separation of Variables).

\[ | \psi ^{0} \rangle = | \varphi _{1s} (r_1) \varphi _{1s} (r_2) \rangle \nonumber \]

So the integral in Equation \(\ref{9-28}\) is

\[ E^1 = \iint \varphi _{1s} (r_1) \varphi _{1s} (r_2) \dfrac {1}{r_{12}} \varphi _{1s} (r_1) \varphi _{1s} (r_2)\, d\tau _1 d\tau _2 \label {9-29}      \]

where the double integration symbol represents integration over all the spherical polar coordinates of both electrons \(r_1, \theta _1, \varphi _1 , r_2 , \theta _2 , \varphi _2\). The evaluation of these six integrals is lengthy. When the integrals are done, the result is \(E^1\) = +34.0 eV so that the total energy calculated using our second approximation method, first-order perturbation theory, is

\[ E_{approx2} = E^0 + E^1 = - 74.8 eV \label {9-30}      \]

The new approximate value for the binding energy represents a substantial (~30%) improvement over the zero-order energy:

\[E^{0} = \dfrac{2}{n^2} + \dfrac{2}{n^2} = 4\, \underbrace{E_h}_{hartrees} = 108.8\, eV \nonumber \]

so the interaction of the two electrons is an important part of the total energy of the helium atom. We can continue with perturbation theory and find the additional corrections, \(E^2\), \(E^3\), etc. For example,

\[E^0 + E^1 + E^2 = -79.2\, eV. \nonumber \]

So with two corrections to the energy, the calculated result is within 0.3% of the experimental value of -79.01 eV. It takes thirteenth-order perturbation theory (adding \(E^1\) through \(E^{13}\) to \(E^0\)) to compute an energy for helium that agrees with experiment to within the experimental uncertainty. Interestingly, while we have improved the calculated energy so that it is much closer to the experimental value, we learn nothing new about the helium atom wavefunction by applying the first-order perturbation theory to the energy above. He need to expand the wavefunctions to first order perturbation theory, which requires more effort. Below, we will employ the variational method approximation to modify zero-order wavefunctions to address one of the ways that electrons are expected to interact with each other.

 

The hartree is the atomic unit of energy (named after the British physicist Douglas Hartree) and is defined as

\[E_h=2R_Hhc \nonumber \]

where \(R_H\) is the Rydberg constant, \(h\) is the Planck constant and \(c\) is the speed of light.

\[\begin{align} E_h &= 4.359 \times 10^{−18} \,J \nonumber \\[4pt] &= 27.21\, eV. \nonumber \end{align} \nonumber \]

The hartree is usually used as a unit of energy in atomic physics and computational chemistry. As discussed before for hydrogen emission, IR, and microwave spectroscopies, experimental measurements prefer the electronvolt (\(eV\)) or the wavenumber (\(cm^{−1}\)).

## Variational Method Applied to the Helium Method

As discussed in Section 6.7, because of the electron-electron interactions, the Schrödinger's Equation cannot be solved exactly for the helium atom or more complicated atomic or ionic species. However, the ground-state energy of the helium atom can be estimated using approximate methods. One of these is the variational method which requires the minimizing of the following variational integral.

\[\begin{align} E_{trial} &= \dfrac{\langle \psi_{trial}| \hat{H} | \psi_{trial} \rangle }{\langle \psi_{trial}| \psi_{trial} \rangle}\label{7.3.1b} \\[4pt] &= \dfrac{\displaystyle \int_0^{\infty} \psi_{trial}^* \hat{H} \psi_{trial} d\tau}{\displaystyle \int_0^{\infty} \psi_{trial}^2 \, d\tau} \label{7.3.1a} \end{align}      \]

The five trial wavefunctions discussions below are equally "valid" trial wavefunctions that describe the probability of finding each electron (technically the wavefunction squared). What separates the "poor" approximations from the "good" approximation is whether the trial wavefunction predicts experimental results. Consequently, for all the approximations used for the rest of this TextMap, it is important to compare the theoretical results to the "true" (i.e., experimental) results. No matter how complicated an approximation is, it is only as good as the accuracy of its predicted values to experimental values.

### Trial Wavefunction #1: Simple Orbital Approximation with One Parameter

As is clear from Equation \(\ref{7.3.1b}\), the variational method approximation requires that a trial wavefunction with one or more adjustable parameters be chosen. A logical first choice for such a multi-electron wavefunction would be to assume that the electrons in the helium atom occupy two identical, but scaled, hydrogen 1s orbitals.

\[ \begin{align} | \psi (1,2) \rangle_{trial} &= \phi (1) \phi (2) \\[4pt] &= \exp\left[- \alpha (r_1 +r_2)\right] \label{7.3.2} \end{align}      \]

The variational energy obtained after minimizing Equation \(\ref{7.3.1a}\) after substituting the trial wavefunction (Equation \ref{7.3.2}) by varying \(\alpha\) is

\[E_{trial} = -2.84766 \;E_h \nonumber \]

and the experimentally determined ground-state energy for the helium atom is the sum of first and second ionization energies

\[E_{\exp}= I_1 +I_2 = -2.90372 \;E_h \label{exp}      \]

The deviation of energy for the optimized trial wavefunction from the experimental value is

\[ \begin{align} \left| \dfrac{E_{trial}(\alpha)-E_{\exp}}{E_{\exp}} \right| &= \left| \dfrac{-2.84766 \;E_h + 2.90372 \;E_h}{-2.90372 \;E_h} \right| \\[4pt] &= 1.93 \% \label{trial1} \end{align}       \]

The value of -2.8477 hartrees is within 2% of the known ground-state energy of the helium atom. The error in the calculation is attributed to the fact that the wavefunction is based on the orbital approximation and, therefore, does not adequately take electron-electron interactions into account. In other words, this wavefunction gives the electrons too much independence, given that they have like charges and tend to avoid one another.

### Trial Wavefunction #2: Orbital Approximation with Two Parameters

Some electron-electron interactions can be built into the multi-electron wavefunction by assuming that each electron is in an orbital which is a linear combination of two different and scaled hydrogen 1s orbitals.

\[\phi(r_1) = \exp(- \alpha r_1) + \exp(- \beta r_1) \label{7.3.3}      \]

Under the orbital approximation this assumption gives a trial wavefunction of the form

\[ \begin{align} | \psi (1,2) \rangle_{trial} &= \phi (1) \phi (2) \label{7.3.4a} \\[4pt] &= {\exp(- \alpha r_1 )\exp(- \alpha r_2)}+\exp(- \alpha r_1 )\exp(- \beta r_2)+\exp(- \beta r_1 )\exp(- \alpha r_2 )+\exp(- \beta r_1 )\exp(- \beta r_2 ) \label{7.3.4b} \end{align}      \]

Inspection of this trial wavefunction indicates that 50% of the time the electrons are in different orbitals, while for the first trial wavefunction the electrons were in the same orbital 100% of the time. Notice the enormous increase in the complexity of the variational expression for the energy for this trial wavefunction (Equation \(\ref{7.3.1a}\)). However, the calculation is very similar to that using the previous trial wavefunction. The differences are that in this case the expression for the energy is more complex and that it is being minimized simultaneously with respect to two parameters (\(\alpha\) and \(\beta\)) rather than just one (\(\alpha\)).

The variational energy obtained after minimizing Equation \(\ref{7.3.1a}\) after substituting the trial wavefunction (Equation \ref{7.3.4b}) by varying \(\alpha\) and \(\beta\) is

\[E_{trial} =-2.86035 \;E_h \nonumber \]

The deviation of energy for the optimized trial wavefunction from the experimental value (Equation \ref{exp}) is

\[ \begin{align} \left| \dfrac{E_{trial}(\alpha, \beta)-E_{\exp}}{E_{\exp}} \right| &= \left| \dfrac{-2.86035 \;E_h + 2.90372 \;E_h}{-2.90372 \;E_h} \right| \\[4pt] &= 1.49 \% \label{trial2} \end{align}       \]

Clearly introducing some electron-electron interactions into the trial wavefunction has improved the agreement between theory and experiment (Equation \ref{trial1} vs. \ref{trial2}).

### Trial Wavefunction #3: Orbital Approximation with Two Parameters

The extent of electron-electron interactions can be increased further by eliminating the first and last term in the second trial wavefunction (Equation \(\ref{7.3.4b}\)). This yields a multi-electron wavefunction of the form,

\[ | \psi (1,2) \rangle_{trial} = \exp(- \alpha r_1 )\exp(- \beta r_2 ) + \exp(- \beta r_1 )\exp(- \alpha r_2 ) \label{7.3.5}      \]

This trial wavefunction places the electrons in different scaled hydrogen 1s orbitals 100% of the time this adds further improvement in the agreement with the literature value of the ground-state energy is obtained. The variational energy obtained after minimizing Equation \(\ref{7.3.1a}\) after substituting the trial wavefunction (Equation \ref{7.3.5}) by varying \(\alpha\) and \(\beta\) is

\[ E_{trial} = -2.87566 \;E_h \nonumber \]

The deviation of energy for the optimized trial wavefunction from the experimental value (Equation \ref{exp}) is

\[ \begin{align} \left| \dfrac{ E_{trial} (\alpha,\beta)-E_{\exp}}{E_{\exp}} \right| &= \left| \dfrac{-2.87566 \;E_h + 2.90372 \;E_h}{-2.90372 \;E_h} \right| \\[4pt] &= 0.97 \%\label{trial3} \end{align}       \]

This result is within 1% of the actual ground-state energy of the helium atom.

### Trial Wavefunction #4: Approximation with Two Parameters

The third trial wavefunction, however, still rests on the orbital approximation and, therefore, does not treat electron-electron interactions adequately. Hylleraas took the calculation a step further by introducing electron-electron interactions directly into the first trial wavefunction by adding a term, \(r_{12}\), involving the inter-electron separation.

\[| \psi_{trial} (1,2) \rangle = \left(\exp[- \alpha ( r_1 + r_2 )]\right) \left(1 + \beta r_{12} \right) \label{7.3.6}       \]

In the trial multi-electron wavefunction of Equation \ref{7.3.6}, if the electrons are far apart, then \(r_{12}\) is large and the magnitude of the wavefunction increases to favor that configuration. The variational energy obtained after minimizing Equation \(\ref{7.3.1a}\) after substituting the trial wavefunction (Equation \ref{7.3.6}) by varying \(\alpha\) and \(\beta\) is

\[ E_{trial} = - 2.89112\; E_h \nonumber \]

The deviation of energy for the optimized trial wavefunction from the experimental value (Equation \ref{exp}) is

\[ \begin{align} \left| \dfrac{ E_{trial} (\alpha,\beta)-E_{\exp}}{E_{\exp}} \right| &= \left| \dfrac{- 2.89112 \;E_h + 2.90372 \;E_h}{-2.90372 \;E_h} \right| \\[4pt] &= 0.43 \% \label{trial4} \end{align}       \]

This modification of the trial wavefunction has further improved the agreement between theory and experiment to within 0.5%.

### Fifth Trial Wavefunction #5: Approximation with Three Parameters

Chandrasakar brought about further improvement by adding Hylleraas's \(r_{12}\) term to the third trial wavefunction (Equation \(\ref{7.3.5}\)) as shown here.

\[| \psi (1,2) \rangle_{trial} = \left[\exp(- \alpha r_1 )\exp(- \beta r_2 ) + \exp(- \beta r_1 )\exp(- \alpha r_2 ) \right][1 + \gamma r _{12} ] \label{7.3.7}      \]

Chandrasakar's three parameter wavefunction gives rise to a fairly complicated variational expression for ground-state energy. The variational energy obtained after minimizing Equation \(\ref{7.3.1a}\) after substituting the trial wavefunction (Equation \ref{7.3.7}) by varying \(\alpha\), \(\beta\) and \(\gamma\) is

\[ E_{trial} = -2.90143 \;E_h \nonumber \]

The deviation of energy for the optimized trial wavefunction from the experimental value (Equation \ref{exp}) is

\[ \begin{align} \left| \dfrac{ E_{trial} (\alpha, \beta, \gamma)-E_{\exp}}{E_{\exp}} \right| &= \left| \dfrac{-2.90143 + 2.90372 \;E_h}{-2.90372 \;E_h} \right| \\[4pt] &= 0.0789 \% \label{trial5} \end{align}       \]

Chandrasakar's wavefunction gives a result for helium that is within 0.07% of the experimental value for the ground-state energy.

## Summary

The purpose of this section is to examine five trial wavefunctions for the helium atom used within the Perturbation Theory and Variational method approximation. For the Variational method approximation, the calculations begin with an uncorrelated wavefunction in which both electrons are placed in a hydrogenic orbital with scale factor \(\alpha\). The next four trial functions use several methods to increase the amount of electron-electron interactions in the wavefunction. As the summary of results that is appended shows this gives increasingly more favorable agreement with the experimentally determined value for the ground-state energy of the species under study. The detailed calculations show that the reason for this improved agreement with experiment is due to a reduction in electron-electron repulsion.

Five variational method calculations that have been outlined above for the helium atom (\(Z=2\)) can be repeated for two-electron atoms (e.g., \(\ce{H^-}\), \(\ce{Li^+}\), \(\ce{Be^{2+}}\), etc). The hydride anion is a particularly interesting case because the first two trial wavefunctions do not predict a stable ion (i.e., they are poor approximations). This indicates that electron-electron interactions is an especially important issue for atoms and ions with small nuclear charge.


## 8.3: Hartree-Fock Equations are Solved by the Self-Consistent Field Method
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.03%3A_Hartree-Fock_Equations_are_Solved_by_the_Self-Consistent_Field_Method

- Show how the Hartree approximation can be used to solve for the wavefunctions and energies of multi-electron atoms.
    
- Understand the orbital approach of independent orbitals is an approximation to a mutlti-electron system with the motions of all electrons coupled together.
    
- Demonstate how the Self-Consistant Field (SCF) calculation is needed to support the Hartree approximation

The Hartree method is used to approximate the wavefunction and the energy of a quantum multi-electron system in a stationary state. This approximation assumes that the exact \(N\)-body wavefunction of the system can be approximated by a product of single-electron wavefunctions. By invoking the variational method, one can derive a set of \(N\)-coupled equations for the N spin orbitals. A solution of these equations yields the Hartree wavefunction and energy of the system. It is one step better than the "Ignorance is Bliss" approach, discussed previously, but still far from modern state-off-the-art methods.

## Unsolvable Systems

The Hamiltonian for a generic multielectron atom includes nucleus-electron attraction terms for the additional electrons with a general charge \(Z\); e.g.

\[V_{\text{nuclear-electron}}(r_1) = -\dfrac {Z}{\left\vert\mathbf{r} - \mathbf{R}\right\vert} \label{8.3.1}   \]

in atomic units with \(\left\vert\mathbf{r} - \mathbf{R}\right\vert\) is the distance between the electron and the nucleus, The Hamiltonian must also have terms for electron-electron repulsion (also in atomic units)

\[V_{\text{electron-electron}}(r_{12}) = \dfrac {1}{\left\vert \mathbf{r} - \mathbf{r}^{\prime} \right\vert} \nonumber  \nonumber \]

with \(\left\vert \mathbf{r} - \mathbf{r}^{\prime} \right\vert\) is the distance between electron 1 and electron 2. So the proper multi-electron Hamiltonian can be constructed

\[\hat {H} (r_1, r_2, ... r_n) = -\dfrac {\hbar ^2}{2m_e} \sum _i \nabla ^2_i + \sum _i V_{\text{nuclear-electron}} (r_i) + \sum _{i \ne j} V_{\text{electron-electron}} (r_{ij}) \label{8.3.3}   \]

Given what we have learned from the previous quantum mechanical systems we’ve studied, we predict that exact solutions to the multi-electron Schrödinger equation would consist of a family of multi-electron wavefunctions, each with an associated energy eigenvalue. These wavefunctions and energies would describe the ground and excited states of the multi-electron atom, just as the hydrogen wavefunctions and their associated energies describe the ground and excited states of the hydrogen atom. We would predict quantum numbers to be involved, as well.

The fact that electrons interact through their electron-electron repulsion (final term in Equation \(\ref{8.3.3}\)) means that an exact wavefunction for a multi-electron system would be a single function that depends simultaneously upon the coordinates of all the electrons; i.e., a multi-electron wavefunction:

\[|\psi (r_1, r_2, \cdots r_i) \rangle \label{8.3.4}   \]

Unfortunately, the electron-electron repulsion terms make it impossible to find an exact solution to the Schrödinger equation for many-electron atoms.

## The Hartree Approximation

The method for finding best possible one-electron wavefunctions that was published by Douglas Hartree in 1948 and improved two years later by Vladimir Fock. For the Schrödinger equation to be analytically solvable, the variables must be separable - the variables are the coordinates of the electrons. To separate the variables in a way that retains information about electron-electron interactions, the electron-electron term (Equation \(\ref{8.3.1}\)) must be approximated so it depends only on the coordinates of one electron. Such an approximate Hamiltonian can account for the interaction of the electrons in an average way. The exact one-electron eigenfunctions of this approximate Hamiltonian then can be found by solving the Schrödinger equation. These functions are the best possible one-electron functions.

The Hartree approximation starts by invoking an initial ansatz that the multi-electron wavefunction in Equation \(\ref{8.3.4}\) can be expanded as a product of single-electron wavefunctions (i.e., orbitals)

\[ | \psi(\mathbf{r}_1,\mathbf{r}_2, \ldots, \mathbf{r}_N) \rangle \approx \psi_{1}(\mathbf{r}_1)\psi_{2}(\mathbf{r}_2) \ldots \psi_{N}(\mathbf{r}_N) \nonumber  \nonumber \]

from which it follows that the electrons are independent, and interact only via the mean-field Coulomb potential. This yields one-electron Schrödinger equations of the form

\[-\dfrac{\hbar^{2}}{2m} \nabla^{2}\psi_{i}(\mathbf{r}) + V(\mathbf{r})\psi_{i}(\mathbf{r}) = \epsilon_{i}\psi_{i}(\mathbf{r}) \nonumber  \nonumber \]

or

\[H_e(r) \psi_{i}(\mathbf{r}) = \epsilon_{i}\psi_{i}(\mathbf{r}) \nonumber  \nonumber \]

where \(V(r)\) is the potential in which the electron moves; this includes both the nuclear-electron interaction

\[V_{nucleus}(\mathbf{r}) = -Ze^{2}\sum_{R} \dfrac{1}{\left\vert\mathbf{r} - \mathbf{R}\right\vert} \nonumber  \nonumber \]

and the mean field arising from the \(N-1\) other electrons. We smear the other electrons out into a smooth negative charge density \(\rho(\mathbf{r}')\) leading to a potential of the form

\[V_{electron}(\mathbf{r}) = -e\int d\mathbf{r}^{\prime} \rho(\mathbf{r}^{\prime}) \dfrac{1}{\left\vert \mathbf{r} - \mathbf{r}^{\prime} \right\vert} \nonumber  \nonumber \]

where

\[\rho(\mathbf{r}) = \sum_{i}^{\text{occupied}}\vert\psi(\mathbf{r})\vert^{2}. \nonumber \]

The sum over runs over all occupied states; i.e., only the states of electrons that exist in the atom. The wavefunctions that from this approach with the Hamiltonian \(H_e(r)\) involve possess three kinds of energies discussed below.

 

The total energy \(\epsilon_j\) of the orbital \(\phi_j\), is the sum of the above three contributions:

    
- Kinetic Energy:  The Kinetic energy of the electron has an average value is computed by taking the expectation value of the kinetic energy operator \[\dfrac{- \hbar^2}{2m} \nabla^2 \nonumber \] with respect to any particular solution \(\phi_j(r)\) to the Schrödinger equation: \[KE = \langle\phi_j| \dfrac{- \hbar^2}{2m} \nabla^2 |\phi_j\rangle \nonumber \]
    
- Nuclear-Electron Coulombic Attraction Energy:  Coulombic attraction energy with the nucleus of charge \(Z\): \[\langle\phi_j| \dfrac{-Z e^2}{\left\vert\mathbf{r} - \mathbf{R}\right\vert} |\phi_j\rangle \nonumber \]
    
- Electron-Electron Coulombic Repulsion Energy:  Coulomb repulsion energies with all of the \(N-1\) other electrons, which are assumed to occupy other atomic orbitals denoted \(\phi_K\), with this energy computed as \[\sum_{j\neq k} \langle\phi_j(r) \phi_k(r’) |\dfrac{e^2}{|r-r’|} | \phi_j(r) \phi_k(r’)\rangle.\label{8.3.8}   \] The Dirac notation \(\langle\phi_j(r) \phi_k(r’) |\dfrac{e^2}{|r-r’|} | \phi_j(r) \phi_k(r’)\rangle\) is used to represent the two-electron (six-dimensional) Coulomb integral \[J_{j,k} = \int |\phi_j(r)|^2 |\phi_k(r’)|^2 \dfrac{e^2}{r-r'} dr dr’ \nonumber  \nonumber \] that describes the Coulomb repulsion between the charge density \(|\phi_j(r)|^2\) for the electron in \(\phi_j\) and the charge density \(|\phi_k(r’)|^2\) for the electron in \(\phi_k\). Of course, the sum over \(k\) must be limited to exclude \(k=j\) to avoid counting a “self-interaction” of the electron in orbital \(\phi_j\) with itself.

Adding these all together to get the total energy \(\epsilon_j\) of the orbital \(\phi_j\):

\[\epsilon_J = \langle\phi_j| \dfrac{- \hbar^2}{2m} \nabla^2 |\phi_j\rangle + \langle\phi_j| \dfrac{-Z e^2}{\left\vert\mathbf{r} - \mathbf{R}\right\vert} |\phi_j\rangle + \sum_{j\neq k} \langle\phi_j(r) \phi_k(r’) |\dfrac{e^2}{|r-r’|} | \phi_j(r) \phi_k(r’)\rangle. \nonumber  \nonumber \]

This treatment of the electrons and their orbitals is referred to as the Hartree-level of theory.

When screened hydrogenic atomic orbitals are used to approximate the \(\phi_j\) and \(\phi_K\) orbitals, the resultant \(\epsilon_J\) values do not produce accurate predictions. For example, the negative of \(\epsilon_J\) should approximate the ionization energy for removal of an electron from the orbitals \(\phi_j\). Such ionization potentials (IP s) can be measured, and the measured values do not agree well with the theoretical values when a crude screening approximation is made for the atomic orbitals.

## The Self-Consistant Field (SCF) Approach to the Variational Method

The Hartree Equations are nonlinear and must be solved iteratively. This is because if particles interact, that interaction must be in the Hamiltonian. So until we know where the particles are, we cannot write down the Hamiltonian, but until we know the Hamiltonian, we cannot tell where the particles are.

The idea is to solve the Schrödinger equation for an electron moving in the potential of the nucleus and all the other electrons. We start with a guess for the trial electron charge density, solve N/2 one-particle Schrödinger equations (initially identical) to obtain N electron wavefunctions. Then we construct the potential for each wavefunction from that of the nucleus and that of all the other electrons, symmetrize it, and solve the N/2 Schrödinger equations again. This method is ideal for a computer, because it is easily written as an algorithm (Figure 8.3.1
).

Figure 8.3.1
: Algorithm for Self-consistent field theory.

Although we are concerned here with atoms, the same methodology is used for molecules or even solids (with appropriate potential symmetries and boundary conditions). This is a variational method, so wherever we refer to wavefunctions, we assume that they are expanded in some appropriate basis set.

Fock improved on Hartree’s method by using proper "antisymmetrized wavefunctions" (called the Hartree-Fock method) instead of simple one-electron wavefunctions.

 

The hydrogen-like orbitals provide qualitative descriptions of orbitals of atoms with more than a single electron. By introducing the concept of screening as a way to represent the repulsive interactions among the electrons of an atom, an effective nuclear charge \(Z_{\rm eff}\) can be used in place of \(Z\) in the hydrogenic \(\psi_{n,l,m}\) and \(E_{n,l}\) formulas to generate approximate atomic orbitals to be filled by electrons in a many-electron atom. For example, in the crudest approximation of a carbon atom, the two \(1s\) electrons experience the full nuclear attraction so \(Z_{\rm eff} =6\) for them, whereas the \(2s\) and \(2p\) electrons are screened by the two \(1s\) electrons, so \(Z_{\rm eff}= 4\) for them. Within this approximation, one then occupies two \(1s\) orbitals with \(Z=6\), two \(2s\) orbitals with \(Z=4\) and two \(2p\) orbitals with \(Z=4\) in forming the full six-electron product wavefunction of the lowest-energy state of carbon

\[ | \psi(1, 2, …, 6) \rangle = | \psi_{1s}(1) \psi_{1s}(2) \psi_{2s}(3) \ldots \psi_{1p}(6) \rangle . \label{8.3.6}   \]

However, such approximate orbitals are not sufficiently accurate to be of use in quantitative simulations of atomic and molecular structure. In particular, their energies do not properly follow the trends in atomic orbital (AO) energies that are taught in introductory chemistry classes (Figure 8.3.2
).

Figure 8.3.2
: Energies of Atomic Orbitals as Functions of the number of electrons in Neutral Atoms. (CC BY 4.0; Delmar Larsen).

For example, the relative energies of the \(3d\) and \(4s\) orbitals are not adequately described in a model that treats electron repulsion effects in terms of a simple screening factor. So, now it is time to examine how we can move beyond the screening model and take the electron repulsion effects, which cause the inter-electronic couplings that render the Schrödinger equation insolvable, into account in a more reliable manner.


## 8.4: An Electron has an Intrinsic Spin Angular Momentum
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.04%3A_An_Electron_has_an_Intrinsic_Spin_Angular_Momentum

- Understand the forth quantum number for electrons - spin.
    
- Understand how spin is connected to magnetic properties of the electrons and atoms.
    
- Understand how to break degeneracy via externally applied magnetic fields in electrons and atoms.

Imagine doing a hypothetical experiment that would lead to the discovery of electron spin. Your laboratory has just purchased a microwave spectrometer with variable magnetic field capacity. We try the new instrument with hydrogen atoms using a magnetic field of 104 Gauss and look for the absorption of microwave radiation as we scan the frequency of our microwave generator (Figure 8.4.1
).

Figure 8.4.1
: Schematic diagram of a microwave spectrometer with the sample in a variable magnetic field. The strength of the magnetic field is set, and the sample’s absorption of microwave photons is measured for a range of microwave photon energies (or frequencies). (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

Finally we see absorption at a microwave photon frequency of \(28 \times 10^9\, Hz\) (28 gigahertz). This result is really surprising from several perspectives. Each hydrogen atom is in its ground state, with the electron in a 1s orbital. The lowest energy electronic transition that we predict based on existing theory (the electronic transition from the ground state (\(\psi _{100}\) to \(\psi _{21m}\)) requires an energy that lies in the vacuum ultraviolet (the lower Lyman line at 121 nm), not the microwave, region of the spectrum. Furthermore, when we vary the magnetic field we note that the frequency at which the absorption occurs varies in proportion to the magnetic field.

## The Zeeman Effect: Breaking Degeneracies with Magnetic Fields

Magnetism results from the circular motion of charged particles. This property is demonstrated on a macroscopic scale by making an electromagnet from a coil of wire and a battery. Electrons moving through the coil produce a magnetic field, which can be thought of as originating from a magnetic dipole or a bar magnet. Electrons in atoms also are moving charges with angular momentum so they too produce a magnetic dipole, which is why some materials are magnetic. A magnetic dipole interacts with a magnetic field, and the energy of this interaction is given by the scalar product of the magnetic dipole moment, and the magnetic field, \(\vec{B}\).

\[E_B = -\vec{\mu}_m \cdot \vec{B} \label {8.4.0}   \]

Pieter Zeeman was one of the first to observe the splittings of spectral lines in a magnetic field caused by this interaction. Consequently such splittings are known as the Zeeman effect. (Figure 8.4.2
). The expectation value calculated for the total energy in this case is the sum of the energy in the absence of the field, \(E_n\), plus the Zeeman energy:

\[\begin{align} \left \langle E \right \rangle &= E_n + \dfrac {e \hbar B_z m_l}{2m_e} \\[4pt] &= E_n + \mu _B B_z m_l \label {8.4.13} \end{align}   \]

The factor

\[ \dfrac {e \hbar}{2m_e} = - \gamma _e \hbar = \mu _B \label {8.4.14}   \]

defines the constant \(\mu _B\), called the Bohr magneton, which is taken to be the fundamental magnetic moment. It has units of \(9.2732 \times 10^{-21}\) erg/Gauss or \(9.2732 \times 10^{-24}\) Joule/Tesla. This factor will help you to relate magnetic fields, measured in Gauss or Tesla, to energies, measured in ergs or Joules, for any particle with a charge and mass the same as an electron.

Equation \ref{8.4.13} demonstrates that that \(m_l\) quantum number degeneracy of the hydrogen atom is removed by the externally applied magnetic field. For example, the three hydrogen atom eigenstates \(|\psi _{211} \rangle\), \(|\psi _{21-1} \rangle\), and \(|\psi _{210} \rangle \) are degenerate in zero magnetic field, but have different energies in an externally applied magnetic field (Figure 8.4.2
).

Figure 8.4.2
: The Zeeman effect for the \(2s \rightarrow 1s\) transition. Emission when an electron switches from a 2p orbital to a 1s orbital occurs at only one energy in the absence of a magnetic field, but can occur at three different energies in the presence of a magnetic field. (CC BY-NC; Ümit Kaya via LibreTexts)

The \(m_l = 0\) state, for which the component of angular momentum and hence also the magnetic moment in the external field direction is zero, experiences no interaction with the magnetic field. The \(m_l = +1\) state, for which the angular momentum in the z-direction is +ħ and the magnetic moment is in the opposite direction, against the field, experiences a raising of energy in the presence of a field. Maintaining the magnetic dipole against the external field direction is like holding a small bar magnet with its poles aligned exactly opposite to the poles of a large magnet. It is a higher energy situation than when the magnetic moments are aligned with each other.

## Electron Spin and the Stern-Gerlach Experiment

To discover new things, experimentalists sometimes must explore new areas in spite of contrary theoretical predictions. Our theory of the hydrogen atom at this point gives no reason to look for absorption in the microwave region of the spectrum. By doing the crazy experiment outlines above, we discovered that when an electron is in the \(|1s \rangle\) orbital of the hydrogen atom, there are two different states that have the same energy. When a magnetic field is applied, this degeneracy is removed, and microwave radiation can cause transitions between the two states. In the rest of this section, we see what can be deduced from this experimental observation. This experiment actually could be done with electron spin resonance spectrometers available today (Figure 8.4.1
). To explain our observations, a new model for the hydrogen atom. Our original model for the hydrogen atom accounted for the motion of the electron and proton in our three-dimensional world; the new model needs something else that can give rise to an additional Zeeman-like effect. We need a charged particle with angular momentum to produce a magnetic moment, just like that obtained by the orbital motion of the electron. We can postulate that our observation results from a motion of the electron that was not considered in the last section - electron spin. We have a charged particle spinning on its axis. We then have charge moving in a circle, angular momentum, and a magnetic moment, which interacts with the magnetic field and gives us the Zeeman-like effect that we observed (Figure 8.4.2
).

Figure 8.4.2
: Stern–Gerlach experiment: silver atoms travel through an inhomogeneous magnetic field and are deflected up or down depending on their spin. (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

In 1920, Otto Stern and Walter Gerlach designed an experiment, which unintentionally led to the discovery that electrons have their own individual, continuous spin even as they move along their orbital of an atom. Today, this electron spin is indicated by the fourth quantum number, also known as the Electron Spin Quantum Number and denoted by \(m_s\). In 1925, Samuel Goudsmit and George Uhlenbeck made the claim that features of the hydrogen spectrum that were unexamined might by explained by assuming electrons act as if it has a spin, which can be denoted by an arrow pointing up, which is +1/2, or an arrow pointing down, which is -1/2. The Stern and Gerlach experiment which demonstrated this was done with a beam of vaporized silver atoms that split into two beams after passing through a magnetic field (Figure 8.4.2
). An explanation of this is that an electron has a magnetic field due to its spin. When electrons that have opposite spins are put together, there is no net magnetic field because the positive and negative spins cancel each other out. The silver atom used in the experiment has a total of 47 electrons, 23 of one spin type, and 24 of the opposite. Because electrons of the same spin cancel each other out, the one unpaired electron in the atom will determine the spin.

## Spin Eigenstates and Eigenvalues

To describe electron spin from a quantum mechanical perspective, we must have spin wavefunctions and spin operators. The properties of the spin states are deduced from experimental observations and by analogy with our treatment of the states arising from the orbital angular momentum of the electron. The important feature of the spinning electron is the spin angular momentum vector, which we label \(S\) by analogy with the orbital angular momentum \(L\). We define spin angular momentum operators with the same properties that we found for the rotational and orbital angular momentum operators. After all, angular momentum is angular momentum, no matter if it is orbital or spin in nature.

We found that

\[ \hat {L}^2 | Y^{m_l} _l \rangle = l(l + 1) \hbar^2 | Y^{m_l}_l \rangle \nonumber  \nonumber \]

so by analogy for the spin states, we must have

\[ \hat {S}^2 | \sigma ^{m_s} _s \rangle = s( s + 1) \hbar ^2 | \sigma ^{m_s}_s \rangle \nonumber  \nonumber \]

where \(\sigma\) is a spin wavefunction with quantum numbers \(s\) and \(m_s\) that obey the same rules as the quantum numbers \(l\) and \(m_l\) associated with the spherical harmonic wavefunction \(Y\). We also found the project of the orbital angular momentum on the z-axis is

\[ \hat {L}_z | Y^{m_l}_l \rangle = m_l \hbar | Y^{m_l}_l \rangle \nonumber  \nonumber \]

so by analogy, we must have a similar projection for the spin angular momentum:

\[ \hat {S}_z | \sigma ^{m_s}_s \rangle = m_s \hbar | \sigma ^{m_s}_s \rangle \label {8.4.4}   \]

Since \(m_l\) ranges in integer steps from \(-l\) to \(+l\), also by analogy \(m_s\) ranges in integer steps from \(-s\) to \(+s\). In our hypothetical experiment, we observed one absorption transition, which means there are two spin states. Consequently, the two values of \(m_s\) must be \(+s\) and \(-s\), and the difference in \(m_s\) for the two states, labeled f and i below, must be the smallest integer step, i.e., 1. The result of this logic is that

\[\begin{align} m_{s,f} - m_{s,i} &= 1 \nonumber\\[4pt] (+s) - (-s) &= 1 \nonumber\\[4pt] 2s &= 1 \nonumber\\[4pt] s &= \dfrac {1}{2} \label {8.4.5} \end{align}   \]

Therefore our conclusion is that the magnitude of the spin quantum number is 1/2 and the values for \(m_s\) are +1/2 and -1/2. The two spin states correspond to spinning clockwise and counter-clockwise with positive and negative projections of the spin angular momentum onto the z-axis (Figure 8.4.3
). The state with a positive projection, \(m_s\) = +1/2, is called \(\alpha\); the other is called \(\beta\). These spin states are arbitrarily labeled \(\alpha\) and \(\beta\), and the associated spin wavefunctions also are designated by \(|\alpha \rangle \) and \(| \beta \rangle\).

Figure 8.4.3
: Electron Spin. In a magnetic field, an electron has two possible orientations with different energies, one with spin up, aligned with the magnetic field, and one with spin down, aligned against it. All other orientations are forbidden. (CC BY-SA-NC 3.0; Anonymous).

From Equation \(\ref{8.4.4}\), the magnitude of the z-component of spin angular momentum, \(S_z\), is given by

\[S_z = m_s \hbar \label {8.4.6}   \]

so the value of \(S_z\) is \(+ħ/2\) for spin state \(\alpha\) and \(-ħ/2\) for spin state \(\beta\). Hence, we conclude that the \(\alpha\) spin state, where the magnetic moment is aligned against the external field direction, has a greater energy than the \(\beta\) spin state.

##### Electrons are not Actually Spinning

Electron's hypothetical surface would have to be moving faster than the speed of light for it to rotate quickly enough to produce the observed angular momentum. Hence, an electron is not simply a spinning ball or ring and electron spin appears to be an intrinsic angular moment of the particle rather than a consequence of the rotation of a charge particle like Figure 8.4.3
 suggests. Despite this, the term "electron spin" persists in quantum vernacular.

 

Even though we do not know their functional forms, the spin wavefunctions are taken to be normalized and orthogonal to each other.

\[ \int \alpha ^* \alpha \,d \tau _s = \int \beta ^* \beta \,d \tau _s = 1 \label {8.4.7a}   \]

or in braket notation

\[ \langle \alpha | \alpha \rangle = \langle \beta | \beta \rangle =1 \label{8.4.7b}   \]

and

\[ \int \alpha ^* \beta\, d \tau _s = \int \beta ^* \alpha\, d \tau _s = 0 \label {8.4.8a}   \]

or in braket notation

\[ \langle \alpha | \beta \rangle = \langle \alpha | \beta \rangle = 0 \label{8.4.8b}   \]

where the integral is over the spin variable \(\tau _s\).

Now let's apply these deductions to the experimental observations in our hypothetical microwave experiment in Figure 8.4.1
. We can account for the frequency of the transition (\(\nu\)= 28 gigahertz) that was observed in this hypothetical experiment in terms of the magnetic moment of the spinning electron and the strength of the magnetic field. The photon energy, \(h \nu\), is given by the difference between the energies of the two states, \(E_{\alpha}\) and \(E_{\beta}\)

\[\begin{align} \Delta E &= h \nu \\[4pt] &= E_{\alpha} - E_{\beta} \label {8-49}\end{align}   \]

The energies of these two states consist of the sum of the energy of an electron in a 1s orbital, \(E_{1s}\), and the energy due to the interaction of the spin magnetic dipole moment of the electron, \(\mu _s\), with the magnetic field, \(B\).

Figure 8.4.4
: Absorption of a photon to cause a transition from the \(\beta\) to the \(\alpha\) state. (CC BY-NC; Ümit Kaya via LibreTexts)

The two states with distinct values for spin magnetic moment \(\mu _s\) are denoted by the subscripts \(\alpha\) and \(\beta\) (the spin version of Equation \ref{8.4.0}.

\[ \begin{align*} E_{\alpha} &= E_{1s} - \mu _{s,\alpha} \cdot B  \\[4pt] E_{\beta} &= E_{1s} - \mu _{s,\beta} \cdot B  \end{align*}  \nonumber \]

Substituting the two equations above into the expression for the photon (Equation \ref{8-49}) energy gives

\[\begin{align} h \nu &= E_{\alpha} - E_{\beta} \\[4pt] &= (E_{1s} - \mu _{s, \alpha} \cdot B) - (E_{1s} - \mu_{s,\beta} \cdot B) \label {8-52} \\[4pt] &= ( \mu _{s, \beta} - \mu _{s, \alpha}) \cdot B \label{8-53} \end{align}   \]

Again by analogy with the orbital angular momentum and magnetic moment discussed above, we take the spin magnetic dipole of each spin state, \(\mu _{s, \alpha}\) and \(\mu _{s, \beta}\), to be related to the total spin angular momentum of each state, \(S_{\alpha}\) and \(S_{\beta}\), by a constant spin gyromagnetic ratio, \(\gamma _s\), as shown below.

\[ \mu _s = \gamma _s S \nonumber \]

or each of the two states

\[\mu _{s, \alpha} = \gamma _s S_\alpha \nonumber \]

\[\mu _{s, \beta} = \gamma _s S_\beta \nonumber  \nonumber \]

With the magnetic field direction defined as \(z\), the scalar product in Equation \ref{8-53} becomes a product of the z-components of the spin angular momenta, \(S_{z, \alpha}\) and \(S_{z, \beta}\), with the external magnetic field.

Inserting the values for \(S_{z,\alpha} = +\dfrac {1}{2} \hbar \) and \( S_{z, \alpha} = -\dfrac {1}{2} \hbar\) from Equation \ref{8.4.6} and rearranging Equation \ref{8-53} yields

\[ \dfrac {h \nu}{B} = - \gamma _s \hbar \nonumber  \nonumber \]

Calculating the ratio \(\dfrac {h \nu}{B}\) from our experimental results, \(\nu = 28 \times 10^9\, Hz\) when \(B = 10^4\, gauss\), gives us a value for

\[- \gamma_s \hbar = 18.5464 \times 10^{-21}\, erg/gauss. \nonumber \]

This value is about twice the Bohr magneton,\(-\gamma _e \hbar \), found in Equation \ref{8.4.14} i.e. \(\gamma _s \hbar = 2.0023, \gamma _e \hbar\), or

\[\gamma _s = 2.0023 \gamma _e \label   \nonumber \]

The factor of 2.0023 is called the g-factor and accounts for the deviation of the spin gyromagnetic ratio from the value expected for orbital motion of the electron. In other words, it accounts for the spin transition being observed where it is instead of where it would be if the same ratio between magnetic moment and angular momentum held for both orbital and spin motions. The value 2.0023 applies to a freely spinning electron; the coupling of the spin and orbital motion of electrons can produce other values for \(g\).

 

Carry out the calculations that show that the g-factor for electron spin is 2.0023.

Interestingly, the concept of electron spin and the value g = 2.0023 follow logically from Dirac's relativistic quantum theory, which is beyond the scope of this discussion. Electron spin was introduced here as a postulate to explain experimental observations. Scientists often introduce such postulates parallel to developing the theory from which the property is naturally deduced.


## 8.5: Wavefunctions must be Antisymmetric to Interchange of any Two Electrons
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.05%3A_Wavefunctions_must_be_Antisymmetric_to_Interchange_of_any_Two_Electrons

- Interprete the consequence of exchanging two electrons in a multi-electron atom on the wavelengths
    
- Connect the Pauli’s Exclusion Principle to the permutation symmetry of multi-electron atoms

Quantum mechanics allows us to predict the results of experiments. If we conduct an experiment with indistinguishable particles a correct quantum description cannot allow anything which distinguishes between them. For example, if the wavefunctions of two particles overlap, and we detect a particle, which one is it? The answer to this is not only that we do not know, but that we cannot know. Quantum mechanics can only tell us the probability of finding a particle in a given region. The wavefunction must therefore describe both particles.

The Schrödinger equation for the helium atom is then:

\[ \left[ - \dfrac{\hbar^2}{2m} ( \nabla^2_1 + \nabla^2_1 ) - V(\mathbf{r}_1) - V(\mathbf{r}_2) + V_{12}(\mathbf{r}_1,\mathbf{r}_2) \right ] \psi(\mathbf{r}_1, \mathbf{r}_2) = E\psi(\mathbf{r}_1, \mathbf{r}_2) \nonumber \]

where the subscripts label each particle, and there are six coordinates, three for each particle. While \(|\psi(\mathbf{r}_1, \mathbf{r}_2) \rangle \) is a six dimensional wavefunction (three for each electron) and contains all the information we can measure (a Postulate of Quantum Mechanics), it only provide the probability of finding the electron at a specific volume element, and does not tell us which particle is which (e.g., is it electon \(1\) or electron \(2\)?).

What basis states would be appropriate for \(|\psi \rangle\)? If we consider the orbital approximation that uses a product wavefunction

\[|\psi(\mathbf{r}_1, \mathbf{r}_2) \rangle = |\varphi_a (\mathbf{r}_1) \rangle | \varphi_ b(\mathbf{r}_2)\rangle \nonumber \]

where \( | \varphi_a(\mathbf{r}_1)\rangle\) and \( | \varphi_b(\mathbf{r}_2)\rangle\) are one-particle spin-orbitals (with both spin and spatial components) of atoms 1 and 2. This approximation allows us to separate the two particle equation into two one-electron equations:

\[ \left[ - \dfrac{\hbar^2}{2m} \nabla^2_1 + V(\mathbf{r}_1) \right ] |\varphi_a(\mathbf{r}_1) \rangle = E|\varphi_a(\mathbf{r}_1) \rangle \nonumber \]

\[ \left[ - \dfrac{\hbar^2}{2m} \nabla^2_2 + V(\mathbf{r}_2) \right ] |\varphi_b(\mathbf{r}_2) \rangle= E|\varphi_a(\mathbf{r}_2) \rangle \nonumber \]

provided that the particles do not interact (e.g., \(\nabla^2_1 \) does not act on \(|\varphi_b(\mathbf{r}_2)\rangle\) and \(V_{12} = 0\)).

Unfortunately, by doing this we have introduced unphysical labels to the indistinguishable particles. And this is wrong: the effect of it is that the particles do not interfere with each other because they are in different dimensions (six dimensional space - remember?). When we construct a two particle wavefunction out of two one-particle wavefunctions we must be ensure that the probability density (the measurable quantity \(|\psi|^2\)) is independent of the artificial labels.

## The Exchange Operator

We can deepen our understanding of the quantum mechanical description of multi-electron atoms by examining the concepts of electron indistinguishability and the Pauli Exclusion Principle in detail. We will use the following statement as a guide to keep our explorations focused on the development of a clear picture of the multi-electron atom: “When a multi-electron wavefunction is built as a product of single-electron wavefunctions, the corresponding concept is that exactly one electron’s worth of charge density is described by each atomic spin-orbital.”

A subtle, but important part of the conceptual picture, is that the electrons in a multi-electron system are not distinguishable from one another by any experimental means. Since the electrons are indistinguishable, the probability density we calculate by squaring the modulus of our multi-electron wavefunction also cannot change when the electrons are interchanged (permuted) between different orbitals. In general, if we interchange two identical particles, the world does not change. As we will see below, this requirement leads to the idea that the world can be divided into two types of particles based on their behavior with respect to permutation or interchange.

In order for the probability density to remain unchanged when two particles are permuted, the wavefunction itself can change only by a factor of \(e^{i\varphi}\), which represents a complex number, when the particles described by that wavefunction are permuted. As we will show below, the \(e^{i\varphi}\) factor is possible because the probability density depends on the absolute square of the function and all expectation values involve \(\psi \psi ^*\). Consequently \(e^{i\varphi}\) disappears in any calculation that relates to the real world because \(e^{i\varphi} e^{-i\varphi} = 1\).

We could symbolically write an approximate two-particle wavefunction as \(\psi (\mathbf{r}_1, \mathbf{r}_2)\). This could be, for example, a two-electron wavefunction for helium. To exchange the two particles, we simply substitute the coordinates of particle 1 (\(\mathbf{r}_1\)) for the coordinates of particle 2 (\(\mathbf{r}_2\)) and vice versa, to get the new wavefunction \(\psi (\mathbf{r}_1, \mathbf{r}_2)\). This new wavefunction must have the property that

\[|\psi (\mathbf{r}_1, \mathbf{r}_2)|^2 = \psi (\mathbf{r}_2, \mathbf{r}_1)^*\psi (\mathbf{r}_2, \mathbf{r}_1) = \psi (\mathbf{r}_1, \mathbf{r}_2)^* \psi (\mathbf{r}_1, \mathbf{r}_2) \label {8.5.1}   \]

since the probability density of the electrons in the atom does not change upon permutation of the electrons.

 

Permute the electrons the product function for He wavefunction:

\[ \psi (\mathbf{r}_1,\mathbf{r}_2) \rangle = | \varphi_{1s}(\mathbf{r}_1) \rangle | \varphi_{1s}(\mathbf{r}_2) \rangle \nonumber \]

Equation \(\ref{8.5.1}\) will be true only if the wavefunctions before and after permutation are related by a factor of \(e^{i\varphi}\),

\[\psi (\mathbf{r}_1, \mathbf{r}_2) = e^{i\varphi} \psi (\mathbf{r}_1, \mathbf{r}_2) \label {8.5.2}   \]

so that

\[ \left ( e^{-i\varphi} \psi (\mathbf{r}_1, \mathbf{r}_2) ^*\right ) \left ( e^{i\varphi} \psi (\mathbf{r}_1, \mathbf{r}_2) ^*\right ) = \psi (\mathbf{r}_1 , \mathbf{r}_2 ) ^* \psi (\mathbf{r}_1 , \mathbf{r}_2) \label {8.5.3}   \]

If we exchange or permute two identical particles twice, we are (by definition) back to the original situation. If each permutation changes the wavefunction by \(e^{i \varphi}\), the double permutation must change the wavefunction by \(e^{i\varphi} e^{i\varphi}\). Since we then are back to the original state, the effect of the double permutation must equal 1; i.e.,

\[e^{i\varphi} e^{i\varphi} = e^{i 2\varphi} = 1 \label {8.5.4}   \]

which is true only if \(\varphi = 0 \) or an integer multiple of \(\pi\). The requirement that a double permutation reproduce the original situation limits the acceptable values for \(e^{i\varphi}\) to either +1 (when \(\varphi = 0\)) or -1 (when \(\varphi = \pi\)). Both possibilities are found in nature.

 

Use Euler’s Equality

\[e^{i\pi} + 1=0 \nonumber \]

to show that \(e^{i 2\varphi} = 1\) when \(\varphi = 0\) or \(n \pi\) and consequently \(e^{i \varphi} = \pm 1\).

We can introduce the exchange operator \(\hat{P}_{12}\): an operator which permutes the labels of the particles in a multi-particle wavefucntion. This is a rather strange operator, because it only changes the unphysical labels which we have attached to the one-particle wavefunctions in order to make the maths more easy. For a meaningful solution we must have a wavefunction which has a probability amplitude unchanged by \(\hat{P}_{12}\): it must be either symmetric or antisymmetric with respect to exchange:

\[\hat{P}_{12} |\psi(\mathbf{r}_1, \mathbf{r}_2) \rangle = \pm |\psi(\mathbf{r}_2, \mathbf{r}_1) \rangle \label{exchange}   \]

 

Physical solutions must be eigenfunctions of \(\hat{P}_{12}\) (i.e., \(\hat{H}\) and \(\hat{P_{12}}\) commute). Moveover, Equation \ref{exchange} argues that the eigenvalues of the Exchange Operator are either +1 (bosons) or −1 (fermions).

Bosons

Wavefunctions for which \(e^{i \varphi} = +1\) are defined as symmetric with respect to permutation, because the wavefunction is identical before and after a single permutation. Wavefunctions that are symmetric with respect to interchange of the particles obey the following mathematical relationship,

\[\hat{P}_{12} |\psi(\mathbf{r}_1, \mathbf{r}_2) \rangle = + |\psi(\mathbf{r}_2, \mathbf{r}_1) \rangle \nonumber \]

The behavior of some particles requires that the wavefunction be symmetric with respect to permutation. These particles are called bosons and have integer spin such as deuterium nuclei, photons, and gluons.

Fermions

The behavior of other particles requires that the wavefunction be antisymmetric with respect to permutation \((e^{i\varphi} = -1)\). A wavefunction that is antisymmetric with respect to electron interchange is one whose output changes sign when the electron coordinates are interchanged, as shown below.

\[\hat{P}_{12} |\psi(\mathbf{r}_1, \mathbf{r}_2) \rangle = - |\psi(\mathbf{r}_2, \mathbf{r}_1) \rangle \nonumber \]

These particles are called fermions and have half-integer spin and include electrons, protons, and neutrinos. Since electrons are fermion, any wavefunction used to describe multiple electrons must be antisymmetric with respect to permutation of the electrons. The requirement that the wavefunction be antisymmetric applies to all multi-electron functions \(\psi (\mathbf{r}_1, \mathbf{r}_2, \cdots r_i)\), including those approximated as products of single electron functions

\[| \psi (\mathbf{r}_1, \mathbf{r}_2, \cdots r_i) \rangle \approx \varphi _a (\mathbf{r}_1) \varphi _b (\mathbf{r}_2) \cdots \varphi _i (r_i) \label{Product}   \]

 

What is meant by the term permutation symmetry?

 

Explain why the product function \(\varphi (\mathbf{r}_1) \varphi (\mathbf{r}_2)\) could describe two bosons (deuterium nuclei), but can not describe two fermions (e.g. electrons).

    Answer
    
    
Because if we switch \(\mathbf{r}_1\) and \(\mathbf{r}_2\), the product function becomes \(φ(r_2)φ(r_1)\), which is equal to \(φ(r_1)φ(r_2)\), which is consistent with the wavefunctions of bosons, because boson wavefunctions are symmetric. However, fermion wavefunctions are antisymmetric, which means that if switch r1 and r2, the result should be -1×the original wavefunction. Therefore, the product function \(φ(r_1)φ(r_2)\) cannot describe fermions.
    

## The Pauli’s Exclusion Principle

Any physically meaningful Hamiltonian must commute with \(\hat{P}_{12}\), otherwise \(\hat{H}\) and \(\hat{P}_{12}\) could not have common eigenfunctions and the system could not remain in an eigenstate of exchange. A simple product wavefunction like that in Equation \(\ref{Product}\) does not satisfy this (unless \( \varphi_a = \varphi_b\)). A linear combination of all permutations is required to satisfy indistinguishability constraints.

For a two particle system (e.g., Helium) there is the asymmetric combination

\[|\psi^{−} \rangle = \dfrac{1}{\sqrt{2}} |\varphi_a(\mathbf{r}_1)\varphi_b(\mathbf{r}_2) − \varphi_a(\mathbf{r}_2)\varphi_b(\mathbf{r}_1) \rangle \label{ASym}   \]

and symmetric combination

\[ |\psi^{+} \rangle = C_{ab} |\varphi_a(\mathbf{r}_1)\varphi_b(\mathbf{r}_2) + \varphi_a(\mathbf{r}_2)\varphi_b(\mathbf{r}_1) \rangle + C_{aa} |\varphi_a(\mathbf{r}_2)\varphi_a(\mathbf{r}_1) \rangle + C_{bb}|\varphi_b(\mathbf{r}_2)\varphi_b(\mathbf{r}_1) \rangle \label{Sym}   \]

where the \(C_{ab}\) terms are expansion and normalization parameters.

Note that the antisymmetric combination (Equation \(\ref{ASym}\)) cannot include terms where both particles are in the same state (spin-orbital), but there are three possibilities for the symmetric state (Equation \(\ref{Sym}\)).

Although any linear combinations of \(C_{ab}\), \(C_{bb}\), and \(C_{aa}\) in Equation \(\ref{Sym}\) is possible, there are three limiting expressions for possible symmetric combinations:

\[ \begin{align} |\psi^{+i}_1 \rangle &= C_{ab} |\varphi_a(\mathbf{r}_1)\varphi_b(\mathbf{r}_2) + \varphi_a(\mathbf{r}_2)\varphi_b(\mathbf{r}_1) \rangle \\[4pt] |\psi^{+i}_2 \rangle &=C_{aa} |\varphi_a(\mathbf{r}_2)\varphi_a(\mathbf{r}_1) \rangle \\[4pt] |\psi^{+i}_3 \rangle &= C_{bb}|\varphi_b(\mathbf{r}_2)\varphi_b(\mathbf{r}_1) \rangle \end{align} \nonumber \]

If \(\varphi_a(\mathbf{r}_1) = \varphi_a(\mathbf{r}_2)\), then \(|\varphi^{−i} \rangle= 0\). Thus there is no possible antisymmetric combination involving electrons in the same state (spin-orbit). This is the Pauli exclusion principle.

Figure 8.5.1
: The 1s and 2s subshells for beryllium atoms can hold only two electrons and when filled, since each electrons is described by a specific spin-orbital and each orbital (spatial) can hold either an \(\alpha\) or a \(\beta\) electron (i.e., they must have opposite spins). Otherwise they will have the same four quantum numbers, in violation of the Pauli Exclusion Principle.

The Pauli Exclusion Principle argues that two electrons could not be described by the same spin-orbital. To see the relationship between this statement and the requirement that the wavefunction be antisymmetric for electrons, try to construct an anti-symmetric wavefunction for two electrons that are described by the same spin-orbital

\[ |\varphi_b(\mathbf{r}_1) \rangle =\varphi_a(\mathbf{r}_2)\rangle \nonumber \]

For example, if this were the case for the anti-symmetric combination for helium (Equation \(\ref{ASym}\)), then the wavefunction collapses to zero. We can only constructs wavefunctions that are antisymmetric with respect to permutation symmetry only if each electron is described by a different function.

The Pauli Exclusion Principle is simply the requirement that the wavefunction be antisymmetric for electrons, since they are fermions.


## 8.6: Antisymmetric Wavefunctions can be Represented by Slater Determinants
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.06%3A_Antisymmetric_Wavefunctions_can_be_Represented_by_Slater_Determinants

- Understand how the Pauli Exclusion principle affects the electronic configuration of mulit-electron atoms
    
- Understand how determinantal wavefunctions (Slater determinents) ensure the proper symmetry to electron permutation required by Pauli Exclusion Principle.
    
- Connect the electron permutation symmetry requirement to multi-electron wavefunctions to the Aufbau principle taught in general chemistry courses

Let’s try to construct an antisymmetric function that describes the two electrons in the ground state of helium. Blindly following the first statement of the Pauli Exclusion Principle, then each electron in a multi-electron atom must be described by a different spin-orbital. For the ground-state helium atom, this gives a \(1s^22s^02p^0\) configuration (Figure 8.6.1
).

Figure 8.6.1
: Electron configuration for ground state of the helium atom.

We try constructing a simple product wavefunction for helium using two different spin-orbitals. Both have the 1s spatial component, but one has spin function \(\alpha\) and the other has spin function \(\beta\) so the product wavefunction matches the form of the ground state electron configuration for He, \(1s^2\).

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2 ) \rangle = \varphi _{1s}\alpha (\mathbf{r}_1) \varphi _{1s}\beta ( \mathbf{r}_2) \label {8.6.1}     \]

After permutation of the electrons, this becomes

\[ | \psi ( \mathbf{r}_2,\mathbf{r}_1 ) \rangle = \varphi _{1s}\alpha ( \mathbf{r}_2) \varphi _{1s}\beta (\mathbf{r}_1) \label {8.6.2}     \]

which is different from the starting function since \(\varphi _{1s\alpha}\) and \(\varphi _{1s\beta}\) are different spin-orbital functions. Hence, the simple product wavefunction in Equation \ref{8.6.1} does not satisfy the indistinguishability requirement since an antisymmetric function must produce the same function multiplied by (–1) after permutation of two electrons, and that is not the case here. We must try something else.

To avoid getting a totally different function when we permute the electrons, we can make a linear combination of functions. A very simple way of taking a linear combination involves making a new function by simply adding or subtracting functions. The function that is created by subtracting the right-hand side of Equation \(\ref{8.6.2}\) from the right-hand side of Equation \(\ref{8.6.1}\) has the desired antisymmetric behavior. The constant on the right-hand side accounts for the fact that the total wavefunction must be normalized.

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} [ \varphi _{1s}\alpha (\mathbf{r}_1) \varphi _{1s}\beta ( \mathbf{r}_2) - \varphi _{1s} \alpha( \mathbf{r}_2) \varphi _{1s} \beta (\mathbf{r}_1)] \label{8.6.3}     \]

​ In this orbital approximation, a single electron is held in a single spin-orbital with an orbital component (e.g., the \(1s\) orbital) determined by the \(n\), \(l\), \(m_l\) quantum numbers and a spin component determined by the \(m_s\) quantum number.

The wavefunction in Equation \ref{8.6.3} can be decomposed into spatial and spin components:

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \underbrace{[ \varphi _{1s}(1) \varphi _{1s}(2)]}_{\text{spatial component}} \underbrace{[ \alpha(1) \beta( 2) - \alpha( 2) \beta(1)]}_{\text{spin component}} \label{8.6.3B}     \]

 

Show that the linear combination of spin-orbitals in Equation \(\ref{8.6.3}\) is antisymmetric with respect to permutation of the two electrons.

Hint

Replace the minus sign with a plus sign (i.e. take the positive linear combination of the same two functions) and show that the resultant linear combination is symmetric.

###### Solution

First a reminder of permutation symmetries:

    
- If the wavefunction is symmetric with respect to permutation of the two electrons then \[\left|\psi (\mathbf{r}_1, \mathbf{r}_2) \rangle=\right| \psi(\mathbf{r}_2, \mathbf{r}_1)\rangle \nonumber \]
    
- If the wavefunction is antisymmetric with respect to permutation of the two electrons then \[\left|\psi(\mathbf{r}_1, \mathbf{r}_2) \rangle= - \right| \psi(\mathbf{r}_2, \mathbf{r}_1)\rangle \nonumber \]

We start with the original wavefunction

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} [ \varphi _{1s\alpha}(\mathbf{r}_1) \varphi _{1s\beta}( \mathbf{r}_2) - \varphi _{1s\alpha}( \mathbf{r}_2) \varphi _{1s\beta}(\mathbf{r}_1)] \nonumber \]

and flip the position of electron 1 with electron 2 and vice versa

\[ | \psi (\mathbf{r}_2, \mathbf{r}_1) \rangle = \dfrac {1}{\sqrt {2}} [ \varphi _{1s\alpha}(\mathbf{r}_2) \varphi _{1s\beta}( \mathbf{r}_1) - \varphi _{1s\alpha}( \mathbf{r}_1) \varphi _{1s\beta}(\mathbf{r}_2)] \label{permute1}     \]

We then we ask if we can rearrange the left side of Equation \ref{permute1} to either become \( + | \psi(\mathbf{r}_1, \mathbf{r}_2)\rangle\) (symmetric to permutation) or \( - | \psi(\mathbf{r}_1, \mathbf{r}_2)\rangle \) (antisymmetric to permutation).

\[ | \psi (\mathbf{r}_2, \mathbf{r}_1) \rangle = \dfrac {1}{\sqrt {2}} [ - \varphi _{1s\alpha}( \mathbf{r}_1) \varphi _{1s\beta}(\mathbf{r}_2) + \varphi _{1s\alpha}(\mathbf{r}_2) \varphi _{1s\beta}( \mathbf{r}_1) ] \nonumber \]

or

\[ | \psi (\mathbf{r}_2, \mathbf{r}_1) \rangle = - \dfrac {1}{\sqrt {2}} [ \varphi _{1s\alpha}( \mathbf{r}_1) \varphi _{1s\beta}(\mathbf{r}_2) - \varphi _{1s\alpha}(\mathbf{r}_2) \varphi _{1s\beta}( \mathbf{r}_1) ] \nonumber \]

This is just the negative of the original wavefunction, therefore

\[| \psi (\mathbf{r}_2, \mathbf{r}_1) \rangle = - | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle \nonumber \]

The wavefunction is antisymemtric.

 

Is this linear combination of spin-orbitals

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} [ \varphi _{1s\alpha}(\mathbf{r}_1) \varphi _{1s\beta}( \mathbf{r}_2) + \varphi _{1s\alpha}( \mathbf{r}_2) \varphi _{1s\beta}(\mathbf{r}_1)] \nonumber \]

symmetric or antisymmetric with respect to permutation of the two electrons?

    Answer
    
    
Symmetric
    

The electronic configuration of the first excited state of He is \(1s^12s^12p^0\) and we can envision four microstates for this configuration (Figure 8.6.2
). As spected, the wavefunctions associated for of these microstate must satisfy indistinguishability requirement just like the ground state.

Figure 8.6.2
: Electron configurations for first-excited state of the helium atom.

These electron configurations are used to construct four possible excited-state two-electron wavefunctions (but not necessarily in a one-to-one correspondence):

\[ \begin{align} | \psi_1 (\mathbf{r}_1, \mathbf{r}_2) \rangle &= \dfrac {1}2 \underbrace{[ \varphi _{1s}(1) \varphi _{2s}(2)+\varphi _{1s}(2) \varphi _{2s}(1)]}_{\text{spatial component}} \underbrace{[ \alpha(1) \beta( 2) - \alpha( 2) \beta(1)]}_{\text{spin component}} \label{8.6.3C1} \\[4pt] | \psi_2 (\mathbf{r}_1, \mathbf{r}_2) \rangle &= \dfrac {1}{\sqrt {2}} \underbrace{[ \varphi _{1s}(1) \varphi _{2s}(2) - \varphi _{1s}(2) \varphi _{2s}(1)]}_{\text{spatial component}} \underbrace{[ \alpha(1) \alpha( 2)]}_{\text{spin component}} \label{8.6.3C2} \\[4pt] | \psi_3 (\mathbf{r}_1, \mathbf{r}_2) \rangle &= \dfrac {1}{\sqrt {2}} \underbrace{[ \varphi _{1s}(1) \varphi _{2s}(2) - \varphi _{1s}(2) \varphi _{2s}(1)]}_{\text{spatial component}} \underbrace{[ \alpha(1) \beta( 2) + \alpha( 2) \beta(1)]}_{\text{spin component}} \label{8.6.3C3} \\[4pt] | \psi_4 (\mathbf{r}_1, \mathbf{r}_2) \rangle &= \dfrac {1}2 \underbrace{[ \varphi _{1s}(1) \varphi _{2s}(2) - \varphi _{1s}(2) \varphi _{2s}(1)]}_{\text{spatial component}} \underbrace{[ \beta(1) \beta( 2)]}_{\text{spin component}} \label{8.6.3C4} \end{align}     \]

All four wavefunctions are antisymmetric as required for fermionic wavefunctions (which is left to an exercise). Wavefunctions \(| \psi_2 \rangle \) and \(| \psi_4 \rangle\) correspond to the two electrons both having spin up or both having spin down (Configurations 2 and 3 in Figure 8.6.2
, respectively). Wavefunctions \(| \psi_1 \rangle \) and \(| \psi_3 \rangle \) are more complicated and are antisymmetric (Configuration 1 - Configuration 4) and symmetric combinations (Configuration 1 + 4). That is, a single electron configuration does not describe the wavefunction. For many electrons, this ad hoc construction procedure would obviously become unwieldy. However, there is an elegant way to construct an antisymmetric wavefunction for a system of \(N\) identical particles.

## Determinantal Wavefunctions

A linear combination that describes an appropriately antisymmetrized multi-electron wavefunction for any desired orbital configuration is easy to construct for a two-electron system. However, interesting chemical systems usually contain more than two electrons. For these multi-electron systems a relatively simple scheme for constructing an antisymmetric wavefunction from a product of one-electron functions is to write the wavefunction in the form of a determinant. John Slater introduced this idea so the determinant is called a Slater determinant.

John C. Slater introduced the determinants in 1929 as a means of ensuring the antisymmetry of a wavefunction, however the determinantal wavefunction first appeared three years earlier independently in Heisenberg's and Dirac's papers.

The Slater determinant for the two-electron ground-state wavefunction of helium is

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \alpha (1) & \varphi _{1s} (1) \beta (1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{1s} (2) \beta (2) \end {vmatrix} \label {8.6.4}     \]

A shorthand notation for the determinant in Equation \(\ref{8.6.4}\) is then

\[ | \psi (\mathbf{r}_1 , \mathbf{r}_2) \rangle = 2^{-\frac {1}{2}} Det | \varphi _{1s\alpha} (\mathbf{r}_1) \varphi _{1s\beta} ( \mathbf{r}_2) | \label {8.6.5}     \]

The determinant is written so the electron coordinate changes in going from one row to the next, and the spin orbital changes in going from one column to the next. The advantage of having this recipe is clear if you try to construct an antisymmetric wavefunction that describes the orbital configuration for uranium! Note that the normalization constant is \((N!)^{-\frac {1}{2}}\) for \(N\) electrons.

The generalized Slater determinant for a multi-electrom atom with \(N\) electrons is then

\[ \psi(\mathbf{r}_1, \mathbf{r}_2, \ldots, \mathbf{r}_N)=\dfrac{1}{\sqrt{N!}} \left| \begin{matrix} \varphi_1(\mathbf{r}_1) & \varphi_2(\mathbf{r}_1) & \cdots & \varphi_N(\mathbf{r}_1) \\ \varphi_1(\mathbf{r}_2) & \varphi_2(\mathbf{r}_2) & \cdots & \varphi_N(\mathbf{r}_2) \\ \vdots & \vdots & \ddots & \vdots \\ \varphi_1(\mathbf{r}_N) & \varphi_2(\mathbf{r}_N) & \cdots & \varphi_N(\mathbf{r}_N) \end{matrix} \right| \label{5.6.96}     \]

 

Expand the Slater determinant in Equation \(\ref{8.6.4}\) for the \(\ce{He}\) atom.

###### Solution

To expand the Slater determinant of the Helium atom, the wavefunction in the form of a two-electron system:

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \alpha (1) & \varphi _{1s} (1) \beta (1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{1s} (2) \beta (2) \end {vmatrix} \nonumber \]

This is a simple expansion exercise of a \(2 \times 2\) determinant

\[ | \psi (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \left[ \varphi _{1s} (1) \alpha (1) \varphi _{1s} (2) \beta (2) - \varphi _{1s} (2) \alpha (2) \varphi _{1s} (1) \beta (1) \right] \nonumber \]

It is not unexpected that the determinant wavefunction in Equation \ref{8.6.4} is the same as the form for the helium wavefunction that is given in Equation \ref{8.6.3}.

 

Write and expand the Slater determinant for the ground-state \(\ce{Li}\) atom.

    Answer
    
    
Slater determinant for \(\ce{Li}\) atom:

    
\[\psi(1,2,3)=\frac{1}{\sqrt{6}} \operatorname{det}\left(\begin{array}{ccc} {\varphi _{1s} \alpha(1)} & {\varphi _{1s} \beta(1)} & {\varphi _{2s} \alpha(1)} \\ \varphi _{1s} \alpha(2) & {\varphi _{1s} \beta(2)} & {\varphi _{2s} \alpha(2)} \\ {\varphi _{1s} \alpha(3)} & {\varphi _{1s} \beta(3)} & {\varphi _{2s} \alpha(3)} \end{array}\right)\nonumber \]

    
Expansion of Slater determinant:

    
\[\psi(1,2,3)=\frac{1}{\sqrt{6}}[\varphi _{1s} \alpha(1) \varphi _{1s} \beta(2) \varphi _{2s} \alpha(3)-\varphi _{1s} \alpha(1) \varphi _{1s} \beta(3) \varphi _{2s} \alpha(2)+ \varphi _{1s} \alpha(3) \varphi _{1s} \beta(1) \varphi _{2s} \alpha(2) - \varphi _{1s} \alpha(3) \varphi _{1s} \beta(2) \varphi _{1s} \alpha(1)+ \varphi _{1s} \alpha(2) \varphi _{1s} \beta(3) \varphi _{2s} \alpha(3) ] \nonumber \]

    
Note that this is also a valid ground state wavefunction

    
\[\psi(1,2,3)=\frac{1}{\sqrt{6}} \operatorname{det}\left(\begin{array}{ccc} {\varphi _{1s} \alpha(1)} & {\varphi _{1s} \beta(1)} & {\varphi _{2s} \beta(1)} \\ \varphi _{1s} \alpha(2) & {\varphi _{1s} \beta(2)} & {\varphi _{2s} \beta(2)} \\ {\varphi _{1s} \alpha(3)} & {\varphi _{1s} \beta(3)} & {\varphi _{2s} \beta(3)} \end{array}\right)\nonumber \]

    
What is the difference between these two wavefunctions?
    

Now that we have seen how acceptable multi-electron wavefunctions can be constructed, it is time to revisit the “guide” statement of conceptual understanding with which we began our deeper consideration of electron indistinguishability and the Pauli Exclusion Principle. What does a multi-electron wavefunction constructed by taking specific linear combinations of product wavefunctions mean for our physical picture of the electrons in multi-electron atoms? Overall, the antisymmetrized product function describes the configuration (the orbitals, regions of electron density) for the multi-electron atom. Because of the requirement that electrons be indistinguishable, we cannot visualize specific electrons assigned to specific spin-orbitals. Instead, we construct functions that allow each electron’s probability distribution to be dispersed across each spin-orbital. The total charge density described by any one spin-orbital cannot exceed one electron’s worth of charge, and each electron in the system is contributing a portion of that charge density.

The four configurations in Figure 8.6.2
 for first-excited state of the helium atom can be expressed as the following Slater Determinants

\[ | \phi_a (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \alpha (1) & \varphi _{2s} (1) \beta(1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{2s} (2) \beta (2) \end {vmatrix} \label {8.6.10A}     \]

\[ | \phi_b (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \alpha (1) & \varphi _{2s} (1) \alpha (1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{2s} (2) \alpha(2) \end {vmatrix} \label {8.6.10B}     \]

\[ | \phi_c (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \beta(1) & \varphi _{2s} (1) \alpha(1) \\ \varphi _{1s} (2) \beta(2) & \varphi _{2s} (2) \alpha(2) \end {vmatrix} \label {8.6.10D}     \]

\[ | \phi_d (\mathbf{r}_1, \mathbf{r}_2) \rangle = \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \beta(1) & \varphi _{2s} (1) \beta (1) \\ \varphi _{1s} (2) \beta(2) & \varphi _{2s} (2) \beta (2) \end {vmatrix} \label {8.6.10C}     \]

Slater determinants are constructed by arranging spinorbitals in columns and electron labels in rows and are normalized by dividing by \(\sqrt{N!}\), where \(N\) is the number of occupied spinorbitals. As you can imagine, the algebra required to compute integrals involving Slater determinants is extremely difficult. It is therefore most important that you realize several things about these states so that you can avoid unnecessary algebra:

    
- A Slater determinant corresponds to a single electron configuration diagram (Figure 8.6.2
). Furthermore, recall that for the excited states of helium we had a problem writing certain stick diagrams as a (space)x(spin) product and had to make linear combinations of certain states to force things to separate (Equation \ref{8.6.3C2} and \ref{8.6.3C4}). Because of the direct correspondence of configuration diagrams and Slater determinants, the same pitfall arises here: Slater determinants sometimes may not be representable as a (space)x(spin) product, in which case a linear combination of Slater determinants must be used instead. This generally only happens for systems with unpaired electrons (like several of the Helium excited-states).
    
- A Slater determinant is anti-symmetric upon exchange of any two electrons. We recall that if we take a matrix and interchange two its rows, the determinant changes sign.

The wavefunctions in \ref{8.6.3C1}-\ref{8.6.3C4} can be expressed in term of the four determinants in Equations \ref{8.6.10A}-\ref{8.6.10C}.

\[ \begin{align*} | \psi_2 \rangle &= |\phi_b \rangle \\[4pt] &= \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \alpha (1) & \varphi _{2s} (1) \alpha (1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{2s} (2) \alpha(2) \end {vmatrix} \end{align*} \]

\[ \begin{align*} | \psi_4 \rangle &= |\phi_d \rangle \\[4pt] &= \dfrac {1}{\sqrt {2}} \begin {vmatrix} \varphi _{1s} (1) \beta(1) & \varphi _{2s} (1) \beta (1) \\ \varphi _{1s} (2) \beta(2) & \varphi _{2s} (2) \beta (2) \end {vmatrix} \end{align*} \]

but the wavefunctions that represent combinations of spinorbitals and hence combinations of electron configurations (e.g., igure 8.6.2
) are combinations of Slater determinants (Equation \ref{8.6.10A}-\ref{8.6.10D})

\[ \begin{align*} | \psi_1 \rangle & = |\phi_a \rangle - |\phi_c \rangle \\[4pt] &= \dfrac {1}{2} \left( \begin {vmatrix} \varphi _{1s} (1) \alpha (1) & \varphi _{2s} (1) \beta(1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{2s} (2) \beta (2) \end {vmatrix} - \begin {vmatrix} \varphi _{1s} (1) \beta(1) & \varphi _{2s} (1) \alpha(1) \\ \varphi _{1s} (2) \beta(2) & \varphi _{2s} (2) \alpha(2) \end {vmatrix} \right) \end{align*} \]

\[\begin{align*} | \psi_3 \rangle &= |\phi_a \rangle + |\phi_c \rangle \\[4pt] &= \dfrac {1}{2} \left( \begin {vmatrix} \varphi _{1s} (1) \alpha (1) & \varphi _{2s} (1) \beta(1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{2s} (2) \beta (2) \end {vmatrix} + \begin {vmatrix} \varphi _{1s} (1) \beta(1) & \varphi _{2s} (1) \alpha(1) \\ \varphi _{1s} (2) \beta(2) & \varphi _{2s} (2) \alpha(2) \end {vmatrix} \right) \end{align*} \]

Note the expected change in the normalization constants.

 

Write the Slater determinant for the ground-state carbon atom. If you expanded this determinant, how many terms would be in the linear combination of functions?

###### Solution

Carbon has 6 electrons which occupy the 1s 2s and 2p orbitals. Each row in the determinant represents a different electron and each column a unique spin-obital where the electron could be found. There are 6 rows, 1 for each electron, and 6 columns, with the two possible p orbitals both alpha (spin up), in the determinate. There are two columns for each s orbital to account for the alpha and beta spin possibilities. There are two different p orbitals because the electrons in their ground state will be in the different p orbitals and both spin up. N=6 so the normalization constant out front is 1 divided by the square-root of 6!

\begin{align*}\psi(1,2,3,4,5,6)=\frac{1}{6!^{1/2}}\begin{vmatrix}\varphi _{1s} (1) \alpha (1) & \varphi _{1s} (1) \beta (1) & \varphi _{2s} (1) \alpha (1) & \varphi _{2s} (1) \beta (1) & \varphi _{2px} (1) \alpha (1) & \varphi _{2py} (1) \alpha (1) \\ \varphi _{1s} (2) \alpha (2) & \varphi _{1s} (2) \beta (2) & \varphi _{2s} (2) \alpha (2) & \varphi _{2s} (2) \beta (2) & \varphi _{2px} (2) \alpha (2) & \varphi _{2py} (2) \alpha (2) \\ \varphi _{1s} (3) \alpha (3) & \varphi _{1s} (3) \beta (3) & \varphi _{2s} (3) \alpha (3) & \varphi _{2s} (3) \beta (3) & \varphi _{2px} (3) \alpha (3) & \varphi _{2py} (3) \alpha (3) \\ \varphi _{1s} (4) \alpha (4) & \varphi _{1s} (4) \beta (4) & \varphi _{2s} (4) \alpha (4) & \varphi _{2s} (4) \beta (4) & \varphi _{2px} (4) \alpha (4) & \varphi _{2py} (4) \alpha (4)\\ \varphi _{1s} (5) \alpha (5) & \varphi _{1s} (5) \beta (5) & \varphi _{2s} (5) \alpha (5) & \varphi _{2s} (5) \beta (5) & \varphi _{2px} (5) \alpha (5) & \varphi _{2py} (5) \alpha (5)\\ \varphi _{1s} (6) \alpha (6) & \varphi _{1s} (6) \beta (6) & \varphi _{2s} (6) \alpha (6) & \varphi _{2s} (6) \beta (6) & \varphi _{2px} (6) \alpha (6) & \varphi _{2py} (6) \alpha (6)\end{vmatrix} \end{align*}

Expanding this determinant would result in a linear combination of functions containing 720 terms. An expanded determinant will contain N! factorial terms, where N is the dimension of the matrix.

 

Write the Slater determinant for the \(1s^12s^1\) excited state orbital configuration of the helium atom.

    Answer
    
    
Since there are 2 electrons in question, the Slater determinant should have 2 rows and 2 columns exactly. Additionally, this means the normalization constant is \(1/\sqrt{2}\).

    
Each element of the determinant is a different combination of the spatial component and the spin component of the \(1 s^{1} 2 s^{1}\) atomic orbitals

    
\[

    \frac{1}{\sqrt{2}}\left[\begin{array}{cc}

    {\varphi _{1_s}(1) \alpha(1)} & {\varphi {2_s}(1) \beta(1)} \\

    {\varphi {1_s}(2) \alpha(2)} & {\varphi {2_s}(2) \beta(2)}

    \end{array}\right] \nonumber

    \nonumber \]
    

 

Critique the energy level diagram and shorthand electron configuration notation from the perspective of the indistinguishability criterion. Can you imagine a way to represent the wavefunction expressed as a Slater determinant in a schematic or shorthand notation that more accurately represents the electrons? (This is not a solved problem!)


## 8.7: Hartree-Fock Calculations Give Good Agreement with Experimental Data
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.07%3A_Hartree-Fock_Calculations_Give_Good_Agreement_with_Experimental_Data

- Understand how the Hartree method is expanded to include symmetrized mulit-electron determential wavefunctions via the Hartree-Fock equations.
    
- Understand how to calculate the orbital energies from HF theory.
    
- Apply HF theory with Koopman's theory to estimate ionization energies and electron affinities.

The Hartree method discussed previously is useful as an introduction to the solution of many-particle system and to the concepts of self-consistency and of the self-consistent-field calculations, but its importance is confined to the history of physics. In fact the Hartree method is not just approximate, it is fundamentally wrong since its wavefunction is not antisymmetric to electron permutation! The Hartree-Fock approach discussed below is a better approach, which correctly takes into account the antisymmetric character of the trial wavefunctions.

Although the Hartree equations are numerically tractable via the self-consistent field method, it is not surprising that such a crude approximation fails to capture elements of the essential physics. The Pauli exclusion principle demands that the many-body wavefunction be antisymmetric with respect to interchange of any two electron coordinates, e.g.

\[\Psi(\mathbf{r}_{1},\mathbf{r}_{2}, \ldots, \mathbf{r}_{N}) = - \Psi(\mathbf{r}_{2},\mathbf{r}_{1}, \ldots, \mathbf{r}_{N}) \label{2.7}   \]

which clearly cannot be satisfied by the multi-electron wavefunctions of the form used in the Hartree Approximation, i.e., the orbital approximation (Equation \(\ref{2.3}\)).

\[\Psi(\mathbf{r}_1,\mathbf{r}_2, \ldots, \mathbf{r}_N) \approx \psi_{1}(\mathbf{r}_1)\psi_{2}(\mathbf{r}_2) \ldots \psi_{N}(\mathbf{r}_N) \label{2.3}   \]

This indistinguishability condition can be satisfied by forming a Slater determinant of single-particle orbitals

\[\Psi(\mathbf{r}_{1}, \mathbf{r}_{2}, \ldots, \mathbf{r}_{N})= \dfrac{1}{\sqrt{N}} \left \vert\psi(\mathbf{r}_{1})\psi(\mathbf{r}_{2}) \ldots \psi(\mathbf{r}_{N}) \right\vert \label{2.8}   \]

This decouples the electrons resulting in \(N\) single-particle Hartree-Fock equations:

\[\underbrace{-\dfrac{\hbar^{2}}{2m}\nabla^{2}\psi_{i}(\mathbf{r})}_{\text{kinetic energy}} + \underbrace{V_{nucleus}(\mathbf{r})\psi_{i}(\mathbf{r})}_{\text{electron-nucleus potential}} + \underbrace{V_{electron}(\mathbf{r})\psi_{i}(\mathbf{r})}_{\text{Hartree Term}} - \sum_{j} \int d\mathbf{r}^{\prime} \dfrac{\psi^{\star}_{j}(\mathbf{r}') \psi^{\star}_{i}(\mathbf{r}') \psi_{j}(\mathbf{r}) } {\left \vert \mathbf{r} - \mathbf{r}^{\prime} \right\vert} = \epsilon_{i}\psi_{i}(\mathbf{r}). \label{2.9}   \]

As with the Hartree equations, the first term is the kinetic energy of the \(i^{th}\) electron

\[-\dfrac{\hbar^{2}}{2m}\nabla^{2}\psi_{i}(\mathbf{r}) \nonumber \]

and the second term is the electron-nucleus potential between the \(i^{th}\) electron and nucleus

\[V_{nucleus}(\mathbf{r})\psi_{i}(\mathbf{r}) \nonumber \]

The third term (sometimes called the “Hartree” term) is the electrostatic potential between the \(i^{th}\) electron and the average charge distribution of the other \(N-1\) electrons.

\[V_{electron}(\mathbf{r})\psi_{i}(\mathbf{r}) = J_{j,k} = \int |\phi_j(r)|^2 |\phi_k(r’)|^2 \dfrac{e^2}{r-r'} dr dr’ \label{8.3.9}   \]

These three terms are identical to Hartree Equations with the product wavefunction ansatz (i.e., orbital approximation). The fourth term of Equation \(\ref{2.9}\) is not in the Hartree Equations:

\[\sum_{j} \int d\mathbf{r}^{\prime} \dfrac{\psi^{\star}_{j}(\mathbf{r}') \psi^{\star}_{i}(\mathbf{r}') \psi_{j}(\mathbf{r}) } {\left \vert \mathbf{r} - \mathbf{r}^{\prime} \right\vert} \nonumber \]

and is the exchange term. This term resembles the direct Coulomb term, but for the exchanged indices. It is a manifestation of the Pauli exclusion principle, and acts so as to separate electrons of the same spin. This “exchange” term acts only on electrons with the same spin and comes from the Slater determinant form of the wavefunction (Equation \ref{2.8}). Physically, the effect of exchange is for like-spin electrons to avoid each other. The exchange term adds considerably to the complexity of these equations.

The Hartree-Fock Equations in Equation \(\ref{2.9}\) can be recast as series of Schrödinger-like equations:

\[ \hat {F} | \varphi _i \rangle = \epsilon _i| \varphi _i \rangle \label {8.7.2}   \]

where \(\hat {F}\) is called the Fock operator and \( \{| \varphi_i \rangle \}\) are the Hatree-Fock orbitals with corresponding energies \(\epsilon_i\).

The Fock operator is a one-electron operator and solving a Hartree-Fock equation gives the energy and Hartree-Fock orbital for one electron. For a system with 2N electrons, the variable i will range from 1 to N; i.e there will be one equation for each orbital. The reason for this is that only the spatial wavefunctions are used in Equation \(\ref{8.7.2}\). Since the spatial portion of an orbital can be used to describe two electrons, each of the energies and wavefunctions found by solving Equation \(\ref{8.7.2}\) will be used to describe two electrons.

The nature of the Fock operator reveals how the Hartree-Fock (HF) or Self-Consistent Field (SCF) Method accounts for the electron-electron interaction in atoms and molecules while preserving the idea of independent atomic orbitals. The wavefunction written as a Slater determinant of spin-orbitals is necessary to derive the form of the Fock operator, which is

\[\begin{align} \hat {F} &= \hat {H} ^0 + \sum _{j=1}^N ( 2 \hat {J} _j - \hat {K} _j ) \nonumber \\[4pt] &= -\dfrac {\hbar ^2}{2m} \nabla ^2 - \dfrac {Ze^2}{4 \pi \epsilon _0 r} + \sum _{j=1}^N (2\hat {J}_j - \hat {K} _j ) \label {8.7.3} \end{align}  \]

As shown by the expanded version on the far right, the first term in this equation, \(\hat {H}^0\), is the familiar hydrogen-like operator that accounts for the kinetic energy of an electron and the potential energy of this electron interacting with the nucleus. The next term accounts for the potential energy of one electron in an average field created by all the other electrons in the system. The \(\hat {J}\) and \(\hat {K}\) operators result from the electron-electron repulsion terms in the full Hamiltonian for a multi-electron system. These operators involve the one-electron orbitals as well as the electron-electron interaction energy.

The Fock operator (Equation \(\ref{8.7.3}\)) depends on all occupied orbitals (because of the exchange and Coulomb operators). Therefore, a specific orbital can only be determined if all the others are known. One must use iterative methods to solve the HF equations like the Self-consistent field method discussed previously for the Hartree Approximation.

 

The exchange interaction is a quantum mechanical effect that only occurs between identical particles. Despite sometimes being called an exchange force in analogy to classical force, it is not a true force, as it lacks a force carrier. The effect is due to the wavefunction of indistinguishable particles being subject to exchange symmetry, that is, either remaining unchanged (symmetric) or changing its sign (antisymmetric) when two particles are exchanged. Both bosons and fermions can experience the exchange interaction. For fermions, it is sometimes called Pauli repulsion and related to the Pauli exclusion principle. For bosons, the exchange interaction takes the form of an effective attraction that causes identical particles to be found closer together, as in Bose–Einstein condensation.

 

For example, the electron 1 in helium (with \(Z=2\)), then

\[\hat {H}^0 (1) = - \dfrac {\hbar ^2}{2m} \nabla ^2_1 - \dfrac {2e^2}{4 \pi \epsilon _0 r_1} \nonumber  \nonumber \]

The Fock operator is couched in terms of the coordinates of the one electron whose perspective we are taking (which we will call electron 1 throughout the following discussion), and the average field created by all the other electrons in the system is built in terms of the coordinates of a generic “other electron” (which we’ll call electron 2) that is considered to occupy each orbital in turn during the summation over the \(N\) spatial orbitals. The best possible one-electron wavefunctions, by definition, will give the lowest possible total energy for a multi-electron system used with the complete multielectron Hamiltonian to calculate the expectation value for the total energy of the system. These wavefunctions are called the Hartree-Fock wavefunctions and the calculated total energy is the Hartree-Fock energy of the system.

As with the Hartree Equations, solving the Hartree-Fock Equations is mathematically equivalent to assuming each electron interacts only with the average charge cloud of the other electrons. This is how the electron-electron repulsion is handled. This also why this approach is also called the Self-Consistant Field (SCF) approach.

## Hartree-Fock Energy

The Hartree-Fock equations \(h_e \phi_i = \epsilon_i \phi_i\) imply that the orbital energies \(\epsilon_i\) can be written as:

\[ \begin{align*} \epsilon_i &= \langle \phi_i | h_e | \phi_i \rangle \\[4pt] &= \langle \phi_i | T + V | \phi_i \rangle + \sum_{j({\rm occupied})} \langle \phi_i | J_j - K_j | \phi_i \rangle \label{8.7.6} \\[4pt] &= \langle \phi_i | T + V | \phi_i \rangle + \sum_{j({\rm occupied})} [ J_{i,j} - K_{i,j} ], \end{align*} \]

where \(T + V\) represents the kinetic (\(T\)) and nuclear attraction (\(V\)) energies, respectively. Thus, \(\epsilon_i\) is the average value of the kinetic energy plus Coulombic attraction to the nuclei for an electron in \(\phi_i\) plus the sum over all of the spin-orbitals occupied in \(\psi\) of Coulomb minus Exchange interactions of these electrons with the electron in \(\phi_i\).

If \(\phi_i\) is an occupied spin-orbital, the \(j = i\) term \([ J_{i,i} - K_{i,i}]\) disappears in the above sum and the remaining terms in the sum represent the Coulomb minus exchange interaction of \(\phi_i\) with all of the \(N-1\) other occupied spin-orbitals. If \(\phi_i\) is a virtual spin-orbital, this cancelation does not occur because the sum over \(j\) does not include \(j = i\). So, one obtains the Coulomb minus exchange interaction of \(\phi_i\) with all \(N\) of the occupied spin-orbitals in \(\psi\). Hence the energies of occupied orbitals pertain to interactions appropriate to a total of \(N\) electrons, while the energies of virtual orbitals pertain to a system with \(N+1\) electrons. This difference is very important to understand and to keep in mind.

To give an idea of how well HF theory can predict the ground state energies of several atoms, consider Table 8.7.1 below:

    Table 8.7.1 : Hartree-Fock Calculations of Ground Energies of Select Atoms (all energies are in \(R_H\))
     | 
        

             | Atom
             | Hartree-Fock Energy
             | Experiment
        
    
    
        

             | \(He\)
             | \(-5.72\)
             | \(-5.80\)
        
        

             | \(Li\)
             | \(-14.86\)
             | \(-14.96\)
        
        

             | \(Ne\)
             | \(-257.10\)
             | \(-257.88\)
        
        

             | \(Ar\)
             | \(-1053.64\)
             | \(-1055.20\)
        
    

## Koopmans' Theorem

Koopmans' theorem states that the first ionization energy is equal to the negative of the orbital energy of the highest occupied molecular orbital. Hence, the ionization energy required to generated a cation and detached electron is represented by the removal of an electron from an orbital without changing the wavefunctions of the other electrons. This is called the "frozen orbital approximation." Let us consider the following model of the detachment or attachment of an electron in an \(N\)-electron system.

    
- In this model, both the parent molecule and the species generated by adding or removing an electron are treated at the single-determinant level.
    
- The Hartree-Fock orbitals of the parent molecule are used to describe both species. It is said that such a model neglects orbital relaxation (i.e., the re-optimization of the spin-orbitals to allow them to become appropriate to the daughter species).

Within this model, the energy difference between the daughter and the parent can be written as follows (\(\phi_k\) represents the particular spin-orbital that is added or removed:

    
- for electron detachment (vertical ionization energies) \[  E_{N-1} - E_N = - \epsilon_k \label{8.7.8}   \]
    
- and for electron attachment (electron affinities) \[ E_N - E_{N+1} = - \epsilon_k .\label{8.7.9}   \]

The Hartree-Fock equations deal with exchange exactly; however, the equations neglect more detailed correlations due to many-body interactions. The effects of electronic correlations are not negligible; indeed the failure of Hartree-Fock theory to successfully incorporate correlation leads to one of its most celebrated failures.

 

Let’s derive this result for the case in which an electron is added to the \(N+1^{st}\) spin-orbital. The energy of the \(N\)-electron determinant with spin-orbitals \(\phi_1\) through \(f_N\) occupied is

\[E_N = \sum_{i=1}^N \langle \phi_i | T + V | \phi_i \rangle + \sum_{i=1}^{N} [ J_{i,j} - K_{i,j} ] \nonumber \]

which can also be written as

\[E_N = \sum_{i=1}^N \langle \phi_i | T + V | \phi_i \rangle + \frac{1}{2} \sum_{i,j=1}^{N} [ J_{i,j} - K_{i,j} ].\nonumber \]

Likewise, the energy of the \(N+1\)-electron determinant wavefunction is

\[E_{N+1} = \sum_{i=1}^{N+1} \langle \phi_i | T + V | \phi_i \rangle + \frac{1}{2} \sum_{i,j=1}^{N+1} [ J_{i,j} - K_{i,j} ]. \nonumber \]

The difference between these two energies is given by

\[ \begin{align*} E_{N} – E_{N+1} = &- \langle \phi_{N+1} | T + V | \phi_{N+1} \rangle - \frac{1}{2} \sum_{i=1}^{N+1} [ J_{i,N+1} - K_{i,N+1} ] \\[4pt] &- \frac{1}{2} \sum_{j=1}^{N+1} [ J_{N+1,j} - K_{N+1,j} ] \\[4pt] &= - \langle \phi_{N+1} | T + V | \phi_{N+1} \rangle - \sum_{i=1}^{N+1} [ J_{i,N+1} - K_{i,N+1} ] \\[4pt] &= - \epsilon_{N+1}. \end{align*} \]

That is, the energy difference is equal to minus the expression for the energy of the \(N+1^{st}\) spin-orbital, which was given earlier.

 

In the Copenhagen Interpretation, the squared modulus of the wavefunction gives the probability of finding a particle in a given place. The many-body wavefunction gives the N-particle distribution function, i.e. \(|Φ(r_1, ..., r_N )|^2\) is the probability density that particle 1 is at \(r_1\), ..., and particle \(N\) is at \(r_N\). However, when trying to work out the interaction between electrons, what we want to know is the probability of finding an electron at \(r\), given the positions of all the other electrons \(\{r_i\}\). This implies that the electron behaves quantum mechanically when we evaluate its wavefunction, but as a classical point particle when it contributes to the potential seen by the other electrons.

Figure 8.7.2
: Normalized Conditional Probability for from electron-electron interactions (excluding coulomb effects) in (A) the Hartree approximation and (B) the Hartree-Fock approximation.

The contributions of electron-electron interactions in N-electron systems within the Hartree and Hartree-Fock methods are shown in Figure 8.7.2
. The conditional electron probability distributions \(n(r)\) of \(N-1\) electrons around an electron with given spin situated at \(r=0\). Within the Hartree approximation, all electrons are treated as independent, therefore \(n(r)\) is structureless. However, within the Hartree-Fock approximation, the \(N\)-electron wavefunction reflects the Pauli exclusion principle and near the electron at \(r=0\) the exchange hole can be seen where the the density of spins equal to that of the central electron is reduced. Electrons with opposite spins are unaffected (not shown).

## Summary

So, within the limitations of the HF, frozen-orbital model, the ionization potentials (IPs) and electron affinities (EAs) are given as the negative of the occupied and virtual spin-orbital energies, respectively. This statement is referred to as Koopmans’ theorem; it is used extensively in quantum chemical calculations as a means of estimating ionization potentials (Equation \(\ref{8.7.8}\)) and Electron Affinities (Equation \(\ref{8.7.9}\)) and often yields results that are qualitatively correct (i.e., ± 0.5 eV). In general Hartree-Fock theory gives a great first order solution (99%) to describing multi-electron systems, but that last 1% is still too great for quantitatively describing many aspects of chemistry and more sophisticated approaches are necessary. These are discussed elsewhere.


## 8.8: Term Symbols Gives a Detailed Description of an Electron Configuration
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.08%3A_Term_Symbols_Gives_a_Detailed_Description_of_an_Electron_Configuration

- Understand how electron configurations results in different manifestations of angular momenta (both oribital and spin)
    
- Describe the manifestations in atoms via atomic term symbols

Atoms have quantum numbers that are directly analogous to the electronic quantum numbers.

## The Total Orbital Angular Momentum Quantum Number: L

One might naively think that you could get the total angular momentum of an atom (\(L\)) by simply adding up the \(l\) values of the individual electrons. The problem with this idea is that the angular momenta of the various electrons are not necessarily pointing in the same direction. Let's consider the case of adding two 2p-orbitals together (i.e., with \(l=1\) quantum numbers).

Figure 8.8.1
: The three possible angular momenta vectors for a p-orbital.

As discussed in Section 6.3, each of these electrons has \(\sqrt{2} \hbar \) of angular momentum, but oriented in three different directions given by three different \(m_l\) values of 1, 0, and -1 (Figure 8.8.1
).

\[ L = \sum_i^n l_i \label{8.8.4A}        \]

However, we must recognize that while the magnitude of angular momentum is a scalar (represented by \(l\)), angular momenta are really vector quantities and to add them together will require vector addition (vs. scalar addition) to do properly and must address all possible orientations of \(l\) for each electron.

For example, if two electrons are revolving in the same direction as each other (i.e., same \(m_l\) values), one would add just their \(l\) values together

\[L(\text{same direction}) = \sqrt{2} \hbar + \sqrt{2} \hbar = 2 \hbar \nonumber \]

If the two elections were revolving in opposites direction (e.., opposite \(m_l\) values, you subtract their values.

\[L(\text{same direction}) = \sqrt{2} \hbar - \sqrt{2} \hbar = 0 \nonumber \]

If they are revolving at some off‐angle relative to each other (one revolving in a plane and one off plane), you would partially subtract them.

\[L(\text{same direction}) = \sqrt{2} \hbar + 0 = \sqrt{2} \hbar \nonumber \]

To figure out all of the possible combinations of \(l\) for a pair of electrons, simply add them together to get the co‐aligned case, subtract them to get the opposing case, and then fill in all the numbers in between to get the off‐angle cases. For the two p-orbital case, there are no other possibilities (remember that \(l\) and hence \(L\) must be non-negative since they represent the magnitude of angular momenta (addressing the \(m_l\) values is a different story as we discuss below).

If you prefer to have a formula for the possibilities of \(L\), you can use this:

\[L = |l_1 + l_2 | , |l_1 + l_2 ‐ 1| , \ldots, |l_1 ‐ l_2 | \label{8.8.5A}        \]

Technically, Equation \ref{8.8.5A} should include all electrons in a system, not just two, to account for all possible combinations of orbital angular momenta, however, there are some tricks that aid in applying this equations to address larger multi-electron atoms. First, electrons in s-orbitals have no orbital angular momentum, so they can be ignored. Second, if block of orbitals are completely filled (e.g., all six p-block spin-orbitals or all 10 d-block spin-orbitals), then the orbital angular momentum vector of each electron will be countered by another electron in the system; these are called closed-shell systems. Systems with partially unfilled blocks are called open-shell systems.

Hence, conveniently for chemists, an atom’s electronic state depends entirely on its unfilled sub shells. Because electrons distribute themselves in a symmetric manner, the inner shell electrons end up canceling out each other’s momenta. For an atom in the configuration \(1s^2 2s^2 p^2\), only the two p‐electrons matter. For an atom in the configuration \(1s^22s^12p^1\), we have to examine only the 2s and 2p electrons (and can ignore the s electrons too).

 

What are the possible \(L\) values for the electrons in the \(1s^2 2s^2 2p^2\) configuration of carbon?

###### Solution

Both open‐shell electrons (i.e., the 2p electrons) are \(l = 1\). The possible combinations are 2, 1, 0.

 

What are the possible \(L\) values for the electrons in the \([Xe]6s^2 4f^1 5d^1\) ?

###### Solution

We can ignore the electrons in the \([Xe]\) core and the electrons in the \(6s\) block. So all we have to consider is the f electron \(l=3\) and d electron \(l=2\).

The two extremes possible (Equation \ref{8.8.5A}) are

\[3+2 = 5 \nonumber \]

and

\[3 ‐ 2 = 1 \nonumber \]

The possible combinations are thus 5, 4, 3, 2, and 1.

## The Total Magnetic Quantum Number: \(M_l\)

The Total Magnetic Quantum Number \(M_l\) is the total z‐component of all of the relevant electrons’ orbital momentum. Where \(L\) told you how much total angular momentum there is in the system, \(M_l\) tells you which direction it is pointing. Like \(L\), a given configuration can have several possible values of \(M_l\), depending on the electrons’ relative orientation. Unlike \(L\), \(M_l\) is allowed to have negative values. To list the possible \(M_l\) values for a two electron system, take the case where both \(m_l\) are positive, then take the case where they are both negative, and then fill in the numbers in between (Figure 8.8.1
).

\[M_l = m_{l1} + m_{l2}, m_{l1} + m_{l2} ‐ 1, ... , ‐m_{l1} ‐ m_{l2} \label{8.8.6}        \]

Note that there is no absolute value function in Equation \ref{8.8.6} like in Equation \ref{8.8.5A}.

 

What are the possible values \(M_l\) of a zirconium atom with the \([Kr] 5s^2 4d^2\) electron configuration?

###### Solution

Both open‐shell electrons (i.e., the 4d electrons) are \(l=2\), so the values are 4, 3, 2, 1, 0, ‐1, ‐2, ‐3, ‐4.

### The Total Spin Magnetic Quantum Number: \(M_s\)

\(M_s\) is the sum total of the z‐components of the electrons’ inherent spin. Do not confuse it with \(M_l\), which is the sum total of the z‐component of the orbital angular momentum. It is easily computed by finding all of the possible combinations of \(m_s\). Since \(m_s\) for each individual electron can only be +1/2 or ‐ 1/2, this isn’t too complicated.

\[M_s = m_{s1} + m_{s2}, m_{s1} +m_{s2} ‐ 1 , ... , m_{s1} ‐ m_{s2} \label{8.8.7}        \]

 

What are the M s values for \(1s^2 2s^2 2p^2\) ?

###### Solution

\(M_s = 1, 0, ‐1\)

## The Total Intrinsic Spin Quantum Number: \(S\)

The sum total of the spin vectors of all of the electrons is called \(S\). The difference between \(S\) and \(M_s\) is subtle, but vital for understanding multiplicity. \(M_s\) measures the total z‐component of the electrons’ spins, while \(S\) measures the entire resultant vector. The values of \(S\) are computing in a manner very similar to \(M_s\). Because \(S\) measures the magnitude of a vector, it cannot ever be negative.

\[S = |s_1 + s_2 |, |s_1 +s_2 ‐ 1| , ... ,| s_1 ‐ s_2 | \label{8.8.8}        \]

 

Find \(S\) for \(1s^1\).

###### Solution

\(S\) clearly has to be ½ since that’s the spin of a single electron and there’s only one electron to worry about.

 

Find S for \(1s^2 2s^1 2p^1\).

###### Solution

\(S = 1, 0\)

 

Find \(S\) for carbon atoms with the \(1s^2 2s^2 2p^2\) electron configuration.

###### Solution

\(S=1,0\) This is the same as the previous problem. Notice that \(S\) is not affected by which orbitals the electrons are in. \(S\) only cares about how many open‐shell electrons (i.e., unpaired electrons) there are, not about where they are. This is because \(S\) measures an inherent property of the electrons themselves

 

Find \(S\) for nitrogen atoms with the \(1s^2 2s^2 2p^3\) electron configuration.

###### Solution

We have not done a three electron case yet, but they are not hard. Find all the combinations for a single pair first, and then factor in the third electron. For two electrons, we already know that the two possible S values are S=1,0. A third electron can either add or subtract ½ from these values, so the final \(S\) can be \(S=3/2, 1, 1/2\).

## The Total Angular Momentum Quantum Number J

The total orbital angular momentum of an atom (measured in terms of \(l\)), and the total spin angular momentum of an atom (measure in \(S\)) combine to form total angular momentum, a number that is quantized by the number \(J\). \(L\) and \(S\) do not necessarily have to be pointing in the same direction (Figure 8.8.1
), so \(J\) can range from \(L + S\) to \(|L – S|\).

Figure 8.8.1
: Illustration of L-S coupling. Total angular momentum J is purple, orbital L is blue, and spin S is green.

    Table 8.8.1
: Quantum Numbers and associated ranges
     | 
        

             | Symbol
             | Name
             | Allowed Range
        
    
    
        

             | \(l\)
             | Total orbital angular momentum
             | \(|l_1 + l_2 |, ..., |l_1 ‐ l_2 |\)
        
        

             | \(M_l\)
             | Magnet Quantum number
             | \( [m_{l1} + m_{l2}, ..., ‐ m_{l1} ‐ m_{l2} ]\)
        
        

             | \(M_s\)
             | Spin Magnetic Quantum Number
             | \( | m_{s1} + m_{s2} |,..., |m_{s1} ‐ m_{s2} | \)
        
        

             | \(S\)
             | Inherent Spin Number
             | \(|s_1 + s_2 |,..., |s_1 ‐ s_2 |\)
        
        

             | \(M\)
             | Multiplicity
             | 2S+1
        
        

             | \(J\)
             | Total Angular Momentum
             | \(L+S,..., | L-S |\)
        
    

## Multiplicity

Multiplicity is a simple ‐ sounding concept that defies simple explanations. You know from your first ‐ year education that a singlet is when the net spin (S) is equal to zero (e.g. all the electrons are spin paired), and a triplet happens when the net spin is equal to 1 (e.g. two electrons are pointing in the same direction). They are called “singlet” and “triplet” because there are 3 ways to combine a pair of electron spins to get S=1, but only one way to get \(S=0\). If you draw a picture of the possible ways that two electrons can arrange their spins, you get something like this:

Figure 8.8.1
: When we call an electron spin “up,” what we really mean is that it has a positive z‐component (e.g. \(m_s = +½\)).

While this picture is an improvement over the simple up‐down model, it is still misleading. The three spin axes of an electron share a Heisenberg Uncertainty Principle. The more you know about \(S_x\), the less you can know about either \(S_y\) or \(S_z\). The same is true for all other combinations of x, y and z. Since we have defined \(S_z\) as a known and fixed value, the values of \(S_x\) and \(S_y\) must be completely unknown. This causes the x and y orientations of the electrons to become smeared out across all possible values:

## Constructing Term Symbols

Atomic term symbols contain two pieces of information. They tell you the total orbital angular momentum of the atom (\(l\)), and they tell you the multiplicity (\(M\)). \(l\) is denoted by a simple code, similar to the code used to delineate the types of atomic orbitals:

    
- \(L=0 \rightarrow S \)
    
- \(L=1 \rightarrow P\)
    
- \(L=2 \rightarrow D\)
    
- \(L=3 \rightarrow F\)

Note that while the notation is similar, L does NOT say anything about what types of orbitals the electrons are in. A state that has the term symbol P does NOT necessarily have an open p‐shell. The multiplicity is indicated by appending a number to the upper left of the symbol. A \(L=2\), \(M=3\) state would be represented by \(^3D\). The secret to writing the term symbols for an atom is to discover what combinations of \(l\) and \(M\) are possible for that atom with that specific electronic configuration. An atom that only has closed shells will always be \(1S\).

Each term symbol represents a discrete energy level. We can place these levels in the correct order by using these simple rules:

    
- 1: High multiplicity values mean low energy
    
- 2: If there is a tie, high \(l\) values mean low energy
    
- 3a: If there is still a tie and the shell is less than half full, then low J means low energy
    
- 3b: If the shell is more than half full, then high J means low energy

These rules reliably predict the ground state. They have only erratic agreement with experiment when ordering the other levels.

 

What are the term symbols for the microstates possible for \(1s^1\) electronic configuration of hydrogen?

###### Solution

Since there is only one electron, this is a simple problem. \(L=0\) and \(M=1\), so the only possible term symbol is \(^2S\). With only one electron, \(S = ½\), so \(J = 0 + ½ = ½\). Only one microstate exists for this configuration and it has a term symbol of \(^2S_{½}\).

 

What are the term symbols for the microstates possible for \(1s^2 2s^2 2p^1\) electronic configuration of boron?

###### Solution

There still only one open shell electron, so \(L=1\), \(M=1\) and \(S = ½\). We get a term symbol of the type \(^2P\), which gets split into separate symbols because \(J = 3/2\) and \(1/2\). Two possible microstates exist for this system with term symbols of \(^2P_{3/2}\) and \(^2P_{1/2}\).

 

What are the term symbols for the microstates possible for the \(1s^2 2s^1 2p^1\) excited-state electronic configuration of Beryllium?

###### Solution

Now we have two electrons to worry about. Since \(l_1 = 0\) and \(l_2 = 1\), the only possible combination is \(L=1\). The possible combinations of S are: \(S=1,0\). This means that \(M=3\) or \(M=1\). The term symbols will be of the form \(^1P\) and \(^3P\). For the \(^1 P\) state, \(L=1\) and \(S=0\), so \(J=1\). For the second state, \(L=1\) and \(S=1\), so \(J=2,1,0\). There are four microstates for this configuration with term symbols of \(^1 P_1\) and \(^3 P_2\), \(^3P_1\), and \(^3P_0\).

 

What are the term symbols for the microstates possible for the \([Kr] 5s^2 4d^2\) ground-state electronic configuration of zirconium?

###### Solution

This is a much harder problem. We will need to use a special technique to disentangle all of the possible combinations of \(l\) and \(M\). Let’s start be listing the relevant quantum numbers for the two open-shell electrons:

    
        

             | \(l_1 = 2\)
             | \(l_2 = 2\)
        
        

             | \(m_{l1} = 2, 1, 0, ‐ 1, ‐ 2\)
             | \(m_{l2} = 2, 1, 0, ‐ 1, ‐ 2\)
        
        

             | \(m_{s1} = ½, ‐½\)
             | \(m_{s1} = ½, ‐½\)
        
    

Let’s combine these numbers to generate the atomic quantum numbers:

\[L = 4,3,2,1,0  \nonumber \]

\[M_l = 4,3,2,1,0, ‐ 1, ‐ 2, ‐ 3, ‐ 4 \nonumber \]

\[M_s = 1,0 \nonumber \]

We know that there will at least one each of S, P, D, F and G. It isn’t immediately clear which of these will be singlets and which will be triplets. To figure this out, we need to systematically examine the possible microstates. It turns out that there are 45 possible ways to put distribute two electrons between 5 d orbitals. That’s a lot! The easiest way to list the states is to organize them into a chart:

     | 
        

             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             |  
             |  
             |  
        
        

             |  
             |  
             |  
        
    

Attacking the chart one row at a time. Ask yourself, how many ways can I arrange the two electrons to give me \(M_l = 4\)? It turns out there is only one possible combination that does this:

This state is has \(M_s = 0\). This means that there is only 1 microstate that corresponds to \(M_l =4\) and \(M_s = 0\), and none that correspond to \(M_l =4\) and \(M_s = \pm ‐1\). We add this microstate to the chart like this:

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 4
             | 0
             | 1
             | 0
        
        

             |  
             |  
             |  
             |  
        
    

Now, how many ways are there to get \(M_l = 3\)?

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 4
             | 0
             | 1
             | 0
        
        

             | 3
             | 1
             | 2
             | 1
        
        

             |  
             |  
             |  
             |  
        
        

             |  
             |  
             |  
             |  
        
    

For \(M_l =2\), we find the following states:

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 4
             | 0
             | 1
             | 0
        
        

             | 3
             | 1
             | 2
             | 1
        
        

             | 2
             | 1
             | 3
             | 1
        
        

             |  
             |  
             |  
             |  
        
        

             |  
             |  
             |  
             |  
        
    

You should be able to draw the microstates on your own by now. You should find 8 states, four of which are singlet and four of which are triplets.

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 4
             | 0
             | 1
             | 0
        
        

             | 3
             | 1
             | 2
             | 1
        
        

             | 2
             | 1
             | 3
             | 1
        
        

             | 1
             | 2
             | 4
             | 2
        
        

             |  
             |  
             |  
             |  
        
        

             |  
             |  
             |  
             |  
        
    

There are only nine possible ways to arrange the electrons to get \(M_l =0\)

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 4
             | 0
             | 1
             | 0
        
        

             | 3
             | 1
             | 2
             | 1
        
        

             | 2
             | 1
             | 3
             | 1
        
        

             | 1
             | 2
             | 4
             | 2
        
        

             | 0
             | 2
             | 5
             | 2
        
        

             |  
             |  
             |  
             |  
        
        

             |  
             |  
             |  
             |  
        
        

             |  
             |  
             |  
             |  
        
        

             |  
             |  
             |  
             |  
        
    

The rest of the chart will be symmetric to the first half, so we do not need to do any more work:

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 4
             | 0
             | 1
             | 0
        
        

             | 3
             | 1
             | 2
             | 1
        
        

             | 2
             | 1
             | 3
             | 1
        
        

             | 1
             | 2
             | 4
             | 2
        
        

             | 0
             | 2
             | 5
             | 2
        
        

             | -1
             | 2
             | 4
             | 2
        
        

             | -2
             | 1
             | 3
             | 1
        
        

             | -3
             | 1
             | 2
             | 1
        
        

             | -4
             | 0
             | 1
             | 0
        
    

Now that we have a listing of all of the microstates, we need to figure out how to divide them up between the term symbols. It turns out that each term symbol can have, at most, one microstate from each box on the chart. The term symbols always end up claiming a “box” of microstates, centered on the middle of the chart. This is easier shown than said.

Attacking the chart from the top, we can see that the \(M_l = 4\) \(M_s = 0\) state clearly belongs to a \(^1G\) symbol. The \(M_l = ‐4\) \(M_s =0\) box also clearly belongs to this symbol. If I connect these states with a “box,” I get this:

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 4
             | 0
             | 1
             | 0
        
        

             | 3
             | 1
             | 2
             | 1
        
        

             | 2
             | 1
             | 3
             | 1
        
        

             | 1
             | 2
             | 4
             | 2
        
        

             | 0
             | 2
             | 5
             | 2
        
        

             | -1
             | 2
             | 4
             | 2
        
        

             | -2
             | 1
             | 3
             | 1
        
        

             | -3
             | 1
             | 2
             | 1
        
        

             | -4
             | 0
             | 1
             | 0
        
    

The strickthough configurations all belong to the \(^1 G\) state. Let's subtract them from the chart to indicate that they are not available for other term symbols.

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 3
             | 1
             | 2
             | 1
        
        

             | 2
             | 1
             | 3
             | 1
        
        

             | 1
             | 2
             | 4
             | 2
        
        

             | 0
             | 2
             | 5
             | 2
        
        

             | -1
             | 2
             | 4
             | 2
        
        

             | -2
             | 1
             | 3
             | 1
        
        

             | -3
             | 1
             | 2
             | 1
        
    

The next row indicates a \(L=3\) state. Because there are three \(M_s\) values available, this is a triplet. The term symbol will be \(^3F\), which reduces the chart down to

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 1
             | 2
             | 4
             | 2
        
        

             | 0
             | 2
             | 5
             | 2
        
        

             | -1
             | 2
             | 4
             | 2
        
    

The next state will be \(^1D\). Leaving us with

     | 
        

             | \(M_l\)
             | \(M_s= -1\)
             | \(M_s= 0\)
             | \(M_s= +1\)
        
    
    
        

             | 1
             | 1
             | 1
             | 1
        
        

             | 0
             | 1
             | 2
             | 1
        
        

             | -1
             | 1
             | 1
             | 1
        
    

Next is a \(^3P\) state. The chart is getting pretty small now wtih

     | 
        

             | \(M_l\)
             | \(M_s= 0\)
        
    
    
        

             |  
             | 0
        
    

The last remaining microstate comprises the \(^1S\) term symbol.

The total listing is

\(^1G\), \(^3F\), \(^1D\), \(^3P\), \(^1S\).

Assigning \(J\) values, we get

\(^1G_4\), \(^3F_4\), \(^3F_3\), \(^3F_2\), \(^1D_2\), \(^3P_2\), \(^3P_1\), \(^3P_0\), \(^1S_0\)

If you can do this problem, you can do almost any atomic term symbol.

 

The secret to writing the term symbols for an atom is to discover what combinations of \(l\) and \(M\) are possible for that atom with that specific electronic configuration.

## Shortcuts

There is a deep symmetry that connects different electronic configurations. It turns out that a \(p^1\) configuration has the same term symbols as a \(p^5\). Similarly, \(p^2 = p^4\). A similar relationship can be used to figure out high electron number term symbols for the \(d\) and \(f\) orbitals.


## 8.9: The Allowed Values of J - the Total Angular Momentum Quantum Number
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.09%3A_The_Allowed_Values_of_J_-_the_Total_Angular_Momentum_Quantum_Number

- Compate two spin-orbit coupling schemes that couple the total spin angular momenta and total orbital angular momenta of a multi-electron spectra

We need to be able to identify the electronic states that result from a given electron configuration and determine their relative energies. An electronic state of an atom is characterized by a specific energy, wavefunction (including spin), electron configuration, total angular momentum, and the way the orbital and spin angular momenta of the different electrons are coupled together. There are two descriptions for the coupling of angular momentum. One is called j-j coupling, and the other is called L-S coupling. The j-j coupling scheme is used for heavy elements (z > 40) and the L-S coupling scheme is used for the lighter elements. Only L-S coupling is discussed below.

## L-S Coupling of Angular Momenta

L-S coupling also is called R-S or Russell-Saunders coupling. In L-S coupling, the orbital and spin angular momenta of all the electrons are combined separately

\[L = \sum _i l_i \label{8.11.3}   \]

\[S = \sum _i s_i \label{8.11.4}   \]

The total angular momentum vector then is the sum of the total orbital angular momentum vector and the total spin angular momentum vector.

\[J = L + S \label{8.11.5}   \]

The total angular momentum quantum number parameterizes the total angular momentum of a given particle, by combining its orbital angular momentum and its intrinsic angular momentum (i.e., its spin). Due to the spin-orbit interaction in the atom, the orbital angular momentum no longer commutes with the Hamiltonian, nor does the spin.

Figure 8.9.1
: "Vector cones" of total angular momentum \(J\) (purple), orbital \(L\) (blue), and spin \(S\) (green). The cones arise due to quantum uncertainty between measuring angular momentum components (see vector model of the atom). (Public Domain; Maschen).

However the total angular momentum \(J\) does commute with the Hamiltonian and so is a constant of motion (does not change in time). The relevant definitions of the angular momenta are:

Orbital Angular Momentum

\[|\vec{L}| = \hbar \sqrt{\ell(\ell+1)} \nonumber \]

with its projection on the z-axis \[L_z = m_\ell \hbar \nonumber \]

Spin Angular Momentum

\[ |\vec{S}| = \hbar \sqrt{s(s+1)} \nonumber \]

with its projection on the z-axis \[ S_z = m_s \hbar \nonumber \]

Total Angular Momentum

\[ |\vec{J}| = \hbar \sqrt{j(j+1)} \nonumber \]

with its projection on the z-axis \[ J_z = m_j \hbar \nonumber \]

where

    
- \(l\) is the azimuthal quantum number of a single electron,
    
- \(s\) is the spin quantum number intrinsic to the electron,
    
- \(j\) is the total angular momentum quantum number of the electron,

The quantum numbers take the values:

\[\begin{align} & m_\ell \in \{ -\ell, -(\ell-1) \cdots \ell-1, \ell \} , \quad \ell \in \{ 0,1 \cdots n-1 \} \\& m_s \in \{ -s, -(s-1) \cdots s-1, s \} , \\& m_j \in \{ -j, -(j-1) \cdots j-1, j \} , \\& m_j=m_\ell+m_s, \quad j=|\ell+s|\\\end{align} \nonumber \]

and the magnitudes are:

\[\begin{align} & |\textbf{J}| = \hbar\sqrt{j(j+1)} \\& |\textbf{J}_1| = \hbar\sqrt{j_1(j_1+1)} \\& |\textbf{J}_2| = \hbar\sqrt{j_2(j_2+1)} \\\end{align} \nonumber \]

in which

\[ j \in \{ |j_1 - j_2|, |j_1 - j_2| - 1 \cdots j_1 + j_2 - 1, j_1 + j_2 \} \,\! \nonumber \]

This process may be repeated for a third electron, then the fourth etc. until the total angular momentum has been found.

Figure 8.9.2
: Vector model of total angular momentum: spin and orbital coupling (spin-1/2 particles). (Public Domain; Maschen).

The result of these vector sums is specified in a code that is called a Russell-Saunders term symbol, and each term symbol identifies an energy level of the atom. Consequently, the energy levels also are called terms. A term symbol has the form \(^{2s+1} L_J\) where the code letter that is used for the total orbital angular momentum quantum number L = 0, 1, 2, 3, 4, 5 is S, P, D, F, G, H, respectively. Note how this code matches that used for the atomic orbitals. The superscript \(2S+1\) gives the spin multiplicity of the state, where S is the total spin angular momentum quantum number. The spin multiplicity is the number of spin states associated with a given electronic state. In order not to confuse the code letter S for the orbital angular momentum with the spin quantum number S, you must examine the context in which it is used carefully. In the term symbol, the subscript J gives the total angular momentum quantum number. Because of spin-orbit coupling, only \(J\) and \(M_j\) are valid quantum numbers, but because the spin-orbit coupling is weak \(L\), \(M_l\), \(S\), and \(m_s\) still serve to identify and characterize the states for the lighter elements.

For example, the ground state, i.e. the lowest energy state, of the hydrogen atom corresponds to the electron configuration in which the electron occupies the 1s spatial orbital and can have either spin \(\alpha\) or spin \(\beta\). The term symbol for the ground state is \(^2 S_{1/2}\), which is read as “doublet S 1/2”. The spin quantum number is 1/2 so the superscript 2S+1 = 2, which gives the spin multiplicity of the state, i.e. the number of spin states equals 2 corresponding to \(\alpha\) and \(\beta\). The S in the term symbol indicates that the total orbital angular momentum quantum number is 0 (For the ground state of hydrogen, there is only one electron and it is in an s-orbital with \(l = 0\) ). The subscript ½ refers to the total angular momentum quantum number. The total angular momentum is the sum of the spin and orbital angular momenta for the electrons in an atom. In this case, the total angular momentum quantum number is just the spin angular momentum quantum number, ½, since the orbital angular momentum is zero. The ground state has a degeneracy of two because the total angular momentum can have a z-axis projection of \(+\frac {1}{2} \hbar\) or \(-\frac {1}{2} \hbar\), corresponding to \(m_J\) = +1/2 or -1/2 resulting from the two electron spin states \(\alpha\) and \(\beta\). We also can say, equivalently, that the ground state term or energy level is two-fold degenerate.

 

Write the term symbol for a state that has 0 for both the spin and orbital angular momentum quantum numbers.

 

Write the term symbol for a state that has 0 for the spin and 1 for the orbital angular momentum quantum numbers


## 8.10: Hund's Rules Determine the Term Symbols of the Ground Electronic States
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.10%3A_Hund's_Rules_Determine_the_Term_Symbols_of_the_Ground_Electronic_States

- Define Hund three rules
    
- Use Hunds three rules to predict the lowest energy configuration and term symbols for multi-electron systems

 

The Aufbau section discussed how that electrons fill the lowest energy orbitals first, and then move up to higher energy orbitals only after the lower energy orbitals are full. However, there a problem with this rule. Certainly, 1s orbitals should be filled before 2s orbitals, because the 1s orbitals have a lower value of n, and thus a lower energy. What about the three different 2p orbitals? In what order should they be filled? The answer to this question involves Hund's rule, which make a lot more sense in the context of generated term symbols that are used to combine the various \(L\) and \(S\) values represent vector additions of possible microstates.

## Hund’s Rules

    
- State with the largest value of \(S\) is most stable and stability decreases with decreasing \(S\).
    
- For states with same values of \(S\), the state with the largest value of \(L\) is the most stable.
    
- If states have same values of \(L\) and \(S\) then, for a subshell that is less than half filled, state with smallest \(J\) is most stable; for subshells that are more than half filled, state with largest value of \(J\) is most stable.

 

Rank these terms associated with an electronic configuration of an atom based on energy (via Hund's rules):

\(^3D\), \(^3P\), \(^3S\), \(^1D\), \(^1P\), \(^1S\)

### Hund's First Rule (Maximize Spin Multiplicity)

According to the first rule, electrons always enter an empty orbital before they pair up. Electrons are negatively charged and, as a result, they repel each other. Electrons tend to minimize repulsion by occupying their own orbitals, rather than sharing an orbital with another electron. Furthermore, quantum-mechanical calculations have shown that the electrons in singly occupied orbitals are less effectively screened or shielded from the nucleus.

Figure 8.10.1
: Origin of Hund's First Rule. Hund's first rule is that for a given electron configuration, a state in which the spins are unpaired has lower total energy than one in which the spins are paired.

There's a Coulomb repulsion between two electrons to put them in the same orbital (a spin pairing energy often discussed in Crystal Field Theory). However, there's also a quantum mechanical effect. The exchange energy (which is favorable) increases with the number of possible exchanges between electrons with the same spin and energy. In transitioning from the top state to the middle state of Figure 8.10.1
, we remove the Coulomb repulsion between electrons in the same orbital. Moreover, In transitioning from the middle state to the bottom state (most stable state predicted by Hund's first rule), we gain the exchange energy, because these two electrons are indistinguishable.

### Hund's Second Rule (Maximize Orbital Angular Multiplicity)

What matters is the total (scalar) angular momentum, not the direction. The negative and positive signs refer only to the direction of the angular momentum, not the magnitude. The direction is furthermore arbitrary (except in, say, a magnetic or electric field). So is the spin direction, incidentally. By convention we usually draw the first electron in each orbital as "up" (positive spin). However we could just as easily draw it "down". It makes no difference - in the absence of an external EM field, the energy is the same, if only because molecules/atoms are rotating with respect to the lab frame anyway. "Up" and "down", in other words, is artificial. What matters is the relative momentum vectors of the various electrons in the system, and hence their sum total.

### Hund's Third Rule (Minimize less than half filled or maximize greater than half filled shells)

A long time ago someone offering a reasonably simple explanation related to the fact that when the shell is more than half full, it's easier to visualize the system as an interaction between the spin and orbital momenta of holes rather than electrons, in which case the energetic stabilization term is reversed in sign. This would be because the spin angular momentum of a single hole would be opposite in sign compared to the spin angular momentum of a single electron. Taking as an example - the three p-orbitals. A situation with 1 electron and 5 electrons are functionally similar, except that one has a single electron and one has a single hole. All things being equal, the total spin angular momentum of the 1 electron system would be opposite in sign to whatever the total spin angular momentum of the 5 electron system is. So the expectations for Hund's rules would be switched. You can kind of see this if you draw out all the microstates of the 1-electron and 5-electron configurations: the everything is pretty much changed in sign in the latter case.

 

What terms and levels can arise from an atom with the ground-state configuration of \(1s^22s^22p^6 3s^2 3p^6 4s^2 4p^1 3d^1\)? Which is the most stable (lowest in energy) state?

###### Solution

Possible states include:

\(^1F_3\), \(^1D_2\), \(^1P_1\), \(^3F_4\), \(^3F_3\), \(^3F_2\), \(^3D_3\), \(^3D_2\), \(^3D_1\), \(^3P_2\), \(^3P_1\), \(^3P_0\).

There are two unpaired electrons in this system from the electron configuration.

    
- Rule 1 predicts that the ground state will be a triplet with \(S=1\) so \(2S+1=3\). So the ground state is from this more narrowed list: \(^3F_4\), \(^3F_3\), \(^3F_2\), \(^3D_3\), \(^3D_2\), \(^3D_1\), \(^3P_2\), \(^3P_1\), \(^3P_0\).
    
- Rule 2 predicts a \(F\) state since that is the highest multiplicity with \(L= 3\): So the ground state is from this more narrowed list: \(^3F_4\), \(^3F_3\), \(^3F_2\)
    
- Rule 3 predicts the lowest \(J\) term since the d shell is less than half full. That is the \(J=2\) state.

Therefore for this system, the atom will have a ground-state structure of

\(^3F_2\)

 

The ground configuration of a \(\ce{Ti^{2+}}\) ion is \([Ar]3d^2\). What is the term of lowest energy state?

###### Solution

    
- Rule 1: two unpaired electrons ⇒ highest S = 1 ⇒ 2S + 1 = 3
    
- Rule 2: two in d in parallel spin ⇒ highest L = 1 + 2 = 3 ⇒ 3F
    
- Rule 3:.L = 3, S = 1 ⇒ J = 4, 3, 2; less than half-filled ⇒ \(^3F_2\)

 

What is the term of lowest energy state for the following atoms and ions.

    
- \(\ce{C}\): \([He]2s^2 2p^2\)
    
- \(\ce{N}\): \([He]2s^2 2p^3\)
    
- \(\ce{O}\): \([He]2s^2 2p^4\)
    
- \(\ce{Cr^{3+}}\): \([Ar]3d^3\)
    
- \(\ce{Mn^{3+}}\): \([Ar]3d^4\)
    
- \(\ce{Fe^{3+}}\): \([Ar]3d^5\)

    Answer
    
    
\(^3P_0\), \(^4S_{3/2}\), \(^3P_2\), \(^4F_{3/2}\), \(^5D_0\), and \(^6S_{5/2}\), respectively.


## 8.11: Using Atomic Term Symbols to Interpret Atomic Spectra
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.11%3A_Using_Atomic_Term_Symbols_to_Interpret_Atomic_Spectra

- Demonstrate how spin-orbit coupling is experimentally observed in atomic spectra
    
- Use atomic terms symbols to ascribe transitions to specific angular momenta states described by atomic term symbols

Around 1930, several spectroscopists using high resolution instruments found that lines in the hydrogen atom spectrum actually are not single lines but they are multiplets as shown for an isotopic mixture of hydrogen,\((H^1_{\alpha})\) and deuterium, (\(H^2_{\alpha}\)), in Figure 8.11.1
. A multiplet consists of two or more closely spaced lines. Two lines together form a doublet, three a triplet, etc. Multiplets also are called fine structure. The term fine structure means the lines are spaced close together, i.e. finely spaced. Such fine structure also was found in spectra of one-electron ions such as \(\ce{He^{+}}\).

Figure 8.11.1
: Photograph of the first line in the Balmer series for atomic hydrogen and deuterium. These lines are identified as \(H^1_{\alpha}\) (hydrogen) and \(H^2_{\alpha}\) (deuterium), respectively. From H.E. White, Introduction to Atomic Spectra (McGraw-Hill, New York, 1934) p. 132 and G.N. Lewis and F.H. Spedding, Phys. Rev. 43, 964 (1933). The doublet splitting for \(H^1_{\alpha}\) at 656.279 nm was measured to be 0.326 \(cm^{-1}\).

You should recall that the \(H^1_{\alpha}\) line in the Balmer series at 656.279 nm was understood as resulting from a single transition of an electron from the n = 3 energy level to the n = 2 level. The observation of fine structure revealed that an orbital energy level diagram does not completely describe the energy levels of atoms. This fine structure also provided key evidence at the time for the existence of electron spin, which was used not only to give a qualitative explanation for the multiplets but also to furnish highly accurate calculations of the multiplet splittings.

## Spin-Orbit Coupling

Specifying the orbital configuration of an atom does not uniquely identify the electronic state of the atom because the orbital angular momentum, the spin angular momentum, and the total angular momentum are not precisely specified. For example in the hydrogen 2p1 configuration, the electron can be in any of the three p-orbitals, \(m_l\) = +1, 0, and –1, and have spins with \(m_s\) = +1/2 or –1/2. Thus, there are 3 times 2 different possibilities or states. Also, the orbital and spin angular momentum of the electrons combine in multiple ways to produce angular momentum vectors that are characteristic of the entire atom not just individual electrons, and these different combinations can have different energies. This coupling of orbital and spin angular momentum occurs because both the electron spin and orbital motion produce magnetic dipole moments. As we have seen previously, the relationship between the angular momentum and the magnetic moment is given by the gyromagnetic ratio. These magnetic dipoles interact just like two tiny bar magnets attracting and repelling each other. This interaction is called spin-orbit interaction. The interaction energy is proportional to the scalar product of the magnetic dipole moments, which are proportional to the angular momentum vectors.

\[E_{s-o} \propto S \cdot L \nonumber  \nonumber \]

with the following terms added to the Hamiltonian

\[\hat {H} _{s-o} \propto \hat {S} \cdot \hat {L} \nonumber \]

where the constant of proportionality is called the spin-orbit coupling constant. The spin-orbit interaction couples the spin motion and orbital motion of all the electrons together. This coupling means that exact wavefunctions are not eigenfunctions of the spin and orbital angular momentum operators separately. Rather the total angular momentum \(J = L+S\), the vector sum of the spin and orbital angular momentum, is required to be coupled for a completely accurate description of the system. Trying to describe the coupled system in terms of spin and orbital angular momentum separately is analogous to trying to describe the positions of two coupled bar magnets independently. It cannot be done; their interaction must be taken into account (Figure 8.11.1
).

Figure 8.11.1
: An electron that orbits the nucleus induces a "current" and a magnetic field. Similarly, the rotating electron (really intrinsic spin) of the electron induces a different magnet. Both a magnetic (dipole) moments will interact with each other via spin-orbit coupling to generate fine structure atomic spectra.(CC-SA OpenStax).

## Atomic Spectroscopy

Higher energy or excited orbital configurations also exist. The hydrogen atom can absorb energy, and the electron can be promoted to a higher energy orbital. The electronic states that result from these excited orbital configurations also are characterized or labeled by term symbols. The details of how to determine the term symbols for multi-electron atoms and for cases where both the orbital and spin angular momentum differ from zero are given elsewhere, along with rules for determining the relative energies of the terms.

We have found that the selection rules for promoting a single electron moving from one atomic orbital to another via the absorption or emission of light are

\[ \begin{align*} \Delta l &= \pm 1 \\[4pt] \Delta m_l &= 0, \pm 1 \end{align*} \]

These selection rules arise from the conservation fo angular momentum during a spectroscopic transition and the fact that a photon has a spin 1. Within the limits of L-S coupling, these rules can be expressed in terms of atomic term symbols resulting in the resulting Russell-Saunders selection rules:

\[ \begin{align} \Delta S &= 0 \label {8.11.8} \\[4pt] \Delta L &= 0, \pm 1 \label {8.11.9} \\[4pt] \Delta J &= 0, \pm 1,\label {8.11.10} \end{align}   \]

but the \(J =0\) to \(J= 0\) transition is forbidden

\[\Delta m_J = 0, \pm 1 \label {8.11.11}   \]

but the \(m_J = 0\) to \(m_J = 0\) transition is forbidden if \(\Delta J = 0\).

These selection rules result from the general properties of angular momentum such as the conservation of angular momentum and commutation relations. The \(\Delta L =0\) option in Equation \(\ref{8.11.9}\) does not violate the conservation of angular momentum discussed previously, since \(\Delta l = \pm 1\) is still required. The orbital angular momentum of an electron must change upon absorption, but this does not necessarily affect the overall momentum of the state given by Equation \(\ref{8.11.9}\).

The selection rules apply only to atoms that can be described with Russell-Saunders (LS) coupling. These rules fail as the atomic number increases because the \(S\) and \(L\) quantum numbers become "bad" quantum numbers; this occurs when the jj-coupling coupling approach is more applicable. For example, the transition between single (\(S=1/2\) and triplet \(S=1\) states (violation of selection rule in Equation \(\ref{8.11.8}\)) are allowed and experimentally observed, in heavy atoms.

 

An example of this fine structure is the emission of sodium atoms.

Figure above does not show this splitting).

    
        

             | 616.07 nm
             | 615.42 nm
             | 589.00 nm
             | 589.59 nm
             | 568.82 nm
             | 568.26 nm
        
    

How can these transitions be described in terms of transitions between microstates

###### Solution

We need to discussed states in terms of not only electron configurations, but in terms of microstates (i.e., term symbols) and the principal quantum number of the valence electron, \(n\):

    
- The ground state has a \((Ne]ns^1\) configuration, which has only one microstate \(^2S_{1/2}\)
    
- The excited state with the valence electron in the p-orbitals has an electron configuration of \([Ne]np^1\), which has two microstates: \(^2P_{3/2}\) and \(^2P_{1/2}\)
    
- The excited state with the valence electron in the p-orbitals has an electron configuration of \([Ne]nd^1\), which has two microstates of \(^2D_{5/2}\) and \(^2D_{3/2}\)

Observed lines can be explained:

    
- \(5S \rightarrow 3P\) gives two lines since the initial configuration has two microstates: 616.07, 615.42 nm
    
- \(3P \rightarrow 3S\) gives two lines since the terminal configuration has two microstates: 589.00, 589.59 nm
    
- \(4D \rightarrow 3P\) gives two lines since the terminal configuration has two microstates: 568.82, 568.26 nm

 

One notable atomic spectral line of sodium vapor is the so-called D-line, which may be observed directly as the sodium flame-test line and also the major light output of low -pressure sodium lamps (these produce pressure sodium lamps (these produce an unnatural yellow). The D-line is one of the classified Fraunhofer lines in Sodium vapor in the upper layers of lines. Sodium vapor in the upper layers of the sun creates a dark line in the emitted spectrum of electromagnetic radiation by absorbing visible light in a band of wavelengths around 589.5 nm. This wavelength corresponds to transitions in atomic sodium in which the valence-electron transitions from a 3s to 3p electronic state.

Closer examination of the visible spectrum of atomic sodium reveals that the D-line actually consists of two lines called the \(D_1\) and \(D_2\) lines at 589 6 nm and 589.0 nm, respectively. The splitting between these lines arises because of spin-orbit coupling. Na has one unpaired electron (\(S = ½\)). If we consider the \(S \rightarrow P\) transition, then for the excited state, \(P\), we have \(L = 1\). Thus, \(J = 3/2\) or \(J=1/2\).

Now we want to apply these ideas to understand why multiplet structure is found in the luminescence spectrum of hydrogen and single electron ions. As we have said, the \(H_{\alpha}\) line in the Balmer series at 656.279 nm can be understood via a transition of an electron in a n = 3 atomic orbital to a n = 2 atomic orbital. When this spectral line was examined using high-resolution instruments, it was found actually to be a doublet, i.e. two lines separated by 0.326 cm-1.

There are 9 degenerate orbitals associated with the n = 3 level, and 4 associated with the n = 2 level. Since an electron can be in any orbital with any one of two spins, we expect the total number of states to be twice the number of orbitals. The number of orbitals is given by \(n^2\) so there should be 8 states associated with n = 2 and 18 states associated with n = 3. Using the ideas of vector addition of angular momentum, the terms that result from having an electron in any one of these orbitals are given in Table 8.11.1
.

     | 
        

             | 
            Orbital Configuration
            
             | 
            Term Symbols
            
             | 
            Degeneracy
            
        
    
    Table 8.11.1
: H Atom Terms Originating from n = 1, 2, and 3
    
        

             | 1s1
             | \(^2S_{1/2}\)
             | 2
        
        

             | 2s1
             | \(^2S_{1/2}\)
             | 2
        
        

             | 2p1
             | \(^2P_{1/2}\), \(^2P_{3/2}\)
             | 2, 4
        
        

             | 3s1
             | \(^2S_{1/2}\)
             | 2
        
        

             | 3p1
             | \(^2P_{1/2}\), \(^2P_{3/2}\)
             | 2, 4
        
        

             | 3d1
             | \(^2D_{3/2}\), \(^2D_{5/2}\)
             | 4, 6
        
    

Table 8.11.1
 shows that there are three terms associated with n = 2, and 5 terms associated with n = 3. In principle, each term can have a different energy. The degeneracy of each term is determined by the number of projections that the total angular momentum vector has on the z-axis. These projections depend on the \(m_J\) quantum number, which ranges from \(+J\) to \(–J\) in integer steps. J is the total angular momentum quantum number, which is given by the subscript in the term symbol. This relationship between \(m_J\) and J (\(m_J\) varies from \(+J\) to \(–J\) in integer steps) is true for any angular momentum vector.

 

Confirm that the nine term symbols in Table 8.11.1
 are correct.

 

Confirm that the values for the degeneracy in Table 8.11.1
 are correct and that the total number of states add up to 8 for n = 2 and 18 for n = 3.

The energies of the terms depend upon spin-orbit coupling and relativistic corrections that need to be included in the Hamiltonian operator in order to provide a more complete description of the hydrogen atom. As a consequence of these effects, all terms with the same \(n\) and (J\) quantum numbers have the same energy, while terms with different values for \(n\) or \(J\) have different energies. The theoretical term splittings as given by H.E. White, Introduction to Atomic Spectra (McGraw-Hill, New York, 1934) pp. 132-137 and are shown in Figure 8.11.2
.

Figure 8.11.2
: Energy level diagram for the electronic states of hydrogen corresponding to an electron with the principal quantum number n = 3 and n = 2. While the relative energies of the terms are drawn to scale, the energy of n = 3 relative to n = 2 is not. Transitions to the 2P3/2 and (2P1/2 and 2S1/2) levels correspond to the two lines in the \(H^1_{\alpha}\) band, which have a measured separation of 0.326 cm-1.

Figure 8.11.2
 shows 5 allowed transitions for the electron in the states associated with n = 3 to the states associated with n = 2. Of these five, two are most intense and are responsible for the doublet structure. These two transitions are indicated by the wide black lines at the bottom of the figure to correspond to the lines observed in the photographic spectrum shown in Figure 8.11.2
. The other transitions contribute to the width of these lines or are not observed. The theoretical value for the doublet splitting is 0.328 cm-1, which is in excellent agreement with the measured value of 0.326 cm-1. The value of 0.328 cm-1 is obtained by taking the difference, 0.364 – 0.036 cm-1,in the term splittings.

As we have just seen, the electronic states, as identified by the term symbols, are essential in understanding the spectra and energy level structure of atoms, but it also is important to associate the term symbols and states with the orbital electron configurations. The orbital configurations help us understand many of the general or coarse features of spectra and are necessary to produce a physical picture of how the electron density changes because of a spectroscopic transition.

 

Use the Russell-Saunders selection rules to determine which transitions contribute to the \(H_{\alpha}\) line in the hydrogen spectrum.


## 8.S: Multielectron Atoms (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/08%3A_Multielectron_Atoms/8.S%3A_Multielectron_Atoms_(Summary)

- Hydrogen atom wavefunctions are used as a basis for multielectron atoms.
    
- Electrons in  \(s\)  orbitals “shield” the nuclear charge from  \(p\)  and higher orbitals, causing the  \(s\)  orbitals to lie lower in energy.
    
- Electrons have intrinsic spin angular momentum  \(\pm \hbar/2\) . There is no classical analog for this.
    
- Pauli exclusion principle– wavefunctions must be antisymmetric with respect to permutations of fermions (particles with half-integer spin, such as electrons). Implication is that only two electrons may share the same wavefunction, and then only if they have opposite spin.
    
- Slater determinants of hydrogen atom wavefunctions can be used to construct antisymmetric total wavefunctions: these are called linear combinations of atomic orbitals.
    
- Term symbols ( \(^{2S+1}\mathbf{L}_{2J+1}\) ) describe the coupling of electron angular momenta– distinguish between otherwise identical electron configurations.
    
- Hund’s rules predict the ground-state term symbol (i.e., ground-state electron configuration).
