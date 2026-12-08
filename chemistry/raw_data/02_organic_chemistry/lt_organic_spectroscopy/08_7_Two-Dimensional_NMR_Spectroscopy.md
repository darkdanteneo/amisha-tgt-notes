# 7: Two-Dimensional NMR Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy


## 7.1: Chapter Objectives and Preview of Correlation NMR Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.01%3A_Chapter_Objectives_and_Preview_of_Correlation_NMR_Spectroscopy

## Chapter Objectives and Preview Correlation NMR Spectroscopy; 2-D NMR

##### Learning Objectives

After completing this chapter, you should be able to

    
- fulfill all of the detailed objectives listed under each individual section.
    
- solve road-map problems which may require the interpretation of 2D NMR spectra in addition to other spectral data.
    
- define, and use in context, the key terms introduced in this chapter.

In Section 5 and Section 6, the focus was on one-dimensional (1D) techniques to elucidate structures of organic molecules. Complex molecules like polymers or biomolecules can be hard to elucidate solely with proton and carbon NMR, which while powerful techniques don't quite solve the entire picture. This is where correlation NMR spectroscopy can be used and many of these experiments are two-dimensional (2D) techniques. While there are many correlation NMR spectroscopy experiments that can be run, this chapter will focus on the more common ones to be used.


## 7.2: Theory
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.02%3A_Theory

##### Learning Objectives

    
- Learn the difference between 1-D and 2-D NMR spectroscopy

In 1971, Jean Jeener introduced the two dimensional variation of NMR spectroscopy. Since then, scientists have applied the concept to develop the many techniques of two-dimensional (2-D) NMR. Correlation itself is not a new concept in NMR. In 1H NMR spectroscopy, the splitting of resonances indicates that groups were "correlated" to each other due to the spins within each group. Spin-spin splitting gives information about the neighboring nuclei and in the case of 1H NMR, it was how many neighboring hydrogens there were in the molecule. This coupling of hydrogens will be one type of coupling 2-D NMR will consider. The use of 2-D NMR allows for better resolution in signals that normally overlap in 1-D NMR. 

All the basic NMR theory for 1-D NMR still applies. In 1-D Fourier transform NMR, a magnetic field is applied to a sample, which is then hit with a series of pulsed radiofrequency (rf), as seen in the pulse sequence below. The Fourier transform of the outgoing signal results in a 1-D spectra as a function chemical shift.

Two-dimensional NMR adds additional experimental variables and thus introducing a second dimension to the resulting spectrum. A simple 2-D experiment pulse sequence consists of a relaxation delay, a pulse, a variable time interval (t1), a second pulse, and acquisition (t2). The pulse sequence is repeated many times while varying the length of  time (t1) the system is allowed to evolve during the first pulse. In 2-D experiments, the signal detected during acquisition is a function of acquisition time (t2), which has been modulated as a function of the time interval (t1). This means that magnetization evolves around one frequency during t1 and a different frequency during t2. The output once Fourier transformed is a 2-D spectrum with two axes. One axis (v2) represents the nucleus detected during acquisition (t2), while the other axis (v1) can represent the same nucleus or a different nucleus. With two axes, it leads to cross peaks along a diagonal connecting coupled nuclei. Due to the nature of how the experiment is run, magnetization is redistributed equally in both directions (just like spin-spin coupling), the cross peaks will be symmetrically disposed about the diagonal. 

## References

Silverstein, R.M, Webster, F.X, and Kiemle D.J. Spectrometric Identification of Organic Compounds. 7th ed. John Wiley & Sons, Inc. 2005.


## 7.3: Two Dimensional Homonuclear NMR Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.03%3A_Two_Dimensional_Homonuclear_Spectroscopy

##### Learning Objectives

    
- Understand what correlation spectroscopy is and why it is used
    
- Learn about different types of homonuclear 2-D NMR spectroscopy

The previous sections have discussed one-dimensional NMR techniques, but for particularly complicated molecules it is hard to get the full picture of what is happening. Two-dimensional NMR spectra provide more information about a molecule than one-dimensional NMR spectra in these situations. In this section, homonuclear 2-D NMR spectroscopy is going to be considered and what is meant by homonuclear is looking at the correlation of the same nuclei in a molecule.

### Correlation Spectroscopy (COSY) 

