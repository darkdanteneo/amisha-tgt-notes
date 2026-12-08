# 5: The Harmonic Oscillator and the Rigid Rotor
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor


## 5.1: A Harmonic Oscillator Obeys Hooke's Law
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.01%3A_A_Harmonic_Oscillator_Obeys_Hooke's_Law

The motion of two atoms in a diatomic molecule can be separated into translational, vibrational, and rotational motions. Both rotation and vibrational motions are internal motions that do not change the center of mass for the molecule (Figure 5.1.1 ), which is described by translational motion. Quantum translational motions can be modeled with the particle in a box model discussed previously and rotation and vibration can be modeled via the rigid rotor and harmonic oscillator models, respectively.

Figure 5.1.1 : Two atoms connected by a vibrating bond. There is a rotation around the common center of mass, and oscillation in bond distance. (CC SA-BY, 3.0; www.cleonis.nl).

Before delving into the quantum mechanical harmonic oscillator, we will introduce the classical harmonic oscillator (i.e., involving classical mechanics) to build an intuition that we will extend to the quantum world. A classical description of the vibration of a diatomic molecule is needed because the quantum mechanical description begins with replacing the classical energy with the Hamiltonian operator in the Schrödinger equation. It also is interesting to compare and contrast the classical description with the quantum mechanical picture.

## The Classical Harmonic Oscillator

Simple harmonic oscillators about a potential energy minimum can be thought of as a ball rolling frictionlessly in a curved dish or a pendulum swinging frictionlessly back and forth (Figure 5.1.2 ). The restoring forces are precisely the same in either horizontal direction.

Figure 5.1.2 : A mass connected to a spring that follows Hooke's law is a system that, when displaced from its equilibrium position (\(x_o=0\)), experiences a restoring force, \(F\) that is proportional to the displacement, \(x\) from the equilibrium length (\(x_o\)). (CC BY-NC; Ümit Kaya via LibreTexts)

If we consider the bond to behave like a mass on a spring (Figure 5.1.2 ), then this restoring force (\(F\)) is proportional to the displacement (\(x\)) from the equilibrium length (\(x_o\)) - this is Hooke's Law:

\[ F = - kx \label {5.1.2} \]

where \(k\) is the force constant. Hooke's Law says that the force is proportional to, but in opposite direction to, the displacement (\(x\)). The force constant reflects the stiffness of the spring. The idea incorporated into the application of Hooke's Law to a diatomic molecule is that when the atoms move away from their equilibrium positions, a restoring force is produced that increases proportionally with the displacement from equilibrium. The potential energy for such a system increases quadratically with the displacement.

\[ V (x) = \dfrac {1}{2} k x^2 \label {5.1.3} \]

Hooke's Law or the harmonic (i.e. quadratic) potential given by Equation \(\ref{5.1.3}\) is an excellent approximation for the vibrational oscillations of molecules. The magnitude of the force constant \(k\) depends upon the nature of the chemical bond in molecular systems just as it depends on the nature of the spring in mechanical systems. The larger the force constant, the stiffer the spring or the stiffer the bond. Since it is the electron distribution between the two positively charged nuclei that holds them together, a double bond with more electrons has a larger force constant than a single bond, and the nuclei are held together more tightly.

##### Caution

A stiff bond with a large force constant is not necessarily a strong bond with a large dissociation energy. A harmonic oscillator has no dissociation energy since it CANNOT be broken - there is always a restoring force to keep the molecule together. This is one of many deficiencies in using the harmonic oscillator model to describe molecular vibrations.

 

You may have questioned the applicability of the harmonic oscillator model involving one moving mass bound to a fix wall via a spring like in Figure 5.1.2 for the vibration of a diatomic molecule with two moving masses like in Figure 5.1.1 . It turned out the two are mathematically the same with internal vibration motion described by a single reduced particle with a reduced mass \(μ\).

Figure 5.1.3 : Diagrams of the coordinate systems and relevant vectors for the motion of (a) a two-particle diatomic molecule with atoms of mass \(m_1\) and \(m_2\) and (b) the equivalent one-particle pseudo-particle of reduced mass \(\mu\). (CC BY-NC; Ümit Kaya via LibreTexts)

For a diatomic molecule, Figure 5.1.3 , the vector \(\vec{r}\) corresponds to the internuclear axis. The magnitude or length of \(r\) is the bond length, and the orientation of \(r\) in space gives the orientation of the internuclear axis in space. Changes in the orientation correspond to rotation of the molecule, and changes in the length correspond to vibration. The change in the bond length from the equilibrium bond length is the vibrational coordinate for a diatomic molecule.

 

    
- Show that minus the first derivative of the harmonic potential energy function in Equation \(\ref{5.1.3}\) with respect to \(x\) is the Hooke's Law force in Equation \ref{5.1.2}.
    
- Show that the second derivative is the force constant, \(k\).
    
- At what value of \(x\) is the potential energy a minimum; at what value of \(x\) is the force zero?
    
- Sketch graphs to compare the potential energy and the force for a system with a large force constant to one with a small force constant.

Solution a

Hooke's Law for a spring entails that the force applied on a spring \(F\) is equal to the force constant, \(-k\) times the distance compressed or stretched, \(x\) (Equation \ref{5.1.2}). The derivative of \(V(x) = 0.5 k x^2\) is

\[V'(x) = (2)\left(\dfrac{1}{2}\right)kx = kx. \nonumber \]

The negative of this is \(-V'(x) = -kx\) which is exactly equal to Hooke's Law.

Solution b

The second derivative

\[V"(x) = \dfrac{d}{dx} kx = k \nonumber \]

Thus, the second derivative of this equation for potential energy is equal to the force constant, \(k\).

Solution c

To find the minimum potential energy, it is easiest to set the first derivative equal to zero and solve for x. When \(V'(x) = kx = 0\) then x must be equal to zero. Thus, the minimum potential energy is when x=0. Plugging this into Hooke's Law, \(F(0) = -k(0) = 0\) so this is also the value for x when the force is zero.

Solution d

The force constant has a drastic effect on both the potential energy and the force. A system with a large force constant requires minimal change in \(x\) to have a drastic change in potential energy or force, whereas a system with a small force constant is the exact opposite phenomenon.

## Solving the Harmonic Oscillator Model

The classical equation of motion for a one-dimensional simple harmonic oscillator with a particle of mass \(m\) attached to a spring having spring constant \(k\) is

\[ m \dfrac{d^2x(t)}{dt^2} = -kx(t) \label{5.1.4a} \]

which can be rewritten in the standardform:

\[ \dfrac{d^2x(t)}{dt^2} + \dfrac{k}{m}x(t) = 0 \label{5.1.4b} \]

Equation \(\ref{5.1.4a}\) is a linear second-order differential equation that can be solved by the standard method of factoring and integrating. The resulting solution to Equation \(\ref{5.1.4a}\) is

\[ x(t) = x_o \sin (\omega t + \phi) \label{5.1.5} \]

with

\[\omega = \sqrt{\dfrac{k}{m}} \label{5.1.6} \]

and the momentum \(\) has time dependence

\[\begin{align*} p &= mv \\[4pt] &=mx_o \omega \cos (\omega t + \phi) \label{5.1.7} \end{align*} \]

Figure 5.1.4 show the displacement of the bond from its equilibrium length as a function of time. Such motion is called harmonic.

Figure 5.1.4 : Solution to the Harmonic Oscillator. Displacement (y-axis) is plotted as a function of time.

 

Substitute the following functions into Equation \(\ref{5.1.4b}\) to demonstrate that they are both possible solutions to the classical equation of motion.

    
- \(x(t) = x_0 e^{i \omega t} \)
    
- \(x(t) = x_0 e^{-i \omega t}\)

where

\[ \omega = \sqrt {\dfrac {k}{m}} \nonumber \]

Note that the Greek symbol \(\omega\) for frequency represents the angular frequency \(2π\nu\).

Solution a

This requires simply placing the given function \(x(t) = x_0 e^{i \omega t} \) into Equation \(\ref{5.1.4b}\).

\[ \begin{align*} \frac{d^2 x(t) }{dt^2} + \frac{k}{m} x(t) &= 0 \\[4pt] \frac{d^2 }{dt^2} \left( x_o e^{i \omega t} \right)+ \frac{k}{m}x_o e^{i \omega t} &= 0\\[4pt] x_o \frac{d^2 }{dt^2} \left( e^{i \omega t} \right)+ \frac{k}{m}x_o e^{i \omega t} &= 0 \\[4pt] x_o i^2 \omega^2 \left( e^{i \omega t} \right)+ \frac{k}{m}x_o e^{i \omega t} &= 0 \\[4pt] x_o i^2 \omega^2 e^{i \omega t} + \frac{k}{m}x_o e^{i \omega t} &= 0 \\[4pt] x_o i^2 \omega^2 + \frac{k}{m}x_o &= 0 \\[4pt] -x_o \frac{k}{m}+ \frac{k}{m}x_o = 0 \; \textrm{ with } \; \omega &= \sqrt{\frac{k}{m}} \end{align*} \]

Solution b

This requires simply placing the given function \(x(t) = x_0 e^{-i \omega t}\) into Equation \(\ref{5.1.4b}\).

\[ \begin{align*} \frac{d^2 x(t) }{dt^2} + \frac{k}{m} x(t) &= 0 \\[4pt] \frac{d^2 }{dt^2} \left( x_o e^{-i \omega t} \right)+ \frac{k}{m}x_o e^{-i \omega t}& = 0 \\[4pt] x_o \frac{d^2 }{dt^2} \left( e^{-i \omega t} \right)+ \frac{k}{m}x_o e^{-i \omega t} &= 0 \\[4pt] x_o i^2 \omega^2 \left( e^{-i \omega t} \right)+ \frac{k}{m}x_o e^{-i \omega t} &= 0 \\[4pt] x_o i^2 \omega^2 e^{-i \omega t} + \frac{k}{m}x_o e^{-i \omega t}& = 0\\[4pt] x_o i^2 \omega^2 + \frac{k}{m}x_o &= 0 \\[4pt] -x_o \frac{k}{m}+ \frac{k}{m}x_o = 0 \; \textrm{ with } \; \omega &= \sqrt{\frac{k}{m}} \end{align*} \]

 

Show that sine and cosine functions also are solutions to Equation \(\ref{5.1.4b}\).

    Answer
    
    
Using Equation \(\ref{5.1.4b}\)

    
\[\frac{d^2x(t)}{dt^2} +\frac{k}{m}x(t)=0 \nonumber \]

    
with \(\omega =\sqrt{\frac{k}{m}}\).

    
For

    
\[\begin{align*} x(t)=x_{o} \sin(\omega t+\phi) \end{align*} \]

    
Take the second derivative of \(x(t)\)

    
\[\begin{align*} \frac{d^2x(t)}{dt} &=-\omega^2x_{o}\sin(\omega t+\phi) \\[4pt] &= \omega^2 x_{o}\sin(\omega t+\phi) \\[4pt] &=-\frac{k}{m}x_{o} \sin \left(\sqrt{\frac{k}{m}}t+\phi \right) \end{align*} \]

    
Plug in \(x(t)\) and the second derivative of \(x(t)\) into Equation \(\ref{5.1.4b}\)

    
\[\begin{align*} -\frac{k}{m}x_{o}\sin \left(\sqrt{ \frac{k}{m}} t + \phi \right) + \frac{k}{m} x_{o} \sin \left(\sqrt{\frac{k}{m}} t + \phi \right) =0 \end{align*} \]

    
Hence, the sine equation is a solution to Equation \(\ref{5.1.4b}\)

    
We do the same for the cosine function

    
\[x(t)=x_{o}\cos(\omega t + \phi) \nonumber \]

    
Take the second derivative of \(x(t)\)

    
\[ \begin{align*} \frac{d^2x(t)}{dt} &=-\omega^2x_{o}\cos(\omega t + \phi) \\[4pt] &= -\omega^2x_{o}\cos( \omega t +\phi) \\[4pt] &=-\frac{k}{m} x_{o} \cos\left( \sqrt{\frac{k}{m}} t + \phi \right ) \end{align*} \]

    
Plug in \(x(t)\) and the second derivative of \(x(t)\) into Equation \(\ref{5.1.4b}\)

    
\[\begin{align*} -\frac{k}{m}x_{o} \cos\left( \sqrt{\frac{k}{m}} t + \phi \right) + \frac{k}{m}x_{o} \cos\left( \sqrt{\frac{k}{m}}t + \phi \right)=0 \end{align*} \]

    
The cosine equation is also a solution to Equation \(\ref{5.1.4b}\).
    

 

Identify what happens to the frequency of the motion as the force constant increases in one case and as the mass increases in another case. If the force constant is increased 9-fold and the mass is increased by 4-fold, by what factor does the frequency change?

    Answer
    
    
This is a simple application of Equation \ref{5.1.6}. As the force constant increases, the frequency of the motion increases, while as the mass increases, the frequency of the motion decreases. If the force constant increased 9-fold and the mass increased 4-fold,

    
\[ω=\sqrt{\dfrac{9k}{4m}}= \dfrac{3}{2} \left(\dfrac{k}{m}\right) \nonumber \]

    
The entire frequency of motion would increase by a factor of 3/2.
    

## Harmonic Oscillator Energies

The energy of the vibration is the sum of the kinetic energy and the potential energy. The momentum associated with the harmonic oscillator is

\[p = m \dfrac {dx}{dt} \label {5.1.8} \]

so combining Equations \ref{5.1.8} and \ref{5.1.3}, the total energy can be written as

\[ \begin{align} E &= T + V \\[4pt] &= \dfrac {p^2}{2 m} + \dfrac {k}{2} x^2 \label {5.1.9} \end{align} \]

The total energy of the harmonic oscillator is equal to the maximum potential energy stored in the spring when \(x = \pm A\), called the turning points (Figure 5.1.5 ). The total energy (Equation \(\ref{5.1.9}\)) is continuously being shifted between potential energy stored in the spring and kinetic energy of the mass.

Figure 5.1.5 : The potential \(V(x)\) for a harmonic oscillator. Vertical axis energy; horizontal axis displacement \(x\). The potential energy \(V(x) = ½ kx^2\) is shown in red. (Paul Wormer Wikipedia).

The motion of a classical oscillator is confined to the region where its kinetic energy is nonnegative, which is what the energy relation Equation \ref{5.1.9} says. Physically, it means that a classical oscillator can never be found beyond its turning points, and its energy depends only on how far the turning points are from its equilibrium position. The energy of a classical oscillator changes in a continuous way. The lowest energy that a classical oscillator may have is zero, which corresponds to a situation where an object is at rest at its equilibrium position. The zero-energy state of a classical oscillator simply means no oscillations and no motion at all (a classical particle sitting at the bottom of the potential well in Figure 5.1.5 ). When an object oscillates, no matter how big or small its energy may be, it spends the longest time near the turning points, because this is where it slows down and reverses its direction of motion. Therefore, the probability of finding a classical oscillator between the turning points is highest near the turning points and lowest at the equilibrium position. (Note that this is not a statement of preference of the object to go to lower energy. It is a statement about how quickly the object moves through various regions.)

 

    
- What happens to the frequency of the oscillation as the vibration is excited with more and more energy?
    
- What happens to the maximum amplitude of the vibration as it is excited with more and more energy?

###### Solution

a. Frequency

The energy of the harmonic oscillator can be written as

\[E_{v}=h v\left(v+\dfrac{1}{2}\right) \nonumber \]

and the frequency of oscillation is \(\omega=\sqrt{\frac{k}{m}}\). Notice that the frequency depends only on the stiffness (\(k\)) and reduced mass (\(\mu\)) of the oscillator and not on the energy. Hence, increasing the energy of the vibrations does not affects its frequency.

b. Amplitude

The kinetic and potential terms for energy of the harmonic oscillator can be written as

\[\begin{align*} E &=K+V \\[4pt] &=\frac{1}{2} m \omega^{2} A^{2} \sin ^{2} \omega t+\frac{1}{2} k A^2 \cos^2 \omega t \end{align*} \]

with \(\omega=\sqrt{\frac{k}{m}}\) so

\[\begin{align*} E &=\frac{1}{2} k A^{2}\left(\sin ^{2} \omega t+\cos^2 \omega t\right) \\[4pt] &= \frac{1}{2} k A^2 \end{align*} \]

The maximum amplitude of the vibration will increase as the energy increases.

 

If a molecular vibration is excited by collision with another molecule and is given a total energy \(E_{hit}\) as a result, what is the maximum amplitude of the oscillation? Is there any constraint on the magnitude of energy that can be introduced?

    Answer
    
    
The equation that defines the energy of a molecular vibration can be approximated is:

    
\[E_{h i t}=T+V=\frac{p^{2}}{2 m}+\frac{k}{2} x \nonumber \]

    
The maximum amplitude of a harmonic oscillator is equal to x when the kinetic energy term of total energy equals zero

    
\[E_{hit}=\frac{k}{2}x \nonumber \]

    
Solving for x gives the maximum amplitude:

    
\[x=\sqrt{\frac{2}{k} E_{h i t}} \nonumber \]

    
The constraint for the energy that can be introduced cannot be greater than the energy required to break the bond between atoms.


## 5.2: The Equation for a Harmonic-Oscillator Model of a Diatomic Molecule Contains the Reduced Mass of the Molecule
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.02%3A_The_Equation_for_a_Harmonic-Oscillator_Model_of_a_Diatomic_Molecule_Contains_the_Reduced_Mass_of_the_Molecule

For studying the energetics of molecular vibration we take the simplest example, a diatomic heteronuclear molecule \(\ce{AB}\). Let the respective masses of atoms \(\ce{A}\) and \(\ce{B}\) be \(m_A\) and \(m_B\). For diatomic molecules, we define the reduced mass \(\mu_{AB}\) by:

\[ \mu_{AB}=\dfrac{m_A\, m_B}{m_A+m_B} \label{5.2.1} \]

Reduced mass is the representation of a two-body system as a single-body one. When the motion (displacement, vibrational, rotational) of two bodies are only under mutual interactions, the inertial mass of the moving body with respect to the body at rest can be simplified to a reduced mass.

## Reduced Mass

Viewing the multi-body system as a single particle allows the separation of the motion: vibration and rotation, of the particle from the displacement of the center of mass. This approach greatly simplifies many calculations and problems.

Figure 5.2.1 : a) the individual vectors to the particles \(m_1\) and \(m_2\) in the coordinate space and the resultant vector. b) center of mass. c) reduced mass. (CC BY-NC; Ümit Kaya via LibreTexts)

This concept is readily used in the general motion of diatomics, i.e. simple harmonic oscillator (vibrational displacement between two bodies, following Hooke's Law), the rigid rotor approximation (the moment of inertia about the center of mass of a two-body system), spectroscopy, and many other applications.

 

Determine the reduced mass of the two body system of a proton and electron with \(m_{proton} = 1.6727 \times 10^{-27}\, kg\) and \(m_{electron} = 9.110 \times 10^{-31}\, kg\)).

    Answer
    
    
\[\begin{align*} \mu_{pe} &= \dfrac{(1.6727 \times 10^{-27})(9.110 \times 10^{-31})}{1.6727 \times 10^{-27} + 9.110 \times 10^{-31}} \\[4pt] &= 9.105 \times 10^{-31} kg \end{align*} \]
    

## The Quantum Harmonic Oscillator

The classical Harmonic Oscillator approximation is a simple yet powerful representation of the energetics of an oscillating spring system. Central to this model is the formulation of the quadratic potential energy

\[V(x) \approx \dfrac {1}{2} kx^2 \label{potential} \]

One problem with this classical formulation is that it is not general. We cannot use it, for example, to describe vibrations of diatomic molecules, where quantum effects are important. This require the formulation for Schrödinger Equation using Equation \ref{potential}.

\[ \hat{H} | \psi \rangle = \left[ \dfrac {-\hbar^2}{2\mu} \dfrac {d^2 }{d x^2} + \dfrac {1}{2}kx^2 \right ] | \psi \rangle = E|\psi \rangle \nonumber \]

Solving this quantum harmonic oscillator is appreciably harder than solving the Schrödinger Equation for the simpler particle-in-the-box model and is outside the scope of this text. However, as with most quantum modules (and in contrast to the classical harmonic oscillator), the energies are quantized in terms of a quantum number (\(v\) in this case):

\[ \begin{align} E_v &= \hbar \left(\sqrt {\dfrac {k}{\mu}} \right) \left(v + \dfrac {1}{2} \right) \\[4pt] &= h \nu \left(v+\dfrac {1}{2} \right) \end{align} \nonumber \]

with the natural vibrational frequency of the system given as

\[\nu = \dfrac{1}{2 \pi}\sqrt {\dfrac {k}{\mu}} \label{freq} \]

and the mass, \(\mu\), is the reduced mass of the system (Equation \ref{5.2.1}).

##### Warning

Be careful to distinguish \(\nu\), the symbol for the natural frequency (as a Greek nu) from \(v\) the quantum harmonic oscillator quantum number (Latin \(v\)).

##### Caution: Do Not Use Atomic Weights to Calculate Reduced Masses

The vibrational frequencies given by Equation \ref{freq} depend on the force constants (\(k\)) and the atomic masses of the vibrating nuclei via the reduced mass (\(\mu\)). It should be clear that the substitution of one isotope of an atom in a molecule for another isotope will affect the atomic masses and therefore the reduced mass (via Equation \ref{5.2.1}) and therefore the vibrational frequencies (via Equation \ref{freq}).

It is important to remember that the Periodic Table gives only atomic weights of elements, which are scaled averages of atoms normally encountered in the laboratory (Table 5.2.1). To properly discuss vibrational frequencies of molecules, we need to know (or denote) the specific isotopes in the molecule. Check Table A4 for that information.

    Table 5.2.1: Atomic Mass and Isotope Composition. Consult Table A4 for more extensive table.
     | 
        

             | isotope
             | atomic mass (in amu)
             | isotopic abundance (%)
        
    
    
        

             | 1H
             | 1.007825
             | 99.985
        
        

             | 2H
             | 2.0140
             | 0.015
        
        

             | 35Cl
             | 35.968852
             | 75.77
        
        

             | 37Cl
             | 36.965903
             | 24.23
        
        

             | 79Br
             | 78.918336
             | 50.69
        
        

             | 81Br
             | 80.916289
             | 49.31
        
    

 

What are the reduced mass for \(\ce{^1H^35Cl}\) and \(\ce{^1H^37Cl}\)? If the spring constants for vibrations of both molecules are equal and estimated at \(478 \,N/m\), what are the natural vibrational frequencies of these two molecules?

###### Solution

The periodic table gives an atomic weight of 35.45 amu for chlorine, but remember this is the the average of the natural abundances of different chlorine isotopes which is dictated primary by two isotopes: \(\ce{^35Cl}\) and \(\ce{^37Cl}\). For this problem, we need the exact mass of the \(\ce{^1H}\), \(\ce{^35Cl}\), and \(\ce{^37Cl}\) isotopes. Check Table A4 for that information.

For \(\ce{^1H^35Cl}\):

\[\begin{align*} \text{Reduced mass} &= \dfrac{m_1m_2}{m_1+m_2} \\[4pt] &= \dfrac{m_\ce{H}m_\ce{^35Cl}}{m_\ce{H}+m_\ce{^35Cl}} \\[4pt] &= \dfrac{(1.0078)(34.9688)}{1.0078 + 34.9688)}\, amu \\[4pt] &= 0.9796\,amu\end{align*} \]

