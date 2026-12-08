# 4: Postulates and Principles of Quantum Mechanics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics


## 4.1: The Wavefunction Specifies the State of a System
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics/4.01%3A_The_Wavefunction_Specifies_the_State_of_a_System

- Introduce the first postulate of quantum mechanics
    
- Recognize invalid wavefunction categories

 

In classical mechanics, the configuration or state of a system is given by a point \(( x , p )\) in the space of coordinates and momenta. This specifies everything else in the system in a fully deterministic way, in that any observable \(Q\) that can be expressed as \(Q ( x , p )\) can be found, and any that cannot is irrelevant. Yet, as we have seen with the diffraction of electrons, it is impossible to know both the position and momentum of the electron exactly at every point along the trajectory. This is mathematically expressed as the famous position-momentum uncertainty principle. Hence, specifying a state by \(( x , p )\) in classical mechanics clearly will not work in quantum mechanics. So what specifies the state of a quantum system? This is where the first Postulate of quantum mechanics comes in.

 

The state of the system is completely specified by \(\psi\). All possible information about the system can be found in the wavefunction \(\psi\). 

The properties of a quantum mechanical system are determined by a wavefunction \(\psi(r,t)\) that depends upon the spatial coordinates of the system and time, \(r\) and \(t\). For a single particle system, \(r\) is the set of coordinates of that particle \(r = (x_1, y_1, z_1)\). For more than one particle, \(r\) is used to represent the complete set of coordinates \(r = (x_1, y_1, z_1, x_2, y_2, z_2,\dots x_n, y_n, z_n)\). Since the state of a system is defined by its properties, \(\psi\) specifies or identifies the state and sometimes is called the state function rather than the wavefunction.

What does \(\psi\) mean? This is best answered in terms of the probability density \(P(x)\) that determines the probability (density) that an object in the state \(ψ ( x )\) will be found at position \(x\) (the Born interpretation).

\[ \begin{align} P ( x ) &= ψ^*(x)ψ(x) \\[4pt] &= |ψ(x)| ^2 \label{norm} \end{align}        \]

Hence, for valid (e.g., well-behaved) wavefunctions, the normalized probability in Equation \(\ref{norm}\) holds true, such that the integral over all space is equal to 1.

\[\int_{-\infty}^\infty \psi^*(x)\psi(x)\;dx=1 \label{4.1.1}        \]

Equation \ref{4.1.1} means that the chance to find a particle is 100% somewhere within all space (e.g. somewhere between \(-\infty\) and \(+\infty\)). A wavefunction is said to be square-integrable if Equation \ref{4.1.1} can be satisfied (so that the Born Interpretation to be applicable).

 

A complex-valued function, \(f(x)\), is a square-integrable function if the integral of the square of the absolute value is finite.

\[\int_{-\infty}^\infty f^*(x) f(x)\;dx < \infty  \nonumber \]

For this to be true, the integrals of the positive and negative portions of the real and imaginary parts of \(f(x)\) must both be finite.

Let us examine this set of examples in further detail in Figure 4.1.1
. The first wavefunction \(ψ_1\) is sharply peaked at a particular value of \(x\), and the probability density, being its square, is likewise peaked there as well. This is the wavefunction for a particle well localized at a position given by the center of the peak, as the probability density is high there, and the width of the peak is small, so the uncertainty in the position is very small.

Figure 4.1.1
: Examples of good wavefunctions, \(\psi(x)\), (red, top) and corresponding probability densities, \(P(x)\), (blue, bottom).

The second wavefunction \(ψ_2\) has the same peak profile, but shifted to a different position center. All of the properties of the first wavefunction hold here too, so this simply describes a particle that is well-localized at that different position. The third and fourth wavefunctions \(ψ_3\) and \(ψ_4\) respectively look like sinusoids of different spatial periods. The wavefunctions are actually complex of the form

\[ψ ( x ) = Ne^{ikx} \nonumber \]

so only the real part is being plotted in Figure 4.1.1
. Note that even though the periods, \(k\), of the oscillating wavefunctions are different,

\[ \begin{align*} P(x) &= ψ^*(x)ψ(x) \\[4pt] &= | e^{ikx} |^2 \\[4pt] &= N^2\left(e^{-ikx}\right) \left(e^{ikx}\right) \\[4pt] &= N^2 \end{align*} \]

for all \(k\), so the corresponding probability densities, \(P(x)\), are the same except for the nor­malization constant (Equation \(\ref{norm}\)). We saw before that it does not make a whole lot of sense to think of a sinusoidal wave as being localized in some place. Indeed, the positions for these two wavefunctions are ill-defined, so they are not well-localized, and the uncertainty in the position is large in each case. This is Heisenberg Uncertainty Principle in action.

## Ill-behaved (invalid) Wavefunctions

The Born interpretation in Equation \(\ref{norm}\) means that many wavefunctions which would be acceptable mathematical solutions of the Schrödinger equation are not acceptable because of their implications for the physical properties of the system. To satisfy this interpretation, wavefunctions must be:

    
- single valued,
    
- continuous, and
    
- finite.

These aspects mean that the valid wavefunction must be one-to-one, it cannot have an undefined slope, and cannot go to \(-\infty\) or \(+\infty\). For example, the wavefunction must not be infinite over any finite region. If it is, then the integral in Equation \(\ref{4.1.1}\) is equal to infinity. This implies that the particle described by such a wavefunction has a zero probability of being anywhere where the wavefunction is not infinite, but is certain to be found at all points where the wavefunction is infinite.

Figure 4.1.2
: This function is an invalid wavefunction since the amplitude is going to infinity over a region (the middle in this case). (CC BY-NC; Ümit Kaya via LibreTexts)

The Born interpretation also renders unacceptable solutions of the Schrödinger equation for which \(|ψ(x)|^2\) has more than one value at any point. This would suggest that there were multiple different probabilities of finding the particle at that point, which is clearly absurd. The requirement that the square modulus of the wavefunction must be single-valued usually implies that the wavefunction itself must be single valued. The function in Figure 4.1.3
 violates this requirement. The grey lines indicate the region where the wavefunction is multivalued.

Figure 4.1.3
: This function is an invalid wavefunction since it is not a proper function (i. e., not one-to-one). (CC BY-NC; Ümit Kaya via LibreTexts)

Further restrictions arise because the wavefunction must satisfy the Schrödinger equation, which is a second-order differential equation. This implies that the second derivative of the function must exist, which implies that the first derivative of the wavefunction to exist (otherwise the second derivative is also undefined and the wavefunction cannot be a solution of the Schrödinger equation). The functions in Figure 4.1.4
 are also not acceptable for these reasons.

Figure 4.1.4
: These functions are invalid wavefunctions. (left) The first derivative of a function gives its gradient at a given point, and it thus exists as long as the function is continuous - only if there is a break in the function is there a point at which its first derivative does not exist. (right) The second derivative of this wavefunction is discontinuous at the point indicated, where the gradient of the line changes by more than 180º. In practice, this requirement may be somewhat flexible, particularly if the potential energy of the system shows rapid changes with distance. (CC BY-NC; Ümit Kaya via LibreTexts)

 

Determine if each of the following functions is acceptable as a wavefunction over the indicated regions:

    
- \(\cos x \) over \((0,\infty)\)
    
- \(e^x \) over \((-\infty,\infty)\)
    
- \(e^{-x} \) over \([0,\infty)\)
    
