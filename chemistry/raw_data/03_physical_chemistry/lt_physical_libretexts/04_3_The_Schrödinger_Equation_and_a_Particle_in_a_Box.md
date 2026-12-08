# 3: The Schrödinger Equation and a Particle in a Box
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box


## 3.1: The Schrödinger Equation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.01%3A_The_Schrodinger_Equation

- To be introduced to the general properties of the Schrödinger equation and its solutions.

De Broglie’s doctoral thesis, defended at the end of 1924, created a lot of excitement in European physics circles. Shortly after it was published in the fall of 1925 Pieter Debye, Professor of Theoretical Physics at Zurich and Einstein's successor, suggested to Erwin Schrödinger that he give a seminar on de Broglie’s work. Schrödinger gave a polished presentation, but at the end Debye remarked that he considered the whole theory rather childish: why should a wave confine itself to a circle in space? It wasn’t as if the circle was a waving circular string, real waves in space diffracted and diffused, in fact they obeyed three-dimensional wave equations, and that was what was needed. This was a direct challenge to Schrödinger, who spent some weeks in the Swiss mountains working on the problem and constructing his equation. There is no rigorous derivation of Schrödinger’s equation from previously established theory, but it can be made very plausible by thinking about the connection between light waves and photons, and construction an analogous structure for de Broglie’s waves and electrons (and later, other particles).

## The Schrödinger Equation: A Better Approach

While the Bohr model is able to predict the allowed energies of any single-electron atom or cation, it by no means, a general approach. Moreover, it relies heavily on classical ideas, clumsily grafting quantization onto an essentially classical picture, and therefore, provides no real insights into the true quantum nature of the atom. Any rule that might be capable of predicting the allowed energies of a quantum system must also account for the wave-particle duality and implicitly include a wave-like description for particles. Nonetheless, we will attempt a heuristic argument to make the result at least plausible. In classical electromagnetic theory, it follows from Maxwell's equations that each component of the electric and magnetic fields in vacuum is a solution of the 3-D wave equation for electromagnetic waves:

\[\nabla^2 \Psi(x,y,z,t) -\dfrac{1}{c^2}\dfrac{\partial ^2 \Psi(x,y,z,t) }{\partial t^2}=0\label{3.1.1} \]

The wave equation in Equation \(\ref{3.1.1}\) is the three-dimensional analog to the wave equation presented earlier (Equation 2.1.1) with the velocity fixed to the known speed of light: \(c\). Instead of a partial derivative \(\dfrac{\partial^2}{\partial x^2}\) in one dimension, the Laplacian (or "del-squared") operator is introduced:

\[\nabla^2=\dfrac{\partial^2}{\partial x^2}+\dfrac{\partial^2}{\partial y^2}+\dfrac{\partial^2}{\partial z^2}\label{3.1.2} \]

Corresponding, the solution to this 3D equation wave equation is a function of four independent variables: \(x\), \(y\), \(z\), and \(t\) and is generally called the wavefunction \(\psi\).

We will attempt now to create an analogous equation for de Broglie's matter waves. Accordingly, let us consider a only 1-dimensional wave motion propagating in the x-direction. At a given instant of time, the form of a wave might be represented by a function such as

\[\Psi(x)=f\left(\dfrac {2\pi x}{ \lambda}\right)\label{3.1.3} \]

where \(f(\theta)\) represents a sinusoidal function such as \(\sin\theta\), \(\cos\theta\), \(e^{i\theta}\), \(e^{-i\theta}\) or some linear combination of these. The most suggestive form will turn out to be the complex exponential, which is related to the sine and cosine by Euler's formula

\[e^{\pm i\theta}=\cos\theta \pm i \sin\theta \label{3.1.4} \]

Each of the above is a periodic function, its value repeating every time its argument increases by \(2\pi\). This happens whenever \(x\) increases by one wavelength \(\lambda\). At a fixed point in space, the time-dependence of the wave has an analogous structure:

\[T(t)=f(2\pi\nu t)\label{3.1.5} \]

where \(\nu\) gives the number of cycles of the wave per unit time. Taking into account both \(x\) and \(t\) dependence, we consider a wavefunction of the form

\[\Psi(x,t)=exp\left[2\pi i\left(\dfrac{x}{\lambda}-\nu t\right)\right]\label{3.1.6} \]

representing waves traveling from left to right. Now we make use of the Planck formula (\(E=h\nu\)) and de Broglie formulas (\(p=\frac{h}{\lambda}\)) to replace \(\nu\) and \(\lambda\) by their particle analogs. This gives

\[\Psi(x,t)=\exp \left[\dfrac{i(px-Et)}{\hbar} \right] \label{3.1.7} \]

where

\[\hbar \equiv \dfrac{h}{2\pi}\label{3.1.8} \]

Since Planck's constant occurs in most formulas with the denominator \(2\pi\), the \(\hbar\) symbol was introduced by Paul Dirac. Equation \(\ref{3.1.5}\) represents in some way the wavelike nature of a particle with energy \(E\) and momentum \(p\). The time derivative of Equation \(\ref{3.1.7}\) gives

\[\dfrac{\partial\Psi}{\partial t} = -\left(\dfrac{iE}{\hbar} \right ) \exp \left[\dfrac{i(px-Et)}{\hbar} \right]\label{3.1.9} \]

Thus from a simple comparison of Equations \(\ref{3.1.7}\) and \(\ref{3.1.9}\)

\[i\hbar\dfrac{\partial\Psi}{\partial t} = E\Psi\label{3.1.10} \]

or analogously differentiation of Equation \(\ref{3.1.9}\) with respect to \(x\)

\[-i\hbar\dfrac{\partial\Psi}{\partial x} = p\Psi\label{3.1.11} \]

and then the second derivative

\[-\hbar^2\dfrac{\partial^2\Psi}{\partial x^2} = p^2\Psi\label{3.1.12} \]

The energy and momentum for a nonrelativistic free particle (i.e., all energy is kinetic with no potential energy involved) are related by

\[E=\dfrac{1}{2}mv^2=\dfrac{p^2}{2m}\label{3.1.13} \]

Substituting Equations \(\ref{3.1.12}\) and \(\ref{3.1.10}\) into Equation \(\ref{3.1.13}\) shows that \(\Psi(x,t)\) satisfies the following partial differential equation

\[i\hbar\dfrac{\partial\Psi}{\partial t}=-\dfrac{\hbar^2}{2m}\dfrac{\partial^2\Psi}{\partial x^2}\label{3.1.14} \]

Equation \(\ref{3.1.14}\) is the applicable differential equation describing the wavefunction of a free particle that is not bound by any external forces or equivalently not in a region where its potential energy \(V(x,t)\) varies.

For a particle with a non-zero potential energy \(V(x)\), the total energy \(E\) is then a sum of kinetics and potential energies

\[E=\dfrac{p^2}{2m}+V(x)\label{3.1.15} \]

we postulate that Equation \(\ref{3.1.3}\) for matter waves can be generalized to

\[ \underbrace{ i\hbar\dfrac{\partial\Psi(x,t)}{\partial t}=\left[-\dfrac{\hbar^2}{2m}\dfrac{\partial^2}{\partial x^2}+V(x)\right]\Psi(x,t) }_{\text{time-dependent Schrödinger equation in 1D}}\label{3.1.16} \]

For matter waves in three dimensions, Equation \(\ref{3.1.6}\) is then expanded 

\[ \underbrace{ i\hbar\dfrac{\partial}{\partial t}\Psi(\vec{r},t)=\left[-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r})\right]\Psi(\vec{r},t)}_{\text{time-dependent Schrödinger equation in 3D}}\label{3.1.17} \]

Here the potential energy and the wavefunctions \(\Psi\) depend on the three space coordinates \(x\), \(y\), \(z\), which we write for brevity as \(\vec{r}\). Notice that the potential energy is assumed to depend on position only and not time (i.e., particle motion). This is applicable for conservative forces that a potential energy function \(V(\vec{r})\) can be formulated.

 

The three second derivatives in parentheses together are called the Laplacian operator, or del-squared,

\[\begin{align} \nabla^2 &= \nabla \cdot \nabla \nonumber\\[4pt] &= \left ( \frac {\partial ^2}{\partial x^2} + \dfrac {\partial ^2}{\partial y^2} + \dfrac {\partial ^2}{\partial z^2} \right ) \label {3-20} \end{align} \]

with the del operator,

\[\nabla = \left ( \vec {x} \frac {\partial}{\partial x} + \vec {y} \frac {\partial}{\partial y} + \vec {z} \frac {\partial }{\partial z} \right ) \label{3-21} \]

Remember from basic calculus that when the del operator is direclty operates on a field (e.g, \(\nabla f(x,y,x)\), it denotes the gradient (i.e, the locally steepest slope) of the field. The symbols with arrows in Equation \ref{3-21} are unit vectors.

Equation \(\ref{3.1.17}\) is the time-dependent Schrödinger equation describing the wavefunction amplitude \(\Psi(\vec{r}, t)\) of matter waves associated with the particle within a specified potential \(V(\vec{r})\). Its formulation in 1926 represents the start of modern quantum mechanics (Heisenberg in 1925 proposed another version known as matrix mechanics).

For conservative systems, the energy is a constant, and the time-dependent factor from Equation \(\ref{3.1.7}\) can be separated from the space-only factor (via the Separation of Variables technique discussed in Section 2.2)

\[\Psi(\vec{r},t)=\psi(\vec{r})e^{-iEt / \hbar}\label{3.1.18} \]

where \(\psi(\vec{r})\) is a wavefunction dependent (or time-independent) wavefuction that only depends on space coordinates. Putting Equation \(\ref{3.1.18}\) into Equation \(\ref{3.1.17}\) and cancelling the exponential factors, we obtain the time-independent Schrödinger equation:

\[ \textcolor{red}{ \underbrace{\left[-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r})\right]\psi(\vec{r})=E\psi(\vec{r})} _{\text{time-independent Schrödinger equation}}} \label{3.1.19} \]

The overall form of the Equation \(\ref{3.1.19}\) is not unusual or unexpected as it uses the principle of the conservation of energy. Most of our applications of quantum mechanics to chemistry will be based on this equation (with the exception of spectroscopy). The terms of the time-independent Schrödinger equation can then be interpreted as total energy of the system, equal to the system kinetic energy plus the system potential energy. In this respect, it is just the same as in classical physics.

 

Notice that the wavefunctions used with the time-independent Schrödinger equation (i.e., \(\psi(\vec{r})\)) do not have explicit \(t\) dependences like the wavefunctions of time-dependent analog in Equation \(\ref{3.1.17}\) (i.e., \(\Psi(\vec{r},t)\)). That does not imply that there is no time dependence to the wavefunction. Equation \ref{3.1.18} argues that the time-dependent (i.e., full spatial and temporal) wavefunction (\(\Psi(\vec{r},t)\)) differs from from the time-independent (i.e., spatial only) wavefunction \(\psi(\vec{r})\) by a "phase factor" of constant magnitude. Using the Euler relationship in Equation \ref{3.1.4}, the total wavefunction above can be expanded

\[\Psi(\vec{r},t)=\psi(\vec{r})\left(\cos \dfrac{Et}{\hbar} - i \, \sin \dfrac{Et}{\hbar} \right) \label{eq30} \]

This means the total wavefunction has a complex behavior with a real part and an imaginary part. Moreover, using the trigonometry identity \(\sin (\theta) = \cos (\theta - \pi/2)\) Equation \ref{eq30} can further simplified to

\[\Psi(\vec{r},t)=\psi(\vec{r})\cos \left(\dfrac{Et}{\hbar} \right) - i \psi(\vec{r})\cos \left(\dfrac{Et}{\hbar} - \dfrac{\pi}{2} \right) \nonumber \]

This shows that both the real and the imaginary components of the total wavefunction oscillate, the imaginary part of the total wavefunction oscillates out of phase by \(\frac{\pi}{2}\) with respect to the real part.

Note that while all wavefunctions have a time-dependence, that dependence may not impact in simple quantum problems as the next sections discuss and can often be ignored.

Before we embark on this, however, let us pause to comment on the validity of quantum mechanics. Despite its weirdness, its abstractness, and its strange view of the universe as a place of randomness and unpredictability, quantum theory has been subject to intense experimental scrutiny. It has been found to agree with experiments to better than \(10^{-10}\%\) for all cases studied so far. When the Schrödinger Equation is combined with a quantum description of the electromagnetic field, a theory known as quantum electrodynamics, the result is one of the most accurate theories of matter that has ever been put forth. Keeping this in mind, let us forge ahead in our discussion of the quantum universe and how to apply quantum theory to both model and real situations.


## 3.2: Linear Operators in Quantum Mechanics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.02%3A_Linear_Operators_in_Quantum_Mechanics

- Classical-Mechanical quantities are represented by linear operators in Quantum Mechanics
    
- Understand that "algebra" of scalars and functions do not always to operators (specifically the commutative property)

The bracketed object in the time-independent Schrödinger Equation (in 1D)

\[ \left[-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r})\right]\psi(\vec{r})=E\psi(\vec{r}) \label{3.1.19} \]

is called an operator. An operator is a generalization of the concept of a function applied to a function. Whereas a function is a rule for turning one number into another, an operator is a rule for turning one function into another. For the time-independent Schrödinger Equation, the operator of relevance is the Hamiltonian operator (often just called the Hamiltonian) and is the most ubiquitous operator in quantum mechanics.

\[ \hat{H} = -\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r}) \nonumber \]

We often (but not always) indicate that an object is an operator by placing a 'hat' over it, eg, \(\hat{H}\). So time-independent Schrödinger Equation can then be simplified from Equation \ref{3.1.19} to

\[ \hat{H} \psi(\vec{r}) = E\psi(\vec{r}) \label{simple} \]

Equation \ref{simple} says that the Hamiltonian operator operates on the wavefunction to produce the energy, which is a scalar (i.e., a number, a quantity and observable) times the wavefunction. Such an equation, where the operator, operating on a function, produces a constant times the function, is called an eigenvalue equation. The function is called an eigenfunction, and the resulting numerical value is called the eigenvalue. Eigen here is the German word meaning self or own. We will discuss this in detail in later Sections.

## Fundamental Properties of Operators

Most properties of operators are straightforward, but they are summarized below for completeness.

    
- The sum and difference of two operators \(\hat{A} \) and \(\hat{B}\) are given by \[ (\hat{A} \pm \hat{B}) f = \displaystyle \hat{A} f \pm \hat{B} f \nonumber \]
    
- The product of two operators is defined by \[ \hat{A} \hat{B} f \equiv \hat{A} [ \hat{B} f ] \nonumber \]
    
- Two operators are equal if \[\hat{A} f = \hat{B} f \nonumber \] for  all  functions \(f\).
    
- The identity operator \(\hat{1}\) does nothing (or multiplies by 1) \[ {\hat 1} f = f \nonumber \]
    
- The \(n\)-th power of an operator \(\hat{A}^n \) is defined as \(n\) successive applications of the operator, e.g. \[ \hat{A}^2 f = \hat{A} \hat{A} f \nonumber \]
    
- The  associative law  holds for operators \[ \hat{A}(\hat{B}\hat{C}) = (\hat{A}\hat{B})\hat{C} \nonumber \]
    
- The  commutative law  does  not  generally hold for operators. In general, but not always, \[ \hat{A} \hat{B} \neq \hat{B}\hat{A}. \label{comlaw} \]

To help identify if the inequality in Equation \ref{comlaw} holds for any two specific operators, we define the commutator.

 

It is convenient to define the commutator of \(\hat{A} \) and \(\hat{B} \)