or when converted into kg is \(1.629 \times 10^{-27}\,kg\).

For \(\ce{^1H^37Cl}\):

\[\begin{align*} \text{Reduced mass} &= \dfrac{m_1m_2}{m_1+m_2} \\[4pt] &= \dfrac{m_\ce{H}m_\ce{^37Cl}}{m_\ce{H}+m_\ce{^37Cl}} \\[4pt] &= \dfrac{(1.0078)(36.965)}{1.0078 + 36.965)}\, amu \\[4pt] &= 0.9810\,amu\end{align*} \]

or when converted into kg is \(1.6291 \times 10^{-27}\,kg\). This is only 0.29% bigger.

Equation \ref{freq} is used to predict the respective vibrational frequencies of these two molecules.

For \(\ce{^1H^35Cl}\):

\[\begin{align*} \nu &= \dfrac{1}{2 \pi}\sqrt {\dfrac {k}{\mu}} \\[4pt] &= \dfrac{1}{2 \pi}\sqrt {\dfrac {478 \,N/m}{1.629 \times 10^{-27}\,kg}} \\[4pt] &= 8.6394×10^{13} s^{-1} \end{align*} \]

For \(\ce{^1H^37Cl}\):

\[\begin{align*} \nu &= \dfrac{1}{2 \pi}\sqrt {\dfrac {k}{\mu}} \\[4pt] &= \dfrac{1}{2 \pi}\sqrt {\dfrac {478 \,N/m}{1.629 \times 10^{-27}\,kg}} \\[4pt] &= 8.621×10^{13} s^{-1} \end{align*} \]

As with the differences in the reduced masses, the differences in the vibrational frequencies of these two molecules is quite small. However, high resolution IR spectroscopy can easily distinguish the vibrations between these two molecules. Exercise 5.2.1 will demonstrate that this "isotope effect" is not always a small effect.

 

The force constant is weakly sensitive to the specific isotopes in a molecule (and we typically assume it is isotope independent). If the \(k = 478 \,N/m\) for both \(\ce{H^{35}Cl}\) and \(\ce{H^{37}Cl}\). What are the vibration frequencies in these two diatomic molecules.

    Answer
    
    
\(\ce{H^{35}Cl}\): 2886 cm-1

    
\(\ce{D^{35}Cl}\): 2081 cm-1


## 5.3: The Harmonic Oscillator Approximates Molecular Vibrations
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.03%3A_The_Harmonic_Oscillator_Approximates_Molecular_Vibrations

- Understand the utility and limits of using the quantum harmonic oscillator as a model for molecular vibrations

The quantum harmonic oscillator is one of the most important model systems in quantum mechanics. This is due in partially to the fact that an arbitrary potential curve \(V(x)\) can usually be approximated as a harmonic potential at the vicinity of a stable equilibrium point. Furthermore, it is one of the few quantum-mechanical systems for which an exact, analytical solution exists. Solving other potentials typically require either approximations or numerical approaches to identify the corresponding eigenstates and eigenvalues (i.e., wavefunctions and energies).

A general potential energy (\(V(x)\)) curve for a molecular vibration can be expanded as a Taylor series

\[V(x) = V(x_0) + \left. \dfrac {d V(x)}{d x} \right|_{x_0}^{x} (x - x_0) + \left. \dfrac {1}{2!} \dfrac {d^2 V(x)}{d x^2} \right|_{x_0}^{x} (x - x_0)^2 + \ldots + \left. \dfrac {1}{n!} \dfrac {d^n V(x)}{d x^n} \right|_{x_0}^{x} (x - x_0)^n \label{5.3.1} \]

It is important to note that this approximation is only good for \(x\) near \(x_0\), and that \(x_0\) stands for the equilibrium bond distance. \(V(x)\) is often (but not always) shortened to the cubic term and can be rewritten as

\[V(x) = \dfrac {1}{2} kx^2 + \dfrac {1}{6} \gamma x^3 \label{5.3.2} \]

where \(V(x_0) = 0\), \(k\) is the harmonic force constant (harmonic term), and \(\gamma\) is the first anharmonic term (i.e., cubic). As Figure 5.3.2 demonstrates, the harmonic oscillator (red curve) is a good approximation for the exact potential energy of a vibration (blue curve).

Figure 5.3.1: The vibration of the \(\ce{HCl}\) molecule is really an anharmonic oscillator, but can be approximated as a harmonic oscillator at low energies. In this animation, \(\ce{HCl}\) is vibrating at the \(E_3\) energy level. \(D_0\) is dissociation energy here, \(r_0\) bond length, \(V\) potential energy. Energy is expressed in wavenumbers. The hydrogen chloride molecule is attached to the coordinate system to show bond length changes on the curve. (CC BY-SA 3.0; Darekk2 via Wikipedia).

Adding anharmonic perturbations to the harmonic oscillator (Equation \(\ref{5.3.2}\)) better describes molecular vibrations. Anharmonic oscillation is defined as the deviation of a system from harmonic oscillation, or an oscillator not oscillating in simple harmonic motion. Anharmonic oscillation is described as the restoring force is no longer proportional to the displacement. Adding the cubic term (Figure 5.3.2 ; green curve) improves the harmonic oscillation approximation especially under greater displacement from equilibrium.

Figure 5.3.2: (left) Deviation from simple harmonic potential approximation (red curve) of true/exact potential (blue curve) with cubic term (green). (right) Expansion with positive or negative quartic terms. (CC BY 4.0; Ümit Kaya via LibreTexts)

Naturally, adding higher order anharmonic terms, like quartic terms (Figure \(\PageIndex{2; right}\)) improve the approximation. Almost all diatomics have experimentally determined potentials for their lowest energy states. \(\ce{H2}\), \(\ce{Li2}\), \(\ce{O2}\), \(\ce{N2}\), and \(\ce{F2}\) with terms up to \(n < 10\) determined of Equation \(\ref{5.3.1}\).

Figure 5.3.1 shows the the general potential with (numerically) calculated energy levels (\(E_0\), \(E_1\) etc.). \(D_o\) is the dissociation energy, which is different from the well depth \(D_e\). These vibrational energy levels of this plot can be calculated using the harmonic oscillator model (i.e., Equation 5.3.1 with the Schrödinger equation) and have the general form

\[ E_v = \left(v + \dfrac{1}{2}\right) v_e - \left(v + \dfrac{1}{2}\right)^2 v_e x_e + \left(v + \dfrac{1}{2}\right)^3 v_e y_e + \text{higher terms} \nonumber\]

where \( v \) is the vibrational quantum number and \( x_e\) and \( y_e\) are the first and second anharmonicity constants, respectively.

The \(v = 0\) level is the vibrational ground state. Because this potential is less confining than a parabola used in the harmonic oscillator, the energy levels become less widely spaced at high excitation (Figure 5.3.1 ; top of potential).

 

The harmonic oscillation is a great approximation of a molecular vibration, but has key limitations:

    
- Due to equal spacing of energy, all transitions occur at the  same  frequency (i.e. single line spectrum). However experimentally many lines are often observed (called overtones).
    
- The harmonic oscillator does not predict bond dissociation; you cannot break it no matter how much energy is introduced.

 

A more powerful approach than just "patching up" the harmonic oscillator solution with anharmonic corrections is to adopt a different potential (\(V(x)\)). One such approach is the Morse potential, named after physicist Philip M. Morse, and a better approximation for the vibrational structure of the molecule than the harmonic oscillator because it explicitly includes the effects of bond breaking and accounts for the anharmonicity of real bonds (Figure 5.3.4 ).

Figure 5.3.4: The Morse potential (blue) and harmonic oscillator potential (green). Unlike the energy levels of the harmonic oscillator potential, which are evenly spaced by ħω, the Morse potential level spacing decreases as the energy approaches the dissociation energy. The dissociation energy \(D_e\) is larger than the true energy required for dissociation \(D_0\) due to the zero point energy of the lowest (\(v = 0\)) vibrational level. from Wikipedia.

The Morse Potential is a good approximation to \(V(x)\) and is best when looking for a general formula for all \(x\) from 0 to \(\infty\), not just applicable for the local region around the \(x_o\):

\[V(x) = D(1-e^{-\beta (x - x_0)})^2 \label{5.3.8} \]

with \(V(x = x_0) = 0\) and \(V(x = \infty) = D\).

The Morse Potential (Figure 5.3.4 ) approaches zero at infinite \(r_e\) and equals \(-D_e\) at its minimum (i.e. \(r=r_e\)). It clearly shows that the Morse potential is the combination of a short-range repulsion term (small \(r\) values) and a long-range attractive term (large \(r\) values).

Solving the Schrödinger Equation with the Morse Potential (Equation \ref{5.3.8}) is not trivial, but can be done analytically.

\[ \hat{H}|\psi \rangle = E_n | \psi \rangle \nonumber \]

with

\[ \begin{align*} \hat{H} &= \hat{T} + \hat{V} \\[4pt] &= \dfrac{- \hbar ^2 d^2}{2m \;dx^2} + D(1-e^{-\beta (x - x_0)})^2 \end{align*} \]

The solutions and energies for the Morse potential will not be used in this course and will not be discussed in more detail.


## 5.4: The Harmonic Oscillator Energy Levels
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.04%3A_The_Harmonic_Oscillator_Energy_Levels

For a classical oscillator, we know exactly the position, velocity, and momentum as a function of time. The frequency of the oscillator (or normal mode) is determined by the reduced mass \(\mu\) and the effective force constant \(k\) of the oscillating system and does not change unless one of these quantities is changed. There are no restrictions on the energy of the oscillator, and changes in the energy of the oscillator produce changes in the amplitude of the vibrations experienced by the oscillator.

