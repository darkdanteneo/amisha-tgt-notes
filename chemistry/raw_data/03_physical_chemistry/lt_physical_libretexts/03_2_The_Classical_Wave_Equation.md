# 2: The Classical Wave Equation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/02%3A_The_Classical_Wave_Equation


## 2.1: The One-Dimensional Wave Equation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/02%3A_The_Classical_Wave_Equation/2.01%3A_The_One-Dimensional_Wave_Equation

- To introduce the wave equation including time and position dependence

In the most general sense, waves are particles or other media with wavelike properties and structure (presence of crests and troughs).

Figure 2.1.1 : A simple translational (transverse) wave. (CC BY-SA 4.0 International; And1mu via Wikimedia Commons)

The simplest wave is the (spatially) one-dimensional sine wave (Figure 2.1.1 ) with an varing amplitude \(A\) described by the equation:

\[ A(x,t) = A_o \sin (kx - \omega t + \phi) \nonumber \]

where

    
- \(A_o\) is the maximum amplitude of the wave, maximum distance from the highest point of the disturbance in the medium (the crest) to the equilibrium point during one wave cycle. In Figure 2.1.1 , this is the maximum vertical distance between the baseline and the wave.
    
- \(x\) is the space coordinate
    
- \(t\) is the time coordinate
    
- \(k\) is the wavenumber
    
- \(\omega\) is the angular frequency
    
- \(\phi\) is the phase constant.

One can categorize “waves” into two different groups: traveling waves and stationary waves.

## Traveling Waves

Traveling waves, such as ocean waves or electromagnetic radiation, are waves that “move,” meaning that they have a frequency and are propagated through time and space. Another way of describing this property of “wave movement” is in terms of energy transmission – a wave travels, or transmits energy, over a set distance. The most important kinds of traveling waves in everyday life are electromagnetic waves, sound waves, and perhaps water waves, depending on where you live. It is difficult to analyze waves spreading out in three dimensions, reflecting off objects, etc., so we begin with the simplest interesting examples of waves, those restricted to move along a line. Let’s start with a rope, like a clothesline, stretched between two hooks. You take one end off the hook, holding the rope, and, keeping it stretched fairly tight, wave your hand up and back once. If you do it fast enough, you’ll see a single bump travel along the rope:

Figure 2.1.2 : A one-dimensional traveling wave at one instance of time \(t\).

This is the simplest example of a traveling wave. You can make waves of different shapes by moving your hand up and down in different patterns, for example an upward bump followed by a dip, or two bumps. You’ll find that the traveling wave keeps the same shape as it moves down the rope. Taking the rope to be stretched tightly enough that we can take it to be horizontal, we’ll use its rest position as our x-axis (Figure 2.1.1 ). The \(y\)-axis is taken vertically upwards, and we only wave the rope in an up-and-down way, so actually \(y(x,t)\) will be how far the rope is from its rest position at \(x\) at time \(t\): that is, Figure 2.1.2 shows where the rope is at a single time \(t\).

We can now express the observation that the wave “keeps the same shape” more precisely. Taking for convenience time \(t = 0\) to be the moment when the peak of the wave passes \(x = 0\), we graph here the rope’s position at t = 0 and some later times \(t\) as a movie (Figure 2.1.3 ). Denoting the first function by \(y(x,0) = f(x)\), then the second \(y(x,t) = f(x- v t)\): it is the same function with the “same shape,” but just moved over by \(v t\), where \(v\) is the velocity of the wave.

Figure 2.1.3 : A one-dimensional traveling wave at as a function of time. Traveling waves propagate energy from one spot to another with a fixed velocity \(v\). (CC BY-NC-ND; Daniel A. Russell).

To summarize: on sending a traveling wave down a rope by jerking the end up and down, from observation the wave travels at constant speed and keeps its shape, so the displacement y of the rope at any horizontal position at \(x\) at time \(t\) has the form

\[y(x,t)=f(x-v t) \label{2.1.0} \]

We are neglecting frictional effects—in a real rope, the bump gradually gets smaller as it moves along.

## Standing Waves

In contrast to traveling waves, standing waves, or stationary waves, remain in a constant position with crests and troughs in fixed intervals. One way of producing a variety of standing waves is by plucking a melody on a set of guitar or violin strings. When placing one’s finger on a part of the string and then plucking it with another, one has created a standing wave. The solutions to this problem involve the string oscillating in a sine-wave pattern (Figure 2.1.4 ) with no vibration at the ends. There is also no vibration at a series of equally-spaced points between the ends; these "quiet" places are nodes. The places of maximum oscillation are antinodes.

Figure 2.1.4 : Animation of standing wave in the stationary medium with marked wave nodes (red circles). (public domain; LucasVB).

 

Traveling waves exhibit movement and propagate through time and space and stationary wave have crests and troughs at fixed intervals separated by nodes. "Free" particles like the photoelectron discussed in the photoelectron effect, exhibit traveling wave like properties. In contrast, electrons that are "bound" waves will exhibit stationary wave like properties. The latter was invoked for the Bohr atom for quantizing angular moment of an electron bound within a hydrogen atom.

## The Wave Equation

The mathematical description of the one-dimensional waves (both traveling and standing) can be expressed as

\[ \dfrac{\partial^2 u(x,t)}{\partial x^2} = \dfrac{1}{v^2} \dfrac{\partial^2 u(x,t)}{\partial t^2} \label{2.1.1} \]

with \(u\) is the amplitude of the wave at position \(x\) and time \(t\), and \(v\) is the velocity of the wave (Figure 2.1.2 ).

Equation \(\ref{2.1.1}\) is called the classical wave equation in one dimension and is a linear partial differential equation. It tells us how the displacement \(u\) can change as a function of position and time and the function. The solutions to the wave equation (\(u(x,t)\)) are obtained by appropriate integration techniques. It may not be surprising that not all possible waves will satisfy Equation \(\ref{2.1.1}\) and the waves that do must satisfy both the initial conditions and the boundary conditions, i.e. on how the wave is produced and what is happening on the ends of the string.

For example, for a standing wave of string with length \(L\) held taut at two ends (Figure 2.1.3 ), the boundary conditions are

