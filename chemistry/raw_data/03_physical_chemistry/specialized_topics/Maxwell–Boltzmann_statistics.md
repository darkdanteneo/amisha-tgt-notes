# Maxwell–Boltzmann statistics
Source: https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_statistics

Statistical distribution used in many-particle mechanics
- Not to be confused with  Maxwell–Boltzmann distribution . 
              Statistical mechanics              
   Thermodynamics

- Kinetic theory

 | 

Particle statistics

- Spin–statistics theorem

- Indistinguishable particles

- Maxwell–Boltzmann

- Bose–Einstein

- Fermi–Dirac

- Parastatistics

- Anyonic statistics

- Braid statistics

 | 

Thermodynamic ensembles

- NVE   Microcanonical

- NVT   Canonical

- µVT   Grand canonical

- NPH   Isoenthalpic–isobaric

- NPT   Isothermal–isobaric

 | 

Models

- Debye

- Einstein

- Ising

- Potts

 | 

Potentials

- Internal energy

- Enthalpy

- Helmholtz free energy

- Gibbs free energy

- Grand potential / Landau free energy

 | 

Scientists

- Maxwell

- Boltzmann

- Helmholtz

- Bose

- Gibbs

- Einstein

- Dirac

- Ehrenfest

- von Neumann

- Tolman

- Debye

- Fermi

- Synge

- Ising

- Landau

 | 
- v
- t
- e
Maxwell–Boltzmann statistics can be used to derive the Maxwell–Boltzmann distribution of particle speeds in an ideal gas. Shown: distribution of speeds for 106 oxygen molecules at -100 °C, 20 °C, and 600 °C.

In statistical mechanics, Maxwell–Boltzmann statistics describes the distribution of classical material particles over various energy states in thermal equilibrium. It is applicable when the temperature is high enough or the particle density is low enough to render quantum effects negligible.

The expected number of particles with energy εi for Maxwell–Boltzmann statistics is
⟨Ni⟩=gie(εi−μ)/kBT=NZgie−εi/kBT,
where:

- ε   i       is the energy of the  i th  energy  level,

- ⟨   N   i    ⟩     is the average number of particles in the set of states with energy      ε   i      ,

- g   i       is the  degeneracy  of energy level  i , that is, the number of states with energy      ε   i       which may nevertheless be distinguished from each other by some other means,    [ nb 1 ]

- μ  is the  chemical potential ,

- k  B  is the  Boltzmann constant ,

- T  is absolute  temperature ,

- N  is the total number of particles:      N  =   ∑   i     N   i       ,

- Z  is the  partition function :      Z  =   ∑   i     g   i     e    −   ε   i    /   k    B     T        ,

- e  is  Euler's number

Equivalently, the number of particles is sometimes expressed as
⟨Ni⟩=1e(εi−μ)/kBT=NZe−εi/kBT,
where the index i now specifies a particular state rather than the set of all states with energy εi, and Z=∑ie−εi/kBT.

## History
[edit]

- Further information:  Maxwell–Boltzmann distribution  

 Maxwell–Boltzmann statistics grew out of the Maxwell–Boltzmann distribution, most likely as a distillation of the underlying technique.    [    dubious      –   discuss   ]   The distribution was first derived by Maxwell in 1860 on heuristic grounds. Boltzmann later, in the 1870s, carried out significant investigations into the physical origins of this distribution. The distribution can be derived on the ground that it maximizes the entropy of the system. 

   
## Relation with Maxwell–Boltzmann Distribution
  [   edit   ]   

  Maxwell–Boltzmann distribution  and Maxwell–Boltzmann statistics are closely related. Maxwell–Boltzmann statistics is a more general principle in statistical mechanics that describes the probability of a classical particle being in a particular energy state:
     P   i    =      e    −   E   i    /   k    B     T       Z       
where: 
      Z     is the partition function:      Z  =   ∑   i     e    −   E   i    /   k    B     T        ,

- E   i       is the energy of state     i    ,

- k    B        is the Boltzmann constant,

- T     is the absolute temperature.

Maxwell–Boltzmann distribution is a specific application of Maxwell–Boltzmann statistics to the kinetic energies of gas particles. The distribution of velocities (or speeds) of particles in an ideal gas follows from the statistical assumption that the energy levels of a gas molecule are given by its kinetic energy:
f(v)=(m2πkBT)3/24πv2e−mv22kBT
where:

- f  (  v  )     is the  probability density function  of particle speeds,

