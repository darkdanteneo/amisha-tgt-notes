# 30: Gas-Phase Reaction Dynamics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics


## 30.1: The Rate of Bimolecular Gas-Phase Reaction Can Be Estimated Using Hard-Sphere Collision Theory and an Energy-Dependent Reaction Cross Section
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.01%3A_The_Rate_of_Bimolecular_Gas-Phase_Reaction_Can_Be_Estimated_Using_Hard-Sphere_Collision_Theory_and_an_Energy-Dependent_Reaction_Cross_Section

## Collision Frequency using the Hard Sphere Model

For the bimolecular gas-phase reaction

\[ \ce{Q(g) \, + \, B(g) \rightarrow products} \nonumber \]

the reaction rate is

\[ \text{rate} = -\dfrac{d[Q]}{dt} = k[Q][B] \nonumber \]

If it is assumed that every collision between Q and B particles results in products, the rate at which molecules collide is equal to the frequency of collisions per unit volume, \(Z_{QB}\) (Equation 27.6.4)

\[\text{rate} = Z_{QB} = \sigma_{QB} \langle v_r \rangle \rho_Q \rho_B \label{30.1.1} \]

Also known as the collision frequency, \(Z_{QB}\), has units of molecules per volume per time, molecules·m-3·s-1. It is possible to obtain a rough estimate of the value of the rate constant, k, from the collision frequency.

Equation \(\ref{30.1.1}\) shows the rate on a molecular scale. Generally, \(Z_{QB}\) is divided by Avogadro's number, \(N_0\), to obtain the collision frequency on a molar scale

\[ \text{rate} = -\dfrac{d[Q]}{dt} = \dfrac{Z_{QB}}{N_0} = \dfrac{\sigma_{QB} \langle v_r \rangle}{N_0} \rho_Q \rho_B \nonumber \]

To convert the number densities to molar concentrations, we need to realize that

\[\dfrac{\rho_Q}{N_0} = [Q] \nonumber \]

then

\[ -\dfrac{d[Q]}{dt} = \dfrac{Z_{QB}}{N_0} = \dfrac{\sigma_{QB} \langle v_r \rangle}{N_0} (N_0[Q])(N_0[B]) \nonumber \]

\[ -\dfrac{d[Q]}{dt} = \dfrac{Z_{QB}}{N_0} = N_0\sigma_{QB} \langle v_r \rangle [Q][B] \nonumber \]

\[ -\dfrac{d[Q]}{dt} = \dfrac{Z_{QB}}{N_0} = N_0 \sigma_{QB} \sqrt{\dfrac{8k_{B}T}{\pi\mu_{QB}}} [Q][B] \nonumber \]

Thus

\[Z_{QB} = N_0^2\sigma_{QB} \sqrt{\frac{8k_BT}{\pi\mu_{QB}}} [Q][B] \nonumber \]

and

\[k = N_0\sigma_{QB}\sqrt{\dfrac{8k_{B}T}{\pi\mu_{QB}}} \nonumber \]

where:

    
- \(\langle v_r \rangle\) is the mean relative speed of molecules, which is equal to \(\sqrt{\dfrac{8k_{B}T}{\pi\mu_{QB}}}\)
    
- \(\rho_Q\) and \(\rho_B\) are the number densities of Q molecules and B molecules
    
- N Q  and N B  are the numbers of Q molecules and B molecules
    
- \(\sigma_{QB}\) is the averaged sum of the  collision cross sections  of molecules Q and B, \(\sigma_{QB} = \pi \left (\dfrac{d_Q + d_B}{2} \right)^2 \). The collision cross section represents the collision region presented by one molecule to another. \(\sigma_{QB}\) is often written as \(\pi d_{QB}^2\).

The units of \(\sigma\) are \(m^2\), the units of \(N_0\) are \(\text{mole}^{-1}\), and the units of \(\langle v_r \rangle \) are \(\dfrac{m}{s}\). Thus, the units of k are \(\dfrac{m^3}{\text{mole}·s}\)

As noted earlier, using this hard-sphere collision theory value for the rate constant is a rough estimate, mainly because the temperature dependence of k is improperly represented in the hard-sphere collision theory prediction. The next sections will describe an initial attempt to correct that error.

## Successful Collisions

For a successful collision to occur, the reactant molecules must collide with enough kinetic energy to overcome the repulsions of the electron clouds and to break the existing bonds. To take the energy dependence of a successful collision into account, we will introduce a new reaction cross-section, \(\sigma_r (v_r)\), which takes into account the speed of the reactants. Thus

\[k(v_r) = v_r\sigma_r(v_r) \nonumber \]

The rate constant can be calculated by averaging over a distribution of all speeds, \(f(v_r) \)

\[ k=\int_0^\infty k(v_r)f(v_r)dv_r = \int_0^\infty v_rf(v_r)dv_r\sigma_r(v_r) \label{30.1.2} \]

From equation 27.7.4, we know that \(v_rf(v_r)dv_r\) is

\[ v_rf(v_r)dv_r = \left(\dfrac{\mu}{k_BT} \right)^{3/2} \left(\dfrac{2}{\pi} \right)^{1/2} v_r^3e^{-\mu v_r^2/2k_BT} dv_r \label{30.1.3} \]

Equation \(\ref{30.1.3}\) presents the rate constant as a function of speed. If we want to compare this version of \( k\) with the common, Arrhenius form of \(k \), the dependent variable must be changed from relative speed to relative kinetic energy, \(E_r \). The relationship is

\[ E_r = \dfrac{1}{2} \mu v_r^2 \, \text{which rearranges to} \, v_r = \left(\dfrac{2E_r}{\mu} \right)^{1/2} \nonumber \]

Thus,

\[ dv_r = \left(\dfrac{1}{2 \mu E_r} \right)^{1/2} dE_r \nonumber \]

Substituting \(v_r\) and \(dv_r\) into equation \(\ref{30.1.3}\) gives

\[ v_rf(v_r)dv_r = \left(\dfrac{\mu}{k_BT} \right)^{3/2} \left(\dfrac{2}{\pi} \right)^{1/2} \left(\dfrac{2E_r}{\mu} \right)^{3/2} e^{-E_r/k_BT} \left(\dfrac{1}{2 \mu E_r} \right)^{1/2} dE_r \nonumber \]

Substituting this equation into equation \(\ref{30.1.2}\) and simplifying gives

\[ k = \left(\dfrac{2}{k_BT} \right)^{3/2} \left(\dfrac{1}{\mu\pi}\right)^{1/2} \int_0^{\infty} dE_r E_r e^{-E_r/k_BT} \sigma_r(E_r) \label{30.1.4} \]

We can then assume that the energy dependent reaction cross section \(\sigma_r(E_r)\) will include only those molecules which undergo effective collisions with a kinetic energy that is greater than or equal to a minimum sufficient energy, \(E_0\). Thus \(\sigma_r(E_r)\) is equal to 0 if \(E_r < E_0\) and is equal to \(\sigma_{QB}\) if \(E_r \geq E_0\).

