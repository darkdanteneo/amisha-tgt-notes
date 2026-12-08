# Partition function (statistical mechanics)
Source: https://en.wikipedia.org/wiki/Partition_function_%28statistical_mechanics%29

Function in thermodynamics and statistical physics
- The thermal motions of the atoms or molecules in a gas are allowed to move freely, and the interactions between the two (the gas and the atoms/molecules) can be neglected.  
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

In physics, a partition function describes the statistical properties of a system in thermodynamic equilibrium.
- [    citation needed       ]    Partition functions are  functions  of the thermodynamic  state variables ,  such as the  temperature  and  volume . Most of the aggregate  thermodynamic  variables of the system, such as the  total energy ,  free energy ,  entropy , and  pressure , can be expressed in terms of the partition function or its  derivatives . The partition function is dimensionless. 

 Each partition function is constructed to represent a particular  statistical ensemble  (which, in turn, corresponds to a particular  free energy ). The most common statistical ensembles have named partition functions. The  canonical partition function  applies to a  canonical ensemble , in which the system is allowed to exchange  heat  with the  environment  at fixed temperature, volume, and  number of particles . The  grand canonical partition function  applies to a  grand canonical ensemble , in which the system can exchange both heat and particles with the environment, at fixed temperature, volume, and  chemical potential . Other types of partition functions can be defined for different circumstances; see  partition function (mathematics)  for generalizations. The partition function has many physical meanings, as discussed in  Meaning and significance . 

    
## Canonical partition function
  [   edit   ]   

  
### Definition
  [   edit   ]   
 Initially, let us assume that a thermodynamically large system is in  thermal contact  with the environment, with a temperature  T , and both the volume of the system and the number of constituent particles are fixed. A collection of this kind of system comprises an ensemble called a  canonical ensemble . The appropriate  mathematical expression  for the canonical partition function depends on the  degrees of freedom  of the system, whether the context is  classical mechanics  or  quantum mechanics , and whether the spectrum of states is  discrete  or  continuous .    [    citation needed       ]   

  
#### Classical discrete system
  [   edit   ]   

 For a canonical ensemble that is classical and discrete, the canonical partition function is defined as
    Z  =   ∑   i     e    −  β   E   i       ,    
where 
      i     is the index for the  microstates  of the system;

- e     is  Euler's number ;

- β     is the  thermodynamic beta , defined as          1      k    B     T           where      k    B        is the  Boltzmann constant ;

- E   i       is the total energy of the system in the respective  microstate .