The most basic form of 2-D NMR is the COSY (COrrelation SpectroscopY) experiment. This experiment looks at 1H coupling to 1H through bonds typically 3 bonds away. It relies on the J-coupling to provide spin-spin correlation to indicate which protons are close to each other on the cross peak. In a 1H-1H COSY experiment, the pulse sequence consists of proton pulses separated by the required evolution period (t1), and the acquisition period (t2). The evolution period is systematically incremented during the repeated pulse sequences. Specifically, it consists of a 90o RF pulse followed by an evolution time and an additional 90o pulse (shown below). The resulting oscillating magnetization (symbolized by decaying the sinusoidal curve) is then acquired during t2. 

A COSY takes a 1-D 1H NMR and spreads it across two dimensions, which means the peaks are spread out into an array. The spectra of COSY give rise to cross peaks (off diagonal) for all protons that have spin-spin coupling. This means that the peaks off the diagonal are coupled protons. The purpose of a COSY is to determine which protons are coupled to what other protons in the molecule through bonds. In the example below, you will use a simpler molecule, propyl acetate, to understand how to read a COSY and what information you can glean from it. 

##### Example \(\PageIndex{1}\)

The COSY spectrum for propyl acetate is below: 

Assign all of the correlations for propyl acetate and indicate the coupling as geminal, vicinal, or long range. 

###### Solution

The structure of propyl acetate 

From the chapter on 1-D 1H NMR spectroscopy, the methyl group attached to the carbonyl will be a singlet. It does not have any neighboring carbons to couple with. The other hydrogens will have coupling neighbors, so while you may only need 1-D 1H NMR to correlate the coupling hydrogens, this knowledge will help flesh out how to read a COSY. 

First, the COSY is set out in an array and spread across two dimensions. The peaks are displayed on the axis. In the above spectrum, it is the same proton spectrum for propyl acetate on each of the axis because it is a homonuclear experiment where you look at the same nuclei. The peaks are then plotted against each other. There peak at 3.9 ppm on both axis, so there is a data point at (3.9, 3.9). This is repeated with all the peaks, which ends up being a diagonal. This information along the diagonal is the same information from the 1-D 1H NMR.

The points of interest are those not along the diagonal or the cross peaks. These peaks inform about which hydrogens are coupled to what other hydrogens. There is a cross peak at (0.9, 1.6). There is also a cross peak at (1.6, 0.9) because these protons are coupled to each other and if you recall coupling is reciprocal. The peak at 0.9 ppm corresponds to the methyl group with a neighboring -CH2- and the 1.6 ppm peak is the -CH2- with the neighboring methyl group. However, the peak at 1.6 ppm has another cross peak (1.6, 3.9), which indicates that it is also coupled to the -CH2- on the other side. And of course, there is a cross peak at (3.9, 1.6) since the coupling goes both ways.

All the cross peaks have now been identified and the bonding between these hydrogens is all vicinal coupling.  

### Total Correlation Spectroscopy (TOCSY)

The next type of 1H to 1H correlation spectroscopy is TOtal Correlation SpectroscopY (TOCSY). In this type of coupling, the information obtained creates correlations between all protons within a given spin system. A molecule can have just one spin system or hundreds in more complex systems. The goal in TOCSY is to transfer the magnetization beyond directly coupled spins. This is not just looking at geminal and vicinal correlations as in COSY, but the entire spin system. The pulse sequence is similar to COSY, but in TOCSY, a mixing period is added to the pulse sequence. This allows the magnetization to be relayed from one spin to its neighbor to its neighbor throughout the entire spin system. The longer this mixing period, the further out the transfer of magnetization can travel with the goal being the entire spin system. The spectra of TOCSY give rise to cross peaks for all protons that are part of a coupled spin network. TOCSY spectra display the entire chain of protons, each coupled to the next. 

##### Example \(\PageIndex{2}\)

Below is the TOCSY of propyl acetate:

Does what you know of the structure of propyl acetate match what the TOCSY is indicating?

###### Solution

