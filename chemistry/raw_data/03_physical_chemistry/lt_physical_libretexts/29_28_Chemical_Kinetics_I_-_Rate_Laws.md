# 28: Chemical Kinetics I - Rate Laws
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws


## 28.1: The Time Dependence of a Chemical Reaction is Described by a Rate Law
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws/28.01%3A_The_Time_Dependence_of_a_Chemical_Reaction_is_Described_by_a_Rate_Law

## The Reaction Rate

The rate of a chemical reaction (or the reaction rate) can be defined by the time needed for a change in concentration to occur. But there is a problem in that this allows for the definition to be made based on concentration changes for either the reactants or the products. Plus, due to stoichiometric concerns, the rates at which the concentrations are generally different! Toward this end, the following convention is used.

For a general reaction

\[a A + b B \rightarrow c C + d D \nonumber \]

the reaction rate can be defined by any of the ratios

\[\text{rate} = - \dfrac{1}{a} \dfrac{\Delta [A]}{dt} = - \dfrac{1}{b} \dfrac{\Delta[B]}{dt} = + \dfrac{1}{c} \dfrac{\Delta [C]}{dt} = + \dfrac{1}{d} \dfrac{ \Delta [D]}{dt} \nonumber \]

Or for infinitesimal time intervals

\[\text{rate} = - \dfrac{1}{a} \dfrac{d[A]}{dt} = - \dfrac{1}{b} \dfrac{d[C]}{dt} = + \dfrac{1}{c} \dfrac{d[C]}{dt} = + \dfrac{1}{d} \dfrac{d[D]}{dt} \nonumber \]

##### Example \(\PageIndex{1}\):

Under a certain set of conditions, the rate of the reaction

\[\ce{N_2 + 3 H_2 \rightarrow 2 NH_3} \nonumber \]

the reaction rate is \(6.0 \times 10^{-4}\, M/s\). Calculate the time-rate of change for the concentrations of N2, H2, and NH3.

Solution:

Due to the stoichiometry of the reaction,

\[\text{rate} = - \dfrac{d[N_2]}{dt} = - \dfrac{1}{3} \dfrac{d[H_2]}{dt} = + \dfrac{1}{2} \dfrac{d[NH_3]}{dt} \nonumber \]

so

\[\begin{align*} \dfrac{d[N_2]}{dt} &= -6.0 \times 10^{-4} \,M/s \\[4pt] \dfrac{d[H_2]}{dt} &= -2.0 \times 10^{-4} \,M/s \\[4pt] \dfrac{d[NH_3]}{dt} &= 3.0 \times 10^{-4} \,M/s \end{align*} \]

Note: The time derivatives for the reactants are negative because the reactant concentrations are decreasing, and those of products are positive since the concentrations of products increase as the reaction progresses.

## The Rate Law

As shown above, the rate of the reaction can be followed experimentally by measuring the rate of the loss of a reactant or the rate of the production of a product. The rate of the reaction is often related to the concentration of some or all of the chemical species present at a given time. An equation called the rate law is used to show this relationship. The rate law cannot be predicted by looking at the balanced chemical reaction but must be determined by experiment. For example, the rate law for the reaction 

\[\ce{Cl2 (g)  +  CO (g)  →  Cl2CO (g) } \nonumber \]

was experimentally determined to be 

\[ \text{rate} = k[Cl_2]^{3/2}[CO] \nonumber \]

In this equation, \( k \) is the rate constant, and \( [\ce{Cl_2}] \) and \( [\ce{CO}] \) are the molar concentrations of Cl2 and of CO. Each exponent is called the order of the given species. Thus, the rate law is second order in Cl2 and first order in CO. The sum of the individual reactant orders is called the reaction order. This reaction has a reaction order of two and a half.

In the next section, we will discuss methods to experimentally determine the rate law.

## Contributors and Attributions

    
- Patrick E. Fleming  (Department of Chemistry and Biochemistry; California State University, East Bay)
    
- Tom Neils (Grand Rapids Community College)


## 28.2: Rate Laws Must Be Determined Experimentally
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws/28.02%3A_Rate_Laws_Must_Be_Determined_Experimentally

There are several methods that can be used to measure chemical reactions rates. A common method is to use spectrophotometry to monitor the concentration of a species that will absorb light. If it is possible, it is preferable to measure the appearance of a product rather than the disappearance of a reactant, due to the low background interference of the measurement. However, high-quality kinetic data can be obtained either way.

## The Stopped-Flow Method

The stopped-flow method involves using flow control (which can be provided by syringes or other valves) to control the flow of reactants into a mixing chamber where the reaction takes place. The reaction mixture can then be probed spectrophotometrically. Stopped-flow methods are commonly used in physical chemistry laboratory courses (Progodich, 2014).

Some methods depend on measuring the initial rate of a reaction, which can be subject to a great deal of experimental uncertainty due to fluctuations in instrumentation or conditions. Other methods require a broad range of time and concentration data. These methods tend to produce more reliable results as they can make use of the broad range of data to smooth over random fluctuations that may affect measurements. Both approaches (initial rates and full concentration profile data methods) will be discussed below.


## 28.3: First-Order Reactions Show an Exponential Decay of Reactant Concentration with Time
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws/28.03%3A_First-Order_Reactions_Show_an_Exponential_Decay_of_Reactant_Concentration_with_Time

A first order rate law would take the form

\[ \dfrac{d[A]}{dt} = k[A] \nonumber \]

Again, separating the variables by placing all of the concentration terms on the left and all of the time terms on the right yields