\[u(0,t)=0\ \label{2.1.3a} \]

and

\[u(L,t)=0 \label{2.1.3b} \]

for all values of \(t\). As expected, different system will have different boundary conditions and hence different solutions.

 

The initial conditions and the boundary conditions used to solve the wave equation will result in restrictions of "allowed" waves to exist in a similar fashion that only certain solutions exist for the electrons in the Bohr atom.

The first six wave solutions \(u(x,t)\) to Equation \(\ref{2.1.1}\) subject to the boundary conditions in Equations \(\ref{2.1.3a}\) and \(\ref{2.1.3b}\) (discussed in detail later) results in the wave in Figure 2.1.5 . These are standing waves that exist with frequencies based on the number of nodes (0, 1, 2, 3,...) they exhibit (more discussed in the following Section).

Figure 2.1.5 : Standing waves in a string (both spatially and temporally). The first six solutions (\(u(x,t)\). from Wikipedia.

 

Since the acceleration of the wave amplitude (right side of Equation \(\ref{2.1.1}\)) is proportional to \(\dfrac{\partial^2}{\partial x^2}\), the greater curvature in the material produces a greater acceleration, i.e., greater changing velocity of the wave (Figure 2.1.4 ) and greater frequency of oscillation. As discussed later, the higher frequency waves (i..e, more nodes) are higher energy solutions; this as expected from the experiments discussed in Chapter 1 including Plank's equation \(E=h\nu\).

## Summary

Waves which exhibit movement and are propagated through time and space. The two basic types of waves are traveling and stationary. Both exhibit wavelike properties and structure (presence of crests and troughs) which can be mathematically described by a wavefunction or amplitude function. Both wave types display movement (up and down displacement), but in different ways.Traveling waves have crests and troughs which are constantly moving from one point to another as they travel over a length or distance. In this way, energy is transmitted along the length of a traveling wave. In contrast, standing waves have nodes at fixed positions; this means that the wave’s crests and troughs are also located at fixed intervals. Therefore, standing waves only experience vibrational movement (up and down displacement) on these set intervals - no movement or energy travels along the length of a standing wave.


## 2.2: The Method of Separation of Variables
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/02%3A_The_Classical_Wave_Equation/2.02%3A_The_Method_of_Separation_of_Variables

- To be introduced to the  Separation of Variables  technique as method to solved wave equations

Solving the wave equation involves identifying the functions \(u(x,t)\) that solve the partial differential equation that represent the amplitude of the wave at any position \(x\) at any time \(t\)

\[ \dfrac{\partial^2 u(x,t)}{\partial x^2} = \dfrac{1}{v^2} \dfrac{\partial^2 u(x,t)}{\partial t^2} \label{2.1.1} \]

This wave equation is a type of second-order partial differential equation (PDE) involving two variables - \(x\) and \(t\). PDEs differ from ordinary differential equations (ODEs) that involve functions of only one variable. However, this difference makes PDEs appreciably more difficult to solve. In fact, the vast majority of PDE cannot be solved analytically and those classes of special PDEs that can be solved analytically invariably involve converting the PDE into one or more ODEs and then solving independently. One of these approaches is the the method of separation of variables.

 

The general application of the Method of Separation of Variables for a wave equation involves three steps:

    
- We find all solutions of the wave equation with the general form \[u(x,t)= X(x)T(t) \nonumber \]for some function \(X(x)\) that depends on \(x\) but not \(t\) and some function \(T(t)\) that depends only on \(t\), but not \(x\). It is of course too much to expect that all solutions of Equation \(\ref{2.1.1}\) are of this form, however, if we find a set of solutions \(\{X_i(x)T_i(t)\}\) since the wave equation is a  linear equation , \[u(x,t)=\sum_i c_ iX_i(x)T_i(t) \label{gen1} \]is also a solution for  any choice  of the constants \(c_i\).
    
- Impose constraints on the solutions based on the knowledge of the system. These are called the  boundary conditions , which specify the values of \(u(x,t)\) at the extremes ("boundaries"). This is a similar constraint to the solution as in initial value problems which the conditions \(x(t_i)\) are specified at a specific time \(t_i\). The goal is then to select the constants \(c_i\) in Equation \ref{gen1} so that the boundary conditions are also satisfied.

Method of separation of variables is one of the most widely used techniques to solve partial differential equations and is based on the assumption that the solution of the equation is separable, that is, the final solution can be represented as a product of several functions, each of which is only dependent upon a single independent variable. If this assumption is incorrect, then clear violations of mathematical principles will be obvious from the analysis.

## A Vibrating Spring Held Fixed Between Two Points

As discussed in Section 2.1, the solutions to the string example \(u(x,t)\) for all \(x\) and \(t\) would be assumed to be a product of two functions: \(X(x)\) and \(T(t)\), where \(X(x)\) is a function of only \(x\), not \(t\) and \(T(t)\) is a function of \(t\), but not \(x\).

\[u(x,t)= X(x)T(t) \label{2.2.1} \]

Substitute Equation \(\ref{2.2.1}\) into the one-dimensional wave equation (Equation \(\ref{2.1.1}\)) gives

\[ \dfrac{\partial^2 X(x)T(t)}{\partial x^2} = \dfrac{1}{v^2} \dfrac{\partial^2 X(x)T(t)}{\partial t^2} \label{2.2.2} \]

Since \( X \) is not a function of \(t\) and \(T\) is not a function of \(x\), Equation \(\ref{2.2.2}\) can be simplified

\[ T(t) \dfrac{\partial^2 X(x)}{\partial x^2} = \dfrac{1}{v^2} X(x) \dfrac{\partial^2T(t)}{\partial t^2} \label{2.2.3} \]

Collecting the expressions that depend on \(x\) on the left side of Equation \(\ref{2.2.3}\) and of \(t\) on the right side results in

\[ \dfrac{1}{X(x)} \dfrac{\partial^2 X(x)}{\partial x^2} = \dfrac{1}{v^2} \dfrac{1}{T(t)} \dfrac{\partial^2T(t)}{\partial t^2} \label{2.2.3a} \]

Equation \(\ref{2.2.3a}\) is an interesting equation since each side can be set to a fixed constant \(K\) as that is the only solution that works for all values of \(t\) and \(x\). Therefore, the equation can be separated into two ordinary differential equations:

\[ \dfrac{d^2T(t)}{dt^2} - Kv^2 T(t) = 0 \label{2.2.4a} \]

\[\dfrac{d^2X(x)}{dx^2} - K X(x) = 0 \label{2.2.4b} \]

Hence, by substituting the new product solution form (Equation \ref{2.2.1}) into the original wave equation (Equation \(\ref{2.1.1}\)), we converted a partial differential equation of two variables (\(x\) and \(t\)) into two ordinary differential equations (differential equation containing a function or functions of one independent variable and its derivatives). Each differential equation involves only one of the independent variables (\(x\) or \(t\)).

    
- If \(K=0\), then the solution is the trivial \(u(x,y,)=0\) solution (i.e., no wave exists).
    
- If \(K > 0\), then the general solution of Equation \(\ref{2.2.4b}\) is \[ X(x) = A e^{\sqrt{K}x} + B e^{-\sqrt{K}x} \label{2.2.5} \]

At this stage, Equation \(\ref{2.2.5}\) implies that the solution to the two ordinary differential wave equations will be an infinite number of waves with no quantization to limit those that are allowed (i.e., any values of \(A\) and \(B\) are possible). Narrowing down the general solution to a specific solution occurs when taking the boundary conditions into account.

The boundary conditions for this problem is that the wave amplitude equal to zero at the ends of the string

\[u(0,t) = X(x)T(t) = 0 \label{2.2.6a} \]

\[u(L,t) = X(x)T(t) = 0 \label{2.2.6b} \]

for all times \(t\).

Applying the two boundary conditions in Equations \(\ref{2.2.6a}\) and \(\ref{2.2.6b}\) into the general solution in Equation \(\ref{2.2.5}\) results into relationships between \(A\) and \(B\):

\[ X(x=0)= A + B = 0 \label{2.2.7a} \]

and

\[ X(x=L)= A e^{\sqrt{K}L} + B e^{-\sqrt{K}L} = 0 \label{2.2.7b} \]

 

One solution to this is that \(A = B = 0\), but this is the trivial solution from \(K=0\) and one we ignore since it provides no physical solution to the problem other than the knowledge that \(0=0\), which is not that inspiring of a result.

Both Equations \(\ref{2.2.4a}\) and \(\ref{2.2.4b}\) can be generalized into the following equations

\[\dfrac{d^2y(x)}{dx^2} - k^2 y(x) = 0 \label{2.2.8} \]

where \(k\) is a real constant (i.e., not complex). Equation \(\ref{2.2.8}\) is a homogeneous second order linear differential equation. The general solution to these types of differential equations has the form

\[ y(x) = e^{\alpha x} \label{2.2.9} \]

where \(\alpha\) is a constant to be determined by the constraints of system. Substituting Equation \(\ref{2.2.9}\) into Equation \(\ref{2.2.8}\) results in

\[ \left( \alpha^2 - k^2 \right)y(x)=0 \label{2.2.10} \]

For this equation to be satisfied, either

    
- \(\alpha^2 - k^2 = 0\) or
    
- \(y(x) = 0\).

The later is the trivial solution and is ignored and therefore

\[\alpha^2 - k^2 = 0 \label{2.2.11} \]

so

\[\alpha = \pm k \label{2.2.12} \]

Hence, there are two solutions to the general Equation \(\ref{2.2.8}\), as expected for a second order differential equation (first order differential equations have one solution), which are a result from substituting the \(\alpha\) values from Equation \(\ref{2.2.12}\) into Equation \(\ref{2.2.9}\)

\[ y(x) = e^{k\, x} \nonumber \]

\[ y(x) = e^{-k\, x} \nonumber \]

The general solution can then be any linear combination of these two equations

\[ y(x) = c_1 e^{k\, x} + c_2 e^{-k\, x} \label{2.2.14} \]

 

Solve

\[ y'' + 3y' - 4y = 0 \nonumber \]

###### Solution

The strategy is to search for a solution of the form

\[ y = e^{\alpha t } \nonumber \]

The reason for this is that long ago some geniuses figured this stuff out and it works. Now calculate derivatives

\[ y' = \alpha e^{\alpha t } \nonumber \]

\[y'' = \alpha^2e^{\alpha t} \nonumber \]

Substituting into the differential equation gives

\[ \begin{align*} \alpha ^2e^{\alpha t} + 3(\alpha e^{\alpha t}) - 4(e^{\alpha t}) &= 0 \\[4pt] ( \alpha ^2 + 3\alpha - 4)e^{\alpha t} &= 0 \end{align*} \]

Now divide by \(e^{\alpha t}\) to get

\[ \begin{align*} \alpha ^2 + 3\alpha - 4 &= 0 \\[4pt] (\alpha - 1)(\alpha + 4) &= 0 \\[4pt] \alpha &= 1 \end{align*} \]

and

\[\alpha = -4 \nonumber \]

We can conclude that two solutions are

\[ y_1 = e^t \nonumber \]

and

\[y_2 = e^{-4t} \nonumber \]

Now let

\[ L(y) = y'' + 3y' - 4y \nonumber \]

It is easy to verify that if \( y_1\) and \(y_2\) are solutions to

\[ L(y) = 0 \nonumber \]

then

\[ y= c_1y_1 + c_2y_2 \nonumber \]

is also a solution. More specifically we can conclude that

\[ y = c_1e^t + c_2e^{-4t } \nonumber \]

Represents a two dimensional family (vector space) of solutions. Later we will prove that this is the most general description of the solution space.

 

Solve

\[ y'' - y' - 6y = 0 \nonumber \]

with \(y(0) = 1\) and \(y'(0) = 2 \).

###### Solution

As before we seek solutions of the form

\[ y = e^{rt} \nonumber \]

Now calculate derivatives

\[ \begin{align*} y' &= re^{rt} \\[4pt] y'' &= r^2e^{rt} \end{align*} \]

Substituting into the differential equation gives

\[ \begin{align*} r^2e^{rt} + (re^{rt}) - 6(e^{rt}) &= 0 \\[4pt] ( r^2 - r - 6 )e^{rt} &= 0 \end{align*} \]

Now divide by \(e^{rt}\) to get

\[ \begin{align*} r^2 - r - 6 &= 0 \\[4pt] (r - 3)(r + 2) &= 0 \end{align*} \]

We can conclude that two solutions are

\[ y_1 = e^{3t} \nonumber \]

and

\[y_2 = e^{-2t} \nonumber \]

We can conclude that

\[ y = c_1e^{3t} + C_2e^{-2t} \nonumber \]

Represents a two dimensional family (a "vector space") of solutions. Now use the initial conditions to find that

\[ 1 = c_1 + c_2 \nonumber \]

We have that

\[ y' = 3C_1e^{3t} - 2C_2e^{-2t}\nonumber \]

Plugging in the initial condition with \(y'\), gives

\[ 2 = 3c_1 - 2c_2 \nonumber \]

This is a system of two equations and two unknowns. We can use linear algebra to arrive at

\[ c_1 = \dfrac{4}{5}\nonumber \]

and

\[C_2 = \dfrac {1}{5}\nonumber \]

The final solution is

\[ y = \dfrac{4}{5} e^{3t } + \dfrac{1}{5}e^{-2t} \nonumber \]

When \(K > 0\), the general solutions of Equations \(\ref{2.2.4a}\) and \(\ref{2.2.4b}\) are oscillatory in time and space, respectively, as discussed in the following section.


## 2.3: Oscillatory Solutions to Differential Equations
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/02%3A_The_Classical_Wave_Equation/2.03%3A_Oscillatory_Solutions_to_Differential_Equations

- Explore the basis of the oscillatory solutions to the wave equation
    
- Understand the consequences of boundary conditions on the possible solutions
    
- Rationalize how satisfying boundary conditions forces quantization (i.e., only solutions with specific wavelengths exist)

The boundary conditions for the string held to zero at both ends argue that \(u(x,t)\) collapses to zero at the extremes of the string (Figure 2.3.1
).

Figure 2.3.1
: Standing waves in a string (both spatially and temporally). from Wikipedia.

Unfortunately, when \(K>0\), the general solution (Equation 2.2.7) results in a sum of exponential decays and growths that cannot achieve the boundary conditions (except for the trivial solution); hence \(K<0\). This means we must introduce complex numbers due to the \(\sqrt{K}\) terms in Equation 2.2.5. So we can rewrite \(K\):

\[K = - p^2 \label{2.3.1} \]

and Equation 2.2.4b can be

\[\dfrac{d^2X(x)}{dx^2} +p^2 X(x) = 0 \label{2.3.2} \]

The general solution to differential equations of the form of Equation \ref{2.3.2} is

\[X(x) = A e^{ipx} + B e^{-ipx} \label{2.3.3} \]

 

Verify that Equation \(\ref{2.3.3}\) is the general form for differential equations of the form of Equation \(\ref{2.3.2}\), which when substituted with Equation \(\ref{2.3.1}\) give

\[X(x) = A e^{ipx} + B e^{-ipx} \nonumber \]

###### Solution

Expand the complex exponentials into trigonometric functions via Euler formula (\(e^{i \theta} = \cos \theta + i\sin \theta\))

\[X(x) = A \left[\cos (px) + i \sin (px) \right] + B \left[ \cos (px) - i \sin (px) \right] \nonumber \]

collecting like terms

\[X(x) = (A + B ) \cos (px) + i (A - B) \sin (px) \label{2.3.6} \]

Introduce new complex constants \(c_1=A+B\) and \(c_2=i(A-B)\) so that the general solution in Equation \(\ref{2.3.6}\) can be expressed as oscillatory functions

\[X(x) = c_1 \cos (px) + c_2 \sin (px) \label{2.3.7} \]

Now let's apply the boundary conditions from Equation 2.2.7 to determine the constants \(c_1\) and \(c_2\). Substituting the first boundary condition (\(X(x=0)=0\)) into the general solutions of Equation \(\ref{2.3.7}\) results in

\[ \begin{align} X(x=0) = c_1 \cos (0) + c_2 \sin (0) &=0 \nonumber \\[4pt] c_1 + 0 &= 0 \nonumber \\[4pt] c_1 &=0 \label{2.3.8c} \end{align} \]

and substituting the second boundary condition (\(X(x=L)=0\)) into the general solutions of Equation \(\ref{2.3.7}\) results in

\[ X(x=L) = c_1 \cos (pL) + c_2 \sin (pL) = 0 \label{2.3.9} \]

we already know that \(c_1=0\) from the first boundary condition so Equation \(\ref{2.3.9}\) simplifies to

\[ c_2 \sin (pL) = 0 \label{2.3.10} \]

Given the properties of sines, Equation \(\ref{2.3.9}\) simplifies to

\[ pL= n\pi \label{2.3.11} \]

with \(n=0\) is the trivial solution that we ignore so \(n = 1, 2, 3...\).

\[ p = \dfrac{n\pi}{L} \label{2.3.12} \]

Substituting Equations \(\ref{2.3.12}\) and \(\ref{2.3.8c}\) into Equation \(\ref{2.3.7}\) results in

\[X(x) = c_2 \sin \left(\dfrac{n\pi x}{L} \right) \nonumber \]

which can simplify to

\[X(x) = c_2 \sin \left( \omega x \right) \nonumber \]

with

\[\omega=\dfrac{n\pi}{L} \nonumber \]

A similar argument applies to the other half of the ansatz (\(T(t)\)).

 

Given two traveling waves: \[ \psi_1 = \sin{(c_1 x+c_2 t)} \; \textrm{ and } \; \psi_2 = \sin{(c_1 x-c_2 t)} \nonumber \]

    
- Find the wavelength and the wave velocity of \( \psi_1 \) and \( \psi_2 \)
    
- Find the following and identify nodes: \[ \psi_+ = \psi_1 + \psi_2 \; \textrm{ and } \; \psi_- = \psi_1 - \psi_2 \nonumber \]

###### Solution a

\(\psi_1 \) is a sin function. At every integer \( n \pi \) where \(n=0,\pm 1, \pm 2, ... \), a sin function will be zero. Thus, \( \psi_1 = 0 \) when \(c_1 x + c_2 t = \pi n \). Solving for the x, while ignoring trivial solutions:

\[ x = \frac{n \pi - c_2 t}{c_1} \nonumber \]

The velocity of this wave is:

\[ \frac{dx}{dt} = -\frac{c_2}{c_1} \nonumber \]

Similarly for \( \psi_2 \). At every integer \( n \pi \) where \(n=0,\pm 1, \pm 2, ... \), a sin function will be zero. Thus, \( \psi_2 = 0 \) when \(c_1 x - c_2 t = \pi n \). Solving for x, for \( \psi_2 \):

\[ x = \frac{n \pi + c_2 t}{c_1} \nonumber \]

The velocity of this wave is:

\[ \frac{dx}{dt} = \frac{c_2}{c_1} \nonumber \]

The wavelength for each wave is twice the distance between two successive nodes. In other words,

\[ \lambda = 2(x_{n} - x_{n-1}) = \frac{2 \pi}{c_1} \nonumber \]

###### Solution b

Find \( \psi_+ = \psi_1 + \psi_2 \; \textrm{ and } \; \psi_- = \psi_1 - \psi_2 \).

\[ \begin{align*} \psi_+ &= \sin (c_1 x + c_2 t) + \sin (c_1 x - c_2 t) \\[4pt] &= \sin (c_1 x ) \cos (c_2 t) + \cancel{\cos(c_1 x) \sin(c_1 t)} + \sin (c_1 x ) \cos (c_2 t) - \cancel{\cos(c_1 x) \sin(c_1 t)} \\[4pt] &= 2\sin (c_1 x ) \cos (c_2 t) \end{align*} \]

This should have a node at every \( x= n \pi / c_1 \) and

\[ \begin{align*} \psi_- &= \sin (c_1 x + c_2 t) - \sin (c_1 x - c_2 t) \\[4pt] &= \cancel{\sin (c_1 x ) \cos (c_2 t)} + \cos(c_1 x) \sin(c_1 t) - \cancel{\sin (c_1 x ) \cos (c_2 t)} + \cos(c_1 x) \sin(c_1 t) \\[4pt] &= 2\cos (c_1 x ) \sin (c_2 t) \end{align*} \]


## 2.4: The General Solution is a Superposition of Normal Modes
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/02%3A_The_Classical_Wave_Equation/2.04%3A_The_General_Solution_is_a_Superposition_of_Normal_Modes

- Separate the wave equation into individual spatial and temporal problems and solve them.
    
- Demonstrate that the general solution can be a superposition of solutions (normal modes)

As discussed previously, the solutions to the string example \(u(x,t)\) for all \(x\) and \(t\) would be assumed to be a product of two functions: \(X(x)\) and \(T(t)\), where \(X(x)\) is a function of only \(x\), not \(t\) and \(T(t)\) is a function of \(t\), but not \(x\).

\[u(x,t)= X(x)T(t) \nonumber \]

By substituting the new product solution form into the original wave equation, one can obtain two ordinary differential equations (differential equation containing a function or functions of one independent variable and its derivatives). Each differential equation would involve only one of the independent variables (\(x\) or \(t\)).

## Spatial Dependence of the Solution: \(X(x)\)

The boundary conditions for the string held to zero at both ends argue that \(u(x,t)\) collapses to zero at the extremes of the string. Unfortunately, when \(K>0\), the general solution to the wave equation results in a sum of exponential decays and growths that cannot achieve the boundary conditions (except for the trivial solution that \(u(x,t)=0\)); hence \(K<0\). This means we must introduce complex numbers due to the \(\sqrt{K}\) terms in Equation 2.4.5. So we can rewrite \(K\):

\[K = - p^2 \label{2.4.1} \]

and Equation 2.4.4b can be

\[\dfrac{d^2X(x)}{dx^2} +p^2 X(x) = 0 \label{2.4.2} \]

The general solution to differential equations of the form of Equation \(\ref{2.4.2}\) is

\[X(x) = A e^{\sqrt{K}x} + B e^{-\sqrt{K}x} \label{2.4.3} \]

that when substituted with Equation \(\ref{2.4.1}\) give

\[X(x) = A e^{ipx} + B e^{-ipx} \nonumber \]

The complex exponentials in Equation \(\ref{2.4.1}\) can be expressed as trigonometric functions via Euler formula (\(e^{i \theta} = \cos \theta + i\sin \theta\))

\[X(x) = A \left[\cos (px) + i \sin (px) \right] + B \left[ \cos (px) - i \sin (px) \right] \nonumber \]

collecting like terms

\[X(x) = (A + B ) \cos (px) + i (A - B) \sin (px) \label{2.4.6} \]

The general solution in Equation \(\ref{2.4.6}\) can be expressed as oscillatory functions by introducing new complex constants \(C=A+B\) and \(D=i(A-B)\):

\[X(x) =C \cos (px) + D \sin (px) \label{2.4.7} \]

 

Verify that Equation \ref{2.4.3} is the general form for differential equations of the form of Equation \(\ref{2.4.2}\).

    Answer
    
    
In order to show that

    
\[X(x)=A e^{\sqrt{x} x}+B e^{-\sqrt{x} x} \label{2.4.4} \]

    
is a general solution to the differential equation

    
\[\frac{d^{2} X(x)}{d x^{2}}+p^{2} X(x)=0. \nonumber \]

    
We then have to take the second derivative of Equation \ref{2.4.4} and substitute it and the original function into the appropriate locations in Equation \ref{2.4.3} and verify that it does in fact equal \(0\).

    
First we have to take the first and then second derivative of Equation \ref{2.4.4}

    
\[\begin{align*}

    \dfrac{d}{d x}\left(A e^{\sqrt{k x}}+B e^{-\sqrt{k} x}\right) &=\sqrt{k} A e^{\sqrt{k x}}-\sqrt{k} B e^{-\sqrt{k x}} \\[4pt]

    \dfrac{d^{2}}{d x^{2}}\left(A e^{\sqrt{k x}}+B e^{-\sqrt{k} x}\right) &=k A e^{\sqrt{k x}}+k B e^{-\sqrt{k x}}

    \end{align*} \]

    
Now that we have the second derivative of Equation \ref{2.4.4} we plug the relevant values into Equation \ref{2.4.2}

    
\[\begin{align*} \dfrac{d^{2} X(x)}{d x^{2}}+p^{2} X(x)=0 \\ k A e^{\sqrt{k} x}+k B e^{-\sqrt{k} x}+p^{2}\left(A e^{\sqrt{k} x}+B e^{-\sqrt{k} x}\right) \overset{?}{=} 0 \end{align*} \nonumber \]

    
We are given in Equation \ref{2.4.2} that

    
\[ k=-p^{2} \nonumber \]

    
So

    
\[p^{2}=-k \nonumber \]

    
Now we can plug that into our differential equation to simplify

    
\[\begin{align*} k A e^{\sqrt{k} x}+k B e^{-\sqrt{k} x} - k\left(A e^{\sqrt{k} x}+B e^{-\sqrt{k} x} \right) &\overset{?}{=} 0 \\[4pt] \bcancel{ k A e^{\sqrt{k x}}} + \cancel{k B e^{-\sqrt{k x}}} - \bcancel{k A e^{\sqrt{k x}}} - \cancel{k B e^{-\sqrt{k x}}} & \overset{\checkmark}{=} 0 \end{align*} \]

    
As all of these terms cancel to equal 0, we prove that the solution given is a general solution to the differential equation. It is important to remember though that it is not the only solution to the differential equation.
    

Now let's apply the boundary conditions from Equation \ref{2.4.7} to determine the constants \(C\) and \(D\). Substituting the first boundary condition (\(X(x=0)=0\)) into the general solutions of Equation \(\ref{2.4.7}\) results in

\[\begin{align} X(x=0) &= 0 \nonumber \\[4pt] C \cos (0) + D \sin (0) &=0 \nonumber \\[4pt] C + 0 &= 0 \nonumber \\[4pt] C&=0 \label{2.4.8c} \end{align} \]

and substituting the second boundary condition (\(X(x=L)=0\)) into the general solutions of Equation \(\ref{2.4.7}\) results in

\[ X(x=L) = C \cos (pL) + D \sin (pL) = 0 \label{2.4.9} \]

we already know that \(C=0\) from the first boundary condition so Equation \(\ref{2.4.9}\) simplifies to

\[ D \sin (pL) = 0 \nonumber \]

Given the properties of sines, Equations \ref{2.4.9} simplifies to

\[ pL= n\pi \nonumber \]

with \(n=0\) is the trivial solution that we ignore so \(n = 1, 2, 3...\).

\[ p = \dfrac{n\pi}{L} \label{2.4.12} \]

Substituting Equations \(\ref{2.4.12}\) and \(\ref{2.4.8c}\) into Equation \(\ref{2.4.7}\) results in

\[X(x) = D \sin \left(\dfrac{n\pi x}{L} \right) \label{2.4.13} \]

Equation \(\ref{2.4.13}\) presents a set of solutions to the spatial part of the solution to the wave equation subject to the boundary conditions (Figure \(\PageIndex{1}\)). This set of solutions is infinitely large with individual solutions that are distinguished from each other by the \(n\) parameter introduced to account for the boundary conditions. This number is an example of a "quantum number" that are ubiquitously in quantum mechanics and are uniquely defined for each system.

Figure \(\PageIndex{1}\): The first seven \(X(x)\) solutions of a vibrating string of length \(L\) at the two times of maximum displacement (red and blue). (CC BY-NC; Ümit Kaya via LibreTexts).

## Time Dependence of the Solution: \(T(t)\)

A similar argument applies to the other half of the ansatz (\(T(t)\)) originally proposed for the classical wave equation was obtain from solving Equation 2.4.4a, which qualitatively resembles the original spatial differential equation solved above (Equation 2.4.4b).

\[ \dfrac{d^2T(t)}{dt^2} - Kv^2 T(t) = 0 \nonumber \]

However, the constraints extracted from solving spatial dependence apply to the time dependence. When Equations \(\ref{2.4.1}\) and \(\ref{2.4.12}\) are substituted into Equation 2.4.4a, a more simplified expression is obtained

\[ \dfrac{d^2T(t)}{dt^2} + p^2v^2 T(t) = \dfrac{d^2T(t)}{dt^2} + \left(\dfrac{n v \pi}{L}\right)^2 T(t) = 0 \label{2.4.14} \]

Define a new constant: \(\omega_n\)

\[\omega_n= \left(\dfrac{n v \pi}{L}\right) \nonumber \]

and substitute into Equation \(\ref{2.4.14}\)

\[ \dfrac{d^2T(t)}{dt^2} + \omega_n^2 T(t) = 0 \nonumber \]

This is the same functional form of Equation \(\ref{2.4.2}\)

\[ T(t) = E \cos (\omega_n t) + F \sin (\omega_n t) \label{2.4.17} \]

In contrast to the spatial dependence solution, we have no boundary conditions to use to identify the constants \(E\) and \(F\).

## The Principle of Superposition

Now let's revisit the original ansatz solution to the classical wave equation (Equation \ref{2.4.1}), which can be substituted with Equations \(\ref{2.4.13}\) and \(\ref{2.4.17}\)

\[\begin{align*} u(x,t) &= X(x)T(t) \ \\[4pt] &= \left[D \sin \left(\dfrac{n\pi x}{L} \right) \right] \left( E \cos (\omega_n t) + F \sin (\omega_n t) \right) \end{align*} \]

we can collect constants again with \(G=DE\) and \(H=DF\) and introduce a \(n\) dependence to each since \(E\) and \(F\) may be \(n\) dependence.

\[u_n(x,t) = \underbrace{\left[ G_n \cos (\omega_n t) + H_n \sin (\omega_n t) \right]}_{\text{temporal solution}} \underbrace{\sin \left(\dfrac{n\pi x}{L} \right)}_{\text{spatial solution}} \label{2.4.19} \]

The functions represented in Equation \(\ref{2.4.19}\) are set of solutions including both spatial and temporal features that solve the wave equation of a string held tight on two ends.

 

The wave equation has a very important property: if we have two solutions to the equation, then the sum of the two is also a solution to the equation. It’s easy to check this:

\[ \dfrac{\partial^2 (f+g)}{\partial x^2} = \dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 g}{\partial x^2} = \dfrac{1}{v^2} \dfrac{\partial^2f}{\partial t^2} +\dfrac{1}{v^2} \dfrac{\partial^2g}{\partial t^2} = \dfrac{1}{v^2} \dfrac{\partial^2(f+g)}{\partial t^2} \nonumber \]

Any differential equation for which this property holds is called a linear differential equation. Also note that \(af(x,t) + bg(x,t)\) is also a solution to the equation if \(a\), \(b\) are constants. So you can add together—superpose—multiples of any two solutions of the wave equation to find a new function satisfying the equation.

The linearity property is easy to interpret visually: if you can draw two wave solutions, then at each point on the string simply add the displacement \(u_n(x,t)\) of one wave to the other \(u_m(x,t)\)—the sum of the two waves together is a solution. So, for example, as two traveling waves moving along the string in opposite directions meet each other, the displacement of the string at any point at any instant is just the sum of the displacements it would have had from the two waves singly.

Figure \(\PageIndex{2}\): Interference of Multiple Pulses. ("for non-profit educational purposes."; Tom Walsh via ophysics.com)

This simple addition of the displacements is interference, doubtless because if the waves meeting have displacements in opposite directions, the string will be displaced less than by a single wave. This is also called the Principle of Superposition.

##### Principle of Superposition

The Principle of Superposition is the sum of two or more solutions is also a solution.

Since the wave equation is a linear homogeneous differential equation, the total solution can be expressed as a sum of all possible solutions described by Equation \(\ref{2.4.19}\).

\[\begin{align} u(x,t) &= \sum_{n=1}^{\infty} u_n(x,t) \label{2.4.20} \\[4pt] & = \sum_{n=1}^{\infty} \left( G_n \cos (\omega_n t) + H_n \sin (\omega_n t) \right) \sin \left(\dfrac{n\pi x}{L}\right) \label{2.4.21} \end{align} \]

Each \(u_n(x,t)\) solution is called a normal mode of the system and can be characterized via their corresponding frequencies \(\dfrac{n\pi}{L}\) with \(n=1,2,3...\). The spatial dependence of the first seven normal modes are shown in Figure \(\PageIndex{1}\) and are standing waves. The first term with \(n=1\) is typically called the fundamental and each subsequent modes is called an overtone or harmonic. The temporal dependence of the normal modes is sinusoidal with angular frequencies \(\omega_n\) that can be expanded to natural frequencies \(\nu_n\) via

\[ \nu_n = \dfrac{\omega_n}{2 \pi} = \dfrac{nv}{2L} \label{2.4.22} \]

Hence, as the spatial curvature of the normal mode increases, the temporal oscillation of that mode also increases. This is a common trait in quantum mechanical systems and is a direct consequence of the wave equation.


## 2.5: A Vibrating Membrane
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/02%3A_The_Classical_Wave_Equation/2.05%3A_A_Vibrating_Membrane

##### Learning Objectives

    
- To apply the wave equations to a two-dimensional membrane (rectangles and circles)
    
- To recognize the possible geometries of a nodes in two-dimensional systems

So far, we’ve looked at waves in one dimension, traveling along a string or sound waves going down a narrow tube. However, waves in higher dimensions than one are very familiar—water waves on the surface of a pond, or sound waves moving out from a source in three dimensions. It is pleasant to find that these waves in higher dimensions satisfy wave equations which are a very natural extension of the one we found for a string, and—very important—they also satisfy the Principle of Superposition, in other words, if waves meet, you just add the contribution from each wave. In the next two paragraphs, we go into more detail, but this Principle of Superposition is the crucial lesson.

## The Wave Equation and Superposition in More Dimensions

What happens in higher dimensions? Let’s consider two dimensions, for example waves in an elastic sheet like a drumhead. If the rest position for the elastic sheet is the (\(x\), \(y\)) plane, so when it’s vibrating it’s moving up and down in the z-direction, its configuration at any instant of time is a function. \(u(x,y,t)\)

In fact, we could do the same thing we did for the string, looking at the total forces on a little bit and applying Newton’s Second Law. In this case that would mean taking one little bit of the drumhead, and instead of a small stretch of string with tension pulling the two ends, we would have a small square of the elastic sheet, with tension pulling all around the edge. Remember that the net force on the bit of string came about because the string was curving around, so the tensions at the opposite ends tugged in slightly different directions, and did not cancel. The \(\frac{\partial^2}{\partial x^2}\) term measured that curvature, the rate of change of slope. In two dimensions, thinking of a small square of the elastic sheet, things are more complicated. Visualize the bit of sheet to be momentarily like a tiny patch on a balloon, you’ll see it curves in two directions, and tension forces must be tugging all around the edges. The total force on the little square comes about because the tension forces on opposite sides are out of line if the surface is curving around, now we have to add two sets of almost-opposite forces from the two pairs of sides. The math is now shown here, but it is at least plausible that the equation is:

\[ \dfrac{ \partial^2 u(x,y,t)}{\partial x^2} + \dfrac{ \partial^2 u(x,y,t)}{\partial y^2} = \dfrac{1}{v^2} \dfrac{ \partial^2 u(x,y,t)}{\partial t^2} \label{2.5.1} \]

The physics of this equation is that the acceleration of a tiny bit of the sheet comes from out-of-balance tensions caused by the sheet curving around in both the x- and y-directions, this is why there are the two terms on the left hand side.

And, going to three dimensions is easy: add one more term to give

\[ \dfrac{ \partial^2 u(x,y,,z,t)}{\partial x^2} + \dfrac{ \partial^2 u(x,y,z,t)}{\partial y^2} + \dfrac{ \partial^2 u(x,y,z,t)}{\partial z^2} = \dfrac{1}{v^2} \dfrac{ \partial^2 u(x,y,z,t)}{\partial t^2} \label{2.5.2} \]

This sum of partial differentiations in space is so common in physics that there’s a shorthand:

\[ \nabla^2 = \left( \dfrac{ \partial^2}{\partial x^2}, \dfrac{ \partial^2}{\partial y^2}, \dfrac{ \partial^2}{\partial z^2} \right)  \nonumber  \nonumber \]

so Equation \ref{2.5.2} can be more easily written as

\[ \nabla^2 u(x,y,z,t) = \dfrac{1}{v^2} \dfrac{\partial^2 u(x,y,z,t)}{\partial t^2} \nonumber \]

Just as we found in one dimension traveling harmonic waves (no boundary conditions)

\[u(x,t) = A \sin (kx -\omega t) \nonumber  \nonumber \]

with \(\omega=\nu k \), you can verify that the three-dimensional equation has harmonic solutions

\[u(x,y,z,t) = A \sin (k_x x +k_x +k_z z -\omega t) \nonumber  \nonumber \]

with \(\omega = \nu |\vec{k|}\) where \(|k| = \sqrt{k_x^2+k_y^2+k_z^2}\).

\(\vec{k}\) is a vector in the direction the wave is moving. The electric and magnetic fields in a radio wave or light wave have just this form (or, closer to the source, a very similar equivalent expression for outgoing spheres of waves, rather than plane waves).

It’s important to realize that the 2D wave equation (Equation \ref{2.5.1}) is still a linear equation, so the Principle of Superposition still holds. If two waves on an elastic sheet, or the surface of a pond, meet each other, the result at any point is given by simply adding the displacements from the individual waves. We’ll begin by thinking about waves propagating freely in two and three dimensions, than later consider waves in restricted areas, such as a drum head.

## Vibrational Modes of a Rectangular Membrane

A one-dimensional wave does not have a choice in how it propagates: it just moves along the line (well, it could get partly reflected by some change in the line and part of it go backwards). However, when we go to higher dimensions, how a wave disturbance starting in some localized region spreads out is far from obvious. But we can begin by recalling some simple cases: dropping a pebble into still water causes an outward moving circle of ripples. If we grant that light is a wave, we notice a beam of light changes direction on going from air into glass. Of course, it is not immediately evident that light is a wave: we’ll talk a lot more about that later. A few solutions (both temporal and spatials) are shown below together with their quantum numbers (\(n_x\) and \(n_y\)).

The (\(n_x=1\), \(n_y=1\)) Solution

The (\(n_x=1\), \(n_y=2\)) Solution

The (\(n_x=2\), \(n_y=1\)) Solution

The (\(n_x=2\), \(n_y=2\)) Solution

Figure \(\PageIndex{1}\): Select Vibrational Modes of a Rectangular Membrane. Animations courtesy of Dr. Dan Russell via Grad. Prog. Acoustics, Penn State).

Solving for the function \(u(x,y,t)\) in a vibrating, rectangular membrane is done in a similar fashion by separation of variables, and setting boundary conditions. The solved function is very similar, where

\[u(x,y,t) = A_{nm} \cos(\omega_{nm} t + \phi_{nm}) \sin \left(\dfrac {n_x \pi x}{a}\right) \sin\left(\dfrac {n_y\pi y}{b}\right) \label{2.5.6b} \]

where

    
- \(a\) is the length of the rectangular membrane and \(b\) is the width, and
    
- \(n_x\) and \(n_y\) are two quantum numbers (one in each dimension).

As with the solutions to 1-D wave equations, a node is a point (or line) on a structure that does not move while the rest of the structure is vibrating.

##### Example \(\PageIndex{1}\): Nodal Geometries in Rectangular Membranes

For the following 2-D solutions in Figure \(\PageIndex{1}\), how many nodes are there, what is the geometry and how would you characterize them?

    
- (\(n_x=1\), \(n_y=1\)
    
- (\(n_x=2\), \(n_y=1\)

###### Solution a

The (\(n_x=1\), \(n_y=1\) solution in Figure \(\PageIndex{1}\) has zero nodes. That is, no spot in the membrane (other than the boundaries) is not moving during the motion of the membrane.

###### Solution b

The (\(n_x=2\), \(n_y=1\) solution in Figure \(\PageIndex{1}\) has one node. It is a line at half the length of the x direction and extends over the entire length of the y direction.

##### Exercise \(\PageIndex{1}\)

For the (\(n_x=2\), \(n_y=2\) solution to a rectangular membrane in Figure 2.5.1 : how many nodes are there, what is the geometry and how would you characterize them?

    Answer
    
    
There are two nodes. They are lines and one is at half the length of the x direction and extends over the entire length of the y direction and one if and one is at half the length of the y direction and extends over the entire length of the x direction
    

## Vibrational Modes of a Circular Membrane

The basic principles of a vibrating rectangular membrane applies to other 2-D members including circular membranes. However, the mathematics and solutions are a bit more complicated. The solutions are best represented in polar notation (instead of rectangular like in Equation \ref{2.5.6b}) and have the following functional form

\[u(r, \theta, t)=J_{m}\left(\lambda_{m n} r\right) \cos m \theta \cos c \lambda_{m n} t \nonumber \]

where \(J_m\) are Bessel functions (these are oscillatory functions) and \(\lambda\) are constants. This system has two quantum numbers (\(m\) and \(n\)) that serve the same function as \(n_x\) and \(n_y\) do in the rectangular membranes. In the animations in Figure 2.5.2 , the nodal diameters and circles show up as white regions that do not oscillate, while the red and blue regions indicate positive and negative displacements.

Figure \(\PageIndex{2}\): Select Vibrational Modes of a Circular Membrane. (CC BY-SA-ND 4.0; Dan Russell, via Grad. Prog. Acoustics, Penn State.

Figure \(\PageIndex{2}\) (left) shows the fundamental mode shape for a vibrating circular membrane, while the other two modes are excited modes with more complex nodal character.

##### Exercise \(\PageIndex{2}\)

How many nodes are there in the three solutions for a circular membrane in Figure \(\PageIndex{2}\), what are their geometries, and how would you characterize them?

    Answer
    
    
(left) zero nodes

    
(middle) two nodes. They are circular at approximately 1/3 and 2/3 the radius (these are radial nodes = at fixed radii)

    
(right) four nodes. They are lines at 45° angle from the center (these are angular nodes = at fixed angles).
