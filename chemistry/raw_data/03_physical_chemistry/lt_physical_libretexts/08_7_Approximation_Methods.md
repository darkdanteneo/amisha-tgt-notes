# 7: Approximation Methods
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/07%3A_Approximation_Methods


## 7.1: The Variational Method Approximation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/07%3A_Approximation_Methods/7.01%3A_The_Variational_Method_Approximation

- Appreciate the complexity of solving muliti-electron atoms
    
- Characterize multi-electron interactions within shielding and penetration concepts
    
- Use the variational method as an approximation to study insolvable problems
    
- User variational method to evaluate the effective nuclear charge for a specific atom

In this section we introduce the powerful and versatile variational method and use it to improve the approximate solutions we found for the helium atom using the independent electron approximation.

## The True (Experimentally Determined) Energy of the Helium Atom

The helium atom has two electrons bound to a nucleus with charge \(Z = 2\). The successive removal of the two electrons can be considered stepwise:

\[\ce{He} \xrightarrow {\textit{I}_1} \ce{He}^+ + e^-\xrightarrow {\textit{I}_2}\ce{He}^{++}+2e^-\label{7.1.1}   \]

The first ionization energy \(I_1\) is the minimum energy required to remove the first electron from helium gas and is experimentally determined:

\[ \begin{align*} \textit{I}_1=-\textit{E}_{1\textit{s}}(\ce{He}) = 24.59\;eV \end{align*} \]

While the second ionization energy, \(I_2\) can be experimentally determined, it can also be calculated exactly from the hydrogen atom solutions since \(\ce{He^{+}}\) is a hydrogen-like ion with \(Z=2\). Hence, we have

\[ \begin{align*} \textit{I}_2 &=-\textit{E}_{ 1\textit{s}}(\ce{He}^+) \\[4pt] &=\dfrac{Z^2}{2n^2} \\[4pt] &=54.42\mbox{ eV} \end{align*} \]

The energy of the three separated particles on the right side of Equation \(\ref{7.1.1}\) is zero (by definition). Therefore the ground-state energy of helium atom is given by

\[ \begin{align*} E_{true}&=-(\textit{I}_1+\textit{I}_2) \\[4pt] &=-79.02\mbox{ eV}.\end{align*} \]

which can be expressed in terms of the Rydberg constant (\(R_H=13.6 \; eV\)) that also describes the lowest energy of the hydrogen atom

\[E_{true} = -5.8066\,R_H \nonumber \]

We will attempt to reproduce this true value, as close as possible, by different theoretical approaches (all approximations).

## The "Ignorance is Bliss" Approximation

The Hamiltonian for the Helium atom is:

\[\hat{H} = -\dfrac{\hbar^2}{2m_e}\nabla_{el_{1}}^2 -\dfrac{\hbar^2}{2m_e}\nabla_{el_{2}}^2 - \dfrac {Ze^2}{4\pi\epsilon_0 r_1} - \dfrac {Ze^2}{4\pi\epsilon_0 r_2} + \cancel{ \dfrac {e^2}{4\pi \epsilon_0 r_{12}} } \label{7.1.3}   \]

If we simply ignore the electron-electron repulsion term, then Equation \ref{7.1.3} can be simplified to

\[ \begin{align} \hat{H} & \approx -\dfrac{\hbar^2}{2m_e}\nabla_{el_{1}}^2 - \dfrac {Ze^2}{4\pi\epsilon_0 r_1} - \dfrac{\hbar^2}{2m_e}\nabla_{el_{2}}^2 - \dfrac {Ze^2}{4\pi\epsilon_0 r_2} \label{7.1.3B} \\[4pt] &\approx h_1(r_1) + h_2(r_2) \label{7.1.3C} \end{align}   \]

where \(h_1\) and \(h_2\) are one electron Hamiltonians for electron 1 and 2, respectively, and are just the hydrogen-like Hamiltonians. The approximation in Equation \ref{7.1.3C} is convenient since electron 1 is separable from electron 2, so that the two-electron wavefunction is approximated as a product to two one-electron wavefunctions:

\[\Psi_{total} = \psi_{el_{1}}\psi_{el_{2}} \label{7.1.4a}   \]

or in braket notation

\[ | \Psi_{total} \rangle = \hat{H} | \psi_{el_1} \psi_{el_2} \rangle \label{7.1.4b}   \]

With some operator algebra, something important arises - the one electron energies are additive:

\[ \begin{align*} \hat{H} \Psi_{total} &= (\hat{H}_{el_1} + \hat{H}_{el_2}) \psi_{n\ {el_1}} \psi_{n\ {el_2}} = (E_{n_1} + E_{n_2}) \psi_{n\ {el_1}} \psi_{n\ {el_2}} \end{align*} \]

or in bra-ket notation

\[ \begin{align*} \hat{H} | \Psi_{total} \rangle &= \hat{H} | \psi_{el_1} \psi_{el_2} \rangle \\[4pt] &= (E_{n_1} + E_{n_2}) | \psi_{1} \psi_{2} \rangle \end{align*} \]

The energy for a ground state Helium atom (both electrons in lowest state) is then

\[ \begin{align*} E_{He_{1s}} &= \underset{\text{energy of single electron in helium}}{E_{n_1}} + \underset{\text{energy of single electron in helium}}{E_{n_2}} \\[4pt] &= -R_H\left(\dfrac{Z^2}{1}\right) -R_H \left(\dfrac{Z^2}{1}\right) \\[4pt] &= -8R_H \end{align*} \]

This approximation significantly overestimates the true energy of the helium atom \(E_{He_{1s}} = -5.8066\,R\). This is a poor approximation and we need to address electron-electron repulsion properly (or better at least).

## Shielding and Penetration

One way to take electron-electron repulsion into account is to modify the form of the wavefunction. A logical modification is to change the nuclear charge, \(Z\), in the wavefunctions to an effective nuclear charge (\(Z_{eff}\)), from +2 to a smaller value. The rationale for making this modification is that one electron partially shields the nuclear charge from the other electron, as shown in Figure 7.1.1
.

Figure 7.1.1
: Electron-electron shielding leading to a reduced effective nuclear charge. The attractive force of the nucleus on the outer electron is partially countered by the repulsive force between inner electrons and the outer electron. (CC BY-SA; Ümit Kaya via LibreTexts)

A region of negative charge density between one of the electrons and the +2 nucleus makes the potential energy between them more positive (decreases the attraction between them). We can effect this change mathematically by using \(\zeta < 2\) in the wavefunction expression. If the shielding were complete, then \(Z_{eff}\) would equal 1. If there is no shielding, then \(Z_{eff}= 2\). So a way to take into account the electron-electron interaction is by saying it produces a shielding effect. The shielding is not zero, and it is not complete, so the effective nuclear charge varies between one and two.

In general, a theory should be able to make predictions in advance of knowledge of the experimental result. Consequently, a principle and method for choosing the best value for \(Z_{eff}\) or any other adjustable parameter that is to be optimized in a calculation is needed. The Variational Principle provides the required criterion and method and says that the best value for any variable parameter in an approximate wavefunction is the value that gives the lowest energy for the ground state; i.e., the value that minimizes the energy. The variational method is the procedure that is used to find the lowest energy and the best values for the variable parameters.

## A Better Approximation: The Variational Method

The variational method is one way of finding approximations to the lowest energy eigenstate or ground state, and some excited states. This allows calculating approximate wavefunctions and is the variational principle. The method consists in choosing a "trial wavefunction" depending on one or more parameters, and finding the values of these parameters for which the expectation value of the energy is the lowest possible. The wavefunction obtained by fixing the parameters to such values is then an approximation to the ground state wavefunction, and the expectation value of the energy in that state is an upper bound to the ground state energy.

The variational principle means that the expectation value for the binding energy obtained using an approximate wavefunction and the exact Hamiltonian operator will be higher than or equal to the true energy for the system. This idea is really powerful. When implemented, it permits us to find the best approximate wavefunction from a given wavefunction that contains one or more adjustable parameters, called a trial wavefunction. A mathematical statement of the variational principle is

\[ E_{trial} \ge E_{true} \label {7.1.7}   \]

where

\[ \begin{align} E_{trial} &= \dfrac{ \langle \psi _{trial}| \hat {H} | \psi _{trial} \rangle}{\langle \psi _{trial} | \psi _{trial} \rangle} \\[4pt] &= \dfrac {\displaystyle \int \psi _{trial} ^* \hat {H} \psi _{trial} d \tau}{\displaystyle \int \psi _{trial} ^* \psi _{trial} d\tau } \label {7.1.8} \end{align}   \]

Equation \(\ref{7.1.7}\) is called the variational theorem and states that for a time-independent Hamiltonian operator, any trial wavefunction will have an variational energy (i.e., expectation value) that is greater than or equal to the true ground state wavefunction corresponding to the given Hamiltonian (Equation \ref{7.1.7}). Because of this, the variational energy is an upper bound to the true ground state energy of a given molecule. The general approach of this method consists in choosing a "trial wavefunction" depending on one or more parameters, and finding the values of these parameters for which the expectation value of the energy is the lowest possible (Figure 7.1.2
).

Figure 7.1.2
: Simplified algorithmic flowchart of the Variational Method approximation

