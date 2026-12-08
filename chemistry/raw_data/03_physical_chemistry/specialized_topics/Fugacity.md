# Fugacity
Source: https://en.wikipedia.org/wiki/Fugacity

Effective partial pressure
- Graph showing the relationship between reduced pressure and the fugacity coefficient at various reduced temperatures.  
 In  thermodynamics , the  fugacity  of a  real gas  is an effective  partial pressure  which replaces the ideal partial pressure in an accurate computation of chemical equilibrium. It is equal to the pressure of an  ideal gas  which has the same temperature and molar  Gibbs free energy  ( chemical potential ) as the real gas.    [ 1 ]     

 Fugacities are determined experimentally or estimated from various models such as a  Van der Waals gas  that are closer to reality than an ideal gas. The real gas pressure and fugacity are related through the dimensionless  fugacity coefficient     [ 1 ]    
    φ  =     f    P     .     

 For an ideal gas, fugacity and pressure are equal, and so    φ  = 1 . Taken at the same temperature and pressure, the difference between the molar Gibbs free energies of a real gas and the corresponding ideal gas is equal to    RT  ln  φ  . 

 The fugacity is closely related to the  thermodynamic activity . For a gas, the activity is simply the fugacity divided by a reference pressure to give a  dimensionless quantity . This reference pressure is called the  standard state  and normally chosen as 1    atmosphere  or 1    bar . 

 Accurate calculations of  chemical equilibrium  for real gases should use the fugacity rather than the pressure. The thermodynamic condition for chemical equilibrium is that the total chemical potential of reactants is equal to that of products. If the chemical potential of each gas is expressed as a function of fugacity, the equilibrium condition may be transformed into the familiar  reaction quotient  form (or  law of mass action ) except that the pressures are replaced by fugacities. 

 For a condensed phase (liquid or solid) in equilibrium with its vapor phase, the chemical potential is equal to that of the vapor, and therefore the fugacity is equal to the fugacity of the vapor. This fugacity is approximately equal to the  vapor pressure  when the vapor pressure is not too high. 

    
## Pure substance
  [   edit   ]   
 Fugacity is closely related to the  chemical potential     μ  . In a pure substance,    μ   is equal to the  Gibbs energy   m</sub>"}},"i":0}}]}'/>  G  m   for a  mole  of the substance,    [ 2 ]       :    207      and
    d  μ  =  d   G    m     =  −   S    m     d  T  +   V    m     d  P  ,    
where    T   and    P   are the temperature and pressure,  m</sub>"}},"i":0}}]}'/>  V  m   is the  volume per mole  and  m</sub>"}},"i":0}}]}'/>  S  m   is the  entropy  per mole.    [ 2 ]       :    248      

  
### Gas
  [   edit   ]   
 For an  ideal gas  the  equation of state  can be written as 
     V    m      ideal     =      R  T     P     ,    
where    R   is the  ideal gas constant . The differential change of the chemical potential between two states of slightly different pressures but equal temperature (i.e.,   d T  = 0 ) is given by
    d  μ  =   V    m     d  P  =  R  T        d  P     P     =  R  T    d  ln  ⁡  P  ,    where  ln p  is the  natural logarithm  of p. 

 For real gases the equation of state will depart from the simpler one, and the result above derived for an ideal gas will only  be a good approximation provided that (a) the typical size of the  molecule  is negligible compared to the average distance between the individual molecules, and (b) 
the short range behavior of the inter-molecular potential can be neglected, i.e., when the molecules can be considered to rebound elastically off each other during molecular collisions. In other words, real gases behave like ideal gases at low pressures and high temperatures.    [ 3 ]     At moderately high pressures, attractive interactions between molecules reduce the pressure compared to the  ideal gas law ; and at very  high pressures, the sizes of the molecules are no longer negligible and repulsive forces between molecules increases the pressure. At low temperatures, molecules are more likely to stick together instead of rebounding elastically.    [ 4 ]     

 The ideal gas law can still be used to describe the behavior of a  real gas  if the pressure is replaced by a  fugacity     f  , defined so that
    d  μ  =  R  T    d  ln  ⁡  f    
