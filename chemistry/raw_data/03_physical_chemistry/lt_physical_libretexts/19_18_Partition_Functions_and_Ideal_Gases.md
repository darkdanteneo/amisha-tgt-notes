# 18: Partition Functions and Ideal Gases
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases


## 18.1: Translational Partition Functions of Monotonic Gases
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.01%3A_Translational_Partition_Functions_of_Monotonic_Gases

Let us consider the translational partition function of a monatomic gas particle confined to a cubic box of length \(L\). The particle inside the box has translational energy levels given by:

\[E_\text{trans}= \dfrac{h^2 \left(n_x^2+ n_y^2+ n_z^2 \right)}{8 mL^2} \nonumber \]

where \(n_x\), \(n_y\) and \(n_z\) are the quantum numbers in the three directions. The translational partition function is given by:

\[q_\text{trans} = \sum_i e^{−\epsilon_i/kT} \nonumber \]

which is the product of translational partition functions in the three dimensions. We can write the translation partition function as the product of the translation partition function for each direction:

\[\begin{align} q_\text{trans} &= q_{x} q_{y} q_{z} \label{times1} \\[4pt] &= \sum_{n_x=1}^{\infty} e^{−\epsilon_x/kT} \sum_{n_y=1}^{\infty} e^{−\epsilon_y/kT} \sum_{n_z=1}^{\infty} e^{−\epsilon_z/kT} \label{sum1} \end{align}     \]

Since the levels are very closely spaced (continuous), we can replace each sum in Equation \(\ref{sum1}\) with an integral. For example:

\[\begin{align} q_{x} &= \sum_{n_x=1}^{\infty} e^{−\epsilon_x/kT} \\[4pt] &\approx \int_{n_x=1}^{\infty} e^{−\epsilon_x/kT} \label{int1} \end{align}     \]

and after substituting the energy for the relevant dimension:

\[ \epsilon_x = \dfrac{h^2 n_x^2}{8mL^2} \nonumber \]

we can extend the lower limit of integration in the approximation of Equation \(\ref{int1}\):

\[ q_x= \int_{1}^{\infty} e^{− \frac{h^2 n_x^2}{8mL^2 kT}} \approx \int_{0}^{\infty} e^{− \frac{h^2 n_x^2}{8mL^2 kT}} \nonumber \]

We then use the following solved Gaussian integral:

\[ \int_o^{\infty} e^{-an^2} dn = \sqrt{\dfrac{\pi}{4a}} \nonumber \]

with the following substitution:

\[a = \dfrac{h^2}{8mL^2 kT} \nonumber \]

we get:

\[q_x= \dfrac{1}{2} \sqrt{\dfrac{π}{a}} = \dfrac{1}{2} \sqrt{\dfrac{π 8m kT }{ h^2 }} L \nonumber \]

or more commonly presented as:

\[q_x = \dfrac{L}{\Lambda} \nonumber \]

where \(\Lambda\) is the de Broglie wavelength and is given by

\[ \Lambda = \dfrac{h}{\sqrt{2 π 8m kT}} \nonumber \]

Multiplying the expressions for \(q_x\), \(q_y\) and \(q_z\) (Equation \(\ref{times1}\)) and using \(V\) as the volume of the box \(L^3\), we arrive at:

\[q_\text{trans} = \left( \dfrac{\sqrt{2 π 8m kT}} {h} \right)^{3/2} V = \dfrac{ V}{\Lambda^3} \label{parttransation}     \]

This is usually a very large number (1020) for volumes of 1 cm3 for small molecular masses. This means that such a large number of translational states are accessible and available for occupation by the molecules of a gas. This result is very similar to the result of the classical kinetic gas theory that said that the observed energy of an ideal gas is:

\[U=\dfrac{3}{2} nRT \nonumber \]

We postulate therefore that the observed energy of a macroscopic system should equal the statistical average over the partition function as shown above. In other words: if you know the particles your system is composed of and their energy states you can use statistics to calculate what you should observe on the whole ensemble.

 

Calculate the translational partition function of an \(I_2\) molecule at 300K. Assume V to be 1 liter.

###### Solution

Mass of \(I_2\) is \(2 \times 127 \times 1.6606 \times 10^{-27} kg\)

\[\begin{align*} 2πmkT &= 2 \times 3.1415 \times (2 \times 127 \times 1.6606 \times 10^{-27}\, kg) \times 1.3807 \times 10^{-23} \, J/K \times 300 K \\[4pt] &= 1.0969 \times 10^{-44}\; J\, kg \end{align*} \]

\[\begin{align*} Λ &= \dfrac{h}{\sqrt{2 π m kT}} \\[4pt] &= \dfrac{6.6262 \times 10^{-34}\;J\, s}{ \sqrt{1.0969 \times 10^{-44}\, J \, kg}} = 6.326 \times 10^{-12}\;m \end{align*} \]

The via Equation \ref{parttransation}

\[q_\text{trans}= \dfrac{V}{Λ^3}= \dfrac{1000 \times 10^{-6} m^3}{(6.326 \times 10^{-12} \; m)^3}= 3.95 \times 10^{30} \nonumber \]

This means that \(3.95 \times 10^{30}\) quantum states are thermally accessible to the molecular system

## Contributors and Attributions

    
- www.chem.iitb.ac.in/~bltembe/pdfs/ch_3.pdf


## 18.2: Most Atoms are in the Ground Electronic State
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.02%3A_Most_Atoms_are_in_the_Ground_Electronic_State

Writing the electronic energies as \(E_1, E_2 ,E_3, ...\) with corresponding degeneracies \(g_1, g_2, g_3, \ldots\). The electronic partition function is then given by the following summation:

\[ q_{el}(T) = g_1 e^{-E_1/kT} + g_2 e^{-E_2/kT} + g_3 e^{-E_3/kT} + \ldots \label{Q1}   \]

Usually, the differences in electronic energies are significantly greater than thermal energy \(kT\):

\[ k T \ll E_1 < E_2 < E_3 \nonumber \]

If we treat the lowest energy electronic state \(E_1\) as the reference value of zero of energy, the electronic partition function (Equation \ref{Q1}) can be approximated as:

\[q_{elec}(T) = g_1 + g_2 e^{-E_2/kT} + g_3 e^{-E_3/kT} + \ldots \label{3.24}   \]

Typically electronic states are tens of thousands of wave numbers above the ground state. For example, the first excited electronic state of nitric oxide (NO) is ~40,000 cm-1. Using this value:

\[ \frac{E_2}{kT} = \frac{40000\text{ cm}^{-1}}{kT} = \frac{10^4\text{ K}}{T} \nonumber \]

That means, that even at 1,000 K, the value of the second term in {\reference{3.24}} is:

\[ g_2 e^{-10} = g_2 4.5\times 10^{-5} \nonumber \]

The result is that the higher electronic states are not accessible under ordinary temperatures. There are some cases, however, where the first excited state lies much closer to the ground state, but these are the exception rather than the rule.

 

Find the electronic partition of \(\ce{H_2}\) at 300 K.

###### Solution

The lowest electronic energy level of \(\ce{H_2}\) is near \(- 32\; eV\) and the next level is about \(5\; eV\) higher. Taking -32 eV as the zero (or reference value of energy), then

\[q_{el} = e_0 + e^{-5 eV/ kT} + ... \nonumber \]

At 300 K, T = 0.02\; eV and

\[ \begin{align*} q_{el} &= 1 + e^{-200} +... \\[4pt] &\approx 1.0 \end{align*} \]

Where all terms other than the first are essentially 0. This implies that \(q_{el} = 1\).

The physical meaning of the result from Example 18.2.1
 is that only the ground electronic state is generally thermally accessible at room temperature.

## Contributors and Attributions

    
- www.chem.iitb.ac.in/~bltembe/pdfs/ch_3.pdf


## 18.3: The Energy of a Diatomic/Polyatomic Molecule Can Be Approximated as a Sum of Separate Terms
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.03%3A_The_Energy_of_a_Diatomic_Polyatomic_Molecule_Can_Be_Approximated_as_a_Sum_of_Separate_Terms

A monatomic gas has three degrees of freedom per molecule, all of them translational:

    
- movement in x-direction
    
- movement in y-direction
    
- movement in z-direction

A polyatomic gas, including diatomic molecules, has other levels that you can 'stuff' energy into. Polyatomic molecules can rotate and vibrate, and if enough energy is available you could also excite the electrons involved in the \(σ\) and \(π\) bonds. A reasonable approximation of the partition function of the molecule would become:

\[q_\text{tot}(V,T) = q_\text{trans}q_\text{vib}q_\text{rot}q_\text{elec}  \nonumber \]

The partition function of a molecular idea gas is then:

\[ Q(N,V,T) = \frac{(q_\text{trans}q_\text{vib}q_\text{rot}q_\text{elec})^N}{N!}  \nonumber \]

The total energy of the molecule is then the sum of the translation, vibrational, rotational, and electronic energies:

\[E_{tot} = E_\text{trans}E_\text{vib}E_\text{rot}E_\text{elec}  \nonumber \]

We will only scratch the surface of the additional degrees of freedom and their partition functions.

## Electronic

