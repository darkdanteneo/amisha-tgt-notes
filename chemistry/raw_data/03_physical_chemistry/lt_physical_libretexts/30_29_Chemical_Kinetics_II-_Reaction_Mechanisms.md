# 29: Chemical Kinetics II- Reaction Mechanisms
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms


## 29.1: A Mechanism is a Sequence of Elementary Reactions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.01%3A_A_Mechanism_is_a_Sequence_of_Elementary_Reactions

The mechanism of a reaction is a series of steps leading from the starting materials to the products. After each step, an intermediate is formed. The intermediate is short-lived, because it quickly undergoes another step to form the next intermediate. These simple steps are called elementary reactions. Because an overall reaction is composed of a series of elementary reaction, the overall rate of the reaction is somehow dependent on the rates of those smaller reactions. But how are the two related? Let's look at two cases. We'll keep it simple and both cases will be two-step reactions.


## 29.2: The Principle of Detailed Balance
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.02%3A_The_Principle_of_Detailed_Balance

The principle of detailed balance is formulated for kinetic systems which are decomposed into elementary processes (collisions, or steps, or elementary reactions): At equilibrium, each elementary process should be equilibrated by its reverse process. Lewis put forward this general principle in 1925:

Corresponding to every individual process there is a reverse process, and in a state of equilibrium the average rate of every process is equal to the average rate of its reverse process.[1]

According to Ter Haar, [2] the essence of the detailed balance is:

...at equilibrium the number of processes destroying situation \(A\) and creating situation \(B\) will be equal to the number of processes producing \(A\) and destroying \(B\)

The principle of detailed balance was explicitly introduced for collisions by Ludwig Boltzmann. In 1872, he proved his H-theorem using this principle. The arguments in favor of this property are founded upon microscopic reversibility. In 1901, R. Wegscheider introduced the principle of detailed balance for chemical kinetics. In particular, he demonstrated that the irreversible cycles

\[ A \rightarrow B \rightarrow C ... Y \rightarrow Z \label{1}   \]

are impossible and found explicitly the relations between kinetic constants that follow from the principle of detailed balance. This system is more accurately described thusly:

\[ A \rightleftharpoons B \rightleftharpoons C ... Y \rightleftharpoons Z \label{2}   \]


## 29.3: Multiple Mechanisms are often Indistinguishable
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.03%3A_Multiple_Mechanisms_are_often_Indistinguishable

The great value of chemical kinetics is that it can give us insights into the actual reaction pathways (mechanisms) that reactants take to form the products of reactions. Analyzing a reaction mechanism to determine the type of rate law that is consistent (or not consistent) with the specific mechanism can give us significant insight. For example, the reaction

\[ A+ B \rightarrow C \nonumber \]

might be proposed to follow one of two mechanistic pathways:

\[ \underbrace{A + A  \xrightarrow{k_1} A_2}_{\text{step 1}} \nonumber \]

\[ \underbrace{ A_2 + B  \xrightarrow{k_2} C}_{\text{step 2}} \nonumber \]

or

\[ \underbrace{A   \xrightarrow{k_1} A^*}_{\text{step 1}} \nonumber \]

\[ \underbrace{ A^* + B  \xrightarrow{k_2} C}_{\text{step 2}} \nonumber \]

The first rate law will predict that the reaction should be second order in \(A\), whereas the second mechanism predicts that it should be first order in \(A\) (in the limit that the steady state approximation, discussed in the following sections, can be applied to \(A_2\) and \(A^*\)). Based on the observed rate law being first or second order in A, one can rule out one of the rate laws. Unfortunately, this kind of analysis cannot confirm a specific mechanism. Other evidence is needed to draw such conclusions, such as the spectroscopic observation of a particular reaction intermediate that can only be formed by a specific mechanism.

In order analyze mechanisms and predict rate laws, we need to build a toolbox of methods and techniques that are useful in certain limits. The next few sections will discuss this kind of analysis, specifically focusing on

    
- the  Rate Determining Step  approximation,
    
- the  Steady State  approximation, and
    
- the  Equilibrium  approximation.

Each type of approximation is important in certain limits, and they are oftentimes used in conjunction with one another to predict the final forms of rate laws.


## 29.4: The Steady-State Approximation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.04%3A_The_Steady-State_Approximation

One of the most commonly used and most attractive approximations is the steady state approximation. This approximation can be applied to the rate of change of concentration of a highly reactive (short lived) intermediate that holds a constant value over a long period of time. The advantage here is that for such an intermediate (\(I\)),

\[\dfrac{d[I]}{dt} = 0 \nonumber \]

So long as one can write an expression for the rate of change of the concentration of the intermediate \(I\), the steady state approximation allows one to solve for its constant concentration. For example, if the reaction

\[A +B \rightarrow C \label{total}  \]

is proposed to follow the mechanism

\[\begin{align} A + A &\xrightarrow{k_1} A_2 \\[4pt]  A_2 + B &\xrightarrow{k_2} C + A \end{align} \nonumber \]

The time-rate of change of the concentration of the intermediate \(A_2\) can be written as

\[ \dfrac{d[A_2]}{dt} = k_1[A]^2 - k_2[A_2][B] \nonumber \]

In the limit that the steady state approximation can be applied to \(A_2\)

\[ \dfrac{d[A_2]}{dt} = k_1[A]^2 - k_2[A_2][B] \approx 0 \nonumber \]

or

\[ [A_2] \approx \dfrac{k_1[A]^2}{k_2[B]} \nonumber \]

So if the rate of the overall reaction is expressed as the rate of formation of the product \(C\),

\[ \dfrac{d[C]}{dt} = k_2[A_2][B] \nonumber \]

the above expression for \([A_2]\) can be substituted

\[ \dfrac{d[C]}{dt} = k_2 \left ( \dfrac{k_1[A]^2}{k_2[B]} \right) [B]  \nonumber \]

of

\[ \dfrac{d[C]}{dt} = k_1[A]^2 \nonumber \]

and the reaction is predicted to be second order in \([A]\).

Alternatively, if the mechanism for Equation \ref{total} is proposed to be

\[\begin{align} A &\xrightarrow{k_1} A^* \\[4pt] A^* + B &\xrightarrow{k_2} C \end{align} \nonumber \]

then the rate of change of the concentration of \(A^*\) is

\[\dfrac{[A^*]}{dt} = k_1[A] - k_2[A^*][B] \nonumber \]

And if the steady state approximation holds, then

\[[A^*] \approx \dfrac{k_1[A]}{k_2[B]} \nonumber \]

So the rate of production of \(C\) is

\[\begin{align} \dfrac{d[C]}{dt} &= k_2[A^*][B] \\[4pt] &= \bcancel{k_2} \left( \dfrac{k_1[A]}{\bcancel{k_2} \cancel{[B]}} \right) \cancel{[B]} \end{align} \nonumber \]

or

\[\dfrac{d[C]}{dt} = k_1[A] \nonumber \]