and
     lim    P  →  0        f    P     =  1.    
That is, at low pressures    f   is the same as the pressure, so it has the same units as pressure. The ratio
    φ  =     f    P       
is called the  fugacity coefficient .    [ 2 ]       :    248–249      

 If a reference state is denoted by a zero superscript, then integrating the equation for the chemical potential gives
    μ  −   μ   0    =  R  T    ln  ⁡     f     P   0       ,    
Note this can also be expressed with     a  =  f  /   P   0      , a dimensionless quantity, called the   activity  .    [ 5 ]       :    37      

  Numerical example:   Nitrogen  gas (N 2 ) at 0   °C and a pressure of    P  = 100   atmospheres  (atm) has a fugacity of    f  = 97.03    atm.    [ 1 ]     This means that the molar Gibbs energy of real nitrogen at a pressure of 100 atm is equal to the molar Gibbs energy of nitrogen as an ideal gas at  97.03 atm . The fugacity coefficient is     ⁠   97.03 atm  /  100 atm   ⁠   = 0.9703 . 

 The contribution of nonideality to the molar Gibbs energy of a real gas is equal to    RT  ln  φ  . For nitrogen at 100   atm,  m</sub> = ''G''<sub>m,id</sub> + ''RT'' ln 0.9703"}},"i":0}}]}'/>  G  m  =  G  m,id  +  RT  ln 0.9703 , which is less than the ideal value  m,id</sub>"}},"i":0}}]}'/>  G  m,id   because of intermolecular attractive forces. Finally, the activity is just   97.03  without units. 

   
### Condensed phase
  [   edit   ]   
    See also:  Vapor–liquid equilibrium  
 The fugacity of a condensed phase (liquid or solid) is defined the same way as for a gas:
    d   μ    c     =  R  T    d  ln  ⁡   f    c       
and
     lim    P  →  0         f    c       P     =  1.    
It is difficult to measure fugacity in a condensed phase directly; but if the condensed phase is  saturated  (in equilibrium with the vapor phase), the chemical potentials of the two phases are equal ( c</sub> = ''μ''<sub>g</sub>"}},"i":0}}]}'/>  μ  c  =  μ  g  ). Combined with the above definition, this implies that 
     f    c     =   f    g     .     

 When calculating the fugacity of the compressed phase, one can generally assume the volume is constant. At constant temperature, the change in fugacity as the pressure goes from the saturation press  sat</sub>"}},"i":0}}]}'/>  P  sat   to   P  is
    ln  ⁡     f     f     s  a  t         =      V    m        R  T       ∫    P     s  a  t        P    d  p  =      V   (  P  −   P     s  a  t      )       R  T      .    
This fraction is known as the  Poynting factor . Using  sat</sub> = ''φ''<sub>sat</sub>&thinsp;''p''<sub>sat</sub>"}},"i":0}}]}'/>  f  sat  =  φ  sat     p  sat  , where  sat</sub>"}},"i":0}}]}'/>  φ  sat   is the fugacity coefficient,
    f  =   φ     s  a  t       P     s  a  t      exp  ⁡   (      V   (  P  −   P     s  a  t      )       R  T      )   .    
This equation allows the fugacity to be calculated using tabulated values for saturated vapor pressure. Often the pressure is low enough for the vapor phase to be considered an ideal gas, so the fugacity coefficient is approximately equal to 1.    [ 6 ]       :    345–346         [ 7 ]     

 Unless pressures are very high, the Poynting factor is usually small and the exponential term is near 1. Frequently, the fugacity of the pure liquid is used as a reference state when defining and using mixture activity coefficients. 

    
## Mixture
  [   edit   ]   
 The fugacity is most useful in mixtures. It does not add any new information compared to the chemical potential, but it has computational advantages. As the molar fraction of a component goes to zero, the chemical potential diverges but the fugacity goes to zero. In addition, there are natural reference states for fugacity (for example, an ideal gas makes a natural reference state for gas mixtures since the fugacity and pressure converge at low pressure).    [ 8 ]       :    141      

  
