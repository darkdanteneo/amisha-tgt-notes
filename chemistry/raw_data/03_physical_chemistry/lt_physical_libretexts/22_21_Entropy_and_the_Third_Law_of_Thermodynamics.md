# 21: Entropy and the Third Law of Thermodynamics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics


## 21.1: Entropy Increases with Increasing Temperature
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.01%3A_Entropy_Increases_with_Increasing_Temperature

- Define entropy and its relation to energy flow.

## Entropy versus temperature

We can put together the first and the second law for a reversible process with no other work than volume (\(PV\)) work and obtain:

\[dU= δq_{rev} + δw_{rev} \nonumber \]

Entropy is the dispersal of energy and is related to heat: 

\[δq_{rev}= TdS \nonumber \]

Work is related to the change in volume:

\[δw_{rev}= -PdV \nonumber \]

Plugging these into our expression for \(dU\) for reversible changes:

\[dU= TdS -PdV \nonumber \]

We no longer have any path functions in the expression, as \(U\), \(S\) and \(V\) are all state functions. This means this expression must be an exact differential. We can generalize the expression to hold for irreversible processes, but then the expression becomes an inequality:

\[dU≤ TdS - PdV \nonumber \]

This equality expresses \(U\) as a function of two variables, entropy and volume: \(U(S,V)\). \(S\) and \(V\) are the natural variables of \(U\).

### Entropy and heat capacity

At constant volume, \(dU\) becomes:

\[dU=TdS \nonumber \]

Recall that internal energy is related to constant volume heat capacity, \(C_V\):

\[C_V=\left(\frac{dU}{dT}\right)_V \nonumber \]

Combining these two expressions, we obtain:

\[dS=\frac{C_V}{T}dT \nonumber \]

Integrating:

\[\Delta S=\int_{T_1}^{T_2}{\frac{C_V(T)}{T}dT} \nonumber \]

If we know how \(C_V\) changes with temperature, we can calculate the change in entropy, \(\Delta S\). Since heat capacity is always a positive value, entropy must increase as the temperature increases. There is nothing to stop us from expressing \(U\) in other variables, e.g. \(T\) and \(V\). In fact, we can derive some interesting relationships if we do.

 

    
- Write \(U\) as a function of \(T\) and \(V\).
    
- Write \(U\) as a function of its natural variables.
    
- Rearrange (2) to find an expression for \(dS\).
    
- Substitute (1) into (3) and rearrange. This is the definition of \(C_V\).
    
- Write out \(S\) as a function of \(T\) and \(V\).

We can also derive an expression for the change in entropy as a function of constant pressure heat capacity, \(C_P\). To start, we need to change from internal energy, \(U\), to enthalpy, \(H\):

\[\begin{align*} H &= U + PV \\[4pt] dH &= dU +d(PV) \\[4pt] &= dU + PdV + VdP \end{align*} \]

For reversible processes:

\[\begin{align*} dH &= dU + PdV + VdP \\[4pt] &= TdS -PdV + PdV + VP \\[4pt] &= TdS + VdP\end{align*} \]

The natural variables of the enthalpy are \(S\) and \(P\) (not: \(V\)). A similar derivation as above shows that the temperature change of entropy is related to the constant pressure heat capacity:

\[dH=TdS+VdP \nonumber \]

At constant pressure:

\[dH=TdS+VdP \nonumber \]

Recall that:

\[C_P=\frac{dH}{dT} \nonumber \]

Combining, we obtain:

\[dS=\frac{C_P}{T}dT \nonumber \]

Integrating:

\[\Delta S=\int_{T_1}^{T_2}{\frac{C_P(T)}{T}dT} \nonumber \]

This means that if we know the heat capacities as a function of temperature we can calculate how the entropy changes with temperature. Usually it is easier to obtain data under constant \(P\) conditions than for constant \(V\), so that the route with \(C_p\) is the more common one.