The variational energy \(E_{trial}\) is only equal to the true energy \(E_{true}\) when the the corresponding trial wavefunction \(\psi_{trial}\) is equal to the true wavefunction \(\psi_{true}\).

## Application to the Helium atom Ground State

Often the expectation values (numerator) and normalization integrals (denominator) in Equation \(\ref{7.1.8}\) can be evaluated analytically. For the case of the He atom, let's consider the trial wavefunction as the product wavefunction given by Equation \(\ref{7-13}\) (this is called the orbital approximation),

\[\psi (r_1 , r_2) \approx \varphi (r_1) \varphi (r_2) \label {7-13}   \]

The adjustable or variable parameter in the trial wavefunction is the effective nuclear charge \(\zeta\), and the Hamiltonian is the complete form given below (Note: quantum calculations typically refer to effective nuclear charge as \(\zeta\) rather than \(Z_{eff}\) as we used previously).

\[\hat {H} = -\dfrac {\hbar ^2}{2m} \nabla^2_1 - \dfrac {\zeta e^2}{4 \pi \epsilon _0 r_1} - \dfrac {\hbar ^2}{2m} \nabla ^2_2 - \dfrac {\zeta e^2}{4 \pi \epsilon _0 r_2} + \dfrac {e^2}{4 \pi \epsilon _0 r_{12}} \label {9-9}   \]

the adjustable or variable parameter in the trial wavefunction is the effective nuclear charge \(\zeta\) (would be equal to \(\zeta=2\) if fully unshielded), and the Hamiltonian is the complete form. When the expectation value for the trial energy (Equation \ref{7.1.8}) is evaluated for helium, the result is a variational energy that depends on the adjustable parameter, \(\zeta\).

\[ E_{trial} (\zeta) = \dfrac {\mu e^4}{4 \epsilon ^2_0 h} \left ( \zeta ^2 - \dfrac {27}{8} \zeta \right ) \label {7.1.9}   \]

This function is plotted in Figure 7.1.3
 as a function of \(\zeta\). According to the variational principle (Equation \ref{7.1.7}), the minimum value of the energy on this graph is the best approximation of the true energy of the system, and the associated value of \(\zeta\) is the best value for the adjustable parameter.

Figure 7.1.3
: Graph of trial energies for helium atom as a function of the adjustable parameter \(\zeta\) in Equation \(\ref{7.1.9}\) that represents the effective nuclear charge felt by the electrons.

Using the mathematical function for the energy of a system, the minimum energy with respect to the adjustable parameter can be found by taking the derivative of the energy with respect to that parameter, setting the resulting expression equal to zero, and solving for the parameter, in this case \(\zeta\). This is a standard method in calculus for finding maxima and minima.

 

Find the value for \(\zeta\) that minimizes the helium binding energy for the product trial wavefunction in Equation \ref{7-13} with the Hamiltonian in Equation \ref{9-9}. and compare the binding energy to the experimental value. What is the percent error in the calculated value?

###### Solution

The variational method requires following the workflow in Figure 7.1.2
.

    
- Step 1: Define the Hamiltonian - This is given by Equation \ref{9-9}.
    
- Step 2: Define the trial wavefunction as a function of at least one parameter - This is given by Equation \ref{7-13}.
    
