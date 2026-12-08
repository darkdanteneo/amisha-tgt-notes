# 5: Proton Nuclear Magnetic Resonance Spectroscopy (NMR)
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)


## 5.1: Chapter Objectives and Preview of Nuclear Magnetic Resonance Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.01%3A_Chapter_Objectives_and_Preview_of_Nuclear_Magnetic_Resonance_Spectroscopy

Objectives

After completing this chapter, you should be able to

    
- fulfill all of the detailed objectives listed under each individual section.
    
- solve road-map problems which may require the interpretation of   1 H NMR  spectra in addition to other spectral data.
    
- define, and use in context, the key terms introduced in this chapter.

In the previous chapter, it was discussed that Infrared (IR) Spectroscopy gives information about the functional groups present in a molecule. Nuclear Magnetic Resonance (NMR) is another type of absorption spectroscopy similar to Ultraviolet-Visible spectroscopy (UV) or IR spectroscopy. In the presence of a magnetic field, a sample can absorb electromagnetic radiation, specifically in the radiofrequency (rf) region, based on the function of certain nuclei in the molecule. For organic chemists, NMR spectroscopy is an invaluable resource for determining the structure of molecules and often used first when analyzing a molecule. NMR spectroscopy complements IR spectroscopy because information on the hydrocarbon portion of the molecule can be obtained as well as additional information about the functional groups.  

This chapter will focus on proton nuclear magnetic spectroscopy (1H NMR). To start, some basic theory behind this technique will be discussed, followed by what type of information you can glean from spectra and finishing with interpretation of an NMR spectrum for the determination of a structure of a molecule. 

## Contributors and Attributions

    
- Dr. Dietmar Kennepohl  FCIC (Professor of Chemistry,  Athabasca University )
    
- Prof. Steven Farmer ( Sonoma State University )

Dr. Richard Spinney (The Ohio State University)


## 5.2: Theory of NMR
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.02%3A_Theory_of_NMR

##### Objectives

After reading this section, you should be able to

    
- understand why NMR works
    
- understand why different hydrogens do not all show up in the same location on a spectrum

## Introduction

Nuclear magnetic resonance (NMR) plays an important role in the fields chemistry, materials science, physics and engineering. In 1946, NMR was co-discovered by Purcell, Pound and Torrey of Harvard University and Bloch, Hansen and Packard of Stanford University. The discovery first came about when it was noticed that magnetic nuclei, such as 1H and 31P (read: proton and Phosphorus 31) were able to absorb radiofrequency energy when placed in a magnetic field of a strength that was specific to the nucleus. Upon absorption, the nuclei begin to resonate and different atoms within a molecule resonated at different frequencies. This observation allowed a detailed analysis of the structure of a molecule. Since then, NMR has been applied to solids, liquids and gasses, kinetic and structural studies, resulting in 6 Nobel prizes being awarded in the field of NMR. 

Nuclear magnetic resonance, NMR, is a physical phenomenon of resonance transition between magnetic energy levels, happening when atomic nuclei are immersed in an external magnetic field and an applied electromagnetic radiation with specific frequency. By detecting the absorption signals, one can acquire NMR spectrum. According to the positions, intensities and fine structure of resonance peaks, people can study the structures of molecules quantitatively. The size of molecules of interest varies from small organic molecules, to biological molecules of middle size, and even to some macromolecules such as nucleic acids and proteins. Apart from these commonly utilized applications in organic compounds, NMR also plays an important role in analyzing inorganic molecules, which makes NMR spectroscopy a powerful technique.

But the a major question still remains- Why does NMR work? Some types of atomic nuclei act as though they spin on their axis similar to the Earth. Since they are positively charged they generate an electromagnetic field just as the Earth does. In effect, they will act as tiny bar magnetics. Not all nuclei act this way, but fortunately both 1H and 13C do have nuclear spins and will respond to this technique.

The concept of spin is regularly addressed in subatomic particle physics. However, to most people spin seems like an abstract concept. This is due to the fact there is no macroscopic equivalent of what spin is. However, for those people who have taken an introduction to chemistry course have seen the concept of spin in electrons. Electrons are subatomic particles which have spin intrinsic to them. The nucleus is not much different. Spin is just another form of angular momentum. The nucleus consists of protons and neutrons and neutrons and protons are comprised of subatomic particles known as quarks and gluons. The neutron has 2 quarks with a -e/3 charge and one quark with a +2e/3 charge resulting in a total charge of 0. The proton however, has 2 quarks with +2e/3 charge and only one quark with a -e/3 charge giving it a net positive charge. Both protons and neutrons are spin=1/2.

Figure \(\PageIndex{1}\): The atomic nucleus (black) of 2H. The proton (green) and neutron (red) are composed of quarks (purple and teal) which have a charge and spin (arrow).

For any system consisting of n multiple parts, each with an angular momentum the total angular momentum can be described by J where

\[J=|J_1+J_2+...+J_n|, |J_1+J_2+...+J_n| -1,...|J_1-J_2-...-J_n|\]

\[a=mx^2\]

Here are some examples using the isotopes of hydrogen

    
- 1 H = 1 proton so J=1/2
    
- 2 H= 1 proton and 1 neutron so \(J=1\) or 0.

For larger nuclei, it is not immediately evident what the spin should be as there are a multitude of possible values. For the remainder of the discussion we will attribute the spin of the nucleus, I, to be an intrinsic value. There are some rules that the nuclei do follow with respect to nuclear spin. They are summarized in the table below.

    Table \(\PageIndex{1}\): General rules for determination of nuclear spin quantum numbers
     | 
        

             | Mass Number
             | Number of Protons 
             | Number of Neutrons
             | Spin (I)
             | Example
        
    
    
        

             | Even
             | Even
             | Even
             | 0
             | 16O
        
        

             | Odd
             | Odd
             | Integer (1,2,...)
             | 2H
        
        

             | Odd
             | Even
             | Odd
             | Half-Integer (1/2, 3/2,...)
             | 13C
        
        

             | Odd
             | Even
             | Half-Integer (1/2, 3/2,...)
             | 15N
        
    

Atomic nuclei with even numbers of protons and neutrons have zero spin and all the other atoms with odd numbers have a non-zero spin. Furthermore, all molecules with a non-zero spin have a magnetic moment, \(\mu\), given by

\[\mu=\gamma I\]

where \(\gamma\) is the gyromagnetic ratio, a proportionality constant between the magnetic dipole moment and the angular momentum, specific to each nucleus (Table 2). In other words, 1H and 13C are not unique in their ability to undergo NMR. All nuclei with an odd number of protons (1H, 2H, 14N, 19F, 31P) or nuclei with an odd number of neutrons (i.e. 13C) show the magnetic properties required for NMR. Only nuclei with even number of both protons and neutrons (12C and 16O) do not have the required magnetic properties.

    Table \(\PageIndex{2}\): The gyromagnetic ratios for several common nuclei
     | 
        

             | Nuclei
             | Spin
             | Gyromagetic Ratio (MHz/T)
             | Natural Abundance (%)
        
    
    
        

             | 1H
             | 1/2
             | 42.576
             | 99.9985
        
        

             | 13C
             | 1/2
             | 10.705
             | 1.07
        
        

             | 31P
             | 1/2
             | 17.235
             | 100
        
        

             | 27Al
             | 5/2
             | 11.103
             | 100
        
        

             | 23Na
             | 3/2
             | 11.262
             | 100
        
        

             | 7Li
             | 3/2
             | 16.546
             | 92.41
        
        

             | 
            
29Si
            
             | 1/2
             | -8.465
             | 4.68
        
        

             | 17O
             | 5/2
             | 5.772
             | 0.038
        
        

             | 15N
             | 1/2
             | -4.361
             | 0.368
        
    

The magnetic moment of the nucleus forces the nucleus to behave as a tiny bar magnet. In the absence of an external magnetic field, each magnet is randomly oriented (as can be seen in the figure below on the left). During the NMR experiment the sample is placed in an external magnetic field, \(B_0\), which forces the bar magnets to align with (low energy) or against (high energy) the \(B_0\). The nuclear spins will adopt specific orientations like a compass needle responds to the Earth’s magnetic field and aligns with it. Two possible orientations are possible, with the external field (i.e. parallel to and in the same direction as the external field) or against the field (i.e. antiparallel to the external field) as can be seen in the figure below on the right. 

 

(Left) Random nuclear spin without an external magnetic field. (Right) Ordered nuclear spin in an external magnetic field

 

If the ordered nuclei are now subjected to electromagnetic (EM) radiation, specifically radiofrequency, of the proper frequency the nuclei aligned with the field will absorb energy and "spin-flip" to align themselves against the field, a higher energy state. When this spin-flip occurs the nuclei are said to be in "resonance" with the field, hence the name for the technique, Nuclear Magentic Resonance.

Figure \(\PageIndex{2}\): Absorption of radio frequency radiation to promote a transition between nuclear energy levels, called a spin flip.

 

In order for the NMR experiment to work, a spin flip between the energy levels must occur. The energy difference between the two states corresponds to the energy of the electromagnetic radiation that causes the nuclei to change their energy levels. For most NMR spectrometers, \(B_0\) is on the order of Tesla (T) while \(\gamma\) is on the order of \(10^7\). Consequently, the electromagnetic radiation required is on the order of 100's of MHz and even GHz. The energy of a photon is represented by

\[E=h\nu\]

and thus the frequency necessary for absorption to occur is represented as:

\[\nu=\dfrac{\gamma B_0}{2\pi}\]

For the beginner, the NMR experiment measures the resonant frequency that causes a spin flip. For the more advanced NMR users, the sections on NMR detection and Larmor frequency should be consulted.

The amount of energy, and hence the exact frequency of EM radiation required for resonance to occur is dependent on both the strength of the magnetic field applied and the type of the nuclei being studied. As the strength of the magnetic field increases the energy difference between the two spin states increases and a higher frequency (more energy) EM radiation needs to be applied to achieve a spin-flip (see image below).

Superconducting magnets can be used to produce very strong magnetic field, on the order of 21 tesla (T). Lower field strengths can also be used, in the range of 4 - 7 T. At these levels the energy required to bring the nuclei into resonance is in the MHz range and corresponds to radio wavelength energies, i.e. at a field strength of 4.7 T 200 MHz bring 1H nuclei into resonance and 50 MHz bring 13C into resonance. This is considerably less energy then is required for IR spectroscopy, ~10-4 kJ/mol versus ~5 - ~50 kJ/mol.

If all 1H nuclei have the same gyromagnetic ratio, shouldn't all the 1H absorb the same energy, so would all show up at the same spot? Luckily, no. The power of NMR is based on the concept of nuclear shielding, which allows for structural assignments. Every atom is surrounded by electrons, which orbit the nucleus. Charged particles moving in a loop will create a magnetic field which is felt by the nucleus. Therefore the local electronic environment surrounding the nucleus will slightly change the magnetic field experienced by the nucleus, which in turn will cause slight changes in the energy levels! This is known as shielding. Nuclei that experience different magnetic fields due to the local electronic interactions are known as nonequivalent nuclei (Bexperienced = B0 - Bisigma). The change in the energy levels requires a different frequency to excite the spin flip, which as will be seen below, creates a new peak in the NMR spectrum. The shielding allows for structural determination of molecules.

Figure \(\PageIndex{3}\): The effect that shielding from electrons has on the splitting of the nuclear energy levels. Electrons impart their own magnetic field which shields the nucleus from the externally applied magnetic field. This effect is greatly exaggerated in this illustration.

The shielding of the nucleus allows for chemically nonequivalent environments to be determined by Fourier Transforming the NMR signal. The result is a spectrum, shown below, that consists of a set of peaks in which each peak corresponds to a distinct chemical environment. 