- \(\tan \theta\) over \([0, 2\theta]\)

    Solution a
    This is not an acceptable wavefunction. It is single-valued across the entire range. There is a single value for each value of \(x\). It is continuous over the defined limits of integration, as we can see from a plot given below. However, it is not square-integrable. \[\int_{0}^{\infty} | \cos(x) |^2 dx \; \xcancel{<} \; \infty  \nonumber \]
    

    Solution b
    This is not an acceptable wavefunction. Over the limits of integration from \( -\infty \) to \( \infty \), this function is not square-integrable. Note in the plot below, how the function is indefinite approaching the limits of \( \infty \).
    

    Solution c
    This is an acceptable wavefunction over the given limits. It is finite over the given limits. It is continuous within given limits. It is single-valued. It is square-integrable with \(\displaystyle \int_{0}^{\infty} | \Psi(x) |^2 dx = \frac{1}{2} \).
    

    Solution d
    This is not an acceptable wavefunction. It is discontinuous over the limits of integration.
    

## Contributors and Attributions

    
- Prof. Allan Adams, Prof. Matthew Evans, Prof. Barton Zwiebach (used with permission,  MIT OpenCourseWare )


## 4.2: Quantum Operators Represent Classical Variables
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics/4.02%3A_Quantum_Operators_Represent_Classical_Variables

- Understand how the correspondence principle argues that a unique quantum operator exist for every classical observable.
    
- Recognize several of the commonly used quantum operators

 

An observable is a dynamic variable of a system that can be experimentally measured (e.g., position, momentum and kinetic energy). In systems governed by classical mechanics, it is a real-valued function (never complex), however, in quantum physics, every observable in quantum mechanics is represented by an independent operator that is used to obtain physical information about the observable from the wavefunction. It is a general principle of quantum mechanics that there is an operator for every physical observable. For an observable that is represented in classical physics by a function \(Q(x,p)\), the corresponding operator is \(Q(\hat{x},\hat{p})\).

 

For every observable property of a system there is a corresponding quantum mechanical operator. This is often referred to as the Correspondence Principle.

Classical dynamical variables, such as \(x\) and \(p\), are represented in quantum mechanics by linear operators which act on the wavefunction. The operator for position of a particle in three dimensions is just the set of coordinates \(x\), \(y\), and \(z\), which is written as a vector, \(r\):

\[ \begin{align} \vec{r} &= (x , y , z ) \\[4pt] &= x \vec {i} + y \vec {j} + z \vec {k} \label {4.2.1} \end{align}         \]

The operator for a component of linear momentum is

\[ \hat {p} _x = -i \hbar \dfrac {\partial}{\partial x} \label {4.2.2}        \]

and the operator for kinetic energy in one dimension is

\[ \hat {T} _x = \left ( -\dfrac {\hbar ^2}{2m} \right ) \dfrac {\partial ^2}{\partial x^2} \label {4.2.3}        \]

and in three dimensions

\[ \hat {p} = -i \hbar \nabla \label {4.2.4}        \]

and

\[ \hat {T} = \left ( -\dfrac {\hbar ^2}{2m} \right ) \nabla ^2 \label {4.2.5}        \]

The total energy operator is called the Hamiltonian operator, \(\hat{H}\) and consists of the kinetic energy operator plus the potential energy operator.

\[\hat {H} = - \frac {\hbar ^2}{2m} \nabla ^2 + \hat {V} (x, y , z ) \label{3-22}        \]

 

The Hamiltonian operator is named after the Irish mathematician William Hamilton and comes from the his formulation of Classical Mechanics that is based on the total energy:

\[\hat{H} = \hat{T} + \hat{V} \nonumber \]

rather than Newton's second law,

\[\vec{F} = m\vec{a} \nonumber \]

In many cases only the kinetic energy of the particles and the electrostatic or Coulomb potential energy due to their charges are considered, but in general all terms that contribute to the energy appear in the Hamiltonian. These additional terms account for such things as external electric and magnetic fields and magnetic interactions due to magnetic moments of the particles and their motion.

     | 
        

             | Name
             | Observable Symbol
             | Operator Symbol
             | Operation
        
    
    Table 4.2.1
: Some common Operators in Quantum Mechanics
    
        

             | Position (in 1D)
             | \(x\)
             | \(\hat{X}\)
             | Multiply by \(x\)
        
        

             | Position (in 3D)
             | \(\vec{r}\)
             | \(\hat{R}\)
             | Multiply by \(\vec{r}\)
        
        

             | Momentum (in 1D)
             | \(p_{x}\)
             | \(\hat{P_{x}}\)
             | -\(\imath \hbar \dfrac{d}{dx}\)
        
        

             | Momentum (in 3D)
             | \(\vec{p}\)
             | \(\hat{P}\)
             | 
            
-\(\imath \hbar \left[ \hat{i}\ \dfrac{d}{dx} + \hat{j} \dfrac{d}{dy} + \hat{k} \dfrac{d}{dz}\right]\)
            
        
        

             | Kinetic Energy (in 1D)
             | \(T_{x}\)
             | \(\hat{T_{x}}\)
             | \(\dfrac{-\hbar^2}{2m} \dfrac{d^2}{dx^2}\)
        
        

             | Kinetic Energy (in 3D)
             | \(T\)
             | \(\hat{T}\)
             | 
            
\(\dfrac{-\hbar^2}{2m} \left[\dfrac{d^{2}}{dx^{2}} + \dfrac{d^2}{dy^2} + \dfrac{d^2}{dz^2} \right]\)

            
Which can be simplified to

            
\(\dfrac{- \hbar^2}{2m}\)\(\bigtriangledown^{2}\)
            
        
        

             | Potential Energy (in 1D)
             | \(V(x)\)
             | \(\hat{V}(x)\)
             | Multiply by \(V(x)\)
        
        

             | Potential Energy (in 3D)
             | \(V(x,y,z)\)
             | \(\hat{V}(x,y,z)\)
             | Multiply by \(V(x,y,z)\)
        
        

             | Total Energy
             | \(E\)
             | \(\hat{E}\)
             | \(\dfrac{- \hbar^{2}}{2m} \nabla^2 + V(x,y,z)\)
        
        

             | Angular Momentum (x axis component)
             | \(L_{x}\)
             | \(\hat{L_{x}}\)
             | -\(\imath \hbar \left[ y \dfrac{d}{dz} - z \dfrac{d}{dy}\right]\)
        
        

             | Angular Momentum (y axis component)
             | \(L_{y}\)
             | \(\hat{L_{y}}\)
             | -\(\imath \hbar \left[ z \dfrac{d}{dx} - x \dfrac{d}{dz}\right]\)
        
        

             | Angular Momentum (z axis component)
             | \(L_{z}\)
             | \(\hat{L_{z}}\)
             | -\(\imath \hbar \left[ x \dfrac{d}{dy} - y \dfrac{d}{dx}\right]\)


## 4.3: Observable Quantities Must Be Eigenvalues of Quantum Mechanical Operators
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics/4.03%3A_Observable_Quantities_Must_Be_Eigenvalues_of_Quantum_Mechanical_Operators

- To be introduced to the role of eigenvalue equations in obtaining observables from a system
    
- Understand how expectation values are calculated if the wavefunctions is not an eigenstate of the operator for the observable.

Recall, that we can identify the total energy operator, which is called the Hamiltonian operator, \(\hat{H}\), as consisting of the kinetic energy operator plus the potential energy operator.

