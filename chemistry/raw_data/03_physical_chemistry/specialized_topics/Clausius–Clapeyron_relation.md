# Clausius–Clapeyron relation
Source: https://en.wikipedia.org/wiki/Clausius%E2%80%93Clapeyron_relation

Relation between vapour pressure and temperature
- "Clapeyron equation" and "Clapeyron's equation" redirect here. For a state equation, see  ideal gas law . 

 The  Clausius–Clapeyron relation , in  chemical thermodynamics , specifies the temperature dependence of pressure, most importantly  vapor pressure , at a discontinuous  phase transition  between two  phases  of a single constituent. It is named after  Rudolf Clausius     [ 1 ]     and  Benoît Paul Émile Clapeyron .    [ 2 ]     However, this relation was in fact originally derived by  Sadi Carnot  in his   Reflections on the Motive Power of Fire  , which was published in 1824 but largely ignored until it was rediscovered by Clausius, Clapeyron, and  Lord Kelvin  decades later.    [ 3 ]     Kelvin said of Carnot's argument that "nothing in the whole range of Natural Philosophy is more remarkable than the establishment of general laws by such a process of reasoning."    [ 4 ]     

 Kelvin and his brother  James Thomson  confirmed the relation experimentally in 1849–50, and it was historically important as a very early successful application of theoretical thermodynamics.    [ 5 ]     Its relevance to meteorology and  climatology  is the increase of the water-holding capacity of the atmosphere by about 7% for every 1   °C (1.8   °F) rise in temperature. 

    
## Definition
  [   edit   ]   
  
### Exact Clapeyron equation
  [   edit   ]   
 On a  pressure – temperature  ( P – T ) diagram, for any phase change the line separating the two phases is known as the  coexistence curve . The Clapeyron relation    [ 6 ]        [ 7 ]        [    verification needed    ]   gives the  slope  of the  tangents  to this curve. Mathematically,
         d   P       d   T      =     L     T    Δ  v      =      Δ  s      Δ  v      ,    
where      d   P  /   d   T     is the slope of the tangent to the  coexistence curve  at any point,     L     is the molar change in enthalpy ( latent heat , the amount of energy absorbed in the transformation),     T     is the  temperature ,     Δ  v     is the  molar volume  change of the phase transition, and     Δ  s     is the  molar entropy  change of the phase transition. Alternatively, the specific values may be used instead of the molar ones. 

   
### Clausius–Clapeyron equation
  [   edit   ]   
 The Clausius–Clapeyron equation    [ 8 ]       :    509      applies to vaporization of liquids where vapor follows  ideal gas law  using the  ideal gas constant      R     and liquid volume is neglected as being much smaller than vapor volume  V . It is often used to calculate vapor pressure of a liquid.    [ 9 ]     

          d   P       d   T      =      P  L       T   2    R      ,     

     v  =     1    n     =     V    N     =      R  T     P     .     

 where  N  is the  amount of substance  and  n  is the  number density .
The equation expresses this in a more convenient form just in terms of the latent heat, for moderate temperatures and pressures. 

    
## Derivations
  [   edit   ]   
     A typical  phase diagram . The dotted green line gives the  anomalous behavior of water . The Clausius–Clapeyron relation can be used to find the relationship between pressure and temperature along  phase boundaries .  

  
### Derivation from Gibbs–Duhem relation
  [   edit   ]   

 Suppose two phases,     α     and     β    , are in contact and at equilibrium with each other. Their chemical potentials are related by
     μ   α    =   μ   β    .     

 Furthermore, along the  coexistence curve ,
     d    μ   α    =   d    μ   β    .     

 One may therefore use the  Gibbs–Duhem  relation
     d   μ  =  M  (  −  s     d   T  +  v     d   P  )    
(where     s     is the specific  entropy ,     v     is the  specific volume , and     M     is the  molar mass ) to obtain
    −  (   s   β    −   s   α    )     d   T  +  (   v   β    −   v   α    )     d   P  =  0.     

 Rearrangement gives
         d   P       d   T      =       s   β    −   s   α         v   β    −   v   α        =      Δ  s      Δ  v      ,     

 from which the derivation of the Clapeyron equation continues as in  the previous section . 

   
### Ideal gas approximation at low temperatures
  [   edit   ]   

 When the  phase transition  of a substance is between a  gas phase  and a condensed phase ( liquid  or  solid ), and occurs at temperatures much lower than the  critical temperature  of that substance, the  specific volume  of the gas phase      v    g        greatly exceeds that of the condensed phase      v    c       . Therefore, one may approximate
    Δ  v  =   v    g      (  1  −      v    c        v    g        )   ≈   v    g       