and the rate law is predicted to be first order in \(A\). In this manner, the plausibility of either of the two reaction mechanisms is easily deduced by comparing the predicted rate law to that which is observed. If the prediction cannot be reconciled with observation, then the scientific method eliminates that mechanism from consideration.


## 29.5: Rate Laws Do Not Imply Unique Mechanism
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.05%3A_Rate_Laws_Do_Not_Imply_Unique_Mechanism

Because a proposed mechanism can only be valid if it is consistent with the rate law found experimentally, the rate law plays a central role in the investigation of chemical reaction mechanisms. The discussion above introduces the problems and methods associated with collecting rate data and with finding an empirical rate law that fits experimental concentration-versus-time data. We turn now to finding the rate laws that are consistent with a particular proposed mechanism. For simplicity, we consider reactions in closed constant-volume systems.

In principle, numerical integration can be used to predict the concentration at any time of each of the species in any proposed reaction mechanism. This prediction can be compared to experimental observations to see whether they are consistent with the proposed mechanism. To do the numerical integration, it is necessary to know the initial concentrations of all of the chemical species and to know, or assume, values of all of the rate constants. The initial concentrations are known from the procedure used to initiate the reaction. However, the rate constants must be determined by some iterative procedure in which initial estimates of the rate constants are used to predict concentration-versus-time data that can be compared to the experimental results to produce refined estimates.

In practice, we tailor our choice of reaction conditions so that we can use various approximations to test whether a proposed mechanism can explain the data. We now consider the most generally useful of these approximations.

In this discussion, we assume that the overall reaction goes to completion; that is, at equilibrium the concentration of the reactant whose concentration is limiting has become essentially zero. If the overall reaction involves more than one elementary step, then an intermediate compound is involved. A valid mechanism must include this intermediate, and more than one differential equation may be needed to characterize the time rate of change of all of the species involved in the reaction. We focus on conditions and approximations under which the rate of appearance of the final products in a multi-step reaction mechanism can be described by a single differential equation, the rate law.

We examine the application of these approximations to a particular reaction mechanism. When we understand the application of these approximations to this mechanism, the ways in which they can be used in other situations are clear.

Consider the following sequence of elementary steps

\[\ce{ A + B <=>[k_1][k_2] C ->[k_3] D} \nonumber \]

whose kinetics are described by the following simultaneous differential equations:

\[\begin{align*} \frac{d[A]}{dt}=\frac{d[B]}{dt}&={-k}_1[A][B]+k_2\left[C\right] \\[4pt] \frac{d\left[C\right]}{dt} &=k_1[A][B]-k_2\left[C\right]-k_3\left[C\right] \\[4pt] \frac{d\left[D\right]}{dt} &=k_3\left[C\right] \end{align*}  \nonumber \]

The general analytical solution for this system of coupled differential equations can be obtained, but it is rather complex, because \(\left[C\right]\) increases early in the reaction, passes through a maximum, and then decreases at long times. In principle, experimental data could be fit to these equations. The numerical approach requires that we select values for \(k_1\), \(k_2\), \(k_3\), \({[A]}_0\), \({[B]}_0\), \({\left[C\right]}_0\), and \({\left[D\right]}_0\), and then numerically integrate to get \([A]\), \([B]\), \(\left[C\right]\), and \(\left[D\right]\) as functions of time. In principle, we could refine our estimates of \(k_1\), \(k_2\), and \(k_3\) by comparing the calculated values of one or more concentrations to the experimental ones. In practice, the approximate treatments we consider next are more expedient.

When we begin a kinetic study, we normally have a working hypothesis about the reaction mechanism, and we design our experiments to simplify the differential equations that apply to it. For the present example, we will assume that we always arrange the experiment so that \({\left[C\right]}_0=0\) and \({\left[D\right]}_0=0\). In consequence, at all times:

\[{[A]}_0=[A]+\left[C\right]+\left[D\right]. \nonumber \]

Also, we restrict our considerations to experiments in which \({[B]}_0\gg {[A]}_0\). This exemplifies the use of flooding. The practical effect is that the concentration of \(B\) remains effectively constant at its initial value throughout the entire reaction, which simplifies the differential equations significantly. In the present instance, setting \({[B]}_0\gg {[A]}_0\) means that the rate-law term \(k_1[A][B]\) can be replaced, to a good approximation, by \(k_{obs}[A]\), where \(k_{obs}=k_1{[B]}_0\).

Once we have decided upon the reaction conditions we are going to use, whether the resulting concentration-versus-time data can be described by a single differential equation depends on the relative magnitudes of the rate constants in the several steps of the overall reaction. Particular combinations of relationships that lead to simplifications are often referred to by particular names; we talk about a combination that has a rate-determining step, or one that involves a prior equilibrium, or one in which a steady-state approximation is applicable. To see what we mean by these terms, let us consider some particular relationships that can exist among the rate constants in the mechanism above.

## Case I

Suppose that \(k_1[A][B]\gg k_2\left[C\right]\) and \(k_3\gg k_2\). We often describe this situation by saying, rather imprecisely, that the reaction to convert \(C\) to \(D\) is very fast and that the reaction to convert \(C\) back to \(A\) and \(B\) is very slow—compared to the reaction that forms \(C\) from \(A\) and \(B\). When \(C\) is produced in these circumstances, it is converted to \(D\) so rapidly that we never observe a significant concentration of \(C\) in the reaction mixture. The formation of a molecule of \(C\) is tantamount to the formation of a molecule of \(D\), and the reaction produces \(D\) at essentially the same rate that it consumes \(A\) or \(B\). We say that the first step, \(A+B\to C\), is the rate-determining step in the reaction. We have

\[-\frac{d[A]}{dt}=\ -\frac{d[B]}{dt}\approx \frac{d\left[D\right]}{dt} \nonumber \]

The assumption that \(k_1[A][B]\gg k_2\left[C\right]\) means that we can neglect the smaller term in the equation for \({d[A]}/{dt}\), giving the approximation

\[\frac{d[A]}{dt}=\ \frac{d[B]}{dt}=\ -\frac{d\left[D\right]}{dt}=\ -k_1[A][B] \nonumber \]

Letting \(\left[D\right]=x\) and recognizing that our assumptions make \(\left[C\right]\approx 0\), the mass-balance condition, \({[A]}_0=[A]+\left[C\right]+\left[D\right]\), becomes \([A]={[A]}_0-x\). Choosing \({[B]}_0\gg {[A]}_0\) means that \(k_1[B]\approx k_1{[B]}_0=k_{I,obs}\). The rate equation becomes first-order:

\[\frac{dx}{dt}=k_{I,obs}\left(\ {[A]}_0-x\right) \nonumber \]

Since \(k_{I,obs}\) is not strictly constant, it is a pseudo-first-order rate constant. The disappearance of \(A\) is said to follow a pseudo-first-order rate equation.

The concept of a rate-determining step step is an approximation. In general, the consequence we have in mind when we invoke this approximation is that no intermediate species can accumulate to a significant concentration if it is produced by the rate-determining step or by a step that occurs after the rate-determining step. We do not intend to exclude the accumulation of a species that is at equilibrium with another product. Thus, in the mechanism

