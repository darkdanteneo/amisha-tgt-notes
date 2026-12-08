# 5: MASS SPECTROMETER SYSTEMS
Source: https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/An_Introduction_to_Mass_Spectrometry_(Van_Bramer)/05%3A_MASS_SPECTROMETER_SYSTEMS


## 5.1: Vacuum System
Source: https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/An_Introduction_to_Mass_Spectrometry_(Van_Bramer)/05%3A_MASS_SPECTROMETER_SYSTEMS/5.01%3A_Vacuum_System

All mass spectrometers operate at very low pressure (high vacuum). This reduces the chance of ions colliding with other molecules in the mass analyzer. Any collision can cause the ions to react, neutralize, scatter, or fragment. All these processes will interfere with the mass spectrum. To minimize collisions, experiments are conducted under high vacuum conditions, typically 10−2 to 10−5 Pa (10−4 to 10−7 torr) depending up on the geometry of the instrument. This high vacuum requires two pumping stages. The first stage is a mechanical pump that provides rough vacuum down to 0.1 Pa (10−3 torr). The second stage uses diffusion pumps or turbomolecular pump s to provide high vacuum. ICR instruments have even higher vacuum requirements and often include a cryogenic pump for a third pumping stage. 

The pumping system is an important part of any mass spectrometer and the control software will allow the user to turn the pumps off and on and monitor the pressure in different parts of the spectrometer.  The pumpdown sequence for turning on a spectrometer starts by operating the roughing pumps to establish the initial vacuum and check for major leaks.  After the roughing pumps get the system down to a pressure of approximately 0.1 Pa the high vacuum pumps are turned on to establish operating pressure.  This sequence is more important with diffusion pumps for the high vacuum system because they do not tolerate atmospheric pressure.

The vacuum system will also include different types of gauges for measuring pressure in different parts of the system.  Thermocouple or convectron gauges are used with the roughing pumps to measure pressure down to 0.01 Pa.  Ion gauges are used to measure high vacuum down to 10-8 Pa but they cannot be used above 0.1 Pa.  To protect the ion gauges and other high voltage electronics the instrument will typically include an interlock system that does not allow power to these components until the roughing pumps have reduced the pressure below a certain threshold. If there is a leak or loss of vacuum the interlock will also turn off power to these systems to protect the components.  The thermocouple gauges are normally located at the entrance to any mechanical pumps and ion gauges are normally located in the source and analyzer regions.  Depending on the ionization method additional pressure gauges may also be used to monitor the ionization system or any collision regions.


## 5.2: Source Region Control
Source: https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/An_Introduction_to_Mass_Spectrometry_(Van_Bramer)/05%3A_MASS_SPECTROMETER_SYSTEMS/5.02%3A_Source_Region_Control

The mass spectrometer system will also include controls for the source region.  These controls will vary depending upon the ionization technique being used for analysis. For GC/MS and LC/MS systems this software will also control the chromatography system. In general, this requires setting parameters that control the temperature of the sample inlet, determine the ionization energy and efficiency along with parameters that control the efficiency of extracting ions from the source region and transferring them into the analyzer region.  These parameters often interact with each other so acquiring spectra with good signal to noise levels requires careful optimization.  Typically, this is done using a reference sample and an automated tuning program.  The automated tuning program allow the user to set some parameters, like the ionization energy, and the software then varies the other parameters, including voltages on the ion extraction lens systems, to get the best signal possible.  The source region for an electrospray mass spectrometer is shown in Figure \(\PageIndex{1}\)

Figure \(\PageIndex{1}\): Electrospray Source

 

The reference sample is often a fluorinated compound used for calibration and tuning since fluorine has a single isotope, which simplifies the spectra, and they have relatively high vapor pressure for their mass.  Perfluorotributylamine and prefluorokerosene are two common reference standards for gas phase samples.  Ultramark 1621, a mixture of fluorinated compounds, is often used for electrospray and FAB.


## 5.3: Mass Analyzer Control
Source: https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/An_Introduction_to_Mass_Spectrometry_(Van_Bramer)/05%3A_MASS_SPECTROMETER_SYSTEMS/5.03%3A_Mass_Analyzer_Control

Control of the mass analyzer requires adjustment of voltages and currents described for the operation of the analyzer and control over voltages on the ion lenses that focus and direct the ions to the detector.  The user will need to set the mass range for the analysis.  The mass range is limited by the design of the instrument and is an important specification.  The range scanned and the speed of the scan are typically adjusted for an experiment.  The mass range should cover the expected range for the analyte but scanning a larger range than needed should be avoided.  Scanning outside the range needed will either slow down the analysis or just results in the collection of background noise.  The scanning speed should be adjusted to balance the speed of the experiment with the signal to noise.  Scanning too fast may distort the spectra and reduce S/N levels.  Scanning too slow is a significant problem with chromatography or other experiments where the signal is transient.  For GC/MS in particular the chromatography peak may only be several seconds wide.  The mass spectrum needs to be acquired quickly enough that the analyte concentration is constant for the entire scan.  If the concentration varies during the scan it will distort the relative intensity of ions collected at different times.