\[ [\hat{A}, \hat{B}] \equiv \hat{A} \hat{B} - \hat{B} \hat{A} \nonumber \]

If \(\hat{A} \) and \(\hat{B} \) commute, then

\[[\hat{A} ,\hat{B} ] = 0. \nonumber \]

If the commutator is not zero, the order of operating matters and the operators are said to "not commute." Moreover, this property applies

\[[\hat{A} ,\hat{B} ] = - [\hat{B} ,\hat{A} ]. \nonumber \]

## Linear Operators

The action of an operator that turns the function \(f(x)\) into the function \(g(x)\) is represented by

\[\hat{A}f(x)=g(x)\label{3.2.1} \]

The most common kind of operator encountered are linear operators which satisfies the following two conditions:

\[ \underset{\text{Condition A}}{\hat{O}(f(x)+g(x)) = \hat{O}f(x)+\hat{O}g(x)} \label{3.2.2a} \]

and

\[\underset{\text{Condition B}}{\hat{O}cf(x) = c \hat{O}f(x)} \label{3.2.2b} \]

where

    
- \(\hat{O}\) is a linear operator,
    
- \(c\) is a constant that can be a complex number (\(c = a + ib\)), and
    
- \(f(x)\) and \(g(x)\) are functions of \(x\)

If an operator fails to satisfy either Equations \(\ref{3.2.2a}\) or \(\ref{3.2.2b}\) then it is not a linear operator.

 

Is this operator \(\hat{O} = -i \hbar \dfrac{d}{dx} \) linear?

###### Solution

To confirm is an operator is linear, both conditions in Equation \(\ref{3.2.2b}\) must be demonstrated.

Condition A (Equation \(\ref{3.2.2a}\)):

\[\hat{O}(f(x)+g(x)) = -i \hbar \dfrac{d}{dx} \left( f(x)+g(x)\right) \nonumber \]

From basic calculus, we know that we can use the sum rule for differentiation

\[ \begin{align*} \hat{O}(f(x)+g(x)) &= -i \hbar \dfrac{d}{dx} f(x) - i \hbar \dfrac{d}{dx} g(x) \\[4pt] &= \hat{O}f(x)+\hat{O}g(x) \;\;\; \checkmark \end{align*} \]

Condition A is confirmed. Does Condition B (Equation \(\ref{3.2.2b}\)) hold?

\[\hat{O}cf(x) = -i \hbar \dfrac{d}{dx} c f(x) \nonumber \]

Also from basic calculus, this can be factored out of the derivative

\[\begin{align*}\hat{O}cf(x) &= - c i \hbar\dfrac{d}{dx} f(x) \\[4pt] &= c \hat{O}f(x) \;\;\; \checkmark \end{align*} \]

Yes. This operator is a linear operator (this is the linear momentum operator).

 

Confirm if the square root operator \(\sqrt{f(x)}\) linear or not?

    Answer
    
    
To confirm is an operator is linear, both conditions in Equations \ref{3.2.2a} and \ref{3.2.2b} must be demonstrated. Let's look first at Condition B.

    
Does Condition B (Equation \(\ref{3.2.2b}\)) hold?

    
\[\hat{O}cf(x) = c\hat{O}{ f(x) } \nonumber \]

    
\[ \sqrt{c f(x) } \neq c\sqrt{f(x)} \nonumber \]

    
Condition B does not hold, therefore the square root operator is not linear.
    

The most operators encountered in quantum mechanics are linear operators.

## Hermitian Operators

An important property of operators is suggested by considering the Hamiltonian for the particle in a box:

\[\hat{H}=-\dfrac{\hbar^2}{2m}\frac{d^2}{dx^2} \nonumber \]

Let \(f(x)\) and \(g(x)\) be arbitrary functions which obey the same boundary values as the eigenfunctions of \(\hat{H}\) (e.g., they vanish at \(x = 0\) and \(x = a\)). Consider the integral

\[\int_0^a \! f(x) \, \hat{H} \, g(x) \, \mathrm{d}x =-\frac{\hbar^2}{2m} \int_0^a \! f(x) \, g''(x) \, \mathrm{d}x \nonumber \]

Now, using integration by parts,

\[\int_0^a \! f(x) \, g''(x) \, \mathrm{d}x = - \int_0^a \! f'(x) \, g'(x) \, \mathrm{d}x + \, f(x) \, g'(x) \Big|_0^a \label{3} \]

The boundary terms vanish by the assumed conditions on \(f\) and \(g\). A second integration by parts transforms Equation \(\ref{3}\) to

\[\int_0^a \! f''(x) \, g(x) \, \mathrm{d}x \, - \, f'(x) \, g(x) \Big|_0^a \nonumber \]

It follows therefore that

\[\int_0^a \! f(x) \, \hat{H} \, g(x) \, \mathrm{d}x=\int_0^a g(x) \, \hat{H} \, f(x) \, \mathrm{d}x \nonumber \]

An obvious generalization for complex functions will read

\[\int_0^a \! f^*(x) \, \hat{H} \, g(x) \, \mathrm{d}x=\left(\int_0^a g^*(x) \, \hat{H} \, f(x) \, \mathrm{d}x\right)^* \nonumber \]

In mathematical terminology, an operator \(\hat{A}\) for which

\[\int \! f^* \, \hat{A} \, g \, \mathrm{d}\tau=\left(\int \! g^* \, \hat{A} \, f \, \mathrm{d}\tau\right)^* \nonumber \]

for all functions \(f\) and \(g\) which obey specified boundary conditions is classified as Hermitian or self-adjoint. Evidently, the Hamiltonian is a Hermitian operator. It is postulated that all quantum-mechanical operators that represent dynamical variables are Hermitian. The term is also used for specific times of matrices in linear algebra courses.

All quantum-mechanical operators that represent dynamical variables are Hermitian.


## 3.3: The Schrödinger Equation is an Eigenvalue Problem
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.03%3A_The_Schrodinger_Equation_is_an_Eigenvalue_Problem

- To recognize that each quantum mechanical observable is determined by solve by an eigenvalue problem with different operators for different observable
    
- Confirm if a specific wavefunction is an eigenfunction of a specific operation and extract the corresponding obserable (the eigenvalue)
    
- To recognize that the Schrödinger equation, just like all measurable, is also an eigenvalue problem with the eigenvalue ascribed to total energy
    
- Identity and manipulate several common quantum mechanical operators

As per the definition, an operator acting on a function gives another function, however a special case occurs when the generated function is proportional to the original

\[\hat{A}\psi \propto \psi\label{3.3.1a} \]

This case can be expressed in terms of a equality by introducing a proportionality constant \(k\)

\[\hat{A}\psi = k \psi\label{3.3.1b} \]

Not all functions will solve an equation like in Equation \ref{3.3.1b}. If a function does, then \(\psi\) is known as an eigenfunction and the constant \(k\) is called its eigenvalue (these terms are hybrids with German, the purely English equivalents being "characteristic function" and "characteristic value", respectively). Solving eigenvalue problems are discussed in most linear algebra courses.

In quantum mechanics, every experimental measurable \(a\) is the eigenvalue of a specific operator (\(\hat{A}\)):

\[\hat{A} \psi=a \psi \label{3.3.2a} \]

The \(a\) eigenvalues represents the possible measured values of the \(\hat{A}\) operator. Classically, \(a\) would be allowed to vary continuously, but in quantum mechanics, \(a\) typically has only a sub-set of allowed values (hence the quantum aspect). Both time-dependent and time-independent Schrödinger equations are the best known instances of an eigenvalue equations in quantum mechanics, with its eigenvalues corresponding to the allowed energy levels of the quantum system.

\[ { \left[-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r})\right]\psi(\vec{r})=E\psi(\vec{r})} \label{3.3.3} \]

The object on the left that acts on \(\psi (x)\) is an example of an operator. 

\[ \left[-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r})\right] \label{3.3.4} \]

In effect, what is says to do is "take the second derivative of \(\psi (x)\), multiply the result by \(-(\hbar^2 /2m)\) and then add \(V(x)\psi (x)\) to the result of that." Quantum mechanics involves many different types of operators. This one, however, plays a special role because it appears on the left side of the Schrödinger equation. It is called the Hamiltonian operator and is denoted as 

\[\hat{H}=-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r}) \label{3.3.5} \]

Therefore, the time-dependent Schrödinger equation can be (and it more commonly) written as 

\[\hat{H} \psi (x,t) = i \hbar \dfrac{\partial}{\partial t} \psi(x,t) \label{3.3.6a} \]

and the time-independent Schrödinger equation

\[\hat{H}\psi (x)=E \psi (x) \label{3.3.6b} \]

Note that the functional form of Equation \ref{3.3.6b} is the same as the general eigenvalue equation in Equation \ref{3.3.1b} where the eigenvalues are the (allowed) total energies (\(E\)).

The Hamiltonian, named after the Irish mathematician Hamilton, comes from the formulation of Classical Mechanics that is based on the total energy, \(H = T + V\), rather than Newton's second law, \(F = ma\). Equation \(\ref{3.3.6b}\) says that the Hamiltonian operator operates on the wavefunction to produce the energy \(E\), which is a scalar (e.g., expressed in Joules) times the wavefunction.

 

Note that \(\hat{H}\) is derived from the classical energy \(p^2 /2m+V(x)\) simply by replacing \(p \rightarrow -i\hbar(d/dx)\). This is an example of the Correspondence Principle initially proposed by Niels Bohr that states that the behavior of systems described by quantum theory reproduces classical physics in the limit of large quantum numbers.

It is a general principle of Quantum Mechanics that there is an operator for every physical observable. A physical observable is anything that can be measured. If the wavefunction that describes a system is an eigenfunction of an operator, then the value of the associated observable is extracted from the eigenfunction by operating on the eigenfunction with the appropriate operator. The value of the observable for the system is then the eigenvalue, and the system is said to be in an eigenstate. Equation \(\ref{3.3.6b}\) states this principle mathematically for the case of energy as the observable. If the wavefunction is not the eigenfunction of the operation, then the measurement will give an eigenvalue (by definition), but not necessarily the same one for each measurement (this will be discussed in more detail in later section).

## Common Operators

Although we could theoretically come up with an infinite number of operators, in practice there are a few which are much more important than any others.

    
- Linear Momentum:

The linear momentum operator of a particle moving in one dimension (the \(x\)-direction) is

\[\hat p_x = -i \hbar \dfrac{\partial}{\partial x} \label{3.3.7} \]

and can be generalized in three dimensions:

\[ \hat {\vec{p}} = -i \hbar \nabla \label{3.3.8} \]

    
- Position

The position operator of a particle moving in one dimension (the \(x\)-direction) is

\[\hat x = x \label{3.3.9D} \]

and can be generalized in three dimensions:

\[ \hat {\vec{r}} = \vec{r} \label{3.3.10D} \]

where \({\vec{r}} = (x,y,z)\).

    
- Kinetic Energy

Classically, the kinetic energy of a particle moving in one dimension (the \(x\)-direction), in terms of momentum, is

\[KE_{classical}= \dfrac{p_x^2}{2m} \label{3.3.9} \]

Quantum mechanically, the corresponding kinetic energy operator is

\[ \hat {KE}_{quantum}= -\dfrac{\hbar^2}{2m} \dfrac{\partial^2}{\partial x^2}\label{3.3.10} \]

and can be generalized in three dimensions:

\[ \hat {KE}_{quantum}= -\dfrac{\hbar^2}{2m} \nabla^2 \label{3.3.11} \]

    
- Angular Momentum:

Angular momentum requires a more complex discussion, but is the cross product of the position operator \(\hat{\vec{r}}\) and the momentum operator \(\hat p\)

\[ \hat {\vec{L}} = -i \hbar ( \vec{r} \times \nabla) \label{3.3.12} \]

    
- Hamiltonian:

The Hamiltonian operator corresponds to the total energy of the system

\[\hat {H} = - \dfrac{\hbar^2}{2m} \dfrac{{\partial}^2}{{\partial x}^2} + V(x) \label{3.3.13} \]

and it represents the total energy of the particle of mass \(m\) in the potential \(V(x)\). The Hamiltonian in three dimensions is

\[\hat{H}=-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec{r}) \label{3.3.5a} \]

    
- Total Energy:

The energy operator from the time-dependent Schrödinger equation

\[ i \hbar \dfrac{\partial}{\partial t} \Psi(x,t)= \hat {H}\Psi(x,t) \label{3.3.14} \]

The right hand side of Equation \(\ref{3.3.5}\) is the Hamiltonian Operator. In addition determining system energies, the Hamiltonian operator dictates the time evolution of the wavefunction

\[ \hat {H} \Psi(x,t) = i \hbar \dfrac{\partial \Psi(x,t)}{\partial t} \label{3.3.15} \]

This aspect will be discussed in more detail elsewhere.

## Eigenstate, Eigenvalues, Wavefunctions, Measurables, and Observables

In general, the wavefunction gives the "state of the system" for the system under discussion. It stores all the information available to the observer about the system. Often in discussions of quantum mechanics, the terms eigenstate and wavefunction are used interchangeably. The term eigenvalue is used to designate the value of measurable quantity associated with the wavefunction.

    
- If you want to measure the energy of a particle, you have to operate on the wavefunction with the Hamiltonian operator (Equation \ref{3.3.5}).
    
- If you want to measure the momentum of a particle, you have to operate on wavefunction with the momentum operator (Equation \ref{3.3.7}).
    
- If you want to measure the position of a particle, you have to operate on wavefunction with the position operator (Equation \ref{3.3.9D}).
    
- If you want to measure the kinetic energy of a particle, you have to operate on wavefunction with the kinetic energy operator (Equation \ref{3.3.10}).

When discussing the eigenstates of the Hamiltonian (\(\hat{H}\)), the associated eigenvalues represent energies and within the context of the momentum operators, the associated eigenvalues refer to the momentum of the particle. However, not all wavefunctions (\(\psi\)) are eigenstates of an operator (\(\phi\)) – and if they are not, they can be usually be written as superpositions of eigenstates.

\[\psi = \sum_i c_i \phi_i \nonumber \]

This will be discussed in more detail in later sections.

While the wavefunction may not be the eigenstate of an observable, when that operator operates on that wavefunction, the wavefunction becomes an eigenstate of that observable and only eigenvalues can be observed. Another way to say this is that the wavefunction "collapses" into an eigenstate of the observable. Because quantum mechanical operators have different forms, their associated eigenstates are similarly often (i.e., most of the time) different. For example, when a wavefunction is an eigenstate of total energy, it will not be an eigenstate of momentum.

If a wavefunction is an eigenstate of one operator, (e.g., momentum), that state is not necessarily an eigenstate of a different operator (e.g., energy), although not always.

The wavefunction immediately after a measurement is an eigenstate of the operator associated with this measurement. What happens to the wavefunction after the measurement is a different topic.

 

Confirm that the following wavefunctions are eigenstates of linear momentum and kinetic energy (or neither or both):

    
- \(\psi = A \sin(ax)\)
    
- \(\psi = N e^{-ix/\hbar}\)

###### Strategy

This question is asking if the eigenvalue equation holds for the operators and these wavefunctions. This is just asking if these wavefunctions are solutions to Equation \ref{3.3.1b} using the operators in Equations \ref{3.3.7} and \ref{3.3.10}, i.e., are these equations true:

\[\hat p_x \psi = p_x \psi \label{ex1} \]

\[\hat {KE} \psi = KE \psi \label{ex2} \]

where \(p_x\) and \(KE\) are the measurables (eigenvalues) for these operators.

###### Solution a