- m     is the mass of a particle,

- k    B        is the Boltzmann constant,

- T     is the absolute temperature,

- v     is the speed of the particle.

### Derivation
[edit]

We can deduce the Maxwell–Boltzmann distribution from Maxwell–Boltzmann statistics, starting with the Maxwell–Boltzmann probability for energy states and substituting the kinetic energy E=12mv2 to express the probability in terms of velocity:
P(E)=1Z exp⁡(−EkBT)→P(v)=1Z exp⁡(−mv22kBT)

In 3D, this is proportional to the surface area of a sphere, 4πv2. Thus, the probability density function (PDF) for speed v becomes:
f(v)=C⋅4πv2exp⁡(−mv22kBT)

To find the normalization constant C, we require the integral of the probability density function over all possible speeds to be unity:
∫0∞f(v)dv=1→C∫0∞4πv2exp⁡(−mv22kBT)dv=1

Evaluating the integral using the known result ∫0∞v2e−av2dv=π4a3/2, with a=m2kBT, we obtain:
C⋅4π⋅π4(m2kBT)3/2=1→C=(m2πkBT)3/2

Therefore, the Maxwell–Boltzmann speed distribution is:
f(v)=(m2πkBT)3/24πv2exp⁡(−mv22kBT)

## Applicability
[edit]
Equilibrium thermal distributions for particles with integer spin (bosons), half integer spin (fermions), and classical (spinless) particles. Average occupancy ⟨n⟩ is shown versus energy ϵ relative to the system chemical potential μ, where T is the system temperature, and kB is the Boltzmann constant.

Maxwell–Boltzmann statistics is used to derive the Maxwell–Boltzmann distribution of an ideal gas. However, it can also be used to extend that distribution to particles with a different energy–momentum relation, such as relativistic particles (resulting in Maxwell–Jüttner distribution), and to other than three-dimensional spaces.

Maxwell–Boltzmann statistics is often described as the statistics of "distinguishable" classical particles. In other words, the configuration of particle A in state 1 and particle B in state 2 is different from the case in which particle B is in state 1 and particle A is in state 2. This assumption leads to the proper (Boltzmann) statistics of particles in the energy states, but yields non-physical results for the entropy, as embodied in the Gibbs paradox.

At the same time, there are no real particles that have the characteristics required by Maxwell–Boltzmann statistics. Indeed, the Gibbs paradox is resolved if we treat all particles of a certain type (e.g., electrons, protons, etc.) as principally indistinguishable. Once this assumption is made, the particle statistics change. The change in entropy in the entropy of mixing example may be viewed as an example of a non-extensive entropy resulting from the distinguishability of the two types of particles being mixed.

Quantum particles are either bosons (following Bose–Einstein statistics) or fermions (subject to the Pauli exclusion principle, following instead Fermi–Dirac statistics). Both of these quantum statistics approach the Maxwell–Boltzmann statistics in the limit of high temperature and low particle density.

## Derivations
[edit]

Maxwell–Boltzmann statistics can be derived in various statistical mechanical thermodynamic ensembles:[1]

- The  grand canonical ensemble , exactly.

- The  canonical ensemble , exactly.

- The  microcanonical ensemble , but only in the  thermodynamic limit .

In each case it is necessary to assume that the particles are non-interacting, and that multiple particles can occupy the same state and do so independently.

### Derivation from microcanonical ensemble
[edit]
 
 | 
 | 
