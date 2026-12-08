# 6: The Hydrogen Atom
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom


## 6.1: The Schrodinger Equation for the Hydrogen Atom Can Be Solved Exactly
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.01%3A_The_Schrodinger_Equation_for_the_Hydrogen_Atom_Can_Be_Solved_Exactly

The hydrogen atom, consisting of an electron and a proton, is a two-particle system, and the internal motion of two particles around their center of mass is equivalent to the motion of a single particle with a reduced mass. This reduced particle is located at \(r\), where \(r\) is the vector specifying the position of the electron relative to the position of the proton. The length of \(r\) is the distance between the proton and the electron, and the direction of \(r\) and the direction of \(r\) is given by the orientation of the vector pointing from the proton to the electron. Since the proton is much more massive than the electron, we will assume throughout this chapter that the reduced mass equals the electron mass and the proton is located at the center of mass.

Figure 6.1.1
: (a) The proton (\(p^+\)) and electron (\(e^-\)) of the hydrogen atom. (b) Equivalent reduced particle with reduced mass \(μ\) at distance \(r\) from center of mass.

 

    
- Assuming the Bohr radius gives the distance between the proton and electron, calculate the distance of the proton from the center of mass, and calculate the distance of the electron from the center of mass.
    
- Calculate the reduced mass of the electron-proton system.
    
- In view of your calculations in (a) and (b), comment on the validity of a model in which the proton is located at the center of mass and the reduced mass equals the electron mass.

Since the internal motion of any two-particle system can be represented by the motion of a single particle with a reduced mass, the description of the hydrogen atom has much in common with the description of a diatomic molecule discussed previously. The time-independent Schrödinger Equation for the hydrogen atom

\[ \hat {H} (r , \theta , \varphi ) \psi (r , \theta , \varphi ) = E \psi ( r , \theta , \varphi) \label {6.1.1}        \]

employs the same kinetic energy operator, \(\hat {T}\), written in spherical coordinates. For the hydrogen atom, however, the distance, \(r\), between the two particles can vary, unlike the diatomic molecule where the bond length was fixed and the rigid rotor model was applicable. The hydrogen atom Hamiltonian also contains a potential energy term, \(\hat {V}\), to describe the attraction between the proton and the electron. This term is the Coulomb potential energy,

\[ \hat {V} (r) = - \dfrac {e^2}{4 \pi \epsilon _0 r } \label {6.1.2}        \]

where r is the distance between the electron and the proton. The Coulomb potential energy depends inversely on the distance between the electron and the nucleus and does not depend on any angles. Such a potential is called a central potential.

The full expression for \(\hat {H}\) in spherical coordinates is

\[\hat {H} (r , \theta , \varphi ) = - \dfrac {\hbar ^2}{2 \mu r^2} \left [ \dfrac {\partial}{\partial r} \left (r^2 \dfrac {\partial}{\partial r} \right ) + \dfrac {1}{\sin \theta } \dfrac {\partial}{\partial \theta } \left ( \sin \theta \dfrac {\partial}{\partial \theta} \right ) + \dfrac {1}{\sin ^2 \theta} \dfrac {\partial ^2}{\partial \varphi ^2} \right ] - \dfrac {e^2}{4 \pi \epsilon _0 r } \label {6.1.3}        \]

The contributions from rotational and radial components of the motion become clearer if we write out the complete Schrödinger equation,

\[ \left \{ -\dfrac {\hbar ^2}{2 \mu r^2} \left [ \dfrac {\partial}{\partial r} \left (r^2 \dfrac {\partial}{\partial r} \right ) + \dfrac {1}{\sin \theta } \dfrac {\partial}{\partial \theta } \left ( \sin \theta \dfrac {\partial}{\partial \theta} \right ) + \dfrac {1}{\sin ^2 \theta} \dfrac {\partial ^2}{\partial \varphi ^2} \right ] - \dfrac {e^2}{4 \pi \epsilon _0 r } \right \} \psi (r , \theta , \varphi ) = E \psi (r , \theta , \varphi ) \label {6.1.4}        \]

multiply both sides of Equation \(\ref{6.1.4}\) by \(2 \mu r^2 \), and rearrange to obtain

\[\hbar ^2 \dfrac {\partial}{\partial r} \left ( r^2 \dfrac {\partial}{\partial r} \psi (r , \theta , \varphi ) \right ) + 2 \mu r^2 \left [ E + \dfrac {e^2}{4 \pi \epsilon _0 r } \right ] \psi (r , \theta , \varphi ) =  \nonumber \]

\[ - \hbar^2 \left [ \dfrac {1}{\sin \theta } \dfrac {\partial}{\partial \theta } \left ( \sin \theta \dfrac {\partial}{\partial \theta} \right ) + \dfrac {1}{\sin ^2 \theta} \dfrac {\partial ^2}{\partial \varphi ^2} \right ] \psi (r , \theta , \varphi ) \label {6.1.5}        \]

Manipulating the Schrödinger equation in this way helps us recognize the square of the angular momentum operator in Equation \(\ref{6.1.5}\). The square of the angular momentum operator in Equation \(\ref{6.1.6}\).

\[\hat {M} ^2 = -\hbar ^2 \left [\dfrac {1}{\sin \theta } \dfrac {\partial}{\partial \theta } \left ( \sin \theta \dfrac {\partial}{\partial \theta} \right ) + \dfrac {1}{\sin ^2 \theta} \dfrac {\partial ^2}{\partial \varphi ^2} \right ] \label {6.1.6}        \]

Substituting Equation \(\ref{6.1.6}\) into Equation \(\ref{6.1.5}\) produces

\[\hbar ^2 \dfrac {\partial}{\partial r } \left ( r^2 \dfrac {\partial}{\partial r} \psi (r , \theta , \varphi ) \right ) + 2 \mu r^2 [ E - \hat {V} ] \psi (r , \theta , \varphi ) = \hat {M} ^2 \psi (r, \theta , \varphi ) \label {6.1.7}        \]

 

Show the algebraic steps going from Equation \(\ref{6.1.4}\) to \(\ref{6.1.5}\) and finally to \(\ref{6.1.7}\). Justify the statement that the rotational and radial motion are separated in Equation \(\ref{6.1.7}\).

Since the angular momentum operator does not involve the radial variable, \(r\), we can separate variables in Equation \(\ref{6.1.7}\) by using a product wavefunction, as we did previously for rigid rotors. We know that the eigenfunctions of the angular momentum operator are the Spherical Harmonic functions (Table M4), \(Y (\theta , \varphi )\), so a good choice for a product function is

\[ \psi (r , \theta , \varphi ) = R (r) Y (\theta , \varphi ) \label {6.1.8}        \]

The Spherical Harmonic functions provide information about where the electron is around the proton, and the radial function \(R(r)\) describes how far the electron is away from the proton.

To separate variables, substitute the product function, Equation \(\ref{6.1.8}\) into Equation \(\ref{6.1.7}\), evaluate partial derivatives, divide each side by R(r) \(Y (\theta, \varphi ) \), and set each side of that resulting equation equal to a constant \(\lambda\).

\[ \begin{align} \dfrac {\hbar ^2}{R (r)} \dfrac {\partial}{\partial r} r^2 \dfrac {\partial}{\partial r} R(r) + \dfrac {2 \mu r^2}{R (r)} [ E - V ] R (r) &= \lambda \label {6.1.9} \\[4pt] \dfrac {1}{Y (\theta , \varphi )} \hat {M} ^2 Y (\theta , \varphi ) &= \lambda \label {6.1.10} \end{align}        \]

Equations \(\ref{6.1.9}\) and \(\ref{6.1.10}\) represent the radial differential equation and the angular differential equation, respectively. As we describe below, they are solved separately to give the \(Y (\theta , \varphi )\) angular functions and the R(r) radial functions.

 

Complete the steps leading from Equations \(\ref{6.1.7}\) to \(\ref{6.1.9}\) and \(\ref{6.1.10}\).

Rearranging Equation \(\ref{6.1.10}\) yields

\[\hat {M} ^2 Y^{m_l}_l (\theta , \varphi ) = \lambda Y^{m_l}_l (\theta , \varphi ) \label {6.1.11}        \]

where we have added the indices \(l\) and \(m_l\) to identify a particular spherical harmonic function. Note that the notation has changed from that used with the Rigid Rotor; it is customary to use \(J\) and \(m_J\) to represent the angular momentum quantum numbers for rotational states, but for electronic states, it is customary to use \(l\) and \(m_l\) to represent the same thing. Furthermore, the electronic angular momentum is designated by \(L\) and the corresponding operator is called \(\hat {L}\). In complete electronic notation, Equation \(\ref{6.1.11}\) is

\[ \hat {L} ^2 Y^{m_l}_l (\theta , \varphi ) = \lambda Y^{m_l}_l (\theta , \varphi ) \label {6.1.12}        \]

Equation \(\ref{6.1.12}\) says that \(Y^{m_l}_l (\theta , \varphi )\) must be an eigenfunction of the angular momentum operator \(\hat {L} ^2\) with eigenvalue λ. We know from the discussion of the Rigid Rotor that the eigenvalue \(λ\) is \(J(J+1)ħ^2\), or in electronic notation, \(l (l + 1) \hbar ^2\). Consequently, Equation \(\ref{6.1.12}\) becomes

\[ \hat {L} ^2 Y^{m_l}_l (\theta , \varphi ) = l (l + 1) \hbar ^2 Y^{m_l}_l (\theta , \varphi ) \label{6.1.13}        \]

Using this value for λ and rearranging Equation \ref{6.1.9}, we obtain

\[ - \dfrac {\hbar ^2}{2 \mu r^2} \dfrac {\partial}{\partial r} r^2 \dfrac {\partial}{\partial r} R(r) + \left [ \dfrac {l(l +1) \hbar ^2}{2 \mu r^2} + V (r) - E \right ] R (r) = 0 \label {6.1.14}        \]

 

Write the steps leading from Equation \(\ref{6.1.9}\) to Equation \(\ref{6.1.14}\).

The details for solving Equation \(\ref{6.1.14}\) are provided elsewhere, but the procedure and consequences are similar to previously examined cases. As for the harmonic oscillator, an asymptotic solution (valid at large \(r\)) is found, and then the complete solutions are written as products of the asymptotic solution and polynomials arising from sequential truncations of a power series expansion.

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")


## 6.2: The Wavefunctions of a Rigid Rotator are Called Spherical Harmonics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.02%3A_The_Wavefunctions_of_a_Rigid_Rotator_are_Called_Spherical_Harmonics

The solutions to the hydrogen atom Schrödinger equation are functions that are products of a spherical harmonic function and a radial function:

\[ \psi _{n, l, m_l } (r, \theta , \phi) = R_{n,l} (r) Y^{m_l}_l (\theta , \phi) \label {6.2.20} \]

The wavefunctions for the hydrogen atom depend upon the three variables \(r\), \(\theta\), and \(\phi \) and the three quantum numbers n, \(l\), and \(m_l\). The variables give the position of the electron relative to the nucleus in spherical coordinates. The absolute square of the wavefunction, \(| \psi (r, \theta , \phi )|^2\), evaluated at \(r\), \(\theta \), and \(\phi\) gives the probability density of finding the electron inside a differential volume \(d \tau\), centered at the position specified by \(r\), \(\theta \), and \(\phi\).

 

What is the value of the integral (in braket notation)

\[\langle \psi (r, \theta , \phi ) | \psi (r, \theta , \phi ) \rangle \;? \nonumber \]

or expanded in integral notation (in Cartesian coordinates)

\[ \int \limits_{-\infty}^{+\infty} \int \limits_{-\infty}^{+\infty} \int \limits_{-\infty}^{+\infty} | \psi (x, y , z)|^2 \,dx\,dy\,dz \nonumber \]

or expanded in integral notation (in spherical coordinates)

\[ \int \limits_{0}^{+\infty} \int \limits_{0}^{\pi} \int \limits_{0}^{+2\pi} | \psi (r, \theta , \phi)|^2 r^2\sin \theta \,d\theta\, d\phi\,dr \nonumber \]

    Answer
    
    
No need to know the functional form of the hydrogen atom eigenstates in any coordinate system. If the eigenstates (i.e., solutions to the hydrogen atom Schrödinger equation) are normalized - as we normally like them- then this integral will be 1.
    

The quantum numbers have names:

    
- \(n\) is called the principal quantum number,
    
- \(l\) is called the angular momentum quantum number, and
    
- \(m_l\) is called the magnetic quantum number because (as we will see, the energy in a magnetic field depends upon \(m_l\)).

Often \(l\) is called the azimuthal quantum number because it is a consequence of the \(\theta\)-equation, which involves the azimuthal angle \(\Theta \), referring to the angle to the zenith. These quantum numbers have specific values that are dictated by the physical constraints or boundary conditions imposed upon the Schrödinger equation: \(n\) must be an integer greater than 0, \(l\) can have the values 0 to \(n‑1\), and \(m_l\) can have \(2l + 1\) values ranging from \(-l\) to \(+l\) in unit or integer steps. The total number of orbitals with a particular value of \(n\) is \(n^2\) - i.e., this is the degeneracy of the system.

 

The values of the quantum number \(l\) usually are coded by a letter: s means 0, p means 1, d means 2, f means 3; the next codes continue alphabetically (e.g., g means \(l = 4\)). The quantum numbers specify the quantization of physical quantities. The discrete energies of different states of the hydrogen atom are given by \(n\), the magnitude of the angular momentum is given by \(l\), and one component of the angular momentum (usually chosen by chemists to be the z‑component) is given by \(m_l\).

The \(\Phi\) function is found to have the quantum number \(m\), where

\[\Phi_m (\phi) = A_m e^{im\phi} \nonumber \]