YES! Remember that TOCSY tells information about the entire spin system. As a reminder, a spin system includes nuclei where spin-spin interaction exists between them. In propyl acetate, this is the chain where the hydrogens are coupled. Just like in COSY, the peaks that show up along the diagonal in a TOCSY is the same information as a 1H NMR spectrum and it is the cross peaks that inform about the chain of connection. The peak at 2.0 ppm has no cross peaks since it is a methyl group with no neighboring hydrogens. The other peaks are much more interesting. There is a cross peak at (0.9, 1.6) just like in COSY. This is because those protons are coupled to each other. There is also a cross peak at (1.6, 0.9) again because the reciprocality of how coupling works. However, there is a new cross (0.9, 3.9) because the methylene at 3.9 ppm is coupled to the methylene at 1.6 ppm. For the 1.6 ppm methylene, there are two cross peaks (1.6, 0.9) and (1.6, 3.9) like in COSY because it is coupled to those protons. Then in the 3.9 ppm methylene, there is again two cross peaks (3.9, 0.9), which is new from COSY and (3.9, 1.6), which was the same as COSY. The cross peak (3.9, 0.9) appears for the same reason the cross peak (0.9, 3.9) appeared when looking at the 0.9 ppm peak because the methylene at 1.6 ppm is coupled to the 0.9 ppm methyl group. The TOCSY does corroborate what we know about the connectivity of  propyl acetate.

### Nuclear Overhauser Effect (NOE) Correlation Spectroscopy

Thus far, only the coupling of nuclei through bonds has been considered. In this type of coupling, the magnetization of nuclei affect those closely bound to them through the electrons that make up those bonds. This is not the only type of coupling that occurs. Coupling directly between nuclei that are in close spatial proximity to each other also occurs. This is called the Nuclear Overhauser Effect (NOE), and it arises when the spin relaxation of nuclei A is felt by nearby nuclei B, stimulating a corresponding change in magnetization in B. In a typical NMR spectrum, the interference of electrons makes this coupling undetectable. However, a sample can be decoupled to “neutralize” the bond coupling through electrons, allowing the space coupling of the NOE to be detected. This is called NOESY (Nuclear Overhouser Effect SpectroscopY) and is another type of homonuclear NMR. The purpose of NOESY is to determine which signals arise from protons athar are close to each other in space, even if they are not bonded. NOESY can be very useful for looking at stereochemistry and 3-D structure. 

Like COSY, the first step is a 90o pulse followed by a variable evolution time. Unlike COSY, however, pulse two actually consists of two 90 degree pulses separated by a short delay. The first pulse converts the bulk magnetization from the transverse plane to the z-plane, eliminating the effect of electron-aided bond coupling. Then, during the ττm, there is cross relaxation between spatially adjacent nuclei. Finally, the last 90 degree pulse converts the space coupling of nuclei into an observable transverse magnetization, which can be detected during t2.The pulse sequence for a NOESY NMR experiment is depicted below.

Just like in COSY, the peaks that show up along the diagonal in a NOESY is the same information as a 1H NMR spectrum and it is the cross peaks that inform about the through space relationships. The cross peaks correlate the spin of one nuclei to that illuminated by the source spin (other nuclei) if nearby. In the example below, you will use a simpler molecule, propyl acetate, to understand how to read a NOESY and what information you can glean from it. 

##### Example \(\PageIndex{3}\)

Lactide is a product of the fermentation of corn and soybeans; it can be polymerized to make a sort of brittle plastic, PLA. PLA is used for food packaging because it can be composted in industrial and municipal waste management sites. However, there are three isomers of lactide (D-lactide, L-lactide, and Rac-lactide). L-lactide and Rac-lactide are depicted below: 

Using the spectral data, do you have L-lactide, or rac-lactide? 

1H NMR: 

NOESY: 

 

###### Solution

rac-Lactide is the diastereomer L-lactide (or D-lactide). It has different physical properties, including different NMR spectra. We could carefully compare the spectrum below to reported spectra for rac-LA and L-LA (or D-LA) to see which isomer we have. On the other hand, we could just look at the NOESY spectrum. In rac-LA, the methyl on one end of the molecule is on the same face of the ring as the hydrogen on the other end. NOESY would allow us to see that through-space relationship. We wouldn't see it in L-LA or D-LA, since the two methyl groups are on the same face. Just like in a COSY spectrum, all of the peaks that show up along the diagonal of a NOESY spectrum are simply the ones we would see in a regular 1H spectrum. The peaks that show up off the diagonal tell us about through-space relationships. In this case, the relationship between the methyl hydrogen and the alpha hydrogen suggest we have a sample of rac-LA.

