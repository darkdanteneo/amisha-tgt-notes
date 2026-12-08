# 7: The Crystalline Solid State
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State


## 7.1.1: Prelude to Electronic Properties of Materials - Superconductors and Semiconductors
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.01%3A_Prelude_to_Electronic_Properties_of_Materials_-_Superconductors_and_Semiconductors

In Chapter 6 we developed an energy band picture for metals, starting from atomic orbitals and building up the molecular orbitals of the solid metallic crystal. This treatment gave us a useful picture of how electrons behave in metals, moving at very fast speed between scattering events, and migrating in an electric field at a slow drift velocity. It also taught us that a metal is something with a partially filled band, meaning that the Fermi level cuts through one of its bands of orbitals. An insulator or a semiconductor has a similar band picture, except that the bands are either completely full or completely empty. In this case the Fermi level lies in the gap between fully occupied and unoccupied bands. We will see in this chapter that the properties of semiconductors (along with their useful electronic applications) depend on the addition of small amounts of impurities ("dopants") that change the position of the Fermi level, resulting in conduction by electrons or "holes."

    
        

             | 
            

            
Modern integrated circuits contain billions of nanoscale transistors and diodes that are essential for logic and memory functions. Both kinds of devices rely on junctions between crystalline silicon regions that contain a few parts per million of boron or phosphorus impurities.
            
        
    

While the band picture works well for most crystalline materials, it does not tell us the whole story of conduction in solids. That is because the band model (like MO theory) is based on a one-electron model. This was an approximation we made at the very beginning of our discussion of MO theory: we used hydrogen-like (one-electron) solutions to the Schrödinger equation to give us the shapes of s, p, d, and f atomic orbitals. In a one-electron atom, these orbitals are degenerate within a given shell, and the energy differences between, e.g., 2s and 2p orbitals arise only when we consider the energy of an electron in the field of other electrons in the atom. Moving from atoms to molecules, we made linear combinations to generate one-electron molecular orbitals (and, in solids, one-electron energy bands). But as in multi-electron atoms, life is not so simple for real molecules and solids that contain many electrons. Electrons repel each other and so their movement in molecules and in solids is correlated. While this effect is weak in a "good" metal such as sodium - where the wavefunctions are highly delocalized - it can be quite important in other materials such as transition metal oxides. Correlated electron effects give rise to metal-insulator transitions that are driven by small changes in temperature, pressure, or composition, as well as to superconductivity - the passage of current with zero resistance at low temperatures. In this chapter we will develop some simple models to understand these interesting and important electronic properties of solids.


## 7.1.2: Metal-Insulator Transitions
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.02%3A_Metal-Insulator_Transitions

In Chapter 6 we learned that metals and insulators not only have different electrical properties but also have very different crystal structures. Metals tend to have high coordination numbers (typically 8 or 12) whereas insulators have low coordination numbers that can be rationalized as "octet" bonding arrangements. For example, in crystalline Si or Ge (diamond structure), each atom has four nearest neighbors. There are two electrons per bond, and thus each atom has eight electrons in its valence shell. Sn, the element below Ge, exists in two different forms, one (gray tin) with the diamond structure that is a brittle narrow-gap semiconductor, and the other (white tin) with a body-centered tetragonal structure that is a malleable metal. These two forms are very close in energy, and in fact metallic white tin transforms to the brittle semiconducting gray form at low temperature. Extremely cold weather in 18th century Europe caused many tin organ pipes to break and eventually turn to dust. This transformation has been called tin blight, tin disease, tin pest or tin leprosy. The dust is actually grey tin, which lacks the malleability of its metallic cousin white tin.

Under experimentally accessible temperatures and pressures, Si and Ge are always semiconducting (i.e., insulating), and Pb is always metallic. Why is Sn different? The reason has to do with orbital overlap. Theory tells us in fact that any (and all) insulators should become metallic at high enough pressure, or more to the point, at high enough density. For most insulators, however, the pressures required are far beyond those that we can achieve in the laboratory.

Figure \(\PageIndex{1}\): Organ pipes destroyed by "tin blight"

How can we rationalize the transition of insulators to the metallic state? Indeed, how can we understand the existence of insulators at all?

## The Hubbard Model

Let's consider a chain of a large number (N) of atoms as we did in Chapter 6. For convenience, we can say that these are atoms such as H, Na, or Cs that have one valence electron. The simple band model we developed earlier suggests that the chain should be metallic, because N atoms combine to make N orbitals, and the N valence electrons only fill the band of orbitals halfway. But this conclusion doesn't depend on the density, which creates a paradox. If atoms in the chain are very far apart, we suspect that the electrons should localize on the atoms.

    
        

             | 
            

            
Electron hopping in a 1-D chain of atoms.
            
        
    

A solution to this problem was proposed by J. Hubbard in 1963.[1] Hubbard considered the energy required to transfer an electron from an atom to its nearest neighbor, as shown in the picture at the right. Because each atom already has one electron (with random spin), moving an electron over by one atom requires overcoming the energy of electron-electron repulsion to make a cation-anion pair. For well-separated atoms this energy (U) is given by:

\[U = IP -Ea -\frac{e^{2}}{4\pi \varepsilon_{0} d}\]

where IP and EA are the ionization energy and electron affinity, ε0 is the permittivity of free space, and the last term in the equation represents the coulombic attraction between the cation and the anion. For atoms such as alkali metals, U is on the order of 3–5 eV, which is much larger than the thermal energy kT. Thus we expect there to be very few anion-cation pairs at room temperature, and the chain of atoms should be insulating.

    
        

             | 
            

            
Energy vs. DOS for the chain of atoms as the density and degree of orbital overlap between atoms increases. Increasing overlap broadens the neutral atom and anion-cation states into bands, each of which has a bandwidth Δ. A transition to the metallic state occurs abruptly when Δ exceeds the Hubbard gap U.
            
        
    

What happens when we squeeze the atoms together? In the Hubbard model, as the distance between atoms decreases, the energies of both the neutral atom states and the anion-cation states broaden into bands, each of which has a band width Δ. The lower band can accommodate exactly N electrons (not 2N as in the MO picture we developed earlier) because each orbital can only take one electron without spin-pairing. Thus for small Δ the lower band is full and the upper band is empty. However, as we continue to compress the chain, the orbital overlap becomes so strong that Δ ≈ U. At this point, the bands overlap and some of the electrons fill the anion-cation states. The chain then becomes conducting and the material is metallic.

Some materials, such as Sn and VO2, happen to have just the right degree of orbital overlap to make the Hubbard transition occur by changing the temperature or pressure. Such materials can be very useful for electrical switching, as illustrated at the right for rutile structure VO2. Most materials are far away from the transition, either on the metallic or insulating side. An interesting periodic trend that illustrates this concept can be seen among the transition metal monoxides, MO (M = Ti, V, Cr, Mn, Fe, Co, Ni), all of which have the NaCl structure. TiO and VO are metallic, because the 3d orbitals have significant overlap in the structure. However, CrO, MnO, FeO, CoO, and NiO are all insulators, because the 3d orbitals contract (and therefore Δ < U) going across the transition metal series. In contrast, the analogous sulfides (TiS, VS,....NiS) are all metallic. The sulfides have the NiAs structure, in which all the metal atoms are eclipsed along the stacking axis (the hexagonal c-axis). The short metal-metal distances along that axis result in strong orbital overlap, making Δ > U.

    
        

             | 
            

            
Vanadium dioxide has the rutile structure, and in its undistorted form it is metallic, with one valence electron per V atom. Distortion of the lattice makes pairs of V atoms, resulting in an electronically insulating state. The metal-insulator transition can be driven reversibly by changing the temperature, pressure, or orbital occupancy. Electrical switching of this transition in VO2 is being studied for applications in high performance thin film transistors[2]
            
        
    

## The Mott Model

A simpler, less atomistic model of the metal-insulator transition was formulated by Neville Mott.[3] The Mott model considers the behavior of an electron in a material as a function of the density of all the other valence electrons. We know for a one-electron hydrogen-like atom (H, Na, Cs, etc.) the Schrödinger equation contains a potential energy term:

\[V(r) = -(\frac{e^{2}}{4 \pi \varepsilon_{0} r})\]

This potential energy function gives rise to familiar ladder of allowed energy levels in the hydrogen atom. However, in a metal, this Coulomb potential must be modified to include the screening of nuclear charge by the other electrons in the solid. In this case there is a screened Coulomb potential:

\[V(r) = -(\frac{e^{2}}{4 \pi \varepsilon_{0}r}) exp(-qr)\]

where q, which is the inverse of the screening length, is given by:

\[ q^{2} = 4m_{e}^{2}(\frac{3n}{\pi})^{\frac{1}{3}}(\frac{2\pi}{h})\]

Here n is the density of atoms (or valence electrons), me is the electron mass, and h is Planck's constant. At distances much larger than the screening length q-1, the electron no longer "feels" the charge on the nucleus. Mott showed that there is a critical density of electrons nc above which the valence electrons are no longer bound by individual nuclei and are free to roam the crystal. This critical density marks the transition to the metallic state, and is given by the Mott criterion:

\[\mathbf{n_{c}^{\frac{1}{3}}a_{H} \approx 0.26}\]

In this equation, aH is an effective Bohr radius for the valence electrons in the low-density limit, e.g. the average orbital radius of electrons in the 6s shell of a Cs atom when computing the value for Cs metal.

    
        

             | 
            

            
Solutions of lithium metal in liquid ammonia at low (top, ionic conductor) and higher (bottom, metal) Li concentration. From a video by Joshua Judkins
            
        
    

The important concept from the Mott model is that the metal-insulator transition depends very strongly on the density of valence electrons. This is consistent with the orbital overlap model of Hubbard, but also more general in the sense that it does not depend on a periodic structure of atoms. The Mott model is thus applicable to such diverse systems as metal atoms dissolved in liquid ammonia, metal atoms trapped in frozen gas matrices, and dopants in semiconductors.[4] In some systems, it is possible to continuously tune the density of valence electrons with rather striking results. For example, dissolving alkali metal (Li, Na, ...) in liquid ammonia (bp -33 oC) produces a blue liquid. The solvated alkali cations and negatively charged electrons impart ionic conductivity (as in a salt solution) but not electronic conductivity to the blue liquid ammonia solution. But as the concentration of electrons increases, a reflective, bronze-colored liquid phase forms that floats over the blue phase. This bronze phase is metallic and highly conducting. Eventually, with enough alkali metal added, the entire liquid is converted to the electronically conducting bronze phase.

The electrical switching of VO2 between insulating and metallic phases (see above) can also be rationalized in terms of the Mott transition. Adding more electron density (by chemical or electric field doping) increases the concentration of valence electrons, driving the phase transition to the metallic state.

## Thermodynamics and phase transitions

Thermodynamically, the metal-insulator transition is a first-order phase transition. In such a transition, the structure and properties change abruptly (think of the breakfast-to-lunch transition at McDonalds - there is just no way to get pancakes after, or hamburgers before 10:30 AM![5]). Thus in the case of Sn metal, the changes in structure (from four- to eight-coordination) and in electronic conductivity (insulator to metal) occur simultaneously. As in other first order phase transitions such as ice to water to steam, there is a latent heat associated with the transition and a discontinuity in derivative properties such as the heat capacity.

A typical phase diagram for a metal-insulator transition is shown at the right for V2O3. The octahedrally coordinated V3+ ion has a d2 electron count, so there are two unpaired spins per atom, and at low temperature the spins in the lattice order antiferromagnetically. As we learned in Chapter 8, above the Néel temperature an antiferromagnet becomes a paramagnet, which is also a Mott insulator. Increasing the pressure, or doping with electrons (e.g., by substituting some d3 Cr3+ for V3+) pushes the electron density over the Mott transition, the spins pair, and the solid becomes metallic.


## 7.1.3: Periodic Trends- Metals, Semiconductors, and Insulators
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.03%3A_Periodic_Trends-_Metals_Semiconductors_and_Insulators

As we consider periodic trends in the electronic properties of materials, it is important to review some of the key bonding trends we have learned in earlier chapters:

    
- Going down the periodic table, atoms in solids tend to adopt structures with higher coordination numbers.
    
- The second row of the periodic table is special, with strong s-p hybridization and π-bonding between atoms.
    
- Electrons in higher quantum shells are less strongly bound, so the energy difference between bonding and antibonding orbitals becomes smaller for heavier atoms.

We also know that most of the elements in the periodic table are metals, but the elements in the top right corner are insulating under ordinary conditions (1 atm. pressure) and tend to obey the octet rule in their compounds.

At the transition between metals and non-metals in the periodic table we encounter a crossover in electronic properties, as well as in other properties such as the acidity of the oxides (see Ch. 3). The group of elements at the border is loosely referred to as the metalloids. Several of these elements (such as C, Sn, and As) can exist as different allotropes that can be metals, insulators, or something in between.

A more rigorous delineation of the electronic properties of these elements (and of many compounds) can be made by considering their band structures and the temperature dependence of the electronic conductivity. As we have previously discussed, metals have partially filled energy bands, meaning that the Fermi level intersects a partially filled band. With increasing temperature, metals become poorer conductors because lattice vibrations (which are called phonons in the physics literature) scatter the mobile valence electrons. In contrast, semiconductors and insulators, which have filled and empty bands, become better conductors at higher temperature, since some electrons are thermally excited to the lowest empty band. The distinction between insulators and semiconductors is arbitrary, and from the point of view of metal-insulator transitions, all semiconductors are insulators. We typically call an insulator a semiconductor if its band gap (Egap) is less than about 3 eV. A semimetal is a material that has a band gap near zero, examples being single sheets of sp2-bonded carbon (graphene) and elemental Bi. Like a narrow gap semiconductor, a semimetal has higher conductivity at higher temperature.


## 7.1.4: Semiconductors- Band Gaps, Colors, Conductivity and Doping
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.04%3A_Semiconductors-_Band_Gaps_Colors_Conductivity_and_Doping

Semiconductors, as we noted above, are somewhat arbitrarily defined as insulators with band gap energy < 3.0 eV (~290 kJ/mol). This cutoff is chosen because, as we will see, the conductivity of undoped semiconductors drops off exponentially with the band gap energy and at 3.0 eV it is very low. Also, materials with wider band gaps (e.g. SrTiO3, Egap = 3.2 eV) do not absorb light in the visible part of the spectrum

There are a number of places where we find semiconductors in the periodic table:

    
- Early transition metal oxides and nitrides, especially those with d 0  electron counts such as TiO 2 , TaON, and WO 3
    
- Oxides of later 3d elements such as Fe 2 O 3 , NiO, and Cu 2 O
    
- Layered transition metal chalcogenides with d 0 , d 2  and d 6  electron counts including TiS 2 , ZrS 2 , MoS 2 , WSe 2 , and PtS 2
    
- d 10  copper and sliver halides, e.g., CuI, AgBr, and AgI
    
- Zincblende- and wurtzite-structure compounds of the p-block elements, especially those that are isoelectronic with Si or Ge, such as GaAs and CdTe. While these are most common, there are other p-block semiconductors that are not isoelectronic and have different structures, including GaS, PbS, and Se.

    
        

             | 
            

            
A 2" wafer cut from a GaAs single crystal. GaAs, like many p-block semiconductors, has the zincblende structure.
            
        
    

The p-block octet semiconductors are by far the most studied and important for technological applications, and are the ones that we will discuss in detail.

Zincblende- and wurtzite-structure semiconductors have 8 valence electrons per 2 atoms. These combinations include 4-4 (Si, Ge, SiC,…), 3-5 (GaAs, AlSb, InP,…), 2-6 (CdSe, HgTe, ZnO,…), and 1-7 (AgCl, CuBr,…) semiconductors. Other variations that add up to an octet configuration are also possible, such as CuIInIIISe2, which has the chalcopyrite structure, shown at the right.

    
        

             | 
            

            
The chalcopyrite structure is adopted by ABX2 octet semiconductors such as CuIInIIISe2 and CdIISnIVP2. The unit cell is doubled relative to the parent zincblende structure because of the ordered arrangement of cations. Each anion (yellow) is coordinated by two cations of each type (blue and red).
            
        
    

How does the band gap energy vary with composition? There are two important trends

(1) Going down a group in the periodic table, the gap decreases:

    
    
        
        
            C (diamond) > Si > Ge > α-Sn
        
        
    
    

Egap (eV): 5.4 1.1 0.7 0.0

This trend can be understood by recalling that Egap is related to the energy splitting between bonding and antibonding orbitals. This difference decreases (and bonds become weaker) as the principal quantum number increases.

(2) For isoelectronic compounds, increasing ionicity results in a larger band gap.

    
    
        
        
            Ge < GaAs < ZnSe
            0.7 1.4 2.8 eV
        
        
    
    

    
    
        
        
            Sn < InSb < CdTe < AgI
            0.0 0.2 1.6 2.8 eV
        
        
    
    

This trend can also be understood from a simple MO picture, as we discussed in Ch. 2. As the electronegativity difference Δχ increases, so does the energy difference between bonding and antibonding orbitals.

The band gap is a very important property of a semiconductor because it determines its color and conductivity. Many of the applications of semiconductors are related to band gaps:

    
- Narrow gap materials (Hg x Cd 1  -  x Te, VO 2 , InSb, Bi 2 Te 3 ) are used as infrared photodetectors and thermoelectrics (which convert heat to electricity).
    
- Wider gap materials (Si, GaAs, GaP, GaN, CdTe, CuIn x Ga 1-x Se 2 ) are used in electronics, light-emitting diodes, and solar cells.

    
        

             | 
            

            
Color wheel showing the colors and wavelengths of emitted light.
            
        
    

Semiconductor solid solutions such as GaAs1-xPx have band gaps that are intermediate between the end member compounds, in this case GaAs and GaP (both zincblende structure). Often, there is a linear relation between composition and band gap, which is referred to as Vegard's Law. This "law" is often violated in real materials, but nevertheless offers useful guidance for designing materials with specific band gaps. For example, red and orange light-emitting diodes (LED's) are made from solid solutions with compositions of GaP0.40As0.60 and GaP0.65As0.35, respectively. Increasing the mole fraction of the lighter element (P) results in a larger band gap, and thus a higher energy of emitted photons.

## Colors of semiconductors

The color of absorbed and emitted light both depend on the band gap of the semiconductor. Visible light covers the range of approximately 390-700 nm, or 1.8-3.1 eV. The color of emitted light from an LED or semiconductor laser corresponds to the band gap energy and can be read off the color wheel shown at the right.

    
        

             | 
            

            
Fe2O3 powder is reddish orange because of its 2.2 eV band gap
            
        
    

The color of absorbed light includes the band gap energy, but also all colors of higher energy (shorter wavelength), because electrons can be excited from the valence band to a range of energies in the conduction band. Thus semiconductors with band gaps in the infrared (e.g., Si, 1.1 eV and GaAs, 1.4 eV) appear black because they absorb all colors of visible light. Wide band gap semiconductors such as TiO2 (3.0 eV) are white because they absorb only in the UV. Fe2O3 has a band gap of 2.2 eV and thus absorbs light with λ < 560 nm. It thus appears reddish-orange (the colors of light reflected from Fe2O3) because it absorbs green, blue, and violet light. Similarly, CdS (Egap = 2.6 eV) is yellow because it absorbs blue and violet light.

## Electrons and holes in semiconductors