and \(A_m\) is the normalization constant and \(m = 0, \pm1, \pm2 ... \pm\infty\). The \(\Theta\) function was solved and is known as Legendre polynomials, which have quantum numbers \(m\) and \(\ell\). When \(\Theta\) and \(\Phi\) are multiplied together, the product is known as spherical harmonics with labeling \(Y_{J}^{m} (\theta, \phi)\).

Figure 6.2.1: Spherical Harmonics as commonly displayed, sorted by increasing energies and aligned for symmetry.

Figure 6.2.1 shows the spherical harmonics \(Y_J^M\), which are solutions of the angular Schrödinger equation. These are explicitly written in Table 6.2.1 . Notice that these functions are complex in nature.

    Table 6.2.1 : spherical harmonics \(Y_J^M\)
     | 
        

             | 
            \(m_J\)
            
             | 
            \(J\)
            
             | 
            \(\Theta ^{m_J}_J (\theta)\)
            
             | 
            \(\Phi (\varphi)\)
            
             | 
            \(Y^{m_J}_J (\theta , \varphi)\)
            
        
    
    
        

             | 0
             | 0
             | \(\dfrac {1}{\sqrt {2}}\)
             | \(\dfrac {1}{\sqrt {2 \pi}}\)
             | \(\dfrac {1}{\sqrt {4 \pi}}\)
        
        

             | 0
             | 1
             | \(\sqrt {\dfrac {3}{2}}\cos \theta\)
             | \(\dfrac {1}{\sqrt {2 \pi}}\)
             | \(\sqrt {\dfrac {3}{4 \pi}}\cos \theta\)
        
        

             | 1
             | 1
             | \(\sqrt {\dfrac {3}{4}}\sin \theta\)
             | \(\dfrac {1}{\sqrt {2 \pi}}e^{i \varphi}\)
             | \(\sqrt {\dfrac {3}{8 \pi}}\sin \theta e^{i \varphi}\)
        
        

             | -1
             | 1
             | \(\sqrt {\dfrac {3}{4}}\sin \theta\)
             | \(\dfrac {1}{\sqrt {2 \pi}}e^{-i\varphi}\)
             | \(\sqrt {\dfrac {3}{8 \pi}}\sin \theta e^{-i \varphi}\)
        
        

             | 0
             | 2
             | \(\sqrt {\dfrac {5}{8}}(3\cos ^2 \theta - 1)\)
             | \(\dfrac {1}{\sqrt {2 \pi}}\)
             | \(\sqrt {\dfrac {5}{16\pi}}(3\cos ^2 \theta - 1)\)
        
        

             | 1
             | 2
             | \(\sqrt {\dfrac {15}{4}} \sin \theta \cos \theta \)
             | \(\dfrac {1}{\sqrt {2 \pi}}e^{i \varphi}\)
             | \(\sqrt {\dfrac {15}{8\pi}} \sin \theta \cos \theta e^{i\varphi}\)
        
        

             | -1
             | 2
             | \(\sqrt {\dfrac {15}{4}} \sin \theta \cos \theta \)
             | \(\dfrac {1}{\sqrt {2 \pi}}e^{-i\varphi}\)
             | \(\sqrt {\dfrac {15}{8\pi}} \sin \theta \cos \theta e^{-i\varphi}\)
        
        

             | 2
             | 2
             | \(\sqrt {\dfrac {15}{16}} \sin ^2 \theta \)
             | \(\dfrac {1}{\sqrt {2 \pi}}e^{2i\varphi}\)
             | \(\sqrt {\dfrac {15}{32\pi}} \sin ^2 \theta e^{2i\varphi} \)
        
        

             | -2
             | 2
             | \(\sqrt {\dfrac {15}{16}} \sin ^2 \theta \)
             | \(\dfrac {1}{\sqrt {2 \pi}}e^{-2i\varphi}\)
             | \(\sqrt {\dfrac {15}{32\pi}} \sin ^2 \theta e^{-2i\varphi} \)
        
    

 

Consider several values for \(n\), and show that the number of orbitals for each \(n\) is \(n^2\).

 

Construct a table summarizing the allowed values for the quantum numbers \(n\), \(l\), and \(m_l\). for energy levels 1 through 7 of hydrogen.

 

The notation 3d specifies the quantum numbers for an electron in the hydrogen atom.

    
- What are the values for \(n\) and \(l\)?
    
- What are the values for the energy and angular momentum?
    
- What are the possible values for the magnetic quantum number?
    
- What are the possible orientations for the angular momentum vector?

    Answer
    
    
        
- \(n=3\) and \(l=2\)
        
- Energy: \[E_{n}=\frac{E_{1}}{n^{2}}=\frac{-13.6 \mathrm{eV}}{9}=-1.51 \mathrm{eV} \nonumber \] and angular momentum \[\sqrt{l(l+1)} \hbar=\sqrt{2 \times 3} \hbar=2.584 \times 10^{-34} J \cdot S \nonumber \]
        
- Magnetic quantum number: \[m_{l}=-2,-1,0,1,2 \nonumber \]
        
- 
    
    

## Atomic Orbitals

The hydrogen atom wavefunctions, \(\psi (r, \theta , \phi )\), are called atomic orbitals. An atomic orbital is a function that describes one electron in an atom. The wavefunction with \(n = 1\), \(l = 0\), and \(m_{l}=0\) is called the 1s orbital, and an electron that is described by this function is said to be “in” the 1s orbital, i.e. have a 1s orbital state. The constraints on \(n\), \(\ell\), and \(m_\ell\) that are imposed during the solution of the hydrogen atom Schrödinger equation explain why there is a single 1s orbital, why there are three 2p orbitals, five 3d orbitals, etc. We will see when we consider multi-electron atoms, these constraints explain the features of the Periodic Table. In other words, the Periodic Table is a manifestation of the Schrödinger model and the physical constraints imposed to obtain the solutions to the Schrödinger equation for the hydrogen atom.

The first few solutions of the Schrödinger equation for the H atom are:

    Table 6.2.1 : The solutions to the Schrödinger equation for one-electron atoms and ions. \(Z\) is the atomic number of the nucleus, and \(\rho = \frac {Zr}{a_0}\), where \(a_0\) is the Bohr radius and r is the radial variable.
     | 
        

             |  
             | 
            \(n\)
            
             | 
            \(l\)
            
             | 
            \(m_l\)
            
             | 
            \(\psi_{n,l,m_l}\)
            
        
    
    
        

             | \(\psi_{100}\)
             | \(1\)
             | 
            