Thus we integrate from \(E_0\) to \(\infty\) using the known integral \(\int{xe^{ax}dx} = a^{-2}e^{ax}(ax - 1)\),

\[ k = \left(\dfrac{2}{k_BT} \right)^{3/2} \left(\dfrac{1}{\mu\pi}\right)^{1/2} \int_{E_0}^{\infty} dE_r E_r e^{-E_r/k_BT} \sigma_{QB} \nonumber \]

\[= \left(\dfrac{8k_BT}{\mu\pi}\right)^{1/2} \sigma_{QB} e^{-E_0/k_BT} \left(1 + \dfrac{E_0}{k_BT}\right) \nonumber \]

\[ = \langle v_r \rangle\sigma_{QB} e^{-E_0/k_BT} \left(1 + \dfrac{E_0}{k_BT}\right) \nonumber \]

This model results in a value for k that takes into account the temperature and a minimum energy requirement to determine the fraction of successful collisions. However, it is not yet equivalent to the Arrhenius equation, in which \(k\) is proportional to \( e^{-E_0/k_BT} \) and not \(e^{-E_0/k_BT} \left(1 + \dfrac{E_0}{k_BT}\right) \).

## References

Atkins, Peter and Julio de Paula. Physical Chemistry for the Life Sciences. 2006. New York, NY: W.H. Freeman and Company.

## Contributor

    
- Tom Neils, Grand Rapids Community College


## 30.2: A Reaction Cross Section Depends Upon the Impact Parameter
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.02%3A_A_Reaction_Cross_Section_Depends_Upon_the_Impact_Parameter

In the previous section, it was assumed that all collisions with sufficient energy would lead to a reaction between the Q and B particles. This is an unrealistic assumption because not all collisions occur with a proper alignment of the particles as shown in Figure \(\PageIndex{1}\).

Figure \(\PageIndex{1}\) In the top collision, the particles collide head-on, and thus all of the kinetic energy can be used to overcome electron-electron repulsion and to break bonds. In the bottom collision, the particles collide with a glancing blow so that only part of the kinetic energy is contributed to the reaction process. With collisions involving larger, more complex molecules, there is often a specific molecular orientation required for an effective collision. (CC BY-NC; Ümit Kaya via LibreTexts)

Thus, the energy-dependent reaction cross-section,\(\sigma_r(E_r)\), introduced previously is inaccurate and must be modified to take into account the inefficient collisions. One modification is to employ the line-of-centers (loc) model for \(\sigma_r(E_r)\). This model incorporates the angle of collision relative to the line drawn between the centers of the two colliding particles, as shown in Figure \(\PageIndex{2}\).

Figure \(\PageIndex{2}\): This figure shows the geometry of the collision between two particles. The particle velocities are \(\vec{v}_Q \) and \(\vec {v}_B\). The distance between the paths traveled by the two particle centers is \(b\). (CC BY-NC; Ümit Kaya via LibreTexts)

In this model, and effective collision occurs when \(E_{loc} > E_0 \) where \(E_{loc}\) takes into account the fact that all particle collisions are not head-on collisions. If we define vr as the relative velocity of approach of particles Q and B, then vr = \(\vec{v}_Q-\vec{v}_B\). The relative kinetic energy, \(E_r\), is then \(\dfrac{1}{2}\mu v_r^2 \). From Figure \(\PageIndex{2}\) we can see that the fraction of \(E_r\) that can be applied to the collision, (\(E_{loc})\), is dependent upon \(b\), the impact parameter, which is the perpendicular distance between the extrapolated paths traveled by the centers of the particles before the collision occurs. If \(b\) is 0, then \(E_{loc}\) = \(E_r\), but for any other value of \(b\), \(E_{loc}\) < \(E_r\). If \(b\) is greater than the sum of the radii of Q and B, the particles will not collide, and \(E_{loc}\) = 0. The calculation for determining the exact relationship between the \(\sigma_r(E_r)\) and \(E_r\) for this line of center model rather complicated, but the result is that \(\sigma_r(E_r)\) is equal to 0 if \(E_r < E_0\) and is equal to \(\sigma_{QB} \left( 1 - \dfrac{E_0}{E_r} \right) \) if \(E_r \geq E_0\).

When compared to the simple hard-sphere collision theory, we see that

\[\sigma_r(E_r) = \sigma_{QB} \, \text {if} \, E_r \geq E_0 \, (\text{hard-sphere theory}) \label{30.2.1}        \]

\[\sigma_r(E_r) = \sigma_{QB} \left( 1 - \dfrac{E_0}{E_r} \right) \, \text {if} \, E_r \geq E_0 \, (\text{line of centers theory}) \label{30.2.2}        \]

If we substitute Equation \(\ref{30.2.2}\) into Equation \(30.1.4\) we get

\[ \begin{align*} k &= \left(\dfrac{2}{k_BT} \right)^{3/2} \left(\dfrac{1}{\mu\pi}\right)^{1/2} \int_{E_0}^{\infty} dE_r E_r e^{-E_r/k_BT} \sigma_{QB} \left( 1 - \dfrac{E_0}{E_r} \right) \\[4pt] &= \left(\dfrac{8k_BT}{\mu\pi}\right)^{1/2} \sigma_{QB} e^{-E_r/k_BT} \\[4pt] &= \langle v_r \rangle\sigma_{QB} e^{-E_r/k_BT} \end{align*} \]

When compared to the simple hard-sphere collision theory, we see that

\[\begin{align*} k &= \langle v_r \rangle\sigma_{QB} e^{-E_r/k_BT} \left(1 + \dfrac{E_0}{k_BT}\right) (\text{hard-sphere theory}) \\[4pt] &= \langle v_r \rangle\sigma_{QB} e^{-E_r/k_BT} (\text{line of centers theory})\end{align*} \]

The line of centers theory expresses \(k\) in the same terms as the Arrhenius equation, yet experimental values of \(k\) still differ from those predicted by the line of centers model. The errors come about because \(\sigma_r(E_r)\) is not accurately described by \(\sigma_{QB} \left( 1 - \dfrac{E_0}{E_r} \right) \). More work needs to be done to improve the model for describing \(A\), the Arrhenius factor.


## 30.3: The Rate Constant for a Gas-Phase Chemical Reaction May Depend on the Orientations of the Colliding Molecules
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.03%3A_The_Rate_Constant_for_a_Gas-Phase_Chemical_Reaction_May_Depend_on_the_Orientations_of_the_Colliding_Molecules

In the previous section, the simple hard-sphere model for collisions was modified to take into account the fact that not every collision of particles occurred with sufficient energy to result in a reaction. The line of centers model assumed that all colliding particles were spheres, yet we know that this is definitely not the case. Thus, we need to modify the collision model to factor in the orientation of non-spherical particles. Figure \(\PageIndex{1}\) shows an example of properly oriented particles and an example of improperly oriented molecules.

Figure \(\PageIndex{1}\): (top) Molecules colliding with the correct orientation that leads to a successful reaction. (bottom) Molecules colliding in two of the many incorrect orientations that do not lead to a reaction. ( CC BY-NC; Ümit Kaya via LibreTexts)