Figure \(\PageIndex{4}\): 31P spectrum of phosphinic acid. Each peak corresponds to a distinct chemical environment while the area under the peak is proportional to the number of nuclei in a given environment.

In 1H NMR spectrum, hydrogen atoms bound to a carbon consisting of a double bond are typically found in low field of the NMR spectrum and the hydrogens are considered deshielded. The cause for this is due to the movement of the electrons in the pi bond of the carbon-carbon double bond and how the magnetic field effects the protons bound to the pi bond.

The pi system creates an external magnetic field that is perpendicular to the double bond axis and causes the electrons in the pi bond to enter a circular motion (shown in red). The circular motion actually reinforces the external field at the edge of the double bond on both sides of the pi bond but creates a local field (shown in purple and green) that opposes the external field in the center of the double bond. Because of this pulling force within the pi bond across the double bond which reinforces the regions occupied by alkenyl hydrogens, the alkenyl hydrogens are strongly deshielded.

Bexperienced = B0 - Bisigma + Bipi

Unlike alkenyl hydrogens, alkynyl hydrogens give rise to shielded hydrogens, or relatively high field chemical shifts for H-NMR when subjected to an external magnetic field (Bexperienced = B0 - Bisigma - Bipi). The molecules are tumbling all around in solution, but for the alkyne the triple bond has a cylindrical pi cloud around the carbon-carbon triple bond. When the two bonds are subjected to an external magnetic field, these electrons will enter into a cylindrical motion that results in this strong shielding effect with high field chemical shifts. This means that the alkynyl hydrogens will be experiencing less of the external magnetic field. This electron cloud can be seen in the figure below.

## Relaxation

Relaxation refers to the phenomenon of nuclei returning to their thermodynamically stable states after being excited to higher energy levels. The energy absorbed when a transition from a lower energy level to a high energy level occurs is released when the opposite happens. This can be a fairly complex process based on different timescales of the relaxation. The two most common types of relaxation are spin lattice relaxation (T1) and spin spin relaxation (T2). 

Figure \(\PageIndex{5}\): The process of relaxation

To understand relaxation, the entire sample must be considered. By placing the nuclei in an external magnetic field, the nuclei create a bulk magnetization along the z-axis. The spins of the nuclei are also coherent. The NMR signal may be detected as long as the spins are coherent with one another. The NMR experiment moves the bulk magnetization from the z-axis to the x-y plane, where it is detected.

    
- Spin-Lattice Relaxation  (\(T_1\)): T 1  is the time it takes for the 37% of bulk magnetization to recovery along Z-axis from the x-y plane. The more efficient the relaxation process, the smaller relaxation time (T 1 ) value you will get. In solids, since motions between molecules are limited, the relaxation time (T 1 ) values are large. Spin-lattice relaxation measurements are usually carried out by pulse methods.
    
- Spin-Spin Relaxation  (\(T_2\)): T 2  is the time it takes for the spins to lose coherence with one another. T 2  can either be shorter or equal to T 1 .

In the next sections, the topics to be discussed will build up to actually analyzing NMR spectra. 

##### Exercise \(\PageIndex{1}\)

Where is radiofrequency (RF) radiation on the energy scale of the electromagnetic spectrum?

    Answer
    
    
Radiofrequency (RF) radiation, which includes radio waves and microwaves, is at the low-energy end of the electromagnetic spectrum. It is a type of non-ionizing radiation.
    

##### Exercise \(\PageIndex{2}\)

If in a field strength of 4.7 T, 1H requires 200 MHz of energy to maintain resonance. If atom X requires 150 MHz, calculate the amount of energy required to spin flip atom X’s nucleus. Is this amount greater than the energy required for hydrogen?

    Answer
    
    
E = hυ

    
E = (6.62 × 10−34)(150 MHz)

    
E = 9.93 × 10−26 J

    
The energy is equal to 9.93x10-26 J. This value is smaller than the energy required for hydrogen (1.324 × 10−25 J).
    

##### Exercise \(\PageIndex{3}\)

Calculate the energy required to spin flip at 400 MHz. Does changing the frequency to 500 MHz decrease or increase the energy required? What about 300 MHz.

    Answer
    
    
E = hυ

    
E = (6.62 × 10−34)(400 MHz)

    
E = 2.648 × 10−25 J

    
The energy would increase if the frequency would increase to 500 MHz, and decrease if the frequency would decrease to 300 MHz.
    

##### Exercise \(\PageIndex{4}\)

What “things” in a molecule generate magnetic fields that will influence Bo for a particular hydrogen nucleus?

    Answer
    
    
The electrons in bonds can generate magnetic fields that will influence BO.
    

## References

    
- Atta-ur-Rahman.  Nuclear Magnetic Resonance.  New York: Springer-Verlag, 1986.
    
- Freeman, Ray.  Magnetic Resonance in Chemistry and Medicine.  New York: Oxford University Press, 2003.
    
- Lambert, Joseph B and Eugene P Mazzola.  Nuclear Magnetic Resonance Spectroscopy: An Introduction to Princliples, Applications, and Experimental Methods.  Upper Saddle River: Pearson Education, 2004.
    
- Chang, Raymond.  Physical Chemistry for the Biosciences.  University Science Books, 2005

## Contributors and Attributions

    
- Derrick Kaseman (UC Davis) and Revathi Srinivasan Ganesh Iyer (UCD)


## 5.3: Instrumentation
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.03%3A_Instrumentation

##### Objectives

After completing this section, you should be able to:

    
- have basic understanding of how the NMR works
    
- understand the basic components of the NMR spectrometer 

####  

NMR spectroscopy works by varying the machine’s emitted frequency over a small range while the sample is inside a constant magnetic field. Most of the magnets used in NMR instruments are superconducting to create the magnetic field range from 6 to 24 T. The diagram below is of an NMR spectrometer. In a basic experiment, an organic sample is dissolved in a suitable solvent, which is often deuterated chloroform or another deuterated solvent, and placed in a thin glass tube. A reasonable concentration for your sample is 5 to 25 mg of desired compound dissolved in 0.6 to 1.0 mL of a suitable solvent, which should be free of particulate matter for solution NMR experiments. The sample is inserted through the NMR spinner and pneumatically lowered into the NMR probe, which is between two magnetic poles. The coils around the NMR tube in the diagram below is where the sample must be. NMR experiments require a uniform magnetic field over the whole of the NMR sample volume that sits within the detection coil. Deviation from this ideal introduces various line shape distortions, compromising both sensitivity and resolution.The strong magnetic field causes the 1H nuclei (or other NMR active nuclei in other experiments) in a molecule to align in one of the two possible orientations. The sample is then subjected to a frequency from the radio wave source. A detector then interprets the results and sends it to the main console. Using a data analysis program, the free induction decay (FID) data is transformed into the spectrum typically shown in papers and books. 

Diagram of NMR spectrometer

#### NMR Instrument

An NMR can be divided into three main components: the workstation computer where one operates the NMR instrument, the NMR spectrometer console, and the NMR magnet, which is shown in the picture below.

400 MHz NMR Spectrometer

The NMR is layered with the superconducting magnet just outside the probe towards the center of the spectrometer (diagram below). The magnet only works if a coil is kept very cool, so it is immersed in the first layer inside the NMR, which is liquid helium (4.2 K). To reduce the boil off rate of the liquid helium, the next layer is filled with liquid nitrogen at 77 K. The liquid nitrogen reservoir space is mostly above the magnet. This way, it can act as a less expensive refrigerant to block infrared radiation from reaching the liquid helium jacket. Aluminum and stainless steel are also used to contain the liquids and block infrared irradiation as well. All the layers are working to keep the magnet coil very cold.

Diagram of the main layers inside an NMR instrument

##### Exercise \(\PageIndex{1}\)

Consider a sample in an NMR tube.The crosshatched region in the tube is the area over which signal is recorded.Why is it important that BAPPL be homogeneous over this entire region?

    Answer
    
    
NMR experiments require a uniform magnetic field over the whole of the NMR sample volume that sits within the detection coil, which is represented by the crosshatched region. Deviation from this ideal introduces various line shape distortions, compromising both sensitivity and resolution.


## 5.4: Types of Protons
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.04%3A_Types_of_Protons

##### Objectives

After completing this section, you should be able to:

    
- identify those protons which are equivalent in a given chemical structure.
    
- use the  1 H NMR spectrum of a simple organic compound to determine the number of equivalent sets of protons present.

Key Terms

Make certain that you can define, and use in context, the key terms below.

    
- diastereotopic
    
- enantiotopic
    
- homotopic

If all protons in all organic molecules had the same resonance frequency in an external magnetic field of a given strength, 1H NMR would not be terribly useful to organic chemists. Fortunately for organic chemists, resonance frequencies are not uniform for all protons in a molecule. In an external magnetic field of a given strength, protons in different locations in a molecule have different resonance frequencies, because they are in non-identical electronic environments. In methyl acetate, below for example, there would be two peaks in the 1H NMR spectrum, which means there are two types of protons. The three protons labeled Ha have a different - and easily distinguishable – resonance frequency than the three Hb protons, because the two sets of protons are in non-identical environments: they are, in other words, chemically nonequivalent.

On the other hand, the three Ha protons are all in the same electronic environment, and are chemically equivalent to one another. They have identical resonance frequencies. The same can be said for the three Hb protons.

A good test to determine if hydrogens are chemically equivalent is by doing a thought exercise. In the thought exercise, you replace hydrogens by X to determine what the "thought molecules'" relationship would be to each other. If the protons in the two "thought molecules" are identical, then the protons are said to be homotopic. Homotopic protons are identical protons and will be chemically equivalent. This means that they will show up at the same location in the NMR spectrum. 

##### Example \(\PageIndex{1}\)

Are the protons in methane, CH4, homotopic, enantiotopic, or diastereotopic?

Solution

Let's do the thought experiment. Two of the hydrogens in methane have been labeled a and b. 

Now exhange replace each with X to form two separate "thought molecules". If we exchange Ha for X, then the molecule would be

 .

Doing the same with Hb, the resulting molecule is

 .

The next step is to determine the relationship between these two molecules. Both "thought molecules" are identical, so the protons are homotopic. 

You might expect that the equatorial and axial hydrogens in cyclohexane would be non-equivalent, and would have different resonance frequencies. In fact, an axial hydrogen is in a different electronic environment than an equatorial hydrogen. Remember, though, that the molecule rotates rapidly between its two chair conformations, meaning that any given hydrogen is rapidly moving back and forth between equatorial and axial positions. It turns out that, except at extremely low temperatures, this rotational motion occurs on a time scale that is much faster than the time scale of an NMR experiment.

In this sense, NMR is like a camera that takes photographs of a rapidly moving object with a slow shutter speed - the result is a blurred image. In NMR terms, this means that all 12 protons in cyclohexane are equivalent.

The next example we will consider is bromochloromethane. Are the protons of the CH2 chemically equivalent?

##### Example \(\PageIndex{2}\)

Are the protons in bromochloromethane, C2H4BrCl, homotopic, enantiotopic, or diastereotopic?

Solution

Start with the same thought experiment that we did with methane and exchange one of the hydrogens with X to make one "thought molecule" and then repeat with the other hydrogen. The two molecules you get are:

  and .

The relationship between the two molecules is that they are enantiomers. These protons are considered enantiotopic. 

In Example 5.4.2, the "thought" molecules were enantiomers of each other. The hydrogens are termed enantiotopic and like enantiomers the protons are only different in the presence of something that is chiral. The solvents typically used for NMR spectroscopy are achiral. Therefore, the two methylene protons are equivalent protons and will have the same chemical shift. For bromochloromethane, one would expect there to be one NMR absorption for the CH2 group. In summary, enantiotopic protons will be chemically equivalent. This means that they will show up at the same location in the NMR spectrum. 

The final type of protons to discuss is diastereotopic protons.

##### Example \(\PageIndex{3}\)