This section may be too technical for most readers to understand. Please help improve it to make it understandable to non-experts, without removing the technical details.  (December 2013) (Learn how and when to remove this message)
- Suppose we have a container with a huge number of very small particles all with identical physical characteristics (such as mass, charge, etc.). Let's refer to this as the  system . Assume that though the particles have identical properties, they are distinguishable. For example, we might identify each particle by continually observing their trajectories, or by placing a marking on each one, e.g., drawing a different number on each one as is done with  lottery  balls. 

 The particles are moving inside that container in all directions with great speed. Because the particles are speeding around, they possess some energy. The Maxwell–Boltzmann distribution is a mathematical function that describes about how many particles in the container have a certain energy. More precisely, the Maxwell–Boltzmann distribution gives the non-normalized probability (this means that the probabilities do not add up to 1) that the state corresponding to a particular energy is occupied. 

 In general, there may be many particles with the same amount of energy     ε    . Let the number of particles with the same energy      ε   1       be      N   1      , the number of particles possessing another energy      ε   2       be      N   2      , and so forth for all the possible energies     {   ε   i    ∣  i  =  1  ,  2  ,  3  ,  …  }    . To describe this situation, we say that      N   i       is the  occupation number  of the  energy level      i  .     If we know all the occupation numbers     {   N   i    ∣  i  =  1  ,  2  ,  3  ,  …  }    , then we know the total energy of the system. However, because we can distinguish between  which  particles are occupying each energy level, the set of occupation numbers     {   N   i    ∣  i  =  1  ,  2  ,  3  ,  …  }     does not completely describe the state of the system. To completely describe the state of the system, or the  microstate , we must specify exactly which particles are in each energy level. Thus when we count the number of possible states of the system, we must count each and every microstate, and not just the possible sets of occupation numbers. 

 To begin with, assume that there is only one state at each energy level     i     (there is no degeneracy). What follows next is a bit of combinatorial thinking which has little to do in accurately describing the reservoir of particles. For instance, let's say there is a total of     k     boxes labelled     a  ,  b  ,  …  ,  k    . With the concept of  combination , we could calculate how many ways there are to arrange     N     into the set of boxes, where the order of balls within each box isn’t tracked. First, we select      N   a       balls from a total of     N     balls to place into box     a    , and continue to select for each box from the remaining balls, ensuring that every ball is placed in one of the boxes. The total number of ways that the balls can be arranged is
       W      =      N  !       N   a    !     (  N  −   N   a    )  !         ×        (  N  −   N   a    )  !         N   b    !     (  N  −   N   a    −   N   b    )  !         ×        (  N  −   N   a    −   N   b    )  !         N   c    !     (  N  −   N   a    −   N   b    −   N   c    )  !         ×  ⋯  ×        (  N  −  ⋯  −   N   ℓ    )  !         N   k    !  (  N  −  ⋯  −   N   ℓ    −   N   k    )  !              =      N  !       N   a    !   N   b    !   N   c    !  ⋯   N   k    !  (  N  −   N   a    −  ⋯  −   N   ℓ    −   N   k    )  !            

 As every ball has been placed into a box,     (  N  −   N   a    −   N   b    −  ⋯  −   N   k    )  !  =  0  !  =  1    , and we simplify the expression as
    W  =  N  !   ∏    ℓ  =  a  ,  b  ,  …     k       1      N   ℓ    !         

 This is just the  multinomial coefficient , the number of ways of arranging  N  items into  k  boxes, the  l th box holding  N l   items, ignoring the permutation of items in each box. 

 Now, consider the case where there is more than one way to put      N   i       particles in the box     i     (i.e. taking the degeneracy problem into consideration). If the     i    th box has a "degeneracy" of      g   i      , that is, it has      g   i       "sub-boxes" (     g   i       boxes with the same energy      ε   i      . These states/boxes with the same energy are called degenerate states.), such that any way of filling the     i    th box where the number in the sub-boxes is changed is a distinct way of filling the box, then the number of ways of filling the  i th box must be increased by the number of ways of distributing the      N   i       objects in the      g   i       "sub-boxes". The number of ways of placing      N   i       distinguishable objects in      g   i       "sub-boxes" is      g   i     N   i         (the first object can go into any of the      g   i       boxes, the second object can also go into any of the      g   i       boxes, and so on). Thus the number of ways     W     that a total of     N     particles can be classified into energy levels according to their energies, while each level     i     having      g   i       distinct states such that the  i th level accommodates      N   i       particles is:
    W  =  N  !   ∏   i        g   i     N   i          N   i    !         

 This is the form for  W  first derived by  Boltzmann . Boltzmann's fundamental equation     S  =   k    B       ln  ⁡  W     relates the thermodynamic  entropy   S  to the number of microstates  W , where  k  B  is the  Boltzmann constant . It was pointed out by  Gibbs  however, that the above expression for  W  does not yield an  extensive  entropy, and is therefore faulty. This problem is known as the  Gibbs paradox . The problem is that the particles considered by the above equation are not  indistinguishable . In other words, for two particles ( A  and  B ) in two energy sublevels the population represented by [ A ,  B ] is considered distinct from the population [ B ,  A ] while for indistinguishable particles, they are not. If we carry out the argument for indistinguishable particles, we are led to the  Bose–Einstein  expression for  W :
    W  =   ∏   i        (   N   i    +   g   i    −  1  )  !       N   i    !  (   g   i    −  1  )  !         

 The Maxwell–Boltzmann distribution follows from this Bose–Einstein distribution for temperatures well above absolute zero, implying that      g   i    ≫  1    . The Maxwell–Boltzmann distribution also requires low density, implying that      g   i    ≫   N   i      . Under these conditions, we may use  Stirling's approximation  for the factorial:
    N  !  ≈   N   N     e    −  N     ,    
