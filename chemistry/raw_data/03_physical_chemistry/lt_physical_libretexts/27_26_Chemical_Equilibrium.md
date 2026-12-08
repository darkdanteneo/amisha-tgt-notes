# 26: Chemical Equilibrium
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium


## 26.1: Equilibrium Results when Gibbs Energy is Minimized
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.01%3A_Equilibrium_Results_when_Gibbs_Energy_is_Minimized

Many important chemical reactions -if not most- are performed in solution rather than between solids or gases. Solid state reactions are often very slow and not all chemical species can be put in the vapor phase because they decompose before evaporating.

Often we are not concerned with the temporal aspects of a reaction. That can be technologically very important but it is the domain of kinetics - a different branch of Physical Chemistry - rather than classical thermodynamics.. The latter is more concerned with the endpoint. This is the thermodynamically speaking the (stable) equilibrium, but chemically it can either represent a completed reaction or a chemical equilibrium.

Unfortunately, of the three main aggregation states: gas – liquid – solid, the structure of liquids is least understood and one of the most complex liquids is also one of the most extensively used ones: water. It is vital to many branches of chemistry varying from geochemistry to environmental chemistry to biochemistry. We shall make just a small inroad into its complexity.

## Extent of reaction

To describe the progress of a reaction we define the extent of reaction. It is usually denoted by the Greek letter \(ξ\).

Consider a generic reaction:

\[v_AA + v_BB \rightleftharpoons v_YY + v_ZZ \nonumber \]

Using stoichiometry we can define the extent by considering how the number of moles (or molar amounts) of each species changes during the reaction:

reactants

    
- \(n_A= n_{A,0} - v_A ξ\)
    
- \(n_B= n_{B,0} - v_B ξ\)

products

    
- \(n_Y= n_{Y,0} + v_Y ξ\)
    
- \(n_Z= n_{Z,0} + v_Z ξ\)

The dimension of ξ is [mol] because the stoichiometric coefficients vi are dimensionless integers. If the reaction goes to completion for one of the reactants -the limiting reactant- nA or B=nlimiting will go to zero. If we start with \(n_{limiting}= v_{limiting}\) moles, the value of ξ starts at 0 (no products) and goes to 1 at completion (limiting reactant depleted). When approaching an equilibrium \(ξ\) will not go beyond \(ξ_{eq}\).

## Measuring ξ

The extent of reaction is what is the central subject of reaction kinetics. Its value is typically measured as a function of time indirectly by measuring a quantity q that is linearly dependent on ξ(t):

\[q( ξ ) = aξ +b \nonumber \]

Consider the situation at the extremes \(ξ=0\) and \(ξ=1\):

\[q_0= a.0+b= b \nonumber \]

\[q_1= a.1+b= a+b \nonumber \]

\[q_1-q_0= a \nonumber \]

Thus, \(ξ\) can be found from

\[\dfrac{q(t)-q0}{q_1-q_0}=\dfrac{q(t)-b}{a} \nonumber \]

The nature of \(q\) can vary widely from UV/Vis absorption, conductivity, gravimetric to caloric data.

In practice, \(q_0\) at \(ξ=0\) is often hard to observe because it takes time to mix the reactants, particularly in solutions, and q1 at ξ=1 may never be reached if the reaction goes to equilibrium. Nevertheless the values of a and b can often be found from the available data by fitting techniques.

In (equilibrium, static) thermodynamics we are only concerned with the endpoint:

    
- \(ξ=1\): the reaction runs to completion
    
- \(ξ=ξ_{eq}\): the react ion goes to a state of chemical equilibrium

## Thermodynamic Potentials

As we have seen we can write any change in the Gibbs free energy due to changes in the molar amounts of the species involved in the reaction (at \(T\), \(P\) constant) as:

\[dG =\sum \dfrac{∂G}{∂n_i} dn_i = \sum μ_idn_i \nonumber \]

where \(μ\) is the thermodynamic potential, often called chemical potential when dealing with reactions. From the definition of ξ we can see by differentiation that

    
- \(d n_A=- v_Adξ\)
    
- \(d n_B=- v_Adξ\)
    
- \(d n_Y= v_Ydξ\)
    
- \(d n_Z= v_Zdξ\)

This allows us to unify the changes in the molar amount of all the species into one single variable \(dξ\). We get:

\[dG = \left[ \sum -v_{i,reactants} μ_{i,reactants} + \sum+v_{i,products} μ_{j,products} \right]dξ \nonumber \]

or

\[ \left (\dfrac{∂G}{∂ξ} \right)_{T,P} = -\sum v_{i,r}μ_{i,r}+ \sum v_{i,p}μ_{j,p} \nonumber \]

This quantity is also written as:

\[ \left( \dfrac{∂G}{∂ξ} \right)_{T,P} =Δ_rG \nonumber \]

This quantity gives the change in Gibbs free energy for the reaction (as written!!) for Δξ=1 mole. (Units are [J/mol] therefore). This is the change in Gibbs energy (the slope of \(G\) vs \(\xi\)) when the extent of reaction changes by one mole with a fixed composition. Equilibrium results when Gibbs energy is at a minimum with respect to the extent of reaction.

Figure 1. Gibbs energy plotted as a function of the extent of reaction. Equilibrium results when the Gibbs energy is minimized.

## Gas Reactions

Let us assume that our reaction is entirely between gas species and that the gas is sufficiently dilute that we can use the ideal gas law. Then we can write for each species:

\[μ_i= μ_i^o+RT \ln \dfrac{P_i}{P_i^o} \nonumber \]

We can then split up the ΔrG expression in two parts:

\[Δ_rG = Δ_rG^o + RT\ln Q \nonumber \]

The standard potentials:

\[Δ_rG^o = -\sum v_i,_r μ^o_{i,r} + \sum v_{i,p} μ^o_{j,p} \nonumber \]

and the logarithmic terms:

\[RT \ln Q= - v_A RT \ln \left( \dfrac{P_A}{P_A^o} \right)- v_B RT\ln \left( \dfrac{P_B}{P_B^o} \right) + v_YRT \ln \left( \dfrac{P_Y}{P_Y^o} \right) + v_ZRT \ln \left( \dfrac{P_Z}{P_Z^o} \right)  \nonumber \]

We can combine all the logarithmic terms into Q, called the reaction quotient. The stoichiometric coefficients become exponents and the reactants' factors will be 'upside down' compared to the products, because of the properties of logarithms:

\[a \ln x = \ln x^a \nonumber \]

\[- a \ln x = \ln \left( \dfrac{1}{x^a} \right) \nonumber \]

We have kept the standard pressures \(P_i^o\) in the expression, but often they are omitted. They are usually all 1 bar, but in principle we could choose 1 bar for A 1 Torr for B an 1 psi for the products. It creates a valid (though ridiculous) definition of what o stands for. (Of course the value of \(Δ_rG^o\) does depend on that choice!).

We could write

\[RT \ln Q = RT \ln \dfrac{Q_P}{Q^o} \nonumber \]

\(Q^o\) is typically unity in magnitude but it cancels the dimensions of \(Q_P\). That means that \(Q\) and \(Q_P\) are equal in magnitude and we can get \(Q\) from \(Q_P\) by simply dropping the dimensions. \(Q\) is dimensionless but \(Q_P\) usually is not. Often this fine distinction is simply not made and \(Q^o\) is omitted, we get:

\[Δ_rG = Δ_rG^o + RT\ln \dfrac{P_Y^{v_Y}P_Z^{v_Z} }{P_A^{v_A}P_B^{v_B}} \nonumber \]

Notice the difference between \(Δ_rG\) which denotes the conditions (e.g. pressures) of your reaction and \(Δ_rG^o\) denotes standard conditions.


## 26.2: An Equilibrium Constant is a Function of Temperature Only
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.02%3A_An_Equilibrium_Constant_is_a_Function_of_Temperature_Only

Consider a generic reaction:

\[v_AA + v_BB \rightleftharpoons v_YY + v_ZZ \nonumber \]

When the reaction reaches equilibrium, the Gibbs energy of reaction, \(Δ_rG\), goes to zero. In this case, the reaction quotient, \(Q\), is usually rewritten as the equilibrium constant, \(K\), and we get:

\[\Delta_rG = \Delta_rG^o + RT\ln K=0 \nonumber \]

\[\Delta_rG^o = - RT\ln K \nonumber \]

where

\[K=\dfrac{P_{eq,Y}^{vY}P_{eq,Z}^{vZ}}{P_{eq,A}^{vA}P_{eq,B}^{vB}} \nonumber \]

 

As you see \(Δ_rG^o\) is not zero, because the standard state does not represent an equilibrium state (typically).

We can calculate the temperature dependence of \(K\). Rather than look at:

\[\left(\frac{\partial K}{\partial T}\right)_P \nonumber \]