##### Exercise \(\PageIndex{1}\)

The magnetic effect of which type of particle must be removed from an NMR experiment in order to observe an NOE?

    Answer
    
    
Electrons. 
    

##### Exercise \(\PageIndex{2}\)

What type of information do you get from: 

    
- COSY?
    
- NOESY?
    
- TOCSY?

    Answer
    
    
1. COSY gives information on which spins are coupled to each other through bonds.

    
2. NOESY determines which signals arise from protons that are close to each other in space, even if not bonded. 

    
3. TOCSY creates correlations between all the protons within a spin system (not just geminal and vicinal coupling as in COSY).
    

##### Exercise \(\PageIndex{3}\)

The following COSY spectrum is for an isomer of dinitrobenzene. Which isomer is it?

    Answer
    
    
: meta isomer
    

## References 

Silverstein, R.M, Webster, F.X, and Kiemle D.J. Spectrometric Identification of Organic Compounds. 7th ed. John Wiley & Sons, Inc. 2005.

https://chem.libretexts.org/Bookshel...R_Introduction


## 7.4: Two Dimensional Heteronuclear NMR Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.04%3A_Two_Dimensional_Heteronuclear_NMR_Spectroscopy

##### Learning Objectives

    
- Understand what HSQC is and when to use it
    
- Understand what HMBC is and when to use it

The previous section discussed the correlation of 1H to 1H, but those are not the only NMR active nuclei in a molecule. Heteronculear 2-D NMR is the correlation between different nuclei, such as a 1H to 13C and heteronuclear 2-D NMR is especially important in biological chemistry, especially in the elucidation of the three-dimensional structure of proteins.

### Heteronuclear Single Quantum Coherence

Hetereonuclear Single Quantum Coherence (HSQC) is used to determine the proton to carbon or heteroatom (often nitrogen) single bond correlations. It is also known as heteronuclear multiple quantum coherence (HMQC). While the DEPT may give the same information for 13C to 1H correlations, HSQC is more sensitive, therefore, it may be more adventageous to use this type of experiment in complex situations. In an HSQC experiment, polarization is transferred from a 1H nuclei to a neighboring heteroatom (13C or 15N). This polaraization is then transferred back to the 1H nuclei. The signal from the 1H nuclei is recorded. The pulse sequence for a typical HSQC experiment is detailed below involving 1H and 15N nuclei.

In an HSQC spectrum, a 13C or heteroatom spectrum is displayed on one axis and a 1H spectrum is displayed on the other axis. Cross-peaks show which proton is attached to which carbon or heteroatom. The purpose of a HSQC is to determine which protons are coupled to what other specific carbon or heteroatom in the molecule through bonds. 

##### Example \(\PageIndex{1}\)

The HSQC of propyl acetate is below: 

Assign which hydrogens are attached to which carbons.

###### Solution

An HSQC experiment spreads things out into two dimensions just like the homonuclear experiments did in the previous section. Looking along the x axis, we the 1H NMR spectrum and along the y axis we see the 13C NMR spectrum displayed. The peak at 171 ppm in the 13C has no cross peak. This means that this carbon does not have any hydrogens attached, therefore, this is our carbonyl carbon. The peak at 77 ppm is residual solvent, in this case CDCl3. The cross peak at (3.9, 66) is a methylene attached to a carbon that is attached to an electron-withdrawing group. If you look at a 13C data table, then you can see where different carbon groups show up. In propyl acetate, oxygen is the most electron withdrawing group, so the piece we have at this cross peak is -CH2-O. The cross peak at (2.0, 21.8) is the methyl group that has no coupling neighboring hydrogens. The next cross peak at (1.6, 20.8) is a methylene group, The final cross peak is (0.9, 10.2) is a methyl group. 

Another example HSCQ spectrum from ubiquitin is shown below.

1H15N HSQC spectrum of ubiquitin

Notice the greater clarity of spectra of the HSQC experiment. This is a strong advantage of heteronuclear NMR. In this diagram, each peak corresponds to a cross peak, showing coupling between sets of 1H and 15N nuclei. Each peak represents the 15N—1H of a unique amino acid along the backbone of the amino acid.

