# Source: https://en.wikipedia.org/wiki/Steady_state_(chemistry)

Situation in which state variables of a chemical system are constant with time
- For other uses, see  Steady state (disambiguation) . 

 In  chemistry , a  steady state  is a situation in which all  state variables  are constant in spite of ongoing  processes  that strive to change them. For an entire system to be at  steady state , i.e. for all state variables of a system to be constant, there must be a flow through the system (compare  mass balance ). A simple example of such a system is the case of a bathtub with the tap running but with the drain unplugged: after a certain time, the water flows in and out at the same rate, so the water level (the state variable Volume) stabilizes and the system is in a steady state. 

 The steady state concept is different from  chemical equilibrium . Although both may create a situation where a  concentration  does not change, in a system at chemical equilibrium, the net  reaction rate  is zero ( products  transform into  reactants  at the same rate as reactants transform into products), while no such limitation exists in the steady state concept. Indeed, there does not have to be a  reaction  at all for a steady state to develop. 

 The term steady state is also used to describe a situation where some, but not all, of the state variables of a system are constant. For such a steady state to develop, the system does not have to be a flow system. Therefore, such a steady state can develop in a closed system where a series of chemical reactions take place. Literature in  chemical kinetics  usually refers to this case, calling it  steady state approximation . 

 In simple systems the steady state is approached by state variables gradually decreasing or increasing until they reach their steady state value. In more complex systems state variables might fluctuate around the theoretical steady state either forever (a  limit cycle ) or gradually coming closer and closer.  It theoretically takes an infinite time to reach steady state, just as it takes an infinite time to reach chemical equilibrium. 

 Both concepts are, however, frequently used  approximations  because of the substantial mathematical simplifications these concepts offer. Whether or not these concepts can be used depends on the error the underlying assumptions introduce. So, even though a steady state, from a theoretical point of view, requires constant drivers (e.g. constant inflow rate and constant concentrations in the inflow), the error introduced by assuming steady state for a system with non-constant drivers may be negligible if the steady state is approached fast enough (relatively speaking). 

    
## Steady state approximation in chemical kinetics
  [   edit   ]   

 The  steady state approximation ,    [ 1 ]     occasionally called the  stationary-state approximation  or  Bodenstein 's  quasi-steady state approximation , involves setting the rate of change of a  reaction intermediate  in a  reaction mechanism  equal to zero so that the kinetic equations can be simplified by setting the rate of formation of the intermediate equal to the rate of its destruction. 

 In practice it is sufficient that the rates of formation and destruction are  approximately  equal, which means that the net rate of variation of the concentration of the intermediate is small compared to the formation and destruction, and the concentration of the intermediate varies only slowly, similar to the reactants and products (see the equations and the green traces in the figures below).    [    citation needed       ]   

 Its use facilitates the resolution of the  differential equations  that arise from  rate equations , which lack an  analytical solution  for most mechanisms beyond the simplest ones. The steady state approximation is applied, for example, in  Michaelis-Menten kinetics . 

 As an example, the steady state approximation will be applied to two consecutive, irreversible, homogeneous first order reactions in a closed system. (For  heterogeneous  reactions, see  reactions on surfaces .) This model corresponds, for example, to a series of  nuclear decompositions  like    239 U  →   239 Np  →   239 Pu . 

 If the rate constants for the following reaction are    k  1   and    k  2  ;   B -> C"}},"i":0}}]}'/> A  →  B  →  C , combining the  rate equations  with a  mass balance  for the system yields three coupled differential equations:  

  
### Reaction rates
  [   edit   ]   

 For species A:         d  [   A   ]      d  t      =  −   k   1    [   A   ]     

 For species B:         d  [   B   ]      d  t      =   k   1    [   A   ]  −   k   2    [   B   ]     

  Here the first (positive) term represents the formation of B by the first step   B"}},"i":0}}]}'/> A  →  B , whose rate depends on the initial reactant A. The second (negative) term represents the consumption of B by the second step   C"}},"i":0}}]}'/> B  →  C , whose rate depends on B as the reactant in that step.  

 For species C:         d  [   C   ]      d  t      =   k   2    [   B   ]     

   