At room temperature the system is usually in its ground electronic state. This means that the electronic partition function \(q_\text{elec} = 1\). Usually we do not have to worry about these degrees of freedom. If we do, there are usually just a few levels to worry about. This includes their degeneracy g. If there is a single state at a certain energy (\(g=1\)), two states (\(g=2\)), or more states, we must multiply the Boltzmann factor by this degeneracy number.

If there are more than one state to worry about, we could follow the same procedure as we did for the translational states:

    
- Define the energy states and their degeneracies
    
- Compose the partition function \(q\) for the molecule and \(Q\) for the gas
    
- Use the (\(\beta\) or \(T\)) derivative of \(\ln Q\) to determine \(\langle E\rangle\)
    
- Use the \(T\) derivative of \(U \approx\langle E\rangle\) to find the contribution to the heat capacity


## 18.4: Most Molecules are in the Ground Vibrational State
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.04%3A_Most_Molecules_are_in_the_Ground_Vibrational_State

The vibrational energy levels of a diatomic are given by:

\[E_v = (v +1/2) h \nu \nonumber \]

where is \(\nu\) the vibrational frequency and \(v\) is the vibrational quantum number. In this case, it is easy to sum the geometric series shown below:

\[\begin{align*} q_\text{vib} &= \sum_{v=0}^{\infty} e^{-( v + 1/2) h\nu / k T} \\[4pt] &= e^{-h \nu/ 2kT} \left( 1 + e^{-h \nu/ kT} + e^{-2 h \nu/ kT} + ... \right) \end{align*} \]

or rewritten as:

\[ q_\text{vib} = e^{-h \nu / 2kT} \left( 1 +x + x^2 +x^3 + ... \right) \label{eq0} \]

where \(x = e^{-h \nu/kT} \). Given the following power series expansion:

\[ \dfrac{1}{1 - x} = 1 + x + x^2 + x^3 + x^4 + .... \nonumber \]

Equation \(\ref{eq0}\) can be rewritten as:

\[ q_\text{vib} = e^{-h \nu / 2kT} \left( \dfrac{1}{1-x} \right) \nonumber \]

or:

\[q_\text{vib} = \dfrac{e^{-h \nu / 2 k T}} {1 - e^{-h \nu/ k T}} \label{eq1} \]

If the zero of energy scale is at \(h \nu /2kT\), then Equation \(\ref{eq1}\) can be rewritten as:

\[q_\text{vib} \approx \dfrac{1} {1 - e^{-h \nu / kT}} \label{VIBQ} \]

A vibrational temperature \(Θ_\text{vib}\) may be defined as:

\[ Θ_\text{vib}= \dfrac{ hc \tilde{\nu}}{k} \nonumber \]

where \(\tilde{\nu}\) is the vibrational frequency in cm-1. \(Θ_\text{vib}\) is a good way to express the stiffness of the vibrating bond in units of the Boltzmann constant. Because the stiffness obviously depends on what bond your are talking about, this is a good way to do the same thing we did for the critical temperature of the non-ideal gases.

     | 
        

             | Molecule
             | g
             | Bond Length (pm)
             | \(ω\) (cm-1)
             | \(Θ_\text{vib}\) (K)
             | \(\tilde{B}\) (cm-1)
             | \(Θ_\text{rot}\) (K)
             | Force constant \(k\) (dynes/cm)
             | \(D_0\) (kcal/ mol)
        
    
    Table \(\PageIndex{1}\) : Representative molecular data for a few diatomics
    
        

             | \(H_2\)
             | 1
             | 0.7474
             | 4400
             | 6332
             | 60.9
             | 87.6
             | 5.749
             | 103.2
        
        

             | \(D_2\)
             | 1
             | 0.7415
             | 3118
             | 4487
             | 30.45
             | 43.8
             | 5.77
             | 104.6
        
        

             | \(N_2\)
             | 1
             | 1.097
             | 2358
             | 3393
             | 2.001
             | 2.99
             | 22.94
             | 225.1
        
        

             | \(O_2\)
             | 3
             | 1.207
             | 1580
             | 2274
             | 1.446
             | 2.08
             | 11.76
             | 118.0
        
        

             | \(Cl_2\)
             | 1
             | 1.987
             | 560
             | 805
             | 0.244
             | 0.351
             | 3.2
             | 57.0
        
        

             | \(CO\)
             | 1
             | 1.128
             | 2170
             | 3122
             | 1.931
             | 2.78
             | 19.03
             | 255.8
        
        

             | \(NO\)
             | 2
             | 1.15
             | 190
             | 2719
             | 1.695
             | 2.45
             | 15.7
             | 150.0
        
        

             | \(HCl\)
             | 1
             | 1.275
             | 2938
             | 4227
             | 10.44
             | 15.02
             | 4.9
             | 102.2
        
        

             | \(HI\)
             | 1
             | 1.609
             | 2270
             | 3266
             | 6.46
             | 9.06
             | 3.0
             | 70.5
        
        

             | \(Na_2\)
             | 1
             | 3.096
             | 159
             | 229
             | 0.154
             | 0.221
             | 0.17
             | 17.3
        
        

             | \(K_2\)
             | 1
             | 3.979
             | 92.3
             | 133
             | 0.0561
             | 0.081
             | 0.10
             | 11.8
        
    

 

The vibrational frequency of of \(I_2\) is \(214.57\; cm^{-1}\). Calculate the vibrational partition function of \(I_2\) at 300 K.

Solution:

\[\dfrac{h\nu}{kT} = \dfrac{ 214.57}{209.7} = 1.0232 \nonumber \]

so

\[e^{-h\nu/kT} = 0.3595 \nonumber \]

and

\[q_\text{vib} = \dfrac{1}{1-0.3595} = 1.561 \nonumber \nonumber \]

This implies, as before, that very few vibrational states are accessible and much less than rotation states and many orders less than translation states.

## Vibrational Heat Capacity

The vibrational energy is given by the above expression and the molar heat capacity at constant volume, \(\bar{C}_V\) is given by:

\[ \bar{C}_V= \left(\dfrac{\partial E}{\partial T} \right)_V \nonumber \]

We have:

\[ \begin{align} \dfrac{\partial }{\partial T} &= \dfrac{\partial \beta}{\partial T} \dfrac{∂}{\partial \beta} \\[4pt] &= \dfrac{-1}{kT^2} \dfrac{\partial }{\partial \beta} \\[4pt] &= \left(-k \beta^2 \right) \left(\dfrac{\partial }{\partial \beta}\right) \label{3.54} \end{align} \]

Therefore:

\[\bar{C}_V = (-k \beta^2 ) \left(\dfrac{\partial ε_\text{vib}}{\partial \beta}\right) \nonumber \]

and when the vibrational partition function (Equation \(\ref{VIBQ}\)) is introduced:

\[\begin{align} q_\text{vib} &= -k \beta^2 \dfrac{ \left[ (1 - e^{-hc \nu / k T}) (-hc \tilde{\nu}) - e^{-hc \nu / k T} (+ hc\tilde{\nu}) \right] e^{-hc \nu / k T} }{ (1 - e^{-hc \nu / k T})^2 } hv \tilde{\nu} \\[4pt] &= k \left( \dfrac{ Θ_\text{vib} }{T} \right)^2 \dfrac{ e^{- Θ_\text{vib} /T} }{ \left( 1- e^{- Θ_\text{vib}/T} \right)^2 } \label{FinalQ} \end{align} \]

For large \(T\), the \(\bar{C}_V\) becomes:

\[N_A k = R \nonumber \]

and for small T, \(\bar{C}_V\) goes to zero as demonstrated in Figure 18.4.1 .

Figure 18.4.1 : Vibrational heat capacity of a diatomic

The vibrational heat capacity is shown as function of the reduced temperature \(T/Θ\) to get a general picture valid for all diatomic gases. Compare the parameters on Table 18.4.1 to see on what different absolute scales we have to think for different gases. Clearly the vibrational contribution to the heat capacity depends on temperature. For many molecules (especially light ones), the vibrational contribution only kicks in at quite high temperatures.

The value of \(Θ_\text{vib}\)﻿ is determined mostly by

    
- the strength of a bond (the stronger the higher \(Θ_\text{vib}\) )
    
- the (effective) mass of the molecule (the lighter the higher \(Θ_\text{vib}\) )

Molecules with low \(Θ_\text{vib}\) often dissociate at lower temperatures, although the harmonic oscillator model is not sufficient to describe that phenomenon.

## Vibrational Populations

We can calculate the fraction of molecules in each vibrational state. The fraction of molecules in the \(v\)th vibrational state is given by:

\[ f_v = \frac{e^{-h\nu(v+\frac{1}{2})/kT}}{q_\text{vib}} \nonumber \]

Substituting in Equation \(\ref{eq1}\), we get:

\[\begin{split} f_v &= \left(1-e^{-h\nu/kT}\right)e^{-h\nu v/kT} \\ &=  \left(1-e^{-\Theta_\text{vib}/T}\right)e^{-\Theta_\text{vib} v/T} \end{split} \label{vib1} \]

We can plot the fraction molecules in each vibrational state.

The vibrational population of Cl2 at 300 K. Most of the molecules are in the ground vibrational state, \(v=0\).

From the figure, we can see that most of the Cl2 molecules are in the ground vibrational state at room temperature (300 K). This is true for most molecules. Only molecules with very weak bonds and low vibrational temperatures will populate a significant fraction of molecules in excited vibrational states.