Because proper orientation of colliding molecules is necessary, the hard-sphere collision model overestimates the number of effective collisions. This is one of the factors that leads an incorrect value for \(A\) estimated by the hard-sphere collision model.


## 30.4: The Internal Energy of the Reactants Can Affect the Cross Section of a Reaction
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.04%3A_The_Internal_Energy_of_the_Reactants_Can_Affect_the_Cross_Section_of_a_Reaction

A further modification of our collision model involves including the internal energy of the colliding gas particles. Recall that the internal energy for a polyatomic gas particle includes electronic, vibrational, and, possibly, rotational energy. It is possible for polyatomic molecules to be in a high enough vibrational state that their vibrational energy alone is greater than \(E_0\). Such molecules would not require any additional translational energy to react. Thus, for a constant total energy, the value of \(\sigma_r\) depends on the vibrational and, to a smaller extent, rotational state of the particle. During a collision between reacting particles, energy can be exchanged between the different degrees of freedom of the particle, so we will need to modify our model to take into account these energy exchanges that occur during a collision. We will see in section 30.5 that using a center-of-mass coordinate system to describe the reaction collision will allow us to incorporate internal energy into our model.


## 30.5: A Reactive Collision Can Be Described in a Center-of-Mass Coordinate System
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.05%3A_A_Reactive_Collision_Can_Be_Described_in_a_Center-of-Mass_Coordinate_System

We will apply a center-of-mass coordinate system to the bimolecular reaction of ideal gases

\[\ce{B(g) + Q(g) -> F(g) + G(g)} \nonumber \]

to develop an improved model for reaction kinetics that produces theoretical values that more closely represent experimental results. In this model, the reactant molecules will travel at velocities \(\vec{v}_B\) and \(\vec{v}_Q\) before the collision. The product molecules will travel at velocities \(\vec{v}_F\) and \(\vec{v}_G\) after the collision.

## The Velocity and Kinetic Energy of the Center of Mass

The center of mass of two objects must lie along a straight line drawn between the centers of the two objects. Because the two molecules are heading toward each other, the line between them will be changing in size and can be best represented with the vector, \(\vec{r}\), where \(\vec{r} = \vec{r}_B - \vec{r}_Q\). The pre-reaction center of mass, \(\textbf{R}\) is defined as

\[\textbf{R} = \dfrac{m_B \textbf{r}_B + m_Q \textbf{r}_Q}{M} \nonumber \]

where \(m_B\) and \(m_Q\) are the masses of the individual reactants, and \(M\) is the total mass, \(m_B + m_Q\).

Velocity is \(\dfrac{d\vec{r}}{dt}\), and so the velocity of the center of mass, \(\vec{v}_{cm}\) is

\[\vec{v}_{cm} = \dfrac{m_B \vec{v}_B + m_Q \vec{v}_Q}{M} \nonumber \]

The kinetic energy of the reacting system is

\[\text{KE}_{react} = \dfrac{1}{2}m_Bv_B^2 \, + \, \dfrac{1}{2}m_Qv_Q^2 \nonumber \]

This equation can be rewritten as

\[\text{KE}_{react} = \dfrac{1}{2}Mv_{cm}^2 \, + \, \dfrac{1}{2}\mu v_r^2 \label{30.5.1}        \]

Here, \(\mu\) is the reduced mass and the realtive speed of the colliding particles is \(v_r = |\vec{v}_r| = | \vec{v}_B | - | \vec{v}_Q | \). Because we are assuming we have ideal gases, KEreact is a constant for the center of mass.

## The Reaction

As shown in equation \(\ref{30.5.1}\), the kinetic energy of the moving reactants consists of two parts, one due to the relative motion of the two reactant particles, and one due to the motion of the center of mass. The energy due to the motion of the center of mass will not contribute to the reaction, as will soon be shown. Only the energy due to the relative motion of the reacting molecules \(\frac{1}{2}\mu v_r^2\) will contribute to overcoming the energy barrier of the energy of the reaction. And only a fraction of that energy will contribute because the molecules are not colliding head-on. Figure \(\PageIndex{1}\) gives a view of the progress of the reaction at several times.

Figure \(\PageIndex{1}\): A diagram showing the progress of a reaction collision occurring along the path of the center of mass as time passes. The velocity of the center of mass remains constant at all times. The energy that can be contributed towards the reaction by each reactant particles is the component of its own velocity that is co-linear with the collision direction. As shown by Equation \(\ref{30.5.1}\), this energy contribution of the reacting particles is combined in the term \(\frac{1}{2}\mu v_r^2\). (CC BY-NC; Ümit Kaya via LibreTexts)

### Removing the Center of Mass Term

Once \(\ce{F}\) and \(\ce{G}\) have formed, the post-reaction center of mass, \(\textbf{R}\) is defined as

\[\textbf{R} = \dfrac{m_F \vec{r}_F + m_G \vec{r}_G}{M}\nonumber \]

where \(m_F\) and \(m_G\) are the masses of the individual reactants, and \(M\) is the total mass, \(m_F + m_G\). That means that the velocity of the center of mass, \(\vec{v}_{cm}\) is

\[\vec{v}_{cm} = \dfrac{m_F \vec{v}_F + m_G \vec{v}_G}{M} \nonumber \]

The kinetic energy of the reacting system is

\[\text{KE}_{react} = \dfrac{1}{2}m_Fv_F^2 \, + \, \dfrac{1}{2}m_Gv_G^2 \nonumber \]

This equation can be rewritten as

\[\text{KE}_{react} = \dfrac{1}{2}Mv_{cm}^2 \, + \, \dfrac{1}{2}\mu_P v_{P_r}^2  \nonumber \]

Because the products have different individual masses than the reactants, the reduced mass \(\mu_P \) and the relative speed \(v_{P_r} \nonumber\) of the products must be denoted as having different values from those of the reactants. The total mass is conserved, however, as is \(\vec{v}_{cm}\), the velocity of the center of mass. Because linear momentum must be conserved,

\[m_B\vec{v}_B + m_Q\vec{v}_Q = m_F\vec{v}_F + m_G\vec{v}_G = M\vec{v}_{cm}\nonumber \]

Because mass is conserved and velocity of the center of mass is constant, the energy contribution of the motion of the center of mass is also constant, and thus does not contribute to the kinetic energy used to attain a successful reaction collision.

### Estimating the Total Internal Energy

Using the center of mass model for a reaction, we have found the kinetic energy terms for the reactants, \(\frac{1}{2}\mu v_r^2 \), and products, \(\frac{1}{2}\mu_Pv_{P_r}^2 \). Thus the law of conservation of energy tells us

\[E_{Reactant_{(internal)}} + \dfrac{1}{2}\mu v_r^2 = E_{Product_{(internal)}} + \dfrac{1}{2}\mu_Pv_{P_r}^2 \nonumber \]

This relationship can be rewritten as