\[ \dfrac{d[A]}{[A]} =-k\,dt \nonumber \]

This expression is also easily integrated as before

\[ \int_{[A]=0}^{[A]} \dfrac{d[A]}{[A]} =-k \int_{t=0}^{t=t}\,dt \nonumber \]

Noting that

\[ \dfrac{dx}{x} = d (\ln x) \nonumber \]

The form of the integrated rate law becomes

\[ \ln [A] - \ln [A]_o = kt \nonumber \]

or

\[ \ln [A] = \ln [A]_o - kt \label{In1}  \]

This form implies that a plot of the natural logarithm of the concentration is a linear function of the time. And so a plot of ln[A] as a function of time should produce a linear plot, the slope of which is -k, and the intercept of which is ln[A]0.

##### Example \(\PageIndex{1}\):

Consider the following kinetic data. Use a graph to demonstrate that the data are consistent with first order kinetics. Also, if the data are first order, determine the value of the rate constant for the reaction.

    
        

             | Time (s)
             | 0
             | 10
             | 20
             | 50
             | 100
             | 150
             | 200
             | 250
             | 300
        
        

             | [A] (M)
             | 0.873
             | 0.752
             | 0.648
             | 0.414
             | 0.196
             | 0.093
             | 0.044
             | 0.021
             | 0.010
        
    

 

###### Solution

The plot looks as follows:

From this plot, it can be seen that the rate constant is 0.0149 s-1. The concentration at time \(t = 0\) can also be inferred from the intercept.

It should also be noted that the integrated rate law (Equation \ref{In1}) can be expressed in exponential form:

\[ [A] = [A]_o e^{-kt} \nonumber \]

Because of this functional form, 1st order kinetics are sometimes referred to as exponential decay kinetics. Many processes, including radioactive decay of nuclides follow this type of rate law.


## 28.4: Different Rate Laws Predict Different Kinetics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws/28.04%3A_Different_Rate_Laws_Predict_Different_Kinetics

Difference rate laws predict different kinetics

## Zero-order Kinetics

If the reaction follows a zeroth order rate law, it can be expressed in terms of the time-rate of change of [A] (which will be negative since A is a reactant):

\[-\dfrac{d[A]}{dt} = k \nonumber \]

In this case, it is straightforward to separate the variables. Placing time variables on the right and [A] on the left

\[ d[A] = - k \,dt \nonumber \]

In this form, it is easy to integrate. If the concentration of A is [A]0 at time t = 0, and the concentration of A is [A] at some arbitrary time later, the form of the integral is

\[ \int _{[A]_o}^{[A]} d[A] = - k \int _{t_o}^{t}\,dt \nonumber \]

which yields

\[ [A] - [A]_o = -kt \nonumber \]

or

\[ [A] = [A]_o  -kt \nonumber \]

This suggests that a plot of concentration as a function of time will produce a straight line, the slope of which is –k, and the intercept of which is [A]0. If such a plot is linear, then the data are consistent with 0th order kinetics. If they are not, other possibilities must be considered.

## Second Order Kinetics

If the reaction follows a second order rate law, the some methodology can be employed. The rate can be written as

\[ -\dfrac{d[A]}{dt} = k [A]^2 \label{eq1A}  \]

The separation of concentration and time terms (this time keeping the negative sign on the left for convenience) yields

\[ -\dfrac{d[A]}{[A]^2} = k \,dt  \nonumber \]

The integration then becomes

\[ - \int_{[A]_o}^{[A]} \dfrac{d[A]}{[A]^2} = \int_{t=0}^{t}k \,dt \label{eq1}  \]

And noting that

\[ - \dfrac{dx}{x^2} = d \left(\dfrac{1}{x} \right) \nonumber \]

the result of integration Equation \ref{eq1} is

\[ \dfrac{1}{[A]} -\dfrac{1}{[A]_o} = kt \nonumber \]

or

\[ \dfrac{1}{[A]} = \dfrac{1}{[A]_o} + kt \nonumber \]

And so a plot of \(1/[A]\) as a function of time should produce a linear plot, the slope of which is \(k\), and the intercept of which is \(1/[A]_0\).

Other 2nd order rate laws are a little bit trickier to integrate, as the integration depends on the actual stoichiometry of the reaction being investigated. For example, for a reaction of the type

\[A + B \rightarrow P \nonumber \]

That has rate laws given by

\[ -\dfrac{d[A]}{dt} = k [A][B]  \nonumber \]

and

\[ -\dfrac{d[B]}{dt} = k [A][B]  \nonumber \]

the integration will depend on the decrease of [A] and [B] (which will be related by the stoichiometry) which can be expressed in terms the concentration of the product [P].

\[[A] = [A]_o – [P] \label{eqr1}  \]

and

\[[B] = [B]_o – [P]\label{eqr2}  \]

The concentration dependence on \(A\) and \(B\) can then be eliminated if the rate law is expressed in terms of the production of the product.

\[ \dfrac{d[P]}{dt} = k [A][B] \label{rate2}   \]

Substituting the relationships for \([A]\) and \([B]\) (Equations \ref{eqr1} and \ref{eqr2}) into the rate law expression (Equation \ref{rate2}) yields

\[ \dfrac{d[P]}{dt} = k ( [A]_o – [P]) ([B] = [B]_o – [P]) \label{rate3}   \]

Separation of concentration and time variables results in

\[\dfrac{d[P]}{( [A]_o – [P]) ([B] = [B]_o – [P])} = k\,dt \nonumber \]