### Heteronuclear Multiple Bond Correlation (HMBC) 

Hetereonuclear Multiple Bond Correlation (HMBC) is used to determine long range 1H to 13C connectivity. This experiment gives the correlation between 1H and 13C when separated by two, three, and even four (if through a conjugated system) bonds away. In an HSQC experiment, direct one bond correlations are suppressed as part of the sequence and like HSQC is proton detected. The time delay in the pulse sequence can be optimized for different coupling constants, J. The signal from the 1H nuclei is recorded. The spectra of HSQC give rise to cross peaks that correlate one nuclei to another. These correlations help determine which protons are coupled to what other specific heteroatom more than one bond away.

##### Example \(\PageIndex{2}\)

Below is the HMBC of propyl acetate: 

Does the HMBC corroborate with the structure of propyl acetate? 

###### Solution

Yes! While propyl acetate is a simpler structure than typically analyzed by 2D NMR spectroscopy, it helps illuminate how to read the spectra and what information to gather from it. By using the HSQC (above), we already know which hydrogen(s) are directly attached to which carbons. The cross peaks here indicate what other carbons are attached beyond one bond away. Below is propyl acetate with the atoms labeled: 

Focus on a column from one hydrogen peak. If we start with the 0.9 ppm methyl group (6), there are two cross peaks in the column (09., 20.8) and (0.9, 65.9). These correspond to a methylene group (5) and the methylene group attached to the oxygen (4). If we move the the methylene (5) at 1.6 ppm, then it has two cross peaks that correspond to C6 and C4. The methyl (1) at 2 ppm has not shown any correlations in previous spectra, but in HMBC there is a cross peak. The methyl (1) is attached to the carbonyl carbon (2). Finally, the methylene at 3.9 ppm has 3 cross peaks. It shows that it is connected through bonds to a methyl (6), a methylene (5), and the carbonyl carbon (2). All of this does match the structure for propyl acetate. 

##### Exercise \(\PageIndex{1}\)

Analyze the data to determine which of the two isomers (below) we are dealing with.

 or 

    Answer
    
    

    

##### Exercise \(\PageIndex{2}\)

What type of information do you get from: 

    
- HSQC?
    
- HMBC?

    Answer
    
    
1. HSQC determines the proton-carbon single bond correlations. It could also be other heteroatoms to hydrogen single bonds. 

    
2. HMBC gives the correlations between carbon and hydrogen separated by 2 to 4 bonds away. This gives more information about connectivity within the molecule. 
    

## References  

Silverstein, R.M, Webster, F.X, and Kiemle D.J. Spectrometric Identification of Organic Compounds. 7th ed. John Wiley & Sons, Inc. 2005.


## 7.5: Uses for 2-D NMR Spectroscopy
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.05%3A_Uses_for_2-D_NMR_Spectroscopy

##### Learning Objectives

    
- Learn in what instances scientists use 2-D NMR
    
- Understand practical applications of 2-D NMR

It has been previously mentioned in this chapter that the major advantage for using 2-D NMR over 1-D NMR is the ability to distinguish between overlapping signals that exist in larger molecules. 2-D NMR is incredibly important in biological and polymer chemistry to elucidate te three-dimensional structure of these large macromolecules. In these cases, HSQC can be used to determine the profile of metabolites in low concentrations (microMolar) accurately. TOCSY has been utilized to show changes in tumor cells and identify biomarkers associated with these cells. Molecular dynamics can be studied using 2-D NMR spectroscopy to map the molecule's internal mobility patterns. With molecular dynamics the loose ends of proteins can be studied and elucidated to learn more about the flexible surface areas often lost in other methods. 2D NMR has many more applications beyond protein NMR, including characterization of pharmaceuticals, temperature dependence of carbohydrate conformations, and metabolomics, to just name a few.

2-D NMR is often used in metabolic profiling like in the example below. This is due to the fact that NMR is not a destructive analysis, quantitative, reproducible and gives a lot of information about the sample. 