Pure (undoped) semiconductors can conduct electricity when electrons are promoted, either by heat or light, from the valence band to the conduction band. The promotion of an electron (e-) leaves behind a hole (h+) in the valence band. The hole, which is the absence of an electron in a bonding orbital, is also a mobile charge carrier, but with a positive charge. The motion of holes in the lattice can be pictured as analogous to the movement of an empty seat in a crowded theater. An empty seat in the middle of a row can move to the end of the row (to accommodate a person arriving late to the movie) if everyone moves over by one seat. Because the movement of the hole is in the opposite direction of electron movement, it acts as a positive charge carrier in an electric field.

The opposite process of excitation, which creates an electron-hole pair, is their recombination. When a conduction band electron drops down to recombine with a valence band hole, both are annihilated and energy is released. This release of energy is responsible for the emission of light in LEDs.

    
        

             | 
            

            
An electron-hole pair is created by adding heat or light energy E > Egap to a semiconductor (blue arrow). The electron-hole pair recombines to release energy equal to Egap (red arrow).
            
        
    

At equilibrium, the creation and annihilation of electron-hole pairs proceed at equal rates. This dynamic equilibrium is analogous to the dissociation-association equilibrium of H+ and OH- ions in water. We can write a mass action expression:

\(n \times p = K_{eq} = n_{i}^{2}\)

where n and p represent the number density of electrons and holes, respectively, in units of cm-3. The intrinsic carrier concentration, ni, is equal to the number density of electrons or holes in an undoped semiconductor, where n = p = ni.

Note the similarity to the equation for water autodissociation:

\([H^{+}][OH^{-}] = K_{w}\)

By analogy, we will see that when we increase n (e.g., by doping), p will decrease, and vice-versa, but their product will remain constant at a given temperature.

Temperature dependence of the carrier concentration. Using the equations \(K_{eq} = e^{(\frac{- \Delta G^{o}}{RT})} \) and \(\Delta G^{o} = \Delta H^{o} - T \Delta S^{o}\), we can write:

\[ n \times p = n_{i}^{2} = e^{(\frac{\Delta S^{o}} {R})} e^{(\frac{- \Delta H^{o}}{RT})}\]

The entropy change for creating electron hole pairs is given by:

\[\Delta S^{o} = R ln (N_{V}) + R ln (N_{V}) = R ln (N_{C}N_{V})\]

where NV and NC are the effective density of states in the valence and conduction bands, respectively.

and thus we obtain

\[n_{i}^{2} = N_{C}N_{V} e^{({- \Delta H^{o}}{RT})}\]

Since the volume change is negligible, \(\Delta H^{o} \approx \Delta E^{o}\), and therefore \(\frac {\Delta H^{o}}{R} \approx \frac{E_{gap}}{k}\), from which we obtain

\[n_{i}^{2} = N_{C}N_{V} e^{(\frac{-E_{gap}}{kT})}\]

and finally

\[\mathbf{n= p = n_{i} = (N_{C}N_{V})^{\frac{1}{2}} e^{(\frac{-E_{gap}}{2kT})}}\]

For pure Si (Egap = 1.1 eV) with N ≈ 1022/cm3, we can calculate from this equation a carrier density ni of approximately 1010/cm3 at 300 K. This is about 12 orders of magnitude lower than the valence electron density of Al, the element just to the left of Si in the periodic table. Thus we expect the conductivity of pure semiconductors to be many orders of magnitude lower than those of metals.

## Conductivity of intrinsic semiconductors

The conductivity (σ) is the product of the number density of carriers (n or p), their charge (e), and their mobility (µ). Recall from Chapter 6 that µ is the ratio of the carrier drift velocity to the electric field and has units of cm2/Volt-second. Typically electrons and holes have somewhat different mobilities (µe and µh, respectively) so the conductivity is given by:

\[\sigma = ne\mu_{e} + pe\mu_{h}\]

For either type of charge carrier, we recall from Ch. 6 that the mobility μ is given by:

\[\mu = \frac{v_{drift}}{E} = \frac{e\tau}{m}\]

where e is the fundamental unit of charge, τ is the scattering time, and m is the effective mass of the charge carrier.

Taking an average of the electron and hole mobilities, and using n = p, we obtain

\[\mathbf{\sigma= \sigma_{o} e^{(\frac{-E_{gap}}{2kT})}}, \: where \: \sigma_{o} = 2(N_{C}N_{V})^{\frac{1}{2}}e\mu\]

By measuring the conductivity as a function of temperature, it is possible to obtain the activation energy for conduction, which is Egap/2. This kind of plot, which resembles an Arrhenius plot, is shown at the right for three different undoped semiconductors. The slope of the line in each case is -Egap/2k.

    
        

             | 
            

            
Plots of ln(σ) vs. inverse temperature for intrinsic semiconductors Ge (Egap = 0.7 eV), Si (1.1 eV) and GaAs (1.4 eV). The slope of the line is -Egap/2k.
            
        
    

Doping of semiconductors. Almost all applications of semiconductors involve controlled doping, which is the substitution of impurity atoms, into the lattice. Very small amounts of dopants (in the parts-per-million range) dramatically affect the conductivity of semiconductors. For this reason, very pure semiconductor materials that are carefully doped - both in terms of the concentration and spatial distribution of impurity atoms - are needed.

n- and p-type doping. In crystalline Si, each atom has four valence electrons and makes four bonds to its neighbors. This is exactly the right number of electrons to completely fill the valence band of the semiconductor. Introducing a phosphorus atom into the lattice (the positively charged atom in the figure at the right) adds an extra electron, because P has five valence electrons and only needs four to make bonds to its neighbors. The extra electron, at low temperature, is bound to the phosphorus atom in a hydrogen-like molecular orbital that is much larger than the 3s orbital of an isolated P atom because of the high dielectric constant of the semiconductor. In silicon, this "expanded" Bohr radius is about 42 Å, i.e., 80 times larger than in the hydrogen atom. The energy needed to ionize this electron – to allow it to move freely in the lattice - is only about 40–50 meV, which is not much larger the thermal energy (26 meV) at room temperature. Therefore the Fermi level lies just below the conduction band edge, and a large fraction of these extra electrons are promoted to the conduction band at room temperature, leaving behind fixed positive charges on the P atom sites. The crystal is n-doped, meaning that the majority carrier (electron) is negatively charged.

Alternatively, boron can be substituted for silicon in the lattice, resulting in p-type doping, in which the majority carrier (hole) is positively charged. Boron has only three valence electrons, and "borrows" one from the Si lattice, creating a positively charged hole that exists in a large hydrogen-like orbital around the B atom. This hole can become delocalized by promoting an electron from the valence band to fill the localized hole state. Again, this process requires only 40–50 meV, and so at room temperature a large fraction of the holes introduced by boron doping exist in delocalized valence band states. The Fermi level (the electron energy level that has a 50% probability of occupancy at zero temperature) lies just above the valence band edge in a p-type semiconductor.

    
        

             | 
            

            
n- and p-type doping of semiconductors involves substitution of electron donor atoms (light orange) or acceptor atoms (blue) into the lattice. These substitutions introduce extra electrons or holes, respectively, which are easily ionized by thermal energy to become free carriers. The Fermi level of a doped semiconductor is a few tens of mV below the conduction band (n-type) or above the valence band (p-type).
            
        
    

As noted above, the doping of semiconductors dramatically changes their conductivity. For example, the intrinsic carrier concentration in Si at 300 K is about 1010 cm-3. The mass action equilibrium for electrons and holes also applies to doped semiconductors, so we can write:

\[n \times p = n_{i}^{2} = 10^{20} cm^{-6} \: at \: 300K\]

If we substitute P for Si at the level of one part-per-million, the concentration of electrons is about 1016 cm-3, since there are approximately 1022 Si atoms/cm3 in the crystal. According to the mass action equation, if n = 1016, then p = 104 cm-3. There are three consequences of this calculation:

    
- The density of carriers in the doped semiconductor (10 16  cm -3 ) is much higher than in the undoped material (~10 10  cm -3 ), so the conductivity is also many orders of magnitude higher.
    
- The activation energy for conduction is only 40–50 meV, so the conductivity does not change much with temperature (unlike in the intrinsic semiconductor)
    
- The minority carriers (in this case holes) do not contribute to the conductivity, because their concentration is so much lower than that of the majority carrier (electrons).

Similarly, for p-type materials, the conductivity is dominated by holes, and is also much higher than that of the intrinsic semiconductor.

Chemistry of semiconductor doping. Sometimes it is not immediately obvious what kind of doping (n- or p-type) is induced by "messing up" a semiconductor crystal lattice. In addition to substitution of impurity atoms on normal lattice sites (the examples given above for Si), it is also possible to dope with vacancies - missing atoms - and with interstitials - extra atoms on sites that are not ordinarily occupied. Some simple rules are as follows:

    
- For substitutions, adding an  atom to the right  in the periodic table results in  n-type  doping, and an atom to the  left  in  p-type  doping.

For example, when TiO2 is doped with Nb on some of the Ti sites, or with F on O sites, the result is n-type doping. In both cases, the impurity atom has one more valence electron than the atom for which it was substituted. Similarly, substituting a small amount of Zn for Ga in GaAs, or a small amount of Li for Ni in NiO, results in p-type doping.

    
- Anion vacancies  result in  n-type  doping, and  cation vacancies  in  p-type  doping.

Examples are anion vacancies in CdS1-x and WO3-x, both of which give n-type semiconductors, and copper vacancies in Cu1-xO, which gives a p-type semiconductor.

    
- Interstitial cations  (e.g. Li) donate electrons to the lattice resulting in  n-type  doping. Interstitial anions are rather rare but would result in p-type doping.

Sometimes, there can be both p- and n-type dopants in the same crystal, for example B and P impurities in a Si lattice, or cation and anion vacancies in a metal oxide lattice. In this case, the two kinds of doping compensate each other, and the doping type is determined by the one that is in higher concentration. A dopant can also be present on more than one site. For example, Si can occupy both the Ga and As sites in GaAs, and the two substitutions compensate each other. Si has a slight preference for the Ga site, however, resulting in n-type doping.


## 7.1.5: Semiconductor p-n Junctions
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.05%3A_Semiconductor_p-n_Junctions

Semiconductor p-n junctions are important in many kinds of electronic devices, including diodes, transistors, light-emitting diodes, and photovoltaic cells. To understand the operation of these devices, we first need to look at what happens to electrons and holes when we bring p-type and n-type semiconductors together. At the junction between the two materials, mobile electrons and holes annihilate each other, leaving behind the fixed + and - charges of the electron donor and electron acceptor dopants, respectively. For example, on the n-side of a silicon p-n junction, the positively charged dopants are P+ ions and on the p-side the negatively charged dopants are B-. The presence of these uncompensated electrical charges creates an electric field, the built-in field of the p-n junction. The region that contains these charges (and a very low density of mobile electrons or holes) is called the depletion region.

The electric field, which is created in the depletion region by electron-hole recombination, repels both the electrons (on the n-side) and holes (on the p-side) away from the junction. The concentration gradient of electrons and holes, however, tends to move them in the opposite direction by diffusion. At equilibrium, the flux of mobile carriers is zero because the field-driven migration flux is equal and opposite to the concentration-driven diffusion flux.

    
        

             | 
            

            
When p-type and n-type semiconductors are joined, electrons and holes are annihilated at the interface, leaving a depletion region that contains positively and negatively charged donor and acceptor atoms, respectively. At equilibrium, the Fermi level (EF) is uniform throughout the junction. EF lies just above the valence band on the p-type side of the junction and just below the conduction band on the n-type side.
            
        
    

The width of the depletion layer depends on the screening length in the semiconductor, which in turn depends on the dopant density. At high doping levels, the depletion layer is narrow (tens of nanometers across), whereas at low doping density it can be as thick as 1 µm. The depletion region is the only place where the electric field is nonzero, and the only place where the bands bend. Elsewhere in the semiconductor the field is zero and the bands are flat.

In the middle of p-n junction, the Fermi level energy, EF, is halfway between the valence band, VB, and the conduction band, CB, and the semiconductor is intrinsic (n = p = ni)


## 7.1.6: Diodes, LEDs and Solar Cells
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.06%3A_Diodes_LEDs_and_Solar_Cells

Diodes are semiconductor devices that allow current to flow in only one direction. Diodes act as rectifiers in electronic circuits, and also as efficient light emitters (in LEDs) and solar cells (in photovoltaics). The basic structure of a diode is a junction between a p-type and an n-type semiconductor, called a p-n junction. Typically, diodes are made from a single semiconductor crystal into which p- and n- dopants are introduced.

    
        

             | 
            

            
Closeup of a diode, showing the square-shaped semiconductor crystal (black object on left) (John Maushammer, Wikipedia, CC-BY-SA)
            
        
    

If the n-side of a diode is biased at positive potential and the p-side is biased negative, electrons are drawn to the n-side and holes to the p-side. This reinforces the built in potential of the p-n junction, the width of the depletion layer increases, and very little current flows. This polarization direction is referred to as "back bias." If the diode is biased the other way, carriers are driven into the junction where they recombine. The electric field is diminished, the bands are flattened, and current flows easily since the applied bias lowers the built-in potential. This is called "forward bias."

    
        

             | 
            

            
Electrons (red) and holes (white) in a forward-biased diode. (S-kei. Wikipedia, CC-BY-SA)
            
        
    

The figure on the left illustrates a forward-biased diode, through which current flows easily. As electrons and holes are driven into the junction (black arrows in lower left figure), they recombine (downward blue arrows), producing light and/or heat. The Fermi level in the diode is indicated as the dotted line. There is a drop in the Fermi level (equal to the applied bias) across the depletion layer. The corresponding diode i-V curve is shown on the right. The current rises exponentially with applied voltage in the forward bias direction, and there is very little leakage current under reverse bias. At very high reverse bias (typically tens of volts) diodes undergo avalanche breakdown and a large reverse current flows.

    
        

             | 
            

            
Diode i-V curve
            
        
    

A light-emitting diode or LED is a kind of diode that converts some of the energy of electron-hole recombination into light. This radiative recombination process always occurs in competition with non-radiative recombination, in which the energy is simply converted to heat. When light is emitted from an LED, the photon energy is equal to the bandgap energy. Because of this, LED lights have pure colors and narrow emission spectra relative to other light sources, such as incandescent and fluorescent lights. LED lights are energy-efficient and thus are typically cool to the touch.

    
        

             | 
            

            
Light-emitting diode (LED). (S-kei. Wikipedia, CC-BY-SA)
            
        
    

Direct-gap semiconductors such as GaAs and GaP have efficient luminescence and are also good light absorbers. In direct gap semiconductors, there is no momentum change involved in electron-hole creation or recombination. That is, the electrons and holes originate at the same value of the momentum wavevector k, which we encountered in Ch. 6. k is related to the momentum (also a vector quantity) by p = hk/2π. In a direct-gap semiconductor, the top of the valence band and the bottom of the conduction band most typically both occur at k = 0. Since the momentum of the photon is close to zero, photon absorption and emission are strongly allowed (and thus kinetically fast). Polar semiconductors such as GaAs, GaN, and CdSe are typically direct-gap materials. Indirect-gap semiconductors such as Si and Ge absorb and emit light very weakly because the valence band maximum and conduction band minimum do not occur at the same point in k-space. This means that a lattice vibration (a phonon) must also be created or annihilated in order to conserve momentum. Since this "three body" (electron, hole, phonon) process has low probability, the radiative recombination of electrons and holes is slow relative to non-radiative decay - the thermalization of electron-hole energy as lattice vibrations - in indirect-gap semiconductors. The momentum selection rule thus prevents light absorption/emission and there are no pure Si LEDs or Si-based lasers.

    
        

             | 
            

            
Prof. Shuji Nakamura holding a blue LED.
            
        
    

While red, orange, yellow, and green LEDs can be fabricated relatively easily from AlP-GaAs solid solutions, it was initially very difficult to fabricate blue LEDs because the best direct gap semiconductor with a bandgap in the right energy range is a nitride, GaN, which is difficult to make and to dope p-type. Working at Nichia Corporation in Japan, Shuji Nakamura succeeded in developing a manufacturable process for p-GaN, which is the basis of the blue LED. Because of the importance of this work in the development of information storage (Blu-Ray technology) and full-spectrum, energy-efficient LED lighting, Nakamura shared the 2014 Nobel Prize in Physics with Isamu Asaki and Hiroshi Amano, both of whom had made earlier contributions to the development of GaN diodes.

A Solar cell, or photovoltaic cell, converts light absorbed in a p-n junction directly to electricity by the photovoltaic effect. Photovoltaics is the field of technology and research related to the development of solar cells for conversion of solar energy to electricity. Sometimes the term solar cell is reserved for devices intended specifically to capture energy from sunlight, whereas the term photovoltaic cell is used when the light source is unspecified.

    
        

             | 
            

            
Photovoltaic effect in a semiconductor p-n junction. (S-kei. Wikipedia, CC-BY-SA)
            
        
    

Photocurrent in p-n junction solar cells flows in the diode reverse bias direction. In the dark, the solar cell simply acts as a diode. In the light, the photocurrent can be thought of as a constant current source, which is added to the i-V characteristic of the diode. The relationship between the dark and light current in a photovoltaic cell is shown in the diagram at the left.

    
        

             | 
            

            
Current-voltage characteristic of a solar cell in the dark and under illumination with band gap light. The short-circuit photocurrent is indicated as isc, and the open-circuit photovoltage is Vphoto. The maximum power generated by the solar cell is determined by the area of the orange box.
            
        
    

The built-in electric field of the p-n junction separates e- h+ pairs that are formed by absorption of bandgap light in the depletion region. The electrons flow downhill, towards the n-type side of the junction, the holes flow uphill towards the p-side. If hν ≥ Egap, light can be absorbed by promoting an electron from the valence band to the conduction band. Any excess energy is rapidly thermalized. Light with hν > Eg thus can store only Eg worth of energy in an e- h+ pair. If light is absorbed outside of depletion region, i.e., on the n- or p-side of the junction where there is no electric field, minority carriers must diffuse into the junction in order to be collected. This process occurs in competition with electron-hole recombination. Because impurity atoms and lattice defects make efficient recombination centers, semiconductors used in solar cells (especially indirect-gap materials such as Si, which must be relatively thick in order to absorb most of the solar spectrum) must be very pure. Most of the cost of silicon solar cells is associated with the process of purifying elemental silicon and growing large single crystals from the melt.

In the photodiode i-V curve above, Vphoto is typically only about 70% of the bandgap energy Egap. The photocurrent is limited by the photon flux, the recombination rate, and the re-emission of absorbed light.[6] The area of the orange rectangle indicates the power generated by the solar cell, which can be calculated as P = i x V. In good single crystal or polycrystalline solar cells made of Si, GaAs, CdTe, CuInxGa1-xSe2, or (CH3NH3)PbI3 the quantum yield (the ratio of short circuit photocurrent to photon flux) is close to unity.

    
        

             | 
            

            
The equivalent circuit of a p-n junction solar cell, which results in the "light" i-V curve shown in the figure above. The solar cell is effectively a diode with a reverse-bias current source provided by light-generated electrons and holes. The shunt resistance (Rsh) in the equivalent circuit represents parasitic electron-hole recombination. A high shunt resistance (low recombination rate) and low series resistance (Rs) are needed for high solar cell efficiency.
            
        
    

Solar cells have many current applications. Individual cells are used for powering small devices such as electronic calculators. Photovoltaic arrays generate a form of renewable electricity, particularly useful in situations where electrical power from the grid is unavailable such as in remote area power systems, Earth-orbiting satellites and space probes, remote radio-telephones and water pumping applications. Photovoltaic electricity is also increasingly deployed in grid-tied electrical systems.

