# 22: Helmholtz and Gibbs Energies
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies


## 22.1: Helmholtz Energy
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.01%3A_Helmholtz_Energy

We have answered the question: what is entropy, but we still do not have a general criterion for spontaneity, just one that works in an isolated system. We will consider what happens when we hold volume and temperature constant. As discussed previously, the expression for the change in internal energy:

\[dU = TdS -PdV \nonumber \]

is only valid for reversible changes. Let us consider a spontaneous change. If we assume constant volume, the \( -PdV \) work term drops out. From the Clausius inequality \(dS>\dfrac{δq}{T}\) we get:

\[\underset{ \text{constant V} }{dU \le TdS } \nonumber \]

\[\underset{ \text{constant V} }{ dU-TdS \le 0 } \nonumber \]

Consider a new state function, Helmholtz energy, A:

\[ A ≡ U -TS \nonumber \]

\[dA = dU -TdS - SdT \label{diff1}        \]

If we also set \(T\) constant, we see that Equation \(\ref{diff1}\) becomes

\[\underset{ \text{constant V and T} }{ dA=dU-TdS \le 0 } \nonumber \]

This means that the Helmholtz energy, \(A\), is a decreasing quantity for spontaneous processes (regardless of isolation!) when \(T\) and \(V\) are held constant. \(A\) becomes constant once a reversible equilibrium is reached.

 

A good example is the case of the mixing of two gases. Let's assume isothermal conditions and keep the total volume constant. For this process, \(\Delta U\) is zero (isothermal, ideal) but the

\[\Delta S_{molar} = -y_1R\ln y_1-y_2 R \ln y_2 \nonumber \]

This means that

\[\Delta A_{molar} = RT (y_1\ln y_1+y_2\ln y_2). \nonumber \]

This is a negative quantity because the mole ratios are smaller than unity. So yes this spontaneous process has a negative \(\Delta A\). If we look at \(\Delta A = \Delta U - T\Delta S\) we should see that the latter term is the same thing as \(-q_{rev}\) So we have :

\[\Delta A = \Delta U - q_{rev} = w_{rev} \nonumber \]

This is however the maximal work that a system is able to produce and so the Helmholtz energy is a direct measure of how much work one can get out of a system. \(A\) is therefore often called the Helmholtz free energy. Interestingly this work cannot be volume work as volume is constant. so it stands for the maximal other work (e.g. electrical work) that can be obtained under the unlikely condition that volume is constant.

## Natural variables of A

Because \(A≡ U-TS\) we can write

\[ \begin{align*} dA &= dU -TdS -SdT \\[4pt] &= TdS -PdV -TdS -SdT \\[4pt] &= -PdV - SdT \end{align*} \]

The natural variables of \(A\) are volume \(V\) and temperature \(T\).


## 22.2: Gibbs Energy Determines the Direction of Spontaneity at Constant Pressure and Temperature
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.02%3A_Gibbs_Energy_Determines_the_Direction_of_Spontaneity_at_Constant_Pressure_and_Temperature

The Helmholtz energy \(A\) is developed for isochoric changes and as we have often said before it is much easier to deal with isobaric ones where \(P=\) constant. We can therefore repeat the above treatment for the enthalpy and introduce another state function the Gibbs energy

\[\begin{align*} G &≡ H -TS \\[4pt] &= U + PV - TS \\[4pt] &= A + PV \end{align*} \]

If we take both \(T\) and \(P\) constant we get

\[\begin{align*} dU-TdS + PdV &\le 0 \\[4pt]  dG &\le 0 \end{align*} \]

\(G\) either decreases (spontaneously) or is constant (at equilibrium). Calculating the state function between two end points we get:

\[ΔG = ΔH - TΔS ≤ 0 (T,P\text{ constant}) \nonumber \]

This quantity is key to the question of spontaneity under the conditions we usually work under. If for a process \(\Delta G\) is positive it does not occur spontaneous and can only be made to occur if it is 'pumped', i.e. coupled with a process that has a negative \(\Delta G\). The latter is spontaneous.

If \(\Delta G=0\) then the system is as equilibrium.

## Direction of the spontaneous change

Because the \(\Delta S\) term contains the temperature \(T\) as coefficient the spontaneous direction of a process, e.g. a chemical reaction can change with temperature depending on the values of the enthalpy and the entropy change \(\Delta H\) and \(\Delta S\). This is true for the melting process, e.g. for water below 0oC we get water=>ice, above this temperature ice melts to water, but it also goes for chemical reactions.

 

Consider

\[\ce{NH3(g) + HCl(g) <=> NH4Cl(s)} \nonumber \]