- Step 3: Evaluate variational energy (\(E_{trial}\) integral (Equation \ref{7.1.8}) - This procedure was already above in Equation \ref{7.1.9}.
    
- Step 4: Minimize the variational energy as a function of the parameter(s) - Following the standard approach to find  extrema in calculus , evaluate the derivative of \(E_{trial}\) with respect to \(\zeta\) and set to zero: \[\dfrac{dE_{trial}}{d\zeta} = \dfrac {\mu e^4}{4 \epsilon ^2_0 h} \left ( 2 \zeta - \dfrac {27}{8} \right ) =0 \nonumber \] then find solve for the roots of this polynomial \[2 \zeta - \dfrac {27}{8}=0 \nonumber \] or \[\zeta = \dfrac {27}{16} \approx 1.6875 \nonumber \]
    
- Step 5-6: The question does not ask for the optimized wavefunction (Step 5) or to compare the result with the true value to evaluate the quality of the approximation (Step 6). We can skip these steps.

From Exercise 7.1.1
, the \(\zeta = 1.6875\) and the approximate energy we calculate using this approximation method, Eapprox = -77.483 eV. Table 7.1.1
 show that a substantial improvement in the accuracy of the computed binding energy is obtained by using shielding to account for the electron-electron interaction. Including the effect of electron shielding in the wavefunction reduces the error in the binding energy to about 2%. This idea is very simple, elegant, and significant.

    Table 7.1.1
: Comparison of the results of three approximation methods to experiment.
     | 
        

             | 
            Method
            
             | 
            He binding energy (eV)
            
        
    
    
        

             | "Ignorance is Bliss" Approximation (neglect repulsion between electrons)
             | -108.8
        
        

             | Variational method with variable effective charge
             | -77.483
        
        

             | Experimental
             | -79.0
        
    

The improvement we have seen in the total energy calculations using a variable parameter \(\zeta\) indicates that an important contribution of electron-electron interaction or repulsion to the total binding energy arises from the fact that each electron shields the nuclear charge from the other electron. It is reasonable to assume the electrons are independent; i.e., that they move independently, but the shielding must be taken into account in order to fine-tune the wavefunctions. The inclusion of optimizable parameters in the wavefunction allows us to develop a clear physical image of the consequences of our variation calculation. Calculating energies correctly is important, and it is also important to be able to visualize electron densities for multi-electron systems. In the next two sections, we take a temporary break from our consideration of approximation methods in order to examine multi-electron wavefunctions more closely.


## 7.2: Linear Variational Method and the Secular Determinant
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/07%3A_Approximation_Methods/7.02%3A_Linear_Variational_Method_and_the_Secular_Determinant

- Understand how the variational method can be expanded to include trial wavefunctions that are a linear combination of functions with coefficients that are the parameters to be varied.
    
- To be able to construct secular equations to solve the minimization procedure intrinsic to the variational method approach.
    
- To map the secular equations into the secular determinant
    
- To understand how the Linear Combination of Atomic Orbital (LCAO) approximation is a specific application of the linear variational method.

A special type of variation widely used in the study of molecules is the so-called linear variation function, where the trial wavefunction is a linear combination of \(N\) linearly independent functions (often atomic orbitals) that not the eigenvalues of the Hamiltonian (since they are not known). For example

\[| \psi_{trial} \rangle = \sum_{j=1}^N a_j |\phi_j \rangle \label{Ex1} \]

and

\[ \langle \psi_{trial} | = \sum_{j=1}^N a_j^* \langle \phi_j | \label{Ex2} \]

In these cases, one says that a 'linear variational' calculation is being performed. 

 

The set of functions {\(\phi_j\)} are called the 'linear variational' basis functions and are nothing more than members of a set of functions that are convenient to deal with. However, they are typically not arbitrary and are usually selected to address specific properties of the system:

    
- to obey all of the boundary conditions that the exact state \(| \psi _{trial} \rangle\) obeys,
    
- to be functions of the the same coordinates as \(| \psi _{trial} \rangle\),
    
- to be of the same symmetry as \(| \psi _{trial} \rangle\), and
    
- to be convenient to evaluate  Hamiltonian  terms elem ents \(\langle \phi_i|H|\phi_j \rangle\).

Beyond these conditions, nothing other than effort can limit the selection and number of such basis functions in the expansions in Equations \(\ref{Ex1}\) and \(\ref{Ex2}\).

As discussed in Section 7.1, the variational energy for a generalized trial wavefunction is

\[ E_{trial} = \dfrac{ \langle \psi _{trial}| \hat {H} | \psi _{trial} \rangle}{\langle \psi _{trial} | \psi _{trial} \rangle} \label{7.1.8} \]

Substituting Equations \ref{Ex1} and \ref{Ex2} into Equation \ref{7.1.8} involves addressing the numerator and denominator individually. For the numerator, the integral can be expanded thusly:

\[\begin{align} \langle\psi_{trial} |H| \psi_{trial} \rangle &= \sum_{i}^{N} \sum_{j} ^{N}a_i^{*} a_j \langle \phi_i|H|\phi_j \rangle. \\[4pt] &= \sum_{i,\,j} ^{N,\,N}a_i^{*} a_j \langle \phi_i|H|\phi_j \rangle. \label{MatrixElement}\end{align} \]

We can rewrite the following integral in Equation \ref{MatrixElement} as a function of the basis elements (not the trial wavefunction) as

\[ H_{ij} = \langle \phi_i|H|\phi_j \rangle \nonumber \]

So the numerator of the right side of Equation \ref{7.1.8} becomes

\[\langle\psi_{trial} |H| \psi_{trial} \rangle = \sum_{i,\,j} ^{N,\,N}a_i^{*} a_j H_{ij} \label{numerator} \]

Similarly, the denominator of the right side of Equation \ref{7.1.8} can be expanded

\[\langle \psi_{trial}|\psi_{trial} \rangle = \sum_{i,\,j} ^{N,\,N}a_i^{*} a_j \langle \phi_i | \phi_j \rangle \label{overlap} \]

We often simplify the integrals on the right side of Equation \ref{overlap} as

\[ S_{ij} = \langle \phi_i|\phi_j \rangle \nonumber \]

where \(S_{ij}\) are overlap integrals between the different {\(\phi_j\)} basis functions. Equation \ref{overlap} is thus expressed as

\[\langle \psi_{trial}|\psi_{trial} \rangle = \sum_{i,\,j} ^{N,\,N}a_i^{*} a_j S_{ij} \label{denominator} \]

 

There is no explicit rule that the {\(\phi_j\)} functions have to be orthogonal or normalized functions, although they often are selected that way for convenience. Therefore, a priori, \(S_{ij}\) does not have to be \(\delta_{ij}\).

Substituting Equations \ref{numerator} and \ref{denominator} into the variational energy formula (Equation \ref{7.1.8}) results in

\[ E_{trial} = \dfrac{ \displaystyle \sum_{i,\,j} ^{N,\,N}a_i^{*} a_j H_{ij} }{ \displaystyle \sum_{i,\,j} ^{N,\,N}a_i^{*} a_j S_{ij} } \label{Var} \]

For such a trial wavefunction as Equation \ref{Ex1}, the variational energy depends quadratically on the 'linear variational' \(a_j\) coefficients. These coefficients can be varied just like the parameters in the trial functions of Section 7.1 to find the optimized trial wavefunction (\(| \psi_{trial} \rangle\)) that approximates the true wavefunction (\(| \psi \rangle\)) that we cannot analytically solve for.

## Minimizing the Variational Energy

The expression for variational energy (Equation \ref{Var}) can be rearranged

\[E_{trial} \sum_{i,\,j} ^{N,\,N} a_i^*a_j S_{ij} = \sum_{i,\,j} ^{N,\,N} a_i^* a_j H_{ij} \label{7.2.9} \]

The optimum coefficients are found by searching for minima in the variational energy landscape spanned by varying the \(\{a_i\}\) coefficients (Figure 7.2.1 ).

Figure 7.2.1 : Linear Variational Principle in action. Two (or more) wavefunctions are mixed by linear combination. The coefficients \(a_1\), \(a_2\) determine the weight each of them is given. The optimum coefficients are found by searching for minima in the potential landscape spanned by \(a_1\) and \(a_2\). (CC BY-SA-NC; Rudolf Winter; Aberystwyth University).

We want to minimize the energy with respect to the linear coefficients \(\{a_i\}\), which requires that

\[\dfrac{\partial E_{trial}}{\partial a_i}= 0 \nonumber \]

for all \(i\).

Differentiating both sides of Equation \(\ref{7.2.9}\) for the \(k^{th}\) coefficient gives,

\[ \dfrac{\partial E_{trial}}{\partial a_k} \sum_{i,\,j} ^{N,\,N} a_i^*a_j S_{ij}+ E_{trial} \sum_i \sum_j \left[ \dfrac{ \partial a_i^*}{\partial a_k} a_j + \dfrac {\partial a_j}{\partial a_k} a_i^* \right ]S_{ij} = \sum_{i,\,j} ^{N,\,N} \left [ \dfrac{\partial a_i^*}{\partial a_k} a_j + \dfrac{ \partial a_j}{\partial a_k}a_i^* \right] H_{ij} \label{7.2.10} \]

Since the coefficients are independent

\[\dfrac{\partial a_i^*}{ \partial a_k} = \delta_{ik} \nonumber \]

and

\[S_{ij} = S_{ji} \nonumber \]

and also since the Hamiltonian is a Hermitian Operator (see below)

\[H_{ij} =H_{ji} \nonumber \]

then Equation \(\ref{7.2.10}\) simplifies to

\[ \dfrac{\partial E_{trial}}{\partial a_k} \sum_i \sum_j a_i^*a_j S_{ij}+ 2E_{trial} \sum_i a_i S_{ik} = 2 \sum_i a_i H_{ik} \label{7.2.11} \]

At the minimum variational energy, when

\[\dfrac{\partial E_{trial}}{\partial a_k} = 0 \nonumber \]

then Equation \(\ref{7.2.11}\) gives

\[ {\sum _i^N a_i (H_{ik}–E_{trial} S_{ik}) = 0} \label{7.2.12} \]

for all \(k\). The equations in \(\ref{7.2.12}\) are called the Secular Equations.

 

Hermitian operators are operators that satisfy the general formula

\[ \langle \phi_i | \hat{A} | \phi_j \rangle = \langle \phi_j | \hat{A} | \phi_i \rangle \label{Herm1} \]

If that condition is met, then \(\hat{A}\) is a Hermitian operator. For any operator that generates a real eigenvalue (e.g., observables), then that operator is Hermitian. The Hamiltonian \(\hat{H}\) meets the condition of a Hermitian operator. Equation \ref{Herm1} can be rewriten as

\[A_{ij} =A_{ji}^* \nonumber \]

where

\[A_{ij} = \langle \phi_i | \hat{A} | \phi_j \rangle \nonumber \]

and

\[A_{ji} = \langle \phi_j | \hat{A} | \phi_i \rangle \nonumber \]

Therefore, when applied to the Hamiltonian operator

\[H_{ij}^* =H_{ji}. \nonumber \]

If the functions \(\{|\phi_j\rangle \}\) are orthonormal, then the overlap matrix \(S\) reduces to the unit matrix (one on the diagonal and zero every where else) and the Secular Equations in Equation \ref{7.2.12} reduces to the more familiar Eigenvalue form:

\[ \sum\limits_i^N H_{ij}a_j = E_{trial} a_i .\label{seceq2} \]

Hence, the secular equation, in either form, have as many eigenvalues \(E_i\) and eigenvectors {\(C_{ij}\)} as the dimension of the \(H_{ij}\) matrix as the functions in \(| \psi_{trail} \rangle\) (Example \ref{Ex1}). It can also be shown that between successive pairs of the eigenvalues obtained by solving the secular problem at least one exact eigenvalue must occur (i.e.,\( E_{i+1} > E_{exact} > E_i\), for all i). This observation is referred to as 'the bracketing theorem'.

Figure 7.2.2 : Simplified algorithmic flowchart of the linear Variational Method approximation. Compared to the similar algorithmic flowchart for the "normal" Variational Method approximation.

Variational methods, in particular the linear variational method, are the most widely used approximation techniques in quantum chemistry. To implement such a method one needs to know the Hamiltonian \(H\) whose energy levels are sought and one needs to construct a trial wavefunction in which some 'flexibility' exists (e.g., as in the linear variational method where the \(a_j\) coefficients can be varied). This tool will be used to develop several of the most commonly used and powerful molecular orbital methods in chemistry.

## The Secular Determinant

From the secular equations with an orthonormal functions (Equation \ref{seceq2}), we have \(k\) simultaneous secular equations in \(k\) unknowns. These equations can also be written in matrix notation, and for a non-trivial solution (i.e. \(c_i \neq 0\) for all \(i\)), the determinant of the secular matrix must be equal to zero.

\[ { | H_{ik}–ES_{ik}| = 0} \label{7.2.13} \]

 

    
- The determinant is a  real  number, it is  not  a matrix.
    
- The determinant can be a negative number.
    
- It is  not  associated with absolute value at all except that they both use vertical lines.
    
- The determinant  only  exists for square matrices (\(2 \times 2\), \(3 \times 3\), ..., \(n \times n\)). The determinant of a \(1 \times 1\) matrix is that single value in the determinant.
    
- The inverse of a matrix will exist only if the determinant is not zero.

 

The determinant can be evaluated using an expansion method involving minors and cofactors. Before we can use them, we need to define them. It is the product of the elements on the main diagonal minus the product of the elements off the main diagonal. In the case of a \(2 \times 2\) matrix, the specific formula for the determinant is

\[{\displaystyle {\begin{aligned}|A|={\begin{vmatrix}a&b\\c&d\end{vmatrix}}=ad-bc.\end{aligned}}} \nonumber \]

Similarly, suppose we have a \(3 \times 3\) matrix \(A\), and we want the specific formula for its determinant \(|A|\):

\[{\displaystyle {\begin{aligned}|A|={\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}}&=a\,{\begin{vmatrix}e&f\\h&i\end{vmatrix}}-b\,{\begin{vmatrix}d&f\\g&i\end{vmatrix}}+c\,{\begin{vmatrix}d&e\\g&h\end{vmatrix}}\\&=aei+bfg+cdh-ceg-bdi-afh.\end{aligned}}} \nonumber \]

To solve Equation \ref{7.2.13}, the determinate should be expanded and then set to zero. That generates a polynomial (called a characteristic equation) that can be directly solved with linear algebra methods or numerically.

 

If \(|\psi_{trial} \rangle\) is a linear combination of two functions. In math terms,

\[|\psi_{trial} \rangle= \sum_{n=1}^{N=2} a_n |f_n\rangle = a_1 |\phi_1 \rangle + a_2 | \phi_2 \rangle \nonumber \]

then the secular determinant (Equation \(\ref{7.2.13}\)), in matrix formulation would look like this

\[\begin{vmatrix} H_{11}-E_{trial}S_{11}&H_{12}-E_{trial}S_{12} \\ H_{12}-E_{trial}S_{12}&H_{22}-E_{trial}S_{22}\end{vmatrix}=0 \nonumber \]

###### Solution