\[\ce{ A ->[k] B <=> C} \nonumber \]

we suppose that the conversion of \(A\) to \(B\) is rate-determining and that the interconversion of \(B\) and \(C\) is so rapid that their concentrations always satisfy the equilibrium relationship

\[K=\dfrac{[C]}{[B]}. \nonumber \]

For the purpose at hand, we do not consider \(B\) to be an intermediate; \(B\) is a product that happens to be at equilibrium with the co-product, \(C\).

## Case II

Suppose that \(k_1[A][B]\gg k_3\left[C\right]\). In this case \(A+B\to C\) is fast compared to the rate at which \(C\) is converted to \(D\), and we say that \(C\to D\) is the rate-determining step. We can now distinguish three sub-cases depending upon the way \(\left[C\right]\) behaves during the course of the reaction.

Case IIa: Suppose that \(k_1[A][B]\gg k_3\left[C\right]\) and \(k_3\gg k_2\). Then \(A+B\to C\) is rapid and essentially quantitative. That is, within a short time of initiating the reaction, all of the stoichiometrically limiting reactant is converted to \(C\). Letting \(\left[D\right]=x\) and recognizing that our assumptions make \([A]\approx 0\), the mass-balance condition,

\[{[A]}_0=[A]+\left[C\right]+\left[D\right] \nonumber \]

becomes

\[\left[C\right]={[A]}_0-x. \nonumber \]

After a short time, the rate at which \(D\) is formed becomes

\[\frac{d\left[D\right]}{dt}=k_3\left[C\right] \nonumber \] or \[\frac{dx}{dt}=k_3\left(\ {[A]}_0-x\right) \nonumber \]

The disappearance of \(C\) and the formation of \(D\) follow a first-order rate law.

Case IIb: If the forward and reverse reactions in the first elementary process are rapid, then this process may be effectively at equilibrium during the entire time that \(D\) is being formed. (This is the case that \(k_1[A][B]\gg k_3\left[C\right]\) and \(k_2\gg k_3\).) Then, throughout the course of the reaction, we have

\[K_{eq}={\left[C\right]}/{[A][B]} \nonumber \]

Letting \(\left[D\right]=x\) and making the further assumption that \([A]\gg \left[C\right]\approx 0\) throughout the reaction, the mass-balance condition, \({[A]}_0=[A]+\left[C\right]+\left[D\right]\), becomes \([A]={[A]}_0-x\). Substituting into the equilibrium-constant expression, we find

\[\left[C\right]=K_{eq}{[B]}_0\ \left({[A]}_0-x\right) \nonumber \]

Substituting into \({d\left[D\right]}/{dt}=k_3\left[C\right]\) we have

\[\frac{dx}{dt}=k_3K_{eq}{[B]}_0\ \left({[A]}_0-x\right)=k_{IIa,obs}\left({[A]}_0-x\right) \nonumber \]

where \(k_{IIa,obs}=k_3K_{eq}{[B]}_0\). The disappearance of A and the formation of D follow a pseudo-first-order rate equation. The pseudo-first-order rate constant is a composite quantity that is directly proportional to \({[B]}_0\).

Case IIc: If we suppose that the first step is effectively at equilibrium during the entire time that \(D\) is being produced (as in case IIb) but that \(\left[C\right]\) is not negligibly small compared to \([A]\), we again have \(K_{eq}={\left[C\right]}/{[A][B]}\). With \(\left[D\right]=x\), the mass-balance condition becomes \([A]={[A]}_0-\left[C\right]-x\). Eliminating \([A]\) between the mass-balance and equilibrium-constant equations gives

\[\left[C\right]=\frac{K_{eq}{[B]}_0\left({[A]}_0-x\right)}{1+K_{eq}{[B]}_0} \nonumber \]

so that \({d\left[D\right]}/{dt}=k_3\left[C\right]\) becomes

\[\frac{dx}{dt}=\left(\frac{{k_3K}_{eq}{[B]}_0}{1+K_{eq}{[B]}_0}\right)\left({[A]}_0-x\right)=k_{IIc,obs}\left({[A]}_0-x\right) \nonumber \]

The formation of \(D\) follows a pseudo-first-order rate equation. (The disappearance of \(A\) is also pseudo-first-order, but the pseudo-first-order rate constant is different.) As in Case IIb, the pseudo-first-order rate constant, \(k_{IIc,obs}\), is a composite quantity, but now its dependence on \({[B]}_0\) is more complex. The result for Case IIc reduces to that for Case IIb if \(K_{eq}{[B]}_0\ll 1\).

## Case III

In the cases above, we have assumed that one or more reactions are intrinsically much slower than others are. The differential equations for this mechanism can also become much simpler if all three reactions proceed at similar rates, but do so in such a way that the concentration of the intermediate is always very small, \(\left[C\right]\approx 0\). If the concentration of \(C\) is always very small, then we expect the graph of \(\left[C\right]\) versus time to have a slope, \({d\left[C\right]}/{dt}\), that is approximately zero. In this case, we have

\[\frac{d\left[C\right]}{dt}=k_1[A][B]-k_2\left[C\right]-k_3\left[C\right]\approx 0 \nonumber \]

so that \[\left[C\right]=\frac{k_1[A][B]}{k_2+k_3} \nonumber \]

With \(\left[D\right]=x\), \({d\left[D\right]}/{dt}=k_3\left[C\right]\) becomes

\[\frac{dx}{dt}=\left(\frac{k_1k_3{[B]}_0}{k_2+k_3}\right)\left({[A]}_0-x\right)=k_{III,obs}\left({[A]}_0-x\right) \nonumber \]

As in the previous cases, the disappearance of \(A\) and the formation of \(D\) follow a pseudo-first-order rate equation. The pseudo-first-order rate constant is again a composite quantity, which depends on \({[B]}_0\) and the values of all of the rate constants.

Case III illustrates the steady-state approximation, in which we assume that the concentration of an intermediate species is much smaller than the concentrations of other species that affect the reaction rate. Under these circumstances, we can be confident that the time-derivative of the intermediate’s concentration is negligible compared to the reaction rate, so that it is a good approximation to set it equal to zero. The idea is simply that, if the concentration is always small, its time-derivative must also be small. If the graph of the intermediate’s concentration versus time is always much lower than that of other participating species, then its slope will be much less.

Equating the time derivative of the steady-state intermediate’s concentration to zero produces an algebraic expression that involves the intermediate’s concentration. Solving this expression for the concentration of the steady-state intermediate makes it possible to greatly simplify the set of simultaneous differential equations that is predicted by the mechanism. When there are multiple intermediates to which the approximation is applicable, remarkable simplifications can result. This often happens when the mechanism involves free-radical intermediates.

The name “steady-state approximation” is traditional. When we use it, we do so on the understanding that the “state” which is approximately “steady” is the concentration of the intermediate, not the state of the system. Since a net reaction is occurring, the state of the system is distinctly not constant.