\(\Delta_r H\) at 298K / 1 bar is -176.2 kJ. The change in entropy is -0.285 kJ/K so that at 298K \(\Delta G\) is -91.21 kJ. Clearly this is a reaction that will proceed to the depletion of whatever is the limiting reagent on the left.

However at 618 K this is a different story. Above this temperature \(\Delta G\) is positive! (assuming enthalpy and entropy have remained the same, which is almost but not completely true) The reaction will not proceed. Instead the reverse reaction would proceed spontaneously. The salt on the right would decompose in the two gases -base and acid- on the left.

## Meaning of the \(\Delta G\) term

As we have seen, \(\Delta A\) can be related to the maximal amount of work that a system can perform at constant \(V\) and \(T\). We can hold an analogous argument for \(\Delta G\) except that \(V\) is not constant so that we have to consider volume work (zero at constant volume) .

\[dG = d(U+PV-TS) = dU -TdS - SdT - PdV +VdP \nonumber \]

As \(dU = TdS + δw_{rev}\)

\[dG = δw_{rev} -SdT + VdP + PdV \nonumber \]

As the later term is \(-δw_{volume}\)

\[dG = δw_{rev} -SdT + VdP - δw_{volume} \nonumber \]

At constant \(T\) and \(P\) the two middle terms drop out

\[dG = δw_{rev} - δw_{volume} = δw_{other useful work} \nonumber \]

 

\(\Delta G\) stands for the (maximal) reversible, isobaric isothermal non-\(PV\) work that a certain spontaneous change can perform. The volume work may not be zero, but is corrected for.

## Natural variables of G

Because \(G ≡ H-TS\), we can write

\[\begin{align*} dG &= dH -TdS -SdT \\[4pt] &= TdS +VdP -TdS -SdT \\[4pt] &= VdP - SdT \end{align*}  \]

The natural variables of \(G\) are pressure \(P\) and temperature \(T\). This is what makes this function the most useful of the four \(U\), \(H\), \(A\), and \(G\): these are the natural variables of most of your laboratory experiments!

## Summary

We now have developed the basic set of concepts and functions that together form the framework of thermodynamics. Let's summarize four very basic state functions:

     | 
        

             | state function
             | natural variables
        
    
    
        

             | \(dU = -PdV + TdS\)
             | \(U(V,S)\)
        
        

             | \(dH = +VdP + TdS\)
             | \(H(P,S)\)
        
        

             | \(dA = -PdV - SdT\)
             | \(A(V,T)\)
        
        

             | \(dG = +VdP - SdT\)
             | \(G(P,T)\)
        
    

Note:

    
- The replacement of \(δq\) by \(TdS\) was based on  reversible  heat. This means that in the irreversible case the expressions for dU and dH become inequalities
    
- We only include  volume  work in the above expressions. If other work (elastic, electrical e.g.) is involved extra terms need to be added: \(dU = TdS - PdV + xdX\) etc.

We are now ready to begin applying thermodynamics to a number of very diverse situations, but we will first develop some useful partial differential machinery.


## 22.3: The Maxwell Relations
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.03%3A_The_Maxwell_Relations

Modeling the dependence of the Gibbs and Helmholtz functions behave with varying temperature, pressure, and volume is fundamentally useful. But in order to do that, a little bit more development is necessary. To see the power and utility of these functions, it is useful to combine the First and Second Laws into a single mathematical statement. In order to do that, one notes that since

\[dS = \dfrac{dq}{T} \nonumber \]

for a reversible change, it follows that

\[dq= TdS \nonumber \]

And since

\[dw = TdS - pdV \nonumber \]

for a reversible expansion in which only p-V works is done, it also follows that (since \(dU=dq+dw\)):

\[dU = TdS - pdV \label{1} \]

This is an extraordinarily powerful result. This differential for \(dU\) can be used to simplify the differentials for \(H\), \(A\), and \(G\). But even more useful are the constraints it places on the variables \(T\), \(S\), \(p\), and \(V\) due to the mathematics of exact differentials!

## Maxwell Relations

The above result suggests that the natural variables of internal energy are \(S\) and \(V\) (or the function can be considered as \(U(S, V)\)). So the total differential (\(dU\)) in Equation \ref{1} can be expressed:

\[dU = \left( \dfrac{\partial U}{\partial S} \right)_V dS + \left( \dfrac{\partial U}{\partial V} \right)_S dV \label{2} \]

Also, by inspection (comparing the two expressions for \(dU\) in Equations \ref{1} and \ref{2}) it is apparent that:

\[\left( \dfrac{\partial U}{\partial S} \right)_V = T \label{eq5A} \]

and

\[\left( \dfrac{\partial U}{\partial V} \right)_S = -p \label{eq5B} \]

