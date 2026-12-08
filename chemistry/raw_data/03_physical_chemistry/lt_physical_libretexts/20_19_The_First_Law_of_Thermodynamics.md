# 19: The First Law of Thermodynamics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics


## 19.1: Overview of Classical Thermodynamics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.01%3A_Overview_of_Classical_Thermodynamics

One of the pioneers in the field of modern thermodynamics was James P. Joule (1818 - 1889). Among the experiments Joule carried out, was an attempt to measure the effect on the temperature of a sample of water that was caused by doing work on the water. Using a clever apparatus to perform work on water by using a falling weight to turn paddles within an insulated canister filled with water, Joule was able to measure a temperature increase in the water.

Figure \(\PageIndex{1}\): (left) James Prescott Joule (1818 - 1889) (right) Joule's apparatus for measuring the work equivalent of heat. (CC BY-SA 3.0; Dr. Mirko Junge)

Thus, Joule was able to show that work and heat can have the same effect on matter – a change in temperature! It would then be reasonable to conclude that heating, as well as doing work on a system will increase its energy content, and thus it’s ability to perform work in the surroundings. This leads to an important construct of the First Law of Thermodynamics:

The capacity of a system to do work is increased by heating the system or doing work on it.

The internal energy (U) of a system is a measure of its capacity to supply energy that can do work within the surroundings, making U the ideal variable to keep track of the flow of heat and work energy into and out of a system. Changes in the internal energy of a system (\(\Delta U\)) can be calculated by

\[\Delta U = U_f - U_i \label{FirstLaw} \]

where the subscripts \(i\) and \(f\) indicate initial and final states of the system. \(U\) as it turns out, is a state variable. In other words, the amount of energy available in a system to be supplied to the surroundings is independent on how that energy came to be available. That’s important because the manner in which energy is transferred is path dependent.

There are two main methods energy can be transferred to or from a system. These are suggested in the previous statement of the first law of thermodynamics. Mathematically, we can restate the first law as

\[\Delta U = q + w \nonumber \]

or

\[dU = dq + dw \nonumber \]

where q is defined as the amount of energy that flows into a system in the form of heat and w is the amount of energy lost due to the system doing work on the surroundings.

## Heat

Heat is the kind of energy that in the absence of other changes would have the effect of changing the temperature of the system. A process in which heat flows into a system is endothermic from the standpoint of the system (\(q_{system} > 0\), \(q_{surroundings} < 0\)). Likewise, a process in which heat flows out of the system (into the surroundings) is called exothermic (\(q_{system} < 0\), \(q_{surroundings} > 0\)). In the absence of any energy flow in the form or work, the flow of heat into or out of a system can be measured by a change in temperature. In cases where it is difficult to measure temperature changes of the system directly, the amount of heat energy transferred in a process can be measured using a change in temperature of the soundings. (This concept will be used later in the discussion of calorimetry).

An infinitesimal amount of heat flow into or out of a system can be related to a change in temperature by

\[dq = C\, dT \nonumber \]

where C is the heat capacity and has the definition

\[ C = \dfrac{dq}{\partial T} \nonumber \]

Heat capacities generally have units of (J mol-1 K-1) and magnitudes equal to the number of J needed to raise the temperature of 1 mol of substance by 1 K. Similar to a heat capacity is a specific heat which is defined per unit mass rather than per mol. The specific heat of water, for example, has a value of 4.184 J g-1 K-1 (at constant pressure – a pathway distinction that will be discussed later.)

##### Example \(\PageIndex{1}\): Heat required to Raise Temperature

How much energy is needed to raise the temperature of 5.0 g of water from 21.0 °C to 25.0 °C?

###### Solution

\[\begin{align*} q &=mC \Delta T \\[4pt] &= (5.0 \,\cancel{g}) (4.184 \dfrac{J}{\cancel{g} \, \cancel{°C}}) (25.0 \cancel{°C} - 21.0 \cancel{°C}) \\[4pt] &= 84\, J \end{align*} \]

##### What is a partial derivative?

A partial derivative, like a total derivative, is a slope. It gives a magnitude as to how quickly a function changes value when one of the dependent variables changes. Mathematically, a partial derivative is defined for a function \(f(x_1,x_2, \dots x_n)\) by

\[\left( \dfrac{ \partial f}{\partial x_i} \right)_{x_j \neq i} = \lim_{\Delta _i \rightarrow 0} \left( \dfrac{f(x_1+ \Delta x_1 , x_2 + \Delta x_2, \dots, x_i +\Delta x_i, \dots x_n+\Delta x_n) - f(x_1,x_2, \dots x_i, \dots x_n) }{\Delta x_i} \right) \nonumber \]

Because it measures how much a function changes for a change in a given dependent variable, infinitesimal changes in the in the function can be described by

\[ df = \sum_i \left( \dfrac{\partial f}{\partial x_i} \right)_{x_j \neq i} \nonumber \]

So that each contribution to the total change in the function \(f\) can be considered separately.

For simplicity, consider an ideal gas. The pressure can be calculated for the gas using the ideal gas law. In this expression, pressure is a function of temperature and molar volume.

\[ p(V,T) = \dfrac{RT}{V} \nonumber \]

The partial derivatives of p can be expressed in terms of \(T\) and \(V\) as well.

\[ \left( \dfrac{\partial p}{ \partial V} \right)_{T} = - \dfrac{RT}{V^2} \label{max1} \]

and

\[ \left( \dfrac{\partial p}{ \partial T} \right)_{V} = \dfrac{R}{V} \label{max2} \]

So that the change in pressure can be expressed

\[ dp = \left( \dfrac{\partial p}{ \partial V} \right)_{T} dV + \left( \dfrac{\partial p}{ \partial T} \right)_{V} dT \label{eq3} \]

or by substituting Equations \ref{max1} and \ref{max2}

\[ dp = \left( - \dfrac{RT}{V^2} \right ) dV + \left( \dfrac{R}{V} \right) dT \nonumber \]

Macroscopic changes can be expressed by integrating the individual pieces of Equation \ref{eq3} over appropriate intervals.

\[ \Delta p = \int_{V_1}^{V_2} \left( \dfrac{\partial p}{ \partial V} \right)_{T} dV + \int_{T_1}^{T_2} \left( \dfrac{\partial p}{ \partial T} \right)_{V} dT \nonumber \]

This can be thought of as two consecutive changes. The first is an isothermal (constant temperature) expansion from \(V_1\) to \(V_2\) at \(T_1\) and the second is an isochoric (constant volume) temperature change from \(T_1\) to \(T_2\) at \(V_2\). For example, suppose one needs to calculate the change in pressure for an ideal gas expanding from 1.0 L/mol at 200 K to 3.0 L/mol at 400 K. The set up might look as follows.

\[ \Delta p = \underbrace{ \int_{V_1}^{V_2} \left( - \dfrac{RT}{V^2} \right ) dV}_{\text{isothermal expansion}} + \underbrace{ \int_{T_1}^{T_2}\left( \dfrac{R}{V} \right) dT}_{\text{isochoric heating}} \nonumber \]

or