## 29.6: The Lindemann Mechanism
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.06%3A_The_Lindemann_Mechanism

The Lindemann mechanism, sometimes called the Lindemann-Hinshelwood mechanism, is a schematic reaction mechanism. Frederick Lindemann discovered the concept in 1921 and Cyril Hinshelwood developed it. It breaks down a stepwise reaction into two or more elementary steps, then it gives a rate constant for each elementary step. The rate law and rate equation for the entire reaction can be derived from this information. Lindemann mechanisms have been used to model gas phase decomposition reactions. Although the net formula for a decomposition may appear to be first-order (unimolecular) in the reactant, a Lindemann mechanism may show that the reaction is actually second-order (bimolecular).

A Lindemann mechanism typically includes an activated reaction intermediate, labeled A* (where A can be any element or compound). The activated intermediate is produced from the reactants only after a sufficient activation energy is applied. It then either deactivates from A* back to A, or reacts with another (dis)similar reagent to produce yet another reaction intermediate or the final product.

## General Mechanism

The schematic reaction \(A + M \rightarrow P\) is assumed to consist of two elementary steps:

STEP 1: Bimolecular activation of \(A\)

\[A + M \rightleftharpoons A^* + M \label{1}        \]

with

    
- forward activation reaction rate: \(k_1\)
    
- reverse deactivation reaction rate: \(k_{-1}\)

STEP 2: Unimolecular reaction of \(A*\)

\[A^* \overset{k_2}{\rightarrow} P \label{2}        \]

with

    
- forward reaction rate: \(k_2\)

Assuming that the concentration of intermediate \(A^*\) is held constant according to the quasi steady-state approximation, what is the rate of formation of product \(P\)?

###### Solution

First, find the rates of production and consumption of intermediate \(A^*\). The rate of production of \(A^*\) in the first elementary step (Equation \(\ref{1}\)) and \(A^*\) is consumed both in the reverse first step and in the forward second step. The respective rates of consumption of \(A^*\) are:

\[\dfrac{d[A^*]}{dt} = \underset{\text{(forward first step)}}{k_1 [A] [M]} - \underset{\text{(reverse first step)}}{k_{-1} [A^*] [M]} - \underset{\text{(forward second step)}}{k_2 [A^*]} \label{3}        \]

According to the steady-state approximation,

\[\dfrac{d[A^*]}{dt}  \approx 0 \label{4}        \]

Therefore the rate of production of \(A^*\) (first term in Equation \(\ref{3}\)) equals the rate of consumption (second and third terms in Equation \(\ref{3}\)):

\[k_1 [A] [M] = k_{-1} [A^*] [M] + k_2 [A^*] \label{6}        \]

Solving for \([A^*]\), it is found that

\[[A^*] = \dfrac{k_1 [A] [M]}{k_{-1} [M] + k_2} \label{7}        \]

The overall reaction rate is (Equation \(\ref{2}\))

\[\dfrac{d[P]}{dt} = k_2 [A^*] \label{8}        \]

Now, by substituting the calculated value for \([A^*]\) (Equation \(\ref{7}\) into Equation \(\ref{8}\)), the overall reaction rate can be expressed in terms of the original reactants \(A\) and \(M\) as follows:

\[\dfrac{d[P]}{dt} = \dfrac{k_1k_2 [A] [M]}{k_{-1} [M] + k_2} \label{9}        \]

The rate law for the Lindemann mechanism is not a simple first or second order reaction. However, under certain conditions (discussed below), Equation \(\ref{9}\) can be simplified.

 

    
- Energy is transferred by collision (forward reaction of Equation \(\ref{1}\))
    
- There is a time delay \(\Delta t\) between collision and reaction (Equation \(\ref{2}\))
    
- Molecules may be de-activated by another collision during \(\Delta t\) (reverse reaction of Equation \(\ref{1}\))

 

The decomposition of dinitrogen pentoxide to nitrogen dioxide and nitrogen trioxide

\[N_2O_5 \rightarrow NO_2 + NO_3 \nonumber \]

is postulated to take place via two elementary steps, which are similar in form to the schematic example given above:

    
- \(N_2O_5 + N_2O_5 \rightleftharpoons N_2O_5^* + N_2O_5\)
    
- \(N_2O_5^* \rightarrow NO_2 + NO_3\)

Using the quasi steady-state approximation soluioten (Equation 9) with \([M]=[N_2O_5]\), then rate equation is:

\[\text{Rate} = k_2 [N_2O_5]^* = \dfrac{k_1k_2 [N_2O_5]^2}{k_{-1}[N_2O_5] + k_2} \nonumber \]

Experiment has shown that the rate is observed as first-order in the original concentration of \(N_2O_5\) sometimes, and second order at other times.

    
- If \(k_2 >> k_{-1}\), then the rate equation may be simplified by assuming that \(k_{-1} \approx 0\). Then the rate equation is \[\text{Rate} = k_1[N_2O_5]^2 \nonumber \] which is  second order .
    
- If \(k_2 << k_{-1}\), then the rate equation may be simplified by assuming \(k_2 \approx 0\). Then the rate equation is \[\text{Rate} = \dfrac{k_1k_2[N_2O_5] }{k_{-1}} = k_{obs} [N_2O_5] \nonumber \] which is  first order  with \[k_{obs} = \dfrac{k_2k_2}{k_{-1}}. \nonumber \]

 

The following first order rate constants for the gas phase decomposition of \(N_2O_5\) have been obtained as a function of number density at 298 K.

    
        

             | \(k_{obs} (s^{-1})\)
             | \(7.81 \times 10^{-3}\)
             | \(12.5 \times 10^{-3}\)
             | \(15.6 \times 10^{-3}\)
        
        

             | \([N_2O_5] (mol/m^{-3})\)
             | 10
             | 25
             | 50
        
    

Confirm that these data are consistent with the Lindemann mechanism and derive a rate constant and a ratio of two rate constants for elementary reactions in the mechanism. What are the units of the two quantities.

## Lindemann Mechanism

Consider the isomerization of methylisonitrile gas, \(CH_3 NC\), to acetonitrile gas, \(CH_3 CN\):

\[CH_3 NC \overset{k}{\longrightarrow} CH_3 CN \nonumber \]

If the isomerization is a unimolecular elementary reaction, we should expect to see \(1^{st}\) order rate kinetics. Experimentally, however, \(1^{st}\) order rate kinetics are only observed at high pressures. At low pressures, the reaction kinetics follow a \(2^{nd}\) order rate law:

\[\dfrac{d \left[ CH_3 NC \right]}{dt} = -k \left[ CH_3 NC \right]^2 \label{21.30}        \]

To explain this observation, J.A. Christiansen and F.A. Lindemann proposed that gas molecules first need to be energized via intermolecular collisions before undergoing an isomerization reaction. The reaction mechanism can be expressed as the following two elementary reactions