The cost of installed photovoltaics (calculated on a per-watt basis) has dropped over the past decade at a rate of about 13% per year, and has already reached grid parity in Germany and a number of other countries.[7] Photovoltaic grid parity is anticipated in U.S. power markets in the 2020 timeframe.[8] A major driver in the progressively lower cost of photovoltaic power is the steadily increasing efficiency of solar cells, which is shown in the graphic at the right. Higher efficiency solar cells require less area to deliver the same amount of power, and this lowers the "balance of system" costs such as wiring, roof mounting, etc., which scale as the area of the solar panels. Progress towards higher efficiency reflects improved processes for making photovoltaic materials such as silicon and gallium arsenide, as well as the discovery of new materials. Silicon solar cells are a mature technology, so they are now in the flat part of the learning curve and are approaching their maximum theoretical efficiencies. Newer technologies such as organic photovoltaics, quantum dot solar cells, and lead halide perovskite cells are still in the rising part of the learning curve.

    
        

             | 
            

            
Reported timeline of solar cell energy conversion efficiencies since 1976 (National Renewable Energy Laboratory)
            
        
    

A field effect transistor (FET) is a transistor that uses an electric field to control the width of a conducting channel and thus the current in a semiconductor material. It is classified as unipolar transistor, in contrast to bipolar transistors.

Field effect transistors function as current amplifiers. The typical structure of Si-based FETs is one in which two n-type regions (the source and the drain) are separated by a p-type region. An oxide insulator over the p-type region separates a metal gate lead from the semiconductor. This structure is called a metal-oxide-semiconductor FET (or MOSFET). When voltage is applied between source and drain, current cannot flow because either the n-p or the p-n junction is back-biased. When a positive potential is applied to the gate, however, electrons are driven towards the gate, and locally the semiconductor is "inverted" to n-type. Then the current flows easily between the n-type source and drain through the n-channel. The current flow between the source and drain is many times larger than the current through the gate, and thus the FET can act as an amplifier. Current flow can also represent a logical "1," so FETs are also used in digital logic.

    
        

             | 
            

            
Cross section of an n-type MOSFET
            
        
    

In electronic devices such as microprocessors, field-effect transistors are kept in the off-state most of the time in order to minimize background current and power consumption. The FET shown above, which has n-type source and drain regions, is called an NMOS transistor. In a PMOS transistor, the source and drain regions are p-type and the gate is n-type. In CMOS (complementary metal-oxide semiconductor) integrated circuits, both NMOS and PMOS transistors are used. CMOS circuits are constructed in such a way that all PMOS transistors must have either an input from the voltage source or from another PMOS transistor. Similarly, all NMOS transistors must have either an input from ground or from another NMOS transistor. This arrangement results in low static power consumption.

Transistors are most useful in the range of gate voltage (indicated by the red circle in the figure at the left) where the source-drain current changes rapidly. In this region it is possible to effect a large change in current between source and drain when a small signal is applied to the gate. An important figure of merit for FETs is the subthreshold slope, which is the slope a plot of log(current) vs. Vgate. An ideal subthreshold slope is one decade of current per 60 mV of gate bias. Typically, a decade change in source-drain current can be achieved with a change in gate voltage of ~70 mV. The performance of FETs as switches and amplifiers is limited by the subthreshold slope, which in turn is limited by the capacitance of the gate. It is desirable to have a very high gate capacitance, which requires a thin insulating oxide, but also to have a small leakage current, which requires a thick oxide. A current challenge in the semiconductor industry is to continue to scale FETs to even smaller nanoscale dimensions while maintaining acceptable values of these parameters. This is being done by developing new gate insulator materials that have higher dielectric constants than silicon oxide and do not undergo redox reactions with silicon or with metal gate leads. Only a few known materials (such as hafnium oxynitride and hafnium silicates) currently meet these stringent requirements.


## 7.1.7: Amorphous Semiconductors
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.07%3A_Amorphous_Semiconductors

Amorphous semiconductors are disordered or glassy forms of crystalline semiconductor materials. Like non-conducting glasses, they are network structures with primarily covalent bonding. Crystalline silicon, which has the diamond structure, is an ordered arrangement of fused six-membered silicon rings, all in the "chair" conformation, as we saw in Ch. 8. The local bonding environment of the silicon atoms is tetrahedral. The silicon atoms in amorphous silicon (a-Si) are also predominantly tetrahedrally coordinated, but there is no long-range order in the structure. In addition to six-membered rings, there are five- and seven-membered rings, as well as some "dangling bond" sites in which Si atoms have only three nearest neighbors.

    
        

             | 
            

            
Schematic illustration of the structures of crystalline silicon (left), amorphous silicon (middle), and amorphous hydrogenated silicon (right)
            
        
    

Two of the most widely studied amorphous semiconductors are a-Si and amorphous selenium, a-Se. Si and Se can both be made in glassy form, usually by sputtering or evaporation at relatively low temperature. In a-Se, as in a-Si, locally, most of the atoms have their "normal" valence, but there are many defects and irregularities in the structure. Dangling bonds in amorphous semiconductors have orbital energies in the middle of gap, and electrons in these states are effectively non-bonding. Because these dangling bond sites are far apart from each other, there is little orbital overlap between them, and they also exist over a range of energies. Electrons in these mid-gap states are therefore localized, a phenomenon known as Anderson localizaton. Amorphous Si is insulating because electrons the Fermi level (in the middle of the gap) are not mobile in the lattice. These localized states create a mobility gap, and only electrons in states that are strongly bonding or antibonding are delocalized. Therefore, unmodified a-Si is not very useful as a semiconductor. However, by hydrogenating the material as it is formed (typically in a plasma of H atoms), the under-coordinated Si atoms are bonded to hydrogen atoms. This generates filled bonding and empty antibonding orbitals, the energies of which are outside the mobility gap. Hydrogenation thus lowers the density of states in the mobility gap. Hydrogenated amorphous silicon (a-Si:H) is insulating in the dark, but is a good photoconductor because light absorption creates electrons and holes in mobile states that are outside the mobility gap.

    
        

             | 
            

            
Energy vs. DOS for an amorphous semiconductor. Disorder and dangling bonds result in localized mid-gap states.
            
        
    

The photoconductivity of amorphous Se is exploited in xerography. A conductive drum coated with a-Se, which is insulating, is charged with static electricity by corona discharge from a wire. When the drum is exposed to a pattern of light and dark (the image to be duplicated), the illuminated a-Se areas become conductive and the static charge is dissipated from those parts of the drum. Carbon-containing toner particles then adhere via static charge to the areas that were not exposed to light, and are transferred and bonded to paper to make the copy. The speed of the process and the high resolution of pattern transfer depend on the very low conductivity of a-Se in the dark and its high conductivity under illumination.

    
        

             | 
            

            
Charging of amorphous Se and pattern transfer in the xerographic cycle.
            
        
    

Amorphous hydrogenated Si is used in inexpensive thin film solar cells. The mobility gap is about 1.7 eV, which is larger than the bandgap crystalline of Si (1.1 eV). a-Si:H is a direct-gap material, and therefore thin films are good light absorbers. a-Si:H solar cells can be vapor-deposited in large-area sheets. p+Si-a-Si:H-n+Si cells have around 10% power conversion efficiency. However amorphous Si solar cells gradually lose efficiency as they are exposed to light. The mechanism of this efficiency loss, called the Staebler-Wronski effect,[9], involves photogenerated electron-hole pairs which have sufficient energy to cause chemical changes in the material. While the exact mechanism is still unclear, it has been proposed that the energy of electron-hole recombination breaks a weak Si-Si bond, and that one of the resulting dangling bonds abstracts a H atom, leaving a passivated Si-H center and a permanent dangling bond. The effect is minimized by hydrogenating a-Si and can be partially reversed by annealing.

    
        

             | 
            

            
A calculator that runs on solar and battery power
            
        
    

Thin layers of amorphous silicon are used in conjunction with crystalline silicon in heterojunction intrinsic thin-layer (HIT) solar cells.[10] Because the mobility gap of a-Si is wider than the bandgap of c-Si, there is a potential energy barrier at the amorphous-crystalline interface that reflects electrons and holes away from that interface. At the p+ contact, only holes can tunnel through the barrier, whereas only electrons can tunnel through the barrier to the n+ contact. The passivation of surface defects that are sites of electron-hole recombination prevents a major loss mechanism in solar cells, increasing both the photovoltage and the photocurrent relative to conventional c-Si p-n junction cells. Panasonic and Sanyo have announced the production of HIT cells with power conversion efficiencies as high as 23%.

    
        

             | 
            

            
Layered structure of a HIT solar cell. The layers are not drawn to scale. A thick crystalline n-silicon layer is the light absorber, and photogenerated holes, which are the minority carriers, are reflected away from the aluminum back contact by the thin intrinsic a-Si layer there.


## 7.1.8: Discussion Questions
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.08%3A_Discussion_Questions

- How is magnetic ordering in the 3d transition metals (Fe, Co, Ni) and the absence of magnetism in the elements just below them (Ru, Ir, Pd) related to the metal-insulator transition?
    
- Why are good metals bad superconductors and vice-versa?
    
- Discuss why semiconducting oxides of early transition metals such as TiO 2  and Nb 2 O 5  can be doped n-type but not p-type. Conversely, semiconducting late transition metal oxides such as NiO and Cu 2 O can be doped p-type but not n-type.


## 7.1.9: Problems
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.09%3A_Problems

1. The structure of a high temperature superconductor containing barium, europium, copper, and oxygen is shown below. What are the coordination environments of Cu in this compound? This structure is actually closely related to perovskite, ABO3. Explain the relationship between this structure and the ideal perovskite structure.

2. VO2 can exist in insulating or metallic form, depending on temperature and pressure. Which form would be stabilized by increasing the temperature? Explain your answer.

3. Explain briefly how and why the bandgaps for octet p-block semiconductors vary (1) with the average principal quantum number, and (2) with the electronegativity difference between anion and cation.

4. Indicate the type of conduction (n or p) in the following: (a) Se-doped GaAs, (b) InAs1-x, where x << 1, (c) Li0.05Ni0.95O, (d) LixWO3, where x << 1.

5. The structure of copper indium selenide, a semiconductor used in thin film solar cells, is shown below in sections.

(a) What is the stoichiometry of the compound?

(b) What kind of doping (n or p) will occur if a small amount of iodine is substituted for selenium?

(c) What kind of doping (n or p) will occur if a small fraction of the indium sites are occupied by copper atoms?

6. Using 1 eV = 1240 nm, predict the colors of anatase TiO2 (Eg = 3.1 eV), SiC (2.0 eV), ZnSnP2 (1.7 eV), ZnGeP2 (1.9 eV), and InP (1.27 eV).

7. The conductivity of a certain intrinsic (undoped) semiconductor increases by a factor of two when the temperature is raised from 300 to 330 K. What is the bandgap (in eV)? R = 8.314 J/mol-K, 1 eV/atom = 96.52 kJ/mole.

8. Pure Ge is much more conductive than pure Si. Given their bandgaps (0.74 and 1.15 eV, respectively), estimate the ratio of their conductivities at room temperature.

9. The figure below illustrates the trends in conductivity vs. inverse temperature for Si, Ge, and As-doped Ge. Identify lines (i), (ii), and (iii) with the appropriate materials. Explain why the slope of line (i) is close to zero.

10. Sketch a silicon p-n junction, showing the depletion region, band bending, and the Fermi level in the absence of light or applied potential. In the dark, the p-n junction acts as a rectifier. (a) Which way do electrons and holes flow most easily in the dark? (b) Does the built in electric field increase or decrease under forward bias? (c) In the light, the junction acts as a photodiode. In this case, under short circuit conditions, do electrons flow in the same direction or in the opposite direction as in (a)? Explain.


## 7.1.10: References
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.01%3A_Molecular_Orbitals_and_Band_Structure/7.1.10%3A_References

- Hubbard, J. (1963). "Electron Correlations in Narrow Energy Bands".  Proceedings of the Royal Society of London   276  (1365): 238–257. doi:10.1098/rspa.1963.0204. Bibcode:  1963RSPSA.276..238H .
    
- T. Mizokawa, Metal-insulator transitions: orbital control, Nature Physics 9, 612–613 (2013), doi: doi:10.1038/nphys2769
    
- N. F. Mott, (1961) "The Transition to the Metallic State," Phil. Mag. 6, 287. DOI: 10.1080/14786436108243318.
    
- P. P. Edwards and M. J. Sienko (1982) "The Transition to the Metallic State," Acc. Chem. Res. 15, 87-93. DOI: 10.1021/ar00075a004
    
- Recent data have disproven this assertion; MacDonalds has finally responded to public opinion and is offering breakfast after 10:30 AM. But the laws of thermodynamics remain immutable and eternal
    
- E. Yablonovitch, O. Miller, and S. Kurtz, "Strong Internal and External Luminescence as Solar Cells Approach the Shockley–Queisser Limit," IEEE Journal of Photovoltaics, vol. 2, no. 3, pp. 303-311, July 2012.
    
- "Recent facts about photovoltaics in Germany" . Fraunhofer ISE. 7 January 2015. Retrieved 17 February 2015.
    
- Energy Information Administration, (November 2010). Levelized Cost of New Generation Resources in the Annual Energy Outlook 2011.
    
- Staebler, D. L. and Wronski, C. R. Optically induced conductivity changes in discharge-produced hydrogenated amorphous silicon. J. Appl. Physics. 51(6), June 1980.
    
- Mishima, T., Taguchi, M., Sakata, H., Maruyama, E., 2011. Development status of high efficiency HIT solar cells. Sol. Energy Mater. Sol. Cell. 95, 18–21. doi:10.1016/j.solmat.2010.04.030


## 7.2.1: The Solid State of Matter
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.02%3A_Formulas_and_Structures_of_Solids/7.2.01%3A_The_Solid_State_of_Matter

##### Learning Objectives

    
- Define and describe the bonding and properties of ionic, molecular, metallic, and covalent network crystalline solids
    
- Describe the main types of crystalline solids: ionic solids, metallic solids, covalent network solids, and molecular solids
    
- Explain the ways in which crystal defects can occur in a solid

When most liquids are cooled, they eventually freeze and form crystalline solids, solids in which the atoms, ions, or molecules are arranged in a definite repeating pattern. It is also possible for a liquid to freeze before its molecules become arranged in an orderly pattern. The resulting materials are called amorphous solids or noncrystalline solids (or, sometimes, glasses). The particles of such solids lack an ordered internal structure and are randomly arranged (Figure \(\PageIndex{1}\)).

Figure \(\PageIndex{1}\): The entities of a solid phase may be arranged in a regular, repeating pattern (crystalline solids) or randomly (amorphous).

The crystalline arrangement shows many circles drawn in rows and stacked together tightly. The amorphous arrangement shows many circles spread slightly apart and in no organized pattern.

Metals and ionic compounds typically form ordered, crystalline solids. Substances that consist of large molecules, or a mixture of molecules whose movements are more restricted, often form amorphous solids. For examples, candle waxes are amorphous solids composed of large hydrocarbon molecules. Some substances, such as boron oxide (Figure \(\PageIndex{2}\)), can form either crystalline or amorphous solids, depending on the conditions under which it is produced. Also, amorphous solids may undergo a transition to the crystalline state under appropriate conditions.

Figure \(\PageIndex{2}\): (a) Diboron trioxide, B2O3, is normally found as a white, amorphous solid (a glass), which has a high degree of disorder in its structure. (b) By careful, extended heating, it can be converted into a crystalline form of B2O3, which has a very ordered arrangement.

The first structure of diboron trioxide shows five identical and separated hexagonal rings. The second structure of diboron trioxide shows a more interconnected structure with four large rings forming a more stable structure.

Crystalline solids are generally classified according the nature of the forces that hold its particles together. These forces are primarily responsible for the physical properties exhibited by the bulk solids. The following sections provide descriptions of the major types of crystalline solids: ionic, metallic, covalent network, and molecular.

## Ionic Solids

Ionic solids, such as sodium chloride and nickel oxide, are composed of positive and negative ions that are held together by electrostatic attractions, which can be quite strong (Figure \(\PageIndex{3}\)). Many ionic crystals also have high melting points. This is due to the very strong attractions between the ions—in ionic compounds, the attractions between full charges are (much) larger than those between the partial charges in polar molecular compounds. This will be looked at in more detail in a later discussion of lattice energies. Although they are hard, they also tend to be brittle, and they shatter rather than bend. Ionic solids do not conduct electricity; however, they do conduct when molten or dissolved because their ions are free to move. Many simple compounds formed by the reaction of a metallic element with a nonmetallic element are ionic.

Figure \(\PageIndex{3}\): Sodium chloride is an ionic solid.

A cube composed of purple and green spheres is shown. The cube has dimensions of three by three spheres. The purple spheres are slightly larger than the green spheres.

## Metallic Solids

Metallic solids such as crystals of copper, aluminum, and iron are formed by metal atoms Figure \(\PageIndex{4}\). The structure of metallic crystals is often described as a uniform distribution of atomic nuclei within a “sea” of delocalized electrons. The atoms within such a metallic solid are held together by a unique force known as metallic bonding that gives rise to many useful and varied bulk properties. All exhibit high thermal and electrical conductivity, metallic luster, and malleability. Many are very hard and quite strong. Because of their malleability (the ability to deform under pressure or hammering), they do not shatter and, therefore, make useful construction materials. The melting points of the metals vary widely. Mercury is a liquid at room temperature, and the alkali metals melt below 200 °C. Several post-transition metals also have low melting points, whereas the transition metals melt at temperatures above 1000 °C. These differences reflect differences in strengths of metallic bonding among the metals.

Figure \(\PageIndex{4}\): Copper is a metallic solid.

## Covalent Network Solids

Covalent network solids include crystals of diamond, silicon, some other nonmetals, and some covalent compounds such as silicon dioxide (sand) and silicon carbide (carborundum, the abrasive on sandpaper). Many minerals have networks of covalent bonds. The atoms in these solids are held together by a network of covalent bonds, as shown in Figure \(\PageIndex{5}\). To break or to melt a covalent network solid, covalent bonds must be broken. Because covalent bonds are relatively strong, covalent network solids are typically characterized by hardness, strength, and high melting points. For example, diamond is one of the hardest substances known and melts above 3500 °C.

Figure \(\PageIndex{5}\). A covalent crystal contains a three-dimensional network of covalent bonds, as illustrated by the structures of diamond, silicon dioxide, silicon carbide, and graphite. Graphite is an exceptional example, composed of planar sheets of covalent crystals that are held together in layers by noncovalent forces. Unlike typical covalent solids, graphite is very soft and electrically conductive.

The complex three dimensional structure of diamond, silicon dioxide, silicon carbide and graphite is shown along with a a smaller repeating unit of the structure shown above each structure.

## Molecular Solids

Molecular solids, such as ice, sucrose (table sugar), and iodine, as shown in Figure \(\PageIndex{6}\), are composed of neutral molecules. The strengths of the attractive forces between the units present in different crystals vary widely, as indicated by the melting points of the crystals. Small symmetrical molecules (nonpolar molecules), such as H2, N2, O2, and F2, have weak attractive forces and form molecular solids with very low melting points (below −200 °C). Substances consisting of larger, nonpolar molecules have larger attractive forces and melt at higher temperatures. Molecular solids composed of molecules with permanent dipole moments (polar molecules) melt at still higher temperatures. Examples include ice (melting point, 0 °C) and table sugar (melting point, 185 °C).