at low  temperatures . If  pressure  is also low, the gas may be approximated by the  ideal gas law , so that
     v    g     =      R  T     P     ,     

 where     P     is the pressure,     R     is the  specific gas constant , and     T     is the temperature. Substituting into the Clapeyron equation
         d   P       d   T      =     L     T    Δ  v      ,    
we can obtain the  Clausius–Clapeyron equation     [ 8 ]       :    509     
         d   P       d   T      =      P  L       T   2    R        
for low temperatures and pressures,    [ 8 ]       :    509      where     L     is the  specific latent heat  of the substance. Instead of the specific, corresponding molar values (i.e.     L     in kJ/mol and   R  = 8.31   J/(mol⋅K)) may also be used. 

 Let     (   P   1    ,   T   1    )     and     (   P   2    ,   T   2    )     be any two points along the  coexistence curve  between two phases     α     and     β    . In general,     L     varies between any two such points, as a function of temperature. But if     L     is approximated as constant,
         d   P     P     ≅     L    R          d   T      T   2       ,    
     ∫    P   1       P   2           d   P     P     ≅     L    R      ∫    T   1       T   2           d   T      T   2       ,    
    ln  ⁡  P   |    P  =   P   1        P   2      ≅  −     L    R     ⋅         1    T     |     T  =   T   1        T   2      ,    
or    [ 10 ]       :    672         [ 11 ]    
    ln  ⁡      P   2       P   1       ≅  −     L    R      (     1     T   2       −     1     T   1       )   .     

 These last equations are useful because they relate  equilibrium  or  saturation vapor pressure  and temperature to the latent heat of the phase change  without  requiring specific-volume data. For instance, for water near its  normal boiling point , with a molar enthalpy of vaporization of 40.7   kJ/mol and   R  = 8.31   J/(mol⋅K),
     P    vap     (  T  )  ≅  1      bar   ⋅  exp  ⁡   [  −      40    700      K      8.31      (     1    T     −     1     373      K       )   ]   .     

   
### Clapeyron's derivation
  [   edit   ]   
 In the original work by Clapeyron, the following argument is advanced.    [ 12 ]    
Clapeyron considered a Carnot process of saturated water vapor with horizontal isobars. As the pressure is a function of temperature alone, the isobars are also isotherms. If the process involves an infinitesimal amount of water,      d   x    , and an infinitesimal difference in temperature      d   T    , the heat absorbed is
    Q  =  L     d   x  ,    
and the corresponding work is
    W  =       d   p       d   T         d   T  (   V  ″   −   V  ′   )  ,    
where      V  ″   −   V  ′      is the difference between the volumes of      d   x     in the liquid phase and vapor phases.
The ratio     W  /  Q     is the efficiency of the Carnot engine,      d   T  /  T    . 1/T</math> was simply called the ''Carnot function'' and was not known in this form. Clausius determined the form 30 years later and added his name to the eponymous Clausius–Clapeyron relation."}},"i":0}}]}'>   [ a ]     Substituting and rearranging gives
         d   p       d   T      =     L     T  (   v  ″   −   v  ′   )      ,    
where lowercase      v  ″   −   v  ′      denotes the change in  specific volume  during the transition. 

    
## Applications
  [   edit   ]   

  
### Chemistry and chemical engineering
  [   edit   ]   
 For transitions between a gas and a condensed phase with the approximations described above, the expression may be rewritten as     [ 7 ]    
    ln  ⁡   (      P   1       P   0       )   =     L    R      (     1     T   0       −     1     T   1       )     
where      P   0    ,   P   1       are the pressures at temperatures      T   0    ,   T   1       respectively and     R     is the  ideal gas constant . For a liquid–gas transition,     L     is the  molar latent heat  (or  molar enthalpy ) of  vaporization ; for a solid–gas transition,     L     is the molar latent heat of  sublimation . If the latent heat is known, then knowledge of one point on the  coexistence curve , for instance (1   bar, 373   K) for water, determines the rest of the curve. Conversely, the relationship between     ln  ⁡  P     and     1  /  T     is linear, and so  linear regression  is used to estimate the latent heat. 

   
### Meteorology and climatology
  [   edit   ]   
  Atmospheric   water vapor  drives many important  meteorologic  phenomena (notably,  precipitation ), motivating interest in its  dynamics . The Clausius–Clapeyron equation for water vapor under typical atmospheric conditions (near  standard temperature and pressure ) is         d    e    s          d   T      =       L    v     (  T  )   e    s          R    v      T   2        ,    where 

 e_\\text{s}</math> is [[saturation vapor pressure]],"},"2":{"wt":" <math>T</math> is [[temperature]],"},"3":{"wt":" <math>L_\\text{v}</math> is the [[specific latent heat]] of [[evaporation]] of water, and"},"4":{"wt":" <math>R_\\text{v}</math> is the [[gas constant]] of water vapor."}},"i":0}}]}'>          e    s        is  saturation vapor pressure ,