Solving the secular equations is done by finding \(E_{trial}\) and putting the value into the expansion of the secular determinant

\[a_1^2 H_{11} + 2a_1 a_2 H_{12}+ a_2^2 H_{22}=0 \nonumber \]

and

\[a_1(H_{12} - E_{trial}S_{12}) + a_2(H_{22} - E_{trial}S_{22}) = 0 \nonumber \]

Equation \(\ref{7.2.13}\) can be solved to obtain the energies \(E\). When arranged in order of increasing energy, these provide approximations to the energies of the first \(k\) states (each having an energy higher than the true energy of the state by virtue of the variation theorem). To find the energies of a larger number of states we simply use a greater number of basis functions \(\{\phi_i\}\) in the trial wavefunction (Example \ref{Ex1}). To obtain the approximate wavefunction for a particular state, we substitute the appropriate energy into the secular equations and solve for the coefficients \(a_i\).

Using this method it is possible to find all the coefficients \(a_1 \ldots a_k\) in terms of one coefficient; normalizing the wavefunction provides the absolute values for the coefficients.

 

Trial wavefunctions that consist of linear combinations of simple functions

\[ | \psi(r) \rangle = \sum_i a_i | \phi_i(r) \rangle \nonumber \]

form the basis of the Linear Combination of Atomic Orbitals (LCAO) method introduced by Lennard and Jones and others to compute the energies and wavefunctions of atoms and molecules. The functions \(\{| \phi_i \rangle \}\) are selected so that matrix elements can be evaluated analytically. Two basis sets of atomic orbitals functions can be used: Slater type and Gaussian type:

Slater orbitals using Hydrogen-like wavefunctions

\[ | \phi_i \rangle = Y_{l}^{m}(\theta,\phi) e ^{-\alpha r} \nonumber \]

and Gaussian orbitals of the form

\[ | \phi_i \rangle = Y_{l}^{m}(\theta,\phi) e ^{-\alpha r^2} \nonumber \]

are the most widely used forms, where \(Y_l^m(\theta,\phi)\) are the spherical harmonics that represent the angular part of the atomic orbitals. Gaussian orbitals form the basis of many quantum chemistry computer codes.

Because Slater orbitals give exact results for Hydrogen, we will use Gaussian orbitals to test the LCAO method on Hydrogen, following S.F. Boys, Proc. Roy. Soc. A 200, 542 (1950) and W.R. Ditchfield, W.J. Hehre and J.A. Pople, J. Chem. Phys. Rev. 52, 5001 (1970) with the basis set. Because products of Gaussians are also Gaussian, the required matrix elements are easily computed. The linear variational method is used extensively in molecular orbitals of molecules and further examples will be postponed until that discussion in Chapters 9.


## 7.3: Trial Functions Can Be Linear Combinations of Functions That Also Contain Variational Parameters
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/07%3A_Approximation_Methods/7.03%3A_Trial_Functions_Can_Be_Linear_Combinations_of_Functions_That_Also_Contain_Variational_Parameters

- Demonstrate that variational problems can include changing parameters within the elements (normal variational method) and changing coefficients of a basis set (linear variational method)

An alternative approach to the general problem of introducing variational parameters into wavefunctions is the construction of a wavefunction as a linear combination of other functions each with one or multiple parameters that can be varied

For hydrogen, the radial function decays, or decreases in amplitude, exponentially as the distance from the nucleus increases. For helium and other multi-electron atoms, the radial dependence of the total probability density does not fall off as a simple exponential with increasing distance from the nucleus as it does for hydrogen. More complex single-electron functions therefore are needed in order to model the effects of electron-electron interactions on the total radial distribution function. One way to obtain more appropriate single-electron functions is to use a sum of exponential functions in place of the hydrogenic spin-orbitals.

An example of such a wavefunction created from a sum or linear combination of exponential functions is written as

\[ \varphi _{1s} (r_1) = \sum _j c_j e^{-\zeta _j r_j / a_o} \label{9-37}   \]

The linear combination permits weighing of the different exponentials through the adjustable coefficients (\(c_j\)) for each term in the sum. Each exponential term has a different rate of decay through the zeta-parameter \(\zeta _j\). The exponential functions in Equation \(\ref{9-37}\) are called basis functions. Basis functions are the functions used in linear combinations to produce the single-electron orbitals that in turn combine to create the product multi-electron wavefunctions. Originally the most popular basis functions used were the STO’s, but today STO’s are not used in most quantum chemistry calculations. However, they are often the functions to which more computationally efficient basis functions are fitted.

Physically, the \(\zeta _j\) parameters account for the effective nuclear charge (often denoted with \(Z_{eff}\)). The use of several zeta values in the linear combination essentially allows the effective nuclear charge to vary with the distance of an electron from the nucleus. This variation makes sense physically. When an electron is close to the nucleus, the effective nuclear charge should be close to the actual nuclear charge. When the electron is far from the nucleus, the effective nuclear charge should be much smaller. See Slater's rules for a rule-of-thumb approach to evaluate \(Z_{eff}\) values.

A term in Equation \(\ref{9-37}\) with a small \(\zeta\) will decay slowly with distance from the nucleus. A term with a large \(\zeta\) will decay rapidly with distance and not contribute at large distances. The need for such a linear combination of exponentials is a consequence of the electron-electron repulsion and its effect of screening the nucleus for each electron due to the presence of the other electrons.

 

Make plots of \(\varphi\) in Equation \(\ref{9-37}\) using three equally weighted terms with \(\zeta\) = 1.0, 2.0, and 5.0. Also plot each term separately.

Computational procedures in which an exponential parameter like \(\zeta\) is varied are more precisely called the Nonlinear Variational Method because the variational parameter is part of the wavefunction and the change in the function and energy caused by a change in the parameter is not linear. The optimum values for the zeta parameters in any particular calculation are determined by doing a variational calculation for each orbital to minimize the ground-state energy. When this calculation involves a nonlinear variational calculation for the zetas, it requires a large amount of computer time. The use of the variational method to find values for the coefficients, \(\{c_j\}\), in the linear combination given by Equation \(\ref{9-37}\) above is called the Linear Variational Method because the single-electron function whose energy is to be minimized (in this case \(\varphi _{1s}\)) depends linearly on the coefficients. Although the idea is the same, it usually is much easier to implement the linear variational method in practice.

Nonlinear variational calculations are extremely costly in terms of computer time because each time a zeta parameter is changed, all of the integrals need to be recalculated. In the linear variation, where only the coefficients in a linear combination are varied, the basis functions and the integrals do not change. Consequently, an optimum set of zeta parameters were chosen from variational calculations on many small multi-electron systems, and these values, which are given in Table 7.3.1
, generally can be used in the STOs for other and larger systems.

    Table 7.3.1
: Orbital Exponents for Slater Orbitals
     | 
        

             | Atom
             | \(\zeta _{1s}\)
             | \(\zeta _{2s,2p}\)
        
    
    
        

             | H
             | 1.24
             | -
        
        

             | He
             | 1.69
             | -
        
        

             | Li
             | 2.69
             | 0.80
        
        

             | Be
             | 3.68
             | 1.15
        
        

             | B
             | 4.68
             | 1.50
        
        

             | C
             | 5.67
             | 1.72
        
        

             | N
             | 6.67
             | 1.95
        
        

             | O
             | 7.66
             | 2.25
        
        

             | F
             | 8.56
             | 2.55
        
        

             | Ne
             | 9.64
             | 2.88
        
    

 

Compare the value \(\zeta _{1s}\) = 1.24 in Table 7.3.1
 for hydrogen with the value you obtained in Exercise 7.3.1
. and comment on possible reasons for any difference. Why are the zeta values larger for 1s than for 2s and 2p orbitals? Why do the \(\zeta _{1s}\) values increase by essentially one unit for each element from He to Ne while the increase for the \(\zeta _{2s, 2p}\) values is much smaller?

    Answer
    
    
ζ values represent the rate of decay in the radial function of an orbital. ζ values are larger for 1s than 2s and 2p orbitals because 1s orbitals have a smaller radial function. As a result, 1s orbitals decrease faster in radial function as you move further from the nucleus, and have a larger ζ value to represent this faster decay. The ζ values for 1s increase essentially by one unit for each element from He to Ne because the 1s orbital is closest to the nucleus, and experiences the greatest effects from change in electronegativity as nuclear density increases from He to Ne. This increase in electronegativity causes the radial function to decay more and more rapidly as atomic number/nucleus density increase. The 2s and 2p orbitals don't experience as great a change in radial function decay rate because they are shielded by the 1s orbital.
    

The discussion above gives us some new ideas about how to write flexible, useful single-electron wavefunctions that can be used to construct multi-electron wavefunctions for variational calculations. Single-electron functions built from the basis function approach are flexible because they have several adjustable parameters, and useful because the adjustable parameters still have clear physical interpretations. Such functions will be needed in the Hartree-Fock method discussed elsewhere.


## 7.4: Perturbation Theory Expresses the Solutions in Terms of Solved Problems
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/07%3A_Approximation_Methods/7.04%3A_Perturbation_Theory_Expresses_the_Solutions_in_Terms_of_Solved_Problems

- Use perturbation theory to approximate the energies of systems as a series of perturbation of a solved system.
    
- Use perturbation theory to approximate the wavefunctions of systems as a series of perturbation of a solved system.