## Contributors and Attributions

    
- www.chem.iitb.ac.in/~bltembe/pdfs/ch_3.pdf


## 18.5: Most Molecules are Rotationally Excited at Ordinary Temperatures
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.05%3A_Most_Molecules_are_Rotationally_Excited_at_Ordinary_Temperatures

The rotational quantum number is \(J\) and the energy of the rotations is:

\[E(J)= \tilde{B} J(J+1) \nonumber \]

Where \(\tilde{B}\) is in units of cm-1 and is equivalent to:

\[\frac{h}{8\pi^2Ic} \nonumber \]

Where \(c\) is the speed of light in units of cm-1. However, with the exception of the ground state (i.e., \(J=0\)), multiple eigenstates exist for a given value of \(J\). This is a form of degeneracy, (\(g\)), and the number of levels per energy goes as 1, 3, 5, 7, 9 etc or:

\[g(J)=2J+1 \nonumber \]

Therefore, the summation to find the partition function \(q_\text{rot}(T)\) contains an extra factor \(g=2J+1\). This factor is mathematically very handy, because it is the derivative of:

\[g(J)=J(J+1) \nonumber \]

This makes it possible to change variables to \(X=J(J+1)\) and the integration becomes very easy. Notice that just like in the translation partition function, we approximate the summation with an integral. However, because we are dealing with far fewer levels, this is less justified in the rotational case. How justified it is depends on the gas and the temperature we consider. Roughly speaking we should be at a temperature \(T>> Θ_\text{rot}\).

 

Look at table 18.2. When do we need to actually work out the (discrete) summation instead of making a (continuous) integration out of it?

    Answer
    
    
Only for the lightest gases like \(\ce{He}\) and \(\ce{H2}\) do we need to worry and then only at pretty low cryogenic circumstances. At room temperature, we can take the rotational levels as a continuous set and use an integral. Notice that the vibrational \(Θ\) values are much larger! At \(T=300\,\text{K}\), usually only a single level is occupied and we are in the discrete limit. On the surface of the sun that would be a different matter of course.
    

The rotational constant \(B\) is directly linked to the moment of inertia:

\[ I = μr^2 \nonumber \]

Where \(μ\) is the reduced mass of the molecule:

\[\dfrac{1}{μ} = \dfrac{1}{m_1} + \dfrac{1}{m_2} \nonumber \]

and \(r\) is the bond length. Again we can scale the behavior of different systems to one and the same picture by introducing a characteristic temperature:

\[ \Theta_{rot} = \dfrac{hb}{k} = \dfrac{\hbar^2}{2Ik_b} \nonumber \]

As we did for the translations, we can calculate the moment \(\langle \epsilon \rangle\). For vibrations we get a relatively complicated function of temperature. However, for rotations, the moment is simply equal to \(NkT\) and this means that the rotational contribution to the molar \(C_v\) of a diatomic is simply \(R\). As the vibrational and electronic contributions to the heat capacity are typically negligible at room temperature, we get:

    
- monatomic gas \[C_v= C_v^{trans} = \dfrac{3}{2} nR \nonumber \]
    
- diatomic \[\begin{align} C_v &= C_v^{trans}+C_v^{rot} \\[4pt] &= \dfrac{3}{2} nR + nR \\[4pt] &= \dfrac{5}{2}nR \end{align} \nonumber \]

Rotational energies are less than vibrational and electronic energies and, at room temperature, many rotational states will be populated.

The normalized rotational population of HCl at room temperature.


## 18.6: Rotational Partition Functions of Diatomic Gases Contain a Symmetry Number
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.06%3A_Rotational_Partition_Functions_of_Diatomic_Gases_Contain_a_Symmetry_Number

The rotational energy levels of a diatomic molecule are given by:

\[E_\text{rot}(J) = \tilde{B} J (J + 1) \label{Eq0}   \]

where:

\[\tilde{B} = \dfrac{h}{8 π^2 I c} \nonumber \]

Here, \(\tilde{B}\) is the rotational constant expressed in cm-1. The rotational energy levels are given by:

\[ E_j = \dfrac{J(J+1) h^2}{8 \pi I} \nonumber \]

where \(I\) is the moment of inertia of the molecule given by \(μr^2\) for a diatomic, and \(μ\) is the reduced mass, and \(r\) the bond length (assuming rigid rotor approximation). The energies can be also expressed in terms of the rotational temperature, \(Θ_\text{rot}\), defined as:

\[ Θ_\text{rot} = \dfrac{r^2}{8 \pi^2 I k} \label{3.12}   \]

The interpretation of \(θ_\text{rot}\) is as an estimate of the temperature at which thermal energy (\(\approx kT\)) is comparable to the spacing between rotational energy levels. At about this temperature the population of excited rotational levels becomes important. See Table 1.

    Table 1: Select Rotational Temperatures. In each case the value refers to the most common isotopic species.
     | 
        

             | Molecule
             | \(H_2\)
             | \(N_2\)
             | \(O_2\)
             | \(F_2\)
             | \(HF\)
             | \(HCl\)
             | \(CO_2\)
             | \(HBr\)
             | \(CO\)
        
    
    
        

             | \(\Theta_\text{rot}\)
             | 87.6
             | 2.88
             | 2.08
             | 1.27
             | 30.2
             | 15.2
             | 0.561
             | 12.2
             | 2.78
        
    

In the summation for the expression for rotational partition function (\(q_\text{rot}\)), Equation \(\ref{3.13}\), we can do an explicit summation:

\[q_\text{rot} = \sum_{j=0} (2J+1) e^{-E_J/ k T} \label{3.13}   \]

if only a finite number of terms contribute. The factor \((2J+1)\) for each term in the expansion accounts for the degeneracy of a rotational state \(J\). For each allowed energy \(E_J\) from Equation \(\ref{Eq0}\) there are \((2 J + 1)\) eigenstates. The Boltzmann factor must be multiplied by \((2J+ 1)\) to properly account for the degeneracy these states:

\[(2J+ 1)e^{ -E_J / k T} \nonumber \]

If the rotational energy levels are lying very close to one another, we can integrate similar to what we did for \(q_{trans}\) previously to get:

\[q_\text{rot} = \int _0 ^{\infty} (2J+1) R^{-\tilde{B} J (J+1) / k T} dJ \nonumber \]

This integration can easily be done by substituting \(x = J ( J+1)\) and \(dx = (2J + 1) dJ\):

\[q_\text{rot} = \dfrac{kT}{\tilde{B}} \label{3.15}   \]

For a homonuclear diatomic molecule, rotating the molecule by 180° brings the molecule into a configuration which is indistinguishable from the original configuration. This leads to an overcounting of the accessible states. To correct for this, we divide the partition function by \(σ\), which is called the symmetry number and is equal to the distinct number of ways by which a molecule can be brought into identical configurations by rotations. The rotational partition function becomes:

\[q_\text{rot}= \dfrac{kT}{\tilde{B} σ} \label{3.16}   \]

or commonly expressed in terms of \( Θ_\text{rot}\):

\[q_\text{rot}= \dfrac{T}{ Θ_\text{rot} σ} \label{3.17}   \]

 

What is the rotational partition function of \(H_2\) at 300 K?

###### Solution

The value of \(\tilde{B}\) for \(H_2\) is 60.864 cm-1. The value of \(k T\) in cm-1 can be obtained by dividing it by \(hc\), i.e., which is \(kT/hc = 209.7\; cm^{-1}\) at 300 K. \(σ = 2\) for a homonuclear molecule. Therefore from Equation \(\ref{3.16}\),

\[\begin{align*} q_\text{rot} &= \dfrac{kT}{\tilde{B} σ} \\[4pt] &= \dfrac{209.7 \;cm^{-1} }{(2) (60.864\; cm^{-1})} \\[4pt] &= 1.723 \end{align*} \]

Since the rotational frequency of \(H_2\) is quite large, only the first few rotational states are accessible at 300 K

## Contributors and Attributions

    
- www.chem.iitb.ac.in/~bltembe/pdfs/ch_3.pdf


## 18.7: Vibrational Partition Functions of Polyatomic Molecules Include the Partition Function for Each Normal Coordinate
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.07%3A_Vibrational_Partition_Functions_of_Polyatomic_Molecules_Include_the_Partition_Function_for_Each_Normal_Coordinate

As with diatomic molecules, the energies of polyatomic molecules can be approximated by the sum of its individual degrees of freedom. Therefore, we can write the partition function as:

\[ Q(N,V,T) = \frac{[q(V,T)]^2}{N!} \nonumber \]

We can write the polyatomic analog to diatomic molecules:

\[ Q(N,V,T) = \frac{(q_\text{trans}q_\text{rot}q_\text{vib}q_\text{elec})^N}{N!} \nonumber \]

When derived for diatomic molecules, we assumed the rigid rotor model for rotations and the harmonic oscillator for vibrations. This allowed us to separate the rotational motion from the vibrational motion of the molecule. Polyatomic molecules are a bit more complicated, but we will still make use of these approximations.

The number of translational states available to any given molecule is far greater than the number of molecules in the system. \(q_\text{trans}\) is given by:

\[ q_\text{trans} = \left[\frac{2\pi MkT}{h^2}\right]^{3/2}V \nonumber \]

where \(M\) is the mass of the particle. Moving to the electronic partition function:

\[ q_\text{elec} = \sum_i{g_{i}e^{-E_i/kT}}  \nonumber \]

