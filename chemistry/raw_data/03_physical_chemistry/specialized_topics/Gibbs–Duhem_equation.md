# Gibbs–Duhem equation
Source: https://en.wikipedia.org/wiki/Gibbs%E2%80%93Duhem_equation

Equation in thermodynamics
- Josiah Willard Gibbs  
 In  thermodynamics , the  Gibbs–Duhem equation  describes the relationship between changes in  chemical potential  for components in a  thermodynamic system :    [ 1 ]     

      ∑    i  =  1     I     N   i     d    μ   i    =  −  S   d   T  +  V   d   p     

 where      N   i       is the number of  moles  of component     i  ,   d    μ   i       the  infinitesimal  increase in chemical potential for this component,     S     the  entropy ,     T     the  absolute temperature ,     V      volume  and     p     the  pressure .     I     is the number of different components in the system. This equation shows that in thermodynamics  intensive properties  are not independent but related, making it a mathematical statement of the  state postulate . When pressure and temperature are variable, only     I  −  1     of     I     components have independent values for chemical potential and  Gibbs' phase rule  follows. 

 The Gibbs−Duhem equation applies to homogeneous thermodynamic systems. It does not apply to inhomogeneous systems such as small thermodynamic systems,    [ 2 ]     systems subject to long-range forces like electricity and gravity,    [ 3 ]        [ 4 ]     or to fluids in porous media.    [ 5 ]     

 The equation is named after  Josiah Willard Gibbs  and  Pierre Duhem .  

    
## Derivation
  [   edit   ]   

 The Gibbs–Duhem equation follows from assuming the system can be scaled in amount perfectly. Gibbs derived the relationship based on the  thought experiment  of varying the  amount of substance  starting from zero, keeping its nature and state the same.    [ 3 ]     

 Mathematically, this means the internal energy     U     scales with its extensive variables as follows:    [ 6 ]    
    U  (  λ  S  ,  λ  V  ,  λ   N   1    ,  λ   N   2    ,  …  )  =  λ  U  (  S  ,  V  ,   N   1    ,   N   2    ,  …  )    
where     S  ,  V  ,   N   1    ,   N   2    ,  …     are all of the extensive variables of system: entropy, volume, and particle numbers. The  internal energy  is thus a  first-order homogenous function . Applying  Euler's homogeneous function theorem , one finds the following relation: 

     U  =  T  S  −  p  V  +   ∑    i  =  1     I     μ   i     N   i       

 Taking the total differential, one finds 

      d   U  =  T   d   S  +  S   d   T  −  p   d   V  −  V   d   p  +   ∑    i  =  1     I     μ   i     d    N   i    +   ∑    i  =  1     I     N   i     d    μ   i       

 From both sides one can subtract the  fundamental thermodynamic relation ,
     d   U  =  T   d   S  −  p   d   V  +   ∑    i  =  1     I     μ   i     d    N   i       

 yielding the Gibbs–Duhem equation    [ 6 ]     

     0  =  S   d   T  −  V   d   p  +   ∑    i  =  1     I     N   i     d    μ   i    .     

   
## Applications
  [   edit   ]   
 By normalizing the above equation by the extent of a system, such as the total number of moles, the Gibbs–Duhem equation provides a relationship between the intensive variables of the system. For a simple system with     I     different components, there will be     I  +  1     independent parameters or "degrees of freedom". For example, if we know a gas cylinder filled with pure nitrogen is at room temperature (298   K) and 25   MPa, we can determine the fluid density (258   kg/m 3 ), enthalpy (272   kJ/kg), entropy (5.07   kJ/kg⋅K) or any other intensive thermodynamic variable.    [ 7 ]     If instead the cylinder contains a nitrogen/oxygen mixture, we require an additional piece of information, usually the ratio of oxygen-to-nitrogen. 

 If multiple phases of matter are present, the chemical potentials across a phase boundary are equal.    [ 8 ]     Combining expressions for the Gibbs–Duhem equation in each phase and assuming systematic equilibrium (i.e. that the temperature and pressure is constant throughout the system), we recover the  Gibbs' phase rule . 

 One particularly useful expression arises when considering binary solutions.    [ 9 ]     At constant P ( isobaric ) and T ( isothermal ) it becomes: 

     0  =   N   1     d    μ   1    +   N   2     d    μ   2       

 or, normalizing by total number of moles in the system      N   1    +   N   2    ,     substituting in the definition of  activity coefficient      γ     and using the identity      x   1    +   x   2    =  1    :    [ 10 ]     

     0  =   x   1     d   ln  ⁡  (   γ   1    )  +   x   2     d   ln  ⁡  (   γ   2    )     

 This equation is instrumental in the calculation of thermodynamically consistent and thus more accurate expressions for the  vapor pressure  of a binary mixture from limited experimental data. One can develop this further to the  Duhem–Margules equation  which relates to vapor pressures directly. 

   