\[ \begin{align*} \Delta p &= \int_{1.0 \,L/mol}^{3.0 \,L/mol} \left( - \dfrac{R( 400\,K)}{V^2} \right ) dV + \int_{200 \,K}^{400,\ K }\left( \dfrac{R}{1.0 \, L/mol} \right) dT \\[4pt] &= \left[ \dfrac{R(200\,K)}{V} \right]_{ 1.0\, L/mol}^{3.0\, L/mol} + \left[ \dfrac{RT}{3.0 \, L/mol} \right]_{ 200\,K}^{400\,K} \\[4pt] &= R \left[ \left( \dfrac{200\,K}{3.0\, L/mol} - \dfrac{200\,K}{1.0\, L/mol}\right) + \left( \dfrac{400\,K}{3.0\, L/mol} - \dfrac{200\,K}{3.0\, L/mol}\right) \right] \\[4pt] &= -5.47 \, atm \end{align*} \]

Alternatively, one could calculate the change as an isochoric temperature change from \(T_1\) to \(T_2\) at \(V_1\) followed by an isothermal expansion from \(V_1\) to \(V_2\) at \(T_2\):

\[ \Delta p = \int_{T_1}^{T_2}\left( \dfrac{R}{V} \right) dT + \int_{V_1}^{V_2} \left( - \dfrac{RT}{V^2} \right ) dV \nonumber \]

or

\[ \begin{align*} \Delta p &= \int_{200 \,K}^{400,\ K }\left( \dfrac{R}{1.0 \, L/mol} \right) dT + \int_{1.0 \,L/mol}^{3.0 \,L/mol} \left( - \dfrac{R( 400\,K)}{V^2} \right ) dV \\[4pt] &= \left[ \dfrac{RT}{1.0 \, L/mol} \right]_{ 200\,K}^{400\,K} + \left[ \dfrac{R(400\,K)}{V} \right]_{ 1.0\, L/mol}^{3.0\, L/mol} \\[4pt] &= R \left[ \left( \dfrac{400\,K}{1.0\, L/mol} - \dfrac{200\,K}{1.0\, L/mol}\right) + \left( \dfrac{400\,K}{3.0\, L/mol} - \dfrac{400\,K}{1.0\, L/mol}\right) \right] \\[4pt] &= -5.47 \, atm \end{align*} \]

This results demonstrates an important property of pressure in that pressure is a state variable, and so the calculation of changes in pressure do not depend on the pathway!

## Work

Work can take several forms, such as expansion against a resisting pressure, extending length against a resisting tension (like stretching a rubber band), stretching a surface against a surface tension (like stretching a balloon as it inflates) or pushing electrons through a circuit against a resistance. The key to defining the work that flows in a process is to start with an infinitesimal amount of work defined by what is changing in the system.

    Table 3.1.1: Changes to the System
     | 
        

             | Type of work
             | Displacement
             | Resistance
             | dw
        
    
    
        

             | Expansion
             | dV (volume)
             | -pext (pressure)
             | -pextdV
        
        

             | Electrical
             | dQ (charge)
             | W (resistence)
             | -W dQ
        
        

             | Extension
             | dL (length)
             | -t (tension)
             | t dL
        
        

             | Stretching
             | dA
             | -s (surf. tens.)
             | sdA
        
    

The pattern followed is always an infinitesimal displacement multiplied by a resisting force. The total work can then be determined by integrating along the pathway the change follows.

##### Example \(\PageIndex{2}\): Work from a Gas Expansion

What is the work done by 1.00 mol an ideal gas expanding from a volume of 22.4 L to a volume of 44.8 L against a constant external pressure of 0.500 atm?

###### Solution

\[dw = -p_{ext} dV \nonumber \]

since the pressure is constant, we can integrate easily to get total work

\[ \begin{align*} w &= -p_{exp} \int_{V_1}^{V_2} dV \\[4pt] &= -p_{exp} ( V_2-V_1) \\[4pt] &= -(0.500 \,am)(44.8 \,L - 22.4 \,L) \left(\dfrac{8.314 \,J}{0.08206 \,atm\,L}\right) \\[4pt] &= -1130 \,J = -1.14 \;kJ \end{align*} \]

Note: The ratio of gas law constants can be used to convert between atm∙L and J quite conveniently!


## 19.2: Pressure-Volume Work
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.02%3A_Pressure-Volume_Work

Work in general is defined as a product of a force \(\textbf{F}\) and a path element \(\textbf{ds}\). Both are vectors and work is computed by integrating over their inner product:

\[w = \int \textbf{F} \cdot \textbf{ds} \nonumber \]

Moving an object against the force of friction as done in the above dissipation experiment is but one example of work:

\[w_{friction} = \int \textbf{F}_\text{friction} \cdot \textbf{ds} \nonumber \]

We could also think of electrical work. In that case we would be moving a charge e (e.g. the negative charge of an electron) against an electrical (vector) field \(\textbf{E}\). The work would be:

\[w_{electical} = \int e \textbf{E} \cdot \textbf{ds} \nonumber \]

Other examples are the stretching of a rubber band against the elastic force or moving a magnet in a magnetic field etc, etc.

## Pressure-volume (\(PV\)) work

In the case of a cylinder with a piston, the pressure of gas molecules on the inside of the cylinder, \(P\), and the gas molecules external to the piston, \(P_\text{ext}\) both exert a force against each other. Pressure, (\P\), is the force, \(F\), being exerted by the particles per area, \(A\):

\[P=\frac{F}{A} \nonumber \]

Figure 19.2.1 : A piston with internal pressure \(P\) and external pressure \(P_\text{ext}\).

We can assume that all the forces generated by the pressure of the particles operate parallel to the direction of motion of the piston. That is, the force moves the piston up or down as the movement of the piston is constrained to one direction. The piston moves as the molecules of the gas rapidly equilibrate to the applied pressure such that the internal and external pressures are the same. The result of this motion is work:

\[w_{volume} = \int \left( \dfrac{F}{A} \right) (A\,ds) = \int P\,dV \label{Volume work} \]

This particular form of work is called pressure-volume (\(PV\)) work and will play an important role in the development of our theory. Notice however that volume work is only one form of work.

 

It is important to create a sign convention at this point: positive heat, positive work is always energy you put in into the system. If the system decides to remove energy by giving off heat or work, that gets a minus sign.

In other words: you pay the bill.

To comply with this convention we need to rewrite volume work (Equation \(\ref{Volume work}\)) as

\[w_{PV} = - \int \left( \dfrac{F}{A} \right) (A\,ds) = - \int P\,dV \nonumber \]

Hence, to decrease the volume of the gas (\(\Delta V\) is negative), we must put in (positive) work.

Thermodynamics would not have come very far without cylinders to hold gases, in particular steam. The following figure shows when the external pressure, \(P_\text{ext}\), is greater than and less than the internal pressure, \(P\), of the piston.

Figure 19.2.2 : Pistons showing a compression (left) and an expansion (right).

If the pressure, \(P_\text{ext}\), being exerted on the system is constant, then the integral becomes:

\[w = -P_\text{ext}\int_{V_{initial}}^{V_{final}}dV = -P_\text{ext}\Delta V \label{irreversible PV work} \]

Since the system pressure (inside the piston) is not the same as the pressure exerted on the system, the system is not in a state of equilibrium and cannot be shown directly on and \(PV\) diagram. This type of process is called an irreversible process. For a system that undergoes irreversible work at constant external pressure, we can show the amount of work being done on a \(PV\) diagram despite not being able to show the process itself.