to write:
       W      =   ∏   i        g   i        N   i    +   g   i            (   N   i    +   g   i    )  !       N   i    !   g   i    !      ≈   ∏   i        (   N   i    +   g   i    )  !       N   i    !   g   i    !              ≈   ∏   i        (   N   i    +   g   i     )     N   i    +   g   i        e    −   N   i    −   g   i            N   i    !   g   i     g   i       e    −   g   i           =   ∏   i         g   i     N   i      (  1  +   N   i    /   g   i     )     N   i    +   g   i        e    −   N   i            N   i    !            

 Using the fact that     (  1  +   N   i    /   g   i     )     N   i    +   g   i       ≈   e    N   i         for      g   i    ≫   N   i       we get:
    W  ≈   ∏   i        g   i     N   i          N   i    !         

 This is essentially a division by  N ! of Boltzmann's original expression for  W , and this correction is referred to as       correct Boltzmann counting   . 

 We wish to find the      N   i       for which the function     W     is maximized, while considering the constraint that there is a fixed number of particles      (  N  =  ∑   N   i    )      and a fixed energy      (  E  =  ∑   N   i     ε   i    )      in the container. The maxima of     W     and     ln  ⁡  (  W  )     are achieved by the same values of      N   i       and, since it is easier to accomplish mathematically, we will maximize the latter function instead. We constrain our solution using  Lagrange multipliers  forming the function:
    f  (   N   1    ,   N   2    ,  …  ,   N   n    )  =   ln  ⁡  (  W  )  +  α  (  N  −   ∑   i     N   i    )  +  β  (  E  −   ∑   i     N   i     ε   i    )     
    ln  ⁡  W  =  ln  ⁡   [   ∏    i  =  1     n        g   i     N   i          N   i    !      ]   ≈   ∑    i  =  1     n     (   N   i    ln  ⁡   g   i    −   N   i    ln  ⁡   N   i    +   N   i    )      

 Finally
    f  (   N   1    ,   N   2    ,  …  ,   N   n    )  =  α  N  +  β  E  +   ∑    i  =  1     n     [   N   i    ln  ⁡   g   i    −   N   i    ln  ⁡   N   i    +   N   i    −   (  α  +  β   ε   i    )    N   i    ]      

 In order to maximize the expression above we apply  Fermat's theorem (stationary points) , according to which local extrema, if exist, must be at critical points (partial derivatives vanish):
        ∂  f      ∂   N   i        =  ln  ⁡   g   i    −  ln  ⁡   N   i    −  (  α  +  β   ε   i    )  =  0     

 By solving the equations above (    i  =  1  …  n    ) we arrive to an expression for      N   i      :
     N   i    =      g   i       e    α  +  β   ε   i             

 Substituting this expression for      N   i       into the equation for     ln  ⁡  W     and assuming that     N  ≫  1     yields:
    ln  ⁡  W  =  (  α  +  1  )  N  +  β  E      
or, rearranging:
    E  =      ln  ⁡  W     β     −     N    β     −      α  N     β        

 Boltzmann realized that this is just an expression of the  Euler-integrated fundamental equation of thermodynamics . Identifying  E  as the  internal energy , the Euler-integrated fundamental equation states that   :
    E  =  T  S  −  P  V  +  μ  N    
where  T  is the  temperature ,  P  is pressure,  V  is  volume , and  μ  is the  chemical potential . Boltzmann's equation     S  =   k    B     ln  ⁡  W     is the realization that the entropy is proportional to     ln  ⁡  W     with the constant of proportionality being the  Boltzmann constant . Using the ideal gas equation of state ( PV    =    Nk  B  T ), It follows immediately that     β  =  1  /   k    B     T     and     α  =  −  μ  /   k    B     T     so that the populations may now be written:
     N   i    =      g   i       e    (   ε   i    −  μ  )  /  (   k    B     T  )           

 Note that the above formula is sometimes written:
     N   i    =      g   i        e     ε   i    /   k    B     T     /  z        