Figure \(\PageIndex{6}\): Carbon dioxide (CO2) consists of small, nonpolar molecules and forms a molecular solid with a melting point of −78 °C. Iodine (I2) consists of larger, nonpolar molecules and forms a molecular solid that melts at 114 °C.

On the left, many red and grey molecules are densely stacked in a 3-D drawing to represent carbon dioxide. On the right, purple molecules are scattered randomly to represent iodine.

## Properties of Solids

A crystalline solid, like those listed in Table \(\PageIndex{1}\) has a precise melting temperature because each atom or molecule of the same type is held in place with the same forces or energy. Thus, the attractions between the units that make up the crystal all have the same strength and all require the same amount of energy to be broken. The gradual softening of an amorphous material differs dramatically from the distinct melting of a crystalline solid. This results from the structural nonequivalence of the molecules in the amorphous solid. Some forces are weaker than others, and when an amorphous material is heated, the weakest intermolecular attractions break first. As the temperature is increased further, the stronger attractions are broken. Thus amorphous materials soften over a range of temperatures.

    Table \(\PageIndex{1}\): Types of Crystalline Solids and Their Properties
     | 
        

             | Type of Solid
             | Type of Particles
             | Type of Attractions
             | Properties
             | Examples
        
    
    
        

             | ionic
             | ions
             | ionic bonds
             | hard, brittle, conducts electricity as a liquid but not as a solid, high to very high melting points
             | NaCl, Al2O3
        
        

             | metallic
             | atoms of electropositive elements
             | metallic bonds
             | shiny, malleable, ductile, conducts heat and electricity well, variable hardness and melting temperature
             | Cu, Fe, Ti, Pb, U
        
        

             | covalent network
             | atoms of electronegative elements
             | covalent bonds
             | very hard, not conductive, very high melting points
             | C (diamond), SiO2, SiC
        
        

             | molecular
             | molecules (or atoms)
             | IMFs
             | variable hardness, variable brittleness, not conductive, low melting points
             | H2O, CO2, I2, C12H22O11
        
    

##### Graphene: Material of the Future

Carbon is an essential element in our world. The unique properties of carbon atoms allow the existence of carbon-based life forms such as ourselves. Carbon forms a huge variety of substances that we use on a daily basis, including those shown in Figure \(\PageIndex{7}\). You may be familiar with diamond and graphite, the two most common allotropes of carbon. (Allotropes are different structural forms of the same element.) Diamond is one of the hardest-known substances, whereas graphite is soft enough to be used as pencil lead. These very different properties stem from the different arrangements of the carbon atoms in the different allotropes.

Figure \(\PageIndex{7}\): Diamond is extremely hard because of the strong bonding between carbon atoms in all directions. Graphite (in pencil lead) rubs off onto paper due to the weak attractions between the carbon layers. An image of a graphite surface shows the distance between the centers of adjacent carbon atoms. (credit left photo: modification of work by Steve Jurvetson; credit middle photo: modification of work by United States Geological Survey)

A close up of a piece of diamond shows a three dimensional sturcture of a complex network of well bonded carbon atoms. A close up of a graphite shows several layers of carbon sheets. Each sheet is composed of a repeated and connected hexagonal structure of carbon atoms. The third diagram shows that the distance between the center of atoms is 1.4 times 10 to the power of negative 10 meters.

You may be less familiar with a recently discovered form of carbon: graphene. Graphene was first isolated in 2004 by using tape to peel off thinner and thinner layers from graphite. It is essentially a single sheet (one atom thick) of graphite. Graphene, illustrated in Figure \(\PageIndex{8}\), is not only strong and lightweight, but it is also an excellent conductor of electricity and heat. These properties may prove very useful in a wide range of applications, such as vastly improved computer chips and circuits, better batteries and solar cells, and stronger and lighter structural materials. The 2010 Nobel Prize in Physics was awarded to Andre Geim and Konstantin Novoselov for their pioneering work with graphene.

Figure \(\PageIndex{8}\): Graphene sheets can be formed into buckyballs, nanotubes, and stacked layers.

A sheet of interconnected hexagonal rings is shown at the top. Below it, a bukcyball is shown which is a sphere is composed of hexagonal rings. In the lower middle image, a nanotube is shown that is made by rolling a graphene sheet into a tube. In the lower right image, stacked sheets made up of four horizontal sheets composed of joined, hexagonal rings is shown.

## Crystal Defects

In a crystalline solid, the atoms, ions, or molecules are arranged in a definite repeating pattern, but occasional defects may occur in the pattern. Several types of defects are known, as illustrated in Figure \(\PageIndex{9}\). Vacancies are defects that occur when positions that should contain atoms or ions are vacant. Less commonly, some atoms or ions in a crystal may occupy positions, called interstitial sites, located between the regular positions for atoms. Other distortions are found in impure crystals, as, for example, when the cations, anions, or molecules of the impurity are too large to fit into the regular positions without distorting the structure. Trace amounts of impurities are sometimes added to a crystal (a process known as doping) in order to create defects in the structure that yield desirable changes in its properties. For example, silicon crystals are doped with varying amounts of different elements to yield suitable electrical properties for their use in the manufacture of semiconductors and computer chips.

Figure \(\PageIndex{9}\): Types of crystal defects include vacancies, interstitial atoms, and substitutions impurities.

## Summary

Some substances form crystalline solids consisting of particles in a very organized structure; others form amorphous (noncrystalline) solids with an internal structure that is not ordered. The main types of crystalline solids are ionic solids, metallic solids, covalent network solids, and molecular solids. The properties of the different kinds of crystalline solids are due to the types of particles of which they consist, the arrangements of the particles, and the strengths of the attractions between them. Because their particles experience identical attractions, crystalline solids have distinct melting temperatures; the particles in amorphous solids experience a range of interactions, so they soften gradually and melt over a range of temperatures. Some crystalline solids have defects in the definite repeating pattern of their particles. These defects (which include vacancies, atoms or ions not in the regular positions, and impurities) change physical properties such as electrical conductivity, which is exploited in the silicon crystals used to manufacture computer chips.

## Glossary

    amorphous solid
    (also, noncrystalline solid) solid in which the particles lack an ordered internal structure

    covalent network solid
    solid whose particles are held together by covalent bonds

    crystalline solid
    solid in which the particles are arranged in a definite repeating pattern

    interstitial sites
    spaces between the regular particle positions in any array of atoms or ions

    ionic solid
    solid composed of positive and negative ions held together by strong electrostatic attractions

    metallic solid
    solid composed of metal atoms

    molecular solid
    solid composed of neutral molecules held together by intermolecular forces of attraction

    vacancy
    defect that occurs when a position that should contain an atom or ion is vacant


## 7.2.2: Lattice Structures in Crystalline Solids
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.02%3A_Formulas_and_Structures_of_Solids/7.2.02%3A_Lattice_Structures_in_Crystalline_Solids

#####  Learning Objectives

    
- Describe the arrangement of atoms and ions in crystalline structures
    
- Compute ionic radii using unit cell dimensions
    
- Explain the use of X-ray diffraction measurements in determining crystalline structures

Over 90% of naturally occurring and man-made solids are crystalline. Most solids form with a regular arrangement of their particles because the overall attractive interactions between particles are maximized, and the total intermolecular energy is minimized, when the particles pack in the most efficient manner. The regular arrangement at an atomic level is often reflected at a macroscopic level. In this module, we will explore some of the details about the structures of metallic and ionic crystalline solids, and learn how these structures are determined experimentally.

## The Structures of Metals

We will begin our discussion of crystalline solids by considering elemental metals, which are relatively simple because each contains only one type of atom. A pure metal is a crystalline solid with metal atoms packed closely together in a repeating pattern. Some of the properties of metals in general, such as their malleability and ductility, are largely due to having identical atoms arranged in a regular pattern. The different properties of one metal compared to another partially depend on the sizes of their atoms and the specifics of their spatial arrangements. We will explore the similarities and differences of four of the most common metal crystal geometries in the sections that follow.

## Unit Cells of Metals

The structure of a crystalline solid, whether a metal or not, is best described by considering its simplest repeating unit, which is referred to as its unit cell. The unit cell consists of lattice points that represent the locations of atoms or ions. The entire structure then consists of this unit cell repeating in three dimensions, as illustrated in Figure \(\PageIndex{1}\).

Figure \(\PageIndex{1}\): A unit cell shows the locations of lattice points repeating in all directions.

A diagram of two images is shown. In the first image, a cube with a sphere at each corner is shown. The cube is labeled “Unit cell” and the spheres at the corners are labeled “Lattice points.” The second image shows the same cube, but this time it is one cube amongst eight that make up a larger cube. The original cube is shaded a color while the other cubes are not.

Let us begin our investigation of crystal lattice structure and unit cells with the most straightforward structure and the most basic unit cell. To visualize this, imagine taking a large number of identical spheres, such as tennis balls, and arranging them uniformly in a container. The simplest way to do this would be to make layers in which the spheres in one layer are directly above those in the layer below, as illustrated in Figure \(\PageIndex{2}\). This arrangement is called simple cubic structure, and the unit cell is called the simple cubic unit cell or primitive cubic unit cell.

Figure \(\PageIndex{2}\): .When metal atoms are arranged with spheres in one layer directly above or below spheres in another layer, the lattice structure is called simple cubic. Note that the spheres are in contact.

A diagram of three images is shown. In the first image, a cube with a sphere at each corner is shown. The spheres at the corners are circled. The second image shows the same cube, but this time the spheres at the corners are larger and shaded in. In the third image, the cube is one cube amongst eight that make up a larger cube. The original cube is shaded a color while the other cubes are not.

In a simple cubic structure, the spheres are not packed as closely as they could be, and they only “fill” about 52% of the volume of the container. This is a relatively inefficient arrangement, and only one metal (polonium, Po) crystallizes in a simple cubic structure. As shown in Figure \(\PageIndex{3}\), a solid with this type of arrangement consists of planes (or layers) in which each atom contacts only the four nearest neighbors in its layer; one atom directly above it in the layer above; and one atom directly below it in the layer below. The number of other particles that each particle in a crystalline solid contacts is known as its coordination number. For a polonium atom in a simple cubic array, the coordination number is, therefore, six.

" height="200" width="463" src="/@api/deki/files/61021/CNX_Chem_10_06_SimpleCub2.jpg">
Figure \(\PageIndex{3}\): An atom in a simple cubic lattice structure contacts six other atoms, so it has a coordination number of six.

In a simple cubic lattice, the unit cell that repeats in all directions is a cube defined by the centers of eight atoms, as shown in Figure \(\PageIndex{4}\). Atoms at adjacent corners of this unit cell contact each other, so the edge length of this cell is equal to two atomic radii, or one atomic diameter. A cubic unit cell contains only the parts of these atoms that are within it. Since an atom at a corner of a simple cubic unit cell is contained by a total of eight unit cells, only one-eighth of that atom is within a specific unit cell. And since each simple cubic unit cell has one atom at each of its eight “corners,” there is \(8×\dfrac{1}{8}=1\) atom within one simple cubic unit cell.

Figure \(\PageIndex{4}\): A simple cubic lattice unit cell contains one-eighth of an atom at each of its eight corners, so it contains one atom total.

A diagram of two images is shown. In the first image, eight spheres are stacked together to form a cube and dots at the center of each sphere are connected to form a cube shape. The dots are labeled “Lattice points” while a label under the image reads “Simple cubic lattice cell.” The second image shows the portion of each sphere that lie inside the cube. The corners of the cube are shown with small circles labeled “Lattice points” and the phrase “8 corners” is written below the image.

##### Example \(\PageIndex{1}\): Calculating Atomic Radius and Density for Metals (Part 1)

The edge length of the unit cell of alpha polonium is 336 pm.

    
- Determine the radius of a polonium atom.
    
- Determine the density of alpha polonium.

###### Solution

Alpha polonium crystallizes in a simple cubic unit cell:

(a) Two adjacent Po atoms contact each other, so the edge length of this cell is equal to two Po atomic radii: \(l = 2r\). Therefore, the radius of Po is

\[r=\mathrm{\dfrac{l}{2}=\dfrac{336\: pm}{2}=168\: pm}\nonumber \]

(b) Density is given by

\[\mathrm{density=\dfrac{mass}{volume}}.\nonumber \]

The density of polonium can be found by determining the density of its unit cell (the mass contained within a unit cell divided by the volume of the unit cell). Since a Po unit cell contains one-eighth of a Po atom at each of its eight corners, a unit cell contains one Po atom.

The mass of a Po unit cell can be found by:

\[\mathrm{1\: Po\: unit\: cell×\dfrac{1\: Po\: atom}{1\: Po\: unit\: cell}×\dfrac{1\: mol\: Po}{6.022\times 10^{23}\:Po\: atoms}×\dfrac{208.998\:g}{1\: mol\: Po}=3.47\times 10^{−22}\:g}\nonumber \]

The volume of a Po unit cell can be found by:

\[V=l^3=\mathrm{(336\times 10^{−10}\:cm)^3=3.79\times 10^{−23}\:cm^3}\nonumber \]

(Note that the edge length was converted from pm to cm to get the usual volume units for density.)

Therefore, the density of

\[\mathrm{Po=\dfrac{3.471\times 10^{−22}\:g}{3.79\times 10^{−23}\:cm^3}=9.16\: g/cm^3}\nonumber \]

##### Exercise \(\PageIndex{1}\)

The edge length of the unit cell for nickel is 0.3524 nm. The density of Ni is 8.90 g/cm3. Does nickel crystallize in a simple cubic structure? Explain.

    Answer
    
    
No. If Ni were simple cubic, its density would be given by:

    
\[\mathrm{1\: Ni\: atom×\dfrac{1\: mol\: Ni}{6.022\times 10^{23}\:Ni\: atoms}×\dfrac{58.693\:g}{1\: mol\: Ni}=9.746\times 10^{−23}\:g}\nonumber \]

    
\[V=l^3=\mathrm{(3.524\times 10^{−8}\:cm)^3=4.376\times 10^{−23}\:cm^3}\nonumber \]

    
Then the density of Ni would be

    
\[(\mathrm{=\dfrac{9.746\times 10^{−23}\:g}{4.376\times 10^{−23}\:cm^3}=2.23\: g/cm^3}\nonumber \]

    
Since the actual density of Ni is not close to this, Ni does not form a simple cubic structure.
    

Most metal crystals are one of the four major types of unit cells. For now, we will focus on the three cubic unit cells: simple cubic (which we have already seen), body-centered cubic unit cell, and face-centered cubic unit cell—all of which are illustrated in Figure \(\PageIndex{5}\). (Note that there are actually seven different lattice systems, some of which have more than one type of lattice, for a total of 14 different types of unit cells. We leave the more complicated geometries for later in this module.)

Figure \(\PageIndex{5}\): Cubic unit cells of metals show (in the upper figures) the locations of lattice points and (in the lower figures) metal atoms located in the unit cell.

Three pairs of images are shown. The first three images are in a row and are labeled “Lattice point locations” while the second three images are in a row labeled “Cubic unit cells.” The first image in the top row shows a cube with black dots at each corner while the first image in the second row is composed of eight spheres that are stacked together to form a cube and dots at the center of each sphere are connected to form a cube shape. The name under this image reads “Simple cubic.” The second image in the top row shows a cube with black dots at each corner and a red dot in the center while the second image in the second row is composed of eight spheres that are stacked together to form a cube with one sphere in the center of the cube and dots at the center of each corner sphere connected to form a cube shape. The name under this image reads “Body-centered cubic.” The third image in the top row shows a cube with black dots at each corner and red dots in the center of each face while the third image in the second row is composed of eight spheres that are stacked together to form a cube with six more spheres located in the center of each face of the cube. Dots at the center of each corner sphere are connected to form a cube shape. The name under this image reads “Face-centered cubic.”

Some metals crystallize in an arrangement that has a cubic unit cell with atoms at all of the corners and an atom in the center, as shown in Figure \(\PageIndex{6}\). This is called a body-centered cubic (BCC) solid. Atoms in the corners of a BCC unit cell do not contact each other but contact the atom in the center. A BCC unit cell contains two atoms: one-eighth of an atom at each of the eight corners (\(8×\dfrac{1}{8}=1\) atom from the corners) plus one atom from the center. Any atom in this structure touches four atoms in the layer above it and four atoms in the layer below it. Thus, an atom in a BCC structure has a coordination number of eight.

Figure \(\PageIndex{6}\): In a body-centered cubic structure, atoms in a specific layer do not touch each other. Each atom touches four atoms in the layer above it and four atoms in the layer below it.

Three images are shown. The first image shows a cube with black dots at each corner and a red dot in the center while the second image is composed of eight spheres that are stacked together to form a cube with one sphere in the center of the cube and dots at the center of each corner sphere connected to form a cube shape. The name under this image reads “Body-centered cubic structure.” The third image is the same as the second, but only shows the portions of the spheres that lie inside the cube shape.

Atoms in BCC arrangements are much more efficiently packed than in a simple cubic structure, occupying about 68% of the total volume. Isomorphous metals with a BCC structure include K, Ba, Cr, Mo, W, and Fe at room temperature. (Elements or compounds that crystallize with the same structure are said to be isomorphous.)

Many other metals, such as aluminum, copper, and lead, crystallize in an arrangement that has a cubic unit cell with atoms at all of the corners and at the centers of each face, as illustrated in Figure \(\PageIndex{7}\). This arrangement is called a face-centered cubic (FCC) solid. A FCC unit cell contains four atoms: one-eighth of an atom at each of the eight corners (\(8×\dfrac{1}{8}=1\) atom from the corners) and one-half of an atom on each of the six faces (\(6×\dfrac{1}{2}=3\) atoms from the faces). The atoms at the corners touch the atoms in the centers of the adjacent faces along the face diagonals of the cube. Because the atoms are on identical lattice points, they have identical environments.

Figure \(\PageIndex{7}\):A face-centered cubic solid has atoms at the corners and, as the name implies, at the centers of the faces of its unit cells.

Three images are shown. The first image shows a cube with black dots at each corner and red dots in the center of each face of the cube while the second image is composed of eight spheres that are stacked together to form a cube with six more spheres, one located on each face of the structure. Dots at the center of each corner sphere are connected to form a cube shape. The name under this image reads “Face-centered cubic structure.” The third image is the same as the second, but only shows the portions of the spheres that lie inside the cube shape.

Atoms in an FCC arrangement are packed as closely together as possible, with atoms occupying 74% of the volume. This structure is also called cubic closest packing (CCP). In CCP, there are three repeating layers of hexagonally arranged atoms. Each atom contacts six atoms in its own layer, three in the layer above, and three in the layer below. In this arrangement, each atom touches 12 near neighbors, and therefore has a coordination number of 12. The fact that FCC and CCP arrangements are equivalent may not be immediately obvious, but why they are actually the same structure is illustrated in Figure \(\PageIndex{8}\).

Figure \(\PageIndex{8}\): A CCP arrangement consists of three repeating layers (ABCABC…) of hexagonally arranged atoms. Atoms in a CCP structure have a coordination number of 12 because they contact six atoms in their layer, plus three atoms in the layer above and three atoms in the layer below. By rotating our perspective, we can see that a CCP structure has a unit cell with a face containing an atom from layer A at one corner, atoms from layer B across a diagonal (at two corners and in the middle of the face), and an atom from layer C at the remaining corner. This is the same as a face-centered cubic arrangement.

Three images are shown. In the first image, a side view shows a layer of blue spheres, labeled “C” stacked on top of, and sitting in between the gaps in a second layer that is composed of green spheres, labeled “B,” which are sitting atop a purple layer of spheres labeled “A.” A label below this image reads “Side view.” The second image shows a top view of the same layers of spheres, where the top layer is “C,” the second layer is “B” and the lowest layer is “C.” This image is labeled “Top view” and written under this is the phrase “Cubic closest packed structure.” The third image shows an upper view of the side of a cube composed of two sets of the repeating layers shown in the other images. The layers are arranged “C, B, A, C, B, A, C” and the phrase written under this image reads “Rotated view.”

Because closer packing maximizes the overall attractions between atoms and minimizes the total intermolecular energy, the atoms in most metals pack in this manner. We find two types of closest packing in simple metallic crystalline structures: CCP, which we have already encountered, and hexagonal closest packing (HCP) shown in Figure \(\PageIndex{9}\). Both consist of repeating layers of hexagonally arranged atoms. In both types, a second layer (B) is placed on the first layer (A) so that each atom in the second layer is in contact with three atoms in the first layer. The third layer is positioned in one of two ways. In HCP, atoms in the third layer are directly above atoms in the first layer (i.e., the third layer is also type A), and the stacking consists of alternating type A and type B close-packed layers (i.e., ABABAB⋯). In CCP, atoms in the third layer are not above atoms in either of the first two layers (i.e., the third layer is type C), and the stacking consists of alternating type A, type B, and type C close-packed layers (i.e., ABCABCABC⋯). About two–thirds of all metals crystallize in closest-packed arrays with coordination numbers of 12. Metals that crystallize in an HCP structure include Cd, Co, Li, Mg, Na, and Zn, and metals that crystallize in a CCP structure include Ag, Al, Ca, Cu, Ni, Pb, and Pt.

Figure \(\PageIndex{9}\): In both types of closest packing, atoms are packed as compactly as possible. Hexagonal closest packing consists of two alternating layers (ABABAB…). Cubic closest packing consists of three alternating layers (ABCABCABC…).

Two images are shown. The first image, labeled “Hexagonal closest packed,” shows seven green spheres arranged in a circular sheet lying atop another sheet that is the same except the spheres are purple. The second sheet is offset just a bit so that the spheres of the top sheet lie in the grooves of the second sheet. Two more alternating green and purple layers of spheres lie below the first pair. The second image shows seven blue spheres, labeled “Layer C,” arranged in a circular sheet laying atop another sheet, labeled “Layer B” that is the same except the spheres are green. The second sheet is offset just a bit so that the spheres of the top sheet lie in the grooves of the second sheet. Two more alternating purple and then blue layers of spheres lie below the first pair. The purple layer is labeled “Layer A” and the phrase written below this image reads “Cubic closest packed.”

##### Example \(\PageIndex{2}\): Calculating Atomic Radius and Density for Metals (Part 2)

Calcium crystallizes in a face-centered cubic structure. The edge length of its unit cell is 558.8 pm.

    
- What is the atomic radius of Ca in this structure?
    
- Calculate the density of Ca.

###### Solution

(a) In an FCC structure, Ca atoms contact each other across the diagonal of the face, so the length of the diagonal is equal to four Ca atomic radii (d = 4r).

Two adjacent edges and the diagonal of the face form a right triangle, with the length of each side equal to 558.8 pm and the length of the hypotenuse equal to four Ca atomic radii:

\[\begin{align*} a^2+a^2 &=d^2 \\[4pt] \mathrm{(558.8\:pm)^2+(558.5\:pm)^2} &=(4r)^2 \end{align*} \nonumber \]

Solving this gives

\[r=\mathrm{\sqrt{\dfrac{(558.8\:pm)^2+(558.5\:pm)^2}{16}}}=\textrm{197.6 pmg for a Ca radius}. \nonumber \]

(b) Density is given by \(\mathrm{density=\dfrac{mass}{volume}}\). The density of calcium can be found by determining the density of its unit cell: for example, the mass contained within a unit cell divided by the volume of the unit cell. A face-centered Ca unit cell has one-eighth of an atom at each of the eight corners (\(8 \times \dfrac{1}{8}=1\)atom) and one-half of an atom on each of the six faces \(6×\dfrac{1}{2}=3\) atoms), for a total of four atoms in the unit cell.