\[E_{Reactant_{(internal)}} + E_{Reactant_{(translational)}} = E_{Product_{(internal)}} + E_{Product_{(translational)}} \nonumber \]

or

\[E_{R_{(int)}} + E_{R_{(trans)}} = E_{P_{(int)}} + E_{P_{(trans)}} \nonumber \]

The velocity of the products can be defined based on the laws of conservation of energy and momentum. Unfortunately, the angle between the velocity vector of the reactants \(\vec v_r\) and the velocity vector of the products \(\vec v_{P_r}\)cannot be determined because products molecules can theoretically disperse from the collision in any direction.


## 30.6: Reactive Collisions Can be Studied Using Crossed Molecular Beam Machines
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.06%3A_Reactive_Collisions_Can_be_Studied_Using_Crossed_Molecular_Beam_Machines

Crossed molecular beam experiments are chemical experiments where two beams of atoms or molecules are collided together to study the dynamics of the chemical reaction. These experiments can detect individual reactive collisions as well as determine the distribution of velocities and the scattering angle of the reaction products.[1]

## Technique

In a crossed molecular beam apparatus, two collimated beams of gas-phase atoms or molecules, each dilute enough to ignore collisions within each beam, intersect in a vacuum chamber, as shown in Figure \(\PageIndex{1a}\). The direction and velocity of the resulting product molecules are then measured. These data are frequently coupled with mass spectrometric data to yield information about the partitioning of energy among translational, rotational, and vibrational modes of the product molecules.[2]

Figure \(\PageIndex{1}\) a) A schematic diagram of a crossed molecular beam apparatus. The two molecular beams, each containing particles of a single reactant species, intersect at the collision region. The product particles travel away from the collision region. A mass spectrometer with a moveable inlet is used to detect the product particles. b) A schematic diagram of a supersonic molecular beam source. ( CC BY-NC; Ümit Kaya via LibreTexts)

## History

The crossed molecular beam technique was developed by Dudley Herschbach and Yuan T. Lee, for which they were awarded the 1986 Nobel Prize in Chemistry.[3] While the technique was demonstrated in 1953 by Taylor and Datz of Oak Ridge National Laboratory,[4] Herschbach and Lee refined the apparatus and began probing gas-phase reactions in unprecedented detail.

Early crossed beam experiments investigated alkali metals such as potassium, rubidium, and cesium. When the scattered alkali metal atoms collided with a hot metal filament, they ionized, creating a small electric current. Because this detection method is nearly perfectly efficient, the technique was quite sensitive.[2] Unfortunately, this simple detection system only detects alkali metals. New techniques for detection were needed to analyze main group elements.

Detecting scattered particles through a metal filament gave a good indication of angular distribution but has no sensitivity to kinetic energy. In order to gain insight into the kinetic energy distribution, early crossed molecular beam apparatuses used a pair of slotted disks placed between the collision center and the detector. By controlling the rotation speed of the disks, only particles with a certain known velocity could pass through and be detected.[2] With information about the velocity, angular distribution, and identity of the scattered species, useful information about the dynamics of the system can be derived.

Later improvements included the use of quadrupole mass filters to select only the products of interest,[5] as well as time-of-flight mass spectrometers to allow easy measurement of kinetic energy. These improvements also allowed the detection of a vast array of compounds, marking the advent of the "universal" crossed molecular beam apparatus.

The inclusion of supersonic nozzles (figure \(\PageIndex{1b}\)) to collimate the gases expanded the variety and scope of experiments, and the use of lasers to excite the beams (either before impact or at the point of reaction) further broadened the applicability of this technique.[2]

## References

Wikipedia contributors. (2020, October 16). Crossed molecular beam. In Wikipedia, The Free Encyclopedia. Retrieved 01:21, September 24, 2021, from https://en.Wikipedia.org/w/index.php?title=Crossed_molecular_beam&oldid=983809904

1. Lee, Y. T. (1987). "Molecular Beam Studies of Elementary Chemical Processes". Science. 236 (4803): 793-8. Bibcode:1987Sci...236..793T. doi:10.1126/science.236.4803.793. PMID 17777849. S2CID 45603806

2. Herschbach, D. Nobel Lecture, Dec. 8, 1986

3. Nobel Foundation Archived July 18, 2006, at the Wayback Machine

4. Taylor, E. H.; Datz, S. (1955). "Study of Chemical Reaction Mechanisms with Molecular Beams. The Reaction of K with HBr*". J. Chem. Phys. 23 (9): 1711. Bibcode:1955JChPh..23.1711T. doi:10.1063/1.1742417

5. Miller, W. B.; Safron, S. A.; Herschbach, D. R. (1967). "Exchange reactions of alkali atoms with alkali halides: a collision complex mechanism". Discuss. Faraday Soc. 44: 108–122. doi:10.1039/DF9674400108


## 30.7: Reactions Can Produce Vibrationally Excited Molecules
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.07%3A_Reactions_Can_Produce_Vibrationally_Excited_Molecules

As shown at the end of section 30.5, using the center of mass reaction model allows us to state that

\[E_{R_{(int)}} + E_{R_{(trans)}} = E_{P_{(int)}} + E_{P_{(trans)}} \label{30.7.1}        \]

where \(E_{R_{(int)}}\) and \(E_{P_{(int)}}\) represent the rotational, vibrational, and electronic energies collectively described as the internal energy of the reactants and the products, respectively. If we apply equation \(\ref{30.7.1}\) to the well-studied gas-phase reaction

\[\ce{F(g) + D_2(g) -> DF(g) + D(g)} \nonumber \]

we can discuss the distribution of a fixed total collision energy between \(E_{P_{(int)}}\) and \(E_{P_{(trans)}}\). Specifically, if we assume that \(\ce{F(g)}\) and \(\ce{D(g)}\) are in their ground electronic states, that \(\ce{D2(g)}\) is in its ground rotational, vibrational, and electronic states, and that \(\ce{DF(g)}\) is in its ground rotational and electronic states, we can focus on the possible vibrational states of the \(\ce{DF(g)}\) that can be populated. Figure \(\PageIndex{1}\) shows the potential energy curve of the process that is described below.

Figure \(\PageIndex{1}\): The potential energy diagram for the reaction \(\ce{F(g) + D_2(g) -> DF(g) + D(g)} \).  ( CC BY-NC; Ümit Kaya via LibreTexts)

Expanding Equation \ref{30.7.1} to describe this assumed process, we get

\[E_{R_{(rot)}} + E_{R_{(vib)}} + E_{R_{(elec)}} + E_{R_{(trans)}} = E_{P_{(rot)}} + E_{P_{(vib)}} + E_{P_{(elec)}} + E_{P_{(trans)}} \label{30.7.2}        \]

Let's assume that \(\ce{D2}\) and \(\ce{DF}\) are harmonic oscillators with \(\tilde{\nu}_{D_2}\) = 2990 cm-1 and \(\tilde{\nu}_{DF}\) = 2907 cm-1 .

