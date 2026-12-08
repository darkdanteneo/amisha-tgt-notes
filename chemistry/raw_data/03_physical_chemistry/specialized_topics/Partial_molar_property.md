# Partial molar property
Source: https://en.wikipedia.org/wiki/Partial_molar_property

Change in a property of a mixture component with respect to amount
- This article  needs  more citations  .  Please help  improve this article  by  adding citations to reliable sources . Unsourced material may be challenged and  removed .    Find sources:     "Partial molar property"    –    news   ·   newspapers   ·   books   ·   scholar   ·   JSTOR        ( September 2008 )     (  Learn how and when to remove this message  )           

 In  thermodynamics , a  partial molar property  is a  quantity  which describes the variation of an  extensive property  (such as  volume ) of a  solution  or  mixture  with changes in the  molar  composition of the mixture at  constant temperature  and  pressure . It is the  partial derivative  of the extensive property with respect to the  amount  (expressed in number of moles) of the component of interest. Every extensive property of a mixture has a corresponding partial molar property.
For example, the  partial molar volume  is broadly understood as the contribution that a component of a mixture makes to the overall volume of the solution. 

    
## Discussion
  [   edit   ]   
     Water and ethanol always have negative excess volumes when mixed, indicating the partial molar volume of each component is less when mixed than its molar volume when pure.  

 When one mole of water is added to a  large volume of water at 25   °C, the volume increases by 18   cm 3 . The  molar volume  of pure water would thus be reported as 18   cm 3  mol −1 . However, addition of one mole of water to a large volume of pure  ethanol  results in an increase in volume of only 14   cm 3 . The reason that the increase is different is that the volume occupied by a given number of water molecules depends upon the identity of the surrounding molecules. The value 14   cm 3  is said to be the partial molar volume of water in ethanol. 

 In general, the partial molar volume of a substance X in a mixture is the change in volume per mole of X added to the mixture. 

 The partial molar volumes of the components of a mixture vary with the composition of the mixture, because the environment of the molecules in the mixture changes with the composition. It is the changing molecular environment (and the consequent alteration of the interactions between molecules) that results in the thermodynamic properties of a mixture changing as its composition is altered. 

 If, by     Z    , one denotes a generic extensive property of a mixture, it will always be true that it depends on the  pressure  (    P    ),  temperature  (    T    ), and the amount of each component of the mixture (measured in  moles ,  n ). For a mixture with  q  components, this is expressed as 

      Z  =  Z  (  T  ,  P  ,   n   1    ,   n   2    ,  ⋯  ,   n   q    )  .      

 Now if temperature  T  and pressure  P  are held constant,     Z  =  Z  (   n   1    ,   n   2    ,  ⋯  )     is a  homogeneous function  of degree 1, since doubling the quantities of each component in the mixture will double     Z    . More generally, for any     λ    : 

      Z  (  λ   n   1    ,  λ   n   2    ,  ⋯  ,  λ   n   q    )  =  λ  Z  (   n   1    ,   n   2    ,  ⋯  ,   n   q    )  .      

 By  Euler's first theorem for homogeneous functions , this implies    [ 1 ]     

      Z  =   ∑    i  =  1     q     n   i      Z   i    ¯   ,      

 where       Z   i    ¯      is the partial molar     Z     of component     i     defined as: 

        Z   i    ¯   =    (      ∂  Z      ∂   n   i        )     T  ,  P  ,   n    j  ≠  i        .      

 By  Euler's second theorem for homogeneous functions ,       Z   i    ¯      is a homogeneous function of degree 0 (i.e.,       Z   i    ¯      is an intensive property) which means that for any     λ    : 

        Z   i    ¯   (  λ   n   1    ,  λ   n   2    ,  ⋯  ,  λ   n   q    )  =    Z   i    ¯   (   n   1    ,   n   2    ,  ⋯  ,   n   q    )  .      

 In particular, taking     λ  =  1  /   n   T       where      n   T    =   n   1    +   n   2    +  ⋯    , one has 

        Z   i    ¯   (   x   1    ,   x   2    ,  ⋯  )  =    Z   i    ¯   (   n   1    ,   n   2    ,  ⋯  )  ,      

 where      x   i    =      n   i       n   T          is the  concentration  expressed as the  mole fraction  of component     i    .
Since the molar fractions satisfy the relation 

       ∑    i  =  1     q     x   i    =  1  ,      

 the  x i   are not independent, and the partial molar property is a function of only     q  −  1     mole fractions: 

        Z   i    ¯   =    Z   i    ¯   (   x   1    ,   x   2    ,  ⋯  ,   x    q  −  1     )  .      

 The partial molar property is thus an  intensive property  - it does not depend on the size of the system. 

 The partial volume is not the partial molar volume. 

   