But the value does not stop there! Since \(dU\) is an exact differential, the Euler relation must hold that

\[ \left[ \dfrac{\partial}{\partial V} \left( \dfrac{\partial U}{\partial S} \right)_V \right]_S= \left[ \dfrac{\partial}{\partial S} \left( \dfrac{\partial U}{\partial V} \right)_S \right]_V \nonumber \]

By substituting Equations \ref{eq5A} and \ref{eq5B}, we see that

\[ \left[ \dfrac{\partial}{\partial V} \left( T \right)_V \right]_S= \left[ \dfrac{\partial}{\partial S} \left( -p \right)_S \right]_V \nonumber \]

or

\[ \left( \dfrac{\partial T}{\partial V} \right)_S = - \left( \dfrac{\partial p}{\partial S} \right)_V \nonumber \]

This is an example of a Maxwell Relation. These are very powerful relationship that allows one to substitute partial derivatives when one is more convenient (perhaps it can be expressed entirely in terms of \(\alpha\) and/or \(\kappa_T\) for example.)

A similar result can be derived based on the definition of \(H\).

\[ H \equiv U +pV \nonumber \]

Differentiating (and using the chain rule on \(d(pV)\)) yields

\[ dH = dU +pdV + Vdp \nonumber \]

Making the substitution using the combined first and second laws (\(dU = TdS – pdV\)) for a reversible change involving on expansion (p-V) work

\[ dH = TdS – \cancel{pdV} + \cancel{pdV} + Vdp \nonumber \]

This expression can be simplified by canceling the \(pdV\) terms.

\[ dH = TdS + Vdp \label{eq2A} \]

And much as in the case of internal energy, this suggests that the natural variables of \(H\) are \(S\) and \(p\). Or

\[dH = \left( \dfrac{\partial H}{\partial S} \right)_p dS + \left( \dfrac{\partial H}{\partial p} \right)_S dV \label{eq2B} \]

Comparing Equations \ref{eq2A} and \ref{eq2B} show that

\[\left( \dfrac{\partial H}{\partial S} \right)_p= T \label{eq6A} \]

and

\[\left( \dfrac{\partial H}{\partial p} \right)_S = V \label{eq6B} \]

It is worth noting at this point that both Equation \ref{eq5A}

\[\left( \dfrac{\partial U}{\partial S} \right)_V \nonumber \]

and Equation \ref{eq6A}

\[\left( \dfrac{\partial H}{\partial S} \right)_p \nonumber \]

are equal to \(T\). So they are equation to each other

\[\left( \dfrac{\partial U}{\partial S} \right)_V = \left( \dfrac{\partial H}{\partial S} \right)_p \nonumber \]

Moreover, the Euler Relation must also hold

\[ \left[ \dfrac{\partial}{\partial p} \left( \dfrac{\partial H}{\partial S} \right)_p \right]_S= \left[ \dfrac{\partial}{\partial S} \left( \dfrac{\partial H}{\partial p} \right)_S \right]_p \nonumber \]

so

\[ \left( \dfrac{\partial T}{\partial p} \right)_S = \left( \dfrac{\partial V}{\partial S} \right)_p \nonumber \]

This is the Maxwell relation on \(H\). Maxwell relations can also be developed based on \(A\) and \(G\). The results of those derivations are summarized in Table \(\PageIndex{1}\).

    Table \(\PageIndex{1}\): Maxwell Relations
     | 
        

             | Function
             | Differential
             | Natural Variables
             | Maxwell Relation
        
    
    
        

             | \(U\)
             | \(dU = TdS - pdV\)
             | \(S, \,V\)
             | \( \left( \dfrac{\partial T}{\partial V} \right)_S = - \left( \dfrac{\partial p}{\partial S} \right)_V \)
        
        

             | \(H\)
             | \(dH = TdS + Vdp\)
             | \(S, \,p\)
             | \( \left( \dfrac{\partial T}{\partial p} \right)_S = \left( \dfrac{\partial V}{\partial S} \right)_p \)
        
        

             | \(A\)
             | \(dA = -pdV - SdT\)
             | \(V, \,T\)
             | \( \left( \dfrac{\partial p}{\partial T} \right)_V = \left( \dfrac{\partial S}{\partial V} \right)_T \)
        
        

             | \(G\)
             | \(dG = Vdp - SdT\)
             | \(p, \,T\)
             | \( \left( \dfrac{\partial V}{\partial T} \right)_p = - \left( \dfrac{\partial S}{\partial p} \right)_T \)
        
    

The Maxwell relations are extraordinarily useful in deriving the dependence of thermodynamic variables on the state variables of \(p\), \(T\), and \(V\).

##### Example \(\PageIndex{1}\)