Using TOCSY, this particular study compared the global metabolic profiles of urine obtained from two types of mice, specifically of wild-type and a knockout.  Both 1-D and 2-D NMR experiments were run to determine if statistical differences between the techniques, especially when looking at low abundance metabolites. Both 1-D and 2-D NMR data could differentiate between the two types of mice, but only the 2-D data could be used to show statistically relevant changes in the low abundance metabolites. The con of 2-D NMR data is that it takes longer to obtain the data compared to 1-D NMR data collection, however, the data obtained resulted in a more meaningful and comprehensive metabolic profile, aided in metabolite identifications, and minimized ambiguities in peak assignments.2 This is just one example of how 2-D NMR has been applied. 

## References

1. https://www.news-medical.net/life-sc...lications.aspx; Accessed July 29, 2022.

2. J. Proteome Res. 2008, 7, 2, 630–639 Publication Date:December 15, 2007 https://doi.org/10.1021/pr700594s


## 7.6: Interpreting 2-D NMR Spectra
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.06%3A_Interpreting_2-D_NMR_Spectra

##### Learning Objectives

    
- understand how to analyze the different 2-D spectra and what information you can gather from each.
    
- determine the structure of an unknown molecule using different types of NMR spectroscopy.

This page is devoted to explaining solved structure elucidation problems using different types of 1-D and 2-D NMR spectra to help guide you through different scenarios. The first scenario involves analyzing different types of NMR spectra to determine if you made the desired product. 

##### Example \(\PageIndex{1}\)

Did you synthesize menthyl anthranilate? The spectra were taken in DMSO-d6. Use the spectra to determine whether the product desired was made. 

1H: 

COSY: 

 

13C: 

DEPT-135: 

HMBC: 

 

###### Solution

With this example, we have the advantage to knowing what our structure is. It would be helpful to look up what menthyl anthranilate's structure is to start before moving on. 

Menthyl Anthranilate:   

Atoms Numbered in Menthyl Anthranilate: 

Step 1: Characterization of the peaks in 1H NMR spectrum by considering chemical shift, integration, spin-spin splitting, and coupling constants. Remember if protons are coupled to each other, they will have the same coupling constant, J. 

The deuterated solvent is DMSO and the peak for residual solvent appears at 2.50 ppm, which is why this peak is missing integration. The peak at 0.7 ppm is the methyl group at position 7 on the numbered structure. The integration is 3 and there is no other peak that will have that integration. The next peak at 0.9 ppm are the other methyl groups labeled 9 and 10. Both of these peaks are doublets, which correlates to them having one neighboring hydrogen (positions 6 and 8) and this is the case for both. The next three peaks to come all integrate to 2 protons, which will correspond to positions 1, 2, and 5. The hydrogens at position 5 will be the furthest downfield since it is closest to an electron-withdrawing group. Remember, the closer the hydrogen is to an electron-withdrawing group, the more the magnetic field surrounding the hydrogen is influenced. The peak at 4.8 ppm is H4. It is directly attached to an electron-withdrawing group and it integrates to 1H. The broad peak at 3.4 ppm corresponds to the NH2. Broad peaks in NMR often correspond to an averaging and do not show spin-spin splitting. In this case, the hydrogens attached to nitrogen are exchangeable leading to an averaging of "seeing" a different H spin state depending on if an H is attached or not. The peaks in the 6.5 to 8.0 ppm range are the aromatic protons. COSY will help identify the peaks that were not labeled specifically in the 1H spectrum. 

Step 2: Even with the COSY, it is difficult to completely elucidate the structure. The cross peaks in the 6.5-8.0 ppm range are all protons that are part of an aromatic ring. The correlations are indicating that the two groups coming off the ring will be ortho to each other. The correlations indicate that the peak at 7.7 ppm has two other neighbors, which leads to the doublet of doublets. This is the same for the peak at 6.6 ppm, which is also a doublet of doublets. The 7.2 ppm peak is a triplet of doublets, so a total of 3 neighbors and there are 3 cross peaks to confirm this. The peak at 6.5 ppm is also a triplet of doublets and has 3 cross peaks. The only way this pattern can occur is to have ortho groups coming off the aromatic ring. The next protons that can be used to help elucidate the structure come from the peak at 4.8 ppm. This is the methine group attached to the oxygen at C4. The cross peak at (4.8, 1.1) is a methylene group (C5) attached to C4. The cross peak at (4.8, 1.5) indicates a correlation to another methylene group (possibly C2). The cross peak at (4.8, 1.9) is a correlation to another methine group (C3). The peak at 0.9 ppm is a methyl group. The cross peaks of this methyl group indicate that it is attached to a methine group (C6). The remaining correlations are difficult to decipher since it is squished into a small region with overlapping cross peaks. 