\[\hat {H} = - \dfrac {\hbar ^2}{2m} \nabla ^2 + \hat {V} (x, y , z ) \label{3-22} \]

Using this notation, we write the Schrödinger Equation as

\[ \hat {H} | \psi (x , y , z ) \rangle = E | \psi ( x , y , z ) \rangle \label{3-23} \]

Equation \(\ref{3-23}\) says that the Hamiltonian operator operates on the wavefunction to produce the energy, which is a number, (a quantity of Joules), times the wavefunction. Such an equation, where the operator, operating on a function, produces a constant times the function, is called an eigenvalue equation. The function is called an eigenfunction, and the resulting numerical value is called the eigenvalue. Eigen here is the German word meaning self or own.

It is a general principle of Quantum Mechanics that there is an operator for every physical observable. A physical observable is anything that can be measured. If the wavefunction that describes a system is an eigenfunction of an operator, then the value of the associated observable is extracted from the eigenfunction by operating on the eigenfunction with the appropriate operator. The value of the observable for the system is the eigenvalue, and the system is said to be in an eigenstate. Equation \(\ref{3-23}\) states this principle mathematically for the case of energy as the observable.

 

If a system is described by the eigenfunction \(\Psi\) of an operator \(\hat{A}\) then the value measured for the observable property corresponding to \(\hat{A}\) will always be the eigenvalue \(a\), which can be calculated from the eigenvalue equation.

\[ \hat {A} | \Psi \rangle = a | \Psi \rangle \label {4.3.1} \]

Consider a general real-space operator \(A(x)\). When this operator acts on a general wavefunction \(\psi(x)\) the result is usually a wavefunction with a completely different shape. However, there are certain special wavefunctions which are such that when \(A\) acts on them the result is just a multiple of the original wavefunction. These special wavefunctions are called eigenstates, and the multiples are called eigenvalues. Thus, if

\[A | \psi_a(x) \rangle = a | \psi_a(x) \rangle \label{4.3.2} \]

where \(a\) is a complex number, then \(\psi_a\) is called an eigenstate of \(A\) corresponding to the eigenvalue \(a\).

Suppose that \(A\) is an operator corresponding to some physical dynamical variable. Consider a particle whose wavefunction is \(\psi_a\). The expectation of value \(A\) in this state is simply

\[ \begin{align*} \langle A\rangle &= \int_{-\infty}^\infty \psi_a^{\ast} A \psi_a dx \\[4pt] &= a \int_{-\infty}^\infty \psi_a^{\ast} \psi_a dx \\[4pt] &= a. \end{align*} \]

where use has been made of Equation \(\ref{4.3.2}\) and the normalization condition. Moreover,

\[ \begin{align*} \langle A^2\rangle &= \int_{-\infty}^\infty \psi_a^{\ast} A^2 \psi_a dx \\[4pt] &= a \int_{-\infty}^\infty \psi_a^{\ast} A \psi_a dx \\[4pt] &= a^2 \int_{-\infty}^\infty \psi_a^{\ast} \psi_a dx \\[4pt] &= a^2. \end{align*} \nonumber \]

So the variance of \(A\) is

\[ \begin{align*} \sigma_A^{ 2} &= \langle A^2\rangle - \langle A\rangle^2 = a^2-a^2 \\[4pt] &= 0. \end{align*} \nonumber \]

The fact that the variance is zero implies that every measurement of \(A\) is bound to yield the same result: namely, \(a\). Thus, the eigenstate \(\psi_a\) is a state which is associated with a unique value of the dynamical variable corresponding to \(A\). This unique value is simply the associated eigenvalue determined by Equation \(\ref{4.3.2}\).

## Expectation Values

We have seen that \(\vert\psi(x,t)\vert^{ 2}\) is the probability density of a measurement of a particle's displacement yielding the value \(x\) at time \(t\). Suppose that we made a large number of independent measurements of the displacement on an equally large number of identical quantum systems. In general, measurements made on different systems will yield different results. However, from the definition of probability, the mean of all these results is simply

\[ \langle x\rangle = \int_{-\infty}^{\infty} x \vert\psi\vert^{ 2} dx \label{ 4.3.5} \]

Here, \(\langle x\rangle\) is called the expectation value of \(x\). Similarly the expectation value of any function of \(x\) is

\[ \langle f(x)\rangle = \int_{-\infty}^{\infty} f(x) \vert\psi\vert^{ 2} dx.\label{ 4.3.6} \]

 

The average value of an observable measurement of a state in (normalized) wavefunction \(\psi\) with operator \(\hat{A}\) is given by the expectation value \(\langle a \rangle\):

\[ \begin{align} \langle a \rangle &= \langle \psi | a |\psi \rangle \\[4pt] &= \int_{-\infty}^{\infty} \psi^* \hat{A} \psi dx \label{4.3.7} \end{align} \]

If an unnormalized wavefunction where used, then Equation \(\ref{4.3.7}\) changes to

\[ \begin{align} \langle a \rangle &= \dfrac{\langle \psi | a |\psi \rangle}{\langle \psi | \psi \rangle} \\[4pt] &=\dfrac{ \displaystyle \int_{-\infty}^{\infty} \psi^* \hat{A} \psi dx}{ \displaystyle \int_{-\infty}^{\infty} \psi^* \psi dx} \label{4.3.8} \end{align} \]

The denominator is just the normalization requirement discussed earlier. In general, the results of the various different measurements of \(x\) will be scattered around the expectation value \(\langle x\rangle\). The degree of scatter is parameterized by the quantity

\[ \begin{align} \sigma^2_x &= \int_{-\infty}^{\infty} \left(x-\langle x\rangle \right)^2 |\psi|^{ 2} dx \\[4pt] &\equiv \langle x^2\rangle -\langle x\rangle^{2}, \label{4.3.9} \end{align} \]

which is known as the variance of \(x\). The square-root of this quantity, \(\sigma_x\), is called the standard deviation of \(x\). We generally expect the results of measurements of \(x\) to lie within a few standard deviations of the expectation value (Figure 4.3.1 ).

Figure 4.3.1 : A plot of a normal distribution (or bell-shaped curve) where each band has a width of 1 standard deviation. image usd with permission from Wikipedia.

 

For a particle in a box in its ground state, calculate the expectation value of the

    
- position ,
    
- the  linear momentum ,
    
- the  kinetic energy , and
    
- the total energy

###### Solution

First the wavefunction needs to be defined. From the particle in the box solutions, the ground state wavefunction (\(n=1\)) is

\[\psi = \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac{\pi x}{L} \right ) \nonumber \]

We can confirm that the wavefunction is normalized.

\[\int \psi^* \psi \, d\tau = \int_{0}^{L} \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac{\pi x}{L} \right ) \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac{\pi x}{L} \right ) \, dx = 1 \nonumber \]

Hence, the Equation \(\ref{4.3.7}\) is the relevant equation to use.

###### Solution a

The expectation value of the position is:

\[ \begin{align*} \left \langle x \right \rangle &= \int \psi^* x \psi \, d\tau = \int_{0}^{L} \sqrt{\dfrac{2}{L}} x \sin \left ( \dfrac{\pi x}{L} \right ) \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac{\pi x}{L} \right ) \, dx \\[4pt] &=\dfrac{2}{L} \int_{0}^{L} x \sin^2 \left ( \dfrac{\pi x}{L} \right ) \, dx \\[4pt] &= \dfrac{L}{2} \end{align*} \]

###### Solution b

The expectation value of the momentum is:

\[ \begin{align*} \left \langle p \right \rangle &= \int \psi^* \hat{p} \psi \, d\tau =\int_{0}^{L} \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac{\pi x}{L} \right ) \left ( -i\hbar \dfrac{d}{dx} \right ) \sqrt{\dfrac{2}{L}} \sin \left ( \dfrac{\pi x}{L} \right ) \, dx \\[4pt] &= \dfrac{2i\hbar\pi}{L^2} \int_{0}^{L} \sin \left ( \dfrac{\pi x}{L} \right ) \cos \left ( \dfrac{\pi x}{L} \right ) \, dx \\[4pt] &= 0 \end{align*} \]

###### Solution c

The expectation value of the kinetic energy is:

\[ \begin{align*} \left \langle T \right \rangle &= \int \psi^* \hat{K} \psi \, d\tau = \dfrac{2}{L} \int_{0}^{L} \sin \left ( \dfrac{\pi x}{L} \right ) \left ( -\dfrac{\hbar^2}{2m} \dfrac{\partial^2}{\partial x^2} \right ) \sin \left ( \dfrac{\pi x}{L} \right ) \, dx \\[4pt] &= \dfrac{\hbar^2 \pi^2}{2mL^2} \dfrac{2}{L} \int_{0}^{L} \sin^2 \left ( \dfrac{\pi x}{L} \right ) \, dx \\[4pt] &= \dfrac{\hbar^2 \pi^2}{2mL^2} \end{align*} \]

A position "on average" is in the middle of the box (\(L/2\)). It has equal probability of traveling towards the left or right, so the average momentum and velocity must be zero.

###### Solution d

The average kinetic energy must be equal to the total energy of the ground state of the particle in the box, as there is no other energy component (i.e, \(V=0\)).

## Expanding the Wavefunction

It is also possible to demonstrate that the eigenstates of an operator attributed to a observable form a complete set (i.e., that any general wavefunction can be written as a linear combination of these eigenstates). However, the proof is quite difficult, and we shall not attempt it here.

In summary, given an operator \(\hat{A}\), any general wavefunction, \(\psi(x)\), can be written

\[\psi = \sum_{i}c_i \phi_i \nonumber \]

where the \(c_i\) are complex weights, and the \(\phi(x)\) are the properly normalized (and mutually orthogonal) eigenstates of \(\hat{A}\): i.e.,

\[A \phi_i = a_i \phi_i \nonumber \]

where \(a_i\) is the eigenvalue corresponding to the eigenstate \(\phi_i\), and

\[\int_{-\infty}^\infty \phi_i^\ast \phi_j dx = \delta_{ij}. \label{4.3.11} \]

Here, \(\delta_{ij}\) is called the Kronecker delta-function, and takes the value unity when its two indices are equal, and zero otherwise. It follows from Equations \(\ref{4.3.8}\) and \(\ref{4.3.11}\) that

\[ c_i = \int_{-\infty}^\infty \phi_i^\ast \psi dx. \label{4.3.12} \]

Thus, the expansion coefficients in Equation \(\ref{4.3.12}\) are easily determined, given the wavefunction \(\psi\) and the eigenstates \(\phi_i\). Moreover, if \(\psi\) is a properly normalized wavefunction then Equations \(\ref{4.3.8}\) and \(\ref{4.3.11}\) yield

\[ \sum_i \vert c_i\vert^2 =1. \nonumber \]

 

Wavefunction collapse is said to occur when a wavefunction—initially in a superposition of several eigenstates—appears to reduce to a single eigenstate (by "observation"). A particle (or a system in general) can be found in a given state \(\psi(x,t)\). Suppose now a measurement is performed on the wavefuction to characterize a specific property of the system.

