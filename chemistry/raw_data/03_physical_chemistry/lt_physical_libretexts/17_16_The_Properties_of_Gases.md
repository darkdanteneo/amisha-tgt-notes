# 16: The Properties of Gases
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases


## 16.1: All Dilute Gases Behave Ideally
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.01%3A_All_Dilute_Gases_Behave_Ideally

Ideal gases have no interactions between the particles, hence, the particles do not exert forces on each other. However, particles do experience a force when they collide with the walls of the container. Let us assume that each collision with a wall is elastic. Let us assume that the gas is in a cubic box of length \(a\) and that two of the walls are located at \(x = 0\) and at \(x = a\). Thus, a particle moving along the \(x\) direction will eventually collide with one of these walls and will exert a force on the wall when it strikes it, which we will denote as \(F_x\). Since every action has an equal and opposite reaction, the wall exerts a force \(-F_x\) on the particle.

According to Newton’s second law, the force \(-F_x\) on the particle in this direction gives rise to an acceleration via

\[-F_x = ma_x = m\dfrac{\Delta v_x}{\Delta t} \label{2.1}     \]

Here, \(t\) represents the time interval between collisions with the same wall of the box. In an elastic collision, all that happens to the velocity is that it changes sign. Thus, if \(v_x\) is the velocity in the \(x\) direction before the collision, then \(-v_x\) is the velocity after, and \(\Delta v_x = -v_x - v_x = -2v_x\), so that

\[-F_x = -2m\dfrac{v_x}{\Delta t} \label{2.2}     \]

Since the particles have no forces acting upon them, except for when they collide iwht the wall container, the particles move at constant speed. Thus, a collision between a particle and, say, the wall at \(x = 0\) will not change the particle’s speed. Before it strikes this wall again, it will proceed to the wall at \(x = a\) first, bounce off that wall, and then return to the wall at \(x = 0\). The total distance in the \(x\) direction traversed is \(2a\), and since the speed in the \(x\) direction is always \(v_x\), the interval \(\Delta t = \dfrac{2a}{v_x}\). Consequently, the force is:

\[-F_x = -\dfrac{mv_x^2}{a} \label{2.3}     \]

Thus, the force that the particle exerts on the wall is:

\[F_x = \dfrac{mv_x^2}{a} \label{2.4}     \]

The mechanical definition of pressure is the average force over area:

\[P = \dfrac{\langle F \rangle}{A} \label{2.5}     \]

where \(\langle F \rangle\) is the average force exerted by all \(N\) particles on a wall of the box of area \(A\). Here \(A = a^2\). If we use the wall at \(x = 0\) we have been considering, then

\[P = \dfrac{N \langle F_x \rangle}{a^2} \label{2.6}     \]

because we have \(N\) particles hitting the wall. Hence:

\[P = \dfrac{N m \langle v_x^2 \rangle}{a^3} \label{2.7}     \]

from our study of the Maxwell-Boltzmann distribution, we found that:

\[\langle v_x ^2 \rangle = \dfrac{k_B T}{m} \label{2.8}     \]

Hence, since \(a^3 = V\):

\[\begin{split}P &= \dfrac{N k_B T}{V} \\ &= \dfrac{n R T}{V} \label{2.9} \end{split}    \]

which is the ideal gas law. It relates the pressure, volume, and temperature of an ideal gas and is referred to as an equation of state. An equation of state is a relation between variables and describes the state of matter under a set of given physical conditions. One way to visualize any equation of state is to plot isotherms, which are graphs of \(P\) vs. \(V\) at fixed values of \(T\) . For the ideal-gas equation of state, some of the isotherms are shown in the figure below (left panel): If we plot \(P\) vs. \(T\) at fixed volume (called the isochores), we obtain the plot in the right panel. What is important to note, here, is that an ideal gas can exist only as a gas. It is not possible for an ideal gas to condense into some kind of “ideal liquid”. In other words, a phase transition from gas to liquid can be modeled only if interparticle interactions are properly accounted for.