Noting that at time \(t = 0\), \([P] = 0\), the integrated form of the rate law can be generated by solving the integral

\[\int_{[A]_o}^{[A]} \dfrac{d[P]}{( [A]_o – [P]) ([B]_o – [P])} = \int_{t=0}^{t}  k\,dt \nonumber \]

Consulting a table of integrals reveals that for \(a \neq b\)[1],

\[ \int \dfrac{dx}{(a-x)(b-x)} = \dfrac{1}{b-a} \ln \left(\dfrac{b-x}{a-x} \right) \nonumber \]

Applying the definite integral (as long as \([A]_0 \neq [B]_0\)) results in

\[ \left. \dfrac{1}{[B]_0-[A]_0} \ln \left( \dfrac{[B]_0-[P]}{[A]_0-[P]} \right) \right |_0^{[A]} = \left. k\, t \right|_0^t \nonumber \]

\[  \dfrac{1}{[B]_0-[A]_0} \ln \left( \dfrac{[B]_0-[P]}{[A]_0-[P]} \right) -\dfrac{1}{[B]_0-[A]_0} \ln \left( \dfrac{[B]_0}{[A]_0} \right) =k\, t \label{finalint}  \]

Substituting Equations \ref{eqr1} and \ref{eqr2} into Equation \ref{finalint} and simplifying (combining the natural logarithm terms) yields

\[\dfrac{1}{[B]_0-[A]_0} \ln \left( \dfrac{[B][A]_o}{[A][B]_o} \right) = kt \nonumber \]

For this rate law, a plot of \(\ln([B]/[A])\) as a function of time will produce a straight line, the slope of which is

\[ m = ([B]_0 – [A]_0)k. \nonumber \]

 In the limit at \([A]_0 = [B]_0\), then \([A] = [B]\) at all times, due to the stoichiometry of the reaction. As such, the rate law becomes

\[ \text{rate} = k [A]^2 \nonumber \]

and integrate direct like in Equation \ref{eq1A} and the integrated rate law is (as before)

\[ \dfrac{1}{[A]} = \dfrac{1}{[A]_o} + kt \nonumber \]

##### Example \(\PageIndex{2}\): Confirming Second Order Kinetics

Consider the following kinetic data. Use a graph to demonstrate that the data are consistent with second order kinetics. Also, if the data are second order, determine the value of the rate constant for the reaction.

    
        

             | time (s)
             | 0
             | 10
             | 30
             | 60
             | 100
             | 150
             | 200
        
        

             | [A] (M)
             | 0.238
             | 0.161
             | 0.098
             | 0.062
             | 0.041
             | 0.029
             | 0.023
        
    

###### Solution

The plot looks as follows:

From this plot, it can be seen that the rate constant is 0.2658 M-1 s-1. The concentration at time \(t = 0\) can also be inferred from the intercept.

 

[1] This integral form can be generated by using the method of partial fractions. See (House, 2007) for a full derivation.

##### Example \(\PageIndex{3}\)

Dinitrogen pentoxide (N2O5) decomposes to NO2 and O2 at relatively low temperatures in the following reaction:

\( 2N_{2}O_{5}\left ( soln \right ) \rightarrow 4NO_{2}\left ( soln \right )+O_{2}\left ( g \right ) \)

This reaction is carried out in a CCl4 solution at 45°C. The concentrations of N2O5 as a function of time are listed in the following table, together with the natural logarithms and reciprocal N2O5 concentrations. Plot a graph of the concentration versus t, ln concentration versus t, and 1/concentration versus t and then determine the rate law and calculate the rate constant.

     | 
        

             | Time (s)
             | [N2O5] (M)
             | ln[N2O5]
             | 1/[N2O5] (M−1)
        
    
    
        

             | 0
             | 0.0365
             | −3.310
             | 27.4
        
        

             | 600
             | 0.0274
             | −3.597
             | 36.5
        
        

             | 1200
             | 0.0206
             | −3.882
             | 48.5
        
        

             | 1800
             | 0.0157
             | −4.154
             | 63.7
        
        

             | 2400
             | 0.0117
             | −4.448
             | 85.5
        
        

             | 3000
             | 0.00860
             | −4.756
             | 116
        
        

             | 3600
             | 0.00640
             | −5.051
             | 156
        
    

Given: balanced chemical equation, reaction times, and concentrations

Asked for: graph of data, rate law, and rate constant

Strategy:

A Use the data in the table to separately plot concentration, the natural logarithm of the concentration, and the reciprocal of the concentration (the vertical axis) versus time (the horizontal axis). Compare the graphs with those in Figure 13.4.2  to determine the reaction order.

B Write the rate law for the reaction. Using the appropriate data from the table and the linear graph corresponding to the rate law for the reaction, calculate the slope of the plotted line to obtain the rate constant for the reaction.

Solution:

A Here are plots of [N2O5] versus t, ln[N2O5] versus t, and 1/[N2O5] versus t:

The plot of ln[N2O5] versus t gives a straight line, whereas the plots of [N2O5] versus t and 1/[N2O5] versus t do not. This means that the decomposition of N2O5 is first order in [N2O5].

B The rate law for the reaction is therefore

\( rate = k \left [N_{2}O_{5} \right ]\)

Calculating the rate constant is straightforward because we know that the slope of the plot of ln[A] versus t for a first-order reaction is −k. We can calculate the slope using any two points that lie on the line in the plot of ln[N2O5] versus t. Using the points for t = 0 and 3000 s,