Let's evaluate the left side of the linear momentum eigenvalue problem (Equation \ref{ex1})

\[ -i \hbar \dfrac{\partial}{\partial x} A \sin(ax) = -i \hbar Aa \cos(ax) \nonumber \]

and compare to the the right side of Equation \ref{ex1}

\[ p_x A\sin(ax) \nonumber \]

These are not the same so this wavefunction is not an eigenstate of momentum.

Let's look at the left side of the kinetic energy eigenvalue problem (Equation \ref{ex2})

\[ \begin{align*} -\dfrac{\hbar^2}{2m} \dfrac{\partial^2}{\partial x^2} A \sin(ax) &= -\dfrac{\hbar^2}{2m} \dfrac{\partial}{\partial x} Aa \cos(ax) \\[4pt] &= +\dfrac{\hbar^2}{2m} Aa^2 \sin(ax) \end{align*} \nonumber \]

and compare to the right side

\[ KE A\sin(ax) \nonumber \]

These are same, so this specific wavefunction is an eigenstate of kinetic energy. Moreover, the measured kinetic energy will be

\[KE = +\dfrac{\hbar^2}{2m} a^2 \nonumber \]

###### Solution b

Let's look at the left side of Equation \ref{ex1} for linear momentum

\[ -i \hbar \dfrac{\partial}{\partial x} N e^{-ix/\hbar} = -N e^{-ix/\hbar} \nonumber \]

and the right side of Equation \ref{ex1}

\[ p_x N e^{-ix/\hbar} \nonumber \]

These are the same so this wavefunction is an eigenstate of momentum with momentum \(p_x = -N\).

Let's look at the left side of Equation \ref{ex2} for kinetic energy

\[ \begin{align*} -\dfrac{\hbar^2}{2m} \dfrac{\partial^2}{\partial x^2} N e^{-ix/\hbar} &= + i \dfrac{\hbar}{2m} \dfrac{\partial}{\partial x} N e^{-ix/\hbar} \\[4pt] &= + \dfrac{1}{2m} N e^{-ix/\hbar} \end{align*} \nonumber \]

and the right side

\[ KE N e^{-ix/\hbar} \nonumber \]

These are same so this wavefunction is an eigenstate of kinetic energy. And the measured kinetic energy will be

\[KE = \dfrac{1}{2m} \nonumber \]

This wavefunction is an eigenstate of both momentum and kinetic energy.

 

Are \(\psi = M e^{-bx}\) functions eigenstates of linear momentum and kinetic energy (or neither or both)?

    Answer
    
    
\(\psi\) is an eigenstate of linear momentum with a eigenvalue of \(bi\hbar\) and also an eigenstate of kinetic energy with an eigenvalue of \(b^2\).


## 3.4: Wavefunctions Have a Probabilistic Interpretation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.04%3A_Wavefunctions_Have_a_Probabilistic_Interpretation

- To understand that wavefunctions can have probabilistic interpretations.
    
- To calculate the probabilities directly from a wavefunctions

For a single-particle system, the wavefunction \(\Psi(\vec{r},t)\), or \(\psi(\vec{r})\) for the time-independent case, represents the amplitude of the still vaguely defined matter waves. Since wavefunctions can in general be complex functions, the physical significance cannot be found from the function itself because the \(\sqrt {-1}\) is not a property of the physical world. Rather, the physical significance is found in the product of the wavefunction and its complex conjugate, i.e. the absolute square of the wavefunction, which also is called the square of the modulus (also called absolute value).

\[ \begin{align} P(\vec{r},t) &= \Psi^*(\vec{r},t) \Psi(\vec{r},t) \\[4pt] &= {|\Psi(\vec{r},t)|}^2 \label {3.4.1} \end{align} \]

where \(\vec{r}\) is a vector \((x, y, z)\) specifying a point in three-dimensional space. The square is used, rather than the modulus itself, just like the intensity of a light wave depends on the square of the electric field.

Born proposed in 1926, the most commonly accepted interpretation of the wavefunction that the square of the modulus (Equation \(\ref{3.4.1}\)) is proportional to the probability density (probability per unit volume) that the electron is in the volume \(d\tau\) located at \(r_i\). Since the wavefunction represents the wave properties of matter, the probability amplitude \(P(x,t)\) will also exhibit wave-like behavior. Probability density is the three-dimensional analog of the diffraction pattern that appears on the two-dimensional screen in the double-slit diffraction experiment for electrons. The idea that we can understand the world of atoms and molecules only in terms of probabilities is disturbing to some, who are seeking more satisfying descriptions through ongoing research.

The Born interpretation therefore calls the wavefunction the probability amplitude, the absolute square of the wavefunction is called the probability density, and the probability density times a volume element in three-dimensional space (\(d\tau\)) is the probability \(P\)

The probability that a single quantum particle moving in one spatial dimension will be found in a region \(x\in[a,b]\) if a measurement of its location is performed is

\[P(x\in[a,b])=\int_{a}^{b}|\psi (x)|^2 dx \label{3.4.2} \]

In three dimensions, Equation \(\ref{3.4.2}\) is represented differently

\[P(x \in[a,b])=\int_{V}|\psi (\vec{\tau})|^2 d\tau \label{3.4.3} \]

This integration extends over a specified volume (\(V\)) with the symbol \(d\tau\) designating the appropriate volume element (including a Jacobian) of the coordinate system adopted:

    
- Cartesian: \[d\tau = dx\,dy\,dz \nonumber \]
    
- Spherical: \[d\tau = r^2 \sin \phi \,dr\, dθ \,d \phi \nonumber \]
    
- Cylindrical: \[d\tau = r \,dr\, d \phi \,dz. \nonumber \]

For rectilinear Cartesian space, Equation \(\ref{3.4.3}\) can be is expanded with dimension explicitly indicated

\[P(x \in[a,b])=\int_{a_x}^{b_x} \int_{a_y}^{b_y} \int_{a_z}^{b_z}|\psi (x,y,z)|^2 dx\,dy\,dz \label{3.4.4} \]

where the limits of integration are selected to encompass the volume \(V\) of consideration.

The Born interpretation (Equation \ref{3.4.1}) of relating the wavefunction to probability forces certain demands on its mathematical behavior of wavefunctions and not any mathematical function can be a valid wavefunction.

 

    
- The wavefunction must be a  single-valued function  of all its coordinates, since the probability density ought to be  uniquely determined  at each point in space.
    
- The wavefunction should be both  finite  as an infinite probability has no meaning.
    
- The wavefunction should be  continuous everywhere , as expected for a physically-meaningful probability density.

The conditions that the wavefunction be single-valued, finite and continuous--in short, "well behaved"-- lead to restrictions on solutions of the Schrödinger equation such that only certain values of the energy and other dynamical variables are allowed. This is called quantization and is in the feature that gives quantum mechanics its name.

It is important to note that this interpretation implies the wavefunction does not mean the particle is distributed over a large region as a sort of "charge cloud". The wavefunction is used to describe the electron motion that behaves like waves and satisfies a wave equation. This is akin to how a grade distribution in a large class does not represent a smearing of grades for a single student, but only makes sense when taking into account that the distribution is the result of many measurables (e.g., student performances).

 

Show that the square of the modulus of \(\Psi(\vec{r},t) = \psi(\vec{r}) e^{-iωt}\) is time independent. What insight regarding stationary states do you gain from this proof?

 

According to the Born interpretation, what is the physical significance of \(e\psi^*(r_0)(r_0)d\tau\)?


## 3.5: The Energy of a Particle in a Box is Quantized
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.05%3A_The_Energy_of_a_Particle_in_a_Box_is_Quantized

- Solve the particle-in-a-box model used to describing a trapped particle in 1 D well
    
- Characterize the particle-in-a-box eigenstates (i.e., wavefunctions) and the eigenenergies as a function of the quantum number
    
- Demonstrate that the eigenstates are orthogonal

The particle in the box model system is the simplest non-trivial application of the Schrödinger equation, but one which illustrates many of the fundamental concepts of quantum mechanics. For a particle moving in one dimension (again along the x- axis), the Schrödinger equation can be written

\[-\dfrac{\hbar^2}{2m}\psi {}''(x)+ V (x)\psi (x) = E \psi (x) \nonumber \]

Assume that the particle can move freely between two endpoints \(x = 0\) and \(x = L\), but cannot penetrate past either end. This is equivalent to a potential energy dependent on \(x\) with

\[V(x)=\begin{cases}

0 & 0\leq x\leq L \\

\infty & x< 0 \; and\; x> L \end{cases} \nonumber \]

This potential is represented in Figure 3.5.1 . The infinite potential energy constitutes an impenetrable barrier since the particle would have an infinite potential energy if found there, which is clearly impossible.

Figure 3.5.1 : The barriers outside a one-dimensional box have infinitely large potential, while the interior of the box has a constant, zero potential. (CC-BY 4.0; OpenStax).

The particle is thus bound to a "potential well" since the particle cannot penetrate beyond \(x = 0\) or \(x = L\)

\[\psi (x)=0\; \; \; for \; \; x<0\; \; and\; \; x>L\label{3.5.3} \]

By the requirement that the wavefunction be continuous, it must be true as well that

\[\psi (0)=0\; \; \; and\; \; \; \psi (L)=0\label{3.5.4} \]

which constitutes a pair of boundary conditions on the wavefunction within the box. Inside the box, \(V(x) = 0\), so the Schrödinger equation reduces to the free-particle form:

\[-\dfrac{\hbar^2}{2m}\psi{}''(x)=E\psi (x) \label{3.5.5} \]

with \( 0\leq x\leq L\).

We again have the differential equation

\[\psi {}''(x) +k^2\psi (x)=0 \label{3.5.6} \]

with

\[k^2 = \dfrac{2mE}{\hbar^2} \label{3.5.6a} \]

The general solution can be written

\[\psi (x)=A\: \sin\; kx\,+\, B\: \cos\; kx\label{3.5.7} \]

where \(A\) and \(B\) are constants to be determined by the boundary conditions in Equation \(\ref{3.5.4}\). By the first condition, we find

\[\psi (0)=A\, \sin\, 0\, +\, B\, \cos\, 0\, =\, B\,= 0\label{3.5.8} \]

The second boundary condition at \(x = L\) then implies

\[\psi (a)=A\, \sin\, kL\,=\, 0\label{3.5.9} \]

It is assumed that \(A \neq 0\), for otherwise \(\psi(x)\) would be zero everywhere and the particle would disappear (i.e., the trivial solution). The condition that \(\sin kx = 0\) implies that

\[kL\, =\, n\pi \label{3.5.10} \]

where \(n\) is a integer, positive, negative or zero. The case \(n = 0\) must be excluded, for then \(k = 0\) and again \(\psi(x)\) would vanish everywhere. Eliminating \(k\) between Equation \(\ref{3.5.6}\) and \(\ref{3.5.10}\), we obtain

\[E_{n}=\dfrac{\hbar^2\pi^2}{2mL^2}\, n^2=\dfrac{h^2}{8mL^2}n^2 \label{3.5.11} \]

with \(n=1,2,,3...\).

These are the only values of the energy which allows solutions of the Schrö​dinger Equation \(\ref{3.5.5}\) consistent with the boundary conditions in Equation \(\ref{3.5.4}\). The integer \(n\), called a quantum number, is appended as a subscript on \(E\) to label the allowed energy levels. Negative values of \(n\) add nothing new because the energies in Equation \(\ref{3.5.11}\) depends on \(n^2\).

Figure 3.5.2 : A plot of \(ψ_n(x)\) for the first four wavefunctions. (CC-BY 4.0; OpenStax).

Figure 3.5.2 shows part of the energy-level diagram for the particle in a box. The occurrence of discrete or quantized energy levels is characteristic of a bound system, that is, one confined to a finite region in space. For the free particle, the absence of confinement allowed an energy continuum. Note that, in both cases, the number of energy levels is infinite-denumerably infinite for the particle in a box, but nondenumerably infinite for the free particle.

The particle in a box assumes its lowest possible energy when \(n = 1\), namely

\[E_{1}=\dfrac{h^2}{8mL^2}\label{3.5.12} \]

The state of lowest energy for a quantum system is termed its ground state.

 

An interesting point is that \(E_{1} > 0\), whereas the corresponding classical system would have a minimum energy of zero. This is a recurrent phenomenon in quantum mechanics. The residual energy of the ground state, that is, the energy in excess of the classical minimum, is known as zero point energy. In effect, the kinetic energy, hence the momentum, of a bound particle cannot be reduced to zero. The minimum value of momentum is found by equating \(E_{1}\) to \(p^2/2m\), giving \(p_{min}\) = \(\pm h/2L\). This can be expressed as an uncertainty in momentum given by \(\Delta p\approx h/L\). Coupling this with the uncertainty in position, \(\Delta x\approx L\), from the size of the box, we can write

\[\Delta x\Delta p\approx h\label{3.5.13} \]

This is in accord with the Heisenberg uncertainty principle.

The particle-in-a-box eigenfunctions are given by Equation \(\ref{3.5.14}\), with \(B = 0\) and \(k = n\pi/L=a\), in accordance with Equation \(\ref{3.5.10}\)

\[\psi _{n}(x)=A\, \sin\dfrac{n\pi x}{L} \label{3.5.14} \]

with \(n=1,2,3...\).

These, like the energies, can be labeled by the quantum number \(n\). The constant \(A\), thus far arbitrary, can be adjusted so that \(\psi _{n}(x)\) is normalized. The normalization condition is, in this case,

\[\int_{0}^{a}\begin{bmatrix}\psi_{n}(x) \end{bmatrix}^2\,dx=1\label{3.5.15} \]

the integration running over the domain of the particle \(0\leq x\leq L\). Substituting Equation \(\ref{3.5.14}\) into Equation \(\ref{3.5.15}\),

\[\begin{align} A^2\: \int_{0}^{L}\, \sin^2\, \dfrac{n\pi x}{L}dx &=A^2\dfrac{L}{n\pi}\int_{0}^{n\pi}\sin^2\, \theta \,d\theta \\[4pt] &=A^2\dfrac{L}{2}=1\label{3.5.16} \end{align} \]

We have made the substitution \(\theta=n\pi x/L\) and used the fact that the average value of \(\sin^2 \theta\) over an integral number of half wavelengths equals 1/2 (alternatively, one could refer to standard integral tables). From Equation \(\ref{3.5.16}\), we can identify the general normalization constant

\[A = \sqrt{ \dfrac{2}{L}} \nonumber \]

for all values of \(n\). Finally we can write the normalized eigenfunctions:

\[\psi _{n}(x)=\sqrt{\dfrac{2}{L}} \sin \dfrac{n\pi x}{L} \label{3.5.17} \]

with \(n=1,2,3...\).

The first few eigenfunctions and the corresponding probability distributions are plotted in Figure 3.5.3 . There is a close analogy between the states of this quantum system and the modes of vibration of a violin string. The patterns of standing waves on the string are, in fact, identical in form with the wavefunctions in Equation \(\ref{3.5.17}\).

Figure 3.5.3 : The probability density distribution \(|\psi_n(x)|^2\) for a quantum particle in a box for: (a) the ground state, \(n = 1\); (b) the first excited state, \(n = 2\); and, (c) the nineteenth excited state, \(n = 20\). (CC-BY 4.0; OpenStax).

 