If D2 and DF are in their ground electronic states, then \(E_{R_{(elec)}} = -D_e(D_2)\) and \(E_{P_{(elec)}} = -D_e(DF)\). From experiments, we know that

\[-D_e(DF) - (-D_e(D_2)) = -140 kJ/mol \nonumber \]

We also know from experiments, that the activation energy for this reaction is about 6 kJ/mol1, so if we assume that the relative translational energy of the reactants is 7.1 kJ/mol, they will have sufficient energy to overcome the activation energy barrier.

With these data, we can write Equation \(\ref{30.7.2}\) as

\[0 + E_{R_{(vib)}} - D_e(D_2) + 7.1 \dfrac{kJ}{mol} = 0 + E_{P_{(vib)}} - D_e(DF) + E_{P_{(trans)}} \nonumber \]

then

\[E_{R_{(vib)}} + 7.1 \dfrac{kJ}{mol} = E_{P_{(vib)}} + (-D_e(DF) - (-D_e(D_2)) + E_{P_{(trans)}} \nonumber \]

then

\[E_{R_{(vib)}} + 7.1 \dfrac{kJ}{mol} = E_{P_{(vib)}} - 140 \dfrac{kJ}{mol} + E_{P_{(trans)}}\nonumber \]

Because \(\ce{D2}\) is in its ground vibrational state, \(E_{R_{(vib)}} = \dfrac{1}{2}h\nu_{D_2} = 17.9 \dfrac{kJ}{mol}\)

Putting this altogether,

\[17.9 \dfrac{kJ}{mol} + 140 \dfrac{kJ}{mol} + 7.1 \dfrac{kJ}{mol} - E_{P_{(vib)}} = E_{P_{(trans)}} \nonumber \]

\[165 \dfrac{kJ}{mol} - E_{P_{(vib)}} = E_{P_{(trans)}} \label{30.7.3}        \]

Equation \(\ref{30.7.3}\) tells us that the reaction will occur only if \(E_{P_{(vib)}}\) is less than 165 kJ/mol because \(E_{P_{(trans)}}\) must be a positive value.

If \(\ce{DF(g)}\) is a harmonic oscillator, then

\[\begin{align*} E_{P_{(vib)}} &= \left( v + \dfrac{1}{2} \right) h\nu_{DF} \\[4pt] &= \left( v + \dfrac{1}{2} \right)(34.8\, kJ/mol) < 165\, kJ/mol \end{align*} \]

Vibrational states, \(v\) = 0, 1, 2, 3, and 4 will result in \(E_{P_{(vib)}}\) \(\leq\) 165 kJ/mol. Thus \(\ce{DF(g)}\) molecules in these five vibrational states will be produced by the reaction. Note that under these set of assumptions, the \(\ce{DF}\) molecules produced in different vibrational states will have correspondingly different \(E_{P_{(trans)}} \).

1Average of experimental Ea values listed at https://kinetics.nist.gov/kinetics/ accessed 9/22/2021


## 30.8: The Velocity and Angular Distribution of the Products of a Reactive Collision
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.08%3A_The_Velocity_and_Angular_Distribution_of_the_Products_of_a_Reactive_Collision

## Calculation of the speed distribution for DF molecules based upon the vibrational state of the molecule

This section describes how data from crossed molecular beam experiments allow us to describe the velocity and angular distribution of particles produced by the simple bi-molecular collision

\[\ce{F(g) + D_2(g) -> DF(g) + D(g)} \label{react1}        \]

As noted in the previous section, the internal vibrational energy of the products will affect the velocity and distribution because if \(\ce{DF(g)}\) is a harmonic oscillator, then

\[E_{P_{(trans)}} + E_{P_{(vib)}} = 165 \dfrac{kJ}{mol} \nonumber \]

and

\[E_{P_{(vib)}} = \left( v + \dfrac{1}{2} \right)(34.8 \dfrac{kJ}{mol}) \nonumber \]

Thus

\[\begin{align} E_{P_{(trans)}} + E_{P_{(vib)}} &= \dfrac{1}{2}\mu_Pv_{P_r} + \left( v + \dfrac{1}{2} \right)\left(34.8 \dfrac{kJ}{mol}\right) \nonumber \\[4pt] &= 165 \dfrac{kJ}{mol} \label{30.8.1} \end{align}        \]

The reduced mass of the products \(\mu_P\) is

\[\dfrac{(21.01 \, g/mol)(2.014 \, g/mol)}{21.01 \, g/mol + 2.014 \, g/mol} = 1.84 \, g/mol = 0.00184 \, kg/mol \nonumber \]

so that solving for the product velocity in Equation \(\ref{30.8.1}\) for \(v_{P_r}\) gives

\[v_{P_r} = \sqrt{\left(\dfrac{2}{0.00184 \, kg/mol}\right) \left(1.65 \times 10^5 \, \dfrac{J}{mol} - \left(v + \dfrac{1}{2}\right)(3.48 \times 10^4) \dfrac{J}{mol} \right) } \nonumber \]

It can be shown that the corresponding relative velocity of the \(\ce{DF}\) molecule and the center of mass,\(|\vec v_{DF} - \vec v_{cm} |\), is equal to \(\dfrac{m_D}{M}v_{P_r}\) for this reaction, with \(M = m_{D_2} + m_F\). Table \(\PageIndex{1}\) shows the values of \(v_{P_r}\) and \(|\vec v_{DF} - \vec v_{cm} |\) for vibrational states \(v = 0-4\).

    Table \(\PageIndex{1}\)
     | 
        

             | Vibrational state, \(v\)
             | relative velocity of the products, \( v_{P_r}\) in m/s
             | \(|\vec v_{DF} - \vec v_{cm} |\), in m/s
        
    
    
        

             | 0
             | 12,700
             | 1111
        
        

             | 1
             | 11,100
             | 971
        
        

             | 2
             | 9270
             | 811
        
        

             | 3
             | 6930
             | 606
        
        

             | 4
             | 3200
             | 280
        
    

## Analysis of Crossed Molecular Beam Data

This link takes you to the 1986 Nobel Prize acceptance lecture of Yuan Tseh Lee, in which he describes the crossed molecular beam studies that his group carried out on the reaction \ref{react1}. On page 3 of the lecture, you will see a center-of-mass velocity flux contour map for the reaction. This map measures the speed distribution and the angular dispersion distribution as a result of collisions between one \(D_2\) molecule approaching from the left and one F atom approaching from the right. Moving away from the center of the graph in any direction represents an increase in speed. The dashed line circles represent the maximum speed that a molecule in that given vibrational state can obtain. Notice that the highest vibrational state is closest to the nucleus. Thus, the map is consistent with theory, which claims that as the vibrational energy increases, the translational energy decreases.

The contour areas on the map represent a constant number of DF(g) molecules. The more closely spaced the contour lines, the greater the number of \(\ce{DF(g)}\) molecules with that velocity in that vibrational state. An estimate of the population distribution is that roughly half the molecules are in the \(v = 3\) state, roughly 25% of the molecules occupy the \(v = 2\) state, and roughly 25% of the molecules occupy the \(v = 4\) state. Very few molecules occupy the \(v = 0\) or \(v = 1\) states. The fact that there are molecules with velocities between the dashed lines shows that these \(\ce{DF}\) molecules are in various rotational states within each vibrational state. If \(E_{rot}\) = 0 and \(J = 0\), the molecular velocity distribution would be centered on each dashed line. But because these molecules do exist in various rotational states, their \(E_{rot}\) is greater than 0, and their translational energy is in between the energies of those molecules in rotational ground states. The distribution of vibrational states among the \(\ce{DF}\) product molecules more closely resembles a normal distribution (i.e., Gaussian-like) than a Boltzmann distribution.

##### Example \(\PageIndex{1}\)

Determine the populations of the five lowest vibrational states of \(\ce{DF}(v)\) relative to \(\ce{DF}(v=3)\), assuming that the distribution is in thermal equilibrium at 298 K. You can assume that the \(\ce{DF}\) molecules act as harmonic oscillators with \(\tilde{v_{DF}}\) = 2907 cm-1.

###### Solution

If the \(\ce{DF(g)}\) molecules are in thermal equilibrium, the population of vibrational states will follow a Boltzmann distribution. Therefore,

\[N(v) = \Large{e}^{\small{-\dfrac{(v + 1/2)h\nu_{DF}}{k_BT}}}\nonumber \]

and

\[N(v =3) = \Large{e}^{\small{-\dfrac{(3 + 1/2)h\nu_{DF}}{k_BT}}}\nonumber \]

so

\[\dfrac{N(v)}{N(v=3)} = \Large{e}^{\small{-\dfrac{(v -3)h\nu_{DF}}{k_BT}}}\nonumber \]

     | 
        

             | \(v\)
             | \(\dfrac{N(v)}{N(v=3)}\)
        
    
    
        

             | 0
             | 2.03 x 1018
        
        

             | 1
             | 1.60 x 1012
        
        

             | 2
             | 1.26 x 106
        
        

             | 3
             | 1
        
        

             | 4
             | 7.90 x 10-7
        
    

It is clear that when the molecules are at thermal equilibrium, the population of the vibrational states decreases with an increasing \(v\), which is not the population pattern found from the experiment.

The map also shows that a majority of \(\ce{DF(g)}\) molecules generally head back towards the direction from which the F atom originally approached the collision. Some even head directly back from whence they came. This type of collision is called a rebound reaction. We will see in the next section that not all reactions are rebound reactions.

A different style of contour map is shown in figure \(\PageIndex{1}\). In this view, the density of the dots and the intensity of their color represent the number of particles being scattered at specific angles. This map does not show the vibrational state of the DF molecules.

Figure \(\PageIndex{1}\): A center-of-mass velocity flux contour map for the reaction \(\ce{ D_2 + F -> DF + D}\). This map shows the angular dispersion distribution as a result of collisions between one \(D_2\) molecule approaching from the left and one F atom approaching from the right. (CC BY-NC 4.0; Ümit Kaya via LibreTexts)


## 30.9: Not All Gas-Phase Chemical Reactions are Rebound Reactions
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.09%3A_Not_All_Gas-Phase_Chemical_Reactions_are_Rebound_Reactions

## Stripping Reactions

In the previous section we showed that the reaction

\[\ce{D_2(g) + F(g) -> DF(g) + D(g)} \nonumber \]

is a rebound reaction because the vast majority of \(\ce{DF}\) molecules bounce off from the collision with \(\ce{D2}\) back toward the general direction from which they came. In this section we will look at stripping reactions, reactions in which a majority of the product molecules continue moving on after the collision in the same direction that the precursor reactant molecules were going.

In stripping reactions, the experimental hard-sphere collision cross section is generally found to be larger than the theoretical estimate. The experimental cross-section is so large that it would be possible for two particles to remain inside the collision area and yet pass by each other without colliding. It has been determined experimentally that an electron transfer between the two particles occurs before they collide. The resulting ions are then drawn toward each other because of the Coulomb potential created by the opposite charges. One such reaction involves \(\ce{K(g)}\) and \(\ce{I2(g)}\). The mechanism is:

\[ \begin{align} \ce{K(g) + I_2(g)} & \ce{->} \ce{K^+(g)} + \ce{I_2^{-}(g)} \tag{step 1} \\[4pt] \ce{K^+(g) + I_2^{-}(g)} &\ce{->} \ce{KI(g)} + \ce{I(g)}  \tag{step 2} \end{align}        \]

After the collision, the \(\ce{KI}\) molecule moves off in the same general direction as the incoming \(\ce{K}\) atom.

## Meta-stable Intermediates

There are other bimolecular gas-phase collision reactions in which the product molecules disperse in both forward and reverse directions after the reaction. There is no explanation for these types of post-collision scattering patterns if we insist on using a simple hard-sphere collision model. However, if the colliding particles form a single atom-molecule structure that lasts long enough for the structure to undergo many rotations before splitting apart into products, it is reasonable for the newly formed products to scatter in the forward and reverse direction.

The discovery of these various reaction types was made possible by the development and use of the crossed molecular beam instruments described in Section 30.6.


## 30.10: The Potential-Energy Surface Can Be Calculated Using Quantum Mechanics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/30%3A_Gas-Phase_Reaction_Dynamics/30.10%3A_The_Potential-Energy_Surface_Can_Be_Calculated_Using_Quantum_Mechanics

A potential energy surface (PES) describes the potential energy of a system, especially a collection of atoms, in terms of certain parameters, normally the positions of the atoms. The surface might define the energy as a function of one or more coordinates; if there is only one coordinate, the surface is called a potential energy curve or energy profile. It is helpful to use the analogy of a landscape: for a system with two degrees of freedom (e.g. two bond lengths), the value of the energy (analogy: the height of the land) is a function of two bond lengths (analogy: the coordinates of the position on the ground). The Potential Energy Surface represents the concept that each geometry (both external and internal) of the atoms of the molecules in a chemical reaction has associated with it a unique potential energy. This creates a smooth energy “landscape” and chemistry can be viewed from a topology perspective of particles evolving as they pass through potential energy "valleys" and "passes".

The PES concept finds application in fields such as chemistry and physics, especially in the theoretical sub-branches of these subjects. It can be used to theoretically explore properties of structures composed of atoms, for example, finding the minimum energy shape of a molecule or computing the rates of a chemical reaction.

## Potential Energy Curves (2-D Potential Energy Surfaces)

The energy of a system of two atoms depends on the distance between them. At large distances the energy is zero, meaning “no interaction”. At distances of several atomic diameters, attractive forces dominate, whereas at very close approaches the force is repulsive, causing the energy to rise. The attractive and repulsive effects are balanced at the minimum point in the curve. Plots that illustrate this relationship are quite useful in defining certain properties of a chemical bond (Figure \(\PageIndex{1}\)).

Figure \(\PageIndex{1}\): A potential energy curve for the covalent bond in a H2 molecule. The distance \(r\) is the distance between the nuclei of the two H atoms. ( CC BY-NC; Ümit Kaya via LibreTexts)

The internuclear distance at which the potential energy minimum occurs defines the bond length. This is more correctly known as the equilibrium bond length because thermal motion causes the two atoms to vibrate about this distance. In general, the stronger the bond, the smaller the bond length.

Attractive forces operate between all atoms, but unless the potential energy minimum is at least of the order of RT, the two atoms will not be able to withstand the disruptive influence of thermal energy long enough to result in an identifiable molecule. Thus we can say that a chemical bond exists between the two atoms in H2. The weak attraction between argon atoms does not allow Ar2 to exist as a molecule, but it does give rise to the van der Waals force that holds argon atoms together in their liquid and solid forms.

##### Potential, Kinetic, and Total Energy for a System

Potential energy and kinetic energy quantum theory tell us that an electron in an atom possesses kinetic energy \(K\) as well as potential energy \(V\), so the total energy \(E\) is always the sum of the two: \(E = V + K\). The relation between them is surprisingly simple: \(K = –0.5 V\). This means that when a chemical bond forms (an exothermic process with \(ΔE < 0\)), the decrease in potential energy is accompanied by an increase in the kinetic energy (embodied in the momentum of the bonding electrons), but the magnitude of the latter change is only half as much, so the change in potential energy always dominates. The bond energy \(–ΔE\) has half the magnitude of the decrease in potential energy.

## Mathematical Definition and Computation of a Potential Energy Surface

The geometry of a set of atoms can be described by a vector, r, whose elements represent the atom positions. The vector \(r\) could be the set of the Cartesian coordinates of the atoms, or could also be a set of inter-atomic distances and angles. Given \(r\), the energy as a function of the positions, \(V(r)\), is the value of \(V(r)\) for all values of \(r\) of interest. Using the landscape analogy from the introduction, \(V(r)\) gives the height on the "energy landscape" so that the concept of a potential energy surface arises. An example is the PES for water molecule (Figure \(\PageIndex{2}\)) that shows the energy minimum corresponding to optimized molecular structure for water- O-H bond lengths of 0.0958 nm and H-O-H bond angle of 104.5°

Figure \(\PageIndex{2}\): PES for water molecule showing the energy minimum corresponding to optimized molecular structure for water- O-H bond lengths of 0.0958nm and H-O-H bond angle of 104.5°. of Wikipedia (Credit: Aimnature).

##### The Dimensionality of a Potential Energy Surface

To define an atom’s location in 3-dimensional space requires three coordinates (e.g., \(x\), \(y\),and \(z\) or \(r\), \(\theta\) and \(phi\) in Cartesian and Spherical coordinates) or degrees of freedom. However, a reaction and hence the corresponding PESs do not depend on the absolute position of the reaction, only the relative positions (internal degrees). Hence both translation and rotation of the entire system can be removed (each with 3 degrees of freedom, assuming non-linear geometries). So the dimensionality of a PES is

\[3N-6\nonumber \]

where \(N\) is the number of atoms involves in the reaction, i.e., the number of atoms in each reactant). The PES is a hypersurface with many degrees of freedom and typically only a few are plotted at any one time for understanding. See Calculate Number of Vibrational Modes to get a more detailed picture of how this applies to calculating the number of vibrations in a molecule