\( slope= \dfrac{ln\left [N_{2}O_{5} \right ]_{3000}-ln\left [N_{2}O_{5} \right ]_{0}}{3000\;s-0\;s} = \dfrac{\left [-4.756 \right ]-\left [-3.310 \right ]}{3000\;s} =4.820\times 10^{-4}\;s^{-1} \)

Thus k = 4.820 × 10−4 s−1.

## Contributors

 
- Anonymous 

Modified by Joshua Halpern (Howard University), Scott Sinex, and Scott Johnson (PGCC)


## 28.5: Reactions can also be Reversible
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws/28.05%3A_Reactions_can_also_be_Reversible

Reversible and irreversible reactions are prevalent in nature and are responsible for reactions such as the breakdown of ammonia.

## Introduction

It was believed that all chemical reactions were irreversible until 1803, when French chemist Claude Louis Berthollet introduced the concept of reversible reactions. Initially he observed that sodium carbonate and calcium chloride react to yield calcium carbonate and sodium chloride; however, after observing sodium carbonate formation around the edges of salt lakes, he realized that large amount of salts in the evaporating water reacted with calcium carbonate to form sodium carbonate, indicating that the reverse reaction was occurring.

Chemical reactions are represented by chemical equations. These equations typically have a unidirectional arrow (\(\rightarrow\)) to represent irreversible reactions. Other chemical equations may have a bidirectional harpoons (\(\rightleftharpoons\)) that represent reversible reactions (not to be confused with the double arrows \(\leftrightarrow\) used to indicate resonance structures). To review the fundamentals of chemical reactions, click here: Chemical Reactions

## Irreversible Reactions

A fundamental concept of chemistry is that chemical reactions occurred when reactants reacted with each other to form products. These unidirectional reactions are known as irreversible reactions, reactions in which the reactants convert to products and where the products cannot convert back to the reactants. These reactions are essentially like baking. The ingredients, acting as the reactants, are mixed and baked together to form a cake, which acts as the product. This cake cannot be converted back to the reactants (the eggs, flour, etc.), just as the products in an irreversible reaction cannot convert back into the reactants.

An example of an irreversible reaction is combustion. Combustion involves burning an organic compound—such as a hydrocarbon—​and oxygen to produce carbon dioxide and water. Because water and carbon dioxide are stable, they do not react with each other to form the reactants. Combustion reactions take the following form:

\[ C_xH_y + O_2 \rightarrow CO_2 + H_2O \]

## Reversible Reactions

In reversible reactions, the reactants and products are never fully consumed; they are each constantly reacting and being produced. A reversible reaction can take the following summarized form:

\[ A + B \underset{k_{-1}} {\overset{k_1} {\rightleftharpoons}} C + D \]

This reversible reaction can be broken into two reactions.

Reaction 1: \[ A + B \xrightarrow{k_1}C+D \]

Reaction 2: \[ C + D \xrightarrow{k_{-1}}A+B \]

These two reactions are occurring simultaneously, which means that the reactants are reacting to yield the products, as the products are reacting to produce the reactants. Collisions of the reacting molecules cause chemical reactions in a closed system. After products are formed, the bonds between these products are broken when the molecules collide with each other, producing sufficient energy needed to break the bonds of the product and reactant molecules. 

Below is an example of the summarized form of a reversible reaction and a breakdown of the reversible reaction N2O4 ↔ 2NO2

Reaction 1 and Reaction 2 happen at the same time because they are in a closed system.

Blue: Nitrogen Red: Oxygen

Reaction 1 Reaction 2

Imagine a ballroom. Let reactant A be 10 girls and reactant B be 10 boys. As each girl and boy goes to the dance floor, they pair up to become a product. Once five girls and five boys are on the dance floor, one of the five pairs breaks up and moves to the sidelines, becoming reactants again. As this pair leaves the dance floor, another boy and girl on the sidelines pair up to form a product once more. This process continues over and over again, representing a reversible reaction.

Unlike irreversible reactions, reversible reactions lead to equilibrium: in reversible reactions, the reaction proceeds in both directions whereas in irreversible reactions the reaction proceeds in only one direction. To learn more about this phenomenon, click here: Chemical Equilibrium

If the reactants are formed at the same rate as the products, a dynamic equilibrium exists. For example, if a water tank is being filled with water at the same rate as water is leaving the tank (through a hypothetical hole), the amount of water remaining in the tank remains consistent.

## Connection to Biology

There are four binding sites on a hemoglobin protein. Hemoglobin molecules can either bind to carbon dioxide or oxygen. As blood travels through the alveoli of the lungs, hemoglobin molecules pick up oxygen-rich molecules and bind to the oxygen. As the hemoglobin travels through the rest of the body, it drops off oxygen at the capillaries for the organ system to use oxygen. After expelling the oxygen, it picks up carbon dioxide. Because this process is constantly carried out through the body, there are always hemoglobin molecules picking or expelling oxygen and other hemoglobin molecules that are picking up or expelling carbon dioxide. Therefore, the hemoglobin molecules, oxygen, and carbon dioxide are reactants while the hemoglobin molecules with oxygen or carbon dioxide bound to them are the products. In this closed system, some reactants convert into products as some products are changing into reactants, making it similar to a reversible reaction.

## Contributors and Attributions

    
- Heather Yee (UCD),  Mandeep Sohal (UCD)


## 28.6: The Rate Constants of a Reversible Reaction Can Be Determined Using Relaxation Techniques
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws/28.06%3A_The_Rate_Constants_of_a_Reversible_Reaction_Can_Be_Determined_Using_Relaxation_Techniques