The mass of the unit cell can be found by:

\[\mathrm{1\: Ca\: unit\: cell×\dfrac{4\: Ca\: atoms}{1\: Ca\: unit\: cell}×\dfrac{1\: mol\: Ca}{6.022\times 10^{23}\:Ca\: atoms}×\dfrac{40.078\:g}{1\: mol\: Ca}=2.662\times 10^{−22}\:g} \nonumber \]

The volume of a Ca unit cell can be found by:

\[V=a^3=\mathrm{(558.8\times 10^{−10}\:cm)^3=1.745\times 10^{−22}\:cm^3} \nonumber \]

(Note that the edge length was converted from pm to cm to get the usual volume units for density.)

Then, the density of polonium:

\[\mathrm{Po=\dfrac{2.662\times 10^{−22}\:g}{1.745\times 10^{−22}\:cm^3}=1.53\: g/cm^3} \nonumber \]

##### Exercise \(\PageIndex{2}\)

Silver crystallizes in an FCC structure. The edge length of its unit cell is 409 pm.

    
- What is the atomic radius of Ag in this structure?
    
- Calculate the density of Ag.

    Answer a
    
    
144 pm
    
    Answer b
    
    
10.5 g/cm3
    

In general, a unit cell is defined by the lengths of three axes (a, b, and c) and the angles (α, β, and γ) between them, as illustrated in Figure \(\PageIndex{10}\). The axes are defined as being the lengths between points in the space lattice. Consequently, unit cell axes join points with identical environments.

Figure \(\PageIndex{10}\): A unit cell is defined by the lengths of its three axes (a, b, and c) and the angles (α, β, and γ) between the axes.

A cube is shown where each corner has a black dot drawn on it. A circle in the bottom of the cube is composed of three double-ended arrows. The left top of this circle is labeled “alpha,” the top right is labeled “beta” and the bottom is labeled “gamma.” The bottom left corner of the cube is labeled “a” while the bottom of the back face is labeled “b” and the top, back, left corner is labeled “c.”

There are seven different lattice systems, some of which have more than one type of lattice, for a total of fourteen different unit cells, which have the shapes shown in Figure \(\PageIndex{11}\).

Figure \(\PageIndex{11}\):There are seven different lattice systems and 14 different unit cells.

A table is composed of two columns and eight rows. The header row reads “System / Axes / Angles” and “Unit Cells .” The first column reads “Cubic, a equals b equals c, alpha equals beta equals gamma equals 90 degrees,” “Tetragonal, a equals b does not equal c, alpha equals beta equals gamma equals 90 degrees,” “Orthorhombic, a does not equal b does not equal c, alpha equals beta equals gamma equals 90 degrees,” “Monoclinic, a does not equal b does not equal c, alpha equals gamma equals 90 degrees, beta does not equal 90 degrees,” “Triclinic, a does not equal b does not equal c, alpha does not equal beta does not equal gamma does not equal 90 degrees,” “Hexagonal, a equals b does not equal c, alpha equals beta equals 90 degrees, gamma equals 120 degrees,” “Rhombohedral, a equals b equals c, alpha equals beta equals gamma does not equal 90 degrees.” The second column is composed of diagrams. The first set of diagrams in the first cell show a cube with spheres at each corner labeled “Simple,” a cube with spheres in each corner and on each face labeled “Face-centered” and a cube with spheres in each corner and one in the center labeled “Body-centered.” The second set of diagrams in the second cell show a vertical rectangle with spheres at each corner labeled “Simple” and a vertical rectangle with spheres in each corner and one in the center labeled “Body-centered.” The third set of diagrams in the third cell show a vertical rectangle with spheres at each corner labeled “Simple,” a vertical rectangle with spheres in each corner and one in the center labeled “Body-centered,” a vertical rectangle with spheres in each corner and one on the top and bottom faces labeled “Base-centered,” and a vertical rectangle with spheres in each corner and one on each face labeled “Face-centered.” The fourth set of diagrams in the fourth cell show a vertical rectangle with spheres at each corner that is slanted to one side labeled “Simple” and a vertical rectangle with spheres in each corner that is slanted to one side and has two spheres in the center is labeled “Body-centered.” The fifth diagrams in the fifth cell show a cube that is slanted with spheres at each corner while the sixth diagram in the sixth cell shows a pair of hexagonal rings that are connected together to form a six-sided shape with spheres at each corner. The seventh diagram in the seventh cell shows a rectangle that is slanted with spheres at each corner.

## The Structures of Ionic Crystals

Ionic crystals consist of two or more different kinds of ions that usually have different sizes. The packing of these ions into a crystal structure is more complex than the packing of metal atoms that are the same size. Most monatomic ions behave as charged spheres, and their attraction for ions of opposite charge is the same in every direction. Consequently, stable structures for ionic compounds result (1) when ions of one charge are surrounded by as many ions as possible of the opposite charge and (2) when the cations and anions are in contact with each other. Structures are determined by two principal factors: the relative sizes of the ions and the ratio of the numbers of positive and negative ions in the compound.

In simple ionic structures, we usually find the anions, which are normally larger than the cations, arranged in a closest-packed array. (As seen previously, additional electrons attracted to the same nucleus make anions larger and fewer electrons attracted to the same nucleus make cations smaller when compared to the atoms from which they are formed.) The smaller cations commonly occupy one of two types of holes (or interstices) remaining between the anions. The smaller of the holes is found between three anions in one plane and one anion in an adjacent plane. The four anions surrounding this hole are arranged at the corners of a tetrahedron, so the hole is called a tetrahedral hole. The larger type of hole is found at the center of six anions (three in one layer and three in an adjacent layer) located at the corners of an octahedron; this is called an octahedral hole. Figure \(\PageIndex{12}\) illustrates both of these types of holes.

Figure \(\PageIndex{12}\): Cations may occupy two types of holes between anions: octahedral holes or tetrahedral holes.

An image shows a top-view of a layer of blue spheres arranged in a sheet lying atop another sheet that is the same except the spheres are green. The second sheet is offset just a bit so that the spheres of the top sheet lie in the grooves of the second sheet. A third sheet composed of purple spheres lies at the bottom. The spaces created between the spheres in each layer are labeled “Octahedral holes” and “Tetrahedral holes.”

Depending on the relative sizes of the cations and anions, the cations of an ionic compound may occupy tetrahedral or octahedral holes, as illustrated in Figure \(\PageIndex{13}\). Relatively small cations occupy tetrahedral holes, and larger cations occupy octahedral holes. If the cations are too large to fit into the octahedral holes, the anions may adopt a more open structure, such as a simple cubic array. The larger cations can then occupy the larger cubic holes made possible by the more open spacing.

Figure \(\PageIndex{13}\):A cation’s size and the shape of the hole occupied by the compound are directly related.

A diagram of three images is shown. In the first image, eight stacked cubes, with purple spheres at each corner, that make up one large cube are shown. The bottom left cube is different. It has green spheres at each corner and has four orange and six light purple spheres located on the faces of the cube. Labels below this structure read “Tetrahedral hole” and “Cation radius is about 22.5 to 41.4 percent of the anion radius. In the second image, eight stacked cubes, with alternating orange and green spheres at each corner, make up one large cube that is shown. The bottom left cube has darker lines that connect the spheres together. Labels below this structure read “Octahedral hole” and “Cation radius is about 41.4 to 73.2 percent of the anion radius. In the third image, eight stacked cubes, with purple spheres at each corner and light purple spheres on their interior faces, make up one large cube that is shown. Labels below this structure read “Cubic hole” and “Cation radius is about 73.2 to 100 percent of the anion radius.”

There are two tetrahedral holes for each anion in either an HCP or CCP array of anions. A compound that crystallizes in a closest-packed array of anions with cations in the tetrahedral holes can have a maximum cation:anion ratio of 2:1; all of the tetrahedral holes are filled at this ratio. Examples include Li2O, Na2O, Li2S, and Na2S. Compounds with a ratio of less than 2:1 may also crystallize in a closest-packed array of anions with cations in the tetrahedral holes, if the ionic sizes fit. In these compounds, however, some of the tetrahedral holes remain vacant.

##### Example \(\PageIndex{3}\): Occupancy of Tetrahedral Holes

Zinc sulfide is an important industrial source of zinc and is also used as a white pigment in paint. Zinc sulfide crystallizes with zinc ions occupying one-half of the tetrahedral holes in a closest-packed array of sulfide ions. What is the formula of zinc sulfide?

###### Solution

Because there are two tetrahedral holes per anion (sulfide ion) and one-half of these holes are occupied by zinc ions, there must be \(\dfrac{1}{2}×2\), or 1, zinc ion per sulfide ion. Thus, the formula is ZnS.

##### Exercise \(\PageIndex{3}\): Lithium selenide

Lithium selenide can be described as a closest-packed array of selenide ions with lithium ions in all of the tetrahedral holes. What it the formula of lithium selenide?

    Answer
    
    
\(\ce{Li2Se}\)
    

The ratio of octahedral holes to anions in either an HCP or CCP structure is 1:1. Thus, compounds with cations in octahedral holes in a closest-packed array of anions can have a maximum cation:anion ratio of 1:1. In NiO, MnS, NaCl, and KH, for example, all of the octahedral holes are filled. Ratios of less than 1:1 are observed when some of the octahedral holes remain empty.

##### Example \(\PageIndex{4}\): Stoichiometry of Ionic Compounds Sapphire

Aluminum oxide crystallizes with aluminum ions in two-thirds of the octahedral holes in a closest-packed array of oxide ions. What is the formula of aluminum oxide?

###### Solution

Because there is one octahedral hole per anion (oxide ion) and only two-thirds of these holes are occupied, the ratio of aluminum to oxygen must be \(\dfrac{2}{3}\):1, which would give \(\mathrm{Al_{2/3}O}\). The simplest whole number ratio is 2:3, so the formula is Al2O3.

##### Exercise \(\PageIndex{4}\)

The white pigment titanium oxide crystallizes with titanium ions in one-half of the octahedral holes in a closest-packed array of oxide ions. What is the formula of titanium oxide?

    Answer
    
    
\(\ce{TiO2}\)
    

In a simple cubic array of anions, there is one cubic hole that can be occupied by a cation for each anion in the array. In CsCl, and in other compounds with the same structure, all of the cubic holes are occupied. Half of the cubic holes are occupied in SrH2, UO2, SrCl2, and CaF2.

Different types of ionic compounds often crystallize in the same structure when the relative sizes of their ions and their stoichiometries (the two principal features that determine structure) are similar.

## Unit Cells of Ionic Compounds

Many ionic compounds crystallize with cubic unit cells, and we will use these compounds to describe the general features of ionic structures. When an ionic compound is composed of cations and anions of similar size in a 1:1 ratio, it typically forms a simple cubic structure. Cesium chloride, CsCl, (Figure \(\PageIndex{14}\)) is an example of this, with Cs+ and Cl− having radii of 174 pm and 181 pm, respectively. We can think of this as chloride ions forming a simple cubic unit cell, with a cesium ion in the center; or as cesium ions forming a unit cell with a chloride ion in the center; or as simple cubic unit cells formed by Cs+ ions overlapping unit cells formed by Cl− ions. Cesium ions and chloride ions touch along the body diagonals of the unit cells. One cesium ion and one chloride ion are present per unit cell, giving the l:l stoichiometry required by the formula for cesium chloride. Note that there is no lattice point in the center of the cell, and CsCl is not a BCC structure because a cesium ion is not identical to a chloride ion.

Figure \(\PageIndex{14}\): Ionic compounds with similar-sized cations and anions, such as CsCl, usually form a simple cubic structure. They can be described by unit cells with either cations at the corners or anions at the corners.

Three images are shown. The first image shows a cube with black dots at each corner and a red dot in the center. This cube is stacked with seven others that are not colored to form a larger cube. The second image is composed of eight spheres that are grouped together to form a cube with one smaller sphere in the center. The name under this image reads “Body-centered simple cubic structure.” The third image shows five horizontal layers of purple spheres with layers of smaller green spheres in between.

We have said that the location of lattice points is arbitrary. This is illustrated by an alternate description of the CsCl structure in which the lattice points are located in the centers of the cesium ions. In this description, the cesium ions are located on the lattice points at the corners of the cell, and the chloride ion is located at the center of the cell. The two unit cells are different, but they describe identical structures.

When an ionic compound is composed of a 1:1 ratio of cations and anions that differ significantly in size, it typically crystallizes with an FCC unit cell, like that shown in Figure \(\PageIndex{15}\). Sodium chloride, NaCl, is an example of this, with Na+ and Cl− having radii of 102 pm and 181 pm, respectively. We can think of this as chloride ions forming an FCC cell, with sodium ions located in the octahedral holes in the middle of the cell edges and in the center of the cell. The sodium and chloride ions touch each other along the cell edges. The unit cell contains four sodium ions and four chloride ions, giving the 1:1 stoichiometry required by the formula, NaCl.

Figure \(\PageIndex{15}\): Ionic compounds with anions that are much larger than cations, such as NaCl, usually form an FCC structure. They can be described by FCC unit cells with cations in the octahedral holes.

Three images are shown. The first image shows a cube with black dots at each corner and a red dot in the center. This cube is stacked with seven others that are not colored to form a larger cube. The second image is composed of eight spheres that are grouped together to form a cube with one much larger sphere in the center. The name under this image reads “Body-centered simple cubic structure.” The third image shows seven horizontal layers of alternating purple and green spheres that are slightly offset with one another and form a large cube.

The cubic form of zinc sulfide, zinc blende, also crystallizes in an FCC unit cell, as illustrated in Figure \(\PageIndex{16}\). This structure contains sulfide ions on the lattice points of an FCC lattice. (The arrangement of sulfide ions is identical to the arrangement of chloride ions in sodium chloride.) The radius of a zinc ion is only about 40% of the radius of a sulfide ion, so these small Zn2+ ions are located in alternating tetrahedral holes, that is, in one half of the tetrahedral holes. There are four zinc ions and four sulfide ions in the unit cell, giving the empirical formula ZnS.

Figure \(\PageIndex{16}\): ZnS, zinc sulfide (or zinc blende) forms an FCC unit cell with sulfide ions at the lattice points and much smaller zinc ions occupying half of the tetrahedral holes in the structure.

Two images are shown. The first image shows a cube with black dots at each corner and a red dot in the center of each face of the cube. This cube is stacked with seven others that are not colored to form a larger cube. The second image is composed of eight spheres that form the corners of a cube with six other spheres located in the face of the cube. The spheres are connected to one another by lines. The name under this image reads “Z n S, face-centered unit cell.”

A calcium fluoride unit cell, like that shown in Figure \(\PageIndex{17}\), is also an FCC unit cell, but in this case, the cations are located on the lattice points; equivalent calcium ions are located on the lattice points of an FCC lattice. All of the tetrahedral sites in the FCC array of calcium ions are occupied by fluoride ions. There are four calcium ions and eight fluoride ions in a unit cell, giving a calcium:fluorine ratio of 1:2, as required by the chemical formula, CaF2. Close examination of Figure \(\PageIndex{17}\) will reveal a simple cubic array of fluoride ions with calcium ions in one half of the cubic holes. The structure cannot be described in terms of a space lattice of points on the fluoride ions because the fluoride ions do not all have identical environments. The orientation of the four calcium ions about the fluoride ions differs.

Figure \(\PageIndex{17}\): Calcium fluoride, CaF2, forms an FCC unit cell with calcium ions (green) at the lattice points and fluoride ions (red) occupying all of the tetrahedral sites between them.

