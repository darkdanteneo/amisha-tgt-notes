# 11: Computational Quantum Chemistry
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/11%3A_Computational_Quantum_Chemistry


## 11.1: Overview of Quantum Calculations
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/11%3A_Computational_Quantum_Chemistry/11.01%3A_Overview_of_Quantum_Calculations

## Multielectron Electronic Wavefunctions

We could symbolically write an approximate two-particle wavefunction as \(\psi (r_1, r_2)\). This could be, for example, a two-electron wavefunction for helium. To exchange the two particles, we simply substitute the coordinates of particle 1 (\(r_l\)) for the coordinates of particle 2 (\(r_2\)) and vice versa, to get the new wavefunction \(\psi (r_1, r_2)\). This new wavefunction must have the property that

\[|\psi (r_1, r_2)|^2 = \psi (r_2, r_1)^*\psi (r_2, r_1) = \psi (r_1, r_2)^* \psi (r_1, r_2) \label{9-38}   \]

Equation \(\ref{9-38}\) will be true only if the wavefunctions before and after permutation are related by a factor of \(e^{i\varphi}\),

\[\psi (r_1, r_2) = e^{i\varphi} \psi (r_1, r_2) \nonumber \]

so that

\[ \left ( e^{-i\varphi} \psi (r_1, r_2) ^*\right ) \left ( e^{i\varphi} \psi (r_1, r_2) ^*\right ) = \psi (r_1 , r_2 ) ^* \psi (r_1 , r_2) \label{9-40}   \]

If we exchange or permute two identical particles twice, we are (by definition) back to the original situation. If each permutation changes the wavefunction by \(e^{i \varphi}\), the double permutation must change the wavefunction by \(e^{i\varphi} e^{i\varphi}\). Since we then are back to the original state, the effect of the double permutation must equal 1; i.e.,

\[e^{i\varphi} e^{i\varphi} = e^{i 2\varphi} = 1 \nonumber \]

which is true only if \(\varphi = 0 \) or an integer multiple of π. The requirement that a double permutation reproduce the original situation limits the acceptable values for \(e^{i\varphi}\) to either +1 (when \(\varphi = 0\)) or -1 (when \(\varphi = \pi\)). Both possibilities are found in nature, but the behavior of elections is that the wavefunction be antisymmetric with respect to permutation \((e^{i\varphi} = -1)\). A wavefunction that is antisymmetric with respect to electron interchange is one whose output changes sign when the electron coordinates are interchanged, as shown below.

\[ \psi (r_2 , r_1) = e^{i\varphi} \psi (r_1, r_2) = - \psi (r_1, r_2) \nonumber \]

Blindly following the first statement of the Pauli Exclusion Principle, that each electron in a multi-electron atom must be described by a different spin-orbital, we try constructing a simple product wavefunction for helium using two different spin-orbitals. Both have the 1s spatial component, but one has spin function \(\alpha\) and the other has spin function \(\beta\) so the product wavefunction matches the form of the ground state electron configuration for He, \(1s^2\).

\[ \psi (\mathbf{r}_1, \mathbf{r}_2 ) = \varphi _{1s\alpha} (\mathbf{r}_1) \varphi _{1s\beta} ( \mathbf{r}_2) \label{8.6.1}   \]

After permutation of the electrons, this becomes

\[ \psi ( \mathbf{r}_2,\mathbf{r}_1 ) = \varphi _{1s\alpha} ( \mathbf{r}_2) \varphi _{1s\beta} (\mathbf{r}_1) \label{8.6.2}   \]

which is different from the starting function since \(\varphi _{1s\alpha}\) and \(\varphi _{1s\beta}\) are different spin-orbital functions. However, an antisymmetric function must produce the same function multiplied by (–1) after permutation, and that is not the case here. We must try something else.

To avoid getting a totally different function when we permute the electrons, we can make a linear combination of functions. A very simple way of taking a linear combination involves making a new function by simply adding or subtracting functions. The function that is created by subtracting the right-hand side of Equation \(\ref{8.6.2}\) from the right-hand side of Equation \(\ref{8.6.1}\) has the desired antisymmetric behavior. The constant on the right-hand side accounts for the fact that the total wavefunction must be normalized.

\[\psi (\mathbf{r}_1, \mathbf{r}_2) = \dfrac {1}{\sqrt {2}} [ \varphi _{1s\alpha}(\mathbf{r}_1) \varphi _{1s\beta}( \mathbf{r}_2) - \varphi _{1s\alpha}( \mathbf{r}_2) \varphi _{1s\beta}(\mathbf{r}_1)] \nonumber \]​A linear combination that describes an appropriately antisymmetrized multi-electron wavefunction for any desired orbital configuration is easy to construct for a two-electron system. However, interesting chemical systems usually contain more than two electrons. For these multi-electron systems a relatively simple scheme for constructing an antisymmetric wavefunction from a product of one-electron functions is to write the wavefunction in the form of a determinant. John Slater introduced this idea so the determinant is called a Slater determinant.

The Slater determinant for the two-electron wavefunction for the ground state \(H_2\) system (with the two electrons occupying the ﻿\(\sigma_{1s}\) molecular orbital)

\[ \psi (\mathbf{r}_1, \mathbf{r}_2) = \dfrac {1}{\sqrt {2}} \begin {vmatrix} \sigma_{1s} (1) \alpha (1) & \sigma _{1s} (1) \beta (1) \\ \sigma _{1s} (2) \alpha (2) & \sigma_{1s} (2) \beta (2) \end {vmatrix} \nonumber \]

We can introduce a shorthand notation for the arbitrary spin-orbital

\[ \chi_{i\alpha}(\mathbf{r}) = \varphi_i \alpha \nonumber \]

or

\[ \chi_{i\beta}(\mathbf{r}) = \varphi_i \beta \nonumber \]

as determined by the \(m_s\) quantum number. A shorthand notation for the determinant in Equation 8.6.4 is then

\[ \psi (\mathbf{r}_1 , \mathbf{r}_2) = 2^{-\frac {1}{2}} Det | \chi_{1s\alpha} (\mathbf{r}_1) \alpha \chi_{1s\beta} ( \mathbf{r}_2) \beta| \nonumber \]

