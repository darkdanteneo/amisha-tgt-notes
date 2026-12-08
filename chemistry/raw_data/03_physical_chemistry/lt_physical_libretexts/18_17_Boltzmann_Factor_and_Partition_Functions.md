# 17: Boltzmann Factor and Partition Functions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions


## 17.1: The Boltzmann Factor is used to Approximate the Fraction of Particles in a Large System
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.01%3A_The_Boltzmann_Factor_is_used_to_Approximate_the_Fraction_of_Particles_in_a_Large_System

Statistical Mechanics provides the connection between microscopic motion of individual atoms of matter and macroscopically observable properties such as temperature, pressure, entropy, free energy, heat capacity, chemical potential, viscosity, spectra, reaction rates, etc.

### The Microscopic Laws of Motion

Consider a system of \(N\) classical particles. The particles are confined to a particular region of space by a container of volume \(V\). In classical mechanics, the state of each particle is specified by giving its position and its velocity, i.e., by telling where it is and where it is going. The position of particle \(i\) is simply a vector of three coordinates \(r_i = \begin{pmatrix} x_i, y_i, z_i \end{pmatrix}\), and its velocity \(\textbf{v}_i\) is also a vector \(\begin{pmatrix}v_{x_i}, v_{y_i}, v_{z_i} \end{pmatrix}\) of the three velocity components. Thus, if we specify, at any instant in time, these six numbers, we know everything there is to know about the state of particle \(i\).

The particles in our system have a finite kinetic energy and are therefore in constant motion, driven by the forces they exert on each other (and any external forces which may be present). At a given instant in time \(t\), the Cartesian positions of the particles are \(\textbf{r}_1(t), \ldots, \textbf{r}_N(t)\), and the velocities at \(t\) are related to the positions by differentiation:

\[\textbf{v}_i(t) = \dfrac{d \textbf{r}_i}{dt} = \dot{\textbf{r}}_i \label{2.12}   \]

In order to determine the positions and velocities as function of time, we need the classical laws of motion, particularly, Newton’s second law. Newton’s second law states that the particles move under the action of the forces the particles exert on each other and under any forces present due to external fields. Let these forces be denoted \(\textbf{F}_1, \textbf{F}_2, \ldots, \textbf{F}_N\) . Note that these forces are functions of the particle positions:

\[\textbf{F}_i = \textbf{F}_i(\textbf{r}_1, \ldots, \textbf{r}_N) \label{2.13}   \]

which is known as a force field (because it is a function of positions). Given these forces, the time evolution of the positions of the particles is then given by Newton’s second law of motion:

\[m_i \ddot{\textbf{r}}_i = \textbf{F}_i (\textbf{r}_1, \ldots, \textbf{r}_N) \nonumber \]

where \(\textbf{F}_1, \ldots, \textbf{F}_N\) are the forces on each of the \(N\) particles due to all the other particles in the system. The notation \(\ddot{\textbf{r}}_i = d^2 \textbf{r}_i/dt^2\).

\(N\) Newton’s equations of motion constitute a set of \(3N\) coupled second order differential equations. In order to solve these, it is necessary to specify a set of appropriate initial conditions on the coordinates and their first time derivatives, \(\begin{Bmatrix} \textbf{r}_1(0), \ldots, \textbf{r}_N(0), \dot{\textbf{r}}_1(0), \ldots, \dot{\textbf{r}}_N(0) \end{Bmatrix}\). Then, the solution of Newton’s equations gives the complete set of coordinates and velocities for all time \(t\).

## The Ensemble Concept (Heuristic Definition)

For a typical macroscopic system, the total number of particles is \(N \sim 10^{23}\). Since an essentially infinite amount of precision is needed in order to specify the initial conditions (due to exponentially rapid growth of errors in this specification), the amount of information required to specify a trajectory is essentially infinite. Even if we content ourselves with quadrupole precision, however, the amount of memory needed to hold just one phase space point would be about \(128\) bytes \(= \: 2^7 \sim 10^2\) bytes for each number or \(10^2 \times 6 \times 10^{23} \sim 10^{17}\) gigabytes which is also \(10^2\) yottabytes! The largest computers we have today have perhaps \(10^6\) gigabytes of memory, so we are off by \(11\) orders of magnitude just to specify \(1\) classical state.

Fortunately, we do not need all of this detail. There are enormous numbers of microscopic states that give rise to the same macroscopic observable. Let us again return to the connection between temperature and kinetic energy:

\[\dfrac{3}{2} NkT = \sum_{i=1}^N \dfrac{1}{2}m_i \textbf{v}_i^2 \label{2.14}   \]

which can be solved to give:

\[T = \dfrac{2}{3k} \left( \dfrac{1}{N} \sum_{i=1}^N \dfrac{1}{2}m_i \textbf{v}_i^2 \right) \label{2.15}   \]

Here we see that \(T\) is related to the average kinetic energy of all of the particles. We can imagine many ways of choosing the particle velocities so that we obtain the same average. One is to take a set of velocities and simply assign them in different ways to the \(N\) particles, which can be done in \(N!\) ways. Apart from this, there will be many different choices of the velocities, themselves, all of which give the same average.

Since, from the point of view of macroscopic properties, precise microscopic details are largely unimportant, we might imagine employing a construct known as the ensemble concept in which a large number of systems with different microscopic characteristics but similar macroscopic characteristics is used to “wash out” the microscopic details via an averaging procedure. This is an idea developed by individuals such as Gibbs, Maxwell, and Boltzmann.

Consider a large number of systems each described by the same set of microscopic forces and sharing a common set of macroscopic thermodynamic variables (e.g. the same total energy, number of moles, and volume). Each system is assumed to evolve under the microscopic laws of motion from a different initial condition so that the time evolution of each system will be different from all the others. Such a collection of systems is called an ensemble. The ensemble concept then states that macroscopic observables can be calculated by performing averages over the systems in the ensemble. For many properties, such as temperature and pressure, which are time-independent, the fact that the systems are evolving in time will not affect their values, and we may perform averages at a particular instant in time.

The questions that naturally arise are:

    
- How do we construct an ensemble?
    
- How do we perform averages over an ensemble?
    
- How do we determine which thermodynamic properties characterize an ensemble?
    
- How many different types of ensembles can we construct, and what distinguishes them?

These questions will be addresses in the sections ahead.

## Thermal energy