Two images are shown. The first image shows a cube with black dots at each corner and a red dot in the center of each face of the cube. This cube is stacked with seven others that are not colored to form a larger cube. The second image is composed of eight small green spheres that form the corners of a cube with six other small green spheres located in the faces of the cube. Eight larger green spheres are spaced inside the cube and all of the spheres are connect to one another by lines. The name under this image reads “C a F, subscript 2, face-centered unit cell.”

## Calculation of Ionic Radii

If we know the edge length of a unit cell of an ionic compound and the position of the ions in the cell, we can calculate ionic radii for the ions in the compound if we make assumptions about individual ionic shapes and contacts.

##### Example \(\PageIndex{5}\): Calculation of Ionic Radii

The edge length of the unit cell of LiCl (NaCl-like structure, FCC) is 0.514 nm or 5.14 Å. Assuming that the lithium ion is small enough so that the chloride ions are in contact, calculate the ionic radius for the chloride ion. Note: The length unit angstrom, Å, is often used to represent atomic-scale dimensions and is equivalent to 10−10 m.

###### Solution

On the face of a LiCl unit cell, chloride ions contact each other across the diagonal of the face:

Drawing a right triangle on the face of the unit cell, we see that the length of the diagonal is equal to four chloride radii (one radius from each corner chloride and one diameter—which equals two radii—from the chloride ion in the center of the face), so \(d = 4r\). From the Pythagorean theorem, we have:

\[a^2+a^2=d^2 \nonumber \]

which yields:

\[\mathrm{(0.514\:nm)^2+(0.514\:nm)^2}=(4r)^2=16r^2 \nonumber \]

Solving this gives:

\[r=\mathrm{\sqrt{\dfrac{(0.514\:nm)^2+(0.514\:nm)^2}{16}}=0.182\: nm\:(1.82\: Å)\:for\: a\: Cl^−\: radius.} \nonumber \]

##### Exercise \(\PageIndex{6}\)

The edge length of the unit cell of KCl (NaCl-like structure, FCC) is 6.28 Å. Assuming anion-cation contact along the cell edge, calculate the radius of the potassium ion. The radius of the chloride ion is 1.82 Å.

    Answer
    
    
The radius of the potassium ion is 1.33 Å.
    

It is important to realize that values for ionic radii calculated from the edge lengths of unit cells depend on numerous assumptions, such as a perfect spherical shape for ions, which are approximations at best. Hence, such calculated values are themselves approximate and comparisons cannot be pushed too far. Nevertheless, this method has proved useful for calculating ionic radii from experimental measurements such as X-ray crystallographic determinations.

## X-Ray Crystallography

The size of the unit cell and the arrangement of atoms in a crystal may be determined from measurements of the diffraction of X-rays by the crystal, termed X-ray crystallography. Diffraction is the change in the direction of travel experienced by an electromagnetic wave when it encounters a physical barrier whose dimensions are comparable to those of the wavelength of the light. X-rays are electromagnetic radiation with wavelengths about as long as the distance between neighboring atoms in crystals (on the order of a few Å).

When a beam of monochromatic X-rays strikes a crystal, its rays are scattered in all directions by the atoms within the crystal. When scattered waves traveling in the same direction encounter one another, they undergo interference, a process by which the waves combine to yield either an increase or a decrease in amplitude (intensity) depending upon the extent to which the combining waves’ maxima are separated (Figure \(\PageIndex{18}\)).

Figure \(\PageIndex{18}\): Light waves occupying the same space experience interference, combining to yield waves of greater (a) or lesser (b) intensity, depending upon the separation of their maxima and minima.

A pair of images is shown that has four sections. In the first section, two sinusoidal waves are shown, one drawn above the other, and a section from the top of one curve to the top of the next curve is labeled “lambda.” The curves align with one another. The phrase below this reads “Constructive interference.” A right facing arrow leads from the first section to the second, which shows one larger sinusoidal curve that has higher and lower peaks and troughs. A section from the top of one curve to the top of the next curve is labeled “lambda” and the phrase below this reads “Maxima and minima reinforce.” In the second section, two sinusoidal waves are shown, one drawn above the other, and a section from the top of one curve to the top of the next curve is labeled “lambda.” The curves do not align with one another. The phrase below this reads “Destructive interference.” A right facing arrow leads from the first section to the second, which shows one flat line. The phrase below this reads “Maxima and minima cancel.”

When X-rays of a certain wavelength, λ, are scattered by atoms in adjacent crystal planes separated by a distance, d, they may undergo constructive interference when the difference between the distances traveled by the two waves prior to their combination is an integer factor, n, of the wavelength. This condition is satisfied when the angle of the diffracted beam, θ, is related to the wavelength and interatomic distance by the equation:

\[nλ=2d\sin \theta \label{Eq1} \]

This relation is known as the Bragg equation in honor of W. H. Bragg, the English physicist who first explained this phenomenon. Figure \(\PageIndex{18}\) illustrates two examples of diffracted waves from the same two crystal planes. The figure on the left depicts waves diffracted at the Bragg angle, resulting in constructive interference, while that on the right shows diffraction and a different angle that does not satisfy the Bragg condition, resulting in destructive interference.

Figure \(\PageIndex{19}\): The diffraction of X-rays scattered by the atoms within a crystal permits the determination of the distance between the atoms. The top image depicts constructive interference between two scattered waves and a resultant diffracted wave of high intensity. The bottom image depicts destructive interference and a low intensity diffracted wave.

Two similar figures are shown. The first figure, labeled “Constructive Interference,” shows two horizontal rows of seven black dots with a line passing through them. The fourth dots of each row have a vertical line connecting them. The distance between these rows is labeled “d.” A beam labeled “Incident beam” descends at an angle labeled “theta” until it hits the line connecting the fourth dots, after which a diffracted beam ascends at the same angle “theta.” A dotted line is drawn across the diffracted beam. The second figure, labeled “Destructive interference,” is very similar, except that the angles “theta” are far more acute, making the slopes of the beams more shallow.

An X-ray diffractometer, such as the one illustrated in Figure \(\PageIndex{20}\), may be used to measure the angles at which X-rays are diffracted when interacting with a crystal as described earlier. From such measurements, the Bragg equation may be used to compute distances between atoms as demonstrated in the following example exercise.

Figure \(\PageIndex{20}\): (a) In a diffractometer, a beam of X-rays strikes a crystalline material, producing (b) an X-ray diffraction pattern that can be analyzed to determine the crystal structure.

A diagram, labeled “a” shows a cube on the left with a channel bored into its right side labeled “X dash ray source.” A beam is leaving from this channel and traveling in a horizontal line toward an oval-shaped, short tube, labeled “Collimator to focus beam” and “X dash ray diffraction,” where it passes through a cube labeled “Crystalline material” and scatters onto a vertical sheet labeled “Imaging surface.” A second diagram, labeled “b,” shows a square sheet with a large dot in the center labeled “X dash ray beam,” that is surrounded by smaller dots arranged in rings and labeled “Diffracted X dash rays.”

##### Example \(\PageIndex{6}\): Using the Bragg Equation

In a diffractometer, X-rays with a wavelength of 0.1315 nm were used to produce a diffraction pattern for copper. The first order diffraction (n = 1) occurred at an angle θ = 25.25°. Determine the spacing between the diffracting planes in copper.

###### Solution

The distance between the planes is found by solving the Bragg equation (Equation \(\ref{Eq1}\)) for d.

This gives

\[d=\dfrac{nλ}{2\sinθ}=\mathrm{\dfrac{1(0.1315\:nm)}{2\sin(25.25°)}=0.154\: nm}\nonumber \]

##### Exercise \(\PageIndex{6}\)

A crystal with spacing between planes equal to 0.394 nm diffracts X-rays with a wavelength of 0.147 nm. What is the angle for the first order diffraction?

    Answer
    
    
21.9°
    

##### X-ray Crystallographer Rosalind Franklin

The discovery of the structure of DNA in 1953 by Francis Crick and James Watson is one of the great achievements in the history of science. They were awarded the 1962 Nobel Prize in Physiology or Medicine, along with Maurice Wilkins, who provided experimental proof of DNA’s structure. British chemist Rosalind Franklin made invaluable contributions to this monumental achievement through her work in measuring X-ray diffraction images of DNA. Early in her career, Franklin’s research on the structure of coals proved helpful to the British war effort. After shifting her focus to biological systems in the early 1950s, Franklin and doctoral student Raymond Gosling discovered that DNA consists of two forms: a long, thin fiber formed when wet (type “B”) and a short, wide fiber formed when dried (type “A”). Her X-ray diffraction images of DNA provided the crucial information that allowed Watson and Crick to confirm that DNA forms a double helix, and to determine details of its size and structure. Franklin also conducted pioneering research on viruses and the RNA that contains their genetic information, uncovering new information that radically changed the body of knowledge in the field. After developing ovarian cancer, Franklin continued to work until her death in 1958 at age 37. Among many posthumous recognitions of her work, the Chicago Medical School of Finch University of Health Sciences changed its name to the Rosalind Franklin University of Medicine and Science in 2004, and adopted an image of her famous X-ray diffraction image of DNA as its official university logo.

Figure \(\PageIndex{7}\).This illustration shows an X-ray diffraction image similar to the one Franklin found in her research. (credit: National Institutes of Health)

## Key Concepts and Summary

The structures of crystalline metals and simple ionic compounds can be described in terms of packing of spheres. Metal atoms can pack in hexagonal closest-packed structures, cubic closest-packed structures, body-centered structures, and simple cubic structures. The anions in simple ionic structures commonly adopt one of these structures, and the cations occupy the spaces remaining between the anions. Small cations usually occupy tetrahedral holes in a closest-packed array of anions. Larger cations usually occupy octahedral holes. Still larger cations can occupy cubic holes in a simple cubic array of anions. The structure of a solid can be described by indicating the size and shape of a unit cell and the contents of the cell. The type of structure and dimensions of the unit cell can be determined by X-ray diffraction measurements.

## Glossary

    body-centered cubic (BCC) solid
    crystalline structure that has a cubic unit cell with lattice points at the corners and in the center of the cell

    body-centered cubic unit cell
    simplest repeating unit of a body-centered cubic crystal; it is a cube containing lattice points at each corner and in the center of the cube

    Bragg equation
    equation that relates the angles at which X-rays are diffracted by the atoms within a crystal

    coordination number
    number of atoms closest to any given atom in a crystal or to the central metal atom in a complex

    cubic closest packing (CCP)
    crystalline structure in which planes of closely packed atoms or ions are stacked as a series of three alternating layers of different relative orientations (ABC)

    diffraction
    redirection of electromagnetic radiation that occurs when it encounters a physical barrier of appropriate dimensions

    face-centered cubic (FCC) solid
    crystalline structure consisting of a cubic unit cell with lattice points on the corners and in the center of each face

    face-centered cubic unit cell
    simplest repeating unit of a face-centered cubic crystal; it is a cube containing lattice points at each corner and in the center of each face

    hexagonal closest packing (HCP)
    crystalline structure in which close packed layers of atoms or ions are stacked as a series of two alternating layers of different relative orientations (AB)

    hole
    (also, interstice) space between atoms within a crystal

    isomorphous
    possessing the same crystalline structure

    octahedral hole
    open space in a crystal at the center of six particles located at the corners of an octahedron

    simple cubic unit cell
    (also, primitive cubic unit cell) unit cell in the simple cubic structure

    simple cubic structure
    crystalline structure with a cubic unit cell with lattice points only at the corners

    space lattice
    all points within a crystal that have identical environments

    tetrahedral hole
    tetrahedral space formed by four atoms or ions in a crystal

    unit cell
    smallest portion of a space lattice that is repeated in three dimensions to form the entire lattice

    X-ray crystallography
    experimental technique for determining distances between atoms in a crystal by measuring the angles at which X-rays are diffracted when passing through the crystal

Paul Flowers (University of North Carolina - Pembroke), Klaus Theopold (University of Delaware) and Richard Langley (Stephen F. Austin State University) with contributing authors. Textbook content produced by OpenStax College is licensed under a Creative Commons Attribution License 4.0 license. Download for free at http://cnx.org/contents/85abf193-2bd...a7ac8df6@9.110).


## 7.3.1: Superconductors
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.03%3A_Superconductivity/7.3.01%3A_Superconductors

Superconductivity refers to the flow of electrical current in a material with zero resistance. Such materials are very important for use in electromagnets, e.g., in magnetic resonance imaging (MRI) and nuclear magnetic resonance (NMR) machines, because once the current starts flowing in the coils of these magnets it doesn't stop. Magnetic levitation using superconductors - which, below a critical field strength, are perfect diamagnets that are not penetrated by magnetic flux lines - is also potentially relevant to future technologies such as magnetically levitated trains.

The phenomenon of superconductivity, first discovered in Hg metal in 1911 by Onnes, continues to be only partially understood. It is of great interest to physicists as a macroscopic quantum phenomenon, and to chemists and materials scientists who try to make better superconductors (especially those that superconduct at higher temperatures) and devices derived from them, such as superconducting quantum interference devices (SQUIDs), which are extremely sensitive magnetometers.

    
        

             | 
            

            
A magnet levitating above a high-temperature superconductor, cooled with liquid nitrogen. Persistent electric current flows on the surface of the superconductor, excluding the magnetic field of the magnet. This current effectively forms an electromagnet that repels the magnet.
            
        
    

## Spin pairing and zero resistance

The transition from the metallic to the superconducting state is related to the quantum phenomena of Bose-Einstein condensation and superfluidity. Individual electrons have spin = 1/2, and as such are fermions (particles with half-integer spin). Because of the Pauli exclusion principle, no more than two fermions can occupy the same quantum state (such as an orbital in a molecule or a solid). The familiar consequence of this rule is the aufbau filling of orbitals with spin-paired electrons in each energy level. In contrast, particles with integer spins - which are called bosons - do not have this restriction, and any number of bosons can occupy the same quantized energy level.

Superconductivity occurs when electrons spin pair into so-called Cooper pairs, which can travel through the lattice together. The electrons in a Cooper pair, although spin-paired, have a long-distance relationship: the spatial extent of a Cooper pair is a few nanometers in cuprate superconductors, and up to one micron in low Tc superconductors such as aluminum. Because its overall spin angular momentum is zero, a Cooper pair is a boson. When the temperature is low enough, the Cooper pairs "condense" into the lowest energy level. The second lowest energy level - which is typically a few meV above the ground state - is not accessible to them as long as the energy gap is larger than the thermal energy, kT. The scattering of electrons by the lattice then becomes forbidden by energy conservation because scattering dissipates energy, and the Cooper pairs cannot change their energy state. Thus the resistance (which arises from scattering, as we learned in Ch. 6) drops abruptly to zero below Tc. However, the Cooper pairs can be broken apart when they move fast, and thus superconductors turn back into normal metals (even below Tc) above some critical current density jc. This phenomenon is also related to the critical magnetic field, Hc, that quenches superconductivity.

## A trampoline for electrons