The mass analyzer needs to be tuned to optimize the efficiency of ion transmission and calibrated to determine the mass scale.  This is typically done using a reference sample as part of the tuning process described for the source region.


## 5.4: Detector Control
Source: https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/An_Introduction_to_Mass_Spectrometry_(Van_Bramer)/05%3A_MASS_SPECTROMETER_SYSTEMS/5.04%3A_Detector_Control

Detection of ions is based up on their charge or momentum. For large signals a faraday cup is used to collect ions and measure the current. Older instruments used photographic plates to measure the ion abundance at each mass to charge ratio. Most detectors currently used amplify the ion signal using a collector similar to a photomultiplier tube. These amplifying detectors include: electron multipliers (shown in Figure \(\PageIndex{1}\)), channeltrons and multichannel plates. The gain is controlled by changing the high voltage applied to the detector. A detector is selected for it’s speed, dynamic range, gain, and geometry. Some detectors are sensitive enough to detect single ions. 

Figure \(\PageIndex{1}\): Electron Multiplier.

The mass spectrometer system will include controls for the gain of the detector.  Typically, the gain is adjusted by changing the potential applied to the detector.  These voltages are controlled by the software and care should be taken to balance the sensitivity required for the analysis.  If the gain is set too low, signal will not be detected, if the gain is set too high the signal will include a lot of noise, the response may not be linear, and the detector life will be shortened.

For GC/MS systems it is typical to use a solvent delay so that the detector is turned off at the start of a run.  After the solvent has gone through the system the detector is turned on.  This protects the detector from being overloaded by the signal from the solvent but set the gain high enough to see analytes at very low concentration.


## 5.5: Data System
Source: https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/An_Introduction_to_Mass_Spectrometry_(Van_Bramer)/05%3A_MASS_SPECTROMETER_SYSTEMS/5.05%3A_Data_System

The final component of a mass spectrometer is the data system. This part of the instrument has undergone revolutionary changes. It has evolved from photographic plates and strip chart recorders to data systems that control the instrument, acquire hundreds of spectra in a minute and search tens of thousands of reference spectra to identify an unknown.  Important features of the data system include control over data acquisition and effective data processing.

Critical features for data processing include averaging, subtracting, and deconvolution of spectra.  Figure \(\PageIndex{1}\) shows the background spectra for a mass spectrometer using 70 eV electron ionization.  The peak at 44 m/z corresponds to carbon dioxide. Water (18 m/z), nitrogen (28 m/z), and oxygen (32 m/z) are normally observed if they are included in the mass range scanned by the spectrometer.  The peak at 207 m/z is from a siloxane compound that is commonly observed in mass spectra and is likely caused by the GC septum used for injection.  Other background peaks may be carryover from previous experiments or from the vacuum pump oil.  It is a good idea to be familiar with the background peaks and levels for an instrument since changes in the background often indicate possible problems with the instrument. 

Figure \(\PageIndex{1}\): Background Mass Spectrum. (Copyright; Van Bramer via MestReC)

 

The data processing software for the system can be used to reduce the background signal in mass spectrum. Figure \(\PageIndex{2}\) shows two mass spectra from the same time in the chromatogram.  The top spectrum is the raw data from the spectrometer.  In the bottom spectrum the background signal was subtracted.  The background peaks at 77 m/z and 207 m/z are removed and a large number of smaller peaks are also eliminated.

 

Figure \(\PageIndex{2}\): Demonstration of background subtraction in mass spectrum. (Copyright; Van Bramer via MestReC)

 

Another important data processing feature is shown in Figure \(\PageIndex{3}\).  This figure shows data for the analysis of caffeine by GC/MS.  The top trace is the total ion chromatogram – the sum of the intensity for all masses as a function of time.  The bottom trace is the extracted ion chromatograph that only shows the intensity of the 194 m/z signal as a function of time.  Since caffeine is the only compound with an ion observed at 194 m/z this is the only peak in the chromatogram.  This chromatogram shows a significant reduction in the background noise. This chromatogram was extracted from a full scan at each time in the chromatogram.  It is also possible to set up the spectrometer to only monitor a single ion, this is called selective ion monitoring and the technique can significantly enhance the sensitivity of a mass spectrum analysis.

 

Figure \(\PageIndex{3}\): Comparison of total ion chromatagram (top) and the extracted ion chromatagram for 194 m/z (bottom). (Copyright; Van Bramer via source)

 

The final data processing technique for discussion here is database searching.  Figure \(\PageIndex{4}\) shows the library search results using NIST MS Search 2.0 for the caffeine peak at 8.54 minutes in the chromatogram.  After sending the mass spectrum to the search routine, the program displays likely matches and shows the reference spectra for easy comparison.  Search routines like this make it possible to compare an unknown with a large database of target compounds for quick identification.

Figure \(\PageIndex{4}\): Mass Spectra search results for caffeine, the red trace on the top is the experimental data the blue trace on the bottom is the reference spectrum from the NIST MS database. (Copyright; Van Bramer via NIST MS Search 2.0)