A significant feature of the particle-in-a-box quantum states is the occurrence of nodes. These are points, other than the two end points (which are fixed by the boundary conditions), at which the wavefunction vanishes. At a node there is exactly zero probability of finding the particle. The nth quantum state has, in fact, \(n-1\) nodes. It is generally true that the number of nodes increases with the energy of the quantum state, which can be rationalized by the following qualitative argument. As the number of nodes increases, so does the number and the steepness of the 'wiggles' in the wavefunction. It's like skiing down a slalom course. Accordingly, the average curvature, given by the second derivative, must increase. But the second derivative is proportional to the kinetic energy operator. Therefore, the more nodes, the higher the energy. This will prove to be an invaluable guide in more complex quantum systems.

 

For a particle in a one-dimensional box of length \(L\), the second excited state wavefunction (\(n=3\)) is

\[\psi_3=\sqrt{\dfrac{2}{L}}\sin{\dfrac{3\pi x}{L}} \nonumber \]

    
- What is the probability that the particle is in the left half of the box?
    
- What is the probability that the particle is in the middle third of the box?

###### Strategy

Probability that the particle will be found between \(a\) and \(b\) is

\[P(a,b)=\int^b_a \psi^2\,dx \nonumber \]

For this problem,

\[\psi_3=\sqrt{\dfrac{2}{L}}\sin{\dfrac{3\pi x}{L}} \nonumber \]

therefore,

\[ \begin{align*} P(a,b) &=\dfrac{2}{L} \int^b_a \sin^2 {\dfrac{3\pi x}{L}}\,dx \\ &=\left.\dfrac{2}{L}\left(\dfrac{x}{2}-\dfrac{L\sin \left( \dfrac{6\pi x}{L}\right)}{12\pi} \right) \right|^b_a \\[4pt] &=\dfrac{b-a}{L}-\dfrac{1}{6\pi} \left[ \sin \left(\dfrac{6\pi b}{L}\right) - \sin \left( \dfrac{6\pi a}{L} \right) \right] \end{align*} \]

###### Solution a

The probability that the particle is in the left half of the box is

\[ \begin{align*} P\left(0,\dfrac{L}{2}\right) &=\dfrac{\dfrac{L}{2}-0}{L}-\dfrac{1}{6\pi}\left[ \sin \left( \dfrac{6\pi \left(\dfrac{L}{2}\right)}{L}\right) - \sin \left( \dfrac{6\pi (0)}{L}\right) \right] \\[4pt] &= \dfrac{1}{2} \end{align*} \]

###### Solution b

The probability that the particle is in the middle third of the box

\[ \begin{align*} P\left(\dfrac{L}{3},\dfrac{2L}{3}\right) &=\dfrac{\dfrac{2L}{3}-\dfrac{L}{3}}{L}-\dfrac{1}{6\pi}\left[{\sin {\dfrac{6\pi \left(\dfrac{2L}{3}\right)}{L} }-\sin {\dfrac{6\pi \left(\dfrac{L}{3}\right) }{L} }}\right] \\[4pt] &=\dfrac{1}{3} \end{align*} \]

 

For a particle in a one-dimensional box, the ground state wavefunction is

\[\psi_1 = \sqrt{\dfrac{2}{L}} \sin\dfrac{x\pi}{L} \nonumber \]

What is the probability that the particle is in the left half of the box in the ground state?

    Answer
    
    
\[ \begin{align} P\left(0,\frac{L}{2}\right) &= \dfrac{2}{L} \int^{\frac{L}{2}}_0 \sin^2 \dfrac{x\pi}{L} dx \nonumber\\ &=\dfrac{2}{L} \dfrac{\dfrac{L\pi}{L}+\sin 0+\sin \dfrac{L\pi}{L}}{\dfrac{4\pi}{L}} \nonumber\\ &=\dfrac{1}{2} \nonumber \end{align} \nonumber \]

    
This is the same answer as for the \(\psi_3\) state in Example 3.5.1 . This is because the eigenstate squared (.e., probability density) for the particle in a 1D box will always be symmetric around the center of the box. So there will be equal probability to be on either side (i.e., no side is favored).
    

 

Recall that the time-dependence of the wavefunction with time-independent potential was discussed in Section 3.1 and is expressed as

\[\Psi(x,t)=\psi(x)e^{-iEt / \hbar} \nonumber \]

so for the particle in a box, these are

\[\psi _{n}(x)=\sqrt{\dfrac{2}{L}} \sin \dfrac{n\pi x}{L} e^{-iE_nt / \hbar} \label{PIBtime} \]

with \(E_n\) given by Equation \ref{3.5.11}.

The phase part of Equation \ref{PIBtime} can be expanded into a real part and a complex components. So the total wavefunction for a particle in a box is

\[\Psi(x,t)= \underbrace{\left(\sqrt{\dfrac{2}{L}} \sin \dfrac{n\pi x}{L}\right) \left(\cos \dfrac{E_nt}{\hbar}\right)}_{\text{real part}} - \underbrace{i \left(\, \sqrt{\dfrac{2}{L}} \sin \dfrac{n\pi x}{L} \right) \left(\sin \dfrac{E_nt}{\hbar} \right) }_{\text{imaginary part}} \nonumber \]

which can be simplified (slightly) to

\[\Psi(x,t)= \underbrace{\left(\sqrt{\dfrac{2}{L}} \sin \dfrac{n\pi x}{L}\right) \left(\cos \dfrac{E_nt}{\hbar}\right)}_{\text{real part}} - \underbrace{i \left(\, \sqrt{\dfrac{2}{L}} \sin \dfrac{n\pi x}{L} \right) \left(\cos \dfrac{E_nt}{\hbar} - \dfrac{\pi}{2} \right) }_{\text{imaginary part}} \nonumber \]

As discussed previously, the imaginary part of the total wavefunction oscillates out of phase by \(π/2\) with respect to the real part (we call this "out of phase"). This is demonstrated in the time-dependent behavior of the first three eigenfunctions in Figure 3.5.4 .

Figure 3.5.4 : Some trajectories of a particle in a box according to Newton's laws of classical mechanics (A), and according to the Schrödinger equation of quantum mechanics (B-D). In (B-D), the horizontal axis is position, and the vertical axis is the real part (blue) and imaginary part (red) of the wavefunction. The states (B, C, D) are energy eigenstates. (Public Domain; Sbyrnes321 via Wikipedia).

Note that as \(n\) increased, the energy of the wavefunction increases (Equation \ref{3.5.11}) and both the number of nodes and antinodes increase and the frequency of oscillation of the wavefunction increases.

It is generally true in quantum systems (not just for particles in boxes) that the number of nodes in a wavefunction increases with the energy of the quantum state.

## Orthonormality of the Eigenstates

Another important property of the eigenfunctions in Equation \(\ref{3.5.17}\) applies to the integral over a product of two different eigenfunctions (Equation \ref{3.5.17}). It is easy to see from Figure 3.5.5 that the integral

\[\int_{0}^{L}\psi _{2}(x)\psi _{1}(x)dx=0 \label{3.5.18} \]

The integral in Equation \ref{3.5.18} is zero when the two eignestates differ and when integrated over the entire range of the system (from \(-\infty\) to \(\infty\) for a 1-D particle in the box, but this can be a narrow region of \(0\) to \(L\) since the eigenstates are zero outside of the box).

Figure 3.5.5 : (Top Row): Select plots of the \(n=1\) (red curves), \(n=2\) (purple curves), \(n=3\) (green curves), and \(n=4\) (blue curves) eigenfunctions. (Bottom Row): Product of different eigenstates with positive (tan) and negative (cyan) areas emphasized. Note that the negative and positive areas perfectly cancel when added together. Created via fooplot (CC BY-NC; Ümit Kaya via LibreTexts)

To prove Equation \ref{3.5.18} for a particle in a box model, we can use the trigonometric identity

\[\sin\,\alpha \: \sin\, \beta =\dfrac{1}{2}\begin{bmatrix}\cos(\alpha -\beta )-\cos(\alpha +\beta )\end{bmatrix} \label{trig} \]

to show that

\[\int_{0}^{L}\psi _{m}(x)\psi _{n}(x)dx=0\: \: \: if\: \: \: m \neq n\label{3.5.19} \]

This property is called orthogonality​. We will show in the next chapter, that this is a general result from quantum-mechanical eigenfunctions. The normalization (Equation \(\ref{3.5.18}\)) together with the orthogonality (Equation \(\ref{3.5.19}\)) can be combined into a single relationship

\[\int_{0}^{L}\psi _{m}(x)\psi _{n}(x)dx=\delta _{mn}\label{3.5.20} \]

In terms of the Kronecker delta

\[\delta _{mn}=\begin{cases}

1 & \text{if} \,\, m=n \\[4pt]

0 & \text{if} \,\, m\neq n \end{cases}\label{3.5.21} \]

A set of functions \(\begin{Bmatrix}\psi_{n}\end{Bmatrix}\) which obeys Equation \(\ref{3.5.20}\) is called orthonormal.

 

Evaluate

    
- \(\langle \psi_3| \psi_3 \rangle \)
    
- \(\langle \psi_4| \psi_4 \rangle \)
    
- \(\langle \psi_3| \psi_4 \rangle \)
    
- \(\langle \psi_4| \psi_3 \rangle \)

for the normalized wavefunctions:

\[|\psi_3 \rangle = \sqrt{ \dfrac{2}{L}} \sin\dfrac{3\pi x}{L} \nonumber \]

and

\[|\psi_4 \rangle = \sqrt{ \dfrac{2}{L}} \sin\dfrac{4\pi x}{L}\nonumber \]

###### Strategy

These are four different integrals and we can solve them directly or use orthonormality (Equation \ref{3.5.21}) to evaluate.

###### Solution a

\[ \begin{align*} \langle \psi_3| \psi_3 \rangle &= \int_{-\infty}^{+\infty} \left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{3\pi x}{L} \right)\left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{3\pi x}{L} \right)\, dx \\[4pt] &= \dfrac{2}{L} \int_{-\infty}^{+\infty} \sin^2 \dfrac{3\pi x}{L} \, dx \end{align*} \]

This is an integration over an even function, so it cannot be tossed out via symmetry. We can use the Trigonometry relationship in Equation \ref{trig} to get

\[ \dfrac{2}{L} \int_{-\infty}^{+\infty} \sin^2 \dfrac{3\pi x}{L} \, dx = \dfrac{2}{L} \int_{-\infty}^{+\infty} \dfrac{1}{2} \left(1 - \cos \dfrac{6\pi x}{L}\right) \, dx \nonumber \]

and we can continue the fun. However, there is no need. Since the we can recognize that \(\langle \psi_3| \psi_3 \rangle \) is 1 by the normalization criteria which is folded into the orthonormal criteria (Equation \ref{3.5.21}).

Therefore \(\langle \psi_3| \psi_3 \rangle = 1\).

###### Solution b

\[ \begin{align*} \langle \psi_4| \psi_4 \rangle &= \int_{-\infty}^{+\infty} \left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{4\pi x}{L} \right)\left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{4\pi x}{L} \right)\, dx \\[4pt] &= \dfrac{2}{L} \int_{-\infty}^{+\infty} \sin^2 \dfrac{4\pi x}{L} \, dx \end{align*} \]

We can expand and solve, but again there is no need. The wavefunctions are normalized therefore \(\langle \psi_4| \psi_4 \rangle = 1\).

###### Solution c

\[ \begin{align*} \langle \psi_3| \psi_4 \rangle &= \int_{-\infty}^{+\infty} \left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{3\pi x}{L} \right)\left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{4\pi x}{L} \right)\, dx \\[4pt] &= \dfrac{2}{L} \int_{-\infty}^{+\infty} \sin \left( \dfrac{3\pi x}{L} \right) \sin \left( \dfrac{4\pi x}{L} \right)\, dx \end{align*} \]

We can expand this integral and evaluate, but since the integrand is odd (and even function times an odd), this integral is zero. Alternatively, we can use the orthogonality criteria into the greater orthonormal criteria (Equation \ref{3.5.21}).

###### Solution d

\[ \begin{align*} \langle \psi_4| \psi_3 \rangle &= \int_{-\infty}^{+\infty} \left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{4\pi x}{L} \right)\left( \sqrt{ \dfrac{2}{L}} \sin\dfrac{3\pi x}{L} \right)\, dx \\[4pt] &= \dfrac{2}{L} \int_{-\infty}^{+\infty} \sin \left(\dfrac{4\pi x}{L} \right) \sin \left( \dfrac{3\pi x}{L} \right)\, dx \end{align*} \]

We can expand this integral and evaluate, but since the integrand is odd (and even function times an odd function), this integral is zero. Alternatively, we can use the orthogonality criteria into the greater orthonormal criteria (Equation \ref{3.5.21}).

However, since the wavefunctions are real, then

\[\langle \psi_4| \psi_3 \rangle = \langle \psi_3| \psi_4 \rangle \nonumber \]

which also means

\[\langle \psi_4| \psi_3 \rangle = 0 \nonumber \]

from the results of section c.


## 3.6: Wavefunctions Must Be Normalized
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.06%3A_Wavefunctions_Must_Be_Normalized

- Calculate the probability of an event from the wavefunction
    
- Understand the utility and importance of normalizing wavefunctions
    
- Demonstrate how to normalize an arbitrary wavefunction

## Extracting Probabilities

Since wavefunctions can in general be complex functions, the physical significance of wavefunctions cannot be found from the functions themselves because the \(\sqrt {-1}\) is not a property of the physical world. Rather, the physical significance is found in the product of the wavefunction and its complex conjugate, i.e. the absolute square of the wavefunction, which also is called the square of the modulus.

\[ \Psi^*(r , t ) \Psi (r , t ) = {|\Psi (r , t)|}^2 \label {3.6.1} \]

where \(r\) is a vector specifying a point in three-dimensional space. The square is used, rather than the modulus itself, just like the intensity of a light wave depends on the square of the electric field. Remember that the Born interpretation is that \(\psi^*(r_i)\psi(r_i)\, d\tau\) is the probability that the electron is in the volume \(dτ\) located at \(r_i\). The Born interpretation therefore calls the wavefunction the probability amplitude, the absolute square of the wavefunction is called the probability density, and the probability density times a volume element in three-dimensional space (\(d\tau\)) is the probability.

Since the squared magnitude \(|\psi|^2\) of the wavefunction of a particle can be interpreted as the probability density, then the probability for a one-dimensional wavefunction between the points \(x=a\) and \(x=b\) can be calculated by

\[P_{1D}=\int\limits_{a}^{b}|\psi(x)|^{2} \mathrm{d} x \label{prob} \]

This is just the area under the under the \(|\psi|^2\) curve (Figure 3.6.1 ).