Are the methylene protons in 2-bromo-2-chlorobutane, C4H8BrCl, chemically equivalent?

Solution

Start with the same thought experiment that we did with methane and exchange one of the hydrogens with X to make one "thought molecule" and then repeat with the other hydrogen. The two "thought molecules" are:

  and .

The relationship between these two molecules is diastereomers. These protons are considered diastereotopic protons. Diastereomers have different chemical properties, which means these protons are not chemically equivalent.

Overall, 2-bromo-2-chlorobutane will have four different types of hydrogens: the two methyl groups will be different giving two NMR absorptions and the CH2 will give two NMR absorptions. In general, diastereotopic protons occur when there is a chirality center already present in the molecule. In summary, diastereotopic protons will be chemically different. This means that they will show up at different locations in the NMR spectrum. 

When stereochemistry is taken into account, the issue of equivalence versus nonequivalence in NMR starts to get a little more complicated. It should be fairly intuitive that hydrogens on different sides of asymmetric ring structures and double bonds are in different electronic environments, and thus are nonequivalent and have different resonance frequencies. In the alkene and cyclohexane structures below, for example, Ha is trans to the chlorine substituent, while Hb is cis to chlorine. Ha and Hb in both the alkene and cyclohexane structures would give different absorptions in the NMR spectrum.

Most organic molecules have several sets of protons in different chemical environments, and each set, in theory, will have a different resonance frequency in 1H-NMR spectroscopy. The ability to recognize chemical equivalency and nonequivalency among atoms in a molecule will be central to understanding NMR.

## Exercise

##### Exercise \(\PageIndex{2}\)

Are the labeled protons homotopic, enantiotopic, or diastereotopic?

    
-  
    
- 

    Answer
    
    
        
- Diastereotopic
        
- Diastereotopic
    
    

##### Exercise \(\PageIndex{2}\)

How many non-equivalent hydrogens are in the following molecules? How many different signals will you see in a 1H NMR spectrum?

    
- 
    
- 
    
-  

    Answer
    
    
        
- 1-chloropropane has three non-equivalent hydrogens and would have 3 signals in an  1 H NMR spectrum.
        
- Diethylether has two non-equivalent hydrogens and would have 2 signals in an  1 H NMR spectrum.
        
- Ethylbenzene has five non-equivalent hydrogens and would have 5 signals in an  1 H NMR spectrum.


## 5.5: Chemical Shift
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.05%3A_Chemical_Shift

Objectives

After completing this section, you should be able to

    
- understand why the delta scale is used in NMR spectroscopy.
    
- explain how chemical environment of the proton is related to the chemical shift.
    
- understand how to read a table of the approximate chemical shift ( δ ) for protons
    
- predict the approximate chemical shifts of each of the protons in an organic compound, given its structure and a table of chemical shift correlations.

Key Terms

Make certain that you can define, and use in context, the key terms below.

    
- chemical shift
    
- delta scale
    
- upfield/downfield

Study Notes

Although the calculations described in this section will help you understand the principles of NMR, it is the actual delta values, not the calculations, which are of greatest importance to the beginning organic chemist. Thus, we shall try to focus on the interpretation of NMR spectra, not the mathematical aspects of the technique.

You should not attempt to memorize the chemical shifts listed in the table of this section, you will refer to it quite frequently throughout your analysis of spectra. However, if you have an approximate idea of the chemical shifts of some of the most common types of protons, you will find the interpretation of 1H NMR spectra less arduous than it might otherwise be.

NMR spectra are displayed on a plot that shows the applied field strength increasing from left to right. The left side of the plot is low-field or downfield and the right side of the plot is high-field or upfield. The different local chemical environments surrounding any particular nuclei causes them to resonate at slightly different frequencies. This is a result of a nucleus being more or less shielded than another. There are structural features of the molecule will have an effect on the exact magnitude of the magnetic field experienced by a particular nucleus causing an upfield or downfield shift. This means that nuclei which have different chemical environments will show up in different regions of the NMR plot or spectrum. This is what makes NMR so useful for structure determination in organic chemistry. There are three main features that will effect the shielding of the nucleus: 1) electronegativity, 2) magnetic anisotropy of π systems (Section 5.2) and 3) hydrogen bonding. The position on the spectrum at which a nucleus absorbs is called its chemical shift (δ). 

The chemical shift is dependent on the applied field of the spectrometer and as discussed in Section 5.2, there are a variety of spectrometers. Therefore, if you were to run the same sample in a 300 MHz spectrometer and a 600 MHz spectrometer, the same proton would give a different chemical shift in Hertz (Hz). It would be inconvenient and confusing to always have to convert NMR data according to the field strength of the instrument used. Luckily, chemists report resonance frequencies not as absolute values in Hz, but rather as values relative to a common standard, generally the signal generated by the protons in tetramethylsilane (TMS). TMS (structure below) was chosen as a standard because it is chemically inert, symmetrical, volatile (bp = 27 C), and soluble in most organic solvents. Most importantly, it gives a single absorption peak and its protons are more shielded than almost all organic protons. Remember - more shielded means more toward the right of the spectrum and a lower chemical shift. With a standard in place, the units parts per million (ppm) comes in to play. Regardless of the magnetic field strength of the instrument being used, the resonance frequency of the 12 equivalent protons in TMS is defined as a zero point. The resonance frequencies of protons in the sample molecule are then reported in terms of how much higher they are, in ppm, relative to the TMS signal. Now whether a 300 MHz instrument was used or a 600 MHz instrument, the same peak report out at the same chemical shift in ppm. The equation below shows the conversion from Hertz (Hz) to part per million (ppm). Chemical shifts can be used to identify structural properties in a molecule based on our understanding of different chemical environments. 

 

##### Example \(\PageIndex{1}\)

For CHCl3, there is a peak at 1451 Hz in a H1 NMR spectra from a 400 MHz spectrometer. Convert to δ (ppm) units.

Solution

δ = ((1451 Hz - 0 Hz)/400,000,000 Hz) x 106 ppm = 3.627 ppm

Remember: TMS is our standard and is set to 0 Hz (or 0 ppm).

#### Chemical Shifts in 1H NMR Spectroscopy

The NMR spectra is displayed as a plot of the applied radiofrequency versus the absorption. In 1H NMR spectra, the typical range for protons is 0 to 14 ppm. Let's look at an actual 1H-NMR plot for methyl acetate. Just as in IR and UV-Vis spectroscopy, the vertical axis corresponds to intensity of absorbance (typically not shown in an NMR spectrum) and the horizontal axis to frequency.

We see three absorbance signals: two of these correspond to Ha and Hb, while the peak at the far right of the spectrum corresponds to the 12 chemically equivalent protons in TMS. In the spectrum above, you can see that each methyl group has a different chemical shift, so the 1H nuclei must be in different chemical environments. The two methyl groups are attached to different functionalities, which causes a difference in the shielding for each methyl group, creating the unique 1H environments. The main difference is how close each methyl group is to an electronegative atom in methyl acetate.

 

#### Electronegativity

If you remember from Section 5.2, the electrons that surround the nucleus are in motion creating their own electromagnetic field. If this field opposes the the applied magnetic field, it reduces the magnetic field experienced by the nucleus. Thus the electrons are said to shield the nucleus. Since the magnetic field experienced at the nucleus defines the energy difference between spin states it also defines what the chemical shift will be for that nucleus. Electron with-drawing groups can decrease the electron density at the nucleus, deshielding the nucleus, resulting in a larger chemical shift. Let's look at some data in the table below.

    
        

             | Compound, CH3X
             | CH3F
             | CH3OH
             | CH3Cl
             | CH3Br
             | CH3I
             | CH4
             | (CH3)4Si
        
        

             | Electronegativity of X
             | 4.0
             | 3.5
             | 3.1
             | 2.8
             | 2.5
             | 2.1
             | 1.8
        
        

             | Chemical shift, δ (ppm)
             | 4.26
             | 3.4
             | 3.05
             | 2.68
             | 2.16
             | 0.23
             | 0
        
    

As can be seen from the data, as the electronegativity of X increases the chemical shift, δ. This is an effect of the electronegative atom pulling the electron density away from the nuclei of 1H atoms and exposing them more to the magnetic field, which "deshields" the nuclei and shifting the peak downfield. Looking back at the two methyl groups in methyl acetate, the methyl group directly attached to the oxygen atom brings that signal further downfield to about 3.6 ppm, while the methyl group attached to the carbonyl group, putting an additional carbon atom between the electron-withdrawing oxygen and the 1H nuclei and thus there is less of an electron withdrawing effect on the nuclei, so they are more shielded. This leads the signal to be more upfield around 2 ppm. The diagram below shows where protons that are part of or near different organic functional groups generally show up on an NMR spectrum.

The effects of electron withdrawing groups are cumulative so the presence of more electron withdrawing groups will produce greater deshielding and therefore a larger chemical shift. As you can see in the table below, the more electronegative chlorine atoms present, increases the chemical shift. In general, the more electronegative atoms present in the environment, the more exposed the nuclei becomes and thus more deshielded. 

    
        

             | Compound
             | CH4
             | CH3Cl
             | CH2Cl2
             | CHCl3
        
        

             | δ (ppm)
             | 0.23
             | 3.05
             | 5.30
             | 7.27
        
    

These inductive effects are not only felt by the immediately adjacent atoms, but also the deshielding can occur further down the chain. The effect lessens the further away the nuclei is from the electronegative atom and after about three bonds away is not felt much any more. In the piece of a molecule below, you can see this trend. The protons closes to the bromine atom are more downfield at 3.30 ppm and an upfield shift occurs with the protons attached to carbons 2 bonds and 3 bonds away from the bromine. 

    
        

             | NMR signal
             | -CH2-CH2-CH2Br
        
        

             | δ (ppm)
             | 1.25, 1.69, 3.30
        
    

Another way to view chemical shift data is in a table. You will notice that there are ranges. The range is where the proton peak may generally occur.

    
        

             | 
            
Hydrogen type
            
             | 
            
Chemical shift (ppm)
            
        
        

             | 
            
RCH3
            
             | 
            
0.9 - 1.0
            
        
        

             | 
            
RCH2R
            
             | 
            
1.2 - 1.7
            
        
        

             | 
            
R3CH
            
             | 
            
1.5 – 2.3
            
        
        

             | 
            

            
             | 
            
1.5 – 1.8
            
        
        

             | 
            
RNH2
            
             | 
            
1 - 3
            
        
        

             | 
            
ArCH3
            
             | 
            
2.2 – 2.4
            
        
        

             | 
            

            
             | 
            
2.3 – 3.0
            
        
        

             | 
            
ROCH3
            
             | 
            
3.2 – 3.8
            
        
        

             | 
            

            
             | 
            
3.7 – 3.9
            
        
        

             | 
            
ROH
            
             | 
            
2 - 5
            
        
        

             | 
            

            
             | 
            
5.0 – 6.5
            
        
        

             | 
            

            
             | 
            
5 - 9
            
        
        

             | 
            
ArH
            
             | 
            
6.0 – 8
            
        
        

             | 
            

            
             | 
            
9 – 10.0
            
        
        

             | 
            

            
             | 
            
10 - 13
            
        
    

##### Example \(\PageIndex{2}\)

Calculate the chemical shift for the protons in ethanol (CH3CH2OH) using the table above. 

Solution

-OH proton = between 1-5 ppm

-CH2- protons = 3.2-3.8 ppm

-CH3 protons = > 0.9-1.0 ppm, since the methyl group is not directly attached to the electron-withdrawing group it will not feel the pull away of electron density as much as the methylene group, but it is still close enough to feel it a bit. This means the methyl group will be slightly higher than expected. 