## 21.2: The 3rd Law of Thermodynamics Puts Entropy on an Absolute Scale
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.02%3A_The_3rd_Law_of_Thermodynamics_Puts_Entropy_on_an_Absolute_Scale

##### Learning Objectives

    
- Recall the third law of thermodynamics.

In the unlikely case that we have \(C_p\) data all the way from 0 K we could write:

\[ S(T) = S(0) + \int_{0}^{T} C_p(T)~ dT \nonumber \]

It is tempting to set the \(S(0)\) to zero and make the entropy thus an absolute quantity. As we have seen with enthalpy, it was not really possible set \(H(0)\) to zero. All we did was define \(ΔH\) for a particular process, although if \(C_p\) data are available we could construct an enthalpy function (albeit with a floating zero point) by integration of \(C_P\) (instead of \(C_p/T\)!). The situation is different for entropy \(S\) than for \(H\). Here we can actually put things on an absolute scale. Both Nernst and Planck have proposed to do so. Nernst postulated that for a pure and perfect crystal \(S\) should indeed to go to zero as \(T\) goes to zero (Figure \(\PageIndex{1}\)).

Figure \(\PageIndex{1}\): Entropy as a Function of Temperature. The entropy (\(S\)) of a substance (compound or element) as a function of temperature (T). Note that there are three phase transitions in this system with evolution through two solid phases. These result in positive jumps in the entropy.

##### Example \(\PageIndex{1}\): Sulfur

Sulfur has two solid crystal structure, rhombic and monoclinic. At 368.5 K, the entropy of the phase transition from rhombic to monoclinic, \(S_{(rh)}\rightarrow S_{(mono)}\), is:

\[\Delta_\text{trs}S(\text{368.5 K})=1.09\;\sf\frac{J\cdot mol}{K} \nonumber \]

As the temperature is lowered to 0 K, the entropy of the phase transition approaches zero:

\[\lim_{T\rightarrow 0}\Delta_rS=0 \nonumber \]

Figure \(\PageIndex{2}\): Schematic showing the entropy of the rhombic and monoclinic structures of sulfur as a function of temperature.

This shows that the entropy of the two crystalline forms are the same. The only way is if all species have the same absolute entropy at 0 K. For energy dispersal at 0 K:

    
- Energy is as concentrated as it can be.
    
- Only the very lowest energy states can be occupied.

For a pure, perfect crystalline solid at 0 K, there is only one energetic arrangement to represent its lowest energy state. We can use this to define a natural zero, giving entropy an absolute scale. The third Law of Thermodynamics states that the entropy of a pure substance in a perfect crystalline form is 0 \(\frac{J}{mol\cdot K}\) at 0 K:

\[\bar{S}_{0\text{ K}}^\circ=0 \nonumber \]

This is consistent with our molecular formula for entropy:

\[S=k\ln{W} \nonumber \]

For a perfect crystal at 0 K, the number of ways the total energy of a system can be distributed is one (\(W=1\)). The \(\ln{W}\) term goes to zero, resulting in the perfect crystal at 0 K having zero entropy (Figure \(\PageIndex{3a}\)).

Figure \(\PageIndex{3}\): (a) Single possible configuration for a system at absolute zero, i.e., only one microstate is accessible. Thus \(S = k \ln W = 0\). (b) At temperatures greater than absolute zero, multiple microstates are accessible due to atomic dislocation (exaggerated in the figure). Since the number of accessible microstates is greater than 1, \(S = k \ln W > 0\). (CC BY-SA 4.0; BlyumJ via Wikipedia)

It is certainly true that for the great majority of materials we end up with a crystalline material at sufficiently low materials (although there are odd exceptions like liquid helium). However, it should be mentioned that a completely perfect crystal can only be grown at zero Kelvin! It is not possible to grow anything at 0 K however. At any finite temperature the crystal always incorporates defects, more so if grown at higher temperatures. When cooled down very slowly the defects tend to be ejected from the lattice for the crystal to reach a new equilibrium with less defects. This tendency towards less and less disorder upon cooling is what the third law is all about.