Figure 3.6.1 : The probability can be interpreted as an area under the probability density \(|\psi|^2\). (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

If the probability of a two-dimensional wavefunction is being evaluated, then Equation \ref{prob} will be amended to included a double integral:

\[P_{2D}=\iint\limits_{a_1, a_2}^{b_1, b_2}|\psi(x,y)|^{2} \mathrm{d} x \mathrm{d} y \nonumber \]

and similarly a triple integral would be used for calculating probabilities of three-dimensional wavefunctions:

\[P_{3D}=\iiint\limits_{a_1, a_2, a_3}^{b_1, b_2,b_3}|\psi(x,y,z)|^{2} \mathrm{d} x \mathrm{d} y \mathrm{d} z \nonumber \]

 

Calculate the probability of finding an electron at \(L/2\) in a box of infinite height within an interval ranging from \(\dfrac {L}{2} - \dfrac {L}{200}\) to \(\dfrac {L}{2} + \dfrac {L}{200}\) for the \(n = 1\) and \(n = 2\) states. Since the length of the interval, \(L/100\), is small compared to \(L\), you can get an approximate answer without explicitly integrating.

###### Solution

The wavefunction for the particle in a box is

\[\psi(x)=\sqrt{\frac{2}{L}} \sin \left(\frac{n \pi x}{L}\right) \nonumber \]

and the wavefunction for the \(n=1\) state is

\[\psi_{n=1}=\sqrt{\frac{2}{L}} \sin \left(\frac{\pi x}{L}\right) \nonumber \]

From the interpretation that the wavefunction modulus squared is the probability density, we can establish the following integral to solve the problem (note the limits of integration)

\[\left|\psi_{n=1}\right|^{2}=\frac{2}{L} \int_{\frac{99 L}{200}}^{\frac{101L}{200}} \sin ^{2}\left(\frac{\pi x}{L}\right) dx \label{Ex3} \]

We can solve this, but we can also recognize that Equation \ref{Ex3} is just calculating an area that can be approximated as the area of a rectangle with a height (\(\frac{2}{L} \sin ^{2}\left(\frac{\pi x}{L}\right)\) at \(x=L/2\)) and width \(\Delta x = L/100\) (Figure 3.6.2 ).

Figure 3.6.2 : The probability can be interpreted as an area under the probability density \(|\psi_1|^2\). (CC BY-NC; Ümit Kaya via LibreTexts)

This area can be computed:

\[ \begin{align*} \left|\psi_{n=1}\right|^{2} &\approx \frac{2}{L} \cancelto{1}{\sin ^{2}\left(\frac{\pi (L/2)}{L}\right)} \Delta x \\[4pt] & \approx \left(\frac{2}{L} \right) (L/100) \\[4pt] & \approx 1/50 = 0.02\end{align*} \]

Given that the wavefunction is sinusoidal, the actual probability of finding an electron within the given interval at \(\frac{L}{2}\) should be slightly less because of the behavior of the sinusoid at \(\frac{L}{2}\) is at its peak of the wavefunction (Figure 3.6.2 ).

The wavefunction for the \(n = 2\) state

\[\psi_{n=2}=\sqrt{\frac{2}{L}} \sin \left(\frac{2 \pi x}{L}\right)\nonumber \]

so the integral that we need to construct and solve is

\[\left|\psi_{n=2}\right|^{2}=\frac{2}{L} \int_{\frac{99 L}{200}}^{\frac{101L}{200}} \sin ^{2}\left(\frac{2 \pi x}{L}\right) dx \nonumber \]

We can use the same graphical interpretation as above, but using the probability density of the \(\psi_2\) wavefunction (Figure 3.6.3 ).

Figure 3.6.3 : The probability can be interpreted as an area under the probability density \(|\psi_2|^2\). (CC BY-NC Copyright; Ümit Kaya via LibreTexts)

\[ \begin{align*} \left|\psi_{n=1}\right|^{2} &\approx \frac{2}{L} \cancelto{0}{\sin ^{2}\left(\frac{ 2\pi (L/2)}{L}\right)} \Delta x \\[4pt] & \approx 0\end{align*} \]

The probability of finding an electron in a box at \(\frac{L}{2}\) for \(n=2\) is approximately zero.

 

Show that the square of the modulus of \(\Psi(r,t) = \psi(r) e^{-iωt}\) is time independent. What insight regarding stationary states do you gain from this proof?

###### Solution

The square of the modulus of a wavefunction is \(\Psi(r,t)^*\Psi(r,t)\) so for wavefunctions of this form, the square of the modulus is

\[ \begin{align*} \Psi(r,t)^*\Psi(r,t) &= \psi(r) \cancel{e^{+iωt}} \psi(r) \cancel{e^{-iωt}} \\[4pt] &=\psi(r)^2 \end{align*} \]

Hence, there is no time dependence to the modulus of wavefunctions of this work, which from the probability interpretation of the wavefunction means that the probability density is time-independent.

## Normalizing of the Wavefunction

A probability is a real number between 0 and 1, inclusive. An outcome of a measurement which has a probability 0 is an impossible outcome, whereas an outcome which has a probability 1 is a certain outcome. According to Equation \(\ref{3.6.1}\), the probability of a measurement of \(x\) yielding a result between \(-\infty\) and \(+\infty\) is

\[P_{x \in -\infty:\infty}(t) = \int_{-\infty}^{\infty}\vert\psi(x,t)\vert^{ 2} dx. \label{3.6.2} \]

However, a measurement of \(x\) must yield a value between \(-\infty\) and \(+\infty\), since the particle has to be located somewhere. It follows that \(P_{x \in -\infty:\infty}(t) =1\), or

\[\int_{-\infty}^{\infty}\vert\psi(x,t)\vert^{ 2} dx = 1, \label{3.6.3} \]

which is generally known as the normalization condition for the wavefunction.

 

Normalize the wavefunction of a Gaussian wave packet, centered on \(x=x_o\) with characteristic width \(\sigma\):

\[\psi(x) = \psi_0 {\rm e}^{-(x-x_0)^{ 2}/(4 \sigma^2)}.\label{3.6.4} \]

###### Solution

To determine the normalization constant \(\psi_0\), we simply substitute Equation \(\ref{3.6.4}\) into Equation \(\ref{3.6.3}\), to obtain

\[\vert\psi_0\vert^{ 2}\int_{-\infty}^{\infty}{\rm e}^{-(x-x_0)^{ 2}/(2 \sigma^2)} dx = 1. \nonumber \]

Changing the variable of integration to \(y=(x-x_0)/(\sqrt{2} \sigma)\), we get

\[\vert\psi_0\vert^{ 2}\sqrt{2} \sigma \int_{-\infty}^{\infty}{\rm e}^{-y^2} dy=1. \nonumber \]

However, from an integral table we know

\[\int_{-\infty}^{\infty}{\rm e}^{-y^2} dy = \sqrt{\pi},\nonumber \]

which implies that

\[\vert\psi_0\vert^{ 2} = \dfrac{1}{(2\pi \sigma^2)^{1/2}}. \nonumber \]

Hence, a general normalized Gaussian wavefunction takes the form

\[\psi(x) = \dfrac{e^{\rm{i} \phi}}{(2\pi \sigma^2)^{1/4}}e^{-(x-x_0)^2/(4 \sigma^2)} \nonumber \]

where \(\phi\) is an arbitrary real phase-angle.

 

Normalize this wavefunction for a particle in a harmonic well:

\[\psi = x e^{-x^2} \nonumber \]

    Answer
    
    
\[\psi = 2 \left(\dfrac{2}{\pi} \right)^{1/4} x e^{-x^2} \nonumber \]
    

## Time Dependence to the Wavefunction

Now, it is important to demonstrate that if a wavefunction is initially normalized then it stays normalized as it evolves in time according to the time-dependent Schrödinger's equation. If this is not the case then the probability interpretation of the wavefunction is untenable, since it does not make sense for the probability that a measurement of \(x\) yields any possible outcome (which is, manifestly, unity) to change in time. Hence, we require that

\[\dfrac{d}{dt} \int_{-\infty}^{\infty}\vert \psi(x,t)\vert^{ 2} dx = 0 \nonumber \]

for wavefunctions satisfying the time-dependent Schrödinger's equation (this results from the time-dependent Schrödinger's equation and Equation \(\ref{3.6.3}\)). The above equation gives

\[\dfrac{d}{dt} \int_{-\infty}^{\infty}\psi^* \psi \, dx=\int_{-\infty}^{\infty} \left(\dfrac{\partial\psi^*}{\partial t} \psi+\psi^* \dfrac{\partial\psi}{\partial t}\right) dx=0. \label{3.6.11} \]

Now, multiplying Schrödinger's equation by \(\psi^{*}/({\rm i} \hbar)\), we obtain

\[\psi^* \dfrac{\partial\psi}{\partial t}= \dfrac{\rm{i}}{2m} \psi^* \dfrac{\partial^2 \psi}{\partial x^2} - \dfrac{\rm{i}}{\hbar} V \vert \psi \vert^2 \label{3.6.12} \]

The complex conjugate of this expression yields

\[\psi \dfrac{\partial\psi^*}{\partial t}= -\dfrac{\rm{i}}{2m} \psi \dfrac{\partial^2 \psi^*}{\partial x^2} + \dfrac{\rm{i}}{\hbar} V \vert \psi \vert^2 \label{3.6.13} \]

since

    
- \((A B)^* = A^* B^*\),
    
- \(A^{* *}=A\), and
    
- \(i^*= -i\).

Summing Equation \ref{3.6.12} and \ref{3.6.13} results in

\[\begin{align} \dfrac{\partial\psi^*}{\partial t} \psi + \psi^{*} \dfrac{\partial\psi}{\partial t} &= \dfrac{\rm{i}}{2m} \left(\psi^* \dfrac{\partial^2 \psi}{\partial x^2} - \psi \dfrac{\partial^2\psi^*}{\partial x^2}\right) \\[4pt] &=\dfrac{\rm{i}}{2m} \dfrac{\partial}{\partial x} \left(\psi^* \dfrac{\partial \psi}{\partial x} - \psi \dfrac{\partial\psi^*}{\partial x}\right). \label{3.6.14} \end{align} \]

Equations \(\ref{3.6.11}\) and \(\ref{3.6.14}\) can be combined to produce

\[\dfrac{d}{dt}\int_{-\infty}^{\infty} \vert\psi\vert^2 dx= \dfrac{\rm{i}}{2m} \left[\psi^*\dfrac{\partial\psi}{\partial x}- \psi\dfrac{\partial\psi^*}{\partial x} \right]_{-\infty}^{\infty} = 0. \label{3.6.15} \]

The above equation is satisfied provided the wavefunction converges

\[\lim_{\vert x\vert\rightarrow\infty} \vert\psi\vert = 0 \label{3.6.16} \]

However, this is a necessary condition for the integral on the left-hand side of Equation \(\ref{3.6.3}\) to converge. Hence, we conclude that all wavefunctions which are square-integrable [i.e., are such that the integral in Equation \ref{3.6.3} converges] have the property that if the normalization condition Equation \(\ref{3.6.3}\) is satisfied at one instant in time then it is satisfied at all subsequent times.

 

Not all wavefunctions can be normalized according to the scheme set out in Equation \(\ref{3.6.3}\). For instance, a planewave wavefunction for a quantum free particle

\[\Psi(x,t) = \psi_0 {\rm e}^{ {\rm i} (k x-\omega t)} \nonumber \]

is not square-integrable, and, thus, cannot be normalized. For such wavefunctions, the best we can say is that

\[P_{x \in a:b}(t) \propto \int_{a}^{b}\vert\Psi(x,t)\vert^{ 2} dx.\nonumber \]

In the following, all wavefunctions are assumed to be square-integrable and normalized, unless otherwise stated.


## 3.7: The Average Momentum of a Particle in a Box is Zero
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.07%3A_The_Average_Momentum_of_a_Particle_in_a_Box_is_Zero

- Calculate the expectation value for a measurement
    
- Apply the expectation value concept to calculate average properties of a participle in a box model
    
- Understand the origin of a zero-point energy/zero-point motion.
    
- Extend the concept of orthogonality from vectors to mathematical functions (and wavefunctions).

Now that we have mathematical expressions for the wavefunctions and energies for the particle-in-a-box, we can answer a number of interesting questions. The answers to these questions use quantum mechanics to predict some important and general properties for electrons, atoms, molecules, gases, liquids, and solids. Key to addressing these questions is the formulation and use of expectation values. This is demonstrated below and used in the context of evaluating average properties (momentum of the particle in a box for the case below).

## Classical Expectation Values

The expectation value is the probabilistic expected value of the result (measurement) of an experiment. It is not the most probable value of a measurement; indeed the expectation value may even have zero probability of occurring. The expected value (or expectation, mathematical expectation, mean, or first moment) refers to the value of a variable one would "expect" to find if one could repeat the random variable process an infinite number of times and take the average of the values obtained. More formally, the expected value is a weighted average of all possible values.

 

A classical example is calculating the expectation value (i.e. average) of the exam grades in the class. For example if the class scores for an exam were

    
        

             | 65
             | 67
             | 94
             | 43
             | 67
             | 76
             | 94
             | 67
        
    

The discrete way is to sum up all scores and divide by the number of students:

\[\langle s \rangle = \dfrac{\displaystyle \sum_i^N s(i)}{N} \label{Cl1} \]

which of this example of scores is

\[ \begin{align*} \langle s \rangle &= \dfrac{65 + 67 +94 +43 +67+76+94+76}{8} \\[4pt] &= 71.625 \end{align*} \]

Notice that the average is not an allowable score on an individual exam. Equation \(\ref{Cl1}\) can be rewritten with "probability" or "probability weights"

\[\langle s \rangle = \sum_i^N s(i) P_s(i) \label{Cl2} \]

where \(P_s(i)\) is the probability of observing a score of \(s\). This is just the number of times it occurs in a dataset divided by the number of elements in that data set. Applying Equation \ref{Cl2} to the set of scores, we need to calculate these weights:

    
        

             | Score
             | 65
             | 67
             | 94
             | 43
             | 76
        
        

             | \(P_s\)
             | 1/8
             | 3/8
             | 2/8
             | 1/8
             | 1/8
        
    

As with all probabilities, the sum of all probabilities possible must be one. These confirm that for the weights here:

\[ \dfrac{1}{8} + \dfrac{3}{8} + \dfrac{2}{8} + \dfrac{1}{8} + \dfrac{1}{8} = \dfrac{8}{8} =1 \nonumber \]

This is the discretized "normalization" criterion (the same as why we normalize wavefunctions).

So, now we can use Equation \(\ref{Cl2}\) properly

\[ \begin{align*} \langle s \rangle &= 65 \times \dfrac{1}{8} + 67\times \dfrac{3}{8} +94\times \dfrac{2}{8} + 43 \times\dfrac{1}{8} +76\times \dfrac{1}{8} \\[4pt] &= 71.625 \end{align*} \]

Hence, Equation \(\ref{Cl2}\) gives the same result, as expected, from Equation \(\ref{Cl1}\).

## Quantum Expectation Values

The extension of the classical expectation (average) approach in Example 3.7.1 using Equation \ref{Cl2} to evaluating quantum mechanical expectation values requires three small changes:

    
- Switch from descretized to continuous variables
    
- Substitute the wavefunction squared for the probability weights (i.e., the probability distribution)
    
- Use an operator instead of the scalar

Hence, the quantum mechanical expectation value \(\langle o \rangle\) for an observable, \(o\), associated with an operator, \(\hat{O}\), is given by

\[ \langle o \rangle = \int _{-\infty}^{+\infty} \psi^* \hat{O} \psi \, dx \label{expect} \]

where \(x\) is the range of space that is integrated over (i.e., an integration over all possible probabilities). The expectation value changes as the wavefunction changes and the operator used (i.e, which observable you are averaging over).

In general, changing the wavefunction changes the expectation value for that operator for a state defined by that wavefunction.

## Average Energy of a Particle in a Box

If we generalize this conclusion, such integrals give the average value for any physical quantity by using the operator corresponding to that physical observable in the integral in Equation \(\ref{expect}\). In the equation below, the symbol \(\left \langle H \right \rangle\) is used to denote the average value for the total energy.

\[ \begin{align} \left \langle H \right \rangle &= \int \limits ^{\infty}_{-\infty} \psi ^* (x) \hat {H} \psi (x) dx \\[4pt] &= \int \limits ^{\infty}_{-\infty} \psi ^* (x) \hat {KE} \psi (x) dx + \int \limits ^{\infty}_{-\infty} \psi ^* (x) \hat {V} \psi (x) dx \\[4pt] &= \underset{\text {average kinetic energy} }{ \int \limits ^{\infty}_{-\infty} \psi ^* (x) \left ( \frac {-\hbar ^2}{2m} \right ) \frac {\partial ^2 }{ \partial x^2} \psi (x) dx} + \underset{ \text {average potential energy} }{\int \limits ^{\infty}_{-\infty} \psi ^* (x) \hat{V} (x) \psi (x) dx} \label{3-35} \end{align} \]