The traditional experimental methods described above all assume the possibility of following the reaction after its components have combined into a homogeneous mixture of known concentrations. But what can be done if the time required to complete the mixing process is comparable to or greater than the time needed for the reaction to run to completion?

## Flow methods

Flow instruments are a rapid mixing devices used to study the chemical kinetics of fast reactions in solution. There are different flavors that can be implement depending on the nature of the reaction as discussed below.

### Continuous Flow Approach

For reactions that take place in milliseconds, the standard approach since the 1950s has been to employ a flow technique of some kind. An early example was used to study fast gas-phase reactions in which one of the reactants is a free radical such as OH that can be produced by an intense microwave discharge acting on a suitable source gas mixture. This gas, along with the other reactant being investigated, is made to flow through a narrow tube at a known velocity.

Figure \(\PageIndex{1}\): A continuous flow fast kinetic system.

If the distance between the point at which the reaction is initiated and the product detector is known, then the time interval can be found from the flow rate. By varying this distance, the time required to obtain the maximum yield can then be determined. Although this method is very simple in principle, it can be complicated in practice.

### Stopped Flow Approach

Owing to the rather large volumes required, continuous flow method is more practical for the study of gas-phase reactions than for solutions, for which the stopped-flow method described below is generally preferred. These are by far the most common means of studying fast solution-phase reactions over time intervals of down to a fraction of a millisecond. The use of reasonably simple devices is now practical even in student laboratory experiments. These techniques make it possible to follow not only changes in the concentrations of reactants and products, but also the buildup and decay of reaction intermediates.

Figure \(\PageIndex{2}\): A stop flow fast kinetic system.

The basic stopped-flow apparatus consists of two or more coupled syringes that rapidly inject the reactants into a small mixing chamber and then through an observation cell that can be coupled to instruments that measure absorption, fluorescence, light scattering, or other optical or electrical properties of the solution. As the solution flows through the cell, it empties into a stopping syringe that, when filled, strikes a backstop that abruptly stops the flow. The volume that the stopping syringe can accept is adjusted so that the mixture in the cell has just become uniform and has reached a steady state; at this point, recording of the cell measurement begins and its change is followed.

Figure \(\PageIndex{3}\): Stop-flow equipment at a biochemistry research laboratory for measuring rapid reactions and properties such as enzyme kinetics.  from Wladimir Labeikovsky.

### Quenched Flow Approach

In a quenched-flow instrument, the reaction is stopped after a certain amount of time has passed after mixing. The stopping of the reaction is called quenching and it can be achieved by various means, for example by mixing with another solution, which stops the reaction (chemical quenching), quickly lowering the temperature (freeze quenching) or even by exposing the sample to light of a certain wavelength (optical quenching).

Of course, there are many reactions that cannot be followed by changes in light absorption or other physical properties that are conveniently monitored. In such cases, it is often practical to quench (stop) the reaction after a desired interval by adding an appropriate quenching agent. For example, an enzyme-catalyzed reaction can be stopped by adding an acid, base, or salt solution that denatures (destroys the activity of) the protein enzyme. Once the reaction has been stopped, the mixture is withdrawn and analyzed in an appropriate manner.

Figure \(\PageIndex{4}\): A quench flow fast kinetic system.

The quenched-flow technique works something like the stopped-flow method described above, with a slightly altered plumbing arrangement. The reactants A and B are mixed and fed directly through the diverter valve to the measuring cell, which is not shown in this diagram. After a set interval that can vary from a few milliseconds to 200 sec or more, the controller activates the quenching syringe and diverter valve, flooding the cell with the quenching solution.

## Relaxation Methods

To investigate reactions that are complete in less than a millisecond, one can start with a pre-mixed sample in which one of active reactants is generated in situ. Alternatively, a rapid change in pressure or temperature can alter the composition of a reaction that has already achieved equilibrium.

### Flash Photolysis

Many reactions are known which do not take place without light of wavelength sufficiently short to supply the activation energy needed to break a bond, often leading to the creation of a highly reactive radical. A good example is the combination of gaseous Cl2 with H2, which proceeds explosively when the system is illuminated with visible light. In flash photolysis, a short pulse of light is used to initiate a reaction whose progress can be observed by optical or other means.

Photolysis refers to the use of light to decompose a molecule into simpler units, often ions or free radicals. In contrast to thermolysis (decomposition induced by high temperature), photolysis is able to inject energy into a molecule almost instantaneously and can be much "cleaner," meaning that there are fewer side reactions that often lead to complex mixtures of products. Photolysis can also be highly specific; the wavelength of the light that triggers the reaction can often be adjusted to activate one particular kind of molecule without affecting others that might be present.

##### Norrish and Porter

All this had been known for a very long time, but until the mid-1940's there was no practical way of studying the kinetics of the reactions involving the highly reactive species produced by photolysis. In 1945, Ronald Norrish of Cambridge University and his graduate student George Porter conceived the idea of using a short-duration flash lamp to generate gas-phase CH2 radicals, and then following the progress of the reaction of these radicals with other species by means of absorption spectroscopy.

Figure \(\PageIndex{5}\): Basic principle of a flash-photolysis relaxation experiment where an excitation pulse purturbed a system at equilibrium and the subsequent dynamics are resolved in time. 

In a flash photolysis experiment, recording of the absorbance of the sample cell contents is timed to follow the flash by an interval that can be varied in order to capture the effects produced by the product or intermediate as it is formed or decays. Norrish and Porter shared the 1967 Nobel Prize in Chemistry for this work.