Figure 19.2.3 : A system is compressed under constant external pressure, \(P_\text{ext}\), from state 1 to state 2. The shaded area shows the amount of work being done for the compression. The dash-dot line is an isotherm, a path of constant temperature, showing that the initial and final temperature of the irreversible compression are the same.

Note that the external pressure, \(P_\text{ext}\), exerted on the system is constant. If the external pressure changes during the compression, we must integrate over the whole range:

\[ w = - \int_{V_{initial}}^{V_{final}}P_\text{ext}(V)\, dV \nonumber \]


## 19.3: Work and Heat are not State Functions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.03%3A_Work_and_Heat_are_not_State_Functions

## Heat and work are path functions

Heat (\(q\)) and work (\(w\)) are path functions, not state functions:

    
- They are path dependent.
    
- They are energy transfer → they are not intrinsic to the system.

 

Functions that depend on the path taken, such as work (\(w\)) and heat (\(q\)), are referred to as path functions.

## Reversible versus irreversible

Let's consider a piston that is being compressed at constant temperature (isothermal) to half of its initial volume:

    
- Start with cylinder 1 liter, both external and internal pressure 1 bar.
    
- Peg   the piston in a fixed position.
    
- Put cylinder in a pressure chamber with \(P_{ext}=2\) bar.
    
- Suddenly pull the peg.

Figure 19.3.1
: A piston is being irreversibly and isothermally compressed under constant external pressure from state 1 to state 2.

The piston will shoot down till the internal and external pressures balance out again and the volume is 1/2 L. Notice that the external pressure was maintained constant at 2 bar during the peg-pulling and that the internal and external pressures were not balanced at all time. In a \(P-V\) diagram of an ideal gas, \(P\) is a hyperbolic function of \(V\) under constant temperature (isothermal), but this refers to the internal pressure of the gas. It is the external one that counts when computing work and they are not necessarily the same. As long as \(P_{external}\) is constant, work is represented by a rectangle.

Figure 19.3.1
: The system is being irreversibly and isothermally compressed from state 1 to 2. The amount of work being done on the system is shown by the shaded area.

The amount of work being done is equal to the shaded region and in equation:

\[w=-\int^{V_2}_{V_1}{PdV}=-P_{ext}(V_2-V_1)=-P\Delta V \nonumber \]

This represents the maximum amount of work that can be done for an isothermal compression. Work is being done on the system, so the overall work being done is positive. Let's repeat the experiment, but this time the piston will compress reversibly over infinitesimally small steps where the \(P_{ext}=P_{system}\):

Figure 19.3.1
: The system is being reversibly and isothermally compressed from state 1 to 2. The amount of work being done on the system is shown by the shaded area. Note that for a compression, a reversible process does less work than an irreversible process.

For an ideal gas, the amount of work being done along the reversible compression is:

\[w=-\int^{V_2}_{V_1}{PdV}=-nRT\int^{V_2}_{V_1}{\frac{1}{V}}=-nRT\ln{\left(\frac{V_2}{V_1}\right)} \nonumber \]

The amount of work being done to the two systems are not the same in the two diagrams (see the gray areas). Work is not a state, but a path function, as it depends on the path taken. You may say, what's the big difference. In both cases, the system is compressed from state 1 to state 2. The key is the word suddenly. By pegging the position in place for the first compression, we have created a situation where the external pressure is higher than the internal pressure (\(P_{ext}>P\)). Because work is done suddenly by pulling the peg out, the internal pressure is struggling to catch up with the external one. During the second compression, we have \(P_{ext}=P\) at all times. It's a bit like falling off a cliff versus gently sliding down a hill. Path one is called an irreversible path, the second a reversible path.

 

A reversible path is a path that follows a series of states at rest (i.e., the forces are allowed to balance at all times). In an irreversible one the forces only balance at the very end of the process.

Notice that less work is being done on the reversible isothermal compression than the one-step irreversible isothermal compression. In fact, the minimum amount of work that can be done during a compression always occurs along the reversible path.

### Isothermal Expansion

Let's consider a piston that is being expanded at constant temperature (isothermal) to twice of its initial volume:

    
- Start with cylinder 1 liter in a pressure chamber with both an external and internal pressure of 2 bar.
    
- Peg   the piston in a fixed position.
    
- Take the cylinder out of the pressure chamber with P ext = 1 bar.
    
- Suddenly pull the peg.

Figure 19.3.1
: A piston is being irreversibly and isothermally expanded under constant external pressure from state 1 to state 2.

The piston will shoot up till the internal and external pressures balance out again and the volume is 2 L. Notice that the external pressure was maintained constant at 1 bar during the peg-pulling and that the internal and external pressures were not balanced at all time.

Figure 19.3.1
: The system is being irreversibly and isothermally expanded from state 1 to 2. The amount of work being done by the system is shown by the shaded area.

The amount of irreversible work being done is again equal to the shaded region and the equation:

\[w=-P\Delta V=-P_{ext}(V_2-V_1)=-P\Delta V \nonumber \]

This represents the minimum amount of work that can be done for an isothermal expansion. Work is being done on the system, so the overall work being done is negative. Let's repeat the experiment, but this time the piston will compress reversibly over infinitesimally small steps where the \(P_{ext}=P_{system}\):

Figure 19.3.1
: The system is being reversibly and isothermally expanded from state 1 to 2. The amount of work being done by the system is shown by the shaded area. Note that for an expansion, a reversible process does more work than an irreversible process.

Notice that not only is more work is being done than the one-step irreversible isothermal expansion, but it is the same amount of work being done as the reversible isothermal compression. This is the maximum amount of work that can be done during an expansion.


## 19.4: Energy is a State Function
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.04%3A_Energy_is_a_State_Function

## Work and heat are not state functions

 

The change in internal energy of a system is the sum of \(w\) and \(q\), which is a state function.

The realization that work and heat are both forms of energy transfer undergoes quite an extension by saying that internal energy is a state function. It means that although heat and work can be produced and destroyed (and transformed into each other), energy is conserved. This allows us to do some serious bookkeeping! We can write the law as:

\[\Delta U = w + q \nonumber \]

But the (important!) bit about the state function is better represented if we talk about small changes of the energy:

\[dU = \delta w +\delta q \nonumber \]

We write a straight Latin \(d\) for \(U\) to indicate when the change in a state function, where as the changes in work and heat are path-dependent. This is indicated by the 'crooked' \(\delta\). We can represent changes as integrals, but only for \(U\) can we say that regardless of path we get \(\Delta U = U_2-U_1\) if we go from state one to state two. (I.e. it only depends on the end points, not the path).

Notice that when we write \(dU\) or \(\delta q\), we always mean infinitesimally small changes, i.e. we are implicitly taking a limit for the change approaching zero. To arrive at a macroscopic difference like \(\Delta U\) or a macroscopic (finite) amount of heat \(q\) or work \(w\) we need to integrate.

We will now invoke the first law of thermodynamics:

    
- \(dU=\delta q+\delta w\)
    
- \(\oint{dU}=0\)
    
- Internal energy is conserved

These are all ways of saying that internal energy is a state function.