A confined monatomic gas can be seen as a box with a whole bunch of atoms in it. Each of these particles can be in one of the states given by the last formula. If all of them have large \(n\) values there is obviously a lot of kinetic energy in the system. The lowest energy is when all atoms have 1,1,1 as quantum numbers. Boltzmann realized that this should relate to temperature. When we add energy to the system (by heating it up without changing the volume of the box), the temperature goes up. At higher temperatures we would expect higher quantum numbers, and at lower \(T\), lower ones. But how exactly are the atoms distributed over the various states?

This is a good example of a problem involving a discrete probability distribution. The probability that a certain level (e.g., \(n = ( n_1,n_2,n_3)\) with energy \(E_i\)) is occupied should be a function of temperature: \(P_i(T)\). Boltzmann postulated that you could look at temperature as a form of energy. The thermal energy of a system is directly proportional to an absolute temperature.

\[E_{thermal} = k T \nonumber \]

The proportionality constant \(k\) (or \(k_B\)) is named after him: the Boltzmann constant. It plays a central role in all statistical thermodynamics. The Boltzmann factor is used to approximate the fraction of particles in a large system. The Boltzmann factor is given by:

\[ e^{-\beta E_i} \label{17.1}   \]

where:

    
- \( E_i\) is the energy in the state \(i \),
    
- \( T\) is the kelvin temperature, and
    
- \( k \) is Boltzmann constant.

As the following section demonstrates, the term \( \beta \) in Equation \(\ref{17.1}\) is expressed as:

\[ \beta=\frac{1}{k T} \nonumber \]

The rates of many physical processes are also determined by the Boltzmann factor. For a random particle, its thermal energy of a particle is a small multiple of the energy \(k T\). An increase in temperature results in more particles crossing the energy barrier characteristic of activation processes. If this is to occur, particles need to carry sufficient energy. This energy is needed for the particles to successfully cross the energy barrier and is usually called activation energy. The fraction of molecules that have sufficient energy to escape the original material surface is approximately proportional to the Boltzmann factor.

## References

    
- Hakala, R.W. (1961). A new derivation of the Boltzmann distribution law.   Journal of Chemical Education.    doi:  10.1021/ed038p33.
    
- Claudio Fazio, Onofrio R Battaglia, Ivan Guastella. (2012).Two experiments to approach the Boltzmann factor: chemical reaction and viscous flow.  European Journal of Physics ,  33, 2, 359. doi:10.1088/0143-0807/33/2/359.

## Problems

    
- How are temperature and the average energy per particle for a system related?
    
- What does the Boltzmann factor tell you? Why is it important?
    
- When is it possible for particles to get extra energy?
    
- Give three examples of activation processes.
    
- What do "separate arrangements" mean? What are the differences between these arrangements?


## 17.2: The Boltzmann Distribution represents a Thermally Equilibrated Distribution
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.02%3A_The_Boltzmann_Distribution_represents_a_Thermally_Equilibrated_Distribution

Consider a N-particle ensemble. The particles are not necessarily indistinguishable and possibly have mutual potential energy. Since this is a large system, there are many different ways to arrange its particles and yet yield the same thermodynamic state. Only one arrangement can occur at a time. The sum of the probabilities of each separate arrangement equals the total number of separate arrangements. Then the probability of a system is:

\[p_N=W_N p_i \nonumber \]

where \(p_N\) is the probability of the system, \(W_N\) is the total number of different possible arrangements of the N particles in the system, and \(p_i\) is the probability of each separate arrangement. Heisenberg's uncertainty principle states that it is impossible to simultaneously know the momentum and the position of an object with complete precision. In agreement with the uncertainty principle, the total possible number of combinations can be defined as the total number of distinguishable rearrangements of the N particles.

The most practical ensemble is the canonical ensemble with \(N\), \(V\), and \(T\) fixed. We can imagine a collection of boxes with equal volumes and number of particles with the entire collection kept in thermal equilibrium. Based on the Boltzmann factor, we know that for a system that has states with energies \(e_1,e_2,e_3\)..., the probability \(p_j\) that the system will be in the state \(j\) with energy \(E_j\) is exponentially proportional to the energy of state \(j\). The partition functions of the state places a very important role in calculating the properties of a system, for example, it can be used to calculate the probability, as well as the energy, heat capacity, and pressure.

## The Boltzmann Distribution

We are ultimately interested in the probability that a given distribution will occur. The reason for this is that we must have this information in order to obtain useful thermodynamic averages. Let's consider an ensemble of \(A\) systems. We will define \(a_j\) as the number of systems in the ensemble that are in the quantum state \(j\). For example, \(a_1\) represents the number of systems in the quantum state 1. The total number of possible microstates is:

\[W(a_1,a_2,...) = \frac{A!}{a_1!a_2!...} \nonumber \]

The overall probability that \(P_j\) that a system is in the jth quantum state is obtained by averaging \(a_j/A\) over all the allowed distributions. Thus, \(P_j\) is given by:

\[ \begin{align*} P_j &= \dfrac{\langle a_j \rangle}{A} \\[4pt] &= \dfrac{1}{A} \dfrac{ \displaystyle \sum_a W(a) a_j(a)}{\displaystyle \sum_a W(a)} \end{align*}  \nonumber \]

where the angle brackets indicate an ensemble average. Using this definition we can calculate any average property (i.e. any thermodynamic property):

\[ \langle M \rangle = \sum_j M_j P_j \label{avg}   \]

The method of the most probable distribution is based on the idea that the average over \(P_j\) is identical to the most probable distribution. Physically, this results from the fact that we have so many particles in a typical system that the fluctuations from the mean are extremely (immeasurably) small. The equivalence of the average probability of an occupation number and the most probable distribution is expressed as follows:

\[ P_j = \dfrac{\langle a_j \rangle}{A} = \dfrac{a_j}{A} \nonumber \]

The probability function is subject to the following constraints:

    
- Constraint 1: Conservation of energy requires: \[ E_{total} = \sum_j a_j e_j \label{con1}   \] where \(e_j\) is the energy of the jth quantum state.
    
- Constraint 2: Conservation of mass requires: \[ A = \sum_j a_j \label{con2}   \] which says only that the total number of all of the systems in the ensemble is \(A\).

As we will learn in later chapters, the system will tend towards the distribution of \(a_j\) that maximizes the total number of microstates. This can be expressed as:

\[\sum_j \left(\dfrac{\partial \ln W }{\partial a_j}\right) = 0 \nonumber \]

Our constraints becomes:

\[ \sum_j e_j da_j =0 \nonumber \]

\[ \sum_j da_j =0 \nonumber \]

The method of Lagrange multipliers (named after Joseph Louis Lagrange is a strategy for finding the local maxima and minima of a function subject to equality constraints. Using the method of LaGrange undetermined multipliers we have:

\[ \sum_j \left[ \left(\dfrac{\partial \ln W }{\partial a_j}\right)da_j + \alpha da_j - \beta e_j da_j \right] = 0 \nonumber \] 

We can use Stirling's approximation:

\[\ln x! \approx x\ln x – x \nonumber \]

to evaluate:

\[ \left(\dfrac{\partial \ln W }{\partial a_j}\right) \nonumber \]

to get:

\[ \left(\dfrac{\partial A! }{\partial a_j}\right) - \sum_i \left(\dfrac{\partial \ln a_i }{\partial a_j}\right) = 0 \nonumber \]

as outlined below.

## Application of Stirling's Approximation

First step is to note that:

\[\ln W = \ln A! - \sum_j \ln a_j! a \approx A \ln A – A - \sum_j a_j \ln a_j - \sum_j a_j \nonumber \]

Since (from Equation \(\ref{con2}\)):

\[A = \sum_j a_j \nonumber \]

these two cancel to give:

\[\ln W = A \ln A - \sum_j a_j \ln a_j \nonumber \]

The derivative is:

\[ \left(\dfrac{\partial \ln W}{\partial a_j} \right) = \dfrac{\partial A \ln A}{\partial a_j} - \sum_i \dfrac{\partial a_i \ln a_i}{\partial a_j} \nonumber \]

Therefore we have:

\[\left(\dfrac{\partial A \ln A}{\partial a_j} \right) = \dfrac{\partial A }{\partial a_j} \ln A - \dfrac{\partial A }{\partial a_j} = \ln A -1 \nonumber \]

\[\left(\dfrac{\partial a_i \ln a_i}{\partial a_j} \right) = \dfrac{\partial a_i }{\partial a_j} \ln a_i - \dfrac{\partial a_i }{\partial a_j} = \ln a_j +1 \nonumber \]

These latter derivatives result from the fact that:

\[\left( \dfrac{\partial a_i}{\partial a_i} \right) = 1 \nonumber \]

\[\left( \dfrac{\partial a_j}{\partial a_i}\right)=0 \nonumber \]

The simple expression that results from these manipulations is:

\[ - \ln \left( \dfrac{a_j}{A} \right) + \alpha - \beta e_j =0 \nonumber \] 

The most probable distribution is:

\[ \dfrac{a_j}{A} = e^a \sum_j e^{-\beta e_j} \label{Eq3}   \]

Now we need to find the undetermined multipliers \(\alpha\) and \(\beta\).

The left hand side of Equation \(\ref{Eq3}\) is 1. Thus, we have:

\[ P_j= \dfrac{a_j}{A} = \dfrac{ e^{-\beta e_j}} {\sum_j e^{-\beta e_j}} \nonumber \]

This determines \(a\) and defines the Boltzmann distribution. We will show that \(\beta\) from the optimization procedure of method of Lagrange multipliers is:

\[\beta=\dfrac{1}{kT} \nonumber \]

This identification will show the importance of temperature in the Boltzmann distribution. The distribution represents a thermally equilibrated most probable distribution over all energy levels (Figure 17.2.1
).

Figure 17.2.1
: At lower temperatures, the lower energy states are more greatly populated. At higher temperatures, there are more higher energy states populated, but each is populated less. \(k_BT ~ 2.5\; kJ \;mol^{-1}\) at 300 K. (CC SA-BY 3.0; Mysterioso via Wikiversity).

 

The Boltzmann distribution represents a thermally equilibrated most probable distribution over all energy levels. There is always a higher population in a state of lower energy than in one of higher energy.

Once we know the probability distribution for energy, we can calculate thermodynamic properties like the energy, entropy, free energies and heat capacities, which are all average quantities (Equation \(\ref{avg}\)). To calculate \(P_j\), we need the energy levels of a system (i.e., \(\{e_i\}\)). The energy ("levels") of a system can be built up from the quantum energy levels

It must always be remembered that no matter how large the energy spacing is, there is always a non-zero probability of the upper level being populated. The only exception is a system that is at absolute zero. This situation is however hypothetical as absolute zero can be approached but not reached.

## Partition Function

The sum over all factors \( e^{-\beta e_j} \) is given a name. It is called the molecular partition function, \(q\):

\[ q = \sum_j e^{-\beta e_j} \nonumber \]

The molecular partition function \(q\) gives an indication of the average number of states that are thermally accessible to a molecule at the temperature of the system. The partition function is a sum over states (of course with the Boltzmann factor \(\beta\) multiplying the energy in the exponent) and is a number. Larger the value of \(q\), larger the number of states which are available for the molecular system to occupy (Figure 17.2.2
).

Figure 17.2.2
: At lower temperatures, the lower energy states are more greatly populated. At higher temperatures, there are more higher energy states populated, but each is populated less. (CC SA-BY 3.0; Mysterioso via Wikiversity).

We distinguish here between the partition function of the ensemble, \(Q\) and that of an individual molecule, \(q\). Since \(Q\) represents a sum over all states accessible to the system it can written as:

\[ Q(N,V,T) = \sum_{i,j,k ...} e^{-\beta ( e_i + e_j +e_k ...)} \nonumber \]

where the indices \(i,\,j,\,k\) represent energy levels of different particles.

Regardless of the type of particle the molecular partition function, \(q\) represents the energy levels of one individual molecule. We can rewrite the above sum as:

\[Q = q_iq_jq_k… \nonumber \]

or:

\[Q = q^N \nonumber \]

for \(N\) particles. Note that \(q_i\) means a sum over states or energy levels accessible to molecule \(i\) and \(q_j\) means the same for molecule \(j\). The molecular partition function, \(q\) counts the energy levels accessible to molecule \(i\) only. \(Q\) counts not only the states of all of the molecules, but all of the possible combinations of occupations of those states. However, if the particles are not distinguishable then we will have counted \(N!\) states too many. The factor of \(N!\) is exactly how many times we can swap the indices in \(Q(N,V,T)\) and get the same value (again provided that the particles are not distinguishable). See this video for more information.

## References

    
- Hakala, R.W. (1967). Simple justification of the form of Boltzmann's distribution law.   Journal of Chemical Education.    44(11), 657.   doi:  10.1021/ed044p657
    
- Grigorenko, I, Garcia, M.E. (2002). Calculation of the partition function using quantum genetic algorithms. Physica A: Satistical Mechanics and its Applications. 313. 463-470.   Retrieved from    http://www.sciencedirect.com/science...78437102009883

## Problems

    
- Complete the justification of Boltzmann's distribution law by computing the proportionality constant \(a\).
    
- A system contains two energy levels \(E_1, E_2\). Using Boltzmann statistics, express the average energy of the system in terms of \(E_1, E_2\).
    
- Consider a system contains N energy levels. Redo problem #2.
    
- Use the property of exponential function, derive equation (17.9).
    
- What are the uses of partition functions?


## 17.3: The Average Ensemble Energy is Equal to the Observed Energy of a System
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.03%3A_The_Average_Ensemble_Energy_is_Equal_to_the_Observed_Energy_of_a_System

We will be restricting ourselves to the canonical ensemble (constant temperature and constant pressure). Consider a collection of \(N\) molecules. The probability of finding a molecule with energy \(E_i\) is equal to the fraction of the molecules with energy \(E_i\). That is, in a collection of \(N\) molecules, the probability of the molecules having energy \(E_i\):

\[P_i = \dfrac{n_i}{N} \nonumber \]

This is the directly obtained from the Boltzmann distribution, where the fraction of molecules \(n_i /N\) having energy \(E_i\) is:

\[P_i = \dfrac{n_i}{N} = \dfrac{e^{-E_i/kT}}{Q} \label{BD1}   \]

The average energy is obtained by multiplying \(E_i\) with its probability and summing over all \(i\):

\[ \langle E \rangle = \sum_i E_i P_i \label{Mean1}   \]

Equation \(\ref{Mean1}\) is the standard average over a distribution commonly found in quantum mechanics as expectation values. The quantum mechanical version of this Equation is

\[ \langle \psi | \hat{H} | \psi \rangle \nonumber \]

where \(\Psi^2\) is the distribution function that the Hamiltonian operator (e.g., energy) is averaged over; this equation is also the starting point in the Variational method approximation.

Equation \(\ref{Mean1}\) can be solved by plugging in the Boltzmann distribution (Equation \(\ref{BD1}\)):

\[ \langle E \rangle = \sum_i{ \dfrac{E_ie^{-E_i/ kT}}{Q}} \label{Eq1}   \]

Where \(Q\) is the partition function:

\[ Q = \sum_i{e^{-\dfrac{E_i}{kT}}} \nonumber \]

We can take the derivative of \(\ln{Q}\) with respect to temperature, \(T\):

\[ \left(\dfrac{\partial \ln{Q}}{\partial T}\right) = \dfrac{1}{kT^2}\sum_i{\dfrac{E_i e^{-E_i/kT}}{Q}} \label{Eq2}   \]

Comparing Equation \(\ref{Eq1}\) with \(\ref{Eq2}\), we obtain:

\[ \langle E \rangle = kT^2 \left(\dfrac{\partial \ln{Q}}{\partial T}\right) \nonumber \]

It is common to write these equations in terms of \(\beta\), where:

\[ \beta = \dfrac{1}{kT} \nonumber \]

The partition function becomes:

\[ Q = \sum_i{e^{-\beta E_i}} \nonumber \]

We can take the derivative of \(\ln{Q}\) with respect to \(\beta\):

\[ \left(\dfrac{\partial \ln{Q}}{\partial\beta}\right) = -\sum_i{\dfrac{E_i e^{-\beta E_i}}{Q}} \nonumber \]

And obtain:

\[ \langle E \rangle = -\left(\dfrac{\partial \ln{Q}}{\partial\beta}\right) \nonumber \]

Replacing \(1/kT\) with \(\beta\) often simplifies the math and is easier to use.

It is not uncommon to find the notation changes: \(Z\) instead of \(Q\) and \(\bar{E}\) instead of \( \langle E \rangle \).


## 17.4: Heat Capacity at Constant Volume is the Change in Internal Energy with Temperature
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.04%3A_Heat_Capacity_at_Constant_Volume_is_the_Change_in_Internal_Energy_with_Temperature

The heat capacity at constant volume (\(C_V\)) is defined to be the change in internal energy with respect to temperature:

\[C_V = \left( \dfrac{\partial U}{\partial T} \right)_{N, V} \label{Eq3.26}   \]

Since:

\[E = -\dfrac{\partial \ln{Q(N, V, \beta)}}{\partial \beta} \label{Eq3.27}   \]

We see that:

\[\begin{align} C_V &= \dfrac{\partial U}{\partial T} \nonumber \\[4pt] &= \dfrac{\partial U}{\partial \beta} \dfrac{\partial \beta}{\partial T}  \nonumber \\[4pt] &= \dfrac{1}{kT^2} \dfrac{\partial^2}{\partial \beta^2} \: \ln Q(N, V, \beta) \nonumber\\[4pt] &= k \beta^2 \dfrac{\partial^2}{\partial \beta^2} \: \ln Q(N, V, \beta) \label{Eq3.28} \end{align}   \]

where \(k\) is the Boltzmann constant. Energy can be stored in materials/gases via populating the specific degrees of freedom that exist in the sample. Understanding how this occurs requires the usage of Quantum Mechanics.

## Dulong-Petit Law on the Heat Capacities of Solids

Pierre Louis Dulong and Alexis Thèrèse Petit conducted experiments in 1819 on three dimensional solid crystals to determine the heat capacities of a variety of these solids (Heat capacity is the solids ability to absorb and retain heat). Dulong and Petit discovered that all investigated solids had a heat capacity of approximately 2.49 x 104 J kilomole-1 K-1 at around 298 K or room temperature. The result from their experiment was explained by considering every atom inside the solid as an oscillator with six degrees of freedom (an oscillator can be thought of as a spring connecting all the atoms in the solid lattice). These springs extend into three dimensional space. The more energy that is added to the solid the more these springs vibrate. Each atom has an energy of \(\frac{1}{2}kT\), where \(k\) is the Boltzmann constant and \(T\) is the absolute temperature. Thus,

\[ C_V=\dfrac{6R}{2}=3R \label{1}\tag{Dulong-Petit Law}   \]

The number 6 in this equation is the number of degrees of freedom for the molecule. Petit and Dulong suggested that these results supported their foundation for the heat capacity of solids. The explanation for Petit and Dulong's experiment was not sufficient when it was discovered that heat capacity decreased as temperature approached absolute zero. The degrees of freedom do not slow down or cease to move when the solid reaches a sufficiently cold temperature. An additional model was proposed to explain this deviance. Two main theories were developed to explain this puzzling deviance in the heat capacity experiments. The first was constructed by Einstein and the second was authored by Debye.

Figure 17.4.1
: In a simple model of a solid element, each atom is attached to others by six springs, two for each possible motion: x, y, and z. Each of the three motions corresponds to two degrees of freedom, one for kinetic energy and one for potential energy. (CC BY-SA 4.0; OpenStax).

## Einstein's Theory on the Heat Capacities of Solids

Einstein assumed three things when he investigated the heat capacity of solids. First, he assumed that each solid was composed of a lattice structure consisting of \(N\) atoms. Each atom was treated as moving independently in three dimensions within the lattice (3 degrees of freedom). This meant that the entire lattice's vibrational motion could be described by a total of \(3N\) motions, or degrees of freedom. Secondly, he assumed that the atoms inside the solid lattice did not interact with each other and thirdly, all of the atoms inside the solid vibrated at the same frequency. The third point highlights the main difference in Einstein's and Debye's two models.

Einstein's first point is accurate because the experimental data supported his hypothesis, however his second point is not because if atoms inside a solid could not interact, sound could not propagate through it. For example, a tuning fork's atoms, when struck, interact with one another to create sound which travels through air to the listener's ear. Atoms also interact in a solid when they are heated. Take for example a frying pan. If the pan is heated on one side, the heat transfers throughout the metal effectively warming the entire pan. Molecules that make up the frying pan interact to transfer heat. Much in the same way the oscillators in a solid interact when energy is added to the system. The extent of these interactions lead to the physically observed heat capacity.

The heat capacity of a solid at a constant volume is

\[ \begin{align*} C_V &= \left(\dfrac{\partial{U}}{\partial{T}}\right)_V \\[4pt] &=3Nk\left(\dfrac{\theta_E}{T}\right)^2 \label{2} \\[4pt] &= \dfrac{\exp \left(\dfrac{\theta_E}{T} \right)}{\left(\exp \dfrac{\theta_E}{T} -1\right)^2} \end{align*}   \]

where

    
- \(\theta_E=\dfrac{hv}{k}\) is the  Einstein temperature ,
    
- \(h\) is Planck's constant,
    
- \(k\) is Boltzmann's constant, and
    
- \(\nu\) is the oscillator frequency of the atoms inside the solid.

The Einstein temperature's accessibility of the vibrational energy inside of a solid molecule determines the heat capacity of that solid. The greater the accessibility the greater the heat capacity. If the vibrational energy is easily accessible the collisions in the molecule have a greater probability of exciting the atom into an upper vibrational level. This is displayed below.

Figure 17.4.2
: This Figure illustrates the effect of the Einstein temperature on the likelihood of an oscillator absorbing energy from a collision and transferring that energy into stored heat or heat capacity. As the Einstein temperature increases, the greater the probability of an oscillator being excited to the next vibrational state. (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

So the Einstein temperature specifically indicates the probability that a molecule has in its degrees of freedom to store energy in its atomic oscillators (or bonds). Comparing the Einstein temperature to the traditional classical values of Heat capacity will illustrate the differences the specific strengths (high temperature) and weaknesses (low temperature) of the Einstein model.

Figure 17.4.3
:This graph shows the accuracy of the of the Einstein temperature at low temperatures. The classical model is effective at temperatures above 10 Einstein Temperatures. (Cc BY-NC; Ümit Kaya via LibreTexts)

Thus, in the high temperature limit (\(\dfrac{\theta_E}{T}\ll 1\)) (i.e., the temperature is very large compared to the Einstein temperature) then

\[ C_V \approx 3Nk=3nR. \label{4}   \]

Einstein's model reveals the accuracy of the Petit and Dulong model and models high temperatures accurately. However, just as Petit and Dulong's model decreased in accuracy as the temperature decreased, so followed Einstein's.

When examining the extremely low temperature limit: \(\dfrac{\theta_E}{T}\gg1\), it can be seen:

\[ C_V=3Nk\left(\dfrac{\theta_E}{T}\right)^2e^\dfrac{-\theta_E}{T} \label{5}   \]

As temperature (\(T\)) goes to zero, the exponential portion of the above equation goes to zero and therefore \(C_V\) also approaches zero. This supports the experimental values as temperature approaches zero the heat capacity of the solid likewise decreases to zero.

Einstein's theory also explains solids that exhibit a low heat capacity even at relatively high temperatures. An example of such a solid is diamond. The heat capacity of diamond approaches \(3Nk\) as temperature greatly increases. Einstein's model supports this through the definition of an Einstein temperature. As the Einstein temperature increases, \(\nu\) must increase likewise. This is the equivalent of each atom possessing more energy and therefore vibrating more rapidly within the solid itself. The oscillator frequency, \(\nu\), can be written as:

\[ \nu=\dfrac{1}{2\pi}\sqrt{\dfrac{\kappa}{\mu}} \label{6}   \]

where \(\kappa\) is the force constant and \(\mu\) is the reduced mass. This formula better predicts solids with high force constants or low reduced masses. This corrects deviations from the Petit and Dulong model.

Figure 17.4.4
. This graph indicates the heat capacity of several solid metals as a function of the Einstein temperature: \(\theta_E=\dfrac{hv}{k_B}\).

Essentially the Einstein temperature allows for the heat capacity equation and the vibrational frequencies in the solid to change as the temperature changes. This effectively adjusts for the deviations seen in the Petit/Dulong model. As the temperature increases or decreases, the Einstein temperature increases or decreases likewise to mirror the actual physical activity within the solid.

Figure 17.4.5
. This plot shows the heat capacity of lead compared to the expected values calculated from Einstein's model.

Einstein's model predicts relatively low temperatures well. However, when decreasing from approximately 15 K, Einstein's model deviates from experimental values. Also, this can be observed, although not as dramatically, for temperatures from 25 K to 30 K. Clearly a term or correction is still missing from Einstein's model to increase its accuracy.


## 17.5: Pressure can be Expressed in Terms of the Canonical Partition Function
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.05%3A_Pressure_can_be_Expressed_in_Terms_of_the_Canonical_Partition_Function

Pressure can also be derived from the canonical partition function. The average pressure is the sum of the probability times the pressure:

\[ \langle P \rangle = \sum_i{P_i(N,V,T)P_i(N,V)} \nonumber \]

The pressure of a macroscopic system is:

\[ P(N,V) = -\left(\dfrac{\partial E_i}{\partial V}\right)_N \nonumber \]

So we can write the average pressure as:

\[\begin{split} \langle P \rangle &= \sum_i{P_i(N,V,\beta)\left(-\dfrac{\partial E_i}{\partial V}\right)_N} \\ &= \sum_i{\left(-\dfrac{\partial E_i}{\partial V}\right)_N\dfrac{e^{-E_i(N,V)/kT}}{Q(N,V,T)}} \end{split} \nonumber \]

In a few steps we can show that the temperature can be expressed in terms of the partition function:

\[ Q(N,V,T) = \sum_i{e^{-E_i(N,V)/kT}} \nonumber \]

Writing in terms of \(\beta\) instead of temperature:

\[ Q(N,V,\beta) = \sum_i{e^{-\beta E_i(N,V)}} \nonumber \]

The derivative of the partition function with respect to volume is:

\[ \left(\dfrac{\partial Q}{\partial V}\right)_{N,\beta} = -\beta \sum_i{\left(\dfrac{\partial E_i}{\partial V}\right)_{N}e^{-\beta E_i(N,V)}} \nonumber \]

The average pressure can then be written as:

\[ \langle P \rangle = \dfrac{kT}{Q(N,V,\beta}\left(\dfrac{\partial Q}{\partial V}\right)_{N,\beta} \nonumber \]

Which shows that the pressure can be expressed solely terms of the partition function:

\[ \langle P \rangle = kT\left(\dfrac{\partial \ln{Q}}{\partial V}\right)_{N,\beta} \nonumber \]

We can use this result to derive the ideal gas law. For \(N\) particles of an ideal gas:

\[ Q(N,V,\beta) = \dfrac{[q(V,\beta)]^N}{N!} \nonumber \]

where:

\[ q(V,\beta) = \left(\dfrac{2\pi m}{h^2\beta}\right)^{3/2}V \nonumber \]

is the translational partition function. The utility of expressing the pressure as a logarithm is clear from the fact that we can write:

\[\begin{split} \ln{Q} &= N\ln{q}-\ln{N!} \\ &= -\dfrac{3N}{2}\ln{\left(\dfrac{2\pi m}{h^2\beta}\right)}+N\ln{V}-\ln{N!} \end{split} \nonumber \]

We have used the property of logarithms that \(\ln{(AB)} = \ln{(A)} + \ln{(B)}\) and \(\ln{(X^Y)} = Y\ln{(X)}\). Only one term in the ln \(Q\) depends on \(V\). Taking the derivative of \(N\ln{V}\) with respect to \(V\) gives:

\[ \left(\dfrac{\partial \ln{Q}}{\partial V}\right)_{N,\beta} = \dfrac{N}{V} \nonumber \]

Substituting this into the above equation for the pressure gives:

\[ P = \dfrac{NkT}{V} \nonumber \]

which is the ideal gas law. Recall that \(Nk = nR\) where \(N\) is the number of molecules and \(n\) is the number of moles. \(R\) is the universal gas constant (8.314 J/mol-K) which is nothing more than \(k\) multiplied by Avagadro’s number. \(N_Ak = R\) converts the constant from a "per molecule" to a "per mole" basis.

## Gas Compressed by a Piston

Figure 17.5.1
: Illustration of a thought experiment in which a system is compressed via a piston pushed into the system along the positive \(z\) axis.

Let us consider a simple thought experiment, which is illustrated in the figure above: A system of \(N\) particles is compressed by a piston pushing in the positive \(z\) direction. Since this is a classical thought experiment, we think in terms of forces. The piston exerts a constant force of magnitude \(F\) on the system. The direction of the force is purely in the positive \(z\) direction, so that we can write the force vector \(\bf{F}\) as \(\bf{F} = \begin{pmatrix} 0, 0, F \end{pmatrix}\). At equilibrium (the piston is not moving), the system exerts an equal and opposite force on the piston of the form \(\begin{pmatrix} 0, 0, -F \end{pmatrix}\). If the energy of the system is \(E\), then the force exerted by the system on the piston will be given by the negative change in \(E\) with respect to \(z\):

\[-F = -\dfrac{dE}{dz} \label{Eq3.29}   \]

or:

\[F = \dfrac{dE}{dz} \label{Eq3.30}   \]

The force exerted by the system on the piston is manifest as an observable pressure \(P\) equal to the force \(F\) divided by the area \(A\) of the piston, \(P=F/A\). Given this, the observed pressure is just:

\[P = \dfrac{dE}{Adz} \label{Eq3.31}   \]

Since the volume decreases when the system is compressed, we see that \(Adz = -dV\). Hence, we can write the pressure as \(P = -dE/dV\).

Of course, the relation \(P = -dE/dV\) is a thermodynamic one, but we need a function of \(x\) that we can average over the ensemble. The most natural choice is:

\[p(x) = -\dfrac{d \mathcal{E} (x)}{dV} \label{Eq3.32}   \]

so that \(P = \langle p(x) \rangle\). Setting up the average, we obtain:

\[\begin{align} P &= -\dfrac{C_N}{Q(N, V, T)} \int \dfrac{\partial \mathcal{E}}{\partial V} e^{-\beta \mathcal{E} (x)} \\ &= \dfrac{C_N}{Q(N, V, T)} \dfrac{1}{\beta} \int \dfrac{\partial}{\partial V} e^{-\beta \mathcal{E} (x)} \\ &= \dfrac{kT}{Q(N, V, T} \dfrac{\partial}{\partial V} C_N \int e^{-\beta \mathcal{E} (x)} \\ &= kT \left( \dfrac{\partial \: \text{ln} \: Q(N, V, T)}{\partial V} \right) \end{align} \label{Eq3.33}   \]

## Ideal Gas in the Canonical Ensemble

Recall that the mechanical energy for an ideal gas is:

\[\mathcal{E} (x) = \sum_{i=1}^N \dfrac{\textbf{p}_i^2}{2m} \label{Eq3.36}   \]

where all particles are identical and have mass \(m\). Thus, the expression for the canonical partition function \(Q(N, V, T)\) is:

\[Q(N, V, T) = \dfrac{1}{N!h^{3N}} \int dx \: e^{-\beta \sum_{i=1}^N \textbf{p}_i^2/2m} \nonumber \]

Note that this can be expressed as:

\[Q(N, V, T) = \dfrac{1}{N!h^{3N}}V^N \left[ \int dp \: e^{-\beta p^2/2m} \right]^{3N} \nonumber \]

Evaluating the Gaussian integral gives us the final result immediately:

\[Q(N, V, T) = \dfrac{1}{N!} \left[ \dfrac{V}{h^3} \left( \dfrac{2 \pi m}{\beta} \right)^{3/2} \right]^N \nonumber \]

The expressions for the energy:

\[E = -\dfrac{\partial}{\partial \beta} \: \text{ln} \: Q(N, V, T) \nonumber \]

which gives:

\[E = \dfrac{3}{2}NkT = \dfrac{3}{2}nRT \label{Eq3.37}   \]

and pressure:

\[P = kT \left( \dfrac{\partial \: \text{ln} \: Q(N, V, T)}{\partial V} \right) \nonumber \]

giving:

\[P = \dfrac{NkT}{V} = \dfrac{nRT}{V} \label{Eq3.38}   \]

which is the ideal gas law.


## 17.6: The Partition Function of Distinguishable, Independent Molecules is the Product of the Molecular Partition Functions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.06%3A_The_Partition_Function_of_Distinguishable_Independent_Molecules_is_the_Product_of_the_Molecular_Partition_Functions

A system, such as a container of gas, can consist of a large number of subsystems. How is the partition function of the system built up from those of the subsystems? This depends on whether the subsystems are distinguishable or indistinguishable. Let's start with energy. Energy is additive so that:

\[E_\text{tot}(N,V) = \epsilon_1(V) + \epsilon_2(V) + \epsilon_3(V) + \cdots \nonumber \]

Each of the molecules can have their energy distributed over their respective energy states (e.g., vibrations, rotations, etc.). This means that each \(\epsilon_i\) is already a summation over the states of the molecule. Let us assume that we can somehow distinguish all the molecules as: \(a\), \(b\), \(c\), \(d\)… and denote the energy state they are in by \(i\), \(j\), \(k\):

\[E_l(N,V) = \epsilon_i^a (V) + \epsilon_j^b (V) + \epsilon_k^c (V) + \cdots \nonumber \]

A good example would be the molecules in a molecular crystal. They only move around a fixed site and so we can distinguish by how far molecule '\(a\)' is from a given corner of the crystal. The systems partition function becomes:

\[Q(N,V,\beta) = \sum_i e^{-\beta E_l} = \sum_{i,j,k,…} e^{-\beta (\epsilon_i^a + \epsilon_j^b + \epsilon_k^c)} \nonumber \]

So far, we have done little effort to distinguish between the partition function of a molecular system \(q\) and the whole ensemble \(Q\) (e.g. the gas). If the entities that we called systems are distinguishable and independent, the whole ensemble partition function is the product of the molecular system partition functions. We get:

\[Q(N,V,\beta) = \prod_i{q_i} \nonumber \]

for \(N\) distinguishable systems. We can split up the summation into a product of molecular partition functions:

\[Q(N,V,β) = \prod_i^N q_i(V,\beta)= q_a(V,\beta) q_b(V,\beta) q_c(V,\beta) \cdots \nonumber \]

This results in each molecular system partition function being summed over independently:

\[ Q(N,V,\beta) = \sum_{i} e^{-\beta \epsilon_i^a} \sum_{j} e^{-\beta \epsilon_i^b} \sum_{k} e^{-\beta \epsilon_i^c} \cdots \nonumber \]

If the energy states of all the particles are the same, then the equation simplifies to:

\[ Q(N,V,\beta) = [q(V,\beta)]^N \nonumber \]

We can do this if, for example, the particles are embedded in a crystal where we can distinguish them by their location. We will see in the next chapter that for indistinguishable particles, such as those in a gas, we get a different result.


## 17.7: Partition Functions of Indistinguishable Molecules Must Avoid Over Counting States
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.07%3A_Partition_Functions_of_Indistinguishable_Molecules_Must_Avoid_Over_Counting_States

In the previous section, the definition of the the partition function involves a sum of state formulism:

\[Q = \sum_i e^{-\beta E_i} . \label{1}   \]

However, under most conditions, full knowledge of each member of an ensemble is missing and hence we have to operate with a more reduced knowledge. This is demonstrated via a simple model of two particles in a two-energy level system in Figure \(\PageIndex{1}\). Each particle (red or blue) can occupy either the \(E_1=0\) energy level or the \(E_2=\epsilon\) energy level resulting in four possible states that describe the system. The corresponding partition function for this system is then (via Equation \ref{1}):

\[Q_{\text{distinguishable}}=e^0+ e^{-\beta\epsilon} +  e^{-\beta\epsilon} + e^{-2 \beta\epsilon}=q^2 \label{Q1}   \]

and is just the molecular partition function (\(q\)) squared.

Figure \(\PageIndex{1}\): Four different states can exist for a two-level system with two distinguishable particles (red and blue balls). (CC BY 4.0; Delmar Larsen via LibreTexts)

However, if the two particles are indistinguishable (e.g., both the same color as in Figure \(\PageIndex{2}\)) then while four different combinations can be generated like in Figure \(\PageIndex{1}\), there is no discernible way to separate the two middle states. Hence, there are effectively only three states observable for this system.

Figure \(\PageIndex{2}\): Three different states can exist for a two-level system with two indistinguishable particles (black balls). The two middle states are indescernable and represent a single state with one particle exited and the other in the ground state. (CC BY 4.0; Delmar Larsen via LibreTexts)

The corresponding partition function for this system (again using Equation \ref{1}) can be constructed:

\[ Q(N,V,\beta) =e^0+ e^{-\beta\epsilon} + e^{-2 \beta\epsilon} \neq q^2 \label{Q2}   \]

and this is not equal to the square of the molecular partition function. If Equation \ref{Q1} were used to describe the indistinguishable particle case, then it would overestimate the number of observable states. From combinatorics, using \(q^N\) for a large \(N\)-particle system of indistinguishable particles will overestimate the number of states by a factor of \(N!\). Therefore Equation \ref{1} requires a slight modification to account for this over counting.

\[ Q(N,V,\beta) = \dfrac{\sum_i{e^{-\beta E_i}}}{N!} \label{2}   \]

If we have \(N\) molecules, we can perform \(N!\) permutations that should not affect the outcome. To avoid over counting (making sure we do not count each state more than once), the partition function becomes:

\[Q(N,V,\beta) = \dfrac{q(V,\beta)^N}{N!} \nonumber \]

##### Note

As you may have noticed, using Equation \ref{2} to estimate of \(Q\) for the two-indistinguishable particle discussed case above with \(N=2\) is incorrect (i.e., Equation \ref{2} is not equal to Equation \ref{Q2}). That is because the \(N!\) factor is only applicable for large \(N\).


## 17.8: Partition Functions can be Decomposed into Partition Functions of Each Degree of Freedom
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.08%3A_Partition_Functions_can_be_Decomposed_into_Partition_Functions_of_Each_Degree_of_Freedom

From the previous sections, the partition function for a system of \(N\) indistinguishable and independent molecules is:

\[ Q(N,V,\beta) = \dfrac{\sum_i{e^{-\beta E_i}}}{N!} \label{ID1}   \]

And the average energy of the system is:

\[ \langle E \rangle = kT^2 \left(\dfrac{\partial \ln{Q}}{\partial T}\right) \label{ID2}   \]

We can combine these two equations to obtain:

\[ \begin{split} \langle E \rangle &= kT^2 \left(\dfrac{\partial \ln{Q}}{\partial T}\right)_{N,V} \\ &= NkT^2 \left(\dfrac{\partial \ln{q}}{\partial T}\right)_V \\ &= N\sum_i{\epsilon_i \dfrac{e^{-\epsilon_i/kT}}{q(V,T)}} \end{split} \label{ID3}   \]

The average energy is equal to:

\[ \langle E \rangle = N \langle \epsilon \rangle \label{aveE}   \]

where \(\langle \epsilon \rangle\) is the average energy of a single particle. If we compare Equation \(\ref{ID2}\) with Equation \(\ref{ID2}\), we can see:

\[ \langle \epsilon \rangle = \sum_i{\epsilon_i \dfrac{e^{-\epsilon_i/kT}}{q(V,T)}} \nonumber \]

The probability that a particle is in state \(i\), \(\pi_i\), is given by:

\[ \langle \epsilon \rangle = \dfrac{e^{-\epsilon_i/kT}}{q(V,T)} = \dfrac{e^{-\epsilon_i/kT}}{\sum_i{e^{-\epsilon_i/kT}}} \nonumber \]

The energy of a particle is a sum of the energy of each degree of freedom for that particle. In the case of a molecule, the energy is:

\[ \epsilon = \epsilon_\text{trans} + \epsilon_\text{rot} + \epsilon_\text{vib} + \epsilon_\text{elec} \nonumber \]

The molecular partition function is the product of the degree of freedom partition functions:

\[ q(V,T) = q_\text{trans} q_\text{rot} q_\text{vib} q_\text{elec} \nonumber \]

The partition function for each degree of freedom follows the same is related to the Boltzmann distribution. For example, the vibrational partition function is:

\[ q_\text{vib} = \sum_i{e^{-\epsilon_i/kT}} \nonumber \]

The average energy of each degree of freedom follows the same pattern as before. For example, the average vibrational energy is:

\[ \langle \epsilon_\text{vib} \rangle = kT^2\dfrac{\partial \ln{q_\text{vib}}}{\partial t} = -\dfrac{\partial \ln{q_\text{vib}}}{\partial \beta} \nonumber \]


## 17.S: Boltzmann Factor and Partition Functions (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/17%3A_Boltzmann_Factor_and_Partition_Functions/17.S%3A_Boltzmann_Factor_and_Partition_Functions_(Summary)

This chapter covers statistical thermodynamics: the link between the microscopic properties and bulk properties of matter. At its heart, the foundational principle of statistical thermodynamics is that any observable thermodynamic or mechanical property of a system is the time average of its instantaneous value at equilibrium. By considering all the possible configurations of a system that are consistent with the overall state of the system, we can find that the most likely configuration is consistent with a Boltzmann distribution, and that the quantity that serves as a “thermodynamic wavefunction” for that distribution is the partition function. If the partition function for a system is known, then all mechanical and thermodynamic properties can be calculated, and it is possible to determine how the particles that make up the system are statistically distributed among the system’s quantum states.

We will begin by deriving the Boltzmann distribution from considering quantum states with equal a priori probabilities. After deriving the Boltzmann distribution, we will derive partition functions for general systems, and for systems consisting of independent particles. We will see that the overall partition function of a system can be expressed in terms of a product of molecular partition functions, and that the molecular partition function can in turn be expressed as a product of partition functions for each degree of freedom of the molecule. As we go along, we will show how to derive several mechanical and thermodynamic quantities from the partition functions of these systems. We will make connections between statistical thermodynamics and the relative intensities of spectroscopic transitions to show how spectroscopy can be used to measure temperatures and abundances of molecules in a thermal environment.

##### Learning Objectives

By the end of this chapter, you should know the following:

    
- The principle of equal  a priori  probabilities
    
- The configuration of a system of  \(N\)  particles in  \(k\)  states
    
- How the Boltzmann distribution relates to the weights of configurations
    
- The physical interpretation of the molecular partition function
    
- The difference between the molecular partition function  \(q\)  and the system partition function  \(Q\)
    
- When it is possible to calculate  \(Q\)  from  \(q\)
    
- How Bose-Einstein and Fermi-Dirac statistics impact the relationship between  \(Q\)  and  \(q\)
    
- How the molecular partition function can be used to describe the various degrees of freedom of a molecule

Skill goals (what you should be able to do/calculate):

    
- Calculate the weight of a configuration.
    
- Given a set of states and their energies (or levels, degeneracies, and energies), calculate the molecular partition function
    
- Use the Boltzmann distribution to calculate the probability that a system or molecule will be found with a given energy at a given temperature
    
- Use simple models for the energies of an ideal diatomic gas to calculate state populations
    
- Use partition functions to calculate total energy, heat capacity, pressure, and entropy
    
- Use the relative intensities of a molecular spectrum to calculate temperature and number density