Below is an actual image of the NMR spectrum of ethanol. Our predicted values do align with the actual spectral data. The OH actually shows at 3.71 ppm, which is between 1-5ppm as predicted, the methylene occurs at 3.60 ppm also falls within the predicted rage of 3.2-3.8 ppm, and the methyl group does fall just higher than the predicted 0.9-1.0 ppm at 1.16 ppm. 

## Magnetic Anisotropy: π Electron Effects

The π electrons in a compound, when placed in a magnetic field, will move and generate their own magnetic field. The new magnetic field will have an effect on the shielding of atoms within the field. The best example of this is benzene (see the figure below). Also, see Section 5.2 for more details on generating magnetic fields.

This effect is common for any atoms near a π bond.

    
        

             | Proton Type
             | Effect
             | Chemical shift (ppm)
        
        

             | C6H5-H
             | highly deshielded
             | 6.5 - 8
        
        

             | C=C-H
             | deshielded
             | 5 - 6.5
        
        

             | C≡C-H
             | shielded*
             | ~2.5
        
        

             | O=C-H
             | very highly deshielded
             | 9 - 10
        
        

             | * the acetylene H is shielded due to its location relative to the π system
        
    

 

##### Example \(\PageIndex{3}\)

The chemical shift for the highlighted proton Ha is 8.8 ppm, whereas the chemical shift for each of the other protons explicitly shown is between 7.3-8.0 ppm.  Provide an explanation for this downfield shift of Ha.

                                

Solution

Ha feels the benzene pi system as do all the other hydrogens on naphthalene. The difference is that it also feels the pi system from the carbonyl as well, which brings Ha further downfield than the other hydrogens. 

## Hydrogen Bonding

Protons that are involved in hydrogen bonding (i.e.-OH or -NH) are usually observed over a wide range of chemical shifts. This is due to the deshielding that occurs in the hydrogen bond. Since hydrogen bonds are dynamic, constantly forming, breaking and forming again, there will be a wide range of hydrogen bonds strengths and consequently a wide range of deshielding. This exchange is faster than the time it takes to acquire a 1H NMR spectrum. This, as well as, solvation effects, acidity, concentration and temperature make it very difficult to predict the chemical shifts for these atoms. The exchange process is facilitated by even traces of acid or base in the sample. The functional groups affected are alcohols, carboxylic acids, amines, and amides. 

Experimentally -OH and -NH can be identified by carrying out a simple D2O exchange experiment since these protons are exchangeable.

    
- run the normal H-NMR experiment on your sample
    
- add a few drops of D 2 O
    
- re-run the H-NMR experiment
    
- compare the two spectra and look for peaks that have "disappeared"

## Exercise

##### Exercise \(\PageIndex{1}\)

The following peaks were from a 1H NMR spectra from a 300 MHz spectrometer. Convert to δ units (ppm).

a) CH3OH: 693 Hz

b) CH2Cl2: 1060 Hz

    Answer
    
    
a) δ = ((693 Hz - x 0 Hz)/400,000,000 Hz) x 106 ppm = 1.73 ppm

    
b) δ = ((1060 Hz - x 0 Hz)/400,000,000 Hz) x 106 ppm = 2.65 ppm
    

##### Exercise \(\PageIndex{2}\)

Butan-2-one shows a chemical shift around 2.1 on a 300 MHz spectrometer in the H1 NMR spectrum.

a) How far downfield is this peak from TMS in Hz?

b) If the spectrum was done with a 400 MHz instrument, would a different chemical shift be seen?

c) On this new 400 MHz spectrum, what would be the difference in Hz from the chemical shift and TMS?

    Answer
    
    
a) (2.1 ppm x 300000000 Hz)/106 ppm = 630 Hz The peak at 2.1 ppm would show at 630 Hz on a 300 MHz spectrometer. TMS is always at 0 Hz, so the peak would be 630 Hz downfield from TMS.

    
b) No, a different chemical shift would not be seen in ppm. The point of using the ppm scale is to be able to discuss the same peak at the same chemical shift unlike when using Hertz. 

    
c) (2.1 ppm x 400000000 Hz)/106 ppm = 840 Hz The 2.1 ppm peak would show at 840 Hz on a 400 MHz spectrometer.
    

##### Exercise \(\PageIndex{3}\)

The following have one H1 NMR peak. In each case predict approximately where this peak would be in a spectra.

a) 

b) 

    Answer
    
    
a) 1.2-1.7 ppm

    
b) 6.0-8.0 ppm
    

##### Exercise \(\PageIndex{4}\)

Identify the different equivalent protons in the following molecule and predict their expected chemical shift.

    Answer
    
    

    
There are 6 different protons in this molecule.

    
        
            

                 | Proton
                 | Predicted Chemical Shift (ppm) from Table
                 | Actual Chemical Shift (ppm) Data
            
            

                 | Ha
                 | 1.5-1.8
                 | 1.72
            
            

                 | Hb
                 | 5.0-6.5
                 | 6.03
            
            

                 | Hc
                 | 5.0-6.5
                 | 6.26
            
            

                 | Hd
                 | 6.5-8
                 | 7.33
            
            

                 | He
                 | 6.5-8
                 | 7.19
            
            

                 | Hf
                 | 6.5-8
                 | 7.22
            
        
    
    

##### Exercise \(\PageIndex{5}\)

Which methyl group would you expect to be more downfield on the molecule below.

    Answer
    
    

    
The methyl group directly attached to the oxygen will be further downfield (predicted 3.2-3.8 ppm) versus the methyl group directly attached to a double bond (predicted 1.5-1.8 ppm).
    

## Contributors and Attributions

    
- Dr. Dietmar Kennepohl  FCIC (Professor of Chemistry,  Athabasca University )
    
- Prof. Steven Farmer ( Sonoma State University )
    
- Dr. Richard Spinney   (The Ohio State University)


## 5.6: Integration of Proton Spectra
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.06%3A_Integration_of_Proton_Spectra

Objectives

After completing this section, you should be able to

    
- explain what information can be obtained from an integrated  1 H NMR spectrum, and use this information in the interpretation of such a spectrum.
    
- use an integrated  1 H NMR spectrum to determine the ratio of the different types of protons present in an organic compound.

## Integration

In a previous sections 5.4: Types of Protons and 5.5: Chemical Shift, equivalent and nonequivalent hydrogens were discussed as well as unique nonequivalent hydrogens having different chemical shifts. In this section, integration will let the researcher know how many hydrogens there are for each unique NMR absorption. The area of a peak in a 1H NMR is proportional to the number of hydrogens to which the peak corresponds. This is very helpful when determining how many of each unique hydrogen exist and total number of hydrogens present in a molecule. The computer in an NMR instrument can be instructed to automatically integrate the area under a signal or group of signals, so it can be superimposed on the spectrum. The integration curve appears as a series of steps with the height being proportional to the area of the corresponding absorption peak, and the number of protons responsible for the absorption. In practice since it can be difficult to decide exactly where to start and stop, the ratios may not be exact whole numbers. If we look at methyl acetate (below), there are two types of protons that would give two separate peaks in an NMR spectrum. The peaks would integrate to approximately the same area, since both correspond to a set of three equivalent protons.

 

##### Example \(\PageIndex{1}\)

If we look at a spectrum of para-xylene (common name) or 1,4-dimethylbenzene (IUPAC name), how many types of protons are there and what does the ratio mean?

Solution

There are still two signals like in methyl acetate indicating there are two types of hydrogens, but now instead of ratios being about 1 to 1, the ratio is 1 to 1.5. When we instruct the instrument to integrate the areas under the two signals, we find that the area under the peak at 2.6 ppm is 1.5 times greater than the area under the peak at 7.4 ppm. This molecule has two sets of protons: the six methyl (Ha) protons and the four aromatic (Hb) protons, which matches our 1:1.5 ratio since 6 is 1.5 times 4. This (along with the actual chemical shift values, discussed in section 5.5: Chemical Shift) tells us which set of protons corresponds to which NMR signal. The aromatic protons (Hb) are at 7.4 ppm and the methyl protons, Ha, are at 2.6 ppm.

 

Integration can also be used to determine the relative amounts of two or more compounds in a mixed sample. If we have a sample that is a 50:50 (mole/mole) mixture of benzene and acetone, for example, the acetone signal should integrate to the same value as the benzene sample, because both signals represent six equivalent protons. If we have a 50:50 mixture of acetone and cyclopentane, on the other hand, the ratio of the acetone peak area to the cylopentane peak area will be 3:5 (or 6:10), because the cyclopentane signal represents ten protons.

## Exercises

##### Exercise \(\PageIndex{1}\)

Predict how many signals the following molecule would have and the integrations in 1H NMR? Sketch the spectra and estimate the integration of the peaks.

    Answer
    
    
There would be two signals. One for Ha that would integrate to 6 and another for Hb that would integrate to 4.

    

    
Ideal general spectrum shown with integration (below).

    

    

##### Exercise \(\PageIndex{2}\)

Using integration, how could you determine the difference between these two molecules.

 vs. 

    Answer
    
    
The two will have very similar chemical shifts for their protons, but the total number of protons will be different. If you add up all the integrations, then you will get the total number of hydrogens for each molecule. The first molecule has 14 total protons, while the second molecule has 18 total protons.
    

##### Exercise \(\PageIndex{3}\)

You take the 1H-NMR spectrum of a mixed sample of 36% para-xylene and 64% acetone in CDCl3 solvent. How many peaks do you expect to see? What is the expected ratio of integration values for these peaks? (set the acetone peak integration equal to 1.0)

    Answer
    
    
There are three peaks: two from para-xylene and one from acetone. The acetone peak and the para-xylene methyl peak both represent six protons, so the ratio of their integration values is simply 64 to 36 or 1 (64/64) to 0.56 (36/64). The ratio of the para-xylene methyl peak to the para-xylene aromatic peak is 6 to 4 (1.5: 1 ratio), or 0.56 to 0.37 (still 1.5: 1 ratio). So the final integral ratio of acetone:methyl:aromatic signals should be 1 to 0.56 to 0.37.
    

### Contributors and Attributions

    
- Dr. Dietmar Kennepohl  FCIC (Professor of Chemistry,  Athabasca University )
    
- Prof. Steven Farmer ( Sonoma State University )
    
- Organic Chemistry With a Biological Emphasis  by  Tim Soderberg  (University of Minnesota, Morris)


## 5.7: Spin-Spin Splitting in Proton NMR  Spectra
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.07%3A_Spin-Spin_Splitting_in_Proton_NMR__Spectra

Objectives

After completing this section, you should be able to

    
- understand what spin-spin splitting is and what information it tells you
    
- explain the spin-spin splitting pattern observed in the  1 H NMR spectrum of a simple organic compound.
    
- interpret the splitting pattern of a given  1 H NMR spectrum.
    
- determine the structure of a relatively simple organic compound, given its  1 H NMR spectrum and other relevant information.
    
- use coupling constants to determine which groups of protons are coupling with one another in a  1 H NMR spectrum.
    
- predict the splitting pattern which should be observed in the  1 H NMR spectrum of a given organic compound.

Key Terms

Make certain that you can define, and use in context, the key terms below.

    
- coupling constant
    
- multiplet
    
- quartet
    
- triplet
    
- doublet

From what we have learned about 1H NMR spectra so far, we might predict that the spectrum of 1-chloroethane, CH3CH2Cl, would consist of two peaks—one, at about 0.9 δ, expected for CH3 and one shifted downfield because of the presence of an additional electronegative chlorine atom on the second carbon. However, when we look at the spectrum (below) it appears to be much more complex. True, we see absorptions in the regions we predicted, but instead of the single peak we have seen thus far, these absorptions appear as a group of three peaks (a triplet) and a group of four peaks (a quartet). This complication is in fact very useful to the organic chemist, and adds greatly to the power of NMR spectroscopy as a tool for the elucidation of chemical structures. The split peaks (multiplets) arise because the magnetic field experienced by the protons of one group is influenced by the spin arrangements of the protons in an adjacent group.