### Gases
  [   edit   ]   
 In a mixture of gases, the fugacity of each component    i   has a similar definition, with  partial molar quantities  instead of molar quantities (e.g.,  ''i''</sub>"}},"i":0}}]}'/>  G   i    instead of  m</sub>"}},"i":0}}]}'/>  G  m   and  ''i''</sub>"}},"i":0}}]}'/>  V   i    instead of  m</sub>"}},"i":0}}]}'/>  V  m  ):    [ 2 ]       :    262     
    d   G   i    =  R  T    d  ln  ⁡   f   i      
and
     lim    P  →  0         f   i       P   i       =  1  ,    
where  i</sub>''"}},"i":0}}]}'/>  P i    is the  partial pressure  of component    i  . The partial pressures obey  Dalton's law :
     P   i    =   y   i    P  ,    
where   P  is the total pressure and  i</sub>''"}},"i":0}}]}'/>  y i    is the  mole fraction  of the component (so the partial pressures add up to the total pressure). The fugacities commonly obey a similar law called the Lewis and Randall rule:
     f   i    =   y   i     f   i    ∗    ,    
where    f *       i      is the fugacity that component    i   would have if the entire gas had that composition at the same temperature and pressure. Both laws are expressions of an assumption that the gases behave independently.    [ 2 ]       :    264–265      

   
### Liquids
  [   edit   ]   
 In a liquid mixture, the fugacity of each component is equal to that of a vapor component in equilibrium with the liquid. In an  ideal solution , the fugacities obey the  Lewis-Randall rule :
     f   i    =   x   i     f   i    ∗    ,    
where  i</sub>''"}},"i":0}}]}'/>  x i    is the mole fraction in the liquid and    f    ∗    i      is the fugacity of the pure liquid phase. This is a good approximation when the component molecules have similar size, shape and polarity.    [ 2 ]       :    264,   269–270      

 In a dilute solution with two components, the component with the larger molar fraction (the  solvent ) may still obey  Raoult's law  even if the other component (the  solute ) has different properties. That is because its molecules experience essentially the same environment that they do in the absence of the solute. By contrast, each solute molecule is surrounded by solvent molecules, so it obeys a different law known as  Henry's law .    [ 9 ]       :    171      By Henry's law, the fugacity of the solute is proportional to its concentration. The constant of proportionality (a measured Henry's constant) depends on whether the concentration is represented by the mole fraction,  molality  or  molarity .    [ 2 ]       :    274      

    
## Temperature and pressure dependence
  [   edit   ]   
 The pressure dependence of fugacity (at constant temperature) is given by    [ 2 ]       :    260     
      (      ∂  ln  ⁡  f      ∂  P      )    T    =      V    m        R  T        
and is always positive.    [ 2 ]       :    260      

 The temperature dependence at constant pressure is
      (      ∂  ln  ⁡  f      ∂  T      )    P    =      Δ   H    m         R   T   2        ,    
where  m</sub>"}},"i":0}}]}'/> Δ H  m   is the change in molar  enthalpy  as the gas expands, liquid vaporizes, or solid sublimates into a vacuum.    [ 2 ]       :    262      Also, if the pressure is  0</sup>"}},"i":0}}]}'/>  P  0  , then
      (     ∂     ∂  T       (  T  ln  ⁡     f     P   0       )   )    P    =  −      S    m       R     <  0.    
Since the temperature and entropy are positive,  0</sup>}}"}},"i":0}}]}'/> ln    ⁠    f   /   P  0    ⁠    decreases with increasing temperature.    [ 10 ]     

   
## Measurement
  [   edit   ]   
 The fugacity can be deduced from measurements of volume as a function of pressure at constant temperature. In that case,
    ln  ⁡  φ  =     1     R  T       ∫   0    p     (   V   m    −   V    m       i  d  e  a  l      )   d  P  .    