## 19.5: An Adiabatic Process is a Process in which No Energy as Heat is Transferred
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.05%3A_An_Adiabatic_Process_is_a_Process_in_which_No_Energy_as_Heat_is_Transferred

## Isothermal expansion of an ideal gas

For a monatomic ideal gas we have seen that energy \(\langle E \rangle\) observed as \(U= 3/2 nRT\). This means that energy is only dependent on temperature and if a gas is compressed isothermally, then the internal energy does not change:

\[ΔU_{isothermal-ideal gas} = 0 \nonumber \]

This means that the reversible work must cancel the reversible heat:

\[ΔU_{rev} = w_{rev} + q_{rev} = 0  \nonumber \]

Therefore

\[w_{rev} = - q_{rev} \nonumber \]

so from the expression of the reversible work for expansion in the last section

\[ q_{rev}= nRT\ln \dfrac{V_2}{V_1} \nonumber \]

If \(V_2>V_1\) (expansion), then you (or the environment) must put heat into the system because this is a positive number.

## Adiabatic expansion of an ideal gas

Now suppose you make sure that no heat can enter the cylinder. (Put it in styrofoam or so). Then the path can still be reversible (slow pulling) but the process is then adiabatic. 

This bat- part comes from a Greek verb βαινω (baino) that means walking, compare acrobat, someone who goes high places (acro-). The δια (dia) part means 'through' (cf. diagram, diorama, diagonal etc.) and the prefix α- (a-) denies it all (compare atypical versus typical).

So the styrofoam prevents the heat from walking through the wall. When expanding the gas from V1 to V2 it still does reversible work but where does that come from? It can only come from the internal energy itself. So in this case any energy change should consist of work (adiabatic means: \(δq=0\)).

\[dU = δw_{rev} \nonumber \]

This implies that the temperature must drop, because if \(U\) changes, then \(T\) must change.

The change of energy with temperature at constant volume is known as the heat capacity (at constant volume) \(C_v\)

\[ C_v =\left( \dfrac{\partial U}{\partial T} \right)_V \nonumber \]

For an ideal gas \(U\) only changes with temperature, so that

    
    
        
    
    

or:

    
    
        
    
    

We can now compare two paths to go from state \(P_1,V_1,T_1\) to state \(P_2,V_2,T_1\):

    
- Reversible isothermal expansion A
    
- Reversible adiabatic expansion B followed by reversible isochoric heating C

Figure __: 

Notice that the temperature remains \(T_1\) for path A (isotherm!), but that it drops to \(T_2\) on the adiabat B, so that the cylinder has to be isochorically warmed up, C, to regain the same temperature.

\(\Delta U_{tot}\) should be the same for both path A and the combined path B+C, because the end points are the same (\(U\) is a state function!). As the and points are at the same temperature and \(U\) only depends on \(T\):

\[\Delta U_{tot}=0 \nonumber \]

Along adiabat B:

\[q_{rev}=0 \nonumber \]

Along isochoric heating C, there is no volume work because the volume is kept constant, so that:

    
    
        
        
            
        
        
    
    

This is the only reversible heat involved in path B+C. However, we know that \(\Delta U_{tot}\) for path A is zero (isothermal!). This means that the volume work along B must cancel the heat along C:

The book keeping looks as follows, all paths are reversible:

\[\Delta U_{B+C} = \Delta U_A = 0 = q_B + w_B + q_C + w_C \nonumber \]

We know that \(q_B=0\) since it is an adiabat and \(w_C=0\) since it is an isochore:

\[\Delta U_{B+C} = \Delta U_A = 0 = 0 + w_B + q_C + 0 \nonumber \]

Therefore:

\[w_B=-q_C \nonumber \]

We had already seen before that along the isotherm A:

\[w_A = - q_A = - nRT \ln \dfrac{V_1}{V_2} \nonumber \]

As you can see \w_A\) and \(w_B\) are not the same. Work is a path function, even if reversible. As we are working with an ideal gas we can be more precise about \(w_B\) and \(q_c\) as well. The term \(w_B\) along the adiabat is reversible volume work. Since there is no heat along B we can write a straight \(d\) instead of \(\delta\) for the work contributions (It is the only contribution and must be identical to the state function \(dU\)):


## 19.6: The Temperature of a Gas Decreases in a Reversible Adiabatic Expansion
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.06%3A_The_Temperature_of_a_Gas_Decreases_in_a_Reversible_Adiabatic_Expansion

We can make the same argument for the heat along C. If we do the three processes A and B+C only to a tiny extent we can write:

    
    
        
    
    

And now we can integrate from \(V_1\) to \(V_2\) over the reversible adiabatic work along B and from \(T_1\) to \(T_2\) for the reversible isochoric heat along C. To separate the variables we do need to bring the temperature to the right side of the equation.:

    
    
        
    
    

The latter expression is valid for a reversible adiabatic expansion of a monatomic ideal gas (say Argon) because we used the \(C_v\) expression for such a system. We can use the gas law \(PV=nRT\) to translate this expression in one that relates pressure and volume see Eq 19.23

We can mathematically show that the temperature of a gas decreases during an adiabatic expansion. Assuming an ideal gas, the internal energy along an adiabatic path is:

\[\begin{split} d\bar{U}&= \delta q+\delta w \\ &= 0-Pd\bar{V}\\ &= -Pd\bar{V} \end{split} \nonumber \]

The constant volume heat capacity is defined as:

\[{\bar{C}}_V=\left(\frac{\partial\bar{U}}{\partial T}\right)_V \nonumber \]

We can rewrite this for internal energy:

\[d\bar{U}={\bar{C}}_VdT \nonumber \]

Combining these two expressions for internal energy, we obtain:

\[{\bar{C}}_VdT=-Pd\bar{V} \nonumber \]

Using the ideal gas law for pressure of an ideal gas:

\[{\bar{C}}_VdT=-\frac{RT}{\bar{V}}d\bar{V} \nonumber \]

Separating variables:

\[\frac{\bar{C}_V}{T}dT=-\frac{R}{\bar{V}}d\bar{V} \nonumber \]

This is an expression for an ideal path along a reversible, adiabatic path that relates temperature to volume. To find our path along a PV surface for an ideal gas, we can start in TV surface and convert to a PV surface. Let's go from (\(T_1,V_1\)) to (\(T_2,V_2\)).

\[\int_{T1}^{T_2}{\frac{\bar{C}_V}{T}dT=-\int_{\bar{V}_1}^{\bar{V}_2}{\frac{R}{\bar{V}}d\bar{V}}} \nonumber \]

\[\bar{C}_V\ln{\left(\frac{T_2}{T_1}\right)}=-R\ln{\left(\frac{{\bar{V}}_2}{{\bar{V}}_1}\right)}=R\ln{\left(\frac{{\bar{V}}_1}{{\bar{V}}_2}\right)} \nonumber \]

\[\ln{\left(\frac{T_2}{T_1}\right)}=\frac{R}{\bar{C}_V}\ln{\left(\frac{\bar{V}_1}{\bar{V}_2}\right)} \nonumber \]

\[\left(\frac{T_2}{T_1}\right)=\left(\frac{\bar{V}_1}{\bar{V}_2}\right)^{\frac{R}{\bar{C}_V}} \nonumber \]

We know that:

\[R={\bar{C}}_P-{\bar{C}}_V \nonumber \]