The measurement of position (with the position operator) effectively collapses this wavefunction that is a superposition of position eigenstates, which are delta-functions and are continuous - i.e. not quantized. Using a different measurement operation may in quantized values (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

Mathematically, an operator \(\hat{A}\) is associated with this measurement process, which you suppose has a complete orthonormal set of eigenvalues: \(\{ \phi_i \}\) that is typically an infinite set of functionals that depend on quantum number \(n\). The wavefunction \(\Psi\) can be expand and a set of basis functions can be selected to specifies the wavefunction is the coefficients \(\{c_n\}\) of the expansion. Therefore, if the system is perturbed, then your wavefunction will have another set of coefficients \(\{c'_n\}\).

The measurement of position (with the position operator) does not collapse this wavefunction since it is in a position eigenstate in contrast to the wavefunction above. Using a different measurement operation (e.g., kinetic energy) may "collapse" the wavefunction into a different eigenstate (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

If you wavefunction is in the eigenstate of the operator, then each measurement via that operator will give the same result.

## Contributors and Attributions

    
- Richard Fitzpatrick  (Professor of Physics, The University of Texas at Austin)
    
- Wikiversity


## 4.4: The Time-Dependent Schrödinger Equation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics/4.04%3A_The_Time-Dependent_Schrodinger_Equation

- Recognize the differences between the time-dependent and the time-independent Schrödinger equations
    
- To distinguish between stationary and non-stationary wavefunctions

There are two "flavors" of Schrödinger equations: the time-dependent and the time-independent versions. While the time-dependent Schrödinger equation predicts that wavefunctions can form standing waves (called stationary states), that if classified and understood, then it becomes easier to solve the time-dependent Schrödinger equation for any state. Stationary states can also be described by the time-independent Schrödinger equation (used only when the Hamiltonian is not explicitly time dependent). However, it should be noted that the solutions to the time-independent Schrödinger equation still have time dependencies.

## Time-Dependent Wavefunctions

Recall that the time-independent Schrödinger equation

\[\hat{H}\psi (x)=E\psi (x) \label{4.4.1} \]

yields the allowed energies and corresponding wavefunctions. However, it does not tell us how the system evolves in time. It would seem that something is missing, since, after all, classical mechanics tells us how the positions and velocities of a classical system evolve in time. The time dependence is given by solving Newton's second law 

\[m\dfrac{d^2 x}{dt^2}=F(x) \label{4.4.2} \]

But where is \(t\) in quantum mechanics? First of all, what is it that must evolve in time? The answer is that the wavefunction (and associated probability density) must evolve. Suppose, therefore, that we prepare a system at \(t=0\) according to a particular probability density \(p(x,0)\) related to an amplitude \(\Psi (x,0)\) by

\[p(x,0) =|\Psi (x,0)|^2 \label{4.4.3} \]

How will this initial amplitude \(\Psi (x,0)\) look at time \(t\) later? Note, by the way, that \(\Psi (x,0)\) does not necessarily need to be one of the eigenstates \(\psi_n (x)\). To address this, we refer to the time-dependent Schrödinger equation that tells us how \(\Psi (x,t)\) will evolve starting from the initial condition \(\Psi (x,0)\):

\[\hat{H}\Psi (x,t)=i\hbar\dfrac{\partial}{\partial t}\Psi (x,t) \label{4.4.4} \]

It is important to know how it works physically and when it is sufficient to work with the time-independent version of the Schrödinger equation (Equation \ref{4.4.1}).

 

The time dependence of wavefunctions is governed by the Time-Dependent Schrödinger Equation (Equation \(\ref{4.4.4}\)).

## Stationary States

Suppose that we are lucky enough to choose

\[\Psi (x,0) =\psi_n (x) \nonumber \]

with corresponding probability density

\[ p(x,0) =|\psi_n (x)|^2 \label{4.4.5} \]

We will show that 

\[\Psi (x,t) =\psi_n (x)e^{-iE_n t/\hbar} \label{4.4.5A} \]

From the time-dependent Schrödinger equation 

\[\begin{align*}\dfrac{d\Psi}{dt} &= \psi_n (x) \left ( \dfrac{-iE_n}{\hbar} \right ) e^{-iE_n t/\hbar} \\[4pt] i\hbar \dfrac{d\Psi }{dt} &= E_n \psi_n (x) e^{-iE_n t/\hbar} \end{align*} \label{4.4.6} \]

Similarly 

\[\begin{align*} \hat{H}\Psi (x,t) &=e^{-iE_n t/\hbar}\hat{H}\psi_n (x) \\[4pt] &=e^{-iE_n t/\hbar}E_n \psi_n (x) \label{4.4.7} \end{align*} \]

Hence \(\psi_n (x) exp(-iE_n t/\hbar)\) satisfies the Time-Dependent Schrödinger Equation (Equation \(\ref{4.4.4}\)).

Consider the probability density for this wavefunction: \(p(x,t)=|\Psi (x,t)|^2\)

\[\begin{align*}p(x,t) &= \left [ \psi_n (x) e^{iE_n t/\hbar} \right ] \left [ \psi_n (x)e^{-iE_n t/\hbar} \right ] \\[4pt] &= \psi_{n}^{2}(x)e^{iE_n t/\hbar}e^{-iE_n t/\hbar}\\[4pt] &= |\psi_n (x)|^2 =p(x,0)\end{align*} \label{4.4.8} \]

the probability does not change in time and for this reason, \(\psi_n (x)\) is called a stationary state. In such a state, the energy remains fixed at the well-defined value \(E_n\).

## Nonstationary States

Suppose, however, that we had chosen \(\Psi (x,0)\) to be some arbitrary linear combination of the two lowest energy states:

\[\Psi (x,0) =a\psi_1 (x)+b\psi_2 (x) \label{4.4.9} \]

for example 

\[\Psi (x,0) =\dfrac{1}{\sqrt{2}}[\psi_1 (x)+\psi_2 (x)] \label{4.4.10} \]

as in the previous example. Then, the probability density at time \(t\) 

\[p(x,t) = |\Psi (x,t)|^2 \neq p(x,0) \label{4.4.11} \]

For such a mixture to be possible, there must be sufficient energy in the system that there is some probability of measuring the particle to be in its excited state.

Finally, suppose we start with a state

\[\Psi (x,0)=\dfrac{1}{\sqrt{2}} [\psi_1 (x) + \psi_2 (x)] \nonumber \]

and we let this state evolve in time. At any point in time, the state \(\Psi (x,t)\) will be some mixture of \(\psi_1 (x)\) and \(\psi_2 (x)\), and this mixture changes with time. Now, at some specific instance in time \(t\), we measure the energy and obtain a value \(E_1\). What is the state of the system just after the measurement is made? Once we make the measurement, then we know with 100% certainty that the energy is \(E_1\). From the above discussion, there is only one possibility for the state of the system, and that has to be the wavefunction \(\psi_1 (x)\), since in this state we know with 100% certainty that the energy is \(E_1\). Hence, just after the measurement, the state must be \(\psi_1 (x)\), which means that because of the measurement, any further dependence on \(\psi_2 (x)\) drops out, and for all time thereafter, there is no dependence on \(\psi_2 (x)\). Consequently, any subsequent measurement of the energy would yield the value \(E_1\) with 100% certainty. This discontinuous change in the quantum state of the system as a result of the measurement is known as the collapse of the wavefunction. The idea that the evolution of a system can change as a result of a measurement is one of the topics that is currently debated among quantum theorists.

 

The fact that measuring a quantum system changes its time evolution means that the experimenter is now coupled to the quantum system. This observer effect means that the act of observing will influence the phenomenon being observed. In classical mechanics, this coupling does not exist. A classical system will evolve according to Newton's laws of motion independent of whether or not we observe it. This is not true for quantum systems. The very act of observing the system changes how it evolves in time.

Put another way, by simply observing a system, we change it!


## 4.5: Eigenfunctions of Operators are Orthogonal
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics/4.05%3A_Eigenfunctions_of_Operators_are_Orthogonal

- Understand the properties of a Hermitian operator and their associated eigenstates
    
- Recognize that all experimental obervables are obtained by Hermitian operators

Consideration of the quantum mechanical description of the particle-in-a-box exposed two important properties of quantum mechanical systems. We saw that the eigenfunctions of the Hamiltonian operator are orthogonal, and we also saw that the position and momentum of the particle could not be determined exactly. We now examine the generality of these insights by stating and proving some fundamental theorems. These theorems use the Hermitian property of quantum mechanical operators that correspond to observables, which is discuss first.

## Hermitian Operators

Since the eigenvalues of a quantum mechanical operator correspond to measurable quantities, the eigenvalues must be real, and consequently a quantum mechanical operator must be Hermitian. To prove this, we start with the premises that \(ψ\) and \(φ\) are functions, \(\int d\tau\) represents integration over all coordinates, and the operator \(\hat {A}\) is Hermitian by definition if

\[ \int \psi ^* \hat {A} \psi \,d\tau = \int (\hat {A} ^* \psi ^* ) \psi \,d\tau \label {4-37}        \]

This equation means that the complex conjugate of \(\hat {A}\) can operate on \(ψ^*\) to produce the same result after integration as \(\hat {A}\) operating on \(φ\), followed by integration. To prove that a quantum mechanical operator \(\hat {A}\) is Hermitian, consider the eigenvalue equation and its complex conjugate.

\[\hat {A} \psi = a \psi \label {4-38}        \]

\[\hat {A}^* \psi ^* = a^* \psi ^* = a \psi ^* \label {4-39}        \]

Note that \(a^* = a\) because the eigenvalue is real. Multiply Equation \(\ref{4-38}\) and \(\ref{4-39}\) from the left by \(ψ^*\) and \(ψ\), respectively, and integrate over the full range of all the coordinates. Note that \(ψ\) is normalized. The results are

\[ \int \psi ^* \hat {A} \psi \,d\tau = a \int \psi ^* \psi \,d\tau = a \label {4-40}        \]

\[ \int \psi \hat {A}^* \psi ^* \,d \tau = a \int \psi \psi ^* \,d\tau = a \label {4-41}        \]

Since both integrals equal \(a\), they must be equivalent.

\[ \int \psi ^* \hat {A} \psi \,d\tau = \int \psi \hat {A}^* \psi ^* \,d\tau \label {4-42}        \]

The operator acting on the function,

\[\hat {A}^* \int \psi ^* \hat {A} \psi \,d\tau = \int \psi \hat {A} ^* \psi ^* \,d\tau_*  \nonumber \]

produces a new function. Since functions commute, Equation \(\ref{4-42}\) can be rewritten as

\[ \int \psi ^* \hat {A} \psi d\tau = \int (\hat {A}^*\psi ^*) \psi d\tau \label{4-43}        \]

This equality means that \(\hat {A}\) is Hermitian.

 

Eigenfunctions of a Hermitian operator are orthogonal if they have different eigenvalues.

Because of this theorem, we can identify orthogonal functions easily without having to integrate or conduct an analysis based on symmetry or other considerations.

##### Proof

\(ψ\) and \(φ\) are two eigenfunctions of the operator Â with real eigenvalues \(a_1\) and \(a_2\), respectively. Since the eigenvalues are real, \(a_1^* = a_1\) and \(a_2^* = a_2\).

\[\hat {A} \psi = a_1 \psi \nonumber \]

\[\hat {A}^* \psi ^* = a_2 \psi ^* \nonumber \]

Multiply the first equation by \(φ^*\) and the second by \(ψ\) and integrate.

\[\int \psi ^* \hat {A} \psi \,d\tau = a_1 \int \psi ^* \psi \,d\tau \nonumber \]

\[\int \psi \hat {A}^* \psi ^* \,d\tau = a_2 \int \psi \psi ^* \,d\tau \label {4-45}        \]

Subtract the two equations in Equation \ref{4-45} to obtain

\[\int \psi ^*\hat {A} \psi \,d\tau - \int \psi \hat {A} ^* \psi ^* \,d\tau = (a_1 - a_2) \int \psi ^* \psi \,d\tau \label {4-46}        \]

The left-hand side of Equation \ref{4-46} is zero because \(\hat {A}\) is Hermitian yielding

\[ 0 = (a_1 - a_2 ) \int \psi ^* \psi \, d\tau \label {4-47}        \]

If \(a_1\) and \(a_2\) in Equation \ref{4-47} are not equal, then the integral must be zero. This result proves that nondegenerate eigenfunctions of the same operator are orthogonal.

\(\square\)

Two wavefunctions, \(\psi_1(x)\) and \(\psi_2(x)\), are said to be orthogonal if

\[\int_{-\infty}^{\infty}\psi_1^\ast \psi_2 \,dx = 0. \label{4.5.1}        \]

Consider two eigenstates of \(\hat{A}\), \(\psi_a(x)\) and \(\psi_{a'}(x)\), which correspond to the two different eigenvalues \(a\) and \(a'\), respectively. Thus,

\[A\psi_a = a \psi_a \label{4.5.2}        \]

\[A\psi_a' = a' \psi_a' \label{4.5.3}        \]

Multiplying the complex conjugate of the first equation by \(\psi_{a'}(x)\), and the second equation by \(\psi^*_{a'}(x)\), and then integrating over all \(x\), we obtain

\[ \int_{-\infty}^\infty (A \psi_a)^\ast \psi_{a'} dx = a \int_{-\infty}^\infty\psi_a^\ast \psi_{a'} dx, \label{ 4.5.4}        \]

\[ \int_{-\infty}^\infty \psi_a^\ast (A \psi_{a'}) dx = a' \int_{-\infty}^{\infty}\psi_a^\ast \psi_{a'} dx. \label{4.5.5}        \]

However, from Equation \(\ref{4-46}\), the left-hand sides of the above two equations are equal. Hence, we can write

\[(a-a') \int_{-\infty}^\infty\psi_a^\ast \psi_{a'} dx = 0. \nonumber \]

By assumption, \(a \neq a'\), yielding

\[\int_{-\infty}^\infty\psi_a^\ast \psi_{a'} dx = 0. \nonumber \]

In other words, eigenstates of an Hermitian operator corresponding to different eigenvalues are automatically orthogonal.

The eigenvalues of operators associated with experimental measurements are all real.

 

Draw graphs and use them to show that the particle-in-a-box wavefunctions for \(\psi(n = 2)\) and \(\psi(n = 3)\) are orthogonal to each other.

###### Solution

The two PIB wavefunctions are qualitatively similar when plotted

These wavefunctions are orthogonal when

\[\int_{-\infty}^{\infty} \psi(n=2) \psi(n=3) dx =0 \nonumber \]

and when the PIB wavefunctions are substituted this integral becomes

\[\begin{align*} \int_0^L \sqrt{\dfrac{2}{L}} \sin \left( \dfrac{2n}{L}x \right) \sqrt{\dfrac{2}{L}} \sin \left( \dfrac{2n}{L}x \right) dx &= ? \\[4pt] \dfrac{2}{L} \int_0^L \sin \left( \dfrac{2}{L}x \right) \sin \left( \dfrac{3}{L}x \right) &= ? \end{align*} \]

We can expand the integrand using trigonometric identities to help solve the integral, but it is easier to take advantage of the symmetry of the integrand, specifically, the \(\psi(n=2)\) wavefunction is even (blue curves in above figure) and the \(\psi(n=3)\) is odd (purple curve). Their product (even times odd) is an odd function and the integral over an odd function is zero. Therefore \(\psi(n=2)\) and \(\psi(n=3)\) wavefunctions are orthogonal.

This can be repeated an infinite number of times to confirm the entire set of PIB wavefunctions are mutually orthogonal as the Orthogonality Theorem guarantees.

## Orthogonality of Degenerate Eigenstates

Consider two eigenstates of \(\hat{A}\), \(\psi_a\) and \(\psi'_a\), which correspond to the same eigenvalue, \(a\). Such eigenstates are termed degenerate. The above proof of the orthogonality of different eigenstates fails for degenerate eigenstates. Note, however, that any linear combination of \(\psi_a\) and \(\psi'_a\) is also an eigenstate of \(\hat{A}\) corresponding to the eigenvalue \(a\). Thus, even if \(\psi_a\) and \(\psi'_a\) are not orthogonal, we can always choose two linear combinations of these eigenstates which are orthogonal. For instance, if \(\psi_a\) and \(\psi'_a\) are properly normalized, we can define the overlap integral

\[S= \int_{-\infty}^\infty \psi_a^\ast \psi_a' dx ,\label{ 4.5.10} \]

It is easily demonstrated (but not here) that

\[\psi_a'' = \frac{\vert S\vert}{\sqrt{1-\vert S\vert^2}}\left(\psi_a - S^{-1} \psi_a'\right) \label{4.5.11} \]

is a properly normalized eigenstate of \(\hat{A}\), corresponding to the eigenvalue \(a\), which is orthogonal to \(\psi_a\). It is straightforward to generalize the above argument to three or more degenerate eigenstates. Hence, we conclude that the eigenstates of a Hermitian operator are, or can be chosen to be, mutually orthogonal.

##### Theorem: Gram-Schmidt Orthogonalization

Degenerate eigenfunctions are not automatically orthogonal, but can be made so mathematically via the Gram-Schmidt Orthogonalization.

The above theorem argues that if the eigenvalues of two eigenfunctions are the same then the functions are said to be degenerate and linear combinations of the degenerate functions can be formed that will be orthogonal to each other. Since the two eigenfunctions have the same eigenvalues, the linear combination also will be an eigenfunction with the same eigenvalue. The proof of this theorem shows us one way to produce orthogonal degenerate functions.

##### Proof

If \(\psi_a\) and \(\psi'_a\) are degenerate, but not orthogonal, we can define a new composite wavefunction \(\psi_a'' = \psi'_a - S\psi_a\) where \(S\) is the overlap integral:

\[S= \langle \psi_a | \psi'_a \rangle \nonumber \]

then \(\psi_a\) and \(\psi_a'' \) will be orthogonal.

\[\begin{align*} \langle \psi_a | \psi_a'' \rangle &= \langle \psi_a | \psi'_a - S\psi_a \rangle \\[4pt] &= \cancelto{S}{\langle \psi_a | \psi'_a \rangle} - S \cancelto{1}{\langle \psi_a |\psi_a \rangle} \\[4pt] &= S - S =0 \end{align*} \]

\[ \int \psi_a^* \psi_a d\tau \nonumber \]

then \(\psi_a\) and \(Φ\) will be orthogonal.

\[ \begin{align*} \int \psi_A^* Φ d\tau &= \int \psi_a^* (\psi'_a - S \psi_a ) d\tau \\[4pt] &= \int \psi_a^* \psi'_a d\tau - S \int \psi_a^*\psi_a d\tau \\[4pt] &= S - S = 0 \end{align*} \]

\(\square\)

 

Find \(N\) that normalizes \(\psi\) if \(\psi = N(φ_1 − Sφ_2)\) where \(φ_1\) and \(φ_2\) are normalized wavefunctions and \(S\) is their overlap integral.

\[S= \langle φ_1 | φ_2 \rangle \nonumber \]

    Answer
    
    
Remember that to normalize an arbitrary wavefunction, we find a constant \(N\) such that \(\langle \psi | \psi \rangle = 1\). This equates to the following procedure:

    
\[ \begin{align*} \langle\psi | \psi\rangle =\left\langle N\left(φ_{1} - Sφ_{2}\right) | N\left(φ_{1} - Sφ_{2}\right)\right\rangle &= 1 \\[4pt] N^2\left\langle \left(φ_{1} - Sφ_{2}\right) | \left(φ_{1}-Sφ_{2}\right)\right\rangle &=1 \\[4pt] N^2 \left[ \cancelto{1}{\langle φ_{1}|φ_{1}\rangle} - S \cancelto{S}{\langle φ_{2}|φ_{1}\rangle} - S \cancelto{S}{\langle φ_{1}|φ_{2}\rangle} + S^2 \cancelto{1}{\langle φ_{2}| φ_{2}\rangle} \right] &= 1 \\[4pt] N^2(1 - S^2 \cancel{-S^2} + \cancel{S^2})&=1 \\[4pt] N^2(1-S^2) &= 1 \end{align*} \]

    
therefore

    
\[N = \dfrac{1}{\sqrt{1-S^2}} \nonumber \]
    

We conclude that the eigenstates of operators are, or can be chosen to be, mutually orthogonal.

## Contributors and Attributions

    
- Richard Fitzpatrick  (Professor of Physics, The University of Texas at Austin)


## 4.6: Commuting Operators Allow Infinite Precision
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics/4.06%3A_Commuting_Operators_Allow_Infinite_Precision

- To connect the Heisenberg Uncertainty principle to the commutation relations.
    
- Develop proficiency in calculating the commutator of two operators.

If two operators commute then both quantities can be measured at the same time with infinite precision, if not then there is a tradeoff in the accuracy in the measurement for one quantity vs. the other. This is the mathematical representation of the Heisenberg Uncertainty principle.

## Commuting Operators

One important property of operators is that the order of operation matters. Thus in general

\[\hat{A}{\hat{E}f(x)} \not= \hat{E}{\hat{A}f(x)} \nonumber \]

unless the two operators commute. Two operators commute if the following equation is true:

\[\left[\hat{A},\hat{E}\right] = \hat{A}\hat{E} - \hat{E}\hat{A} = 0 \nonumber \]

To determine whether two operators commute first operate \(\hat{A}\hat{E}\) on a function \(f(x)\). Then operate\(\hat{E}\hat{A}\) the same function \(f(x)\). If the same answer is obtained subtracting the two functions will equal zero and the two operators will commute.on

If two operators commute, then they can have the same set of eigenfunctions. By definition, two operators \(\hat {A}\) and \(\hat {B}\) commute if the effect of applying \(\hat {A}\) then \(\hat {B}\) is the same as applying \(\hat {B}\) then \(\hat {A}\), i.e.

\[\hat {A}\hat {B} = \hat {B} \hat {A}. \nonumber \]

For example, the operations brushing-your-teeth and combing-your-hair commute, while the operations getting-dressed and taking-a-shower do not. This theorem is very important. If two operators commute and consequently have the same set of eigenfunctions, then the corresponding physical quantities can be evaluated or measured exactly simultaneously with no limit on the uncertainty. As mentioned previously, the eigenvalues of the operators correspond to the measured values.

If \(\hat {A}\) and \(\hat {B}\) commute and \(ψ\) is an eigenfunction of \(\hat {A}\) with eigenvalue \(b\), then

\[\hat {B} \hat {A} \psi = \hat {A} \hat {B} \psi = \hat {A} b \psi = b \hat {A} \psi \label {4-49} \]

Equation \(\ref{4-49}\) says that \(\hat {A} \psi \) is an eigenfunction of \(\hat {B}\) with eigenvalue \(b\), which means that when \(\hat {A}\) operates on \(ψ\), it cannot change \(ψ\). At most, \(\hat {A}\) operating on \(ψ\) can produce a constant times \(ψ\).

\[\hat {A} \psi = a \psi \label {4-50} \]

\[\hat {B} (\hat {A} \psi ) = \hat {B} (a \psi ) = a \hat {B} \psi = ab\psi = b (a \psi ) \label {4-51} \]

Equation \(\ref{4-51}\) shows that Equation \(\ref{4-50}\) is consistent with Equation \(\ref{4-49}\). Consequently \(ψ\) also is an eigenfunction of \(\hat {A}\) with eigenvalue \(a\).

 

Do the following pairs of operators commute?

    
- \(\hat{A} = \dfrac{d}{dx} \nonumber\) and \(\hat{E} = x^2 \nonumber\)
    
- \(\hat{B}= \dfrac {h} {x} \nonumber\) and \(\hat{C}\{f(x)\} = f(x) +3 \nonumber\)
    
- \(\hat{J} = 3x\) and \(\hat{O} = x^{-1}\)

    Solution a
    
    
This requires evaluating \(\left[\hat{A},\hat{E}\right]\), which requires solving for \(\hat{A} \{\hat{E} f(x)\} \) and \(\hat{E} \{\hat{A} f(x)\}\) for arbitrary wavefunction \(f(x)\) and asking if they are equal.

    
\[\hat{A} \{\hat{E} f(x)\} = \hat{A}\{ x^2 f(x) \}= \dfrac{d}{dx} \{ x^2 f(x)\} = 2xf(x) + x^2 f'(x) \nonumber \]

    
From the product rule of differentiation.

    
\[\hat{E} \{\hat{A}f(x)\} = \hat{E}\{f'(x)\} = x^2 f'(x) \nonumber \]

    
Now ask if they are equal

    
\[\left[\hat{A},\hat{E}\right] = 2x f(x) + x^2 f'(x) - x^2f'(x) = 2x f(x) \not= 0 \nonumber \]

    
Therefore the two operators do not commute.
    

    Solution b
    This requires evaluating \(\left[\hat{B},\hat{C}\right]\) like in Example 4.6.1
.
    
\[\hat{B} \{\hat{C}f(x)\} = \hat{B}\{f(x) +3\} = \dfrac {h}{x} (f(x) +3) = \dfrac {h f(x)}{x} + \dfrac{3h}{x} \nonumber \]

    
\[\hat{C} \{\hat{B}f(x)\} = \hat{C} \{ \dfrac {h} {x} f(x)\} = \dfrac {h f(x)} {x} +3 \nonumber \]

    
Now ask if they are equal

    
\[\left[\hat{B},\hat{C}\right] = \dfrac {h f(x)} {x} + \dfrac {3h} {x} - \dfrac {h f(x)} {x} -3 \not= 0\nonumber \]

    
The two operators do not commute.
    

    Solution c
    This requires evaluating \(\left[\hat{J},\hat{O}\right]\)
    
\[\hat{J} \{\hat{O}f(x) \} = \hat{J} \{f(x)3x\} = f(x)3x/x = 3f(x) \nonumber \]

    
\[\hat{O} \{\hat{J}f(x) \}= \hat{O} \{\dfrac{f(x)}{x}\} = \dfrac{f(x)3x}{x} = 3f(x) \nonumber \]

    
\[\left[\hat{J},\hat{O}\right] = 3f(x) - 3f(x) = 0 \nonumber \]

    
Because the difference is zero, the two operators commute.
    

## General Heisenberg Uncertainty Principle

Although it will not be proven here, there is a general statement of the uncertainty principle in terms of the commutation property of operators. If two operators \(\hat {A}\) and \(\hat {B}\) do not commute, then the uncertainties (standard deviations \(σ\)) in the physical quantities associated with these operators must satisfy

\[\sigma _A \sigma _B \ge \left| \int \psi ^* [ \hat {A} \hat {B} - \hat {B} \hat {A} ] \psi \,d\tau \right| \label{4-52} \]

where the integral inside the square brackets is called the commutator, and ││signifies the modulus or absolute value. If \(\hat {A}\) and \(\hat {B}\) commute, then the right-hand-side of Equation \(\ref{4-52}\) is zero, so either or both \(σ_A\) and \(σ_B\) could be zero, and there is no restriction on the uncertainties in the measurements of the eigenvalues \(a\) and \(b\). If \(\hat {A}\) and \(\hat {B}\) do not commute, then the right-hand-side of Equation \(\ref{4-52}\) will not be zero, and neither \(σ_A\) nor \(σ_B\) can be zero unless the other is infinite. Consequently, both a and b cannot be eigenvalues of the same wavefunctions and cannot be measured simultaneously to arbitrary precision.

 

Show that the commutator for position and momentum in one dimension equals \(–i ħ\) and that the right-hand-side of Equation \(\ref{4-52}\) therefore equals \(ħ/2\) giving \(\sigma _x \sigma _{px} \ge \frac {\hbar}{2}\).

## Applications

Operators are very common with a variety of purposes. They are used to figure out the energy of a wavefunction using the Schrödinger Equation.

\[\hat{H}\psi = E\psi \nonumber \]

They also help to explain observations made in the experimentally. An example of this is the relationship between the magnitude of the angular momentum and the components.

\[\left[\hat{L}^2, \hat{L}^2_x\right] = \left[\hat{L}^2, \hat{L}^2_y\right] = \left[\hat{L}^2, \hat{L}^2_z\right] = 0 \nonumber \]

However the components do not commute themselves. An additional property of commuters that commute is that both quantities can be measured simultaneously. Thus, the magnitude of the angular momentum and ONE of the components (usually z) can be known at the same time however, NOTHING is known about the other components.

The physical quantities corresponding to operators that commute can be measured simultaneously to any precision.

 

Determine whether the following two operators commute:

\[\hat{K} = \alpha \displaystyle \int {[1]}^{[\infty]} d[x] \nonumber \]

and

\[\hat{H} = d/dx\nonumber \]

    Solution
    
    
Evaluate

    
\[\left[\hat{K},\hat{H}\right]\nonumber \]
    

 

Determine whether the following two operators commute:

\[\hat{I} = 5\nonumber \]

and

\[\hat{L} = \displaystyle \int_{[1]}^{[\infty]} d[x]\nonumber \]

    Solution
    
    
The identity operator, \( \hat{I} \) is a real number and commutes with everything. Thus, these two operators commute. We can also directly evaluate the commutator:

    
\[\left[\hat{I},\hat{L}\right]\nonumber \]

    
\[ \left[\hat{I},\hat{L}\right]\nonumber f(x) = 5 \displaystyle \int_{1}^{\infty} f(x) d(x) \nonumber - \displaystyle \int_{1}^{\infty} 5 f(x) d(x)\nonumber = 0 \nonumber \]
    

 

Show that the components of the angular momentum do not commute.

\[ \begin{align*} \hat{L}_x &= -i \hbar \left[ -\sin \left(\phi \dfrac {\delta} {\delta \theta} \right) - \cot (\Theta) \cos \left( \phi \dfrac {\delta} {\delta \phi} \right) \right] \\[4pt] \hat{L}_y &= -i \hbar \left[ \cos \left(\phi \dfrac {\delta} {\delta \theta} \right) - \cot (\Theta) \cos \left( \phi \dfrac {\delta} {\delta \phi} \right) \right] \\[4pt] \hat{L}_z &= -i\hbar \dfrac {\delta} {\delta\theta} \end{align*} \]

    Solution
    
    
This requires evaluating the following commucators:

    
\[\left[\hat{L}_z,\hat{L}_x\right] = i\hbar \hat{L}_y \nonumber \]

    
\[\left[\hat{L}_x,\hat{L}_y\right] = i\hbar \hat{L}_z \nonumber \]

    
\[\left[\hat{L}_y,\hat{L}_z\right] = i\hbar \hat{L}_x \nonumber \]
    

## References

    
- Gohberg, I. Basic Operator Theory; Birkhäuser: Boston, 2001
    
- McQuarrie, D.A. Quantum Chemistry, 2nd Edition; University Science Books:Sausalito, 2008
    
- Schechter, M. Operator Methods in Quantum Mechanics; Dover Publications, 2003


## 4.S: Postulates and Principles of Quantum Mechanics (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/04%3A_Postulates_and_Principles_of_Quantum_Mechanics/4.S%3A_Postulates_and_Principles_of_Quantum_Mechanics_(Summary)

- The state of a quantum system is completely specified by its wavefunction  \(\ket{\psi}\) .
    
- To every observable quantity in classical mechanics, there exists a  Hermitian quantum mechanical operator. For example:  kinetic energy in Classical Mechanics is  \[ \text{kinetic energy} = \dfrac{p^2}{2m} \tag{classical mechanics} \] and  in Quantum Mechanics is \[\text{kinetic energy} = \dfrac{\hat{p}^2}{2m} = -\frac{\hbar}{2m}\nabla^2. \tag{quantum mechanics} \]
    
- Observable quantities in quantum mechanics are eigenvalues of their corresponding operators:  \(\op{A}\ket{\phi_n} = A_n\ket{\phi_n}\) .
    
- The set of eigenfunctions of an operator are orthogonal:  \(\braket{\phi_n}{\phi_m} = \delta_{nm}\) . The Kronecker delta  \(\delta_{nm}\)  is 1 if  \(n = m\) , and zero otherwise. As a secondary point, the set of all eigenfunctions of an operator form a complete set. So if  \(\ket{\phi_n}\)  ( \(n = 0\) , 1, 2  \(\ldots\) ) are the set of eigenfunctions of an operator  \(\op{A}\) , then any other state in the same space can be expressed as a linear combination of these functions: \[\ket{\psi} = \sum_n c_n\ket{\phi_n}, \nonumber \] where  \(c_n\)  are complex numbers (the exact values are  \(c_n = \braket{\phi_n}{\psi}\) , as you can see by applying a projection operator on  \(\ket{\psi}\) ).
    
- If two operators do not commute, then their corresponding observables cannot be measured simultaneously to arbitrary precision. The most famous example is position and momentum:  \[[\op{x},\op{p}_x] = \op{x}\op{p}_x - \op{p}_x\op{x} = i\hbar, \nonumber \]  and as a result  \[\Delta p_x \Delta x \geq \hbar/2. \nonumber \]