\(0\)
            
             | \(m_{l} = 0\)
             | \(\frac{1}{\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{3}{2}}e^{- \frac{Zr}{a_{0}}}\)
        
        

             | \(\psi_{200}\)
             | \(2\)
             | \(0\)
             | \(m_{l} = 0\)
             | \(\frac{1}{\sqrt{32\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{3}{2}}\left( 2 - \frac{Zr}{a_{0}} \right)e^{- \frac{Zr}{2a_{0}}}\)
        
        

             | \(\psi_{210}\)
             | \(2\)
             | \(1\)
             | \(m_{l} = 0\)
             | \(\frac{1}{\sqrt{32\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}re^{- \frac{Zr}{2a_{0}}}\cos\theta\)
        
        

             | \(\psi_{21\pm 1}\)
             | \(2\)
             | \(1\)
             | \(m_{l} = \pm 1\)
             | \(\frac{1}{\sqrt{64\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}re^{- \frac{Zr}{2a_{0}}}\sin\theta e^{\pm i\phi}\)
        
        

             | \(\psi_{300}\)
             | \(3\)
             | \(0\)
             | \(m_{l} = 0\)
             | \(\frac{1}{81\sqrt{3\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{3}{2}}\left( 27 - 18\frac{Zr}{a_{0}} + 2\frac{Z^2r^2}{a_{0}^2} \right)e^{- \frac{Zr}{3a_{0}}}\)
        
        

             | \(\psi_{310}\)
             | \(3\)
             | \(1\)
             | \(m_{l} = 0\)
             | \(\frac{\sqrt{2}}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}r\left( 6 - \frac{Zr}{a_{0}} \right)e^{- \frac{Zr}{3a_{0}}}\cos\theta\)
        
        

             | \(\psi_{31\pm 1}\)
             | \(3\)
             | \(1\)
             | \(m_{l} = \pm 1\)
             | \(\frac{1}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}r\left( 6 - \frac{Zr}{a_{0}} \right)e^{- \frac{Zr}{3a_{0}}}\sin\theta e^{\pm i\phi}\)
        
        

             | \(\psi_{320}\)
             | \(3\)
             | \(2\)
             | \(m_{l} = 0\)
             | \(\frac{1}{81\sqrt{6\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\left( 3\cos^{2}\theta - 1 \right)\)
        
        

             | \(\psi_{32\pm 1}\)
             | \(3\)
             | \(2\)
             | \(m_{l} = \pm 1\)
             | \(\frac{1}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\sin\theta\cos\theta e^{\pm i\phi}\)
        
        

             | \(\psi_{32\pm 2}\)
             | \(3\)
             | \(2\)
             | \(m_{l} = \pm 2\)
             | \(\frac{1}{162\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\sin^{2}\theta e^{\pm 2i\phi}\)
        
    

We can take superposition states of the solutions to obtain real wavefunctions that do not have any imaginary components:

    Table 6.2.2 : The real solutions to the Schrödinger equation for one-electron atoms and ions. \(Z\) is the atomic number of the nucleus, and \(\rho = \frac {Zr}{a_0}\), where \(a_0\) is the Bohr radius and r is the radial variable.
     | 
        

             |  
             | 
            \(n\)
            
             | 
            \(l\)
            
             | 
            \(m_l\)
            
             | \(\psi_{n,l}\)
        
    
    
        

             | \(\psi_{1s}\)
             | \(1\)
             | \(0\)
             | \(0\)
             | \(\frac{1}{\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{3}{2}}e^{- \frac{Zr}{a_{0}}}\)
        
        

             | \(\psi_{2s}\)
             | \(2\)
             | \(0\)
             | \(0\)
             | \(\frac{1}{\sqrt{32\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{3}{2}}\left( 2 - \frac{Zr}{a_{0}} \right)e^{- \frac{Zr}{2a_{0}}}\)
        
        

             | \(\psi_{2p_z}\)
             | \(2\)
             | \(1\)
             | \(0\)
             | \(\frac{1}{\sqrt{32\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}re^{- \frac{Zr}{2a_{0}}}\cos\theta\)
        
        

             | \(\psi_{2p_x}\)
             | \(2\)
             | \(1\)
             | \(\pm 1\)
             | \(\frac{1}{\sqrt{32\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}re^{- \frac{Zr}{2a_{0}}}\sin\theta\cos\phi\)
        
        

             | \(\psi_{2p_y}\)
             | \(2\)
             | \(1\)
             | \(\pm 1\)
             | \(\frac{1}{\sqrt{32\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}re^{- \frac{Zr}{2a_{0}}}\sin\theta\sin\phi\)
        
        

             | \(\psi_{3s}\)
             | \(3\)
             | \(0\)
             | \(0\)
             | \(\frac{1}{81\sqrt{3\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{3}{2}}\left( 27 - 18\frac{Zr}{a_{0}} + 2\frac{Z^{2}r^{2}}{a_{0}^{2}} \right)e^{- \frac{Zr}{3a_{0}}}\)
        
        

             | \(\psi_{3p_z}\)
             | \(3\)
             | \(1\)
             | \(0\)
             | \(\frac{\sqrt{2}}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}r\left( 6 - \frac{Zr}{a_{0}} \right)e^{- \frac{Zr}{3a_{0}}}\cos\theta\)
        
        

             | \(\psi_{3p_x}\)
             | \(3\)
             | \(1\)
             | \(\pm 1\)
             | \(\frac{\sqrt{2}}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}r\left( 6 - \frac{Zr}{a_{0}} \right)e^{- \frac{Zr}{3a_{0}}}\sin\theta\cos\phi\)
        
        

             | \(\psi_{3p_y}\)
             | \(3\)
             | \(1\)
             | \(\pm 1\)
             | \(\frac{\sqrt{2}}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{5}{2}}r\left( 6 - \frac{Zr}{a_{0}} \right)e^{- \frac{Zr}{3a_{0}}}\sin\theta\sin\phi\)
        
        

             | \(\psi_{3d_{z^2}}\)
             | \(3\)
             | \(2\)
             | \(0\)
             | \(\frac{1}{81\sqrt{6\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\left( 3\cos^{2}\theta - 1 \right)\)
        
        

             | \(\psi_{3d_{xz}}\)
             | \(3\)
             | \(2\)
             | \(\pm 1\)
             | \(\frac{\sqrt{2}}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\sin\theta\cos\theta\cos\phi\)
        
        

             | \(\psi_{3d_{yz}}\)
             | \(3\)
             | \(2\)
             | \(\pm 1\)
             | \(\frac{\sqrt{2}}{81\sqrt{\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\sin\theta\cos\theta\sin\phi\)
        
        

             | \(\psi_{3d_{x^2-y^2}}\)
             | \(3\)
             | \(2\)
             | \(\pm 2\)
             | \(\frac{1}{81\sqrt{2\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\sin^{2}\theta\cos{2\phi}\)
        
        

             | \(\psi_{3d_{xy}}\)
             | \(3\)
             | \(2\)
             | \(\pm 2\)
             | \(\frac{1}{81\sqrt{2\pi}}\left( \frac{Z}{a_{0}} \right)^{\frac{7}{2}}r^{2}e^{- \frac{Zr}{3a_{0}}}\sin^{2}\theta\sin{2\phi}\)
        
    

These are the wavefunctions that are most often depicted. Visualizing the variation of an electronic wavefunction with \(r\), \(\theta\), and \(\phi\) is important because the absolute square of the wavefunction depicts the charge distribution (electron probability density) in an atom or molecule. The charge distribution is central to chemistry because it is related to chemical reactivity. For example, an electron-deficient part of one molecule is attracted to an electron-rich region of another molecule, and such interactions play a major role in chemical interactions ranging from substitution and addition reactions to protein folding and the interaction of substrates with enzymes.

Visualizing wavefunctions and charge distributions is challenging because it requires examining the behavior of a function of three variables in three-dimensional space. This visualization is made easier by considering the radial and angular parts separately, but plotting the radial and angular parts separately do not reveal the shape of an orbital very well. The shape can be revealed better in a probability density plot. To make such a three-dimensional plot, divide space up into small volume elements, calculate \(\psi^* \psi \) at the center of each volume element, and then shade, stipple or color that volume element in proportion to the magnitude of \(\psi^* \psi \). Do not confuse such plots with polar plots, which look similar. Probability densities also can be represented by contour maps, as shown in Figure 6.2.2 .

Figure 6.2.2: Contour plots in the x-y plane for the \(2p_x\) and \(3p_x\) orbitals of the hydrogen atom. The plots map lines of constant values of \(R(r)^2\); red lines follow paths of high \(R(r)^2\), blue for low \(R(r)^2\). The angular function used to create the figure was a linear combination of two Spherical Harmonic functions.

Methods for separately examining the radial portions of atomic orbitals provide useful information about the distribution of charge density within the orbitals. Graphs of the radial functions, \(R(r)\), for the 1s, 2s, and 2p orbitals plotted in Figure 6.2.3 .

Figure 6.2.3: Radial function, \(R(r)\), for the 1s, 2s, and 2p orbitals.

The 1s function in Figure 6.2.3 starts with a high positive value at the nucleus and exponentially decays to essentially zero after 5 Bohr radii. The high value at the nucleus may be surprising, but as we shall see later, the probability of finding an electron at the nucleus is vanishingly small.

Next notice how the radial function for the 2s orbital, Figure 6.2.3 , goes to zero and becomes negative. This behavior reveals the presence of a radial node in the function. A radial node occurs when the radial function equals zero other than at \(r = 0\) or \(r = ∞\). Nodes and limiting behaviors of atomic orbital functions are both useful in identifying which orbital is being described by which wavefunction. For example, all of the s functions have non-zero wavefunction values at \(r = 0\), but p, d, f and all other functions go to zero at the origin. It is useful to remember that there are \(n-1-l\) radial nodes in a wavefunction, which means that a 1s orbital has no radial nodes, a 2s has one radial node, and so on.

 

Examine the mathematical forms of the radial wavefunctions. What feature in the functions causes some of them to go to zero at the origin while the s functions do not go to zero at the origin?

 

What mathematical feature of each of the radial functions controls the number of radial nodes?

    Answer
    
    
The Laguerre polynomial controls the radial nodes with the number of roots for the Laguerre polynomial is the number of radial nodes.
    

 

At what value of \(r\) does the 2s radial node occur?

    Answer
    
    
A node exists when the radial portion of the wavefunction equals 0. The radial portion of the 2s wavefunction is:

    
\[R(r) = \left(\frac{1}{2 \sqrt{2}}\right)\left(\frac{Z}{\alpha_{0}}\right)^{\frac{3}{2}}(2-\rho) e^{\frac{-\rho}{2}} \nonumber \]

    
where \(\rho=\frac{Z r}{\alpha_{0}}\), \(Z=1\) for the hydrogen atom and \(\alpha_{0}\) is the Bohr radius.

    
Therefore:

    
\[R(r) = \left(\frac{1}{2 \sqrt{2}}\right)\left(\frac{1}{\alpha_{0}}\right)^{\frac{3}{2}}\left(2-\frac{r}{\alpha_{0}}\right) e^{\frac{-2 r}{\alpha_{0}}} \nonumber \]

    
For this wavefunction:

    
        
- \(\left(\frac{1}{\alpha_{0}}\right)^{\frac{3}{2}}\) is a constant and will never equal 0.
        
- \(e^{\frac{-2 r}{\alpha_{0}}}\) is an exponential, and will also never equal 0.
    

    
Therefore, our node is when \(\left(2-\frac{r}{\alpha_{0}}\right)=0\) and \[r=2 \alpha_{0} \nonumber \]
    

 

Make a table that provides the energy, number of radial nodes, and the number of angular nodes and total number of nodes for each function with \(n = 1\), \(n=2\), and \(n=3\). Identify the relationship between the energy and the number of nodes. Identify the relationship between the number of radial nodes and the number of angular nodes.

    Answer
    
    
         | 
            

                 | Wavefunction
                 | Energy
                 | Total Nodes
                 | Radial Nodes
                 | Angular Nodes
            
        
        
            

                 | 1s
                 | 13.6 eV
                 | 0
                 | 0
                 | 0
            
            

                 | 2s
                 | 3.4 eV
                 | 1
                 | 1
                 | 0
            
            

                 | 2p
                 | 3.4 eV
                 | 1
                 | 0
                 | 1
            
            

                 | 3s
                 | 1.5 eV
                 | 2
                 | 2
                 | 0
            
            

                 | 3p
                 | 1.5 eV
                 | 2
                 | 1
                 | 1
            
            

                 | 3d
                 | 1.5 eV
                 | 2
                 | 0
                 | 2
            
        
    
    
    The energy of the electron in each wavefunction is \[E = \dfrac{Z^2E_h}{2n^2} \nonumber \]
    The number of total nodes is (N-1\), the number of radial nodes is \(N-L-1\) and the number of angular nodes is \(L\).

The quantity \(R(r)^* R(r)\) gives the radial probability density; i.e., the probability density for the electron to be at a point located the distance \(r\) from the proton. Radial probability densities for three atomic orbitals are plotted in Figure 6.2.4 .

Figure 6.2.4: Radial probability densities for the 1s, 2s, and 2p orbitals.

## Probabilities and Distribution Functions

When the radial probability density for every value of \(r\) is multiplied by the area of the spherical surface represented by that particular value of r, we get the radial distribution function. The radial distribution function gives the probability density for an electron to be found anywhere on the surface of a sphere located a distance r from the proton. Since the area of a spherical surface is \(4 \pi r^2\), the radial distribution function is given by

\[\underbrace{4 \pi r^2 R(r) ^* R(r)}_{\text{radial probability density}} \nonumber \]

Radial distribution functions are shown in Figure 6.2.5 . At small values of \(r\), the radial distribution function is low because the small surface area for small radii modulates the high value of the radial probability density function near the nucleus. As we increase \(r\), the surface area associated with a given value of r increases, and the \(r^2\) term causes the radial distribution function to increase even though the radial probability density is beginning to decrease. At large values of \(r\), the exponential decay of the radial function outweighs the increase caused by the \(r^2\) term and the radial distribution function decreases.

Figure 6.2.5: The radial distribution function for the 1s, 2s, and 2p orbitals.

 

Write a quality comparison of the radial function and radial distribution function for the 2s orbital. See Figure 6.2.6 .

    Answer
    
    
\(R(r)\) is the radial function of the eigenstate and \(4\pi r^2 R(r)^* R(r)\) gives the radial distribution function of the distance of electron at distance \(r\) from the nucleus (i.e., the probability integrated over all angles).

    
The radial probability function is low at small values of \(r\) because of a small surface area near nucleus, for example at 2s at a small value of \(r\) the radial probability function is low. At higher values of \(r\) the surface area increases while radial probability density decreases, this causes the radial distribution function to increase. In contrast the radial probability density is high at small surface area and when \(r\) is near the nucleus, i.e low values of \(r\).
    

Figure 6.2.6: Comparison of a) the radial distribution function and b) the radial probability density for the 2s orbital.


## 6.3: The Three Components of Angular Momentum Cannot be Measured Simultaneously with Arbitrary Precision
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.03%3A_The_Three_Components_of_Angular_Momentum_Cannot_be_Measured_Simultaneously_with_Arbitrary_Precision

- Understand how to measure the orbital angular momentum of an electron around a nucleus.
    
- Understand how the Heisenburgh Uncertainty Principle extends to orbital angular momenta.
    
- Manipulate the angular momenta cyclic permutations that allow two of the three projects to be simultaneous measured

 

Consider a particle described by the Cartesian coordinates \((x, y, z)\equiv \vec{r}\) and their conjugate momenta \((p_x, p_y, p_z)\equiv \vec{p}\). The classical definition of the orbital angular momentum of such a particle about the origin is (i.e., via the vector cross product):

\[ \vec{L} = \vec{r} \times \vec{p} \nonumber \]

which can be separated into projections into each of the primary axes :

\[ \begin{align*} L_x &= y\, p_z - z\, p_y, \label{6.3.1a} \\[4pt] L_y &= z\, p_x - x\, p_z \label{6.3.1b} \\[4pt] L_z &= x\,p_y - y \,p_x \label{6.3.1c} \end{align*}        \]

Extending this discussion to the quantum mechanics, we can assume that the operators \((\hat{L}_x, \hat{L}_y, \hat{L}_z)\equiv \vec{L}\) - that represent the components of orbital angular momentum in quantum mechanics - can be defined in an analogous manner to the corresponding components of classical angular momentum. In other words, we are going to assume that the above equations specify the angular momentum operators in terms of the position and linear momentum operators.

In Cartesian coordinates, the three operators for the orbital angular momentum components can be written as

\[\hat{L}_x = -{\rm i}\,\hbar\left(y\,\dfrac{\partial}{\partial z} - z\,\dfrac{\partial} {\partial y}\right) \label{6.3.2a}        \]

\[ \hat{L}_y = -{\rm i}\,\hbar\left(z\,\dfrac{\partial}{\partial x} - x\,\dfrac{\partial} {\partial z}\right) \label{6.3.2b}        \]

\[ \hat{L}_z = -{\rm i}\,\hbar\left(x\,\dfrac{\partial}{\partial y} - y\,\dfrac{\partial} {\partial x}\right) \label{6.3.2c}        \]

These can be transforming to operators in standard spherical polar coordinates,

\[ \begin{align*} x &= r \,\sin\theta\, \cos\varphi \label{6.3.3a} \\[4pt] y &= r\, \sin\theta\, \sin\varphi \label{6.3.3b} \\[4pt] z &=r \cos \theta \label{ 6.3.3c} \end{align*}        \]

we obtain

\[ \begin{align*} \hat{L}_x &= {\rm i}\,\hbar\,\left(\sin\varphi\, \dfrac{\partial}{\partial \theta} + \cot\theta \cos\varphi\,\dfrac{\partial}{\partial \varphi}\right) \label{6.3.4a} \\[4pt] \hat{L}_y &= -{\rm i} \,\hbar\,\left(\cos\varphi\, \dfrac{\partial}{\partial\theta} -\cot\theta \sin\varphi \,\dfrac{\partial}{\partial \varphi}\right) \label{6.3.4b} \\[4pt] \hat{L}_z &= -{\rm i}\,\hbar\,\dfrac{\partial}{\partial\varphi} \label{6.3.4c} \end{align*}         \]

We can introduce a new operator \(\hat{L^2}\):

\[ \begin{align} \hat{L^2} &= \hat{L}_x^{\,2}+\hat{L}_y^{\,2}+\hat{L}_z^{\,2} \label{6.3.5} \\[4pt] &= - \hbar^2\left( \dfrac{1}{\sin\theta}\dfrac{\partial}{\partial \theta} \sin \theta \dfrac{\partial}{\partial \theta} + \dfrac{1}{\sin^2\theta}\dfrac{\partial^2} {\partial\varphi^2}\right) \label{6.3.6} \end{align}         \]

The eigenvalue problem for \(\hat{L^2}\) takes the form

\[\hat{L^2} | \psi \rangle = \lambda \,\hbar^2 | \psi \rangle \label{6.3.6a}        \]

where \(\psi(r, \theta, \varphi)\) is the wavefunction, and \(\lambda\) is a number. Let us write

\[ \psi(r, \theta, \varphi) = R(r) \,Y(\theta, \varphi) \label{6.3.6b}        \]

By definition,

\[\boxed{L^2 \,Y_{l}^{m_l} = l\,(l+1)\,\hbar^2\,Y_{l}^{m_l}} \label{6.3.9}        \]

where \(l\) is an integer. This is an important conclusion that argues the angular momentum is quantized with the square of the magnitude of the angular momentum only capable of assume one of the discrete set of values (Equation \(\ref{6.3.9}\)). From this, the amplitude of angular momentum can be expressed

\[\boxed{ |\vec{L}| =\sqrt{L^2} = \sqrt{l(l+1)} \hbar }\label{6.3.10}        \]

##### Warning

We often refer to a particle in a state with angular momentum quantum number \(l\) as having angular momentum \(l\), rather than saying that it has angular momentum of \(\sqrt{l(l+1)} \hbar\) magnitude, primarily since it is awkward to say quickly.

The properties of spherical harmonics that the z-component of the angular momentum (\(L_z\)) is also quantized and can only assume a one of a discrete set of values

\[ L_z \,Y_{l}^{m_l} = m\,\hbar\,Y_l^{m_l} \label{6.3.11}        \]

where \(m_l\) is an integer lying in the range \(-l\leq m_l \leq l\).

    
- \(l\) is sometimes called "azimuthal quantum number" or "orbital quantum number"
    
- \(m_l\) is sometimes called "magnetic quantum number"

## Simultaneous Measurements

Note that observables associated with \(\hat{L}_x\), \(\hat{L}_y\), and \(\hat{L}_z\) can, in principle, be measured. However, to determine if they can be measured simultaneously with infinite precision, the corresponding operators must commute. Remember that the fundamental commutation relations satisfied by the position and linear momentum operators are:

\[ \begin{align*} [\hat{x}_i, \hat{x}_j] &=0 \label{6.3.12} \\[4pt] [\hat{p}_i, \hat{p}_j] &=0 \label{6.3.13} \\[4pt] [\hat{x}_i, \hat{p}_j] &= {\rm i}\,\hbar \,\delta_{ij} \label{6.3.14} \end{align*}        \]

where \(i\) and \(j\) stand for either \(x\), \(y\), or \(z\). Consider the commutator of the operators \(\hat{L}_x\) and \(\hat{L}_z\) :

\[ \begin{align*} [\hat{L}_x, \hat{L}_y] & = [(y\,p_z-z\,p_y), (z\,p_x-x \,p_z)] \\[4pt] &= y\,[p_z, z]\,p_x + x\,p_y\,[z, p_z] \label{6.3.15} \\[4pt] &= {\rm i}\,\hbar\,(-y \,p_x+ x\,p_y) \\[4pt] &= {\rm i}\,\hbar\, \hat{L}_z \label{6.3.16} \end{align*}        \]

The cyclic permutations of the above result yield the fundamental commutation relations satisfied by the components of an orbital angular momentum:

\[[\hat{L}_x, \hat{L}_y] = {\rm i}\,\hbar\, \hat{L}_z \label{6.3.17a}        \]

\[[\hat{L}_y, \hat{L}_z] = {\rm i}\,\hbar\, \hat{L}_x \label{6.3.17b}        \]

\[[\hat{L}_z, \hat{L}_x] = {\rm i}\,\hbar\, \hat{L}_y \label{6.3.17c}        \]

The three commutation relations (Equations \(\ref{6.3.17a}\) - \(\ref{6.3.17c}\)) are the foundation for the whole theory of angular momentum in quantum mechanics. Whenever we encounter three operators having these commutation relations, we know that the dynamical variables that they represent have identical properties to those of the components of an angular momentum (which we are about to derive). In fact, we shall assume that any three operators that satisfy the commutation relations (Equations \(\ref{6.3.17a}\) - \(\ref{6.3.17c}\)) represent the components of some sort of angular momentum.

Any three operators that satisfy the cyclic commutation relations represent the components of some sort of angular momentum.

 

Show that the \(\hat{L^2}\) and \(\hat{L}_x\) operators commute.

###### Solution

We want to confirm that \([\hat{L^2}, \hat{L}_x] = 0\) that from Equation \(\ref{6.3.5}\) this can be expanded

\[[\hat{L^2}, \hat{L}_x] = [\hat{L}_x^2 + \hat{L}_y^2 + \hat{L}_z^2, \hat{L}_x] \nonumber \]

from the properties of commutators, this can be expanded

\[[\hat{L^2}, \hat{L}_x] = [\hat{L}_x^2, \hat{L}_x] + [\hat{L}_y^2, \hat{L}_x] + [\hat{L}_z^2 , \hat{L}_x] \nonumber \]

However,

\[[\hat{L}_x^2, \hat{L}_x] = \hat{L}_x^2 \hat{L}_x - \hat{L}_x \hat{L}_x^2 = \hat{L}_x \hat{L}_x \hat{L}_x - \hat{L}_x \hat{L}_x \hat{L}_x = 0\nonumber \]

So

\[ \begin{align*} [\hat{L^2}, \hat{L}_x] &= [\hat{L}_y^2, \hat{L}_x] + [\hat{L}_z^2, \hat{L}_x]\nonumber \\ &= \hat{L}_y^2 \hat{L}_x - \hat{L}_x \hat{L}_y^2 + \hat{L}_z^2 \hat{L}_x - \hat{L}_x \hat{L}_z^2 \nonumber \\ &= \hat{L}_y \hat{L}_y \hat{L}_x - \hat{L}_x \hat{L}_y \hat{L}_y + \hat{L}_z \hat{L}_z \hat{L}_x - \hat{L}_x \hat{L}_z \hat{L}_z \nonumber \end{align*} \]

Lets look at some related forms which can be used to simplify the above expression. The first two terms can and final two terms can be rewritten as different commutators

\[ \begin{align*} [\hat{L}_y , \hat{L}_x] &= \hat{L}_y + \hat{L}_y [\hat{L}_y , \hat{L}_x] \nonumber \\ &= (\hat{L}_y \hat{L}_x - \hat{L}_x \hat{L}_y) \hat{L}_y + \hat{L}_y (\hat{L}_y \hat{L}_x - \hat{L}_x \hat{L}_y) \nonumber \\ &= \cancel{\hat{L}_y \hat{L}_x \hat{L}_y} - \hat{L}_x \hat{L}_y \hat{L}_y + \hat{L}_y \hat{L}_y \hat{L}_x - \cancel{\hat{L}_y \hat{L}_x \hat{L}_y} \nonumber \end{align*} \]

The first & fourth terms cancel, giving

\[[\hat{L}_y , \hat{L}_x] \hat{L}_y + \hat{L}_y [\hat{L}_y , \hat{L}_x] = \hat{L}_y \hat{L}_y \hat{L}_x - \hat{L}_x \hat{L}_y \hat{L}_y \nonumber \]

Similarly,

\[[Lz , \hat{L}_x] \hat{L}_z + \hat{L}_z [\hat{L}_z, \hat{L}_x] = \hat{L}_z \hat{L}_z \hat{L}_x - \hat{L}_x \hat{L}_z \hat{L}_z \nonumber \]

So,

\[ \begin{align*} [\hat{L^2} , \hat{L}_x] &= [\hat{L}_y , \hat{L}_x] \hat{L}_y + \hat{L}_y [\hat{L}_y , \hat{L}_x] + [\hat{L}_z , \hat{L}_x] \hat{L}_z + \hat{L}_z [\hat{L}_z , \hat{L}_x]\nonumber \\[4pt] &= - i\hbar \hat{L}_z \hat{L}_y - i\hbar \hat{L}_y \hat{L}_z + i\hbar \hat{L}_y \hat{L}_z + ih \hat{L}_z \hat{L}_y \\[4pt] &= 0 \nonumber \end{align*}  \nonumber \]

One can also show similarly that

\[[\hat{L^2}, \hat{L}_y] = [\hat{L^2}, \hat{L}_z] = 0 \nonumber \]

Example 6.3.1
 shows that while \(L_z\) can be known with certainty, \(L_x\) and \(L_y\) would unknown. This means that every vector with the appropriate length and z-component can drawn to represent \(\vec{L}\), which forms a cone (Figure 6.3.1
). The expected value of the angular momentum for a given ensemble of systems in the quantum state characterized by \(l\) and \(m_l\) could be somewhere on this cone while it cannot be defined for a single system (since the components of \(L\) do not commute with each other).

Figure 6.3.1
: Illustration of the vector model of orbital angular momentum. (left) A set of states with quantum numbers \(l=1\), and \(m_l = -1, 0, +1,\). (right) A set of states with quantum numbers \(l=2\), and \(m_l = -2, -1, 0, +1, +2\). (Public Domain; Maschen via Wikipedia)

 

The mathematics of commutation relations is relatively straightforward, but what does it physically mean for an observable (Hermitian operator) to commute with another observable (Hermitian operator) in quantum mechanics?

If two operators \(\hat{A}\) and \(\hat{B}\) commute with each other then

\[\hat A \hat B - \hat B \hat A = 0, \nonumber \]

which can be rearranged to

\[\hat A \hat B = \hat B \hat A. \nonumber \]

This is not a trivial statement and many operations do not commute and hence the end-result depends on how you have ordered the operations.

If you recall that operators act on quantum mechanical states and give you a new state in return, then this means that with \(\hat{A}\) and \(\hat{B}\) commuting, the state you obtain from letting first \(\hat{A}\) act and then \(\hat{B}\) act on some initial state is the same as if you let first \(\hat{B}\) and then \(\hat{A}\) act on that state, i.e.,

\[\hat A \hat B | \psi \rangle = \hat B \hat A | \psi \rangle. \nonumber \]

Recall that when you perform a quantum mechanical measurement, you will always measure an eigenvalue of your operator, and after the measurement your state is left in the corresponding eigenstate. The eigenstates to the operator are precisely those states for which there is no uncertainty in the measurement: You will always measure the eigenvalue.

Therefore, \(\hat{B} |a \rangle\) must be an eigenfunction of \(\hat{A}\) with eigenvalue \(a\) just like \(|a \rangle\) itself is. That is essentially saying that \(|a \rangle\) is an eigenfunction of \(\hat{B}\).

A key example of this is since \(\hat{L^2}\) and \(\hat{L}_x\) commute (Example 6.3.1
) then both operators share the same eigenstates. Hence, we do no need to solve two eignevalue problems:

\[\hat{L^2} | \psi \rangle = \lambda | \psi \rangle  \nonumber \]

and

\[\hat{L}_x | \psi \rangle = \beta| \psi \rangle  \nonumber \]

If we solve one, we then know the eigenvalues (\(| \psi \rangle\)) for the other!

What does it mean when some observable \(\hat{A}\) commutes with the Hamiltonian \(\hat{H}\)? First, we get all the result from above: There is a simultaneous eigenbasis of the energy-eigenstates and the eigenstates of \(\hat{A}\). This can yield a tremendous simplification of the task of solving Schrödinger equations. For example, the Hamiltonian of the hydrogen atom commutes with \(\hat{L}\), the angular momentum operator, and with \(\hat{L}_z\), its z-component. This tells you that you can classify the eigenstates by an angular- and magnetic quantum number \(l\) and \(m\).

## Summary

In the quantum world, angular momentum is quantized. The square of the magnitude of the angular momentum (determined by the eigenvalues of the \(\hat{L^2}\) operator) can only assume one of the discrete set of values

\[L^2 = l(l + 1)\hbar^2 \nonumber \]

or the magnitude of the angular momentum

\[L = \sqrt{l(l + 1)}\hbar \nonumber \]

with \(l = 0, 1, 2, ... \nonumber\)

The z-component of the angular momentum (i.e., projection of \(L\) onto the \(z\)-axis) is also quantized with

\[L_z= m_{l} \hbar \nonumber \]

with \(m_l = -l, 0-1, ..., 0, ... +l +1, l \nonumber\) for a given value of \(l\). Hence, \(l\) and \(m_l\) are the angular momentum quantum number and the magnetic quantum number, respectively.

## Contributors and Attributions

    
- Richard Fitzpatrick  (Professor of Physics, The University of Texas at Austin)


## 6.4: Hydrogen Atomic Orbitals Depend upon Three Quantum Numbers
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.04%3A_Hydrogen_Atomic_Orbitals_Depend_upon_Three_Quantum_Numbers

- Recognize how the hydrogen atomic orbitals vary as a function of the three primary quantum numbers

The solutions to the hydrogen atom Schrödinger equation discussed previously are functions that are products of a spherical harmonic function and a radial function.

\[ \psi _{n, l, m_l } (r, \theta , \varphi) = \underbrace{R_{n,l} (r)}_{radial} \underbrace{ Y^{m_l}_l (\theta , \varphi)}_{angular} \label {6.1.14}   \]

The wavefunctions for the hydrogen atom depend upon the three variables \(r\), \(\theta\), and \(\varphi \) and the three quantum numbers \(n\), \(l\), and \(m_l\). The variables give the position of the electron relative to the proton in spherical coordinates. The absolute square of the wavefunction, \(| \psi (r, \theta , \varphi )|^2\), evaluated at \(r\), \(\theta \), and \(\varphi\) gives the probability density of finding the electron inside a differential volume \(d \tau\), centered at the position specified by \(r\), \(\theta \), and \(\varphi\).

 

Evaluate the following integrals

    
- \( \langle \psi (r, \theta, \varphi )| \psi (r, \theta , \varphi ) \rangle \nonumber\)
    
- \( \langle \psi (r, \theta, \varphi )| \psi (r', \theta' , \varphi' ) \rangle \nonumber\)

    Answer
    
    
a. This integral is equal to one since \(\psi(r, \theta, \varphi)\) are normalized eigenstates.

    
b. However, we can explicitly evaluate this integral for any arbitrary pair of eigenstates

    
\[\begin{align*} \langle\psi(r,\theta,\varphi)|\psi(r',\theta',\varphi')\rangle & = \int\limits_{all space}\psi^*(r,\theta,\varphi)\psi(r',\theta',\varphi')d\tau \\[4pt] &=\int\limits_{0}^{\infty} dr \int\limits_{0}^{\pi}d\theta\int\limits_{0}^{2\pi}d\varphi(r^2\sin(\theta))\overbrace{\psi*(r,\theta,\varphi)}^{R_{n,l}(r)Y_{l}^{m_l}(\theta,\varphi)}\overbrace{\psi(r,\theta,\varphi)}^{R_{n',l'}(r)Y_{l'}^{m'_l}(\theta,\varphi)} \\[4pt] &=\int \limits_{0}^{\infty} dr \int\limits_{0}^{\pi}d\theta \int \limits_{0}^{2\pi} d\varphi(r^2\sin(\theta))[R_{n,l}(r)Y_{l}^{m_l}(\theta,\varphi)][R_{n',l'}(r)Y_{l'}^{m'_l}(\theta,\varphi)] \\[4pt] &=\left[\int\limits_{0}^{\infty}r^2[R_{n,l}(r)R_{n',l'}(r)]dr\right]\left[\int\limits_{0}^{2\pi}\int\limits_{0}^{\pi}\sin(\theta)[Y_{l}^{m_l}(\theta,\varphi)Y_{l'}^{m'_l}(\theta,\varphi)]d\theta d\varphi \right] \\[4pt] &=\langle R_{n,l}(r)|R_{n',l'}(r)\rangle\langle Y_{l}^{m_l}(\theta,\varphi)|Y_{l'}^{m'_l}(\theta,\varphi)\rangle \\[4pt] &=(\delta_{nn'}\delta_{ll'})(\delta_{ll'}\delta_{mm'}) =\delta_{nn'}\delta_{ll'}\delta_{mm'} \end{align*} \]

    
While part a demonstrates normality of the eigenstates, part b demonstrates the orthogonality of the eigenstate (and normality too).
    

The quantum numbers \(n\), \(l\), and \(m_l\) have names:

    
- \(n\) is called the  principal quantum number ,
    
- \(l\) is called the  angular momentum quantum number , and
    
- \(m_l\) is called the  magnetic quantum number  because the energy in a magnetic field depends upon \(m_l\).

Often \(l\) is called the azimuthal quantum number because it is a consequence of the \(\theta\)-equation, which involves the azimuthal angle \(\Theta \), referring to the angle to the zenith.

The three quantum numbers have specific values that are dictated by the physical constraints or boundary conditions imposed upon the Schrödinger equation: n must be an integer greater than 0, \(l\) can have the values 0 to \(n‑1\), and \(m_l\) can have \(2l + 1\) values ranging from \(-l\) to \(+l\) in unit or integer steps. The values of the quantum number \(l\) usually are coded by a letter: s means 0, p means 1, d means 2, f means 3; the next codes continue alphabetically (e.g., g means \(l = 4\)). The quantum numbers specify the quantization of physical quantities. The discrete energies of different states of the hydrogen atom are given by n, the magnitude of the angular momentum is given by \(l\), and one component of the angular momentum (usually chosen by chemists to be the z‑component) is given by \(m_l\). The total number of orbitals with a particular value of \(n\) is \(n^2\).

 

Consider several values for \(n\), and show that the number of orbitals for each \(n\) is \(n^2\).

 

Construct a table summarizing the allowed values for the quantum numbers \(n\), \(l\), and \(m_l\) for energy levels 1 through 7 of hydrogen.

 

The notation 3d specifies the quantum numbers for an electron in the hydrogen atom. What are the values for \(n\) and \(l\) ? What are the values for the energy and angular momentum? What are the possible values for the magnetic quantum number? What are the possible orientations for the angular momentum vector?

## Radial Part of the Wavefunction

The asymptotic behavior (i.e., far away from the nucleus) to the radial part of the wavefunction is

\[ R_\text{asymptotic} (r) \sim \exp \left(-\dfrac {r}{n} a_0 \right) \label {6.1.15}   \]

where \(n\) will turn out to be a quantum number and \(a_0\) is the Bohr radius (~52.9 pm). Note that this function decreases exponentially with distance, in a manner similar to the decaying exponential portion of the harmonic oscillator wavefunctions, but with a different distance dependence, \(r\) vs. \(r^2\).

 

What happens to the magnitude of \(R_\text{asymptotic}(r)\) as the distance \(r\) from the proton approaches infinity? Sketch a graph of the function, \(R_\text{asymptotic}(r)\). Why might this behavior be expected for an electron in a hydrogen atom?

    Answer
    
    
\[R(r)=e^{-\frac{c}{n} a_{0}} \nonumber \]

    
As \(r\) approaches infinity, the exponential decay goes to zero, this is to be expected as the likelihood of an electron being found at an infinite distance away is almost zero too.

    

    

The polynomials produced by the truncation of the power series are related to the associated Laguerre polynomials, \(L_n , _l(r)\), where the set of \(c_i\) are constant coefficients.

\[L_{n, l} (r) = \sum _{r=0}^{n-l-1} c_i r^i \label {6.1.16}   \]

These polynomials are identified by two indices or quantum numbers, \(n\) and \(l\). Physically acceptable solutions require that \(n\) must be greater than or equal to \(l +1\). The smallest value for \(l\) is zero, so the smallest value for \(n\) is 1. The angular momentum quantum number affects the solution to the radial equation because it appears in the radial differential equation, (Equation \(\ref{6.1.14}\)).

The \(R(r)\) functions that solve the radial differential Equation \(\ref{6.1.14}\), are products of the associated Laguerre polynomials and the exponential factor, multiplied by a normalization factor \((N_{n,l})\) and \(\left (\dfrac {r}{a_0} \right ) ^l\).

\[R (r) = N_{n,l} \left ( \dfrac {r}{a_0} \right ) ^l L_{n,l} (r) e^{-\frac {r}{n {a_0}}} \label {6.1.17}   \]

The decreasing exponential term overpowers the increasing polynomial term so that the overall wavefunction exhibits the desired approach to zero at large values of \(r\). The first six radial functions are provided in Table 6.4.1
. Note that the functions in the table exhibit a dependence on \(Z\), the atomic number of the nucleus. As discussed later in this chapter, other one electron systems have electronic states analogous to those for the hydrogen atom, and inclusion of the charge on the nucleus allows the same wavefunctions to be used for all one-electron systems. For hydrogen, \(Z = 1\).

    Table 6.4.3
: Radial functions for one-electron atoms and ions. \(Z\) is the atomic number of the nucleus, and \(\rho = \frac {Zr}{a_0}\), where \(a_0\) is the Bohr radius and r is the radial variable.
     | 
        

             |  
             | 
            \(n\)
            
             | 
            \(l\)
            
             | 
            \(R_{n,l} (\rho)\)
            
        
    
    
        

             | \(R_{10}\)
             | 1
             | 0
             | \(2 \left (\dfrac {Z}{a_0} \right ) ^{3/2} e^{-\rho}\)
        
        

             | \(R_{20}\)
             | 2
             | 0
             | \( \dfrac {1}{2 \sqrt {2}}\left (\dfrac {Z}{a_0} \right ) ^{3/2} (2 - \rho) e^{-\rho/2}\)
        
        

             | \(R_{21}\)
             | 2
             | 1
             | \( \dfrac {1}{2 \sqrt {6}}\left (\dfrac {Z}{a_0} \right ) ^{3/2} \rho e^{-\rho/2}\)
        
        

             | \(R_{30}\)
             | 3
             | 0
             | \( \dfrac {2}{81 \sqrt {3}}\left (\dfrac {Z}{a_0} \right ) ^{3/2} (27 - 18 \rho + 2\rho ^2) e^{-\rho/3}\)
        
        

             | \(R_{31}\)
             | 3
             | 1
             | \( \dfrac {1}{81 \sqrt {6}}\left (\dfrac {Z}{a_0} \right ) ^{3/2} (6 \rho + \rho ^2) e^{-\rho/3}\)
        
        

             | \(R_{32}\)
             | 3
             | 2
             | \( \dfrac {1}{81 \sqrt {30}}\left (\dfrac {Z}{a_0} \right ) ^{3/2} \rho ^2 e^{-\rho/3}\)
        
    

The constraint that \(n\) be greater than or equal to \(l +1\) also turns out to quantize the energy, producing the same quantized expression for hydrogen atom energy levels that was obtained from the Bohr model of the hydrogen atom.

\[ E_n = - \dfrac {\mu e^4}{8 \epsilon ^2_0 h^2 n^2} \nonumber \]

 

It is interesting to compare the results obtained by solving the Schrödinger equation with Bohr’s model of the hydrogen atom. There are several ways in which the Schrödinger and Bohr models differ.

    
- First, and perhaps most strikingly, the Schrödinger model does not produce well-defined orbits for the electron. The wavefunctions only give us the probability for the electron to be at various directions and distances from the proton.
    
- Second, the quantization of angular momentum is different from that proposed by Bohr. Bohr proposed that the angular momentum is quantized in integer units of \(\hbar\), while the Schrödinger model leads to an angular momentum of \( \sqrt{(l (l +1)} \hbar\).
    
- Third, the quantum numbers appear naturally during solution of the Schrödinger equation while Bohr had to postulate the existence of quantized energy states. Although more complex, the Schrödinger model leads to a better correspondence between theory and experiment over a range of applications that was not possible for the Bohr model.

 

Explain how the Schrödinger equation leads to the conclusion that the angular momentum of the hydrogen atom can be zero, and explain how the existence of such states with zero angular momentum contradicts Bohr's idea that the electron is orbiting around the proton in the hydrogen atom.

 

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")


## 6.5: s-orbitals are Spherically Symmetric
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.05%3A_s-orbitals_are_Spherically_Symmetric

The hydrogen atom wavefunctions, \(\psi (r, \theta , \varphi )\), are called atomic orbitals. An atomic orbital is a function that describes one electron in an atom. The wavefunction with \(n = 1\), \(l\) = 0 is called the 1s orbital, and an electron that is described by this function is said to be “in” the ls orbital, i.e. have a 1s orbital state. The constraints on n, \(l\), and \(m_l\) that are imposed during the solution of the hydrogen atom Schrödinger equation explain why there is a single 1s orbital, why there are three 2p orbitals, five 3d orbitals, etc. We will see when we consider multi-electron atoms, these constraints explain the features of the Periodic Table. In other words, the Periodic Table is a manifestation of the Schrödinger model and the physical constraints imposed to obtain the solutions to the Schrödinger equation for the hydrogen atom.

Visualizing the variation of an electronic wavefunction with r, \(\theta\), and \(\varphi\) is important because the absolute square of the wavefunction depicts the charge distribution (electron probability density) in an atom or molecule. The charge distribution is central to chemistry because it is related to chemical reactivity. For example, an electron deficient part of one molecule is attracted to an electron rich region of another molecule, and such interactions play a major role in chemical interactions ranging from substitution and addition reactions to protein folding and the interaction of substrates with enzymes.

We can obtain an energy and one or more wavefunctions for every value of \(n\), the principal quantum number, by solving Schrödinger's equation for the hydrogen atom. A knowledge of the wavefunctions, or probability amplitudes \(\psi_n\), allows us to calculate the probability distributions for the electron in any given quantum level. When n = 1, the wavefunction and the derived probability function are independent of direction and depend only on the distance r between the electron and the nucleus. In Figure 6.5.1
, we plot both \(\psi_1\) and \(P_1\) versus \(r\), showing the variation in these functions as the electron is moved further and further from the nucleus in any one direction. (These and all succeeding graphs are plotted in terms of the atomic unit of length, \(a_0 = 0.529 \times 10^{-8}\, cm\).)

Figure 6.5.1
: The wavefunction and probability distribution as functions of \(r\) for the \(n = 1\) level of the H atom. The functions and the radius r are in atomic units in this and succeeding figures.

Two interpretations can again be given to the \(P_1\) curve. An experiment designed to detect the position of the electron with an uncertainty much less than the diameter of the atom itself (using light of short wavelength) will, if repeated a large number of times, result in Figure 6.5.1
 for \(P_1\). That is, the electron will be detected close to the nucleus most frequently and the probability of observing it at some distance from the nucleus will decrease rapidly with increasing \(r\). The atom will be ionized in making each of these observations because the energy of the photons with a wavelength much less than 10-8 cm will be greater than \(K\), the amount of energy required to ionize the hydrogen atom. If light with a wavelength comparable to the diameter of the atom is employed in the experiment, then the electron will not be excited but our knowledge of its position will be correspondingly less precise. In these experiments, in which the electron's energy is not changed, the electron will appear to be "smeared out" and we may interpret \(P_1\) as giving the fraction of the total electronic charge to be found in every small volume element of space. (Recall that the addition of the value of Pn for every small volume element over all space adds up to unity, i.e., one electron and one electronic charge.)

Visualizing wavefunctions and charge distributions is challenging because it requires examining the behavior of a function of three variables in three-dimensional space. This visualization is made easier by considering the radial and angular parts separately, but plotting the radial and angular parts separately does not reveal the shape of an orbital very well. The shape can be revealed better in a probability density plot. To make such a three-dimensional plot, divide space up into small volume elements, calculate \(\psi ^* \psi \) at the center of each volume element, and then shade, stipple or color that volume element in proportion to the magnitude of \(\psi ^* \psi \).

We could also represent the distribution of negative charge in the hydrogen atom in the manner used previously for the electron confined to move on a plane (Figure 6.5.2
), by displaying the charge density in a plane by means of a contour map. Imagine a plane through the atom including the nucleus. The density is calculated at every point in this plane. All points having the same value for the electron density in this plane are joined by a contour line (Figure 6.5.2
). Since the electron density depends only on r, the distance from the nucleus, and not on the direction in space, the contours will be circular. A contour map is useful as it indicates the "shape" of the density distribution.

Figure 6.5.2
: (a) A contour map of the electron density distribution in a plane containing the nucleus for the \(n = 1\) level of the H atom. The distance between adjacent contours is 1 au. The numbers on the left-hand side on each contour give the electron density in au. The numbers on the right-hand side give the fraction of the total electronic charge which lies within a sphere of that radius. Thus 99% of the single electronic charge of the H atom lies within a sphere of radius 4 au (or diameter = \(4.2 \times 10^{-8}\; cm\)). (b) This is a profile of the contour map along a line through the nucleus. It is, of course, the same as that given previously in Figure 6.5.1
 for \(P_1\), but now plotted from the nucleus in both directions.

When the electron is in a definite energy level we shall refer to the \(P_n\) distributions as electron density distributions, since they describe the manner in which the total electronic charge is distributed in space. The electron density is expressed in terms of the number of electronic charges per unit volume of space, e-/V. The volume V is usually expressed in atomic units of length cubed, and one atomic unit of electron density is then e-/a03. To give an idea of the order of magnitude of an atomic density unit, 1 au of charge density e-/a03 = 6.7 electronic charges per cubic Ångstrom. That is, a cube with a length of \(0.52917 \times 10^{-8}\; cm\), if uniformly filled with an electronic charge density of 1 au, would contain 6.7 electronic charges.

For every value of the energy En, for the hydrogen atom, there is a degeneracy equal to \(n^2\). Therefore, for n = 1, there is but one atomic orbital and one electron density distribution. However, for n = 2, there are four different atomic orbitals and four different electron density distributions, all of which possess the same value for the energy, E2. Thus for all values of the principal quantum number n there are n2 different ways in which the electronic charge may be distributed in three-dimensional space and still possess the same value for the energy. For every value of the principal quantum number, one of the possible atomic orbitals is independent of direction and gives a spherical electron density distribution which can be represented by circular contours as has been exemplified above for the case of n = 1. The other atomic orbitals for a given value of n exhibit a directional dependence and predict density distributions which are not spherical but are concentrated in planes or along certain axes. The angular dependence of the atomic orbitals for the hydrogen atom and the shapes of the contours of the corresponding electron density distributions are intimately connected with the angular momentum possessed by the electron.

Methods for separately examining the radial portions of atomic orbitals provide useful information about the distribution of charge density within the orbitals. Graphs of the radial functions, \(R(r)\), for the 1s and 2s orbitals plotted in Figure 6.5.3
. The 1s function in Figure \(\PageIndex{3; left}\) starts with a high positive value at the nucleus and exponentially decays to essentially zero after 5 Bohr radii. The high value at the nucleus may be surprising, but as we shall see later, the probability of finding an electron at the nucleus is vanishingly small.

Figure 6.5.3
: Radial function, \(R(r)\), for the 1s and 2s orbitals. For an interactive graph click here.

Next notice how the radial function for the 2s orbital, Figure \(\PageIndex{3; right}\), goes to zero and becomes negative. This behavior reveals the presence of a radial node in the function. A radial node occurs when the radial function equals zero other than at \(r = 0\) or \(r = ∞\). Nodes and limiting behaviors of atomic orbital functions are both useful in identifying which orbital is being described by which wavefunction. For example, all of the s functions have non-zero wavefunction values at \(r = 0\).

 

Examine the mathematical forms of the radial wavefunctions. What feature in the functions causes some of them to go to zero at the origin while the s functions do not go to zero at the origin?

 

What mathematical feature of each of the radial functions controls the number of radial nodes?

 

At what value of \(r\) does the 2s radial node occur?

 

Make a table that provides the energy, number of radial nodes, and the number of angular nodes and total number of nodes for each function with \(n = 1\), \(n=2\), and \(n=3\). Identify the relationship between the energy and the number of nodes. Identify the relationship between the number of radial nodes and the number of angular nodes.

    Answer
    
    
         | 
            

                 |  
                 | 
                
Energy

                
1.Particle in a Box (h2n2/8meL2)

                
2.Harmonic Oscillator((n+0.5)ℏω)

                
3.Hydrogen (-13.6eV/n2)
                
                 | 
                
Number of Radial Nodes

                
(n-l-1)
                
                 | 
                
Number of Angular Nodes

                
l = (n-1)

                
l : s =0

                
p = 1

                
d = 2
                
                 | Total Number of Nodes
            
        
        
            

                 | n = 1
                 | 
                
1. 6.02 *10-38 J/L2

                
2. 1.5ℏω

                
3. -13.6 eV
                
                 | -
                 | 0
                 | 0
            
            

                 | n = 2
                 | 
                
1. 6.02 *10-38 J/L2

                
2. 2.5ℏω

                
3. -3.4 eV
                
                 | 
                
for s: 1

                
for p: 0
                
                 | 
                
for s: 0

                
for p: 1
                
                 | 1
            
            

                 | n = 3
                 | 
                
1. 6.02 *10-38 J/L2

                
2. 3.5ℏω

                
3. 1.51 eV
                
                 | 
                
for s: 2

                
for p: 1

                
for d: 0
                
                 | 
                
for s: 0

                
for p:1

                
for d: 2
                
                 | 2
            
        
    

    
For a particle in a box the energy is equivalent to \(E_n= 6.02 \times 10^{-38} n^2L^2\) where \(n\) is any value greater than and not equal to 0 and L is the length of the box.
    

Radial probability densities for the 1s and 2s atomic orbitals are plotted in Figure 6.5.4
.

Figure 6.5.4
: Radial densities (\(R (r) ^* R(r)\)) for the 1s and 2s orbitals.

## Radial Distribution Functions

Rather than considering the amount of electronic charge in one particular small element of space, we may determine the total amount of charge lying within a thin spherical shell of space. Since the distribution is independent of direction, consider adding up all the charge density which lies within a volume of space bounded by an inner sphere of radius \(r\) and an outer concentric sphere with a radius only infinitesimally greater, say \(r + \Delta r\). The area of the inner sphere is \(4\pi r^2\) and the thickness of the shell is \(\Delta r\). Thus the volume of the shell is \(4\pi r^2 \Delta r\) and the product of this volume and the charge density P1(r), which is the charge or number of electrons per unit volume, is therefore the total amount of electronic charge lying between the spheres of radius \(r\) and \(r + \Delta r\). The product \(4\pi r^2P_n\) is given a special name, the radial distribution function.

 

The reader may wonder why the volume of the shell is not taken as:

\[ \dfrac{4}{3} \pi \left[ (r + \Delta r)^3 -r^3 \right] \nonumber \]

the difference in volume between two concentric spheres. When this expression for the volume is expanded, we obtain

\[\dfrac{4}{3} \pi \left(3r^2 \Delta r + 3r \Delta r^2 + \Delta r^3\right) \nonumber \]

and for very small values of \(\Delta r\) the \(3r \Delta r^2\) and \(\Delta r^3\) terms are negligible in comparison with \(3r^2\Delta r\). Thus for small values of \(\Delta r\), the two expressions for the volume of the shell approach one another in value and when \(\Delta r\) represents an infinitesimal small increment in \(r\) they are identical.

The volume element of a box in spherical coordinates. (CC BY; OpenStax).

The radial distribution function is plotted in Figure 6.5.5
 for the ground state of the hydrogen atom.

Figure 6.5.5
: The radial distribution function for an H atom. The value of this function at some value of r when multiplied by \(\delta r\) gives the number of electronic charges within the thin shell of space lying between spheres of radius \(r\) and \(r + \delta r\).

The curve passes through zero at \(r = 0\) since the surface area of a sphere of zero radius is zero. As the radius of the sphere is increased, the volume of space defined by \(4 \pi r^2Dr\) increases. However, as shown in Figure 6.5.4
, the absolute value of the electron density at a given point decreases with \(r\) and the resulting curve must pass through a maximum. This maximum occurs at \(r_{max} = a_0\). Thus more of the electronic charge is present at a distance \(a_o\), out from the nucleus than at any other value of \(r\). Since the curve is unsymmetrical, the average value of \(r\), denoted by \(\bar{r}\), is not equal to \(r_{max}\). The average value of \(r\) is indicated on the figure by a dashed line. A "picture" of the electron density distribution for the electron in the \(n = 1\) level of the hydrogen atom would be a spherical ball of charge, dense around the nucleus and becoming increasingly diffuse as the value of \(r\) is increased.

The radial distribution function gives the probability density for an electron to be found anywhere on the surface of a sphere located a distance \(r\) from the proton. Since the area of a spherical surface is \(4 \pi r^2\), the radial distribution function is given by \(4 \pi r^2 R(r) ^* R(r)\).

Radial distribution functions are shown in Figure 6.5.6
. At small values of \(r\), the radial distribution function is low because the small surface area for small radii modulates the high value of the radial probability density function near the nucleus. As we increase \(r\), the surface area associated with a given value of \(r\) increases, and the \(r^2\) term causes the radial distribution function to increase even though the radial probability density is beginning to decrease. At large values of \(r\), the exponential decay of the radial function outweighs the increase caused by the \(r^2\) term and the radial distribution function decreases.

Figure 6.5.6
: The radial distribution function (\(4 \pi r^2 R (r) ^* R(r)\)) for the 1s and 2s orbitals. Compare to the radial functions in Figure 6.5.3
 or the radial densities in Figure 6.5.4
. For an interactive graph click here.

 

Calculate the probability of finding a 1s hydrogen electron being found within distance \(2a_o\) from the nucleus.

    Solution
    
    
Note the wavefunction of hydrogen 1s orbital which is

    
\[ψ_{100}= \dfrac{1}{\sqrt{π}} \left(\dfrac{1}{a_0}\right)^{3/2} e^{-\rho} \nonumber \]

    
with \(\rho=\dfrac{r}{a_0} \).

    
The probability of finding the electron within \(2a_0\) distance from the nucleus will be:

    
\[prob= \underbrace{\int_{0}^{\pi} \sin \theta \, d\theta}_{over\, \theta} \, \overbrace{ \dfrac{1}{\pi a_0^3} \int_{0}^{2a_0} r^2 e^{-2r/a_0} dr}^{over\, r} \, \underbrace{ \int_{0}^{2\pi} d\phi }_{over\, \phi } \nonumber \]

    
Since \(\int_0^{\pi} \sin \theta d\theta=2\) and \( \int_0^{2\pi} d\phi=2\pi\), we have

    
\[ \begin{align*} prob &=2 \times 2\pi \times \dfrac{1}{\pi a_0^3} \int_0^2a_0 (-a_0/2)r^2 d e^{-2r/a_0} \\[4pt]&=\dfrac{4}{a_0^3}\left(-\dfrac{a_0}{2}\right) (r^2 e^{-2r/a_0} |_0^{2a_0} - \int_0^{2a_0} 2r e^{-2r/a_0} dr) \\[4pt]&= -\dfrac{2}{a_0^2} [(2a_0)^2 e^{-4}-0-2\int_0^{2a_0} r \left(-\dfrac{a_0}{2}\right) d e^{-2r/a_0} ] \\[4pt]&=-\dfrac{2}{a_0^2}4a_0^2 e^{-4} +\dfrac{4}{a_0^2}(-\dfrac{a_0}{2}) (r e^{-2r/a_0} |_0^{2a_0}-\int_0^{2a_0} e^{-2r/a_0} dr ) \\[4pt]&=-8e^{-4}-\dfrac{2}{a_0} \left[2a_0e^{-4}-0-(-\dfrac{a_0}{2})e^{-2r/a_0} |_0^{2a_0} \right] \\[4pt]&=-8e^{-4}-4e^{-4}-e^{2r/a_0} |_0^{2a_0} \\[4pt]&=-12 e^{-4}-(e^{-4}-1)=1-13e^{-4}=0.762 \end{align*} \]

    
There is a 76.2% probability that the electrons will be within \(2a_o\) of the nucleus in the 1s eigenstate.
    

## Summary

This completes the description of the most stable state of the hydrogen atom, the state for which \(n = 1\). Before proceeding with a discussion of the excited states of the hydrogen atom we must introduce a new term. When the energy of the electron is increased to another of the allowed values, corresponding to a new value for \(n\), \(y_n\) and \(P_n\) change as well. The wavefunctions \(y_n\) for the hydrogen atom are given a special name, atomic orbitals, because they play such an important role in all of our future discussions of the electronic structure of atoms. In general the word orbital is the name given to a wavefunction which determines the motion of a single electron. If the one-electron wavefunction is for an atomic system, it is called an atomic orbital.

Do not confuse the word orbital with the classical word and notion of an orbit. First, an orbit implies the knowledge of a definite trajectory or path for a particle through space which in itself is not possible for an electron. Secondly, an orbital, like the wavefunction, has no physical reality but is a mathematical function which when squared gives the physically measurable electron density distribution.

## Contributors and Attributions

    
- Dr. Richard F.W. Bader   ( Professor of Chemistry  /  McMaster University )
    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")


## 6.6: Orbital Angular Momentum and the p-Orbitals
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.06%3A_Orbital_Angular_Momentum_and_the_p-Orbitals

- To relate the classical orbital angular momentum for an particle to the quantum equivalent
    
- Characterize the mangnitude and orientation of orbital angular momentum for an electron in terms of quantum numbers

 

## Classical Orbital Angular Momentum

The physical quantity known as angular momentum plays a dominant role in the understanding of the electronic structure of atoms. To gain a physical picture and feeling for the angular momentum it is necessary to consider a model system from the classical point of view. The simplest classical model of the hydrogen atom is one in which the electron moves in a circular orbit with a constant speed or angular velocity (Figure 6.6.1
). Just as the linear momentum \(m\vec{v}\) plays a dominant role in the analysis of linear motion, so angular momentum (\(L\)) plays the central role in the analysis of a system with circular motion as found in the model of the hydrogen atom.

Figure 6.6.1
: The angular momentum vector for a classical model of the atom. (CC BY-NC; Ümit Kaya via LibreTexts)

In Figure 6.6.1
, \(m\) is the mass of the electron, \(\vec{v}\) is the linear velocity (the velocity the electron would possess if it continued moving at a tangent to the orbit) and \(r\) is the radius of the orbit. The linear velocity \(\vec{v}\) is a vector since it possesses at any instant both a magnitude and a direction in space. Obviously, as the electron rotates in the orbit the direction of \(\vec{v}\) is constantly changing, and thus the linear momentum \(m\vec{v}\) is not constant for the circular motion. This is so even though the speed of the electron (i.e, the magnitude of \(\vec{v}\) which is denoted by \(|\vec{v}|\)) remains unchanged. According to Newton's second law, a force must be acting on the electron if its momentum changes with time. This is the force which prevents the electron from flying on tangent to its orbit. In an atom the attractive force which contains the electron is the electrostatic force of attraction between the nucleus and the electron, directed along the radius r at right angles to the direction of the electron's motion.

The angular momentum, like the linear momentum, is a vector and is defined as follows:

\[|\vec{L}| = m \nu r \nonumber \]

The angular momentum vector \(\vec{L}\) is directed along the axis of rotation. From the definition it is evident that the angular momentum vector will remain constant as long as the speed of the electron in the orbit is constant (\(|\vec{v}|\) remains unchanged) and the plane and radius of the orbit remain unchanged. Thus for a given orbit, the angular momentum is constant as long as the angular velocity of the particle in the orbit is constant. In an atom the only force on the electron in the orbit is directed along \(r\); it has no component in the direction of the motion. The force acts in such a way as to change only the linear momentum. Therefore, while the lin﻿ear momentum is not constant during the circular motion, the angular momentum is. A force exerted on the particle in the direction of the vector \(\vec{v}\) would change the angular velocity and the angular momentum. When a force is applied which does change \(\vec{L}\), a torque is said to be acting on the system. Thus angular momentum and torque are related in the same way as are linear momentum and force.

## Quantum Angular Momentum

The important point of the above discussion is that both the angular momentum and the energy of an atom remain constant if the atom is left undisturbed. Any physical quantity which is constant in a classical system is both conserved and quantized in a quantum mechanical system. Thus both the energy and the angular momentum are quantized for an atom.

Any physical quantity which is constant in a classical system is both conserved and quantized in a quantum mechanical system.

There is a quantum number, denoted by \(l\), which governs the magnitude of the angular momentum, just as the quantum number \(n\) determines the energy. The magnitude of the angular momentum may assume only those values given by:

\[ |L| = \sqrt{l(l+1)} \hbar \label{4}        \]

with \(l = 0, 1, 2, 3, ... n-1\).

Furthermore, the value of n limits the maximum value of the angular momentum as the value of l cannot be greater than n - 1. For the state n = 1 discussed above, \(l\) may have the value of zero only. When n = 2, l may equal 0 or 1, and for n = 3, l = 0 or 1 or 2, etc. When l = 0, it is evident from Equation \(\ref{4}\) that the angular momentum of the electron is zero. The atomic orbitals which describe these states of zero angular momentum are called s orbitals. The s orbitals are distinguished from one another by stating the value of n, the principal quantum number. They are referred to as the 1s, 2s, 3s, etc., atomic orbitals.

The preceding discussion referred to the 1s orbital since for the ground state of the hydrogen atom \(n = 1\) and \(l = 0\). This orbital, and all s orbitals in general, predict spherical density distributions for the electron as discussed previously.

It is common usage to refer to an electron as being "in" an orbital even though an orbital is, but a mathematical function with no physical reality. To say an electron is in a particular orbital is meant to imply that the electron is in the quantum state which is described by that orbital. For example, when the electron is in the 2s orbital the hydrogen atom is in a state for which \(n = 2\) and \(l = 0\).

Comparing these results with those for the 1s orbital in Figure 6.6.2
 we see that as \(n\) increases the average value of \(r\) increases. This agrees with the fact that the energy of the electron also increases as \(n\) increases. The increased energy results in the electron being on the average pulled further away from the attractive force of the nucleus. As in the simple example of an electron moving on a line, nodes (values of \(r\) for which the electron density is zero) appear in the probability distributions. The number of nodes increases with increasing energy and equals \(n - 1\).

When the electron possesses angular momentum the density distributions are no longer spherical. In fact for each value of \(l\), the electron density distribution assumes a characteristic shapes in Figure 6.6.2
.

Figure 6.6.2
: The appearance of the three 2p orbitals in three-dimensional space. (CC BY-SA 3.0; I, Sarxos).

When \(l = 1\), the orbitals are called p orbitals. In this case the orbital and its electron density are concentrated along a line (axis) in space. The 2p orbital or wavefunction is positive in value on one side and negative in value on the other side of a plane which is perpendicular to the axis of the orbital and passes through the nucleus. The orbital has a node in this plane, and consequently an electron in a 2p orbital does not place any electronic charge density at the nucleus. The electron density of a 1s orbital, on the other hand, is a maximum at the nucleus. The same diagram for the 2p density distribution is obtained for any plane which contains this axis. Thus in three dimensions the electron density would appear to be concentrated in two lobes, one on each side of the nucleus, each lobe being circular in cross section Figure 6.6.3
.

An electron possesses orbital angular momentum has a density distributions is no longer spherical.

## The \(m_l\) Quantum Number and Magnetic Fields

The magnetic quantum number, designated by the letter \(m_l\), is the third quantum numbers which describe the unique quantum state of an electron. The magnetic quantum number distinguishes the orbitals available within a subshell, and is used to calculate the azimuthal component of the orientation of the orbital in space. As with our discussion of rigid rotors, the quantum number \(m_l\) refers to the projection of the angular momentum in this arbitrarily chosen direction, conventionally called the \(z\) direction or quantization axis. \(L_z\), the magnitude of the angular momentum in the z direction, is given by the formula

\[ L_z = m_l \hbar \nonumber \]

The quantum number \(m_l\) refers, loosely, to the direction of the angular momentum vector. The magnetic quantum number \(m_l\) only affects the electron's energy if it is in a magnetic field because in the absence of one, all spherical harmonics corresponding to the different arbitrary values of \(m_l\) are equivalent. The magnetic quantum number determines the energy shift of an atomic orbital due to an external magnetic field (this is called the Zeeman effect) - hence the name magnetic quantum number. However, the actual magnetic dipole moment of an electron in an atomic orbital arrives not only from the electron angular momentum, but also from the electron spin, expressed in the spin quantum number, which is the fourth quantum number. \(m_s\) and discussed in the next chapter.

Figure 6.6.3
: The orbiting electron with a non-zero \(l\) value acts like a magnetic field with is no energetic difference for any particular orientation (only one energy state, on the left). However, in external magnetic field there is a high-energy state and a low-energy state depending on the relative orientations of the magnet to the external field. (CC SA-BY 3.0; Darekk2).

 

The answer is complicated; while \(m_l=0\) corresponds to the \(p_z\), the orbitals for \(m_l=+1\) and \(m_l=−1\) lie in the xy-plane (see Spherical Harmonics), but not on the axes. The reason for this outcome is that the wavefunctions are usually formulated in spherical coordinates to make the math easier, but graphs in the Cartesian coordinates make more intuitive sense for humans. The \(p_x\) and \(p_y\) orbitals are constructed via a linear combination approach from radial and angular wavefunctions and converted into \(xy\) (this was discussed previously). Thus, it is not possible to directly correlate the values of \(m_l=±1\) with specific orbitals. The notion that we can do so is sometimes presented in introductory courses to make a complex mathematical model just a little bit simpler and more intuitive, but it is incorrect.

The three wavefunctions for \(n=2\) and \(l=1\) are as follows.

\[ \begin{align} |\psi_{2,1,0} \rangle &=r \cos θR(r) \\[4pt] |\psi_{2,1,+1} \rangle &=−\dfrac{r}{2} \sinθ e^{iϕ} R(r) \\[4pt] |\psi_{2,1,-1} \rangle &=+\dfrac{r}{2} \sinθ e^{-iϕ} R(r) \end{align} \nonumber \]

The notation is \(|\psi_{n,l,m_l} \rangle\) with \(R(r)\) is the radial component of this wavefuction, \(θ\) is the angle with respect to the z-axis and \(ϕ\) is the angle with respect to the \(xz\)-plane.

\[R(r)=\sqrt{\dfrac{Z^5}{32\pi a_0^5}}\mathrm{e}^{-Zr/2a_0} \nonumber \]

in which \(Z\) is the atomic number (or probably better nuclear charge) and \(a_0\) is the Bohr radius.

In switching from spherical to Cartesian coordinates, we make the substitution \(z=r \cosθ\), so:

\[|\psi_{2,1,0} \rangle =z R(r) \nonumber \]

This is \(\psi_{2p_z}\) since the value of \(\psi \) is dependent on \(z\): when \(z=0\); \(\psi =0\), which is expected since \(z=0\) describes the \(xy\)-plane.

The other two wavefunctions are degenerate in the \(xy\)-plane. An equivalent statement is that these two orbitals do not lie on the x- and y-axes, but rather bisect them. Thus it is typical to take linear combinations of them to make the equation look prettier. If any set of wavefunctions is a solution to the Schrödinger equation, then any set of linear combinations of these wavefunctions must also be a solution (Section 2.4). We can do this because of the linearity of the Schrödinger equation.

In the equations below, we're going to make use of some trigonometry, notably Euler's formula:

\[ \begin{align} \mathrm{e}^{\mathrm{i}\phi} &=\cos{\phi}+\mathrm{i}\sin{\phi}\\[4pt] \sin{\phi} &= \dfrac{\mathrm{e}^{\mathrm{i}\phi}-\mathrm{e}^{-\mathrm{i}\phi}}{2\mathrm{i}}\\[4pt] \cos{\phi} &= \dfrac{\mathrm{e}^{\mathrm{i}\phi}+\mathrm{e}^{-\mathrm{i}\phi}}{2} \end{align} \nonumber \]

We're also going to use \(x=\sin θ\cos ϕ\) and \(y=\sin θ \sinϕ \).

\begin{align*} \psi_{2p_x} &=\dfrac{1}{\sqrt{2}}\left(\psi_{2,1,+1}-\psi_{2,1,-1}\right) \\[4pt] &=\dfrac{1}{2}\left(\mathrm{e}^{\mathrm{i}\phi}+\mathrm{e}^{-\mathrm{i}\phi} \right)r\sin{\theta} f(r) \\[4pt] &=r\sin{\theta}\cos{\phi}f(r)=xf(r) \\[4pt] \psi_{2p_y} &=\dfrac{\mathrm{i}}{\sqrt{2}}\left(\psi_{2,1,+1}+\psi_{2,1,-1}\right)\\[4pt] &=\dfrac{1}{2\mathrm{i}}\left(\mathrm{e}^{\mathrm{i}\phi}-\mathrm{e}^{-\mathrm{i}\phi} \right)r\sin{\theta}f(r)\\[4pt] &=r\sin{\theta}\sin{\phi}f(r)=yf(r)\\ \end{align*}

So, while \(m_l=0\) corresponds to \(|p_z \rangle\), \(m_l=+1\) and \(m_l=−1\) cannot be directly assigned to either \(|p_x \rangle\) or \(|p_y \rangle\), but rather a combination of \(|p_x \rangle\) and \(|p_y \rangle\). An alternative description is that \(m_l=+1\) might correspond to \((|p_x \rangle\ + |p_y \rangle )\) and \(m_l=−1\) might correspond to \((|p_x \rangle\ - |p_y \rangle)\).

## d-Orbitals (even higher angular momenta wavefunctions)

When \(l = 2\), the orbitals are called d orbitals and Figure 6.6.4
 shows the contours in a plane for a 3d orbital and its density distribution. Notice that the density is again zero at the nucleus and that there are now two nodes in the orbital and in its density distribution. As the angular momentum of the electron increases, the density distribution becomes increasingly concentrated along an axis or in a plane in space. Only electrons in \(s\) orbitals with zero angular momentum give spherical density distributions and in addition place charge density at the position of the nucleus.

Figure 6.6.4
: The appearance of the 3d electron density distribution in three-dimensional space. (CC BY-SA 3.0; I, Sarxos)

As with the p-orbitals, the only d-orbital that a specific \(m_l\) can be ascribed is the \(d_{z^2}\) orbitals with \(m_l=0\). The rest are linear combinations of the hydrogen atom wavefunctions with complex spherical harmonic angular components.

There seems to be neither rhyme nor reason for the naming of the states corresponding to the different values of \(\ell\) (s, p, d, f for l = 0, 1, 2, 3). This set of labels had its origin in the early work of experimental atomic spectroscopy. The letter s stood for sharp, p for principal, d for diffuse and f for fundamental in characterizing spectral lines. From the letter f onwards the naming of the orbitals is alphabetical \(l = 4,5,6 \rightarrow g,h,i, ....\).

We have not as yet accounted for the full degeneracy of the hydrogen atom orbitals which we stated earlier to be \(n^2\) for every value of \(n\). For example, when \(n = 2\), there are four distinct atomic orbitals. The remaining degeneracy is again determined by the angular momentum of the system. Since angular momentum like linear momentum is a vector quantity, we may refer to the component of the angular momentum vector which lies along some chosen axis. For reasons we shall investigate, the number of values a particular component can assume for a given value of \(l\) is (\(2l + 1\)). Thus when \(l = 0\), there is no angular momentum and there is but a single orbital, an s orbital. When \(l = 1\), there are three possible values for the component (\(2 \times 1 + 1\)) of the total angular momentum which are physically distinguishable from one another. There are, therefore, three p orbitals. Similarly there are five d orbitals, (\(2 \times 2+1\)), seven f orbitals, (\(2 \times 3 +1\)), etc. All of the orbitals with the same value of \(n\) and \(l\), the three 2p orbitals for example, are similar but differ in their spatial orientations.

To gain a better understanding of this final element of degeneracy, we must consider in more detail what quantum mechanics predicts concerning the angular momentum of an electron in an atom.

## Contributors and Attributions

    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")
    
- Dr. Richard F.W. Bader   ( Professor of Chemistry  /  McMaster University )
    
- Stack Exchange (Ben Norris and Loong)


## 6.7: The Helium Atom Cannot Be Solved Exactly
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.07%3A_The_Helium_Atom_Cannot_Be_Solved_Exactly

- Adding electrons to the quantum hydrogen atom results in analytically unsol vable Schrödinger Equations (they exist, we just do not have analytical forms for them)
    
- A basic aspect of the corresponding multi-electron Hamiltonians is that they are NOT separable with respect to the spatial coordinate of each electron
    
- The solutions to multi-electron Schrödinger Equations are called multi-electron wavefunctions and they are often approximated as a product of single-electron wavefunctions (called the orbital approximation).

## Multi-electron Hamiltonians

The second element in the periodic table provides our first example of a quantum-mechanical problem which cannot be solved exactly. Nevertheless, as we will show, approximation methods applied to helium can give accurate solutions in perfect agreement with experimental results. In this sense, it can be concluded that quantum mechanics is correct for atoms more complicated than hydrogen. By contrast, the Bohr theory failed miserably in attempts to apply it beyond the hydrogen atom.

Figure 6.7.1 shows a schematic representation of a helium atom with two electrons whose coordinates are given by the vectors \(r_1\) and \(r_2\). The electrons are separated by a distance \(r_{12} = |r_1-r_2|\). The origin of the coordinate system is fixed at the nucleus. As with the hydrogen atom, the nuclei for multi-electron atoms are so much heavier than an electron that the nucleus is assumed to be the center of mass. Fixing the origin of the coordinate system at the nucleus allows us to exclude translational motion of the center of mass from our quantum mechanical treatment.

Figure 6.7.1 : (a) The nucleus (++) and electrons (e-) of the helium atom. (b) Equivalent reduced particles with the center of mass (approximately located at the nucleus) at the origin of the coordinate system. Note that \(\mu_1\) and \(\mu_2 ≈ m_e\).

The Hamiltonian operator for the hydrogen atom serves as a reference point for writing the Hamiltonian operator for atoms with more than one electron. Start with the same general form we used for the hydrogen atom Hamiltonian

\[\hat {H} = \hat {T} + \hat {V} \label {6.7.1} \]

Include a kinetic energy term for each electron and a potential energy term for the attraction of each negatively charged electron for the positively charged nucleus and a potential energy term for the mutual repulsion of each pair of negatively charged electrons. The He atom Hamiltonian is

\[ \hat {H} = -\dfrac {\hbar ^2}{2m_e} (\nabla ^2_1 + \nabla ^2_2) + V_1 (r_1) + V_2 (r_2) + V_{12} (r_{12}) \label {6.7.2} \]

where

\[ V_1(r_1) = -\dfrac {2e^2}{4 \pi \epsilon _0 r_1} \label {6.7.3} \]

\[ V_2(r_2) = -\dfrac {2e^2}{4 \pi \epsilon _0 r_2} \label {6.7.4} \]

\[ V_{12}(r_{12}) = \dfrac {e^2}{4 \pi \epsilon _0 r_{12}} \label {6.7.5} \]

The two-electron Hamiltonian in Equation \(\ref{6.7.2}\) can be extended to any atom or ion by replacing the He nuclear charge of +2 with a general charge \(Z\); e.g.

\[V_1(r_1) = -\dfrac {Ze^2}{4 \pi \epsilon _0 r_1} \label {6.7.6} \]

and including terms for the additional electrons. The subsequent multi-electron atom with \(n\) electron is

\[\hat {H} = \underbrace{-\dfrac {\hbar ^2}{2m_e} \sum_i^n \nabla ^2_i}_{\text{Kinetic Energy}} + \underbrace{\sum_i^n V_i (r_i)}_{\text{Coulombic Attraction}} + \underbrace{ \sum_{i \ne j}^{n,n} V_{ij} (r_{ij})}_{\text{electron-electron Repulsion}} \label {6.7.7} \]

This multi-electron Hamiltonian is qualitatively similar to the 2-electron Hamiltonian (Equation \ref{6.7.1}) with each electron having its own kinetic energy and nuclear potential energy terms (Equations \(\ref{6.7.3}\) and \(\ref{6.7.4}\)). The other big difference between single electron systems and multi-electron systems is the presence of the \(V_{ij}(r_{ij})\) terms which contain \(1/r_{ij}\), where \(r_{ij}\) is the distance between electrons \(i\) and \(j\). These terms account for the electron-electron repulsion that we expect between like-charged particles.

 

For the generalized multi-electron atom Hamiltonian (Equation \(\ref{6.7.7}\)):

    
- Explain the origin of each of the three summations.
    
- What do these summations over (i.e., what is the origin of the summing index)?
    
- Write expressions for \(V_i(r_i)\) and \(V_{ij}(r_{ij})\).

 

Boron is the fifth element of the periodic table (Z=5) and is located in Group 13.

    
- Write the multi-electron Hamiltonian for a \(\ce{^{11}B}\) atom.
    
- Would it be any different for a \(\ce{^{11}B^{+}}\) ion?
    
- Would it be any different for a \(\ce{^{10}B}\) atom?

    Answer
    
    
a.

    
\[\hat {H}_{\ce{B}}(\vec r_1,\vec r_2,\vec r_3,\vec r_4,\vec r_5) = -\dfrac {\hbar ^2}{2m_e} \sum_i^{5} \nabla ^2_i + \sum_i^{5} \dfrac {-5e^2}{4 \pi \epsilon _0 r_i} + \sum_{i \ne j}^{5,5} \dfrac {e^2}{4 \pi \epsilon _0 r_{ij}} \nonumber \]

    
which expands to 20 terms

    
\[ \begin{align*} \hat {H}_B(\vec r_1,\vec r_2,\vec r_3,\vec r_4,\vec r_5) = &-\dfrac {\hbar ^2}{2m_e} \nabla ^2_1 -\dfrac {\hbar ^2}{2m_e} \nabla ^2_2 -\dfrac {\hbar ^2}{2m_e} \nabla ^2_3 -\dfrac {\hbar ^2}{2m_e} \nabla ^2_4 -\dfrac {\hbar ^2}{2m_e} \nabla ^2_5 \\[4pt] &- \dfrac {-5e^2}{4 \pi \epsilon _0 r_1} - \dfrac {-5e^2}{4 \pi \epsilon _0 r_2} - \dfrac {-5e^2}{4 \pi \epsilon _0 r_3} - \dfrac {-5e^2}{4 \pi \epsilon _0 r_4} - \dfrac {-5e^2}{4 \pi \epsilon _0 r_5} \\[4pt] &+ \dfrac {e^2}{4 \pi \epsilon _0 r_{12}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{13}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{14}} +\dfrac {e^2}{4 \pi \epsilon _0 r_{15}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{23}} +\dfrac {e^2}{4 \pi \epsilon _0 r_{24}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{25}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{34}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{35}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{45}} \end{align*} \]

    
b. Yes, \(\ce{^{11}B^{+}}\) has one less electron than \(\ce{^{11}B}\). Its Hamiltonian is

    
\[\hat {H}_{\ce{B^+}}(\vec r_1,\vec r_2,\vec r_3,\vec r_4 ) = -\dfrac {\hbar ^2}{2m_e} \sum_i^{4} \nabla ^2_i + \sum_i^{4} \dfrac {-5e^2}{4 \pi \epsilon _0 r_i} + \sum_{i \ne j}^{4,4} \dfrac {e^2}{4 \pi \epsilon _0 r_{ij}} \nonumber \]

    
or expanded to 14 terms

    
\[ \begin{align*} \hat {H}_B(\vec r_1,\vec r_2,\vec r_3,\vec r_4) = &-\dfrac {\hbar ^2}{2m_e} \nabla ^2_1 -\dfrac {\hbar ^2}{2m_e} \nabla ^2_2 -\dfrac {\hbar ^2}{2m_e} \nabla ^2_3 -\dfrac {\hbar ^2}{2m_e} \nabla ^2_4 \\[4pt] &- \dfrac {-5e^2}{4 \pi \epsilon _0 r_1} - \dfrac {-5e^2}{4 \pi \epsilon _0 r_2} - \dfrac {-5e^2}{4 \pi \epsilon _0 r_3} - \dfrac {-5e^2}{4 \pi \epsilon _0 r_4} \\[4pt] &+ \dfrac {e^2}{4 \pi \epsilon _0 r_{12}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{13}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{14}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{23}} +\dfrac {e^2}{4 \pi \epsilon _0 r_{24}} + \dfrac {e^2}{4 \pi \epsilon _0 r_{34}} \end{align*} \]

    
c. No effect. Changing the number of neutrons in the nucleus does not affect kinetic nor potential energies of the electrons. The Hamilitonian for \(\ce{^{10}B}\) is identical to \(\ce{^{11}B}\). This is technically correct for this level of discussion, but as we we will see in later, if we expand the Hamiltonian with hyperfine structure the number of neutrons can play a role.
    

## Multi-electron Wavefunctions and the Orbital Approximation

Given what we have learned from the previous quantum mechanical systems we’ve studied, we predict that exact solutions to the multi-electron Schrödinger equation in Equation \(\ref{6.7.7}\) would consist of a family of multi-electron wavefunctions, each with an associated energy eigenvalue. These wavefunctions and energies would describe the ground and excited states of the multi-electron atom, just as the hydrogen wavefunctions and their associated energies describe the ground and excited states of the hydrogen atom. We would predict quantum numbers to be involved, as well.

The fact that electrons interact through their Coulomb repulsion means that an exact wavefunction for a multi-electron system would be a single function that depends simultaneously upon the coordinates of all the electrons; i.e., a multi-electron wavefunction,

\[\psi (\vec r _1, \vec r_2, \vec r_3, \vec r_4, \cdots \vec r_n) \nonumber \]

The modulus squared of such a wavefunction would describe the probability of finding the electrons (though not specific ones) at a designated volume (\(V\)) in the atom.

\[ p(V)= \int_{V} | \psi (\vec r _1, \vec r_2, \vec r_3, \vec r_4, \cdots \vec r_n) |^2 d\tau \nonumber \]

All of the electrons are described simultaneously by a multi-electron wavefunction, so the total amount of electron density represented by the wavefunction equals the number of electrons in the atom.

\[ \int_{\text{all space}} | \psi (\vec r _1, \vec r_2, \vec r_3, \vec r_4, \cdots \vec r_i) |^2 d\tau = n \nonumber \]

Unfortunately, the Coulomb repulsion terms (Equation \(\ref{6.7.5}\)) make it impossible to find an exact solution to the Schrödinger equation for many-electron atoms and molecules even for two electrons atoms. We have to rely on approximations and the orbital approximation is central to basic chemistry concepts.

 

The most basic approximations to the exact solutions to a multi-electron atom Hamiltonian, \(\hat{H}\), (Equation \ref{6.7.7}) involve writing a multi-electron wavefunction (\(\psi (r_1, r_2, \cdots , r_n)\)) as a simple product of single-electron wavefunctions (\( \varphi _i (r_i)\) ):

\[\psi (r_1, r_2, \cdots , r_n) \approx \varphi _1 (r_1) \varphi _2 (r_2) \cdots \varphi _n(r_n) \label {6.7.8} \]

or in Dirac notation

\[|\psi (r_1, r_2, \cdots , r_n) \rangle \approx | \varphi _1 (r_1) \rangle |\varphi _2 (r_2) \rangle \cdots |\varphi _n(r_n) \rangle\label {6.7.9} \]

The energy of the atom in the state associated with a specific multi-electron wavefunction (\(E\)) is obtained from the multi-electron Schrödinger Equation

\[ \hat{H} \psi (r_1, r_2, \cdots , r_n) = E \psi (r_1, r_2, \cdots , r_n) \nonumber \]

Within the approximation in Equation \ref{6.7.8}, \(E\) can be expressed sum of the energies of the one-electron components (\(\epsilon_i\)).

\[ E \approx \sum_i \epsilon_i \nonumber \]

This is called the orbital approximation.

By writing the multi-electron wavefunction as a product of single-electron functions (Equations \ref{6.7.8} or \ref{6.7.9}), we conceptually transform a multi-electron atom into a collection of individual electrons located in individual orbitals whose spatial characteristics and energies can be separately identified. For atoms, these single-electron wavefunctions are called atomic orbitals and resemble the wavefunctions for hydrogen-like atoms. For molecules, as we will see in the following chapters, these are called molecular orbitals. While a great deal can be learned from such an analysis, it is important to keep in mind that such a discrete, compartmentalized picture of the electrons is an approximation, albeit a powerful one.


## 6.S: The Hydrogen Atom (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/06%3A_The_Hydrogen_Atom/6.S%3A_The_Hydrogen_Atom_(Summary)

For the hydrogen atom, we let the nucleus be defined as the center of our coordinate system, and the Hamiltonian becomes:

\[\op{H} = -\frac{\hbar^2}{2m_e}\nabla^2 - \frac{e^2}{4\pi\epsilon_0r}, \nonumber \]

where \(r\) is the electron distance, \(\nabla^2\) is in spherical coordinates as before, \(e\) is the charge of the electron, and the Coulombic term is negative to indicate that the proton-electron potential is attractive (i.e., the proton and electron have charges that are opposite in sign). The factor \(4\pi\epsilon_0\) comes from using SI units; the factor disappears if using atomic units. The solution to this equation is tedious, but it turns out that the method of separation of variables can be used to solve this system in terms of radial and angular components:

\[\psi(r,\theta,\phi) = R(r)Y(\theta,\phi). \nonumber \]

The angular solutions are the same as those for the rigid rotor: the spherical harmonics \(Y_l^m(\theta,\phi)\), so the hydrogen atom wavefunctions have quantum numbers \(l\) and \(m_l\). You are already familiar with these from general chemistry, \(l=0\) corresponds to an \(s\) orbital, \(l=1\) is a \(p\) orbital, and so on.

It is found that the energy of the hydrogen atom depends only on a single quantum number \(n\), even though full specification of the wavefunction also requires the quantum numbers \(l\) and \(m_l\):

\[E_n = -\frac{e^2}{8\pi\epsilon_0a_0n^2},\quad n=1,2,\ldots, \nonumber \]

where \(a_0\) is the Bohr radius. The allowed quantum numbers are \(n = 1,2,3,\ldots\), \(0 \leq l \leq n\), and \(0 \leq |m_l| \leq l\).