where \(E_i\) is the energy of the electronic state \(i\) and {g_i} is its degeneracy. Electronic states are typically spaced far apart from each other. The probability of the system being in any state but the ground state is extremely small. We can therefore simplify the electronic partition function to include only the ground electronic state:

\[ q_\text{elec} = g_{e1}e^{D_e/kT}  \nonumber \]

where \(-D_e\) is the energy of the ground electronic state. To complete the polyatomic partition function, we still need \(q_\text{vib}\) and \(q_\text{rot}\). We will finish this section with \(q_\text{vib}\) and talk about \(q_\text{rot}\) in the next.

The vibrational motion of diatomic molecules can be expressed as a set of independent harmonic oscillators. For polyatomic molecules, the independent vibrational motions are referred to as normal modes of vibration. The vibrational energy is then the sum of the energies for each normal mode:

\[ E_\text{vib} = \sum_i^\alpha{\left(v_i + \frac{1}{2}\right)h\nu}  \nonumber \]

where \(\nu_i\) is the vibrational frequency for the \(i\)th normal mode and \(\alpha\) is the number of vibration degrees of freedom. A linear molecule has \(3n-5\) vibrational degrees of freedom and a nonlinear molecule has \(3n-6\) vibrational degrees of freedom. Because the normal modes are independent of each other, we can take out results from previous sections:

\[ q_\text{vib} = \prod_i^\alpha{\frac{e^{-\theta_{\text{vib},i}/2T}}{1-e^{-\theta_{\text{vib},i}/T}}}  \nonumber \]

\[ E_\text{vib} = Nk \sum_i^\alpha{\left( \frac{\theta_{\text{vib},i}}{2} + \theta_{\text{vib},i} \frac{e^{-\theta_{\text{vib},i}/T}}{1-e^{-\theta_{\text{vib},i}/T}} \right)}  \nonumber \]

\[ C_{V,\text{vib}} = Nk \sum_i^\alpha{\left( \left(\frac{\theta_{\text{vib},i}}{2}\right)^2 + \frac{e^{-\theta_{\text{vib},i}/T}}{(1-e^{-\theta_{\text{vib},i}/T})^2} \right)}  \nonumber \]

where \(\theta_{\text{vib},i}\) is the characteristic vibrational temperature defined by:

\[ \theta_{\text{vib},i} =\frac{h\nu_i}{k} \nonumber \]

## Vibrational Entropy

There is a great deal of utility for thermodynamic functions calculated from the vibrational normal modes of a molecule. The vibrational energy and entropy depend on the shape a multidimensional potential energy surface. If one performs a conformational search of macromolecule it is one obtains energies and structures but little direct information concerning the shape of the potential energy surface for each conformation. The vibrational entropy gives a means determining whether there are significant entropic differences in the structures and therefore whether certain conformations will be favored based on the entropy.

However, it is possible to take appropriate linear combinations of the coordinates so that the cross terms are eliminated and the classical Hamiltonian as well as the operator corresponding to it contains no cross terms and in terms of the new coordinates, the Hamiltonian can be written as,

\[ H = \sum_{i=1}^{f} \dfrac{h^2}{2 \mu_i} \dfrac{\partial}{\partial q_i^2}+ \sum_{i=1}^{f} \dfrac{k_i}{2} q_i^2 \label{3.81} \]

Here, the degrees of freedom \(f\) is \(3N - 5\) for a linear molecule and \(3N - 6\) for a nonlinear molecule. Here, \(k_i\) is the force constant and \(μ_i\) is the reduced mass for that particular vibrational mode which is referred to as a normal mode.

Figure 18.7.1 : The three vibrational modes of water, the symmetric stretch (3656.7 cm-1, 5160 K ), the asymmetric stretch (3755.8 cm-1 , 5360 K ) and the bending mode (1594.8 cm-1 ,2290 K) are shown. The vibrational frequencies and the characteristic temperature for each mode are shown in parenthesis. Although not shown in the animation, the oxygen atom also moves with each of these normal modes.

The Equation \(\ref{3.81}\) represents \(f\) linearly independent harmonic oscillators and the total energy for such a system is

\[ \epsilon_{vib} = \sum_{i=1}^{f} \left( v_i + \dfrac{1}{2} \right) h \nu_i \nonumber \]

The vibrational frequencies are given by

\[ \nu_i = \dfrac{1}{2 \pi} \sqrt{\dfrac{k_i}{\mu_i}} \nonumber \]

The vibrational partition function is given by the product of \(f\) vibrational functions for each frequency.

\[ q_{vib} = \prod_{i=1}^f \dfrac{ e^{-\Theta_{vib,i}/2T} }{1- e^{-\Theta_{vib,i}/T}} \label{Qvib1} \]

with

\[ \Theta_{vib,i} = \dfrac{h\nu_i}{k_B} \nonumber \]

As with the previous discussion regarding simple diatomics, \(\Theta_{vib,i}\) is called the characteristic vibrational temperature. The molar energies and the heat capacities are given by

\[ \langle E_{vib} \rangle = Nk \sum_{i=1}^f \left[ \dfrac{ \Theta_{vib,i} }{2} + \dfrac{ \Theta_{vib,i} e^{-\Theta_{vib,i}/T} }{1- e^{-\Theta_{vib,i}/T}} \right] \nonumber \]

and

\[ \bar{C}_V = Nk_B \sum_{i=1}^f \left( \dfrac{ \Theta_{vib,i} }{T} \right)^2 \dfrac{ e^{-\Theta_{vib,i}/T} }{\left(1- e^{-\Theta_{vib,i}/T}\right)^2} \nonumber \]

 

The three characteristic vibrational temperatures for \(\ce{NO2}\) are 1900 K, 1980 K and 2330 K. Calculate the vibrational partition function at 300 K.

###### Solution

The vibrational partition is (Equation \(\ref{Qvib1}\))

\[ q_{vib} = \prod_{i=1}^f \dfrac{ e^{-\Theta_{vib,i}/2T} }{1- e^{-\Theta_{vib,i}/T}} \nonumber \]

If we calculate \(q_{vib}\) by taking the zero point energies as the reference points with respect to which the other energies are measured

\[\begin{align*} q_{vib} &= \prod_{i=1}^f \dfrac{ 1 }{1- e^{-\Theta_{vib,i}/T}} = \left( \dfrac{ 1 }{1- e^{-1900/300}} \right) \left( \dfrac{ 1 }{1- e^{-1980/300}} \right) \left( \dfrac{ 1 }{1- e^{-2330/300}} \right) \\[4pt] & =(1.0018) ( 1.0014)(1.0004) = 1.0035 \end{align*} \]

The implication is that very few vibrational states of \(\ce{NO2}\) (other than the ground vibrational state) are accessible at 300 K. This is standard of the vibrations of most molecules.


## 18.8: Rotational Partition Functions of Polyatomic Molecules Depend on the Sphar of the Molecule
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.08%3A_Rotational_Partition_Functions_of_Polyatomic_Molecules_Depend_on_the_Sphar_of_the_Molecule

For a polyatomic molecule containing \(N\) atoms, the total number of degrees of freedom is \(3N\). Out of these, three degrees of freedom are taken up for the translational motion of the molecule as a whole. For nonlinear molecules, there are three rotational degrees of freedom and the \(3N – 6\) vibrational degrees. For linear molecules, the rotational motion along the molecular axis is quantum mechanically not meaningful as the rotated configuration is indistinguishable from the original configuration. Therefore, linear molecules have two rotational degrees of freedom and \(3N – 5\) vibrational degrees of freedom.

To investigate the rotational motion, we need to fix the center of mass of the molecule and calculate the three principal moments of inertia \(I_A\), \(I_B\), and \(I_C\) of the ellipsoid of inertia. The center of mass is defined as the point for which the following identities hold:

\[ \sum_i m_i x_i = \sum_i m_i y_i = \sum_i m_i z_i \nonumber \]

The inertia products are defined by:

\[ I_{xx} = \sum_i m_i \left(y_i^2+ z^2_i\right) \nonumber \]

\[ I_{xy} = \sum_i m_i \left(x_i y_i\right) \nonumber \]

The other components \(I_{yy}\), \(I_{xz}\),.. are defined analogously. To find the direction cosines \(\alpha_i, \beta_o, \gamma_i\) of the three principle moments of inertia, we need to solve the following matrix equations:

\[ \alpha (I_{xx} - \eta) - \beta I_{xy} - \gamma I_{xz} =0\nonumber \]

\[ \alpha I_{xy} - \beta (I_{yy} - \eta) - \gamma I_{yz} = 0\nonumber \]

\[ -\alpha I_{xz} - \beta I_{yz} + \gamma (I_{zz} - \eta ) =0\nonumber \]

If the off diagonal terms \(I_{xy}\) are zero in the above equations, then the \(x\), \(y\), \(z\) axis will be the principal axis. The energy of a rotor with the three moments of inertia \(I_A\), \(I_B\). and \(I_C\) is given by:

\[\begin{align*} \epsilon &= \dfrac{1}{2} I_A \omega_A^2 + \dfrac{1}{2} I_B \omega_B^2 + \dfrac{1}{2} I_C \omega_C^2 \\[4pt] &= \dfrac{L_A^2}{2I_A} + \dfrac{L_B^2}{2I_B} + \dfrac{L_C^2}{2I_C} \end{align*} \]