What causes electrons, which repel each other because of their negative charge, to pair up and travel together in superconductors? The mechanism - which must involve some kind of attractive interaction between electrons - is well understood for "conventional" superconductors which have relatively low transition temperatures, but is not yet known with certainty for high temperature oxide superconductors. In conventional, or BCS superconductors, the spin pairing is mediated by the lattice as shown in the figure at the left. A strong electron-lattice interaction causes a distortion in the lattice as an electron moves through. This elastic deformation is felt as an attractive force by a second electron moving in the opposite direction. This can be thought of as analogous to the interaction of two people jumping on a trampoline. The weight of the first person on the trampoline creates a "well" that attracts the second one, and they tend to move together (even if they don't like each other). Strange as this interaction seems, it is supported experimentally by isotope effects on Tc and by quantitative predictions of Tc values in conventional superconductors.

Bad metals make good superconductors. All superconductors are "normal" metals - with finite electrical resistance - above their critical transition temperature, Tc. If you ask where in the periodic table one might look for superconductors, the answer is surprising. The most conductive metals (Ag, Au, Cu, Cs, etc.) make the worst superconductors, i.e., they have the lowest superconducting transition temperatures, in many cases below 0.01 K. Conversely "bad" metals, such as niobium alloys, certain copper oxides, KxBa1-xBiO3, MgB2, FeSe, and alkali salts of C60n- anions, can have relatively high transition temperatures.

    
        

             | 
            

            
Timeline of superconducting materials, showing Tc vs. year of discovery.
            
        
    

We observe that most good superconductors appear in composition space very near a metal-insulator transition. In terms of our microscopic picture, orbital overlap in superconductors is poor, just barely enough to make them act as metals (Δ ≈ U) above Tc. In the normal state, superconductors with high Tc - which can be as high as 150 K - are typically "bad" metals. An important characteristic of such metals is that the mean free path of electrons (in the normal state, above Tc) is on the order of the lattice spacing, i.e., only a few Å. In contrast, we learned in Ch. 6 that good metals such as Au, Ag, and Cu have electron mean free paths that are two orders of magnitude longer (ca. 40 nm). In a bad metal, the electron "feels" the lattice rather strongly, whereas in a good metal, the electrons are insensitive to small changes in the distance between metals atoms.

What does the band picture look like for a bad metal? The key point is that because orbital overlap is poor, the metal has a high density of states at the Fermi level. This is a universal property of high temperature superconductors and provides a clue of where to look for new and improved superconducting materials. Recall that transition elements in the middle of the 3d series (Cr, Fe, Co, Ni) were magnetic because of poor orbital overlap and weak d-d bonding. The elements below these - especially Nb, Ta, and W - have just barely enough d-d orbital overlap to be on the metallic side of the metal-insulator transition and to be "bad" metals. Carbides and nitrides of these elements are typically superconducting, with the carbon and nitrogen atoms serving to adjust the valence electron density, as illustrated in the table below.

    
        

             | 
            

            
Generic E vs. DOS for a bad metal.
            
        
    

    
        

             | Compound
             | NbC
             | Mo2N
             | TaC
             | VN
             | NbN
             | TaN
             | Nb3Ge
        
        

             | Tc (K)
             | 11.1
             | 5.0
             | 9.7
             | 7.5
             | 15.2
             | 17.8
             | 22.3
        
    

## High Tc superconductors

In addition to having weak orbital overlap in the metallic state - which results in a high DOS at EF - high temperature superconductors also typically contain elements in mixed oxidation states (for example, Cu2+/3+ or Bi3+/5+) that are close in energy to the O2-/O- couple in the lattice. At ambient pressure, cuprate superconductors have the highest known Tc values, ranging between about 35 and 150 K. The crystal structures of these materials are almost all variants of the perovskite lattice, as shown at the right for the 1-2-3 superconductor YBa2Cu3O7-δ. An ideal perovskite lattice would have formula ABO3 = A3B3O9. In YBa2Cu3O7-δ, Y and Ba occupy the A cation sites, Cu occupies the B sites, and two of the nine O atoms are missing.

The YBa2Cu3O7-δ lattice consists of mixed-valent copper(II/III) oxide sheets capped by oxygen atoms to form CuO5 square pyramids. These sheets encapsulate the Y3+ cations. Copper(II) oxide ribbons that share the apical oxygen atoms of the square pyramids run in one direction through the structure. In YBa2Cu3O7-δ and related materials, one component of the structure (here the Cu-O ribbons) acts as a charge reservoir to control the doping of the planar CuO2 sheets, which are the elements of the structure that carry the supercurrent. Cuprate superconductors with Bi, Tl, or Hg-containing charge reservoir layers and multiple, eclipsed CuO2 sheets in the unit cell tend to have the highest Tc values.

    
        

             | 
            

            
Crystal structure of YBa2Cu3O7-δ (YBCO), the first superconductor with Tc above the boiling point of liquid nitrogen.
            
        
    

The connection between the metal-insulator transtion and superconductivity is nicely illustrated in the phase diagram of La2-xSrxCuO4, the first cuprate superconductor, which was discovered in 1986 by Georg Bednorz and K. Alex Müller. This compound has a rather simple structure in which rocksalt La(Sr)O layers are intergrown with perovskite La(Sr)CuO3 layers. Undoped La2CuO4 contains only Cu2+ ions and is an antiferromagnetic insulator. As a small amount of Sr2+ is substituted for La3+, some of the Cu2+ is oxidized to Cu3+, and the lattice is doped with holes. As the doping level increases, the antiferromagnetic phase undergoes a first-order phase transition to a "bad" metal, and at slightly higher doping density the superconducting phase appears. The proximity of the superconducting phase to the metal-insulator transition is a hallmark of cuprate superconductors. A maximum Tc of 35K is observed at x = 0.15. Doping at higher levels moves the Fermi level beyond the point of highest DOS in the d-band of Cu and the superconducting phase then gradually disappears. It is interesting to compare this phase diagram with that of V2O3 (above), which also undergoes an antiferromagnetic insulator to "bad" metal transition as it is doped.

    
        

             | 
            

            
Crystal structure and phase diagram of the cuprate superconductor La2-xSrxCuO4. (LSCO)


## 7.7.1: Lattice Energy
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.07%3A_Thermodynamics_of_Ionic_Crystal_Formation/7.7.01%3A_Lattice_Energy

##### Discussion Questions

    
- How is lattice energy estimated using Born-Haber cycle?
    
- How is lattice energy related to crystal structure?

The Lattice energy, \(U\), is the amount of energy required to separate a mole of the solid (s) into a gas (g) of its ions.

\[\ce{M_{a} L_{b} (s) \rightarrow a M^{b+} (g) + b X^{a-} (g) } \label{eq1}  \]

This quantity cannot be experimentally determined directly, but it can be estimated using a Hess Law approach in the form of Born-Haber cycle. It can also be calculated from the electrostatic consideration of its crystal structure. As defined in Equation \ref{eq1}, the lattice energy is positive, because energy is always required to separate the ions. For the reverse process of Equation \ref{eq1}:

\[\ce{ a M^{b+} (g) + b X^{a-} (g) \rightarrow M_{a}L_{b}(s) } \nonumber \]

the energy released is called energy of crystallization (\(E_{cryst}\)). Therefore,

\[U_{lattice} = - E_{cryst} \nonumber \]

Values of lattice energies for various solids have been given in literature, especially for some common solids. Some are given here.

    Table \(\PageIndex{1}\): Comparison of Lattice Energies (U in kJ/mol) of Some Salts
     | 
        

             | Solid
             | U
             | Solid
             | U
             | Solid
             | U
             | Solid
             | U
        
    
    
        

             | LiF
             | 1036
             | LiCl
             | 853
             | LiBr
             | 807
             | LiI
             | 757
        
        

             | NaF
             | 923
             | NaCl
             | 786
             | NaBr
             | 747
             | NaI
             | 704
        
        

             | KF
             | 821
             | KCl
             | 715
             | KBr
             | 682
             | KI
             | 649
        
        

             | MgF2
             | 2957
             | MgCl2
             | 2526
             | MgBr2
             | 2440
             | MgI2
             | 2327
        
    

The following trends are obvious at a glance of the data in Table \(\PageIndex{1}\):

    
- As the ionic radii of either the cation or anion increase, the lattice energies decrease.
    
- The solids consists of divalent ions have much larger lattice energies than solids with monovalent ions.

## How is lattice energy estimated using Born-Haber cycle?

Estimating lattice energy using the Born-Haber cycle has been discussed in Ionic Solids. For a quick review, the following is an example that illustrate the estimate of the energy of crystallization of NaCl.

Hsub of Na = 108 kJ/mol (Heat of sublimation)

D of Cl2 = 244 (Bond dissociation energy)

IP of Na(g) = 496 (Ionization potential or energy)

EA of Cl(g) = -349 (Electron affinity of Cl)

Hf of NaCl = -411 (Enthalpy of formation)

The Born-Haber cycle to evaluate Elattice is shown below:

     -----------Na+ + Cl(g)--------
         ­                       |
         |                       |-349
         |496+244/2              ¯
         |                 Na+(g) + Cl-(g)
         |                       |
   Na(g) + 0.5Cl2(g)             |
         ­                       |
         |108                    |
         |                       |Ecryst= -788 
   Na(s) + 0.5Cl2(l)             |
         |                       |
         |-411                   |
         ¯                       ¯
     -------------- NaCl(s) --------------

Ecryst = -411-(108+496+244/2)-(-349) kJ/mol

= -788 kJ/mol.

Discussion

The value calculated for U depends on the data used. Data from various sources differ slightly, and so is the result. The lattice energies for NaCl most often quoted in other texts is about 765 kJ/mol.

Compare with the method shown below

    
        

             | Na(s) + 0.5 Cl2(l) ® NaCl(s)
             | - 411
             | Hf
        
        

             | Na(g) ® Na(s)
             | - 108
             | -Hsub
        
        

             | Na+(g) + e ® Na(g)
             | - 496
             | -IP
        
        

             | Cl(g) ® 0.5 Cl2(g)
             | - 0.5 * 244
             | -0.5*D
        
        

             | Cl-(g) ® Cl(g) + 2 e
             | 349
             | -EA
        
        

             | Add all the above equations leading to
        
        

             | Na+(g) + Cl-(g) ® NaCl(s)
             | -788 kJ/mol = Ecryst
        
    

## Lattice Energy is Related to Crystal Structure

There are many other factors to be considered such as covalent character and electron-electron interactions in ionic solids. But for simplicity, let us consider the ionic solids as a collection of positive and negative ions. In this simple view, appropriate number of cations and anions come together to form a solid. The positive ions experience both attraction and repulson from ions of opposite charge and ions of the same charge.

As an example, let us consider the the NaCl crystal. In the following discussion, assume r be the distance between Na+ and Cl- ions. The nearest neighbors of Na+ are 6 Cl- ions at a distance 1r, 12 Na+ ions at a distance 2r, 8 Cl- at 3r, 6 Na+ at 4r, 24 Na+ at 5r, and so on. Thus, the energy due to one ion is

\[ E = \dfrac{Z^2e^2}{4\pi\epsilon_or} M \label{6.13.1}  \]

The Madelung constant, \(M\), is a poorly converging series of interaction energies:

\[ M= \dfrac{6}{1} - \dfrac{12}{2} + \dfrac{8}{3} - \dfrac{6}{4} + \dfrac{24}{5} ... \label{6.13.2}  \]

with

    
- \(Z\) is the number of charges of the ions, (e.g., 1 for NaCl),
    
- \(e\) is the charge of an electron (\(1.6022 \times 10^{-19}\; C\)),
    
- \(4\pi \epsilon_o\) is 1.11265x10 -10  C 2 /(J m).

The above discussion is valid only for the sodium chloride (also called rock salt) structure type. This is a geometrical factor, depending on the arrangement of ions in the solid. The Madelung constant depends on the structure type, and its values for several structural types are given in Table 6.13.1.

A is the number of anions coordinated to cation and C is the numbers of cations coordinated to anion.

    Table \(\PageIndex{2}\): Madelung Constants
     | 
        

             | 
            Compound
            
             | 
            Crystal Lattice
            
             | 
            M
            
             | A : C
             | Type
        
    
    
        

             | NaCl
             | NaCl
             | 1.74756
             | 6 : 6
             | Rock salt
        
        

             | CsCl
             | CsCl
             | 1.76267
             | 6 : 6
             | CsCl type
        
        

             | CaF2
             | Cubic
             | 2.51939
             | 8 : 4
             | Fluorite
        
        

             | CdCl2
             | Hexagonal
             | 2.244
             |  
             |  
        
        

             | MgF2
             | Tetragonal
             | 2.381
             |  
             |  
        
        

             | ZnS (wurtzite)
             | Hexagonal
             | 1.64132
             |  
             |  
        
        

             | TiO2 (rutile)
             | Tetragonal
             | 2.408
             | 6 : 3
             | Rutile
        
        

             | bSiO2
             | Hexagonal
             | 2.2197
             |  
             |  
        
        

             | Al2O3
             | Rhombohedral
             | 4.1719
             | 6 : 4
             | Corundum
        
        

             | 
            
A is the number of anions coordinated to cation and C is the numbers of cations coordinated to anion.
            
        
    

Madelung constants for a few more types of crystal structures are available from the Handbook Menu. There are other factors to consider for the evaluation of energy of crystallization, and the treatment by M. Born led to the formula for the evaluation of crystallization energy \(E_{cryst}\), for a mole of crystalline solid.

\[ E_{cryst} = \dfrac{N Z^2e^2}{4\pi \epsilon_o r} \left( 1 - \dfrac{1}{n} \right)\label{6.13.3a}   \]

where N is the Avogadro's number (6.022x10-23), and n is a number related to the electronic configurations of the ions involved. The n values and the electronic configurations (e.c.) of the corresponding inert gases are given below:

    
        

             | n =
             | 5
             | 7
             | 9
             | 10
             | 12
        
        

             | e.c.
             | He
             | Ne
             | Ar
             | Kr
             | Xe
        
    

The following values of n have been suggested for some common solids:

    
        

             | n =
             | 5.9
             | 8.0
             | 8.7
             | 9.1
             | 9.5
        
        

             | e.c.
             | LiF
             | LiCl
             | LiBr
             | NaCl
             | NaBr
        
    

##### Example \(\PageIndex{1}\)

Estimate the energy of crystallization for \(\ce{NaCl}\).

###### Solution

Using the values giving in the discussion above, the estimation is given by Equation \ref{6.13.3a}:

\[ \begin{align*} E_cryst &= \dfrac{(6.022 \times 10^{23} /mol (1.6022 \times 10 ^{-19})^2 (1.747558)}{ 4\pi \, (8.854 \times 10^{-12} C^2/m ) (282 \times 10^{-12}\; m} \left( 1 - \dfrac{1}{9.1} \right) \\[4pt] &= - 766 kJ/mol \end{align*} \]

Discussion

Much more should be considered in order to evaluate the lattice energy accurately, but the above calculation leads you to a good start. When methods to evaluate the energy of crystallization or lattice energy lead to reliable values, these values can be used in the Born-Haber cycle to evaluate other chemical properties, for example the electron affinity, which is really difficult to determine directly by experiment.

##### Exercise \(\PageIndex{1}\)

Which one of the following has the largest lattice energy? LiF, NaF, CaF2, AlF3

    Answer
    
    
Skill: Explain the trend of lattice energy.
    

##### Exercise \(\PageIndex{2}\)

Which one of the following has the largest lattice energy? LiCl, NaCl, CaCl2, Al2O3

    Answer
    
    
Corrundum Al2O3 has some covalent character in the solid as well as the higher charge of the ions.
    

##### Exercise \(\PageIndex{3}\)

Lime, CaO, is know to have the same structure as NaCl and the edge length of the unit cell for CaO is 481 pm. Thus, Ca-O distance is 241 pm. Evaluate the energy of crystallization, Ecryst for CaO.

    Answer
    
    
Energy of crystallization is -3527 kJ/mol

    
Skill: Evaluate the lattice energy and know what values are needed.
    

##### Exercise \(\PageIndex{4}\)

Assume the interionic distance for NaCl2 to be the same as those of NaCl (r = 282 pm), and assume the structure to be of the fluorite type (M = 2.512). Evaluate the energy of crystallization, Ecryst .

    Answer
    
    
-515 kJ/mol

    
Discussion: This number has not been checked. If you get a different value, please let me know.
    

## Contributors and Attributions

    
- Chung (Peter) Chieh  (Professor Emeritus, Chemistry @ University of Waterloo)


## 7.7.2: Lattice Energy - The Born-Haber cycle
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.07%3A_Thermodynamics_of_Ionic_Crystal_Formation/7.7.02%3A_Lattice_Energy_-_The_Born-Haber_cycle

Ionic solids tend to be very stable compounds. The enthalpies of formation of the ionic molecules cannot alone account for this stability. These compounds have an additional stability due to the lattice energy of the solid structure. However, lattice energy cannot be directly measured. The Born-Haber cycle allows us to understand and determine the lattice energies of ionic solids.

## Introduction

This module will introduce the idea of lattice energy, as well as one process that allows us to calculate it: the Born-Haber Cycle. In order to use the Born-Haber Cycle, there are several concepts that we must understand first.

## Lattice Energy

Lattice Energy is a type of potential energy that may be defined in two ways. In one definition, the lattice energy is the energy required to break apart an ionic solid and convert its component atoms into gaseous ions. This definition causes the value for the lattice energy to always be positive, since this will always be an endothermic reaction. The other definition says that lattice energy is the reverse process, meaning it is the energy released when gaseous ions bind to form an ionic solid. As implied in the definition, this process will always be exothermic, and thus the value for lattice energy will be negative. Its values are usually expressed with the units kJ/mol.

Lattice Energy is used to explain the stability of ionic solids. Some might expect such an ordered structure to be less stable because the entropy of the system would be low. However, the crystalline structure allows each ion to interact with multiple oppositely charge ions, which causes a highly favorable change in the enthalpy of the system. A lot of energy is released as the oppositely charged ions interact. It is this that causes ionic solids to have such high melting and boiling points. Some require such high temperatures that they decompose before they can reach a melting and/or boiling point.

## Born-Haber Cycle

There are several important concept to understand before the Born-Haber Cycle can be applied to determine the lattice energy of an ionic solid; ionization energy, electron affinity, dissociation energy, sublimation energy, heat of formation, and Hess's Law.

    
- Ionization Energy   is the energy required to remove an electron from a neutral atom or an ion. This process always requires an input of energy, and thus will always have a positive value. In general, ionization energy increases across the periodic table from left to right, and decreases from top to bottom. There are some excepts, usually due to the stability of half-filled and completely filled orbitals.
    
- Electron Affinity   is the energy released when an electron is added to a neutral atom or an ion. Usually, energy released would have a negative value, but due to the definition of electron affinity, it is written as a positive value in most tables. Therefore, when used in calculating the lattice energy, we must remember to subtract the electron affinity, not add it. In general, electron affinity increases from left to right across the periodic table and decreases from top to bottom.
    
- Dissociation energy  is the energy required to break apart a compound. The dissociation of a compound is always an endothermic process, meaning it will always require an input of energy. Therefore, the change in energy is always positive. The magnitude of the dissociation energy depends on the electronegativity of the atoms involved.
    
- Sublimation energy  is the energy required to cause a change of phase from solid to gas, bypassing the liquid phase. This is an input of energy, and thus has a positive value. It may also be referred to as the energy of atomization.
    
- The heat of formation  is the change in energy when forming a compound from its elements. This may be positive or negative, depending on the atoms involved and how they interact.
    
- Hess's Law   states that the overall change in energy of a process can be determined by breaking the process down into steps, then adding the changes in energy of each step. The Born-Haber Cycle is essentially Hess's Law applied to an ionic solid.

## Using the Born-Haber Cycle

The values used in the Born-Haber Cycle are all predetermined changes in enthalpy for the processes described in the section above. Hess' Law allows us to add or subtract these values, which allows us to determine the lattice energy.

### Step 1

Determine the energy of the metal and nonmetal in their elemental forms. (Elements in their natural state have an energy level of zero.) Subtract from this the heat of formation of the ionic solid that would be formed from combining these elements in the appropriate ration. This is the energy of the ionic solid, and will be used at the end of the process to determine the lattice energy.

### Step 2

The Born-Haber Cycle requires that the elements involved in the reaction are in their gaseous forms. Add the changes in enthalpy to turn one of the elements into its gaseous state, and then do the same for the other element.

### Step 3

Metals exist in nature as single atoms and thus no dissociation energy needs to be added for this element. However, many nonmetals will exist as polyatomic species. For example, Cl exists as Cl2 in its elemental state. The energy required to change Cl2 into 2Cl atoms must be added to the value obtained in Step 2.

### Step 4

Both the metal and nonmetal now need to be changed into their ionic forms, as they would exist in the ionic solid. To do this, the ionization energy of the metal will be added to the value from Step 3. Next, the electron affinity of the nonmetal will be subtracted from the previous value. It is subtracted because it is a release of energy associated with the addition of an electron.

*This is a common error due to confusion caused by the definition of electron affinity, so be careful when doing this calculation.

### Step 5

Now the metal and nonmetal will be combined to form the ionic solid. This will cause a release of energy, which is called the lattice energy. The value for the lattice energy is the difference between the value from Step 1 and the value from Step 4.

--------------------------------------------------------------------------------------------------------------------------------------------

The diagram below is another representation of the Born-Haber Cycle.

## Equation

The Born-Haber Cycle can be reduced to a single equation:

Heat of formation= Heat of atomization+ Dissociation energy+ (sum of Ionization energies)+ (sum of Electron affinities)+ Lattice energy

*Note: In this general equation, the electron affinity is added. However, when plugging in a value, determine whether energy is released (exothermic reaction) or absorbed (endothermic reaction) for each electron affinity. If energy is released, put a negative sign in front of the value; if energy is absorbed, the value should be positive.

Rearrangement to solve for lattice energy gives the equation:

Lattice energy= Heat of formation- Heat of atomization- Dissociation energy- (sum of Ionization energies)- (sum of Electron Affinities)

## References

    
- Cheetham, A.K. and P. Day. Solid State Chemistry. Oxford: Clarendon Press, 1992.
    
- Jenkins, H. Donald B. "Thermodynamics of the Relationship between Lattice Energy and Lattice Enthalpy." Journal of Chemical Education. Vol. 82, P. 950-952. Coventry, West Midlands, UK: University of Warwick, 2005.
    
- Ladd, Mark. Crystal Structures: Lattices and Solids in Stereoview. Chichester: Horwood, 1999.
    
- Ladd, Mark. Chemical Bonding in Solids and Fluids. Chichester: Horwood, 1994.
    
- Suzuki, Takashi. Free energy and Self-interacting Particles. Boston: Birkhauser, 2005.

## Problems

    
- Define lattice energy, ionization energy, and electron affinity.
    
- What is Hess' Law?
    
- Find the lattice energy of KF(s). 
    Note: Values can be found in standard tables.
    
- Find the lattice energy of MgCl 2 (s).
    
- Which one of the following has the greatest lattice energy?
     
         A) MgO
        
- B) NaC
        
- C) LiCl
        
- D) MgCl 2
    
    
    
- Which one of the following has the greatest Lattice Energy?
     
         NaCl
        
- CaCl 2
        
- AlCl 3
        
- KCl
    
    

## Solutions

    
- Lattice energy : The difference in energy between the expected experimental value for the energy of the ionic solid and the actual value observed. More specifically, this is the energy gap between the energy of the separate gaseous ions and the energy of the ionic solid. 
     Ionization energy : The energy change associated with the removal of an electron from a neutral atom or ion. 
     Electron affinity : The release of energy associated with the addition of an electron to a neutral atom or ion.
    
- Hess' Law states that the overall energy of a reaction may be determined by breaking down the process into several steps, then adding together the changes in energy of each step.
    
- Lattice Energy= [-436.68-89-(0.5*158)-418.8-(-328)] kJ/mol=  -695.48 kJ/mol
    