\[\begin{align} \text{A} + \text{M} &\overset{k_1}{\underset{k_{-1}}{\rightleftharpoons}} \text{A}^* + \text{M} \\ \text{A}^* &\overset{k_2}{\rightarrow} \text{B} \end{align} \nonumber \]

where \(\text{M}\) can be a reactant molecule, a product molecule or another inert molecule present in the reactor. Assuming that the concentration of \(\text{A}^*\) is small, or \(k_1 \ll k_2 + k_{-1}\), we can use a steady-state approximation to solve for the concentration profile of species \(\text{B}\) with time:

\[\dfrac{d \left[ \text{A}^* \right]}{dt} = k_1 \left[ \text{A} \right] \left[ \text{M} \right] - k_{-1} \left[ \text{A}^* \right]_{ss} \left[ \text{M} \right] - k_2 \left[ \text{A}^* \right]_{ss} \approx 0 \label{21.31}        \]

Solving for \(\left[ \text{A}^* \right]\),

\[\left[ \text{A}^* \right] = \dfrac{k_1 \left[ \text{M} \right] \left[ \text{A} \right]}{k_2 + k_{-1} \left[ \text{M} \right]} \label{21.32}        \]

The reaction rates of species \(\text{A}\) and \(\text{B}\) can be written as

\[-\dfrac{d \left[ \text{A} \right]}{dt} = \dfrac{d \left[ \text{B} \right]}{dt} = k_2 \left[ \text{A}^* \right] = \dfrac{k_1 k_2 \left[ \text{M} \right] \left[ \text{A} \right]}{k_2 + k_{-1} \left[ \text{M} \right]} = k_\text{obs} \left[ \text{A} \right] \label{21.33}        \]

where

\[k_\text{obs} = \dfrac{k_1 k_2 \left[ \text{M} \right]}{k_2 + k_{-1} \left[ \text{M} \right]} \label{21.34}        \]

At high pressures, we can expect collisions to occur frequently, such that \(k_{-1} \left[ \text{M} \right] \gg k_2\). Equation \(\ref{21.33}\) then becomes

\[-\dfrac{d \left[ \text{A} \right]}{dt} = \dfrac{k_1 k_2}{k_{-1}} \left[ \text{A} \right] \label{21.35}        \]

which follows \(1^{st}\) order rate kinetics.

At low pressures, we can expect collisions to occurs infrequently, such that \(k_{-1} \left[ \text{M} \right] \ll k_2\). In this scenario, Equation \(\ref{21.33}\) becomes

\[-\dfrac{d \left[ \text{A} \right]}{dt} = k_1 \left[ \text{A} \right] \left[ \text{M} \right] \label{21.36}        \]

which follows second order rate kinetics, consistent with experimental observations.

## References

    
- The content of this page is sourced from World Heritage Encyclopedia and licensed differently than most of the content in the Libretexts under a CC BY-SA 3.0 license.


## 29.7: Some Reaction Mechanisms Involve Chain Reactions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.07%3A_Some_Reaction_Mechanisms_Involve_Chain_Reactions

A large number of reactions proceed through a series of steps that can collectively be classified as a chain reaction. The reactions contain steps that can be classified as

    
- initiation step  – a step that creates the intermediates from stable species
    
- propagation step  – a step that consumes an intermediate, but creates a new one
    
- termination step  – a step that consumes intermediates without creating new ones

These types of reactions are very common when the intermediates involved are radicals. An example, is the reaction

\[H_2 + Br_2 \rightarrow 2HBr \nonumber \]

The observed rate law for this reaction is

