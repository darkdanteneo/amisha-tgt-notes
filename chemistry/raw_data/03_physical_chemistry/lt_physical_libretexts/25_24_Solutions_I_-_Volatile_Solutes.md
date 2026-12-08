# 24: Solutions I - Volatile Solutes
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes


## 24.1: A Mixture is a Combination of Two or More Substances
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.01%3A_A_Mixture_is_a_Combination_of_Two_or_More_Substances

So far, we have only discussed systems that are comprised of one component. Because a lot of chemistry occurs in mixtures or produces a mixture, chemists need to consider the thermodynamics of mixtures. A mixture can consist of many different components, however, for the sake of simplicity, we will restrict ourselves for now to two-component mixtures. Two-component mixtures can consist of two gases, two liquids, two solids, or even a liquid and a gas.

## Partial Quantities and Scaling

Let's consider a two-component system where the volume and number of moles are changing. For example, we could have a system of a certain size of 1 and reduce its size stepwise in successive steps by taking half of it and throwing the other half away. The number of moles of each component, \(n_1\) and \(n_2\), will change as the volume of the system, \(V\), changes:

\[dn_1=n_1dV \nonumber \]

\[dn_2=n_2dV \nonumber \]

The extensive Gibbs free energy will be affected the same way:

\[dG = GdV \nonumber \]

At constant \(T\) and \(P\) we can write:

\[dG = \cancel{-SdT} + \cancel{VdP} + \mu_1dn_1+\mu _2dn_2 \nonumber \]

So:

\[dG = \mu _1dn_1+\mu _2dn_2 \nonumber \]

\[GdV = \mu _1n_1dV+\mu _2n_2dV \nonumber \]

If we integrate this from the original size, 1, down to 0 (or 0 to 1, it does not matter). We get:

\[ \int_0^1 GdV= \int_0^1 \mu _1n_1dV+ \int_0^1 \mu _2n_2dV \nonumber \]

\[G \int_0^1 dV= \mu _1n_1 \int_0^1 dV+\mu _2n_2 \int_0^1 dV \nonumber \]

\[G=\mu _1n_1+\mu _2n_2 \nonumber \]

By the same argument we have:

\[V=\bar{V}_{1}n_1+\bar{V}_{2}n_2 \nonumber \]

where \(\bar{V}_i\) is the partial molar volume for component \(i\). These partial molar volumes are generally a function of composition (and \(P\), \(T\)) and have been tabulated for a number of liquid systems. They allow us to calculate the real volume of a binary mixture. Volumes are generally speaking not strictly additive. This fact is typically ignored in volumetric analysis and the use of molarities. Fortunately the deviations are often negligible in dilute solutions.

For phase diagrams, molarity (moles per liter) is not a very suitable quantity to use for concentration due to its volume dependence. Usually we work with mole fractions or molalities (moles per kilogram), where there are no volume dependencies.

## Gaseous Mixtures