The Hamiltonian operator consists of a kinetic energy term and a potential energy term. The kinetic energy operator involves differentiation of the wavefunction to the right of it. This step must be completed before multiplying by the complex conjugate of the wavefunction. The potential energy, however, usually depends only on position and not momentum (i.e., it involves conservative forces). The potential energy operator therefore only involves the coordinates of a particle and does not involve differentiation. For this reason we do not need to use a caret over \(V\) in Equation \(\ref{3-35}\).

Equation \ref{3-35} can be simplified

\[ \langle H \rangle = \langle KE \rangle + \langle V \rangle \label{3-35 braket} \]

The potential energy integral then involves only products of functions, and the order of multiplication does not affect the result, e.g. 6×4 = 4×6 = 24. This property is called the commutative property. The average potential energy therefore can be written as

\[ \left \langle V \right \rangle = \int \limits ^{\infty}_{-\infty} V (x) \psi ^* (x) \psi (x) dx \label{3-36} \]

This integral is telling us to take the probability that the particle is in the interval \(dx\) at \(x\), which is \(ψ^*(x)ψ(x)dx\), multiply this probability by the potential energy at \(x\), and sum (i.e., integrate) over all possible values of \(x\). This procedure is just the way to calculate the average potential energy \(\left \langle V \right \rangle\) of the particle.

 

Evaluate the two integrals in Equation \(\ref{3-35}\) for the PIB wavefunction \(ψ(x) = \sqrt{\dfrac{2}{L}} \sin(k x)\) with the potential function \(V(x) = 0\) from 0 to the length of a box \(L\) with \(k= \dfrac{\pi }{L}\).

###### Solution

The average kinetic energy is

\[\begin{align*} \langle KE \rangle &= \int \limits ^{L}_{0} \left(\sqrt{\dfrac{2}{L}}\right) \sin(kx) \left ( \frac {-\hbar ^2}{2m} \right ) \frac {\partial ^2 }{ \partial x^2} \left(\sqrt{\dfrac{2}{L}}\right) \sin(kx) dx \\[4pt] &= \left(\dfrac{2}{L}\right) \int \limits ^{L}_{0} \sin(kx) \left ( \frac {-\hbar ^2}{2m} \right ) \frac {\partial }{ \partial x} \cos(kx)(k) dx \\[4pt] &= \left(\dfrac{2}{L}\right) \int \limits ^{L}_{0} \sin(kx) \left ( \frac {-\hbar ^2}{2m} \right ) \sin(kx)(k)(-k) dx \\[4pt] &= \left(\dfrac{2}{L}\right) \left ( \frac { k^2 \hbar ^2}{2m} \right ) \int \limits ^{L}_{0} \sin^2(kx) dx \end{align*} \]

We can solve this intergral using the standard half-angle representation from an integral table. Or we can recognize that we already did this integral when we normalized the PIB wavefunction by rewriting this integral:

\[\begin{align*} \langle KE \rangle &= \left(\dfrac{2}{L}\right) \left ( \frac { k^2 \hbar ^2}{2m} \right ) \int \limits ^{L}_{0} \sin^2(kx) dx \\[4pt] &= \left ( \frac { k^2 \hbar ^2}{2m} \right ) \int \limits ^{L}_{0} \left(\dfrac{2}{L}\right) \sin^2(kx) dx \\[4pt] &=\left ( \frac { k^2 \hbar ^2}{2m} \right ) \cancelto{1}{\int \limits ^{L}_{0} \psi^*(x)\psi(x) dx} \\[4pt] &= \frac { k^2 \hbar ^2}{2m} \end{align*} \]

Thus, the average value for the total energy of this particular system is

\[ \langle KE \rangle = \dfrac { k^2 \hbar ^2}{2m} = \dfrac { \pi^2 \hbar ^2}{2mL^2} \nonumber \]

Hence, the average kinetic energy of the wavefunction is dependent on the \(n\) quantum number

The average potential energy is

\[ \langle V \rangle = \int \limits ^{\infty}_{-\infty} \sin(kx) 0 \sin(kx) dx = 0 \nonumber \]

Thus, the average potential energy of the PIB is 0 irrespective of the wavefunction.

Hence via Equation \ref{3-35 braket} for this system and set of wavefunctions

\[ \langle H \rangle = \dfrac { \pi^2 \hbar ^2}{2mL^2} \nonumber \]

This is the same result obtained from solving the eigenvalue equation for the PIB. However, if the wavefunctions used were NOT eigenstates of energy, then we cannot use the eigenvalue approach and need to rely on the expectation values to describe the energy of the system.

What is the lowest energy for a particle in a box? The lowest energy level is \(E_1\), and it is important to recognize that this lowest energy of a particle in a box is not zero. This finite energy is called the zero-point energy, and the motion associated with this energy is called the zero-point motion. Any system that is restricted to some region of space is said to be bound. The zero-point energy and motion are manifestations of the wave properties and the Heisenberg Uncertainty Principle, and are general properties of bound quantum mechanical systems.

 

What happens to the energy level spacing for a particle-in-a-box when \(mL^2\) becomes much larger than \(h^2\)? What does this result imply about the relevance of quantization of energy to baseballs in a box between the pitching mound and home plate? What implications does quantum mechanics have for the game of baseball in a world where \(h\) is so large that baseballs exhibit quantum effects?

    Answer
    
    
As \(mL^2\) becomes much larger than \(h^2\), as everyday objects are, the spacing between energy levels becomes much smaller. This shows how the quantizations of energy levels become irrelevant for an everyday object, as the quantizations of the energy of baseballs in a box between the pitching mound and home plate would appear particularly continuous for such a relatively large mass and box length. If h were so large that a baseball experiences quantum effects then a game of baseball would be far less predictable, in a classical world the position of a baseball can be easily predicted by the everyday understanding of projectile motion, however, in such a quantum world the baseball would not behave with expected projectile motion but instead behave wave-like with a probability of being in a certain position.
    

The first derivative of a function is the rate of change of the function, and the second derivative is the rate of change in the rate of change, also known as the curvature. A function with a large second derivative is changing very rapidly. Since the second derivative of the wavefunction occurs in the Hamiltonian operator that is used to calculate the energy by using the Schrödinger equation, a wavefunction that has sharper curvatures than another, i.e. larger second derivatives, should correspond to a state having a higher energy. A wavefunction with more nodes than another over the same region of space must have sharper curvatures and larger second derivatives, and therefore should correspond to a higher energy state.

 

Identify a relationship between the number of nodes in a wavefunction and its energy by examining the graphs you made above. A node is the point where the amplitude passes through zero. What does the presence of many nodes mean about the shape of the wavefunction?

## Average Position of a Particle in a Box

We can calculate the most probable position of the particle from knowledge of probability distribution, \(ψ^* ψ\). For the ground-state particle in a box wavefunction with \(n=1\) (Figure \(\PageIndex{1a}\))

\[\psi_{n=1} = \sqrt{\dfrac{2}{L}} \sin \left(\dfrac{\pi x}{L} \right) \label{PIB} \]

This state has the following probability distribution (Figure \(\PageIndex{1b}\)):

\[\psi^*_{n=1} \psi_{n=1} = \dfrac{2}{L} \sin^2 \left(\dfrac{\pi x}{L} \right) \nonumber \]

Figure 3.7.1 : (left) The ground-state (\(n=1\)) wavefunction for a particle in a box. (right) The ground-state (\(n=1\)) probability for a particle in a box.

The expectation value for position with the \(\hat{x} = x\) operation for any wavefunction (Equation \(\ref{expect}\)) is

\[ \langle x \rangle = \int _{-\infty}^{+\infty} \psi^* x \psi \, dx \nonumber \]

which for the ground-state wavefunction (Equation \(\ref{PIB}\)) shown in Figure 3.7.1 is

\[ \begin{align} \langle x \rangle &= \int _{-\infty}^{+\infty} \sqrt{\dfrac{2}{L}} \sin \left(\dfrac{\pi x}{L} \right) x \sqrt{\dfrac{2}{L}} \sin \left(\dfrac{\pi x}{L} \right) \, dx \\[4pt] &= \dfrac{2}{L} \int _{-\infty}^{+\infty} x \sin^2 \left(\dfrac{\pi x}{L} \right) \label{GSExpect} \end{align} \]

 

Without even having to evaluate Equation \(\ref{GSExpect}\), we can get the expectation value from simply inspecting \( \psi^*_{n=1} \psi_{n=1}\) in (Figure \(\PageIndex{1; right}\)). This is a symmetric distribution around the center of the box (\(L/2\)) so it is just as likely to be found in the left half than the right half. Moreover, specifically at any point a fixed distance away from the mean, i.e.

\[\psi^*_{n=1} \psi_{n=1} (L/2 + \Delta x) = \psi^*_{n=1} \psi_{n=1} (L/2 - \Delta x) \nonumber \]

Therefore, the particle is most likely to be found at the center of the box. So

\[ \langle x \rangle = \dfrac{L}{2} \nonumber \]

 

Use the general form of the particle-in-a-box wavefunction for any \(n\) to find the mathematical expression for the position expectation value \(\left \langle x \right \rangle\) for a box of length L. How does \(\left \langle x \right \rangle\) depend on \(n\)?

## Average Momentum of a Particle in a Box

What is the average momentum of a particle in the box? We start with Equation \(\ref{expect}\) and use the momentum operator

\[\hat{p}_{x}=-i\hbar\dfrac{\partial}{\partial x}\label{3.2.3a} \]

We note that the particle-in-a-box wavefunctions are not eigenfunctions of the momentum operator (Exercise 3.7.4 ). However, this does not mean that Equation \(\ref{expect}\) is inapplicable as Example 3.7.2 demonstrates.

 

Even though the wavefunctions are not momentum eigenfunctions, we can calculate the expectation value for the momentum. Show that the expectation or average value for the momentum of an electron in the box is zero in every state (i.e., arbitrary values of \(n\)).

###### Strategy

First write the expectation value integral (Equation \(\ref{expect}\)) with the momentum operator. Then insert the expression for the wavefunction and evaluate the integral as shown here.

###### Solution

\[\begin{align*} \left \langle p \right \rangle &= \int \limits ^L_0 \psi ^*_n (x) \left ( -i\hbar \dfrac {d}{dx} \right ) \psi _n (x) dx \\[4pt] &= \int \limits ^L_0 \left (\dfrac {2}{L} \right )^{1/2} \sin \left(\dfrac {n \pi x}{L}\right) \left ( -i\hbar \dfrac {d}{dx} \right ) \left (\dfrac {2}{L} \right )^{1/2} \sin \left(\dfrac {n \pi x }{L} \right) dx \\[4pt] &= -i \hbar \left (\dfrac {2}{L} \right ) \int \limits ^L_0 \sin \left(\dfrac {n \pi x}{L}\right) \left ( \dfrac {d}{dx} \right ) \sin \left(\dfrac {n \pi x}{L}\right) dx \\[4pt] &= -i \hbar \left (\dfrac {2}{L} \right ) \left ( \dfrac {n \pi}{L} \right ) \int \limits ^L_0 \sin \left(\dfrac {n \pi x}{L} \right) \cos \left(\dfrac {n \pi x}{L}\right) dx \\[4pt] &= 0 \end{align*} \]

Note that this makes sense since the particles spends an equal amount of time traveling in the \(+x\) and \(–x\) direction.

###### Interpretation

It may seem that this means the particle in a box does not have any momentum, which is incorrect because we know the energy is never zero. In fact, the energy that we obtained for the particle-in-a-box is entirely kinetic energy because we set the potential energy at 0. Since the kinetic energy is the momentum squared divided by twice the mass, it is easy to understand how the average momentum can be zero and the kinetic energy finite

 

Show that the particle-in-a-box wavefunctions are not eigenfunctions of the momentum operator (Equation \(\ref{3.2.3a}\)).

    Answer
    
    
The easiest way to address this question is asking if the PIB wavefunction also satisfies the eigenvalue equation using the momentum operation instead of the Hamiltonian operator (3rd postulate of QM). That is

    
\[\hat{p}_x \psi(n) = p \psi(n) \nonumber \]

    
with the following PIB wavefunctions

    
\[\psi_{n}=\sqrt{\dfrac{2}{L}} \sin \left(\dfrac{n \pi x}{L}\right) \nonumber \]

    
and

    
\[\hat{p}=- i\hbar \dfrac{d}{d x } \nonumber \]

    
and \(p\) is a real scalar (since it is a measurable).

    
\[ \begin{align*} \hat{p}_x \psi_{n} &= - i\hbar \dfrac{d}{d x} \left[\sqrt{\dfrac{2}{L}} \sin \left(\dfrac{n \pi x}{L}\right)\right] \\[4pt] &= -i \hbar \sqrt{ \dfrac{2}{L}} \cos \left(\dfrac{n \pi x}{L}\right) \left(\dfrac{n \pi}{L}\right) \\[4pt] &\neq p \psi_{n} \end{align*} \]

    
Hence, the PIB wavefunctions are NOT eigenfunctions of the momentum operator.

    

    
Alternative Solution

    
An alternative, albeit more complicated, approach is to recognize that the uncertainty of \(p\) must be zero if the wavefunction is an eigenstate of the momentum operator. Hence

    
\[\sqrt{\langle p^{2}\rangle - \langle p \rangle ^{2}}=0 \nonumber \]

    
This requires calculating the \(\langle p^{2}\rangle\) and \(\langle p \rangle\) expectation values:

    
\[\begin{align*} \langle p \rangle &=\int_{0}^{L} \psi^{*}\left[-i \hbar \dfrac{d}{d x}\right] \psi d x \\[4pt] &=-i \hbar \int_{0}^{L} \dfrac{2}{L} \sin \left(\dfrac{n \pi x}{L}\right) \dfrac{d}{dx} x \sin \left(\dfrac{n \pi x}{L}\right) dx \\[4pt] &=-i \dfrac{\mathrm{h}^2}{L} \int_{0}^{L} \sin \left(\dfrac{n \pi x}{L}\right) \cos \left(\dfrac{n \pi x}{L}\right) dx \\[4pt] &= 0 \end{align*} \]

    
This integral is zero via orthonormality of the sine and cosine functions (although you can expand the integrand and confirm this).

    
\[ \begin{align*} \langle p^{2} \rangle &=\int_{0}^{L} \psi^{*} \left[-i \hbar \dfrac{d}{d x}\right]^{2} \psi d x \\[4pt] &=\dfrac{\mathrm{h}^2}{L} \int_{0}^{L} \sin \left(\dfrac{n \pi x}{L}\right) \dfrac{d^{2} }{d x^{2}} \sin \left(\dfrac{n \pi x}{L}\right) d x \\[4pt] &=\dfrac{-\mathrm{h}^2}{L} \int_{0}^{L} \sin \left(\dfrac{n \pi x}{L}\right) \sin \left(\dfrac{n \pi x}{L}\right) d x \\[4pt] &= -\dfrac{\mathrm{h}^2}{L} \end{align*} \]

    
Now the integral above is 1 using orthonormality (although you can expand the integrand and confirm this). Now we calculate the uncertainty in momentum in the PIB wavefunctions:

    
\[ \begin{align*} \sqrt{\langle p^{2} \rangle - \langle p \rangle^2} &=\sqrt{\dfrac{-\mathrm{h}^2}{L} -0^{2}} \\[4pt] &= \sqrt{\dfrac{-\mathrm{h}^2}{L}} \\[4pt] &\neq 0 \rightarrow \end{align*} \]

    
Since the uncertainty is not 0, different measurements (experiments) will results in different values of momentum being quantified. Hence, the PIB wavefunctions are not eigenfunctions of the momentum operator.
    

    
It must be equally likely for the particle-in-a-box to have a momentum \(-p\) as \(+p\). The average of \(+p\) and \(–p\) is zero, yet \(p^2\) and the average of \(p^2\) are not zero. The information that the particle is equally likely to have a momentum of \(+p\) or \(–p\) is contained in the wavefunction. In fact, the sine function is a representation of the two momentum eigenfunctions \(e^{+ikx}\) and \(e^{-ikx}\) (Figure 3.7.2 ).
    

 

