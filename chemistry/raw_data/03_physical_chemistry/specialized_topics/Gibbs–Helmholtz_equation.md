# Gibbs–Helmholtz equation
Source: https://en.wikipedia.org/wiki/Gibbs%E2%80%93Helmholtz_equation

Thermodynamic equation
- Josiah Willard Gibbs developed the concept of Gibbs free energy, which plays a part in the equation  
 The  Gibbs–Helmholtz equation  is a  thermodynamic   equation  used to calculate changes in the  Gibbs free energy  of a system as a function of  temperature . It was originally presented in an 1882 paper entitled " Die Thermodynamik chemischer Vorgänge " by  Hermann von Helmholtz . It describes how the Gibbs free energy, which was presented originally by  Josiah Willard Gibbs , varies with temperature.    [ 1 ]     It was derived by  Helmholtz  first, and Gibbs derived it only 6 years later.    [ 2 ]     The attribution to Gibbs goes back to  Wilhelm Ostwald , who first translated  Gibbs' monograph  into German and promoted it in Europe.    [ 3 ]        [ 4 ]     

 The equation is:    [ 5 ]     

 \\left( \\frac{\\partial \\left( \\frac{G} {T} \\right) } {\\partial T} \\right)_p = - \\frac {H} {T^2},</math>"},"border colour":{"wt":"#50C878"},"background colour":{"wt":"#ECFCF4"}},"i":0}}]}'>
       (      ∂   (     G    T     )       ∂  T      )    p    =  −     H     T   2       ,     
 

 where  H  is the  enthalpy ,  T  the  absolute temperature  and  G  the  Gibbs free energy  of the system, all at constant  pressure   p . The equation states that the change in the  G/T  ratio at constant pressure as a result of an  infinitesimally  small change in temperature is a factor  H/T  2 . 

 Similar equations include    [ 6 ]     
 
  
    
     U  =  −   T   2      (     ∂     ∂  T         F    T     )    V       
  
     F  =  −   S   2      (     ∂     ∂  S         U    S     )    V       
   
 
     U  =  −   P   2      (     ∂     ∂  P         H    P     )    S       
     U     
     ↔  U  −  F  =  T  S     
     F     
     F  =  −   P   2      (     ∂     ∂  P         G    P     )    T        
 
  
     ↕  U  −  H  =  −  P  V     
  
     ↕  G  −  F  =  P  V     
   
 
     H  =  −   V   2      (     ∂     ∂  V         U    V     )    S       
     H     
     ↔  G  −  H  =  −  T  S     
     G     
     G  =  −   V   2      (     ∂     ∂  V         F    V     )    T        
 
  
     H  =  −   T   2      (     ∂     ∂  T         G    T     )    P       
  
     G  =  −   S   2      (     ∂     ∂  S         H    S     )    p       
   
  

    
## Chemical reactions and work
  [   edit   ]   

    Main article:  Thermochemistry  

 The typical applications of this equation are to  chemical reactions . The equation reads:    [ 7 ]     

        (      ∂  (  Δ   G   ⊖    /  T  )      ∂  T      )    p    =  −      Δ   H   ⊖        T   2           

 with Δ G  as the change in Gibbs energy due to reaction, and Δ H  as the  enthalpy of reaction  (often, but not necessarily, assumed to be independent of temperature). The  o  denotes the use of  standard states , and particularly the choice of a particular standard pressure (1 bar), to calculate Δ G  and Δ H . 

 Integrating with respect to  T  (again  p  is constant) yields: 

          Δ   G   ⊖    (   T   2    )      T   2       −      Δ   G   ⊖    (   T   1    )      T   1       =  Δ   H   ⊖     (     1     T   2       −     1     T   1       )       

 This equation quickly enables the calculation of the Gibbs free energy change for a chemical reaction at any temperature  T  2  with knowledge of just the  standard Gibbs free energy change of formation  and the  standard enthalpy change of formation  for the individual components. 

 Also, using the reaction isotherm equation,    [ 8 ]     that is 

          Δ   G   ⊖       T     =  −  R  ln  ⁡  K      

 which relates the Gibbs energy to a chemical  equilibrium constant , the  van 't Hoff equation  can be derived.    [ 9 ]     

 Since the change in a system's Gibbs energy is equal to the maximum amount of non-expansion work that the system can do in a process, the Gibbs–Helmholtz equation may be used to estimate how much non-expansion work can be done by a chemical process as a function of temperature.    [ 10 ]     For example, the capacity of rechargeable electric batteries can be estimated as a function of temperature using the Gibbs–Helmholtz equation.    [ 11 ]     

   
## Derivation
  [   edit   ]   

  
### Background
  [   edit   ]   

    Main articles:  Defining equation (physical chemistry) ,  Enthalpy , and  Thermodynamic potential  

 The definition of the Gibbs function is     H  =  G  +  S  T     where   H  is the enthalpy defined by:     H  =  U  +  p  V     

 Taking  differentials  of each definition to find    dH   and    dG  , then using the  fundamental thermodynamic relation  (always true for  reversible  or  irreversible   processes ):
    d  U  =  T    d  S  −  p    d  V    