## The source of spin-spin coupling

The 1H-NMR spectra that we have seen so far (of methyl acetate and para-xylene) are somewhat unusual in the sense that in both of these molecules, each set of protons generates a single NMR signal. In fact, the 1H-NMR spectra of most organic molecules contain proton signals that are split into two or more sub-peaks. This splitting behavior actually provides us with more information about our sample molecule.

Consider the spectrum for 1,1,2-trichloroethane. In this and in many spectra to follow, enlargements of individual signals will be shown so that the signal splitting patterns are recognizable.

The signal at 3.96 ppm, corresponding to the two Ha protons, is split into two subpeaks of equal height (and area) – this is referred to as a doublet. The two Hb protons at 5.76 ppm, on the other hand, is split into three sub-peaks, with the middle peak higher than the two outside peaks - if we were to integrate each subpeak, we would see that the area under the middle peak is twice that of each of the outside peaks. This is called a triplet.

The source of signal splitting is a phenomenon called spin-spin coupling, a term that describes the magnetic interactions between neighboring, non-equivalent NMR-active nuclei. In our 1,1,2--trichloroethane example, the Ha and Hb protons are spin-coupled to each other. Here's how it works, looking first at the Hb signal. The magnetic environment experienced by Hb is influenced by the fields of both neighboring Ha protons, which we will call Ha1 and Ha2. There are four possibilities here, each of which is equally probable. First, the magnetic fields of both Ha1 and Ha2 could be aligned with B0, which would deshield Hb, shifting its NMR signal slightly downfield. Second, both the Ha1 and Ha2 magnetic fields could be aligned opposed to B0, which would shield Hb, shifting its resonance signal slightly upfield due to being more shielded. Third and fourth, Ha1 could be with B0 and Ha2 opposed, or Ha1 opposed to B0 and Ha2 with B0. In each of the last two cases, the shielding effect of one Ha proton would cancel the deshielding effect of the other, and the chemical shift of Hb would be unchanged. These ideas an be illustrated by a splitting diagram, as shown below.

So in the end, the signal for Hb is a triplet, with the middle peak twice as large as the two outer peaks because there are two ways that Ha1 and Ha2 can cancel each other out.

The Ha hydrogens give rise to a doublet signal at 3.96 ppm – notice that the two peaks are equal in height to one another. This splitting pattern results from the spin-coupling effect of the one Hb hydrogen next door, and can be explained by an analysis similar to that which we used to explain the triplet pattern above. The proton could be aligned with the magnetic field, which would deshield Ha or it could oppose the magnetic field, which would shield Ha.

##### Example \(\PageIndex{1}\)

Now, consider the spectrum for ethyl acetate:

Explain the splitting patterns of Ha, Hb, and Hc in ethyl acetate.

Solution

We see an unsplit singlet peak at 1.83 ppm that corresponds to the acetyl (Ha) hydrogens. This signal is unsplit because there are no hydrogens on the adjacent carbon. The signal at 1.055 ppm for the Hc hydrogens is split into a triplet by the two Hb hydrogens next door. The explanation here is the same as the explanation for the triplet peak we saw previously for 1,1,2-trichloroethane.

The Hb hydrogens give rise to a quartet signal at 3.91 ppm – notice that the two middle peaks are taller then the two outside peaks. This splitting pattern results from the spin-coupling effect of the three Hc hydrogens next door, and can be explained by an analysis similar to that which we used to explain the doublet and triplet patterns previously discussed.

Instead of drawing a splitting diagram for every molecule, there is a recognizable pattern which is usually referred to as the n + 1 rule: if a set of hydrogens has n neighboring, non-equivalent hydrogens, it will be split into n + 1 subpeaks. This is very useful information if we are trying to determine the structure of an unknown molecule: if we see a triplet signal, we know that the corresponding hydrogen or set of hydrogens has two neighboring hydrogens. When we begin to determine structures of unknown compounds using 1H-NMR spectral data, it will become more apparent how this kind of information can be used.

Three important points need to be emphasized here. First, signal splitting only occurs between non-equivalent hydrogens – in other words, Ha1 in 1,1,2-trichloroethane is not split by Ha2, and vice-versa.

Second, splitting occurs primarily between hydrogens that are separated by three bonds. This is why the Ha hydrogens in ethyl acetate form a singlet– the nearest hydrogen neighbors are five bonds away (count the bonds between hydrogen to hydrogen), too far for coupling to occur.

Occasionally we will see four-bond and even 5-bond splitting, but in these cases the magnetic influence of one set of hydrogens on the other set is much more subtle than what we typically see in three-bond splitting (more complex coupling interactions is provided in section 5.8).

Finally, splitting is most noticeable with hydrogens bonded to carbon. Hydrogens that are bonded to heteroatoms (alcohol or amino hydrogens, for example) are coupled weakly - or not at all - to their neighbors. This has to do with the fact that these protons exchange rapidly with solvent or other sample molecules, which is greatly enhanced by even traces of acid or base (see mechanism with ethanol below). Remember, NMR is like a camera that takes photographs of a rapidly moving object with a slow shutter speed - the result is a blurred image. This blurred image here creates a broader singlet for exchanging protons, even if there are neighboring hydrogens. 

To see the splitting of exchangeable protons, the NMR experiment needs to be carried out as low temperatures. 

## Multiplicity in Proton NMR

The number of lines in a peak is always one more (n+1) than the number of hydrogens on the neighboring carbon. This table summarizes coupling patterns that arise when protons have different numbers of neighbors.

    
        

             | 
            
# of lines
            
             | 
            
ratio of lines
            
             | 
            
term for peak
            
             | 
            
# of neighbors
            
        
        

             | 
            
1
            
             | 
            
-
            
             | 
            
singlet
            
             | 
            
0
            
        
        

             | 
            
2
            
             | 
            
1:1
            
             | 
            
doublet
            
             | 
            
1
            
        
        

             | 
            
3
            
             | 
            
1:2:1
            
             | 
            
triplet
            
             | 
            
2
            
        
        

             | 
            
4
            
             | 
            
1:3:3:1
            
             | 
            
quartet
            
             | 
            
3
            
        
        

             | 
            
5
            
             | 
            
1:4:6:4:1
            
             | 
            
quintet
            
             | 
            
4
            
        
        

             | 
            
6
            
             | 
            
1:5:10:10:5:1
            
             | 
            
sextet
            
             | 
            
5
            
        
        

             | 
            
7
            
             | 
            
1:6:15:20:15:6:1
            
             | 
            
septet
            
             | 
            
6
            
        
        

             | 
            
8
            
             | 
            
1:7:21:35:35:21:7:1
            
             | 
            
octet
            
             | 
            
7
            
        
        

             | 
            
9
            
             | 
            
1:8:28:56:70:56:28:8:1
            
             | 
            
nonet
            
             | 
            
8
            
        
    

## Coupling constants

Chemists quantify the spin-spin coupling effect using something called the coupling constant, which is abbreviated with the capital letter J. The coupling constant is simply the difference, expressed in Hz (not ppm), between two adjacent sub-peaks in a split signal. For our triplet in the 1,1,2-trichloroethane spectrum, for example, the three subpeaks are separated by 6.1 Hz, and thus we write 3Ja-b = 6.1 Hz.

The superscript 3 tells us that this is a three-bond coupling interaction, and the a-b subscript tells us that we are talking about coupling between Ha and Hb. Unlike the chemical shift value, the coupling constant, expressed in Hz, is the same regardless of the applied field strength of the NMR magnet. This is because the strength of the magnetic moment of a neighboring proton, which is the source of the spin-spin coupling phenomenon, does not depend on the applied field strength. Also, the coupling constant 3Ja-b quantifies the magnetic interaction between the Ha and Hb hydrogen sets, and this interaction is of the same magnitude in either direction. In other words, Ha influences Hb to the same extent that Hb influences Ha. When looking at more complex NMR spectra (Section 5.8), this idea of reciprocal coupling constants can be very helpful in identifying the coupling relationships between proton sets.

Similar types of bonds lead to similar coupling constants and this has resulted in a range for particular types of hydrogens interacting through a particular bond. For example, coupling constants between proton sets on neighboring sp3-hybridized carbons (3 bonds) is typically in the region of 6-8 Hz. The table below lists typical three-bond coupling constant values for different types of bonds. Remember, chemically equivalent protons do not couple with one another to give spin-spin splitting.

    
        

             | Type of bond
             | Image of type of bond
             | Coupling constant (Hz)
        
        

             | Standard three bond coupling
             | 
             | 6-8
        
        

             | Vinylic geminal coupling
             | 
             | 0-3
        
        

             | Vinylic cis coupling
             | 
             | 6-15
        
        

             | Vinylic trans coupling
             | 
             | 11-18
        
        

             | Benzylic ortho coupling
             | 
             | 6-10
        
        

             | Benzylic meta coupling*
             | 
             | 0-4
        
        

             | Aldehydic proton coupling
             | 
             | 2-3
        
    

*Actually 4-bond coupling.

## Exercise

##### Exercise \(\PageIndex{1}\)

Predict the splitting patterns of the following molecules:

a) 

b) 

    Answer
    
    
a) There are three types of protons, so there will be three peaks. The methyl directly attached to the oxygen will be a singlet. The methylene will be split into a quartet by the neighboring methyl group. The other methyl group will be split into a triplet by the neighboring -CH2-.

    
b) This molecule is symmetrical, which leads to two types of hydrogens and therefore two peaks. The methylene will be split into a triplet by the two neighboring hydrogens on either side. The -CH- peak will be split into a triplet as well due to the neighboring -CH2-.
    

##### Exercise \(\PageIndex{2}\)

How many proton signals would you expect to see in the 1H-NMR spectrum of the structure shown below? For each of the proton signals, predict the splitting pattern. Assume that you see only 3-bond coupling.

    Answer
    
    
Because of the symmetry in the molecule, there are only four proton signals.

    

    
OH proton = singlet

    
Ha = singlet

    
Hb = doublet

    
Hc = doublet
    

 

##### Exercise \(\PageIndex{3}\)

The following spectrum is for C4H10O. Determine the structure. The ratio of integrals from left to right is 2:3.

    Answer
    
    

    
The total number of hydrogens is 2+3 = 5. All the hydrogens are not accounted for since we need a total of 10 hydrogens. This means there is symmetry in the molecule. Ten is divisible by five. If we multiply each in the 2:3 ratio, then we get 4:6, which does add to 10.

    
Typically, integrations of 3 or multiples of 3 are methyl groups. The peak at 1.14 ppm is a methyl group with two neighbors, since the peak is split into a triplet. n +1 = 3, n = 2, n = number of neighbors. The first fragment is a -CH2-CH3. There are two of these fragments, since there are actually 6 total methyl protons. 

    
The peak at 3.43 ppm integrates to 4 and is a quartet. The integration indicates it is a methylene group and since it is a quartet, it must have three neighbors. So far, the fragment would be -CH2-CH3. It is also very far downfield for a proton just bonded to other carbons with hydrogens, which would typically be around 1.2-1.7 ppm (see the table in Section 5.5). This means it must be attached to an electron withdrawing group. The electron withdrawing group in this molecule is the -O-. Our final fragment is CH3-CH2-O-. 

    
If we look at all of our fragments, we can begin to put them together. Let's take the two fragments (-CH2-CH3 and -O-CH2-CH3), each makes one more bond. If you connect them, then you would get CH3-CH2-O-CH2-CH3. The molecule is symmetrical with two types of protons with teh 4:6 (or 2:3) ratio and correct splitting pattern. This spectrum correlates to diethyl ether.
    

## Contributors and Attributions

    
- Dr. Dietmar Kennepohl  FCIC (Professor of Chemistry,  Athabasca University )
    
- Prof. Steven Farmer ( Sonoma State University )
    