Figure 5.4.1 : Potential energy function and first few energy levels for harmonic oscillator. (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

For the quantum mechanical oscillator, the oscillation frequency of a given normal mode is still controlled by the mass and the force constant (or, equivalently, by the associated potential energy function). However, the energy of the oscillator is limited to certain values. The allowed quantized energy levels are equally spaced and are related to the oscillator frequencies as given by Equation \(\ref{5.4.1}\) and Figure 5.4.1 .

\[E_v = \left ( v + \dfrac {1}{2} \right ) \hbar \omega = \left ( v + \dfrac {1}{2} \right ) h \nu \label {5.4.1} \]

with

\[v = 0, 1, 2, 3, \cdots \infty \nonumber \]

In a quantum mechanical oscillator, we cannot specify the position of the oscillator (the exact displacement from the equilibrium position) or its velocity as a function of time; we can only talk about the probability of the oscillator being displaced from equilibrium by a certain amount. This probability is given by

\[P_{Q \rightarrow Q + dQ} = \int_{Q}^{Q + dQ} \psi ^*_v (Q) \psi _v (Q) dQ \label {5.4.3} \]

We can, however, calculate the average displacement and the mean square displacement of the atoms relative to their equilibrium positions. This average is just \(\left \langle Q \right \rangle\), the expectation value for \(Q\), and the mean square displacement is \(\left \langle Q^2 \right \rangle\), the expectation value for \(Q^2\). Similarly we can calculate the average momentum \(\left \langle P_Q \right \rangle\), and the mean square momentum \(\left \langle P^2_Q \right \rangle\), but we cannot specify the momentum as a function of time.

Physically what do we expect to find for the average displacement and the average momentum? Since the potential energy function is symmetric around \(Q = 0\), we expect values of \(Q > 0\) to be equally as likely as \(Q < 0\). The average value of \(Q\) therefore should be zero.

These results for the average displacement and average momentum do not mean that the harmonic oscillator is sitting still. As for the particle-in-a-box case, we can imagine the quantum mechanical harmonic oscillator as moving back and forth and therefore having an average momentum of zero. Since the lowest allowed harmonic oscillator energy, \(E_0\), is \(\dfrac{\hbar \omega}{2}\) and not 0, the atoms in a molecule must be moving even in the lowest vibrational energy state. This phenomenon is called the zero-point energy or the zero-point motion, and it stands in direct contrast to the classical picture of a vibrating molecule. Classically, the lowest energy available to an oscillator is zero, which means the momentum also is zero, and the oscillator is not moving.

 

Compare the quantum mechanical harmonic oscillator to the classical harmonic oscillator at \(v=1\) and \(v=50\).

    Answer
    
    
At v=1 the classical harmonic oscillator poorly predicts the results of quantum mechanical harmonic oscillator, and therefore reality. At v=1 the particle will be near the ground state and the classical model will predict the particle to spend most it's time on the outer edges when the KE goes to zero and PE is at a maximum, while the quantum model says the opposite and that the particle will be more likely to be found in the center. At v=50 the quantum model will begin to match the classical much more closely, with the particle most likely to be found at the edges. The quantum model looking more like the classical at higher quantum numbers can be referred to as the correspondence principle.
    

Since the average values of the displacement and momentum are all zero and do not facilitate comparisons among the various normal modes and energy levels, we need to find other quantities that can be used for this purpose. We can use the root mean square deviation (see also root-mean-square displacement) (also known as the standard deviation of the displacement) and the root-mean-square momentum as measures of the uncertainty in the oscillator's position and momentum.

For a molecular vibration, these quantities represent the standard deviation in the bond length and the standard deviation in the momentum of the atoms from the average values of zero, so they provide us with a measure of the relative displacement and the momentum associated with each normal mode in all its allowed energy levels. These are important quantities to determine because vibrational excitation changes the size and symmetry (or shape) of molecules. Such changes affect chemical reactivity, the absorption and emission of radiation, and the dissipation of energy in radiationless transitions.

The harmonic oscillator wavefunctions form an orthonormal set; this means that all functions in the set are normalized individually

\[\int \limits _{-\infty}^{\infty} \psi ^*_v (x) \psi _v (x) dx = 1 \label {5.4.4} \]

and are orthogonal to each other.

\[\int \limits _{-\infty}^{\infty} \psi ^*_{v'} (x) \psi _v (x) dx = 0 \;\; \text {for} \;\; v' \ne v \label {5.4.5} \]

The fact that a family of wavefunctions forms an orthonormal set is often helpful in simplifying complicated integrals. We will use these properties when we determine the harmonic oscillator selection rules for vibrational transitions in a molecule and calculate the absorption coefficients for the absorption of infrared radiation.

Finally, we can calculate the probability that a harmonic oscillator is in the classically forbidden region. What does this tantalizing statement mean? Classically, the maximum extension of an oscillator is obtained by equating the total energy of the oscillator to the potential energy, because at the maximum extension all the energy is in the form of potential energy. If all the energy weren't in the form of potential energy at this point, the oscillator would have kinetic energy and momentum and could continue to extend further away from its rest position. Interestingly, as we show below, the wavefunctions of the quantum mechanical oscillator extend beyond the classical limit, i.e. beyond where the particle can be according to classical mechanics.

The lowest allowed energy for the quantum mechanical oscillator is called the zero-point energy, \(E_0 = \dfrac {\hbar \omega}{2} \). Using the classical picture described in the preceding paragraph, this total energy must equal the potential energy of the oscillator at its maximum extension. We define this classical limit of the amplitude of the oscillator displacement as \(Q_0\). When we equate the zero-point energy for a particular normal mode to the potential energy of the oscillator in that normal mode, we obtain

\[ \dfrac {\hbar \omega}{2} = \dfrac {k Q^2_0}{2} \label {5.4.6} \]

The zero-point energy is the lowest possible energy that a quantum mechanical physical system may have. Hence, it is the energy of its ground state.

Recall that \(k\) is the effective force constant of the oscillator in a particular normal mode and that the frequency of the normal mode is given by Equation \(\ref{5.4.1}\) which is

\[\omega = \sqrt {\dfrac {k}{\mu}} \label {5.4.7} \]


## 5.5: The Harmonic Oscillator and Infrared Spectra
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.05%3A_The_Harmonic_Oscillator_and_Infrared_Spectra

- Understand how the quantum harmonic oscillator model can be used to interpret the infrared spectra of diatomic molecules
    
- Understand the origin of the transition moment integral and selection rules and how they are related

Infrared (IR) spectroscopy is one of the most common and widely used spectroscopic techniques employed mainly by inorganic and organic chemists due to its usefulness in determining structures of compounds and identifying them. Chemical compounds have different chemical properties due to the presence of different functional groups. IR spectroscopy is one of the most common and widely used spectroscopic techniques. Absorbing groups in the infrared region absorb within a certain wavelength region. The absorption peaks within this region are usually sharper when compared with absorption peaks from the ultraviolet and visible regions. In this way, IR spectroscopy can be very sensitive to determination of functional groups within a sample since different functional group absorbs different particular frequency of IR radiation. Also, each molecule has a characteristic spectrum often referred to as the fingerprint. A molecule can be identified by comparing its absorption peak to a data bank of spectra. IR spectroscopy is very useful in the identification and structure analysis of a variety of substances, including both organic and inorganic compounds. It can also be used for both qualitative and quantitative analysis of complex mixtures of similar compounds.

## IR Spectroscopy

Transitions between vibrational energy levels can be induced about by absorption or emission of radiation. To understand this, knowledge of both the initial and final eigenstates is needed. The energy of the \(v^{th}\) eigenstate of a harmonic oscillator can be written as

\[E_v = \left(v+\dfrac{1}{2}\right) \dfrac{h}{2\pi} \sqrt{\dfrac{k}{\mu}} \label{5.5.16} \]

where \(h\) is Planck's constant and \(v\) is the vibrational quantum number and ranges from 0, 1, 2, 3,..., \(\infty\). Equation \ref{5.5.16} is often rewritten as

\[E_v = \left(v+\dfrac{1}{2}\right)h \nu_m \label{5.5.17} \]

where \(\nu_m\) is the vibrational frequency of the vibration. Equation \ref{5.5.17} is often written as

\[E_v = \left(v + \dfrac{1}{2}\right)\hbar\omega \nonumber \]

where \(\omega\) is the angular frequency (i.e., \(2\pi \nu\)).

Transitions in vibrational energy levels can be brought about by absorption of radiation, provided the energy of the radiation (\(h\nu_{photon}\)) exactly matches the difference in energy (\(\Delta E_{vv^\prime}\)) between the vibrational quantum state \(v\) to quantum state \(v^\prime\). This can be expressed as

\[ \begin{align} h \nu_{photon} &= \Delta E_{vv^\prime} \nonumber \\[4pt] &= E_{v^\prime} - E_{v} \nonumber \\[4pt] &= \left(v^\prime + \dfrac{1}{2}\right)h \nu _m- \left(v +\dfrac{1}{2}\right)h \nu_m \nonumber \\[4pt] &= \left(v^\prime - v\right) h \nu_m \label{5.5.18} \end{align} \]

Let's consider only transitions between adjacent eigenstates (discussed in more details below) so

\[v^\prime - v = \pm 1 \nonumber \]

which is positive if an IR photon is absorbed and negative if it is emitted. For the absorption of a IR photon, Equation \ref{5.5.18} simplifies to

\[\begin{align} h \nu_{photon} &= h \nu_m \nonumber \\[4pt] &= \dfrac{h}{2\pi} \sqrt{\dfrac{k}{\mu}} \label{5.5.19} \end{align} \]

The frequency of radiation \(\nu_{photon}\) that will bring about this change is identical to the classical vibrational frequency of the bond \(\nu\).

 

The cm-1 is the wavenumber scale and it can also be defined as 1/wavelength in cm. A wavenumber is often used due to its direct relationship with both frequency and energy. The frequency of the absorbed radiation causes the molecular vibrational frequency for the absorption process:

\[ \begin{align} \bar{\nu}(cm^{-1}) &= \dfrac{1}{\lambda(\mu m)} \times 10^4 \left(\dfrac{\mu m}{cm}\right) \\[4pt] &= \dfrac{\nu\,(Hz)}{c\,(cm/s)} \label{5.5.28} \end{align} \]

Equation \ref{5.5.18} can be modified so that the radiation can be expressed in wavenumbers

\[\widetilde{\nu}_m = \dfrac{1}{2\pi c} \sqrt{\dfrac{k}{\mu}} \label{5.5.23} \]

where \(c\) is the velocity of light (cm/s) and \(\widetilde{\nu}\) is the wavenumber of an absorption maximum (cm-1).

 

The force constants for typical diatomic molecules are in the range between 400 to 2000 \(N \cdot m^{-1}\).

     | 
        

             | Molecule
             | HF
             | HCl
             | HBr
             | HI
             | CO
             | NO
        
    
    
        

             | Force constant, \(k\) (N.m-1)
             | 970
             | 480
             | 410
             | 320
             | 1860
             | 1530
        
    

For the diatomic molecules listed above, calculate the following:

    
- angular frequency (\(\text{rad} \cdot s^{-1}\))
    
- natural frequency (Hz)
    
- period (s)
    
- separation between energy levels
    
- wavelength \(\lambda\) of the electromagnetic radiation absorbed in the transition \(v=0 \rightarrow v=1\).

###### Solution

For \(\ce{HCl}\):

    
- angular frequency \[\omega = 5.45 \times 10^{14} \text{rad} \cdot s^{-1} \nonumber \]
    
- natural frequency: \[\nu = \dfrac{\omega}{2\pi} = 8.68 \times 10^{13}\nonumber \]
    
- period (s): \[ T =\dfrac{1}{\nu} = 1.15 \times 10^{-14}\nonumber \]
    
- separation between energy levels: \[\Delta E = E_{v=1} - E_{v=0} = \hbar \omega = 5.75 \times 10^{-20} \; J\nonumber \]
    
- wavelength \(\lambda\) of the electromagnetic radiation absorbed in the transition \(v=0 \rightarrow v=1 \): \[3.46 \times 10^{-6} \, m\nonumber \]

The electromagnetic radiation released (and absorbed) for vibrations is primarily in the infrared (IR) part of the spectrum. Calculating the above properties for the other molecules remains as an exercise.

Note: We did not designate the specific isotopes in the hydrogen halides above because that information was not required to solve these questions.

IR deals with the interaction between a molecule and radiation from the electromagnetic region ranging (4000- 40 cm-1). The IR region of the electromagnetic spectrum ranges in wavelength from 2 -15 µm. Conventionally the IR region is subdivided into three regions (Table 5.5.1): near IR, mid IR and far IR. Most of the IR used originates from the mid IR region.

    Table 5.5.1: Regions of the IR Spectrum
     | 
        

             | Region
             | Wavelength
             | Wavenumbers (\(\widetilde{\nu}\)), cm-1
             | Frequencies (v), HZ
        
    
    
        

             | Near
             | 0.78 -2.5
             | 12800 - 4000
             | 3.8 x 1014 - 1.2 x 1014
        
        

             | Middle
             | 2.5 - 50
             | 4000 - 200
             | 3.8 x 1014 - 1.2 x 1014
        
        

             | Far
             | 50 -100
             | 200 -10
             | 3.8 x 1014 - 1.2 x 1014
        
        

             | Most Used
             | 2.5 -15
             | 4000 -670
             | 3.8 x 1014 - 1.2 x 1014
        
    

 

The \(\ce{H^{35}Cl}\) equilibrium bond length is 0.127 nm and the \(v = 0\) to \(v = 1\) transition is observed in the infrared at 2,886 cm-1. Compute the vibrational energy of \(\ce{H^{35}Cl}\) in its lowest state.

    
- Compute the classical limit for the stretching of the \(\ce{HCl}\) bond from its equilibrium length in this state.
    
- What percent of the equilibrium bond length is this extension?

###### Solution

The \(\ce{H-Cl}\) bond length is \(0.127\,nm = 1.27 \times 10^{-10}m\) and the IR transition is observed at \(2886 \,cm^{-1}\). We first convert this to Hertz

\[2886\, cm^{-1} (3 \times 10^{10} cm/s) = 8.646 \times 10^{13} s^{-1} = 8.646 \times 10^{13}\, Hz \nonumber \]

The equations for the energy of the vth eigenstate of a harmonic oscillator is

\[E_v = (v + 1/2)\hbar\omega \nonumber \]

So the ground state (\(v=0\)) energy is

\[E_0 = \dfrac{1}{2} \hbar \omega \nonumber \]

with

\[\begin{align*} \omega &= 2\pi \nu \\[4pt] &= 5.54 \times 10^{14}\, rad/s \end{align*} \]

We can then extra the ground state vibrational energy (aka zero-point energy) from

\[\begin{align*} E_o &= \dfrac{1}{2}\hbar \omega \\[4pt] &= \dfrac{1}{2} \hbar (5.54 \times 10^{14} rad/s) \\[4pt] &= 2.916 \times 10^{-20}\, J\end{align*} \]

The classical limit of the stretch is denoted as \(Q_0\), this can be equated as potential energy in relation to the total \(E_0\) found above as, at \(E_0\), all of the energy would be potential energy in the form of the stretch. In comparison to the classic spring potential

\[V = \dfrac{1}{2}k Q_0^2 \nonumber \]

As described above, we can relate the two as

\[\dfrac{1}{2}\hbar \omega = \dfrac{1}{2} k Q_0^2 \nonumber \]

or,

\[2.916 \times 10^{-20} J = \dfrac{1}{2}481 Q_0^2 \nonumber \]

where \(Q_0 = 1.10 \times 10^{-11} m = 0.0110\, nm\).

Lastly, this classical limit to length can be compared to the equilibrium bond length by a simple relation of

\[\begin{align*} \text{Percent bond length} &= \dfrac{Q_0}{x_{eq}} \times 100\% \\[4pt] &= \dfrac{0.0110\,nm}{0.127\,nm} \times 100\% \\[4pt] &= 8.66\% \end{align*} \]

## Selection Rules for IR Transitions

Photons can be absorbed or emitted, and the harmonic oscillator can transition from one vibrational energy state to another. Which transitions between vibrational states are allowed? When discussing the Bohr hydrogen atom in Chapter 1, we identified multiple transitions between different states as being responsible for the line spectra emission of the hydrogen atom. No limitations were identified so that any transition between any starting state and ending state was possible and this resulted in a complex pattern in the spectra. As we will identify later on, when considering mulit-electron atoms, there are selection rules that limits which transitions will be observed (i.e., are allowed).

A similar situation exist for the harmonic oscillator and IR transitions and a set of selection rules must be satisfied to ensure a particular transition is allowed. Selection rules result from evaluating a transition moment integral that expresses the probability of a transition from the \(v\) to the \(v'\) eigenstates:

\[ \begin{align} \mu_T &= \langle \psi_{v'} | \hat {\mu} (x) | \psi_{v} \rangle \\[4pt] &= \int \limits _{-\infty}^{\infty} \psi_{v'}^* (x) \hat {\mu} (x) \psi _v (x) dx \label {5.5.29} \end{align} \]

When the transition moment integral is zero for two specific eigenstates (i.e., \(\psi _v (x)\) and \(\psi'_v (x)\)), then the probability of observing that transition is zero. In this case, this transition is called a forbidden transition (i.e., it will not be obversed). Transitions with low probabilities are call "weakly allowed transitions" since they will have small amplitudes in spectra and transitions with high probabilities are "strongly allowed transitions" and will exhibit high amplitudes in spectra.

Figure 5.5.1: Possible transitions for a harmonic oscillator. Allowed transitions are labeled with blue arrows and forbidden transitions are labeled with red arrows. (CC BY-NC; Ümit Kaya via LibreTexts)

To evaluate Equation \ref{5.5.29}, we need to express the dipole moment operator, \(\hat {\mu}\), in terms of the magnitude of the vibration \(x\). The dipole moment operator is defined as

\[\hat {\mu} = \sum _{electrons} e \vec{r} + \sum _{nuclei} q \vec{R} \label {5.5.30} \]

where the two sums are over all the electrons and nuclei and involve the particle charge (\(-e\) or \(q\)) multiplying the position vector (\(\vec{r}\) or \(\vec{R}\), respectively). We can obtain this dipole moment operator in terms of the magnitude of the displacement coordinate, \(x\), in a simple way by using a Taylor series expansion for the dipole moment around the equlibrium position (\(x=0\)).

\[\hat{\mu} (x) = \mu _{x=0} + \left. \dfrac {d \mu (x)}{dx} \right |_{x=0} x + \left. \dfrac {d^2 \mu (x)}{dx^2} \right |_{x=0} x^2 + \cdots \label {5.5.31} \]

Retaining only the first two terms and substituting into Equation \(\ref{5.5.29}\) produces

\[\mu _T = \mu _{x=0} \int \limits _{-\infty}^{\infty} \psi _{v'} (x) \psi _v (x) dx + \left . \dfrac {d \mu (x)}{dx} \right |_{x=0} \int \limits _{-\infty}^{\infty} x\psi _{v'}^* (x) \psi _v (x) dx \label {5.5.32} \]

where \(\mu _{x=0}\) is the dipole moment of the molecule when the nuclei are at their equilibrium positions, and

\[\left.\dfrac {d\mu (x)}{dx} \right|_{x=0} \nonumber \]

is the linear change in the dipole moment due to the displacement of the nuclei in the normal mode. The derivative is the linear change because it multiplies \(x\) and not a higher power of \(x\) in Equation \(\ref{5.5.31}\). Both \(\mu\)­ and

\[ \left.\dfrac {d\mu (x)}{dx}\right |_{x=0} \nonumber \]

are moved outside of the integral because they are constants that no longer depend on \(x\) because they are evaluated at \(x = 0\).

The integral in the first term in Equation \(\ref{5.5.32}\) is 0 because any two harmonic oscillator wavefunctions are orthogonal. The integral in the second term of Equation \ref{5.5.32} is zero except when \(v' = v \pm 1\) as demonstrated in Exercise 5.5.1 . Also note that the second term is zero if

\[ \left .\dfrac {d\mu (x)}{dx}\right |_{x=0} = 0 \label {5.5.33} \]

Hence we can identify two "rules" that need to be satisfied for an IR photon to be absorb (or emitted) by a vibrating molecule.

 

For IR absorption to occur two conditions must be met:

    
- There must be a  change  in the dipole moment of the molecule as a result of a molecular vibration (or rotation). The change (or oscillation) in the dipole moment allows interaction with the alternating electrical component of the IR radiation. Symmetric molecules (or bonds) do not absorb IR radiation since there is no dipole moment.
    
- If the frequency of the radiation \(\nu_{photon}\) matches the natural frequency of the vibration (\(\nu_m\)), the IR photon can be absorbed and the amplitude of the vibration increases.

 

Use one of the Hermite polynomial recursion relations to verify that the second integral in Equation \ref{5.5.32} is 0 unless \(v' = v \pm 1\).

If we are to observe absorption of infrared radiation due to a vibrational transition in a molecule, the transition moment cannot be zero. This condition requires that the dipole moment derivative Equation \(\ref{5.5.33}\) cannot be zero and that the vibrational quantum number change by one unit. The normal coordinate motion must cause the dipole moment of the molecule to change in order for a molecule to absorb infrared radiation. If the normal coordinate oscillation does not cause the dipole moment to change then \( \mu _T = 0 \) and no infrared absorption is observed. So we can

\[ \underbrace{ \Delta v = \pm 1}_{\text{For allowed transitions}} \label {5.5.34} \]

Consider oxygen and nitrogen molecules. Because they are symmetrical, their dipole moments are zero, \(\mu = 0\). Since the vibrational motion (only bond stretching for a diatomic molecule) preserves this symmetry, the change in the dipole moment due to the vibrational motion also is zero, \(\dfrac {d\mu (x)}{dx} = 0\). Consequently, oxygen and nitrogen do not absorb infrared radiation as a result of vibrational motion.

 

Explain why the molar absorptivity or molar extinction coefficients (\(\epsilon\)) in Beer's Law for the IR absorption of some vibrations are greater than others.

    Answer
    
    
Qualitatively, if the probability of transition is large, then the molar absorptivity is large. And similar if the transition were not allowed, then there will be no intensity and no observed peak in the spectrum. Transitions can be "partially allowed" as well, and these bands appear with a lower intensity than the full allowed transitions.

    
When looking at the Beer's Law

    
\[A=\epsilon ~c ~l \nonumber \]

    
where \(A\) is absorbance. \(\epsilon\) is the molar absorptivity, \(c\) is the molar concentration and \(l\) is the optical path length

    
We are only looking at the change in the molar absorptivity as the IR absorptions of vibrations vary. To do this we have to look at the transition moment integral

    
\[\mu_{T}=\left\langle\psi_{v^{\prime}}|\not \hat{\mu}(x)| \psi_{v}\right\rangle\nonumber \]

    
When the transition moment integral is zero, there is no transition as it is not allowed under the selection rules. This means that the IR is not absorbing any vibrations and therefore the molar absorptivity is zero, which means that absorbance according to Beer's Law is zero. As the transition moment integral increases, the molar absorptivity also increases and the overall absorbance increases.
    

The case \(v' = v + 1\) corresponds to going from one vibrational state to a higher energy one by absorbing a photon with energy \(h\nu\). The case \(v' = v − 1\) corresponds to a transition that emits a photon with energy \(h\nu\). In the harmonic oscillator model infrared spectra are very simple; only the fundamental transitions, \(\Delta = \pm 1\), are allowed. The associated transition energy is \(\hbar \omega\), according to Equation \ref{5.5.19}. The transition energy is the change in energy of the oscillator as it moves from one vibrational state to another, and it equals the photon energy.

\[\begin{align*} \Delta E &= E_{final} - E_{initial} \\[4pt] &= hv_{photon} \\[4pt] &= \hbar \omega _{oscillator} \end{align*} \]

For perfect harmonic oscillators, the only possible allowed transitions are \(\Delta = \pm 1\) with all other transitions forbidden (Figure 5.5.1). This conclusion predicts that the vibrational absorption spectrum of a diatomic molecule consists of a single line since the energy levels are equally spaced in the harmonic oscillator model (Figure 5.5.1). If the vibration were anharmonic, then the levels would not be equally spaced and then transitions from \(v = 0\) to \(v=1\) and from \(v = 1\) to \(v=2\), etc. would occur at different frequencies.

Only the fundamental transitions, \(\Delta = \pm 1\), are observed in infrared spectra within harmonic oscillator model.

The actual IR spectrum is more complex, especially at high resolution. There is a fine structure due to the rotational states of the molecule. These states will be discussed in the next chapter. The spectrum is enriched further by the appearance of lines due to transitions corresponding to \(\Delta = \pm n\) where \(n > 1\). These transitions are called overtone transitions and their appearance in spectra despite being forbidden in the harmonic oscillator model is due to the anharmonicity of molecular vibrations. Anharmonicity means the potential energy function is not strictly the harmonic potential. The first overtone, \(Δv = 2\), generally appears at a frequency slightly less than twice that of the fundamental, i.e. the frequency due to the \(Δv = 1\) transition.

 

Compute the approximate transition frequencies in wavenumber units for the first and second overtone transitions in \(\ce{HCl}\) given that the fundamental is at 2,886 cm-1.


## 5.6: The Harmonic Oscillator Wavefunctions involve Hermite Polynomials
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.06%3A_The_Harmonic_Oscillator_Wavefunctions_involve_Hermite_Polynomials

- The Equation for a Harmonic-Oscillator Model of a Diatomic Molecule Contains the Reduced Mass of the Molecule

 

For a diatomic molecule, there is only one vibrational mode, so there will be only a single set of vibrational wavefunctions with associated energies for this system. For polytatomic molecules, there will be a set of wavefunctions with associated energy associated with each vibrational mode.

The Hamiltonian operator, the general quantum mechanical operator for energy, includes both a kinetic energy term, \(\hat {T}\), and a potential energy term, \(\hat {V}\).

\[ \hat {H} = \hat {T} + \hat {V} \label {5.6.2}        \]

For the free particle and the particle in a box, the potential energy term used in the Hamiltonian was zero. As shown in Equation \(\ref{5.6.2}\), the classical expression for the energy of a harmonic oscillator includes both a kinetic energy term and the harmonic potential energy term. Transforming this equation into the corresponding Hamiltonian operator gives,

\[\hat {H} (q) = \dfrac {1}{2 \mu} \hat {P}^2_q + \dfrac {k}{2} \hat {q}^2 \label {5.6.3}        \]

where \(\hat {q}\) is the operator for the length of the normal coordinate, and \(\hat {P}_q\) is the momentum operator associated with the normal coordinate. \(\mu\) is an effective (reduced) mass, and \(k\) is an effective force constant, and these quantities will be different for each of the normal modes (vibrations).

Substituting the definitions for the operators yields

\[\hat {H} (q) = -\dfrac {\hbar ^2}{2\mu} \dfrac {d^2}{dq^2} + \dfrac {k}{2} q^2 \label {5.6.4}        \]

since the operator for position or displacement is just the position or displacement. The time-independent Schrödinger Equation then becomes

\[- \dfrac {\hbar ^2}{2\mu} \dfrac {d^2 \psi _v (q)}{dq^2} + \dfrac {k}{2} q^2 \psi _v (q) = E_v \psi _v (q) \label {15.6.5}        \]

or upon rearranging

\[ \dfrac {d^2 \psi _v (q)}{dq^2} + \dfrac {2 \mu}{\hbar ^2} \left ( E_v - \dfrac {k}{2} q^2 \right ) \psi _v (q) = 0 \label {15.6.6}        \]

This differential equation is not straightforward to solve. Rather than fully develop the details of the solution, we will outline the method used because it represents a common strategy for solving differential equations. The steps taken to solve Equation \(\ref{15.6.6}\) are to simplify the equation by collecting constants in the parameter \(\beta\)

\[ \beta ^2 = \dfrac {\hbar}{\sqrt { \mu k}} \label {15.6.7}         \]

and then changing the variable from \(q\) to \(x\) where

\[x = \dfrac {q}{\beta} \label{scale}        \]

so that

\[ \dfrac {d^2}{dq^2} = \dfrac {1}{\beta^2} \dfrac {d^2}{dx^2} \label {15.6.8}        \]

After substituting Equations \(\ref{15.6.7}\) and \(\ref{15.6.8}\) into Equation \(\ref{15.6.6}\), the differential equation for the harmonic oscillator becomes

\[ \dfrac {d^2 \psi _v (x)}{dx^2} + \left ( \dfrac {2 \mu \beta ^2 E_v}{\hbar ^2} - x^2 \right ) \psi _v (x) = 0 \label {15.6.9}        \]

 

Make the substitutions given in Equations \(\ref{15.6.7}\) and \(\ref{15.6.8}\) into Equation \(\ref{15.6.6}\) to get Equation \(\ref{15.6.9}\).

## Solving for the Quantum Wavefunctions

A common strategy for solving differential equations, which is employed here, is to find a solution that is valid for large values of the variable and then develop the complete solution as a product of this asymptotic solution and a power series. Since the potential energy approaches infinity as \(x\) and the coordinate \(q\) approach infinity, the wavefunctions must approach zero (this is, the wavefunctions must converge to zero):

\[ \lim_{x \rightarrow \infty} \psi_v(x) = 0 \label {15.6.10a}        \]

The function that has this property and satisfies the differential equation for large values of \(x\) is the exponential function, i.e.,

\[ \lim_{x \rightarrow \infty} \phi_v(x) \exp \left ( \dfrac {-x^2}{2} \right ) = 0 \label {15.6.10}        \]

where the wavefunctions are

\[\psi_v(x) \propto \phi_v(x) \exp \left ( \dfrac {-x^2}{2} \right ) \nonumber \]

The general expression for a power series of \(\phi_v(x)\) is

\[\begin{align*}\phi_v(x) &= \sum _{n=0}^\infty c_n(v) x^n \\[4pt] &=c_n(v) x + c_n(v) x^2 + c_n(v) x^3 + \cdots\label {15.6.11} \end{align*}        \]

which can be truncated after the first term, after the second term, after the third term, etc. to produce a set of polynomials. There is one polynomial for each value of \(v\) where \(v\) can be equal to any integer value including zero.

\[ \sum _{n=0}^v c_n x^n \label {15.6.12}        \]

Each of the truncations of the power series in Equation \(\ref{15.6.12}\) can be multiplied by the exponential function in Equation \(\ref{15.6.10}\) to create a family of valid solutions to the differential equation in Equation \ref{15.6.9}.

\[\psi _v (x) = \sum _{n=0}^v c_n x^n \exp \left ( \dfrac {-x^2}{2} \right ) \label {15.6.13}        \]

 

Write the first four polynomials, \(v=0\) to \(v=1\), \(v=12\), \(v=13\), \(v=14\) for Equation \(\ref{15.6.12}\) and use suitable software to prepare plots of these polynomials. Identify the curves in the plots.

 

Confirm that the wavefunction given by Equation \ref{15.6.13} is a solution to the harmonic oscillator Schrödinger Equation in Equation \ref{15.6.9} for \(v=0\) and \(v=1\).

### Hermite Polynomials

While polynomials in general approach \(∞\) (or \(-∞\)) as \(x\) approaches \(∞\), the decreasing exponential term overpowers the polynomial term so that the overall wavefunction exhibits the desired approach to zero at large values of \(x\) or \(-x\). The exact forms of polynomials that solve Equation \(\ref{15.6.9}\) are the Hermite polynomials, which are standard mathematical functions known from the work of Charles Hermite. The first eight Hermite polynomials, \(H_v(x)\), are given below.

    
- \(H_0 = 1\)
    
- \(H_1 = 2x\)
    
- \(H_2 = -2 + 4x^2\)
    
- \(H_3 = -12x + 8x^3\)
    
- \(H_4 = 12 - 48x^2 +16x^4\)
    
- \(H_5 = 120x - 160x^3 + 32x^5\)
    
- \(H_6 = -120 + 720x^2 - 480 x^4 + 64x^6\)
    
- \(H_7 = -1680x + 3360 x^3 - 1344 x^5 + 128 x^7\)

The first six Hermite polynomials are plotted in Figure 5.6.1
. Hermite polynomials will be discussed in more detail in the following Section.

Figure 5.6.1
: The first six Hermite polynomials \(H_n(x)\). (CC BY-SA 3.0 Unported; Alessio Damato, Vulpecula and others via Wikipedia)

 

Determine the units of \(β\) and the units of \(x\) in the Hermite polynomials.

Because of the association of the wavefunction with a probability density, it is necessary for the wavefunction to include a normalization constant, \(N_v\).

\[N_v = \dfrac {1}{(2^v v! \sqrt {\pi} )^{1/2}} \label {5.6.15}        \]

The final form of the harmonic oscillator wavefunctions is thus

\[ \psi _v (x) = N_v H_v (x) e^{-x^2/2} \label {5.6.16}        \]

 

The harmonic oscillator wavefunctions are often written in terms of \(Q\), the unscaled displacement coordinate (Equation \(\ref{scale}\)) and a different constant \(\alpha\):

\[ \alpha =1/\sqrt{\beta} = \sqrt{\dfrac{k \mu}{\hbar ^2}}  \nonumber \]

so Equation \(\ref{5.6.16}\) becomes

\[ \psi _v (x) = N_v'' H_v (\sqrt{\alpha} Q) e^{-\alpha Q^2/ 2}  \nonumber \]

with a slightly different normalization constant

\[ N_v'' = \sqrt {\dfrac {1}{2^v v!}} \left(\dfrac{\alpha}{\pi}\right)^{1/4}  \nonumber \]

 

Compute the normalization factor for \(\psi_v(x)\) where \(v = 0\) and \(v = 4\). What is the purpose of \(N_v\)?

The energy eigenvalues for a quantum mechanical oscillator also are obtained by solving the Schrödinger equation. The energies are restricted to discrete values

\[E_v = \left ( v + \dfrac {1}{2} \right ) \hbar \omega \label {5.6.17}        \]

with \(v = 0, 1, 2, 3, \cdots \).

The energies depend both on the quantum number, \(v\), and the oscillator frequency

\[ \omega = \sqrt {\dfrac {k}{\mu}} \nonumber \]

which in turn depends on the spring constant \(k\) and the reduced mass of the vibration \(\mu\).

 

Determine the energy for the first ten harmonic oscillator energy levels in terms of \(\hbar \omega\). Sketch an energy level diagram of these energies.

    
- What insights do you gain from Equation \(\ref{5.6.17}\), your calculations, and your diagram?
    
- Is it possible to have a molecule that is not vibrating?
    
- In terms of \(\hbar \omega\), what is the energy of the photon required to cause a transition from one vibrational state to the next higher one?
    
- If a transition from energy level \(v = 9\) to \(v = 10\) were observed in a spectrum, where would that spectral line appear relative to the one for the transition from level \(v = 0\) to \(v = 1\)?
    
- If a vibrational transition is observed at 3000 cm-1 in an infrared spectrum, what is the value of \(\hbar \omega\) for the normal mode?
    
- Identify all the possible meanings of \(ΔE = hν\) and the definition of the frequency, \(ν\), in each case.

The normalized wavefunctions for the first four states of the harmonic oscillator are shown in Figure 5.6.2
, and the corresponding probability densities are shown in Figure 5.6.3
. You should remember the mathematical and graphical forms of the first few harmonic oscillator wavefunctions, and the correlation of \(v\) with \(E_v\). The number of nodes in the wavefunction will help you to remember these characteristics. Also note that the functions fall off exponentially and that the symmetry alternates. For \(v\) equal to an even number, \(\psi_v\) is gerade; for \(v\) equal to an odd number, \(\psi_v\) is ungerade.

Figure 5.6.2
: The harmonic oscillator wavefunctions describing the four lowest energy states.

 

Write a few sentences describing and comparing the plots in Figure 5.6.2
. How many nodes are there as a function of \(v\)? Do the wavefunctions converge at extreme displacement? Where is the most likely displacements for the oscillator to be found?

Figure 5.6.3
: The probability densities for the four lowest energy states of the harmonic oscillator.

 

Explain how Figure 5.6.3
 is related to Figure 5.6.2
. Explain the physical significance of the plots in Figure 5.6.3
 in terms of the magnitude of the normal coordinate \(Q\). Couch your discussion in terms of the \(\ce{HCl}\) molecule. How would you describe the location of the atoms in each of the states? How does the oscillator position correspond to the energy of a particular level?

    Answer
    
    
Figure 5.6.2
 is simply the wavefunction in Figure 5.6.1
 squared. The normal coordinate is the linear combination of the atomic cartesian coordinates. As Q is often in relation to the energy (kinetic and potential), they would be displaced by a certain amount dependent on Q (energy) along with an increase in nodes. This displacement is apparent when comparing the ascending energy levels of each of the wavefunctions. In the n=0 (first) energy state, it is most probable to be found between -2, 2. (in a range of -4, 4) In the second energy state, it is likely to be between -2.5, 2.5 (range -5, 5), third level: (-3,3) (range -6,6), fourth level (-4,4) (range -6,6).
    

 

Plot the probability density for energy level 10 of the harmonic oscillator. How many nodes are present? Plot the probability density for energy level 20. Compare the plot for level 20 with that of level 10 and level 1. Compare these quantum mechanical probability distributions to those expected for a classical oscillator. What conclusion can you draw about the probability of the location of the oscillator and the length of a chemical bond in a vibrating molecule? Extend your analysis to include a very high level, like level 50.

In completing Exercise 5.6.9
, you should have noticed that as the quantum number increases and becomes very large, the probability distribution approaches that of a classical oscillator. This observation is very general. It was first noticed by Bohr, and is called the Bohr Correspondence Principle. This principle states that classical behavior is approached in the limit of large values for a quantum number. A classical oscillator is most likely to be found in the region of space where its velocity is the smallest. This situation is similar to walking through one room and running through another. In which room do you spend more time? Where is it more likely that you will be found?

Examination of the quantum mechanical wavefunction for the lowest-energy state reveals that the wavefunction \(\psi_0(x)\) extends beyond the classical limit (i.e., outside of the harmonic oscillator well, albeit slightly). Higher energy states have higher total energies, so the classical limits to the amplitude of the displacement will be larger for these states.

## Tunneling in the Quantum Harmonic Oscillator

The observation that the wavefunctions are not zero at the classical limit means that the quantum mechanical oscillator has a finite probability of having a displacement that is larger than what is classically possible. The oscillator can be in a region of space where the potential energy is greater than the total energy. Classically, when the potential energy equals the total energy, the kinetic energy and the velocity are zero, and the oscillator cannot pass this point. A quantum mechanical oscillator, however, has a finite probability of passing this point. For a molecular vibration, this property means that the amplitude of the vibration is larger than what it would be in a classical picture. In some situations, a larger amplitude vibration could enhance the chemical reactivity of a molecule.

 

Plot the probability density for \(v = 0\) and \(v = 1\) states. Mark the classical limits on each of the plots, since the limits are different because the total energy is different for \(v = 0\) and \(v = 1\). Shade in the regions of the probability densities that extend beyond the classical limit.

We should be able to calculate the probability that the quantum mechanical harmonic oscillator is in the classically forbidden region for the lowest energy state of the harmonic oscillator, the state with \(v = 0\). The classically forbidden region is shown by the shading of the regions beyond \(Q_0\) in the graph you constructed for Exercise 5.6.3
. The area of this shaded region gives the probability that the bond oscillation will extend into the forbidden region (Figure 5.6.3
). To calculate this probability, we use

\[ P [ \text {forbidden}] = 1 - P [ \text {allowed}] \label {5.4.9}        \]

because the integral from 0 to \(Q_0\) for the allowed region can be found in integral tables and the integral from \(Q_0\) to \(\infty\) cannot. The form of the integral, \(P[ \text{allowed}]\), to evaluate is

\[P[ \text {allowed}] = 2 \int \limits _0^{Q_0} \psi _0^* (Q) \psi _0 (Q) dQ \label {5.4.10}        \]

The factor 2 appears in Equation \(\ref{5.4.10}\) from the chancing the limits of integration from \(-Q_0\) to \(+Q_0\) into \(0\) to \(+Q_0\); we can do this since the integrand is an even function, i. e., \(f(-x)=f(x)\). To evaluate the integral in Equation \(\ref{5.4.10}\), use the wavefunction and do the integration in terms of \(x\). Recall that for \(v = 0\), \(Q = Q_0\) corresponds to \(x = 1\). Including the normalization constant, Equation \(\ref{5.4.10}\) produces

\[P[ \text {allowed}] = \dfrac {2}{\sqrt {\pi}} \int \limits _0^1 \exp (-x^2) dx \label {5.4.11}        \]

The integral in Equation \(\ref{5.4.11}\) is called an error function (ERF) and can only be evaluated numerically. Values can be found in books of mathematical tables. When the limit of integration is 1, ERF(l) = 0.843 and P[forbidden] = 0.157. This result means that the quantum mechanical oscillator can be found in the forbidden region 16% of the time. This effect is substantial and leads to the phenomenon called quantum mechanical tunneling.

 

Numerically verify that \(P[ \text{allowed}]\) in Equation \(\ref{5.4.11}\) equals 0.843. To obtain a value for the integral do not use symbolic integration or symbolic equals.


## 5.7: Hermite Polynomials are either Even or Odd Functions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.07%3A_Hermite_Polynomials_are_either_Even_or_Odd_Functions

- Understand key properties of the Hermite polynomials including orthogonality and symmetry.
    
- Be proficient at using symmetries of integrands to quickly solve integrals.

Hermite polynomials were defined by Laplace (1810) though in scarcely recognizable form, and studied in detail by Chebyshev (1859). Chebyshev's work was overlooked and they were named later after Charles Hermite who wrote on the polynomials in 1864 describing them as new. They were consequently not new although in later 1865 papers Hermite was the first to define the multidimensional polynomials. The first six Hermite polynomial are plotted in Figure 5.7.1
.

Figure 5.7.1
: The first six Hermite polynomials \(H_n(x)\). (CC BY-SA 3.0 Unported; Alessio Damato, Vulpecula and others via Wikipedia)

 

Any Hermite polynomial \(H_n(x)\) can be generated from a previous one \(H_{n-1}(x)\) via the following using the recurrence relation

\[ H_{n+1} (x)=2xH_n (x)-2nH_{n-1} (x). \label{5.7.2} \]

## Hermite Polynomials are Symmetric

Let \(f(x)\) be a real-valued function of a real variable.

    
- Then \(f\) is  even  if the following equation holds for all x and -x in the domain of f \[f(x) = f(-x) \nonumber \]
    
- Then \(f\) is  odd  if the following equation holds for all x and -x in the domain of f \[-f(x) = f(-x) \nonumber \]

Even and odd are terms used to describe particularly well-behaved functions. An even function is symmetric about the y-axis (Figure 5.7.2
; left). That is, if we reflect the graph of the function in the \(y\)-axis, then it does not change. Formally, we say that \(f\) is even if, for all \(x\) and \(−x\) in the domain of \(f\), we have

\[f(-x)=f(x) \nonumber \]

Two examples of even functions are \(f(x)=x^2\) and \(f(x)=\cos x\).

An odd function has rotational symmetry of order two about the origin (Figure 5.7.2
; middle). That is, if we rotate the graph of the function 180° about the origin, then it does not change. Formally, we say that ff is odd if, for all \(x\) and \(−x\) in the domain of \(f\), we have

\[f(-x)=-f(x) \nonumber \]

Examples of odd functions are \(f(x)=x^3\) and \(f(x)=\sin x\).

Naturally, not all functions can be classified as even or odd. For example \(f=x^3+1\) shown in the right side of Figure 5.7.2
, is neither.

You can also think of these properties as symmetry conditions at the origin. More symmetries in 3D space are discussed in Group Theory.

Without proof, we can identify several key features involving multiplication properties of even and odd functions:

    
- The product of two  even  functions is an  even  function.
    
- The product of two  odd  functions is an  even  function.
    
- The product of an  even  function and an  odd  function is an odd function.

This can be shown graphically as a product table like that in Table 5.7.1
.

    Table 5.7.1
: Product table of 1D Functions
     | 
        

             | Product table
             | Odd Function (anti-symmetric)
             | Even Function (symmetric)
             | No symmetry (neither)
        
    
    
        

             | Odd Function (anti-symmetric)
             | Even Function (symmetric)
             | Odd Function (anti-symmetric)
             | who knows
        
        

             | Even Function (symmetric)
             | Odd Function (anti-symmetric)
             | Even Function (symmetric)
             | who knows
        
        

             | No symmetry (neither)
             | who knows
             | who knows
             | who knows
        
    

Notice that the Hermite polynomials in Figure 5.7.1
 oscillate from even to odd. We can take advantage of that aspect in our calculation of Harmonic Oscillator wavefunctions. Hermite Polynomial is an even or odd function depends on its degree \(n\). Based on

\[H_n(-x) = (-1)^n H_n(x) \label{5.7.3} \]

    
- \(H_n(x)\) is an even function, when \(n\) is even.
    
- \(H_n(x)\) is an odd function, when \(n\) is odd.

## Integration over Symmetric Functions

You often consider integrals of the form

\[I=\int_{-a}^a f(x)\,\mathrm{d}x \nonumber \]

If \(f\) is odd or even, then sometimes you can make solving this integral easier. For example, we can rewrite that integral in the following way:

\[\begin{align} I=\int_{-a}^a f(x)\,\mathrm{d}x &= \int_{-a}^0 f(x)\,\mathrm{d}x + \int_0^a f(x)\,\mathrm{d}x \\ &= \int_0^a f(-x)\,\mathrm{d}x + \int_0^a f(x)\,\mathrm{d}x \label{intsym} \end{align} \]

For an even function, we have \(f(-x)=f(x)\) and Equation \ref{intsym} can be simplified

\[\begin{align*} I &= \int_0^a f(-x)\,\mathrm{d}x + \int_0^a f(x)\,\mathrm{d}x \\[4pt] &=2\int_0^a f(x)\,\mathrm{d}x \end{align*} \]

For an odd function, we have \(f(-x)=-f(x)\) and Equation \ref{intsym} can be simplified

\[\begin{align*} I &= -\int_0^a f(x)\,\mathrm{d}x + \int_0^a f(x)\,\mathrm{d}x \\[4pt] &=0 \end{align*} \]

That’s what it means to simplify the integration: the integral of an odd or even function over the interval \([−L,L]\) can be put into a nicer form (and sometimes we can see that it vanishes without ever computing an integral).

 

Technically, evaluating the orthogonality of Hermite polynomials requires integrating over the \(\exp(-x^2)\) weight function (Equations \(\ref{1}\) and \(\ref{2}\)).

###### Solution

For the Hermite polynomials \(H_n(x)\), the relevant inner product (using Dirac Notation)

\[ \langle f,g \rangle=\int_{-\infty}^\infty f(x)g(x)\color{red}{\exp(-x^2)}\,\mathrm dx \nonumber \]

While the \(H_2(x)H_3(x)\) product is indeed an odd function (Table 5.7.1
), while \(exp⁡(−x^2)\) is even. Their product is odd, and thus \(\langle f,g \rangle\) certainly ought to be zero.

Symmetry is an important aspect of quantum mechanics and mathematics, especially in calculating integrals. Using this symmetry, integrals can be identified to be equal to zero without explicitly solving them. For example, the integral of an odd integrand over all possible values will always be zero irrespective of the exact nature of the function:

\[ \int_{-\infty}^{\infty} f(x) \, dx= 0 \nonumber \]

This simplifies calculations greatly as demonstrated in the following chapters.

## Hermite Polynomials are Orthogonal

Hermite polynomials \(H_n(x)\) are nth-degree polynomials for n = 0, 1, 2, 3 and form an orthogonal set of functions for the weight function \(e^{-x^2/2}\). The exact relation is:

\[ \int_{-\infty}^{\infty} H_m(x)H_n(x) e^{-x^2/2} dx = 0 \label{1} \]

if \(m \neq n\) and

\[ \int_{-\infty}^{\infty} H_m(x)H_n(x) e^{-x^2/2} dx = 2^n n! \sqrt{\pi} \label{2} \]

if \(m = n\).

This will not be proved, but can the demonstrated using any of the Hermite polynomials listed in the previous section. The orthogonality property becomes important when solving the Harmonic oscillator problems. Note that the integral of Equation \ref{2} is important for normalizing the quantum harmonic oscillator wavefunctions discussed in last Section.

 

Demonstrate that \(H_2(x)\) and \(H_3(x)\) are orthogonal.

###### Solution

We need to confirm

\[\int_{-\infty}^{\infty}H_2(x)H_3(x) dx=0 \nonumber \]

or when substituted

\[\int_{-\infty}^{\infty} (4x^2-2)(8x^3-12x) dx=0 \nonumber \]

because it says I need to show it's orthogonal on \( [ -\infty, \infty ] \) or we can just evaluate it on a finite interval \([−L,L]\), where \(L\) is a constant.

\[ \begin{align*} \int_{-L}^{L} (4x^2-2)(8x^3-12x) dx &=\left. 8 \left(\dfrac{2 x^6}{3}-2 x^4+\dfrac{3 x^2}{2}\right)\right|_{-L}^{L} \\[4pt] &= 8 \left(\dfrac{2 L^6}{3}-2 L^4+\frac{3 L^2}{2}\right)-8 \left(\dfrac{2 (-L)^6}{3}-2 (-L)^4+\dfrac{3 (-L)^2}{2}\right) \\[4pt] &=0. \end{align*} \]

## Concluding

Hermite polynomials are a component in the harmonic oscillator wavefunction that dictates the symmetry of the wavefunctions. If your integration interval is symmetric around 0, then the integral over any integrable odd function is zero, no exception. Therefore as soon as you've found that your integrand is odd and your integration interval is symmetric, you're done. Also, for general functions, if you can easily split them into even and odd parts, you only have to consider the integral over the even part for symmetric integration intervals.

Another important property is that the product of two even or of two odd functions is even, and the product of an even and an odd function is odd. For example, if ff is even, \(x↦f(x)\sin(x)\) is odd, and therefore the integral over it is zero (provided it is well defined).


## 5.8: The Energy Levels of a Rigid Rotor
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.08%3A_The_Energy_Levels_of_a_Rigid_Rotor

- Compare the classical and quantum rigid rotor in three dimensions
    
- Demonstrate how to use the Separation of Variable technique to solve the 3D rigid rotor Schrödinger Equation
    
- Identify and interpret the two quantum numbers for a 3D quantum rigid rotor including the range of allowed values
    
- Describe the wavefunctions of the 3D quantum rigid rotor in terms of nodes, average displacements and most probable displacements
    
- Describe the energies of the 3D quantum rigid rotor in terms of values and degeneracies

Rigid rotor means when the distance between particles do not change as they rotate. A rigid rotor only approximates a rotating diatomic molecular if vibration is ignored.

## The Classical Rigid Rotor in 3D

The rigid rotor is a mechanical model that is used to explain rotating systems. The linear rigid rotor model consists of two point masses located at fixed distances from their center of mass. The fixed distance between the two masses and the values of the masses are the only characteristics of the rigid model. However, for many actual diatomics this model is too restrictive since distances are usually not completely fixed and corrections on the rigid model can be made to compensate for small variations in the distance. Even in such a case the rigid rotor model is a useful model system to master.

For a rigid rotor, the total energy is the sum of kinetic (\(T\)) and potential (\(V\)) energies

\[E_{tot} = T + V \label{5.8.2}        \]

The potential energy, \(V\), is set to \(0\) because the distance between particles does not change within the rigid rotor approximation. However, In reality, \(V \neq 0\) because even though the average distance between particles does not change, the particles still vibrate. The rigid rotor approximation greatly simplifys our discussion.

Since \(V=0\) then \(E_{tot} = T\) and we can also say that:

\[T = \dfrac{1}{2}\sum{m_{i}v_{i}^2} \label{5.8.3}        \]

However, we have to determine \(v_i\) in terms of rotation since we are dealing with rotation motion. Since,

\[\omega = \dfrac{v}{r} \label{5.8.4}        \]

where \(\omega\) is the angular velocity, we can say that:

\[v_{i} = \omega{X}r_{i} \label{5.8.5}        \]

Thus we can rewrite Equation \(\ref{5.8.3}\) as:

\[T = \dfrac{1}{2}\sum{m_{i}v_{i}\left(\omega{X}r_{i}\right)} \label{5.8.6}        \]

Since \(\omega\) is a scalar constant, we can rewrite Equation \ref{5.8.6} as:

\[T = \dfrac{\omega}{2}\sum{m_{i}\left(v_{i}{X}r_{i}\right)} = \dfrac{\omega}{2}\sum{l_{i}} = \omega\dfrac{L}{2} \label{5.8.7}        \]

where \(l_i\) is the angular momentum of the ith particle, and \(L\) is the angular momentum of the entire system. Also, we know from physics that,

\[L = I\omega \label{5.8.9}        \]

where \(I\) is the moment of inertia of the rigid body relative to the axis of rotation. We can rewrite Equation \(\ref{5.8.3}\) as

\[T = \omega\dfrac{{I}\omega}{2} = \dfrac{1}{2}{I}\omega^2 \label{5.8.10}        \]

Equation \ref{5.8.10} shows that the energy of the rigid rotor scales with increasing angular frequency (i.e., the faster is rotates) and with increasing moment of inertia (i.e, the inertial resistance to rotation). Also, as expected, the classical rotational energy is not quantized (i.e., all possible rotational frequencies are possible).

## The Quantum Rigid Rotor in 3D

It is convenient to discuss rotation with in the spherical coordinate system rather than the Cartesian system (Figure 5.8.1
).

Figure 5.8.1
: The spherical coordinate system in terms of the Cartesian system. (Public Domain; Andeggs via Wikipedia).

To solve the Schrödinger equation for the rigid rotor, we will separate the variables and form single-variable equations that can be solved independently. Only two variables \(\theta\) and \(\varphi\) are required in the rigid rotor model because the bond length, \(r\), is taken to be the constant \(r_0\). We first write the rigid rotor wavefunctions as the product of a theta-function depending only on \(\theta\) and a phi-function depending only on \(\varphi\)

\[ | \psi (\theta , \varphi ) \rangle = | \Theta (\theta ) \Phi (\varphi) \rangle \label {5.8.11}        \]

We then substitute the product wavefunction and the Hamiltonian written in spherical coordinates into the Schrödinger Equation \(\ref{5.8.12}\)

\[\hat {H} | \Theta (\theta ) \Phi (\varphi) \rangle = E | \Theta (\theta ) \Phi (\varphi) \rangle \label {5.8.12}        \]

to obtain

\[ -\dfrac {\hbar ^2}{2\mu r^2_0} \left [ \dfrac {\partial}{\partial r_0} r^2_0 \dfrac {\partial}{\partial r_0} + \dfrac {1}{\sin \theta} \dfrac {\partial}{\partial \theta } \sin \theta \dfrac {\partial}{\partial \theta } + \dfrac {1}{\sin ^2 \theta} \dfrac {\partial ^2}{\partial \varphi ^2} \right ] | \Theta (\theta ) \Phi (\varphi) \rangle = E | \Theta (\theta) \Phi (\varphi) \rangle \label {5.8.13}        \]

Since \(r = r_0\) is constant for the rigid rotor and does not appear as a variable in the functions, the partial derivatives with respect to \(r\) are zero; i.e. the functions do not change with respect to \(r\). We also can substitute the symbol \(I\) for the moment of inertia, \(\mu r^2_0\) in the denominator of the left hand side of Equation \(\ref{5.8.13}\), to give

\[-\dfrac {\hbar ^2}{2I} \left [ \dfrac {1}{\sin \theta} \dfrac {\partial}{\partial \theta } \sin \theta \dfrac {\partial}{\partial \theta } + \dfrac {1}{\sin ^2 \theta} \dfrac {\partial ^2}{\partial \varphi ^2}\right ] | \Theta (\theta ) \Phi (\varphi) \rangle = E | \Theta (\theta) \Phi (\varphi) \rangle \label {5.8.14}        \]

To begin the process of the Separating of Variables technique, multiply each side of Equation \(\ref{5.8.14}\) by \(\dfrac {2I}{\hbar ^2}\) and \(\dfrac {-\sin ^2 \theta}{\Theta (\theta) \Phi (\varphi)} \) to give

\[\dfrac {1}{\Theta (\theta) \psi (\varphi)} \left [ \sin \theta \dfrac {\partial}{\partial \theta } \sin \theta \dfrac {\partial}{\partial \theta } + \dfrac {\partial ^2}{\partial \varphi ^2}\right ] \Theta (\theta ) \Phi (\varphi) = \dfrac {-2IE \sin ^2 \theta}{\hbar ^2} \label {5.8.15}        \]

Simplify the appearance of the right-hand side of Equation \(\ref{5.8.15}\) by defining a parameter \(\lambda\):

\[ \lambda = \dfrac {2IE}{\hbar ^2}. \label {5.8.16}        \]

Note that this \(\lambda\) has no connection to a wavelength; it is merely being used as an algebraic symbol for the combination of constants shown in Equation \(\ref{5.8.16}\).

Inserting \(\lambda\), evaluating partial derivatives, and rearranging Equation \(\ref{5.8.15}\) produces

\[\dfrac {1}{\Theta (\theta)} \left [ \sin \theta \dfrac {\partial}{\partial \theta } \left (\sin \theta \dfrac {\partial}{\partial \theta } \right ) \Theta (\theta) + \left ( \lambda \sin ^2 \theta \right ) \Theta (\theta) \right ] = - \dfrac {1}{\Phi (\varphi)} \dfrac {\partial ^2}{\partial \varphi ^2} \Phi (\varphi) \label {5.8.17}        \]

 

Carry out the steps leading from Equation \(\ref{5.8.15}\) to Equation \(\ref{5.8.17}\). Keep in mind that, if \(y\) is not a function of \(x\),

\[ \dfrac {dy}{dx} = y \dfrac {d}{dx} \nonumber \]

Equation \(\ref{5.8.17}\) says that the function on the left, depending only on the variable \(\theta\), always equals the function on the right, depending only on the variable \(\varphi\), for all values of \(\theta\) and \(\varphi\). The only way two different functions of independent variables can be equal for all values of the variables is if both functions are equal to a constant (review separation of variables). We call this constant \(m_J^2\) because soon we will need the square root of it. The two differential equations to solve are the \(\theta\)-equation

\[\sin \theta \dfrac {d}{d \theta} \left ( \sin \theta \dfrac {d}{d \theta} \right ) \Theta (\theta ) + \left ( \lambda \sin ^2 \theta - m_J^2 \right ) \Theta (\theta ) = 0 \label {5.8.18}        \]

and the \(\varphi\)-equation

\[ \dfrac {d^2}{d \varphi ^2} \Phi (\varphi ) + m_J^2 \Phi (\varphi) = 0 \label {5.8.21}        \]

The partial derivatives have been replaced by total derivatives because only a single variable is involved in each equation.

Often \(m_J\) is referred to as just \(m\) for convenience.

 

Show how Equations \(\ref{5.8.18}\) and \(\ref{5.8.21}\) are obtained from Equation \(\ref{5.8.17}\).

### Solving the \(\varphi\) Equation

The \(\varphi\)-equation is similar to the Schrödinger Equation for the free particle. Since we already solved this previously, we immediately write the solutions:

\[ \Phi _m (\varphi) = N e^{\pm im_J \varphi} \label {5.8.22}        \]

where we introduce the number \(m\) to track how many wavelengths of the wavefunction occur around one rotation (similar to the wavelength description of the Bohr atom).

 

Substitute Equation \(\ref{5.8.22}\) into Equation \(\ref{5.8.21}\) to show that it is a solution to that differential equation.

    Answer
    
    
Substitute

    
\[\Phi_m(\varphi)= \mathrm{N} e^{\pm \mathrm{i} m_{J} \varphi} \nonumber \]

    
into

    
\[\frac{d^{2}}{d \varphi^{2}} \Phi(\varphi)+m_{J}^{2} \Phi(\varphi)=0 \nonumber \]

    
\[\begin{aligned}

    \frac{d^{2}}{d \varphi^{2}} \Phi_{\mathrm{m}}(\varphi)+m_{J}^{2} \Phi_{\mathrm{m}}(\varphi)=& \frac{d}{d \varphi}\left(\mathrm{N}\left(\pm \mathrm{i} m_{J}\right) e^{\pm \mathrm{i} m_{J} \varphi}\right)+m_{J}^{2} \Phi_{\mathrm{m}}(\varphi) \\

    &\left.=\mathrm{N}\left(\pm \mathrm{i} m_{J}\right)^{2} e^{\pm i m_{J} \varphi}\right)+m_{J}^{2}\left(\mathrm{N} e^{\pm \mathrm{i} m_{J} \varphi}\right) \\

    &=-\mathrm{N} m_{J}^{2} e^{\pm i m_{J} \varphi}+\mathrm{N} m_{J}^{2} e^{\pm i m_{J} \varphi}=0

    \end{aligned} \nonumber \]

    
Thus 

    
\[\Phi_{m}(\varphi)=N e^{\pm i m_{J} \varphi} \nonumber \]

    
is a solution to the differential equations.
    

The normalization condition, Equation \(\ref{5.8.23}\) is used to find a value for \(N\) that satisfies Equation \(\ref{5.8.22}\).

\[ \int \limits ^{2 \pi} _0 \Phi ^*(\varphi) \Phi (\varphi) d \varphi = 1 \label {5.8.23}        \]

The range of the integral is only from \(0\) to \(2π\) because the angle \(\varphi\) specifies the position of the internuclear axis relative to the x-axis of the coordinate system and angles greater than \(2π\) do not specify additional new positions.

 

Use the normalization condition in Equation \(\ref{5.8.23}\) to demonstrate that \(N = 1/\sqrt{2π}\).

    Answer
    
    
We need to evaluate Equation \ref{5.8.23} with \(\psi(\varphi)=N e^{\pm i m J \varphi} \)

    
\[\begin{align*} \psi^{*}(\varphi) \psi(\varphi) &= N e^{+i m J \varphi} N e^{-i m J \varphi} \\[4pt] &=N^{2} \\[4pt] 1=\int_{0}^{2 \pi} N^* N d \varphi=1 & \\[4pt] N^{2} (2 \pi) =1 \\[4pt] N=\sqrt{1 / 2 \pi} \end{align*} \]
    

Values for \(m\) are found by using a cyclic boundary condition. The cyclic boundary condition means that since \(\varphi\) and \(\varphi + 2\varphi \) refer to the same point in three-dimensional space, \(\Phi (\varphi)\) must equal \(\Phi (\varphi + 2 \pi )\), i.e.

\[ \begin{align} e^{im_J \varphi} &= e^{im_J (\varphi + 2\pi)} \label{5.8.24} \\[4pt] &= e^{im_J\varphi} e^{im_J2\pi} \label {5.8.25} \end{align}        \]

For the equality in Equation \(\ref{5.8.25}\) to hold, \(e^{i m_J 2 \pi}\) must equal 1, which is true only when

\[m_J = \cdots , -3, -2, -1, 0, 1, 2, 3, \cdots \label {5.8.26}        \]

In other words \(m_J\) can equal any positive or negative integer or zero.

 

Use Euler’s Formula to show that \(e^{im_J2\pi}\) equals 1 for \(m_J\) equal to zero or any positive or negative integer.

Thus, the \(Φ\) function is

\[\Phi _{m_J} (\varphi) = \sqrt{\dfrac{1}{2\pi}} e^{\pm i m_J \varphi} \nonumber \]

with

\[ m_J = 0, \pm 1, \pm 2, \cdots \nonumber \]

### Solving the \(\Theta (\theta)\) Equation

Finding the \(\Theta (\theta)\) functions that are solutions to the \(\theta\)-equation (Equation \(\ref{5.8.18}\)) is a more complicated process. Solutions are found to be a set of power series called Associated Legendre Functions (Table M2), which are power series of trigonometric functions, i.e., products and powers of sine and cosine functions. The \(\Theta (\theta)\) functions, along with their normalization constants, are shown in the third column of Table 5.8.1 .

    Table 5.8.1 : Spherical Harmonic Wavefunctions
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
             | \(\dfrac {1}{\sqrt {2 \pi}}e^{2i\varphi}\)
             | \(\sqrt {\dfrac {15}{32\pi}} \sin ^2 \theta e^{-2i\varphi} \)
        
    

The solution to the \(\theta\)-equation requires that \(λ\) in Equation \(\ref{5.8.17}\) be given by

\[\lambda = J (J + 1) \label {5.8.28} \]

where

\[ J \ge |m_J| \label {5.8.29} \]

\(J\) can be 0 or any positive integer greater than or equal to \(m_J\). Each pair of values for the quantum numbers, \(J\) and \(m_J\), identifies a rotational state with a wavefunction (Equation \(\ref{5.8.11}\)) and energy (below). Equation \(\ref{5.8.29}\) means that \(J\) controls the allowed values of \(m_J\).

Each pair of values for the quantum numbers, \(J\) and \(m_J\), identifies a rotational state and hence a specific wavefunction with associated energy.

The combination of Equations \(\ref{5.8.16}\) and \(\ref{5.8.28}\) reveals that the energy of this system is quantized.

\[ E = \dfrac {\hbar ^2 \lambda}{2I} = J(J + 1) \dfrac {\hbar ^2}{2I} \label {5.8.30} \]

Using Equation \(\ref{5.8.30}\), you can construct a rotational energy level diagram (Figure 5.8.2 ). For simplicity, use energy units of \(\dfrac {\hbar ^2}{2I}\).

    
- \(J=0\): The lowest energy state has \(J = 0\) and \(m_J = 0\). This state has an energy \(E_0 = 0\). There is only  one state  with this energy, i.e. one set of quantum numbers, one wavefunction, and one set of properties for the molecule.
    
- \(J=1\): The next energy level is \(J = 1\) with energy \(\dfrac {2\hbar ^2}{2I}\). There are  three states  with this energy because \(m_J\) can equal +1, 0, or ‑1. These different states correspond to different orientations of the rotating molecule in space. States with the same energy are said to be degenerate. The degeneracy of an energy level is the number of states with that energy. The degeneracy of the \(J = 1\) energy level is 3 because there are three states with the energy \(\dfrac {2\hbar ^2}{2I}\).
    
- \(J=2\): The next energy level is for \(J = 2\). The energy is \(\dfrac {6\hbar ^2}{2I}\), and there are  five states  with this energy corresponding to \(m_J = +2, \,+1,\, 0,\, ‑1,\, ‑2\). The energy level degeneracy is five. Note that the spacing between energy levels increases as J increases. Also note that the degeneracy increases. The degeneracy is always \(2J+1\) because \(m_J\) ranges from \(+J\) to \(‑J\) in integer steps, including 0.

Figure 5.8.2 : Energy spacing for a rigid rotor (in 3D). Notice the energy depends only on \(J\) and not depend on \(m_J\). That is, the energy of the rotor is not affected by its orientation. 

Each allowed energy of rigid rotor is \((2J+1)\)-fold degenerate. Hence, there exist \((2J+1)\) different wavefunctions with that energy.

 

Compute the energy levels for a rotating molecule for \(J = 0\) to \(J = 5\) using units of \(\dfrac {\hbar ^2}{2I}\).

    Answer
    
    
This rotating molecule can be assumed to be a rigid rotor molecule. From solving the Schrödinger equation for a rigid rotor we have the relationship for energies of each rotational eigenstate (Equation \ref{5.8.30}):

    
\[E = J(J+1)(ħ^2/2I) \nonumber \]

    
Using this equation, we can plug in the different values of the \(J\) quantum number so that
    For J=0, \(E = (0)(1)(ħ^2/2I) = 0\) For J=1, \(E = (1)(2)(ħ^2/2I) = 2(ħ^2/2I)\)
    This shows that as \(J\) increases, the energy levels get farther apart (Figure 5.8.2 ).
    
    
        
- For J=2, \(E = (2)(3)(ħ^2/2I) = 6(ħ^2/2I)\)
        
- For J=3, \(E = (3)(4)(ħ^2/2I) = 12(ħ^2/2I)\)
        
- For J=4, \(E = (4)(5)(ħ^2/2I) = 20(ħ^2/2I)\)
        
- For J=5, \(E = (5)(6)(ħ^2/2I) = 30(ħ^2/2I)\)
    
    

 

For \(J = 0\) to \(J = 5\), identify the degeneracy of each energy level and the values of the \(m_J\) quantum number that go with each value of the \(J\) quantum number. Construct a rotational energy level diagram including \(J = 0\) through \(J=5\). Label each level with the appropriate values for the quantum numbers \(J\) and \(m_J\). Describe how the spacing between levels varies with increasing \(J\).

    Answer
    
    
This rotating molecule can be assumed to be a rigid rotor molecule. From solving the Schrödinger equation for a rigid rotor, we have: \[λ = 2IE/ħ^2 \nonumber \]

    
Where λ is an arbitrary parameter not related to wavelength. Additionally, λ is assigned a quantum relation so that \[λ = J(J+1) \nonumber \]

    
Thus, combining the two equations and solving for E yields \[E = J(J+1)(ħ^2/2I) \nonumber \]

    
Using this equation, we can plug in the different values of J so that

    
        
- For J=0, \(E = (0)(1)(ħ^2/2I) = 0\)
        
- For J=1, \(E = (1)(2)(ħ^2/2I) = 2(ħ^2/2I)\)
        
- For J=2, \(E = (2)(3)(ħ^2/2I) = 6(ħ^2/2I)\)
        
- For J=3, \(E = (3)(4)(ħ^2/2I) = 12(ħ^2/2I)\)
        
- For J=4, \(E = (4)(5)(ħ^2/2I) = 20(ħ^2/2I)\)
        
- For J=5, \(E = (5)(6)(ħ^2/2I) = 30(ħ^2/2I)\)
    

    
This shows that as \(J\) increases, the energy levels get closer and closer together.
    

 

The \(m_J\) quantum number reflects the component of the angular momentum along the \(z\) ­ direction (and hence is sometimes called the azimuthal quantum number). For a fixed value of \(J\), the different values of \(m_J\) reflect the different directions the angular momentum vector could be pointing – for large, positive \(m_J\) the angular momentum is mostly along +z; if \(m_J\) is zero the angular momentum is orthogonal to \(z\). Physically, the energy of the rotation does not depend on the direction, which is reflected in the fact that the energy depends only on \(J\) (Equation \(\ref{5.8.30}\)), which measures the length of the vector, not its direction given by \(m_J\).

 

Calculate \(J = 0\) to \(J = 1\) rotational transition of the \(\ce{O2}\) molecule with a bond length of 121 pm.

###### Solution

\[E = \dfrac {\hbar^2}{I} = \dfrac {\hbar^2}{\mu r^2} \nonumber \]

\[\mu_{O2} = \dfrac{m_{O} m_{O}}{m_{O} + m_{O}} = \dfrac{(15.9994)(15.9994)}{15.9994 + 15.9994} = 7.9997 \nonumber \]

convert from atomic units to kilogram using the conversion: 1 au = 1.66 x 10-27 kg. Plug and chug.

\[E = 5.71 \times 10^{-27} \;Joules \nonumber \]

## Spherical Harmonics

A wavefunction that is a solution to the rigid rotor Schrödinger Equation (Equation \(\ref{5.8.11}\)) can be written as a single function \(Y(\theta, \varphi)\), which is called a spherical harmonic function.

\[ Y^{m_J} _J (\theta , \varphi ) = \Theta ^{|m_J|}_J (\theta) \Phi _{m_J} (\varphi) \label {5.8.31} \]

The spherical harmonic wavefunction is labeled with \(m_J\) and \(J\) because its functional form depends on both of these quantum numbers. These functions are tabulated above for \(J = 0\) through \(J = 2\) and for \(J = 3\) in the Spherical Harmonics Table (M4) Polar plots of some of the \(\theta\)-functions are shown in Figure 5.8.3 .

Figure 5.8.3 : Polar plots in which the distance from the center gives the value of the function \(Y\) for the indicated angle \(\theta\).

The two-dimensional space for a rigid rotor is defined as the surface of a sphere of radius \(r_0\), as shown in Figure 5.8.2 .

Figure 5.8.4 : Space for a rigid rotor is restricted to the surface of a sphere of radius \(r_0\). The only degrees of freedom are motions along \(\theta\) or \(\varphi\) on the surface of the sphere.

The probability of finding the internuclear axis at specific coordinates \(\theta _0\) and \(\varphi _0\) within an infinitesimal area \(ds\) on this curved surface is given by

\[ Pr \left [ \theta _0, \varphi _0 \right ] = Y^{m_{J*}}_J (\theta _0, \varphi _0) Y^{m_J}_J (\theta _0, \varphi _0) ds \label {5.8.32} \]

where the area element \(ds\) is centered at \(\theta _0\) and \(\varphi _0\).

Within the Copenhagen interpretation of wavefunctions, the absolute square (or modulus squared) of the rigid rotor wavefunction \(Y^{m_{J*}}_J (\theta, \varphi) Y^{m_J}_J (\theta, \varphi) \) gives the probability density for finding the internuclear axis oriented at \(\theta\) to the z-axis and \(\varphi\) to the x-axis. In spherical coordinates the area element used for integrating \(\theta\) and \(\varphi\) is

\[ds = \sin \theta\, d \theta \,d \varphi \label {5.8.33} \]

 

Use calculus to evaluate the probability of finding the internuclear axis of a molecule described by the \(J = 1\), \(m_J = 0\) wavefunction somewhere in the region defined by a range in \(\theta\) of 0° to 45°, and a range in of 0° to 90°. Note that a double integral will be needed. Sketch this region as a shaded area on Figure 5.8.3 .

Consider the significance of the probability density function by examining the \(J = 1\), \(m_J = 0\) wavefunction. The Spherical Harmonic for this case is

\[ Y^0_1 = \sqrt{ \dfrac {3}{4 \pi}} \cos \theta \label {5.8.34} \]

The polar plot of \(( Y^0_1)^2\) is shown in Figure 5.8.3 . For \(J = 1\) and \(m_J = 0\), the probability of finding the internuclear axis is independent of the angle \(\varphi\) from the x-axis, and greatest for finding the internuclear axis along the z‑axis, but there also is a probability for finding it at other values of \(\theta\) as well. So, although the internuclear axis is not always aligned with the z-axis, the probability is highest for this alignment. Also, since the probability is independent of the angle \(\varphi\), the internuclear axis can be found in any plane containing the z-axis with equal probability.

The \(J = 1\), \(m_J = 0\) function is 0 when \(\theta\) = 90°. Therefore, the entire xy-plane is a node. This fact means the probability of finding the internuclear axis in this particular horizontal plane is 0 in contradiction to our classical picture of a rotating molecule. In the classical picture, a molecule rotating in a plane perpendicular to the xy‑plane must have the internuclear axis lie in the xy‑plane twice every revolution, but the quantum mechanical description says that the probability of being in the xy-plane is zero. This conclusion means that molecules are not rotating in the classical sense, but they still have some, but not all, of the properties associated with classical rotation. The properties they retain are associated with angular momentum.

 

For each state with \(J = 0\) and \(J = 1\), use the function form of the \(Y\) spherical harmonics and Figure 5.8.1 to determine the most probable orientation of the internuclear axis in a diatomic molecule, i.e., the most probable values for \(\theta\) and \(\theta\).

 

Write a paragraph describing the information about a rotating molecule that is provided in the polar plot of \(Pr [\theta, \theta ] \) for the \(J = 1\), \(m_J = \pm 1\) state in Figure 5.8.1 . Compare this information to the classical picture of a rotating object.

## Summary

There are two quantum numbers that describe the quantum behavior of a rigid rotor in three-deminesions: \(J\) is the total angular momentum quantum number and \(m_J\) is the z-component of the angular momentum. The spherical harmonics called \(Y_J^{m_J}\) are functions whose probability \(|Y_J^{m_J}|^2\) has the well known shapes of the s, p and d orbitals etc learned in general chemistry.

## References

    
- Anderson, J.M. Introduction to Quantum Chemistry, 1969, W.A. Benjamin, Inc, pg.91-100.
    
- Atkins, Peter and de Paula, Julio. Physical Chemistry for the Life Sciences. New York: W.H. Freeman and Company. p. 515.

## Contributors and Attributions

    
- Ian Huh
    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")
    
- Mark Tuckerman   (  New York University  )
    
- MIT OpenCourseWare (Robert Guy Griffin and Troy Van Voorhis)


## 5.9: The Rigid Rotator is a Model for a Rotating Diatomic Molecule
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.09%3A_The_Rigid_Rotator_is_a_Model_for_a_Rotating_Diatomic_Molecule

- Demonstrate how to use the 3D regid rotor to describe a rotating diatomic molecules
    
- Demonstate how microwave spectroscopy can get used to characterize rotating diatomic molecules
    
- Interprete a simple microwave spectrum for a diatomic molecule

To develop a description of the rotational states, we will consider the molecule to be a rigid object, i.e. the bond lengths are fixed and the molecule cannot vibrate. This model for rotation is called the rigid-rotor model. It is a good approximation (even though a molecule vibrates as it rotates, and the bonds are elastic rather than rigid) because the amplitude of the vibration is small compared to the bond length.

The rotation of a rigid object in space is very simple to visualize. Pick up any object and rotate it. There are orthogonal rotations about each of the three Cartesian coordinate axes just as there are orthogonal translations in each of the directions in three-dimensional space (Figures 5.9.1 and 5.9.2 ). These rotations are said to be orthogonal because one can not describe a rotation about one axis in terms of rotations about the other axes just as one can not describe a translation along the x-axis in terms of translations along the y- and z-axes. For a linear molecule, the motion around the interatomic axis (x-axis) is not considered a rotation.

Figure 5.9.1 : Cartesian rotations of a chair. Rotations about the (a) x axis, (b) y axis, and (c) z axis.

In this section we examine the rotational states for a diatomic molecule by comparing the classical interpretation of the angular momentum vector with the probabilistic interpretation of the angular momentum wavefunctions. We want to answer the following types of questions. How do we describe the orientation of a rotating diatomic molecule in space? Is the molecule actually rotating? What properties of the molecule can be physically observed? In what ways does the quantum mechanical description of a rotating molecule differ from the classical image of a rotating molecule?

Figure 5.9.2 : Rotation of a diatomic molecule about the x axis.

## Introduction to Microwave Spectroscopy

The permanent electric dipole moments of polar molecules can couple to the electric field of electromagnetic radiation. This coupling induces transitions between the rotational states of the molecules. The energies that are associated with these transitions are detected in the far infrared and microwave regions of the spectrum. For example, the microwave spectrum for carbon monoxide spans a frequency range of 100 to 1200 GHz, which corresponds to 3 - 40 \(cm^{-1}\).

The selection rules for the rotational transitions are derived from the transition moment integral by using the spherical harmonic functions and the appropriate dipole moment operator, \(\hat {\mu}\).

\[ \mu _T = \int Y_{J_f}^{m_f*} \hat {\mu} Y_{J_i}^{m_i} \sin \theta \,d \theta\, d \varphi \label{5.9.1a} \]

or in braket notation

\[\mu _T = \langle Y_{J_f}^{m_f} | \hat {\mu} | Y_{J_i}^{m_i} \rangle \label{5.9.1b} \]

Evaluating the transition moment integral involves a bit of mathematical effort. This evaluation reveals that the transition moment depends on the square of the dipole moment of the molecule, \(\mu ^2\) and the rotational quantum number, \(J\), of the initial state in the transition,

\[\mu _T = \mu ^2 \dfrac {J + 1}{2J + 1} \label {5.9.2} \]

and that the selection rules for rotational transitions are

\[\Delta J = \pm 1 \label {5.9.3} \]

and

\[\Delta m_J = 0, \pm 1 \label {5.9.4} \]

A photon is absorbed for \(\Delta J = +1\) and emitted for \(\Delta J = -1\).

 

Explain why your microwave oven heats water, but not air. Hint: draw and compare Lewis structures for components of air and for water.

The energies of the \(J^{th}\) rotational levels are given by

\[E_J = J(J + 1) \dfrac {\hbar ^2}{2I} \label{energy} \]

with each \(J^{th}\) energy level having a degeneracy of \(2J+1\) due to the different possible \(m_J\) values.

## Microwave Transition Energies

The transition energies for absorption of radiation are given by

\[\begin{align} E_{photon} &= \Delta E \\[4pt] &= E_f - E_i \label{5.9.5A} \\[4pt] &= h \nu \\[4pt] &= hc \bar {\nu} \label {5.9.5} \end{align} \]

Substituting the relationship for energy (Equation \ref{energy}) into Equation \ref{5.9.5A} results in

\[\begin{align} E_{photon} &= E_f - E_i \\[4pt] &= J_f (J_f +1) \dfrac {\hbar ^2}{2I} - J_i (J_i +1) \dfrac {\hbar ^2}{2I} \label {5.9.6} \end{align} \]

with \(J_i\) and \(J_f\) representing the rotational quantum numbers of the initial (lower) and final (upper) levels involved in the absorption transition.

Since microwave spectroscopists use frequency units and infrared spectroscopists use wavenumber units when describing rotational spectra and energy levels, both \(\nu\) and \(\bar {\nu}\) are important to calculate. When we add in the constraints imposed by the selection rules to identify possible transitions, \(J_f\) in Equation \ref{5.9.6} can be replaced by \(J_i + 1\), since the selection rule requires \(J_f – J_i = 1\) for the absorption of a photon (Equation \ref{5.9.3}). The equation for absorption transitions (Equation \ref{5.9.6}) then can be written in terms of the only the quantum number \(J_i\) of the initial state.

\[\begin{align} E_{photon} &= h \nu \\[4pt] &= hc \bar {\nu} \\[4pt] &= 2 (J_i + 1) \dfrac {\hbar ^2}{2I} \label {5.9.7} \end{align} \]

Equation \ref{5.9.7} can be rewritten as

\[E_{photon} = 2B (J_i+1) \nonumber \]

where \(B\) is the rotational constant for the molecule and is defined in terms of the energy of the absorbed photon

\[B = \dfrac {\hbar ^2}{2I} \label {5.9.9} \]

Often spectroscopists want to express the rotational constant in terms of frequency of the absorbed photon and do so by dividing Equation \(\ref{5.9.9}\) by \(h\)

\[ \begin{align} B (\text{in freq}) &= \dfrac{B}{h} \\[4pt] &= \dfrac {h}{8\pi^2 \mu r_0^2} \end{align} \nonumber \]

More often, spectroscopists want to express the rotational constant in terms of wavenumbers (\(\bar{\nu}\)) of the absorbed photon by dividing Equation \(\ref{5.9.9}\) by \(hc\),

\[ \tilde{B} = \dfrac{B}{hc} = \dfrac {h}{8\pi^2 c \mu r_0^2} \label {5.9.8} \]

The rotational constant depends on the distance (\(R\)) and the masses of the atoms (via the reduced mass) of the nuclei in the diatomic molecule.

 

Construct a rotational energy level diagram for \(J = 0\), \(1\), and \(2\) and add arrows to show all the allowed transitions between states that cause electromagnetic radiation to be absorbed or emitted.

 

Complete the steps going from Equation \(\ref{5.9.6}\) to Equation \(\ref{5.9.9}\) and identify the units of \(B\) at the end.

    Answer
    
    
\[\begin{align*}

    \Delta E_{photon} &= E_{f} - E{i}\\[4pt]

    E_{r.rotor} &= J(J+1)\frac{\hbar^2}{2I}\\[4pt]

    E_{photon} = h_{\nu} = hc\widetilde{\nu} &= J_f(J_f+1)\frac{\hbar^2}{2I} - J_i(J_i+1)\frac{\hbar^2}{2I}\\[4pt]

    J_f - J_i &= 1\\[4pt]

    J_f &= 1 + J_i\\[4pt]

    E_{photon} = h_{\nu} = hc\widetilde{\nu} &= (1+J_i)(2+J_i)\frac{\hbar^2}{2I} - J_i(J_i+1)\frac{\hbar^2}{2I} \\[4pt]

    &= \frac{\hbar^2}{2I}[2 + 3J_i + J_i^2 -J_i^2 - J_i]\\[4pt]

    &= \frac{\hbar^2}{2I}2(J_i+1)\\[4pt]

    &= 2B(J_i + 1) \end{align*} \]

    
Now we do a standard dimensional analysis

    
\[ \begin{align*} B &= \frac{\hbar^2}{2I} \equiv \left[\frac{kg m^2}{s^2}\right] = [J]\\[4pt]

    \frac{B}{h} = B(in freq.) &= \frac{h}{8 \pi^2\mu r_o^2} \equiv \left[\frac{1}{s}\right]\\[4pt]

    \frac{B}{hc} = \widetilde{B} &= \frac{h}{8 \pi^2\mu c r_o^2} \equiv \left[\frac{s}{m}\right]\\[4pt]

    \end{align*} \]
    

 

Infrared spectroscopists use units of wavenumbers. Rewrite the steps going from Equation \(\ref{5.9.6}\) to Equation \(\ref{5.9.9}\) to obtain expressions for \(h\nu\) and \(B\) in units of wavenumbers. Note that to convert \(B\) in Hz to \(B\) in \(cm^{-1}\), you simply divide the former by \(c\).

Figure 5.9.3: The rotation spectrum of \(\ce{^{12}C^{16}O}\) at 40 K. The peaks are tabulated in Table 5.9.1.

Figure 5.9.3 shows the rotational spectrum as a series of nearly equally spaced lines. The line positions \(\nu _J\), line spacings, and the maximum absorption coefficients ( \(\gamma _{max}\), the absorption coefficients associated with the specified line position) for each line in this spectrum are given here in Table 5.9.1.

    Table 5.9.1 : Rotational Transitions in \(^{12}C^{16}O\) at 40 K
     | 
        

             | 
            J
            
             | 
            \(\nu _J\) (MHz)
            
             | 
            Spacing from previous line (MHz)
            
             | 
            \(\gamma _{max}\)
            
        
    
    
        

             | \(0 \rightarrow 1\)
             | 115,271.21
             | 0
             | 0.0082
        
        

             | \(1 \rightarrow 2\)
             | 230,538.01
             | 115,266.80
             | 0.0533
        
        

             | \(2 \rightarrow 3\)
             | 345,795.99
             | 115,257.99
             | 0.1278
        
        

             | \(3 \rightarrow 4\)
             | 461,040.76
             | 115,244.77
             | 0.1878
        
        

             | \(4 \rightarrow 5\)
             | 576,267.91
             | 115,227.15
             | 0.1983
        
        

             | \(6 \rightarrow 6\)
             | 691,473.03
             | 115,205.12
             | 0.1618
        
        

             | \(6 \rightarrow 7\)
             | 806,651.78
             | 115,178.68
             | 0.1064
        
        

             | \(7 \rightarrow 8\)
             | 921,799.55
             | 115,147.84
             | 0.0576
        
        

             | \(8 \rightarrow 9\)
             | 1,036,912.14
             | 115,112.59
             | 0.0262
        
        

             | \(9 \rightarrow 10\)
             | 1,151,985.08
             | 115,072.94
             | 0.0103
        
    

Let’s try to reproduce Figure 5.9.3 from the data in Table 5.9.1 by using the quantum theory that we have developed so far. Equation \(\ref{5.9.8}\) predicts a pattern of exactly equally spaced lines. The lowest energy transition is between \(J_i = 0\) and \(J_f = 1\) so the first line in the spectrum appears at a frequency of \(2B\). The next transition is from \(J_i = 1\) to \(J_f = 2\) so the second line appears at \(4B\). The spacing of these two lines is \(2B\). In fact the spacing of all the lines is \(2B\), which is consistent with the experimental data in Table 5.9.1 showing that the lines are very nearly equally spaced. The difference between the first spacing and the last spacing is less than 0.2%.

Figure 5.9.4 : Energy levels and line positions calculated in the rigid rotor approximation. (CC BY-SA 3.0; Nrrw via Wikipedia)

 

Use Equation \(\ref{5.9.8}\) to prove that the spacing of any two lines in a rotational spectrum is \(2B\), i.e. derive:

\[\nu _{J_i + 1} - \nu _{J_i} = 2B \nonumber \]

    Answer
    
    
To prove the relationship, evaluate the LHS. First, define the terms:

    
\[ \nu_{J_{i}}=2B(J_{i}+1),\nu_{J_{i}+1}=2B((J_{i}+1)+1) \nonumber \]

    
Substitute into the equation and evaluate:

    
\[2B((J_{i}+1)+1)-2B(J_{i}+1)=2B \nonumber \]

    
\[2B(J_{i}+1)+2B-2B(J_{i}+1)=2B \nonumber \]

    
\[2B=2B \nonumber \]

    
LHS equals RHS.Therefore, the spacing between any two lines is equal to \(2B\).
    

 

The molecule \(\ce{NaH}\) undergoes a rotational transition from \(J=0\) to \(J=1\) when it absorbs a photon of frequency \(2.94 \times 10^{11} \ Hz\). What is the equilibrium bond length of the molecule?

###### Solution

We use \(J=0\) in the formula for the transition frequency

\[\nu =2B=\dfrac{\hbar}{2\pi I}=\dfrac{\hbar}{2\pi \mu R_{e}^{2}} \nonumber \]

Solving for \(R_e\) gives 

\[R_e = \sqrt{\dfrac{\hbar}{2\pi \mu \nu}} \nonumber \]

The reduced mass is given by 

\[\begin{align*}\mu &= \dfrac{m_{Na}m_H}{m_{Na}+m_H} \\[4pt] &=\dfrac{(22.989)(1.0078)}{22.989+1.0078}\\[4pt] &=0.9655\end{align*} \nonumber \]

which is in atomic mass units or relative units. To convert to kilograms, we need the conversion factor \(1 \ au = 1.66\times 10^{-27} \ kg​\)​. Multiplying this by \(0.9655\) gives a reduced mass of \(1.603\times 10^{-27} \ kg\). Substituting in for \(R_e\) gives

\[\begin{align*} R_e &= \sqrt{\dfrac{(1.055 \times 10^{-34} \ J\cdot s)}{2\pi (1.603\times 10^{-27} \ kg)(2.94\times 10^{11} \ Hz)}}\\[4pt] &= 1.899\times 10^{-10} \ m \\[4pt] &=1.89 \ \stackrel{\circ}{A}\end{align*} \]

 

Use the frequency of the \(J = 0\) to \(J = 1\) transition observed for carbon monoxide to determine a bond length for \(^{12}C^{16}O\).

###### Solution

    
- J=0: \(v_{0}=115271.21\, \text{MHz}\)
    
- J=1: \(v_{1}=230538.01\, \text{MHz}\)

\[\begin{align*} \Delta v &=230538.01 ~\text{MHz} -115271.21\, \text{MHz} \\[4pt] &=115266.8 \, \text{MHz} \\[4pt] &=1.153 \times 10^{11} ~\text{Hz} \\[4pt] &=\dfrac{\hbar}{2 \pi \mu R_{e}^2} \end{align*} \]

The reduced mass is

\[\begin{align*} \mu &=\dfrac{m_{C} m_{O}}{m_{C}+m_{O}} \\[4pt] &=\frac{12.01 \times 16.00}{12.01+16.00} \\[4pt] &=6.86\, \text{amu} \end{align*} \]

Convert to kg

\[6.86 amu \, \left( \frac{1.661 \times 10^{-27} ~\text{kg}}{12 ~\text{amu}} \right) =1.139 \times 10^{-26} ~\text{kg} \nonumber \]

\[\begin{align*} R_{e} &=\sqrt{\frac{\hbar}{2 \pi \mu \Delta v}} \\[4pt] &= \sqrt{\frac{1.055 \times 10^{-34} ~J \cdot s}{2 \pi \cdot 1.139 \times 10^{-26}~\text{kg} \cdot 1.153 \times 10^{11} ~\text{Hz}}} \\[4pt] &=1.131 \times 10^{-10} \mathrm{m} \\[4pt] &=1.131\, \stackrel{\circ}{A} \end{align*} \]

 

Centrifugal stretching of the bond as \(J\) increases causes the decrease in the spacing between the lines in an observed spectrum (Table 5.9.1 ). This decrease shows that the molecule is not really a rigid rotor. As the rotational angular momentum increases with increasing \(J\), the bond stretches. This stretching increases the moment of inertia and decreases the rotational constant (Figure 5.9.5 ).

Figure 5.9.5 : Two atoms connected by a vibrating bond. There is a rotation around the common center of mass, and oscillation in bond distance. (CC SA-BY 3.0; www.cleonis.nl).

The effect of centrifugal stretching is smallest at low \(J\) values, so a good estimate for \(B\) can be obtained from the \(J = 0\) to \(J = 1\) transition. From \(B\), a value for the bond length of the molecule can be obtained since the moment of inertia that appears in the definition of \(B\) (Equation \(\ref{5.9.9}\)) is the reduced mass times the bond length squared. When the centrifugal stretching is taken into account quantitatively, the development of which is beyond the scope of the discussion here, a very accurate and precise value for B can be obtained from the observed transition frequencies because of their high precision. Rotational transition frequencies are routinely reported to 8 and 9 significant figures.

As we have just seen, quantum theory successfully predicts the line spacing in a rotational spectrum. An additional feature of the spectrum is the line intensities. The lines in a rotational spectrum do not all have the same intensity, as can be seen in Figure 5.9.3 and Table 5.9.1. This is related to the populations of the initial and final states. This aspect of spectroscopy will be discussed in more detail in the following chapters


## 5.S: The Harmonic Oscillator and the Rigid Rotor (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/05%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor/5.S%3A_The_Harmonic_Oscillator_and_the_Rigid_Rotor_(Summary)

### Harmonic Oscillator

The harmonic oscillator is the model of a particle in a quadratic potential or, equivalently, two particles whose relative displacement sits in a quadratic potential. From the standpoint of chemistry, the harmonic oscillator is the simplest model for the vibration of a diatomic molecule (and even vibrations of the normal modes of a polyatomic molecule). If the potential between the two bodies is truly quadratic, then the Schrödinger equation can be solved exactly. However, any potential that has a smooth minimum can be approximated as a harmonic potential near that minimum. For any potential \(V(x)\) where \(x = l - l_0\) (i.e., the displacement relative to the separation at minimum potential \(l_0\)), a Taylor expansion gives

\[V(x) = V(0) + \left(\frac{dV}{dx}\right)_0x + \frac{1}{2!}\left(\frac{d^2V}{dx^2}\right)_0x^2 + \frac{1}{3!}\left(\frac{d^3V}{dx^3}\right)_0x^3 + \ldots \label{chap:intro:eq:taylorpotential} \]

The first term can be arbitrarily set to 0, and the second term is 0 because at \(x=0\), the derivative of the potential is zero (it’s a minimum). Therefore, as long as \(x\) is small, we an truncate the series at the quadratic term and define the force constant \(k = \left(\frac{d^2V}{dx^2}\right)_0\):

\[V(x) \approx \frac{1}{2}kx^2. \nonumber \]

For the quantum harmonic oscillator involving two bodies with reduced mass \(\mu = m_1^{-1} + m_2^{-1}\) and force constant \(k\) with displacement \(x\), the Hamiltonian is

\[\op{H} = -\frac{\hbar^2}{2\mu}\frac{d^2}{dx^2} + \frac{1}{2}kx^2, \nonumber \]

and the Schrödinger equation tells us that the wavefunctions \(\psi(x)\) must be the solutions of

\[\frac{d^2\psi}{dx^2} + \frac{2\mu}{\hbar^2}\left(E - \frac{1}{2}kx^2\right)\psi = 0. \nonumber \]

It turns out that the solutions have the general form

\[\psi_v(x) = N_vH_v(\alpha^{1/2}x)e^{-\alpha x^2/2}, \quad v = 0,1,2,\ldots \nonumber \]

where

\[\alpha = \sqrt{\frac{k\mu}{\hbar^2}}, \quad N_v = (2^vv!)^{-1/2}\left(\frac{\alpha}{\pi}\right)^{1/4} \nonumber \]

and \(H_v(\alpha^{1/2}x)\) are the Hermite polynomials, which are a series of polynomials of order \(v\). It is conventional to use \(v\) as the quantum number for a harmonic oscillator.

If we define the angular frequency of the oscillator \(\omega = \sqrt{k/\mu}\) or, alternatively, its frequency \(\nu = \sqrt{k/\mu}/(2\pi)\), the energies are given by

\[E_v = \hbar\omega\left(v+\frac{1}{2}\right) = h\nu\left(v+\frac{1}{2}\right), \quad v = 0,1,2\ldots \nonumber \]

A unique feature of the harmonic oscillator is that its energy levels are evenly spaced, and that the lowest energy level is greater than the minimum of the potential. This means that even at absolute zero, the harmonic oscillator still has nonzero kinetic and potential energy, which is called zero-point energy.

Wavefunctions (a) and probability densities (b) of the harmonic oscillator, along with energies.

### Rigid Rotor

The rigid rotor is the model system for both a rotating diatomic molecule and for the angular distribution of the electron in a hydrogen atom. This model starts with two bodies with reduced mass \(\mu\) and a fixed separation \(r\).

Figure 1.5: Model of a rigid rotor.

Since there is no preferred orientation of the body in free space, the Hamiltonian only has a kinetic energy term:

\[\op{H} = \op{T} = -\frac{\hbar^2}{2\mu}\nabla^2. \nonumber \]

Because we’re dealing with rotation, it’s more natural to work in spherical coordinates, and after some tedious calculus it can be shown that:

\[\nabla^2 = \frac{1}{r^2}\frac{\partial}{\partial r}\left( r^2 \frac{\partial}{\partial r} \right)_{\theta,\phi} + \frac{1}{r^2 \sin \theta}\frac{\partial}{\partial \theta}\left(\sin \theta \frac{\partial}{\partial \theta} \right)_{r,\phi} + \frac{1}{r^2 \sin^2 \theta}\left(\frac{\partial^2}{\partial \phi^2} \right)_{r,\theta} \nonumber \]

In the rigid rotor, \(r\) is constant, so we can eliminate the first term to get

\[\nabla^2 = \frac{1}{r^2 \sin \theta}\frac{\partial}{\partial \theta}\left(\sin \theta \frac{\partial}{\partial \theta} \right)_{r,\phi} + \frac{1}{r^2 \sin^2 \theta}\left(\frac{\partial^2}{\partial \phi^2} \right)_{r,\theta} \label{chap:intro:eq:delsphere} \]

Recall from physics that angular momentum \(L = I\omega\), where \(I\) is the moment of inertia and \(\omega\) is the angular frequency. Relative to the center of mass, \(I = m_1r_1^2 + m_2r_2^2\), and consequently in the center-of-mass frame \(I = \mu r^2\). The kinetic energy of a rotating body is \(T = L^2/(2I)\) (just like the linear quantity \(T = p^2/(2m)\)). If we now substitute Equation \ref{chap:intro:eq:delsphere} into the Hamiltonian, we see

\[\op{H} = -\frac{\hbar^2}{2I}\left[\frac{1}{\sin \theta}\frac{\partial}{\partial \theta}\left(\sin \theta \frac{\partial}{\partial \theta} \right)_{r,\phi} + \frac{1}{\sin^2 \theta}\left(\frac{\partial^2}{\partial \phi^2} \right)_{r,\theta}\right], \nonumber \]

and thus we find the quantum mechanical form of the square of the angular momentum operator:

\[\op{L}^2 = -\hbar^2\left[\frac{1}{\sin \theta}\frac{\partial}{\partial \theta}\left(\sin \theta \frac{\partial}{\partial \theta} \right)_{r,\phi} + \frac{1}{\sin^2 \theta}\left(\frac{\partial^2}{\partial \phi^2} \right)_{r,\theta}\right]. \nonumber \]

The eigenfunctions of the Hamiltonian (and \(\op{L}^2\)) are the spherical harmonics \(Y_l^m(\theta,\phi)\), where \(l = 0,1,2,\ldots\) and \(m = 0, \pm1, \pm2,\ldots,\pm l\). These spherical harmonics have the form:

\[Y_l^m(\theta,\phi) = \sqrt{\frac{(2l+1)(l-|m|)!}{4\pi(l+|m|)!}}P_l^{|m|}(\cos \theta)e^{im\phi}, \nonumber \]

where \(P_l^{|m|}(\cos \theta)\) are the associated Legendre functions.

The energies of the rigid rotor depend only on the \(l\) quantum number

\[E_l = \frac{\hbar^2}{2I}l(l+1), \quad l = 0,1,2,\ldots, \nonumber \]

and each energy level has a degeneracy of \(2l+1\) arising from the possible values of the \(m\) quantum number. While the quantum numbers \(l\) and \(m\) (often \(m_l\)) are used when describing the angular portion of the hydrogen atom wavefunction, typically the quantum numbers become \(J\) and \(m_J\) when discussing molecular rotation. They are equivalent in the case of linear molecules; for nonlinear molecules, additional quantum numbers are needed to specify the projection of the angular momentum onto some molecular axis, and the energy depends on these quantum number as well.

Figure 1.6: Energy level diagram of a rigid rotor. The gaps between successive levels are evenly spaced in energy.

As mentioned before, \(\op{L}^2\) commutes with \(\op{H}\), so the square of the total angular momentum has a definite value (\(l\) is a good quantum number). Looking at its components \(\op{L}_x\), \(\op{L}_y\), and \(\op{L}_z\), we find that only \([\op{L}^2,\op{L}_z] = 0\), while \([\op{L}_i,\op{L}_j] \neq 0\) if \(i \neq j\). This means that we can know the total angular momentum \(l\) and its projection \(m\) onto one of three axes (under the coordinate system we’ve chosen, that axis is \(z\), but different coordinate choices are possible).

 

Figure 1.7: Vector representation of total angular momentum l and its projection ml onto the z axis. (a) is a two dimensional illustration, while (b) illustrates the uncertainty in the projection of the angular momentum onto the x and y axes.