where   S  is the  entropy ,   V  is  volume , (minus sign due to reversibility, in which    dU  = 0 : work other than pressure-volume may be done and is equal to   − pV  ) leads to the "reversed" form of the initial fundamental relation into a new master equation:
    d  G  =  −  S    d  T  +  V    d  p     

 This is the  Gibbs free energy  for a closed system. The Gibbs–Helmholtz equation can be derived by this second master equation, and the  chain rule  for  partial derivatives .    [ 5 ]     

 dG =  - S\\,dT + V\\,dp</math>\nfor the differential of ''G'', and remembering <math display=\"block\">H = G + T\\,S ,</math> one computes the differential of the ratio {{math|''G''/''T''}} by applying the [[product rule]] of [[Differentiation (mathematics)|differentiation]] in the version for differentials:\n<math display=\"block\">\\begin{align}\n  d\\left(\\frac{G}{T}\\right)\n    &= \\frac{T\\, dG - G\\, dT}{T^2} \n     = \\frac{T\\, (-S \\,dT + V \\, dp) - G\\, dT}{T^2} \\\\\n    &= \\frac{-T\\, S \\,dT -G\\,dT + T\\, V \\, dp}{T^2} \n     = \\frac{-(G + T\\,S)\\,dT + T\\, V \\, dp}{T^2} \\\\\n    &= \\frac{-H \\,dT + T\\,V\\,dp}{T^2} \n\\end{align}\\,\\!</math>\n\nTherefore, \n<math display=\"block\">d\\left(\\frac{G}{T}\\right) = -\\frac{H}{T^2}\\, dT + \\frac{V}{T}\\, dp \\,\\!</math>\n\nA comparison with the general expression for a total differential\n<math display=\"block\">d\\left(\\frac{G}{T}\\right) =\n  \\left( \\frac{\\partial(G/T)}{\\partial T} \\right)_p \\, dT\n  + \\left( \\frac{\\partial(G/T)}{\\partial p} \\right)_T \\, dp</math>\ngives the change of {{math|''G''/''T''}} with respect to {{mvar|T}} at constant [[pressure]] (i.e. when {{math|1=''dp'' = 0}}), the Gibbs–Helmholtz equation:\n<math display=\"block\">\\left( \\frac{\\partial(G/T)}{\\partial T} \\right)_p = -\\frac{H}{T^2} </math>"}},"i":0}}]}'>    Derivation 
 Starting from the equation
    d  G  =  −  S    d  T  +  V    d  p    
for the differential of  G , and remembering     H  =  G  +  T    S  ,     one computes the differential of the ratio    G / T   by applying the  product rule  of  differentiation  in the version for differentials:
       d   (     G    T     )     =      T    d  G  −  G    d  T      T   2       =      T    (  −  S    d  T  +  V    d  p  )  −  G    d  T      T   2             =      −  T    S    d  T  −  G    d  T  +  T    V    d  p      T   2       =      −  (  G  +  T    S  )    d  T  +  T    V    d  p      T   2             =      −  H    d  T  +  T    V    d  p      T   2                 

 Therefore, 
    d   (     G    T     )   =  −     H     T   2         d  T  +     V    T       d  p         

 A comparison with the general expression for a total differential
    d   (     G    T     )   =    (      ∂  (  G  /  T  )      ∂  T      )    p      d  T  +    (      ∂  (  G  /  T  )      ∂  p      )    T      d  p    
gives the change of    G / T   with respect to   T  at constant  pressure  (i.e. when    dp  = 0 ), the Gibbs–Helmholtz equation:
      (      ∂  (  G  /  T  )      ∂  T      )    p    =  −     H     T   2          
 

    
## Sources
  [   edit   ]   

    
      ↑       von Helmholtz, Hermann (1882). "Die Thermodynamik chemischer Vorgange".  Ber. KGL. Preuss. Akad. Wiss. Berlin .  I :  22– 39.

- ↑       Jensen, William B. (2016-01-27).  "Vignettes in the history of chemistry. 1. What is the origin of the Gibbs–Helmholtz equation?" .  ChemTexts .  2  (1): 1.  doi :  10.1007/s40828-015-0019-8  .  ISSN     2199-3793 .

- ↑     At the last paragraph on page 638, of 

Bancroft, W. D. (1927).   Review of: Thermodynamics for Students of Chemistry. By C. N. Hinshelwood  . The Journal of Physical Chemistry, 31, 635-638.

- ↑       Daub, Edward E. (December 1976).   "Gibbs phase rule: A centenary retrospect"  .  Journal of Chemical Education .  53  (12): 747.  doi : 10.1021/ed053p747 .  ISSN     0021-9584 .

- 1     2     Physical chemistry,  P. W. Atkins , Oxford University Press, 1978,   ISBN      0-19-855148-7

- ↑       Pippard, Alfred B. (1981). "5: Useful ideas".  Elements of classical thermodynamics: for advanced students of physics  (Repr   ed.). Cambridge: Univ. Pr.  ISBN      978-0-521-09101-5  .

- ↑     Chemical Thermodynamics, D.J.G. Ives, University Chemistry, Macdonald Technical and Scientific, 1971,   ISBN      0-356-03736-3

- ↑     Chemistry, Matter, and the Universe, R.E. Dickerson, I. Geis, W.A. Benjamin Inc. (USA), 1976,   ISBN      0-19-855148-7

- ↑     Chemical Thermodynamics, D.J.G. Ives, University Chemistry, Macdonald Technical and Scientific, 1971,   ISBN      0-356-03736-3

- ↑       Gerasimov, Ya (1978).  Physical Chemistry Volume 1  (1st   ed.). Moscow: MIR Publishers. p.   118.

- ↑       Gerasimov, Ya (1978).  Physical Chemistry Volume 2  (1st   ed.). Moscow: MIR Publishers. p.   497.

## External links
[edit]

- Gibbs–Helmholtz equation, by W. R. Salzman (2004) .

- Gibbs-Helmholtz Equation, by P. Mander (2013)