We will look at:

\[\left(\frac{\partial\ln{K}}{\partial T}\right)_P \nonumber \]

Starting with Gibbs energy:

\[\Delta_rG^{\circ}=-RT\ln{K} \nonumber \]

\[\therefore\ln{K}=-\frac{\Delta rG^{\circ}}{RT} \nonumber \]

\[\left(\frac{\partial\ln{K}}{\partial T}\right)_P=-\frac{1}{R}\left[\frac{\partial(\Delta_rG^{\circ}/T)}{\partial T}\right]_P \nonumber \]

We need to take the Gibbs-Helmholtz equation:

\[\Delta \bar{H}=-T^2\left[\frac{\partial (\Delta\bar{G}/T)}{\partial T}\right]_P \nonumber \]

We can also write it as:

\[\left[\frac{\partial\left(\Delta\bar{G}/T\right)}{\partial T}\right]_P=-\frac{\Delta \bar{H}}{T^2} \nonumber \]

Plugging the Gibbs-Helmholtz equation into our earlier equation, we obtain the Van't Hoff equation:

\[\left(\frac{\partial\ln{K}}{\partial T}\right)_P=\frac{\Delta_rH^{\circ}}{RT^2} \nonumber \]

The temperature dependence of the equilibrium constant depends on enthalpy of reaction. Rearranging:

\[d\left(\ln{K}\right)=\frac{\Delta_rH^{\circ}(T)}{RT^2}dT \nonumber \]

This is the Van't Hoff equation. We can use it to find \(K\) at other temperatures. Assuming enthalpy is independent of temperature, the integrated form becomes:

\[\ln{\frac{K(T_2)}{K(T_1)}}=-\frac{\Delta_rH^{\circ}}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right) \nonumber \]

## Le  Chatelier's Principle

In the ideal gas reaction case, \(K\) only depends on temperature, \(T\), (just like \(U\)) not on the total pressure, \(P\). This leads to the well-known principle of Le Chatelier. Consider a gas reaction like:

\[A \rightleftharpoons B + C \nonumber  \nonumber \]

e.g.

\[PCl_5 \rightleftharpoons PCl_3 + Cl_2 \nonumber \]

In pressures, the equilibrium constant becomes:

\[K = \dfrac{P_BP_C}{P_A} \nonumber \]

If initially nA =1 we have at an extent ξ:

    nA = 1- ξ
    nB= ξ
    nC= ξ

nTotal = 1+ ξ

The partial pressures are given by Dalton's law:

    PA= [1- ξ /1+ ξ] P
    PB [ξ / 1+ ξ ] P
    PC [ξ /1+ ξ ] P

The equilibrium constant becomes:

\[K = P\dfrac{ξ_{eq}^2}{1-ξ_{eq}^2} \nonumber \]

Even though the total pressure, \(P\), does occur in this equation, \(K\) is not dependent on \(P\). If the total pressure is changed (e.g. by compression of the gas) the value of ξeq will change (the equilibrium shifts) in response. It will go to the side with the fewer molecules. This fact is known as le Chatelier's principle

If the system is not ideal we will also get a Chatelier shift, but the value of \(K\) may change a little because the value of the activity coefficients (or fugacity) is a little dependent on the pressure too. In solution the same thing holds. In ideal solutions \(K\) is only \(T\) dependent, but as we saw these systems are rare. Particularly in ionic solutions equilibrium constants will be effected by other things than just temperature, e.g. changes in the ionic strength and we need to find the activity coefficients to make any predictions.

 

Consider the reaction of ammonia decomposition:

\[\sf 2NH_3\it\left(g\right)\sf\leftrightharpoons N_2\it\left(g\right)\sf+3H_2\it\left(g\right) \nonumber \]

\[\Delta_fH^{\circ}(\text{NH}_3, g)=-45.90\;\sf kJ/mol \nonumber \]

The reaction is initially at equilibrium. For each of the stresses, use your General Chemistry knowledge to decide if equilibrium will be unaffected, or if it will shift towards reactants or products.

    
        

             | Process
             | Shifts towards
        
        

             | Isothermal removal of \(\sf H_2\) gas
             |  
        
        

             | Isothermal addition of \(\sf N_2\) gas
             |  
        
        

             | Isothermal decrease of container volume
             |  
        
        

             | Isothermal and isochoric addition of argon gas
             |  
        
        

             | Isobaric increase of temperature
             |  
        
    

Write the equilibrium constant expression for the above chemical reaction in terms of gas-phase mole fractions.

## Concentration

The gas law contains a hidden definition of concentration:

\[PV= nRT \nonumber \]

\[P= \left(\dfrac{n}{V} \right) RT \nonumber \]

\[P= c RT \nonumber \]

\[c= \dfrac{P}{RT} \label{Conc}       \]

Here c stands for the molar amount per unit volume or molarity. For gaseous mixtures we do not use this fact much, but it provides the link to the more important liquid solution as a reaction medium. We can rewrite the equilibrium constant as

\[K= \dfrac{c_{eq,Y}^{v_Y} c_{eq,Z}^{v_Z} }{c_{eq,A}^{v_A} c_{eq,B}^{v_B}} \label{K}       \]

However, c (Equation \(\ref{Conc}\)) is substituted into \(K\) (Equation \(\ref{K}\)), then not all the factors of \(RT\) cancel. The missing term g. ln[RT] depends on the stoichiometric coefficients:

\[g=v_Y+v_Z-v_A-v_B \nonumber \]

The term is generally incorporated in ΔrGo so that the latter now refers to a new standard state of 1 mole per liter of each species rather than 1 bar of each (or so).


## 26.3: Standard Gibbs Energies of Formation Can Be Used to Calculate Equilibrium Constants
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.03%3A_Standard_Gibbs_Energies_of_Formation_Can_Be_Used_to_Calculate_Equilibrium_Constants

## \( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)
 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)
 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)
 \( \newcommand{\st}{^\circ}            % standard state symbol\)
 \( \newcommand{\id}{^{\text{id}}}      % ideal\)
 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)
 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)
 \( \newcommand{\K}{\units{K}}  % kelvins\)
 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)
 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)
 \( \newcommand{\Pa}{\units{Pa}}\)
 \( \newcommand{\mol}{\units{mol}}  % mole\)
 \( \newcommand{\V}{\units{V}}  % volts\)
 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)
 \( \newcommand{\per}{^{-1}}  % minus one power\)
 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)
 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)
 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)
 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)
 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)
 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)
 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)
 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)
 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)
 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)
 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)
 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)
 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)
 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)
 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)
 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)
 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)
 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)
 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)
 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)
 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)
 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)
 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)
 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)
 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)
 \( \newcommand{\sys}{\subs{sys}} % system property\)
 \( \newcommand{\sur}{\sups{sur}} % surroundings\)
 \( \renewcommand{\in}{\sups{int}} % internal\)
 \( \newcommand{\lab}{\subs{lab}} % lab frame\)
 \( \newcommand{\cm}{\subs{cm}} % center of mass\)
 \( \newcommand{\rev}{\subs{rev}} % reversible\)
 \( \newcommand{\irr}{\subs{irr}} % irreversible\)
 \( \newcommand{\fric}{\subs{fric}} % friction\)
 \( \newcommand{\diss}{\subs{diss}} % dissipation\)
 \( \newcommand{\el}{\subs{el}} % electrical\)
 \( \newcommand{\cell}{\subs{cell}} % cell\)
 \( \newcommand{\As}{A\subs{s}} % surface area\)
 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)
 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)
 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)
 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)
 \( \newcommand{\dil}{\tx{(dil)}}\)
 \( \newcommand{\sln}{\tx{(sln)}}\)
 \( \newcommand{\mix}{\tx{(mix)}}\)
 \( \newcommand{\rxn}{\tx{(rxn)}}\)
 \( \newcommand{\expt}{\tx{(expt)}}\)
 \( \newcommand{\solid}{\tx{(s)}}\)
 \( \newcommand{\liquid}{\tx{(l)}}\)
 \( \newcommand{\gas}{\tx{(g)}}\)
 \( \newcommand{\pha}{\alpha}        % phase alpha\)
 \( \newcommand{\phb}{\beta}         % phase beta\)
 \( \newcommand{\phg}{\gamma}        % phase gamma\)
 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)
 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)
 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)
 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)
 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)
 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)
 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)
 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)
 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)
 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)
 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)
 \( \newcommand{\dq}{\dBar q} % heat differential\)
 \( \newcommand{\dw}{\dBar w} % work differential\)
 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)
 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)
 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)
 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)
 \( \newcommand{\Del}{\Delta}\)
 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)
 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)
 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)
 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)
 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)
 \( \newcommand{\dotprod}{\small\bullet}\)
 \( \newcommand{\fug}{f} % fugacity\)
 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)
 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)
 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)
 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)
 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)
 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)