\[\frac{R}{\bar{C}_V}=\frac{\bar{C}_P-\bar{C}_V}{\bar{C}_V}=\frac{\bar{C}_P}{\bar{C}_V}-1 \nonumber \]

\[\frac{R}{{\bar{C}}_V}=\gamma-1 \nonumber \]

Therefore:

\[\left(\frac{T_2}{T_1}\right)=\left(\frac{\bar{V}_1}{\bar{V}_2}\right)^{\gamma-1} \nonumber \]

This expression shows that volume and temperature are inversely related. That is, as the volume increase from \(V_1\) to \(V_2\), the temperature must decrease from \(T_1\) to \(T_2\).


## 19.7: Work and Heat Have a Simple Molecular Interpretation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.07%3A_Work_and_Heat_Have_a_Simple_Molecular_Interpretation

## Statistical interpretation

We can use what we know about the statistical side of thermodynamics to give a simple interpretation to a change \(dU\):

we see that because \(\delta w_{rev} = -PdV\)

    
    
        
    
    

    
    
        
    
    

See also section 17-5 :In this section it is shown that we can manipulate the partition function to find the pressure of a system by calculating the above moment of the distribution. Again we take the derivative of the logarithm of the partition function \(Q\), this time versus V and show that the result resembles the last equation pretty closely (apart from a factor ). Thus we get:

    
    
        
    
    

    
    
        
    
    

     

Once again we can find an important quantity of our system by manipulating the partition function \(Q\).


## 19.8: Pressure-Volume Work
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.08%3A_Pressure-Volume_Work

## Enthalpy

An important point is that pressure-volume work \(-PdV\) is only one kind of work. It is the important one for gases but for most other systems we are interested in other kinds of work (e.g. electrical work in a battery).

A good way to measure \(ΔU\)'s is to make sure there are no work terms at all. If so:

\[ΔU_{no work} = q +w = q+0 = q \nonumber \]

However, this means that the \(-PdV\) volume work term should also be zero and this implies we must keep volumes the same. That can actually be hard. Therefore we define at new state function ENTHALPY

\[H ≡ U + PV \nonumber \]

( The \(≡\) symbol is used to show that this equality is actually a definition.)

If we differentiate we get:

\[dH = dU + d(PV) = dU + PdV + VdP \nonumber \]

We know that under reversible conditions we have

\[dU = δw +δq = -PdV + δq \nonumber \]

(+ other work terms that we assume zero)

Thus,

\[dH = -PdV +δq + PdV + VdP \nonumber \]

\[dH = δq + VdP \nonumber \]

That means that as long as there is no other work and we keep the pressure constant:

\[ΔH = q_P \nonumber \]

instead of

\[ΔU= q_V \nonumber \]

Working at constant \(P\) is a lot easier to do than at constant \(V\). This means that the enthalpy is a much easier state function to deal with than the energy U.

For example when we melt ice volumes change whether we like or not, but at long as the weather does not change too much pressure is constant. So if we measure how much heat we need to add to melt a mole of ice we get the molar heat of fusion:

    

Such enthalpies are measured and tabulated.

In this case the volume change is actually quite small, as it usually is for condensed matter. Only if we are dealing with gases is the difference between enthalpy and energy really important

So, \(U ~ H\) for condensed matter, but \(U\) and \(H\) differ for gases.

A good example of this is the difference between the heat capacity at constant V and at constant P. For most materials there is not much of a difference, but for an ideal gas we have

\[C_p = C-V + nR \nonumber \]

Needless to say that the heat capacity is a path function: it depends on what you keep constant.


## 19.9: Heat Capacity is a Path Function
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.09%3A_Heat_Capacity_is_a_Path_Function

## Determining enthalpies from heat capacities.

The functions \(H\) and \(C_p\) are related by differentiation:

\[ \left ( \dfrac{\partial H}{ \partial T} \right)_P = C_P \nonumber \]

This means that we can:

	
- measure \(C_p\) as a function of temperature
	
- integrate this function and find \(H(T)\)

However, there are problems with this approach:

	
- Reference point: we have to deal with the lower limit of integration.
	 
		 Ideally we start at zero Kelvin (but we cannot get there), but how do we compare one compound to the other?
	
- At temperatures where there is a phase transition there is a sudden jump in enthalpy. E.g. when ice melts we have to first add the heat of fusion until all ice is gone before the temperature can go up again (assuming all is done under reversible well-equilibrated conditions).
	
- At the jumps in H, the C p  is infinite.

It should be stressed that there are no absolute enthalpies.


## 19.10: Relative Enthalpies Can Be Determined from Heat Capacity Data and Heats of Transition
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.10%3A_Relative_Enthalpies_Can_Be_Determined_from_Heat_Capacity_Data_and_Heats_of_Transition

It should be stressed that there are no absolute enthalpies. All that is properly defined are differences in enthalpy ΔH and these are only defined for processes

 

Define the Process

For example for the process of:

    
    
        Process 1: heating ice from -20oC to -0oC
    
    

We could write ΔH1 = ∫ CP,ice. dT from T=253K to T=273K = H(273) -H(253). But before moving beyond the melting point first a different process needs to take place, that of

    
    
        Process 2: melting
    
    

This gives us ΔfusH = Hliquid - Hsolid (both at 273K!). When we heat the liquid water further to say +20oC we would have to integrate over the heat capacity of the liquid.

    
    
        Process 3: heating water from 0oC to +20oC
    
    

We could write

\[ΔH_3 = \int C_{P,water} dT \nonumber \]

from T=273K to T=293K = H(293)-H(273).

The total change in enthalpy between -20 and +20 would be the sum of the three enthalpy changes.

\[ΔH_{total process} = ΔH_1 + Δ_{fus}H + ΔH_3 \nonumber \]

Of course we could consider doing the same calculation for any temperature between -20 and +20 and summarize all our results in a graph. The three processes can thus schematically be shown in Figure 19.10.1
.

Figure 19.10.1
: Schematic enthalpy function showing the jump at the melting point

Notice that the slopes (i.e. the heat capacities!) before and after the melting point differ. The slope for the liquid is a little steeper because the liquid has more degrees of freedom and therefore the heat capacity of the liquid tends to be higher than of the solid. In the figure the enthlapy curves are shown as straight lines. This would be the case if the heat capacities are constant over the temperature interval. Although Cp is typically a 'slow' or 'weak' function of temperature it usually does change a bit, which means that the straight lines for H become curves.

Although Cp is typically a 'slow' or 'weak' function of temperature and is well approximated as a constant.

Notice that for process two, the temperature is constant, that means that \(ΔT\) or \(dT\) is zero, but ΔH is finite, consequently ΔH/ΔT is infinitly large. Taking the limit for ΔT going to zero, we get a derivative:

\[ \left( \dfrac{\partial H}{ \partial T} \right)_p = C_p \nonumber \]

This derivative, the heat capacity must undergo a singularity: the slope is infinitely large (i.e, the \(H\) curve goes straight up). When there are more phase transitions, more discontinuities in \(H\) and singularities in \(C_p\) result (Figure 19.10.1
). Note that \(H(T)-H(0)\), not \(H(T)\) is plotted to avoid the question what the absolute enthalpy is.

 