Each of the rotational degrees of freedom will have a characteristic rotational temperature in terms of the moment of inertia:

\[ \Theta_{rot,i} = \frac{hbar^2}{2I_ik} \qquad i=A,B,C  \nonumber \]

There are many different shapes of molecules and these shapes affect the rotational behavior of the molecules. Molecules are therefore classified according to symmetry into different groups called tops. The three different tops are:

\[ \text{Spherical top} \qquad \Theta_{rot,A} = \Theta_{rot,B} = \Theta_{rot,C}  \nonumber \]

\[ \text{Symmetric top} \qquad \Theta_{rot,A} = \Theta_{rot,B} \neq \Theta_{rot,C} \nonumber \]

\[ \text{Asymmetric top} \qquad \Theta_{rot,A} \neq \Theta_{rot,B} \neq \Theta_{rot,C} \nonumber \]

## Spherical Tops

The spherical top can be solved exactly to give:

\[ E_J = \frac{J(J+1)\hbar^2}{2I}  \nonumber \]

\[ g_J = (2J+1^2) \qquad J=0,1,2,\ldots  \nonumber \]

The rotational partition function is:

\[\begin{split} q_\text{rot} &= \sum_{J=0}^\infty (2J+1)^2 e^{\hbar^2J(J+1)/2IkT} \\ &= \sum_{J=0}^\infty (2J+1)^2 e^{\Theta_\text{rot}J(J+1)/T} \end{split} \nonumber \]

For almost all spherical top molecules:

\[ \Theta_\text{rot} \gg T \nonumber \]

Therefore, we can convert the sum to an integral:

\[ q_\text{rot} = \frac{1}{\sigma}\int_{0}^\infty (2J+1)^2 e^{\Theta_\text{rot}J(J+1)/T}  \nonumber \]

where we have now included the symmetry term, \(\sigma\). Solving for this integral, we get:

\[ q_\text{rot} = \frac{\pi^{1/2}}{\sigma}\left(\frac{T}{q_\text{rot}}\right)^{3/2}   \nonumber \]

## Symmetric Tops

Here, \(\omega_A\), \(\omega_B\), and \(\omega_C\) are the three angular speeds and \(L_A\), \(L_B\), and \(L_C\) are the three angular momenta. For a symmetric top molecule such as ammonia, or chloromethane, two components of the moments of inertia are equal, i.e., \(I_B = I_C\). The rotational energy levels of such a molecule are specified by two quantum numbers \(J\) and \(K\). The total angular momentum is determined by \(J\) and the component of this angular momentum along the unique molecular axis is determined by \(K\). The energy levels are given by:

\[ \epsilon_{J,K} = \tilde{B} J(J+1) + (\tilde{A} - \tilde{B}) K^2\nonumber \]

with rotational constants in units of wavenumbers:

\[ \tilde{B} = \dfrac{h}{8\pi^2 c I_B}\nonumber \]

and:

\[ \tilde{A} = \dfrac{h}{8\pi^2 c I_A}\nonumber \]

where

    
- \(J\) takes on values \(0,1,2,.... \infty \) and
    
- \(K = -J, -J + 1, - J + 2,...0, 1, 2,...J\).

The rotational partition function is given by:

\[ q_{rot} = \dfrac{1}{\sigma} \sum_{J=0}^{\infty} (2J+1) e^{-\tilde{B} J(J+1)/kT} \sum_{K=-J}^{J} (2J+1) e^{\tilde{A} - \tilde{B} )K^2/kT} \nonumber \]

This can be converted to an integral and the result is:

\[ q_{rot} = \dfrac{ \sqrt{\pi}}{\sigma} \left( \dfrac{8 \pi I_B kT}{h^2} \right) \left( \dfrac{8 \pi I_A kT}{h^2} \right)^{1/2} \nonumber \]

## Asymmetric Tops

For asymmetric tops, the expressions for rotational energies are more complex and the conversions to integrations are not easy. One can actually calculate the sum of terms using a computer. An intuitive answer can be obtained by integrating over the angular momenta \(L_A\), \(L_B\) and \(L_C\) as:

\[ \int_{-\infty}^{\infty} \int_{-\infty}^{\infty} \int_{-\infty}^{\infty} e^{H(p,q)/kT} \,dL_A \,dL_B \,dL_C = \sqrt{ 2\pi I_A kT} \sqrt{ 2\pi I_B kT} \sqrt{ 2\pi I_C kT} \nonumber \]

And then multiplying by a factor of \(8 π^2 /σ h^3\), we get the rotational partition function. The factor of \(8π^2\) accounts for the angular integration. For any axis chosen in a molecule, a complete rotation contributes a factor of \(2π\). Integration over all possible orientations of this axis contribute another factor of \(4π\). The factor of \(h^3\) is for the conversion from the classical phase space to the quantum mechanical phase space.

##### Symmetry Number

As discussed previously, the symmetry number \(σ\) corrects for overcounting of rotational configurations. If the molecule has no center of symmetry (e.g. \(\ce{HCN}\)) \(\sigma = 1\) whereas if the molecule has a center of symmetry (e.g. \(\ce{CO2}\)) then \(\sigma = 2\).

The final result is:

\[ q_{rot} = \dfrac{\pi^2}{\sigma} \sqrt{\dfrac{8 \pi I_A kT}{h^2}} \sqrt{\dfrac{8 \pi I_B kT}{h^2}} \sqrt{\dfrac{8 \pi I_C kT}{h^2}} \label{big0}   \]

##### Classical Derivation (Optional)

We can explicitly obtain the classical rotational partition function of an asymmetric top by writing the classical expression for the rotational energy in terms of the Euler angles. The orientation of a rigid rotor can be specified by there Euler angles \(θ\), \(φ\), and \(ψ\) with the ranges of angles \(0\) to \(π\), \(0\) to \(2π\) and \(0\) to \(2π\) respectively. The rotational Hamiltonian for the kinetic energy can be written in terms of the angles and their conjugate momenta ( \(p_{\theta}\), \( p_{\phi}\), \(p_{\psi}\))

\[ H = \dfrac{\sin^2 \psi}{2I_A} \left( p_{\theta} - \dfrac{\cos \psi}{\sin \theta \sin \psi} ( p_{\phi} - \cos \theta p_{\psi} ) \right)^2 \nonumber \]

\[+ \dfrac{\cos^2 \psi}{2I_B} \left( p_{\theta} - \dfrac{\sin \psi}{\cos \theta \cos \psi} ( p_{\phi} - \cos \theta p_{\psi} ) \right)^2 + \dfrac{1}{2I_C} p_{\psi}^2\nonumber \]

The classical rotational partition function is given by

\[ q_{rot} = \int_{-\infty}^ {\infty} \int_{-\infty}^ {\infty} \int_{-\infty}^ {\infty} \int_{0}^ {\pi} \int_{0}^ {2\pi} \int_{0}^ {2\pi} \dfrac{1}{h^3} e ^{-H(p,q)/kT} dp_{\theta}\, dp_{\phi} \, dp_{\psi} \,d \theta \,d \phi \,d \psi \nonumber \]

The integrations can be simplified by rewriting \(H(p,q) / kT\) as

\[ \dfrac{H}{kT} = \dfrac{1}{2I_AkT} \left( \dfrac{\sin^2 \psi}{I_A} + \dfrac{\cos^2 \psi}{I_B} \right) \left( p_{\theta} + \left( \dfrac{1}{I_B} - \dfrac{1}{I_A} \right) \dfrac{\sin \psi \cos \psi}{\sin \theta \left(\dfrac{\sin^ \psi}{I_A} + \dfrac{\cos^2 \psi}{I_B} \right) } (p_{\phi} - \cos \theta p_{\psi}) \right)^2\nonumber \]

\[+ \dfrac{1}{2 kT I_AI_B \sin^2 \theta} \left( \dfrac{1}{\sin \theta \left(\dfrac{\sin^ \psi}{I_A} + \dfrac{\cos^2 \psi}{I_B} \right) } (p_{\phi} - \cos \theta p_{\psi}) \right)^2 + \dfrac{1}{2KT I_c} p^2_{\psi}\nonumber \]

Using the following integral,

\[ \int_{-\infty}^ {\infty} e^{-a(x+b)^2} dx = \int_{-\infty}^{\infty} e ^{-ax^2} dx = \sqrt{\dfrac{\pi}{a}}\nonumber \]

Integration over \(p_θ\) gives using the above expression

\[ \sqrt{ 2 \pi kT} \left( \dfrac{\sin^2 \psi}{I_A} + \dfrac{\cos^2 \psi}{I_B} \right)^{-1/2} \label{SA1}   \]

Integration over \(p_φ\) gives the factor,

\[ \sqrt{ 2 \pi kT I_AI_B} \sin \theta \left( \dfrac{\sin^2 \psi}{I_A} + \dfrac{\cos^2 \psi}{I_B} \right)^{1/2}\nonumber \]

This cancels partly the second square root in Equation \(\ref{SA1}\). Integration over \(p_ψ\) gives the factor

\[\sqrt{2 \pi k T I_c}\nonumber \]

Integration over \(θ\), \(φ\) and \(ψ\) gives a factor of \( 8 π^ 2\).

\[ \int _0^{\pi} \sin \theta \,d\theta =2\nonumber \]