To study a chemical reaction using the PES as a function of atomic positions, it is necessary to calculate the energy for every atomic arrangement of interest. Methods of calculating the energy of a particular atomic arrangement of atoms are well known. For very simple chemical systems or when simplifying approximations are made about inter-atomic interactions, it is sometimes possible to use an analytically derived expression for the energy as a function of the atomic positions. An example is

\[\ce{H + H_2 -> H_2 + H}\label{30.10.1}        \]

a system that is described by a function of the three \(\ce{H-H}\) distances. For more complicated systems, calculation of the energy of a particular arrangement of atoms is often too computationally expensive for large-scale representations of the surface to be feasible.

## Applications of Potential Energy Surfaces

A PES is a conceptual tool for aiding the analysis of molecular geometry and chemical reaction dynamics. Once the necessary points are evaluated on a PES, the points can be classified according to the first and second derivatives of the energy with respect to position, which respectively are the gradient and the curvature. Stationary points (or points with a zero gradient) have physical meaning: energy minima correspond to physically stable chemical species and saddle points correspond to transition states, the highest energy point on the reaction coordinate (which is the lowest energy pathway connecting a chemical reactant to a chemical product).

### A Hypothetical Endothermic Reaction PES

Figure \(\PageIndex{3}\) shows an example of a PES for a hypothetical reaction system, with the corresponding 2-D energy contour map projected on the plane below. The contour map shows isolines of potential energy, using color to differentiate between high and low energies. In this figure, the highest potential energy is indicated with red, and as the color changes along the ROYGBIV scale, the potential energy decreases until violet is reached, indicating the lowest potential energy. In the PES, the \(z\) axis represents the potential energy, with the energy of the plane in the PES defined as 0 kJ. The color scheme of the PES has the same meaning as that of the 2-D contour map - red is high potential energy and violet is low potential energy.