There is technique that allows us to measure the heat capacity as a function of temperature fairly directly. It is called Differential Scanning Calorimetry (DSC). You put a sample in a little pan and put the pan plus an empty reference pan in the calorimeter. The instrument heats up both pans with a constant heating rate. Both pans get hotter by conduction, but the heat capacity of the filled pan is obviously bigger. This means that the heat flow into the sample pan must be a bit bigger than into the empty one. This differential heat flow induces a tiny temperature difference ΔT between the two pans that can be measured. This temperature difference is proportional to the heat flow difference which is proportional to the heat capacity difference.

\[ΔT ~ ΔΦ ~ Δ_{between pans}C_p = C_p^{sample} \,(if the pans cancel) \nonumber \]

However, there are number of serious broadening issues with the technique. If you melt something you will never get to see the infinite singularity of the heat capacity. Instead it broadens out into a peak. If you integrate the peak you get the ΔfusionH and the onset is calibrated to give you the melting point.

The ideal heat capacity signal and its broadened DSC signal

It is even possible to heat the sample with a rate that fluctuates with a little sine wave. This "Modulated DSC" version can even give you the (small) difference in \(C_p\) before and after the melting event.


## 19.11: Enthalpy Changes for Chemical Equations are Additive
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.11%3A_Enthalpy_Changes_for_Chemical_Equations_are_Additive

## Hess's law

As enthalpy and energy are state functions we should expect additivity of U and H when we study chemical reactions. This additivity is expressed in Hess's Law. The additivity has important consequences and the law finds wide spread application in the prediction of heats of reaction.

    
- The reverse reaction has the negative enthalpy of the forward one.
    
- If we can do a reaction in two steps we can calculate the enthalpy of the combined reaction by adding up:

     | 
        

             | Reaction
             | Enthalpy
        
    
    
        

             | C(s) + ½ O2(g) -> CO(g)
             | ΔrH = -110.5 kJ
        
        

             | CO(g) + ½ O2(g) -> CO2(g)
             | ΔrH = -283.0 kJ
        
        

             | This means that
             | ----------------------+
        
        

             | C(s) + O2(g) -> CO2(g)
             | ΔrH = -393.5 kJ
        
    

By this mechanism it is often possible to calculate the heat of a reaction even if this reaction is hard to carry out. E.g. we could burn both graphite and diamond and measure the heats of combustion for both. The difference would give us the heat of the transformation reaction from graphite to diamond.

### Reaction-as-written convention (caution!)

The enthalpy is for the reaction-as-written. That means that if we write:

\[2C(s) + O_2(g) \rightarrow 2CO(g) \nonumber \]

with ΔrH = -221 kJ (not: -110.5 kJ)

### Reverse reactions

Because H is a state function the reverse reaction has the same enthalpy but with opposite sign

\[ 2CO(g)  \rightarrow  2C(s) + O_2(g) \nonumber \]

with ΔrH = +221 kJ

### Combining values

It is quite possible that you cannot really do a certain reaction in practice. For many reactions we can arrive at enthalpy values by doing some bookkeeping. For example, we can calculate the enthalpy for the reaction of PCl3 with chlorine if we know the two reactions that the elements phosphorous and chlorine can undergo.

You do have to make sure you balance your equations properly!


## 19.12: Heats of Reactions Can Be Calculated from Tabulated Heats of Formation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.12%3A_Heats_of_Reactions_Can_Be_Calculated_from_Tabulated_Heats_of_Formation

Reaction enthalpies are important, but difficult to tabulate. However, because enthalpy is a state function, it is possible to use Hess’ Law to simplify the tabulation of reaction enthalpies. Hess’ Law is based on the addition of reactions. By knowing the reaction enthalpy for constituent reactions, the enthalpy of a reaction that can be expressed as the sum of the constituent reactions can be calculated. The key lies in the canceling of reactants and products that °Ccur in the “data” reactions but not in the “target reaction.

##### Example \(\PageIndex{1}\):

Find \(\Delta H_{rxn}\) for the reaction

\[2 CO(g) + O_2(g) \rightarrow 2 CO_2(g) \nonumber \]

Given

\[C(gr) + ½ O_2(g) \rightarrow CO(g) \nonumber \]

with \(\Delta H_1 = -110.53 \,kJ\)

\[C(gr) + O_2(g) \rightarrow CO_2(g)  \nonumber \]

with \(\Delta H_2 = -393.51\, kJ\)

###### Solution

The target reaction can be generated from the data reactions.

\[ {\color{red} 2 \times} \left[ CO(g) \rightarrow C(gr) + O_2(g) \right]  \nonumber \]

plus

\[ { \color{red} 2 \times} \left[ C(gr) + 2 O_2(g) \rightarrow 2 CO_2(g) \right]  \nonumber \]

equals

\[2 CO(g) + O_2(g) \rightarrow 2 CO_2(g)   \nonumber \]

so

\[{ \color{red} 2 \times} \Delta H_1 = -787.02 \, kJ \nonumber \]

\[{ \color{red} 2 \times} \Delta H_2 = 221.06\, kJ \nonumber \]

\[ { \color{red} 2 \times} \Delta H_1 + { \color{red} 2 \times} \Delta H_2 = -565.96 \,kJ \nonumber \]

## Standard Enthalpy of Formation

One of the difficulties with many thermodynamic state variables (such as enthalpy) is that while it is possible to measure changes, it is impossible to measure an absolute value of the variable itself. In these cases, it is necessary to define a zero to the scale defining the variable. For enthalpy, the definition of a zero is that the standard enthalpy of formation of a pure element in its standard state is zero. All other enthalpy changes are defined relative to this standard. Thus it is essential to very carefully define a standard state.

##### Definition: the Standard State

The standard state of a substance is the most stable form of that substance at 1 atmosphere pressure and the specified temperature.

Using this definition, a convenient reaction for which enthalpies can be measured and tabulated is the standard formation reaction. This is a reaction which forms one mole of the substance of interest in its standard state from elements in their standard states. The enthalpy of a standard formation reaction is the standard enthalpy of formation (\(\Delta H_{f^o}\)). Some examples are

    
- \(NaCl(s)\): \[Na(s) + ½ Cl_2(g) \rightarrow NaCl(s) \nonumber \] with \(\Delta H_f^o = -411.2\, kJ/mol\)
    
- \(C_3H_8(g)\): \[3 C(gr) + 4 H_2(g) \rightarrow C_3H_8(g) \nonumber \] with \(\Delta H_f^o = -103.8\, kJ/mol\)

It is important to note that the standard state of a substance is temperature dependent. For example, the standard state of water at -10 °C is solid, whereas the standard state at room temperature is liquid. Once these values are tabulated, calculating reaction enthalpies becomes a snap. Consider the heat combustion (\(\Delta H_c\)) of methane (at 25 °C) as an example.

\[CH_4(g) + 2 O_2(g) \rightarrow CO_2(g) + 2 H_2O(l) \nonumber \]

The reaction can expressed as a sum of a combination of the following standard formation reactions.

\[C(gr) + 2 H_2(g) \rightarrow CH_4(g) \nonumber \]

with \(\Delta H_f^o = -74.6\, kJ/mol\)

\[C(gr) + O_2(g) \rightarrow CO_2(g) \nonumber \]

with \(\Delta H_f^o = -393.5\, kJ/mol\)