- Organic Chemistry With a Biological Emphasis  by  Tim Soderberg  (University of Minnesota, Morris)
    
- Chris P Schaller, Ph.D. ,  (College of Saint Benedict / Saint John's University)


## 5.8: More Complex Spin-Spin Splitting Patterns
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.08%3A_More_Complex_Spin-Spin_Splitting_Patterns

Objectives

After completing this section, you should be able to

    
- explain how multiple coupling can give rise to complex-looking  1 H NMR spectra.
    
- predict the splitting pattern expected in the  1 H NMR spectrum of an organic compound in which multiple coupling is possible.
    
- interpret  1 H NMR spectra in which multiple coupling is evident.

Study Notes

Another effect that can complicate a spectrum is the “closeness” of signals. If signals accidently overlap they can be difficult to identify. You can try this yourself by drawing a tree diagram. Keep this point in mind when interpreting real 1H NMR spectra.

Also, when multiplets are well separated, they form patterns. However, when multiplets approach each other in the spectrum they sometimes become distorted. Usually, the inner peaks become larger than the outer peaks. Note the following examples:

## Complex coupling

In all of the examples of spin-spin coupling that we have seen so far, the observed splitting has resulted from the coupling of one set of hydrogens to just one neighboring set of hydrogens. What happens if there are hydrogens on both sides? 

#### Similar Coupling Constants

When a proton is coupled to two different neighboring proton sets with identical or very close coupling constants, the splitting pattern that emerges often appears to follow the simple `n + 1 rule` of non-complex splitting. Looking at 1,1,3-trichloropropane below, Ha and Hc only have Hb as neighbors. Remember, splitting occurs primarily between hydrogens that are separated by three bonds. This means that Ha would be a triplet as would Hc. However, Hb has two sets of neighboring protons (Ha and Hc). Each follows the simple spin-spin coupling patterns, since they each just have one neighboring set of hydrogens (Hb). However with Hb, it has neighboring hydrogens on both sides. There are two Ha neighbors and there is one Hc neighbor. It turns out that since the types of interveneing bonds between Ha and Hb are the same as Hb and Hc, the coupling constants will be very similar. Ha and Hc are not equivalent (their chemical shifts are different), but it turns out that 3Jab is very close to 3Jbc.

If we perform a splitting diagram analysis for Hb, we see that, due to the overlap of sub-peaks, the signal appears to be a quartet, and for all intents and purposes follows the n + 1 rule.

Therefore, we can still use the n + 1 rule when the coupling constants are similar and making it easier for organic chemists. 

#### Different Coupling Constants

When a set of hydrogens is coupled to two or more sets of nonequivalent neighbors, the result is a phenomenon called complex coupling. A good illustration is provided by the 1H-NMR spectrum of methyl acrylate:

First, let's first consider the Hc signal, which is centered at 6.21 ppm. Here is a closer look:

With this enlargement, it becomes evident that the Hc signal is actually composed of four sub-peaks. Why is this? Hc is coupled to both Ha and Hb , but with two different coupling constants. Once again, a splitting diagram (or tree diagram) can help us to understand what we are seeing. Ha is trans to Hc across the double bond, and splits the Hc signal into a doublet with a coupling constant of 3Jac = 17.4 Hz. In addition, each of these Hc doublet sub-peaks is split again by Hb (geminal coupling) into two more doublets, each with a much smaller coupling constant of 2Jbc = 1.5 Hz.

The result of this `double splitting` is a pattern referred to as a doublet of doublets, abbreviated dd.

The signal for Ha at 5.95 ppm is also a doublet of doublets, with coupling constants 3Jac= 17.4 Hz and 3Jab = 10.5 Hz. We know it is not a quartet because the intensity of the lines is the same for each like a doublet, whereas for a quartet the ratio of the lines is 1:3:3:1 where the outside lines would be shorter.

The signal for Hb at 5.64 ppm is split into a doublet by Ha, a cis coupling with 3Jab = 10.4 Hz. Each of the resulting sub-peaks is split again by Hc, with the same geminal coupling constant 2Jbc = 1.5 Hz that we saw previously when we looked at the Hc signal. The overall result is again a doublet of doublets, this time with the two `sub-doublets` spaced slightly closer due to the smaller coupling constant for the cis interaction. Here is a blow-up of the actual Hb signal:

You may have noticed in the splitting diagram, the larger of coupling constant came first followed by the smaller or finer coupling constant.While it does not matter which coupling constant you start with, it is usually easier to construct the splitting diagram for analysis of complex coupling patterns if you begin with the larger coupling constant. However, the end result will be the same regardless of how you begin.  

##### Example \(\PageIndex{1}\)

Construct a splitting diagram for the Hb signal in the 1H-NMR spectrum of methyl acrylate. Show the chemical shift value for each sub-peak, expressed in Hz (assume that the resonance frequency of TMS is exactly 300 MHz).

Solution

The coupling tree for Hb is:

The complex coupling pattern would be a doublet of doublets (dd).

In many cases, it is difficult to fully analyze a complex splitting pattern. Aromatic ring protons quite commonly have overlapping signals and multiplet distortions. Sometimes you cannot distinguish between individual signals, and one or more messy multiplets often appear in the aromatic region. In the spectrum of toluene, for example, if we consider only 3-bond coupling we would expect the signal for Ha to be a doublet, Hb a triplet, and Hc a triplet. 

In practice, however, all three aromatic proton groups have very similar chemical shifts and their signals overlap substantially, making such detailed analysis difficult. In this case, we would refer to the aromatic part of the spectrum (~7.0 ppm) as a multiplet.

When we start trying to analyze complex splitting patterns in larger molecules, we gain an appreciation for why scientists are willing to pay large sums of money (hundreds of thousands of dollars) for higher-field NMR instruments. Quite simply, the stronger our magnet is, the more resolution we get in our spectrum. In a 100 MHz instrument (with a magnet of approximately 2.4 Tesla field strength), the 12 ppm frequency 'window' in which we can observe proton signals is 1200 Hz wide. In a 500 MHz (~12 Tesla) instrument, however, the window is 6000 Hz - five times wider. In this sense, NMR instruments are like digital cameras and HDTVs: better resolution means more information and clearer pictures (and higher price tags!).

It is much easier to rationalize the observed 1H NMR spectrum of a known compound than it is to determine the structure of an unknown compound from its 1H NMR spectrum. However, rationalizations can be a useful learning technique as you try to improve your proficiency in spectral interpretation. Remember that when a chemist tries to interpret the 1H NMR spectrum of an unknown compound, he or she usually has additional information available to make the task easier. For example, the chemist will almost certainly have an infrared spectrum of the compound and possibly a mass spectrum too. Details of how the compound was synthesized may be available, together with some indication of its chemical properties, its physical properties, or both.

## Exercises

##### Exercise \(\PageIndex{1}\)

The molecule below is 2-pentanone, what would the splitting pattern be for the two hydrogens explicitly indicated (below) in an 1H NMR spectrum.

    Answer
    
    
The indicated hydrogens (Hc below) in the spectrum of 2-pentanone appears as a sextet. They would be split by the five combined protons (Hb and Hd below). Since the intervening bonds are the same, Jbc and Jcd would be very similar and the n+1 rule can be followed. Technically, this 'sextet' could be considered to be a 'triplet of quartets' with overlapping sub-peaks.

    

    

##### Exercise \(\PageIndex{2}\)

The following spectrum is for C3H8O. Determine the structure. The ratio of integrals from left to right is 2:1:2:3.

    Answer
    
    

    
The total number of hydrogens is 2+1+2+3 = 8. All the hydrogens are accounted for.

    
Typically, integrations of 3 or multiples of 3 are methyl groups. The peak at 0.9 ppm is a methyl group with two neighbors, since the peak is split into a triplet. n +1 = 3, n = 2, n = number of neighbors. The first fragment is a -CH2-CH3.

    
The peak just above 1.5 ppm integrates to 2 protons and is a sextet (split into 6 peaks). The integration of 2 indicates this is a methylene group (-CH2-) and the spin-spin splitting pattern tells us that there are 5 neighbors. A methylene makes two more bonds, so one side must be the methyl group and the other side must be another methylene in order to have 5 total neighbors. The next fragment is -CH2-CH2-CH3.

    
The peak just below 3.0 ppm is a broad singlet. Broad singlets typically come from exchangeable protons like an -OH or -NH-. In our molecular formula we have no N, but we do have an O, so this peak must be due to the -OH. 

    
The final peak at 3.5 ppm integrates to 2 and is a triplet. The integration indicates it is another methylene group and since it is a triplet, it must have two neighbors. So far, the fragment would be -CH2-CH2-. It is also very far downfield for a proton just bonded to other carbons with hydrogens, which would typically be around 1.2-1.7 ppm (see the table in Section 5.5). This means it must be attached to an electron withdrawing group. The electron withdrawing group in this molecule is the -OH. Our final fragment is -CH2-CH2-OH. 

    
If we look at all of our fragments, we can see that it is too many carbons and hydrogens if they all represented a separate piece to include. However, spin-spin splitting is the information from neighboring hydrogens. This means that the fragments overlap each other. Let's take the first two fragments (-CH2-CH3 and -CH2-CH2-CH3). The integration information indicates that there is only one peak that integrates to 3, so there is only one methyl group, not two. This means one of the methyl groups is a duplicate and there is actually only one methyl group. In the second fragment, the splitting pattern indicated that there must be a neighboring methyl group, but the information is actually about the central methylene in that fragment. Considering this, the molecule must be HO-CH2-CH2-CH3. It has four different types of hydrogens, with the correct ratios as well as splitting pattern.
    

##### Exercise \(\PageIndex{3}\)

For the molecule below, what would the coupling pattern be in a 1H NMR spectrum?

    Answer
    
    
Hb would be a doublet of doublet of triplets. Hc splits Hb by trans coupling into a doublet. Ha splits Hb by cis coupling into a doublet. The two Hd protons split Hb into a triplet. All of the J coupling constants are different, so you cannot use the n+1 rule. 
    

##### Exercise \(\PageIndex{4}\)

Unknown compound D (C15H14O) has the following spectral properties.

Infrared spectrum:

3010 cm−1 (medium)

1715 cm−1 (strong)

1610 cm−1 (strong)

1500 cm−1 (strong)

1H NMR spectrum:

    
        

             | δ (ppm)
             | Relative Area
             | Multiplicity
        
        

             | 3.00
             | 2
             | triplet
        
        

             | 3.07
             | 2
             | triplet
        
        

             | 7.1-7.9
             | 10
             | Multiplets
        
    

    Answer
    
    

    

## Contributors and Attributions

    
- Dr. Dietmar Kennepohl  FCIC (Professor of Chemistry,  Athabasca University )
    
- Prof. Steven Farmer ( Sonoma State University )
    
- Organic Chemistry With a Biological Emphasis  by  Tim Soderberg  (University of Minnesota, Morris)


## 5.9: Uses of Proton NMR Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.09%3A_Uses_of_(1H)_NMR_Spectroscopy

Objective

After completing this section,

    
- understand how  1 H NMR data can be used to distinguish between two (or more) possible structures for an unknown organic compound
    
- determine if your reaction went to completion based on how clean the  1 H NMR spectrum is
    
- understand how the ratio of mixtures can be obtained

The two major areas where NMR has proven to be of critical importance is in the fields of medicine and chemistry, with new applications being developed daily.

Nuclear magnetic resonance imaging, better known as magnetic resonance imaging (MRI) is an important medical diagnostic tool used to study the function and structure of the human body. It provides detailed images of any part of the body, especially soft tissue, in all possible planes and has been used in the areas of cardiovascular, neurological, musculoskeletal and oncological imaging. Unlike other alternatives, such as computed tomography (CT), it does not used ionized radiation and hence is very safe to administer.

Figure \(\PageIndex{1}\): 1H MRI of a human head showing the soft tissue such as the brain and sinuses. The MRI also clearly shows the spinal column and skull.

In many laboratories today, chemists use nuclear magnetic resonance to determine structures of important chemical and biological compounds. In NMR spectra, different peaks give information about different atoms in a molecule according specific chemical environments and bonding between atoms. The most common isotopes used to detect NMR signals are 1H and 13C but there are many others, such as 2H, 3He, 15N, 19F, etc., that are also in use.

NMR has also proven to be very useful in other area such as environmental testing, petroleum industry, process control, earth’s field NMR and magnetometers. Non-destructive testing saves a lot of money for expensive biological samples and can be used again if more trials need to be run. The petroleum industry uses NMR equipment to measure porosity of different rocks and permeability of different underground fluids. Magnetometers are used to measure the various magnetic fields that are relevant to one’s study.

1H NMR spectroscopy provides a lot of information. Each signal in the spectrum is a unique proton(s). Chemical shift indicates the type of environment protons are in. Integration tells how many of the unique protons there are. Spin-spin coupling tells how many neighbors a particular proton has. Each adding a bit more complexity, but how can 1H NMR be used? 

1) There will be cases in which you already know what the structure might be. In these cases:

    
- You should draw attention to pieces of data that most strongly support your expected structure. This approach will demonstrate evaluative understanding of the data; that means you can look at data and decide what parts are more crucial than others.
    