## Ternary and multicomponent solutions and mixtures
  [   edit   ]   

  Lawrence Stamper Darken  has shown that the Gibbs–Duhem equation can be applied to the determination of chemical potentials of components from a multicomponent system from experimental data regarding the chemical potential       G   2    ¯      of only one component (here component 2) at all compositions. He has deduced the following relation    [ 11 ]     

       G   2    ¯   =  G  +  (  1  −   x   2    )    (      ∂  G      ∂   x   2        )        x   1       x   3            

 x i , amount (mole) fractions of components. 

 Making some rearrangements and dividing by (1 – x 2 ) 2  gives: 

        G     (  1  −   x   2     )   2        +     1     1  −   x   2          (      ∂  G      ∂   x   2        )        x   1       x   3         =       G   2    ¯      (  1  −   x   2     )   2           

 or 

       (   𝔡      G        1  −   x   2         𝔡    x   2           )        x   1       x   3         =       G   2    ¯      (  1  −   x   2     )   2           

 or  

       (         ∂  G      1  −   x   2           ∂   x   2        )        x   1       x   3         =       G   2    ¯      (  1  −   x   2     )   2           as formatting variant 

 The derivative with respect to one  mole fraction  x 2  is taken at constant ratios of amounts (and therefore of mole fractions) of the other components of the solution representable in a diagram like  ternary plot . 

 The last equality can be integrated from      x   2    =  1     to      x   2       gives: 

     G  −  (  1  −   x   2    )   lim     x   2    →  1        G     1  −   x   2        =  (  1  −   x   2    )   ∫   1     x   2           G   2    ¯      (  1  −   x   2     )   2        d   x   2       

 Applying  l'Hôpital's rule  gives: 

      lim     x   2    →  1        G     1  −   x   2        =   lim     x   2    →  1       (      ∂  G      ∂   x   2        )        x   1       x   3         .     

 This becomes further: 

      lim     x   2    →  1        G     1  −   x   2        =  −   lim     x   2    →  1           G   2    ¯   −  G      1  −   x   2        .     

 Express the mole fractions of component 1 and 3 as functions of component 2 mole fraction and binary mole ratios: 

      x   1    =      1  −   x   2        1  +      x   3       x   1             
     x   3    =      1  −   x   2        1  +      x   1       x   3              

 and the sum of partial molar quantities 

     G  =   ∑    i  =  1     3     x   i      G   i    ¯   ,     

 gives  

     G  =   x   1    (    G   1    ¯    )     x   2    =  1     +   x   3    (    G   3    ¯    )     x   2    =  1     +  (  1  −   x   2    )   ∫   1     x   2           G   2    ¯      (  1  −   x   2     )   2        d   x   2       

     (    G   1    ¯    )     x   2    =  1        and     (    G   3    ¯    )     x   2    =  1        are constants which can be determined from the binary systems 1_2 and 2_3. These constants can be obtained from the previous equality by putting the complementary mole fraction x 3  = 0 for x 1  and vice versa. 

 Thus  

     (    G   1    ¯    )     x   2    =  1     =  −    (   ∫   1    0         G   2    ¯      (  1  −   x   2     )   2        d   x   2    )      x   3    =  0        

 and  

     (    G   3    ¯    )     x   2    =  1     =  −    (   ∫   1    0         G   2    ¯      (  1  −   x   2     )   2        d   x   2    )      x   1    =  0        

 The final expression is given by substitution of these constants into the previous equation: 

     G  =  (  1  −   x   2    )    (   ∫   1     x   2           G   2    ¯      (  1  −   x   2     )   2        d   x   2    )        x   1       x   3         −   x   1      (   ∫   1    0         G   2    ¯      (  1  −   x   2     )   2        d   x   2    )      x   3    =  0     −   x   3      (   ∫   1    0         G   2    ¯      (  1  −   x   2     )   2        d   x   2    )      x   1    =  0        

   
## See also
  [   edit   ]   
   Margules activity model

- Darken's equations

- Gibbs–Helmholtz equation

## References
[edit]
 

- ↑       Perrot, Pierre (1998).  A to Z of Thermodynamics . Oxford: Oxford University Press.  ISBN      978-0-19-856556-7  .

- ↑       Stephenson, J. (1974). "Fluctuations in Particle Number in a Grand Canonical Ensemble of Small Systems".  American Journal of Physics .  42  (6):  478– 481.  doi : 10.1119/1.1987755 .

- 1     2       Sørensen, Torben Smith; Compañ, Vicente (1997).   "On the Gibbs-Duhem equation for thermodynamic systems of mixed Euler order with special reference to gravitational and nonelectroneutral systems"  .  Electrochimica Acta .  42  (4):  639– 649.  doi : 10.1016/S0013-4686(96)00209-5 .

- ↑       Dunning-Davies, J. (1983).   "Extensivity and the Gibbs-Duhem equation"  .  Physics Letters A .  97  (8):  327– 328.  doi : 10.1016/0375-9601(83)90653-9 .

- ↑       Brochard, Laurent; Honório, Túlio (2020).  "Revisiting thermo-poro-mechanics under adsorption: Formulation without assuming Gibbs-Duhem equation" .  International Journal of Engineering Science .  152  103296.  doi : 10.1016/j.ijengsci.2020.103296 .

- 1     2        Callen, Herbert B.  (1985).  Thermodynamics and an Introduction to Thermostatistics  (2nd   ed.). New York: John Wiley & Sons. pp.    61– 62.  ISBN      978-0-471-86256-7  .

- ↑     Calculated using  REFPROP : NIST Standard Reference Database 23, Version 8.0

- ↑      Fundamentals of Engineering Thermodynamics, 3rd Edition  Michael J. Moran and Howard N. Shapiro, p. 710   ISBN      0-471-07681-3

- ↑      The Properties of Gases and Liquids, 5th Edition  Poling, Prausnitz and O'Connell, p. 8.13,   ISBN      0-07-011682-2

- ↑       Stølen, Svein; Grande, Tor; Allan, Neil L. (2008).  Chemical Thermodynamics of Materials: Macroscopic and Microscopic Aspects  (Transferred to digital print   ed.). Chichester: Wiley. p.   79.  ISBN      978-0-471-49230-6  .

- ↑       Darken, L. S (1950). "Application of the Gibbs-Duhem Equation to Ternary and Multicomponent Systems".  Journal of the American Chemical Society .  72  (7):  2909– 2914.  doi : 10.1021/ja01163a030 .

## External links
[edit]

- J. Phys. Chem. Gokcen 1960

- A lecture from www.chem.neu.edu

- A lecture from www.chem.arizona.edu

- Encyclopædia Britannica entry