\[H_2(g) + ½ O_2(g) \rightarrow H_2O(l) \nonumber \]

with \(\Delta H_f^o =  -285.8 \,kJ/mol\)

The target reaction can be generated from the following combination of reactions

\[{ \color{red} -1 \times} \left[ C(gr) + 2 H_2(g) \rightarrow CH_4(g)\right] \nonumber \]

\[CH_4(g) \rightarrow C(gr) + 2 H_2(g) \nonumber \]

with \(\Delta H_f^o ={ \color{red} -1 \times} \left[ -74.6\, kJ/mol \right]= 74.6\, kJ/mol\)

\[C(gr) + O_2(g) \rightarrow CO_2(g)  \nonumber \]

with \(\Delta H_f^o = -393.5\, kJ/mol\)

\[{ \color{red} 2 \times} \left[ H_2(g) + ½ O_2(g) \rightarrow H_2O(l) \right] \nonumber \]

\[ 2H_2(g) +  O_2(g) \rightarrow 2H_2O(l) \nonumber \]

with \(\Delta H_f^o = {\color{red} 2 \times} \left[ -285.8 \,kJ/mol \right]  = -571.6\, kJ/mol\).

\[CH_4(g) + 2 O_2(g) \rightarrow CO2_(g) + 2 H_2O(l)   \nonumber \]

with \(\Delta H_c^o = -890.5\, kJ/mol\)

Alternately, the reaction enthalpy could be calculated from the following relationship

\[\Delta H_{rxn} = \sum_{products} \nu \cdot \Delta H_f^o - \sum_{reactants} \nu \cdot \Delta H_f^o \nonumber \]

where \(\nu\) is the stoichiometric coefficient of a species in the balanced chemical reaction. For the combustion of methane, this calculation is

\[ \begin{align} \Delta _{rxn} & = (1\,mol) \left(\Delta H_f^o(CO_2)\right)  + (2\,mol) \left(\Delta H_f^o(H_2O)\right) - (1\,mol) \left(\Delta H_f^o(CH_4)\right) \\ & = (1\,mol) (-393.5 \, kJ/mol)  + (2\,mol) \left(-285.8 \, kJ/mol \right) - (1\,mol) \left(-74.6 \, kJ/mol \right) \\ & = -890.5 \, kJ/mol \end{align} \nonumber \]

A note about units is in order. Note that reaction enthalpies have units of kJ, whereas enthalpies of formation have units of kJ/mol. The reason for the difference is that enthalpies of formation (or for that matter enthalpies of combustion, sublimation, vaporization, fusion, etc.) refer to specific substances and/or specific processes involving those substances. As such, the total enthalpy change is scaled by the amount of substance used. General reactions, on the other hand, have to be interpreted in a very specific way. When examining a reaction like the combustion of methane

\[CH_4(g) + 2 O_2(g) \rightarrow CO_2(g) + 2 H_2O(l) \nonumber \]

with \(\Delta H_{rxn} = -890.5\, kJ\). The correct interpretation is that the reaction of one mole of CH4(g) with two moles of O2(g) to form one mole of CO2(g) and two moles of H2O(l) releases 890.5 kJ at 25 °C.

## Ionization Reactions

Ionized species appear throughout chemistry. The energy changes involved in the formation of ions can be measured and tabulated for several substances. In the case of the formation of positive ions, the enthalpy change to remove a single electron at 0 K is defined as the ionization potential.

\[ M(g) \rightarrow M^+(g) + e^- \nonumber \]

with \(\Delta H (0 K) \equiv 1^{st} \text{ ionization potential (IP)}\)

The removal of subsequent electrons requires energies called the 2nd Ionization potential, 3rd ionization potential, and so on.

\[M^+(g) \rightarrow M^{2+}(g) + e^-  \nonumber \] 

with \(\Delta H(0 K) ≡ 2^{nd} IP\)

\[M^{2+}(g) \rightarrow M^{3+}(g) + e^-  \nonumber \]

with \(\Delta H(0 K) ≡ 3^{rd} IP\)

An atom can have as many ionization potentials as it has electrons, although since very highly charged ions are rare, only the first few are important for most atoms.

Similarly, the electron affinity can be defined for the formation of negative ions. In this case, the first electron affinity is defined  by

\[X(g) + e^- \rightarrow X^-(g) \nonumber \]

with \(-\Delta H(0 K) \equiv 1^{st} \text{ electron affinity (EA)}\)

The minus sign is included in the definition in order to make electron affinities mostly positive. Some atoms (such as noble gases) will have negative electron affinities since the formation of a negative ion is very unfavorable for these species. Just as in the case of ionization potentials, an atom can have several electron affinities.

\[X^-(g) + e^- \rightarrow X^{2-}(g) \nonumber \]

with \(-\Delta H(0 K) ≡ 2^{nd} EA\).

\[X^{2-}(g) + e^- \rightarrow X^{3-}(g) \nonumber \]

with \(-\Delta H(0 K) ≡ 3^{rd} EA\).

## Average Bond Enthalpies

In the absence of standard formation enthalpies, reaction enthalpies can be estimated using average bond enthalpies. This method is not perfect, but it can be used to get ball-park estimates when more detailed data is not available. A bond dissociation energy \(D\) is defined by

\[XY(g) \rightarrow X(g) + Y(g) \nonumber \]

with \(\Delta H \equiv D(X-Y)\)

In this process, one adds energy to the reaction to break bonds, and extracts energy for the bonds that are formed.

\[\Delta H_{rxn} = \sum (\text{bonds broken}) - \sum (\text{bonds formed}) \nonumber \]

As an example, consider the combustion of ethanol:

In this reaction, five C-H bonds, one C-C bond, and one C-O bond, and one O=O bond must be broken. Also, four C=O bonds, and one O-H bond are formed.

     | 
        

             | Bond
             | Average Bond Energy (kJ/mol)
        
    
    
        

             | C-H
             | 413
        
        

             | C-C
             | 348
        
        

             | C-O
             | 358
        
        

             | O=O
             | 495
        
        

             | C=O
             | 799
        
        

             | O-H
             | 463
        
    

The reaction enthalpy is then given by

\[ \begin{align} \Delta H_c = \, &5(413 \,kJ/mol) + 1(348\, kJ/mol) + 1(358 \,kJ/mol) \nonumber \\ & + 1(495\, kJ/mol) - 4(799 \,kJ/mol) – 2(463\, kJ/mol) \nonumber \\  =\,&  -856\, kJ/mol \end{align} \nonumber \]

Because the bond energies are defined for gas-phase reactants and products, this method does not account for the enthalpy change of condensation to form liquids or solids, and so the result may be off systematically due to these differences. Also, since the bond enthalpies are averaged over a large number of molecules containing the particular type of bond, the results may deviate due to the variance in the actual bond enthalpy in the specific molecule under consideration. Typically, reaction enthalpies derived by this method are only reliable to within ± 5-10%.


## 19.13: The Temperature Dependence of ΔH
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.13%3A_The_Temperature_Dependence_of_H

It is often required to know thermodynamic functions (such as enthalpy) at temperatures other than those available from tabulated data. Fortunately, the conversion to other temperatures is not difficult.

At constant pressure

\[ dH = C_p \,dT \nonumber \]