Figure \(\PageIndex{3}\): A 2-D contour map and corresponding Potential Energy Surface for a hypothetical endothermic reaction. See the text for a detailed explanation. (CC BY-NC; Ümit Kaya via LibreTexts)

Before the reaction, the reactants are found at (or near) the energy minimum on the right. (The deep well in the PES and the smallest, violet oval in the contour map.) As the reaction proceeds, the reactants are shown following the minimum energy pathway toward the products, as designated by the dashed red line. The point "2" designates the transition state at the saddle point, the highest energy point of the reaction process. The reaction then moves on to form the products, which sit in the potential energy well on the left. (Designated by the shallower well on the PES and by the dark blue oval on the left in the contour map.) Because the potential energy of the reactants is less than the potential energy of the products, this reaction is an endothermic reaction. The point "1" represents a second, higher energy saddle point which is the transition state for an alternative reaction that is possible for this set of chemicals.

### The Exchange Reaction HA + HBHC ⇒ HAHB + HC

A specific application of a PES is the mapping of the reaction shown in equation \(\ref{30.10.1}\), the exchange of hydrogen atoms in an H2 molecule. In this map, the individual H atoms are labeled as

\[H_A + H_BH_C \rightarrow H_AH_B + H_C \nonumber \]

We must take into account the collision angle between the \(H_A\) atom and the \(H_BH_C\) molecule. If we fix this collision angle at 180°, we are able to plot a PES that is dependent on the two parameters of \(R_{BC}\) and \(R_{AB}\). The resulting PES (figure \(\PageIndex{4a}\)) and energy contour map (figure \(\PageIndex{4b}\)) show us that if the particles are far enough apart, the potential energy of the reaction system starts out being described by the potential energy curve for the \(H_BH_C\) molecule, and ends up being described by the potential energy curve of the \(H_AH_B \) molecule. Individually, these curves both have appearances similar to the curve shown in Figure \(\PageIndex{1}\). The PES and the energy contour map show the symmetrical nature of the potential energy changes that occur in this exchange process that involves products that are equivalent to the reactants.