### Analytical solutions
  [   edit   ]   

 The analytical solutions for these equations (supposing that initial concentrations of every substance except for A are zero) are:    [ 2 ]     

      [   A   ]  =  [   A    ]   0     e    −   k   1    t        
      [   B   ]   =   {       [   A   ]    0        k   1        k   2    −   k   1         (   e    −   k   1    t     −   e    −   k   2    t     )   ;     k   1    ≠   k   2              [   A   ]    0     k   1    t   e    −   k   1    t     ;     k   1    =   k   2              

       [   C   ]   =   {       [   A   ]    0     (  1  +       k   1     e    −   k   2    t     −   k   2     e    −   k   1    t          k   2    −   k   1        )   ;     k   1    ≠   k   2              [   A   ]    0     (  1  −   e    −   k   1    t     −   k   1    t   e    −   k   1    t     )   ;     k   1    =   k   2              

   
### Steady state
  [   edit   ]   

 If the steady state approximation is applied, then the derivative of the concentration of the intermediate is set to zero. This reduces the second differential equation to an algebraic equation which is much easier to solve. 

          d  [   B   ]      d  t      =  0  =   k   1    [   A   ]  −   k   2    [   B   ]  ⇒    [   B   ]  =      k   1       k   2       [   A   ]  .      

 Therefore,           d  [   C   ]      d  t        =   k   1    [   A   ]  ,     so that      [   C   ]  =  [   A    ]   0     (  1  −   e    −   k   1    t     )   .     

 Since     [   B   ]  =        k   1       k   2         [   A   ]  =        k   1       k   2         [   A    ]   0     e    −   k   1    t     ,     the concentration of the reaction intermediate B changes with the same time constant as [A] and is not in a steady state in that sense. 

   
### Validity
  [   edit   ]   
      Concentration vs. time for    k  2 / k  1  = 0.5                 Concentration of intermediate 
              Concentration of product 
              Concentration of substrate   
      Concentration vs. time for    k  2 / k  1  = 10                 Concentration of intermediate 
              Concentration of product 
              Concentration of substrate   

 The analytical and approximated solutions should now be compared in order to decide when it is valid to use the steady state approximation. The analytical solution transforms into the approximate one when      k   2    ≫   k   1    ,     because then      e    −   k   2    t     ≪   e    −   k   1    t        and      k   2    −   k   1    ≈     k   2    .     Therefore, it is valid to apply the steady state approximation only if the second reaction is much faster than the first (  10"}},"i":0}}]}'/>  k  2 / k  1  > 10  is a common criterion), because that means that the intermediate forms slowly and reacts readily so its concentration stays low. 

 The graphs show concentrations of A (red), B (green) and C (blue) in two cases, calculated from the analytical solution. 

 When the first reaction is faster it is not valid to assume that the variation of [B] is very small, because [B] is neither low or close to constant: first A transforms into B rapidly and B accumulates because it disappears slowly. As the concentration of A decreases its rate of transformation decreases, at the same time the rate of reaction of B into C increases as more B is formed, so a maximum is reached when     t  =   {         ln  ⁡   (      k   1       k   2       )        k   1    −   k   2             k   1    ≠   k   2               1     k   1            k   1    =   k   2             From then on the concentration of B decreases. 

 When the second reaction is faster, after a short  induction period  during which the steady state approximation does not apply, the concentration of B remains low (and more or less constant in an absolute sense) because its rates of formation and disappearance are almost equal and the steady state approximation can be used. 

 The equilibrium approximation can sometimes be used in chemical kinetics to yield similar results to the steady state approximation. It consists in assuming that the intermediate arrives rapidly at chemical equilibrium with the reactants. For example,  Michaelis-Menten kinetics  can be derived assuming equilibrium instead of steady state. Normally the requirements for applying the steady state approximation are laxer: the concentration of the intermediate is only needed to be low and more or less constant (as seen, this has to do only with the rates at which it appears and disappears) but it is not required to be at equilibrium. 

    
## Example
  [   edit   ]   
 The reaction    2 HBr"}},"i":0}}]}'/> H 2  + Br 2   →  2 HBr   has the following mechanism: 
 
     Br 2  → 2 Br   
    k  1   
 Initiation  
 
    Br  + H 2  → HBr +  H   
    k  2   
 Propagation  
 
    H  + Br 2  → HBr +  Br   
    k  3   
 Propagation  
 
    H  + HBr → H 2  +  Br   
    k  4   
 Inhibition  
 
   2 Br  → Br 2   
    k  5   
 Breaking  
  

 The rate of each species are: 
  
          d  [   H   B  r  ]      d  t      =   k   2    [   B   r  ]  [    H    2    ]  +   k   3    [   H   ]  [   B    r   2    ]  −   k   4    [   H   ]  [   H   B  r  ]      

          d  [   H   ]      d  t      =   k   2    [   B   r  ]  [    H    2    ]  −   k   3    [   H   ]  [   B    r   2    ]  −   k   4    [   H   ]  [   H   B  r  ]      

          d  [   B   r  ]      d  t      =  2   k   1    [   B    r   2    ]  −   k   2    [   B   r  ]  [    H    2    ]  +   k   3    [   H   ]  [   B    r   2    ]  +   k   4    [   H   ]  [   H   B  r  ]  −  2   k   5    [   B   r   ]   2        

          d  [   B    r   2    ]      d  t      =  −   k   1    [   B    r   2    ]  −   k   3    [   H   ]  [   B    r   2    ]  +   k   5    [   B   r   ]   2        

          d  [    H    2    ]      d  t      =  −   k   2    [   B   r  ]  [    H    2    ]  +   k   4    [   H   ]  [   H   B  r  ]      

 These equations cannot be solved, because each one has values that change with time. For example, the first equation contains the concentrations of [Br],    [ H 2 ]   and    [ Br 2 ] , which depend on time, as can be seen in their respective equations. 

 To solve the rate equations the steady state approximation can be used. The reactants of this reaction are   H 2   and   Br 2  , the intermediates are H and Br, and the product is HBr. 

 For solving the equations, the rates of the intermediates are set to 0 in the steady state approximation: 

                 d  [   H   ]      d  t      =   k   2    [   B   r  ]  [    H    2    ]  −   k   3    [   H   ]  [   B    r   2    ]  −   k   4    [   H   ]  [   H   B  r  ]  =  0            ⟶   k   2    [   B   r  ]  [    H    2    ]  =   k   3    [   H   ]  [   B    r   2    ]  +   k   4    [   H   ]  [   H   B  r  ]         

          d  [   B   r  ]      d  t      =  2   k   1    [   B    r   2    ]  −   k   2    [   B   r  ]  [    H    2    ]  +   k   3    [   H   ]  [   B    r   2    ]  +   k   4    [   H   ]  [   H   B  r  ]  −  2   k   5    [   B   r   ]   2        

 From the reaction rate of H,    k  2  [ Br] [ H 2 ] −  k  3  [ H] [ Br 2 ] −  k  4  [ H] [ HBr] = 0  , so the reaction rate of Br can be simplified: 

             2   k   1    [   B    r   2    ]  −  2   k   5    [   B   r   ]   2    =  0            ⟶  [   B   r  ]  =         k   1       k   5       [   B    r   2    ]            

          d  [   H   B  r  ]      d  t      =   k   2    [   B   r  ]  [    H    2    ]  +   k   3    [   H   ]  [   B    r   2    ]  −   k   4    [   H   ]  [   H   B  r  ]      

 The reaction rate of HBr can also be simplifed, changing    k  2  [ Br] [ H 2 ] −  k  4  [ H] [ Br]  to    k  3  [ H] [ Br 2 ] , since both values are equal. 

              k   2    [   B   r  ]  [    H    2    ]  −   k   4    [   H   ]  [   B   r  ]  =   k   3    [   H   ]  [   B    r   2    ]            ⟶      d  [   H   B  r  ]      d  t      =  2   k   3    [   H   ]  [   B    r   2    ]         

 The concentration of H from equation 1 can be isolated: 

      [   H   ]    =       k   2    [   B   r  ]  [    H    2    ]       k   3    [   B    r   2    ]  +   k   4    [   H   ]  [   H   B  r  ]      =       k   2      (      k   1       k   5       )       1    2       [   B    r   2     ]      1    2       [    H    2    ]       k   3    [   B    r   2    ]  +   k   4    [   H   B  r  ]        

 The concentration of this intermediate is small and changes with time like the concentrations of reactants and product. It is inserted into the last differential equation to give 

          d  [   H   B  r  ]      d  t      =  2   k   3    [   H   ]  [   B    r   2    ]  =  2   k   3     ⌊       k   2      (      k   1       k   5       )       1    2       [   B    r   2     ]      1    2       [    H    2    ]       k   3    [   B    r   2    ]  +   k   4    [   H   B  r  ]      ⌋   [   B    r   2    ]  .      

 Simplifying the equation leads to 

          d  [   H   B  r  ]      d  t      =      2   k   3     k   2      (      k   1       k   5       )       1    2       [   B    r   2     ]      1    2       [    H    2    ]       k   3    +       k   4    [   H   B  r  ]      [   B    r   2    ]          .      

 The experimentally observed rate is 

      v  =       k  ′   [    H    2    ]  [   B    r   2     ]        1    2             1  +   k  ″       [   H   B  r  ]      [   B    r   2    ]          .      

 The experimental rate law is the same as rate obtained with the steady state approximation, if   ⁠      k  ′      ⁠   is     2   k   2          k   1       k   5            and   ⁠      k  ″      ⁠   is         k   4       k   3         . 

   
## See also
  [   edit   ]   
   Lindemann mechanism

- Reaction progress kinetic analysis

- Steady state (biochemistry)

## Notes and references
[edit]
 

- ↑      IUPAC Gold Book definition of steady state

- ↑     P. W. Atkins and J. de Paula,  Physical Chemistry  (8th edition, W.H.Freeman 2006), p.811   ISBN      0-7167-8759-8

## External links
[edit]

- https://chem.libretexts.org/Core/Physical_and_Theoretical_Chemistry/Kinetics/Reaction_Mechanisms/Steady-State_Approximation