The determinant is written so the electron coordinate changes in going from one row to the next, and the spin orbital changes in going from one column to the next. The advantage of having this recipe is clear if you try to construct an antisymmetric wavefunction that describes the orbital configuration for uranium! Note that the normalization constant is

\((N!)^{-\dfrac {1}{2}}\)

for a system of \(N\) electrons.

The generalized Slater determinant for a multe-electrom atom with N electrons is then

\[ \psi(\mathbf{r}_1, \mathbf{r}_2, \ldots, \mathbf{r}_N)=\dfrac{1}{\sqrt{N!}} \left| \begin{matrix} \chi_1(\mathbf{r}_1) \alpha & \chi_1(\mathbf{r}_1) \beta& \cdots & \chi_{N/2}(\mathbf{r}_1) \beta\\ \chi_1(\mathbf{r}_2) \alpha & \chi_2(\mathbf{r}_2)\beta & \cdots & \chi_{N/2}(\mathbf{r}_2)\beta \\ \vdots & \vdots & \ddots & \vdots \\ \chi_1(\mathbf{r}_N) \alpha & \chi_2(\mathbf{r}_N)\beta & \cdots & \chi_{N/2}(\mathbf{r}_N) \beta \end{matrix} \right| \label{slater}   \]

In a modern ab initio electronic structure calculation on a closed shell molecule, the electronic Hamiltonian is used with a single determinant wavefunction. This wavefunction, \(\Psi\), is constructed from molecular orbitals, \(\psi\) that are written as linear combinations of contracted Gaussian basis functions, \(\varphi\)

\[\varphi _j = \sum \limits _k c_{jk} \psi _k \label {10.69}   \]

The contracted Gaussian functions are composed from primitive Gaussian functions to match Slater-type orbitals. The exponential parameters in the STOs are optimized by calculations on small molecules using the nonlinear variational method and then those values are used with other molecules. The problem is to calculate the electronic energy from

\[ E = \dfrac {\int \Psi ^* \hat {H} \Psi d \tau }{\int \Psi ^* \Psi d \tau} \label {10.70}   \]

or in bra-ket notation

\[ E = \dfrac {\left \langle \Psi |\hat {H} | \Psi \right \rangle}{\left \langle \psi | \psi \right \rangle} \nonumber \]

The the optimum coefficients \(c_{jk}\) for each molecular orbital in Equation \(\ref{10.69}\) by using the Self Consistent Field Method and the Linear Variational Method to minimize the energy as was described previously for atoms.

The variational principle says an approximate energy is an upper bound to the exact energy, so the lowest energy that we calculate is the most accurate. At some point, the improvements in the energy will be very slight. This limiting energy is the lowest that can be obtained with a single determinant wavefunction (e.g., Equation \(\ref{slater}\)). This limit is called the Hartree-Fock limit, the energy is the Hartree-Fock energy, the molecular orbitals producing this limit are called Hartree-Fock orbitals, and the determinant is the Hartree-Fock wavefunction.

 

You may encounter the terms restricted and unrestricted Hartree-Fock. The above discussion pertains to a restricted HF calculation. In a restricted HF calculation, electrons with \(\alpha\) spin are restricted or constrained to occupy the same spatial orbitals as electrons with \(\beta\) spin. This constraint is removed in an unrestricted calculation. For example, the spin orbital for electron 1 could be \(\psi _A (r_1) \alpha (1)\), and the spin orbital for electron 2 in a molecule could be \(\psi _B (r_2) \beta (2)\), where both the spatial molecular orbital and the spin function differ for the two electrons. Such spin orbitals are called unrestricted. If both electrons are constrained to have the same spatial orbital, e.g. \(\psi _A (r_1) \alpha (1)\) and \(\psi _A (r_2) \beta (2)\), then the spin orbital is said to be restricted. While unrestricted spin orbitals can provide a better description of the electrons, twice as many spatial orbitals are needed, so the demands of the calculation are much higher. Using unrestricted orbitals is particular beneficial when a molecule contains an odd number of electrons because there are more electrons in one spin state than in the other.

 

It is well known that carbon monoxide is a poison that acts by binding to the iron in hemoglobin and preventing oxygen from binding. As a result, oxygen is not transported by the blood to cells. Which end of carbon monoxide, carbon or oxygen, do you think binds to iron by donating electrons? We all know that oxygen is more electron-rich than carbon (8 vs 6 electrons) and more electronegative. A reasonable answer to this question therefore is oxygen, but experimentally it is carbon that binds to iron.