- T     is  temperature ,
- L    v        is the  specific latent heat  of  evaporation  of water, and
- R    v        is the  gas constant  of water vapor.

The temperature dependence of the latent heat Lv(T) can be neglected in this application. The August–Roche–Magnus formula provides a solution under that approximation:[13][14]
es(T)=6.1094exp⁡(17.625TT+243.04),
where es is in hPa and T is in degrees Celsius (whereas everywhere else on this page, T is an absolute temperature in units of kelvin).

The above formula is also sometimes called the Magnus or Magnus–Tetens approximation, though this attribution is historically inaccurate;[15] see also the discussion of the accuracy of different approximating formulae for saturation vapour pressure of water.

Under typical atmospheric conditions, the denominator in the exponent T+243.04 depends weakly on T. Therefore, the August–Roche–Magnus formula implies that saturation vapor pressure changes approximately exponentially with temperature under typical atmospheric conditions, and hence the water-holding capacity of the atmosphere increases by about 7% for every 1 °C rise in temperature.[16]

## Example
[edit]

One of the uses of this equation is to determine if a phase transition will occur in a given situation. Consider the question of how much pressure is needed to melt ice at a temperature ΔT below 0 °C. Note that water is unusual in that its change in volume upon melting is negative. We can assume
ΔP=LTΔvΔT,
and substituting in
L = 3.34 \\times 10^5~\\mathrm{J/kg}</math> (latent heat of fusion for water),\n"},"2":{"wt":" <math>T = 273 \\, \\mathrm{K}</math> (absolute temperature in [[kelvin]]s),\n"},"3":{"wt":" <math>\\Delta v = -9.05 \\times 10^{-5}~\\mathrm{m^3 / kg}</math> (change in specific volume from solid to liquid),\n"}},"i":0}}]}'>
- L  =  3.34  ×  1   0   5         J  /  k  g       (latent heat of fusion for water),
- T  =  273     K      (absolute temperature in  kelvins ),
- Δ  v  =  −  9.05  ×  1   0    −  5           m   3    /  k  g       (change in specific volume from solid to liquid),

we obtain
ΔPΔT=−13.5 MPa/K.

To provide a rough example of how much pressure this is, to melt ice at −7 °C (the temperature many ice skating rinks are set at) would require balancing a small car on an area around 1cm2. This shows that ice skating cannot be simply explained by pressure-caused melting point depression, and in fact the mechanism is quite complex.[17]

## Second derivative
[edit]

While the Clausius–Clapeyron relation gives the slope of the coexistence curve, it does not provide any information about its curvature or second derivative. The second derivative of the coexistence curve of phases 1 and 2 is given by[18]
d2PdT2=1v2−v1[cp2−cp1T−2(v2α2−v1α1)dPdT]+1v2−v1[(v2κT2−v1κT1)(dPdT)2],
where subscripts 1 and 2 denote the different phases, cp is the specific heat capacity at constant pressure, α=(1/v)(dv/dT)P is the thermal expansion coefficient, and κT=−(1/v)(dv/dP)T is the isothermal compressibility.

## See also
[edit]

- Van 't Hoff equation

- Antoine equation

- Lee–Kesler method

## References
[edit]
 

- ↑       Clausius, R. (1850).  "Ueber die bewegende Kraft der Wärme und die Gesetze, welche sich daraus für die Wärmelehre selbst ableiten lassen"   [ On the motive power of heat and the laws which can be deduced therefrom regarding the theory of heat ] .  Annalen der Physik  (in German).  155  (4):  500– 524.  Bibcode : 1850AnP...155..500C .  doi : 10.1002/andp.18501550403 .  hdl :  2027/uc1.$b242250  .

- ↑       Clapeyron, M. C. (1834).  "Mémoire sur la puissance motrice de la chaleur" .   Journal de l'École polytechnique      [  fr  ]    (in French).  23 :  153– 190. ark:/12148/bpt6k4336791/f157.

- ↑        Feynman, Richard  (1963).  "Illustrations of Thermodynamics" .  The Feynman Lectures on Physics . California Institute of Technology . Retrieved  13 December  2023 .  This relationship was deduced by Carnot, but it is called the Clausius-Clapeyron equation.

- ↑        Thomson, William  (1849).  "An Account of Carnot's Theory of the Motive Power of Heat; with Numerical Results deduced from Regnault's Experiments on Steam" .  Transactions of the Edinburgh Royal Society .  16  (5):  541– 574.  doi : 10.1017/S0080456800022481 .

