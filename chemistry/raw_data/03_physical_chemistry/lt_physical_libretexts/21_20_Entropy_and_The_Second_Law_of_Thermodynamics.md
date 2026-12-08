# 20: Entropy and The Second Law of Thermodynamics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics


## 20.1: Energy Does not Determine Spontaneity
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.01%3A_Energy_Does_not_Determine_Spontaneity

There are many spontaneous events in nature. If you open the valve in both cases a spontaneous event occurs. In the first case the gas fills the evacuated chamber, in the second the gases will mix. The state functions \(U\) and \(H\) do not give us a clue what will happen. You might think that only those events are spontaneous that produce heat.

Not so:

    
- If you dissolve \(\ce{KNO3}\) in water, it does so spontaneously, but the solution gets   cold  .
    
- If you dissolve \(\ce{KOH}\) in water, it does so spontaneously, but the solution gets   hot  .

Clearly the first law is not enough to describe nature.

## Two items left on our wish list

The development of the new state function entropy has brought us much closer to a complete understanding of how heat and work are related:

    
- the spontaneity problem
     
         we now have a criterion for spontaneity for isolated systems
    
- the asymmetry between work->heat (dissipation) and heat->work (power generation)
     
         at least we can use the new state law to predict the limitations on the latter.

Two problems remain:

    
- we would like a spontaneity criterion  for all systems  (not just isolated ones)
    
- we have a new state function \(S\), but what is it?

## Entropy on a microscopic scale

Let us start with the latter. Yes we can use S to explain the odd paradox between w and q both being forms energy on the one hand, but the conversion being easier in one direction than the other, but we have introduced the concept entropy purely as a phenomenon on iis own. Scientifically there is nothing wrong with such a phenomenological theory except that experience tells us that if you can understand the phenomenon itself better your theory becomes more powerful.

To understand entropy better we need to leave the macroscopic world and look at what happens on a molecular level and do statistics over many molecules. First, let us do a bit more statistics of the kind we will need.

### Permutations

If we have n distinguishable objects, say playing cards we can arrange them in a large number of ways. For the first object in our series we have \(n\) choices, for number two we have \(n-1\) choices (the first one being spoken for) etc. This means that in total we have

\[W=n(n-1)(n-2)….4.3.2.1 = n!\;\text{ choices.} \nonumber \]

The quantity \(W\) is usually called the number of realizations in thermodynamics.

The above is true if the objects are all distinguishable. If they fall in groups within which they are not distinguishable we have to correct for all the swaps within these groups that do not produce a distinguishably new arrangement. This means that \(W\) becomes \(\frac{n!}{a!b!c!…z!}\) where a,b, c to z stands for the size of the groups. (Obviously \(a+b+c+..+z = n\))

In thermodynamincs our 'group of objects' is typically an ensemble of systems, think of size Nav and so the factorial become horribly large. This makes it necessary to work with logarithms. Fortunately there is a good approximation (by Stirling) for a logarithmic factorial:

\[\ln N! \approx N \ln N-N \nonumber \]

 