It is easier to compute the changes in the energy levels and wavefunctions with a scheme of successive corrections to the zero-field values. This method, termed perturbation theory, is the single most important method of solving problems in quantum mechanics and is widely used in atomic physics, condensed matter and particle physics. Perturbation theory is another approach to finding approximate solutions to a problem, by starting from the exact solution of a related, simpler problem. A critical feature of the technique is a middle step that breaks the problem into "solvable" and "perturbation" parts. Perturbation theory is applicable if the problem at hand cannot be solved exactly, but can be formulated by adding a "small" term to the mathematical description of the exactly solvable problem.

Figure 7.4.1
: Perturbed Energy Spectrum. (CC BY-SA 2.0, Frontier via Wikipedia)

We begin with a Hamiltonian \(\hat{H}^0\) having known eigenstates and eigenenergies:

\[ \hat{H}^o | n^o \rangle = E_n^o | n^o \rangle \label{7.4.1}   \]

The task is to find how these eigenstates and eigenenergies change if a small term \(H^1\) (an external field, for example) is added to the Hamiltonian, so:

\[ ( \hat{H}^0 + \hat{H}^1 ) | n \rangle = E_n | n \rangle \label{7.4.2}   \]

That is to say, on switching on \(\hat{H}^1\) changes the wavefunctions:

\[ \underbrace{ | n^o \rangle }_{\text{unperturbed}} \Rightarrow \underbrace{|n \rangle }_{\text{Perturbed}}\label{7.4.3}   \]

and energies (Figure 7.4.1
):

\[ \underbrace{ E_n^o }_{\text{unperturbed}} \Rightarrow \underbrace{E_n }_{\text{Perturbed}} \label{7.4.4}   \]

The basic assumption in perturbation theory is that \(H^1\) is sufficiently small that the leading corrections are the same order of magnitude as \(H^1\) itself, and the true energies can be better and better approximated by a successive series of corrections, each of order \(H^1/H^o\) compared with the previous one.

The strategy is to expand the true wavefunction and corresponding eigenenergy as series in \(\hat{H}^1/\hat{H}^o\). These series are then fed into Equation \(\ref{7.4.2}\), and terms of the same order of magnitude in \(\hat{H}^1/\hat{H}^o\) on the two sides are set equal. The equations thus generated are solved one by one to give progressively more accurate results.

To make it easier to identify terms of the same order in \(\hat{H}^1/\hat{H}^o\) on the two sides of the equation, it is convenient to introduce a dimensionless parameter \(\lambda\) which always goes with \(\hat{H}^1\), and then expand both eigenstates and eigenenergies as power series in \(\lambda\),

\[ \begin{align} | n \rangle &= \sum _ i^m \lambda ^i| n^i \rangle \label{7.4.5} \\[4pt] E_n &= \sum_{i=0}^m \lambda ^i E_n^i \label{7.4.6} \end{align}   \]

where \(m\) is how many terms in the expansion we are considering. The ket \(|n^i \rangle\) is multiplied by \(\lambda^i\) and is therefore of order \((H^1/H^o)^i\).

\(\lambda\) is purely a bookkeeping device: we will set it equal to 1 when we are through! It’s just there to keep track of the orders of magnitudes of the various terms.

For example, in first order perturbation theory, Equations \(\ref{7.4.5}\) are truncated at \(m=1\) (and setting \(\lambda=1\)):

\[ \begin{align} | n \rangle &\approx | n^o \rangle + | n^1 \rangle \label{7.4.7} \\[4pt] E_n &\approx E_n^o + E_n^1 \label{7.4.8} \end{align}   \]

However, let's consider the general case for now. Adding the full expansions for the eigenstate (Equation \(\ref{7.4.5}\)) and energies (Equation \(\ref{7.4.6}\)) into the Schrödinger equation for the perturbation Equation \(\ref{7.4.2}\) in

\[ ( \hat{H}^o + \lambda \hat{H}^1) | n \rangle = E_n| n \rangle \label{7.4.9}   \]

we have

\[ (\hat{H}^o + \lambda \hat{H}^1) \left( \sum _ {i=0}^m \lambda ^i| n^i \rangle \right) = \left( \sum_{i=0}^m \lambda^i E_n^i \right) \left( \sum _ {i=0}^m \lambda ^i| n^i \rangle \right) \label{7.4.10}   \]

We’re now ready to match the two sides term by term in powers of \(\lambda\). Note that the zeroth-order term, of course, just gives back the unperturbed Schrödinger Equation (Equation \(\ref{7.4.1}\)).

Let's look at Equation \(\ref{7.4.10}\) with the first few terms of the expansion:

\[ \begin{align} (\hat{H}^o + \lambda \hat{H}^1) \left( | n ^o \rangle + \lambda | n^1 \rangle \right) &= \left( E _n^0 + \lambda E_n^1 \right) \left( | n ^o \rangle + \lambda | n^1 \rangle \right) \label{7.4.11} \\[4pt] \hat{H}^o | n ^o \rangle + \lambda \hat{H}^1 | n ^o \rangle + \lambda H^o | n^1 \rangle + \lambda^2 \hat{H}^1| n^1 \rangle &= E _n^0 | n ^o \rangle + \lambda E_n^1 | n ^o \rangle + \lambda E _n^0 | n ^1 \rangle + \lambda^2 E_n^1 | n^1 \rangle \label{7.4.11A} \end{align}   \]

Collecting terms in order of \(\lambda\) and coloring to indicate different orders

\[ \underset{\text{zero order}}{\hat{H}^o | n ^o \rangle} + \color{red} \underset{\text{1st order}}{\lambda ( \hat{H}^1 | n ^o \rangle + \hat{H}^o | n^1 \rangle )} + \color{blue} \underset{\text{2nd order}} {\lambda^2 \hat{H}^1| n^1 \rangle} =\color{black}\underset{\text{zero order}}{E _n^0 | n ^o \rangle} + \color{red} \underset{\text{1st order}}{ \lambda (E_n^1 | n ^o \rangle + E _n^0 | n ^1 \rangle )} +\color{blue}\underset{\text{2nd order}}{\lambda^2 E_n^1 | n^1 \rangle} \label{7.4.12}   \]

If we expanded Equation \(\ref{7.4.10}\) further we could express the energies and wavefunctions in higher order components.

## Zero-Order Terms (\(\lambda=0\))

Collecting the zero order terms in the expansion (black terms in Equation \(\ref{7.4.12}\)) results in just the Schrödinger Equation for the unperturbed system

\[ \hat{H}^o | n^o \rangle = E_n^o | n^o \rangle \label{Zero}   \]

## First-Order Expression of Energy (\(\lambda=1\))

The summations in Equations \(\ref{7.4.5}\), \(\ref{7.4.6}\), and \(\ref{7.4.10}\) can be truncated at any order of \(\lambda\). For example, the first order perturbation theory has the truncation at \(\lambda=1\). Matching the terms that linear in \(\lambda\) (red terms in Equation \(\ref{7.4.12}\)) and setting \(\lambda=1\) on both sides of Equation \(\ref{7.4.12}\):

\[ \hat{H}^o | n^1 \rangle + \hat{H}^1 | n^o \rangle = E_n^o | n^1 \rangle + E_n^1 | n^o \rangle \label{7.4.13}   \]

Equation \(\ref{7.4.13}\) is the key to finding the first-order change in energy \(E_n^1\). Taking the inner product of both sides with \(\langle n^o | \):

\[ \langle n^o | \hat{H}^o | n^1 \rangle + \langle n^o | \hat{H}^1 | n^o \rangle = \langle n^o | E_n^o| n^1 \rangle + \langle n^o | E_n^1 | n^o \rangle \label{7.4.14}   \]

since operating the zero-order Hamiltonian on the bra wavefunction (this is just the Schrödinger equation; Equation \(\ref{Zero}\)) is

\[ \langle n^o | \hat{H}^o = \langle n^o | E_n^o \label{7.4.15}   \]

and via the orthonormality of the unperturbed \(| n^o \rangle\) wavefunctions both

\[ \langle n^o | n^o \rangle = 1 \label{7.4.16}   \]

and Equation \(\ref{7.4.8}\) can be simplified

\[ \bcancel{E_n^o \langle n^o | n^1 \rangle} + \langle n^o | H^1 | n^o \rangle = \bcancel{ E_n^o \langle n^o | n^1 \rangle} + E_n^1 \cancelto{1}{\langle n^o | n^o} \rangle \label{7.4.14new}   \]

since the unperturbed set of eigenstates are orthogonal (Equation \ref{7.4.16}) and we can cancel the other term on each side of the equation, we find that

\[ E_n^1 = \langle n^o | \hat{H}^1 | n^o \rangle \label{7.4.17}   \]

The first-order change in the energy of a state resulting from adding a perturbing term \(\hat{H}^1\) to the Hamiltonian is just the expectation value of \(\hat{H}^1\) in the unperturbed wavefunctions.

That is, the first order energies (Equation \ref{7.4.13}) are given by

\[ \begin{align} E_n &\approx E_n^o + E_n^1 \\[4pt] &\approx \underbrace{ E_n^o﻿ + \langle n^o | H^1 | n^o \rangle}_{\text{First Order Perturbation}} \label{7.4.17.2} \end{align}   \]

 