Show that

\[ \left( \dfrac{\partial V}{\partial T} \right)_p = T\dfrac{\alpha}{\kappa_T} - p \nonumber \]

###### Solution

Start with the combined first and second laws:

\[dU = TdS - pdV \nonumber \]

Divide both sides by \(dV\) and constraint to constant \(T\):

\[\left.\dfrac{dU}{dV}\right|_{T} = \left.\dfrac{TdS}{dV}\right|_{T} - p \left.\dfrac{dV}{dV} \right|_{T} \nonumber \]

Noting that

\[\left.\dfrac{dU}{dV}\right|_{T} =\left( \dfrac{\partial U}{\partial V} \right)_T \nonumber \]

\[ \left.\dfrac{TdS}{dV}\right|_{T} = \left( \dfrac{\partial S}{\partial V} \right)_T \nonumber \]

\[\left.\dfrac{dV}{dV} \right|_{T} = 1 \nonumber \]

The result is

\[ \left( \dfrac{\partial U}{\partial V} \right)_T = T \left( \dfrac{\partial S}{\partial V} \right)_T -p \nonumber \]

Now, employ the Maxwell relation on \(A\) (Table 6.2.1)

\[ \left( \dfrac{\partial p}{\partial T} \right)_V = \left( \dfrac{\partial S}{\partial V} \right)_T \nonumber \]

to get

\[ \left( \dfrac{\partial U}{\partial V} \right)_T = T \left( \dfrac{\partial p}{\partial T} \right)_V -p \nonumber \]

and since

\[\left( \dfrac{\partial p}{\partial T} \right)_V = \dfrac{\alpha}{\kappa_T} \nonumber \]

It is apparent that

\[ \left( \dfrac{\partial V}{\partial T} \right)_p = T\dfrac{\alpha}{\kappa_T} - p \nonumber \]

Note: How cool is that? This result was given without proof in Chapter 4, but can now be proven analytically using the Maxwell Relations!


## 22.4: The Enthalpy of an Ideal Gas is Independent of Pressure
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.04%3A_The_Enthalpy_of_an_Ideal_Gas_is_Independent_of_Pressure

How does pressure affect enthalpy \(H\)? As we showed above we have the following relations of first and second order for \(G\)

\[\left( \dfrac{\partial G}{\partial T} \right)_P = -S \nonumber \]

\[ \left( \dfrac{\partial G}{\partial P} \right)_T = -V \nonumber \]

\[ -\left (\dfrac{\partial S}{\partial P }\right)_T = \left (\dfrac{\partial V}{\partial T} \right)_P  \nonumber \]

We also know that by definition:

\[G = H - TS \label{def}        \]

Consider an isothermal change in pressure, so taking the partial derivative of each side of Equation \(\ref{def}\), we get:

\[ \left( \dfrac{\partial G}{\partial P}\right)_T = \left( \dfrac{\partial H}{ \partial P}\right)_T -T \left( \dfrac{\partial S}{\partial P}\right)_T  \nonumber \]

\[ \left( \dfrac{\partial H}{\partial P}\right)_T = V -T \left( \dfrac{\partial V}{\partial T}\right)_P \label{Eq12}         \]

For an ideal gas

\[\dfrac{\partial V}{\partial T} = \dfrac{nR}{P} \nonumber \]

so Equation \(\ref{Eq12}\) becomes

\[ \left( \dfrac{\partial H}{\partial P}\right)_T = V - T \left( \dfrac{nR}{P}\right) = 0  \nonumber \]

As we can see for an ideal gas, there is no dependence of \(H\) on \(P\).


## 22.5: Thermodynamic Functions have Natural Variables
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.05%3A_Thermodynamic_Functions_have_Natural_Variables

The fundamental thermodynamic equations follow from five primary thermodynamic definitions and describe internal energy, enthalpy, Helmholtz energy, and Gibbs energy in terms of their natural variables. Here they will be presented in their differential forms.

## Introduction

The fundamental thermodynamic equations describe the thermodynamic quantities U, H, G, and A in terms of their natural variables. The term "natural variable" simply denotes a variable that is one of the convenient variables to describe U, H, G, or A. When considered as a whole, the four fundamental equations demonstrate how four important thermodynamic quantities depend on variables that can be controlled and measured experimentally. Thus, they are essentially equations of state, and using the fundamental equations, experimental data can be used to determine sought-after quantities like \(G\) or \(H\).

## First Law of Thermodynamics

The first law of thermodynamics is represented below in its differential form

\[ dU = đq+đw \nonumber \]

where

    
- \(U\) is the internal energy of the system,
    
- \(q\) is heat flow of the system, and
    
- \(w\) is the work of the system.