where     z  =  exp  ⁡  (  μ  /   k    B     T  )     is the absolute  activity . 

 Alternatively, we may use the fact that
     ∑   i     N   i    =  N    
to obtain the population numbers as
     N   i    =  N       g   i     e    −   ε   i    /   k    B     T        Z       
where  Z  is the  partition function  defined by:
    Z  =   ∑   i     g   i     e    −   ε   i    /   k    B     T        

 In an approximation where  ε i   is considered to be a continuous variable, the  Thomas–Fermi approximation  yields a continuous degeneracy  g  proportional to       ε       so that:
          ε       e    −  ε  /  k  T          ∫   0    ∞      ε       e    −  ε  /  k  T         =        ε       e    −  ε  /  k  T              π      2     (   k    B     T   )    3  /  2         =      2    ε       e    −  ε  /  k  T           π  (   k    B     T   )   3            
which is just the  Maxwell–Boltzmann distribution  for the energy. 

   
### Derivation from canonical ensemble
  [   edit   ]   
                 This section  may be too technical for most readers to understand .  Please  help improve it  to  make it understandable to non-experts , without removing the technical details.     ( December 2013 )     (  Learn how and when to remove this message  )           
 In the above discussion, the Boltzmann distribution function was obtained via directly analysing the multiplicities of a system. Alternatively, one can make use of the  canonical ensemble . In a canonical ensemble, a system is in thermal contact with a reservoir.  While energy is free to flow between the system and the reservoir, the reservoir is thought to have infinitely large heat capacity as to maintain constant temperature,  T , for the combined system. 

 In the present context, our system is assumed to have the energy levels      ε   i       with degeneracies      g   i      . As before, we would like to calculate the probability that our system has energy      ε   i      . 

 If our system is in state      s   1      , then there would be a corresponding number of microstates available to the reservoir. Call this number      Ω    R     (   s   1    )    . By assumption, the combined system (of the system we are interested in and the reservoir) is isolated, so all microstates are equally probable. Therefore, for instance, if      Ω    R     (   s   1    )  =  2     Ω    R     (   s   2    )    , we can conclude that our system is twice as likely to be in state      s   1       than      s   2      . In general, if     P  (   s   i    )     is the probability that our system is in state      s   i      ,
        P  (   s   1    )      P  (   s   2    )      =       Ω    R     (   s   1    )       Ω    R     (   s   2    )      .     

 Since the  entropy  of the reservoir      S    R     =  k  ln  ⁡   Ω    R       , the above becomes
        P  (   s   1    )      P  (   s   2    )      =      e     S    R     (   s   1    )  /  k        e     S    R     (   s   2    )  /  k        =   e    (   S    R     (   s   1    )  −   S    R     (   s   2    )  )  /  k     .     

 Next we recall the thermodynamic identity (from the  first law of thermodynamics  and  second law of thermodynamics ):
    d   S    R     =     1    T     (  d   U    R     +  P    d   V    R     −  μ    d   N    R     )  .     

 In a canonical ensemble, there is no exchange of particles, so the     d   N    R        term is zero. Similarly,     d   V    R     =  0    .  This gives
     S    R     (   s   1    )  −   S    R     (   s   2    )  =     1    T     (   U    R     (   s   1    )  −   U    R     (   s   2    )  )  =  −     1    T     (  E  (   s   1    )  −  E  (   s   2    )  )  ,    
where      U    R     (   s   i    )     and     E  (   s   i    )     denote the energies of the reservoir and the system at      s   i      , respectively. For the second equality we have used the conservation of energy. Substituting into the first equation relating     P  (   s   1    )  ,    P  (   s   2    )    :
        P  (   s   1    )      P  (   s   2    )      =      e    −  E  (   s   1    )  /   k    B     T        e    −  E  (   s   2    )  /   k    B     T        ,    
which implies, for any state  s  of the system
    P  (  s  )  =     1    Z      e    −  E  (  s  )  /   k    B     T     ,    
where  Z  is an appropriately chosen "constant" to make total probability 1. ( Z  is constant provided that the temperature  T  is invariant.)
    Z  =   ∑   s     e    −  E  (  s  )  /   k    B     T     ,    
where the index  s  runs through all microstates of the system.  Z  is sometimes called the Boltzmann  sum over states  (or "Zustandssumme" in the original German). If we index the summation via the energy eigenvalues instead of all possible states, degeneracy must be taken into account. The probability of our system having energy      ε   i       is simply the sum of the probabilities of all corresponding microstates:
    P  (   ε   i    )  =     1    Z      g   i     e    −   ε   i    /   k    B     T       