In Europe nosey little children who are curious to find out where their newborn little brother or sister came from, often get told that the stork brought it during the night. When you look at the number of breeding pairs of this beautiful bird in e.g. Germany since 1960 you see a long decline to about 1980 when the bird almost got extinct. After that the numbers go up again due to breeding programs mostly. The human birth rate in the country follows a pretty much identical curve and the correlation between the two is very high (>0.98 or so). (Dr H. Sies in Nature (volume 332 page 495; 1988). Does this prove that storks indeed bring babies?

An adult White Stork. from Wikipedia (credit: Frank Vassen).

Answer: 

No, it does not show causality, just a correlation due a common underlying factor. In this case that is the choices made by the German people. First they concentrated on working real hard and having few children to get themselves out of the poverty WWII had left behind and neglected the environment, then they turned to protect the environment and opened the doors to immigration of people, mostly from Muslim countries like Turkey or Morocco, that usually have larger families. The lesson from this is that you can only conclude causality if you are sure that there are no other intervening factors.

## Changing the size of the box with the particles in it

The expansion of an ideal gas against vacuum is really a wonderful model experiment, because nothing else happens but a spontaneous expansion and a change in entropy. No energy change, no heat, no work, no change in mass, no interactions, nothing. In fact, it does not even matter whether we consider it an isolated process or not. We might as well do so.

Physicists and Physical Chemists love to find such experiments that allows them to retrace causality. All this means that if we look at what happens at the atomic level, we should be able to retrace the cause of the entropy change. As we have seen before, the available energy states of particles in a box depend on the size of the box.

\[ E_{kin} = \dfrac{h^2}{8ma^2} \left[ n_1^2 + n_2^2 + n_2^2 \right]  \nonumber \]

Clearly if the side (\(a\) and therefore the volume of the box changes, the energy spacing between the states will become smaller. Therefore during our expansion against vacuum, the energy states inside the box are changing. Because \(U\) does not change the average energy \(\langle E \rangle\) is constant. Of course this average is taken over a great number of molecules (systems) in the gas (the ensemble), but let's look at just two of them and for simplicity let us assume that the energy of the states are equidistant (rather than quadratic in the quantum numbers n).

As you can see there is more than one way to skin a cat, or in this case to realize the same average \(\langle E \rangle\) of the complete ensemble (of only two particles admittedly). Before expansion I have shown three realizations W1, W2, W3 that add up to the same \(\langle E \rangle\). After expansion however, there are more energy states available and the schematic figure shows twice as many realizations W in the same energy interval.

Boltzmann was the first to postulate that this is what is at the root of the entropy function, not so much the (total) energy itself (that stays the same!), but the number of ways the energy can be distributed in the ensemble. Note that because the ensemble average (or total) energy is identical, we could also say that the various realizations \(W\) represent the degree of degeneracy \(Ω\) of the ensemble.

Boltzmann considered a much larger (canonical) ensemble consisting of a great number of identical systems (e.g. molecules, but it could also be planets or so). If each of our systems already has a large number of energy states the systems can all have the same (total) energy but distributed in rather different ways. This means that two systems within the ensemble can either have the same distribution or a different one. Thus we can divide the ensemble A in subgroups aj having the same energy distribution and calculate the number of ways to distribute energy in the ensemble \(A\) as

\[W= \dfrac{A!}{a1!a2!…}. \nonumber \]

Boltzmann postulated that entropy was directly related to the number of realizations W, that is the number of ways the same energy can be distributed in the ensemble. This leads immediately to the concept of order versus disorder, e.g, if the number of realizations is \(W=1\), all systems must be in the same state (W=A! / A!0!0!0!…) which is a very orderly arrangement of energies.

If we were to add two ensembles to each other the total number of possible arrangements Wtot becomes the product W1W2 but the entropies should be additive. As logarithms transform products into additions Boltzmann assumed that the relation between W and S should be logarithmic and wrote:

\[S= k \ln W  \nonumber \]

Again, if we consider a very ordered state, e.g. where all systems are in the ground state the number of realizations A!/A!= 1 so that the entropy is zero. If we have a very messy system where the number of ways to distribute energy over the many many different states is very large S becomes very large. Thus entropy is very large.

This immediately gives us the driving force for the expansion of a gas into vacuum or the mixing of two gases. We simply get more energy states to play with, this increases W. This means an increase in S. This leads to a spontaneous process.


## 20.2: Nonequilibrium Isolated Systems Evolve in a Direction That Increases Their Energy Dispersal
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.02%3A_Nonequilibrium_Isolated_Systems_Evolve_in_a_Direction_That_Increases_Their_Energy_Dispersal

In spontaneous processes for an isolated system, there is a competition between minimizing the energy of the system and increasing the dispersal of energy within the system. If energy is constant, then the system will evolve to maximize energy dispersal. If energy dispersal is not a factor, the system will evolve to minimize its energy. We already have a quantitative basis for the energy of a system and we need to do the same for energy dispersal. Suppose we have a small reversible change \(dU\) in the energy of an ideal gas. We know that \(U\) only depends on temperature:

\[dU = C_vdT \nonumber \]

We also know that any reversible work would be volume work.

\[δw_{rev} = -PdV \nonumber \]

This means that we can write:

\[\begin{align*} δq_{rev} &= dU - δw_{rev} \\[4pt] &= C_vdT + PdV \end{align*} \]

Let us examine if this represents an exact differential. If \(\delta q\) were an exact differential, we could write the total differential:

\[\delta q_{rev} =\left(\frac{\partial q}{dT}\right)_V dT + \left(\frac{\partial q}{dV}\right)_T dV \nonumber \]

And the following would be true:

\[\frac{\partial^2 q_{rev}}{\partial T\partial V}=\frac{\partial^2 q_{rev}}{\partial V\partial T} \nonumber \]

From our equation above, we know that:

\[\frac{\partial q_{rev}}{\partial T}=C_V \nonumber \]

\[\frac{\partial q_{rev}}{\partial V}=P \nonumber \]

Therefore, the following should be true:

\[\frac{\partial C_V}{\partial V}=\frac{\partial P}{\partial T} \nonumber \]

However,

\[\dfrac{\partial C_v}{\partial V}=0  \nonumber \]

Because \(C_v\) does not depend on volume (only \(T\), just like \(U\): it is its derivative). And:

\[\dfrac{\partial P}{\partial T} = \dfrac{\partial nRT}{\partial T} = \dfrac{nR}{V} \nonumber \]

Which is not zero!! Clearly, \(δq_{rev}\) is not a state function, but look what happens if we multiply everything with an 'integration factor' \(1/T\):

\[\dfrac{δq_{rev}}{T} = \dfrac{C_v}{T}dT + \dfrac{P}{T}dV \nonumber \]

\[\dfrac{\partial C_v/T}{\partial V} = 0 \nonumber \]

Because \(\dfrac{C_v}{T}\) does not depend on volume. However,

\[\dfrac{\partial (P/T)}{\partial T} = \dfrac{\partial (nR/V)}{\partial T} = 0 \nonumber \]

Thus, the quantity \(dS = \dfrac{δq_{rev}}{T}\) is an exact differential, so \(S\) is a state function and it is called entropy. Entropy is the dispersal of energy, or equivalently, the measure of the number of possible microstates of a system.


## 20.3: Unlike heat, Entropy is a State Function
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.03%3A_Unlike_heat_Entropy_is_a_State_Function

## Circular integrals

Because entropy is a state function, it integrates to zero over any circular path going back to initial conditions, just like \(U\) and \(H\):

\[\oint dS =0 \nonumber \]

\[\oint dH =0 \nonumber \]

\[\oint dU =0 \nonumber \]

As discussed previously, we can use this fact to revisit the isotherm + isochore + adiabat circular path (Figure 20.3.1
).

Figure 20.3.1
: A: isothermal expansion, B:adiabat, C:isochore (CC BY-NC; Ümit Kaya via LibreTexts)

Along adiabat B and isochore C:

    
- There is no heat transfer along adiabat B:

\[q_{rev,B} = 0 \nonumber \]

    
- There is no work along isochore C:

\[\delta w=0 \nonumber \]

    
- But the temperature changes from \(T_2\) back to \(T_1\). This requires heat:

\[q_{rev,C}=C_V\Delta T \nonumber \]

Along the isotherm A:

    
- We have seen that

\[q_{rev,A} = nRT \ln \dfrac{V_2}{V_1} \nonumber \]

The quantities qrev,A, qrev,B, and qrev,C are not the same, which once again underlines that heat is a path function. How about entropy?

First, consider the combined paths of B and C:

\[q_{rev,B+C} = \int _{T_2}^{T_1} C_v dT  \nonumber \]

\[\int dS_{B+C} = \int \dfrac{dq_{rev,B+C}}{T} = \int _{T_2}^{T_1} \dfrac{C_v}{T} dT  \nonumber \]

We had seen this integral before from Section 19-6, albeit from \(T_1\) to \(T_2\):

\[\Delta S_{B+C} = nR\ln \dfrac{V_2}{V_1} \label{19.21}        \]

(Notice sign in Equation \ref{19.21} is positive)

Along the isotherm A:

\[q_{rev,A} = nRT \ln\frac{V_2}{V_1} \nonumber \]

\(T\) is a constant so we can just divide \(q_{rec,A}\) by \(T\) to get \(\Delta S_A\):

\[\Delta S_A = nR\ln \dfrac{V_2}{V_1} \nonumber \]

We took two different paths to get start and end at the same points. Both paths had the same change in entropy. Clearly entropy is a state function while \(q_{rev}\) is not.


## 20.4: The Second Law of Thermodynamics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.04%3A_The_Second_Law_of_Thermodynamics

## Spontaneity of an isolated system

An isolated system is a little more than just adiabatic. In the latter heat cannot get in or out. In an isolated system nothing gets in or out, neither heat nor mass nor even any radiation, such as light. The isolated system is like a little universe all to itself.

Let us consider a zero law process. We have two identical blocks of metal, say aluminum. They are each at thermal equilibrium, but at different temperatures. They are brought into contact with each other but isolated from the rest of the universe.

    
- Zeroth law  :  Heat will flow from hot to cold
    
- First law  :  There is no change in total energy

so:

\[dU_A= -dU_B \nonumber \]

There is also no work so:

\[dU_A = \delta q_A + 0 \nonumber \]

Because U is a state function this makes \(q\) a state function as well, otherwise this equality does not hold. As there is only one term on the right there is only one path (along q). So we could write:

\[dU_A = dq_A \nonumber \]

This implies that we do not need to worry about reversible and irreversible paths as there is only one path. Since:

\[dS = \dfrac{\delta q_{rev}}{T} \nonumber \]

In this particular case:

\[TdS = \delta q_{rev} = dU \nonumber \]

Thus we get:

\[ dS = \dfrac{dU_A}{T_A} + \dfrac{dU_B}{T_B} = \dfrac{dU_A}{T_A} - \dfrac{dU_A}{T_B} = dU_A \left( \dfrac{1}{T_A} - \dfrac{1}{T_B} \right) \nonumber \]

Clearly as long as the two temperatures are not the same \(dS\) is not zero and entropy is not conserved. Instead it is increasing. Over time, the temperatures will become the same (if the blocks are identical, the final temperature is the average of \(T_A\) and \(T_B\)) and the entropy will reach a maximum.

For our two identical blocks of metal (with same heat capacity, \(C_V\)), we can, in fact, derive that the entropy change:

\[\Delta S = C_V \ln \left[\dfrac{T_A^2 + T_B^2}{4T_AT_B}\right]. \nonumber \]

This is indeed a positive quantity. In general, we can say for an isolated system:

\[dS \ge 0 \nonumber \]

Thus if we are dealing with a spontaneous (and isolated) process \(dS >0\) and entropy is being produced. This gives us a criterion for spontaneity.

## Entropy exchange of an open system

In an isolated system \(dS\) represents the produced entropy \(dS_{prod}\) and this is a good criterion for spontaneity. Of course the requirement that the system is isolated is very restrictive and makes the criterion as good as useless... What happens in a system that can exchange heat with the rest of the universe? We do have entropy changes in that case, but part of them may have nothing to do with production, because we also have to consider the heat that is exchanged.

\[dS = dS_{prod} + dS_{exchange} \nonumber \]

If the process is reversible (that is completely non-spontaneous) we are dealing with \(\delta q_{rev}\) so that \(dS_{exchange} = \delta q_{rev} /T\), but that is also what \(dS_{tot}\) is equal to (by definition). This leaves no room for entropy production.

So we have:

Isolated: \(dS = dS_{prod} + 0\)

Reversible \(dS = 0 + \delta q_{rev}/T\)

Notice that this demonstrates that for non-isolated systems entropy change is not a good criterion for spontaneity at all... In the case the heat exchange is irreversible part of the entropy is entropy production by the system:

Irreversible: \(dS = dS_{prod} + \delta q_{irrev}/T\)

\(dS > \delta q_{irrev}/T\) in this case.

Generalizing the isolated, irreversible and reversible cases we may say:

    
    
        
        
        
        
    
    

\[dS \ge \dfrac{δq}{T} \nonumber \]

This is the Clausius inequality.


## 20.5: The Famous Equation of Statistical Thermodynamics is S=k ln W
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.05%3A_The_Famous_Equation_of_Statistical_Thermodynamics_is_Sk_ln_W

A common interpretation of entropy is that it is somehow a measure of chaos or randomness. There is some utility in that concept. Given that entropy is a measure of the dispersal of energy in a system, the more chaotic a system is, the greater the dispersal of energy will be, and thus the greater the entropy will be. Ludwig Boltzmann (1844 – 1906) (O'Connor & Robertson, 1998) understood this concept well, and used it to derive a statistical approach to calculating entropy. Boltzmann proposed a method for calculating the entropy of a system based on the number of energetically equivalent ways a system can be constructed.

Boltzmann proposed an expression, which in its modern form is:

\[S = k_b \ln(W) \label{Boltz}        \]

\(W\) is the number of available microstates in a macrostate (ensemble of systems) and can be taken as the quantitative measure of energy dispersal in a macrostate:

\[W=\frac{A!}{\prod_j{a_j}!}  \nonumber \]

Where \(a_j\) is the number of systems in the ensemble that are in state \(j\) and \(A\) represents the total number of systems in the ensemble:

\[A=\sum_j{a_j} \nonumber \]

Equation 20.5.1 is a rather famous equation etched on Boltzmann’s grave marker in commemoration of his profound contributions to the science of thermodynamics (Figure \(\PageIndex{1}\)).

Figure \(\PageIndex{1}\): Ludwig Boltzmann (1844 - 1906)

##### Example \(\PageIndex{1}\):

Calculate the entropy of a carbon monoxide crystal, containing 1.00 mol of \(\ce{CO}\), and assuming that the molecules are randomly oriented in one of two equivalent orientations.

Solution:

Using the Boltzmann formula (Equation \ref{Boltz}):

\[S = nK \ln (W) \nonumber \]

And using \(W = 2\), the calculation is straightforward.

\[ \begin{align*} S &= \left(1.00 \, mol \cot \dfrac{6.022\times 10^{23}}{1\,mol} \right) (1.38 \times 10^{-23} J/K) \ln 2 \\ &= 5.76\, J/K \end{align*} \]

## Contributors and Attributions

    
- Patrick E. Fleming  (Department of Chemistry and Biochemistry; California State University, East Bay)
    
- Jerry LaRue (Department of Chemistry and Biochemistry, Chapman University)


## 20.6: We Must Always Devise a Reversible Process to Calculate Entropy Changes
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.06%3A_We_Must_Always_Devise_a_Reversible_Process_to_Calculate_Entropy_Changes

The second law of thermodynamics can be formulated in many ways, but in one way or another they are all related to the fact that the state function entropy, \(S\), tends to increase over time in isolated systems. For a long time, people have looked at the entire universe as an example of an isolated system and concluded that its entropy must be steadily increasing until \(\delta S_{universe}\) becomes zero. As we will see below, the second law has important consequences for the question of how we can use heat to do useful work.

Of late, cosmologists like the late Richard Hawkins have begun to question the assumption that the entropy of the universe is steadily increasing. The key problem is the role that gravity and relativity play in creating black holes.

## Vacuum Expansion

Let's compare two expansions from \(V_1\) to \(V_2\) for an ideal gas, both are isothermal. The first is an irreversible one, where we pull a peg an let the piston move against vacuum:

The second one is a reversible isothermal expansion from \(V_1\) to \(V_2\) (and \(P_1\) to \(P_2\)) that we have examined before. In both cases, the is no change in internal energy since \(T\) does not change. During the irreversible expansion, however, there is also no volume work because the piston is expanding against a vacuum and the following integral:

\[\int -P_{ext}dV = 0 \nonumber \]

integrates to zero. The piston has nothing to perform work against until it slams into the right hand wall. At this point \(V=V_2\) and then \(dV\) becomes zero. This is not true for the reversible isothermal expansion as the external pressure must always equal the internal pressure.

No energy and no work means no heat!

Clearly the zero heat is irreversible heat (\(q_{irr} = 0\)) and this makes it hard to calculate the entropy of this spontaneous process. But then this process ends in the same final state as the reversible expansion from \(V_1\) to \(V_2\). We know that \(dU\) is still zero, but now \(δw_{rev} = -δq_{rev}\) is nonzero. We calculated its value before:

\[q_{rev} = nRT \ln \left(\dfrac{V_2}{V_1} \right) \label{Vacuum}   \]

The Claussius definition of entropy change can be used to find \(\Delta S\) (under constant temperature).

\[\Delta S = \dfrac{q_{rev}}{T} \label{Claussius}  \]

Substituting Equation \(\ref{Vacuum}\) into Equation \ref{Claussius} results in 

\[\Delta S = nR \ln \left(\dfrac{V_2}{V_1} \right) \nonumber \]

As \(S\) is a state function this equation also holds for the irreversible expansion against vacuum.

Always calculate the entropy difference between two points along a reversible path.

For the irreversible expansion into vacuum we see that

\[\begin{align*}\Delta S_\text{total} &= \Delta S_\text{sys} + \Delta S_\text{surr} \\[4pt] &= nR\ln \left( \dfrac{V_2}{V_1}\right) + 0 \\[4pt] &= nR\ln \left( \dfrac{V_2}{V_1}\right) \end{align*}  \nonumber \]

For the reversible expansion, heat is transferred to the system while the system does work on the surroundings in order to keep the process isothermal:

\[\begin{align*}\Delta S_\text{sys} &= nR\ln \left( \dfrac{V_2}{V_1}\right) \end{align*} \]

The entropy change for the surrounding is the opposite of the system:

\[\begin{align*}\Delta S_\text{surr} &= -nR\ln \left( \dfrac{V_2}{V_1}\right) \end{align*} \]

This is because the amount of heat transferred to the system is the same as the heat transferred from the surroundings and this process is reversible so the system and surroundings are at the same temperature (equilibrium). Heat is related to entropy by the following equation:

\[ dS = \frac{\delta q}{T}  \nonumber \]

Therefore, the total entropy change for the reversible process is zero:

\[\begin{align*}\Delta S_\text{total} &= \Delta S_\text{sys} + \Delta S_\text{surr} \\[4pt] &= nR\ln \left( \dfrac{V_2}{V_1}\right)- nR\ln \left( \dfrac{V_2}{V_1}\right) \\[4pt] &=0 \end{align*} \]

## The Mixing of Two Gases

Consider two ideal gases at same pressure separated by a thin wall that is punctured. Both gases behave as if the other one is not there and again we get a spontaneous process, mixing in this case.

If the pressure is the same the number of moles of each gas should be proportional to the original volumes, \(V_A\) and \(V_B\), and the total number of moles to the total volume \(V_{tot}\).

For gas A we can write:

\[\Delta S_A = n_A R \ln \dfrac{V_{tot}}{V_A} = n_A R \ln \dfrac{n_{tot}}{n_A} \nonumber \]

and similarly for gas B we can write:

\[\Delta S_B = n_B R \ln \dfrac{V_{tot}}{V_B} = n_B R \ln \dfrac{n_{tot}}{n_B} \nonumber \]

The total entropy change is therefore the sum of constituent entropy changes:

\[ \Delta S = \Delta S_A + \Delta S_B \nonumber \]

and the entropy change total per mole of gas is:

\[ \dfrac{\Delta S}{n_{tot}} =R \dfrac{\left[n_B \ln \dfrac{n_{tot}}{n_B}+ n_A \ln \dfrac{n_{tot}}{n_A} \right ]}{n_{tot}} \label{EqTot}   \]

Equation \(\ref{EqTot}\) can be simplified using mole fractions:

\[\chi_A = \dfrac{n_A}{n_{tot}} \nonumber \]

and the mathematical relationship of logarithms that:

\[\ln \left( \dfrac{x}{y} \right)= - \ln \left( \dfrac{y}{x} \right) \nonumber \]

to:

\[\Delta \bar{S} = -R \left [\chi_A\ln \chi_A +\chi_B \ln \chi_B \right] \label{Molar Entropy}   \]

In the case of mixing of more than two gases, Equation \(\ref{Molar Entropy}\) can be expressed as:

\[\Delta \bar{S} = -R \sum \chi_i\ln \chi_i \label{Sum Entropy}   \]

This entropy expressed in Equations \(\ref{Molar Entropy}\) and \(\ref{Sum Entropy}\) is known as the entropy of mixing; its existence is the major reason why there is such a thing as diffusion and mixing when gases, and also solutions (even solid ones), are brought into contact with each other.


## 20.7: Thermodynamics Provides Insight into the Conversion of Heat into Work
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.07%3A_Thermodynamics_Provides_Insight_into_the_Conversion_of_Heat_into_Work

Heat and work are both forms of transferring energy, and under the right circumstance, one form may be transformed into the other. However, the second law of thermodynamics puts a limitation on this. To go from work to heat is called dissipation and there is no limitation on this at all. In fact it was through dissipation (by friction) that we discovered that heat and work were both forms of energy. There is, however, a limitation on converting heat to work.

## The Carnot Cycle

Let's consider a circular, reversible path of an ideal gas on a PV diagram in Figure \(\PageIndex{1}\):

Figure \(\PageIndex{1}\): A circular, reversible path of a Carnot cycle as an ideal gas on a PV diagram. (CC BY 4.0; Jerry LaRue via LibreTexts)

This cycle forms the 4-stage Carnot cycle heat engine. A heat engine converts heat energy into work. The cycle consists of:

    
- Isothermal expansion at the hot temperature, \(T_h\): \[\Delta U_1=w_1+q_h=0 \nonumber \]
    
- Adiabatic cooling from \(T_h\) to \(T_c\): \[\Delta U_2=w_2 \nonumber \]
    
- Isothermal compression at the cold temperature, \(T_c\): \[\Delta U_3=w_3+q_c=0 \nonumber \]
    
- Adiabatic heating from \(T_c\) to \(T_h\): \[\Delta U_4=w_4 \nonumber \]

The total four-step process produces work because \(w_{hot} > w_{cold}\). The work is the integral under the upper isotherm minus the one under the lower curve, i.e. the surface area in between.

 

Sadi Carnot was a French engineer at the beginning of the 19th century. He considered a cyclic process involving a cylinder filled with gas. This cycle the Carnot cycle contributed greatly to the development of thermodynamics and the improvement of the steam engine. Carnot demonstrated that the cold temperature on the right is as important as the heat source on the left in defining the possible efficiency of a heat engine

Figure \(\PageIndex{2}\): Animation of a typical vertical triple-expansion engine. (CC SA-BY 2.5; Emoscopes)

## Efficiency

Of course we spend good money on the fuel to start the cycle by heating things up. So how much work do we get for the heat we put in? In other words, we want to know how efficient our heat engine is. The efficiency, \(\eta\) of a heat engine is:

\[\eta=\frac{|w_\text{cycle}|}{q_h}=\frac{q_h+q_c}{q_h}=1+\frac{q_c}{q_h} \nonumber \]

To get the work of the cycle, we can make use of internal energy as a state function. As the path is circular the circular integrals for \(U\) is zero:

\[\begin{align*} \oint{dU} &= \Delta U_{\text{cycle}} \\[4pt] &=\sum{\Delta U_i} \\[4pt] &=w_1+q_h+w_2+w_3+q_c+w_4 \\[4pt] &=0 \end{align*}  \nonumber \]

Rearranging:

\[\begin{align*} q_h + q_c &=-w_1-w_2-w_3-w_4 \\[4pt] &=-w_\text{cycle} \end{align*}  \nonumber \]

An ideal engine would take \(q_h\rightarrow q_c\) with 100% efficiency. The work of the cycle will be equivalent to the heat transfer. For ideal gases:

    
- \(w_1=-RT_h\ln{\left(\frac{V_B}{V_A}\right)}=-q_h\)
    
- \(dU=\delta w=\bar{C}_VdT\rightarrow w_2={\bar{C}}_V\left(T_c-T_h\right)\)
    
- \(w_3=-RT_c\ln{\left(\frac{V_D}{V_C}\right)}=-q_c\)
    
- \(w_4={\bar{C}}_V\left(T_h-T_c\right)\)

Finding an expression for \(w_\text{cycle}\):

\[\begin{split} w_\text{cycle} &= -RT_h\ln{\left(\frac{V_B}{V_A}\right)}+{\bar{C}}_V\left(T_c-T_h\right)-RT_c\ln{\left(\frac{V_D}{V_C}\right)}+{\bar{C}}_V\left(T_h-T_c\right) \\ &= -RT_h\ln{\left(\frac{V_B}{V_A}\right)}-RT_c\ln{\left(\frac{V_D}{V_C}\right)}= -R(T_h-T_c)\ln{\left(\frac{V_B}{V_A}\right)} \end{split} \nonumber \]

We have an expression for work, so we can evaluate the efficiency, \(\eta\). The efficiency of the Carnot engine is:

\[\eta=\frac{|w_\text{cycle}|}{q_h}=\frac{R\left(T_h-T_c\right)\ln{\left(\frac{V_B}{V_A}\right)}}{RT_h\ln{\left(\frac{V_B}{V_A}\right)}}=\frac{T_h-T_c}{T_h}=1-\frac{T_c}{T_h} \nonumber \]

Paths (2) and (4) are adiabats, so we can also use entropy, \(S\), to get the same solution:

\[\oint{dS}= \frac{q_h}{T_h}+\frac{q_c}{T_c}=0 \nonumber \]

Therefore:

\[ \dfrac{q_c}{q_h} = -\dfrac{T_c}{T_h} \nonumber \]

And we get that:

\[η= 1+ \dfrac{q_c}{q_h} = 1-\dfrac{T_c}{T_h} \label{eff} \]

As you see we can only get full efficiency if \(T_{cold}\) is 0 K, which is never (i.e., we always waste energy). Another implication is that if \(T_c = T_h\) then no work can be obtained, no matter how much energy is available in the from of heat. Or in other words, if one dissipates work into heat isothermally, none of it can be retrieved. Equation \(\ref{eff}\) is not very forgiving at all. Just imaging that you have a heat source of say 400 K (a superheated pool of water, e.g. a geyser) and you are dumping in the river at room temperature 300 K. The best efficiency you'll ever get is:

\[η= 1-\dfrac{300}{400}= 24\% \nonumber \]

Sadly, you'd be dumping three quarters of your energy as heat in the river (and that is best case scenario as there are always more losses, e.g. due to friction). The arrow saying \(Q_C\) in Figure \(\PageIndex{3}\) should then be three times as fat as the one that says \(w\).

Figure \(\PageIndex{3}\): Carnot engine diagram (modern) - where an amount of heat QH flows from a high temperature THfurnace through the fluid of the "working body" (working substance) and the remaining heat QC flows into the cold sink TC, thus forcing the working substance to do mechanical work W on the surroundings, via cycles of contractions and expansions. (Public Domain; Eric Gaba)

## Heat pumps

So getting our work from heat is hard and always less than 100% successful. The other way around should be easy. After all, we can dissipate work into heat freely even under isothermal conditions!

What happens if we let the heat engine run backwards? Consider reversing all the flows in the above diagram. Obviously we must put in work to make the cycle run in reverse. The heat will now flow from cold to hot, say from your cold garden into your nice and warm apartment. The amount of heat you get in your humble abode will be the sum of all the work (say 100 Joules) you dissipate plus the heat you pumped out of the garden (say 300 Joules). Thus if you are willing to pay for the energy you dissipate (100 Joules), you may well end up with a total of 400 Joules of heat in your apartment! Obviously if it is heat you after this is a better deal than just dissipating the work in your apartment (by burning some oil). Then you'd only get 100 J for your precious buck.

Dissipating it as electrical heating is even worse because you would

    
- first burn (a lot more!) oil to generate heat
    
- use this heat to produce electrical work at great expense because a lot of the heats gets dumped at the low temperature side (the river or so)
    
- dissipate the work again in your apartment (without using it to pump any heat out of the garden)

Refrigerators are also heat pumps. They heat the kitchen by pumping heat from its innards to the kitchen. If I keep the door open, however, all it does is dissipate precious electrical work, because the pumped heat will flow back into its innards and spoil the milk.

## Stirling Engine

Let's consider another type of heat engine, the Stirling engine. The Stirling engine uses a circular reversible path in an ideal PV diagram in Figure \(\PageIndex{4}\):

Figure \(\PageIndex{4}\): an ideal PV diagram of the Stirling engine. (CC BY 4.0; Jerry LaRue via LibreTexts)

The path consists of four steps:

    
- Isothermal  expansion at the hot temperature \(T_h\): \[q_1=q_h =-w \nonumber \] and we get work  out  (i.e., negative work): \[w_h =-RT_h \ln \left( \dfrac{V_B}{V_A} \right) \nonumber \]
    
- Isochoric  heating from \(T_c\) to \(T_h\) (with constant \(C_V\)): \[q_2= \dfrac{C_V}{ΔT} \label{q2} \]
    
- Isothermal  compression at the cold temperature \(T_c\): \[q_3=q_c =-w \nonumber \] and we must put work  in  (i.e., positive work): \[w_c =-RT_c \ln \left( \dfrac{V_D}{V_C}\right)=RT_c \ln \left( \dfrac{V_B}{V_A} \right) \nonumber \]
    
- Isochoric  cooling from \(T_h\) to \(T_c\) (with constant \(C_V\)): \[q_4= -\dfrac{C_V}{ΔT} \label{q4} \]

Notice that this gray area vanishes if \(T_{h}= T_{c}\). Obviously how cold the cold side is of great importance! The amount of work is also equal to the difference in the heat picked up at high temperature \(q_h\) and dumped at low temperature \(q_{c}\). The isochoric heats cancel. The problem is that \(q_{c}\) is only zero if the cold temperature is 0 K. That means that we can never get all the heat we pick up at high temperatures to come out as work.


## 20.8: Entropy Can Be Expressed in Terms of a Partition Function
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.08%3A_Entropy_Can_Be_Expressed_in_Terms_of_a_Partition_Function

We have seen that the partition function of a system gives us the key to calculate thermodynamic functions like energy or pressure as a moment of the energy distribution. We can extend this formulism to calculate the entropy of a system once its \(Q\) is known. We can start with Boltzmann's (statistical) definition of entropy:

\[S = k \ln(W) \label{Boltz}   \]

with

\[W=\frac{A!}{\prod_j{a_j}!} \nonumber \]

Combining these equations, we obtain:

\[S_{ensemble} = k \ln\frac{A!}{\prod_j{a_j}!} \nonumber \]

Rearranging:

\[S_{ensemble} = k \ln{A!}-k \sum_j{\ln{a_j!}} \nonumber \]

Using Sterling's approximation:

\[\begin{split}S_{ensemble} &= k A\ln{A}-k A - k \sum_j{a_j\ln{a_j}} + k \sum_j{a_j} \\ &= k A\ln{A}- k \sum_j{a_j\ln{a_j}}\end{split} \nonumber \]

Since:

\[\sum_j{a_j}=A \nonumber \]

The probability of finding the system in state \(a_j\) is:

\[p_j=\frac{a_j}{A} \nonumber \]

Rearranging:

\[a_j = p_jA \nonumber \]

Plugging in:

\[S_{ensemble}=k A\ln{A}- k \sum_j{p_jA\ln{p_jA}} \nonumber \]

Rearranging:

\[S_{ensemble}=k A\ln{A}- k \sum_j{p_jA\ln{p_j}}- k \sum_j{p_jA\ln{A}} \nonumber \]

If \(A\) is constant, then:

\[k \sum_j{p_jA\ln{A}} = k A\ln{A}\sum_j{p_j} \nonumber \]

Since:

\(\sum_j{p_j} = 1\)

We get:

\[S_{ensemble}=k A\ln{A}- k \sum_j{p_jA\ln{p_j}}- k A\ln{A} \nonumber \]

The first and last term cancel out:

\[S_{ensemble}=- k \sum_j{p_jA\ln{p_j}} \nonumber \]

We can divide by \(A\) to get the entropy of the system:

\[S_{system}=- k \sum_j{p_j\ln{p_j}} \label{eq10}  \]

If all the \(p_j\) are zero except for the for one, then the system is perfectly ordered and the entropy of the system is zero. The probability of being in state \(j\) is

\[p_j=\frac{e^{-\beta E_j}}{Q} \label{eq15}  \]

Plugging Equation \ref{eq15} into Equation \ref{eq10} results in

\[\begin{align*}S &= - k \sum_j{\frac{e^{-\beta E_j}}{Q}\ln{\frac{e^{-\beta E_j}}{Q}}} \\[4pt] &= - k \sum_j{\frac{e^{-\beta E_j}}{Q}\left(-\beta E_j- \ln{Q}\right)} \\[4pt] &= - \beta k \sum_j{\frac{E_je^{-\beta E_j}}{Q}}+\frac{k\ln{Q}}{Q}\sum_j{e^{-\beta E_j}} \end{align*} \]

Making use of:

\[\beta k=\frac{1}{T} \nonumber \]

And:

\[\sum{\frac{e^{-\beta E_j}}{Q}}=\sum{p_j}=1 \nonumber \]

We obtain:

\[S= \dfrac{U}{T} + k\ln Q \label{20.42}   \]


## 20.9: The Statistical Definition of Entropy is Analogous to the Thermodynamic Definition
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/20%3A_Entropy_and_The_Second_Law_of_Thermodynamics/20.09%3A_The_Statistical_Definition_of_Entropy_is_Analogous_to_the_Thermodynamic_Definition

The laws of thermodynamics can be understood in two ways: by looking at large-scale properties like temperature and pressure, or by examining how countless tiny atoms move and interact. Both perspectives lead to the same laws, even though the reasoning behind them is quite different.

We learned earlier that entropy, \(S\), is related to the number of microstates, \(W\), in an ensemble with \(A\) systems:

\[S_{ensemble}=k_B \ln{W} \label{eq1} \]

and

\[W=\frac{A!}{\prod_j{a_j}!} \label{eq2} \]

Combining Equations \ref{eq1} and \ref{eq2} to get:

\[\begin{split} S_{ensemble} &= k_B \ln{\frac{A!}{\prod_j{a_j}!}} \\[4pt] &= k_B \ln{A!}-k_B\sum_j{\ln{a_j}!} \end{split} \nonumber \]

Using Sterling's approximation:

\[\ln{A!} \approx A\ln{A}-A \nonumber \]

We obtain:

\[S_{ensemble} = k_B A \ln{A}-k_BA-k_B\sum_j{a_j\ln{a_j}}+k_B\sum{a_j} \nonumber \]

Since:

\[A=\sum{a_j} \nonumber \]

The expression simplifies to:

\[S_{ensemble} = k_B A \ln{A}-k_B\sum_j{a_j\ln{a_j}} \nonumber \]

We can make use of the fact that the number of microstates in state \(j\) is equal to the total number of microstates multiplied by the probability of finding the system in state \(j\), \(p_j\):

\[a_j=p_jA \nonumber \]

Plugging in, we obtain

\[\begin{split}S_{ensemble} &= k_B A \ln{A}-k_B\sum_j{p_jA\ln{p_jA}} \\[4pt] &= k_B A \ln{A}-k_B\sum_j{p_jA\ln{p_j}}-k_B\sum_j{p_jA\ln{A}} \end{split} \nonumber \]

Since \(A\) is a constant and the sum of the probabilities of finding the system in state \(j\) is always 1:

\[\sum{p_j}=1 \nonumber \]

The first and last term cancel out:

\[S_{ensemble} = -k_BA\sum_j{p_j\ln{p_j}} \nonumber \]

We can use that the entropy of the system is the entropy of the ensemble divided by the number of systems:

\[S_{system}=S_{ensemble}/A \nonumber \]

Dividing by \(A\), we obtain:

\[S_{system} = -k_B\sum_j{p_j\ln{p_j}} \nonumber \]

We can differentiate this equation and dropping the subscript:

\[dS = -k_B\sum_j{\left(dp_j+\ln{p_j}dp_j\right)} \nonumber \]

Since \(\sum_j{p_j}=1\), the derivative \(\sum_j{dp_j}=0\):

\[dS = -k_B\sum_j{\ln{p_j}dp_j} \nonumber \]

In short:

\[\sum_j{\ln{p_j}dp_j}=-\frac{\delta q_{rev}}{k_BT} \nonumber \]

Plugging in:

\[dS = \frac{\delta q_{rev}}{T} \label{10} \]

The thermodynamic definition of entropy comes from macroscopic observations. In classical thermodynamics, entropy is defined as the measure of energy dispersal in a system (Equation \ref{10}). ​It tells us how much heat is spread out or distributed in a system at temperature. This definition is practical and works well at the bulk level but does not say why entropy behaves this way.

The statistical definition of entropy in Equation \ref{eq1}, developed by Boltzmann, defines entropy in terms of the number of possible microstates that correspond to the same overall macroscopic state (macrostate). This shows that entropy measures the degree of microscopic disorder or multiplicity of arrangements consistent with what we see at the macroscopic level.

Both definitions describe the same underlying concept:

    
- The thermodynamic view says entropy measures the spread of energy in terms of heat and temperature.
    
- The statistical view says entropy measures the spread of possible microstates that energy can occupy.

They are equivalent because a system with more accessible microstates (higher disorder) will also tend to have greater energy dispersal, and thus higher entropy. In fact, the statistical definition explains why the thermodynamic definition works: macroscopic energy dispersal arises from the overwhelming number of microscopic ways energy can be arranged.