Gases can always mix in any ratio and mixtures typically act close to ideal unless heavily compressed or brought to low temperatures. The only exception is if the gases react (e.g, HCl and NH3). Gas molecules experience little interaction with each other and, therefore, it does not matter much whether the molecules are different or the same. The total pressure can be computed by adding the partial pressures of the two components (Dalton's Law of Partial Pressures):

\[P_{total} = P_1 + P_2 \label{PreDalton}   \]

## Liquid Mixtures

There are binary liquid systems that are fully miscible and are said to act as ideal solutions. Liquid molecules typically experience strong interactions with their neighbors. For the solution to be ideal, the interactions must remain equally strong even when the neighboring substance is different. This means they must be chemically similar. For this reason, liquid binaries are often not ideal. The next nearest thing are regular solutions. Even these systems can display phase segregation and limited mutual solubilities at low temperatures. Many liquid-liquid binaries diverge from ideality even more than the regular solutions and many of them are hardly miscible at all.

    Table 24.1.1: Solutions
     | 
        

             | Solution/mixture
             | Interactions
             | Miscibility
        
    
    
        

             | Ideal gas
             | none
             | complete
        
        

             | Ideal liquid
             | strong but similar
             | complete
        
        

             | Regular liquid
             | strong, modestly dissimilar
             | not always complete
        
        

             | Real liquid
             | often strongly dissimilar
             | partial or none
        
    

## Solid Mixtures

Solid binaries tend to be even less miscible than liquid binaries to the point that immiscibility is the rule and miscibility is the exception. Even totally miscible systems like electrum (the alloys of silver and gold) are far from ideal.

Figure 24.1.1: Electrum coin of the Byzantine Emperor Alexius I Comnenus. (CC-BY-SA-3.0; Classical Numismatic Group, Inc. http://www.cngcoins.com)

Another point of practical (kinetic rather than thermodynamic) importance is that even if two compounds are able to form a homogeneous solid solution, it usually takes heating for prolonged periods to get them to mix because solid diffusion is typically very slow. Nevertheless, solid solubility is an important issue for many systems, particularly for metal alloys. Two molecular solid substances that differ vastly in shape, size, polarity and or hydrogen bonding (e.g. organic compounds) typically have negligible mutual solid solubility. The latter fact is frequently exploited in organic chemistry to purify compounds through recrystallization.

 

Solid solutions are relatively infrequent and never ideal.

## Ideal liquid/Ideal Gas Phase Diagrams

Let's mix two liquids together. Liquids typically have different boiling points, with one being more volatile than the other. The vapor pressure of a component scales simply with the equilibrium vapor pressure of the pure component. In the gas phase, Dalton's law is applicable:

\[y_i= \dfrac{P_i}{P_{total}} \label{Dalton} \]

This is a consequence of the fact that ideal gases do not interact. The latter implies that the total pressure is simply the sum of the partial ones:

\[P_{total} = \sum_i^N P_i \nonumber \]

If the liquid solution is ideal, then the vapor pressure of both components follow Raoult's law, which states that the equilibrium vapor pressure above the mixture is the equilibrium pressure of the pure component times the mole fraction:

\[P_i = \chi_i P^\circ_i \label{Raoult} \]

    
- \(P_i\) is the vapor pressure of component \(i\) in the mixture
    
- \(P^\circ_i\) is equilibrium vapor pressure of the pure component \(i\).
    
- \(\chi_i\) is the mole fraction of \(i^{th}\) component in the liquid phase.

Note that values for pure components are typically indicated by adding an asterisk \(^\circ\) superscript.

The idea behind Raoult's law is that if the interactions are similar, it is a matter of random chance which component sits at the interface at any given moment. The equilibrium vapor pressure has to do with the probability that a molecule escapes from the interface into the gas phase and is dependent on both the substances volatility and the number that cover the surface. This leads to Raoult's Law, where we must multiply the vapor pressure of the pure liquid (volatility) by the mole fraction (number on the surface).

 

Raoult's law seldom holds completely, which is more applicable if the two components are almost chemically identical like two isomers, e.g., 1-propanol and 2-propanol.

## The Pressure Phase Diagram

If we assume that temperature is constant, we can plot the total pressure for both Dalton and Raoult's laws versus composition (of gas: \(y_1\) and liquid: \(\chi_1\) on the same axis).

Liquid Phase:

\[\begin{align} P_{total} &= P_1 + P_2 \nonumber \\[4pt] &= \chi_1P^\circ_1 +\chi_2P^\circ_2 \nonumber \\[4pt] &= \chi_1P^\circ_1 +(1-\chi_1)P^\circ_2 \nonumber \\[4pt] &= P^\circ_2- \chi_1(P^\circ_2-P^\circ_1) \label{liquidus} \end{align} \]

Clearly this is a straight line going from \(P^\circ_2\) at \(x=0\) to \(P^\circ_1\) at \(x=1\).

However the composition of the vapor in equilibrium with a liquid at a given mole fraction \(\chi\) is different than that of the liquid. So \(y\) is not \(\chi\). If we take Dalton's law (Equation \(\ref{Dalton}\)) and substitute Raoult's Law (Equation \(\ref{Raoult}\)) in the numerator and the straight line in the denominator we get:

\[y_1 = \dfrac{\chi_1 P^\circ_1}{P^\circ_2- \chi_1(P^\circ_2-P^\circ_1)} \label{vaporus1﻿} \]

 

Suppose \(P^\circ_1 = 50\) Torr and \(P^\circ_2 = 25\) Torr. If \(\chi_1= 0.6\) what is the composition of the vapor?

We can rearrange Equations \(\ref{liquidus}\) and \(\ref{vaporus1﻿}\) to plot the total pressure as function of \(y_1\):

\[P_{total}= \dfrac{P^\circ_1P^\circ_2 }{P^\circ_1 + (P^\circ_2-P^\circ_1)y_1} \label{vaporus2} \]

This is not a straight line.

Figure 24.1.1: an ideal-ideal phase diagram for the binary system of toluene (A) and benzene (B). The curves are calculated from Equations \(\ref{liquidus}\) and \(\ref{vaporus2}\).

As you can see when we plot both lines we get a diagram with three regions. At high pressures we just have a liquid. At low pressures we just have a gas. In between we have a phase gap or two phase region. Points inside this region represent states that the system cannot achieve homogeneously. The horizontal tie-line shows which two phases coexists. I used the same 25 and 50 Torr values for the pure equilibrium pressures as in the question above. If you try to make a system with overall composition x and impose a pressure that falls in the forbidden zone you get two phases: a gaseous one that is richer in the more volatile component and a liquid one that is poorer in the volatile component than the overall composition would indicate.

## The Temperature Phase Diagram

Note that the question: what phase do we have when? is really a function of both \(P\) and \(T\), so that if we want to represent all our knowledge in a diagram we should make it a three dimensional picture. This is not so easy to draw and not easy to comprehend visually either. This is why we usually look at a 2D cross section of the 3D space.

The above diagram is isothermal: we vary \(P\), keeping \(T\) constant. It is, however, more usual (and easier) to do it the other way around. We keep pressure constant (say 1 bar, that's easy) and start heating things up isobarically.

The boiling points of our mixtures can also be plotted against \(x\) (the liquid composition) and \(y\) (the gaseous one) on the same horizontal axis. Again because in general \(y\) is not equal \(x\) we get two different curves. Neither of them are straight lines in this case and we end up with a lens-shaped two phase region:

binary T-X diagram showing the lever rule

What happens to a mixture with a given overall composition x(=x1) when it is brought to a temperature where it boils can be seen at the intersection of a vertical line (an isopleth) at \(x_{overall}\) and a horizontal one (an isotherm) at \(T_{boil}\). If the intersection points in inside the two phase region a vapor phase and a liquid phase result that have a different composition from the overall one. The vapor phase is always richer in the more volatile component (the one with the lowest boiling point, on the left in the diagram). The liquid phase is enriched in the less volatile one.

### The Lever Rule

How much of each phase is present is represented by the arrows in the diagram. The amount of liquid is proportional to the left arrow, the amount of gas to the right one (i.e. it works crosswise). The composition of the liquid in equilibrium with the vapor is:

\[x_2 = \dfrac{n^{liq}_2}{n^{liq}_{1+2}} \nonumber \]

\[x_2^*n^{liq}_{1+2} = n^{liq}_2 \nonumber \]

The composition of the vapor is:

\[y_2 = \dfrac{n^{gas}_2}{n^{gas}_{1+2}} \nonumber \]

\[y_2^*n^{gas}_{1+2} = n^{gas}_2 \nonumber \]

The overall composition is:

\[x_{all} = \dfrac{n^{liq+gas}_2 }{n^{liq+gas}_{1+2}} \nonumber \]

\[x_{all}^*n^{liq+gas}_{1+2} = n^{gas}_2+n^{liq}_2 \nonumber \]

\[x_{all}^*n^{liq+gas}_{1+2} = y_2^*n^{gas}_{1+2}+x_2^*n^{liq}_{1+2} \nonumber \]

\[x_{all}^*n^{gas}_{1+2}+x_{all}^*n^{liq}_{1+2} = y_2^*n^{gas}_{1+2}+x_2^*n^{liq}_{1+2} \nonumber \]

Thus:

\[ \dfrac{n^{liq}_{1+2} }{n^{gas}_{1+2}} = \dfrac{y_2-x_{all}}{ x_{all}-x_2} \nonumber \]

### Distillation

The difference in composition between the gas and the liquid can be exploited to separate the two components, at least partially. We could trap the vapor and cool it down to form a liquid with a different composition. We could then boil it again and repeat the process. Each time the vapor will be more enriched in the volatile phase whereas the residual liquid is more enriched in the less volatile one. This process is known as distillation. In practice the process is done one a fractionation column which makes it possible to have a series of vapor-liquid equilibria at once.

A good degree of purity can be reached this way, although 100% purity would take an infinite number of distillation steps.


## 24.2: The Gibbs-Duhem Equation Relates Chemical Potential and Composition at Equilibrium
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.02%3A_The_Gibbs-Duhem_Equation_Relates_Chemical_Potential_and_Composition_at_Equilibrium

At equilibrium, there is no change in chemical potential for the system:

\[\sum_i n_i d\mu_i = 0 \label{eq1} \]

This is the Gibbs-Duhem relationship and it places a compositional constraint upon any changes in the chemical potential in a mixture at constant temperature and pressure for a given composition. This result is easily derived when one considers that \(\mu_i\) represents the partial molar Gibbs function for component \(i\). And as with other partial molar quantities:

\[ G_\text{tot} = \sum_i n_i \mu_i \nonumber \]

Taking the derivative of both sides yields:

\[ dG_\text{tot} = \sum_i n_i d \mu_i + \sum_i \mu_i d n_i \nonumber \]

But \(dG\) can also be expressed as:

\[dG = Vdp - sdT + \sum_i \mu_i d n_i \nonumber \]

Setting these two expressions equal to one another:

\[ \sum_i n_i d \mu_i + \cancel{ \sum_i \mu_i d n_i } = Vdp - sdT + \cancel{ \sum_i \mu_i d n_i} \nonumber \]

And after canceling terms, one gets:

\[ \sum_i n_i d \mu_i = Vdp - sdT \label{eq41} \]

For a system at constant temperature and pressure:

\[V~dp - s~dT = 0 \label{eq42} \]

Substituting Equation \ref{eq42} into \ref{eq41} results in the Gibbs-Duhem equation (Equation \ref{eq1}). This expression relates how the chemical potential can change for a given composition while the system maintains equilibrium.

## Gibbs-Duhem for Binary Systems

For a binary system consisting of components two components, \(A\) and \(B\):

\[ n_Bd\mu_B + n_Ad\mu_A = 0  \nonumber \]

Rearranging:

\[ d\mu_B = -\dfrac{n_A}{n_B} d\mu_A \nonumber \]

Consider a Gibbs free energy that only includes \(μ_n\) conjugate variables as we obtained it from our scaling experiment at \(T\) and \(P\) constant:

\[G = \mu_An_A + \mu_Bn_B \nonumber \]

Consider a change in \(G\):

\[ \begin{align*} dG &= d(\mu_An_A) + d(\mu_Bn_B) \\[4pt] &= n_Ad\mu_A+\mu_Adn_A + n_Bd\mu_B+\mu_Bdn_B \end{align*} \]

However, if we simply write out a change in \(G\) due to the number of moles we have:

\[dG = \mu_A dn_A +\mu_B dn_B \nonumber \]

Consequently the other terms must add up to zero:

\[0 = n_Ad\mu_A+ n_Bd\mu_B \nonumber \]

\[d\mu_A= - \dfrac{n_B}{n_A}d\mu_B \nonumber \]

\[d\mu_A= - \dfrac{\chi_B}{\chi_A}d\mu_B \nonumber \]

In the last step we have simply divided both denominator and numerator by the total number of moles. This expression is the Gibbs-Duhem equation for a 2-component system. It relates the change in one thermodynamic potential (\(d\mu_A\)) to the other (\(d\mu_B\)).

The Gibbs-Duhem equation relates the change in one thermodynamic potential (\(d\mu_A\)) to the other (\(d\mu_B\)).

## Gibbs-Duhem in the Ideal Case

In the ideal case we have:

\[\mu_B = \mu^*_B + RT \ln x_B \nonumber \]

Gibbs-Duhem gives:

\[d\mu_A = - \dfrac{\chi_B}{\chi_A} d\mu_B \nonumber \]

As:

\[d\mu_B = 0 + \dfrac{RT}{\chi_B} \nonumber \]

with \(x_B\) being the only active variable at constant temperature, we get:

\[d\mu_A = - \dfrac{\chi_B}{\chi_A} \dfrac{RT}{\chi_B} = \dfrac{RT}{\chi_A} \nonumber \]

If we now wish to find \(\mu_A\) we need to integrate \(d\mu_A\), e.g. form pure 1 to \(\chi_A\). This produces:

\[\mu_A = \mu^*_A + RT \ln \chi_A \nonumber \]

This demonstrates that Raoult's law can only hold over the whole range for one component if it also holds for the other over the whole range.


## 24.3: Chemical Potential of Each Component Has the Same Value in Each Phase in Which the Component Appears
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.03%3A_Chemical_Potential_of_Each_Component_Has_the_Same_Value_in_Each_Phase_in_Which_the_Component_Appears

In much the same fashion as the partial molar volume is defined, the partial molar Gibbs function is defined for compound \(i\) in a mixture:

\[ \mu_i = \left( \dfrac{\partial G}{\partial n_i} \right) _{P,T,n_j\neq i} \label{eq1}  \]

The partial molar function is of particular importance and is called the chemical potential. The chemical potential tells how the Gibbs function will change as the composition of the mixture changes. Since systems tend to seek a minimum aggregate Gibbs function, the chemical potential will point to the direction the system can move in order to reduce the total Gibbs function and reach equilibrium. In general, the total change in the Gibbs function (\(dG\)) can be calculated from:

\[dG = \left( \dfrac{\partial G}{\partial P} \right) _{T,n_i} dP + \left( \dfrac{\partial G}{\partial T} \right) _{P, n_i }dT + \sum_i \left( \dfrac{\partial G}{\partial n_i} \right) _{T,n_j\neq i} dn_i \nonumber \]

Or, by substituting the definition for the chemical potential, and evaluating the pressure and temperature derivatives:

\[dG = VdP - SdT + \sum_i \mu_i dn_i \nonumber \]

But as it turns out, the chemical potential can be defined as the partial molar quantity of any of the four major thermodynamic functions \(U\), \(H\), \(A\), or \(G\):

    Table \(\PageIndex{1}\): Chemical potential can be defined as the partial molar derivative any of the four major thermodynamic functions
    
        

             | \(dU = TdS - PdV + \sum_i \mu_i dn_i \)
             | \(\mu_i = \left( \dfrac{\partial U}{\partial n_i} \right) _{S,V,n_j\neq i}\)
        
        

             | \(dH = TdS - VdT + \sum_i \mu_i dn_i \)
             | \(\mu_i = \left( \dfrac{\partial H}{\partial n_i} \right) _{S,P,n_j\neq i}\)
        
        

             | \(dA = -PdV - TdS + \sum_i \mu_i dn_i \)
             | \(\mu_i = \left( \dfrac{\partial A}{\partial n_i} \right) _{V,T,n_j\neq i}\)
        
        

             | \(dG = VdP - SdT + \sum_i \mu_i dn_i \)
             | \(\mu_i = \left( \dfrac{\partial G}{\partial n_i} \right) _{P,T,n_j\neq i}\)
        
    

The last definition, in which the chemical potential is defined as the partial molar Gibbs function, is the most commonly used, and perhaps the most useful (Equation \ref{eq1}). As the partial most Gibbs function, it is easy to show that:

\[d\mu = VdP - SdT \nonumber \]

where \(V\) is the molar volume, and \(S\) is the molar entropy. Using this expression, it is easy to show that:

\[\left( \dfrac{\partial \mu}{\partial P} \right) _{T} = V \nonumber \]

and so at constant temperature:

\[ \int_{\mu^o}^{\mu} d\mu = \int_{P^o}^{P} V\,dP \label{eq5}  \]

So that for a substance for which the molar volume is fairly independent of pressure at constant temperature (i. e., \(\kappa_T\) is very small), therefore Equation \ref{eq5} becomes:

\[ \int_{\mu^o}^{\mu} d\mu = V \int_{P^o}^{P} dP \nonumber \]

\[ \mu - \mu^o = V(P-P^o) \nonumber \]

or:

\[ \mu = \mu^o + V(P-P^o) \nonumber \]

Where \(P^o\) is the standard state pressure (1 bar) and \(\mu^o\) is the chemical potential at the standard pressure. If the substance is highly compressible (such as a gas) the pressure dependence of the molar volume is needed to complete the integral. If the substance is an ideal gas:

\[V =\dfrac{RT}{P} \nonumber \]

So at constant temperature, Equation \ref{eq5} then becomes:

\[ \int_{\mu^o}^{\mu} d\mu = RT int_{P^o}^{P} \dfrac{dP}{P} \label{eq5b}  \]

or:

\[ \mu = \mu^o + RT \ln \left(\dfrac{P}{P^o} \right)  \nonumber \]

A lot of chemistry takes place in solution and therefore this topic is of prime interest for chemistry.

## Thermodynamic potentials of solutions

The Gibbs free energy of an ideal gas depends logarithmically on pressure:

\[G = G^o + RT \ln \dfrac{P}{P^o} \nonumber \]

Po is is often dropped out of the formula. and we write:

\[G = G^o + RT \ln P \nonumber \]

Notice however that although \(P\) and \(P/P^o\) have the same numerical value, the dimensions are different. \(P\) usually has dimensions of bar, but \(P/P^o\) is dimensionless.

If we have a gas mixture we can hold the same logarithmic argument for each partial pressure as the gases do not notice each other. We do need to take into account the number of moles of each and work with (partial) molar values, i.e. the thermodynamic potential:

\[μ_j = μ_j^o + RT \ln \dfrac{P_j}{P^o} \label{B}   \]

If we are dealing with an equilibrium over an ideal liquid solution the situation in the gas phase gives us a probe for the situation in the liquid. The equilibrium must hold for each of all components j (say two in binary mixture). That means that for each of them the thermodynamic potential in the liquid and in the gas must be equal:

\[μ_j^{sln} = μ_j^{gas} \nonumber \]

for all \(j\). Consider what happens to a pure component, e.g. \(j=1\) in equilibrium with its vapor. We can write:

\[μ_1^{pure \,liq}= μ_1^{pure\, vapor}=μ_1^o + RT \ln \dfrac{P^*_1}{P^o} \nonumber \]

The asterisk in \(P^*_1\) denotes the equilibrium vapor pressure of pure component 1 and we will use that to indicate the thermodynamic potential of pure compounds too:

\[μ_1^{*liq}= μ_1^o + RT \ln \dfrac{P^*_1}{P^o} \label{A}   \]

Combining Equations \(\ref{A}\) and \(\ref{B}\) we find a relationship between the solution and the pure liquid:

\[μ_j^{sln}=μ^*_j + RT \ln \dfrac{P_j}{P^*_j} \nonumber \]

Notice that the gas and its pressure is used to link the mixture and the pure compound.


## 24.4: Ideal Solutions obey Raoult's Law
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.04%3A_Ideal_Solutions_obey_Raoult's_Law

Liquids tend to be volatile, and as such will enter the vapor phase when the temperature is increased to a high enough value, provided they do not decompose first. A volatile liquid is one that has an appreciable vapor pressure at the specified temperature. An ideal mixture containing at least one volatile liquid can be described using Raoult’s Law:

\[P_j = x_jP^*_j \nonumber \]

Raoult’s law can be used to predict the total vapor pressure above a mixture of two volatile liquids. As it turns out, the composition of the vapor will be different than that of the two liquids, with the more volatile compound having a larger mole fraction in the vapor phase than in the liquid phase. This is summarized in the following diagram for an ideal mixture of two compounds, water and ethanol at 75 °C. At this temperature, water a pure vapor pressure of 384 Torr and ethanol has a pure vapor pressure of 945 Torr. In Figure 24.4.1, the composition of the liquid phase is represented by the solid line and the composition of the vapor phase is represented by the dashed line.

Figure 24.4.1: The composition of the liquid phase (solid line) and the vapor phase (dashed lined) as a function of mole fraction according to Raoult's law. The solution is a mixture of water and ethanol. \(P_A\) is the vapor pressure of pure water and \(P_B\) is the vapor pressure of pure ethanol at 75 °C

Often, it is desirable to depict the phase diagram at a single pressure so that temperature and composition are the variables included in the graphical representation. In such a diagram, the vapor, which exists at higher temperatures) is indicated at the top of the diagram, while the liquid is at the bottom. A typical temperature vs. composition diagram is depicted in Figure 24.4.2 for an ideal mixture of two volatile liquids.

Figure 24.4.2: A typical temperature vs. composition diagram.

In this diagram, \(T_A\) and \(T_B\) represent the boiling points of pure compounds \(A\) and \(B\). If a system having the composition indicated by \(\chi_B^c\) has its temperature increased to that indicated by point \(c\), The system will consist of two phases, a liquid phase, with a composition indicated by \(\chi_B^d\) and a vapor phase indicated with a composition indicated by \(\chi_B^b\). The relative amounts of material in each phase can be described by the lever rule, as described previously.

Further, if the vapor with composition \(\chi_B^b\) is condensed (the temperature is lowered to that indicated by point b') and re-vaporized, the new vapor will have the composition consistent with \(\chi_B^a\). This demonstrates how the more volatile liquid (the one with the lower boiling temperature, which is \(A\) in the case of the above diagram) can be purified from the mixture by collecting and re-evaporating fractions of the vapor. If the liquid was the desired product, one would collect fractions of the residual liquid to achieve the desired result. This process is known as distillation.

## The Gibbs energy of mixing is always negative

When we add \(n_A\) moles of component \(A\) and \(n_B\) moles of component \(B\) to form an ideal liquid solution, this is generally a spontaneous process. Let us consider the Gibbs free energy change of that process:

\[ \Delta_{mix}G = n_1\mu_1^{sln}+n_2\mu_2^{sln} - (n_1\mu_1^* + n_2\mu_2^*)  \nonumber \]

Using:

\[ \mu_i^{sln} \equiv \mu_i^* + nRTx_i\ln{x_i}  \nonumber \]

his expression simplifies to:

\[ \Delta_{mix} G = nRTx_A\ln{x_A} + nRTx_B\ln{x_B}  \nonumber \]

where \(n\) is the total moles. Mole fraction, \(x_i\), is always less than one, so the Gibbs energy of mixing is always negative; mixing is always spontaneous. We can generalize this to mixtures with more than two components:

\[ \Delta_{mix} G = nRT\sum_i{x_i\ln{x_i}}  \nonumber \]

This expression looks suspiciously familiar. Apart from a factor of \(-T\), it is just like the entropy of mixing:

\[ \Delta_{mix} S = -nR\sum_i{x_i\ln{x_i}}  \nonumber \]

Recalling the relationship between Gibbs energy and entropy:

\[ \Delta_{mix} G = \Delta_{mix}H-T\Delta_{mix}S  \nonumber \]

This leaves no room at all for an enthalpy effect:

\[ \Delta_{mix} H = 0  \nonumber \]

Even though there are strong interactions between neighboring particles in liquids, there is no enthalpy change. This implies that it does not matter what the neighboring molecules are. If we represent the average interaction energy between molecule \(i\) and \(j\) by \(U_{ij}\), we are assuming that \(U_{ij}\) is always the same. In practice, this is seldom the case. It usually does matter and then the enthalpy term is not zero. As this affects the thermodynamics of the liquid solution, it should also affect the vapor pressures that are in equilibrium with it.

## In the ideal case, volumes are additive

From the change of \(G\) in its natural variables, we know that:

\[ \left (\dfrac{\partial G}{\partial P} \right)_T =V \nonumber \]

This means that if we take

\[ \left (\dfrac{\partial \Delta G}{\partial P} \right)_T =\Delta V_{mix} \nonumber \]

In the ideal case we get:

\[ \left (\dfrac{\partial \Delta G^{ideal}}{\partial P} \right)_T =\Delta V_{mix}^{ideal} \nonumber \]

\[ \left (\dfrac{\partial RT ( n_1 \ln x_1 + n_2\ln x_2)}{\partial P} \right)_T =\Delta V_{mix}^{ideal} =0 \nonumber \]

In the ideal case, volumes are additive and we need not worry about how the partial molar volumes change with composition.


## 24.5: Most Solutions are Not Ideal
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.05%3A_Most_Solutions_are_Not_Ideal

If we plot the partial pressure of one component, \(P_1\), above a mixture with a mole fraction \(x_1\), we should get a straight line with a slope of \(P^*_1\) (Raoult's law). Above non-ideal solutions the graph will no longer be a straight line but a curve. However towards \(x_1=1\) the curve typically approaches the Raoult line. On the other extreme, there often is a more or less linear region as well, but with a different slope (Figure 24.5.1
). This means that we can identify two limiting laws:

    
- For \(x \rightarrow 0\):  Henry's law :

\[P_1 = K_H x_1 \nonumber \]

    
- For \(x \rightarrow 1\):  Raoult's law :

\[P_1 = P^*_1 x_1 \nonumber \]

This implies that the straight line that indicates the Henry expression will intersect the y-axis at \(x=1\) (pure compound) at a different point than \(P^*\). For \(x \rightarrow 0\) (low concentrations) we can speak of component 1 being the solute (the minority component). At the other end \(x \rightarrow 1\) it plays the role of the solvent (majority component).

Figure 24.5.1
: Vapor pressure above an ideal and a non-ideal solution

Another thing to note is that \(P^*\) is a property of one pure component, the value of \(K_H\) by contrast is a property of the combination of two components, so it needs to be measured for each solute-solvent combination.

As you can see we have a description for both the high and the low end, but not in the middle. In general, the more modest the deviations from ideality the larger the range of validity of the two limiting laws. The way to determine \(K_H\) would be to actually determine vapor pressures. How about the other component? Do we need to measure them too? Fortunately we can use thermodynamics to answer this question with no. There is a handy expression that saves us the trouble.


## 24.6: Vapor Pressures of Volatile Binary Solutions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.06%3A_Vapor_Pressures_of_Volatile_Binary_Solutions

The behaviors of ideal solutions of volatile compounds follow Raoult’s Law. Henry’s Law can be used to describe the deviations from ideality. Henry's law states:

\[ P_B = k_H P_B^o \nonumber \]

For which the Henry’s Law constant (\(k_H\)) is determined for the specific compound. Henry’s Law is often used to describe the solubilities of gases in liquids. The relationship to Raoult’s Law is summarized in Figure \(\PageIndex{1}\).

Figure \(\PageIndex{1}\): The relationship between Raoult's Law and Henry's Law for a binary mixture.

Henry’s Law is depicted by the upper straight line and Raoult’s Law by the lower.

Example \(\PageIndex{1}\): Solubility of Carbon Dioxide in Water

The solubility of \(CO_2(g)\) in water at 25 oC is 3.32 x 10-2 M with a partial pressure of \(CO_2\) over the solution of 1 bar. Assuming the density of a saturated solution to be 1 kg/L, calculate the Henry’s Law constant for \(CO_2\).

Solution:

In one L of solution, there is 1000 g of water (assuming the mass of CO2 dissolved is negligible.)

\[ (1000 \,g) \left( \dfrac{1\, mol}{18.02\,g} \right) = 55\, mol\, H_2O \nonumber \]

The solubility of \(CO_2\) can be used to find the number of moles of \(CO_2\) dissolved in 1 L of solution also:

\[ \dfrac{3.32 \times 10^{-2} mol}{L} \cdot 1 \,L = 3.32 \times 10^{-2} mol\, CO_2 \nonumber \]

and so the mol fraction of \(CO_2\) is

\[ \chi_b = \dfrac{3.32 \times 10^{-2} mol}{55.5 \, mol} = 5.98 \times 10^{-4} \nonumber \]

And so

\[10^5\, Pa = 5.98 \times 10^{-4} k_H \nonumber \]

or

\[ k_H = 1.67 \times 10^9\, Pa \nonumber \]

## Azeotropes

An azeotrope is defined as the common composition of vapor and liquid when they have the same composition.

Figure \(\PageIndex{2}\): Phase diagrams for (left) a maximum boiling point azeotrope and (right) Ta maximum boiling point azeotrope.

Azeotropes can be either maximum boiling or minimum boiling, as show in Figure \(\PageIndex{2; left}\). Regardless, distillation cannot purify past the azeotrope point, since the vapor and the liquid phases have the same composition. If a system forms a minimum boiling azeotrope and has a range of compositions and temperatures at which two liquid phases exist, the phase diagram might look like Figure \(\PageIndex{2; right}\):

Figure \(\PageIndex{3}\): Phase diagram for a binary solution with the boiling point of a minimum boiling azeotrope that is higher that when components are miscible (single phase).

Another possibility that is common is for two substances to form a two-phase liquid, form a minimum boiling azeotrope, but for the azeotrope to boil at a temperature below which the two liquid phases become miscible. In this case, the phase diagram will look like Figure \(\PageIndex{3}\).

Example \(\PageIndex{1}\):

In the diagram, make up of a system in each region is summarized below the diagram. The point e indicates the azeotrope composition and boiling temperature.

    
- Single phase liquid (mostly compound A)
    
- Single phase liquid (mostly compound B)
    
- Single phase liquid (mostly A) and vapor
    
- Single phase liquid (mostly B) and vapor
    
- Vapor (miscible at all mole fractions since it is a gas)

Solution

Within each two-phase region (III, IV, and the two-phase liquid region, the lever rule will apply to describe the composition of each phase present. So, for example, the system with the composition and temperature represented by point b (a single-phase liquid which is mostly compound A, designated by the composition at point a, and vapor with a composition designated by that at point c), will be described by the lever rule using the lengths of tie lines ­lA and lB.

 

### Gibbs-Duhem and Henry's law

What happens when Raoult does not hold over the whole range? Recall that in a gas:

\[μ_j = μ_j^o + RT \ln \dfrac{P_j}{P^o} \label{B}   \]

or

\[μ_j = μ_j^o + RT \ln P_j \nonumber \]

after dropping \(P^o=1\; bar\) out of the notation. Note that numerically this does not matter, since \(P_j\) is now assumed to be dimensionless.

Let's consider \(dμ_1\) at constant temperature:

\[dμ_1 = RT\left(\dfrac{\partial \ln P_1}{ \partial x_1}\right)dx_1 \nonumber \]

likewise:

\[dμ_2 = RT\left(\dfrac{\partial \ln P_2}{ \partial x_2}\right)dx_2 \nonumber \]

If we substitute into the Gibbs-Duhem expression we get:

\[x_1 \left(\dfrac{∂\ln P_1}{ ∂x_1}\right) dx_1+x_2 \left(\dfrac{∂\ln P_2}{∂x_2} \right) dx_2=0 \nonumber \]

Because \(dx_1= -dx_2\):

\[x_ 1 \left( \dfrac{∂\ln P_1}{ ∂x_1} \right) =x_2 \left( \dfrac{∂\ln P_2}{∂x_2} \right) \nonumber \]

(This is an alternative way of writing Gibbs-Duhem).

If in the limit for \(x_1 \rightarrow 1\) Raoult Law holds then

\[P_1 \rightarrow x_1P^*_1 \nonumber \]

Thus:

\[ \dfrac{∂ \ln P_1}{∂x_1} = \dfrac{1}{x_1} \nonumber \]

and

\[\dfrac{x_1}{x_1}=x_2 \dfrac{∂ \ln P_2}{∂x_2} \nonumber \]

\[1=x_2 \dfrac{∂ \ln P_2}{ ∂x_2} \nonumber \]

\[\dfrac{1}{x_2}= \dfrac{∂ \ln P_2}{∂x_2} \label{EqA12}   \]

We can integrate Equation \(\ref{EqA12}\) to form a logarithmic impression, but it will have an integration constant:

\[\ln P_2 =\ln x_2 + constant \nonumber \]

This constant of integration can be folded into the logarithm as a multiplicative constant, \(K\)

\[\ln P_2 = \ln \left(K x_2 \right) \nonumber \]

So for \(x_1 \rightarrow 1\) (i.e., \(x_2 \rightarrow 0\)), we get that

\[P_2=K x_2 \nonumber \]

where \(K\) is some constant, but not necessarily \(P^*\). What this shows is that when one component follows Raoult the other must follow Henry and vice versa. (Note that the ideal case is a subset of this case, in that the value of \(K\) then becomes \(P^*\) and the linearity must hold over the whole range.)

## Margules Functions

Of course a big drawback of the Henry law is that it only describes what happens at the two extremes of the phase diagram and not in the middle. In cases of moderate non-ideality, it is possible to describe the whole range (at least in good approximation) using a Margules function:

\[P_1= \left(x_1P^*_1 \right)f_{Mar} \nonumber \]

The function \(f_{Mar}\) has the shape:

\[f_{Mar}= \text{exp} \left[ αx_2^2+βx_2^3+δx_2^3 + .... \right] \nonumber \]

Notice that the Margules function involves the mole fraction of the opposite component. It is an exponential with a series expansion. with the constant and linear term missing. As you can see the function has a number of parameters \(α\), \(β\), \(δ\) etc. that need to be determined by experiment. In general, the more the system diverges from ideality, the more parameters you need. Using Gibbs-Duhem is is possible to translate the expression for \(P_1\) into the corresponding one for \(P_2\).


## 24.7: Activities of Nonideal Solutions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.07%3A_Activities_of_Nonideal_Solutions

The bulk of the discussion in this chapter dealt with ideal solutions. However, real solutions will deviate from this kind of behavior. So much as in the case of gases, where fugacity was introduced to allow us to use the ideal models, activity is used to allow for the deviation of real solutes from limiting ideal behavior. The activity of a solute is related to its concentration by

\[ a_B=\gamma \dfrac{m_B}{m^o} \nonumber \]

where \(\gamma \) is the activity coefficient, \(m_B\) is the molaliy of the solute, and \(m^o\) is unit molality. The activity coefficient is unitless in this definition, and so the activity itself is also unitless. Furthermore, the activity coefficient approaches unity as the molality of the solute approaches zero, insuring that dilute solutions behave ideally. The use of activity to describe the solute allows us to use the simple model for chemical potential by inserting the activity of a solute in place of its mole fraction:

\[ \mu_B =\mu_B^o + RT \ln a_B \nonumber \]

The problem that then remains is the measurement of the activity coefficients themselves, which may depend on temperature, pressure, and even concentration.

## Activity Coefficients for Ionic Solutes

For an ionic substance that dissociates upon dissolving

\[ MX(s) \rightarrow M^+(aq) + X^-(aq) \nonumber \]

the chemical potential of the cation can be denoted \(\mu_+\) and that of the anion as \(\mu_-\). For a solution, the total molar Gibbs function of the solutes is given by

\[G = \mu_+ + \mu_-  \nonumber \]

where

\[ \mu = \mu^* + RT \ln a \nonumber \]

where \(\mu^*\) denotes the chemical potential of an ideal solution, and \(a\) is the activity of the solute. Substituting his into the above relationship yields

\[G = \mu^*_+ + RT \ln a_+ + \mu_-^* + RT \ln a_- \nonumber \]

Using a molal definition for the activity coefficient

\[a_i = \gamma_im_i \nonumber \]

The expression for the total molar Gibbs function of the solutes becomes

\[G = \mu_+^* + RT \ln \gamma_+ m_+ + \mu_-^* + RT \ln \gamma_- m_- \nonumber \]

This expression can be rearranged to yield

\[ G = \mu_+^* + \mu_-^* + RT \ln m_+m_- + RT \ln \gamma_+\gamma _- \nonumber \]

where all of the deviation from ideal behavior comes from the last term. Unfortunately, it impossible to experimentally deconvolute the term into the specific contributions of the two ions. So instead, we use a geometric average to define the mean activity coefficient, \(\gamma _\pm\).

\[\gamma_{\pm} = \sqrt{\gamma_+\gamma_-} \nonumber \]

For a substance that dissociates according to the general process

\[ M_xX_y(s) \rightarrow x M^{y+} (aq) + yX^{x-} (aq) \nonumber \]

the expression for the mean activity coefficient is given by

\[ \gamma _{\pm} = (\gamma_+^x \gamma_-^y)^{1/x+y} \nonumber \]

### Debeye-Hückel Law

In 1923, Debeye and Hückel (Debye & Hückel, 1923) suggested a means of calculating the mean activity coefficients from experimental data. Briefly, they suggest that

\[ \log _{10} \gamma_{\pm} = \dfrac{1.824 \times 10^6}{(\epsilon T)^{3/2}} |z_++z_- | \sqrt{I} \nonumber \]

where \(\epsilon\) is the dielectric constant of the solvent, \(T\) is the temperature in K, \(z_+\) and \(z_-\) are the charges on the ions, and \(I\) is the ionic strength of the solution. \(I\) is given by

\[ I = \dfrac{1}{2} \dfrac{m_+ z_+^2 + m_-z_-^2}{m^o} \nonumber \]

For a solution in water at 25 oC,

As seen before activities are a way to account for deviation from ideal behavior while still keeping the formulism for the ideal case intact. For example in a ideal solution we have:

\[μ^{sln} = μ^* + RT \ln x_i \nonumber \]

is replaced by

\[μ^{sln} = μ^* + RT \ln a_i \nonumber \]

The relationship between \(a_i\) and \(x_i\) is often written using an activity coefficient \(γ\):

\[a_i= γ_ix_i \nonumber \]

## Raoult versus Henry

Implicitly we have made use of Raoult's law here because we originally used

\[x_i = \dfrac{P_i}{P^*_i} \nonumber \]

In the case of a solvent this makes sense because Raoult's law is still valid in the limiting case, but for the solute it would make more sense to use Henry's law as a basis for the definition of activity:

\[a_{solute,H} ≡ \dfrac{P_{solute}}{K_{x,H}} \nonumber \]

This does mean that the \(μ^*\) now becomes a \(μ^{*Henry}\) because the extrapolation of the Henry law all the way to the other side of the diagram where \(x_{solute}=1\) points to a point that is not the equilibrium vapor pressure of this component. In fact it represents a virtual state of the system that cannot be realized. This however does not affect the usefulness of the convention.

## Various concentration units

The subscript X was added to the K value because we are still using mole fractions. However Henry's law is often used with other concentration measures. The most important are:

    
- molarity
    
- molality
    
- mole fraction

Both the numerical values and the dimensions of K will differ depending on which concentration measure is used. In addition the pressure units can differ. For example for oxygen in water we have:

    Kx,H= 4.259 104 atm
    Kcp,H= 1.3 10-3 mol/lit.atm
    Kpc,H= 769.23 lit.atm/mol

As you can see Kcp,H is simply 1/Kpc,H, both conventions are used..

Note that in this case a choice based on Raoult is really not feasible. At room temperature we are far above the critical point of oxygen which make the equilibrium vapor pressure a non-existent entity. Returning to activities we could use each of the versions of K as a basis for the activity definition. This means that when using activities it must be specified what scale we are using. Activities and Henry coefficients of dissolved gases in water (both fresh and salt) are quite important in geochemistry, environmental chemistry etc.

## Non-volatile solutes

A special case arises if the vapor pressure of a solute is negligible. For example if we dissolve sucrose in water. In that case we can still use the Henry based definition

\[a_{solute,H} ≡ \dfrac{P_{solute}}{K_{x,H}} \nonumber \]

Even though both \(K\) and \(P\) will be exceedingly small their ratio is still finite. However how do we determine either?

The answer lies in the solvent. Even if the vapor pressure of sucrose is immeasurably small, the water vapor pressure above the solution can be measured. The Gibbs-Duhem equation can then be used to translate one into the other. We can use Raoult Law to define the activity of the solvent:

\[a_1 = \dfrac{P_1}{P^*_1} \nonumber \]

We can measure the pressures as a function of the solute concentrations. At low concentrations

\[\ln a_1 \ln x-1 ≈ -x-2 \nonumber \]

At higher concentrations we will get deviations, we can write:

\[\ln \dfrac{P_1}{P^*_1}=\ln a_1 ≈ -x_2φ \nonumber \]

The 'fudge factor' \(φ\) is known as the osmotic coefficient and can thus be determined as a function of the solute concentration from the pressure data. What we are really interested in is \(a_2\), not \(a_1\):

\[a_2= γ_2x_2 \nonumber \]

Using Gibbs-Duhem we can convert \(φ\) into \(γ_2\). Usually this is done in terms of molalities rather than mole fractions and it leads to this integral:

\[\ln γ_{2,m} = φ – 1 + \int_{m'=0}^m \dfrac{φ – 1}{m'} dm' \nonumber \]


## 24.8: Activities are Calculated with Respect to Standard States
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.08%3A_Activities_are_Calculated_with_Respect_to_Standard_States

Need to define a new variable. The thermodynamic activity, \(a\), is the effective concentration of a species in a mixture. It is a dimensionless quantity that are calculated with respect to standard states. For a gas, this would be related to the fugacity and for a solution, to the concentration. The activity for a real gas:

\[a_i=\frac{f_i}{P^{\circ}}=\frac{\phi_iP_i}{P^{\circ}}=\frac{\phi_i(y_iP)}{P^{\circ}} \nonumber \]

For systems where we treat the gases as ideal:

\[ \phi_i=1  \nonumber \]

\[ a_i=\frac{P_i}{P^{\circ}}=y_i\frac{P}{P^{\circ}}  \nonumber \]

The activity for a solution:

\[ a_i=\gamma i\sf\frac{[A]}{1\;\underline{M}}  \nonumber \]

General chemistry and organic chemistry use ideal reactants where \(\gamma_i=1\):

\[ a_i=\sf\frac{[A]}{1\;\underline{M}}  \nonumber \]

The activity for a solid or liquid:

\[ a_i=1  \nonumber \]


## 24.9: Gibbs Energy of Mixing of Binary Solutions in Terms of the Activity Coefficient
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/24%3A_Solutions_I_-_Volatile_Solutes/24.09%3A_Gibbs_Energy_of_Mixing_of_Binary_Solutions_in_Terms_of_the_Activity_Coefficient

### Activity and activity coefficients

In the ideal case, we have seen that the thermodynamic potential for species \(i\) can be written as:

\[μ_i^{sln}=μ^o_i + RT \ln \,x_i=μ^o_2 + RT \ln \left(\dfrac{P_i}{P^o}\right) \nonumber \]

One approach to non-ideality is to simply redefine the problem and say:

\[μ_i^{sln} \equiv μ^o_i + RT \ln\, a_i \nonumber \]

≡ indicates this is actually a definition. The newly defined variable a2 is known as the activity. Alternatively we can define it as:

\[[a_i] \equiv \dfrac{P_i}{P^o} \nonumber \]

As at high enough values of the mole fraction we know that we can still apply Raoult law. So \(a_i\) must approach \(x_i\) in this limit, but for other concentrations this will no longer hold. Often this is expressed in terms of an activity coefficient \(\gamma\):

\[[a_i] = \gamma_i x_i \nonumber \]

For high values of \(x_i\), \(\gamma_i\) will approach unity. If we model the non-ideality with a Margules function we see that:

\[ P_i = x_iP^of_{Mar}  \nonumber \]

\[ [a_i] = \left[\frac{P_i}{P^0}\right] = \left[\frac{x_iP^0f_{Mar}}{P^0}\right] = [x_if_{Mar}]  \nonumber \]

The activity coefficient and the Margules function are the same thing in this description.

### Regular solutions

A special and simplest case of a Margules function is the case where all but one Margules parameters (\(a\)) can be neglected. Such a system is called a regular solution. In this case, we can write:

\[ a_1 = x_1e^{ax_2^2}  \nonumber \]

We can use Gibbs-Duhem to show that this implies:

\[ a_2 = x_2e^{ax_1^2}  \nonumber \]

Gibbs free energy of regular solutions

Consider the change in Gibbs free energy when we mix two components to form a regular solution:

\[ \Delta G_{mix} = n_1\mu_1^{sln}+n_2\mu_2^{sln} - (n_1\mu_1^* + n_2\mu_2^*)  \nonumber \]

Dividing by the total number of moles, we get:

\[ \Delta_{mix}G = x_1\mu_1^{sln}+x_2\mu_2^{sln} - (x_1\mu_1^* + x_2\mu_2^*)  \nonumber \]

Using:

\[ \mu_i^{sln} \equiv \mu_i^* + RT\ln{a_i}  \nonumber \]

and:

\[ [a_i] = \gamma_i x_i  \nonumber \]

We get:

\[ \frac{\Delta_{mix} G}{RT} = x_1\ln{x_1} + x_2\ln{x_2} + x_1\ln{\gamma_1} + x_2\ln{\gamma_2}  \nonumber \]

For a regular solution:

\[ \ln{\gamma_1} = \ln{f_{Mar}} = ax_2^2  \nonumber \]

\[ \ln{\gamma_2} = \ln{f_{Mar}} = ax_1^2  \nonumber \]

This gives:

\[\begin{split} \frac{\Delta_{mix} G}{RT} &= x_1\ln{x_1} + x_2\ln{x_2} + x_1ax_2^2 + x_2ax_1^2 \\

&= x_1\ln{x_1} + x_2\ln{x_2} + a[x_1+x_2]x_1x_2 \\

&= x_1\ln{x_1} + x_2\ln{x_2} + ax_1x_2 \end{split} \nonumber \]

Since:

\[ x_1 + x_2 = 1  \nonumber \]

In this expression we see that we have an additional term to the entropy of mixing term we had seen before. Its coefficient \(a\) is dimensionless but represents the fact that the (strong!) interactions between the molecules are different depending on who is the neighbor. In general. \(a\) can be written as \(W/RT\), where \(W\) represents an energy (enthalpy) that brings the difference in interaction energies into account. \(W\) does not depend strongly on temperature. We could look at \(W\) as the difference in average interaction energies:

\[ W = 2U_{12} - U_{11} - U_{22}  \nonumber \]

Rearranging we get:

\[ \frac{\Delta_{mix} G}{W} = \frac{RT}{W} [x_1\ln{X_1}+x_2\ln{x_2}]+x_1x_2  \nonumber \]

The two terms will compete as a function of temperature. The mixing entropy will be more important at high temperatures, the interaction enthalpy at low temperatures. The entropy term has a minimum at x1=0.5, the enthalpy term a maximum if W is positive. So, one tends to favor mixing, the other segregation and we will get a compromise between the two. Depending on the value of \(RT/W\) (read: temperature), we can either get one or two minima. This means that at low temperatures there will be a solubility limit of 1 into 2 and vice versa. At higher temperatures the two components can mix completely. At the transition between these two regimes we will have critical or consolute point.

Notice that even though we used the vapor pressures of the gas to develop our theory, they are conspicuously absent from the final result. The same thing we said about melting points hold true here. Because we are dealing with the miscibility behavior of two condensed phases, the outcome should not depend very strongly on the total pressure of our experiment.

Although in regular solutions the consolute point is predicted to be a maximum in temperature, we can find them as minima as well in practice. The nicotine-water system even has two consolute points, an upper and a lower one. When heating up a mixture of these we first observe mixing, then segregation and then mixing again. Obviously this behavior is far more complicated than we can describe with just one Margules parameter.

#### Partial molar volumes

What we said above about volumes simply being additive in the ideal case is no longer true here.

\[ \left(\frac{\partial\Delta G_{mix}}{\partial P}\right)_T = \Delta V_\text{regular}  \nonumber \]

\[ \left(\frac{\partial\Delta H_{mix}+RT(n_1\ln{[x_1]}+n_2\ln{[x_2]})}{\partial P}\right)_T = \Delta V_\text{mix}  \nonumber \]

\[ \left(\frac{\partial\Delta H_{mix}}{\partial P}\right)_T = \Delta V_\text{mix}  \nonumber \]

In general the enthalpy of mixing does depend on pressure as it is related to the interactions between the molecules in solution. (\(W\) depends on the distance between them). This means that partial molar volumes now become a function of composition and volume is no longer simply additive.

## Real solutions

Notice that the curves are symmetrical around \(x=0.5\). This implies that it is as easy (or not) dissolving A into B as vice versa. In many cases this is not realistic. Many systems diverge more seriously from ideal behavior that the regular one. Up to a point we can model that by adding more terms to the Margules function. For example, adding a β-term undoes the symmetry (see example 24-7). However, many systems are so non-ideal that the Margules expression become unwieldy with too many parameters.

## Boiling non-ideal solutions

### Azeotropes

For ideal solutions we have seen that there is a lense shaped two-phase region between the gas and the liquid phase. For non-ideal systems the two-phase region can attain different shapes. In many cases there is either a minimum or a maximum. As such a point the phase gap closes to a point that is known as an azeotrope. It represents a composition of the liquid that boils congruently. That means that the vapor and the liquid have the same composition for a change. Azeotropes impose an important limitation unto distillation: they represent the end point of a distillation beyond which we can not purify by this method.

### Eutectics

Another point to be made is that in the diagram with the consolute point we are assuming the pressure to be constant. If we lower the pressure this would affect the boiling points strongly: the whole gas-liquid gap would come down in temperature (see animation). The mixing behavior is only weakly affected. (The reason is that one involves the volume term of the gas, the other only of the liquid(s)). At lower pressures it is possible therefore that the consolute point is above the gas-liquid gap. In other words: the mixtures will boil before they get a chance to mix. The boiling points will be lower there than for the pure compounds. There will be a composition for which the boiling point is at a minimum and where the mixture boils congruently (i.e. to a vapor with the same (overall) composition).

The mutual solubility limits increase as temperature increases, just as happens in the critical mixing case, but that due to the competition from the vapor phase this process comes to an end at the eutectic temperature. At this temperature one liquid boils always completely, the other one in part. At the eutectic composition they both boil away simultaneously.