where, with obvious modification,
    Z  =   ∑   j     g   j     e    −   ε   j    /   k    B     T     ,    
this is the same result as before. 

 Comments on this derivation: 
  Notice that in this formulation, the initial assumption "...    suppose the system has total  N  particles    ..." is dispensed with. Indeed, the number of particles possessed by the system plays no role in arriving at the distribution. Rather, how many particles would occupy states with energy      ε   i       follows as an easy consequence.

- What has been presented above is essentially a derivation of the canonical partition function. As one can see by comparing the definitions, the Boltzmann sum over states is equal to the canonical partition function.

- Exactly the same approach can be used to derive  Fermi–Dirac  and  Bose–Einstein  statistics. However, there one would replace the canonical ensemble with the  grand canonical ensemble , since there is exchange of particles between the system and the reservoir. Also, the system one considers in those cases is a single particle  state , not a particle. (In the above discussion, we could have assumed our system to be a single atom.)

## Derivation from canonical ensemble
[edit]

The Maxwell-Boltzmann distribution describes the probability of a particle occupying an energy state E in a classical system. It takes the following form:
fMB,high(E)=exp⁡(−E−EFkBT),for E≫EFfMB,low(E)=1−exp⁡(E−EFkBT),for E≪EF

For a system of indistinguishable particles, we start with the canonical ensemble formalism.

In a system with energy levels {Ei}, let ni be the number of particles in state i. The total energy and particle number are:
Etotal=∑iniEiN=∑ini

For a specific configuration {ni}, the probability in the canonical ensemble is:
P({ni})=1ZNN!∏ini!∏i(e−βEi)ni

The factor N!∏ini! accounts for the number of ways to distribute N indistinguishable particles among the states.

For Maxwell–Boltzmann statistics, we assume that the average occupation number of any state is much less than 1 (⟨ni⟩≪1), which leads to:
⟨ni⟩≈e−β(Ei−μ)
where μ is the chemical potential determined by ∑i⟨ni⟩=N.

For energy states near the Fermi energy EF, we can express μ≈EF, giving:
fMB(E)=e−(E−EF)/kBT

For high energies (E≫EF), this directly gives:
fMB,high(E)=e−(E−EF)/kBT

For low energies (E≪EF), using the approximation e−x≈1−x for small x:
fMB,low(E)≈1−e(E−EF)/kBT

This is the derivation of the Maxwell–Boltzmann distribution in both energy regimes.

## See also
[edit]

- Bose–Einstein statistics

- Fermi–Dirac statistics

- Boltzmann factor

## Notes
[edit]
 

- ↑     For example, two simple point particles may have the same energy, but different momentum vectors. They may be distinguished from each other on this basis, and the degeneracy will be the number of possible ways that they can be so distinguished.

## References
[edit]

- ↑        Tolman, R. C.  (1938).  The Principles of Statistical Mechanics .  Dover Publications .  ISBN      9780486638966  .        {{ cite book }} :   ISBN / Date incompatibility ( help )

## Bibliography
[edit]

- Carter, Ashley H., "Classical and Statistical Thermodynamics", Prentice–Hall, Inc., 2001, New Jersey.

- Raj Pathria , "Statistical Mechanics", Butterworth–Heinemann, 1996.

- v
- t
- e
Statistical mechanics
 | Theory | 

- Principle of maximum entropy

- ergodic theory
 | 

 | Statistical thermodynamics | 

- Ensembles

- partition functions

- equations of state

- thermodynamic potential :
   U

- H

- F

- G

- Maxwell relations

 | Models | 

- Ferromagnetism models 
   Ising

- Potts

- Heisenberg

- percolation

- Particles with  force field 
   depletion force

- Lennard-Jones potential

 | Mathematical approaches | 

- Boltzmann equation

- H-theorem

- Vlasov equation

- BBGKY hierarchy

- stochastic process

- mean-field theory  and  conformal field theory

 | Critical phenomena | 

- Phase transition

- Critical exponents 
   correlation length

- size scaling

 | Entropy | 

- Boltzmann

- Gibbs

- Shannon

- Tsallis

- Rényi

- von Neumann

 | Applications | 

- Statistical field theory 
   elementary particle

- superfluidity

- Condensed matter physics

- Complex system 
   chaos

- information theory

- Boltzmann machine