- Lattice Energy= [-641.8-146-243-(737.7+1450.6)-(2*-349)] kJ/mol=  -2521.1 kJ/mol
    
- MgO. It has ions with the largest charge.
    
- AlCl 3 . According to the periodic trends, as the radius of the ion increases, lattice energy decreases.

## References

    
- Ralph, William, F.Geoffrey, and Jeffry.  General Chemistry . Ninth ed. New Jersey:Pearson Education, Inc. 2007. p500;513-515.
    
- Combs, Leon. "Lattice Energy". Dr. Leon L. Combs. 1999. erkki.kennesaw.edu/genchem8/ge00002.htm
    
- Picture of NaCl diagram intro.chem.okstate.edu/1314f0...BornHaber2.GIF
    
- Housecroft, Catherine E. and Alan G. Sharpe.  Inorganic Chemistry . 3rd ed. England: Pearson Education Limited, 2008.174-175.


## 7.7.3: Lattice Enthalpies and Born Haber Cycles
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.07%3A_Thermodynamics_of_Ionic_Crystal_Formation/7.7.03%3A_Lattice_Enthalpies_and_Born_Haber_Cycles

Lattice enthalpy is a measure of the strength of the forces between the ions in an ionic solid. The greater the lattice enthalpy, the stronger the forces. This page introduces lattice enthalpies (lattice energies) and Born-Haber cycles.

## Defining Lattice Enthalpy

There are two different ways of defining lattice enthalpy which directly contradict each other, and you will find both in common use. In fact, there is a simple way of sorting this out, but many sources do not use it. Lattice enthalpy is a measure of the strength of the forces between the ions in an ionic solid. The greater the lattice enthalpy, the stronger the forces. Those forces are only completely broken when the ions are present as gaseous ions, scattered so far apart that there is negligible attraction between them. You can show this on a simple enthalpy diagram.

For sodium chloride, the solid is more stable than the gaseous ions by 787 kJ mol-1, and that is a measure of the strength of the attractions between the ions in the solid. Remember that energy (in this case heat energy) is released when bonds are made, and is required to break bonds.

So lattice enthalpy could be described in either of two ways.

    
- It could be described as the enthalpy change when 1 mole of sodium chloride (or whatever) was formed from its scattered gaseous ions. In other words, you are looking at a downward arrow on the diagram.
    
- Or, it could be described as the enthalpy change when 1 mole of sodium chloride (or whatever) is broken up to form its scattered gaseous ions. In other words, you are looking at an upward arrow on the diagram.

Both refer to the same enthalpy diagram, but one looks at it from the point of view of making the lattice, and the other from the point of view of breaking it up. Unfortunately, both of these are often described as "lattice enthalpy".

##### Definitions

    
- The  lattice dissociation enthalpy  is the enthalpy change needed to convert 1 mole of solid crystal into its scattered gaseous ions. Lattice dissociation enthalpies are  always positive .
    
- The  lattice formation enthalpy  is the enthalpy change when 1 mole of solid crystal is formed from its separated gaseous ions. Lattice formation enthalpies are  always negative .

This is an absurdly confusing situation which is easily resolved by never using the term "lattice enthalpy" without qualifying it.

    
- You should talk about "lattice dissociation enthalpy" if you want to talk about the amount of energy needed to split up a lattice into its scattered gaseous ions. For NaCl, the lattice dissociation enthalpy is +787 kJ mol -1 .
    
- You should talk about "lattice formation enthalpy" if you want to talk about the amount of energy released when a lattice is formed from its scattered gaseous ions. For NaCl, the lattice formation enthalpy is -787 kJ mol -1 .

That immediately removes any possibility of confusion.

## Factors affecting Lattice Enthalpy

The two main factors affecting lattice enthalpy are

    
- The charges on the ions and
    
- The ionic radii (which affects the distance between the ions).

### The charges on the ions

Sodium chloride and magnesium oxide have exactly the same arrangements of ions in the crystal lattice, but the lattice enthalpies are very different.

You can see that the lattice enthalpy of magnesium oxide is much greater than that of sodium chloride. That's because in magnesium oxide, 2+ ions are attracting 2- ions; in sodium chloride, the attraction is only between 1+ and 1- ions.

### The Radius of the Ions

The lattice enthalpy of magnesium oxide is also increased relative to sodium chloride because magnesium ions are smaller than sodium ions, and oxide ions are smaller than chloride ions. That means that the ions are closer together in the lattice, and that increases the strength of the attractions.

This effect of ion size on lattice enthalpy is clearly observed as you go down a Group in the Periodic Table. For example, as you go down Group 7 of the Periodic Table from fluorine to iodine, you would expect the lattice enthalpies of their sodium salts to fall as the negative ions get bigger - and that is the case:

Attractions are governed by the distances between the centers of the oppositely charged ions, and that distance is obviously greater as the negative ion gets bigger. And you can see exactly the same effect if as you go down Group 1. The next bar chart shows the lattice enthalpies of the Group 1 chlorides.

## Calculating Lattice Enthalpy

It is impossible to measure the enthalpy change starting from a solid crystal and converting it into its scattered gaseous ions. It is even more difficult to imagine how you could do the reverse - start with scattered gaseous ions and measure the enthalpy change when these convert to a solid crystal. Instead, lattice enthalpies always have to be calculated, and there are two entirely different ways in which this can be done.

    
- You can can use a  Hess's Law  cycle (in this case called a Born-Haber cycle) involving enthalpy changes which can be measured. Lattice enthalpies calculated in this way are described as experimental values.
    
- Or you can do physics-style calculations working out how much energy would be released, for example, when ions considered as point charges come together to make a lattice. These are described as theoretical values. In fact, in this case, what you are actually calculating are properly described as lattice energies.

## Born-Haber Cycles

### Standard Atomization Enthalpies

Before we start talking about Born-Haber cycles, we need to define the atomization enthalpy, \(\Delta H^o_a\). The standard atomization enthalpy is the enthalpy change when 1 mole of gaseous atoms is formed from the element in its standard state. Enthalpy change of atomization is always positive. You are always going to have to supply energy to break an element into its separate gaseous atoms. All of the following equations represent changes involving atomization enthalpy:

\[ \dfrac{1}{2} Cl_2 (g) \rightarrow Cl(g) \;\;\;\; \Delta H^o_a=+122\, kJ\,mol^{-1} \nonumber \]

\[ \dfrac{1}{2} Br_2 (l) \rightarrow Br(g) \;\;\;\; \Delta H^o_a=+122\, kJ\,mol^{-1} \nonumber \]

\[ Na (s) \rightarrow Na(g) \;\;\;\; \Delta H^o_a=+107\, kJ\,mol^{-1} \nonumber \]

Notice particularly that the "mol-1" is per mole of atoms formed - NOT per mole of element that you start with. You will quite commonly have to write fractions into the left-hand side of the equation. Getting this wrong is a common mistake.

##### Example \(\PageIndex{1}\): Born-Haber Cycle for \(\ce{NaCl}\)

Consider a Born-Haber cycle for sodium chloride, and then talk it through carefully afterwards. You will see that I have arbitrarily decided to draw this for lattice formation enthalpy. If you wanted to draw it for lattice dissociation enthalpy, the red arrow would be reversed - pointing upwards.

Focus to start with on the higher of the two thicker horizontal lines. We are starting here with the elements sodium and chlorine in their standard states. Notice that we only need half a mole of chlorine gas in order to end up with 1 mole of NaCl. The arrow pointing down from this to the lower thick line represents the enthalpy change of formation of sodium chloride.

The Born-Haber cycle now imagines this formation of sodium chloride as happening in a whole set of small changes, most of which we know the enthalpy changes for - except, of course, for the lattice enthalpy that we want to calculate.

    
- The +107 is the atomization enthalpy of sodium. We have to produce gaseous atoms so that we can use the next stage in the cycle.
    
- The +496 is the first ionization energy of sodium. Remember that first ionization energies go from gaseous atoms to gaseous singly charged positive ions.
    
- The +122 is the atomization enthalpy of chlorine. Again, we have to produce gaseous atoms so that we can use the next stage in the cycle.
    
- The -349 is the first electron affinity of chlorine. Remember that first electron affinities go from gaseous atoms to gaseous singly charged negative ions.
    
- And finally, we have the positive and negative gaseous ions that we can convert into the solid sodium chloride using the lattice formation enthalpy.

Now we can use Hess' Law and find two different routes around the diagram which we can equate. As drawn, the two routes are obvious. The diagram is set up to provide two different routes between the thick lines. So, from the cycle we get the calculations directly underneath it . . .

-411 = +107 + 496 + 122 - 349 + LE

LE = -411 - 107 - 496 - 122 + 349

LE = -787 kJ mol-1

How would this be different if you had drawn a lattice dissociation enthalpy in your diagram? Your diagram would now look like this:

The only difference in the diagram is the direction the lattice enthalpy arrow is pointing. It does, of course, mean that you have to find two new routes. You cannot use the original one, because that would go against the flow of the lattice enthalpy arrow. This time both routes would start from the elements in their standard states, and finish at the gaseous ions.

-411 + LE = +107 + 496 + 122 - 349

LE = +107 + 496 + 122 - 349 + 411

LE = +787 kJ mol-1

Once again, the cycle sorts out the sign of the lattice enthalpy.

## Theoretical Estimates of Lattice Energies

Let's assume that a compound is fully ionic. Let's also assume that the ions are point charges - in other words that the charge is concentrated at the center of the ion. By doing physics-style calculations, it is possible to calculate a theoretical value for what you would expect the lattice energy to be. Calculations of this sort end up with values of lattice energy, and not lattice enthalpy. If you know how to do it, you can then fairly easily convert between the two.

There are several different equations, of various degrees of complication, for calculating lattice energy in this way. There are two possibilities:

    
- There is reasonable agreement between the experimental value (calculated from a Born-Haber cycle) and the theoretical value. Sodium chloride is a case like this - the theoretical and experimental values agree to within a few percent. That means that for sodium chloride, the assumptions about the solid being ionic are fairly good.
    
- The experimental and theoretical values do not agree. A commonly quoted example of this is silver chloride, AgCl. Depending on where you get your data from, the theoretical value for lattice enthalpy for AgCl is anywhere from about 50 to 150 kJ mol -1  less than the value that comes from a Born-Haber cycle. In other words, treating the AgCl as 100% ionic underestimates its lattice enthalpy by quite a lot.

The explanation is that silver chloride actually has a significant amount of covalent bonding between the silver and the chlorine, because there is not enough electronegativity difference between the two to allow for complete transfer of an electron from the silver to the chlorine. Comparing experimental (Born-Haber cycle) and theoretical values for lattice enthalpy is a good way of judging how purely ionic a crystal is.

##### Example \(\PageIndex{2}\): Born-Haber Cycle for \(\ce{MgCl2}\)

The question arises as to why, from an energetics point of view, magnesium chloride is MgCl2 rather than MgCl or MgCl3 (or any other formula you might like to choose). It turns out that MgCl2 is the formula of the compound which has the most negative enthalpy change of formation - in other words, it is the most stable one relative to the elements magnesium and chlorine.

Let's look at this in terms of Born-Haber cycles of and contrast the enthalpy change of formation for the imaginary compounds MgCl and MgCl3. That means that we will have to use theoretical values of their lattice enthalpies. We ca not use experimental ones, because these compounds obviously do not exist! I'm taking theoretical values for lattice enthalpies for these compounds that I found on the web. I can't confirm these, but all the other values used by that source were accurate. The exact values do not matter too much anyway, because the results are so dramatically clear-cut.

1. The Born-Haber cycle for MgCl

We will start with the compound MgCl, because that cycle is just like the NaCl one we have already looked at.

\[ \ce{Mg(s) + 1/2 Cl_2(g) \rightarrow MgCl (s)} \nonumber \]

Find two routes around this without going against the flow of any arrows. That's easy:

ΔHf = +148 + 738 + 122 - 349 - 753

ΔHf = -94 kJ mol-1

So the compound MgCl is definitely energetically more stable than its elements. I have drawn this cycle very roughly to scale, but that is going to become more and more difficult as we look at the other two possible formulae. So I am going to rewrite it as a table. You can see from the diagram that the enthalpy change of formation can be found just by adding up all the other numbers in the cycle, and we can do this just as well in a table.

     | 
        

             |  
             | kJ
        
    
    
        

             | atomization enthalpy of Mg
             | +148
        
        

             | 1st IE of Mg
             | +738
        
        

             | atomization enthalpy of Cl
             | +122
        
        

             | electron affinity of Cl
             | -349
        
        

             | lattice enthalpy
             | -753
        
        

             | calculated ΔHf
             | -94
        
    

2. The Born-Haber cycle for MgCl2

The equation for the enthalpy change of formation this time is

\[ \ce{Mg (s) + Cl2 (g) \rightarrow MgCl2 (s)} \nonumber \]

So how does that change the numbers in the Born-Haber cycle?

    
- You need to add in the second ionization energy of magnesium, because you are making a 2+ ion.
    
- You need to multiply the atomization enthalpy of chlorine by 2, because you need 2 moles of gaseous chlorine atoms.
    
- You need to multiply the electron affinity of chlorine by 2, because you are making 2 moles of chloride ions.
    
- You obviously need a different value for lattice enthalpy.

     | 
        

             |  
             | kJ
        
    
    
        

             | atomization enthalpy of Mg
             | +148
        
        

             | 1st IE of Mg
             | +738
        
        

             | 2nd IE of Mg
             | +1451
        
        

             | atomization enthalpy of Cl (x 2)
             | +244
        
        

             | electron affinity of Cl (x 2)
             | -698
        
        

             | lattice enthalpy
             | -2526
        
        

             | calculated ΔHf
             | -643
        
    

You can see that much more energy is released when you make MgCl2 than when you make MgCl. Why is that? You need to put in more energy to ionize the magnesium to give a 2+ ion, but a lot more energy is released as lattice enthalpy. That is because there are stronger ionic attractions between 1- ions and 2+ ions than between the 1- and 1+ ions in MgCl. So what about MgCl3? The lattice energy here would be even greater.

3. The Born-Haber cycle for MgCl3

The equation for the enthalpy change of formation this time is

\[ \ce{Mg(s) + 3/2 Cl_2(g) \rightarrow MgCl_3 (s)} \nonumber \]

So how does that change the numbers in the Born-Haber cycle this time?

    
- You need to add in the third ionization energy of magnesium, because you are making a 3+ ion.
    
- You need to multiply the atomization enthalpy of chlorine by 3, because you need 3 moles of gaseous chlorine atoms.
    
- You need to multiply the electron affinity of chlorine by 3, because you are making 3 moles of chloride ions.
    
- You again need a different value for lattice enthalpy.

     | 
        

             |  
             | kJ
        
    
    
        

             | atomization enthalpy of Mg
             | +148
        
        

             | 1st IE of Mg
             | +738
        
        

             | 2nd IE of Mg
             | +1451
        
        

             | 3rd IE of Mg
             | +7733
        
        

             | atomization enthalpy of Cl (x 3)
             | +366
        
        

             | electron affinity of Cl (x 3)
             | -1047
        
        

             | lattice enthalpy
             | -5440
        
        

             | calculated ΔHf
             | +3949
        
    

This time, the compound is hugely energetically unstable, both with respect to its elements, and also to other compounds that could be formed. You would need to supply nearly 4000 kJ to get 1 mole of MgCl3 to form!

Look carefully at the reason for this. The lattice enthalpy is the highest for all these possible compounds, but it is not high enough to make up for the very large third ionization energy of magnesium.

Why is the third ionization energy so big? The first two electrons to be removed from magnesium come from the 3s level. The third one comes from the 2p. That is closer to the nucleus, and lacks a layer of screening as well - and so much more energy is needed to remove it. The 3s electrons are screened from the nucleus by the 1 level and 2 level electrons. The 2p electrons are only screened by the 1 level (plus a bit of help from the 2s electrons).

Conclusion

Magnesium chloride is MgCl2 because this is the combination of magnesium and chlorine which produces the most energetically stable compound - the one with the most negative enthalpy change of formation.

## Contributors and Attributions

    
- Jim Clark ( Chemguide.co.uk )


## 7.7.4: The Born-Lande' equation
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/07%3A_The_Crystalline_Solid_State/7.07%3A_Thermodynamics_of_Ionic_Crystal_Formation/7.7.04%3A_The_Born-Lande'_equation

The Born-Landé equation is a concept originally formulated in 1918 by the scientists Born and Landé and is used to calculate the lattice energy (measure of the strength of bonds) of a compound. This expression takes into account both the Born interactions as well as the Coulomb attractions.

## Introduction

Due to its high simplicity and ease, the Born-Landé equation is commonly used by chemists when solving for lattice energy. This equation proposed by Max Born and Alfred Landé states that lattice energy can be derived from ionic lattice based on electrostatic potential and the potential energy due to repulsion. To solve for the Born-Landé equation, you must have a basic understanding of lattice energy:

    
- Lattice energy  decreases as you go down a group (as atomic radii goes up, lattice energy goes down).
    
- Going across the periodic table, atomic radii decreases, therefore lattice energy increases.

The Born-Landé equation was derived from these two following equations. the first is the electrostatic potential energy:

\[ \Delta U = - \dfrac{N_A M\left | Z^+ \right | \left | Z^- \right |e^2}{4\pi\epsilon_o r} \label{1}   \]

with

    
- \(M_A\) is  Avogadro's constant  (\(6.022 \times 10^{23}\))
    
- \(M\) is the  Madelung Constant  (a constant that varies for different structures)
    
- \(e\) is the charge of an electron (\(1.6022 \times 10^{-19}\) C)
    
- \(Z^+\) is the cation charge
    
- \(Z^-\) is the anion charge
    
- \(\epsilon_o\) is the permittivity of free space

The second equation is the repulsive interaction:

\[ \Delta U = \dfrac{N_A B}{r^n} \label{2}  \]

with

    
- \(B\) is the repulsion coefficient and
    
- \(n\) is the Born Exponent (typically ranges between 5-12) that is used to measure how much a solid compresses

These equations combine to form:

\[ \Delta U (0K) = \dfrac{N_A M\left | Z^+ \right | \left | Z^- \right |e^2}{4\pi\epsilon_or_o} \left ( 1- \dfrac{1}{n} \right) \label{3}  \]

with

    
- \(r_0\) is the closest ion distance

## Calculate Lattice Energy

Lattice energy, based on the equation from above, is dependent on multiple factors. We see that the charge of ions is proportional to the increase in lattice energy. In addition, as ions come into closer contact, lattice energy also increases.

##### Example \(\PageIndex{1}\)

Which compound has the greatest lattice energy?

    
- AlF 3
    
- NACl
    
- LiF
    
- CaCl 2

###### Solution

This question requires basic knowledge of lattice energy. Since F3 gives the compound a +3 positive charge and the Al gives the compound a -1 negative charge, the compound has large electrostatic attraction. The bigger the electrostatic attraction, the greater the lattice energy.

##### Example \(\PageIndex{2}\)

What is the lattice energy of NaCl? (Hint: you must look up the values for the constants for this compound)

###### Solution

-756 kJ/mol (again, this value is found in a table of constants)

##### Example \(\PageIndex{3}\)

Calculate the lattice energy of NaCl.

###### Solution

## References

    
- Johnson, D. A.  Metals and Chemical Change . Cambridge: Royal Society of Chemistry, 2002.
    
- Cotton, F. Albert, and F. Albert Cotton.  Advanced Inorganic Chemistry.  New York: Wiley, 1999.