The "đ" symbol represent inexact differentials and indicates that both \(q\) and \(w\) are path functions. Recall that \(U\) is a state function. The first law states that internal energy changes occur only as a result of heat flow and work done.

It is assumed that w refers only to PV work, where

\[ w = -\int{pdV} \nonumber \]

The fundamental thermodynamic equation for internal energy follows directly from the first law and the principle of Clausius:

\[ dU = đq + đw \nonumber \] \[ dS = \dfrac{\delta q_{rev}}{T} \nonumber \]

we have

\[ dU = TdS + \delta w \nonumber \]

Since only \(PV\) work is performed,

\[ dU = TdS - pdV \label{DefU} \]

The above equation is the fundamental equation for \(U\) with natural variables of entropy \(S\) and volume\(V\).

### Principle of Clausius

The Principle of Clausius states that the entropy change of a system is equal to the ratio of heat flow in a reversible process to the temperature at which the process occurs. Mathematically this is written as

\[ dS = \dfrac{\delta q_{rev}}{T} \nonumber \]

where

    
- \(S\) is the entropy of the system,
    
- \(q_{rev}\) is the heat flow of a reversible process, and
    
- \(T\) is the temperature in Kelvin.

## Enthalpy

Mathematically, enthalpy is defined as

\[ H = U + pV \label{DefEnth} \]

where \(H\) is enthalpy of the system, \(p\) is pressure, and \(V\) is volume. The fundamental thermodynamic equation for enthalpy follows directly from it deffinition (Equation \(\ref{DefEnth}\)) and the fundamental equation for internal energy (Equation \(\ref{DefU}\)) :

\[ \begin{align*} dH &= dU + d(pV) \\[4pt] &= dU + pdV + VdP \\[4pt]  dU &= TdS - pdV \\[4pt]  dH &= TdS - pdV + pdV + Vdp \\[4pt]  dH &= TdS + Vdp \end{align*} \]

The above equation is the fundamental equation for \(H\). The natural variables of enthalpy are \(S\) and \(p\), entropy and pressure.

## Gibbs Energy

The mathematical description of Gibbs energy is as follows

\[ \begin{align} G &= U + pV - TS \nonumber \\[4pt] &= H - TS \label{Defgibbs} \end{align}\]

where \(G\) is the Gibbs energy of the system. The fundamental thermodynamic equation for Gibbs Energy follows directly from its definition \(\ref{Defgibbs}\) and the fundamental equation for enthalpy \(\ref{DefEnth}\):

\[ \begin{align*} dG &= dH - d(TS) \\[4pt] & dH - TdS - SdT \end{align*}\]

Since

\[ \begin{align} dH &= TdS + VdP \nonumber \\[4pt]  dG &= TdS + VdP - TdS - SdT \nonumber \\[4pt]  &= VdP - SdT \label{EqGibbs1} \end{align}\]

The above equation is the fundamental equation for \(G\). The natural variables of Gibbs energy are \(P\) and \(T\).

## Helmholtz Energy

Mathematically, Helmholtz energy is defined as

\[ A = U - TS \label{DefHelm} \]

where \(A\) is the Helmholtz energy of the system, which is often written as the symbol \(F\). The fundamental thermodynamic equation for Helmholtz energy follows directly from its definition (Equation \(\ref{DefHelm}\)) and the fundamental equation for internal energy (Equation \(\ref{DefU}\)):

\[ \begin{align*} dA &= dU - d(TS) \\[4pt] &= dU - TdS - SdT \end{align*} \]

Since

\[ \begin{align} dU &= TdS - pdV \nonumber \\[4pt]  dA &= TdS - pdV -TdS - SdT \nonumber \\[4pt] &= -pdV - SdT \label{EqHelm1} \end{align} \]

Equation \(\ref{EqHelm1}\) is the fundamental equation for \(A\) with natural variables of \(V\) and \(T\). For the definitions to hold, it is assumed that only PV work is done and that only reversible processes are used. These assumptions are required for the first law and the principle of Clausius to remain valid. Also, these equations do not account include n, the number of moles, as a variable. When \(n\) is included, the equations appear different, but the essence of their meaning is captured without including the n-dependence.

## Chemical Potential

The fundamental equations derived above were not dependent on changes in the amounts of species in the system. Below the n-dependent forms are presented1,4.

\[ dU = TdS - PdV + \sum_{i=1}^{N}\mu_idn_i \nonumber \] \[ dH = TdS + VdP + \sum_{i=1}^{N}\mu_idn_i \nonumber \] \[ dG = -SdT + Vdp + \sum_{i=1}^{N}\mu_idn_i \nonumber \] \[ dA = -SdT - PdV + \sum_{i=1}^{N}\mu_idn_i \nonumber \]