Figure 16.1.1
: (Left) Pressure vs. volume for different temperatures (isotherms of the ideal-gas equation of state. (Right) Pressure vs. temperature for different densities \(\rho = N/V\).

We can rearrange the ideal gas equation of state to put all the constants and variables on one side:

\[\dfrac{P V}{n R T} = 1 = Z \label{2.11}     \]

\(Z\) is called the compressibility of the gas. In an ideal gas, if we compress the gas by increasing \(P\) , the volume decreases as well so as to keep \(Z =1\). For a real gas, \(Z\), therefore, gives us a measure of how much the gas deviates from ideal-gas behavior.

Figure 16.1.2
: A graph of the compressibility factor (Z) vs. pressure shows that gases can exhibit significant deviations from the behavior predicted by the ideal gas law. from Openstax (CC-BY)

Figure 16.1.2
 shows a plot of \(Z\) vs. \(P\) for several real gases and for an ideal gas. The plot shows that for sufficiently low pressures (hence, low densities), each gas approaches ideal-gas behavior, as expected.

## Extensive and Intensive Properties in Thermodynamics

Before we discuss ensembles and how we construct them, we need to introduce an important distinction between different types of thermodynamic properties that are used to characterize the ensemble. This distinction is extensive and intensive properties.

Thermodynamics always divides the universe into a system and its surroundings with a boundary between them. The unity of all three of these is the thermodynamic universe.

Now suppose we allow the system to grow in such a way that both the number of particles and the volume grow with the ratio \(N/V\) remaining constant. Any property that increases as we grow the system in this way is called an extensive property. Any property that remains the same as we grow the system in this way is called intensive.

The ideal gas equation of state can be written in an extensive form:

\[\begin{split} P V &= n R T \\ P \bar{V} &= R T \\ P &= \rho R T \label{2.10} \end{split}     \]

where \(\bar{V} = V/n\) is called the molar volume and \(\rho = N/V\) is called density. Unlike \(V\) , which increases as the number of moles increases (an extensive quantity, \(\bar{V}\) and \(\rho\) do not exhibit this dependence and, therefore, are called intensive. Compressibility can also be written in an intensive form:

\[\begin{split} Z &= \dfrac{PV}{nRT} \\ &= \dfrac{P\bar{V}}{RT} \\ &= \dfrac{P}{\rho RT} \end{split} \nonumber \]

Some examples of intensive and extensive properties include:

    
- Extensive: number of particles (\(N\)), moles (\(n\)), volume (\(V\)), mass (\(m\)), energy, free energy
    
- Intensive: pressure (\(P\)), density (\(\rho\)), molar heat capacity (\(C\)), temperature (\(T\))

## Contributors and Attributions

    
- Mark Tuckerman   (  New York University  )
    
- Jerry LaRue (Chapman University)


## 16.2: van der Waals and Redlich-Kwong Equations of State
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.02%3A_van_der_Waals_and_Redlich-Kwong_Equations_of_State

The ideal gas law is valid for low pressures, where the finite volume of particles and intermolecular attractions do not have a large impact. At higher pressures, we must account for these factors. The van der Waals and Redlich-Kwong equations of states are equations of state that attempt to account for real gas behavior by modifying the ideal gas law with two additional parameters.

## The Van der Waals Equation of State

The van der Waals Equation of State is an equation relating the density of gases and liquids to the pressure, volume, and temperature conditions (i.e., it is a thermodynamic equation of state). It can be viewed as an adjustment to the ideal gas law that takes into account the non-zero volume of gas molecules and inter-particle attraction using correction terms \(a\) and \(b\). It was derived in 1873 by Johannes Diderik van der Waals, who received the Nobel Prize in 1910 for this work. The van der Waals equation of state is:

\[P = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2} \label{Eq7}     \]

Equation \(\ref{Eq7}\) can also be rewritten as

\[\left(P+{\dfrac {n^{2}a}{V^{2}}}\right)\left(V-nb\right)=nRT \nonumber \]

If the correction terms \(a\) and \(b\) go to zero, the equation reduces to the ideal gas equation of state:

\[PV=nRT \nonumber \]

Let's first look first at the correction term \(b\), which represents the volumes of the particles and assumes a hard-wall potential, \(u_o(r)\). This potential energy term describes a system of hard sphere “billiard balls” of diameter \(\sigma\). Figure 16.2.1
 shows two of these billiard ball type particles at the point of contact (i.e, the distance of closest approach). At this point, they undergo a collision and separate, so they cannot be closer than that distance.

Figure 16.2.1
: Two hard spheres of diameter \(\sigma\) at closest contact. The distance between their centers is also \(\sigma\). A sphere of radius \(\sigma\) just containing the two particles is shown in cross-section.

The distance between their centers is also \(\sigma\). Because of this distance of closest approach, the total volume available to the particles is not the volume of the container, \(V\), but some volume less than \(V\). This reduction in volume can be calculated. Figure 16.2.1
 shows a shaded sphere that just contains the pair of billiard ball particles. The volume of this sphere is the volume excluded from any two particles. The radius of the sphere is \(\sigma\) and the excluded volume for the two particles is \(4 \pi \sigma^3/3\), which is the volume of the shaded sphere. From this, we see that the excluded volume for any one particle is just half of this or \(\frac{2}{3} \pi \sigma^3\). The excluded volume for a mole of such particles is the parameter \(b\):

\[b = \dfrac{2}{3} \pi \sigma^3 N_0 \nonumber \]

Given \(n\) moles of gas, the total excluded volume is then \(nb\), so that the total available volume is \(V - nb\).

Let's turn our attention the \(a\), which represents the intermolecular attractions of the particles. Molecular attractions tend to make the \(P\) exerted by the gas less than that predicted by the ideal gas law at low pressures. \(P\) is force over area:

\[P=\frac{F}{A} \nonumber \]

Pressure is proportion to the net force on the wall of the container:

The net force is the force of the molecules impacting the container wall minus the intermolecular attraction of the molecules:

\[{\bar{F}}_{Net}={\bar{F}}_{Impact}-{\bar{F}}_{Attract} \nonumber \]

Therefore, the pressure will be less for the real gas than the ideal gas. We can add a correction term to pressure to account for intermolecular attractions:

\[P_{VDW}=P_{Real}+a\left(?\right) \nonumber \]

\(V\) does influence the amount of intermolecular attraction because \(P\) is reduced as \(V\) is increased:

\[P\propto\frac{1}{V} \nonumber \]

And pressure is proportional to the number of attractive interactions:

# of molecular interactions \(\propto P^2\)

# of molecular interactions \(\propto \frac{1}{V^2}\)

We now have an expression for the van der Waals \(P\):

\[P=P_{Real}+\frac{an^2}{V^2} \nonumber \]

The constants \(a\) and \(b\) depend on the substance. Some typical values are:1

    
        

             | Molecule
             | \(a\;\sf\left(\frac{L^2\cdot bar}{{mol}^2}\right)\)
             | \(b\;\sf\left(\frac{L}{mole}\right)\)
        
        

             | \(\sf H_2O\)
             | 5.536
             | 0.03049
        
        

             | \(\sf N_2\)
             | 1.43
             | 0.03913
        
        

             | \(\sf CH_4\)
             | 2.283
             | 0.04278
        
        

             | \(\sf C_2H_6\)
             | 5.562
             | 0.0638
        
    

1. R. C. Weast (1972). Handbook of Chemistry and Physics 53rd Edition. Chemical Rubber Pub.

## Redlich-Kwong Equation of State

The van der Waals Equation of State had to wait almost 100 years before a real, successful improvement was introduced to it. This progress occurred once researchers committed themselves to finding the empirical temperature dependency of the attraction parameter \(a\) proposed by van der Waals. In contrast, very little attention has been paid to modifying the parameter \(b\) for co-volume. It makes a lot of sense that \(b\) would not be modified by temperature, because it represents the volume of the molecules, which should not be affected by their kinetic energy (measured in terms of temperature). The very first noteworthy successful modification to the attraction parameter came with the publication of the equation of state of Redlich-Kwong in 1949.

The Redlich–Kwong equation of state is an empirical, algebraic equation that relates temperature, pressure, and volume of gases. It is generally more accurate than the van der Waals and the ideal gas equations of state at temperatures above the critical temperature. It was formulated by Otto Redlich and Joseph Neng Shun Kwong in 1949, who showed that a simple two-parameter equation of state could well reflect reality in many situations. Redlich and Kwong revised the van der Waals Equation of State (Equation \(\ref{Eq7}\)) and proposed the following expressions:

\[ \left( P + \dfrac{a}{\sqrt{T} \bar{V} (\bar{V} + b)} \right) ( \bar{V}-b) = RT \label{10.1}     \]

The fundamental change they introduced was to the functional form of \(\partial P_\text{attraction}\). Additionally, they introduced the co-volume \(b\) into the denominator of this functional form. The important concept here is that the attraction parameter \(a\) of van der Waals needed to be made a function of temperature to do a better job of quantitatively matching experimental data. This was a realization that van der Waals had suggested, but no actual functional dependency had been introduced until the Redlich-Kwong equation.

We know what follows at this point. To come up with an expression for \(a\) and \(b\) of Equation \(\ref{10.1}\), we apply the criticality conditions to this equation of state. As we recall, imposing the criticality conditions allows us to relate the coefficients \(a\) and \(b\) to the critical properties (\(P_c\), \(T_c\)) of the substance. Once we have done that, we obtain the definition of \(a\) and \(b\) for the Redlich-Kwong equation of state:

\[ a =0.42780 \dfrac{R^2T_c^{2.5}}{P_c} \label{10.2a}     \]

\[ b =0.086640 \dfrac{RT_c}{P_c} \label{10.2b}     \]

The Redlich-Kwong equation of state radically improved, in a quantitative sense, the predictions of the van der Waals equation of state. We now recall that van der Waals-type equations are cubic because they are cubic polynomials in molar volume and compressibility factor. It comes as no surprise then, that we can transform Equation \(\ref{10.1}\) into:

\[ \bar{v} ^3 - \left( \dfrac{RT}{P} \right)\bar{v}^2 + \dfrac{1}{P} \left( \dfrac{1}{T^{0.5}} - bRT - Pb^2 \right) \bar{v} - \dfrac{ab}{PT^{0.5}} = 0 \label{10.3}     \]

and, by defining the following parameters:

\[ A = \dfrac{aP}{R^2T^{2.5}} \label{10.3a}     \]

\[ B =\dfrac{bP}{RT} \label{10.3b}     \]

and introducing the compressibility factor definition:

\[Z = \dfrac{P\bar{v}}{RT} \nonumber \]

we get:

\[ Z^3 -Z^2 + (A -B -B^2) Z -AB =0 \label{10.4}     \]

We may also verify the two-parameter corresponding state theory by introducing Equations \(\ref{10.2a}\), \(\ref{10.2b}\), and \(\ref{10.3}\) into Equation \(\ref{10.4}\):

\[Z^3−Z^2+\dfrac{P_r}{T_r} \left( \dfrac{0.42748}{T_r^{1.5}} −0.08664−0.007506 \dfrac{P_r}{T_r} \right)Z−0.03704 \dfrac{P^2_r}{T^{3.5}_r}=0 \label{10.5}     \]

Where:

\[P_r=\frac{P}{P_c} \nonumber \]

\[T_r=\frac{T}{T_c} \nonumber \]

\(P_r\) and \(T_r\) are the pressure and temperature at the reduced state. See Section 16.4 for more information on reduced states. In Equation \(\ref{10.5}\), we can observe the same thing that we saw with the van der Waals equation of state: gases at corresponding states have the same properties. Equation \(\ref{10.5}\) is particularly clear about it: any two different gases at the same \(P_r\), \(T_r\) condition have the same compressibility factor.

Just as any other cubic equation of state, Equations \(\ref{10.1}\) through \(\ref{10.5}\), as they stand, are to be applied to pure substances. For mixtures, however, we apply the same equation, but we impose certain mixing rules to obtain \(a\) and \(b\), which are functions of the properties of the pure components. Strictly speaking, we create a new “pseudo” pure substance that has the average properties of the mixture. Redlich-Kwong preserved the same mixing rules that van der Waals proposed for his eqution of state:

\[ a_m = \sum_i \sum_j y_iy_j a_{ij} \nonumber \]

with

\[a_{ij} = \sqrt{a_ia_j} \nonumber \]

and

\[ b_{m}=\sum_i y_ib_i \nonumber \]

Naturally, Redlich and Kwong did not have the last word on possible improvements to the van der Waals equation of state. The Redlich-Kwong equation of state, as shown here, is no longer used in practical applications. Research continued and brought with it new attempts to improve the Redlich-Kwong equation of state. After more than two decades, a modified Redlich-Kwong equation of state with very good potential was developed.

## Contributors and Attributions

    
- Mark Tuckerman   (  New York University  )
    
- Michael Adewumi  (The Pennsylvania State University) Vice Provost for Global Program, Professor of Petroleum and Natural Gas Engineering
    
- Jerry LaRue (Chapman University)


## 16.3: A Cubic Equation of State
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.03%3A_A_Cubic_Equation_of_State

## Isotherms

Isotherms are plots of the pressure of a gas as a function of volume at a fixed constant temperature. The isotherms for an ideal gas are hypberbolas:

\[P=\dfrac{RT}{\bar{V}} \nonumber \]

where \(\bar{V}\) is the molar volume \(V/n\). We know that at sufficiently low temperatures, any real gas, when compressed, must undergo a transition from gas to liquid. The signature of such a transition is a discontinuous change in the volume, signifying the condensation of the gas into a liquid that occupies a significantly lower volume.

Figure 16.3.1
: Ideal gas isotherms for one mole of the gas and at select temperatures. (public domain).

CO2 isotherms for the van der Waals Equation of state are shown in Figure 16.3.2
. At sufficiently high temperatures, the isotherms approach those of an ideal gas. At lower temperatures, the fluid obeys approximately the ideal gas law \(PV=nRT\) at large volumes when the pressures are low. If we decrease the volume (go to the left in the figure along an isotherm), the pressure rises. Consider the (blue) isotherm of 10 °C, which is below the critical temperature. Decrease the volume until we reach the point \(B\), where condensation (formation of liquid CO2) starts. At this point the van der Waals curve is no longer physical (excluding the possibility of the occurrence of an oversaturated, metastable gas) because \(P\) and \(V\) increase together. It should be clear that many approximations and assumptions go into the derivation of the van der Waals equation so that some of the important physics is missing from the model. Hence, we should not be surprised if the van der Waals equation has some unphysical behavior buried in it. In reality, the pressure stays constant between the region \(A\) and \(B\) and the real physical behavior is given by the dashed blue line, called the tie line. This lines represents the gas-liquid coexistence and the pressure is equal to the vapor pressure of the liquid.

Figure 16.3.2
: Different isotherms (curves of constant temperature) of the van der Waals equation of state using parameters \(a\) and \(b\) computed for carbon dioxide. The dashed line from A to B is drawn in accordance with Maxwell's equal area rule. The carbon dioxide molecule (CO2) has pC = 7.37 MPa and TC = 304.1 K = 31 ˚C , which gives a = 0.366 m6 Pa and b = 42.9 10-6 m3. The critical pressure is at 73.7 bar = 7370 kPa.

The tie line must be added in ad hoc by drawing a horizontal line through the isotherm (Figure 16.3.2
). The vertical position of the line is chosen so that the area above the line (between the line and the isotherm) and below the line (again between the line and the isotherm) is exactly the same. This is known as Maxwell's construction. In this way, we entirely remove the artifact of the unphysical increase of \(P\) with \(V\) when we compute the compressional work on the gas from \(\int P(V) \: dV\), to be discussed in our section on thermodynamics. Although the van der Waals curves have regions where they are not physical, the equation for these curves, derived by van der Waals in 1873, was a great scientific achievement.

 

Even today it is not possible to give a single equation that describes correctly the gas-liquid phase transition.

## Critical Point

Looking to the left of point \(A\) on the 10 °C isotherm (blue curve), the system is in the liquid state. Increasing the volume to point \(A\) leads to a rapid drop in the pressure of the system because the compressibility of a liquid is considerable smaller than that of a gas. The system is still in the liquid state at point \(A\), but as we increase the volume further, we enter the gas-liquid coexistence line and the liquid begins to transition to gas. As we move along this line to the right, there is less liquid and more gas in the system until we reach point \(B\), at which point the system will be completely in the gas phase. The areas, bounded by the 10 °C isotherm (blue curve) below and above the coexistence line are equal. Any further increase in the volume will lead to an expansion of the gas.There is exactly one isotherm along which the van der Waals equation correctly predicts the gas-to-liquid phase transition. If one follows the 31 °C isotherm (green curve in Figure 16.3.2
) of critical temperature, the volume discontinuity captured by the tie line is shrunken down to a single point (so that there is no possibility of an increase of \(P\) with \(V\)!). This point is called the critical point and it exists at only one temperature, called the critical temperature, denoted \(T_c\). The critical isotherm at the critical temperature corresponds to the highest possible temperature at which a gas-liquid transition can occur. Isotherms at higher temperatures have no liquid-gas phase transitions. Along those isotherms, the higher pressure fluid, called a supercritical fluid, resembles a liquid, while at lower pressures the fluid is more gas-like.

The critical point exists at an inflection where the first and second derivatives of \(P\) with respect to \(V\) are zero:

\[\left(\frac{\partial P}{\partial V}\right)_{T_c} = 0 \nonumber \]

\[\left(\frac{\partial^2 P}{\partial V^2}\right)_{T_c} = 0 \nonumber \]

Substituting the van der Waals equation into these two conditions, we find the following:

\[\begin{align*} -\dfrac{nRT_c}{\left( V_c - nb \right)^2} + \dfrac{2 an^2}{V_c^3} &= 0 \\ \dfrac{2nRT_c}{\left(V_c - nb \right)^3} - \dfrac{6an^2}{V_c^4} &= 0 \end{align*}  \nonumber \]

Hence, we have two equations in two unknowns \(V_c\) and \(T_c\) for the critical temperature and critical volume. Once these are determined, the van der Waals equation, itself, allows us to determine the critical pressure, \(P_c\). To solve the equations, first divide one by the other. This gives us a simple condition for the volume:

\[\begin{align*} \dfrac{V_c - nb}{2} &= \dfrac{V_c}{3} \\ 3V_c - 3nb &= 2V_c \\ V_c &= 3nb \end{align*}  \nonumber \]

This is the critical volume. Now use either of the two conditions to obtain the critical temperature, \(T_c\). If we use the first one, we find:

\[\begin{align*} \dfrac{nRT_c}{\left( V_c - nb \right)^2} &= \dfrac{2an^2}{V_c^3} \\ \dfrac{nRT_c}{\left( 3nb - nb \right)^2} &= \dfrac{2an^2}{\left( 3nb \right)^3} \\ \dfrac{nRT_c}{4n^2b^2} &= \dfrac{2an^2}{27n^3b^3} \\ RT_c &= \dfrac{8a}{27b} \end{align*}  \nonumber \]

Finally, plugging the critical temperature and volume into the van der Waals equation, we obtain the critical pressure:

\[\begin{align*} P_c &= \dfrac{nRT_c}{V_c - nb} - \dfrac{an^2}{V_c^2} \\ &= \dfrac{8an/27b}{3nb - nb} - \dfrac{an^2}{\left( 3nb \right)^2} \\ &= \dfrac{a}{27b^2} \end{align*}  \nonumber \]

It comes as no surprise that cubic equations of state like the van der Waals (and Redlich-Kwong) equations of state yield three different roots for volume and compressibility factor. This is simply because they are algebraic equations, and any nth order algebraic equation will always yield “n” roots. However, those “n” roots are not required to be distinct, and that is not all: they are not required be real numbers, either. A quadratic expression (n = 2) may have zero real roots (e.g., \(x^2 + 1 = 0\)); this is because those roots are complex numbers. In the case of cubic expressions (n = 3), we will either have one or three real roots; this is because complex roots always show up in pairs (i.e., once you have a complex root, its conjugate must also be a solution). In our case, and because we are dealing with physical quantities (densities, volumes, compressibility factors), only real roots are of interest. More specifically, we look for real, positive roots such that \(\bar{V} > b\) in the case of molar volume and \( Z > \frac{Pb}{RT}\) in the case of compressibility factor.

In a cubic equation of state, the possibility of three real roots is restricted to the case of sub-critical conditions (\(T < T_c\)), because the S-shaped behavior, which represents the vapor-liquid transition, takes place only at temperatures below critical. This restriction is mathematically imposed by the criticality conditions. Anywhere else, beyond the S-shaped curve, we will only get one real root of the type \(\bar{V} > b\). Figure 16.3.3
 illustrates this point.

Figure 16.3.3
: Multiple Roots in Cubic EOS

The shape of the critical isotherm at the critical point allows us to determine the exact temperature, pressure, and volume at which the phase transitions from gas to liquid will occur. If we draw a curve through the isotherms joining all points of these isotherms at which the tie lines begin, continue the curve up to the critical isotherm, and down the other side where the tie lines end, this curve reaches a maximum at the critical point. The region inside this curve is when the gas and liquid phases coexist.

Let us summarize the three cases presented in Figure 16.3.3
:

    
- Supercritical isotherms (\(T > T_c\): At temperatures beyond critical, the cubic equation will have only one real root (the other two are imaginary complex conjugates). In this case, there is no ambiguity in the assignment of the volume root since we have single-phase conditions. The occurrence of a unique real root remains valid at any pressure: any horizontal (isobaric) line cuts the supercritical isotherm just once in Figure 16.3.3
.
    
- Critical isotherm (\(T = T_c\)): At the critical point (\(P = P_c\)), vapor and liquid properties are the same. Consequently, the cubic equation predicts three real and equal roots at this special and particular point. However, for any other pressure along the critical isotherm (\(P < P_c\) or \(P > P_c\),) the cubic equation gives a unique real root with two complex conjugates.
    
- Subcritical isotherm (\(T < T_c\)): Predictions for pressures within the pressure range for metastability (\(P_A’ < P < P_B’\)) or for the saturation condition (\(P = P^{sat}\)) will always yield three real, different roots. In fact, this is the only region where an isobar cuts the same isotherm more than once. The smallest root is taken as the specific volume of the liquid phase; the largest is the specific volume of the vapor phase; the intermediate root is not computed as it is physically meaningless. However, do not get carried away. Subcritical conditions will not always yield three real roots of the type \(\bar{\nu} > b\). If the pressure is higher than the maximum of the S-shaped curve, \(P_B\), we will only have one (liquid) real root that satisfies \(\bar{\nu} > b\). By the same token, pressures between \(0 < P < P_A’\) yield only one (vapor) root. In the case of \(P_A’\) being a negative number, three real roots are to be found even for very low pressures when the ideal gas law applies. The largest root is always the correct choice for the gas phase molar volume of pure components.

Most of these considerations apply to the cubic equation of state in \(Z\) (compressibility factor). The most common graphical representation of compressibility factor is the well-known chart of Standing and Katz, where compressibility, \(Z\), is plotted against pressure (Figure 16.3.4
). Standing and Katz presented their chart for the compressibility factor of sweet natural gases in 1942. This chart was based on experimental data. Graphical determination of properties was widespread until the advent of computers, and thus the Standing and Katz Z-chart became very popular in the natural gas industry. Typical Standing and Katz charts are given for high temperature conditions (\(T > T_c\) or \(T_r > 1\)).

Figure 16.3.4
: Compressibility Factor versus Pressure


## 16.4: The Law of Corresponding States
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.04%3A_The_Law_of_Corresponding_States

Johannes Diderik van der Waals modified the ideal gas law to better describe the behavior of real gases by introducing corrections to account for the finite size of molecules and the intermolecular forces between them, leading to the well-known van der Waals equation.

\[\left(P+\frac{a}{V_m^2}\right)\left(V_m-b\right)=R T \label{1}\]

This expression for the van der Waal gas involves two phenomenological constants, \(a\) and \(b\). Van der Waals postulated that all real gases at corresponding states should behave similarly and he focused on applying Equation \ref{1} at the critical point of difference gases—the unique temperature, pressure, and volume at which the distinction between liquid and gas disappears​.

The corresponding state that van der Waals chose to use is called the reduced state, which is based on the deviation of the conditions of a substance from its own critical conditions. We can define reduced quantities:

\[\begin{align*} P_r &= \dfrac{P}{P_c} \\[4pt] V_r &= \dfrac{V}{V_c} \\[4pt] T_r &= \dfrac{T}{T_c} \end{align*} \]

By substitution into Equation \ref{1}, the Van der Waal equations can be expressed differently

\[ \left( P_r + \dfrac{3}{\bar{V}_r^2} \right) \left( \bar{V}_r - \dfrac{1}{3} \right) = \dfrac{8}{3} T_r \label{vdw} \]

Equation \ref{vdw} means the critical parameters for a gas can be expressed in terms of \(a\) and \(b\) parameters:

\[\begin{align*} V_c &=3b \\[4pt] P_c &=\dfrac{a}{27b^2} \\[4pt] T_c &=\dfrac{8a}{27b R} \end{align*} \]

Hence, when gases are expressed in terms of their reduced variables, the van der Waals equation takes on a universal form (Equation \ref{vdw}) that applies to all gases, regardless of their chemical identity. This discovery led van der Waals to formulate the Law of Corresponding States, which states that different gases at the same reduced temperature and reduced pressure will exhibit similar thermodynamic behavior. This principle provided a unifying framework for understanding real-gas behavior and laid the foundation for generalized equations of state and compressibility charts used in modern thermodynamics.

Although the actual pressures and volumes may differ, two gases are said to be in corresponding states if their reduced pressure, volume, and temperature are the same. What it says is that the behavior of all gases (and liquids!!) is pretty much the same, except for a scaling factor that is related to the critical point of the substance. The compressibility value (\(Z\)) of 3/8 at the critical point for the van der Waals equation is actually not in such good agreement with measurement. This is why the more complicated Redlich-Kwong and Peng-Robertson expressions are better, although the idea is the same. Hence, all one needs to know to describe any fluid's behavior is its critical point. For example, argon behaves much the same at 300 K as ethane does at 600 K because these temperatures correspond to twice their respective critical temperatures (150.72 K and 305.4 K, respectively) so \(T_r=2.0\).

## Compressibility

The Compressibility provides a useful way to compare the behavior of real gases with that predicted by the ideal gas law, and it connects directly to the critical ratios first introduced by van der Waals.

\[Z = \dfrac{PV}{RT} \nonumber\]

Over the past 150 years, researchers have collected extensive experimental data on a wide variety of fluids, allowing the Law of Corresponding States to be tested and validated. When the pressure, temperature, and volume of different fluids are expressed in terms of their reduced values, their measurements can be superimposed on the same compressibility chart (Figure \(\PageIndex{1}\)). This overlap shows that most “normal” fluids, despite having different molecular structures, follow a common pattern of behavior when scaled by their critical properties.

We can rewrite the universal expression for compressibility \(Z\) using reduced variables and plot measured values of \(Z\) versus the reduced pressure, \(P_r\) (Figure \(\PageIndex{1}\)). As you can see, very different gases/liquids like nitrogen and water can be made to coincide if their properties are plotted relative to there critical points rather than in absolute terms. The compressibility factor \(Z\) can also be cast into the form of corresponding states showing that \(Z\) also can be expressed as a universal function of \(V_r\) and \(T_r\) or any other two reduced quantities:

\[Z=\dfrac{\bar{V}_r}{\bar{V}_r–\dfrac{1}{3}} – \dfrac{9}{8\bar{V}_r T_r} \nonumber \]

Figure \(\PageIndex{1}\): Example of a generalized compressibility factor graph (Public domain; Milton Beychok)

These charts show that most “normal” fluids, such as simple hydrocarbons, noble gases, and diatomic molecules, conform closely to the predictions of the Law of Corresponding States. Deviations occur mainly in more complex or strongly associating fluids—such as water, ammonia, or hydrogen fluoride—where strong polarity or hydrogen bonding introduces additional interactions not accounted for by van der Waals’ simple model. Nevertheless, the overall success of the law demonstrates its power: by scaling thermodynamic variables to the critical constants, we can describe the behavior of a wide variety of substances with a single framework. This insight not only validated van der Waals’ pioneering theory but also provided a foundation for modern equations of state and practical tools in chemical engineering and physical chemistry.

Van der Waals did not stop here. He went on to describe the root cause of condensation of gases into liquids at lower temperatures: the attractive interactions between the molecules.


## 16.5: The Second Virial Coefficient
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.05%3A_The_Second_Virial_Coefficient

The second virial coefficient describes the contribution of the pair-wise potential to the pressure of the gas. The third virial coefficient depends on interactions between three molecules, and so on and so forth.

## Introduction

As the density is increased the interactions between gas molecules become non-negligible. Deviations from the ideal gas law have been described in a large number of equations of state. The virial equation of state expresses the deviation from ideality in terms of a power series in the density:

\[ \dfrac{P}{kT} = \rho + B_2(T)\rho^2 + B_3(T)\rho^3 + ... \nonumber \]

    
- \(B_2(T)\) is the second virial coefficient,
    
- \(B_3(T)\) is called the third virial coefficient, etc.

The jth virial coefficient can be calculated in terms of the interaction of j molecules in a volume \(V\). The second and third virial coefficients give most of the deviation from ideal (\(P/rkT\)) up to 100 atm.

The second virial coefficient is usually written as \(B\) or as \(B_2\). The second virial coefficient represents the initial departure from ideal-gas behavior. The second virial coefficient, in three dimensions, is given by:

\[B_{2}(T)= - \dfrac{1}{2} \int \left( \exp\left(-\dfrac{\Phi_{12}({\mathbf r})}{k_BT}\right) -1 \right) 4 \pi r^2 dr \nonumber \]

where \(\Phi_{12}({\mathbf r})\) is the intermolecular pair potential, \(T\) is the temperature, and \(k_B\) is the Boltzmann constant. Notice that the expression within the parenthesis of the integral is the Mayer f-function. In practice, the integral is often very hard to integrate analytically for anything other than, say, the hard sphere model, thus one numerically evaluates:

\[B_{2}(T)= - \dfrac{1}{2} \int \left( \left\langle \exp\left(-\dfrac{\Phi_{12}({\mathbf r})}{k_BT}\right)\right\rangle -1 \right) 4 \pi r^2 dr \nonumber \]

calculating:

\[ \left\langle \exp\left(-\dfrac{\Phi_{12}({\mathbf r})}{k_BT}\right)\right\rangle \nonumber \]

for each \(r\) using the numerical integration scheme proposed by Harold Conroy [1][2].

## Calculation of virial coefficients

The configuration integrals for \(Z_1\), \(Z_2\), and \(Z_3\) are:

    
- \( Z_1 = \int dr_1 = V\)
    
- \( Z_2 = \int e^{-U_2/kT}dr_1\;dr_2\)
    
- \( Z_3 = \int e^{-U_3/kT}dr_1\;dr_2\;dr_3\)

The series method allows the calculation of a number of virial coefficients. Recall that the second and third virial coefficient can account for the properties of gases up to hundreds of atmospheres. We will discuss the calculation of the second virial coefficient for a monatomic gas to illustrate the procedure. To calculate \(B_2(T)\) we need \(U_2\). For monatomic particles it is reasonable to assume that the potential depends only on the separation of the two particles so \(U_2 = u(r_{12})\), where \(r_{12} = |r_2 - r_1|\). Using a change of variables we can write this integral \(r_{12} = r_2 - r_1\) and after integration over \(r_1\) we can transform variables from \(dr_{12}\) to \(4\pi r^2dr\). The result is:

\[ B_2(T) = -2 \pi \int [ e^{-\beta u(r)} - 1 ] r^2 \; dr \nonumber \]

This expression can be used to obtain parameters from experiment. The second virial coefficient is tabulated for a number of gases. For a hard-sphere potential there is an infinite repulsive wall at a particle radius \(\sigma\). There is no attractive part.

\[\begin{align*} B_2(T) &= -2 \pi \int_0^{\sigma} [ - 1 ] r^2 \; dr \\[4pt] &= \dfrac{2 \pi \sigma^3}{3} \end{align*}  \nonumber \]

The Lennard-Jones potential cannot be calculated analytically, but the integral can be computed numerically. The second virial coefficient was a useful starting point for obtaining Lennard-Jones parameters that were used in simulations.

## Isihara-Hadwiger Formula

The Isihara-Hadwiger formula was discovered simultaneously and independently by Isihara and the Swiss mathematician Hadwiger in 1950. The second virial coefficient for any hard convex body is given by the exact relation:

\[B_2=RS+V \nonumber \]

or:

\[\dfrac{B_2}{V}=1+3 \alpha \nonumber \]

where:

\[\alpha = \dfrac{RS}{3V} \nonumber \]

where \(V\) is the volume, \(S\), the surface area, and \(R\) the mean radius of curvature.

## Hard spheres

For the hard sphere model one has:[9]

\[B_{2}(T)= - \dfrac{1}{2} \int_0^\sigma \left(\langle 0\rangle -1 \right) 4 \pi r^2 dr \nonumber \] leading to \[B_{2}= \dfrac{2\pi\sigma^3}{3} \nonumber \]

Note that \(B_{2}\) for the hard sphere is independent of temperature.

## Van der Waals equation of state

For the Van der Waals equation of state one has:

\[B_{2}(T)= b -\dfrac{a}{RT} \nonumber \]

## Excluded volume

The second virial coefficient can be computed from the expression:

\[B_{2}= \dfrac{1}{2} \iint v_{\mathrm {excluded}} (\Omega,\Omega') f(\Omega) f(\Omega')~ {\mathrm d}\Omega {\mathrm d}\Omega' \nonumber \]

where \(v_{\mathrm {excluded}}\) is the excluded volume.

## References

    
- Reid, B. P. J. Chem. Educ. 1996, 73, 612-615.
    
- Harold Conroy "Molecular Schrödinger Equation. VIII. A New Method for the Evaluation of Multidimensional Integrals", Journal of Chemical Physics  47  pp. 5307 (1967)
    
- I. Nezbeda, J. Kolafa and S. Labík "The spherical harmonic expansion coefficients and multidimensional integrals in theories of liquids", Czechoslovak Journal of Physics  39  pp. 65-79 (1989)
    
- Akira Isihara "Determination of Molecular Shape by Osmotic Measurement", Journal of Chemical Physics  18  pp. 1446-1449 (1950)
    
- Akira Isihara and Tsuyoshi Hayashida "Theory of High Polymer Solutions. I. Second Virial Coefficient for Rigid Ovaloids Model", Journal of the Physical Society of Japan  6  pp. 40-45 (1951)
    
- Akira Isihara and Tsuyoshi Hayashida "Theory of High Polymer Solutions. II. Special Forms of Second Osmotic Coefficient", Journal of the Physical Society of Japan  6  pp. 46-50 (1951)
    
- H. Hadwiger "Einige Anwendungen eines Funkticnalsatzes fur konvexe Körper in der räumichen Integralgeometrie" Mh. Math.  54  pp. 345- (1950)
    
- H. Hadwiger "Der kinetische Radius nichtkugelförmiger Moleküle" Experientia  7  pp. 395-398 (1951)
    
- H. Hadwiger "Altes und Neues über Konvexe Körper" Birkäuser Verlag (1955)
    
- Donald A. McQuarrie "Statistical Mechanics", University Science Books (2000) ISBN 978-1-891389-15-3 Eq. 12-40
    
- I. Amdur and E. A. Mason "Properties of Gases at Very High Temperatures", Physics of Fluids  1  pp. 370-383 (1958)

## Related reading

    
- W. H. Stockmayer "Second Virial Coefficients of Polar Gases", Journal of Chemical Physics  9  pp. 398- (1941)
    
- G. A. Vliegenthart and H. N. W. Lekkerkerker "Predicting the gas–liquid critical point from the second virial coefficient", Journal of Chemical Physics  112  pp. 5364-5369 (2000)


## 16.6: The Repulsive Term in the Lennard-Jones Potential
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.06%3A_The_Repulsive_Term_in_the_Lennard-Jones_Potential

Proposed by Sir John Edward Lennard-Jones, the Lennard-Jones potential describes the potential energy of interaction between two non-bonding atoms or molecules based on their distance of separation. The potential equation accounts for the difference between attractive forces (dipole-dipole, dipole-induced dipole, and London interactions) and repulsive forces.

## Introduction

Imagine two rubber balls separated by a large distance. Both objects are far enough apart that they are not interacting. The two balls can be brought closer together with minimal energy, allowing interaction. The balls can continuously be brought closer together until they are touching. At this point, it becomes difficult to further decrease the distance between the two balls. To bring the balls any closer together, increasing amounts of energy must be added. This is because eventually, as the balls begin to invade each other’s space, they repel each other; the force of repulsion is far greater than the force of attraction.

This scenario is similar to that which takes place in neutral atoms and molecules and is often described by the Lennard-Jones potential.

## The Lennard-Jones Potential

The Lennard-Jones model consists of two 'parts'; a steep repulsive term, and smoother attractive term, representing the London dispersion forces. Apart from being an important model in itself, the Lennard-Jones potential frequently forms one of 'building blocks' of many force fields. It is worth mentioning that the 12-6 Lennard-Jones model is not the most faithful representation of the potential energy surface, but rather its use is widespread due to its computational expediency. The Lennard-Jones Potential is given by the following equation:

\[ V(r)= 4 \epsilon \left [ {\left (\dfrac{\sigma}{r} \right )}^{12}-{\left (\dfrac{\sigma}{r} \right )}^{6} \right] \label{1}\]

or is sometimes expressed as:

\[ V(r) = \frac{A}{r^{12}}- \dfrac{B}{r^6} \label{2}\]

where

    
- \(V\) is the intermolecular potential between the two atoms or molecules.
    
- \(\epsilon\) is the well depth and a measure of how strongly the two particles attract each other.
    
- \(\sigma\) is the distance at which the intermolecular potential between the two particles is zero (Figure \(\PageIndex{1}\)). \(\sigma\) gives a measurement of how close two nonbonding particles can get and is thus referred to as the   van der Waals  radius . It is equal to one-half of the internuclear distance between nonbonding particles.
    
- \(r\) is the distance of separation between both particles (measured from the center of one particle to the center of the other particle).
    
- \(A= 4\epsilon \sigma^{12}\), \(B= 4\epsilon \sigma^{6}\)
    
- Minimum value of \( \Phi_{12}(r) \) at \( r = r_{min} \).

Figure \(\PageIndex{1}\): The Lennard-Jones potential describes both the attraction and repulsion between nonionic particles. The first part of the equation, the short-ranged \(\sigma/r)^{12}\) term describes the repulsive forces between particles while the latter part of the equation and the longer-ranged \(\sigma/r^6\) term denotes the attraction.

##### Example \(\PageIndex{1}\): The van der Waals Radius 

The \(\epsilon\) and \(\sigma\) values for Xenon (\(\ce{Xe}\)) are found to be 1.77 kJ/mol and 4.10 Angstroms, respectively. Determine the van der Waals radius for the Xenon atom.

###### Solution

Recall that the van der Waals radius is equal to one-half of the internuclear distance between nonbonding particles. Because \(\sigma\) gives a measure of how close two non-bonding particles can be, the van der Waals radius for Xenon (Xe) is given by:

r = \(\sigma\)/2 = 4.10 Angstroms/2 = 2.05 Angstroms

### Bonding Potential

The Lennard-Jones potential is a function of the distance between the centers of two particles. When two non-bonding particles are an infinite distance apart, the possibility of them coming together and interacting is minimal. For simplicity's sake, their bonding potential energy is considered zero. However, as the distance of separation decreases, the probability of interaction increases. The particles come closer together until they reach a region of separation where the two particles become bound; their bonding potential energy decreases from zero to a negative quantity. While the particles are bound, the distance between their centers continue to decrease until the particles reach an equilibrium, specified by the separation distance at which the minimum potential energy is reached.

If the two bound particles are further pressed together, past their equilibrium distance, repulsion begins to occur: the particles are so close together that their electrons are forced to occupy each other’s orbitals. Repulsion occurs as each particle attempts to retain the space in their respective orbitals. Despite the repulsive force between both particles, their bonding potential energy increases rapidly as the distance of separation decreases.

##### Example \(\PageIndex{2}\)

Calculate the intermolecular potential between two Argon (Ar) atoms separated by a distance of 4.0 Angstroms (use \(\epsilon\)=0.997 kJ/mol and \(\sigma\)=3.40 Angstroms).

###### Solution

To solve for the intermolecular potential between the two Argon atoms, we use equation 2.1 where V is the intermolecular potential between two non-bonding particles.

\[ V= 4 \epsilon \left [ {\left (\dfrac{\sigma}{r} \right )}^{12}-{\left (\dfrac{\sigma}{r} \right )}^{6} \right] \nonumber\]

The data given are:

    
- \(\epsilon=0.997 ~\text{kJ/mol}\),
    
- \(\sigma=3.40 ~\text{Angstroms}\), and
    
- the distance of separation, \(r=4.0~\text{Angstroms}\).

We plug these values into Equation \ref{1} and solve as follows:

\[\begin{align*} V &= 4(0.997\;\text{kJ/mol}) \left[\left(\dfrac{3.40\;\text{Angstroms}}{4.0\;\text{Angstroms}}\right)^{12}-\left(\dfrac{3.40 \;\text{Angstroms}}{4.0 \;\text{Angstroms}}\right)^6\right] \\[4pt] &= 3.988(0.14-0.38) \\[4pt] & = 3.988(-0.24) \\[4pt] & = -0.96 kJ/mol \end{align*}\]

### Stability and Force of Interactions

Like the bonding potential energy, the stability of an arrangement of atoms is a function of the Lennard-Jones separation distance. As the separation distance decreases below equilibrium, the potential energy becomes increasingly positive (indicating a repulsive force). Such a large potential energy is energetically unfavorable, as it indicates an overlapping of atomic orbitals. However, at long separation distances, the potential energy is negative and approaches zero as the separation distance increases to infinity (indicating an attractive force). This indicates that at long-range distances, the pair of atoms or molecules experiences a small stabilizing force. Lastly, as the separation between the two particles reaches a distance slightly greater than σ, the potential energy reaches a minimum value (indicating zero force). At this point, the pair of particles is most stable and will remain in that orientation until an external force is exerted upon it.

##### Example \(\PageIndex{3}\)

Two molecules, separated by a distance of 3.0 angstroms, are found to have a \(\sigma\) value of 4.10 angstroms. By decreasing the separation distance between both molecules to 2.0 angstroms, the intermolecular potential between the molecules becomes more negative. Do these molecules follow the Lennard-Jones potential? Why or why not?

###### Solution

Recall that \(\sigma\) is the distance at which the bonding potential between two particles is zero. On a graph of the Lennard-Jones potential, then, this value gives the x-intersection of the graph. According to the Lennard-Jones potential, any value of \(r\) greater than \(\sigma\) should yield a negative bonding potential and any value of r smaller than \(\sigma\) should yield a positive bonding potential. In this scenario, as the separation between the two molecules decreases from 3.0 angstroms to 2.0 angstroms, the bonding potential is becomes more negative. In essence however, because the starting separation (3.0 angstroms) is already less than \(\sigma\) (4.0 angstroms), decreasing the separation even further (2.0 angstroms) should result in a more positive bonding potential. Therefore, these molecules do not follow the Lennard-Jones potential.

##### Exercise \(\PageIndex{1}\)

The second part of the Lennard-Jones equation is (\(\sigma\)/r)6 and denotes attraction. Name at least three types of intermolecular interactions that represent attraction.

    Answer
    
    
From section 2.1, dipole-dipole, dipole-induced dipole, and London interactions are all attractive forces.
    

##### Exercise \(\PageIndex{2}\)

At what separation distance in the Lennard-Jones potential does a species have a repulsive force acting on it? An attractive force? No force?

    Answer
    
    
See Figure C. A species will have a repulsive force acting on it when r is less than the equilibrium distance between the particles. A species will have an attractive force acting on it when r is greater than the equilibrium distance between the particles. Lastly, when \(r\) is equal to t↑he equilibrium distance between both particles, the species will have no force acting upon it.
    

## References

    
- Atkins, Peter and de Paula, Julio.  Physical Chemistry for the Life Sciences . New York, N.Y. W. H. Freeman Company, 2006. (469-472).
    
- Royer, Donald J.  Bonding Theory . New York, NY.:McGraw-Hill, Inc., 1968.
    
- Chang, Raymond.  Physical Chemistry for the Biosciences.  Sausalito, CA. University Science Books, 2005. (498-500)


## 16.7: Van der Waals Constants in Terms of Molecular Parameters
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.07%3A_Van_der_Waals_Constants_in_Terms_of_Molecular_Parameters

The van der Waals equation can be written as:

\[P=\frac{RT}{\bar{V}-b}-\frac{a}{\bar{V}^2} \nonumber \]

Using the binomial expansion:

\[\frac{1}{1-x}=1+x+x^2+\cdots \nonumber \]

We can write the van der Waals equation of state as:

\[\begin{split}P&=\frac{RT}{\bar{V}}\left[1+\frac{b}{\bar{V}}+\frac{b^2}{\bar{V}^2}+\cdots\right]-\frac{a}{\bar{V}^2}\\&= \frac{RT}{\bar{V}}+(RTb-a)\frac{1}{\bar{V}^2}+\frac{RTb^2}{\bar{V}^3}+\cdot\end{split}  \nonumber \]

Rearranging in terms of compressibility, \(Z\):

\[Z = \frac{P\bar{V}}{RT} = 1+\left(b-\frac{a}{RT}\right)\frac{1}{\bar{V}}+\frac{b^2}{\bar{V}^2}+\cdots \nonumber \]

Comparing to the Viral equation of state, we can see that the second Viral coefficient is related to the van der Waals coefficients:

\[B_{2V}(T)=b-\frac{a}{RT} \nonumber \]

Using a combination of the hard sphere model and the Lennard-Jones potential, we obtain:

\[u(r) = \begin{cases} \infty & r \leq \sigma \\ -\dfrac{C_6}{r^6} & r > \sigma \end{cases} \label{1}     \]

We can write the second Virial coefficient as

\[B_2(T) = \dfrac{2}{3} \pi N_0 \sigma^3 \left[ 1 - \dfrac{C_6}{3 k_B T \sigma^6} \right] \label{2}     \]

Let us introduce to simplifying variables

\[\begin{align} b &= \dfrac{2}{3} \pi N_0 \sigma^3 \\ a &= \dfrac{2 \pi N_0^2 C_6}{9 \sigma^3} \end{align} \label{3}     \]

In which the second Virial coefficient becomes:

\[B_2(T) = b - \dfrac{a}{RT} \label{4}     \]

From these equations, we can see that \(a\) is directly proportional to \(c_6\), the intermolecular attraction between particles with a force proportional to \(r^{-6}\). Likewise, \(b\) is equivalent to four times the volume of the particle. In other words, the van der Waals equations assumes the hard sphere model at small distances and weak interactions (attractive forces) at larger distances.


## 16.S: The Properties of Gases (Summary)
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/16%3A_The_Properties_of_Gases/16.S%3A_The_Properties_of_Gases_(Summary)

We will begin by looking at various empirical equations of state that account for deviations from ideality using equations that are cubic in molar volume. Such equations can crudely account for the gas-liquid phase transition, which is one of the most readily observable consequences of intermolecular forces. We will see that by analyzing the behavior of these equations, a more fundamental relationship arises: the law of corresponding states, which shows that there is one universal equation of state that all gases/liquids obey (though regrettably, there is no analytical functional form for it).

Figure 7.1: Pressure/molar volume isotherm for \(\ce{O2}\) using the van der Waals equation of state. The red parabola is a rough approximation of the liquid/gas phase change region. Figure by John Davis, Jamie Ng, and Brendan Russ (2019W).

After working with these equations of state, we will explore in detail how intermolecular forces give rise to nonideality. Using a virial expansion, we can concentrate on the potential energy between two particles, between 3 particles, and so on. The two-body interaction is embodies by the “second virial coefficient,” which gives a first-order correction to the molar volume calculated from the ideal gas law. We examine the two-body interactions by looking at several effective intermolecular potentials and analyze the attracive forces between molecules that arise from the interaction of molecular dipole moments and from electron correlation (i.e., London dispersion forces). The repulsive forces are not well-grounded theoretically, but we find that the behavior of gases is largely insensitive to the exact functional form of the repulsive potential, so we can use a number of effective repulsive potentials to obtain similar results. We find that we can relate the attractive forces to atomic/molecular parameters such as their dipole moments, polarizabilities, and ionization energies; these parameters are the most important contributors to the nonideality of a gas at low temperature and/or moderate density.

##### Learning Objectives

By the end of this chapter, you should know the following:

    
- The compressibility factor and how can it be used as a measure of nonideality
    
- How equations of state that are cubic in molar volume account for phase transitions
    
- The definitions of critical points and critical constants
    
- The law of corresponding states
    
- How intermolecular forces connect quantum mechanical properties of isolated properties to bulk properties of materials
    
- Virial expansion, and virial coefficients relate to  \(n\) -body interactions
    
- The relationship between the second virial coefficient and compressibility
    
- How the second virial coefficient relates to intermolecular forces
    
- Explain the physical justification for the Lennard-Jones potential

Skill goals (what you should be able to do/calculate):

    
- Use the van der Waals equation calculate state variables of real gases
    
- Use the law of corresponding states to calculate the state of a real gas
    
- Read compressibility charts, phase diagrams, and other visualizations of physical data pertaining to real gases
    
- Classify the types of intermolecular forces between atoms and molecules
    
- Use the Lennard-Jones equation to calculate an intermolecular potential, and use molecular parameters to calculate the  \(c_6\)  coefficient
    
- Use the hard-sphere and square-well potentials to calculate virial coefficients