## Applications
  [   edit   ]   

 Partial molar properties are useful because chemical  mixtures  are often maintained at constant temperature and pressure and under these conditions, the value of any  extensive property  can be obtained from its partial molar property. They are especially useful when considering  specific properties  of  pure substances  (that is, properties of one mole of pure substance) and properties of mixing (such as the  heat of mixing  or  entropy of mixing ). By definition, properties of mixing are related to those of the pure substances by: 

      Δ   z   M    =  z  −   ∑   i     x   i     z   i    ∗    .      

 Here     ∗     denotes a pure substance,     M     the mixing property, and     z     corresponds to the specific property under consideration. From the definition of partial molar properties, 

      z  =   ∑   i     x   i      Z   i    ¯   ,      

 substitution yields: 

      Δ   z   M    =   ∑   i     x   i    (    Z   i    ¯   −   z   i    ∗    )  .      

 So from knowledge of the partial molar properties, deviation of properties of mixing from single components can be calculated. 

   
## Relationship to thermodynamic potentials
  [   edit   ]   

 Partial molar properties satisfy relations analogous to those of the extensive properties.  For the  internal energy   U ,  enthalpy   H ,  Helmholtz free energy   A , and  Gibbs free energy   G , the following hold: 

        H   i    ¯   =    U   i    ¯   +  P    V   i    ¯   ,     
       A   i    ¯   =    U   i    ¯   −  T    S   i    ¯   ,     
       G   i    ¯   =    H   i    ¯   −  T    S   i    ¯   ,      

 where     P     is the pressure,     V     the  volume ,     T     the temperature, and     S     the  entropy . 

   
## Differential form of the thermodynamic potentials
  [   edit   ]   

 The  thermodynamic potentials  also satisfy 

      d  U  =  T  d  S  −  P  d  V  +   ∑   i     μ   i    d   n   i    ,       
     d  H  =  T  d  S  +  V  d  P  +   ∑   i     μ   i    d   n   i    ,       
     d  A  =  −  S  d  T  −  P  d  V  +   ∑   i     μ   i    d   n   i    ,       
     d  G  =  −  S  d  T  +  V  d  P  +   ∑   i     μ   i    d   n   i    ,        

 where      μ   i       is the  chemical potential  defined as (for constant n  j   with j≠i): 

       μ   i    =    (      ∂  U      ∂   n   i        )     S  ,  V     =    (      ∂  H      ∂   n   i        )     S  ,  P     =    (      ∂  A      ∂   n   i        )     T  ,  V     =    (      ∂  G      ∂   n   i        )     T  ,  P     .      

 This last  partial derivative  is the same as       G   i    ¯     , the partial molar  Gibbs free energy .  This means that the partial molar Gibbs free energy and the chemical potential, one of the most important properties in thermodynamics and chemistry, are the same quantity. Under  isobaric  (constant  P ) and  isothermal  (constant  T  ) conditions,  knowledge of the chemical potentials,      μ   i    (   x   1    ,   x   2    ,  ⋯  ,   x   m    )    , yields every property of the mixture as they completely determine the Gibbs free energy. 

   
## Measuring partial molar properties
  [   edit   ]   

 To measure the partial molar property       Z   1    ¯      of a binary solution, one begins with the pure component denoted as     2     and, keeping the temperature and pressure constant during the entire process, add  small quantities  of component     1    ; measuring     Z     after each addition. After sampling the compositions of interest one can  fit a curve  to the experimental data. This function will be     Z  (   n   1    )    .
Differentiating with respect to      n   1       will give       Z   1    ¯     .
      Z   2    ¯      is then obtained from the relation: 

      Z  =    Z   1    ¯    n   1    +    Z   2    ¯    n   2    .      

   
## Relation to apparent molar quantities
  [   edit   ]   
 The relation between partial molar properties and the apparent ones can be derived from the definition of the apparent quantities and of the  molality . 

        V   1    ¯   =      ϕ      V  ~    1    +  b      ∂      ϕ      V  ~    1        ∂  b      .      

 The relation holds also for multicomponent mixtures, just that in this case subscript i is required. 

   
## See also
  [   edit   ]   
   Apparent molar property

- Ideal solution

- Excess molar quantity

- Partial specific volume

- Thermodynamic activity

## References
[edit]
 

- ↑      Wolfram Mathworld: Euler's homogeneous function theorem

## Further reading
[edit]

- P. Atkins and J. de Paula, "Atkins' Physical Chemistry" (8th edition, Freeman 2006), chap.5

- T. Engel and P. Reid, "Physical Chemistry" (Pearson Benjamin-Cummings 2006), p.   210

- K.J. Laidler and J.H. Meiser, "Physical Chemistry" (Benjamin-Cummings 1982), p.   184-189

- P. Rock, "Chemical Thermodynamics" (MacMillan 1969), chap.9

- Ira Levine, "Physical Chemistry" (6th edition, McGraw Hill 2009), p.   125-128

## External links
[edit]

- Lecture notes from the University of Arizona detailing  mixtures, partial molar quantities, and ideal solutions    [archive]

- On-line calculator for densities and partial molar volumes of aqueous solutions of some common electrolytes and their mixtures, at temperatures up to 323.15 K.