Estimate the energy of the ground-state and first excited-state wavefunction within first-order perturbation theory of a system with the following potential energy

\[V(x)=\begin{cases}

V_o & 0\leq x\leq L \\

\infty & x< 0 \;\text{and} \; x> L \end{cases} \nonumber \]

###### Solution

The first step in any perturbation problem is to write the Hamiltonian in terms of a unperturbed component that the solutions (both eigenstates and energy) are known and a perturbation component (Equation \(\ref{7.4.2}\)). For this system, the unperturbed Hamilonian and solutions is the particle in an infiinitely high box and the perturbation is a shift of the potential within the box by \(V_o\).

\[ \hat{H}^1 = V_o \nonumber \]

Using Equation \(\ref{7.4.17}\) for the first-order term in the energy of the ground-state

\[ E_n^1 = \langle n^o | H^1 | n^o \rangle \nonumber \]

with the wavefunctions known from the particle in the box problem

\[ | n^o \rangle = \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac {n \pi}{L} x \right) \nonumber \]

At this stage we can do two problems independently (i.e., the ground-state with \(| 1 \rangle\) and the first excited-state \(| 2 \rangle\)). However, in this case, the first-order perturbation to any particle-in-the-box state can be easily derived.

\[ E_n^1 = \int_0^L \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac {n \pi}{L} x \right) V_o \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac {n \pi}{L} x \right) dx \nonumber \]

or better yet, instead of evaluating this integrals we can simplify the expression

\[ E_n^1 = \langle n^o | H^1 | n^o \rangle = \langle n^o | V_o | n^o \rangle = V_o \langle n^o | n^o \rangle = V_o \nonumber \]

so via Equation \(\ref{7.4.17.2}\), the energy of each perturbed eigenstate is

\[ \begin{align*} E_n &\approx E_n^o + E_n^1 \\[4pt] &\approx \dfrac{h^2}{8mL^2}n^2 + V_o \end{align*}  \nonumber \]

While this is the first order perturbation to the energy, it is also the exact value.

 

Estimate the energy of the ground-state wavefunction within first-order perturbation theory of a system with the following potential energy

\[V(x)=\begin{cases}

V_o & 0\leq x\leq L/2 \\

\infty & x< 0 \; and\; x> L \end{cases} \nonumber \]

###### Solution

As with Example 7.4.1
, we recognize that unperturbed component of the problem (Equation \(\ref{7.4.2}\)) is the particle in an infinitely high well. For this system, the unperturbed Hamiltonian and solution is the particle in an infinitely high box and the perturbation is a shift of the potential within half a box by \(V_o\). This is essentially a step function.

Using Equation \(\ref{7.4.17}\) for the first-order term in the energy of the any state

\[ \begin{align*} E_n^1 &= \langle n^o | H^1 | n^o \rangle \\[4pt] &= \int_0^{L/2} \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac {n \pi}{L} x \right) V_o \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac {n \pi}{L} x \right) dx + \int_{L/2}^L \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac {n \pi}{L} x \right) 0 \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac {n \pi}{L} x \right) dx \end{align*}  \nonumber \]

The second integral is zero and the first integral is simplified to

\[ E_n^1 = \dfrac{2}{L} \int_0^{L/2} V_o \sin^2 \left( \dfrac {n \pi}{L} x \right) dx \nonumber \]

this is evaluated to

\[ \begin{align*} E_n^1 &= \dfrac{2V_o}{L} \left[ \dfrac{-1}{2 \dfrac{\pi n}{a}} \cos \left( \dfrac {n \pi}{L} x \right) \sin \left( \dfrac {n \pi}{L} x \right) + \dfrac{x}{2} \right]_0^{L/2} \\[4pt] &= \dfrac{2V_o}{\cancel{L}} \dfrac{\cancel{L}}{4} = \dfrac{V_o}{2} \end{align*}  \nonumber \]

The energy of each perturbed eigenstate, via Equation \(\ref{7.4.17.2}\), is

\[ \begin{align*} E_n &\approx E_n^o + \dfrac{V_o}{2} \\[4pt] &\approx \dfrac{h^2}{8mL^2}n^2 + \dfrac{V_o}{2} \end{align*}  \nonumber \]

## First-Order Expression of Wavefunction (\(\lambda=1\))

The general expression for the first-order change in the wavefunction is found by taking the inner product of the first-order expansion (Equation \(\ref{7.4.13}\)) with the bra \( \langle m^o |\) with \(m \neq n\),

\[ \langle m^o | H^o | n^1 \rangle + \langle m^o |H^1 | n^o \rangle = \langle m^o | E_n^o | n^1 \rangle + \langle m^o |E_n^1 | n^o \rangle \label{7.4.18}   \]

Last term on right side of Equation \(\ref{7.4.18}\)

The last integral on the right hand side of Equation \(\ref{7.4.18}\) is zero, since \(m \neq n\) so

\[ \langle m^o |E_n^1 | n^o \rangle = E_n^1 \langle m^o | n^o \rangle \label{7.4.19}   \]

and

\[\langle m^o | n^0 \rangle = 0 \label{7.4.20}   \]

First term on right side of Equation \(\ref{7.4.18}\)

The first integral is more complicated and can be expanded back into the \(H^o\)

\[ E_m^o \langle m^o | n^1 \rangle = \langle m^o|E_m^o | n^1 \rangle = \langle m^o | H^o | n^1 \rangle \label{7.4.21}   \]

since

\[ \langle m^o | H^o = \langle m^o | E_m^o \label{7.4.22}   \]

so

\[ \langle m^o | n^1 \rangle = \dfrac{\langle m^o | H^1 | n^o \rangle}{ E_n^o - E_m^o} \label{7.4.23}   \]

and therefore the wavefunction corrected to first order is:

\[ \begin{align} | n \rangle &\approx | n^o \rangle + | n^1 \rangle \\[4pt] &\approx \underbrace{| n^o \rangle + \sum _{m \neq n} \dfrac{|m^o \rangle \langle m^o | H^1| n^o \rangle }{E_n^o - E_m^o}}_{\text{First Order Perturbation Theory}} \label{7.4.24} \end{align}   \]

Equation \(\ref{7.4.24}\) is essentially is an expansion of the unknown wavefunction correction as a linear combination of known unperturbed wavefunctions \(\ref{7.4.24.2}\):

\[ \begin{align} | n \rangle &\approx | n^o \rangle + | n^1 \rangle \\[4pt] &\approx | n^o \rangle + \sum _{m \neq n} c_{m,n} |m^o \rangle \label{7.4.24.2} \end{align}   \]

with the expansion coefficients determined by

\[ c_{m,n} = \dfrac{\langle m^o | H^1| n^o \rangle }{E_n^o - E_m^o} \label{7.4.24.3}   \]

This is justified since the set of original zero-order wavefunctions forms a complete basis set that can describe any function.

Figure 7.4.2
: The first order perturbation of the ground-state wavefunction for a perturbed (left potential) can be expressed as a linear combination of all excited-state wavefunctions of the unperturbed potential (Equation \(\ref{7.4.24.2}\)), shown as a harmonic oscillator in this example (right potential). Note that the ground-state harmonic oscillator wavefunction is not part of this expression and all wavefunctions need to be included in the expression, not just the first eight wavefunctions shown here. (CC BY 4.0; Delmar Larsen)

Calculating the first order perturbation to the wavefunctions is in general an infinite sum of off diagonal matrix elements of \(H^1\) (Figure 7.4.2
).

    
- However, the denominator argues that terms in this sum will be weighted by states that are of  comparable energy . That means in principle, these sum can be truncated easily based off of some criterion.
    
- Another point to consider is that many of these matrix elements will equal zero depending on the symmetry of the \(\{| n^o \rangle \}\) basis and \(H^1\) (e.g., some \(\langle m^o | H^1| n^o \rangle\) integrals in Equation \(\ref{7.4.24}\) could be zero due to the integrand having an odd symmetry; see Example 7.4.3
).

The denominators in Equation \(\ref{7.4.24}\) argues that terms in this sum will be preferentially dictated by states that are of comparable energy. That is, eigenstates that have energies significantly greater or lower than the unperturbed eigenstate will weakly contribute to the perturbed wavefunction.

 

Estimate the energy of the ground-state wavefunction associated with the Hamiltonian using perturbation theory

\[ \hat{H} = \dfrac{-\hbar}{2m} \dfrac{d^2}{dx^2} + \dfrac{1}{2} kx^2 + \epsilon x^3 \nonumber \]

###### Solution

The first step in a perturbation theory problem is to identify the reference system with the known eigenstates and energies. For this example, this is clearly the harmonic oscillator model.

Energy

The first steps in flowchart for applying perturbation theory (Figure 7.4.1
) is to separate the Hamiltonian of the difficult (or unsolvable) problem into a solvable one with a perturbation. For this case, we can rewrite the Hamiltonian as

\[ \hat{H}^{o} + \hat{H}^{1} \nonumber \]

where

    
- \(\hat{H}^{o}\) is the Hamitonian for the standard Harmonic Oscillator with  known  eigenstates and eigenenergies \[ \hat{H}^{(0)}= \dfrac{-\hbar}{2m} \dfrac{d^2}{dx^2} + \dfrac{1}{2} kx^2 \nonumber \]
    