Step 3: 13C NMR analysis is a necessary step in full structural characterization. However, ¹³C NMR alone does not provide enough information to assign the carbons in the molecule. It can be used to confirm the number of carbons in the molecule and this is where DEPT or 2-D NMR will assist. The 13C spectrum above does indeed show all seventeen carbons. The group of peaks around 40 ppm is DMSO-d6, so will not be counted towards the seventeen. However, the peak at 41 ppm is one of the seventeen total carbons. 

Step 4: DEPT will tell what kinds of carbons do we have in the molecule. There are three quaternary carbons (absent from the DEPT spectrum compared to the 13C spectrum), three methylene groups (negative peaks), and eleven methine and methyl groups. 

Step 5: In the HMBC, there are cross peaks that extend to our carbonyl at 167 ppm. These cross peaks indicate that the carbonyl is attached to the aromatic ring just as we can see in the structure. It also shows that there is a correlation between the carbonyl carbon and the methine attached to the oxygen, this confirms the ester functionality. The two other quaternary carbons (152 ppm and 110 ppm) also have cross peaks indicating connection as part of the aromatic ring. Because the carbon spectrum is a wider range, it spreads out the cross peaks and there is less overlap and it is easier to analyze each cross peak. As this is done, each one confirms that the structure is indeed menthyl anthranilate. 

This process can be used for known and unknown structure elucidation. You can also see that in more complicated molecules, multiple spectra help shine light on all parts of the molecule. 

This next example show how you attempt to determine an unknown structure from molecular formula and different types of 1-D and 2-D NMR spectra. 

##### Example \(\PageIndex{2}\)

Identify the compound C8H10 from the spectra below. The sample was dissolved in CDCl3. 

1H: 

Note: The peak at 0 ppm is TMS and the peak at 1.5 ppm is water. These can be disregarded in analysis.

COSY: 

13C: 

HSQC: 

HMBC: 

###### Solution

Degrees of unsaturation = 4.

1H NMR spectrum: At 1.2 ppm there is a triplet that integrates to 3H. This means the fragment must be -CH2-CH3. The peak at 2.67 ppm is a quartet that integrates to 2H, so this is also a -CH2-CH3. The multiplet at 7.2 ppm that integrates to 4.6 is in the aromatic region and with a degree of unsaturation of 4, these are most likely 5 aromatic protons. 

COSY: The COSY corroborates with the fragment of a methylene coupling to a methyl group. This information was determined from the two cross peaks: (1.2, 2.67) and (2.67, 1.2). Coupling is reciprocal, so it makes sense that there is symmetry with the coupling. The aromatic region protons do not couple beyond that system itself. 

13C: The 13C indicates that there are 6 different types of carbon nuclei. This means there must be some symmetry within the carbons since there should be a total of 8. The peak at 76 ppm is CDCl3. 

HSQC: The first cross peak (1.2, 15) corresponds to the methyl group. The next cross peak (2.4, 29) corresponds to the methylene group. The final cross peaks (7.27, 125), (7.27, 128), and (7.27, 128.4) all correspond to the aromatic protons. These carbons are also in the double bond region. There is no cross peak for the carbon at 144 ppm, so this carbon must not have any hydrogens attached to it. 

HMBC: Cross peak (1.2, 29) indicates that the methyl group is attached to the methylene group carbon. The cross peak at (2.4, 15) is the reciprocity of this correlation. The methyl hydrogens also have a cross peak at (1.2, 144), so the methylene must be attached to that carbon. When looking down the column for the methylene, there is a cross peak to corroborate this as well as a cross peak at (2.4, 128). This indicates that beyond its attachment to the quarternary carbon is the aromatic system. The cross peaks under the 7.2 ppm peak confirm this. 

Final structure:


## 7.7: 2-D NMR Problems
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.07%3A_2-D_NMR_Problems

##### Learning Objectives

    
- Solve unknown problems using a variety of spectra and the molecular formula.

##### Exercise \(\PageIndex{1}\)