where μi is the chemical potential of species i and dni is the change in number of moles of substance i.

## Importance/Relevance of Fundamental Equations

The differential fundamental equations describe U, H, G, and A in terms of their natural variables. The natural variables become useful in understanding not only how thermodynamic quantities are related to each other, but also in analyzing relationships between measurable quantities (i.e. P, V, T) in order to learn about the thermodynamics of a system. Below is a table summarizing the natural variables for U, H, G, and A:

     | 
        

             | Thermodynamic Quantity
             | Natural Variables
        
    
    
        

             | U (internal energy)
             | S, V
        
        

             | H (enthalpy)
             | S, P
        
        

             | G (Gibbs energy)
             | T, P
        
        

             | A (Helmholtz energy)
             | T, V
        
    

## Maxwell Relations

The fundamental thermodynamic equations are the means by which the Maxwell relations are derived1,4. The Maxwell Relations can, in turn, be used to group thermodynamic functions and relations into more general "families"2,3.

As we said dA is an exact differential. Let's write is out in its natural variables (Equation \(\ref{EqHelm1}\)) and take a cross derivative. The dA expression in natural variables is

\[dA = \left( \dfrac{\partial A}{\partial V} \right)_T dV + \left( \dfrac{\partial A}{\partial T} \right) _V dT \nonumber \]

The partial derivatives of A of first order can already be quite interesting we see e.g. in step 2 that the first partial of A versus V (at T constant) is the negative of the pressure.

\[ \left( \dfrac{\partial A}{\partial V} \right)_T = -P \nonumber \]

Likewise we find the (isochoric) slope with temperature gives us the negative of the entropy. Thus entropy is one of the first order derivatives of A.

\[\left( \dfrac{\partial A}{\partial T} \right) _V = -S \nonumber \]

When we apply a cross derivative

\[ \left( \dfrac{\partial^2 A}{\partial V \partial T} \right) = \left( \dfrac{\partial (-S)}{\partial V} \right) _T + \left( \dfrac{\partial (-P)}{\partial T} \right) _V \nonumber \]

we get what is known as a Maxwell relation:

\[ \left( \dfrac{\partial P}{\partial T} \right) _V = \left( \dfrac{\partial S}{\partial V} \right) _T \nonumber \]

 

What does Equation three mean for the heat capacity? answer