- You should also draw attention to negative results: that is, peaks that might be there if this spectrum matched another, possible structure, but that are in fact missing.

2) One of the most complicated problems to deal with is the analysis of a mixture. This situation is not uncommon when running a reaction in lab.

    
- Sometimes the spectra shows a little starting material mixed in with the product.
    
- Sometimes solvents show up in the spectrum.
    
- As you might expect, the minor component usually shows up as smaller peaks in the spectrum. If there are fewer molecules present, then there are usually fewer protons to absorb in the spectrum.
    
- In this case, you should probably make two completely separate sets of data tables for your analysis, one for each compound, or else one for the main compound and one for impurities.

It can be helpful to either take a 1H NMR spectrum of your starting materials or look it up in a database, which can be used as a reference for the product 1H NMR. 

3) Remember that integration ratios are really only meaningful within a single compound. If your NMR sample contains some benzene (C6H6) and some acetone (CH3COCH3), and there is a peak at 7.15 that integrates to 1 proton and a peak at 2.10 ppm integrating to 6 protons, you may think it might mean there are 6 protons in acetone and 1 in benzene, but you can tell that isn't true by looking at the structures. Both benzene and acetone have six protons. In benzene, they should all show up near 7 ppm and in acetone they should all show up near 2 ppm. Assuming that small integral of 1H for the benzene is really supposed to be 6H, then the large integral of 6H for the acetone must also represent six times as many hydrogens, too. It would be 36 H. There are only six hydrogens in acetone, so it must represent six times as many acetone molecules as there are benzene molecules.

Similarly, if you have decided that you can identify two sets of peaks in the 1H spectrum, such as starting material and product, analyzing them in different tables makes it easy to keep the integration analysis completely separate too; 1 H in one table will not be the same size integral as 1 H in the other table unless the concentrations of the two compounds in the sample are the same. Comparing the ratio of two integrals for two different compounds can give you the ratio of the two compounds in solution, just as we could determine the ratio of benzene to acetone in the mixture described above.

 

##### Example \(\PageIndex{1}\)

Three students performed a synthesis of a fragrant ester, ethyl propanoate, CH3CH2CO2CH2CH3. During their reactions, they each used a different solvent (acetonitrile, tetrahydrofuran, and dichloromethane). Did any of the students see just ethyl propanoate?

    See the first student's spectrum:
    
    

    

    See the second student's spectrum:
    
    

    

    See the third student's spectrum:
    
    

    

Solution

The students saw peaks in the NMR spectrum for ethyl propanoate, chloroform (CHCl3, in the CDCl3 they used to make their NMR samples), and trace amounts of solvent from running the reaction. They were also able to determine that they had some leftover solvent in their samples by consulting a useful table of solvent impurities in NMR (which they found in Goldberg et. al., Organometallics 2010, 29, 2176-2179).

 

## Exercises

##### Exercise \(\PageIndex{1}\)

How could you tell the difference between o-xylene and p-xylene in 1H NMR?

o-xylene: 

p-xylene: 

 

    Answer
    
    
There are a variety of ways to determine the difference between these two molecules. In o-xylene, there are 3 types of protons and in p-xylene there are two types of protons. There will be spin-spin splitting in the o-xylene aromatic protons, since there are two types of aromatic protons and the protons are neighbors. p-Xylene will show now splitting in the aromatic protons, since there is just one type of aromatic proton with no neighbors. 
    

## Contributors and Attributions

    
- Dr. Dietmar Kennepohl  FCIC (Professor of Chemistry,  Athabasca University )
    
- Prof. Steven Farmer ( Sonoma State University )
    
- Organic Chemistry With a Biological Emphasis  by  Tim Soderberg  (University of Minnesota, Morris)
    