This integral can also be calculated using an equation of state.    [ 2 ]       :    251–252      

 The integral can be recast in an alternative form using the  compressibility factor 
    Z  =      P   V    m         R  T      .    
Then
    ln  ⁡  φ  =   ∫   0    P        Z  −  1     P     d  P  .    
This is useful because of the  theorem of corresponding states : If the pressure and temperature at the  critical point  of the gas are  c</sub>"}},"i":0}}]}'/>  P  c   and  c</sub>"}},"i":0}}]}'/>  T  c  , we can define  reduced properties   r</sub> = {{sfrac|''P''|''P''<sub>c</sub>}}"}},"i":0}}]}'/>  P  r  =    ⁠    P   /   P  c    ⁠    and  r</sub> = {{sfrac|''T''|''T''<sub>c</sub>}}"}},"i":0}}]}'/>  T  r  =    ⁠    T   /   T  c    ⁠   . Then, to a good approximation, most gases have the same value of    Z   for the same reduced temperature and pressure. However, in  geochemical  applications, this principle ceases to be accurate at pressures where  metamorphism  occurs.    [ 11 ]       :    247      

 For a gas obeying the  van der Waals equation , the explicit formula for the fugacity coefficient is
    R  T  ln  ⁡  φ  =      R  T  b       V    m     −  b      −      2  a      V    m        −  R  T  ln  ⁡   (  1  −      a  (   V    m     −  b  )      R  T   V    m     2        )     
This formula is based on the molar volume.  Since the pressure and the molar volume are related through the equation of state; a typical procedure would be to choose a volume, calculate the corresponding pressure, and then evaluate the right-hand side of the equation.    [ 12 ]     

   
## History
  [   edit   ]   
 The word  fugacity  is derived from the Latin  fugere , to flee. In the sense of an "escaping tendency", it was introduced to thermodynamics in 1901 by the American chemist  Gilbert N. Lewis  and popularized in an influential textbook by Lewis and  Merle Randall ,  Thermodynamics and the Free Energy of Chemical Substances , in 1923.    [ 13 ]     The "escaping tendency" referred to the flow of matter between phases and played a similar role to that of temperature in heat flow.    [ 14 ]        [ 15 ]       :    177      

 At the time of Lewis' 1901 paper,  physical chemistry  was primarily based on inexact gas pressure laws, involving vapor pressures and partial pressures. By replacing these gas pressures with fugacity, Lewis preserved these laws’ mathematical simplicity while accounting for real-world deviations. Historians argue    [ 16 ]        [ 17 ]     that Lewis, a young scientist aware of  Josiah Willard Gibbs ’ rigorous but abstract thermodynamics (including  chemical potential ), sought to reform the prevailing experimental framework with exact equations that retained practical utility. Although Lewis’ 1901 paper omitted Gibbs’ formalism entirely, his later works explicitly linked fugacity to chemical potential. 

   
## See also
  [   edit   ]   
    
   Electrochemical potential

- Excess chemical potential

- Fugacity capacity

- Multimedia fugacity model

- Thermodynamic equilibrium

## References
[edit]
 

- 1     2     3       Atkins, Peter; De Paula, Julio (2006).    Atkins' Physical Chemistry    (8th   ed.). W. H. Freeman. pp.    111–2 .  ISBN      9780716787594  .

- 1     2     3     4     5     6     7     8     9     10     11       Ott, J. Bevan; Boerio-Goates, Juliana (2000).  Chemical thermodynamics: Principles and applications . London, UK: Academic Press.  ISBN      9780080500980  .

- ↑       Zumdahl, Steven S.; Zumdahl, Susan A (2012).    Chemistry   : an atoms first approach   . Bellmont, CA: Brooks/Cole, CENGAGE Learning. p.    309 .  ISBN      9780840065322  .

- ↑       Clugston, Michael; Flemming, Rosalind (2000).  Advanced chemistry . Oxford: Univ. Press. p.   122.  ISBN      9780199146338  .