Figure \(\PageIndex{4a}\): (left) The potential energy contour map for the exchange reaction \(H_A + H_BH_C → H_AH_B + H_C\). The x-axis is \(R_{AB}\), the interatomic distance between \(H_A \, \ce{and} \, H_B\). These two atoms begin very far apart, but end up being bonded together. The y-axis is \(R_{BC}\), the interatomic distance between \(H_B \, \ce{and} \, H_C\). These two atoms start out bonded together but end up separated and far apart. The darker the color, the lower the potential energy. (right) The 3-D potential energy surface for the exchange reaction \(H_A + H_BH_C → H_AH_B + H_C\). The darker the color, the lower the potential energy. (CC BY-NC; Ümit Kaya via LibreTexts)

As the \(H_A\) atom more closely approaches the \(H_BH_C\) molecule, the interactions between these particles begin to affect the potential energy of the system. There are many possible potential energy pathways that the reaction could follow. Figure \(\PageIndex{5}\) shows the energy contour map for three possible reaction pathways:

Figure \(\PageIndex{5}\): An energy contour map showing three possible reaction pathways for the reaction \[H_A + H_BH_C \rightarrow H_AH_B + H_C \nonumber \] (CC BY-NC; Ümit Kaya via LibreTexts)

In pathway 1, the \(H_BH_C\) bond length \(R_{BC} \) is held constant as the distance \(R_{AB}\) decreases. This type of interaction would lead to a continually increasing potential energy for the system as the \(H_A\) atom moves closer and closer to the \(H_BH_C\) molecule. Eventually, the new \(H_AH_B\) molecule would form, and the \(H_C\) atom would break off and would move farther and farther away.

Pathway 2 shows a second possible reaction pathway in which the \(H_BH_C\) bond length \(R_{BC} \) increases even though the \(H_A\) atom is still relatively far away. This pathway is unlikely because it requires a great deal of potential energy to stretch the \(H_BH_C\) bond before the attractive force from the \(H_A\) atom influences this bond lengthening.

As the particles travel along Pathway 3, the reactants still must pass through a potential energy maximum at the saddle point, but this local maximum is the lowest energy barrier separating reactants from products. As noted above, this saddle point is called the transition state structure (designated by the red dot in pathway 3). This is the structure that is equally poised to return to the reactants or move forward to form products. Pathway 3 is the minimum energy pathway, and thus the one most likely to be followed during a successful reaction.

It is sometimes useful to create energy contour maps that include information about the vibrational state of reactants and products, as shown in figure \(\PageIndex{6}\).

Figure \(\PageIndex{6}\): Four possible collision outcomes for the exchange reaction \(H_A + H_BH_C → H_AH_B + H_C\). 6A) The minimum energy pathway which leads to a successful exchange. 6B) The successful collision of a vibrating \(H_BH_C\) molecule with an \(H_A\) atom, resulting in the formation of a vibrating \(H_AH_B\) molecule. 6C) The approach of an \(H_A\) atom to a non-vibrating, slow-moving \(H_BH_C\) molecule that has insufficient kinetic energy to escape the potential energy well, leading to an unsuccessful exchange reaction. 6D) The approach of an \(H_A\) atom to a vibrating, slow-moving \(H_BH_C\) molecule that has insufficient kinetic energy to escape the potential energy well, leading to an unsuccessful exchange reaction. (CC BY-NC; Ümit Kaya via LibreTexts)

### The Exchange Reaction F + D2 ⇒ DF + D

When modeling the potential energy for the reaction

\[\ce{F(g) + D_2(g) -> DF(g) + D(g)}\nonumber \]

it is useful to differentiate between the two deuterium atoms, so we can designate them as \(\ce{D}_A\) and \(\ce{D}_B\). Doing so allows us to determine how the potential energy of the pre-reaction system is affected by the \(\ce{F}\) to \(\ce{D}_A\) distance \(R_{\ce{D}_A \ce{F}}\) and the \(\ce{D}_A\) to \(\ce{D}_B\) distance \(R_{\ce{D}_A \ce{D}_B} \) (figure \(\PageIndex{7}\)).

Figure \(\PageIndex{7}\): Defining the distances \(R_{\ce{D}_A \ce{F}}\) and \(R_{\ce{D}_A \ce{D}_B} \)  (CC BY-NC; Ümit Kaya via LibreTexts)

As the \(\ce{F}\) atom more closely approaches the \(\ce{D_2}\) molecule, the interactions between these particles begin to affect the potential energy of the system. There are many possible potential energy pathways that the reaction could follow. Figure \(\PageIndex{8}\) shows the energy contour map for three possible reaction pathways:

Figure \(\PageIndex{8}\): Three possible reaction pathways for the \(\ce{F(g) + D_2(g) -> DF(g) + D}\) reaction. (CC BY-NC; Ümit Kaya via LibreTexts)

In pathway 1, the \(\ce{D_2}\) bond length \(R_{\ce{D}_A \ce{D}_B} \) is held constant as the distance \(R_{\ce{D}_A \ce{F}}\) decreases. This type of interaction would lead to a continually increasing potential energy for the system as the \(\ce{F}\) atom moves closer and closer to the \(\ce{D_2}\) molecule. Eventually, the new \(\ce{D}_A \ce{F}\) molecule would form, and the \(\ce{D}_B\) atom would break off and would move farther and farther away.

Pathway 2 shows a second possible reaction pathway in which the \(\ce{D_2}\) bond length \(R_{\ce{D}_A \ce{D}_B} \) increases even though the F atom is still relatively far away. This pathway is unlikely because it requires a great deal of potential energy to stretch the \(\ce{D_2}\) bond before the attractive force from the F atom influences this bond lengthening.

As the particles travel along Pathway 3, the reactants still must pass through a potential energy maximum at the saddle point, but this local maximum is the lowest energy barrier separating reactants from products. As noted above, this saddle point is called the transition state structure (designated by the red dot in pathway 3, labeled as \(3^{\ddagger}\)). This is the structure that is equally poised to return to the reactants or move forward to form products. Pathway 3 is the minimum energy pathway, and thus the one most likely to be followed during a successful reaction.

If we were to plot the potential energy curve for the reaction pathway along the minimum energy pathway, we would get the familiar potential energy curve of a reaction similar to that shown in Figure \(\PageIndex{9}\).

Figure \(\PageIndex{9}\): This graph shows the potential energy relationships for the reaction \(\ce{F + D_2 ⟶ DF + D}\). The activation energy for the forward reaction is about 6 kJ/mol. The difference in potential energy between the reactants and the products is \(\ D_e(\ce{D}_2) - D_e(\ce{DF}) \). The curve’s peak represents the transition state. ( CC BY-NC; Ümit Kaya via LibreTexts)

## Contributors and Attributions

    
- Wikipedia
    
- Stephen Lower, Professor Emeritus ( Simon Fraser U. )  Chem1 Virtual Textbook
    
- Tom Neils, Grand Rapids Community College