- ↑       Pippard, Alfred B. (1981).  Elements of classical thermodynamics: for advanced students of physics  (Repr   ed.). Cambridge: Univ. Pr. p.   116.  ISBN      978-0-521-09101-5  .

- ↑       Koziol, Andrea; Perkins, Dexter.  "Teaching Phase Equilibria" .  serc.carleton.edu . Carleton University . Retrieved  1 February  2023 .

- 1     2        "Clausius-Clapeyron Equation" .  Chemistry LibreTexts . 2014-06-01 . Retrieved  2024-10-21  .

- 1     2     3       Wark, Kenneth (1988) [1966]. "Generalized Thermodynamic Relationships".  Thermodynamics  (5th   ed.). New York, NY: McGraw-Hill, Inc.  ISBN      978-0-07-068286-3  .

- ↑        "The Clausius-Clapeyron Equation" .  Bodner Research Web . Purdue University . Retrieved  1 February  2023 .

- ↑       Çengel, Yunus A.; Boles, Michael A. (1998) [1989].  Thermodynamics – An Engineering Approach . McGraw-Hill Series in  Mechanical Engineering  (3rd   ed.). Boston, MA.: McGraw-Hill.  ISBN      978-0-07-011927-7  .

- ↑       Masterton, William L.; Hurley, Cecile N. (2008).   Chemistry: principles and reactions   (6th   ed.). Cengage Learning. p.   230.  ISBN      978-0-495-12671-3   . Retrieved  3 April  2020 .

- ↑       Clapeyron, E (1834). "Mémoire sur la puissance motrice de la chaleur".  Journal de l ́École Polytechnique .  XIV :  153– 190.

- ↑       Alduchov, Oleg; Eskridge, Robert (1997-11-01),   Improved Magnus' Form Approximation of Saturation Vapor Pressure  ,  NOAA ,  doi :  10.2172/548871  ,  OSTI     548871     Equation   21 provides these coefficients.

- ↑      2.0.CO;2"},"bibcode":{"wt":"1996JApMe..35..601A"},"url":{"wt":"https://digital.library.unt.edu/ark:/67531/metadc693874/"},"doi-access":{"wt":"free"}},"i":0}}]}'/> Alduchov, Oleg A.; Eskridge, Robert E. (1996).  "Improved Magnus Form Approximation of Saturation Vapor Pressure" .  Journal of Applied Meteorology .  35  (4):  601– 609.  Bibcode : 1996JApMe..35..601A .  doi :  10.1175/1520-0450(1996)035 < 0601:IMFAOS > 2.0.CO ; 2  .    Equation   25 provides these coefficients.

- ↑        Lawrence, M. G.  (2005).  "The Relationship between Relative Humidity and the Dewpoint Temperature in Moist Air: A Simple Conversion and Applications"   (PDF) .  Bulletin of the American Meteorological Society .  86  (2):  225– 233.  Bibcode : 2005BAMS...86..225L .  doi : 10.1175/BAMS-86-2-225 .

- ↑     IPCC, Climate Change 2007: Working Group I: The Physical Science Basis,  "FAQ 3.2 How is Precipitation Changing?" .  Archived   2018-11-02 at the   Wayback Machine  .

- ↑       Liefferink, Rinse W.; Hsia, Feng-Chun; Weber, Bart; Bonn, Daniel (2021-02-08).  "Friction on Ice: How Temperature, Pressure, and Speed Control the Slipperiness of Ice" .  Physical Review X .  11  (1) 011025.  doi :  10.1103/PhysRevX.11.011025  .  hdl :  11245.1/a901a712-0a68-42ca-a80f-732e541288d2  .

- ↑       Krafcik, Matthew; Sánchez Velasco, Eduardo (2014). "Beyond Clausius–Clapeyron: Determining the second derivative of a first-order phase transition line".  American Journal of Physics .  82  (4):  301– 305.  Bibcode : 2014AmJPh..82..301K .  doi : 10.1119/1.4858403 .

## Bibliography
[edit]
 

- Yau, M. K.; Rogers, R. R. (1989).  Short Course in Cloud Physics  (3rd   ed.). Butterworth–Heinemann.  ISBN      978-0-7506-3215-7  .

- Iribarne, J. V.; Godson, W. L. (2013).  "4. Water-Air systems § 4.8 Clausius–Clapeyron Equation" .  Atmospheric Thermodynamics . Springer. pp.   60–.  ISBN      978-94-010-2642-0  .

- Callen, H. B. (1985).  Thermodynamics and an Introduction to Thermostatistics . Wiley.  ISBN      978-0-471-86256-7  .

## Notes
[edit]

- ↑     In the original work,     1  /  T     was simply called the  Carnot function  and was not known in this form. Clausius determined the form 30 years later and added his name to the eponymous Clausius–Clapeyron relation.