Write the particle-in-a-box wavefunction as a normalized linear combination of the momentum eigenfunctions \(e^{ikx}\) and \(e^{-ikx}\) by using Euler’s formula. Show that the momentum eigenvalues for these two functions are \(p = +ħk\) and \(-ħk\).

The interpretation of the results of Exercise 3.7.6 is physically interesting. The exponential wavefunctions in the linear combination for the sine function represent the two opposite directions in which the electron can move. One exponential term represents movement to the left and the other term represents movement to the right (Figure 3.7.2 ).

Figure 3.7.2 : Two waves traveling in opposite directions across the same medium combine linearly. In this animation, both waves have the same wavelength and the sum of amplitudes results in a standing wave. (Public Domain; LucasVB).

The electrons are moving, they have kinetic energy and momentum, yet the average momentum is zero.

 

Does the fact that the average momentum of an electron is zero and the average position is \(L/2\) violate the Heisenberg Uncertainty Principle? No, because the Heisenberg Uncertainty Principle pertains to the uncertainty in the momentum and in the position, not to the average values. Quantitative values for these uncertainties can be obtained to compare with the limit set by the Heisenberg Uncertainty Principle for the product of the uncertainties in the momentum and position. However, to do this we need a quantitative definition of uncertainty, which is discussed in the following Section.

## Orthogonality

In vector calculus, orthogonality is the relation of two lines at right angles to one another (i.e., perpendicularity), but is generalized into \(n\) dimensions via zero amplitude "dot products" or "inner products." Hence, orthogonality is thought of as describing non-overlapping, uncorrelated, or independent objects of some kind. The concept of orthogonality extends to functions (wavefunctions or otherwise) too. Two functions \(\psi_A\) and \(\psi_B\) are said to be orthogonal if

\[ \int \limits _{all space} \psi _A^* \psi _B d\tau = 0 \label{3.7.3} \]

In general, eigenfunctions of a quantum mechanical operator with different eigenvalues are orthogonal. Are the eigenfunctions of the particle-in-a-box Hamiltonian orthogonal?

 

Evaluate the integral \(\int \psi ^*_1 \psi _3 dx\) for all possible pairs of particle-in-a-box eigenfunctions from \(n=1\) to \(n=3\) (use symmetry arguments whenever possible) and explain what the results say about orthogonality of the functions.


## 3.8: The Uncertainty Principle - Estimating Uncertainties from Wavefunctions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.08%3A_The_Uncertainty_Principle_-_Estimating_Uncertainties_from_Wavefunctions

- Expand on the introduction of Heisenberg's Uncertainty Principle by calculating the \(\Delta x\) or \(\Delta p\) directly from the wavefunction

As will be discussed in Section 4.6, the operators \(\hat{x}\) and \(\hat{p}\) are not compatible and there is no measurement that can precisely determine the coresponding observables (\(x\) and \(p\)) simultaneously. Hence, there must be an uncertainty relation between them that specifies how uncertain we are about one quantity given a definite precision in the measurement of the other. Presumably, if one can be determined with infinite precision, then there will be an infinite uncertainty in the other. The uncertainty in a general quantity \(A\) is

\[\Delta A = \sqrt{\langle A^2 \rangle - \langle A \rangle ^2} \label{3.8.1} \]

where \(\langle A^2 \rangle\) and \(\langle A \rangle\) are the expectation values of \(\hat{A^2}\) and \(\hat{A}\) operators for a specific wavefunction. Extending Equation \ref{3.8.1} to \(x\) and \(p\) results in the following uncertainties

\[ \Delta x = \sqrt{\langle x^2 \rangle - \langle x \rangle ^2} \label{3.8.2a} \]

\[ \Delta p = \sqrt{\langle p^2 \rangle - \langle p \rangle ^2} \label{3.8.2b} \]

These quantities can be expressed explicitly in terms of the (time-dependent) wavefunction \(\Psi (x, t)\) using the fact that

\[ \begin{align} \langle x \rangle &= \langle \Psi(t)\vert \hat{x}\vert\Psi(t)\rangle \label{3.8.3} \\[4pt] &=\int \Psi^{*}(x,t) x \Psi(x,t)\;dx \end{align} \]

and

\[ \begin{align} \langle x^2 \rangle &= \langle \Psi(t)\vert \hat{x}^2 \vert\Psi(t)\rangle \label{3.8.4} \\[4pt] &= \int \Psi^{*}(x,t) x^2 \Psi(x,t)\;dx \end{align} \]

The middle terms in both Equations \(\ref{3.8.3}\) and \(\ref{3.8.4}\) are the integrals expressed in Dirac's Bra-ket notation. Similarly using the definition of the linear momentum operator:

\[\hat{p}_x = - i \hbar \dfrac{\partial}{ \partial x}. \nonumber \]

So

\[ \begin{align} \langle p \rangle &= \langle \Psi(t)\vert \hat{p} \vert\Psi(t)\rangle \label{3.8.5} \\&= \int \Psi^{*}(x,t) - i \hbar {\partial \over \partial x}\Psi(x,t)\,dx \end{align} \]

and

\[ \begin{align} \langle p^2 \rangle &= \langle \Psi(t)\vert \hat{p}^2\vert\Psi(t)\rangle \label{3.8.6} \\ &= \int \Psi ^{*} (x, t)\left(-\hbar^2{\partial^2 \over \partial x^2}\right)\Psi(x,t) \;dx \end{align} \]

 

The expectation values above are formulated with the total time-dependence wavefunction \(\psi(x,t)\) that are functions of \(x\) and \(t\). However, it is easy to show that the same expectation value would be obtained if the time-independent wavefunction \(\psi(x)\) that are functions of only \(x\) are used. If \(V(x)\) in \(\hat{H}\) is time independent, then the wavefunctions are stationary and the expectation value are time-independent. You can easily confirm that by comparing the expectation values using the general formula for a stationary wavefunction

\[\Psi(x,t)=\psi(x)e^{-iEt / \hbar} \nonumber \]

and for \(\psi(x)\).

The Heisenberg uncertainty principle can be quantitatively connected to the properties of a wavefunction, i.e., calculated via the expectation values outlined above:

\[\Delta p \Delta x \ge \dfrac {\hbar}{2} \label {3.8.8} \]

This essentially states that the greater certainty that a measurement of \(x\) or \(p\) can be made, the greater will be the uncertainty in the other. Hence, as \(Δp\) approaches 0, \(Δx\) must approach \(\infty\), which is the case of the free particle (e.g, with \(V(x)=0\)) where the momentum of a particles can be determined precisely.

 

A particle is in a state described by the wavefunction

\[\psi{(x)} =\left(\dfrac{2a}{π}\right)^{\frac{1}{4}} e^{−ax^2} \label{Ex1eq1} \]

where \(a\) is a constant and \(−∞≤ x ≤ ∞\). Verify that the value of the product \(∆p∆x\) is consistent with the predictions from the uncertainty principle (Equation \ref{3.8.8}).

###### Solution

Let's calculate the average of \(x\):

\[ \begin{align} \langle x\rangle &= \int ^\infty_{-\infty} \psi^{*}x \psi \,dx \nonumber \\ &= \int ^\infty_{-\infty}(2a/π)^\frac{1}{4} e^{−ax^2} x (2a/π)^\frac{1}{4} e^{−ax^2} \,dx \nonumber \\ &= \int ^\infty_{-\infty}x(2a/π)^\frac{1}{2} e^{−2ax^2}\,dx \nonumber \\ &= 0\nonumber \end{align} \nonumber \]

since the integrand is an odd function (an even function times an odd function is an odd function). This makes sense given that the gaussian wavefunction is symmetric around \(x=0\).

Let's calculate the average of \(x^2\):

\[ \begin{align} \langle x^2\rangle &= \int ^\infty_{-\infty} \psi^{*}{x^2}\psi \,dx \nonumber \\ &= \int ^\infty_{-\infty}(2a/π)^\frac{1}{4} e^{−ax^2} (x^2) (2a/π)^\frac{1}{4} e^{−ax^2} \, dx \nonumber \\ &= \int ^\infty_{-\infty}x^2(2a/π)^\frac{1}{2} e^{−2ax^2} \, dx \nonumber \\ & =\frac{1}{4a} \nonumber \end{align} \nonumber \]

Let's calculate the average in \(p\):

\[ \begin{align} \langle p\rangle &= \int ^\infty_{-\infty} \psi^{*} p \psi \,dx \nonumber \\ &= \int ^\infty_{-\infty} \left(\dfrac{2a}{π}\right)^{\frac{1}{4}} e^{−ax^2} -i\hbar \frac{d}{dx} \left(\dfrac{2a}{π}\right)^{\frac{1}{4}} e^{−ax^2} \,dx \nonumber \\ &= \int ^\infty_{-\infty} \left(\dfrac{2a}{π}\right)^{\frac{1}{4}} e^{−ax^2} (- i \hbar ) \left(\dfrac{2a}{π}\right)^{\frac{1}{4}} e^{−ax^2} (-2ax)\,dx \nonumber \\ &=0 \nonumber \end{align} \nonumber \]

since the integrand is an odd function.

Let's calculate the average of \(p^2\):

\[ \begin{align} \langle p^2\rangle &= \int ^\infty_{-\infty} \psi^{*}{p^2} \psi dx \nonumber \\ &= -\hbar^2 \left(\dfrac{2a}{\pi}\right) ^{1/2} \int_{-\infty}^{\infty} 2a(a x^2 - 1) e^{- 2a x^2} dx \nonumber \\ &= -4\hbar^2 a^2 \left(\dfrac{2a}{\pi}\right) ^{1/2} \int_{0}^{\infty} x^2 e^{- 2a x^2} dx + 4\hbar^2 a \left(\dfrac{2a}{\pi}\right)^{1/2} \int_{0}^{\infty} e^{- 2a x^2} dx \nonumber \\ &= a\hbar^2 \nonumber \end{align} \nonumber \]

We use Equation \ref{3.8.1} to check on the uncertainty

\[ \begin{align*} \Delta{x^2} &= \langle x^2 \rangle - \langle x \rangle^2 = \dfrac{1}{4a} - 0 \\[4pt] \Delta{x} &= \sqrt{\Delta{x^2}} = \dfrac{1}{2\sqrt{a}}\\[4pt] \Delta{p^2} &= \langle p^2 \rangle - \langle p \rangle^2 = a\hbar^2 - 0 \\[4pt] \Delta{p} &= \sqrt{\Delta{p^2}} = \hbar \sqrt{a} \end{align*} \]

Finally we have

\[\Delta{p}\Delta{x} = \left(\dfrac{1}{2\sqrt{a}}\right) (\hbar \sqrt{a}) = \dfrac{\hbar}{2} \nonumber \]

Not only does the Heisenburg uncertainly principle hold (Equation \ref{3.8.8}), but the equality is established for this wavefunction. This is because the Gaussian wavefunction (Equation \ref{Ex1eq1}) is special as discussed later.

 

A particle is in a state described by the ground state wavefunction of a particle in a box

\[\psi = \sqrt{\dfrac{2}{L}} \sin \left(\dfrac{\pi x}{L}\right) \nonumber \]

where \(L\) is the length of the box and \(0≤ x ≤ L\). Verify that the value of the product \(∆p∆x\) is consistent with the predictions from the uncertainty principle (Equation \ref{3.8.8}).

The uncertainty principle is a consequence of the wave property of matter. A wave has some finite extent in space and generally is not localized at a point. Consequently there usually is significant uncertainty in the position of a quantum particle in space.


## 3.9: A Particle in a Three-Dimensional Box
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.09%3A_A_Particle_in_a_Three-Dimensional_Box

- To demonstrate how the particle in 1-D box problem can extend to a particle in a 3D box
    
- Introduction to nodal surfaces (e.g., nodal planes)

The quantum particle in the 1D box problem can be expanded to consider a particle within a higher dimensions as demonstrated elsewhere for a quantum particle in a 2D box. Here we continue the expansion into a particle trapped in a 3D box with three lengths \(L_x\), \(L_y\), and \(L_z\). As with the other systems, there is NO FORCE (i.e., no potential) acting on the particles inside the box (Figure 3.9.1
).