However, the ordering process often becomes impossibly slow, certainly when approaching absolute zero. This means that real crystals always have some frozen in imperfections. Thus there is always some residual entropy. Fortunately, the effect is often too small to be measured. This is what allows us to ignore it in many cases (but not all). We could state the Third law of thermodynamics as follows:

##### Definition: Third law of thermodynamics

The entropy of a perfect crystal approaches zero when \(T\) approaches zero (but perfect crystals do not exist).

\[\lim_{T\rightarrow 0}{S^\circ(T)} =0 \label{1}\]

Another complication arises when the system undergoes a phase transition, e.g. the melting of ice. As we can write:

\[Δ_{fus}H= q_P \nonumber \]

If ice and water are in equilibrium with each other the process is quite reversible and so we have:

\[Δ_{fus}S = \dfrac{q_{rev}}{T}= \dfrac{Δ_{fus}H}{T} \nonumber \]

This means that at the melting point the curve for \(S\) makes a sudden jump by this amount because all this happens at one an the same temperature. Entropies are typically calculated from calorimetric data (e.g., \(C_P\) measurements) and tabulated in standard molar form.

There are some clear trends in the entropy values of elements and molecules, e.g. when the noble gas gets heavier this induces more entropy. This is a direct consequence of the particle in the box formula. It has mass in the denominator and therefore the energy levels get more crowded together when \(m\) increases: more energy levels, more entropy.

The energy levels get more crowded together when \(m\) increases: more energy levels, more entropy

There are tables for \(H^\circ(T)-H^\circ(0)\), \(S^\circ(T)\) and \(G^\circ(T)-H^\circ(0)\) as a function of temperature for numerous substances. As we discussed before the plimsoll defines are standard state in terms of pressure (1 bar) and of concentration reference states, if applicable, but temperature is the one of interest. 

##### Residual Entropy in Carbon Monoxide