\[ \int_0^{2\pi} d\phi = 2 \pi\nonumber \]

\[ \int_0^{2\pi} d \psi = 2\pi\nonumber \]

Combining all the integrals, we finally get Equation \(\ref{big0}\) after reintroduced the symmetry number \(σ\) as before with diatomic molecular rotation.

We can simplify calculations by defining characteristic rotational temperatures for each axis of rotational:

\[ \Theta _A = \dfrac{h^2}{8 \pi^2 I_A k} \nonumber \]

\[ \Theta _B = \dfrac{h^2}{8 \pi^2 I_B k} \nonumber \]

\[ \Theta_C = \dfrac{h^2}{8 \pi^2 I_C k} \nonumber \]

The polyatomic rotational partition function expressed in Equation \(\ref{big0}\) can then be re-expressed as:

\[ q_{rot} = \dfrac{\sqrt{\pi}}{\sigma}\sqrt{\dfrac{T^3}{ \Theta_A \Theta_B \Theta_C }} \label{RotQ1}   \]

or alternatively:

\[ \ln q_{rot} = \dfrac{1}{2} \ln \dfrac{\pi T}{ \Theta_A \Theta_B \Theta_C \sigma^2}\nonumber \]

 

The three characteristic rotational temperatures for \(\ce{NO_2}\) are \(111.5\, K\), \(0.624\, K\) and \(0.590\, K\). Calculate the rotational partition function at 300 K.

###### Solution

The rotational temperature is given by Equation \(\ref{RotQ1}\):

\[ q_{rot} = \dfrac{\sqrt{\pi}}{\sigma} \sqrt{\dfrac{T^3}{ \Theta_A \Theta_B \Theta_C }} \nonumber \]

The rotational partition function becomes,

\[ q_{rot} = \dfrac{1.772}{2} \sqrt{\dfrac{300\; K}{ (11.5\; K)(0.624\,K) ( 22.55\;K)}} = 2242.4 \nonumber \]

## Thermodynamics Properties

The molar thermodynamic functions can be readily calculated including average rotation energy and molar heat capacity:

\[ E_{rot} = \dfrac{3}{2} RT\nonumber \]

and:

\[\bar{C_V}= \dfrac{3}{2} R\nonumber \]

Improvements over the classical approximation for the rotational partition function derived above have been obtained. One of the improved versions (with no derivation) is:

\[ q_{rot} = q_{rot}^0 \left[ 1+ \dfrac{h^2}{96 \pi^2 kT} \left( \dfrac{2}{I_A} + \dfrac{2}{I_C} + \dfrac{2}{I_C} + \dfrac{I_C}{I_BI_B} - \dfrac{I_A}{I_BI_C} - \dfrac{I_B}{I_AI_C} \right) \right]\nonumber \]

where \( q_{rot}^0 \) is the classical approximation in Equation \(\ref{big0}\).

Comparing this result with the vibrational partition function calculation before (\(q_{vib} = 1.0035\)), give the implication that while multiple rotational states are accessible at room temperature, very few vibrational states (other than the ground vibrational state) are accessible.

## Contributors and Attributions

    
- www.chem.iitb.ac.in/~bltembe/pdfs/ch_3.pdf


## 18.9: Molar Heat Capacities
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.09%3A_Molar_Heat_Capacities

Learning Objectives

    
- Goal : Specific heat capacity data for a wide range of elements are used to assess the accuracy and limitations of the Dulong-Petit Law.
    
- Prerequisites : An introductory knowledge of statistical thermodynamics including the derivation of the vibrational (harmonic oscillator) contributions to the heat capacity are recommended.
    
- Resources you will need : This exercise should be carried out within a data analysis software environment which is capable of graphing and generating a best-fit line for an x-y data set.

The heat capacity (\(C\)) of a substance is a measure of how much heat is required to raise the temperature of that substance by one degree Kelvin. For a simple molecular gas, the molecules can simultaneously store kinetic energy in the translational, vibrational, and rotational motions associated with the individual molecules. In this case, the heat capacity of the substance can be broken down into translational, vibrational, and rotational contributions;

\[ C = C_{trans} + C_{vib} + C_{rot}\]

Monoatomic crystalline solids represent a much simpler case. Einstein proposed a simple model for such substances whereby the atoms only have vibrational energy (each atom can vibrate in three perpendicular directions around its lattice position). Specifically, the ‘Einstein Solid Model’ assumes that the atoms act like three-dimensional harmonic oscillators (with the vibrational motion of each atom in each perpendicular dimension entirely independent). Statistical mechanics provides a relatively simple expression for the constant volume molar heat capacity (\(C_{V,m}\)) of a one-dimensional harmonic oscillator

\[ C_{V,m}^{1-D} = R \left( \dfrac{\Theta_v }{T} \right)^2 \left( \dfrac{e^{-\Theta_v/2T} }{1- e^{-\Theta_v/T}} \right) ^2 \label{1}\]

where \(R\) is the universal gas constant, \(T\) is absolute temperature, and \(Θ_v\) is called the ‘characteristic vibrational temperature’ of the oscillator and depends on the vibrational frequency (\(ν\)) according to

\[ \Theta_v = \dfrac{hv}{k} \label{2}\]

with \(h\) representing Plank’s constant and \(k\) representing Boltzmann’s constant.

Since the vibrations in each dimension are assumed to be independent, the expression for the constant volume molar heat capacity of a 'three-dimensional' Einstein Solid is obtained by simply multiplying Equation \ref{1} by three;

\[ C_{V,m}^{3-D} = 3R \left( \dfrac{\Theta_v }{T} \right)^2 \left( \dfrac{e^{-\Theta_v/2T} }{1- e^{-\Theta_v/T}} \right) ^2 \label{3}\]

The temperature variation of the heat capacity of most metallic solids is well described by Equation \ref{3}. Furthermore, plots of Equation \ref{3} as a function of temperature for metals with widely varying vibrational frequencies reveal that the heat capacity always approaches the same asymptotic limit of \(3R\) at high temperatures. Stated another way, at high temperatures

\[ \lim_{T \to \infty} \left[ \left( \dfrac{\Theta_v }{T} \right)^2 \left( \dfrac{e^{-\Theta_v/2T} }{1- e^{-\Theta_v/T}} \right) ^2 \right] = 1 \label{4}\]

and Equation \ref{3} reduces to

\[ \lim_{T \to \infty} \left[ C_{V,m}^{3D} \right] = 3R \label{5}\]

(You will be asked to verify this result in the exercise below). According to Equation \ref{5}, the molar heat capacities of metallic solids should approach 24.9 J/(K mol) at high temperatures, regardless of the identity of the metal.

The vibrational frequencies of most metallic solids are usually small enough so that \(Θ_v\) lies considerably below room temperature (\(Θ_v \ll 298\, K\)). For these substances, the limits implied by Equations \ref{4} and \ref{5} are well approximated even at room temperature, leading to the result that \(C_{v,m} = 24.9\, J/(K·mol)\) for most metals at room temperature.

In the early 1800s, two French scientists by the names of Pierre Louis Dulong and Alexis Therese Petit empirically discovered the same remarkable result. The Dulong-Petit Law is normally expressed in terms of the specific heat capacity (\(C_s\)) and the molar mass (\(M\)) of the metal

\[C_s M = C_{V,m} \approx 25 (J\, K^{-1} \, mol^{-1}) \label{6}\]

where \(C_s\) represents how much heat is required to raise the temperature of 'one gram' of that substance by one degree Kelvin. Dulong and Petit, as well as other scientists of their time, used this famous relationship as a means of establishing more accurate values for the atomic weight of metallic elements (by instead measuring the specific heat capacity of the element and using the Dulong-Petit relationship, which is a relatively simple method of establishing weights in comparison to the more disputable gravimetric methods that were being used at the time to establish the equivalent weights of elements).

In the exercise below, you will look up the specific heat capacities of a number of elements that exist as simple monoatomic solids at room temperature and assess the accuracy of the Dulong-Petit law.

## Experimental Data

Consult the CRC Handbook of Chemistry and Physics (CRC Press: Boca Raton, FL) and compile a table of specific heat capacities for a large number of elements that are known to exist as monoatomic solids at room temperature. Also look up and record the molar mass of these elements. The elements that you consider should be restricted to those appearing in groups 1-14 of the periodic table. Make sure you generate a fairly large list which includes a number of elements that are normally considered as metallic in character (such as copper, iron, sodium, lithium, gold, platinum, barium, and aluminum), but also some non-metallic elements that are nonetheless monoatomic isotropic solids (such as carbon-diamond, beryllium, boron, and silicon). Heat capacities that are usually reported in the literature are not actual constant volume heat capacities (\(C_v\)), but are instead constant pressure heat capacities (\(C_p\)). Fortunately, \(C_p\) and \(C_v\) are essentially equal for simple solids (within the level of precision that we consider in this exercise), and you can assume that the values from the CRC Handbook represent \(C_s\).

## Exercises

    
- Enter the element name, the specific heat capacity, and the molar mass of each element in a spreadsheet. Calculate the product of specific heat and molar mass for each element and calculate how much this product differs from the Dulong-Petit prediction (express your result as a percent difference relative to \(3R\)).
    