A similar treatment of dG (Equation \(\ref{EqGibbs1}\) gives:

\[\left( \dfrac{\partial G}{\partial T} \right) _P = -S \nonumber \]

\[\left( \dfrac{\partial G}{\partial P} \right) _T = V \nonumber \]

and another Maxwell relation

\[ - \left( \dfrac{\partial S}{\partial P} \right) _T = \left( \dfrac{\partial V}{\partial T} \right) _P \nonumber \]

##### Exercise \(\PageIndex{1}\)

If the assumptions made in the derivations above were not made, what would effect would that have? Try to think of examples were these assumptions would be violated. Could the definitions, principles, and laws used to derive the fundamental equations still be used? Why or why not?

    Answer
    
    
If it was not assumed that PV-work was the only work done, then the work term in the second law of thermodynamics equation would include other terms (e.g. for electrical work, mechanical work). If reversible processes were not assumed, the Principle of Clausius could not be used. One example of such situations could the movement of charged particles towards a region of like charge (electrical work) or an irreversible process like combustion of hydrocarbons or friction.
    

##### Exercise \(\PageIndex{2}\)

For what kind of system does the number of moles not change? This said, do the fundamental equations without n-dependence apply to a wide range of processes and systems?

    Answer
    
    
In general, a closed system of non-reacting components would fit this description. For example, the number of moles would not change for a closed system in which a gas is sealed (to prevent leaks) in a container and allowed to expand/is contracted.
    

##### Exercise \(\PageIndex{3}\)

Derive the Maxwell Relations.

    Answer
    
    
See the Maxwell Relations section.
    

##### Exercise \(\PageIndex{4}\)

    
- Derive the expression

\[ \left (\dfrac{\partial H}{\partial P} \right)_{T,n} = -T \left(\dfrac{\partial V}{\partial T} \right)_{P,n} +V \nonumber \]

Then apply this equation to an ideal gas. Does the result seem reasonable?

    Answer
    
    
\((\dfrac{\partial H}{\partial P})_{T,n} = 0 \) for an ideal gas. Since there are no interactions between ideal gas molecules, changing the pressure will not involve the formation or breaking of any intermolecular interactions or bonds.
    

##### Exercise \(\PageIndex{5}\)

Using the definition of Gibbs energy and the conditions observed at phase equilibria, derive the Clapeyron equation.

    Answer
    
    
See the third outside link.
    

## References

    
- DOI: 10.1063/1.1749582
    
- DOI: 10.1063/1.1749549
    
- DOI:10.1103/PhysRev.3.273
    
- A Treatise on Physical Chemistry,  3rd ed.; Taylor, H. S. and Glasstone, S., Eds.; D. Van Nostrand Company: New York, 1942; Vol. 1; p 454-485.


## 22.6: The Standard State for a Gas is an Ideal Gas at 1 Bar
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.06%3A_The_Standard_State_for_a_Gas_is_an_Ideal_Gas_at_1_Bar

Tabulated data are expressed in terms of a pure ideal gas (no mixing) at 1 bar, known as standard state conditions (SSC). Standard states are indicated with the ∘ symbol. These values are tabulated at a specific temperature, but that temperature can vary and is not included in the definition of SSC. No real gas has perfectly ideal behavior, but this definition of the standard state allows corrections for non-ideality to be made consistently for all the different gases.


## 22.7: The Gibbs-Helmholtz Equation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.07%3A_The_Gibbs-Helmholtz_Equation

### Ideal gas

For a mole of ideal gas we can use the gas law to integrate volume over pressure and we get

\[ΔG_{molar} = RT \ln \left(\dfrac{P_2}{P_1}\right) \nonumber \]

It is customary to identify one of the pressures (P1} with the standard state of 1 bar and use the plimsoll to indicate the fact that we are referring to a standard state by writing:

\[G_{molar}(P) = G^o_{molar} + RT \ln \left(\dfrac{P}{1}\right)=G^o_{molar} + RT \ln[P] \nonumber \]

The fact that we are making the function intensive (per mole) is usually indicated by putting a bar over the \(G\) symbol, although this is often omitted for Gomolar

### Solids

For solids the volume does not change very much with pressure (the isothermal compressibility \(κ\) is small), so can assume it more or less constant:

\[G(P_{final})=G(P_{initial})+ \int VdP \text{(from init to final)} ≈ G(P_{initial})+ V \int dP \text{(from init to final)}=G(P_{initial})+ VΔP \nonumber \]

## The Gibbs-Helmholtz Expression

\[ \frac { G } { T } = \frac { H } { T } - S  \nonumber \]

Take the derivative under constant pressure of each side to get

\[ \left( \frac { \partial G / T } { \partial T } \right) _ { P } = - \frac { H } { T ^ { 2 } } + \frac { 1 } { T } \left( \frac { \partial H } { \partial T } \right) _ { P } - \left( \frac { \partial S } { \partial T } \right) _ { P }  \nonumber \]

We make use of the relationship between \(C_p\) and \(H\) and \(C_p\) and \(S\)

\[\begin{align} \left( \frac { \partial G / T } { \partial T } \right) _ { P } &= - \frac { H } { T ^ { 2 } } + \cancel{ \frac { C _ { P } } { T }} - \cancel{\frac { C _ { P } } { T }} \\ &= - \frac { H } { T ^ { 2 } } \end{align} \nonumber \]

We said before that \(S\) is a first order derivative of \(G\). As you can see from this derivation the enthalpy \(H\) is also a first order derivative, albeit not of \(G\) itself, but of \(G/T\).

\[\left( \frac { \partial \Delta G / T } { \partial T } \right) _ { P } = - \frac { \triangle H } { T ^ { 2 } } \nonumber \]

The last step in the derivation simply takes the step before twice -say for the \(G\) and \(H\) at the begin and end of a process- and subtracts the two identical equations leading to a \(Δ\) symbol. In this differential form the Gibbs-Helmholtz equation can be applied to any process.

## Gibbs Energy as a Function of Temperature

If heat capacities are know from 0 K we could determine both enthalpy and entropy by integration:

\[S(T) = S(0) + \int_0^T \dfrac{C_p}{T} dT \nonumber \]

\[H(T) = H(0) + \int_0^T C_p\; dT \nonumber \]

As we have seen we must be careful at phase transitions such as melting or vaporization. At these points the curves are discontinuous and the derivative \(C_p\) is undefined.

\[H ( T ) = H ( 0 ) + \int_0^{T_{fus}} C_p(T)_{solid} dT + \Delta H_{fus} + \int_{T_{fus}}^{T_{boil}} C_p(T)_{liquid} dT + \Delta H_{vap} + etc. \label{Hcurve}        \]

\[\begin{align} S ( T ) &= S ( 0 ) + \int_0^{T_{fus}} \dfrac{C_p(T)_{solid}}{T} dT + \Delta S_{fus} + \int_{T_{fus}}^{T_{boil}} \dfrac{C_p(T)_{liquid}}{T} dT + \Delta S_{vap} + etc. \\[4pt] &= S(0) + \int_0^{T_{fus}} \dfrac{C_p(T)_{solid}}{T} dT + \dfrac{\Delta H_{fus}}{T_{fus}} + \int_{T_{fus}}^{T_{boil}} \dfrac{C_p(T)_{liquid}}{T} dT + \dfrac{\Delta H_{vap}}{T_{boil}} + etc.  \label{Scurve} \end{align}        \]

with \(H(T=0)= \text{undefined}\) and \(S(T=0)=0\) from the third law of thermodynamics.

We also discussed the fact that the third law allows us to define \(S(0)\) as zero in most cases. For the enthalpy we cannot do that so that our curve is with respect to an undefined zero point. We really should plot \(H(T) - H(0)\) and leave \(H(0)\) undefined.

Because the Gibbs free energy \(G= H-TS\) we can also construct a curve for \(G\) as a function of temperature, simply by combining the \(H\) and the \(S\) curves (Equations \ref{Hcurve} and \ref{Scurve}):

\[ G(T) = H(T) - TS(T) \nonumber \]

Interestingly, if we do so, the discontinuties at the phase transition points will drop out for \(G\) because at these points \(Δ_{trs}H = T_{trs}Δ_{trs}S\). Therefore, \(G\) is always continuous.

The \(H(0)\) problem does not disappear so that once again our curve is subject to an arbitrary offset in the y-direction. The best thing we can do is plot the quantity \(G(T) - H(0)\) and leave the offset \(H(0)\) undefined.

We have seen above that the derivative of \(G\) with temperature is \(-S\). As entropy is always positive, this means that the G-curve is always descending with temperature. It also means that although the curve is continuous even at the phase transitions, the slope of the G curve is not, because the derivative \(-S\) makes a jump there. Fig. 22.7 in the book shows an example of such a curve for benzene. Note the kinks in the curve at the mp and the boiling point.


## 22.8: Fugacity Measures Nonideality of a Gas
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/22%3A_Helmholtz_and_Gibbs_Energies/22.08%3A_Fugacity_Measures_Nonideality_of_a_Gas

We have seen that, for a closed system, the Gibbs energy is related to pressure and temperature as follows:

\[dG =VdP - SdT \nonumber \]

For a constant temperature process:

\[dG = VdP \label {16.16} \]

Equation \(\ref{16.16}\) can be evaluated for an ideal gas:

\[ d\bar{G} =\dfrac{RT}{P} dP \nonumber \]

At constant temperature, \(T\):

\[d\bar{G} = RT\;d\ln P \nonumber \]

This expression by itself is strictly applicable to ideal gases. However, Lewis, in 1905, suggested extending the applicability of this expression to all substances by defining a new thermodynamic property called fugacity, \(f\), such that:

\[d\bar{G} = RT\;d\ln f \nonumber\]

This definition implies that for ideal gases, \(f\) must be equal to \(P\). For non ideal gases, \(f\) is not equal to \(P\). The ratio between fugacity and pressure is:

\[ \phi = \frac{f}{P} \nonumber \]

where \(\phi\) is the fugacity coefficient. The fugacity coefficient takes a value of unity when the substance behaves like an ideal gas. Therefore, the fugacity coefficient is also regarded as a measure of non-ideality; the closer the value of the fugacity coefficient is to unity, the closer we are to the ideal state. In the zero-pressure limit, fugacity approaches ideal gas behavior:

\[ \lim_{P\rightarrow0}{d\bar{G} = RT\;d\ln P} \nonumber \]

For mixtures, this expression is written as:

\[d\bar{G}_i = RT\;d\ln f_i  \nonumber \]

where \(\bar{G}_i\) and \(f_i\) are the partial molar Gibbs energy and fugacity of the i-th component, respectively. Fugacity can be readily related to chemical potential because of the one-to-one relationship of Gibbs energy to chemical potential, which we have discussed previously. Therefore, the definition of fugacity in terms of chemical potential becomes:

\[d\bar{\mu}_i = RT\;d\ln f_i \nonumber \]

Even though the concept of thermodynamic equilibrium is given in terms of chemical potentials, the above definitions allow us to restate the same principle in terms of fugacity. To do this, previous expressions can be integrated to obtain:

\[ \bar{\mu} = \bar{\mu}^\circ + RT\ln\frac{f}{P^\circ} \nonumber \]

At equilibrium:

\[ 0 = \bar{\mu}^\circ + RT\ln\frac{f}{P^\circ} \nonumber \]

\[ \bar{\mu}^\circ = - RT\ln\frac{f}{P^\circ} \nonumber \]