Propose a structure using the spectral data below for C10H14O. Note: You may need to check for solvent peaks. This sample was dissolved in CDCl3. 

IR: 

1H: 

COSY: 

NOESY: 

13C: 

HSQC: 

HMBC: 

    Answer
    
    

    

##### Exercise \(\PageIndex{2}\)

Present an analysis of the following data and propose a structure.

MW: 131 amu

The full 1H NMR spectrum in D2O:

An expansion:

13C NMR:

COSY:

HMBC:

    Answer
    
    
 
    

##### Example \(\PageIndex{3}\)

Propose a structure using the spectral data below for C10H14O. Note: You may need to check for solvent peaks. This sample was dissolved in CDCl3.

Mass Spectrum: 

1H: 

COSY: 

13C: 

HSQC: 

HMBC: 

###### Solution


## 7.S: Summary
Source: https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Introduction_to_Organic_Spectroscopy/07%3A_Two-Dimensional_NMR_Spectroscopy/7.S%3A_Summary

7.1: Chapter Objectives and Preview of Correlation NMR Spectroscopy

    
- Complex molecules can be hard to elucidate solely with 1-D NMR because it doesn't quite solve the entire picture. This is where correlation NMR spectroscopy can be used.

7.2 Theory

    
- The splitting of resonances indicates that groups were "correlated" to each other due to the spins within each group.
    
- A simple 2-D experiment pulse sequence consists of a relaxation delay, a pulse, a variable time interval ( t 1  ), a second pulse, and acquisition ( t 2  ).
    
- In 2-D experiments, the signal detected during acquisition is a function of acquisition time ( t 2  ), which has been modulated as a function of the time interval ( t 1  ). This means that magnetization evolves around one frequency during  t 1   and a different frequency during  t 2  .
    
- The output once Fourier transformed is a 2-D spectrum with two axes.
    
- One axis ( v 2  ) represents the nucleus detected during acquisition ( t 2  ), while the other axis (v1) can represent the same nucleus or a different nucleus.
    
- With two axes, it leads to cross peaks along a diagonal connecting coupled nuclei.

7.3 Two Dimensional Homonuclear NMR Spectroscopy

    
- Homonuclear 2-D NMR spectroscopy is looking at the correlation of the same nuclei in a molecule.
    
- COSY looks at  1 H coupling to  1 H through bonds typically 3 bonds away and relies on the J-coupling to provide spin-spin correlation to indicate which protons are close to each other. 
    
- TOCSY obtains correlations between all protons within a given spin system and begin to chain together fragments of a molecule.
    
- A molecule can have just one spin system or hundreds in more complex systems. 
    
- The goal in TOCSY is to transfer the magnetization beyond directly coupled spins.
    
- NOESY determines which signals arise from protons athar are close to each other in space, even if they are not bonded.

7.4 Two Dimensional Heteronuclear NMR Spectroscopy

    
- Heteronculear 2-D NMR is the correlation between different nuclei, such as a  1 H to  13 C.
    
- HSQC is used to determine the proton to carbon or heteroatom (often nitrogen) single bond correlations. 
    
- The purpose of a HSQC is to determine which protons are coupled to what other specific carbon or heteroatom in the molecule through bonds.
    
- HMBC is used to determine long range  1 H to  13 C connectivity. 
    
- HMBC gives the correlation between  1 H and  13 C when separated by two, three, and even four (if through a conjugated system) bonds away.

7.5 Uses of 2-DNMR Spectroscopy

    
- Complex structure elucidation often requires 2-D NMR spectroscopy. 
    
- HSQC can be used to determine the profile of metabolites in low concentrations (microMolar) accurately.
    
- TOCSY has been utilized to show changes in tumor cells and identify biomarkers associated with these cells.
    
- Molecular dynamics can be studied using 2-D NMR spectroscopy to map the molecule's internal mobility patterns.

## Skills to Master 

    
- Skill 7.1 Distinguish between 1-D and 2-D techniques.  
    
- Skill 7.2 Learn to read COSY, TOCSY, NOESY, HSQC, HMBC spectra.
    
- Skill 7.3 Know what type of experiment to use to gain the information needed. 
    
- Skill 7.4 Understand applications of 2-D NMR spectroscopy.
    
- Skill 7.5 Solve unknown structure determination problems with 2-D spectroscopy.