A quantum mechanical calculation done by Winifred M. Huo, published in J. Chem. Phys. 43, 624 (1965), provides an explanation for this counter-intuitive result. The basis set used in the calculation consisted of 10 functions: the ls, 2s, 2px, 2py, and 2pz atomic orbitals of C and O. Ten molecular orbitals (mo’s) were defined as linear combinations of the ten atomic orbitals (Equation \(\ref{10.69}\). The ground state wavefunction \(\Psi\) is written as the Slater Determinant of the five lowest energy molecular orbitals \(\psi _k\). Equation \(\ref{10.70}\) gives the energy of the ground state, where the denominator accounts for the normalization requirement. The coefficients \(C_{kj}\) in the linear combination are determined by the variational method to minimize the energy. The solution of this problem gives the following equations for the molecular orbitals. Only the largest terms have been retained here. These functions are listed and discussed in order of increasing energy.

    
- \(1s \approx 0.94 1s_o\). The 1 says this is the first \(\sigma\) orbital. The \(\sigma\) says it is symmetric with respect to reflection in the plane of the molecule. The large coefficient, 0.94, means this is essentially the 1s atomic orbital of oxygen. The oxygen 1s orbital should have a lower energy than that of carbon because the positive charge on the oxygen nucleus is greater.
    
- \(2s \approx 0.92 1s_c\). This orbital is essentially the 1s atomic orbital of carbon. Both the \(1\sigma\) and \(2 \sigma \) are “nonbonding” orbitals since they are localized on a particular atom and do not directly determine the charge density between atoms.
    
- \(3s \approx (0.72 2s_o + 0.18 2p_{zo}) + (0.28 2s_c + 0.16 2p_{zc})\). This orbital is a “bonding” molecular orbital because the electrons are delocalized over C and O in a way that enhances the charge density between the atoms. The 3 means this is the third \(\sigma \) orbital. This orbital also illustrates the concept of hybridization. One can say the 2s and 2p orbitals on each atom are hybridized and the molecular orbital is formed from these hybrids although the calculation just obtains the linear combination of the four orbitals directly without the  à priori  introduction of hybridization. In other words, hybridization just falls out of the calculation. The hybridization in this bonding LCAO increases the amplitude of the function in the region of space between the two atoms and decreases it in the region of space outside of the bonding region of the atoms.
    
- \(4s \approx (0.37 2s_c + 0.1 2p_{zc}) + (0.54 2p_{zo} - 0.43 2s_{0})\). This molecular orbital also can be thought of as being a hybrid formed from atomic orbitals. The hybridization of oxygen atomic orbitals, because of the negative coefficient with 2s O , decreases the electron density between the nuclei and enhances electron density on the side of oxygen facing away from the carbon atom. If we follow how this function varies along the internuclear axis, we see that near carbon the function is positive whereas near oxygen it is negative or possibly small and positive. This change means there must be a node between the two nuclei or at the oxygen nucleus. Because of the node, the electron density between the two nuclei is low so the electrons in this orbital do not serve to shield the two positive nuclei from each other. This orbital therefore is called an “antibonding” molecular orbital and the electrons assigned to it are called antibonding electrons. This orbital is the antibonding partner to the \(3 \sigma \) orbital.
    
- \(1\pi \approx 0.32 2p_{xc} + 0.44 2p_{xo} \text {and} 2\pi \approx 0.32 2p_{yc} + 0.44 2p_{yo}\). These two orbitals are degenerate and correspond to bonding orbitals made up from the p x  and p y  atomic orbitals from each atom. These orbitals are degenerate because the x and y directions are equivalent in this molecule. \(\pi\) tells us that these orbitals are antisymmetric with respect to reflection in a plane containing the nuclei.
    
- \(5\sigma \approx 0.38 2_{sC} - 0.38 2_{pC} - 0.29 2p_{zO}\). This orbital is the sp hybrid of the carbon atomic orbitals. The negative coefficient for 2p C  puts the largest amplitude on the side of carbon away from oxygen. There is no node between the atoms. We conclude this is a nonbonding orbital with the nonbonding electrons on carbon. This is not a “bonding” orbital because the electron density between the nuclei is lowered by hybridization. It also is not an antibonding orbital because there is no node between the nuclei. When carbon monoxide binds to Fe in hemoglobin, the bond is made between the C and the Fe. This bond involves the donation of the \(5\sigma\) nonbonding electrons on C to empty d orbitals on Fe. Thus molecular orbital theory allows us to understand why the C end of the molecule is involved in this electron donation when we might naively expect O to be more electron-rich and capable of donating electrons to iron.


## 11.2: Gaussian Basis Sets
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/11%3A_Computational_Quantum_Chemistry/11.02%3A_Gaussian_Basis_Sets

The problem is that STOs do not perform well with numerical integration methods: in most cases, numerical integrals involving these functions requires very large grid sizes and limits. To overcome this problem, computational chemists have developed Gaussian-type orbitals (GTOs), which can be numerically integrated in a much more efficient manner. Some integrals become solvable analytically, and other multidimensional integrals can be transformed into products of single-dimensional ones, dramatically reducing the computational cost for evaluating them.

## Gaussian Type Orbitals (GTO)

Although any basis set that sufficiently spans the space of electron distribution could be used, the concept of Molecular Orbitals as Linear Combinations of Atomic Orbitals (LCAO) suggests a very natural set of basis functions: AO-type functions centered on each nuclei. One obvious choice are the exact hydrogen AO's, known as Slater-type orbitals (STO) -describing the radial component of the functions. However, the computation of the integrals is greatly simplified by using Gaussian-type orbitals (GTO) for basis functions.

While the STO basis set was an improvement over hydrogenic orbitals in terms of computational efficiency, representing the STOs with Gaussian functions produced further improvements that were needed to accurately describe molecules. The GTOs are most frequently expressed in Cartesian coordinates:

\[\ket{\phi^{GTO}_{abc}(x,y,z;\alpha)} = Ne^{-\alpha r^2}(x-x_0)^a(y-y_0)^b(z-z_0)^c, \label{4} \]

where \(\alpha\) is the shape term that can be optimized, \(x\), \(y\), and \(z\) are Cartesian coordinates for an electron in an orbital whose center is located at position \((x_0,y_0,z_0)\), and \(a\), \(b\), and \(c\) are nonnegative integers that serve a similar function to the \(\ell\) and \(m\) quantum numbers for selecting the shape of the orbital. An orbital with angular momentum \(\ell\) is created by choosing \(a + b + c = \ell\). For instance, a \(p_x\) orbital shape can be approximated by letting \(a=1\), \(b=0\), and \(c=0\), and a \(d_{zz}\) orbital by \(a=0\), \(b=0\), and \(c=2\). Once again \(N\) is a normalization constant, and \(r = \sqrt{x^2 + y^2 + z^2}\).

##### Limitation: Overdetermined Basis

One significant point to note about Cartesian Gaussian functions is that when \(\ell \geq 2\), there are more Cartesian functions than atomic orbitals with the same value of \(\ell\). As a simple example, when \(\ell = 2\) (i.e., a \(d\) orbital), there are 5 spherical harmonic functions: those with \(m = 2, 1, 0, -1\), and \(-2\). However, there are 6 ways to make Cartesian Gaussian functions with \(\ell=2\): \(x^2\), \(y^2\), \(z^2\), \(xy\), \(yz\), and \(xz\). This means that if a set of Cartesian functions is used to represent \(d\) orbitals, the set of 6 functions is contaminated by a contribution from one or more orbitals of different \(\ell\) (in this case, the linear combination of Cartesian Gaussians \(d_{xx} + d_{yy} + d_{zz}\) is actually an \(s\)-type orbital with \(\ell=0\)). In general, the number of Cartesian functions that can be formed for a given \(\ell\) is \((\ell+1)(\ell+2)/2\), while the number of “spherical harmonic” Gaussian functions is \(2\ell+1\). Nevertheless, it is possible to apply a mathematical transformation to the Cartesian Gaussian functions to extract combinations equivalent to the corresponding spherical-harmonic Gaussian functions, so for the purposes of this course, we will assume that this is always done. Therefore, we will assume that if a basis set includes a set of \(d\) functions, for instance, the number of functions in the set is 5, not 6.

The biggest limitation of GTOs is that they do not have quite the right shape close to the nucleus (near \(r=0\)): the exponential term goes as \(-\alpha r^2\) rather than \(-\alpha r\). The “cusp” that is obtained by an exponential with an \(r^{-1}\) dependence is not well reproduced by an exponential function that goes as \(r^{-2}\). ( Figure \(\PageIndex{1}\)).

Figure \(\PageIndex{1}\): Radial Dependence of Slater and Gaussian Basis Functions. (CC BY 4.0; Ümit Kaya via LibreTexts)

### Multiple Gaussian Representation

This can be partially overcome by using a linear combination of GTOs to approximate an STO; these are called “contracted” basis functions. One of the first of these basis sets to be developed was the \(STO-NG\) family, in which a single STO is expressed as a contracted function involving \(N\) GTOs (see Figure \(\PageIndex{2}\)):

\[\ket{\psi_i^{\text{STO-NG}}} = \sum_n^N d_{in}\ket{\phi^{GTO}(\alpha_{in})} \label{chap:mot:eq:stong} \]

where \(i\) is the type of STO being approximated (eg \(1s\)), \(d_{in}\) are the optimized expansion coefficients for each GTO in the linear combination for orbital \(i\), and \(\alpha_{in}\) are the optimized \(\alpha\) terms for each GTO. The \(d\) and \(\alpha\) terms are varied to maximize overlap with the corresponding STO; tabulations of these are available, though they’re not difficult to calculate. When these STO-\(N\)G basis functions are used in a molecular calculation, the \(d\) and \(\alpha\) coefficients are not adjusted any further; once those constants are set, the entire linear combination \(\ket{\psi_i^{\text{STO-NG}}}\) acts like a single STO atomic orbital.

The linear combination in Equation \ref{chap:mot:eq:stong} is not optimized in the energy variational calculation, but rather is frozen and treated as a single function. The linear combination of primitive Gaussian functions is called a contracted Gaussian function. 

Figure \(\PageIndex{2}\): To better represent the cusp in the electron density at the nuclei, GTO basis sets are constructed from fixed linear-combinations of Gaussian functions, contracted GTOs (CGTO). The earliest CGTO basis sets, where constructed from N GTOs that best fit the desired STO. These are called STO-NG basis sets.  (CC BY 4.0; Ümit Kaya via LibreTexts)

Although multiple GTOs are required to approximate a single STO, electronic structure calculations involving GTOs are much faster than with STOs. All overlap integrals can be evaluated analytically, and for most other types of integrals (Coulomb and exchange integrals, both one-electron and two-electron), the full 3D or 6D integral can be split into a product of 3 or 6 one-dimensional integrals. For a 6D integral with 100 grid points, an STO may require \(100^6\) function evaluations, while the same integral over a single GTO may require only 600. Moreover, there are several clever quadrature strategies for integrals involving products of Gaussians which reduce the number of quadrature points required for accurate evaluation. Thus, despite the need for using a combination of several GTOs to create an orbital function of comparable quality to a single STO, a calculation involving GTOs can achieve the same accuracy as one involving STOs in a much shorter time.

Figure \(\PageIndex{3}\): STO-NG basis functions for the \(1s\) STO.

For this reason, almost all modern electronic structure calculations are performed using basis sets built from combinations of GTOs. Basis set development is undertaken by a variety of theoretical chemists in an effort to make calculations of certain types of molecules or molecular properties more efficient; these groups perform tedious optimizations of various parameters (\(\alpha\), \(N\), \(d\), etc.) for each orbital representing each atom in order to reproduce experimentally measured quantities or quantities calculated at very high levels of theory. The results of these benchmarks are published, and the optimized coefficients are made available to standard quantum chemical packages. One of the main sources for obtaining and learning about basis sets is the Basis Set Exchange website (https://bse.pnl.gov); most basis sets used in the chemical literature have been deposited there.

### Basis Notation

Many types of basis sets exist, and their designations (e.g., 6-311++G\(^{**}\), aug-cc-pCV5Z, etc.) can look like alphabet soup to the uninitiated. Nevertheless, with many electronic structure packages, choosing a basis set is often as simple as typing in its name; most common basis sets are pre-loaded into these programs, and if you require a basis set that is not already there, the Basis Set Exchange website has many available in a variety of input formats. Because of the ease of choosing a basis set, it can be tempting to overlook the details, but knowledge of what kinds of functions are included in different classes of basis sets, as well as which basis sets are optimal for what types of molecular problems, can save a lot of time. Here we will introduce a couple of commonly used classes of basis functions, along with some of the terminology used to describe them.

Gaussian basis sets are identified by abbreviations such as N-MPG*. N is the number of Gaussian primitives used for each inner-shell orbital. The hyphen indicates a split-basis set where the valence orbitals are double zeta. The M indicates the number of primitives that form the large zeta function (for the inner valence region), and P indicates the number that form the small zeta function (for the outer valence region). G identifies the set a being Gaussian. The addition of an asterisk to this notation means that a single set of Gaussian 3d polarization functions (discussed elsewhere) is included. A double asterisk means that a single set of Gaussian 2p functions is included for each hydrogen atom.

For example, 3G means each STO is represented by a linear combination of three primitive Gaussian functions. 6-31G means each inner shell (1s orbital) STO is a linear combination of 6 primitives and each valence shell STO is split into an inner and outer part (double zeta) using 3 and 1 primitive Gaussians, respectively (see Table \(\PageIndex{1}\) for other examples).

     | 
        

             | Basis set
             | # functions
             |  
             | Basis set
             | # functions
             |  
             | Basis set
             | # functions
        
    
    Table \(\PageIndex{1}\): Different Gaussian Basis sets
    
        

             | STO-3G
             | 5
             |  
             | 6-31G
             | 9
             |  
             | 6-31 1G
             | 13
        
        

             | 3-21G
             | 9
             |  
             | 6-31G*
             | 15
             |  
             | 6-311G*
             | 18*
        
        

             | 4-31G
             | 9
             |  
             | 6-31+G*
             | 19
             |  
             | 6-311+G*
             | 22*
        
    

 

The 1s Slater-type orbital \(S_1 (r) = \sqrt {4 \zeta _1 e^{-\zeta _1 r}}\) with \(\zeta _1 = 1.24 \) is represented as a sum of three primitive Gaussian functions,

\[S_G (r) = \sum _{j=1}^3 C_j e^{-\alpha _j r^2} \nonumber \]

This sum is the contracted Gaussian function for the STO.

    
- Make plots of the STO and the contracted Gaussian function on the same graph so they can be compared easily. All distances should be in units of the Bohr radius. Use the following values for the coefficients, C, and the exponential parameters, \(\alpha\).
     
         
             
                 index j 
                 \(\alpha _j\) 
                 \(C_j\) 
             
         
         
             
                 1 
                 0.1688 
                 0.4 
             
             
                 2 
                 0.6239 
                 0.7 
             
             
                 3 
                 3.425 
                 1.3
    
- Change the values of the coefficients and exponential parameters to see if a better fit can be obtained.
    
- Comment on the ability of a linear combination of Gaussian functions to accurately describe a STO.

## Summary

STOs are computationally difficult and it was later realized by Frank Boys that these Slater-type orbitals could in turn be approximated as linear combinations of Gaussian orbitals instead. Because it is easier to calculate overlap and other integrals with Gaussian basis functions, this led to huge computational savings


## 11.3: Extended Basis Sets (Double Zeta and Split-Valence)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/11%3A_Computational_Quantum_Chemistry/11.03%3A_Extended_Basis_Sets

## Minimal Basis

It is useful to begin a study of basis sets by thinking of the smallest possible number of orbitals required to calculate the electronic structure of a molecule. From chemical intuition, it seems reasonable that since molecules are made from atoms, we should at least include all occupied orbitals from the constituent atoms in the basis set, and it is probably also good to include all the orbitals in partially-filled shells. For example, the electron configuration for hydrogen is \(1s^1\), so the minimal basis for a molecule would involve a \(1s\) orbital from each hydrogen atom. Carbon’s electron configuration is \(1s^22s^22p^2\), so each carbon atom in a molecule would contribute \(1s\), \(2s\), and three \(2p\) orbitals (even though only two of the three are occupied, it makes most sense to include the entire \(2p\) shell since those orbitals are degenerate in carbon). As another example, sulfur’s electron configuration is \(1s^22s^22p^63s^23p^4\), so each sulfur atom would contribute three \(s\)-type orbitals (\(1s\), \(2s\), and \(3s\)) and six \(p\)-type orbitals (the three \(2p\) orbitals and the three \(3p\) ones). Finally, it is conventional to include the \(p\) shell for all alkali and alkaline earth metals, even though those orbitals are not occupied in the atom. Leaving out the \(p\) orbitals for these metals tends to yield exceptionally poor results.

The simplest way to construct a minimal basis set would be to use a single Slater-type orbital to represent each orbital in the minimal basis. Because each atom has different orbital shapes (i.e., the \(2p\) orbitals of a carbon atom are different than those of an oxygen atom), the STO for each atom’s orbital will have its own value of \(\zeta\) associated with it. Some examples of values of \(\zeta\) are shown in Table \(\PageIndex{1}\). As can be seen in the table, the value of \(\zeta\) tends to increase with atomic number as the larger nuclear charge of the atom holds the electrons closer to the nucleus. Using such a minimal basis of Slater-type orbitals, the wavefunction is expressed as:

\[\ket{\psi} = \sum_i c_i\ket{\phi_{\text{STO}}(\zeta_i)}, \nonumber \]

where \(\ket{\phi_{\text{STO}}(\zeta_i)}\) is the STO corresponding to orbital \(i\). The total number and type of orbitals in the basis depends on which atoms make up the molecule.

    Table \(\PageIndex{1}\): \(\zeta\) values for selected atoms and orbitals, from McQuarrie.
     | 
        

             | Atom
             | \(\zeta_{1s}\)
             | \(\zeta_{2s} = \zeta_{2p}\)
        
    
    
        

             | H
             | 1.24
             | \(\cdots\)
        
        

             | He
             | 1.69
             | \(\cdots\)
        
        

             | Li
             | 2.69
             | 0.80
        
        

             | C
             | 5.67
             | 1.72
        
        

             | F
             | 8.56
             | 2.55
        
    

## Multiple Gaussian Representation

Because of the difficulties with performing efficient numerical integration of STOs, it is extremely rare for these to be used, even as a minimal basis. The simplest minimal basis set encountered is the aforementioned STO-\(N\)G family, in which each Slater-type orbital is built from a linear combination of GTOs. As we go forward, it will important to be very clear with the terminology used to discuss the “orbitals.” At this point, we introduce the concept of an orbital function: this is a mathematical function that is analogous to an atomic orbital in an LCAO-MO calculation. The dimensionality of the Hamiltonian matrix depends on the number of orbital functions, and the solutions to the electronic Schrödinger equation are linear combinations of these orbital functions. However, each orbital function may itself be built up from multiple simpler functions. In the present case, a single STO-\(N\)G orbital function is built from a linear combination of Gaussian primitives: the individual GTOs with their own values of \(d\) and \(\alpha\). When the Hamiltonian is being solved, the \(d\) and \(\alpha\) values of the Gaussian primitives remain fixed; only the weights of the orbital functions themselves are adjusted.

As a simple example, let us use the STO-3G basis to represent the orbitals in \(\ce{H2}\).  Instead of a linear combination of atomic orbitals \(\ket{\psi} = c_1\ket{1s_A} + c_2\ket{1s_B}\), the electronic wavefunction is given by the linear combination:

\[\begin{aligned} \ket{\psi} & = c_1\ket{\phi_{\text{STO-3G},A}} + c_2\ket{\phi_{\text{STO-3G},B}} \\[4pt] \ket{\phi_{\text{STO-3G},A}} & = 0.15432897e^{-3.42525091(r-r_A)^2}  + 0.53532814e^{-0.62391373(r-r_A)^2} + 0.44463545e^{-0.16885540(r-r_A)^2} \\[4pt] \ket{\phi_{\text{STO-3G},A}} & = 0.15432897e^{-3.42525091(r-r_B)^2} + 0.53532814e^{-0.62391373(r-r_B)^2} + 0.44463545e^{-0.16885540(r-r_B)^2}.\end{aligned} \nonumber \]

The STO-3G basis set is still a minimal basis set because, as we can see in this example, only one orbital function is used to represent the \(\ket{1s}\) orbital of the hydrogen atom. The fact that each orbital function is built from three Gaussian primitives does not increase the size of the Hamiltonian matrix; the three primitive functions are used to approximate a single STO with a certain value of \(\zeta\).

When a single orbital function is represented by multiple Gaussian primitives, that orbital function is called a contraction. Contractions are represented using a notation that tells how many primitives are contracted into how many orbital functions. It is easiest to see this by example. Consider a carbon atom in an STO-3G basis. As a minimal basis, the STO-3G basis includes carbon’s \(1s\), \(2s\), and three \(2p\) orbitals, and each is represented by three Gaussian primitives. The contraction is denoted (\(6s3p\))\(\to\)[\(2s1p\)]. The numbers and orbital types in parentheses tell the number of Gaussian primitives that contribute to each type of orbital (\(s\), \(p\), \(d\), etc.), and the numbers in square brackets tell how many “shells” of orbital functions of each type those primitives are contracted into. In this example, 6 \(s\)-type GTOs are contracted into 2 \(s\)-type orbital functions, and three \(p\)-type primitives are contracted into a single \(p\)-type orbital function shell (but there are still 3 \(p\)-type orbital functions in that shell). By examining the numbers in square brackets, we can quickly see the total number of orbital functions is 5 (\(2\times1\)) \(s\)-type and (\(1\times3\)) \(p\)-type. Contractions come in two types: segmented contractions, in which each Gaussian primitive appears only in a single orbital function, and general contractions, where a given Gaussian primitive may appear in more than one orbital function to save memory. We will revisit the contraction concept in Section 1.5.3.2.

A minimal basis is a specific case of a more general category: Single zeta basis sets. In a single zeta basis set, each atomic orbital is represented by a single orbital function (i.e., one value of \(\zeta\) for an STO, or one linear combination of GTOs that approximate an STO with that value of \(\zeta\)). All minimal basis sets are single zeta, but not all single zeta basis sets are necessarily minimal. For example, we could choose to also include the \(2s\) and \(2p\) orbitals for hydrogen atoms, each represented by a single orbital function. The resultant basis set would still be single zeta, though not minimal. Nevertheless, it is rare to encounter a single zeta basis that is not also a minimal basis because there are more efficient ways to improve the quality of a basis set.

## Multiple Zeta Basis sets

Over the course of basis set development, researchers realized that minimal basis sets could be improved in a number of ways. As with the discussion of the STOs, one improvement to the minimal basis sets was the development of multiple zeta basis sets (e.g., double zeta (DZ), triple zeta (TZ), etc.). For instance, in a double zeta basis, instead of using a single orbital function to represent the \(1s\) orbital, two STOs with different values of \(\zeta\) would be added to the basis to represent that single atomic orbital (Figure \(\PageIndex{2}\)).

In an STO-3G-DZ basis for \(\ce{H2}\), the electronic wavefunction would be:

\[\ket{\psi} = c_1\ket{\phi_{\text{STO-3G},A}(\zeta_1)} + c_2\ket{\phi_{\text{STO-3G},A}(\zeta_2)} + c_3\ket{\phi_{\text{STO-3G},B}(\zeta_1)} + c_4\ket{\phi_{\text{STO-3G},B}(\zeta_2)}, \nonumber \]

where each \(\ket{\phi_{\text{STO-3G}}}\) function (on atom \(A\) or \(B\)) is a fixed linear combination of three Gaussian primitives. Because two different \(\zeta\) values are used to represent each \(1s\) orbital, the \(1s\) orbital can take on different radial shapes (i.e., become more diffuse or more compact) as their relative weights change. The basis set gains additional flexibility as the wavefunction amplitude around each nucleus can take on a greater variety of shapes compared with a single zeta basis. Flexibility confers a superior ability for the basis set to reproduce the shapes of the molecular wavefunction. As an example, it is easy to imagine that if a hydrogen atom is bonded to an electronegative atom like fluorine, the electron density around the hydrogen atom in will be quite different than that around each nucleus in \(\ce{H2}\). The double zeta basis is more flexible in that it can alter the shape of the \(1s\) orbital around the hydrogen atom in a way that the single zeta basis cannot.

Figure \(\PageIndex{1}\): A "double zeta" basis set with each Atomic Orbital is represented by 2 orbital functions with different ζ values.

However, the increased flexibility comes at a cost: a double zeta basis contains twice as many orbital functions as a single zeta basis. If a molecule has \(N\) orbital functions in a single basis, its Hamiltonian is an \(N\times N\) matrix. To represent the same molecule in a double zeta basis requires \(2N\) orbital functions, so the Hamiltonian becomes a \(2N\times2N\) matrix– even accounting for the Hermiticity of the Hamiltonian, there will be about 3–4 times more matrix elements to evaluate! Because of this steep computational penalty, true multiple-zeta basis sets are not used often for reasons that will soon be apparent.

Figure \(\PageIndex{2}\): A "triple zeta" basis with each Atomic Orbital is represented by 3 orbital functions with different ζ values.

In a multiple zeta basis set, the individual orbital functions begin lose their original meaning as atomic orbitals. This presents a challenge: how is it possible to optimize the weights and exponents of the Gaussian primitives? In the single zeta basis, this was straightforward: an atomic structure calculation could be performed with STO functions to optimize the value of \(\zeta\), and then the coefficients in the Gaussian primitives could be adjusted to optimize the overlap of the contracted orbital functions with the corresponding STO. With a multiple zeta basis set, this is no longer possible. Instead, atomic structure calculations are performed directly with GTO contractions, and the GTO parameters optimized directly in an effort to minimize the atomic orbital energies. This is a highly nonlinear multivariate optimization problem, and requires an extensive, careful exploration of parameter space, so development of multiple-zeta basis sets is challenging, and still an active area of research today.

## Split-valence basis sets

Chemical intuition tells us a large portion of molecular structure and reactivity involves only the valence electrons in a molecule. Electrons in atomic “core” orbitals tend to remain close to the nucleus and participate very little in bonding interactions; they effectively just screen a portion of the nuclear charge from electrons in the outer valence shells, allowing those valence electrons to more easily move around. This suggests that core orbitals in a molecule require little flexibility, and this realization led to the development of split-valence basis sets: in which a single orbital function is used to represent a core atomic orbital, and multiple orbital functions are used to represent valence atomic orbitals. In other words, each atom has a single zeta representation of its core orbitals, and a multiple zeta representation of its valence orbitals. By using a split-valence basis, additional flexibility is gained in the regions where the electron density is likely to be distorted away from the nucleus through interactions with other atoms, while the cost of the calculation is kept lower than a true multiple-zeta basis set by sacrificing flexibility near the atomic centers. It is common for modern electronic structure calculations to employ split-valence basis sets. Here, we will explore two of the more frequently used general purpose families of split-valence basis sets: the Pople basis sets and Dunning’s correlation consistent basis sets.

John Pople was the co-recipient of the 1998 Nobel Prize in chemistry for “for his development of computational methods in quantum chemistry.” This was due in part to his work developing split-valence basis sets, and in part to his work developing the Gaussian quantum chemical software package. Pople’s split valence basis sets can be recognized by their designation of the form X-YG, where X is usually a one-digit number and Y is a two or three digit number. X indicates the number of Gaussian primitives that are contracted into a single orbital function to describe core orbitals. The number of digits in Y indicates the number of orbital functions per valence orbital, and each digit in Y denotes how many Gaussian primitives are in each. For example, the basis set 3-21G uses a contraction of 3 GTOs to represent each core orbital, and two orbital functions to represent each valence orbital. Of these two, the first one (made of 2 primitives) corresponds to a larger effective value of \(\zeta\) (i.e., a narrower function), while the second (made of 1 primitive) is more diffuse. Once the third row of the periodic table is reached, it becomes common for the contractions to be general rather than segmented, so in the larger basis sets the total number of Gaussian primitives may be less than the number suggested by a straightforward count of core and valence orbitals. The exponents and coefficients of the primitives for most Pople-style basis sets are optimized using HF/SCF calculations of the respective atoms. More examples are shown in Table \(\PageIndex{2}\).

    Table \(\PageIndex{2}\): Summary of contractions, number of orbital functions (OF), and number of Gaussian primitives (GTO) for selected Pople-style split valence basis sets.
     | 
        

             | (l)2-4 (l)5-7 (l)8-10 Atoms
             | Contraction
             | OF
             | GTO
             | Contraction
             | OF
             | GTO
             | Contraction
             | OF
             | GTO
        
    
    
        

             | H–He
             | (\(3s\))\(\to\)[\(2s\)]
             | 2
             | 3
             | (\(4s\))\(\to\)[\(2s\)]
             | 2
             | 4
             | (\(5s\))\(\to\)[\(3s\)]
             | 3
             | 5
        
        

             | Li–Ne
             | (\(6s3p\))\(\to\)[\(3s2p\)]
             | 9
             | 15
             | (\(10s4p\))\(\to\)[\(3s2p\)]
             | 9
             | 22
             | (\(11s5p\))\(\to\)[\(4s3p\)]
             | 13
             | 26
        
        

             | Na–Ar
             | (\(9s6p\))\(\to\)[\(4s3p\)]
             | 13
             | 27
             | (\(16s10p\))\(\to\)[\(4s3p\)]
             | 13
             | 46
             | (\(17s11p\))\(\to\)[\(5s4p\)]
             | 17
             | 50
        
    

### Extended Basis Set Notation

The notation of this sort of basis set (with a Gaussian basis) is

\[N-MPG \nonumber \]

for describing split-valence basis set. \(N\) is the number of Gaussian functions describing inner-shell orbitals, while the hyphen denotes a split-valence set. \(M\) and \(P\) designate the number of Gaussian functions used to fit the two orbitals of the valence shell:

    
- M corresponds to number of Gaussian functions used to describe the smaller orbital
    
- P corresponds to number of Gaussian functions used to describe the larger orbital (e.g., 6-31G and 3-21G).

There are hundreds of basis sets composed of Gaussian-type orbitals (Table \(\PageIndex{3}\)). The smallest of these are called minimal basis sets, and they are typically composed of the minimum number of basis functions required to represent all of the electrons on each atom. The largest of these can contain dozens to hundreds of basis functions on each atom.

    Table \(\PageIndex{3}\): Commonly used split-valence basis sets
    
        

             | 3-21G
             | 3-21G
             | 3-21G
             | 3-21G* - Polarized
             | 3-21+G - Diffuse functions
             | 3-21+G* - With polarization and diffuse functions
        
        

             | 4-21G
             | 4-31G
             | 4-31G
             | 4-31G
             | 4-31G
             |  
        
        

             | 6-21G
             | 6-31G
             | 6-31G*
             | 6-31+G*
             | 6-31G(3df, 3pd)
             | 6-311G
        
        

             | 6-311G
             | 6-311G*
             | 6-311+G*
             |  
             |  
             |


## 11.4: Orbital Polarization and Diffuse Terms in Basis Sets
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/11%3A_Computational_Quantum_Chemistry/11.04%3A_Orbital_Polarization_Terms_in_Basis_Sets

## Polarization Functions

As it turns out, even the additional flexibility afforded by split-valence basis sets is not quite enough to provide a good, efficient description of chemical bonding for most atoms. This is because the electron density in a molecule is more anisotropic around each atom than the electron density in a bare atom. This is an important result when considering accurate representations of bonding between atoms, because the very presence of the bonded atom makes the energetic environment of the electrons spherically asymmetric. In order to better account for the shapes of molecular orbitals, is is almost mandatory to supplement the split-valence basis sets with additional polarization functions: orbital functions with greater \(\ell\) values than the valence orbitals of the atom.

Figure \(\PageIndex{1}\): A d-polarization function added to a p orbital. (CC-BY-SA-3.0; Rifleman 82)

Similarly, d-type functions can be added to a basis set with valence p orbitals, and f-functions to a basis set with d-type orbitals, and so on.

### Notation

In the Pople basis sets, polarization functions are indicated with “stars”: for instance, 6-31G\(^*\) or 6-311G\(^{**}\). A single star indicates that \(\ell+1\) functions are added to all second-row and higher atoms (e.g., carbon gets a set of \(d\) orbitals), and a double star indicates that hydrogen and helium also receive \(p\) functions. The polarization functions are each built just from a single Gaussian primitive. Most Pople style basis sets with polarization functions are optimized through HF/SCF calculations; however, the 6-311G\(^{**}\) basis set was optimized by second order Møller Plesset perturbation theory (MP2) calculations, which partially account for dynamic electron correlation. A summary of some common Pople-style basis sets with polarization functions is shown in Table \(\PageIndex{1}\). For more on these basis sets, see R. Krishnan et al., J. Chem. Phys. (1980), 72, 650 and the other papers in that series.

    Table \(\PageIndex{1}\): Summary of contractions, number of orbital functions (OF), and number of Gaussian primitives (GTO) for selected Pople-style split valence basis sets with polarization functions.
     | 
        

             | (l)2-4 (l)5-7 Atoms
             | Contraction
             | OF
             | GTO
             | Contraction
             | OF
             | GTO
        
    
    
        

             | H–He
             | (\(4s\))\(\to\)[\(2s\)]
             | 2
             | 4
             | (\(5s1p\))\(\to\)[\(3s1p\)]
             | 4
             | 6
        
        

             | Li–Ne
             | (\(10s5p1d\))\(\to\)[\(3s2p1d\)]
             | 14
             | 30
             | (\(11s5p1d\))\(\to\)[\(4s3p1d\)]
             | 18
             | 31
        
        

             | Na–Ar
             | (\(16s10p1d\))\(\to\)[\(4s3p1d\)]
             | 18
             | 51
             | (\(13s9p1d\))\(\to\)[\(5s4p1d\)]\(^\dagger\)
             | 22
             | 45
        
    

## Diffuse Functions

Accurately describing negatively charged species presents a particular challenge. For example, anions tend to have very diffuse electron distributions and very large basis functions (with very small exponents) are often needed for accurate results. The additional electrons associated with anions often occupy spatially extended regions, causing the electron density to spread much farther from the nuclei than in neutral or positively charged species. Similar issues apply to radicals, van der Waals or hydrogen-bonded complexes, electronically excited states and others. Conventional split-valence basis sets generally lack the flexibility needed to represent these diffuse electron distributions adequately, potentially limiting the accuracy of the calculated electronic structure and properties.

To address this, basis sets are often supplemented with additional diffuse functions. Diffuse functions supplement a basis set in a similar manner to polarization functions by adding extra \(n+1\) orbital functions.

### Notation

The presence of diffuse functions in a Pople basis set is denoted with a \(+\) symbol, such as 6-31+G. A single plus indicates that one extra \(n+1\) function, built from a single Gaussian primitive, is added for each orbital in the valence shell for all atoms except H and He. Two plus symbols (e.g., 6-311++G) indicate that H and He also receive \(n+1\) functions. To illustrate this, in a 6-311++G basis set, a hydrogen atom’s \(1s\) (valence) orbital is represented by 3 orbital functions (built from 3, 1, and 1 GTOs, respectively), and an extra orbital function consisting of just one Gaussian primitive is added to represent the \(2s\) orbital. The contraction, therefore, is (\(6s\))\(\to\)[\(4s\)]. A carbon atom in the same basis set receives diffuse functions to represent the \(3s\) and three \(3p\) orbitals. The coefficients of the Gaussian primitives in basis sets with diffuse functions are optimized by calculations of either atomic excited states or atomic anions. Diffuse and polarization functions are very often combined to effectively include the next shell after the valence shell; such basis sets are essential for calculating accurate properties of loosely-bound species. Additional examples are given in Table \(\PageIndex{2}\).

    Table \(\PageIndex{2}\): Summary of contractions, number of orbital functions (OF), and number of Gaussian primitives (GTO) for selected Pople-style split valence basis sets with diffuse and polarization functions.
     | 
        

             | (l)2-4 (l)5-7 Atoms
             | Contraction
             | OF
             | GTO
             | Contraction
             | OF
             | GTO
        
    
    
        

             | H–He
             | (\(6s\))\(\to\)[\(4s\)]
             | 4
             | 6
             | (\(6s1p\))\(\to\)[\(4s1p\)]
             | 7
             | 9
        
        

             | Li–Ne
             | (\(12s6p\))\(\to\)[\(5s4p\)]
             | 17
             | 30
             | (\(12s6p1d\))\(\to\)[\(5s4p1d\)]
             | 18
             | 31
        
        

             | Na–Ar
             | (\(14s10p\))\(\to\)[\(6s5p\)]\(^\dagger\)
             | 21
             | 44
             | (\(14s10p1d\))\(\to\)[\(7s6p1d\)]\(^\dagger\)
             | 26
             | 49
        
    

In the end, the accuracy of a calculation depends on the basis set chosen, and there are tradeoffs to be made. For the best answer, the basis set must be flexible enough to fit the shape of the “true” wavefunction, which can be accomplished by adding additional functions with different shape parameters or polarization properties to the set. The more functions that are added, though, the more time is required to complete the calculation. The farther down the periodic table the atoms are, the more functions need to be included in the basis, and the more difficult the calculations will be. In fact, for many 4th-row and higher atoms, it is common to use basis sets that include effective core potentials: mathematical functions that represent a classical potential that is added to the Hamiltonian in place of many of the core electrons. These basis sets reduce considerably the numbers of integrals that need to be calculated, and can make calculations of very heavy atoms with many electrons tractable. However, there are limitations, particularly for molecular properties that are sensitive to the electronic wavefunction near the nucleus (e.g., X-ray spectroscopy, NMR shielding coefficients).

## Summary

For atoms whose ground-state electronic configurations include occupied \(s\) and \(p\) orbitals, a common approach is to introduce a set of \(d\)-type polarization functions that allow the electron density to deform beyond the shapes described by the original \(s\)- and \(p\)-type functions, providing a more flexible description of the electronic distribution during chemical bonding.

The addition of diffuse functions improve the representation of electron density that extends far from the atomic nuclei. They are typically added as an extra set of uncontracted Gaussian functions with the same angular momentum types as the valence orbitals. These are very shallow Gaussian basis functions, which more accurately represent the "tail" portion of the atomic orbitals, which are distant from the atomic nuclei. These additional basis functions can be important when considering anions and other large, "soft" molecular systems.