Figure 3.9.1
: A particle in 3D box with three lengths \(L_x\), \(L_y\), and \(L_z\). (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

The potential for the particle inside the box

\[V(\vec{r}) = 0 \nonumber \]

    
- \(0 \leq x \leq L_x\)
    
- \(0 \leq y \leq L_y\)
    
- \(0 \leq z \leq L_z\)
    
- \(L_x < x < 0\)
    
- \(L_y < y < 0\)
    
- \(L_z < z < 0\)

\(\vec{r}\) is the vector with all three components along the three axes of the 3-D box: \(\vec{r} = L_x\hat{x} + L_y\hat{y} + L_z\hat{z}\). When the potential energy is infinite, then the wavefunction equals zero. When the potential energy is zero, then the wavefunction obeys the Time-Independent Schrödinger Equation

\[-\dfrac{\hbar^{2}}{2m}\nabla^{2}\psi(r) + V(r)\psi(r) = E\psi(r) \label{3.9.1}   \]

Since we are dealing with a 3-dimensional figure, we need to add the 3 different axes into the Schrondinger equation:

\[-\dfrac{\hbar^{2}}{2m}\left(\dfrac{d^{2}\psi(r)}{dx^{2}} + \dfrac{d^{2}\psi(r)}{dy^{2}} + \dfrac{d^{2}\psi(r)}{dz^{2}}\right) = E\psi(r) \label{3.9.2}   \]

The easiest way in solving this partial differential equation is by having the wavefunction equal to a product of individual function for each independent variable (e.g., the Separation of Variables technique):

\[\psi{(x,y,z)} = X(x)Y(y)Z(z) \label{3.9.3}   \]

Now each function has its own variable:

    
- \(X(x)\) is a function of variable \(x\) only
    
- \(Y(y)\) is a function of variable \(y\) only
    
- \(Z(z)\) is a function of variable \(z\) only

Now substitute Equation \(\ref{3.9.3}\) into Equation \(\ref{3.9.2}\) and divide it by the \(xyz\) product:

\[\dfrac{d^{2}\psi}{dx^{2}} = YZ\dfrac{d^{2}X}{dx^{2}} \Rightarrow \dfrac{1}{X}\dfrac{d^{2}X}{dx^{2}} \nonumber \]

\[\dfrac{d^{2}\psi}{dy^{2}} = XZ\dfrac{d^{2}Y}{dy^{2}} \Rightarrow \dfrac{1}{Y}\dfrac{d^{2}Y}{dy^{2}} \nonumber \]

\[\dfrac{d^{2}\psi}{dz^{2}} = XY\dfrac{d^{2}Z}{dz^{2}} \Rightarrow \dfrac{1}{Z}\dfrac{d^{2}Z}{dz^{2}} \nonumber \]

\[\left(-\dfrac{\hbar^{2}}{2mX} \dfrac{d^{2}X}{dx^{2}}\right) + \left(-\dfrac{\hbar^{2}}{2mY} \dfrac{d^{2}Y}{dy^{2}}\right) + \left(-\dfrac{\hbar^{2}}{2mZ} \dfrac{d^{2}Z}{dz^{2}}\right) = E \label{3.9.4}   \]

\(E\) is an energy constant, and is the sum of \(x\), \(y\), and \(z\). For this to work, each term must equal its own constant. For example,

\[\dfrac{d^{2}X}{dx^{2}} + \dfrac{2m}{\hbar^{2}} \varepsilon_{x}X = 0 \nonumber \]

Now separate each term in Equation \(\ref{3.9.4}\) to equal zero:

\(\dfrac{d^{2}X}{dx^{2}} + \dfrac{2m}{\hbar^{2}} \varepsilon_{x}X = 0 \label{3.9.5a}\)

\(\dfrac{d^{2}Y}{dy^{2}} + \dfrac{2m}{\hbar^{2}} \varepsilon_{y}Y = 0 \label{3.9.5b}\)

\(\dfrac{d^{2}Z}{dz^{2}} + \dfrac{2m}{\hbar^{2}} \varepsilon_{z}Z = 0 \label{3.9.5c}\)

Now we can add all the energies together to get the total energy:

\[\varepsilon_{x}+ \varepsilon_{y} + \varepsilon_{z} = E \label{3.9.6}   \]

Do these equations look familiar? They should because we have now reduced the 3D box into three particle in a 1D box problems!

\[\dfrac{d^{2}X}{dx^{2}} + \dfrac{2m}{\hbar^{2}} E_{x}X = 0 \approx \dfrac{d^{2}\psi}{dx^{2}} = -\dfrac{4\pi^{2}}{\lambda^{2}}\psi \label{3.9.7}   \]

Now the equations are very similar to a 1-D box and the boundary conditions are identical, i.e.,

\[n = 1, 2,..\infty \nonumber \]

Use the normalization wavefunction equation for each variable:

\[\psi(x) =

\begin{cases}

\sqrt{\dfrac{2}{L_x}}\sin{\dfrac{n \pi x}{L_x}} & \mbox{if } 0 \leq x \leq L \\

0 & \mbox{if } {L < x < 0}

\end{cases} \nonumber \]

Normalization wavefunction equation for each variable (that substitute into Equation \ref{3.9.3}):

\[X(x) = \sqrt{\dfrac{2}{L_x}} \sin \left( \dfrac{n_{x}\pi x}{L_x} \right) \label{3.9.8a}   \]

\[Y(y) = \sqrt{\dfrac{2}{L_y}} \sin \left(\dfrac{n_{y}\pi y}{L_y} \right) \label{3.9.8b}   \]

\[Z(z) = \sqrt{\dfrac{2}{L_z}} \sin \left( \dfrac{n_{z}\pi z}{L_z} \right) \label{3.9.8c}   \]

The limits of the three quantum numbers

    
- \(n_{x} = 1, 2, 3, ...\infty\)
    
- \(n_{y} = 1, 2, 3, ...\infty\)
    
- \(n_{z} = 1, 2, 3, ...\infty\)

For each constant use the de Broglie Energy equation:

\[\varepsilon_{x} = \dfrac{n_{x}^{2}h^{2}}{8mL_x^{2}} \label{3.9.9}   \]

with \(n_{x} = 1...\infty\)

Do the same for variables \(n_y\) and \(n_z\). Combine Equation \(\ref{3.9.3}\) with Equations \(\ref{3.9.8a}\)-\(\ref{3.9.8c}\) to find the wavefunctions inside a 3D box.

\[\psi(r) = \sqrt{\dfrac{8}{V}}\sin \left( \dfrac{n_{x} \pi x}{L_x} \right) \sin \left(\dfrac{n_{y} \pi y}{L_y}\right) \sin \left(\dfrac{ n_{z} \pi z}{L_z} \right) \label{3D wave}   \]

with

\[V = \underbrace{L_x \times L_y \times L_z}_{\text{volume of box}} \nonumber \]

To find the Total Energy, add Equation \(\ref{3.9.9}\) and Equation \(\ref{3.9.6}\).

\[E_{n_x,n_y,n_z} = \dfrac{h^{2}}{8m}\left(\dfrac{n_{x}^{2}}{L_x^{2}} + \dfrac{n_{y}^{2}}{L_y^{2}} + \dfrac{n_{z}^{2}}{L_z^{2}}\right) \label{3.9.10}   \]

Notice the similarity between the energies a particle in a 3D box (Equation \(\ref{3.9.10}\)) and a 1D box.

## Degeneracy in a 3D Cube

The energy of the particle in a 3-D cube (i.e., \(L_x=L_y= L\)) in the ground state is given by Equation \(\ref{3.9.10}\) with \(n_x=1\), \(n_y=1\), and \(n_z=1\). This energy (\(E_{1,1,1}\)) is hence

\[E_{1,1,1} = \dfrac{3 h^{2}}{8mL^2} \nonumber \]

The ground state has only one wavefunction and no other state has this specific energy; the ground state and the energy level are said to be non-degenerate. However, in the 3-D cubical box potential the energy of a state depends upon the sum of the squares of the quantum numbers (Equation \ref{3D wave}). The particle having a particular value of energy in the excited state MAY has several different stationary states or wavefunctions. If so, these states and energy eigenvalues are said to be degenerate.

For the first excited state, three combinations of the quantum numbers \((n_x,\, n_y, \, n_z )\) are \((2,\,1,\,1),\, (1,2,1),\, (1,1,2)\). The sum of squares of the quantum numbers in each combination is same (equal to 6). Each wavefunction has same energy:

\[E_{2,1,1} =E_{1,2,1} = E_{1,1,2} = \dfrac{6 h^{2}}{8mL^2} \nonumber \]

Corresponding to these combinations three different wavefunctions and three different states are possible. Hence, the first excited state is said to be three-fold or triply degenerate. The number of independent wavefunctions for the stationary states of an energy level is called as the degree of degeneracy of the energy level. The value of energy levels with the corresponding combinations and sum of squares of the quantum numbers

\[n^2 \,= \, n_x^2+n_y^2+n_z^2 \nonumber \]

as well as the degree of degeneracy are depicted in Table 3.9.1
.

    Table 3.9.1
: Degeneracy properties of the particle in a 3-D cube with \(L_x=L_y= L\).
     | 
        

             | \(n_x^2+n_y^2+n_z^2\)
             | Combinations of Degeneracy

            (\(n_x\), \(n_y\), \(n_z\))
             | Total Energy

            (\(E_{n_x,n_y,n_z}\))
             | Degree of Degeneracy
        
    
    
        

             | 3
             | (1,1,1)
             |  
             |  
             |  
             |  
             |  
             | \(\dfrac{3 h^{2}}{8mL^2}\)
             | 1
        
        

             | 6
             | (2,1,1)
             | (1,2,1)
             | (1,1,2)
             |  
             |  
             |  
             | \(\dfrac{6 h^{2}}{8mL^2}\)
             | 3
        
        

             | 9
             | (2,2,1)
             | (1,2,2)
             | (2,1,2)
             |  
             |  
             |  
             | \(\dfrac{9 h^{2}}{8mL^2}\)
             | 3
        
        

             | 11
             | (3,1,1)
             | (1,3,1)
             | (1,1,3)
             |  
             |  
             |  
             | \(\dfrac{11 h^{2}}{8mL^2}\)
             | 3
        
        

             | 12
             | (2,2,2)
             |  
             |  
             |  
             |  
             |  
             | \(\dfrac{12 h^{2}}{8mL^2}\)
             | 1
        
        

             | 14
             | (3,2,1)
             | (3,1,2)
             | (2,3,1)
             | (2,1,3)
             | (1,3,2)
             | (1,2,3)
             | \(\dfrac{14 h^{2}}{8mL^2}\)
             | 6
        
        

             | 17
             | (2,2,3)
             | (3,2,2)
             | (2,3,2)
             |  
             |  
             |  
             | \(\dfrac{17 h^{2}}{8mL^2}\)
             | 3
        
        

             | 18
             | (1,1,4)
             | (1,4,1)
             | (4,1,1)
             |  
             |  
             |  
             | \(\dfrac{18 h^{2}}{8mL^2}\)
             | 3
        
        

             | 19
             | (1,3,3)
             | (3,1,3)
             | (3,3,1)
             |  
             |  
             |  
             | \(\dfrac{19 h^{2}}{8mL^2}\)
             | 3
        
        

             | 21
             | (1,2,4)
             | (1,4,2)
             | (2,1,4)
             | (2,4,1)
             | (4,1,2)
             | (4,2,1)
             | \(\dfrac{21 h^{2}}{8mL^2}\)
             | 6
        
    

 

When is there degeneracy in a 3-D box when none of the sides are of equal length (i.e., \(L_x \neq L_y \neq L_z\))?

###### Solution

From simple inspection of Equation \ref{3.9.10} or Table 3.9.1
, it is clear that degeneracy originates from different combinations of \(n_x^2/L_x^2\), \(n_y^2/L_y^2\) and \(n_z^2/L_z^2\) that give the same value. These will occur at common multiples of at least two of these quantities (the Least Common Multiple is one example). For example

if

\[\dfrac{n_x^2}{L_x^2} = \dfrac{n_y^2}{L_y^2} \nonumber \]

there will be a degeneracy. Also degeneracies will exist if

\[\dfrac{n_y^2}{L_y^2} = \dfrac{n_z^2}{L_z^2} \nonumber \]

or if

\[\dfrac{n_x^2}{L_x^2} = \dfrac{n_z^2}{L_z^2} \nonumber \]

and especially if

\[\dfrac{n_x^2}{L_x^2} = \dfrac{n_y^2}{L_y^2} = \dfrac{n_z^2}{L_z^2} \nonumber. \nonumber \]

There are two general kinds of degeneracies in quantum mechanics: degeneracies due to a symmetry (i.e., \(L_x=L_y\)) and accidental degeneracies like those above.

 

The 6th energy level of a particle in a 3D Cube box is 6-fold degenerate.

    
- What is the energy of the 7th energy level?
    
- What is the degeneracy of the 7th energy level?

    Answer a
    
    
\(\dfrac{17 h^{2}}{8mL^2}\)
    
    Answer b
    
    
three-fold (i.e., there are three wavefunctions that share the same energy.
    

## References

    
- Atkins, Peter. Physical Chemistry 5th Ed. USA. 1994.
    
- Fitts, Donald. Principles of Quantum Mechanics. United Kingdom, Cambridge. University Press. 1999
    
- McQuarrie. Donald. Physical Chemistry A Molecular Approach. Sausalito, CA. University Science Books. 1997.
    
- Riggs. N. V. Quantum Chemistry. Toronto, Ontario. The Macmillan Company. 1969
    
- C. A. Hollingsworth, Accidental Degeneracies of the Particle in a Box, J. Chem. Educ., 1990, 67 (12), p 999


## 3.S: The Schrödinger Equation and a Particle in a Box (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/03%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box/3.S%3A_The_Schrodinger_Equation_and_a_Particle_in_a_Box_(Summary)

### Particle in a box

The Hamiltonian inside the box (\(0 < x < L\)) is simply:

\[\op{H} = -\frac{\hbar}{2m}\frac{\partial^2}{\partial x^2}. \nonumber \]

Substituting this Hamiltonian into the Schrödinger equation and rearranging tells us that valid wavefunctions must satisfy:

\[\frac{\hbar}{2m}\frac{\partial^2}{\partial x^2}\ket{\psi} - E\ket{\psi} = 0, \nonumber \]

subject to the boundary conditions that \(\psi(0) = 0\) and \(\psi(L) = 0\).

Figure 1.1: Particle in a box model system

The general solution for this wave equation is

\[\psi(x) = A \cos \frac{\sqrt{2mE}}{\hbar}x + B \sin \frac{\sqrt{2mE}}{\hbar}x. \nonumber \]

The first boundary condition tells us that \(A = 0\), because \(\cos 0 = 1\). To satisfy the second boundary condition, we know that \(\sin n\pi = 0\), and therefore \(\psi(L) = 0\) when

\[\frac{\sqrt{2mE}}{\hbar}L = n\pi \quad n = 1,2,\ldots \nonumber \]

Note that \(n=0\) gives a physically uninteresting solution: the wavefunction everywhere is zero. Under the Born interpretation of the wavefunction, that means there is no particle in the box at all, and that’s not what we’re interested in. Now we can solve for energy

\[E_n = \frac{\pi^2\hbar^2n^2}{2mL^2} = \frac{h^2n^2}{8mL^2} \quad n = 1,2,\ldots \nonumber \]

and substitute this into our wave equation to get (after normalizing: \(\braket{\psi}{\psi}=1\))

\[\psi_n(x) = \sqrt{\frac{2}{L}} \sin \frac{n\pi x}{L} \quad n = 1,2,\ldots, \quad 0 \leq x \leq L \nonumber \]

Figure 1.2: Wavefunctions (a) and probability densities (b) for a particle in a one-dimensional box. Note that the

number of nodes is n - 1.

The one-dimensional particle in a box is sometimes used to estimate the energy of a \(\pi\) electron in a conjugated polyene.

### Particle in a 3D box

It is straightforward to show that a particle in a 3D box is simply an extension of the 1D problem. The wavefunction \(\psi(x,y,z)\) can be written as a product of independent one-dimensional functions \(\phi(x)\phi(y)\phi(z)\), and the energy can consequently be shown to be \(E = E_x + E_y + E_z\). This is actually an extremely important point– anytime a wavefunction can be expressed as a product of 1D functions, the individual components can be treated separately, and the total energy computed from a sum of the individual energies.

The particle in a 3D box, therefore, has (normalized) wavefunctions:

\[\psi(x,y,z) = \sqrt{\frac{8}{L_xL_yL_z}}\sin\frac{n_x \pi x}{L_x}\sin\frac{n_y \pi y}{L_y}\sin\frac{n_z \pi z}{L_z} \quad n_x,n_y,n_z = 1,2,\ldots \nonumber \]

and energies

\[E_{n_x,n_y,n_z} = \frac{h^2}{8m}\left(\frac{n_x^2}{L_x^2} + \frac{n_y^2}{L_y^2} + \frac{n_z^2}{L_z^2}\right) \quad n_x,n_y,n_z = 1,2,\ldots \nonumber \]

In the special case of a particle in a cube, \(L_x = L_y = L_z\), and we find that many of the states have the same energy (i.e., they are degenerate). The energies are

\[E_{n_x,n_y,n_z} = \frac{h^2}{8mL^2}\left(n_x^2 + n_y^2 + n_z^2\right) \nonumber \]

so they only depend on the sum of the squares of the \(x\), \(y\), and \(z\) quantum numbers. If we denote the wavefunctions in Dirac notation as \(\ket{n_x,n_y,n_z}\), the \(\ket{1,1,2}\), \(\ket{1,2,1}\), and \(\ket{2,1,1}\) states all have energy \((6h^2)/(8mL^2)\). These degeneracies arise naturally as a result of the symmetry of the system, and we will explore this concept in more detail when we talk about group theory.

Figure 1.3: Energy levels and degeneracies of a particle in a cube.

The particle in a 3D box can be used to model the confinement energy of electrons as a function of nanoparticle size.