And so for a temperature change from \(T_1\) to \(T_2\)

\[ \Delta H = \int_{T_2}^{T_2} C_p\, dT \label{EQ1}  \]

Equation \ref{EQ1} is often referred to as Kirchhoff's Law. If \(C_p\) is independent of temperature, then

\[\Delta H = C_p \,\Delta T \label{intH}  \]

If the temperature dependence of the heat capacity is known, it can be incorporated into the integral in Equation \ref{EQ1}. A common empirical model used to fit heat capacities over broad temperature ranges is

\[C_p(T) = a+ bT + \dfrac{c}{T^2} \label{EQ15}  \]

After combining Equations \ref{EQ15} and \ref{EQ1}, the enthalpy change for the temperature change can be found obtained by a simple integration

\[ \Delta H = \int_{T_1}^{T_2} \left(a+ bT + \dfrac{c}{T^2} \right) dT \label{EQ2}  \]

Solving the definite integral yields

\[ \begin{align} \Delta H &= \left[ aT + \dfrac{b}{2} T^2 - \dfrac{c}{T} \right]_{T_1}^{T_2} \\ &= a(T_2-T_1) + \dfrac{b}{2}(T_2^2-T_1^2) - c \left( \dfrac{1}{T_2} - \dfrac{1}{T_1} \right) \label{ineq} \end{align}   \]

This expression can then be used with experimentally determined values of \(a\), \(b\), and \(c\), some of which are shown in the following table.

    Table \(\PageIndex{1}\): Empirical Parameters for the temperature dependence of \(C_p\)
     | 
        

             | Substance
             | a (J mol-1 K-1)
             | b (J mol-1 K-2)
             | c (J mol-1 K)
        
    
    
        

             | C(gr)
             | 16.86
             | 4.77 x 10-3
             | -8.54 x 105
        
        

             | CO2(g)
             | 44.22
             | 8.79 x 10-3
             | -8.62 x 105
        
        

             | H2O(l)
             | 75.29
             | 0
             | 0
        
        

             | N2(g)
             | 28.58
             | 3.77 x 10-3
             | -5.0 x 104
        
        

             | Pb(s)
             | 22.13
             | 1.172 x 10-2
             | 9.6 x 104
        
    

##### Example \(\PageIndex{1}\): Heating Lead

What is the molar enthalpy change for a temperature increase from 273 K to 353 K for Pb(s)?

###### Solution

The enthalpy change is given by Equation \ref{EQ1} with a temperature dependence \(C_p\) given by Equation \ref{EQ1} using the parameters in Table \(\PageIndex{1}\). This results in the integral form (Equation \ref{ineq}):

\[ \Delta H = a(T_2-T_1) + \dfrac{b}{2}(T_2^2-T_1^2) - c \left( \dfrac{1}{T_2} - \dfrac{1}{T_1} \right) \nonumber \]

when substituted with the relevant parameters of Pb(s) from Table \(\PageIndex{1}\).

\[ \begin{align*} \Delta H = \,& (22.14\, \dfrac{J}{mol\,K} ( 353\,K - 273\,K) \\ & + \dfrac{1.172 \times 10^{-2} \frac{J}{mol\,K^2}}{2} \left( (353\,K)^2 - (273\,K)^2 \right) \\ &- 9.6 \times 10^4 \dfrac{J\,K}{mol} \left( \dfrac{1}{(353\,K)} - \dfrac{1}{(273\,K)} \right) \\ \Delta H = \, & 1770.4 \, \dfrac{J}{mol}+ 295.5\, \dfrac{J}{mol}+ 470.5 \, \dfrac{J}{mol} \\ = & 2534.4 \,\dfrac{J}{mol} \end {align*} \]

For chemical reactions, the reaction enthalpy at differing temperatures can be calculated from

\[\Delta H_{rxn}(T_2) = \Delta H_{rxn}(T_1) + \int_{T_1}^{T_2} \Delta C_p \Delta T \nonumber \]

##### Example \(\PageIndex{2}\): Enthalpy of Formation

The enthalpy of formation of NH3(g) is -46.11 kJ/mol at 25 oC. Calculate the enthalpy of formation at 100 oC.

###### Solution

\[\ce{N2(g) + 3 H2(g) \rightleftharpoons 2 NH3(g)} \nonumber \]

with \(\Delta H \,(298\, K) = -46.11\, kJ/mol\)

     | 
        

             | Compound
             | Cp (J mol-1 K-1)
        
    
    
        

             | N2(g)
             | 29.12
        
        

             | H2(g)
             | 28.82
        
        

             | NH3(g)
             | 35.06
        
    

\[ \begin{align*} \Delta H (373\,K) & = \Delta H (298\,K) + \Delta C_p\Delta T \\ & = -46110 +\dfrac{J}{mol} \left[ 2 \left(35.06 \dfrac{J}{mol\,K}\right) - \left(29.12\, \dfrac{J}{mol\,K}\right) - 3\left(28.82\, \dfrac{J}{mol\,K}\right) \right] (373\,K -298\,K) \\ & = -49.5\, \dfrac{kJ}{mol} \end{align*} \]


## 19.14: Enthalpy is a State Function
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.14%3A_Enthalpy_is_a_State_Function

Our expression for internal energy at constant pressure:

\[\Delta U=q_P+w=q_P-P\Delta V \nonumber \]

Rearrange:

\[q_P=\Delta U+P\Delta V=U_2-U_1+P(V_2-V_1) \nonumber \] \[q_P=\left(U_2+PV_2\right)-\left(U_1+PV_1\right) \nonumber \]

We can define this term as enthalpy:

\[H\equiv U+PV \nonumber \]

This is a new state function.


## 19.E: The First Law of Thermodynamics (Exercises)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/19%3A_The_First_Law_of_Thermodynamics/19.E%3A_The_First_Law_of_Thermodynamics_(Exercises)

In the mid 1920's the German physicist Werner Heisenberg showed that if we try to locate an electron within a region \(Δx\); e.g. by scattering light from it, some momentum is transferred to the electron, and it is not possible to determine exactly how much momentum is transferred, even in principle. Heisenberg showed that consequently there is a relationship between the uncertainty in position \(Δx\) and the uncertainty in momentum \(Δp\).

\[\Delta p \Delta x \ge \frac {\hbar}{2} \label {5-22}\]

You can see from Equation \(\ref{5-22}\) that as \(Δp\) approaches 0, \(Δx\) must approach ∞, which is the case of the free particle discussed previously.

This uncertainty principle, which also is discussed in Chapter 4, is a consequence of the wave property of matter. A wave has some finite extent in space and generally is not localized at a point. Consequently there usually is significant uncertainty in the position of a quantum particle in space. Activity 1 at the end of this chapter illustrates that a reduction in the spatial extent of a wavefunction to reduce the uncertainty in the position of a particle increases the uncertainty in the momentum of the particle. This illustration is based on the ideas described in the next section.

##### Exercise \(\PageIndex{1}\)

Compare the minimum uncertainty in the positions of a baseball (mass = 140 gm) and an electron, each with a speed of 91.3 miles per hour, which is characteristic of a reasonable fastball, if the standard deviation in the measurement of the speed is 0.1 mile per hour. Also compare the wavelengths associated with these two particles. Identify the insights that you gain from these comparisons.
