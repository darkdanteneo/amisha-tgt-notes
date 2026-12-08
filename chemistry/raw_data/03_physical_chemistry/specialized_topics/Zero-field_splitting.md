# Zero-field splitting
Source: https://en.wikipedia.org/wiki/Zero-field_splitting

Quantum mechanical spectroscopic effect
- This article  needs  more citations  .  Please help  improve this article  by  adding citations to reliable sources . Unsourced material may be challenged and  removed .    Find sources:     "Zero-field splitting"    –    news   ·   newspapers   ·   books   ·   scholar   ·   JSTOR        ( April 2018 )     (  Learn how and when to remove this message  )                            This article  may be too technical for most readers to understand .  Please  help improve it  to  make it understandable to non-experts , without removing the technical details.     ( November 2020 )     (  Learn how and when to remove this message  )           
 In  quantum mechanics ,  zero-field splitting  ( ZFS ) describes the splitting of energy levels in systems with multiple  unpaired electrons  (i.e. systems with total  spin quantum number   1/2"}}'>   S  >  1  /  2    ) in the absence of an applied magnetic field. Examples of such systems include  organic radicals ,  transition metal complexes  and  point defects in crystals . ZFS arises from  dipolar spin–spin  interactions and  spin–orbit coupling  and can be measured experimentally via  electron spin resonance  spectroscopy.    [ 1 ]        [ 2 ]     Theoretical predictions of ZFS parameters can be calculated using quantum chemical   ab initio   and  density functional theory  approaches.    [ 3 ]        [ 4 ]     

 The simplest example of ZFS is the spin triplet (i.e.     S  =  1    ) system. In the presence of a strong magnetic field, the  Zeeman interaction  dominates the spin  Hamiltonian  and the spin eigenstates are well described by the magnetic spin quantum number     (   m   S    =  0  ,  ±  1  )    . In the absence of magnetic field,      m   S       ceases to be a  good quantum number . Instead, the system is described by the  eigenstates       {   T   x    ,   T   y    ,   T   z    }      – the states with zero spin projection along the respective Cartesian axes.    [ 2 ]     The relative energies of these are determined by the ZFS interaction strengths. 

 For half-integer spin systems, ZFS splits the states into pairs of  Kramers doublets      (   m   S    =  ±  1  /  2  ,  ±  3  /  2  ,  …    )     with  degeneracies  protected by their  time-reversal symmetry . 

    
## Quantum-mechanical description
  [   edit   ]   
 The corresponding  Hamiltonian  can be written as 
        ℋ   ̂   =  D   (   S   z    2    −     1    3     S  (  S  +  1  )  )   +  E  (   S   x    2    −   S   y    2    )  ,      
 where  S  is the total  spin quantum number , and      S    x  ,  y  ,  z        are the  spin matrices . 

 The value of the ZFS parameter are usually defined via  D  and  E  parameters.  D  describes the axial component of the  magnetic dipole–dipole interaction , and  E  the transversal component. Values of  D  have been obtained for a wide number of organic biradicals by  EPR  measurements. This value may be measured by other magnetometry techniques such as  SQUID ; however, EPR measurements provide more accurate data in most cases. This value can also be obtained with other techniques such as optically detected magnetic resonance (ODMR; a double-resonance technique which combines EPR with measurements such as  fluorescence ,  phosphorescence  and absorption), with sensitivity down to a single molecule or defect in solids like  diamond  (e.g.  N-V center ) or  silicon carbide . 

  
### Algebraic derivation
  [   edit   ]   
 The start is the corresponding Hamiltonian        ℋ   ̂    D    =    𝐒  𝐃  𝐒      .      𝐃      describes the dipolar spin–spin interaction between two unpaired spins (     S   1       and      S   2      ). Where     S  =   S   1    +   S   2       is the total spin, and 
 \n\\mathbf{D} = \\begin{pmatrix}\n D_{xx} &  0    & 0   \\\\\n 0   &  D_{yy}  & 0   \\\\\n 0   &  0    & D_{zz}\n\\end{pmatrix}\n</math>"},"3":{"wt":"{{EquationRef|1}}"}},"i":0}}]}'>           𝐃   =   (      D    x  x       0    0      0     D    y  y       0      0    0     D    z  z        )            1     
 is a symmetric and traceless (     D    x  x     +   D    y  y     +   D    z  z     =  0    , when is arises from dipole–dipole interaction) matrix, which means that it is diagonalizable. 

 With      D    j  j        denoted as      D   j       for simplicity, the Hamiltonian becomes 
 \n \\hat{\\mathcal{H}}_D = D_x S_x^2 + D_y S_y^2 + D_z S_z^2\n</math>"},"3":{"wt":"{{EquationRef|2}}"}},"i":0}}]}'>             ℋ   ̂    D    =   D   x     S   x    2    +   D   y     S   y    2    +   D   z     S   z    2             2     

 The key is to express      D   x     S   x    2    +   D   y     S   y    2       as its mean value and a deviation     Δ    , 
 \n D_x S_x^2 + D_y S_y^2 = \\frac{D_x + D_y}{2} (S_x^2 + S_y^2) + \\Delta,\n</math>"},"3":{"wt":"{{EquationRef|3}}"}},"i":0}}]}'>           D   x     S   x    2    +   D   y     S   y    2    =       D   x    +   D   y       2     (   S   x    2    +   S   y    2    )  +  Δ  ,           3     
 to find the value for the deviation     Δ    , which is then by rearranging equation (  3  ) 
 \\begin{align}\n \\Delta &= \\frac{D_x - D_y}{2} S_x^2 + \\frac{D_y - D_x}{2} S_y^2 \\\\\n        &= \\frac{D_x - D_y}{2} (S_x^2 - S_y^2).\n\\end{align}</math>"},"3":{"wt":"{{EquationRef|4}}"}},"i":0}}]}'>             Δ    =       D   x    −   D   y       2      S   x    2    +       D   y    −   D   x       2      S   y    2          =       D   x    −   D   y       2     (   S   x    2    −   S   y    2    )  .              4     

 Inserting (  4  ) and (  3  ) into (  2  ) yields 
 \\begin{align}\n \\hat{\\mathcal{H}}_D &= \\frac{D_x + D_y}{2} (S_x^2 + S_y^2) + \\frac{D_x - D_y}{2} (S_x^2 - S_y^2) + D_zS_z^2 \\\\\n                     &= \\frac{D_x + D_y}{2} (S_x^2 + S_y^2 + S_z^2 - S_z^2) + \\frac{D_x - D_y}{2} (S_x^2 - S_y^2) + D_z S_z^2.\n\\end{align}</math>"},"3":{"wt":"{{EquationRef|5}}"}},"i":0}}]}'>                ℋ   ̂    D      =       D   x    +   D   y       2     (   S   x    2    +   S   y    2    )  +       D   x    −   D   y       2     (   S   x    2    −   S   y    2    )  +   D   z     S   z    2          =       D   x    +   D   y       2     (   S   x    2    +   S   y    2    +   S   z    2    −   S   z    2    )  +       D   x    −   D   y       2     (   S   x    2    −   S   y    2    )  +   D   z     S   z    2    .              5     

 Note that      S   z    2    −   S   z    2       was added in the second line in (  5  ). By doing so,      S   x    2    +   S   y    2    +   S   z    2    =  S  (  S  +  1  )     can be further used. 

 By using the fact that      𝐃      is traceless (         1    2        D   x    +       1    2        D   y    =  −       1    2        D   z      ), equation (  5  ) simplifies to 
 \\begin{align}\n \\hat{\\mathcal{H}}_D &= -\\frac{D_z}{2} S(S + 1) + \\frac{1}{2} D_z S_z^2 + \\frac{D_x - D_y}{2} (S_x^2 - S_y^2) + D_z S_z^2 \\\\\n                     &= -\\frac{D_z}{2} S(S + 1) + \\frac{3}{2} D_z S_z^2 + \\frac{D_x - D_y}{2} (S_x^2 - S_y^2) \\\\\n                     &= \\frac{3}{2} D_z \\left(S_z^2 - \\frac{S(S + 1)}{3}\\right) + \\frac{D_x - D_y}{2} (S_x^2 - S_y^2).\n\\end{align}</math>"},"3":{"wt":"{{EquationRef|6}}"}},"i":0}}]}'>                ℋ   ̂    D      =  −      D   z      2     S  (  S  +  1  )  +     1    2      D   z     S   z    2    +       D   x    −   D   y       2     (   S   x    2    −   S   y    2    )  +   D   z     S   z    2          =  −      D   z      2     S  (  S  +  1  )  +     3    2      D   z     S   z    2    +       D   x    −   D   y       2     (   S   x    2    −   S   y    2    )        =     3    2      D   z     (   S   z    2    −      S  (  S  +  1  )     3     )   +       D   x    −   D   y       2     (   S   x    2    −   S   y    2    )  .              6     

 By defining  D  and  E  parameters, equation (  6  ) becomes 
 \n \\hat{\\mathcal{H}}_D = D \\left(S_z^2 - \\frac{1}{3} S(S + 1)\\right) + E(S_x^2 - S_y^2)\n</math>"},"3":{"wt":"{{EquationRef|7}}"}},"i":0}}]}'>             ℋ   ̂    D    =  D   (   S   z    2    −     1    3     S  (  S  +  1  )  )   +  E  (   S   x    2    −   S   y    2    )           7     
 with     D  =       3    2        D   z       and     E  =       1    2       (   D   x    −   D   y    )        –     the  measurable  zero-field splitting values. 

    
## References
  [   edit   ]   
    
      ↑       Atherton, N. M. (1993).  Principles of electron spin resonance . Ellis Horwood and PTR Prentice Hall.  ISBN      978-0-137-21762-5  .

- 1     2       Weil, J.A.; Bolton, J.R. (2007). "Chapter 6: Systems with more than one unpaired electron".  Electron Paramagnetic Resonance: Elementary Theory and Practical Applications  (2   ed.). John Wiley & Sons, Inc.

- ↑       Vahtras, O.; Loboda, O.; Minaev, B.; Ågren, H.; Ruud, K. (2002). "Ab initio calculations of zero-field splitting parameters".  Chemical Physics .  279 :  133– 142.

- ↑       Schmitt, S.; Jost, P.; van Wüllen, C. (2011). "Zero-field splittings from density functional calculations: Analysis and improvement of known methods".  The Journal of Chemical Physics .  134 : 194113.  doi : 10.1063/1.3590362 .

## Further reading
[edit]

- Principles of electron spin resonance: By N. M. Atherton. p. 585. Ellis Horwood PTR Prentice Hall. 1993   ISBN      0-137-21762-5  .

- Christle, David J.; et, al (2015). "Isolated electron spins in silicon carbide with millisecond coherence times".  Nature Materials .  14  (6):  160– 163.  arXiv :  1406.7325  .  Bibcode : 2015NatMa..14..160C .  doi : 10.1038/nmat4144 .  PMID     25437259 .  S2CID     35150062 .

- Widmann, Matthias; et, al (2015). "Coherent control of single spins in silicon carbide at room temperature".  Nature Materials .  14  (6):  164– 168.  arXiv :  1407.0180  .  Bibcode : 2015NatMa..14..164W .  doi : 10.1038/nmat4145 .  PMID     25437256 .  S2CID     205410732 .

- Boca, Roman (2014). "Zero-field splitting in metal complexes".  Coordination Chemistry Reviews .  248  ( 9– 10):  757– 815.  doi : 10.1016/j.ccr.2004.03.001 .

## External links
[edit]

- Description of the origins of zero-field splitting