For most substances, the assumption made in Equation \ref{1} regarding the Third Law is generally valid; however, there are notable exceptions, such as carbon monoxide. In its solid state, carbon monoxide molecules would ideally be fully ordered at absolute zero. However, due to the similar sizes of carbon and oxygen atoms and the molecule’s weak dipole, it is possible for some molecules to be positioned "upside down"—with oxygen occupying a carbon site and vice versa (i.e., the \(\ce{C#O}\) and \(\ce{O#C}\) orientations are nearly isoenergetic in the lattice). When the crystal forms at higher temperatures, this disorder increases entropy, thereby lowering the Gibbs energy (\(G\)). Essentially, if each molecule can be placed into the lattice in two different orientations, the total number of possible configurations (\(W_{\text{disorder}}\)) for \(N\) molecules is \(2^N\).

This leads to an additional contribution to the entropy of

\[S_{disorder} = k\,\ln{W_{disorder}} = k\,\ln 2^N = N k \ln 2 = 5.7\, \text{J/(mol K)} \nonumber \]

At lower temperatures, the entropy term in \(\Delta G= \Delta H−T \Delta S\) diminishes in significance, and the crystal should theoretically transition to a more ordered state with lower entropy. However, in practice, the kinetics of this process are extremely slow, preventing the ordering from occurring. As a result, solid \(\ce{CO}\) retains a nonzero entropy even as it approaches absolute zero (Equation \ref{1}).

In principle all crystalline materials have this effect to some extent, but \(\ce{CO}\) is unusual because the concentration of 'wrongly aligned' entities is of the order of 50% rather than say 1 in 1013 (a typical defect concentration in say single crystal silicon). The experimental residual entropy of \(\ce{CO}\) is approximately 4.4 J/(mol K); this indicates that the two orientations of \(\ce{CO}\) are not exactly identical in energy (i.e., equal probability of forming), which would give a residulate entropy of 5.7 J/(mol K).

##### Exercise \(\PageIndex{1}\)

The entropy of a crystal composed of one mole of identical molecules is measured to be 9.134 J/K at 0 K. Determine the number of possible orientations each molecule can adopt within the crystal. Additionally, illustrate a molecule that would be expected to exhibit this behavior.

## Summary

Residual entropy quantifies the remaining disorder or randomness in a system even at absolute zero temperature (0 K). According to the Third Law of Thermodynamics, the entropy of a perfect crystal approaches zero as the temperature nears absolute zero. However, some systems retain a nonzero entropy at 0 K, exhibiting residual entropy. This phenomenon represents an exception to the Third Law rather than a contradiction. The law assumes a perfect crystal with a singular, unique ground state, whereas systems with residual entropy, such as carbon monoxide, possess multiple degenerate ground states.


## 21.3: The Entropy of a Phase Transition can be Calculated from the Enthalpy of the Phase Transition
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.03%3A_The_Entropy_of_a_Phase_Transition_can_be_Calculated_from_the_Enthalpy_of_the_Phase_Transition

Phase transitions (e.g. melting) often occur under equilibrium conditions. We have seen that both the \(H\) and the \(S\) curves undergo a discontinuity at constant temperature during melting, because there is an enthalpy of fusion to overcome. For a general phase transition at equilibrium at constant \(T\) and \(P\), we can say that:

\[ \begin{align*} Δ_{trs}G &= Δ_{trs}H - T_{trs}Δ_{trs}S \\[4pt] &= 0 \\[4pt]  Δ_{trs}H &= T_{trs}Δ_{trs}S \\[4pt]  \dfrac{Δ_{trs}H}{T_{trs}} &=Δ_{trs}S \end{align*} \]

For melting of a crystalline solid, we now see why there is a sudden jump in enthalpy. The reason is that the solid has a much more ordered structure than the crystalline solid. The decrease in order implies a finite \(Δ_{trs}S\). We should stress at this point that we are talking about first order transitions here. The reason for this terminology is that the discontinuity is in a function like \(S\), that is a first order derivative of \(G\) (or \(A\)):

\[\left(\frac{\partial\bar{G}}{\partial T}\right)_P=-\bar{S} \nonumber \]

Second order derivatives (e.g. the heat capacity) will display a singularity (+∞) at the transition point.

Every phase transition will have a change in entropy associated with it. The different types of phase transitions that can occur are:

    
        

             | \(l \rightarrow g\)
             | Vaporization / boiling
        
        

             | \(g \rightarrow l\)
             | Condensation
        
        

             | \(s \rightarrow l\)
             | Fusion / melting
        
        

             | \(l \rightarrow s\)
             | Freezing
        
        

             | \(s \rightarrow g\)
             | Sublimation
        
        

             | \(g \rightarrow s\)
             | Deposition
        
        

             | \(s \rightarrow s\)
             | Solid to solid phase transition


## 21.4: The Debye Function is Used to Calculate the Heat Capacity at Low Temperatures
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.04%3A_The_Debye_Function_is_Used_to_Calculate_the_Heat_Capacity_at_Low_Temperatures

The Debye function is a mathematical expression used in solid-state physics to calculate the heat capacity of solids at low temperatures. Unlike the classical Dulong–Petit law, which assumes that each atom contributes a constant amount of heat capacity, the Debye model incorporates quantum mechanics by considering the vibrational modes of a crystal lattice as quantized phonons. At low temperatures, only the low-frequency vibrational modes are thermally accessible, causing the heat capacity to decrease sharply rather than remain constant. The Debye function provides a way to describe this temperature dependence, predicting the characteristic behavior at very low temperatures and approaching the classical limit at higher temperatures:

\[C_P=aT^3 \label{1} \]

Using quantum mechanics, Debye showed that the vibrational energy of a crystal lattice could be modeled as a collection of quantized normal modes, or phonons, leading to a temperature-dependent heat capacity that accurately describes low-temperature behavior in Equation \ref{1}.

However, for metallic crystals, the situation is slightly more complex. In addition to lattice vibrations, the conduction electrons contribute to the heat capacity, resulting in a modified equation at low temperatures. The total heat capacity \(C(T)\) for metals is often expressed as:

\[C_P=aT+bT^3 \label{2} \]

where \(a\) and \(b\) are constants.

The \(aT\) term in Equation \ref{2} represents the linear contribution from conduction electrons, while the \(bT^3\) term arises from the lattice vibrations described by the Debye model (form Equation \ref{1}. This combination allows for an accurate prediction of the low-temperature heat capacity of metals.


## 21.5: Practical Absolute Entropies Can Be Determined Calorimetrically
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.05%3A_Practical_Absolute_Entropies_Can_Be_Determined_Calorimetrically

Practical absolute entropies can also be determined experimentally using calorimetry, based on the Third Law of Thermodynamics. The Third Law states that a perfect crystalline substance has zero entropy at absolute zero (0 K). From this reference point, the entropy at any higher temperature can be obtained by measuring the heat capacity of the substance as it is warmed from 0 K up to the temperature of interest (often 298 K for standard entropies).

From section 21.1, we learned that the entropy at constant pressure changes with temperature by:

\[\Delta S=\int_{T_1}^{T_2}{\frac{C_P(T)}{T}dT} \label{1} \]

where \(C_p\)​ is the molar heat capacity at constant pressure.

Equation \ref{1} accounts for the continuous increase in entropy as the substance absorbs heat with rising temperature but does not address the increase in entropy if the substances undergoes a phase transition. From section 21.3, we learned that the entropy of a phase transition (e.g., melting or vaporization) is:

\[\Delta S_{trs}=\frac{\Delta H_{trs}}{T_{trs}} \label{2} \]

Note that third law of thermodynamics can be used to set the entropy at absolute zero (\(T_1=0 K\)) to zero in the integral in Equation \ref{1} and the expression in Equation \ref{2} applies to all possible phase transitions. These aspects combined with Equations \ref{1} and \ref{2} results in an expression for the absolute entropy of a substance at temperature \(T\):

\[S(T)=\int_0^T \frac{C_p(T)}{T} d T+\sum \frac{\Delta H_{\text {trs}}}{T_{\text {trs}}} \label{3}\]

The summation term adds contributions from multiple possible phase transitions, where entropy changes abruptly due to latent heats (\(ΔH\)) at specific transition temperatures.

The values of \(C_p\), \(\Delta H_{\text {trs}}\), and \(T\) can be experimentally determined using calorimetry. We can calculate the practical absolute entropy of a substance for any temperature.

##### Example \(\PageIndex{1}\)

What is the absolute entropy of \(\ce{CO2}\) gas at 300 K?

###### Solution

The entropy of \(\ce{CO2}\) gas at 300 K can be calculated by:

\[S(T)=\int_{0 K}^{T_{sub}}{\frac{C_P(T)}{T}dT}+\frac{\Delta H_{sub}}{T_{sub}}+\int_{T_{sub}}^{300\text{ K}}{\frac{C_P^g(T)}{T}dT} \nonumber \]

where the temperature of sublimation (\(T_{sub}\)) is 194.7 K.

Figure \(\PageIndex{1}\). The molar entropy of CO2 from 0 K to 300 K.


## 21.6: Practical Absolute Entropies of Gases Can Be Calculated from Partition Functions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.06%3A_Practical_Absolute_Entropies_of_Gases_Can_Be_Calculated_from_Partition_Functions

Recall that the entropy of a system, \(S\), can be calculated if the partition function, \(Q\), is known:

\[S=\frac{U}{T}+k_B \ln{Q} \nonumber \]

where \(Q\) is:

\[Q=\sum_j{e^{-\frac{E_j}{kT}}} \nonumber \]

The internal energy of the system can also be calculated from the partition function:

\[U=k_BT^2\left(\frac{\delta \ln{Q}}{\delta T}\right) \nonumber \]

Combining these equations, we obtain:

\[S=k_B\ln{Q}+k_BT\left(\frac{\delta \ln{Q}}{\delta T}\right) \nonumber \]

The third law of thermodynamics states that entropy of a perfect crystal at absolute zero is zero. We can show that our equation for entropy in terms of the partition function is consistent with the third law. Plugging in our equation for the partition function into our equation for entropy, we obtain:

\[S=k_B\ln{\sum_j{e^{-\frac{E_j}{kT}}}}+k_BT\left(\frac{\delta \ln{\sum_j{e^{-\frac{E_j}{kT}}}}}{\delta T}\right) \nonumber \]

As \(T\) goes to zero, all the states will be in their lowest energy configuration. If the ground state is \(n\) degenerate, then \(n\) states will be in the ground state:

\[E_1=E_2=...=E_m \nonumber \]

This is true for all the next states. For example, if the next state is \(m\) degenerate, then:

\[E_{n+1}=E_{n+2}=...=E_{n+m} \nonumber \]

This gives us the result:

\[\sum_j{e^{-\frac{E_j}{kT}}} = ne^{-\frac{E_1}{kT}}+me^{-\frac{E_{n+1}}{kT}}+... \nonumber \]


## 21.7: Standard Entropies Depend Upon Molecular Mass and Structure
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.07%3A_Standard_Entropies_Depend_Upon_Molecular_Mass_and_Structure

Entropy is related to the number of microstates a collection of particles can occupy. As both the molecular mass and molecular structure of the particles will affect the number of available microstates, they also affect the entropy of the collection of particles. So why does \(S^\circ\) depend on molecular mass and molecular structure?

Standard molar entropies depend strongly on both molecular mass and molecular structure. Heavier molecules generally have higher entropies because their greater mass leads to more accessible translational and vibrational energy states at a given temperature. Molecular complexity also plays a key role: larger or more structurally intricate molecules have more ways to store energy through rotations and vibrations, giving rise to a greater number of microstates. For example, methane (\(\ce{CH4}\)​) has a higher standard entropy than carbon dioxide (\(\ce{CO2}\)​) because it possesses more rotational and vibrational modes, while oxygen (\(\ce{O2}\)​) has a higher entropy than nitrogen (\(\ce{N2}\)​) due to its larger molecular mass. In essence, both increased mass and increased structural complexity expand the possible distributions of molecular energy, leading to higher entropy values.

From quantum theory, we know that increasing the molecular mass of a particle decreases the energy spacing between states. For a given temperature, more states are available to be occupied, increasing the number of available microstates the system may occupy, and hence the entropy of the system. Heavier molecules have more closely spaced translational and vibrational energy levels, so at room temperature a larger number of these quantum states can be populated, giving rise to higher entropy. Molecular structure also determines how many distinct types of motion are possible: nonlinear and polyatomic molecules possess more rotational and vibrational modes than simpler, linear, or diatomic molecules. Each additional degree of freedom increases the total number of accessible quantum states. Thus, as molecular mass increases or as structure becomes more complex, the system gains a vastly greater multiplicity of microstates, and the entropy correspondingly increases.

The table below shows the molar entropies for the noble gases. As the mass of increases, so does the molar entropy.

    Table: Molar entropies for the noble gases
    
        

             | Noble Gas
             | He
             | Ne
             | Ar
             | Kr
             | Xe
             | Rn
        
        

             | Mass \(\left(\frac{\text{g}}{\text{mol}}\right)\)
             | 4.0
             | 20.2
             | 39.9
             | 84.8
             | 131.3
             | 222.0
        
        

             | \(S^\circ_{g, \text{1 bar}}\;\left(\frac{\text{J}}{\text{mol}\cdot\text{K}}\right)\)
             | \(126.15^1\)
             | \(146.33^1\)
             | \(154.84^1\)
             | \(164.08^1\)
             | \(169.68^1\)
             | \(176.2^1\)
        
    

The same is true for the number of atoms in a molecule. A molecule with more atoms will, in general, have a more degrees of freedom to take up energy, increasing its number of available microstates and entropy.

## References

    
- Chase, M.W., Jr. ,  NIST-JANAF Themochemical Tables, Fourth Edition ,  J. Phys. Chem. Ref. Data, Monograph 9 , 1998, 1-1951.


## 21.8: Spectroscopic Entropies sometimes disgree with Calorimetric Entropies
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.08%3A_Spectroscopic_Entropies_sometimes_disgree_with_Calorimetric_Entropies

The entropy of gases can be experimentally measured using calorimetry (\(S^\circ_{\text{exp}}\)) or calculated using spectroscopic methods (\(S^\circ_{\text{calc}}\)). For most molecules, the experiment and calculated values are in a good agreement, however, this is not true for all molecules. The discrepancy is referred to as residual entropy:

\[\bar{S}_{\text{calc}}-\bar{S}_{\text{exp}} \nonumber \]

Residual entropy arises from a material that can have many different states a 0 K. The third law of thermodynamics states that at zero kelvin, a substance will have an entropy of zero. In substances, such as glass, ice, and carbon monoxide, the substance can exist in many different configurations; it is not a perfect crystal, but must still have zero entropy according to third law. The material has residual entropy.


## 21.9: Standard Entropies Can Be Used to Calculate Entropy Changes of Chemical Reactions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.09%3A_Standard_Entropies_Can_Be_Used_to_Calculate_Entropy_Changes_of_Chemical_Reactions

Entropy is a state function, so we can calculate values for a process using any path. This allows us to calculate the entropy change of a chemical reaction using standard entropies. Specifically, we sum the entropies of the products and subtract the entropies of the reactions:

\[\Delta_{rxn}S^\circ = \sum_{\text{Products}}{v_i S^\circ_i} - \sum_{\text{Reactants}}{v_i S^\circ_i} \nonumber \]

Where \(v_i\) is the stoichiometric coefficient. Let's look at the combustion of methane:

\[\ce{CH_4} \left( g \right) + 2 \ce{O_2} \left( g \right) \rightarrow 2 \ce{H_2O} + \ce{CO_2}\left(g\right) \nonumber \]

The standard entropies are:

     | 
        

             | Molecule
             | Entropy \(\left(\frac{\text{J}}{\text{mol}\cdot\text{K}}\right)\)
        
    
    
        

             | \(\ce{CH_4}\)
             | \(186.25^1\)
        
        

             | \(\ce{O_2}\)
             | \(205.15^1\)
        
        

             | \(\ce{H_2O}\)
             | \(188.84^1\)
        
        

             | \(\ce{CO_2}\)
             | \(213.79^1\)
        
    

The entropy for the combustion of methane is:

\[\Delta S^\circ = \left[ 2 \left( 188.84 \right) + 1 \left( 213.70 \right) \right] - \left[ 1 \left( 186.25 \right) + 2 \left( 205.15 \right) \right] = -5.17 \: \frac{\text{J}}{\text{mol} \cdot \text{K}} \nonumber \]

## References

    
- Chase, M.W., Jr. ,  NIST-JANAF Themochemical Tables, Fourth Edition ,  J. Phys. Chem. Ref. Data, Monograph 9 , 1998, 1-1951.


## 21.E: Entropy and the Third Law of Thermodynamics (Exercises)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/21%3A_Entropy_and_the_Third_Law_of_Thermodynamics/21.E%3A_Entropy_and_the_Third_Law_of_Thermodynamics_(Exercises)

### Problem 1

Liquid water has a nearly constant molar heat capacity of \(\bar{C}_P=75.4.\;\text{J}\cdot\text{mol}^{-1}\text{K}^{-1}\). What is the change in entropy as 200. g of water are cooled from 70.0°C to 20.0°C?