- Assess the generality of the Dulong-Petit law in an alternate way by generating a plot of specific heat as a function of reciprocal Molar Mass (\(C_s\) versus \(1/M\)), which should be linear with a slope equal to 3R if the data behave according to Equation \ref{6}.
    
- Inspect your results from 1 and 2 above and identify any elements that significantly deviate from the Dulong-Petit law. When they occur, do deviations tend to be smaller or larger than 3R? Does the degree of deviation from the Dulong-Petit law seem to correlate with periodic trends in metallic (or covalent) bonding for these elements? Do deviations tend to occur more readily for elements of smaller or higher atomic weight? Explain how the type of bonding and the magnitude of the atomic weight can lead to deviations from the arguments made in Equations \ref{4}-\ref{6} above.
    
- Use the plotting method that you employed in step 2 above as a means of determining a value for the universal gas constant (\(R\)) - but make sure you throw-out any specific heat data for elements that you suspect do not fall within the limit \(Θ_v \ll 298 \,K\). Calculate the percent error in the value of \(R\) that you determine.
    
- Verify that the limit expressed in Equation \ref{4} above is true (HINT: expand each of the exponential terms in a power series and note that higher-order terms are negligible in the limit \(T \gg Θ_v\)).


## 18.10: Ortho and Para Hydrogen
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.10%3A_Ortho_and_Para_Hydrogen

The molecules of hydrogen can exist in two forms depending on the spins on the two hydrogen nuclei. If both the nuclear spins are parallel, the molecule is called ortho and if the spins are antiparallel, it is referred to as para (in disubstituted benzene, para refers to the two groups at two opposite ends, while in ortho, they are adjacent or “parallel” to each other). The spin on the hydrogen nucleus has a magnitude of \(½ ħ\). The presence of nuclear spins leads to very interesting consequences for the populations of the rotational states and on a macroscopic scale, has consequences on measured entropies and heat capacities as well. The total partition function of \(\ce{H_2}\) can be written as:

\[q_\text{tot} = q_\text{elec} q_\text{vib} q_\text{rot} q_\text{trans} q_\text{nuc} \nonumber \]

where, the subscripts refer to the respective motions. After “half” a rotation, the nuclei are superimposed on each other. Since a proton is a spin half nucleus, the total wave function must be antisymmetic with respect to the exchange of the particles. i.e.:

\[ \psi(1,2) = - \psi (2,1) \nonumber \]

The translational motion refers to the motion of the molecular center of mass and has no influence on the symmetry of the nuclear wave function. Vibrational motion depends on the magnitude of the internuclear distance and has no effect on the particle exchange. The electronic motion also has no effect on the symmetry properties of the nuclear wave function. Therefore, the product of the nuclear spin and rotational wave functions must be antisymmetric with respect to the particle exchange. For the nuclear spin functions, there are four combinations. One combination is a singlet:

\[ | \psi_{\nu,s} \rangle = \alpha(1) \beta(2) - \alpha (2) \beta (1) \nonumber \]

And the other three combinations are the three states of a triplet:

\[ \begin{align*} | \psi_{\nu,s} \rangle &= \alpha(1) \alpha(2) \\[4pt] | \psi_{\nu,s} \rangle &= \alpha(1) \beta(2) + \alpha (2) \beta (1) \\[4pt] | \psi_{\nu,s} \rangle &= \beta(1) \beta(2) \end{align*} \nonumber \]

The rotational wavefunctions (\(ψ_r\)) are given in terms of the associated Legendre polynomials \(P^{|m|}_l (x)\) where \(x = \cos θ\):

\[ | ψ_r \rangle = e^{im\phi} P^{|m|}_l (\cos \theta) \label{3.91} \]

with:

\[\begin{align} P_{l}^{(m)}(x) &=\left(1-x^{2}\right)^{| m / 2} \frac{d^{|m|} P_{l}(x)}{d x^{m |}} \\[4pt] \quad P_{l}(x) &=\frac{1}{2^{l} l !} \frac{d^{l}\left(x^{2}-1\right)^{l}}{d x^{l}} \label{3.92} \end{align} \]

When the nuclei are interchanged, \(θ\) becomes \(π - θ\) and \(φ\) is changed to \(φ + π\). The polynomials change as:

\[P_{l}(-x)=(-1)^{\prime} P_{l}(x) ; \quad P_{l}^{|m|}(-x)=(-1)^{l-|m|||} P_{l}^{|m|}(x) \label{3.93} \]

The exponential function changes as:

\[e^{i m(\phi+\pi)}=e^{i m \pi} e^{i m \varphi}=(-1)^{|m|} e^{i m \varphi} \label{3.94} \]

Therefore, the rotational wave function changes as:

\[ \begin{align} P_l(-x) &= (-1)^l P_l(x) \\[4pt] P^{|m|}_l(-x) &= (-1)^{l-|m|} P^{|m|}_l(x) \label{3.95} \end{align} \]

    
- \( | \psi_r \rangle\) is symmetrical for even \(J\), and
    
- \( | \psi_r \rangle\) is antisymmetrical for odd \(J\)

Combining the nuclear spin and the rotational parts, we see that, the product \(\psi_{r}, \psi_{m}\) must be antisymmetrical (with respect to the exchange of nuclei) for half integral nuclear spins and symmetrical for integral spins. To accomplish this, the singlet nuclear states (para) must be combined with the even rotational functions and the triplet nuclear states must be combined with the odd rotational states. The rotational partition functions for ortho and para hydrogens are, thus:

\[q_{\text{ortho}}=q_{\nu, t} q_{r, \text{odd}}=3 \sum_{J=1,3,5, \ldots}(2 J+1) e^{-J(J+1) \Theta_{R} / T} \label{3.97} \]

and:

\[q_{\text{para}}=q_{\nu,\text { s }} q_{r, \text{even}}=1 \sum_{J=0,2,4, \ldots}(2 J+1) e^{-J(J+1) \Theta_{R} / T} \label{3.98} \]

where \(Θ_R\) is the rotational temperature defined previously. The total partition function consisting both ortho and para hydrogens is given by:

\[q_{\text{rot}, nu}=1 \sum_{j=0.2 .4}(2 J+1) e^{-J(J+1) \Theta_{k} / T}+3 \sum_{j=1,3,5, n}(2 J+1) e^{-J(J+1) \Theta_{R} / T} \label{3.99} \]

The ratio of ortho to para hydrogens at thermal equilibrium is given by:

\[\frac{N_{o}}{N_{p}}=\frac{3 \sum_{j=1,2,3 \ldots}(2 J+1) e^{-J(J+1) \Theta_{R} / T}}{\sum_{j=0} 2(2 J+1) e^{-J(J+1) \Theta_{R} / T}} \label{3.100} \]

At high temperature, the two summations become equal and therefore, the high temperature limit of \(N_{o} / N_{p}\) is 3. At low temperature, the ratio becomes:

\[\frac{N_{o}}{N_{p}}=\frac{3\left(3 e^{-2 \Theta_{k} / T}+\ldots \ldots\right)}{1\left(1+5 e^{-5 \Theta_{n} / T} + \ldots \right)} \rightarrow 0, \text { as } T \rightarrow 0 \label{3.101} \]