- Chris P Schaller, Ph.D. ,  (College of Saint Benedict / Saint John's University)


## 5.10: Interpreting Proton NMR Spectra
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.10%3A_Interpreting_(1H)_NMR_Spectra

##### Objectives

    
- understand how chemical shift, integration, spin-spin splitting all come together to solve  1 H NMR problems.
    
- solve unknown  1 H NMR problems given the molecular formula.

This page is devoted to explaining solved 1H NMR problems to help guide you through different scenarios. The first will be a case in which you know the structure of the product you are synthesizing, but need to prove you did indeed make it. Your strategy should be: 

    
- Draw your attention to pieces of data that most strongly support your expected structure. A skill necessary for this will be your ability to demonstrate evaluative understanding of the data. In other words, you can look at the data and decide what parts are more important than other parts. 
    
- Draw you attention to negative results: what peaks might be there if the spectrum matched another possible structure, but is missing. 

##### Example \(\PageIndex{1}\)

In the laboratory, you performed an esterification to make ethyl acetate. Based on the 1H NMR spectrum, did you make your desired product? 

Expected Product:  

1H NMR: The ratio of protons is 2:3:3. 

 

 

Solution

Yes, ethyl acetate was synthesized. First, the ratio of protons equals the number of protons in our expected product.

The peak at 1.20 ppm is a triplet that integrates to 3 protons. The integration indicates that the peak corresponds to a methyl group. The splitting pattern of a triplet indicates that there are two neighboring. All of this information together gives the piece -CH2CH3. 

The peak at 1.98 ppm is a singlet that integrates to 3 protons. The integration tells us the peak corresponds to a methyl group. The splitting pattern of a singlet indicates that there are no neighbors. The chemical shift is quite far downfield at 1.98 ppm (a methyl group attached to another carbon would be at about 0.9 ppm). Being further downfield means that the methyl group is attached to an electron-withdrawing group, which could be directly to an oxygen or the carbonyl carbon. All of this information together gives the piece -EWG-CH3. EWG = Electron-Withdrawing Group

The peak at 4.06 ppm is a quartet that integrates to 2 protons. The integration tells us the peak corresponds to a methylene group (-CH2-). The splitting pattern of a quartent indicates that there are 3 neighbors. The chemical shift is quite far downfield at 4.06 ppm (a methylene group attached to another carbon would be at about 1.2 ppm). Being the furthest downfield, the methylene group needs to be attached to the electron-withdrawing group that will be the most deshielding for the protons (Chemical Shift information). This is the proton must be directly attached to the oxygen. All of this information together gives the piece -O-CH2CH3, which means the methyl group at 1.98 ppm is directly attached to the carbonyl carbon. 

From this analysis, it can be concluded that yes, ethyl acetate was synthesized as expected. 

Next, we will look at a 1H NMR spectrum of an unknown and determine its structure. 

##### Example \(\PageIndex{2}\)

Using the chemical formula and 1H NMR spectrum, determine the structure of your unknown molecule. 

Chemical Formula: C5H9ClO

Unknown molecule 1H NMR spectrum: The ratio of protons is 2:2:2:3.

 

Solution

Unknown molecule: 

First, if the molecular formula is known, then start by calculating the degree of unsaturation (DU), which will tell how many double bond, triple bond, or rings are present in the molecule. A double bond is a DU = 1. A ring is a DU = 1. A triple bond is a DU = 2. The degree of unsaturation for C5H9ClO is 1. Therefore, the molecule either contains a ring or a double bond. 

The peak at 1.05 ppm is a triplet that integrates to 3 protons. The integration indicates that the peak corresponds to a methyl group. The splitting pattern of a triplet indicates that there are two neighboring. All of this information together gives the piece -CH2CH3. 

The peak at 2.40 ppm is a quartet that integrates to 2 protons. The integration tells us the peak corresponds to a methylene group. The splitting pattern of a quartet indicates that there are 3 neighboring protons. The chemical shift is quite far downfield at 2.40 ppm (a methylene group attached to another carbon would be at about 1.2 ppm). Being further downfield means that the methylene group is attached to an electron-withdrawing group, which could be directly to the chlorine or carbonyl carbon. All of this information together gives the piece -EWG-CH2CH3. EWG = Electron-Withdrawing Group

The peak at 2.90 ppm is a triplet that integrates to 2 protons. The integration tells us the peak corresponds to a methylene group. The splitting pattern of a triplet indicates that there are 2 neighboring protons. The chemical shift is quite far downfield at 2.90 ppm. Being further downfield means that the methylene group is attached to an electron-withdrawing group, which could be directly to the chlorine or carbonyl carbon. All of this information together gives the piece -EWG-CH2CH2-.

The peak at 3.77 ppm is a triplet that integrates to 2 protons. The integration tells us the peak corresponds to a methylene group. The splitting pattern of a triplet indicates that there are 2 neighbors. The chemical shift is quite far downfield at 3.77 ppm. Being the furthest downfield, the methylene group needs to be attached to the electron-withdrawing group that will be the most deshielding for the protons (Chemical Shift information). This is the proton must be directly attached to the chlorine. All of this information together gives the piece Cl-CH2CH2-, which means the methylene groups at 2.40 and 2.90 ppm are directly attached to the carbonyl carbon, since the chlorine only makes one bond. 

All of this information yields the unknown molecule structure to be .

In the example just discussed, the number of hydrogens in the spectrum was equal the number of hydrogens in the molecular formula. What if this is not the case? Symmetry in a molecule can complicate your ability to determine a structure because the 1H NMR spectrum seems more simple than expected.  

##### Example \(\PageIndex{3}\)

Using the chemical formula and 1H NMR, determine the structure of the unknown molecule. 

Molecular formula: C6H7N

Unknown molecule 1H NMR spectrum: The ratio is 1:1:2.

Solution

Unknown molecule: .

Thus far, we have not needed to use the J-coupling constants from the splitting patterns, because the constants would have all been very similar of about 7 Hz. However, they can be very useful in determining your final product and ruling out other possibilities. 

##### Example \(\PageIndex{4}\)

Using the chemical formula and the 1H NMR spectrum, determine the structure of the unknown molecule. 

Molecular formula: C8H10O. 

Unknown molecule 1H NMR spectrum: The proton ratio is 2:1:1:6. The coupling constant for the doublet (6.93 ppm) and triplet (6.71 ppm) is 8 Hz.

Solution

DU = 4. Anytime there is a DU of at least 4, it is often an aromatic ring. Each double bond is 1 DU and the ring is 1 DU, so 3(1) + 1 = 4.

To double check this, look to see if there are any protons in the aromatic proton region (6.5 ppm - 8 ppm). This spectrum does in fact have aromatic protons, so there must be an aromatic ring. There is a total of 3 protons in the aromatic region, which means that there are three hydrogens coming of the aromatic ring and three groups coming off the aromatic ring. The coupling constant of 8 Hz indicates that the aromatic protons are ortho to one anther. The piece from this information is . 

For the groups, since there are only two types of aromatic protons, this means that the groups ortho to the hydrogens must be the same. 

The peak at 4.66 ppm is broad and small and integrates to one proton. Broad peaks typically are from exchangeable protons attached to oxygen or nitrogen. Since our molecular formula contains an O, this must be a hydroxyl group (-OH).

The singlet at 2.20 ppm integrates to 6 protons. The most common way to have 6 equivalent protons is that there are two methyl groups with no neighbors. Two methyl groups would be two of the same group and therefore are the groups ortho to the protons on the aromatic ring.  

All of this information yields the unknown molecule structure to be  .

The final example brings in a more complex splitting pattern. 

##### Example \(\PageIndex{5}\)

Using the chemical formula and the 1H NMR spectrum, determine the structure of the unknown molecule. 

Molecular formula: C4H6O. 

Unknown molecule 1H NMR spectrum: The proton ratio is 1:1:1:1:2. The coupling constant for the doublet of doublet of triplets (5.93 ppm) has three coupling constants which are 17 Hz, 10 Hz, and 7 Hz. and triplet (6.71 ppm) is 8 Hz. The doublet of doublets at 5.20 ppm has coupling constants of 10 Hz and 2 Hz and the doublet of doublets at 5.10 ppm has coupling constants of 17 Hz and 2 Hz. The doublet at 3.12 ppm has a coupling constant of 7 Hz. 

Solution

DU = 2. Therefore, there is either a double bond or a ring. If we look at chemical shifts, there are peaks in the double bond region, so the molecule has at least one double bond. 

Another thing to note is that the ratio of protons equals our total number of protons of 6. Therefore, all the protons are accounted for and there is not integration of 3, so this molecule has NO methyl groups. 

The peak out at 10 ppm is an aldehyde proton. Very few peaks show up that far downfield and using the chemical shift table, it indicates that it is an aldehydic proton. An aldehyde contains a carbonyl (C=O), which is our second degree of unsaturation. 

The peak at 3.12 ppm is a methylene (-CH2-) group, since the integration is 2. It is quite far downfield, so it must be near an electron-withdrawing group. So far, there is an aldehyde, which would be an "end" to the molecule much like a methyl group. The fragment piece could be .

This brings us to the double bond region. In total, there are three double bond protons, which means we have a terminal double bond. There is only one way to have a double bond with three protons, but let's consider the splitting. If we combine the double bond with the fragment we have, then our molecule would be . HA is a doublet of doublets. It is split by cis coupling to Hc of 10 Hz and geminal coupling to HB of 2 Hz, which yields a doublet of doublets. HB is a doublet of doublets. It is split by trans coupling to Hc of 17 Hz and geminal coupling to HA of 2 Hz, which yields a doublet of doublets. The doublet of doublet of triplets is Hc. As we just discussed, it couples through cis bonding to HA (10 Hz) and trans to HB (17 Hz). The triplet comes from regular 3-bond coupling to the methylene group, which is J = 7 Hz.  

All of this information yields the unknown molecule structure to be  .

The next section will have problems for you to solve.


## 5.11: Proton NMR problems
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.11%3A_(1H)_NMR_problems

##### Objectives

    
- Solve unknown problems using  1 H NMR spectra and molecular formula. 

##### Note

Helpful resources for solving these types of problems:

1. Degree of Unsaturation Equation

2. Chemical Shift Data Table

3. Coupling Constant Data Table

4. IR Data Table

You may also want to read through some worked problems on how to solve unknown structure determination problems (Section 5.10). 

##### Exercise \(\PageIndex{1}\)

Determine the structure for the unknown molecule with the molecular formula of C5H10O2.

1H NMR: The ratio of protons is 2:3:2:3. J = 7 Hz for all coupling. 

     
    Answer
    
    

    

##### Exercise \(\PageIndex{2}\)

Determine the structure for the unknown molecule with the molecular formula of C5H10O2.

1H NMR: The ratio of protons is 1:1:1:1:3:3. The peak at 9.5 ppm is a singlet. The peak at 2.41 ppm is sextet (J = 7 Hz). The peak at 1.72 ppm is a multiplet (J = 7Hz, 25 Hz). The peak at 1.53 ppm is a multiplet (J = 7 Hz, 25 Hz). The peak at 1.20ppm is a doublet (J = 7 Hz). The peak at 0.95 ppm is a triplet (J = 7 Hz). 

    Answer
    
    

    
Note: The -CH2- protons are diastereotopic, so they show up differently in 1H NMR spectra. 
    

##### Exercise \(\PageIndex{3}\)

Determine the structure for the unknown molecule with the molecular formula of C10H12O2.

1H NMR: The ratio of protons is 5:1:3:3. The peak at 7.5 ppm is a multiplet. The peak at 3.70 ppm is quartet (J = 7 Hz). The peak at 3.58 ppm is a singlet. The peak at 1.48 ppm is a doublet (J = 7 Hz).

    Answer
    
    
 
    

##### Exercise \(\PageIndex{4}\)

Determine the structure for the unknown molecule with the molecular formula of C10H15N.

1H NMR: The ratio of protons is 1:2:2:4:6. The peak at 7.3 ppm is a triplet (J = 2Hz) and the peak at 6.24 ppm is a doublet (J = 2 Hz).

    Answer
    
    

    

##### Exercise \(\PageIndex{5}\)

Determine the structure for the unknown molecule with the molecular formula of C7H14O.

1H NMR: The ratio of protons is 1:3:2:3:2:3. The peak at 4.36 ppm is a triplet of quartets (J = 17 Hz and 7Hz). The peak at 3.37 ppm is a singlet. The peak at 2.04 ppm is a doublet of triplets (J = 17 Hz and 7Hz). The peak at 1.56 ppm is a doublet (J = 7 Hz). The peak at 1.48 ppm is a sextet (J = 7 Hz). The peak at 0.85 ppm is a triplet (J = 7 Hz).

    Answer


## 5.S: Summary
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/05%3A_Proton_Nuclear_Magnetic_Resonance_Spectroscopy_(NMR)/5.S%3A_Summary

## Concepts & Vocabulary

5.1: Chapter Objectives and Preview of Nuclear Magnetic Resonance Spectroscopy

    
- Nuclear magnetic resonance spectroscopy is based on the function of nuclei as they interact with a magnetic field.

5.2 Theory of NMR

    
- Some types of atomic nuclei act as though they spin on their axis similar to the Earth. 
    
- Atomic nuclei with even numbers of protons and neutrons have zero spin and all the other atoms with odd numbers have a non-zero spin.
    
- The magnetic moment of the nucleus acts as a tiny bar magnet. 
    
- In the absence of an external magnetic field, each magnet is randomly oriented. However in the presence of an external magnetic field, the nuclear spins will either align with the magnetic field or oppose it. 
    
- In order for the NMR experiment to work, a spin flip between the energy levels must occur.
    
- The local electronic environment surrounding the nucleus will slightly change the magnetic field experienced by the nucleus, which in turn will cause slight changes in the energy levels.
    
- Hydrogens attached to single or triple bonds are more shielded than alkenyl hydrogens due to position of induced magnetic fields of the electrons. 
    
- Relaxation refers to the phenomenon of nuclei returning to their thermodynamically stable states after being excited to higher energy levels.

5.3 Instrumentation

    
- NMR spectroscopy works by varying the machine’s emitted frequency over a small range while the sample is inside a constant magnetic field.
    
- The magnets used by NMR instruments are superconducting to create the magnetic field range from 6 to 24 T.
    
- A sample is inserted into the NMR probe, which sits in a uniform magnetic field, and is irradiated by radio wave frequency. A detector interprets the results. 

5.4 Types of Protons

    
- There are homotopic, enantiotopic, and diastereotopic protons. 
    
- Homotopic protons are identical protons and will be chemically equivalent. These will show up at the same location in NMR spectroscopy. 
    
- Enantiotopic protons are chemically equivalent. These will show up at the same location in NMR spectroscopy. 
    
- Diastereoptopic protons are different protons and will be chemically nonequivalent. These will show up at different locations in NMR spectroscopy. 

5.5 Chemical Shift

    
- NMR spectra are displayed on a plot that shows the applied field strength increasing from left to right.
    
- The left side of the plot is low-field or downfield and the right side of the plot is high-field or upfield.
    
- The different local chemical environments surrounding any particular nuclei causes them to resonate at slightly different frequencies. This means that nuclei which have different chemical environments will show up in different regions of the NMR plot or spectrum.
    
- Chemical shift is dependent on the applied field of the spectrometer, so TMS is used as a standard in order to use the units parts per million (ppm). This allows scientists to talk about the same peak in the same units regardless of field strength. 
    
- The main "things" that effect the shielding of a nucleus are electronegative of atoms, magnetic anisotropy of pi systems, and hydrogen bonding. 
    
- Electron with-drawing groups can decrease the electron density at the nucleus, deshielding the nucleus, resulting in a larger chemical shift.
    
- The π electrons in a compound, when placed in a magnetic field, will move and generate their own magnetic field. The new magnetic field will have an effect on the shielding of atoms within the field.
    
- Protons that are involved in hydrogen bonding (  i.e.  -OH or -NH) are usually observed over a wide range of chemical shifts since hydrogen bonds are dynamic

5.6 Integration of Proton Spectra

    
- The area of a peak in a  1 H NMR is proportional to the number of hydrogens to which the peak corresponds.
    
- The integration curve appears as a series of steps with the height being proportional to the area of the corresponding absorption peak, and the number of protons responsible for the absorption.
    
- Integration can be used to determine the relative amounts of two or more compounds in a mixed sample.

5.7 Spin-Spin Splitting in Proton NMR spectra

    
- The split peaks (multiplets) arise because the magnetic field experienced by the protons of one group is influenced by the spin arrangements of the protons in an adjacent group.
    
- There is a recognizable pattern which is usually referred to as the n + 1 rule: if a set of hydrogens has n neighboring, non-equivalent hydrogens, it will be split into n + 1 subpeaks.
    
- Splitting occurs primarily between hydrogens that are separated by three bonds.
    
- The spin-spin coupling effect is quantified by the coupling constant,   J  . The coupling constant is simply the difference, expressed in Hz (not ppm), between two adjacent sub-peaks in a split signal.

5.8 More Complex Spin-Spin Splitting Patterns

    
- When a proton is coupled to two different neighboring proton sets with identical or very close coupling constants, the splitting pattern that emerges often appears to follow the simple `  n   + 1 rule` of non-complex splitting.
    
- If the set of protons is coupled to two or more sets of nonequivalent neighbors, the result is complex coupling. 
    
- Complex coupling occurs when the coupling constants are different from each other on the neighboring protons. 
    
- The stronger our magnet is, the more resolution we get in our spectrum. This means a clearer picture to gather more information. 

5.9 Uses of 1H NMR Spectroscopy

    
- Nuclear magnetic resonance imaging (MRI) is an important medical diagnostic tool developed from NMR spectroscopy. 
    
- Scientists use NMR spectroscopy to determine the structure of a molecule. 

## Skills to Master

    
- Skill 5.1 Distinguish between different types of protons in a molecule.  
    
- Skill 5.2 Estimate the chemical shift of protons.
    
- Skill 5.3 Know which protons will be more downfield. 
    
- Skill 5.4 Determine the ratio of different types of protons present in an organic compound.
    
- Skill 5.5 Provide a splitting diagram for a proton. 
    
- Skill 5.6 Predict splitting patterns using a splitting diagram or the n + 1 rule.
    
- Skill 5.7 Interpret complex splitting in a spectrum.
    
- Skill 5.8 Solve unknown structure determination problems with  1 H NMR spectroscopy.