\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)
 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)
 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)
 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)
 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)
 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)
\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)
\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

The relation \(K=e^{-\frac{\Delta_rG^\circ}{RT}}\) gives us a way to evaluate the thermodynamic equilibrium constant \(K\) of a reaction at a given temperature from the value of the standard molar reaction Gibbs energy \(\Delsub{r}G\st\) at that temperature. If we know the value of \(\Delsub{r}G\st\), we can calculate the value of \(K\).

One method is to calculate \(\Delsub{r}G\st\) from values of the standard molar Gibbs energy of formation \(\Delsub{f}G\st\) of each reactant and product. These values are the standard molar reaction Gibbs energies for the formation reactions of the substances. To relate \(\Delsub{f}G\st\) to measurable quantities, we make the substitution \(\mu_i = H_i - TS_i\) (Eq. 9.2.46) in \(\Delsub{r}G = \sum_i\!\nu_i\mu_i\) to give \(\Delsub{r}G = \sum_i\!\nu_i H_i - T \sum_i\!\nu_i S_i\), or \begin{equation} \Delsub{r}G = \Delsub{r}H - T\Delsub{r}S \tag{11.8.20} \end{equation} When we apply this equation to a reaction with each reactant and product in its standard state, it becomes \begin{equation} \Delsub{r}G\st = \Delsub{r}H\st - T\Delsub{r}S\st \tag{11.8.21} \end{equation} where the standard molar reaction entropy is given by \begin{equation} \Delsub{r}S\st = \sum_i\nu_i S_i\st \tag{11.8.22} \end{equation}

If the reaction is the formation reaction of a substance, we have \begin{equation} \Delsub{f}G\st = \Delsub{f}H\st - T\sum_i\nu_i S_i\st \tag{11.8.23} \end{equation} where the sum over \(i\) is for the reactants and product of the formation reaction. We can evaluate the standard molar Gibbs energy of formation of a substance, then, from its standard molar enthalpy of formation and the standard molar entropies of the reactants and product.

Extensive tables are available of values of \(\Delsub{f}G\st\) for substances and ions. An abbreviated version at the single temperature \(298.15\K\) is given in Appendix H. For a reaction of interest, the tabulated values enable us to evaluate \(\Delsub{r}G\st\), and then \(K\), from the expression (analogous to Hess’s law) \begin{equation} \Delsub{r}G\st = \sum_i\nu_i\Delsub{f}G\st(i) \tag{11.8.24} \end{equation} The sum over \(i\) is for the reactants and products of the reaction of interest.

Recall that the standard molar enthalpies of formation needed in Eq. 11.8.23 can be evaluated by calorimetric methods (Sec. 11.3.2). The absolute molar entropy values \(S_i\st\) come from heat capacity data or statistical mechanical theory by methods discussed in Sec. 6.2. Thus, it is entirely feasible to use nothing but calorimetry to evaluate an equilibrium constant, a goal sought by thermodynamicists during the first half of the 20th century. (Another method, for a reaction that can be carried out reversibly in a galvanic cell, is described in Sec. 14.3.3.)

For ions in aqueous solution, the values of \(S\m\st\) and \(\Delsub{f}G\st\) found in Appendix H are based on the reference values \(S\m\st=0\) and \(\Delsub{f}G\st = 0\) for H\(^+\)(aq) at all temperatures, similar to the convention for \(\Delsub{f}H\st\) values discussed in Sec. 11.3.2. For a reaction with aqueous ions as reactants or products, these values correctly give \(\Delsub{r}S\st\) using Eq. 11.8.22, or \(\Delsub{r}G\st\) using Eq. 11.8.24.

Note that the values of \(S\m\st\) in Appendix H for some ions, unlike the values for substances, are negative; this simply means that the standard molar entropies of these ions are less than that of H\(^+\)(aq).

The relation of Eq. 11.8.23 does not apply to an ion, because we cannot write a formation reaction for a single ion. Instead, the relation between \(\Delsub{f}G\st\), \(\Delsub{f}H\st\) and \(S\m\st\) is more complicated.

Consider first a hypothetical reaction in which hydrogen ions and one or more elements form H\(_2\) and a cation M\(^{z_+}\) with charge number \(z_+\): \[ z_+\tx{H\(^+\)(aq)}+\tx{elements} \arrow (z_+/2)\tx{H\(_2\)(g)}+\tx{M\(^{z_+}\)(aq)} \nonumber \] For this reaction, using the convention that \(\Delsub{f}H\st\), \(S\m\st\), and \(\Delsub{f}G\st\) are zero for the aqueous H\(^+\) ion and the fact that \(\Delsub{f}H\st\) and \(\Delsub{f}G\st\) are zero for the elements, we can write the following expressions for standard molar reaction quantities: \begin{equation} \Delsub{r}H\st = \Delsub{f}H\st(\tx{M\(^{z_+}\)}) \tag{11.8.25} \end{equation} \begin{equation} \Delsub{r}S\st = (z_+/2)S\m\st(\tx{H\(_2\)}) +S\m\st(\tx{M\(^{z_+}\)})- \! \sum_{\tx{elements}}\!\!\!S_i\st \tag{11.8.26} \end{equation} \begin{equation} \Delsub{r}G\st = \Delsub{f}G\st(\tx{M\(^{z_+}\)}) \tag{11.8.27} \end{equation} Then, from \(\Delsub{r}G\st=\Delsub{r}H\st-T\Delsub{r}S\st\), we find \begin{equation} \Delsub{f}G\st(\tx{M\(^{z_+}\)}) = \Delsub{f}H\st(\tx{M\(^{z_+}\)}) \quad -T\left[ S\m\st(\tx{M\(^{z_+}\)}) -\sum_{\tx{elements}}\!\!\!S_i\st + (z_+/2)S\m\st(\tx{H\(_2\)}) \right] \tag{11.8.28} \end{equation} For example, the standard molar Gibbs energy of the aqueous mercury(I) ion is found from \begin{equation} \textstyle \Delsub{f}G\st(\tx{Hg\(_2\)\(^{2+}\)}) = \Delsub{f}H\st(\tx{Hg\(_2\)\(^{2+}\)}) - TS\m\st(\tx{Hg\(_2\)\(^{2+}\)}) + 2TS\m\st(\tx{Hg}) - \frac{2}{2}TS\m\st(\tx{H\(_2\)}) \tag{11.8.29} \end{equation}

For an anion X\(^{z_-}\) with negative charge number \(z_-\), using the hypothetical reaction \[ |z_-/2| \tx{H\(_2\)(g)}+\tx{elements} \arrow |z_-| \tx{H\(^+\)(aq)}+\tx{X\(^{z_-}\)(aq)} \nonumber \] we find by the same method \begin{equation} \Delsub{f}G\st(\tx{X\(^{z_-}\)}) = \Delsub{f}H\st(\tx{X\(^{z_-}\)}) -T\left[ S\m\st(\tx{X\(^{z_-}\)})- \! \sum_{\tx{elements}}\!\!\!S_i\st -|z_-/2| S\m\st(\tx{H\(_2\)}) \right] \tag{11.8.30} \end{equation} For example, the calculation for the nitrate ion is \begin{equation} \textstyle \Delsub{f}G\st(\tx{NO\(_3\)\(^-\)}) = \Delsub{f}H\st(\tx{NO\(_3\)\(^-\)}) - TS\m\st(\tx{NO\(_3\)\(^-\)}) + \frac{1}{2}TS\m\st(\tx{N\(_2\)}) + \frac{3}{2}TS\m\st(\tx{O\(_2\)}) + \frac{1}{2}TS\m\st(\tx{H\(_2\)}) \tag{11.8.31} \end{equation}


## 26.4: Gibbs Energy of a Reaction vs. Extent of Reaction is a Minimum at Equilibrium
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.04%3A_Gibbs_Energy_of_a_Reaction_vs._Extent_of_Reaction_is_a_Minimum_at_Equilibrium

As discussed in Section 26.4, we defined the extent of the reaction (\(\xi\)) as a quantitative measure of how far along the reaction has evolved. For simple reactions like \(\ce{A <=> B}\), the extent of reaction is easy to define and is simply the number of moles of \(\ce{A}\) that has been converted to \(\ce{B}\). Since \(d\xi\) has the same value as \(dn\), we can write that

\[\begin{align*} dG &= \mu_A dn_A + \mu_B dn_B \\[4pt] &= -\mu_A d\xi + \mu_B d\xi. \end{align*} \]

The minus sign comes from the fact that when the reaction goes in the left to right direction, the amount of \(\ce{A}\) is decreasing, while the amount of \(\ce{B}\) is increasing. Looking at these equations, it is reasonable to suggest that:

\[\left(\frac{\partial G}{\partial \xi}\right)_{P T}=\mu_{B}-\mu_{A} \nonumber \]

This is the slope of the free energy with respect to the extent of the reaction. This relationship will have a region where the sign is negative, one point where the value is zero and a region where the value is positive (Figure \(\PageIndex{1}\)). If we look at a plot of \(G\) as a function of \(\xi\), we can see that the point where is the minimum of the curve:

\[\left(\frac{\partial G}{\partial \xi}\right)_{PT}=0 \nonumber \]

This is the point where \(\mu_A\) and \(\mu_B\) are the same. On one side of the minimum, the slope is negative and on the other side, the slope is positive. In both cases, the reaction is spontaneous (i.e, \(dG < 0\)) as long as the reaction is evolving towards the minimum, which will be called the equilibrium position. Hence, all reactions spontaneously move towards equilibrium; the immediate question is what value of \(\xi\) corresponds to the equilibrium position of a reaction?

Figure \(\PageIndex{1}\): Reactive Gibbs Energy and Equilibria. (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

##### Terminology

    
- A reaction for which \(Δ_rG < 0\) is called  exergonic .
    
- A reaction for which \(Δ_r G > 0\) is called  endergonic .
    
- \(Δ_r G < 0\), the forward reaction is spontaneous.
    
- \(Δ_r G > 0\), the reverse reaction is spontaneous.
    
- \(Δ_r G = 0\), the reaction is at equilibrium.

## Ideal Gas Equilibrium

To understand how we can find the minimum and what the Gibbs free energy of a reaction depends on, let's first start with a reaction that converts one ideal gas into another.

\[\ce{A<=>B} \nonumber \]

Let's assume the reaction enthalpy is zero and hence the only thing that determines what the ratio of product to reactant should be is the entropy term (the mixing term), which is the most favorable when the mixture is half and half.

\[\Delta G_{\text {mix }}=n R T\left(\chi_{A} \ln \chi_{A}+ \chi_{B} \ln \chi_{B}\right) \label{Smixing}        \]

Remember that the Gibbs free energy of mixing is not a molar quantity and depends on \(n\) (unlike the reaction Gibbs free energy). Also, the Gibbs free energy of mixing is defined relative to pure \(\ce{A}\) and \(\ce{B}\). The free energy of mixing in Equation \ref{Smixing} is at a minimum when the amounts of \(\ce{A}\) equal \(\ce{B}\).

Thus, if we have a reaction \(\ce{A<=>B}\) and there is no enthalpy term (and no change in the inherent entropy of A vs. B), we would expect the system to have the minimum Gibbs free energy when the mole fraction of \(\ce{A}\) and \(\ce{B}\) are each 0.5.

##### Think about it

If \(\ce{A}\) can form \(\ce{B}\) and \(\ce{B}\) can form \(\ce{A}\) and there is no other forces involved (no heat/enthalpy) that would favor one product over the other, probability would just state that eventually you will have statistically the same amount of both A and B present -- this is the lowest free energy state. (This, of course, will not be true if the enthalpy for the reaction is not zero or if \(\ce{A}\) and \(\ce{B}\) have different inherent entropies). Usually there are additional terms for the reaction.

Lets work through this for an ideal gas reaction:

\[\begin{align*}

\Delta_{r} G &=\mu_{B}-\mu_{A}

\\[4pt] &=\mu_{B}^{o}+R T \ln \dfrac{P_{B}}{P^{\theta}}-\mu_{A}^{o}-R T \ln \dfrac{P_{A}}{P^{\theta}} \\[4pt]

&=\mu_{B}^{o}-\mu_{A}^{o}+R T \ln \dfrac{P_{B}}{P_{A}}

\end{align*} \]

What we normally do at this point is to give the first two terms a special name. Since it is the difference between the chemical potentials at standard conditions, we refer to it as the Gibbs free energy of reaction at standard conditions or the standard Gibbs free energy of reaction.

\[\begin{align} \Delta_{r} G^{o} &= \mu_B^{o}-\mu_A^{o} \nonumber \\[4pt] \Delta_r G &= \Delta_{r} G^{o} + R T \ln \dfrac{P_{B}}{P_{A}} \label{eq30} \end{align}        \]

There are two parts to Equation \ref{eq30}. The first term (\(\Delta_{r} G^{o}\)) is the Gibbs free energy for converting one mole of \(\ce{A}\) to \(\ce{B}\) under standard conditions (1 bar of both \(\ce{A}\) and \(\ce{B}\)). The second term is the mixing term that is minimized when the amounts of A and B are equal to one another (Figure \(\PageIndex{2}\)). The first term you look up in a reference book and is specific for a specific reaction. The second term is calculated knowing the partial pressures of \(\ce{A}\) and \(\ce{B}\) in the gas.

Figure \(\PageIndex{2}\): Molecular interpretation of the minimum in the reaction Gibbs energy Gibbs energy of the system decreases as the reaction progress Gibbs energy of a system consisting of different portions of reactants and products. (CC BY-NC 4.0; Ümit Kaya via LibreTexts)

Now the minimum absolute Gibbs free energy will occur at the bottom of the curve where the slope is zero. Thus, the lowest free energy will occur when the reaction free energy (i.e., the slope of that curve in Figure \(\PageIndex{1}\)) is equal to zero. The chemical potentials of \(\ce{A}\) and \(\ce{B}\) are equal.

\[\mu_A = \mu_B \nonumber \]

At this point, the reaction will neither go forwards or backwards and we call this equilibrium. Hence, at equilibrium:

\[ \begin{align*} \Delta_{r} G &=\Delta_{r} G^{o}+R T \ln \dfrac{P_{B}}{P_{A}} \\[4pt] &=0 \end{align*} \]

and the specific ratio of \(P_A\) and \(P_B\) necessary to ensure \(\Delta_{r} G=0\) is characteristic of the reaction and is called the equilibrium constant for that reaction.

\[K_{e q}=\dfrac{P_{B}}{P_{A}} \nonumber \]

We can now relate thermodynamic quantities to concentrations of molecules at equilibrium. We can also see that at equilibrium:

\[\begin{aligned}

&0=\Delta_{r}G^{o}+R T \ln K_{e q} \\[4pt]

&\Delta_{r} G^{o}=-R T \ln K_{e q} \\[4pt]

&K_{eq}=e^{-\dfrac{\Delta_{r} G^{o}}{R T}}

\end{aligned} \nonumber \]


## 26.5: Reaction Quotient and Equilibrium Constant Ratio Determines Reaction Direction
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.05%3A_Reaction_Quotient_and_Equilibrium_Constant_Ratio_Determines_Reaction_Direction

The Gibbs free energy function was constructed to be able to predict which changes could occur spontaneously. If we start with a set of initial concentrations we can write them in a reaction quotient

\[Δ_rG = Δ_rG^o + RT \ln Q \nonumber \]

if we subtract the equilibrium version of this expression:

\[0= Δ_rG^o + RT\ln K \nonumber \]

we get

\[Δ_rG = RT \ln \left(\dfrac{Q}{K} \right) \nonumber \]

That gives us the sign of \(Δ_rG\). If this is negative the reaction will spontaneously proceed from left to right as written, if positive it will run in reverse. In both case the value of \(Q\) will change until \(Q=K\) and equilibrium has been reached.

The main difference between \(K\) and \(Q\) is that \(K\) describes a reaction that is at equilibrium, whereas \(Q\) describes a reaction that is not at equilibrium. To determine \(Q\), the concentrations of the reactants and products must be known. For a given general chemical equation:

\[aA + bB \rightleftharpoons cC + dD \label{1}       \]

the \(Q\) equation is written by multiplying the activities for the species of the products and dividing by the activities of the reactants. If any component in the reaction has a coefficient, indicated above with lower case letters, the concentration is raised to the power of the coefficient. \(Q\) for the above equation is therefore:

\[Q = \dfrac{[C]^c[D]^d}{[A]^a[B]^b} \label{2}       \]

##### Note

A comparison of \(Q\) with \(K\) indicates which way the reaction shifts and which side of the reaction is favored:

    
- If \(Q>K\), then the reaction favors the reactants. This means that in the \(Q\) equation, the ratio of the numerator (the concentration or pressure of the products) to the denominator (the concentration or pressure of the reactants) is larger than that for \(K\), indicating that more products are present than there would be at equilibrium. Because reactions always tend toward equilibrium (  Le   Ch â telier's   Principle  ), the reaction produces more reactants from the excess products, therefore causing the system to shift to the  LEFT.  This allows the system to reach equilibrium.
    
- If \(Q<K\), then the reaction favors the products. The ratio of products to reactants is less than that for the system at equilibrium—the concentration or the pressure of the reactants is greater than the concentration or pressure of the products. Because the reaction tends toward reach equilibrium, the system shifts to the  RIGHT  to make more products.
    
- If \(Q=K\), then the reaction is already at equilibrium. There is no tendency to form more reactants or more products at this point. No side is favored and no shift occurs.


## 26.6: The Sign of ΔG and not ΔG° Determines the Direction of Reaction Spontaneity
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.06%3A_The_Sign_of_G_and_not_G_Determines_the_Direction_of_Reaction_Spontaneity

It is important to distinguish between the Gibbs energy of reaction, \(\Delta_rG\) and the standard state Gibbs energy of reaction, \(\Delta_rG^\circ\). The \(^\circ\) refers to standard state conditions. That is, each reactant and product has a partial pressure of 1 bar if a gas, a concentration of 1 M if a solution, and they are all unmixed from each other. Such idealized conditions, while convenient for serving as a reference state, do not actually represent real reaction conditions. Consider the reaction of nitrogen with hydrogen to form ammonia:

\[\sf N_2\it\left(g\right)\sf+3 H_2\it\left(g\right)\sf\rightarrow 2 NH_3\it\left(g\right) \nonumber \]

\[\Delta_rG^\circ=-32.9 \;\frac{\text{kJ}}{\text{mol K}} \nonumber \]

If the reaction was run under standard state conditions (1 bar partial pressure of each gas), the reaction would shift towards the products since \(\Delta_rG^\circ<0\). That is, the partial pressures of N2 and O2 will decrease and the partial pressure of NH3 will increase until equilibrium is reached. The Gibbs energy of reaction is dependent on the composition:

\[\Delta_rG=\Delta_rG^\circ+RT\ln{Q}=\Delta_rG^\circ+RT\ln{\left(\frac{P_{\text{NH}_3}^2}{P_{\text{N}_2}P_{\text{H}_2}^3}\right)} \nonumber \]

At equilibrium, the minimum Gibbs energy of reaction will be reached:

\[\Delta_rG=0 \;\frac{\text{kJ}}{\text{mol K}} \nonumber \]

And the reaction quotient will equal the equilibrium constant:

\[Q=K \nonumber \]


## 26.7: The van 't Hoff Equation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.07%3A_The_van_'t_Hoff_Equation

We can use Gibbs-Helmholtz to get the temperature dependence of \(K\)

\[ \left( \dfrac{∂[ΔG^o/T]}{∂T} \right)_P = \dfrac{-ΔH^o}{T^2} \nonumber \]

At equilibrium, we can equate \(ΔG^o\) to \(-RT\ln K\) so we get:

\[ \left( \dfrac{∂[\ln K]}{∂T} \right)_P = \dfrac{ΔH^o}{RT^2}  \nonumber \]

We see that whether \(K\) increases or decreases with temperature is linked to whether the reaction enthalpy is positive or negative. If temperature is changed little enough that \(ΔH^o\) can be considered constant, we can translate a \(K\) value at one temperature into another by integrating the above expression, we get a similar derivation as with melting point depression:

\[\ln \dfrac{K(T_2)}{K(T_1)} = \dfrac{-ΔH^o}{R} \left( \dfrac{1}{T_2} - \dfrac{1}{T_1} \right) \nonumber \]

If more precision is required we could correct for the temperature changes of \(ΔH^o\) by using heat capacity data.

How \(K\) increases or decreases with temperature is linked to whether the reaction enthalpy is positive or negative.

The expression for \(K\) is a rather sensitive function of temperature given its exponential dependence on the difference of stoichiometric coefficients One way to see the sensitive temperature dependence of equilibrium constants is to recall that

\[K=e^{−\Delta_r{G^o}/RT}\label{18}        \]

However, since under constant pressure and temperature

\[\Delta{G^o}= \Delta{H^o}−T\Delta{S^o} \nonumber \]

Equation \(\ref{18}\) becomes

\[ K=e^{-\Delta{H^o}/RT} e^{\Delta {S^o}/R}\label{19}        \]

Taking the natural log of both sides, we obtain a linear relation between \(\ln K \)and the standard enthalpies and entropies:

\[\ln K = - \dfrac{\Delta {H^o}}{R} \dfrac{1}{T} + \dfrac{\Delta{S^o}}{R}\label{20}        \]

which is known as the van ’t Hoff equation. It shows that a plot of \(\ln K\) vs. \(1/T\) should be a line with slope \(-\Delta_r{H^o}/R\) and intercept \(\Delta_r{S^o}/R\).

Figure 26.7.1
: Endothermic Reaction (left) and Exothermic Reaction van 't Hoff Plots (right). Figures used with permission of Wikipedia

Hence, these quantities can be determined from the \(\ln K\) vs. \(1/T\) data without doing calorimetry. Of course, the main assumption here is that \(\Delta_r{H^o}\) and \(\Delta_r{S^o}\) are only very weakly dependent on \(T\), which is usually valid.


## 26.8: Equilibrium Constants in Terms of Partition Functions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.08%3A_Equilibrium_Constants_in_Terms_of_Partition_Functions

Consider the general gas phase chemical reaction represented by

\[ {\ce {\nu_{A}A + \nu_{B}B <=>\nu_{C}C + \nu_{D}D}} \label{eq1} \]

where A, B, C and D are the reactants and products of the reaction, and \(\nu _{A}\) is the stoichiometric coefficient of chemical A, \(\nu _{B}\) is the stoichiometric coefficient of chemical B, and so on. Each of the gases involved in the reaction will eventually reach an equilibrium concentration when the forward and reverse reaction rates become equal. The distribution of reactants to products at the equilibrium point is represented by the equilibrium constant (\(K_{c}\)):

\[ K_{c}=\dfrac {[C]^{\nu _{C}}[D]^{\nu _{D}}}{[A]^{\nu _{A}}[B]^{\nu _{B}}}\nonumber \]

If the system is not at equilibrium, a shift in the number of reactants and products will occur to lower the overall energy of the system. The difference in the energy of the system at this non-equilibrated point and the energy of the system at equilibrium for any particular species is termed chemical potential. When both temperature and volume are constant for both points aforementioned, the chemical potential \(\mu\) of species \(i\) is expressed by the equation

\[ \mu _{i}={\left({\dfrac {\partial A}{\partial N_{i}}}\right)}_{T,V,N_{j\neq 1}}\label{chempot} \]

where \(A\) is the Helmholtz energy, and \(N_{i}\) is the number of molecules of species i. The Helmholtz energy can be determined as a function of the total partition function, \(Q\):

\[ A=-k_{B}T\ln Q\nonumber \]

where \(k_{B}\) is the Boltzmann constant and \(T\) is the temperature of the system. The total partition function is given by

\[ Q={\dfrac {q_{i}(V,T)^{Ni}}{N_{i}!}}\nonumber \]

where \(q_{i}\) is the molecular partition function of chemical species \(i\). Substituting the molecular partition function into the equation for Helmholtz energy yields:

\[ A=-k_{B}T\ln \left({\dfrac {q_{i}(V,T)^{N_i}}{N_{i}!}}\right) \nonumber \]

and then further substituting this equation into the definition of chemical potential (Equation \ref{chempot}) yields:

\[ \mu _{i}={\left({\dfrac {\partial -k_{B}T\ln \left({\dfrac {q_{i}(V,T)^{Ni}}{N_{i}!}}\right)}{\partial N_{i}}}\right)}_{T,V,N_{j\neq 1}}\nonumber \]

rearranging this equation the following derivative can be set-up:

\[ \mu _{i}=-k_{B}T{\left[{\left({\dfrac {\partial {N_i}\ln \left({q_{i}(V,T)}\right)}{\partial N_{i}}}\right)}-{\left({\dfrac {\partial \ln \left({N_{i}!}\right)}{\partial N_{i}}}\right)}\right]}_{T,V,N_{j\neq 1}}\nonumber \]

From this point Sterling's approximation

\[ \ln {N!}=N\ln N-N\nonumber \]

can be substituted into the derivative to yield:

\[ \mu _{i}=-k_{B}T{\left[{\left({\dfrac {\partial {N_i}\ln \left({q_{i}(V,T)}\right)}{\partial N_{i}}}\right)}-{\left({\dfrac {\partial \left({N_{i}\ln N_{i}-N_{i}}\right)}{\partial N_{i}}}\right)}\right]}_{T,V,N_{j\neq 1}}\nonumber \]

From here the derivative can be rearranged and solved:

\[\begin{align} \mu_{i} &=-k_{B} T\left[\ln \left(q_{i}(V, T)\right) \dfrac{\partial N_{i}}{\partial N_{i}}+N_{i} \dfrac{\partial \ln \left(q_{i}(V, T)\right)}{\partial N_{i}}-\ln \left(N_{i}\right) \dfrac{\partial N_{i}}{\partial N_{i}}-N_{i} \dfrac{\partial \ln \left(N_{i}\right)}{\partial N_{i}}+\dfrac{\partial N_{i}}{\partial N_{i}}\right]_{T, V, N_{j \neq 1}} \nonumber \\[4pt] &=-k_{B}T{\left({\ln {\left({q_{i}(V,T)}\right)}}+{0}-{\ln \left({N_{i}}\right)}-{N_{i}{\dfrac {1}{N_{i}}}}+{1}\right)} \nonumber\\[4pt] &=-k_{B}T{\left({\ln {\left({q_{i}(V,T)}\right)}}-{\ln \left({N_{i}}\right)}\right)} \nonumber \\[4pt] &=-k_{B}T\ln \left({\dfrac {q_{i}(V,T)}{N_{i}}}\right) \label{chempot2}\end{align} \]

A variable, \(\lambda\), is then defined such that \(dN_{j}=\nu _{j}d\lambda\), where \(j\) = A, B, C or D and \(\nu _{j}\) is taken to be positive for products and negative for reactants. A change in \(\lambda\) therefore corresponds to a change in the concentrations of the reactants and products. Thus, at equilibrium,

\[ \left({\dfrac {\partial A}{\partial \lambda }}\right)_{T,V}=0\nonumber \]

Helmholtz Energy with respect to Equilibrium Shifts

From Classical thermodynamics, the total differential of \(A\) is:

\[ dA=-SdT-pdV+\sum _{j}\mu _{j}dN_{j}\nonumber \]

For a reaction at a fixed volume and temperature (such as in the canonical ensemble), \(dT\) and \(dV\) equal 0. Therefore,

\[\begin{align*} dA &=\sum _{j}\mu _{j}dN_{j} \\[4pt] &=\sum _{j}\mu _{j}\nu _{j}d\lambda \\[4pt] &=d\lambda \sum _{j}\mu _{j}\nu _{j}\end{align*} \nonumber \]

with

\[ \sum _{j}\mu _{j}\nu _{j}=0\nonumber \]

Substituting the expanded form of chemical potential (Equation \ref{chempot2}):

\[ \begin{align*} -k_{B}T\sum _{j}\ln \left({\dfrac {q_{i}}{N_{i}}}\right)\nu _{j} &=0 \\[4pt] \sum _{j}\ln \left({\dfrac {q_{i}}{N_{i}}}\right)\nu _{j} &=0 \\[4pt] \sum _{j}\nu _{j}[\ln(q_{j})-\ln(N_{j})]&=0\end{align*} \]

For the reaction in Equation \ref{eq1}:

\[ [\nu _{C}\ln(q_{C})-\nu _{C}\ln(N_{C})]+[\nu _{D}\ln(q_{D})-\nu _{D}\ln(N_{D})]-[\nu _{A}\ln(q_{A})-\nu _{A}\ln(N_{A})]-[\nu _{B}\ln(q_{B})-\nu _{B}\ln(N_{B})]=0\nonumber \]

This equation simplifies to

\[ {\dfrac {(q_{C})^{\nu _{C}}(q_{D})^{\nu _{D}}}{(q_{A})^{\nu _{A}}(q_{B})^{\nu _{B}}}}={\dfrac {(N_{C})^{\nu _{C}}(N_{D})^{\nu _{D}}}{(N_{A})^{\nu _{A}}(N_{B})^{\nu _{B}}}}\nonumber \]

By dividing all terms by volume, and noting the relationship \(\dfrac {N_{A}}{V}=\dfrac {\#molecules}{volume}=\rho _{A}=[A]\) where \(\rho\) is referred to a number density, the following equation is obtained:

\[ K_{c}={\dfrac {\rho _{C}^{\nu _{C}}\rho _{D}^{\nu _{D}}}{\rho _{A}^{\nu _{A}}\rho _{B}^{\nu _{B}}}}={\dfrac {(q_{C}/V)^{\nu _{C}}(q_{D}/V)^{\nu _{D}}}{(q_{A}/V)^{\nu _{A}}(q_{B}/V)^{\nu _{B}}}}\label{Kc} \]

Hence, knowledge of the molecular partition function for all species in the reaction will ensure the calculation of the equilibrium constant.

##### Example \(\PageIndex{1}\): Reacting Diatomic Molecules

Calculate the equilibrium constant (\(K_c\)) for the reaction of \( \ce {H2 (g)}\) and \( \ce {Cl2 (g)}\) at 650 K.

\[ \ce {H2 (g) + Cl2 (g) <=> 2HCl (g)}\nonumber \]

###### Solution

We will use Equation \ref{Kc} that uses Molecular Partition Functions to evaluate \(K_c\).

\[K_{c}(T)=\dfrac{\left(\dfrac{q_{\mathrm{HCl}}}{V}\right)^{2}}{\left(\dfrac{q_{\mathrm{H}_{2}}}{V}\right)\left(\dfrac{q_{\mathrm{Cl}_{2}}}{V}\right)} \label{eqA} \]

This equation is expanded into the rotational, vibrational, translational and electronic molecular partition functions of each species.

\[K_c(T) = \dfrac{\left(\dfrac{q_{\text {trans } \mathrm{HCl}} q_{rot\mathrm{HCl}} q_{vib \mathrm{HCl}} q_{elec \mathrm{HCl}}}{V}\right)^{2}}{\left(\dfrac{q_{\text {trans} \mathrm{H}_{2}} q_{\text {rot } \mathrm{H}_{2}} q_{vib \mathrm{H}_{2}} q_{elec \mathrm{H}_{2}}}{V}\right) \left(\dfrac{q_{\text {trans} \mathrm{Cl}_{2}} q_{\text {rot } \mathrm{Cl}_{2}} q_{vib \mathrm{Cl}_{2}} q_{elec \mathrm{Cl}_{2}}}{V}\right)} \nonumber \]

A simple problem solving strategy for finding equilibrium constants via statistical mechanics is to separate the equation into the molecular partition functions of each of the reactant and product species, solve for each one, and recombine them to arrive at a final answer (e.g., for \(\ce{HCl}\).

\[ \dfrac{q_{\mathrm{HCl}}}{V} =\underbrace{\left(\dfrac{2 \pi m k_{B} T}{h^{2}}\right)^{3 / 2}}_{\text{translation}} \times \underbrace{\dfrac{2 k_{B} T \mu r_{e}^{2}}{\sigma \hbar^{2}}}_{\text{rotation}} \times \underbrace{\dfrac{1}{1-\exp \left(\dfrac{-h \nu}{k_{B} T}\right)}}_{\text{vibration}} \times \underbrace{g_{1} \exp \left(\dfrac{D_{0}}{k_{B} T}\right)}_{\text{electronic}} \nonumber \]

To simplify the calculations of molecular partition functions, the characteristic temperature of rotation (\( \Theta _{r}\)) and vibration (\( \Theta _{\nu }\)) are used.

\[\frac{q_{\mathrm{HCl}}}{V} =\left(\frac{2 \pi m k_{B} T}{h^{2}}\right)^{3 / 2} \times \frac{T}{\sigma \Theta_{r}} \times \frac{1}{1-\exp \left(\frac{-\Theta_{\nu}}{T}\right)} \times g_{1} \exp \left(\dfrac{D_{0}}{R T} \right)\label{eqB} \]

These values are constants that incorporate the physical constants found in the rotational and vibrational partition functions of the molecules. Tabulated values of \( \Theta _{r}\) and \( \Theta _{\nu }\) for select molecules can be found here.

     | 
        

             | Species
             | \( \Theta_{\nu}\) (K)
             | \( \Theta_{r}\) (K)
             | \(D_{0}\) (kJ mol-1)
        
    
    
        

             | \(\ce {Cl2 (g)}\)
             | 6125
             | 0.351
             | 239.0
        
        

             | \(\ce {H2 (g)}\)
             | 808
             | 87.6
             | 431.9
        
        

             | \( \ce {HCl (g)}\)
             | 4303
             | 15.2
             | 427.7
        
    
    
    

We need to evaluate Equation \ref{eqB} for each species then then evaluate Equation \ref{eqA} directly.

For \(\ce{HCl}\):

\[\frac{q_{\mathrm{HCl}}}{V}=\left(\frac{2 \pi\left(2.1957 \times 10^{-24} \mathrm{~kg}\right)\left(1.38065 \times 10^{-23} \mathrm{J K}^{-1}\right)(650 K)}{\left(6.62607 \times 10^{-34} \mathrm{Js}\right)^{2}}\right)^{3 / 2} \times \frac{650 \mathrm{~K}}{(1)(15.2 \mathrm{~K})} \times \frac{1}{1-\exp \left(\dfrac{-4303 \mathrm{~K}}{650 \mathrm{~K}}\right)} \times(1) \exp \left(\dfrac{427,700 \mathrm{ J mol}^{-1}}{\left(8.3145\, \mathrm{J\,K\,mol}{}^{-1}\right)(650 \mathrm{~K})}\right)\nonumber \]

\[\frac{q_{\mathrm{HCl}}}{V}=\left(1.4975 \times 10^{35} \mathrm{~m}^{-3}\right)(42.76)(1.0013)\left(2.3419 \times 10^{34}\right)\nonumber \]

For \(\ce{H2}\):

\[\frac{q_{\mathrm{H}_{2}}}{V} =\left(\frac{2 \pi\left(1.2140 \times 10^{-25} \mathrm{~kg}\right)\left(1.38065 \times 10^{-23} \mathrm{JK}^{-1}\right)(650 \mathrm{~K})}{\left(6.62607 \times 10^{-34} \mathrm{Js}\right)^{2}}\right)^{3 / 2} \times \dfrac{650 \mathrm{~K}}{(2)(87.6 \mathrm{~K})} \times \frac{1}{1-\exp \left(\dfrac{-808 \mathrm{~K}}{650 \mathrm{~K}}\right)} \times(1) \exp \left(\dfrac{431,900 \mathrm{J mol}^{-1}}{\left(8.3145 \mathrm{~J ~K mol}^{-1}\right)(650 \mathrm{~K})}\right)\nonumber \]

\[\frac{q_{\mathrm{H}_{2}}}{V}=\left(1.9468 \times 10^{33} \mathrm{~m}^{-3}\right)(3.71)(1.41)\left(5.0942 \times 10^{34}\right) \nonumber \]

For \(\ce{Cl2}\):

\[ \dfrac{q_{\mathrm{Cl}_{2}}}{V} =\left(\frac{2 \pi\left(4.2700 \times 10^{-24} \mathrm{~kg}\right)\left(1.38065 \times 10^{-23} \mathrm{JK}^{-1}\right)(650 K)}{\left(6.62607 \times 10^{-34} \mathrm{Js}^{2}\right.}\right)^{3 / 2} \times \frac{650 \mathrm{~K}}{(2)(0.351 \mathrm{~K})} \times \frac{1}{1-\exp \left(\dfrac{-6125 \mathrm{~K}}{650 \mathrm{~K}}\right)} \times(1) \exp \left(\dfrac{239,000 \mathrm{Jmol}^{-1}}{\left(8.3145 \mathrm{~J~K~mol}^{-1}\right)(650 \mathrm{~K})}\right)\nonumber \]

\[ \frac{q_{\mathrm{Cl}_{2}}}{V}=\left(5.4839 \times 10^{35} \mathrm{~m}^{-3}\right)(925.9)(1.00)\left(1.606 \times 10^{19}\right) \nonumber \]

Combining the terms from each species, the following expression is obtained:

\[\begin{align*} K_{c} &=\frac{\left(1.9468 \times 10^{33} \mathrm{~m}^{-3}\right)^{2}}{\left(1.9468 \times 10^{33} \mathrm{~m}^{-3}\right)\left(5.4839 \times 10^{35} \mathrm{~m}^{-3}\right)} \times \frac{(42.76)^{2}}{(3.71)(925.9)} \times \frac{(1.0013)^{2}}{(1.41)(1.00)} \times \frac{\left(2.3419 \times 10^{34}\right)^{2}}{\left(1.606 \times 10^{19}\right)\left(5.0942 \times 10^{34}\right)} \\[4pt] &=(0.003550)(0.1333)(0.711)\left(6.7037 \times 10^{14}\right) \\[4pt] & =\left(2.26 \times 10^{11}\right) \end{align*} \]

At 650 K, the reaction between \(\ce {H2 (g)}\) and \(\ce{Cl2(g)}\) proceeds spontaneously towards the products. From a statistical mechanics point of view, the product \(\ce{HCl(g)}\) molecule has more states accessible to it than the reactant species. The spontaneity of this reaction is largely due to the electronic partition function: two very strong H—Cl bonds are formed at the expense of a very strong H—H bond and a relatively weak Cl—Cl bond.


## 26.9: Molecular Partition Functions and Related Thermodynamic Data Are Extensively Tabulated
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.09%3A_Molecular_Partition_Functions_and_Related_Thermodynamic_Data_Are_Extensively_Tabulated

Real molecules can be significantly more complicated than the simple models that we often use to approximate them. To obtain a high degree of accuracy, calculations include complex corrections that can significantly decrease the efficiency of the calculations. For this reason, numerical tables of partition functions and other thermodynamical data are extensively tabulated. By placing these data in tables, they become readily accessible. The tables include experimental data combined with theoretical calculations that represent a collection of thermodynamic properties of substances.

The tabulated thermochemical properties of a substance are often given in JANAF (joint, army, navy, air force) tables. NIST contains are a large database of JANAF tables for many substances. Consider the JANAF table for methane (CH4). The table contains the constant pressure heat capacity (\(C_P\)), standard state entropy (\(S^\circ\)), standard state Gibbs energy (\(G^\circ\)), standard state enthalpy (\(H^\circ\)), standard state enthalpy of formation (\(\Delta_fH^\circ\)), standard state Gibbs energy of formation (\(\Delta_fH^\circ\)), equilibrium constant of formation expressed as a log value (\(\log(K_f)\)). \(G^\circ\) and \(H^\circ\) are expressed relative to the standard molar enthalpy at 298.15 K, \(H^\circ(298.15\;\text{K})\).


## 26.10: Real Gases Are Expressed in Terms of Partial Fugacities
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.10%3A_Real_Gases_Are_Expressed_in_Terms_of_Partial_Fugacities

The relationship for chemical potential

\[\mu = \mu^o + RT \ln \left( \dfrac{p}{p^o} \right) \nonumber \]

was derived assuming ideal gas behavior. But for real gases that deviate widely from ideal behavior, the expression has only limited applicability. In order to use the simple expression on real gases, a “fudge” factor is introduced called fugacity. Using fugacity instead of pressure, the chemical potential expression becomes

\[\mu = \mu^o + RT \ln \left( \dfrac{f}{f^o} \right) \nonumber \]

where \(f\) is the fugacity. Fugacity is related to pressure, but contains all of the deviations from ideality within it. To see how it is related to pressure, consider that a change in chemical potential for a single component system can be expressed as

\[d\mu - Vdp - SdT \nonumber \]

and so

\[ \left(\dfrac{\partial \mu}{\partial p} \right)_T = V \label{eq3}  \]

Differentiating the expression for chemical potential above with respect to pressure at constant volume results in

\[ \left(\dfrac{\partial \mu}{\partial p} \right)_T = \left \{  \dfrac{\partial}{\partial p} \left[ \mu^o + RT  \ln \left( \dfrac{f}{f^o} \right) \right] \right \} \nonumber \]

which simplifies to

\[ \left(\dfrac{\partial \mu}{\partial p} \right)_T =  RT  \left[ \dfrac{\partial \ln (f)}{\partial p} \right]_T = V \nonumber \]

Multiplying both sides by \(p/RT\) gives

\[\left[ \dfrac{\partial \ln (f)}{\partial p} \right]_T = \dfrac{pV}{RT} =Z \nonumber \]

where \(Z\) is the compression factor as discussed previously. Now, we can use the expression above to obtain the fugacity coefficient \(\gamma\), as defined by

\[ f= \gamma p \nonumber \]

Taking the natural logarithm of both sides yields

\[ \ln f= \ln \gamma + \ln p \nonumber \]

or

\[ \ln \gamma = \ln f - \ln p \nonumber \]

Using some calculus and substitutions from above,

\[ \int \left(\dfrac{\partial \ln \gamma}{\partial p} \right)_T  dp = \int \left(\dfrac{\partial \ln f}{\partial p} - \dfrac{\partial \ln p }{\partial p} \right)_T  dp \nonumber \]

\[= \int \left(\dfrac{Z}{\partial p} - \dfrac{1}{\partial p} \right)_T dp \nonumber \]

Finally, integrating from \(0\) to \(p\) yields

\[\ln \gamma = \int_0^{p} \left( \dfrac{ Z-1}{p}\right)_T dp \nonumber \]

If the gas behaves ideally, \(\gamma = 1\). In general, this will be the limiting value as \(p \rightarrow 0\) since all gases behave ideal as the pressure approaches 0. The advantage to using the fugacity in this manner is that it allows one to use the expression

\[ \mu = \mu^o + RT \ln \left( \dfrac{f}{f^o}\right)  \nonumber \]

to calculate the chemical potential, insuring that Equation \ref{eq3} holds even for gases that deviate from ideal behavior!


## 26.11: Thermodynamic Equilibrium Constants Are Expressed in Terms of Activities
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.11%3A_Thermodynamic_Equilibrium_Constants_Are_Expressed_in_Terms_of_Activities

The above is a general principle that can be extended to other
concentration units and to liquid solutions, ideal or not. In
non-ideal systems we could replace

μi= μio+RTln
Pi/Pio

by:

μi= μio+RTln
ai

and follow the same procedure as above. In stead of an
expression for K involving pressures or concentrations it now read
in activities:

K=[aeq,YvYaeq,ZvZ
/aeq,AvAaeq,BvB]

For each species we could write the activity as:

ai =
γici/cio

Here cio is unity in whatever
concentration measure we wish to choose. Again its function is to
cancel the dimension of ci.

With this split in three factors we can write K as three factors
as well:

K =KγKc/Ko

Kγ=[γ eq,YvYγ
eq,ZvZ
/γeq,AvAγeq,BvB]

Kc=[ceq,YvYceq,ZvZ
/ceq,AvAceq,BvB]

Kco=[covYcovZ
/covAcovB]

The last factor is unity, it cancels the dimensions of
Kc and is often omitted. The factor Kγ
is unity if the solution is ideal. Obviously, for ionic
solutions that is seldom the case.

## activities of pure condensed
phases

Sometimes one of the reactants or products is a pure solid
(precipitate) or liquid (more solvent e.g.). What activity should
we assign in such a case?

We start by choosing a suitable standard state, say the pure
compound at 1 bar and temperature of interest, we then have:

μ = μo

but also:

μ = μo +RTlna

So a=1 at standard conditions

Any change can be written as

dμ = RTdlna

We can study the pressure dependence by considering:

∂ μ /∂P |T = Vpartial molar (
Vbar)

For a solid or liquid Vbar is a relatively small and
constant value. Thus we can write:

dμ = VbardP
RTdlna = VbardP
dlna = VbardP/RT

Upon integration to a different pressure P' we find

lna' = (P'-1) Vbar/RT

 | S&McQ

1083

Example 26-12 shows that for graphite the activity is only 1.01
at 100 bars, so the activity is not very pressure dependent.
Mostly if pure condensed compounds are involved in reactions the
activity can taken as unity.

This is also in line with what we said previously about the
solvent following Raoult's law. In the limit of the solvent going
to pure solvent we have that its P goes to P*. As the activity is
defined as P/P* this converges to unity. If a reaction produces
more solvent molecules we can usually consider their activity equal
to one in very good approximation for dilute solutions, even if
they are already non-ideal.

The fact that a=1 for pure condensed phases has an important
consequence for reactions (in general: processes) that only involve
such phases. If all activities are unity, Q=1 and lnQ=0 which means
that ΔrG = ΔrGo + 0. Thus
ΔrG can only be zero -i.e. an equilibrium achieved-
if ΔrGo happens to be
zero, which is generally not the case. In fact there can only be an
equilbrium at one specific temperature:

ΔrGo = 0

ΔrHo-TΔrSo
Tequilibrium=
ΔrHo/ΔrSo

If the process is the transformation from a solid to a liquid
this is the well-known melting point. At temperature other
than 0oC only one phase can exist: either ice or water.
If the other is present, that is an unstable condition and it will
transform entirely to the stable form. In other words the
process will go to completion, not equilbirium. Only
at 0oC can the two coexist in equilibrium. This
holds for all melting points but it also holds for e.g. a
solid-solid chemical reactions only producing, say, another
solid.

Another way of expressing the above is to say that in order to
have equilibrium at a series of temperatures, one needs at
least one species involved for which activity depends on
composition, e.g. a dilute solute or a gas.


## 26.12: Activities are Important for Ionic Species
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.12%3A_Activities_are_Important_for_Ionic_Species

### Weak electrolytes

We have seen that strong electrolytes are non-ideal even at tiny concentrations and that even the Debye-Hückel theory only allowed us to work at very small concentrations of strong electrolytes. The same problems are encountered with weak electrolytes but they are compounded by the equilibrium that is inherent to their solutions. Take acetic acid as in household vinegar:

\[HAc + H_2O \rightleftharpoons Ac^- + H_3O^+ \nonumber \]

We can write the equilibrium constant as:

\[K = \dfrac{a_{Ac^-} a_{H_3O^+}}{a_{HAc}a_{H_2O}}  \nonumber \]

As

\[a_{H2O}=1 \nonumber \]

\[K = \dfrac{a_{Ac-} a_{H_3O^+}}{a_{HAc}} \nonumber \]

At an initial concentration of say 0.1 mol/l the activity coefficient for HAc (being a neutral species) is essentially one, but for the other species we should write:

\[(a_{Ac^-} a_{H_3O^+})= [Ac^-][H_3O^+]γ_±^2 \nonumber \]

The value of \(γ_±^2\) is not unity and this will affect the equilibrium. In first approximation we will ignore that fact and write:

\[K = \dfrac{ [Ac^-][H_3O^+]}{[HAc]} = 1.74 \times 10^{-5} \nonumber \]

(We can either write [mol.l] as dimensions or drop them, depending on whether we are talking about K or Kc)

At equilibrium we would get:

\[K = \dfrac{x^2}{0.1-x} =1.74 \times 10^{-5} \nonumber \]

which yields

\[x=1.31 \times 10^{-3} mol/l \nonumber \]

We can now use Debye-Hückel theory to estimate the means ionic activity coefficient but the concentrations are already to high for that. Instead we will use one of its extensions:

\[\ln γ_± = - 1.173|z_+z_-| \dfrac{\sqrt{I}}{1+\sqrt{I}} \nonumber \]

The ionic strength is ½ ([Ac-]+[H3O+]) =x

Although we do not know x precisely the value we have is at least a starting point. We can use it to calculate a first approximation for γ±2. We find a value of 0.921. We then divide the value of K by this value and recalculate x. It changes from x=1.31 10-3 mol/l to x=1.365 10-3 mol/l. Now we can repeat this process until the value of x does not change appreciably anymore (converges). This process is called iteration. The final value is about x=1.37 10-3 mol/l.

As can be seen the non-ideality does change the values from the ones you would have calculated before entering this course, but the difference is not staggering, at least if no other solutes are present.

	
		

			 | Question: does the equilibrium change if we add 0.5 mol/l NaCl to the solution?
		
	

## Solubility products

For solubility products the differences can be more important. Take BaF2 in water K= 1.7 10-6.

\[K = γ_±^3 [Ba^{2+}][F^-]2 \nonumber \]

Let's start by assuming ideality and say that γ±3=1 and say that :[Ba2+]=x

\[[F^-]=2x \nonumber \]

Thus K= x (4x2) so x= 7.52 10-3 mol/lit

The ionic strength is

\[I = \dfrac{1}{2}(+2)^2x+(-1)^2x = 3x \nonumber \]

The extended Debye-Hückel theory gives γ± =0.736 this raises x to 0.0102. Repeating the process a few times we find x=0.011. This means an increase of about 30% due to non-ideal behavior for this sparingly soluble salt. Again the presence of other solutes may induce larger effects because they add to the ionic strength.

 

Even pure water contains OH- and H3O+ ions. The K for this equilibrium is 10-14. How does the pH change if we add 0.5 m/lit of a strong electrolyte M2+ X2-? CH 431/Lecture 17/answer2


## 26.13: Homework Problems
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/26%3A_Chemical_Equilibrium/26.13%3A_Homework_Problems

In the mid 1920's the German physicist Werner Heisenberg showed that if we try to locate an electron within a region \(Δx\); e.g. by scattering light from it, some momentum is transferred to the electron, and it is not possible to determine exactly how much momentum is transferred, even in principle. Heisenberg showed that consequently there is a relationship between the uncertainty in position \(Δx\) and the uncertainty in momentum \(Δp\).

\[\Delta p \Delta x \ge \frac {\hbar}{2} \label {5-22}\]

You can see from Equation \(\ref{5-22}\) that as \(Δp\) approaches 0, \(Δx\) must approach ∞, which is the case of the free particle discussed previously.

This uncertainty principle, which also is discussed in Chapter 4, is a consequence of the wave property of matter. A wave has some finite extent in space and generally is not localized at a point. Consequently there usually is significant uncertainty in the position of a quantum particle in space. Activity 1 at the end of this chapter illustrates that a reduction in the spatial extent of a wavefunction to reduce the uncertainty in the position of a particle increases the uncertainty in the momentum of the particle. This illustration is based on the ideas described in the next section.

##### Exercise \(\PageIndex{1}\)

Compare the minimum uncertainty in the positions of a baseball (mass = 140 gm) and an electron, each with a speed of 91.3 miles per hour, which is characteristic of a reasonable fastball, if the standard deviation in the measurement of the speed is 0.1 mile per hour. Also compare the wavelengths associated with these two particles. Identify the insights that you gain from these comparisons.