Figure \(\PageIndex{6}\): A flash-photolysis relaxation experiment

Many reactions, especially those that take place in solution, occur too rapidly to follow by flow techniques, and can therefore only be observed when they are already at equilibrium. The classical examples of such reactions are two of the fastest ones ever observed, the dissociation of water

\[ 2 H_2O \rightarrow H_3O^+ + OH^- \]

and the formation of the triiodide ion in aqueous solution

\[ I^– + I_2 \rightarrow I_3^–\]

Reactions of these kinds could not be studied until the mid-1950s when techniques were developed to shift the equilibrium by imposing an abrupt physical change on the system.

### Temperature Jumps

The rate constants of reversible reactions can be measured using a relaxation method. In this method, the concentrations of reactants and products are allowed to achieve equilibrium at a specific temperature. Once equilibrium has been achieved, the temperature is rapidly changed, and then the time needed to achieve the new equilibrium concentrations of reactants and products is measured. For example, if the reaction

\[\text{A} \overset{k_1}{\underset{k_{-1}}{\rightleftharpoons}} \text{B} \label{relax}\]

is endothermic, then according to the Le Chatelier principle, subjecting the system to a rapid jump in temperature will shift the equilibrium state to one in which the product B has a higher concentration. The composition of the system will than begin to shift toward the new equilibrium composition at a rate determined by the kinetics of the process.

For the general case illustrated here, the quantity "x" being plotted is a measurable quantity such as light absorption or electrical conductivity that varies linearly with the composition of the system. In a first-order process, x will vary with time according to

\[ x_t = x_o e^{-kt} \]

After the abrupt perturbation at time to, the relaxation time t* is defined as the half-time for the return to equilibrium — that is, as the time required for \(x_o\) to decrease by \(Δx/e = Δx/2.718\). The derivation of t* and the relations highlighted in yellow can be found in most standard kinetics textbooks. Temperature jumps are likely most commonly used.

The rate law for the reversible reaction in Equation \(\ref{relax}\) can be written as

\[\dfrac{d \left[ \text{B} \right]}{dt} = k_1 \left[ \text{A} \right] - k_{-1} \left[ \text{B} \right] \label{19.33}\]

Consider a system comprising \(\text{A}\) and \(\text{B}\) that is allowed to achieve equilibrium concentrations at a temperature, \(T_1\). After equilibrium is achieved, the temperature of the system is instantaneously lowered to \(T_2\) and the system is allowed to achieve new equilibrium concentrations of \(\text{A}\) and \(\text{B}\), \(\left[ \text{A} \right]_{\text{eq},2}\) and \(\left[ \text{B} \right]_{\text{eq}, 2}\). During the transition time from the first equilibrium state to the second equilibrium state, we can write the instantaneous concentration of \(\text{A}\) as

\[\left[ \text{A} \right] = \left[ \text{B} \right]_{\text{eq}, 1} - \left[ \text{B} \right] \label{19.34}\]

The rate of change of species \(\text{B}\) can then be written as

\[\dfrac{d \left[ \text{B} \right]}{dt} = k_1 \left( \left[ \text{B} \right]_{\text{eq}, 1} - \left[ \text{B} \right] \right) - k_{-1} \left[ \text{B} \right] = k_1 \left[ \text{B} \right]_{\text{eq}, 1} - \left( k_1 + k_{-1} \right) \left[ \text{B} \right] \label{19.35}\]

At equilibrium, \(d \left[ \text{B} \right]/dt = 0\) and \(\left[ \text{B} \right] = \left[ \text{B} \right]_{\text{eq}, 2}\), allowing us to write

\[k_1 \left[ \text{B} \right]_{\text{eq}, 1} = \left( k_1 + k_{-1} \right) \left[ \text{B} \right]_{\text{eq}, 2} \label{19.36}\]

Using the above equation, we can rewrite the rate equation as

\[\dfrac{ d \text{B}}{\left( \left[ \text{B} \right]_{\text{eq}, 2} - \left[ \text{B} \right] \right)} = \left( k_1 + k_{-1} \right) dt \label{19.37}\]

Integrating yields

\[-\text{ln} \left( \left[ \text{B} \right] - \left[ \text{B} \right]_{\text{eq}, 2} \right) = -\left( k_1 + k_{-1} \right) t + C \label{19.38}\]

We can rearrange the above equation in terms of \(\text{B}\)

\[\left[ \text{B} \right] = Ce^{- \left( k_1 + k_{-1} \right) t} + \left[ \text{B} \right]_{\text{eq}, 2} \label{19.39}\]

At \(t = 0\), \(\left[ \text{B} \right] = \left[ \text{B} \right]_{\text{eq}, 1}\), so \(C = \left[ \text{B} \right]_{\text{eq}, 1} - \left[ \text{B} \right]_{\text{eq}, 2}\). Plugging the the value of \(C\), we arrive at

\[\left[ \text{B} \right] - \left[ \text{B} \right]_{\text{eq}, 2} = \left( \left[ \text{B} \right]_{\text{eq}, 1} - \left[ \text{B} \right]_{\text{eq}, 2} \right) e^{-\left( k_1 + k_{-1} \right) t} \label{19.40}\]

which can also be expressed as

\[\Delta \left[ \text{B} \right] = \Delta \left[ \text{B} \right]_0 e^{-\left( k_1 + k_{-1} \right) t} = \Delta \left[ \text{B} \right]_0 e^{-t/\tau} \label{19.41}\]