- \(\hat{H}^{1}\) is the pertubtiation \[\hat{H}^{1} = \epsilon x^3 \nonumber \]

The first order perturbation is given by Equation \(\ref{7.4.17}\), which for this problem is

\[E_n^1 = \langle n^o | \epsilon x^3 | n^o \rangle \nonumber \]

Notice that the integrand has an odd symmetry (i.e., \(f(x)=-f(-x)\)) with the perturbation Hamiltonian being odd and the ground state harmonic oscillator wavefunctions being even. So

\[E_n^1=0 \nonumber \]

This means to first order pertubation theory, this cubic terms does not alter the ground state energy (via Equation \(\ref{7.4.17.2})\). However, this is not the case if second-order perturbation theory were used, which is more accurate (not shown).

Wavefunction

Calculating the first order perturbation to the wavefunctions (Equation \(\ref{7.4.24}\)) is more difficult than energy since multiple integrals must be evaluated (an infinite number if symmetry arguments are not applicable). The harmonic oscillator wavefunctions are often written in terms of \(Q\), the unscaled displacement coordinate:

\[ | \Psi _v (x) \rangle = N_v'' H_v (\sqrt{\alpha} Q) e^{-\alpha Q^2/ 2} \nonumber \]

with \(\alpha\)

\[ \alpha =1/\sqrt{\beta} = \sqrt{\dfrac{k \mu}{\hbar ^2}} \nonumber \]

and

\[ N_v'' = \sqrt {\dfrac {1}{2^v v!}} \left(\dfrac{\alpha}{\pi}\right)^{1/4} \nonumber \]

Let's consider only the first six wavefunctions that use these Hermite polynomials \(H_v (x)\):

    
- \(H_0 = 1\)
    
- \(H_1 = 2x\)
    
- \(H_2 = -2 + 4x^2\)
    
- \(H_3 = -12x + 8x^3\)
    
- \(H_4 = 12 - 48x^2 +16x^4\)
    
- \(H_5 = 120x - 160x^3 + 32x^5\)

The first order perturbation to the ground-state wavefunction (Equation \(\ref{7.4.24}\))

\[ | 0^1 \rangle = \sum _{m \neq 0}^5 \dfrac{|m^o \rangle \langle m^o | H^1| 0^o \rangle }{E_0^o - E_m^o} \label{energy1}   \]

given these truncated wavefunctions (we should technically use the infinite sum) and that we are considering only the ground state with \(n=0\):

\[| 0^1 \rangle = \dfrac{ \langle 1^o | H^1| 0^o \rangle }{E_0^o - E_1^o} |1^o \rangle + \dfrac{ \langle 2^o | H^1| 0^o \rangle }{E_0^o - E_2^o} |2^o \rangle + \dfrac{ \langle 3^o | H^1| 0^o \rangle }{E_0^o - E_3^o} |3^o \rangle + \dfrac{ \langle 4^o | H^1| 0^o \rangle }{E_0^o - E_4^o} |4^o \rangle + \dfrac{ \langle 5^o | H^1| 0^o \rangle }{E_0^o - E_5^o} |5^o \rangle \nonumber \]

We can use symmetry of the perturbation and unperturbed wavefunctions to solve the integrals above. We know that the unperturbed harmonic oscillator wavefunctions \(\{|n^{0}\} \rangle\) alternate between even (when \(v\) is even) and odd (when \(v\) is odd) as shown previously. Since the perturbation is an odd function, only when \(m= 2k+1\) with \(k=1,2,3\) would these integrals be non-zero (i.e., for \(m=1,3,5, ...\)).

So of the original five unperturbed wavefunctions, only \(|m=1\rangle\), \(|m=3\rangle\), and \(|m=5 \rangle\) mix to make the first-order perturbed ground-state wavefunction so

\[| 0^1 \rangle = \dfrac{ \langle 1^o | H^1| 0^o \rangle }{E_0^o - E_1^o} |1^o \rangle + \dfrac{ \langle 3^o | H^1| 0^o \rangle }{E_0^o - E_3^o} |3^o \rangle + \dfrac{ \langle 5^o | H^1| 0^o \rangle }{E_0^o - E_5^o} |5^o \rangle \nonumber \]

At this stage, the integrals have to be manually calculated using the defined wavefuctions above, which is left as an exercise. Notice that each unperturbed wavefunction that can "mix" to generate the perturbed wavefunction will have a reciprocally decreasing contribution (w.r.t. energy) due to the growing denominator in Equation \ref{energy1}.

 

Use perturbation theory to estimate the energy of the ground-state wavefunction associated with this Hamiltonian

\[ \hat{H} = \dfrac{-\hbar}{2m} \dfrac{d^2}{dx^2} + \dfrac{1}{2} kx^2 + \gamma x^4 \nonumber. \nonumber \]

    Answer
    
    
The model that we are using is the harmonic oscillator model which has a Hamiltonian

    
\[H^{0}=-\frac{\hbar}{2 m} \frac{d^2}{dx^2}+\dfrac{1}{2} k x^2 \nonumber \]

    
Making the perturbed Hamiltonian

    
\[H^{1}=\gamma x^{4} \nonumber \]

    
To find the perturbed energy we approximate it using Equation \ref{7.4.17.2}

    
\[E^{1}= \langle n^{0}\left|H^{1}\right| n^{0} \rangle \nonumber \]

    
where is the wavefunction of the ground state harmonic oscillator

    
\[n^{0}=\left(\frac{a}{\pi}\right)^{\left(\frac{1}{4}\right)} e^{-\frac{ax^2}{2}} \nonumber \]

    
When we substitute in the Hamiltonian and the wavefunction we get

    
\[E^{1}=\left\langle\left(\frac{a}{\pi}\right)^{\left(\frac{1}{4}\right)} e^{-\frac{ax^2}{2}}\right|\gamma x^{4}\left|\left(\frac{a}{\pi}\right)^{\left(\frac{1}{4}\right)} e^{-\frac{ax^2}{2}} \right \rangle \nonumber \]

    
Changing this into integral form, and combining the wavefunctions,

    
\[\begin{align*} E^{1} &=\int_{-\infty}^{\infty}\left(\frac{a}{\pi}\right)^{\left(\frac{1}{2}\right)} e^{\frac{-ax^2}{2}} \gamma x^{4} dx \\[4pt] &=\gamma\left(\frac{a}{\pi}\right)^{\frac{1}{2}} \int_{-\infty}^{\infty} x^{4} e^{-a x^2} d x \end{align*}  \nonumber \]

    
Now we use the integral table value

    
\[\int_{0}^{\infty} x^{2 \pi} e^{-a x^2} dx=\frac{1 \cdot 3 \cdot 5 \ldots (2 n-1)}{2^{m+1} a^{n}}\left(\frac{\pi}{a}\right)^{\frac{1}{2}} \nonumber \]

    
Where we plug in \(\mathrm{n}=2\) and \(\mathrm{a}=\alpha\) for our integral

    
\[\begin{aligned} E^{1} &=2 \gamma\left(\frac{a}{\pi}\right)^{\left(\frac{1}{2}\right)} \int_{0}^{\infty} x^{4} e^{-a x^2} d x \\[4pt]

    &=2 \gamma\left(\frac{a}{\pi}\right)^{\left(\frac{1}{2}\right)} \frac{1\cdot 3}{2^{3} a^2}\left(\frac{\pi}{a}\right)^{\frac{1}{2}}\end{aligned} \nonumber \]

    
This is our perturbed energy.

    
Now we have to find our ground state energy using the formula for the energy of a harmonic oscillator that we already know,

    
\[E_{r}^{0}=\left(v+\dfrac{1}{2}\right) h \nu \nonumber \]

    
Where in the ground state \(v=0\) so the energy for the ground state of the quantum harmonic oscillator is

    
\[E_{\mathrm{r}}^{0}=\frac{1}{2} h \nu \nonumber \]

    
Putting both of our energy terms together gives us the ground state energy of the wavefunction of the given Hamiltonian,

    
\[\begin{align*} E &=E^{0}+E^{1} \\[4pt] &=\frac{1}{2} h\nu + \gamma \frac{3}{4 a^2} \end{align*} \]
    

## Second-Order Terms (\(\lambda=2\))

There are higher energy terms in the expansion of Equation \(\ref{7.4.5}\) (e.g., the blue terms in Equation \(\ref{7.4.12}\)), but are not discussed further here other than noting the whole perturbation process is an infinite series of corrections that ideally converge to the correct answer. It is truncating this series as a finite number of steps that is the approximation. The general approach to perturbation theory applications is giving in the flowchart in Figure 7.4.1
.

Figure 7.4.1
: Simplified algorithmic flowchart of the Perturbation Theory approximation showing the first two perturbation orders. The process can be continued to third and higher orders. (CC BY 4.0; Delmar Larsen)

 

It should be noted that there are problems that cannot be solved using perturbation theory, even when the perturbation is very weak, although such problems are the exception rather than the rule. One such case is the one-dimensional problem of free particles perturbed by a localized potential of strength \(\lambda\). Switching on an arbitrarily weak attractive potential causes the \(k=0\) free particle wavefunction to drop below the continuum of plane wave energies and become a localized bound state with binding energy of order \(\lambda^2\). However, changing the sign of \(\lambda\) to give a repulsive potential there is no bound state, the lowest energy plane wave state stays at energy zero. Therefore the energy shift on switching on the perturbation cannot be represented as a power series in \(\lambda\), the strength of the perturbation.