A good experimental verification of the above analysis is a comparison between the calculated rotational heat capacities at constant volume (\(C_V\)) rot, nu (calculated from:

\[C_V= \dfrac{\partial \langle E \rangle }{\partial T} \nonumber \]

where:

\[\langle E \rangle = \dfrac{\partial \ln q_{\text{rot},\nu} }{\partial \beta} \nonumber \]

The heat capacities are shown as a function of temperature in Figure 18.10.1 .

   

Figure 18.10.1 : The heat capacities of o- and p- hydrogens as a function of temperature. The curve marked Exp depicts the experimental data, the curve eq represents the data for an equilibrated mixture of o- and p- at a given temperature and the curves o- and p-represent the heat capacities of pure o- and pure p- hydrogens. (CC-SA-BY 3.0; Gadolinist).

The purple curve marked 3:1 gives the experimental data, the curve eq represents the data for an equilibrated mixture of o- and p- at a given temperature. The curves o- and p- represent the heat capacities of pure o- and pure p- hydrogens calculated from the o- and p- partition functions given by Equations \(\ref{3.97}\) and \(\ref{3.98}\) respectively. Initially it was a puzzle as to why the experimental data differs from the calculated values. In fact, the experimental data seemed to agree very well with the following equation:

\[ (C_V)_{\text{rot},\nu} = \dfrac{3}{4} (C_V)_{\text{rot},\nu} (\text{ortho}) + \dfrac{1}{4} (C_V)_{\text{rot},\nu} (\text{para}) \label{3.102} \]

The reason for this is that, when \(\ce H_2\) is cooled down from a higher temperature, the ortho:para ratio continues to remain 0.75 / 0.25 (the high temperature value) because the \(\text{ortho} \rightarrow \text{para}\) interconversion rate is very very small and we do not reach the equilibrium composition unless a catalyst such as activated charcoal is added to the gas mixture. Equation \(\ref{3.102}\) corresponds to a “frozen high temperature mixture” of ortho:para hydrogens. In the presence of the catalyst, the experiments also give the curve labeled as eq in the graph. This in indeed a very nice case where the experiments support not only the methods of statistical thermodynamics but also of the antisymmetry principle for bosons and fermions. If we consider the case of \(\ce{^{16}O2}\), where the nuclear spins are zero, the rotational wave function has to be symmetric as only symmetric wave functions are permitted for bosons. Thus, only even rotational states contribute to the partition function:

\[ q_{\text{rot}, V} (^{16}\ce{O_2}) = \sum_{J=0,2,4,\ldots} (2J+1) e^{-J(J+1) \theta_R/T} \nonumber \]

## Contributors and Attributions

    
- www.chem.iitb.ac.in/~bltembe/pdfs/ch_3.pdf


## 18.11: The Equipartition Principle
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/18%3A_Partition_Functions_and_Ideal_Gases/18.11%3A_The_Equipartition_Principle

The equipartition theorem, also known as the law of equipartition, equipartition of energy or simply equipartition, states that every degree of freedom that appears only quadratically in the total energy has an average energy of \(½k_BT\) in thermal equilibrium and contributes \(½k_B\) to the system's heat capacity. Here, \(k_B\) is the Boltzmann constant, and T is the temperature in Kelvin. The law of equipartition of energy states that each quadratic term in the classical expression for the energy contributes ½kBT to the average energy. For instance, the motion of an atom has three degrees of freedom (number of ways of absorbing energy), corresponding to the x, y and z components of its momentum. Since these momenta appear quadratically in the kinetic energy, every atom has an average kinetic energy of \(3/2k_BT\) in thermal equilibrium. The number of degrees of freedom of a polyatomic gas molecule is \(3N\) where \(N\) is the number of atoms in the molecule. This is equal to number of coordinates for the system; e.g. for two atoms you would have x, y, z for each atom.

## Translations

The translational contribution to the average energy is derived in terms of the derivative of the translational partition:

\[ \langle E_{trans} \rangle  = - \dfrac{1}{q_{trans}} \dfrac{\partial q_{trans}}{\partial \beta} \label{Eq1}         \]

Introducing the translational partition function derived earlier, Equation \(\ref{Eq1}\) becomes

\[= - \dfrac{\Lambda^3}{V} \dfrac{\partial }{\partial \beta} \dfrac{V}{\Lambda^3} =  - \dfrac{3}{\Lambda} \dfrac{\partial \Lambda}{\partial \beta} = \dfrac{3}{2} k_BT  \nonumber \]

Thus, the three translational degrees of freedom in three dimensions satisfy the equipartition theorem with each translational degree providing \( ½ k_BT\) of energy.

## Rotations

Consider the molecular partition functions. The average rotational energy to the average energy is derived in terms of the derivative of the translational partition:

\[ \langle E_{rot} \rangle = - \dfrac{1}{q_{rot}} \dfrac{\partial q_{rot}}{\partial \beta} \label{Eq2}         \]

which when you introduce the rotational partition function, Equation \(\ref{Eq2}\) becomes

\[ \langle E_{rot} \rangle = -\sigma \beta \tilde{B} \dfrac{1}{\sigma \tilde{B}} \dfrac{\partial}{\partial \beta} \dfrac{1}{\beta}  = \dfrac{1}{\beta} = k_BT \nonumber \]

The classical expression for the rotational energy  of a diatomic molecule is

\[ E_{rot}^{(classical)}= \dfrac{1}{2} I (\omega_x^2 + \omega_y^2)  \nonumber \]

where \(I\) is the moment of inertia and \( \omega _x\) and \( \omega _y\) are the angular velocities in the \(x\) and \(y\) directions. The rotation along the molecular axis (the \(z\) axis here) has no meaning in quantum mechanics because the rotations along the molecular axis lead to configurations which are indistinguishable from the original configuration. The two rotational degrees of freedom have thus given a value of \(kT\) with with each rotational degree providing \( ½ k_BT\) of energy.

## Vibrations

Consider vibrational motions. The average vibrational energy to the average energy is derived in terms of the derivative of the translational partition:

\[ \langle E_{vib} \rangle  = - \dfrac{1}{q_{vib}} \dfrac{\partial q_{vib}}{\partial \beta} \label{Eq3}         \]

which when you introduce the  partition function for vibration, Equation \(\ref{Eq3}\) becomes

\[ \langle E_{vib} \rangle  = \dfrac{-1}{q_{vib}} \left( -hc\tilde{\nu}\dfrac{ e^{-hc \tilde{\nu}/k_BT}}{(1-e^{-hc \tilde{\nu}/k_BT})^2 } \right) = hc\tilde{\nu} \dfrac{ e^{-hc \tilde{\nu}/k_BT}}{\left(1-e^{-hc \tilde{\nu}/k_BT}\right) }  \label{18.1.7}        \]

This can be simplified by dividing  both numerator and denominator of Equation \(\ref{18.1.7}\) by \(e^{-hc \tilde{\nu}/k_BT}\)

\[\langle E_{vib} \rangle  = hc \tilde{\nu}  \left( \dfrac{ 1 }{e^{hc \tilde{\nu}/k_BT} -1} \right) \label{18.1.7B}        \]

Equation \(\ref{18.1.7B}\) is applicable at all temperatures, but if \( hc \tilde{\nu}/k_BT \ll 1\) (i.e., the high temperature limit), then the exponential in the denominator can be expanded

\[ e^{hc \tilde{\nu}/k_BT} -1 \approx 1 + hc \tilde{\nu}/k_BT -1 = hc \tilde{\nu}/k_BT \label{expansion}        \]

and Equation \(\ref{18.1.7B}\) becomes

\[ \langle E_{vib} \rangle  \approx  \cancel{hc \tilde{\nu}} \left( \dfrac{1}{\cancel{ hc \tilde{\nu}}/k_BT}\right)   \nonumber \]

\[ \langle E_{vib} \rangle  \approx k_BT \label{18.1.10}         \]

with each vibrational degree providing \( k_BT\) of energy (since there ar two quadratic terms in the Hamiltonian for a harmonic oscillator (kinetics energy and potential energy).

Compare Equation \(\ref{18.1.10}\) with the classical expression for the vibrational energy

\[ E_{vib}^{(classical)} = ½  kx^2 + ½ μv_x^2 \nonumber \]

At high temperature the equipartition theorem is valid, but at low temperature, the expansion in Equation \(\ref{expansion}\) fails (or more terms are required). In this case, only a few vibrational states are occupied and the equipartition principle is not typically applicable.

## Heat Capacity

Heat capacity at constant volume \(C_v\),  is defined as

\[ C_v = \left(\dfrac{\partial U}{\partial T} \right)_v \nonumber \]

The equipartition theorem requires that each degree of freedom that appears only quadratically in the total energy has an average energy of ½kBT in thermal equilibrium and, thus, contributes ½kB to the system's heat capacity. Thus the three translational degrees of freedom each contribute ½R to (3/2 R). The contribution of rotational kinetic energy will be R for the linear, and 3/2R for the nonlinear molecules. For the vibration, an oscillator has quadratic kinetic and potential terms, making the contribution of each vibrational mode R. However, kBT has to be much greater than the spacing between the quantum energy levels. If this is not satisfied, the heat capacity will be reduced and which drop to zero at low temperatures. The corresponding degree of freedom is said to be frozen out; this is the situation for the vibrational degrees of freedom at room temperature and that is why the usual assumption is that they will not contribute.  

Figure 18.11.1
: Idealized plot of the molar specific heat of a diatomic gas against temperature. It agrees with the value (7/2)R predicted by equipartition at high temperatures (where R is the gas constant), but decreases to (5/2)R and then (3/2)R at lower temperatures, as the vibrational and rotational modes of motion are "frozen out". The failure of the equipartition theorem led to a paradox that was only resolved by quantum mechanics. For most molecules, the transitional temperature Trot is much less than room temperature, whereas Tvib can be ten times larger or more. A typical example is carbon monoxide, CO, for which Trot ≈ 2.8 K and Tvib ≈ 3103 K. For molecules with very large or weakly bound atoms, Tvib can be close to room temperature (about 300 K); for example, Tvib ≈ 308 K for iodine gas, I2. (Public domain; PD-Self)

 

For comparing the molar heat capacities of nitrogen dioxide and carbon dioxide at constant volume (at room temperature), let us use the law of equipartition and assume the vibrations to be frozen out at room temperature. The predicted molar for the linear \(CO_2\) (with three translational and two rotational degrees of freedom) is \(5/2R\) \(20.8\, JK^{-1}mo'^{-1})\).

The estimated molar for \(NO_2\) (a bent molecule, with three translational and three rotational degrees of freedom) is \(3R \,(25.0\, JK^{-1}mol^{-1})\). These estimations are close to the experimental values:

    
- 30.1 JK -1  mol -1  for \(CO_2\)
    
- 29.5 JK -1  mol -1  for \(NO_2\)

Especially for \(CO_2\), the deviation is significant. This suggests that, although not all vibrational degrees of freedom are available, they cannot be totally ignored. The bigger deviation in the prediction of molar heat capacities is probably due to the existence of the lower frequency-bending vibration in carbon dioxide.

## References

    
- Thermodynamics and Statistical Mechanics, Greiner W., Neise, Stocker, Springer, 2001
    
- Physical Chemistry, 5th ed., Atkins P., W. H. Freeman and Company, 1994.

## Contributors and Attributions

    
- Zane Sterkewolf (UC Davis)
    
- www.chem.iitb.ac.in/~bltembe/pdfs/ch_3.pdf
    
- Sudarson S Sinha (Tel Aviv University)