where \(\Delta \left[ \text{B} \right]\) is the difference in the concentration of \(\text{B}\) from the final equilibrium concentration after the perturbation, and \(\tau\) is the relaxation time. A plot of \(\text{ln} \left( \Delta \left[ \text{B} \right]/\Delta \left[ \text{B} \right]_0 \right)\) versus \(t\) will be linear with a slope of \(-\left( k_1 + k_{-1} \right)\), where \(k_1\) and \(k_{-1}\) are the rate constants at temperature, \(T_2\).

## Contributors and Attributions

    
- Mark Tuckerman   (  New York University  )
    
- Stephen Lower, Professor Emeritus ( Simon Fraser U. )  Chem1 Virtual Textbook


## 28.8: Transition-State Theory Can Be Used to Estimate Reaction Rate Constants
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/28%3A_Chemical_Kinetics_I_-_Rate_Laws/28.08%3A_Transition-State_Theory_Can_Be_Used_to_Estimate_Reaction_Rate_Constants

## Transition State Theory

In Figure 28.8.1
, the point at which we evaluate or measure \(E_a\) serves as a dividing line (also called a dividing surface) between reactants and products. At this point, we do not have \(\text{A} + \text{B}\), and we do not have \(\text{C}\). Rather, what we have is an activated complex of some kind called a transition state between reactants and products. The value of the reaction coordinate at the transition state is denoted \(q^\ddagger\). Recall our notation \(\text{x}\) for the complete set of coordinates and momenta of all of the atoms in the system. Generally, the reaction coordinate \(q\) is a function \(q \left( \text{x} \right)\) of all of the coordinates and momenta, although typically, \(q \left( \text{x} \right)\) is a function of a subset of the coordinates and, possibly, the momenta.

As an example, let us consider two atoms \(\text{A}\) and \(\text{B}\) undergoing a collision. An appropriate reaction coordinate could simply be the distance \(r\) between \(\text{A}\) and \(\text{B}\). This distance is a function of the positions \(\textbf{r}_\text{A}\) and \(\textbf{r}_\text{B}\) of the two atoms, in that

\[q = r = \left| \textbf{r}_\text{A} - \textbf{r}_\text{B} \right| \label{20.24}        \]

When \(\text{A}\) and \(\text{B}\) are molecules, such as proteins, \(q \left( \text{x} \right)\) is a much more complicated function of \(\text{x}\).

Now, recall that the mechanical energy \(\mathcal{E} \left( \text{x} \right)\) is given by

\[\mathcal{E} \left( \text{x} \right) = \sum_{i=1}^N \frac{\textbf{p}_i^2}{2m_1} + U \left( \textbf{r}_1, \ldots, \textbf{r}_N \right) \label{20.25}        \]

and is a sum of kinetic and potential energies. Transition state theory assumes the following:

	
- The system is classical, and the time dependence of the coordinates and momenta is determined by Newton’s laws of motion \[m_i \ddot{\textbf{r}}_i = \textbf{F}_i \label{20.26}        \]
	
- We start a trajectory obeying this equation of motion with an initial condition \(\text{x}\) that makes \(q \left( \text{x} \right) = q^\ddagger\) and such that \(\dot{q} \left( \text{x} \right) > 0\) so that the reaction coordinate proceeds initial to the right, i.e., toward products.
	
- We follow the motion \(\text{x}_t\) of the coordinates and momenta in time starting from this initial condition \(\text{x}\), which gives us a unique function \(\text{x}_t \left( \text{x} \right)\).
	
- If \(q \left( \text{x}_t \left( \text{x} \right) \right) > q^\ddagger\) at time \(t\), then the trajectory is designated as “reactive” and contributes to the reaction rate.

Define a function \(\theta \left( y \right)\), which is \(1\) if \(y \geq 0\) and \(0\) if \(y < 0\). The function \(\theta \left( y \right)\) is known as a step function.

We now define a flux of reactive trajectories \(k \left( t \right)\) using statistical mechanics

\[k \left( t \right) = \frac{1}{h Q_r} \int_{q \left( \text{x} \right) = q^\ddagger} d \text{x} \: e^{-\beta \mathcal{E} \left( \text{x} \right)} \left| \dot{q} \left( \text{x} \right) \right| \theta \left( q \left( \text{x}_t \left( \text{x} \right) \right) - q^\ddagger \right) \label{20.27}        \]

where \(h\) is Planck’s constant. Here \(Q_r\) is the partition function of the reactants

\[Q_r = \int d \text{x} \: e^{-\beta \mathcal{E} \left( \text{x} \right)} \theta \left( q^\ddagger - q \left( \text{x} \right) \right) \label{20.28}        \]

The meaning of Equation \(\ref{20.27}\) is an ensemble average over a canonical ensemble of the product \(\left| \dot{q} \left( \text{x} \right) \right|\) and \(\theta \left( q \left( \text{x}_t \left( \text{x} \right) \right) - q^\ddagger \right)\). The first factor in this product \(\left| \dot{q} \left( \text{x} \right) \right|\) forces the initial velocity of the reaction coordinate to be positive, i.e., toward products, and the step function \(\theta \left( q \left( \text{x}_t \left( \text{x} \right) \right) - q^\ddagger \right)\) requires that the trajectory of \(q \left( \text{x}_t \left( \text{x} \right) \right)\) be reactive, otherwise, the step function will give no contribution to the flux. The function \(k \left( t \right)\) in Equation \(\ref{20.27}\) is known as the reactive flux. In the definition of \(Q_r\) the step function \(\theta \left( q^\ddagger - q \left( \text{x} \right) \right)\) measures the total number of microscopic states on the reactive side of the energy profile.