## 7.S: Approximation Methods (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/07%3A_Approximation_Methods/7.S%3A_Approximation_Methods_(Summary)

There are very few chemical systems for which the Schrödinger equation can be solved exactly, so most of the time approximations must be made. The most common approximation is the Born-Oppenheimer approximation, which says that the motion of the electrons is fast compared to the motion of the nuclei. Under the Born-Oppenheimer approximation, nuclear coordinates are held fixed and the electron system is solved exactly (one-electron systems) or approximately (multi-electron systems), and then the nuclear coordinates are systematically varied and the electronic system recalculated. In this manner, a potential energy surface (PES) is created, giving the potential energy of the system as a function of the nuclear coordinates, and the PES can be used to solve the vibrational and rotational parts of the molecular wavefunction. The Born-Oppenheimer approximation is specific for molecules; the approximation methods that follow are general for quantum mechanics.

## Variational principle

The variational principle states that for a given operator, the expectation value of that operator with any normalized function will be greater than or equal to the lowest eigenvalue of that operator. For a molecular Hamiltonian, that means that the energy calculated with an arbitrary wavefunction will provide an upper bound for the ground state energy of the molecule. In equation form, the variational principle states that if \(\ket{\psi}\) is a trial function, then

\[E = \frac{\bra{\psi}\op{H}\ket{\psi}}{\braket{\psi}{\psi}},\quad E \geq E_0, \label{chap:intro:eq:var} \]

where \(E\) is the energy associated with the trial function \(\ket{\psi}\), and \(E_0\) is the actual lowest eigenvalue of \(\op{H}\). The trial function may have adjustable parameters which can be varied to minimize the calculated energy and therefore improve the estimate; this is usually done using specialized software packages.

A special type of linear variational calculation is called the Rayleigh–Ritz method. In this method, the trial function is simply a linear combination of orthogonal basis functions

\[\ket{\psi} = \sum_n c_n\ket{\phi_n}. \nonumber \]

The solution to this problem involves calculating the \(c_n\) coefficients that minimize the variational energy. After some calculus, it can be shown that this is essentially an eigenvalue problem, and that the values of the coefficients can be obtained by solving the secular determinant

\[\left| \begin{array}{cccc} \bra{\phi_0}\op{H}\ket{\phi_0} - E\braket{\phi_0}{\phi_0} & \bra{\phi_0}\op{H}\ket{\phi_1} - E\braket{\phi_0}{\phi_1} & \cdots & \bra{\phi_0}\op{H}\ket{\phi_n} - E\braket{\phi_0}{\phi_n} \\[4pt] \bra{\phi_1}\op{H}\ket{\phi_0} - E\braket{\phi_1}{\phi_0} & \bra{\phi_1}\op{H}\ket{\phi_1} - E\braket{\phi_1}{\phi_1} & \cdots & \bra{\phi_1}\op{H}\ket{\phi_n} - E\braket{\phi_1}{\phi_n} \\[4pt] \vdots & \vdots & \ddots & \vdots \\[4pt] \bra{\phi_n}\op{H}\ket{\phi_0} - E\braket{\phi_n}{\phi_0} & \bra{\phi_1}\op{H}\ket{\phi_1} - E\braket{\phi_n}{\phi_1} & \cdots & \bra{\phi_n}\op{H}\ket{\phi_n} - E\braket{\phi_n}{\phi_n} \end{array} \right| = 0 \nonumber \]

Note that if the basis functions \(\ket{\phi_n}\) are normalized, then \(\braket{\phi_n}{\phi_m} = \delta_{nm}\), and the equation simplifies to

\[\left| \begin{array}{cccc} \bra{\phi_0}\op{H}\ket{\phi_0} - E & \bra{\phi_0}\op{H}\ket{\phi_1} & \cdots & \bra{\phi_0}\op{H}\ket{\phi_n} \\[4pt] \bra{\phi_1}\op{H}\ket{\phi_0} & \bra{\phi_1}\op{H}\ket{\phi_1} - E & \cdots & \bra{\phi_1}\op{H}\ket{\phi_n} \\[4pt] \vdots & \vdots & \ddots & \vdots \\[4pt] \bra{\phi_n}\op{H}\ket{\phi_0} & \bra{\phi_1}\op{H}\ket{\phi_1} & \cdots & \bra{\phi_n}\op{H}\ket{\phi_n} - E \end{array} \right| = 0 \nonumber \]

This equation will result in \(n\) values for \(E\), and for each value \(E_k\), there will be a set of \(n\) coefficients \(c_k\) that give rise to that energy. If you take this argument further, you’ll see that this is the general matrix formalism of quantum mechanics: wavefunctions \(\ket{\psi}\) can be represented by vectors of coefficients \(c_n\) in the space of orthogonal unit vectors \(\ket{\phi_n}\), and operators become matrices whose elements are the integrals \(\bra{\phi_n}\op{A}\ket{\phi_m}\).

\[\ket{\psi} = \left( \begin{array}{c} c_0 \\[4pt] c_1 \\[4pt] \vdots \\[4pt] c_n \end{array}\right), \quad \bra{\psi} = \left( \begin{array}{cccc} c_0^* & c_1^* & \cdots & c_n^* \end{array}\right)\textrm{, and } \op{H} = \left( \begin{array}{cccc} \bra{\phi_0}\op{H}\ket{\phi_0} & \bra{\phi_0}\op{H}\ket{\phi_1} & \cdots & \bra{\phi_0}\op{H}\ket{\phi_n} \\[4pt] \bra{\phi_1}\op{H}\ket{\phi_0} & \bra{\phi_1}\op{H}\ket{\phi_1} & \cdots & \bra{\phi_1}\op{H}\ket{\phi_n} \\[4pt] \vdots & \vdots & \ddots & \vdots \\[4pt] \bra{\phi_n}\op{H}\ket{\phi_0} & \bra{\phi_1}\op{H}\ket{\phi_1} & \cdots & \bra{\phi_n}\op{H}\ket{\phi_n} \end{array} \right) \nonumber \]

Solving for the \(c_n\) coefficients that minimize the energy is equivalent to diagonalizing \(\op{H}\) in this vector space; the eigenvalues are the energies and the eigenvectors are the coefficients on each basis function that make up the corresponding wavefunction. One can, for instance, estimate the ground state energy and wavefunction of a harmonic oscillator by using a trial function which is a linear combination of particle in a box wavefunctions.

## Perturbation Theory

To use perturbation theory effectively, the problem must be expressed in terms of a separate problem that can be solved exactly together with a small correction term. That is, if \(\op{H}\) is the problem, then we must be able to express it as

\[\op{H} = \op{H}_0 + \op{V} \nonumber \]

where the eigenvalues and eigenfunctions of \(\op{H}_0\) are known, and \(\op{V}\) is relatively small. If we do this, then the eigenvalues \(\epsilon_n\) and eigenfunctions \(\ket{\Psi_n}\) can be expressed as

\[\epsilon_n = \epsilon_n^{(0)} + \epsilon_n^{(1)} + \epsilon_n^{(2)} + \ldots, \quad \ket{\Psi_n} = \ket{\psi_n^{(0)}} + \ket{\psi_n^{(1)}} + \ket{\psi_n^{(2)}} + \ldots \nonumber \]

where the superscripts indicate the “order” of the approximation. You can think of this as similar to a type of expansion like a Taylor series.

The zeroth order terms in each of these equations are the eigenvalues \(E_n\) and eigenfunctions \(\ket{\phi_n}\) of \(\op{H}_0\), which are known exactly. It can be shown that the first order terms are

\[\epsilon_n^{(1)} = \bra{\phi_n}\op{V}\ket{\phi_n} \nonumber \]

and

\[\ket{\psi_n^{(1)}} = \sum_{k \neq n} -\frac{\bra{\phi_k}\op{V}{\ket{\phi_n}}}{E_k - E_n}\ket{\phi_k}. \nonumber \]

In this way, we can use the solutions to exactly-solvable problems and correct them for small perturbations. This is a second reason we spent so much time deriving the solutions to the model systems above; not only do the systems give us a mental picture of what’s going on, they also provide a starting point for performing more accurate calculations while still maintaining the same qualitative physical picture. Perhaps the most common example of the use of perturbation theory is to calculate energies of anharmonic oscillators. Recall our earlier Taylor expansion of an arbitrary potential near the minimum, Equation \ref{chap:intro:eq:taylorpotential}. If we truncate the series at the fourth term instead of the third, we see that the Hamiltonian becomes

\[\op{H} = -\frac{\hbar^2}{2\mu}\nabla^2 + \frac{1}{2}kx^2 + \frac{1}{6}\gamma x^3, \nonumber \]

where \(\gamma\) is the third derivative of the potential at the minimum. This problem can be treated with perturbation theory if we let

\[\op{H_0} = -\frac{\hbar^2}{2\mu}\nabla^2 + \frac{1}{2}kx^2\textrm{, and }\op{V} = \frac{1}{6}\gamma x^3. \nonumber \]