The exponential factor e−βEi is otherwise known as the Boltzmann factor.

 \\rho_i </math> that maximizes the discrete [[entropy (statistical thermodynamics)#Gibbs entropy formula|Gibbs entropy]]\n<math display=\"block\"> S = - k_\\text{B} \\sum_i \\rho_i \\ln \\rho_i </math>\nsubject to two physical constraints:\n# The probabilities of all states add to unity ([[Probability axioms#Second axiom|second axiom of probability]]): <math display=\"block\">\n\\sum_i \\rho_i = 1.\n</math>\n# In the [[canonical ensemble]], the system is in [[thermal equilibrium]], so the average energy does not change over time; in other words, the average energy is constant ([[conservation of energy]]): <math display=\"block\">\n\\langle E \\rangle = \\sum_i \\rho_i E_i \\equiv U .\n</math>\n\nApplying [[calculus of variations|variational calculus]] with constraints (analogous in some sense to the method of [[Lagrange multipliers]]), we write the Lagrangian (or Lagrange function) <math> \\mathcal{L} </math> as\n<math display=\"block\"> \n\\mathcal{L} = \\left( -k_\\text{B} \\sum_i \\rho_i \\ln \\rho_i \\right) + \\lambda_1 \\left( 1 - \\sum_i \\rho_i \\right) + \\lambda_2 \\left( U - \\sum_i \\rho_i E_i \\right) .</math>\n\nVarying and extremizing <math> \\mathcal{L} </math> with respect to <math> \\rho_i </math> leads to\n<math display=\"block\">\\begin{align}\n0 & \\equiv \\delta \\mathcal{L} \\\\\n  &= \\delta{\\left( - \\sum_i k_\\text{B} \\rho_i \\ln \\rho_i \\right)} +  \\delta{\\left( \\lambda_1 - \\sum_i \\lambda_1 \\rho_i \\right)} +  \\delta{\\left( \\lambda_2 U - \\sum_i \\lambda_2 \\rho_i E_i \\right)} \\\\[1ex]\n  &= \\sum_i \\left[ \\delta{\\left(-k_\\text{B} \\rho_i \\ln \\rho_i\\right)} - \\delta{\\left(\\lambda_1 \\rho_i\\right)} - \\delta{\\left(\\lambda_2 E_i \\rho_i \\right)} \\right] \\\\\n  &= \\sum_i \\left[ \\frac{\\partial}{\\partial \\rho_i } \\left(-k_\\text{B} \\rho_i \\ln \\rho_i\\right) \\delta\\rho_i  - \\frac{\\partial}{\\partial \\rho_i} \\left(\\lambda_1 \\rho_i\\right) \\delta\\rho_i - \\frac{\\partial}{\\partial \\rho_i } \\left( \\lambda_2 E_i \\rho_i \\right) \\delta\\rho_i \\right] \\\\[1ex]\n  &= \\sum_i \\left[ -k_\\text{B} \\ln \\rho_i - k_\\text{B} - \\lambda_1 - \\lambda_2 E_i \\right] \\delta\\rho_i.\n\\end{align}</math>\n\nSince this equation should hold for any variation <math> \\delta ( \\rho_i ) </math>, it implies that\n<math display=\"block\"> 0 \\equiv - k_\\text{B} \\ln \\rho_i - k_\\text{B} - \\lambda_1 - \\lambda_2 E_i .</math>\n\nIsolating for <math> \\rho_i </math> yields\n<math display=\"block\">\\rho_i = \\exp \\left( \\frac{-k_\\text{B} - \\lambda_1 - \\lambda_2 E_i}{k_\\text{B}} \\right) .</math>\n\nTo obtain <math> \\lambda_1 </math>, one substitutes the probability into the first constraint:\n<math display=\"block\">\\begin{align}\n1 &= \\sum_i \\rho_i \\\\\n  &= \\exp \\left( \\frac{-k_\\text{B} - \\lambda_1}{k_\\text{B}} \\right) Z ,\n\\end{align}</math>\nwhere '''<math> Z </math> is a number defined as the canonical ensemble partition function''':\n<math display=\"block\">Z \\equiv \\sum_i \\exp \\left( - \\frac{\\lambda_2}{k_\\text{B}} E_i \\right) .</math>\n\nIsolating for <math> \\lambda_1 </math> yields <math> \\lambda_1 = k_\\text{B} \\ln(Z) - k_\\text{B} </math>.\n\nRewriting <math> \\rho_i </math> in terms of <math> Z </math> gives\n<math display=\"block\"> \\rho_i = \\frac{1}{Z} \\exp \\left( - \\frac{\\lambda_2}{k_\\text{B}} E_i \\right) .</math>\n\nRewriting <math> S </math> in terms of <math> Z </math> gives\n<math display=\"block\">\\begin{align}\nS &= - k_\\text{B} \\sum_i \\rho_i \\ln \\rho_i \\\\\n  &= - k_\\text{B} \\sum_i \\rho_i \\left( - \\frac{\\lambda_2}{k_\\text{B}} E_i - \\ln(Z) \\right) \\\\\n  &= \\lambda_2 \\sum_i \\rho_i E_i + k_\\text{B} \\ln(Z) \\sum_i \\rho_i \\\\\n  &= \\lambda_2 U + k_\\text{B} \\ln(Z) .\n\\end{align}</math>\n\nTo obtain <math> \\lambda_2 </math>, we differentiate <math> S </math> with respect to the average energy <math> U </math> and apply the [[first law of thermodynamics]], <math> dU = T dS - P dV </math>:\n<math display=\"block\">\\frac{dS}{dU} = \\lambda_2 \\equiv \\frac{1}{T} .</math>\n\n(Note that <math> \\lambda_2 </math> and <math> Z </math> vary with <math> U </math> as well; however, using the chain rule and\n<math display=\"block\"> \\frac{d}{d\\lambda_2} \\ln(Z) = - \\frac{1}{k_\\text{B}} \\sum_i \\rho_i E_i = - \\frac{U}{k_\\text{B}}, </math>\none can show that the additional contributions to this derivative cancel each other.)\n\nThus the canonical partition function <math> Z </math> becomes\n<math display=\"block\">Z \\equiv \\sum_i e^{-\\beta E_i} ,</math>\nwhere <math> \\beta \\equiv 1/(k_\\text{B} T) </math> is defined as the [[thermodynamic beta]]. Finally, the probability distribution <math> \\rho_i </math> and entropy <math> S </math> are respectively\n<math display=\"block\">\\begin{align}\n\\rho_i & = \\frac{1}{Z} e^{-\\beta E_i} , \\\\\nS & = \\frac{U}{T} + k_\\text{B} \\ln Z .\n\\end{align}</math>"}},"i":0}}]}'> 
Derivation of canonical partition function (classical, discrete)

There are multiple approaches to deriving the partition function. The following derivation follows the more powerful and general information-theoretic Jaynesian maximum entropy approach.

According to the second law of thermodynamics, a system assumes a configuration of maximum entropy at thermodynamic equilibrium. We seek a probability distribution of states ρi that maximizes the discrete Gibbs entropy
S=−kB∑iρiln⁡ρi
subject to two physical constraints:

- The probabilities of all states add to unity ( second axiom of probability ):      ∑   i     ρ   i    =  1.

- In the  canonical ensemble , the system is in  thermal equilibrium , so the average energy does not change over time; in other words, the average energy is constant ( conservation of energy ):     ⟨  E  ⟩  =   ∑   i     ρ   i     E   i    ≡  U  .

Applying variational calculus with constraints (analogous in some sense to the method of Lagrange multipliers), we write the Lagrangian (or Lagrange function) ℒ as
ℒ=(−kB∑iρiln⁡ρi)+λ1(1−∑iρi)+λ2(U−∑iρiEi).

Varying and extremizing ℒ with respect to ρi leads to
0≡δℒ=δ(−∑ikBρiln⁡ρi)+δ(λ1−∑iλ1ρi)+δ(λ2U−∑iλ2ρiEi)=∑i[δ(−kBρiln⁡ρi)−δ(λ1ρi)−δ(λ2Eiρi)]=∑i[∂∂ρi(−kBρiln⁡ρi)δρi−∂∂ρi(λ1ρi)δρi−∂∂ρi(λ2Eiρi)δρi]=∑i[−kBln⁡ρi−kB−λ1−λ2Ei]δρi.

Since this equation should hold for any variation δ(ρi), it implies that
0≡−kBln⁡ρi−kB−λ1−λ2Ei.

Isolating for ρi yields
ρi=exp⁡(−kB−λ1−λ2EikB).

To obtain λ1, one substitutes the probability into the first constraint:
1=∑iρi=exp⁡(−kB−λ1kB)Z,
where Z is a number defined as the canonical ensemble partition function:
Z≡∑iexp⁡(−λ2kBEi).

Isolating for λ1 yields λ1=kBln⁡(Z)−kB.

Rewriting ρi in terms of Z gives
ρi=1Zexp⁡(−λ2kBEi).

Rewriting S in terms of Z gives
S=−kB∑iρiln⁡ρi=−kB∑iρi(−λ2kBEi−ln⁡(Z))=λ2∑iρiEi+kBln⁡(Z)∑iρi=λ2U+kBln⁡(Z).

To obtain λ2, we differentiate S with respect to the average energy U and apply the first law of thermodynamics, dU=TdS−PdV:
dSdU=λ2≡1T.

(Note that λ2 and Z vary with U as well; however, using the chain rule and
ddλ2ln⁡(Z)=−1kB∑iρiEi=−UkB,
one can show that the additional contributions to this derivative cancel each other.)

Thus the canonical partition function Z becomes
Z≡∑ie−βEi,
where β≡1/(kBT) is defined as the thermodynamic beta. Finally, the probability distribution ρi and entropy S are respectively
ρi=1Ze−βEi,S=UT+kBln⁡Z.

#### Classical continuous system
[edit]

In classical mechanics, the position and momentum variables of a particle can vary continuously, so the set of microstates is actually uncountable. In classical statistical mechanics, it is rather inaccurate to express the partition function as a sum of discrete terms. In this case we must describe the partition function using an integral rather than a sum. For a canonical ensemble that is classical and continuous, the canonical partition function is defined as
Z=1h3∫e−βH(q,p)d3qd3p,
where

- h     is the  Planck constant ;

- β     is the  thermodynamic beta , defined as          1      k    B     T          ;

- H  (  q  ,  p  )     is the  Hamiltonian  of the system;

- q     is the  canonical position ;

- p     is the  canonical momentum .

To make it into a dimensionless quantity, we must divide it by h, which is some quantity with units of action (usually taken to be the Planck constant).

For generalized cases, the partition function of N particles in d-dimensions is given by 

Z=1hNd∫∏i=1Ne−βℋ(𝐪i,𝐩i)dd𝐪idd𝐩i,

#### Classical continuous system (multiple identical particles)
[edit]

For a gas of N identical classical non-interacting particles in three dimensions, the partition function is
Z=1N!h3N∫exp⁡(−β∑i=1NH(𝐪i,𝐩i))d3q1⋯d3qNd3p1⋯d3pN=ZsingleNN!
where

- h     is the  Planck constant ;

- β     is the  thermodynamic beta , defined as          1      k    B     T          ;

- i     is the index for the particles of the system;

- H     is the  Hamiltonian  of a respective particle;

- q   i       is the  canonical position  of the respective particle;

- p   i       is the  canonical momentum  of the respective particle;

- d   3       is shorthand notation to indicate that      q   i       and      p   i       are vectors in three-dimensional space.

- Z    single        is the classical continuous partition function of a single particle as given in the previous section.

The reason for the factorial factor N! is discussed below. The extra constant factor introduced in the denominator was introduced because, unlike the discrete form, the continuous form shown above is not dimensionless. As stated in the previous section, to make it into a dimensionless quantity, we must divide it by h3N (where h is usually taken to be the Planck constant).

#### Quantum mechanical discrete system
[edit]

For a canonical ensemble that is quantum mechanical and discrete, the canonical partition function is defined as the trace of the Boltzmann factor:
Z=tr⁡(e−βĤ),
where:

- tr  ⁡  (  ∘  )     is the  trace  of a matrix;

- β     is the  thermodynamic beta , defined as          1      k    B     T          ;

- H  ̂      is the  Hamiltonian operator .

The dimension of e−βĤ is the number of energy eigenstates of the system.

#### Quantum mechanical continuous system
[edit]

For a canonical ensemble that is quantum mechanical and continuous, the canonical partition function is defined as
Z=1h∫⟨q,p|e−βĤ|q,p⟩dqdp,
where:

- h     is the  Planck constant ;

- β     is the  thermodynamic beta , defined as          1      k    B     T          ;

- H  ̂      is the  Hamiltonian operator ;

- q     is the  canonical position ;

- p     is the  canonical momentum .

In systems with multiple quantum states s sharing the same energy Es, it is said that the energy levels of the system are degenerate. In the case of degenerate energy levels, we can write the partition function in terms of the contribution from energy levels (indexed by j) as follows:
Z=∑jgje−βEj,
where gj is the degeneracy factor, or number of quantum states s that have the same energy level defined by Ej = Es.

The above treatment applies to quantum statistical mechanics, where a physical system inside a finite-sized box will typically have a discrete set of energy eigenstates, which we can use as the states s above. In quantum mechanics, the partition function can be more formally written as a trace over the state space (which is independent of the choice of basis):
Z=tr⁡(e−βĤ),
where  Ĥ is the quantum Hamiltonian operator. The exponential of an operator can be defined using the exponential power series.

The classical form of Z is recovered when the trace is expressed in terms of coherent states[1] and when quantum-mechanical uncertainties in the position and momentum of a particle  are regarded as negligible. Formally, using bra–ket notation, one inserts under the trace for each degree of freedom the identity:
1=∫|x,p⟩⟨x,p|dxdph,
where |x, p⟩ is a normalised Gaussian wavepacket centered at position x and momentum p. Thus
Z=∫tr⁡(e−βĤ|x,p⟩⟨x,p|)dxdph=∫⟨x,p|e−βĤ|x,p⟩dxdph.
A coherent state is an approximate eigenstate of both operators x̂ and p̂, hence also of the Hamiltonian 
- Ĥ  , with errors of the size of the uncertainties. If   Δ x   and   Δ p   can be regarded as zero, the action of    Ĥ   reduces to multiplication by the classical Hamiltonian, and    Z   reduces to the classical configuration integral. 

    
### Connection to probability theory
  [   edit   ]   

 For simplicity, we will use the discrete form of the partition function in this section. Our results will apply equally well to the continuous form. 

 Consider a system  S  embedded into a  heat bath   B . Let the total  energy  of both systems be  E . Let  p i   denote the  probability  that the system  S  is in a particular  microstate ,  i , with energy  E i  . According to the  fundamental postulate of statistical mechanics  (which states that all attainable microstates of a system are equally probable), the probability  p i   will be proportional to the number of microstates of the total  closed system  ( S ,  B ) in which  S  is in microstate  i  with energy  E i  . Equivalently,  p i   will be proportional to the number of microstates of the heat bath  B  with energy  i</sub>''"}},"i":0}}]}'> E  −  E i   . We then normalize this by dividing by the total number of microstates in which the constraints we have imposed on the entire system; both S and the heat bath; hold. In this case the only constraint is that the total energy of both systems is  E , so:
     p   i    =       Ω   B    (  E  −   E   i    )       Ω    (  S  ,  B  )     (  E  )      .     

 Assuming that the heat bath's  internal energy  is much larger than the energy of  S  ( i</sub>''"}},"i":0}}]}'> E  ≫  E i   ), we can  Taylor-expand       Ω   B       to first order in  E i   and use the thermodynamic relation     ∂   S   B    /  ∂  E  =  1  /  T    , where here      S   B      ,     T     are the entropy and temperature of the bath respectively:
       k  ln  ⁡   p   i      =  k  ln  ⁡   Ω   B    (  E  −   E   i    )  −  k  ln  ⁡   Ω    (  S  ,  B  )     (  E  )        ≈  −      ∂  (  k  ln  ⁡   Ω   B    (  E  )  )      ∂  E       E   i    +  k  ln  ⁡   Ω   B    (  E  )  −  k  ln  ⁡   Ω    (  S  ,  B  )     (  E  )        ≈  −      ∂   S   B        ∂  E       E   i    +  k  ln  ⁡       Ω   B    (  E  )       Ω    (  S  ,  B  )     (  E  )            ≈  −      E   i      T     +  k  ln  ⁡       Ω   B    (  E  )       Ω    (  S  ,  B  )     (  E  )            

 Thus
     p   i    ∝   e    −   E   i    /  (  k  T  )     =   e    −  β   E   i       .     

 Since the total probability to find the system in  some  microstate (the sum of all  p i  ) must be equal to   1, we know that the constant of proportionality must be the  normalization constant , and so, we can define the partition function to be this constant:
    Z  =   ∑   i     e    −  β   E   i       =       Ω    (  S  ,  B  )     (  E  )       Ω   B    (  E  )      .     

   
### Calculating the thermodynamic total energy
  [   edit   ]   

 In order to demonstrate the usefulness of the partition function, let us calculate the thermodynamic value of the total energy. This is simply the  expected value , or  ensemble average  for the energy, which is the sum of the microstate energies weighted by their probabilities:
       ⟨  E  ⟩  =   ∑   s     E   s     P   s      =     1    Z      ∑   s     E   s     e    −  β   E   s             =  −     1    Z        ∂     ∂  β      Z  (  β  ,   E   1    ,   E   2    ,  …    )        =  −      ∂  ln  ⁡  Z      ∂  β           
or, equivalently,
    ⟨  E  ⟩  =   k    B      T   2        ∂  ln  ⁡  Z      ∂  T      .     

 If the microstate energies depend on a parameter λ in the manner
     E   s    =   E   s     (  0  )     +  λ   A   s       for all     s    
then the expected value of  A  is
    ⟨  A  ⟩  =   ∑   s     A   s     P   s    =  −     1    β        ∂     ∂  λ      ln  ⁡  Z  (  β  ,  λ  )  .     

 This provides us with a method for calculating the expected values of many microscopic quantities. We add the quantity artificially to the microstate energies (or, in the language of quantum mechanics, to the Hamiltonian), calculate the new partition function and expected value, and then set  λ  to zero in the final expression. This is analogous to the  source field  method used in the  path integral formulation  of  quantum field theory .    [    citation needed       ]   

   
### Relation to thermodynamic variables
  [   edit   ]   

 In this section, we will state the relationships between the partition function and the various thermodynamic parameters of the system. These results can be derived using the method of the previous section and the various thermodynamic relations. 

 As we have already seen, the thermodynamic energy is
    ⟨  E  ⟩  =  −      ∂  ln  ⁡  Z      ∂  β      .     

 The  variance  in the energy (or "energy fluctuation") is
     ⟨  (  Δ  E   )   2    ⟩   ≡   ⟨  (  E  −  ⟨  E  ⟩   )   2    ⟩   =   ⟨   E   2    ⟩   −    ⟨  E  ⟩    2    =       ∂   2    ln  ⁡  Z      ∂   β   2        .     

 The  heat capacity  is
     C   v    =      ∂  ⟨  E  ⟩      ∂  T      =     1      k    B      T   2         ⟨  (  Δ  E   )   2    ⟩   .     

 In general, consider the  extensive variable   X  and  intensive variable   Y  where  X  and  Y  form a pair of  conjugate variables . In ensembles where  Y  is fixed (and  X  is allowed to fluctuate), then the average value of  X  will be:
    ⟨  X  ⟩  =  ±      ∂  ln  ⁡  Z      ∂  β  Y      .     

 The sign will depend on the specific definitions of the variables  X  and  Y . An example would be  X  = volume and  Y  = pressure. Additionally, the variance in  X  will be
     ⟨  (  Δ  X   )   2    ⟩   ≡   ⟨  (  X  −  ⟨  X  ⟩   )   2    ⟩   =      ∂  ⟨  X  ⟩      ∂  β  Y      =       ∂   2    ln  ⁡  Z      ∂  (  β  Y   )   2        .     

 In the special case of  entropy , entropy is given by
    S  ≡  −   k    B      ∑   s     P   s    ln  ⁡   P   s    =   k    B     (  ln  ⁡  Z  +  β  ⟨  E  ⟩  )  =     ∂     ∂  T      (   k    B     T  ln  ⁡  Z  )  =  −      ∂  A      ∂  T        
where  A  is the  Helmholtz free energy  defined as    A  =  U  −  TS  , where    U  =  ⟨  E  ⟩   is the total energy and  S  is the  entropy , so that
    A  =  ⟨  E  ⟩  −  T  S  =  −   k    B     T  ln  ⁡  Z  .     

 Furthermore, the heat capacity can be expressed as
     C    v     =  T      ∂  S      ∂  T      =  −  T       ∂   2    A      ∂   T   2        .     

   
### Partition functions of subsystems
  [   edit   ]   

 Suppose a system is subdivided into  N  sub-systems with negligible interaction energy, that is, we can assume the particles are essentially non-interacting. If the partition functions of the sub-systems are  ζ  1 ,  ζ  2 , ...,  ζ  N , then the partition function of the entire system is the  product  of the individual partition functions:
    Z  =   ∏    j  =  1     N     ζ   j    .     

 If the sub-systems have the same physical properties, then their partition functions are equal,  ζ  1  =  ζ  2  = ... =  ζ , in which case     Z  =   ζ   N    .     

 However, there is a well-known exception to this rule. If the sub-systems are actually  identical particles , in the  quantum mechanical  sense that they are impossible to distinguish even in principle, the total partition function must be divided by a  N ! ( N     factorial ):
    Z  =      ζ   N       N  !      .     

 This is to ensure that we do not "over-count" the number of microstates. While this may seem like a strange requirement, it is actually necessary to preserve the existence of a thermodynamic limit for such systems. This is known as the  Gibbs paradox . 

   
### Meaning and significance
  [   edit   ]   

 It may not be obvious why the partition function, as we have defined it above, is an important quantity. First, consider what goes into it. The partition function is a function of the temperature  T  and the microstate energies  E  1 ,  E  2 ,  E  3 , etc. The microstate energies are determined by other thermodynamic variables, such as the number of particles and the volume, as well as microscopic quantities like the mass of the constituent particles. This dependence on microscopic variables is the central point of statistical mechanics. With a model of the microscopic constituents of a system, one can calculate the microstate energies, and thus the partition function, which will then allow us to calculate all the other thermodynamic properties of the system. 

 The partition function can be related to thermodynamic properties because it has a very important statistical meaning. The probability  P s   that the system occupies microstate  s  is
     P   s    =     1    Z      e    −  β   E   s       .     

 Thus, as shown above, the partition function plays the role of a normalizing constant (note that it does  not  depend on  s ), ensuring that the probabilities sum up to one:
     ∑   s     P   s    =     1    Z      ∑   s     e    −  β   E   s       =     1    Z     Z  =  1.     

 This is the reason for calling  Z  the "partition function": it encodes how the probabilities are partitioned among the different microstates, based on their individual energies. Other partition functions for different ensembles divide up the probabilities based on other macrostate variables. As an example: the partition function for the  isothermal-isobaric ensemble , the  generalized Boltzmann distribution , divides up probabilities based on particle number, pressure, and temperature. The energy is replaced by the characteristic potential of that ensemble, the  Gibbs Free Energy . The letter  Z  stands for the  German  word  Zustandssumme , "sum over states". The usefulness of the partition function stems from the fact that the macroscopic  thermodynamic quantities  of a system can be related to its microscopic details through the derivatives of its partition function. Finding the partition function is also equivalent to performing a  Laplace transform  of the density of states function from the energy domain to the  β  domain, and the  inverse Laplace transform  of the partition function reclaims the state density function of energies. 

    
## Grand canonical partition function
  [   edit   ]   
    Main article:  Grand canonical ensemble  

 We can define a  grand canonical partition function  for a  grand canonical ensemble , which describes the statistics of a constant-volume system that can exchange both heat and particles with a reservoir. The reservoir has a constant temperature  T , and a  chemical potential   μ . 

 The grand canonical partition function, denoted by      𝒵     , is the following sum over  microstates 
     𝒵   (  μ  ,  V  ,  T  )  =   ∑   i    exp  ⁡   (       N   i    μ  −   E   i         k   B    T      )   .    
Here, each microstate is labelled by     i    , and has total particle number      N   i       and total energy      E   i      . This partition function is closely related to the  grand potential ,      Φ    G       , by the relation
    −   k    B     T  ln  ⁡   𝒵   =   Φ    G     =  ⟨  E  ⟩  −  T  S  −  μ  ⟨  N  ⟩  .    
This can be contrasted to the canonical partition function above, which is related instead to the  Helmholtz free energy . 

 The number of microstates in the grand canonical ensemble may be much larger than in the canonical ensemble, since here we consider not only variations in energy but also in particle number. Again, the utility of the grand canonical partition function is that it is related to the probability that the system is in state     i    :
     p   i    =     1     𝒵      exp  ⁡   (       N   i    μ  −   E   i         k   B    T      )   .     

 An important application of the grand canonical ensemble is in deriving exactly the statistics of a non-interacting many-body quantum gas ( Fermi–Dirac statistics  for fermions,  Bose–Einstein statistics  for bosons), however it is much more generally applicable than that. The grand canonical ensemble may also be used to describe classical systems, or even interacting quantum gases. 

 The grand partition function is sometimes written (equivalently) in terms of alternate variables as    [ 2 ]    
     𝒵   (  z  ,  V  ,  T  )  =   ∑    N   i       z    N   i      Z  (   N   i    ,  V  ,  T  )  ,    
where     z  ≡  exp  ⁡  (  μ  /   k    B     T  )     is known as the absolute  activity  (or  fugacity ) and     Z  (   N   i    ,  V  ,  T  )     is the canonical partition function. 

   
## See also
  [   edit   ]   
   Partition function (mathematics)

- Partition function (quantum field theory)

- Virial theorem

- Widom insertion method

## References
[edit]
 

- ↑       Klauder, John R.; Skagerstam, Bo-Sture (1985).  Coherent States: Applications in Physics and Mathematical Physics . World Scientific. pp.    71– 73.  ISBN      978-9971-966-52-2  .

- ↑       Baxter, Rodney J. (1982).  Exactly solved models in statistical mechanics . Academic Press Inc.  ISBN      9780120831807  .

 

- Huang, Kerson (1967).  Statistical Mechanics . New York: John Wiley & Sons.  ISBN      0-471-81518-7  .

- Isihara, A. (1971).  Statistical Physics . New York: Academic Press.  ISBN      0-12-374650-7  .

- Kelly, James J. (2002).  "Ideal Quantum Gases"   (PDF) .  Lecture notes .

- Landau, L. D.; Lifshitz, E. M. (1996).  Statistical Physics . Part 1 (3rd   ed.). Oxford: Butterworth-Heinemann.  ISBN      0-08-023039-3  .

- Vu-Quoc, L. (2008).  "Configuration integral (statistical mechanics)" . Archived from  the original  on April 28, 2012.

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