- ↑       Zhu, Chen; Anderson, Greg (2002).  Environmental applications of geochemical modeling . Cambridge: Cambridge Univ. Press.  ISBN      9780521005777  .

- ↑       Matsoukas, Themis (2013).  Fundamentals of chemical engineering thermodynamics   : with applications to chemical processes . Upper Saddle River, NJ: Prentice Hall.  ISBN      9780132693066  .

- ↑       Prausnitz, John M.; Lichtenthaler, Rudiger N.; Azevedo, Edmundo Gomes de (1998-10-22).  Molecular Thermodynamics of Fluid-Phase Equilibria . Pearson Education. pp.    40– 43.  ISBN      9780132440509  .

- ↑       O'Connell, J. P.; Haile, J. M. (2005).  Thermodynamics: Fundamentals for Applications . Cambridge University Press.  ISBN      9781139443173  .

- ↑       Atkins, Peter; Paula, Julio de (2002).    Physical chemistry    (7th   ed.). New York: W.H. Freeman.  ISBN      9780716735397  .

- ↑       Franses, Elias I. (2014).  Thermodynamics with chemical engineering applications . Cambridge University Press. p.   248.  ISBN      9781107069756  .    Note that Equations 9.24 and 9.25 left out  0</sup>"}},"i":0}}]}'/>  p  0   in substituting from Equation 9.6. This error is corrected in the above equation.

- ↑       Anderson, Greg M.; Crerar, David A. (1993).  Thermodynamics in Geochemistry: The Equilibrium Model . Oxford University Press.  ISBN      9780195345094  .

- ↑       David, Carl W. (2015).  "Fugacity Examples 2: The fugacity of a "hard-sphere" semi-ideal gas and the van der Waals gas" .  Chemistry Education Materials .  91 .

- ↑       Lewis, Gilbert Newton (June 1901).   "The law of physico-chemical change"  .  Proceedings of the American Academy of Arts and Sciences .  37  (3):  49– 69.  doi : 10.2307/20021635 .  JSTOR     20021635 .      ; the term "fugacity" is coined on p. 54.

- ↑       Lewis, Gilbert Newton (1900).   "A new conception of thermal pressure and a theory of solutions"  .  Proceedings of the American Academy of Arts and Sciences .  36  (9):  145– 168.  doi : 10.2307/20020988 .  JSTOR     20020988 .    The term "escaping tendency" is introduced on p. 148, where it is represented by the Greek letter   ψ ;   ψ  is defined for ideal gases on p. 156.

- ↑       Anderson, Greg (2017).  Thermodynamics of Natural Systems: Theory and Applications in Geochemistry and Environmental Science . Cambridge University Press.  ISBN      9781107175211  .

- ↑        Physical chemistry from Ostwald to Pauling . p.   68.  ISBN      9780691026145  .

- ↑        Cathedrals Of Science The Personalities And Rivalries That Made Modern Chemistry . pp.    43– 51.  ISBN      9780195321340  .

## Further reading
[edit]
 

- Anderson, Greg M.; Crerar, David A. (1993).  Thermodynamics in Geochemistry: The Equilibrium Model . Oxford University Press.  ISBN      9780195345094  .

- Mackay, Don (2011). "The fugacity approach to mass transport and MTCs". In Thibodeaux, Louis J.; Mackay, Donald (eds.).    Handbook of chemical mass transport in the environment   . Boca Raton, FL: CRC Press. pp.    43 –50.  ISBN      9781420047561  .

- Mackay, Don; Arnot, Jon A. (14 April 2011). "The Application of Fugacity and Activity to Simulating the Environmental Fate of Organic Contaminants".  Journal of Chemical & Engineering Data .  56  (4):  1348– 1355.  doi : 10.1021/je101158y .  hdl :  2027.42/143615  .

## External links
[edit]

### Video lectures
[edit]

- Thermodynamics, University of Colorado-Boulder, 2011
   Introduction to fugacity: Where did it come from?

- What is fugacity?

- What is fugacity in mixtures?