\[ \text{rate} = \dfrac{k [H_2][Br_2]^{3/2}}{[Br_2] + k'[HBr]} \label{exp} \]

A proposed mechanism is

\[Br_2 \ce{<=>[k_1][k_{-1}]} 2Br^\cdot \label{step1} \]

\[ 2Br^\cdot + H_2 \ce{<=>[k_2][k_{-2}]} HBr + H^\cdot \label{step2} \]

\[ H^\cdot + Br_2 \xrightarrow{k_3} HBr + Br^\cdot \label{step3} \]

Based on this mechanism, the rate of change of concentrations for the intermediates (\(H^\cdot\) and \(Br^\cdot\)) can be written, and the steady state approximation applied.

\[\dfrac{d[H^\cdot]}{dt} = k_2[Br^\cdot][H_2] - k_{-2}[HBr][H^\cdot] - k_3[H^\cdot][Br_2] =0 \nonumber \]

\[\dfrac{d[Br^\cdot]}{dt} = 2k_1[Br_2] - 2k_{-1}[Br^\cdot]^2 - k_2[Br^\cdot][H_2] + k_{-2}[HBr][H^\cdot] + k_3[H^\cdot][Br_2] =0 \nonumber \]

Adding these two expressions cancels the terms involving \(k_2\), \(k_{-2}\), and \(k_3\). The result is

\[ 2 k_1 [Br_2] - 2k_{-1} [Br^\cdot]^2 = 0 \nonumber \]

Solving for \(Br^\cdot\)

\[ Br^\cdot = \sqrt{\dfrac{k_1[Br_2]}{k_{-1}}} \nonumber \]

This can be substituted into an expression for the \(H^\cdot\) that is generated by solving the steady state expression for \(d[H^\cdot]/dt\).

\[[H^\cdot] = \dfrac{k_2 [Br^\cdot] [H_2]}{k_{-2}[HBr] + k_3[Br_2]} \nonumber \]

so

\[[H^\cdot] = \dfrac{k_2 \sqrt{\dfrac{k_1[Br_2]}{k_{-1}}} [H_2]}{k_{-2}[HBr] + k_3[Br_2]} \nonumber \]

Now, armed with expressions for \(H^\cdot\) and \(Br^\cdot\), we can substitute them into an expression for the rate of production of the product \(HBr\):

\[ \dfrac{d[HBr]}{dt} = k_2[Br^\cdot] [H_2] + k_3 [H^\cdot] [Br_2] - k_{-2}[H^\cdot] [HBr] \nonumber \]

After substitution and simplification, the result is

\[ \dfrac{d[HBr]}{dt} = \dfrac{2 k_2 \left( \dfrac{k_1}{k_{-1}}\right)^{1/2} [H_2][Br_2]^{1/2}}{1+ \dfrac{k_{-1}}{k_3} \dfrac{[HBr]}{[Br_2]} } \nonumber \]

Multiplying the top and bottom expressions on the right by \([Br_2]\) produces

\[ \dfrac{d[HBr]}{dt} = \dfrac{2 k_2 \left( \dfrac{k_1}{k_{-1}}\right)^{1/2} [H_2][Br_2]^{3/2}}{[Br_2] + \dfrac{k_{-1}}{k_3} [HBr] } \nonumber \]

which matches the form of the rate law found experimentally (Equation \ref{exp})! In this case,

\[ k = 2k_2 \sqrt{ \dfrac{k_1}{k_{-1}}} \nonumber \]

and

\[ k'= \dfrac{k_{-2}}{k_3} \nonumber \]


## 29.8: A Catalyst Affects the Mechanism and Activation Energy
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.08%3A_A_Catalyst_Affects_the_Mechanism_and_Activation_Energy

As can be seen from the Arrhenius equation, the magnitude of the activation energy, \(E_a\), determines the value of the rate constant, \(k\), at a given temperature and thus the overall reaction rate. Catalysts provide a means of reducing \(E_a\) and increasing the reaction rate. Catalysts are defined as substances that participate in a chemical reaction but are not changed or consumed. Instead they provide a new mechanism for a reaction to occur which has a lower activation energy than that of the reaction without the catalyst.

Figure 29.8.1
: Comparison of energy profiles with and without catalyst present.

Homogeneous catalysis refers to reactions in which the catalyst is in solution with at least one of the reactants whereas heterogeneous catalysis refers to reactions in which the catalyst is present in a different phase, usually as a solid, than the reactants. Figure 29.8.1
 shows a comparison of energy profiles of a reaction in the absence and presence of a catalyst.

Consider a non-catalyzed elementary reaction

\[\text{A} \overset{k}{\longrightarrow} \text{P} \nonumber \]

which proceeds at rate \(k\) at a certain temperature. The reaction rate can be expressed as

\[\dfrac{d \left[ \text{A} \right]}{dt} = -k \left[ \text{A} \right]  \nonumber \]

In the presence of a catalyst \(\text{C}\), we can write the reaction as

\[\text{A} + \text{C} \overset{k_\text{cat}}{\longrightarrow} \text{P} + \text{C} \nonumber \]

and the reaction rate as

\[\dfrac{d \left[ \text{A} \right]}{dt} = -k \left[ \text{A} \right] - k_\text{cat} \left[ \text{A} \right] \left[ \text{C} \right]  \nonumber \]

where the first term represents the uncatalyzed reaction and the second term represents the catalyzed reaction. Because the reaction rate of the catalyzed reaction is often magnitudes larger than that of the uncatalyzed reaction (i.e. \(k_\text{cat} \gg k\)), the first term can often be ignored.

## Example of Homogenous Catalysis: Acid Catalysis

A common example of homogeneous catalysts are acids and bases. For example, given an overall reaction is \(\text{S} \rightarrow \text{P}\). If \(k\) is the rate, then

\[\dfrac{d \left[ \text{P} \right]}{dt} = k \left[ \text{S} \right] \nonumber \]

The purpose of an enzyme is to enhance the rate of production of the product \(\text{P}\). The equations of the acid-catalyzed reaction are

\[\begin{align} \text{S} + \text{A}H &\overset{k_1}{\underset{k_{-1}}{\rightleftharpoons}} \text{S}H^+ + \text{A}^- \\ \text{S}H^+ + H_2 O &\overset{k_2}{\rightarrow} \text{P} + H_3 O^+ \\ H_3 O^+ + \text{A}^- &\overset{k_3}{\underset{k_{-3}}{\rightleftharpoons}} \text{A}H + H_2 O \end{align} \nonumber \]

The full set of kinetic equations is

\[\begin{align} \dfrac{d \left[ \text{S} \right]}{dt} &= -k_1 \left[ \text{S} \right] \left[ \text{A} H \right] + k_{-1} \left[ \text{S} H^+ \right] \left[ \text{A}^- \right] \\ \dfrac{ d \left[ \text{A} H \right]}{dt} &= -k_1 \left[ \text{S} \right] \left[ \text{A} H \right] + k_{-1} \left[ \text{S} H^+ \right] \left[ \text{A}^- \right] - k_{-3} \left[ \text{A} H \right] + k_3 \left[ H_3 O^+ \right] \left[ \text{A}^- \right] \\ \dfrac{d \left[ \text{S} H^+ \right]}{dt} &= k_1 \left[ \text{S} \right] \left[ \text{A} H \right] - k_{-1} \left[ \text{S} H^+ \right] \left[ \text{A}^- \right] - k_2 \left[ \text{S} H^+ \right] \\ \dfrac{d \left[ \text{A}^- \right]}{dt} &= k_1 \left[ \text{S} \right] \left[ \text{A} H \right] - k_{-1} \left[ \text{S} H^+ \right] \left[ \text{A}^- \right] -k_2 \left[ \text{A}^- \right] \left[ H_3 O^+ \right] + k_{-3} \left[ \text{A} H \right] \\ \dfrac{d \left[ \text{P} \right]}{dt} &= k_2 \left[ \text{S} H^+ \right] \\ \dfrac{d \left[ H_3 O^+ \right]}{dt} &= -k_2 \left[ \text{S} H^+ \right] - k_3 \left[ H_3 O^+ \right] \left[ \text{A}^- \right] + k_{-3} \left[ \text{A} H \right] \end{align} \nonumber \]

We cannot easily solve these, as they are nonlinear. However, let us consider two cases \(k_2 \gg k_{-1} \left[ \text{A}^- \right]\) and \(k_2 \ll k_{-1} \left[ \text{A}^- \right]\). In both cases, \(\text{S} H^+\) is consumed quickly, and we can apply a steady-state approximation:

\[\dfrac{d \left[ \text{S} H^+ \right]}{dt} = k_1 \left[ \text{S} \right] \left[ \text{A} H \right] - k_{-1} \left[ \text{A}^- \right] \left[ \text{S} H^+ \right] - k_2 \left[ \text{S} H^+ \right] = 0  \nonumber \]

Rearranging in terms of \(\text{S} H^+\) yields

\[\left[ \text{S} H^+ \right] = \dfrac{k_1 \left[ \text{S} \right] \left[ \text{A} H \right]}{k_{-1} \left[ \text{A}^- \right] + k_2}  \nonumber \]

and the rate of production of \(\text{P}\) can be written as

\[\dfrac{d \left[ \text{P} \right]}{dt} = k_2 \left[ \text{S} H^+ \right] = \dfrac{k_1 k_2 \left[ \text{S} \right] \left[ \text{A} H \right]}{k_{-1} \left[ \text{A}^- \right] + k_2}  \nonumber \]

In the case where \(k_2 \gg k_{-1} \left[ \text{A}^- \right]\), Equation 29.8.17 can be written as

\[\dfrac{d \left[ \text{P} \right]}{dt} = k_1 \left[ \text{S} \right] \left[ \text{A} H \right] \nonumber \]

which is known as a general acid-catalyzed reaction. On the other hand, if \(k_2 \ll k_{-1} \left[ \text{A}^- \right]\), we can use an equilibrium approximation to write the rate of production of \(\text{P}\) as

\[\dfrac{d \left[ \text{P} \right]}{dt} = \dfrac{k_1 k_2 \left[ \text{S} \right] \left[ \text{A} H \right]}{k_{-1} \left[ \text{A}^- \right]} = \dfrac{k_1 k_2}{k_{-1} K} \left[ \text{S} \right] \left[ H^+ \right]  \nonumber \]

where \(K\) is the acid dissociation constant:

\[K = \dfrac{ \left[ \text{A}^- \right] \left[ H^+ \right]}{\left[ \text{A} H \right]}  \nonumber \]

In this case, the reaction is hydrogen ion-catalyzed.

## Example of Heterogeneous Catalysis: Surface Catalysis of Gas-Phase Reactions

Many gas-phase reactions are catalyzed on a solid surface. For a first-order, unimolecular reaction, the reaction mechanism can be written as

\[\text{A} \left( g \right) + \text{S} \left( s \right) \overset{k_1}{\underset{k_{-1}}{\rightleftharpoons}} \text{AS} \left( s \right) \nonumber \]

\[\text{AS} \left( s \right) \overset{k_2}{\rightarrow} \text{P} \left( g \right) + \text{S} \left( g \right) \nonumber \]

where the first step is reversible adsorption of the gas molecule, \(\text{A}\), onto active sites on the catalyst surface, \(\text{S}\), to form a transition state, \(\text{AS}\), and the second step is the conversion of adsorbed \(\text{A}\) molecules to species \(\text{P}\). Applying the steady-state approximation to species \(\text{AS}\), we can write

\[\dfrac{d \left[ \text{AS} \right]}{dt} = k_1 \left[ \text{A} \right] \left[ \text{S} \right] - k_{-1} \left[ \text{AS} \right]_{ss} - k_2 \left[ \text{AS} \right]_{ss} = 0  \nonumber \]

Because the concentration of total active sites on the catalyst surface is fixed at \(\left[ \text{S} \right]_0\), the concentration of adsorbed species on the catalyst surface, \(\left[ \text{AS} \right]\) can be written as

\[\left[ \text{AS} \right] = \theta \left[ \text{S} \right]_0  \nonumber \]

and \(\left[ \text{S} \right]\) can be written as 

\[\left[ \text{S} \right] = \left( 1 - \theta \right) \left[ \text{S} \right]_0  \nonumber \]

where \(\theta\) is the fractional surface coverage of species \(\text{A}\) on the catalyst surface. We can now write Equation 29.8.23 as 

\[k_1 \left[ \text{A} \right] \left( 1 - \theta \right) \left[ \text{S} \right]_0 - \left( k_{-1} + k_2 \right) \theta \left[ \text{S} \right]_0 = 0  \nonumber \]

Rearranging the above equation in terms of \(\theta\) yields 

\[\theta = \dfrac{k_1 \left[ \text{A} \right]}{k_1 \left[ \text{A} \right] + k_{-1} + k_2}  \nonumber \]

The rate of production of \(\text{P}\) can be written as 

\[\dfrac{d \left[ \text{P} \right]}{dt} = k_2 \left[ \text{AS} \right]_{ss} = k_2 \theta \left[ \text{S} \right]_0 = \dfrac{k_1 k_2}{k_1 \left[ \text{A} \right] + k_{-1} + k_2} \left[ \text{A} \right] \left[ \text{S} \right]_0  \nonumber \]

From the above equation, we can observe the importance of having high surface areas for catalytic reactions. 

Figure 29.8.2
: Illustrations of the Langmuir-Hinshelwood and Eley-Rideal mechanisms for heterogeneous catalysis of bimolecular gas-phase reactions. 

For bimolecular gas-phase reactions, two generally-used mechanisms to explain reactions kinetics are the Langmuir-Hinshelwood and Eley-Rideal mechanisms, shown in Figure 29.8.2
. In the Langmuir-Hinshelwood mechanism, \(\text{A}\) and \(\text{B}\) both adsorb onto the catalyst surface, at which they react to form a product. The reaction mechanism is 

\[\text{A} \left( g \right) + \text{S} \left( s \right) \overset{k_1}{\underset{k_{-1}}{\rightleftharpoons}} \text{AS} \left( s \right) \nonumber \]

\[\text{B} \left( g \right) + \text{S} \left( s \right) \overset{k_2}{\underset{k_{-2}}{\rightleftharpoons}} \text{BS} \left( s \right) \nonumber \]

\[\text{AS} \left( s \right) + \text{BS} \left( s \right) \overset{k_3}{\rightarrow} \text{P} \nonumber \]

The rate law for the Langmuir-Hinshelwood mechanism can be derived in a similar manner to that for unimolecular catalytic reactions by assuming that the total number of active sites on the catalyst surface is fixed. In the Eley-Rideal mechanism, only one species adsorbs onto the catalyst surface. An example of such a reaction is the partial oxidation of ethylene into ethylene oxide, as shown in Figure 29.8.3
. In this reaction, diatomic oxygen adsorbs onto the catalytic surface where it reacts with ethylene molecules in the gas phase. 

The reactions for the Eley-Rideal mechanism can be written as 

\[\text{A} \left( g \right) + \text{S} \left( s \right) \overset{k_1}{\underset{k_{-1}}{\rightleftharpoons}} \text{AS} \left( s \right) \nonumber \]

\[\text{AS} \left( s \right) + \text{B} \left( g \right) \overset{k_2}{\rightarrow} \text{P} \left( g \right) + \text{S} \left( s \right) \nonumber \]

Figure 29.8.3
: Illustrations of the reaction mechanism for the partial oxidation of ethylene to ethylene oxide. [Reproduced from Kilty, PA and WMH Sacthler. Catal. Rev., 10, 1]

Assuming that \(k_{-1} \gg k_1\), we can apply a steady-state approximation to species \(\text{AS}\): 

\[\dfrac{d \left[ \text{AS} \right]}{dt} = 0 = k_1 \left[ \text{A} \right] \left[ \text{S} \right] - k_{-1} \left[ \text{AS} \right]_{ss} - k_2 \left[ \text{AS} \right]_{ss} \left[ \text{B} \right]  \nonumber \]

As in the case of unimolecular catalyzed reactions, we can express the concentrations of \(\text{AS}\) and \(\text{S}\) in terms of a fraction of the total number of active sites, \(\text{S}_0\) and rewrite the above equation as 

\[0 = k_1 \left[ \text{A} \right] \left( 1 - \theta \right) \left[ \text{S} \right]_0 - k_{-1} \left[ \text{S} \right]_0 - k_2 \theta \left[ \text{S} \right]_0 \left[ \text{B} \right]  \nonumber \]

Solving for \(\theta\) yields 

\[\theta = \dfrac{k_1 \left[ \text{A} \right]}{k_1 \left[ \text{A} \right] + k_{-1} + k_2 \left[ \text{B} \right]}  \nonumber \]

Furthermore, if \(k_2 \ll k_1\) and \(k_{-1}\), we can simplify \(\theta\) to 

\[\theta = \dfrac{k_1 \left[ \text{A} \right]}{k_1 \left[ \text{A} \right] + k_{-1}}  \nonumber \]

The rate of production of \(\text{P}\) can be expressed as 

\[\dfrac{d \left[ \text{P} \right]}{dt} = k_2 \left[ \text{AS} \right]_{ss} \left[ \text{B} \right] = k_2 \theta \left[ \text{S} \right]_0 \left[ \text{B} \right] = \dfrac{k_1 k_2 \left[ \text{A} \right]}{k_1 \left[ \text{A} \right] + k_{-1}} \left[ \text{S} \right]_0 \left[ \text{B} \right]  \nonumber \]

We can also write the above expression in terms of the equilibrium constant, \(K\), which is equal to\(k_1/k_{-1}\) 

\[\dfrac{d \left[ \text{P} \right]}{dt} = K k_2 \left[ \text{B} \right] \dfrac{K \left[ \text{A} \right]}{K \left[ \text{A} \right] + 1}  \nonumber \]

## Contributors and Attributions

    
- Mark Tuckerman   (  New York University  )


## 29.9: The Michaelis-Menten Mechanism for Enzyme Catalysis
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/29%3A_Chemical_Kinetics_II-_Reaction_Mechanisms/29.09%3A_The_Michaelis-Menten_Mechanism_for_Enzyme_Catalysis

Enzymes are biological catalysts and functional proteins. Enzymes contain specificity in its protein structure in order to have its specialized function. It usually contains more than one subunit and they are critical to sustain life. Enzymes can increase the chemical reactions in living cells. However, enzymes are not consumed in the reaction and their main function is to assist in bringing the substrates together so they can undergo normal reaction faster.

The first enzyme was found in the process of fermentation in milk and alcohol during the nineteenth century. Later in the early 1830s, the term enzyme was used to replace the term ferment. Some scientists believe that ferments must contain living cells and some think ferments could be non-living cells. Finally, in the 1920s, Sumner purified the structure of enzyme and then properties of enzyme then was more clearly understood. Until today, enzymes are still the popular research field that many people are subject to study.

## Michaelis-Menten Kinetics

In biological systems, enzymes act as catalysts and play a critical role in accelerating reactions, anywhere from \(10^3\) to \(10^{17}\) times faster than the reaction would normally proceed. Enzymes are high-molecular weight proteins that act on a substrate, or reactant molecule, to form one or more products. In 1913, Leonor Michaelis and Maude Menten proposed the following reaction mechanism for enzymatic reactions: 

\[\text{E} + \text{S} \overset{k_1}{\underset{k_{-1}}{\rightleftharpoons}} \text{ES} \overset{k_2}{\rightarrow} \text{E} + \text{P} \nonumber \]

where \(\text{E}\) is the enzyme, \(\text{ES}\) is the enzyme-substrate complex, and \(\text{P}\) is the product. In the first step, the substrate binds to the active site of the enzyme. In the second step, the substrate is converted into the product and released from the substrate. For this mechanism, we can assume that the concentration of the enzyme-substrate complex, \(\text{ES}\), is small and employ a steady-state approximation: 

\[\dfrac{d \left[ \text{ES} \right]}{dt} = k_1 \left[ \text{E} \right] \left[ \text{S} \right] - k_{-1} \left[ \text{ES} \right]_{ss} - k_2 \left[ \text{ES} \right]_{ss} \approx 0 \label{Eq22}        \]

Furthermore, because the enzyme is unchanged throughout the reaction, we express the total enzyme concentration as a sum of enzyme and enzyme-substrate complex: 

\[\left[ \text{E} \right]_0 = \left[ \text{ES} \right] + \left[ \text{E} \right] \label{Eq23}        \]

Plugging Equation \(\ref{Eq23}\) into Equation \(\ref{Eq22}\), we obtain 

\[0 = k_1 \left( \left[ \text{E} \right]_0 - \left[ \text{ES} \right]_{ss} \right) \left[ \text{S} \right] - k_{-1} \left[ \text{ES} \right]_{ss} + k_2 \left[ \text{ES} \right]_{ss} \label{Eq24}        \]

Solving for \(\left[ \text{ES} \right]_{ss}\) 

\[\left[ \text{ES} \right]_{ss} = \dfrac{k_1 \left[ \text{E} \right]_0 \left[ \text{S} \right]}{k_1 \left[ \text{S} \right] + k_{-1} + k_2} = \dfrac{\left[ \text{E} \right]_0 \left[ \text{S} \right]}{\left[ \text{S} \right] + \dfrac{k_{-1} + k_2}{k_1}} \label{Eq25}        \]

We can then write the reaction rate of the product as 

\[\dfrac{d \left[ \text{P} \right]}{dt} = k_2 \left[ \text{ES} \right]_{ss} = \dfrac{k_2 \left[ \text{E} \right]_0 \left[ \text{S} \right]}{\left[ \text{S} \right] + \dfrac{k_{-1} + k_2}{k_1}} = \dfrac{k_2 \left[ \text{E} \right]_0 \left[ \text{S} \right]}{\left[ \text{S} \right] + K_M} \label{Eq26}        \]

where \(K_M\) is the Michaelis constant. Equation \(\ref{Eq26}\) is known as the Michaelis-Menten equation. The result for Michaelis-Menten kinetics equivalent to that for a unimolecular gas phase reaction catalyzed on a solid surface. In the limit where there is a large amount of substrate present \(\left( \left[ \text{S} \right] \gg K_M \right)\) Equation \(\ref{Eq26}\) reduces to 

\[\dfrac{d \left[ \text{P} \right]}{dt} = r_\text{max} = k_2 \left[ \text{E} \right]_0 \label{Eq27}        \]

which is a \(0^{th}\) order reaction, since \(\left[ \text{E} \right]_0\) is a constant. The value \(k_2 \left[ \text{E} \right]_0\) represents the maximum rate, \(r_\text{max}\), at which the enzymatic reaction can proceed. The rate constant, \(k_2\), is also known as the turnover number, which is the number of substrate molecules converted to product in a given time when all the active sites on the enzyme are occupied. Figure 29.9.4
 displays the dependence of the reaction rate on the substrate concentration, \(\left[ \text{S} \right]\). This plot is known as the Michaelis-Menten plot. Examining the figure, we can see that the reaction rate reaches a maximum value of \(k_2 \left[ \text{E} \right]_0\) at large values of \(\left[ \text{S} \right]\). 

Figure 29.9.4
: Rate dependence on substrate concentration for an enzymatic reaction. 

Another commonly-used plot in examining enzyme kinetics is the Lineweaver-Burk plot, in with the inverse of the reaction rate, \(1/r\), is plotted against the inverse of the substrate concentration \(1/\left[ \text{S} \right]\). Rearranging Equation \(\ref{Eq26}\), 

\[\dfrac{1}{r} = \dfrac{K_M + \left[ \text{S} \right]}{k_2 \left[ \text{E} \right]_0 \left[ \text{S} \right]} = \dfrac{K_M}{k_2 \left[ \text{E} \right]_0} \dfrac{1}{\left[ \text{S} \right]} + \dfrac{1}{k_2 \left[ \text{E} \right]_0} \label{Eq28}        \]

The Lineweaver-Burk plot results in a straight line with the slope equal to \(K_M/k_2 \left[ \text{E} \right]_0\) and \(y\)-intercept equal to \(1/k_2 \left[ \text{E} \right]_0\).

## Contributors and Attributions

    
- Mark Tuckerman   (  New York University  )