A plot of some examples of reactive flux functions \(k \left( t \right)\) is shown in Figure 28.8.2
. These functions are discussed in greater detail in J. Chem. Phys. 95, 5809 (1991). These examples all show that \(k \left( t \right)\) decays at first but then finally reaches a plateau value. This plateau value is taken to be the true rate of the reaction under the assumption that eventually, all trajectories that will become reactive will have done so after a sufficiently long time. Thus,

\[k = \underset{t \rightarrow \infty}{\text{lim}} k \left( t \right) \label{20.29}        \]

gives the true rate constant. On the other hand, a common approximation is to take the value \(k \left( 0 \right)\) as an estimate of the rate constant, and this is known as the transition state theory approximation to \(k\), i.e.,

\[\begin{align} k^\text{(TST)} &= k \left( 0 \right) \\ &= \frac{1}{Q_r} \int_{q \left( \text{x} \right) = q^\ddagger} d \text{x} \: e^{-\beta \mathcal{E} \left( \text{x} \right)} \left| \dot{q} \left( \text{x} \right) \right| \theta \left( q \left( \text{x} \right) - q^\ddagger \right) \end{align} \label{20.30}        \]

However, note that since we require \(\dot{q} \left( \text{x} \right)\) to initially be toward products, then by definition, at \(t = 0\), \(q \left( \text{x} \right) \geq q^\ddagger\), and the step function in the above expression is redundant. In addition, if \(\dot{q} \left( \text{x} \right)\) only depends on momenta (or velocities) and not actually on coordinates, which will be true if \(q \left( \text{x} \right)\) is not curvilinear (and is true for some curvilinear coordinates \(q \left( \text{x} \right)\)), and if \(q \left( \text{x} \right)\) only depends on coordinates, then Equation \(\ref{20.30}\) reduces to

\[k^\text{(TST)} = \frac{1}{h Q_r} \int d \text{x}_\textbf{p} e^{-\beta \sum_{i=1}^N \textbf{p}_i^2/2m_i} \left| \dot{q} \left( \textbf{p}_1, \ldots, \textbf{p}_N \right) \right| \int_{q \left( \textbf{r}_1, \ldots, \textbf{r}_N \right) = q^\ddagger} d \text{x}_\textbf{r} e^{-\beta U \left( \textbf{r}_1, \ldots, \textbf{r}_N \right)} \label{20.31}        \]

Figure 28.8.2
: Examples of the reactive flux \(k \left( t \right)\). 

The integral

\[Z^\ddagger = \int_{q \left( \textbf{r}_1, \ldots, \textbf{r}_N \right) = q^\ddagger} d \text{x}_\textbf{r} e^{-\beta U \left( \textbf{r}_1, \ldots, \textbf{r}_N \right)} \nonumber \]

counts the number of microscopic states consistent with the condition \(q \left( \textbf{r}_1, \ldots, \textbf{r}_N \right) = q^\ddagger\) and is, therefore, a kind of partition function, and is denoted \(Q^\ddagger\). On the other hand, because it is a partition function, we can derive a free energy \(\Delta F^\ddagger\) from it

\[F^\ddagger \propto -k_B T \: \text{ln} \: Z^\ddagger \label{20.32}        \]

Similarly, if we divide \(Q_r\) into its ideal-gas and configurational contributions

\[Q_r = Q_r^\text{(ideal)} Z_r \label{20.33}        \]

then we can take

\[Z_r = e^{-\beta F_r} \label{20.34}        \]

where \(F_r\) is the free energy of the reactants. Finally, setting \(\dot{q} = p/\mu\), where \(\mu\) is the associated mass, and \(p\) is the corresponding momentum of the reaction coordinate, then, canceling most of the momentum integrals between the numerator and \(Q_r^\text{(ideal)}\), the momentum integral we need is

\[\int_0^\infty e^{-\beta p^2/2 \mu} \frac{p}{\mu} = k_B T \label{20.35}        \]

which gives the final expression for the transition state theory rate constant

\[k^\text{(TST)} = \frac{k_B T}{h} e^{-\beta \left( F^\ddagger - F_r \right)} = \frac{k_B T}{h} e^{-\beta \Delta F^\ddagger} \label{20.36}        \]

Figure 28.8.2
 actually shows \(k \left( t \right)/ k^\text{(TST)}\), which must start at \(1\). As the figure shows, in addition, for \(t > 0\), \(k \left( t \right) < k^\text{(TST)}\). Hence, \(k^\text{(TST)}\) is always an upper bound to the true rate constant. Transition state theory assumes that any trajectory that initially moves toward products will be a reactive trajectory. For this reason, it overestimates the reaction rate. In reality, trajectories can cross the dividing surface several or many times before eventually proceeding either toward products or back toward reactants.

Figure 28.8.3
: Examples of the trajectories in a typical system, some of which are reactive but some of which return to reactants. 

Figure 28.8.3
 shows that one can obtain trajectories of both types. Here, the dividing surface lies at \(q = 0\). Left, toward \(q = -1\) is the reactant side, and right, toward \(q = 1\) is the product side. Because some trajectories return to reactants and never become products, the true rate is always less than \(k^\text{(TST)}\), and we can write

\[k = \kappa k^\text{(TST)} \label{20.37}        \]

where the factor \(\kappa < 1\) is known as the transmission factor. This factor accounts for multiple recrossings of the dividing surface and the fact that some trajectories do not become reactive ones.

## Contributors and Attributions

	
- Mark Tuckerman   (  New York University  )
