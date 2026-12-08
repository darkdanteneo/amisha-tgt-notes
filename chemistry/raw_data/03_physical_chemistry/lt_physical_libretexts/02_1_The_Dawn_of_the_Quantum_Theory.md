# 1: The Dawn of the Quantum Theory
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory


## 1.1: Blackbody Radiation Cannot Be Explained Classically
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.01%3A_Blackbody_Radiation_Cannot_Be_Explained_Classically

One experimental phenomenon that could not be adequately explained by classical physics was blackbody radiation. Objectives for this section include

    
- Be familiar with black-body radiators
    
- Apply Stefan-Boltzmann’s Law to estimate total light output from a radiator
    
- Apply Wien’s Displacement Law to estimate the peak wavelength (or frequency) of the output from a black body radiator
    
- Understand the Rayleigh-Jeans Law and how it fails to properly model black-body radiation

All normal matter at temperatures above absolute zero emits electromagnetic radiation, which represents a conversion of a body's internal thermal energy into electromagnetic energy, and is therefore called thermal radiation. Conversely, all normal matter absorbs electromagnetic radiation to some degree. An object that absorbs ALL radiation falling on it, at all wavelengths, is called a blackbody. When a blackbody is at a uniform temperature, its emission has a characteristic frequency distribution that depends on the temperature. This emission is called blackbody radiation.

A room temperature blackbody appears black, as most of the energy it radiates is infra-red and cannot be perceived by the human eye. Because the human eye cannot perceive light waves at lower frequencies, a black body, viewed in the dark at the lowest just faintly visible temperature, subjectively appears grey, even though its objective physical spectrum peaks in the infrared range. When it becomes a little hotter, it appears dull red. As its temperature increases further it becomes yellow, white, and ultimately blue-white.

Figure 1.1.1 : Blackbody Radiation. When heated, all objects emit electromagnetic radiation whose wavelength (and color) depends on the temperature of the object. A relatively low-temperature object, such as a horseshoe forged by a blacksmith, appears red, whereas a higher-temperature object, such as the surface of the sun, appears yellow or white. Images used with permission from Wikipedia.

Blackbody radiation has a characteristic, continuous frequency spectrum that experimentally depends only on the body's temperature. In fact, we can be much more precise:

A body emits radiation at a given temperature and frequency exactly as well as it absorbs the same radiation.

This statement was proved by Gustav Kirchhoff: the essential point is that if we instead suppose a particular body can absorb better than it emits, then in a room full of objects all at the same temperature, it will absorb radiation from the other bodies better than it radiates energy back to them. This means it will get hotter, and the rest of the room will grow colder, contradicting the second law of thermodynamics. Thus, a body must emit radiation exactly as well as it absorbs the same radiation at a given temperature and frequency in order to not violate the second law of thermodynamics.

Any body at any temperature above absolute zero will radiate to some extent, the intensity and frequency distribution of the radiation depending on the detailed structure of the body. To begin analyzing heat radiation, we need to be specific about the body doing the radiating: the simplest possible case is an idealized body which is a perfect absorber, and therefore also (from the above argument) a perfect emitter. So how do we construct a perfect absorber in the laboratory? In 1859 Kirchhoff had a good idea: a small hole in the side of a large box is an excellent absorber, since any radiation that goes through the hole bounces around inside, a lot getting absorbed on each bounce, and has little chance of ever getting out again. So, we can do this in reverse: have an oven with a tiny hole in the side, and presumably the radiation coming out the hole is as good a representation of a perfect emitter as we’re going to find (Figure 1.1.2 ).

Figure 1.1.2 : Blackbody radiator is any object that is a perfect emitter and a perfect absorber of radiation. (CC BY-NC; Ümit Kaya via LibreTexts)

By the 1890’s, experimental techniques had improved sufficiently that it was possible to make fairly precise measurements of the energy distribution of blackbody radiation. In 1895, at the University of Berlin, Wien and Lummer punched a small hole in the side of an otherwise completely closed oven, and began to measure the radiation coming out. The beam coming out of the hole was passed through a diffraction grating, which sent the different wavelengths/frequencies in different directions, all towards a screen. A detector was moved up and down along the screen to find how much radiant energy was being emitted in each frequency range. They found a radiation intensity/frequency curve close to the distributions in Figure 1.1.3 .

Figure 1.1.3 : Graphic representation of spectral distribution of blackbody radiation at different temperatures. The Stefan-Boltzmann’s Law is observed as the increase in the emission amplitude with increasing temperature and the Wien’s Displacement Law is observed as the shift to smaller wavelength with increasing temperature. (CC-BY 4.0; OpenStax)

By measuring the blackbody emission curves at different temperatures (Figure 1.1.3 ), they were also able to construct two important phenomenological Laws (i.e., formulated from experimental observations, not from basic principles of nature): Stefan-Boltzmann’s Law and Wien’s Displacement Law.

 

The radiation of a blackbody radiator is produced by the thermal activity of the material, not the nature of the material, nor how it got thermally excited. Some examples of blackbodies include incandescent light bulbs, stars, and hot stove tops. The emission appears as a continuous spectrum (Figure 1.1.3 ) with multiple coexisting colors. However, not every radiator is a blackbody radiator. For example, the emission of a fluorescence bulb is not one. The following spectrum show the distribution of light from a fluoresce light tube and is a mixture of discrete bands at different wavelengths of light in contrast to the continuous spectra in Figure 1.1.3 for blackbody radiators.

Fluorescent lighting spectrum with emission peaks. Graph of Intensity (counts) vs. Wavelength (nm) in the visible spectrum. (CC BY-NC; Ümit Kaya via LibreTexts).

Fluorescent light bulbs contain a mixture of inert gases (usually argon and neon) together with a drop of mercury at low pressure. A different mix of visible colors blend to produce a light that appears to us white with different shadings.

## The Stefan-Boltzmann Law

The first quantitative conjecture based on experimental observations was the Stefan-Boltzmann Law (1879) which states the total power (i.e., integrated over all emitting frequencies in Figure 1.1.3 ) radiated from one square meter of black surface goes as the fourth power of the absolute temperature (Figure 1.1.4 ):

\[P = \sigma T^4 \label{Eq1} \]

where

    
- \(P\) is the total amount of radiation emitted by an object per square meter (\(Watts/ m^{2}\))
    
- \(\sigma\) is a constant called the Stefan-Boltzman constant (\(5.67 \times 10^{-8}\, Watts\; m^{-2} K^{-4}\))
    
- \(T\) is the absolute temperature of the object (in K)

The Stefan-Boltzmann Law is easily observed by comparing the integrated value (i.e., under the curves) of the experimental black-body radiation distribution in Figure 1.1.3 at different temperatures. In 1884, Boltzmann derived this \(T^4\) behavior from theory by applying classical thermodynamic reasoning to a box filled with electromagnetic radiation, using Maxwell’s equations to relate pressure to energy density. That is, the tiny amount of energy coming out of the hole (Figure 1.1.2 ) would of course have the same temperature dependence as the radiation intensity inside.

Figure 1.1.4 : Graph of a function of total emitted energy of a blackbody proportional to the fourth power of its thermodynamic temperature \(T\) according to the Stefan–Boltzmann law. (CC BY-SA 4.0; Nicoguaro)

 

The sun’s surface temperature is 5700 K.

    
- How much power is radiated by the sun?
    
- Given that the distance to earth is about 200 sun radii, what is the maximum power possible from a one square kilometer solar energy installation?

###### Solution A

First, we calculate the area of the sun followed by the flux (power). The sun has a radius of \( 6.96 \times 10^{8} m \)

The area of the sun is \( A = 4 \pi R^{2} \).

\[ \begin{align*} A &= 4 (3.1416)(6.96 \times 10^{8} m)^{2} \\[4pt] &= 6.08 \times 10^{18} m^2 \end{align*} \]

The power radiated from the sun (via Stefan-Boltzmann Law) is \(P = \sigma T^{4}\) (Equation \ref{Eq1}).

\[ \begin{align*} P &= (5.67 \times 10^{-8}\, Watts\; m^{-2} K^{-4})(5700 K)^{4} \\[4pt] &= 5.98 \times 10^{7} Watts/m^2 \end{align*} \]

This value is per square meter.

###### Solution B

To calculate the total power radiated by the sun is thus:

\[ \begin{align*} P_{total} &= P A = (5.98 \times 10^{7} Watts/m^2)( 6.08 \times 10^{18} m^2) \\[4pt] &= 3.6 \times 10^{26} Watts \end{align*} \]

## Wien’s Displacement Law

The second phenomenological observation from experiment was Wien’s Displacement Law. Wien's law identifies the dominant (peak) wavelength, or color, of light coming from a body at a given temperature. As the oven temperature varies, so does the frequency at which the emitted radiation is most intense (Figure 1.1.3 ). In fact, that frequency is directly proportional to the absolute temperature:

\[\nu_{max} \propto T \label{Eq2} \]

where the proportionality constant is \(5.879 \times 10^{10} Hz/K\).

Wien himself deduced this law theoretically in 1893, following Boltzmann’s thermodynamic reasoning. It had previously been observed, at least semi-quantitatively, by an American astronomer, Langley. This upward shift in \(\nu_{max}\) with \(T\) is familiar to everyone—when an iron is heated in a fire (Figure 1.1.1 ), the first visible radiation (at around 900 K) is deep red, the lowest frequency visible light. Further increase in \(T\) causes the color to change to orange then yellow, and finally blue at very high temperatures (10,000 K or more) for which the peak in radiation intensity has moved beyond the visible into the ultraviolet.

Another representation of Wien's Law (Equation \(\ref{Eq2}\)) in terms of the peak wavelength of light is

\[\lambda_{max} = \dfrac{b}{T} \label{Eq2a} \]

where \(T\) is the absolute temperature in kelvin and \(b\) is a constant of proportionality called Wien's displacement constant, equal to \(2.89 \times 10^{−3} m\, K\), or more conveniently to obtain wavelength in micrometers, \(b≈2900\; μm \cdot K\). This is an inverse relationship between wavelength and temperature. So the higher the temperature, the shorter or smaller the wavelength of the thermal radiation. The lower the temperature, the longer or larger the wavelength of the thermal radiation. For visible radiation, hot objects emit bluer light than cool objects.

 

If surface body temperature is 90 °F.

    
- How much radiant energy in \(W\, m^{-2}\) would your body emit?
    
- What is the peak wavelength of emitted radiation?
    
- What is the total radiant energy emitted by your body in Watts? Note: The average adult human male has a body surface area of about 1.9 \(m^2\) and the average body surface area for a woman is about 1.6 \(m^2\).

###### Solution A

90 °F is 305 K. We use Stefan-Boltzmann Law (Equation \ref{Eq1}). The total amount of radiation emitted will be \( P = \sigma T^4 \).

\[ \begin{align*} P &= (5.67 \times 10^{-8}\, Watts\; m^{-2} K^{-4})(305 K)^4 \\[4pt] &= 491 W\, m^{-2} \end{align*} \]

###### Solution B

The peak wavelength of emitted radiation is found using Wien's Law:

\[ \begin{align*} \lambda_{max} &= \frac{ 2.898 \times 10^{-3} m \cdot K}{T} \\[4pt] &= \frac{ 2.898 \times 10^{-3} m \cdot K}{305 K} \\[4pt] &= 9.5 \times 10^{-6} m = 9.5 \mu m\end{align*} \]

###### Solution C

The total radiant energy density in Watts is :

\[ \begin{align*} \text{Energy}_{\text{male}} &= (491 W\, m^{-2})(1.9 m^{2}) = 933 W \\[4pt] \text{Energy}_{\text{female}} &= (491 W\, m^{-2})(1.6 m^{2}) = 786 W \end{align*} \]

 

For example, if the Sun has a surface temperature of 5700 K, what is the wavelength of maximum intensity of solar radiation?

###### Solution

If we substitute 5700 K for \(T\) in Equation \(\ref{Eq2a}\), we have

\[\begin{align*} λ_{max} &= \dfrac{0.0029}{5700} \\[4pt] &= 5.1 \times 10^{-7} \, m \end{align*} \]

Knowing that violet light has a wavelength of about \(4.0 \times 10^{-7}\) meters, yellow about \(5.6 \times 10^{-7}\) meters, and red about \(6.6 \times 10^{-7}\) meters, what can we say about the color of the Sun's peak radiation? The peak wavelength of the Sun's radiation is at a slightly shorter wavelength than the color yellow, so it is a slightly greenish yellow. To see this greenish tinge to the Sun, you would have to look at it from space. It turns out that the Earth's atmosphere scatters some of the shorter waves of sunlight, which shifts its peak wavelength to pure yellow.

Remember that thermal radiation always spans a wide range of wavelengths (Figure 1.1.2 ) and Equation \ref{Eq2a} only specifies the single wavelength that is the peak of the spectrum. So although the Sun appears yellowish-white, when you disperse sunlight with a prism you see radiation with all the colors of the rainbow. Yellow just represents a characteristic wavelength of the emission.

 

    
- At what wavelength does the sun emit most of its radiation if it has a temperature of 5,778 K?
    
- At what wavelength does the earth emit most of its radiation if it has a temperature of 288 K?

    Answer a
    
    
500 nm
    
    Answer b
    
    
10.0 microns
    

## The Rayleigh-Jeans Law

Lord Rayleigh and J. H. Jeans developed an equation which explained blackbody radiation at low frequencies. The equation which seemed to express blackbody radiation was built upon all the known assumptions of physics at the time. The big assumption which Rayleigh and Jean implied was that infinitesimal amounts of energy were continuously added to the system when the frequency was increased. Classical physics assumed that energy emitted by atomic oscillations could have any continuous value. This was true for anything that had been studied up until that point, including things like acceleration, position, or energy. Their resulting Rayleigh-Jeans Law was

\[ \begin{align} d\rho \left( \nu ,T \right) &= \rho_{\nu} \left( T \right) d\nu \\[4pt] &= \dfrac{8 \pi k_B T}{c^3} \nu^2 d\nu \label{Eq3} \end{align} \]

Experimental data performed on the black box showed slightly different results than what was expected by the Rayleigh-Jeans law (Figure 1.1.5 ). The law had been studied and widely accepted by many physicists of the day, but the experimental results did not lie, something was different between what was theorized and what actually happens. The experimental results showed a bell type of curve, but according to the Rayleigh-Jeans law the frequency diverged as it neared the ultraviolet region (Equation \(\ref{Eq3}\)). Ehrenfest later dubbed this the "ultraviolet catastrophe". It is important to emphasizing that Equation \(\ref{Eq3}\) is a classical result: the only inputs are classical dynamics and Maxwell’s electromagnetic theory.

Figure 1.1.5 : Relationship between the temperature of an object and the spectrum of blackbody radiation it emits. At relatively low temperatures, most radiation is emitted at wavelengths longer than 700 nm, which is in the infrared portion of the spectrum. The dull red glow of the hot metalwork in Figure 1.1.5 is due to the small amount of radiation emitted at wavelengths less than 700 nm, which the eye can detect. As the temperature of the object increases, the maximum intensity shifts to shorter wavelengths, successively resulting in orange, yellow, and finally white light. At high temperatures, all wavelengths of visible light are emitted with approximately equal intensities. (CC BY-SA-NC 3.0; anonymous)

 

Radiation is understood as a continuous distribution of amplitude vs. wavelength or, equivalently, amplitude vs. frequency (Figure 1.1.5 ). According to Rayleigh-Jeans law, the intensity at a specific frequency \(\nu\) and temperature is

\[\rho(\nu,T) = \dfrac{8\pi k_bT\nu^2}{c^3} \text{.} \nonumber \]

However, in practice, we are more interested in frequency intervals. An exact frequency is the limit of a sequence of smaller and smaller intervals. If we make the assumption that, for a sufficiently small interval, \(ρ(\nu,T)\) does not vary, we get your definition for the differential \(dρ(ν,T)\) in Equation \ref{Eq3}:

The assumption is fair due to the continuity of \(ρ(\nu,T)\). This is the approximation of an integral on a very small interval \(d\nu\) by the height of a point inside this interval (\(\frac{8\pi k_bT\nu^2}{c^3}\)) times its length (\(d\nu\)). So, if we sum an infinite amount of small intervals like the one above we get an integral. The total radiation between \(\nu_1\) and \(\nu_2\) will be:

\[ \begin{align*} \int_{\nu_1}^{\nu_2}\operatorname{d}\!\rho(\nu,T) &= \int_{\nu_1}^{\nu_2}\rho(\nu, T)\operatorname{d}\!\nu \\[4pt] &= \int_{\nu_1}^{\nu_2}\frac{8\pi k_bT\nu^2}{c^3}\operatorname{d}\!\nu \\[4pt] &= 8 \pi k_b T \frac{v_2^3 - v_1^3}{3 c^3}\text{.} \end{align*} \]

Observe that \(ρ(\nu,T)\) is quadratic in \(\nu\).

 

What is the total spectral radiance of a radiator that follows the Rayleigh-Jeans law for its emission spectrum?

###### Solution

The total spectral radiance \(\rho_{tot}(T)\) is the combined emission over all possible wavelengths (or equivalently, frequencies), which is an integral over the relevant distribution (Equation \ref{Eq3} for the Rayleigh-Jeans Law).

\[ \begin{align*} \rho_{tot}(T) &= \int_0^\infty d\rho \left( \nu ,T \right) \\[4pt] &= \int_0^\infty \dfrac{8 \pi k_B T}{c^3} \nu^2 d\nu \end{align*} \]

but the integral

\[\int_0^\infty x^2\mathrm{d}x \nonumber \]

does not converge. Worse, it is infinite,

\[ \lim_{k\to\infty}\int_0^k x^2\mathrm{d}x = \infty \nonumber \]

Hence, the classically derived Rayleigh-Jeans law predicts that the radiance of a blackbody is infinite. Since radiance is power per angle and unit area, this also implies that the total power and hence the energy a blackbody emitter gives off is infinite, which is patently absurd. This is called the ultraviolet catastrophe because the absurd prediction is caused by the classical law not predicting the behavior at high frequencies/small wavelengths correctly (Figure 1.1.5 ).

## Contributors and Attributions

    
- Michael Fowler  (Beams Professor,  Department of Physics ,  University of Virginia)
    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")
    
- Paul Flowers (University of North Carolina - Pembroke), Klaus Theopold (University of Delaware) and Richard Langley (Stephen F. Austin State University) with contributing authors.  Textbook content produced by   OpenStax College   is licensed under a  Creative Commons Attribution License 4.0  license.  Download for free at  http://cnx.org/contents/85abf193-2bd...a7ac8df6@9.110 ).
    
- ACuriousMind (StackExchange)


## 1.2: Quantum Hypothesis Used for Blackbody Radiation Law
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.02%3A_Quantum_Hypothesis_Used_for_Blackbody_Radiation_Law

- To understand how energy is quantized in blackbody radiation

By the late 19th century, many physicists thought their discipline was well on the way to explaining most natural phenomena. They could calculate the motions of material objects using Newton’s laws of classical mechanics, and they could describe the properties of radiant energy using mathematical relationships known as Maxwell’s equations, developed in 1873 by James Clerk Maxwell, a Scottish physicist. The universe appeared to be a simple and orderly place, containing matter, which consisted of particles that had mass and whose location and motion could be accurately described, and electromagnetic radiation, which was viewed as having no mass and whose exact position in space could not be fixed. Thus matter and energy were considered distinct and unrelated phenomena. Soon, however, scientists began to look more closely at a few inconvenient phenomena that could not be explained by the theories available at the time.

One experimental phenomenon that could not be adequately explained by classical physics was blackbody radiation (Figure 1.2.1 ). Attempts to explain or calculate this spectral distribution from classical theory were complete failures. A theory developed by Rayleigh and Jeans predicted that the intensity should go to infinity at short wavelengths. Since the intensity actually drops to zero at short wavelengths, the Rayleigh-Jeans result was called the ultraviolet catastrophe (Figure 1.2.1 dashed line). There was no agreement between theory and experiment in the ultraviolet region of the blackbody spectrum.

Figure 1.2.1 : Relationship between the temperature of an object and the spectrum of blackbody radiation it emits. At relatively low temperatures, most radiation is emitted at wavelengths longer than 700 nm, which is in the infrared portion of the spectrum. As the temperature of the object increases, the maximum intensity shifts to shorter wavelengths, successively resulting in orange, yellow, and finally white light. At high temperatures, all wavelengths of visible light are emitted with approximately equal intensities. The white light spectrum shown for an object at 6000 K closely approximates the spectrum of light emitted by the sun. Note the sharp decrease in the intensity of radiation emitted at wavelengths below 400 nm, which constituted the ultraviolet catastrophe. The classical prediction fails to fit the experimental curves entirely and does not have a maximum intensity. (CC BY-SA-NC; anonymous).

## Quantizing Electrons in the Radiator

In 1900, the German physicist Max Planck (1858–1947) explained the ultraviolet catastrophe by proposing that the energy of electromagnetic waves is quantized rather than continuous. This means that for each temperature, there is a maximum intensity of radiation that is emitted in a blackbody object, corresponding to the peaks in Figure 1.2.1 , so the intensity does not follow a smooth curve as the temperature increases, as predicted by classical physics. Thus energy could be gained or lost only in integral multiples of some smallest unit of energy, a quantum (the smallest possible unit of energy). Energy can be gained or lost only in integral multiples of a quantum.

 

Although quantization may seem to be an unfamiliar concept, we encounter it frequently in quantum mechanics (hence the name). For example, US money is integral multiples of pennies. Similarly, musical instruments like a piano or a trumpet can produce only certain musical notes, such as C or F sharp. Because these instruments cannot produce a continuous range of frequencies, their frequencies are quantized. It is also similar to going up and down a hill using discrete stair steps rather than being able to move up and down a continuous slope. Your potential energy takes on discrete values as you move from step to step. Even electrical charge is quantized: an ion may have a charge of −1 or −2, but not −1.33 electron charges.

A continuous vs. a quantized (gravitationaly) potential energy system. In the continuous case (left) a system can have any potential energy, but in the quantized case (right), a system can only have certain values (other values are not allowed). (CC BY-NC; Ümit Kaya via LibreTexts)

Planck's quantization of energy is described by the his famous equation:

\[ E=h \nu \label{Eq1.2.1} \]

where the proportionality constant \(h\) is called Planck’s constant, one of the most accurately known fundamental constants in science

\[h=6.626070040(81) \times 10^{−34}\, J\cdot s \nonumber \]

However, for our purposes, its value to four significant figures is sufficient:

\[h = 6.626 \times 10^{−34} \,J\cdot s \nonumber \]

As the frequency of electromagnetic radiation increases, the magnitude of the associated quantum of radiant energy increases. By assuming that energy can be emitted by an object only in integral multiples of \(hν\), Planck devised an equation that fit the experimental data shown in Figure 1.2.1 . We can understand Planck’s explanation of the ultraviolet catastrophe qualitatively as follows: At low temperatures, radiation with only relatively low frequencies is emitted, corresponding to low-energy quanta. As the temperature of an object increases, there is an increased probability of emitting radiation with higher frequencies, corresponding to higher-energy quanta. At any temperature, however, it is simply more probable for an object to lose energy by emitting a large number of lower-energy quanta than a single very high-energy quantum that corresponds to ultraviolet radiation. The result is a maximum in the plot of intensity of emitted radiation versus wavelength, as shown in Figure 1.2.1 , and a shift in the position of the maximum to lower wavelength (higher frequency) with increasing temperature.

At the time he proposed his radical hypothesis, Planck could not explain why energies should be quantized. Initially, his hypothesis explained only one set of experimental data—blackbody radiation. If quantization were observed for a large number of different phenomena, then quantization would become a law. In time, a theory might be developed to explain that law. As things turned out, Planck’s hypothesis was the seed from which modern physics grew.

Max Planck explain the spectral distribution of blackbody radiation as result from oscillations of electrons. Similarly, oscillations of electrons in an antenna produce radio waves. Max Planck concentrated on modeling the oscillating charges that must exist in the oven walls, radiating heat inwards and—in thermodynamic equilibrium—themselves being driven by the radiation field. He found he could account for the observed curve if he required these oscillators not to radiate energy continuously, as the classical theory would demand, but they could only lose or gain energy in chunks, called quanta, of size \(h\nu\), for an oscillator of frequency \(\nu\) (Equation \(\ref{Eq1.2.1} \)).

With that assumption, Planck calculated the following formula for the radiation energy density inside the oven:

\[ \begin{align} d\rho(\nu,T) &= \rho_\nu (T) d\nu \\[4pt] &= \dfrac {8 \pi  h \nu^3}{c^3} \cdot \dfrac {1 }{\exp \left( \dfrac {h\nu}{k_B T}\right)-1} d\nu \label{Eq2a} \end{align} \]

with

    
- \(\pi = 3.14159\)
    
- \(h\) = \(6.626 \times 10^{-34} J\cdot s\)
    
- \(c\) = \(3.00 \times 10^{8}\, m/s\)
    
- \(\nu\) = \(1/s\)
    
- \(k_B\) = \(1.38 \times 10^{-23} J/K\)
    
- \(T\) is absolute temperature (in Kelvin)

Planck's radiation energy density (Equation \(\ref{Eq2a}\)) can also be expressed in terms of wavelength \(\lambda\).

\[\rho (\lambda, T) = \dfrac {8 \pi hc}{\lambda ^5} \left(\dfrac {1}{ e^{hc/\lambda k_B T} - 1}\right) \label{Eq2b} \]

With a wavelength of maximum energy density at:

\[ \lambda_{max}=\frac{hc}{4.965kT} \nonumber \]

This can be used to calculate the radiance emitted from surface per unit frequency

\[\begin{aligned}

dB_\nu (\nu, T) & =\rho_\nu(T) d \nu \\

& =\frac{2 h \nu^3}{c^2} \cdot \frac{1}{\exp \left(\frac{h \nu}{k_B T}\right)-1} d \nu

\end{aligned}\]

or

\[B_\lambda(\lambda, T)=\frac{2 h c^2}{\lambda^5} \frac{1}{e^{h c /\left(\lambda k_{\mathrm{B}} T\right)}-1}\]

Planck's equation (Equation \(\ref{Eq2b}\)) gave an excellent agreement with the experimental observations for all temperatures (Figure 1.2.2 ).

Figure 1.2.2 : The Sun is an excellent approximation of a blackbody. Its effective temperature is ~5777 K. (CC-SA-BY 3.0; Sch).

 

Planck made many substantial contributions to theoretical physics, but his fame as a physicist rests primarily on his role as the originator of quantum theory. In addition to being a physicist, Planck was a gifted pianist, who at one time considered music as a career. During the 1930s, Planck felt it was his duty to remain in Germany, despite his open opposition to the policies of the Nazi government.

(left) The German physicist Max Planck had a major influence on the early development of quantum mechanics, being the first to recognize that energy is sometimes quantized. Planck also made important contributions to special relativity and classical physics. (Public Domain; Library of Congress via Wikimedia) (left) The society's logo features Minerva, the Roman goddess of wisdom. (Fair use)

One of his sons was executed in 1944 for his part in an unsuccessful attempt to assassinate Hitler and bombing during the last weeks of World War II destroyed Planck’s home. After WWII, the major German scientific research organization was renamed the Max Planck Society.

 

Use Equation \(\ref{Eq2b}\) to show that the units of \(ρ(λ,T)\,dλ\) are \(J/m^3\) as expected for an energy density.

The near perfect agreement of this formula with precise experiments (e.g., Figure 1.2.3 ), and the consequent necessity of energy quantization, was the most important advance in physics in the century. His blackbody curve was completely accepted as the correct one: more and more accurate experiments confirmed it time and again, yet the radical nature of the quantum assumption did not sink in. Planck was not too upset—he didn’t believe it either, he saw it as a technical fix that (he hoped) would eventually prove unnecessary.

Part of the problem was that Planck’s route to the formula was long, difficult and implausible—he even made contradictory assumptions at different stages, as Einstein pointed out later. However, the result was correct anyway!

The mathematics implied that the energy given off by a blackbody was not continuous, but given off at certain specific wavelengths, in regular increments. If Planck assumed that the energy of blackbody radiation was in the form

\[E = nh \nu \nonumber \]

where \(n\) is an integer, then he could explain what the mathematics represented. This was indeed difficult for Planck to accept, because at the time, there was no reason to presume that the energy should only be radiated at specific frequencies. Nothing in Maxwell’s laws suggested such a thing. It was as if the vibrations of a mass on the end of a spring could only occur at specific energies. Imagine the mass slowly coming to rest due to friction, but not in a continuous manner. Instead, the mass jumps from one fixed quantity of energy to another without passing through the intermediate energies.

To use a different analogy, it is as if what we had always imagined as smooth inclined planes were, in fact, a series of closely spaced steps that only presented the illusion of continuity.

## Summary

The agreement between Planck’s theory and the experimental observation provided strong evidence that the energy of electron motion in matter is quantized. In the next two sections, we will see that the energy carried by light also is quantized in units of \(h \bar {\nu}\). These packets of energy are called “photons.”

## Contributors and Attributions

    
- Michael Fowler  (Beams Professor,  Department of Physics ,  University of Virginia)
    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")


## 1.3: Photoelectric Effect Explained with Quantum Hypothesis
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.03%3A_Photoelectric_Effect_Explained_with_Quantum_Hypothesis

- To be familiar with the photoelectron effect for bulk materials
    
- Understand how the photoelectron kinetic energy and intensity vary as a function of incident light wavelength
    
- Understand how the photoelectron kinetic energy and intensity vary as a function of incident light intensity
    
- Describe what a workfunction is and relate it to ionization energy
    
- Describe the photoelectric effect with Einstein's quantized photon model of light

Nature, it seemed, was quantized (non-continuous, or discrete). If this was so, how could Maxwell’s equations correctly predict the result of the blackbody radiator? Planck spent a good deal of time attempting to reconcile the behavior of electromagnetic waves with the discrete nature of the blackbody radiation, to no avail. It was not until 1905, with yet another paper published by Albert Einstein, that the wave nature of light was expanded to include the particle interpretation of light which adequately explained Planck’s equation.

The photoelectric effect was first documented in 1887 by the German physicist Heinrich Hertz and is therefore sometimes referred to as the Hertz effect. While working with a spark-gap transmitter (a primitive radio-broadcasting device), Hertz discovered that upon absorption of certain frequencies of light, substances would give off a visible spark. In 1899, this spark was identified as light-excited electrons (called photoelectrons) leaving the metal's surface by J.J. Thomson (Figure 1.3.1
).

Figure 1.3.1
: The photoelectric effect involves irradiating a metal surface with photons of sufficiently high energy to cause the electrons to be ejected from the metal. (CC BY-SA-NC; anonymous)

The classical picture underlying the photoelectron effect was that the atoms in the metal contained electrons, that were shaken and caused to vibrate by the oscillating electric field of the incident radiation. Eventually some of them would be shaken loose, and would be ejected from the cathode. It is worthwhile considering carefully how the number and speed of electrons emitted would be expected to vary with the intensity and color of the incident radiation along with the time needed to observe the photoelectrons.

    
- Increasing the intensity of radiation would shake the electrons more violently, so one would expect more to be emitted, and they would shoot out at greater speed, on average.
    
- Increasing the frequency of the radiation would shake the electrons faster, so it might cause the electrons to come out faster. For very dim light, it would take some time for an electron to work up to a sufficient amplitude of vibration to shake loose.

## Lenard's Experimental Results (Intensity Dependence)

In 1902, Hertz's student, Philipp Lenard, studied how the energy of the emitted photoelectrons varied with the intensity of the light. He used a carbon arc light and could increase the intensity a thousand-fold. The ejected electrons hit another metal plate, the collector, which was connected to the cathode by a wire with a sensitive ammeter, to measure the current produced by the illumination (Figure 1.3.2
). To measure the energy of the ejected electrons, Lenard charged the collector plate negatively, to repel the electrons coming towards it. Thus, only electrons ejected with enough kinetic energy to get up this potential hill would contribute to the current.

Figure \(\PageIndex {2}\): Lenard's photoelectric experiment. (left) High light intensity increase photocurrent (number of collected photoelectrons). (right) Low light intensity has reduced photocurrent. However, the kinetic energy of the ejected electrons is independent of incident light intensity. (CC BY-NC; Ümit Kaya via LibreTexts)

Lenard discovered that there was a well defined minimum voltage that stopped any electrons getting through (\(V_{stop}\)). To Lenard's surprise, he found that \(V_{stop}\) did not depend at all on the intensity of the light! Doubling the light intensity doubled the number of electrons emitted, but did not affect the kinetic energies of the emitted electrons. The more powerful oscillating field ejected more electrons, but the maximum individual energy of the ejected electrons was the same as for the weaker field (Figure 1.3.2
).

## Millikan's Experimental Results (Wavelength Dependence)

The American experimental physicist Robert Millikan followed up on Lenard's experiments and using a powerful arc lamp, he was able to generate sufficient light intensity to separate out the colors and check the photoelectric effect using light of different colors. He found that the maximum energy of the ejected electrons did depend on the color - the shorter wavelength, higher frequency light eject photoelectrons with greater kinetic energy (Figures 1.3.3
).

Figure 1.3.3
: Millikan's photoelectric experiment. (left) Incident high-energy blue light. The battery represents the potential Lenard used to charge the collector plate negatively, which would actually be a variable voltage source. Since the electrons ejected by the blue light are getting to the collector plate, the potential supplied by the battery is less than \(V_{stop}\), for blue light. (right) Indicent low-energy red light. Since the electrons ejected by the red light are not getting to the collector plate, the potential supplied by the battery exceeds \(V_{stop}\) for red light. (CC BY-NC; Ümit Kaya via LibreTexts)

As shown in Figure 1.3.4
, just the opposite behavior from classical is observed from Lenard's and Millikan's experiments. The intensity affects the number of electrons, and the frequency affects the kinetic energy of the emitted electrons. From these sketches, we see that

    
- the kinetic energy of the electrons is linearly proportional to the frequency of the incident radiation above a threshold value of \(ν_0\) (no current is observed below \(ν_0\)), and the kinetic energy is independent of the intensity of the radiation, and
    
- the number of electrons (i.e. the electric current) is proportional to the intensity and independent of the frequency of the incident radiation above the threshold value of \(ν_0\) (i.e., no current is observed below \(ν_0\)).

Figure 1.3.4
: Schematic drawings showing the characteristics of the photoelectric effect from Lenard's and Millikan's experiments. (A) The kinetic energy of any single emitted electron increases linearly with frequency above some threshold value (B) The electron kinetic energy is independent of the light intensity above the threshold frequency and zero below. (C) The number of electrons emitted per second (i.e. the electric current) is independent of light frequency above the threshhold frequency and zero below. (D) The number of electrons increases linearly with the light intensity. (CC BY-NC; Ümit Kaya via LibreTexts)

 

Classical theory predicts that energy carried by light is proportional to its amplitude independent of its frequency, and this fails to correctly explain the observed wavelength dependence in Lenard's and Millikan's observations.

As with most of the experimental results we discuss in this text, the behavior described above is a simplification of the true experimental results observed in the laboratory. A more complex description involves a greater introduction of more complex physics and instrumentation, which will be ignored for now.

## Einstein's Quantum Picture

In 1905 Einstein gave a very simple interpretation of Lenard's results and borrowed Planck's hypothesis about the quantized energy from his blackbody research and assumed that the incoming radiation should be thought of as quanta of energy \(h\nu\), with \(\nu\) the frequency. In photoemission, one such quantum is absorbed by one electron. If the electron is some distance into the material of the cathode, some energy will be lost as it moves towards the surface. There will always be some electrostatic cost as the electron leaves the surface, which is the workfunction, \(\Phi\). The most energetic electrons emitted will be those very close to the surface, and they will leave the cathode with kinetic energy

\[KE = h\nu - \Phi \label{Eq1}   \]

On cranking up the negative voltage on the collector plate until the current just stops, that is, to \(V_{stop}\), the highest kinetic energy electrons (\(KE_e\)) must have had energy \(eV_{stop}\) upon leaving the cathode. Thus,

\[eV_{stop} = h\nu - \Phi \label{Eq2}   \]

Thus, Einstein's theory makes a very definite quantitative prediction: if the frequency of the incident light is varied, and \(V_{stop}\) plotted as a function of frequency, the slope of the line should be \(\frac{h}{e}\) (Figure \(\PageIndex{4A}\)). It is also clear that there is a minimum light frequency for a given metal \(\nu_o\), that for which the quantum of energy is equal to \(\Phi\) (Equation \ref{Eq1}). Light below that frequency, no matter how bright, will not eject electrons.

According to both Planck and Einstein, the energy of light is proportional to its frequency rather than its amplitude, there will be a minimum frequency \(\nu_0\) needed to eject an electron with no residual energy.

Since every photon of sufficient energy excites only one electron, increasing the light's intensity (i.e. the number of photons/sec) only increases the number of released electrons and not their kinetic energy. In addition, no time is necessary for the atom to be heated to a critical temperature and therefore the release of the electron is nearly instantaneous upon absorption of the light. Finally, because the photons must be above a certain energy to satisfy the workfunction, a threshold frequency exists below which no photoelectrons are observed. This frequency is measured in units of Hertz (1/second) in honor of the discoverer of the photoelectric effect.

Einstein's Equation \(\ref{Eq1}\) explains the properties of the photoelectric effect quantitatively. A strange implication of this experiment is that light can behave as a kind of massless "particle" now known as a photon whose energy \(E=h\nu\) can be transferred to an actual particle (an electron), imparting kinetic energy to it, just as in an elastic collision between to massive particles such as billiard balls.

Robert Millikan initially did not accept Einstein's theory, which he saw as an attack on the wave theory of light, and worked for ten years until 1916, on the photoelectric effect. He even devised techniques for scraping clean the metal surfaces inside the vacuum tube. For all his efforts he found disappointing results: he confirmed Einstein's theory after ten years. In what he writes in his paper, Millikan is still desperately struggling to avoid this conclusion. However, by the time of his Nobel Prize acceptance speech, he has changed his mind rather drastically!

Einstein's simple explanation (Equation \ref{Eq1}) completely accounted for the observed phenomena in Lenard's and Millikan's experiments (Figure 1.3.4
) and began an investigation into the field we now call quantum mechanics. This new field seeks to provide a quantum explanation for classical mechanics and create a more unified theory of physics and thermodynamics. The study of the photoelectric effect has also lead to the creation of new field of photoelectron spectroscopy. Einstein's theory of the photoelectron presented a completely different way to measure Planck's constant than from black-body radiation.

## The Workfunction (Φ)

The workfunction is an intrinsic property of the metal. While the workfunctions and ionization energies appear as similar concepts, they are independent. The workfunction of a metal is the minimum amount of energy (\(\ce{E}\)) necessary to remove an electron from the surface of the bulk (solid) metal (sometimes referred to as binding energy).

\[\ce{M (s) + \Phi \rightarrow M^{+}(s) + e^{-}}(\text{free with no kinetic energy}) \nonumber \]

The workfunction is qualitatively similar to ionization energy (\(\ce{IE}\)), which is the amount of energy required to remove an electron from an atom or molecule in the gaseous state.

\[\ce{M (g) + IE \rightarrow M^{+}(g) + e^{-}} (\text{free with no kinetic energy}) \nonumber \]

However, these two energies differ in magnitude (Table 1.3.1
). For instance, copper has a workfunction of about 4.7 eV, but has a higher ionization energy of 7.7 eV. Generally, the ionization energies for metals are greater than the corresponding workfunctions (i.e., the electrons are less tightly bound in bulk metal).

     | 
        

             | Element
             | Workfunction \(\Phi\) (eV)
             | Ionization Energy (eV)
        
    
    Table 1.3.1
: Workfunctions and Ionization Energies of Select Elements
    
        

             | Lithium (Li)
             | 2.93
             | 5.39
        
        

             | Beryllium (Be)
             | 4.98
             | 9.32
        
        

             | Boron (B)
             | 4.45
             | 8.298
        
        

             | Carbon (C)
             | 5.0
             | 11.26
        
        

             | Sodium (Na)
             | 2.36
             | 5.13
        
        

             | Aluminum (Al)
             | 4.20
             | 5.98
        
        

             | Silicon (Si)
             | 4.85
             | 8.15
        
        

             | Potassium (K)
             | 2.3
             | 4.34
        
        

             | Iron (Fe)
             | 4.67
             | 7.87
        
        

             | Cobalt (Co)
             | 4.89
             | 7.88
        
        

             | Copper (Cu)
             | 4.7
             | 7.7
        
        

             | Gallium (Ga)
             | 4.32
             | 5.99
        
        

             | Germanium (Ge)
             | 5.0
             | 7.89
        
        

             | Arsenic (As)
             | 3.75
             | 9.81
        
        

             | Selenium (Se)
             | 5.9
             | 9.75
        
        

             | Silver (Ag)
             | 4.72
             | 7.57
        
        

             | Tin (Sn)
             | 4.42
             | 7.34
        
        

             | Cesium (Cs)
             | 1.95
             | 3.89
        
        

             | Gold (Au)
             | 5.17
             | 9.22
        
        

             | Mercury (Hg)liquid
             | 4.47
             | 10.43
        
        

             | Bismuth (Bi)
             | 4.34
             | 7.29
        
    

 

    
- What is the energy in joules and electron volts of a photon of 420-nm violet light?
    
- What is the maximum kinetic energy of electrons ejected from calcium by 420-nm violet light, given that the workfunction for calcium metal is 2.71 eV?

###### Strategy

To solve part (a), note that the energy of a photon is given by \(E=h\nu\). For part (b), once the energy of the photon is calculated, it is a straightforward application of Equation \ref{Eq1} to find the ejected electron’s maximum kinetic energy, since \(\Phi\) is given.

Solution for (a)

Photon energy is given by

\[E = h\nu \nonumber \]

Since we are given the wavelength rather than the frequency, we solve the familiar relationship \(c=\nu\lambda\) for the frequency, yielding

\[\nu=\dfrac{c}{\lambda} \nonumber \]

Combining these two equations gives the useful relationship

\[E=\dfrac{hc}{\lambda} \nonumber \]

Now substituting known values yields

\[\begin{align*} E &= \dfrac{(6.63 \times 10^{-34}\; J \cdot s)(3.00 \times 10^8 m/s)}{420 \times 10^{-9}\; m} \\[4pt] &= 4.74 \times 10^{-19}\; J \end{align*} \]

Converting to eV, the energy of the photon is

\[\begin{align*} E&=(4.74 \times 10^{-19}\; J) \left( \dfrac{1 \;eV}{1.6 \times 10^{-19}\;J} \right) \\[4pt] &= 2.96\; eV. \nonumber \end{align*} \]

Solution for (b)

Finding the kinetic energy of the ejected electron is now a simple application of Equation \ref{Eq1}. Substituting the photon energy and binding energy yields

\[\begin{align*} KE_e &=h\nu – \Phi \\[4pt] &= 2.96 \;eV – 2.71 \;eV \\[4pt] &= 0.246\; eV.\nonumber \end{align*} \]

Discussion

The energy of this 420-nm photon of violet light is a tiny fraction of a joule, and so it is no wonder that a single photon would be difficult for us to sense directly—humans are more attuned to energies on the order of joules. But looking at the energy in electron volts, we can see that this photon has enough energy to affect atoms and molecules. A DNA molecule can be broken with about 1 eV of energy, for example, and typical atomic and molecular energies are on the order of eV, so that the UV photon in this example could have biological effects.

The ejected electron (called a photoelectron) has a rather low energy, and it would not travel far, except in a vacuum. The electron would be stopped by a retarding potential of 0.26 eV. In fact, if the photon wavelength were longer and its energy less than 2.71 eV, then the formula would give a negative kinetic energy, an impossibility. This simply means that the 420-nm photons with their 2.96-eV energy are not much above the frequency threshold. You can show for yourself that the threshold wavelength is 459 nm (blue light). This means that if calcium metal is used in a light meter, the meter will be insensitive to wavelengths longer than those of blue light. Such a light meter would be insensitive to red light, for example.

 

What is the longest-wavelength electromagnetic radiation that can eject a photoelectron from silver? Is this in the visible range?

    Answer
    
    
Given that the workfunction is 4.72 eV from Table 1.3.1
, then only photons with wavelengths lower than 263 nm will induce photoelectrons (calculated via \(E=h \nu\)). This is ultraviolet and not in the visible range.
    

 

Why is the workfunction of an element generally lower than the ionization energy of that element?

    Answer
    
    
The workfunction of a metal refers to the minimum energy required to extract an electron from the surface of a (bulk) metal by the absorption a photon of light. The workfunction will vary from metal to metal. In contrast, ionization energy is the energy needed to detach electrons from atoms and also varies with each particular atom, with the valence electrons require less energy to extract than core electrons (i.e., from lower shells) that are more closely bound to the nuclei. The electrons in the metal lattice there less bound (i.e., free to move within the metal) and removing one of these electrons is much easier than removing an electron from an atom because the metallic bonds of the bulk metal reduces their binding energy. As we will show in subsequent chapters, the more delocalized a particle is, the lower its energy.
    

## Summary

Although Hertz discovered the photoelectron in 1887, it was not until 1905 that a theory was proposed that explained the effect completely. The theory was proposed by Einstein and it made the claim that electromagnetic radiation had to be thought of as a series of particles, called photons, which collide with the electrons on the surface and emit them. This theory ran contrary to the belief that electromagnetic radiation was a wave and thus it was not recognized as correct until 1916 when Robert Millikan experimentally confirmed the theory

The photoelectric effect is the process in which electromagnetic radiation ejects electrons from a material. Einstein proposed photons to be quanta of electromagnetic radiation having energy \(E=h\nu\) is the frequency of the radiation. All electromagnetic radiation is composed of photons. As Einstein explained, all characteristics of the photoelectric effect are due to the interaction of individual photons with individual electrons. The maximum kinetic energy \(KE_e\) of ejected electrons (photoelectrons) is given by \(KE_e=h\nu – \Phi\), where \(h\nu\) is the photon energy and \(\Phi\) is the workfunction (or binding energy) of the electron to the particular material.

## Conceptual Questions

    
- Is visible light the only type of electromagnetic radiation that can cause the photoelectric effect?
    
- Which aspects of the photoelectric effect cannot be explained without photons? Which can be explained without photons? Are the latter inconsistent with the existence of photons?
    
- Is the photoelectric effect a direct consequence of the wave character of electromagnetic radiation or of the particle character of electromagnetic radiation? Explain briefly.
    
- Insulators (nonmetals) have a higher \(\Phi\) than metals, and it is more difficult for photons to eject electrons from insulators. Discuss how this relates to the free charges in metals that make them good conductors.
    
- If you pick up and shake a piece of metal that has electrons in it free to move as a current, no electrons fall out. Yet if you heat the metal, electrons can be boiled off. Explain both of these facts as they relate to the amount and distribution of energy involved with shaking the object as compared with heating it.

## Contributors and Attributions

    
- Michael Fowler  (Beams Professor,  Department of Physics ,  University of Virginia)
    
- Mark Tuckerman   (  New York University  )
    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")
    
- Paul Flowers (University of North Carolina - Pembroke), Klaus Theopold (University of Delaware) and Richard Langley (Stephen F. Austin State University) with contributing authors.  Textbook content produced by   OpenStax College   is licensed under a  Creative Commons Attribution License 4.0  license.  Download for free at  http://cnx.org/contents/85abf193-2bd...a7ac8df6@9.110 ).


## 1.4: The Hydrogen Atomic Spectrum
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.04%3A_The_Hydrogen_Atomic_Spectrum

- To introduce the concept of absorption and emission line spectra and describe the Balmer equation to describe the visible lines of atomic hydrogen.

The first person to realize that white light was made up of the colors of the rainbow was Isaac Newton, who in 1666 passed sunlight through a narrow slit, then a prism, to project the colored spectrum on to a wall. This effect had been noticed previously, of course, not least in the sky, but previous attempts to explain it, by Descartes and others, had suggested that the white light became colored when it was refracted, the color depending on the angle of refraction. Newton clarified the situation by using a second prism to reconstitute the white light, making much more plausible the idea that the white light was composed of the separate colors. He then took a monochromatic component from the spectrum generated by one prism and passed it through a second prism, establishing that no further colors were generated. That is, light of a single color did not change color on refraction. He concluded that white light was made up of all the colors of the rainbow, and that on passing through a prism, these different colors were refracted through slightly different angles, thus separating them into the observed spectrum.

## Atomic Line Spectra

The spectrum of hydrogen atoms, which turned out to be crucial in providing the first insight into atomic structure over half a century later, was first observed by Anders Ångström in Uppsala, Sweden, in 1853. His communication was translated into English in 1855. Ångström, the son of a country minister, was a reserved person, not interested in the social life that centered around the court. Consequently, it was many years before his achievements were recognized, at home or abroad (most of his results were published in Swedish).

Figure 1.4.1 : Three Kinds of Spectra. When we see a lightbulb or other source of continuous radiation, all the colors are present. When the continuous spectrum is seen through a thinner gas cloud, the cloud’s atoms produce absorption lines in the continuous spectrum. When the excited cloud is seen without the continuous source behind it, its atoms produce emission lines. We can learn which types of atoms are in the gas cloud from the pattern of absorption or emission lines. (CC BY-NC; Ümit Kaya via LibreTexts).

Most of what is known about atomic (and molecular) structure and mechanics has been deduced from spectroscopy. Figure 1.4.1 shows two different types of spectra. A continuous spectrum can be produced by an incandescent solid or gas at high pressure (e.g., blackbody radiation is a continuum). An emission spectrum can be produced by a gas at low pressure excited by heat or by collisions with electrons. An absorption spectrum results when light from a continuous source passes through a cooler gas, consisting of a series of dark lines characteristic of the composition of the gas.

 

In 1802, William Wollaston in England had discovered that the solar spectrum had tiny gaps - there were many thin dark lines in the rainbow of colors. These were investigated much more systematically by Joseph von Fraunhofer, beginning in 1814. He increased the dispersion by using more than one prism. He found an "almost countless number" of lines. He labeled the strongest dark lines A, B, C, D, etc. Frauenhofer between 1814 and 1823 discovered nearly 600 dark lines in the solar spectrum viewed at high resolution and designated the principal features with the letters A through K, and weaker lines with other letters (Table 1.4.1 ). Modern observations of sunlight can detect many thousands of lines. It is now understood that these lines are caused by absorption by the outer layers of the Sun.

     | 
        

             | Designation
             | Element
             | Wavelength (nm)
        
    
    Table 1.4.1 : Major Fraunhofer lines and the elements they are associated with.
    
        

             | y
             | O2
             | 898.765
        
        

             | Z
             | O2
             | 822.696
        
        

             | A
             | O2
             | 759.370
        
        

             | B
             | O2
             | 686.719
        
        

             | C
             | H
             | 656.281
        
        

             | a
             | O2
             | 627.661
        
        

             | D1
             | Na
             | 589.592
        
        

             | D2
             | Na
             | 588.995
        
        

             | D3 or d
             | He
             | 587.5618
        
    

The Fraunhofer lines are typical spectral absorption lines. These dark lines are produced whenever a cold gas is between a broad spectrum photon source and the detector. In this case, a decrease in the intensity of light in the frequency of the incident photon is seen as the photons are absorbed, then re-emitted in random directions, which are mostly in directions different from the original one. This results in an absorption line, since the narrow frequency band of light initially traveling toward the detector, has been turned into heat or re-emitted in other directions.

Figure 1.4.2 : Spectrum of blue sky. Dips are present at the Fraunhofer line wavelengths. (CC BY-SA 4.0; Eric Bajart via Wikipedia).

By contrast, if the detector sees photons emitted directly from a glowing gas, then the detector often sees photons emitted in a narrow frequency range by quantum emission processes in atoms in the hot gas, resulting in an emission line. In the Sun, Fraunhofer lines are seen from gas in the outer regions of the Sun, which are too cold to directly produce emission lines of the elements they represent.

Gases heated to incandescence were found by Bunsen, Kirkhoff and others to emit light with a series of sharp wavelengths. The emitted light analyzed by a spectrometer (or even a simple prism) appears as a multitude of narrow bands of color. These so called line spectra are characteristic of the atomic composition of the gas. The line spectra of several elements are shown in Figure 1.4.3 .

Figure 1.4.3 : The Emission Spectra of Elements Compared with Hydrogen. These images show (a) hydrogen gas, which is atomized to hydrogen atoms in the discharge tube; (b) neon; and (c) mercury. The strongest lines in the hydrogen spectrum are in the far UV Lyman series starting at 124 nm and below. The strongest lines in the mercury spectrum are at 181 and 254 nm, also in the UV; these are not shown. (CC BY-SA-NC; Anonymous by request).

## The Balmer Series of Hydrogen

Obviously, if any pattern could be discerned in the spectral lines for a specific atom (in contract to the mixture that Fraunhofer lines represent), that might be a clue as to the internal structure of the atom. One might be able to build a model. A great deal of effort went into analyzing the spectral data from the 1860's on. The big breakthrough was made by Johann Balmer, a math and Latin teacher at a girls' school in Basel, Switzerland. Balmer had done no physics before and made his great discovery when he was almost sixty.

Figure 1.4.4 : A schematic of the hydrogen spectrum shows several series named for those who contributed most to their determination. Part of the Balmer series is in the visible spectrum, while the Lyman series is entirely in the UV, and the Paschen series and others are in the IR. Values of \(n_{f}\) and \(n_{i}\) are shown for some of the lines (CC BY-SA; OpenStax).

Balmer decided that the most likely atom to show simple spectral patterns was the lightest atom, hydrogen. Ångström had measured the four visible spectral lines to have wavelengths 656.21, 486.07, 434.01 and 410.12 nm (Figure 1.4.4 ). Balmer concentrated on just these four numbers, and found they were represented by the phenomenological formula:

\[\lambda = b \left( \dfrac{n_2^2}{n_2^2 -4} \right) \label{1.4.1} \]

where \(b\) = 364.56 nm and \(n_2 = 3, 4, 5, 6\).

The first four wavelengths of Equation \(\ref{1.4.1}\) (with \(n_2\) = 3, 4, 5, 6) were in excellent agreement with the experimental lines from Ångström (Table 1.4.2 ). Balmer predicted that other lines exist in the ultraviolet that correspond to \(n_2 \ge 7\) and in fact some of them had already been observed, unbeknown to Balmer.

    Table 1.4.2 : The Balmer Series of Hydrogen Emission Lines
     | 
        

             | \(n_2\)
             | 3
             | 4
             | 5
             | 6
             | 7
             | 8
             | 9
             | 10
        
    
    
        

             | \(\lambda\)
             | 656
             | 486
             | 434
             | 410
             | 397
             | 389
             | 383
             | 380
        
        

             | color
             | red
             | teal
             | blue
             | indigo
             | violet
             | not visible
             | not visible
             | not visible
        
    

The \(n_2\) integer in the Balmer series extends theoretically to infinity and the series represents a monotonically increasing energy (and frequency) of the absorption lines with increasing \(n_2\) values. Moreover, the energy difference between successive lines decreased as \(n_2\) increases (1.4.4 ). This behavior converges to a highest possible energy as Example 1.4.1 demonstrates. If the lines are plot according to their \(\lambda\) on a linear scale, you will get the appearance of the spectrum in Figure 1.4.4 ; these lines are called the Balmer series.

Balmer's general formula (Equation \(\ref{1.4.1}\)) can be rewritten in terms of the inverse wavelength typically called the wavenumber (\(\widetilde{\nu}\)).

\[ \begin{align} \widetilde{\nu} &= \dfrac{1}{ \lambda} \\[4pt] &=R_H \left( \dfrac{1}{4} -\dfrac{1}{n_2^2}\right) \label{1.4.2} \end{align} \]

where \(n_2 = 3, 4, 5, 6\) and \(R_H\) is the Rydberg constant (discussed in the next section) equal to 109,737 cm-1.

He further conjectured that the 4 could be replaced by 9, 16, 25, … and this also turned out to be true - but these lines, further into the infrared, were not detected until the early twentieth century, along with the ultraviolet lines.

 

The relation between wavelength and frequency for electromagnetic radiation is

\[\lambda \nu= c \nonumber \]

In the SI system of units the wavelength, (\(\lambda\)) is measured in meters (m) and since wavelengths are usually very small one often uses the nanometer (nm) which is \(10^{-9}\; m\). The frequency (\(\nu\)) in the SI system is measured in reciprocal seconds 1/s − which is called a Hertz (after the discover of the photoelectron effect) and is represented by Hz.

It is common to use the reciprocal of the wavelength in centimeters as a measure of the frequency of radiation. This unit is called a wavenumber and is represented by (\(\widetilde{\nu}\)) and is defined by

\[ \begin{align*} \widetilde{\nu} &= \dfrac{1}{ \lambda} \\[4pt] &= \dfrac{\nu}{c} \end{align*} \]

Wavenumbers is a convenient unit in spectroscopy because it is directly proportional to energy. 

\[ \begin{align*} E &= \dfrac{hc}{\lambda} \nonumber \\[4pt] &= hc \times \dfrac{1}{\lambda} \nonumber \\[4pt] &= hc\widetilde{\nu} \label{energy} \\[4pt] &\propto \widetilde{\nu} \end{align*} \]

 

Calculate the longest and shortest wavelengths (in nm) emitted in the Balmer series of the hydrogen atom emission spectrum.

###### Solution

From the behavior of the Balmer equation (Equation \(\ref{1.4.1}\) and Table 1.4.2 ), the value of \(n_2\) that gives the longest (i.e., greatest) wavelength (\(\lambda\)) is the smallest value possible of \(n_2\), which is (\(n_2\)=3) for this series. This results in

\[ \begin{align*} \lambda_{longest} &= (364.56 \;nm) \left( \dfrac{9}{9 -4} \right) \\[4pt] &= (364.56 \;nm) \left( 1.8 \right) \\[4pt] &= 656.2\; nm \end{align*} \]

This is also known as the \(H_{\alpha}\) line of atomic hydrogen and is bright red (Figure \(\PageIndex{3a}\)).

For the shortest wavelength, it should be recognized that the shortest wavelength (greatest energy) is obtained at the limit of greatest (\(n_2\)):

\[ \lambda_{shortest} = \lim_{n_2 \rightarrow \infty} (364.56 \;nm) \left( \dfrac{n_2^2}{n_2^2 -4} \right) \nonumber \]

This can be solved via L'Hôpital's Rule, or alternatively the limit can be expressed via the equally useful energy expression (Equation \ref{1.4.2}) and simply solved:

\[ \begin{align*} \widetilde{\nu}_{greatest} &= \lim_{n_2 \rightarrow \infty} R_H \left( \dfrac{1}{4} -\dfrac{1}{n_2^2}\right) \\[4pt] &= \lim_{n_2 \rightarrow \infty} R_H \left( \dfrac{1}{4}\right) \\[4pt] &= 27,434 \;cm^{-1} \end{align*} \]

Since \( \dfrac{1}{\widetilde{\nu}}= \lambda\) in units of cm, this converts to 364 nm as the shortest wavelength possible for the Balmer series.

The Balmer series is particularly useful in astronomy because the Balmer lines appear in numerous stellar objects due to the abundance of hydrogen in the universe, and therefore are commonly seen and relatively strong compared to lines from other elements.


## 1.5: The Rydberg Formula and the Hydrogen Atomic Spectrum
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.05%3A_The_Rydberg_Formula_and_the_Hydrogen_Atomic_Spectrum

- Describe Rydberg's theory for the hydrogen spectra.
    
- Interpret the hydrogen spectrum in terms of the energy states of electrons.

In an amazing demonstration of mathematical insight, in 1885 Balmer came up with a simple formula for predicting the wavelength of any of the lines in atomic hydrogen in what we now know as the Balmer series. Three years later, Rydberg generalized this so that it was possible to determine the wavelengths of any of the lines in the hydrogen emission spectrum. Rydberg suggested that all atomic spectra formed families with this pattern (he was unaware of Balmer's work). It turns out that there are families of spectra following Rydberg's pattern, notably in the alkali metals, sodium, potassium, etc., but not with the precision the hydrogen atom lines fit the Balmer formula, and low values of \(n_2\) predicted wavelengths that deviate considerably.

Rydberg's phenomenological equation is as follows:

\[ \begin{align} \widetilde{\nu} &= \dfrac{1}{ \lambda} \\[4pt] &=R_H \left( \dfrac{1}{n_1^2} -\dfrac{1}{n_2^2}\right) \label{1.5.1} \end{align} \]

where \(R_H\) is the Rydberg constant and is equal to 109,737 cm-1 (\(2.18 \times 10^{−18}\, J\)) and \(n_1\) and \(n_2\) are integers (whole numbers) with \(n_2 > n_1\).

For the Balmer lines, \(n_1 =2\) and \(n_2\) can be any whole number between 3 and infinity. The various combinations of numbers that can be substituted into this formula allow the calculation the wavelength of any of the lines in the hydrogen emission spectrum; there is close agreement between the wavelengths generated by this formula and those observed in a real spectrum.

## Other Series

The results given by Balmer and Rydberg for the spectrum in the visible region of the electromagnetic radiation start with \(n_2 = 3\), and \(n_1=2\). Is there a different series with the following formula (e.g., \(n_1=1\))?

\[\dfrac{1}{\lambda} = R_{\textrm H} \left(\dfrac{1}{1^2} - \dfrac{1}{n^2} \right ) \label{1.5.2} \]

The values for \(n_2\) and wavenumber \(\widetilde{\nu}\) for this series would be:

    Table 1.5.1
: The Lyman Series of Hydrogen Emission Lines (\(n_1=1\))
     | 
        

             | \(n_2\)
             | 2
             | 3
             | 4
             | 5
             | ...
        
    
    
        

             | \(\lambda\) (nm)
             | 121
             | 102
             | 97
             | 94
             | ...
        
        

             | \(\widetilde{\nu}\) (cm-1)
             | 82,2291
             | 97,530
             | 102,864
             | 105,332
             | ...
        
    

Do you know in what region of the electromagnetic radiation these lines are? Of course, these lines are in the UV region, and they are not visible, but they are detected by instruments; these lines form a Lyman series. The existences of the Lyman series and Balmer's series suggest the existence of more series. For example, the series with \(n_1 = 3\) and \(n_2 = 4, 5, 6, 7, ...\) is called Paschen series.

 

The spectral lines are grouped into series according to \(n_1\) values. Lines are named sequentially starting from the longest wavelength/lowest frequency of the series, using Greek letters within each series. For example, the (\(n_1=1/n_2=2\)) line is called "Lyman-alpha" (Ly-\(\alpha\)), while the (\(n_1=3/n_2=7\)) line is called "Paschen-delta" (Pa-\(δ\)). The first six series have specific names:

    
- Lyman series with  \(n_1 = 1\)
    
- Balmer series with  \(n_1 = 2\)
    
- Paschen series (or Bohr series) with  \(n_1 = 3\)
    
- Brackett series with  \(n_1 = 4\)
    
- Pfund series with  \(n_1 = 5\)
    
- Humphreys series with  \(n_1 = 6\)

 

The so-called Lyman series of lines in the emission spectrum of hydrogen corresponds to transitions from various excited states to the n = 1 orbit. Calculate the wavelength of the lowest-energy line in the Lyman series to three significant figures. In what region of the electromagnetic spectrum does it occur?

Given: lowest-energy orbit in the Lyman series

Asked for: wavelength of the lowest-energy Lyman line and corresponding region of the spectrum

###### Strategy

    
- Substitute the appropriate values into Equation \(\ref{1.5.1}\) (the Rydberg equation) and solve for \(\lambda\).
    
- Locate the region of the electromagnetic spectrum corresponding to the calculated wavelength.

###### Solution

We can use the Rydberg equation (Equation \ref{1.5.1}) to calculate the wavelength:

\[ \dfrac{1}{\lambda }=R_H \left ( \dfrac{1}{n_{1}^{2}} - \dfrac{1}{n_{2}^{2}}\right ) \nonumber \]

###### Solution A

For the Lyman series, \(n_1 = 1\).

\[ \begin{align*} \dfrac{1}{\lambda } &=R_H \left ( \dfrac{1}{n_{1}^{2}} - \dfrac{1}{n_{2}^{2}}\right ) \\[4pt] &=1.097 \times 10^{7}\, m^{-1}\left ( \dfrac{1}{1}-\dfrac{1}{4} \right )\\[4pt] &= 8.228 \times 10^{6}\; m^{-1} \end{align*} \nonumber \]

Spectroscopists often talk about energy and frequency as equivalent. The cm-1 unit (wavenumbers) is particularly convenient. We can convert the answer in part A to cm-1.

\[ \begin{align*} \widetilde{\nu} &=\dfrac{1}{\lambda } \\[4pt] &= 8.228\times 10^{6}\cancel{m^{-1}}\left (\dfrac{\cancel{m}}{100\;cm} \right ) \\[4pt] &= 82,280\: cm^{-1} \end{align*} \nonumber \]

and

\[\lambda = 1.215 \times 10^{−7}\; m = 122\; nm \nonumber \]

This emission line is called Lyman alpha and is the strongest atomic emission line from the sun and drives the chemistry of the upper atmosphere of all the planets producing ions by stripping electrons from atoms and molecules. It is completely absorbed by oxygen in the upper stratosphere, dissociating O2 molecules to O atoms which react with other O2 molecules to form stratospheric ozone

###### Solution B

his wavelength is in the ultraviolet region of the spectrum.

 

The Pfund series of lines in the emission spectrum of hydrogen corresponds to transitions from higher excited states to the \(n_1 = 5\). Calculate the wavelength of the second line in the Pfund series to three significant figures. In which region of the spectrum does it lie?

    Answer
    
    
\(4.65 \times 10^3\, nm\); infrared
    

The above discussion presents only a phenomenological description of hydrogen emission lines and fails to provide a probe of the nature of the atom itself. Clearly a continuum model based on classical mechanics is not applicable, and as the next Section demonstrates, a simple connection between spectra and atomic structure can be formulated.


## 1.6: Matter Has Wavelike Properties
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.06%3A_Matter_Has_Wavelike_Properties

- To introduce the wave-particle duality of light extends to matter
    
- To describe how matter (e.g., electrons and protons) can exhibit wavelike properties, e.g., interference and diffraction patterns
    
- To use algebra to find the de Broglie wavelength or momentum of a particle when either one of these quantities is given

The next real advance in understanding the atom came from an unlikely quarter - a student prince in Paris. Prince Louis de Broglie was a member of an illustrious family, prominent in politics and the military since the 1600's. Louis began his university studies with history, but his elder brother Maurice studied x-rays in his own laboratory, and Louis became interested in physics. After World War I, de Broglie focused his attention on Einstein's two major achievements, the theory of special relativity and the quantization of light waves. He wondered if there could be some connection between them. Perhaps the quantum of radiation really should be thought of as a particle. De Broglie suggested that if waves (photons) could behave as particles, as demonstrated by the photoelectric effect, then the converse, namely that particles could behave as waves, should be true. He associated a wavelength \(\lambda\) to a particle with momentum \(p\) using Planck's constant as the constant of proportionality:

\[\lambda =\dfrac{h}{p} \label{1.6.1} \]

which is called the de Broglie wavelength. The fact that particles can behave as waves but also as particles, depending on which experiment you perform on them, is known as the wave-particle duality.

 

From the discussion of the photoelectric effect, we have the first part of the particle-wave duality, namely, that electromagnetic waves can behave like particles. These particles are known as photons, and they move at the speed of light. Any particle that moves at or near the speed of light has kinetic energy given by Einstein's special theory of relatively. In general, a particle of mass \(m\) and momentum \(p\) has an energy

\[E=\sqrt{p^2 c^2+m^2 c^4} \label{1.6.2} \]

Note that if \(p=0\), this reduces to the famous rest-energy expression \(E=mc^2\). However, photons are massless particles (technically rest-massless) that always have a finite momentum \(p\). In this case, Equation \ref{1.6.2} becomes 

\[E=pc. \nonumber \]

From Planck's hypothesis, one quantum of electromagnetic radiation has energy \(E=h\nu\). Thus, equating these two expressions for the kinetic energy of a photon, we have 

\[h\nu =\dfrac{hc}{\lambda}=pc \label{1.6.4} \]

Solving for the wavelength \(\lambda\) gives Equation \ref{1.6.1}:

\[\lambda=\dfrac{h}{p}= \dfrac{h}{mv} \nonumber \]

where \(v\) is the velocity of the particle. Hence, de Broglie argued that if particles can behave as waves, then a relationship like this, which pertains particularly to waves, should also apply to particles. 

Equation \ref{1.6.1} allows us to associate a wavelength \(\lambda\) to a particle with momentum \(p\). As the momentum increases, the wavelength decreases. In both cases, this means the energy becomes larger. i.e., short wavelengths and high momenta correspond to high energies.

It is a common feature of quantum mechanics that particles and waves with short wavelengths correspond to high energies and vice versa.

Having decided that the photon might well be a particle with a rest mass, even if very small, it dawned on de Broglie that in other respects it might not be too different from other particles, especially the very light electron. In particular, maybe the electron also had an associated wave. The obvious objection was that if the electron was wavelike, why had no diffraction or interference effects been observed? But there was an answer. If de Broglie's relation between momentum and wavelength also held for electrons, the wavelength was sufficiently short that these effects would be easy to miss. As de Broglie himself pointed out, the wave nature of light is not very evident in everyday life. As the next section will demonstrate, the validity of de Broglie’s proposal was confirmed by electron diffraction experiments of G.P. Thomson in 1926 and of C. Davisson and L. H. Germer in 1927. In these experiments it was found that electrons were scattered from atoms in a crystal and that these scattered electrons produced an interference pattern. These diffraction patterns are characteristic of wave-like behavior and are exhibited by both electrons (i.e., matter) and electromagnetic radiation (i.e., light).

 

Calculate the de Broglie wavelength for an electron with a kinetic energy of 1000 eV.

###### Solution

To calculate the de Broglie wavelength (Equation \ref{1.6.1}), the momentum of the particle must be established and requires knowledge of both the mass and velocity of the particle. The mass of an electron is \(9.109383 \times 10^{−28}\; g\) and the velocity is obtained from the given kinetic energy of 1000 eV:

\[\begin{align*} KE &= \dfrac{mv^2}{2} \\[4pt] &= \dfrac{p^2}{2m} = 1000 \;eV \end{align*} \]

Solve for momentum

\[ p = \sqrt{2 m KE} \nonumber \]

convert to SI units

\[ p = \sqrt{(1000 \; \cancel{eV}) \left( \dfrac{1.6 \times 10^{-19} \; J}{1\; \cancel{ eV}} \right) (2) (9.109383 \times 10^{-31}\; kg)} \nonumber \]

expanding definition of joule into base SI units and cancel

\[\begin{align*} p &= \sqrt{(3.1 \times 10^{-16} \;kg \cdot m^2/s^2 ) (9.109383 \times 10^{-31}\; kg)} \\[4pt] &= \sqrt{ 2.9 \times 10^{-40 }\, kg^2 \;m^2/s^2 } \\[4pt] &= 1.7 \times 10^{-23} kg \cdot m/s \end{align*} \]

Now substitute the momentum into the equation for de Broglie's wavelength (Equation \(\ref{1.6.1}\)) with Planck's constant (\(h = 6.626069 \times 10^{−34}\;J \cdot s\)). After expanding units in Plank's constant

\[\begin{align*} \lambda &=\dfrac{h}{p} \\[4pt] &= \dfrac{6.626069 \times 10^{−34}\;kg \cdot m^2/s}{1.7 \times 10^{-23} kg \cdot m/s} \\[4pt] &= 3.87 \times 10^{-11}\; m \\[4pt] &=38.9\; pm \end{align*} \]

 

Calculate the de Broglie wavelength for a fast ball thrown at 100 miles per hour and weighing 4 ounces. Comment on whether the wave properties of baseballs could be experimentally observed.

    Answer
    
    
Following the unit conversions below, a 4 oz baseball has a mass of 0.11 kg. The velocity of a fast ball thrown at 100 miles per hour in m/s is 44.7 m/s.

    
\[ m = \left(4 \; \cancel{oz}\right)\left(\frac{0.0283 \; kg}{1 \; \cancel{oz}}\right) = 0.11 kg \nonumber \]

    
\[ v = \left(\frac{100 \; \cancel{mi}}{\cancel{hr}}\right) \left(\frac{1609.34 \; m}{\cancel{mi}}\right) \left( \frac{1 \; \cancel{hr}}{3600 \; s}\right) = 44.7 \; m/s \nonumber \]

    
The de Broglie wavelength of this fast ball is:

    
\[ \lambda = \frac{h}{mv} = \frac{6.626069 \times 10^{-34}\;kg \cdot m^2/s}{(0.11 \; kg)(44.7 \;m/s)} = 1.3 \times 10^{-34} m \nonumber \]
    

 

If an electron and a proton have the same velocity, which would have the longer de Broglie wavelength?

    
- The electron
    
- The proton
    
- They would have the same wavelength

    Answer
    
    
Equation \ref{1.6.1} shows that the de Broglie wavelength of a particle's matter wave is inversely proportional to its momentum (mass times velocity). Therefore the smaller mass particle will have a smaller momentum and longer wavelength. The electron is the lightest and will have the longest wavelength.
    

This was the prince's Ph.D. thesis, presented in 1924. His thesis advisor was somewhat taken aback, and was not sure if this was sound work. He asked de Broglie for an extra copy of the thesis, which he sent to Einstein. Einstein wrote shortly afterwards: "I believe it is a first feeble ray of light on this worst of our physics enigmas" and the prince got his Ph.D.


## 1.7: de Broglie Waves can be Experimentally Observed
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.07%3A_de_Broglie_Waves_can_be_Experimentally_Observed

- To present the experimental evidence behind the wave-particle duality of matter

The validity of de Broglie’s proposal was confirmed by electron diffraction experiments of G.P. Thomson in 1926 and of C. Davisson and L. H. Germer in 1927. In these experiments it was found that electrons were scattered from atoms in a crystal and that these scattered electrons produced an interference pattern. The interference pattern was just like that produced when water waves pass through two holes in a barrier to generate separate wave fronts that combine and interfere with each other. These diffraction patterns are characteristic of wave-like behavior and are exhibited by both matter (e.g., electrons and neutrons) and electromagnetic radiation. Diffraction patterns are obtained if the wavelength is comparable to the spacing between scattering centers.

Diffraction occurs when waves encounter obstacles whose size is comparable with its wavelength.

Continuing with our analysis of experiments that lead to the new quantum theory, we now look at the phenomenon of electron diffraction.

## Diffraction of Light (Light as a Wave)

It is well-known that light has the ability to diffract around objects in its path, leading to an interference pattern that is particular to the object. This is, in fact, how holography works (the interference pattern is created by allowing the diffracted light to interfere with the original beam so that the hologram can be viewed by shining the original beam on the image). A simple illustration of light diffraction is the Young double slit experiment (Figure 1.7.1
). Here, light as waves (pictured as waves in a plane parallel to the double slit apparatus) impinge on the two slits. Each slit then becomes a point source for spherical waves that subsequently interfere with each other, giving rise to the light and dark fringes on the screen at the right.

Figure 1.7.1
: Young double slit experiment. Two slits are illuminated by a plane light waves. (CC BY-NC; Ümit Kaya via LibreTexts)

The double-slit experiments are direct demonstration of wave phenomena via observed interference. These types of experiment were first performed by Thomas Young in 1801, as a demonstration of the wave behavior of light. In the basic version of this experiment, light is illuminated only a plate pierced by two parallel slits, and the light passing through the two slits is observed on a screen behind the plate (Figures 1.7.1
 and 1.7.2
).

Figure 1.7.2
: Amplitude of particles through (a) left slit, (b) right slit, (c) through both slits. In absence of wavelength interference behavior, the intensity will be the sum of each single slit results (red) and when there is interference, pronounced oscillations in intensity is observed (blue curve). (CC BY; Ümit Kaya via LibreTexts)

The wave nature of light causes the light waves passing through the two slits to interfere, producing bright and dark bands on the screen – a result that would not be expected if light consisted of classical particles (Figure \(\PageIndex{0c}\)). However, the light is always found to be absorbed at the screen at discrete points, as individual particles (not waves); the interference pattern appears via the varying density of these particle hits on the screen. Furthermore, versions of the experiment that include detectors at the slits find that each detected photon passes through one slit (as would a classical particle), and not through both slits (as would a wave).

Interference is a wave phenomenon in which two (or more) waves superimpose to form a resultant wave of greater or lower amplitude. It is the primary property used to identify wave behavior.

## Diffraction of Electrons (Electrons as Waves)

According to classical physics, electrons should behave like particles - they travel in straight lines and do not curve in flight unless acted on by an external agent, like a magnetic field. In this model, if we fire a beam of electrons through a double slit onto a detector, we should get two bands of "hits", much as you would get if you fired a machine gun at the side of a house with two windows - you would get two areas of bullet-marked wall inside, and the rest would be intact (Figure 1.7.3
 (left) and Figure 1.7.2
).

Figure 1.7.3
: (left) classical model of electrons. (right) wave property of electrons. (CC BY-NC; Ümit Kaya via LibreTexts)

However, if the slits are made small enough and close enough together, we actually observe the electrons are diffracting through the slits and interfering with each other just like waves (Figure 1.7.3
(right) and Figure 1.7.2
a,b). This means that the electrons have wave-particle duality, just like photons, in agreement with de Broglie's hypothesis discussed previously. In this case, they must have properties like wavelength and frequency. We can deduce the properties from the behavior of the electrons as they pass through our diffraction grating.

This was a pivotal result in the development of quantum mechanics. Just as the photoelectric effect demonstrated the particle nature of light, the Davisson–Germer experiment showed the wave-nature of matter, and completed the theory of wave-particle duality. For physicists this idea was important because it meant that not only could any particle exhibit wave characteristics, but that one could use wave equations to describe phenomena in matter if one used the de Broglie wavelength.

Figure 1.7.4
: An image of an ant in a scanning electron microscope based on the wave properties of electrons. (Public Domain; United States Geological Survey, an agency of the United States Department of the Interior)

An electron microscope use a beam of accelerated electrons as a source of illumination. Since the wavelength of electrons can be up to 100,000 times shorter than that of visible light photons, electron microscopes have a higher resolving power than light microscopes and can reveal the structure of smaller objects. A transmission electron microscope can achieve better than 50 pm resolution and magnifications of up to about 10,000,000x whereas most light microscopes are limited by diffraction to about 200 nm resolution and useful magnifications below 2000x (Figure 1.7.4
).

 

An electron, indeed any particle, is neither a particle nor a wave. Describing the electron as a particle is a mathematical model that works well in some circumstances while describing it as a wave is a different mathematical model that works well in other circumstances. When you choose to do some calculation of the electron's behavior that treats it either as a particle or as a wave, you're not saying the electron is a particle or is a wave: you're just choosing the mathematical model that makes it easiest to do the calculation.

## Neutron Diffraction (Neutrons as Waves)

Like all quantum particles, neutrons can also exhibit wave phenomena and if that wavelength is short enough, atoms or their nuclei can serve as diffraction obstacles. When a beam of neutrons emanating from a reactor is slowed down and selected properly by their speed, their wavelength lies near one angstrom (0.1 nanometer), the typical separation between atoms in a solid material. Such a beam can then be used to perform a diffraction experiment. Neutrons interact directly with the nucleus of the atom, and the contribution to the diffracted intensity depends on each isotope; for example, regular hydrogen and deuterium contribute differently. It is also often the case that light (low Z) atoms contribute strongly to the diffracted intensity even in the presence of large Z atoms.

 

Neutrons have no electric charge, so they do not interact with the atomic electrons. Hence, they are very penetrating (e.g., typically 10 cm in lead). Neutron diffraction was proposed in 1934, to exploit de Broglie’s hypothesis about the wave nature of matter. Calculate the momentum and kinetic energy of a neutron whose wavelength is comparable to atomic spacing (\(1.8 \times 10^{-10}\, m\)).

###### Solution

This is a simple use of de Broglie’s equation

\[\lambda = \dfrac{h}{p} \nonumber \]

where we recognize that the wavelength of the neutron must be comparable to atomic spacing (let's assumed equal for convenience, so \(\lambda = 1.8 \times 10^{-10}\, m\)). Rearranging the de Broglie wavelength relationship above to solve for momentum (\(p\)):

\[\begin{align} p &= \dfrac{h}{\lambda} \nonumber \\[4pt] &= \dfrac{6.6 \times 10^{-34} J s}{1.8 \times 10^{-10} m} \nonumber \\[4pt] &= 3.7 \times 10^{-24}\, kg \,\,m\, \,s^{-1} \nonumber \end{align} \nonumber \]

The relationship for kinetic energy is

\[KE = \dfrac{1}{2} mv^2 = \dfrac{p^2}{2m} \nonumber \]

where \(v\) is the velocity of the particle. From the reference table of physical constants, the mass of a neutron is \(1.6749273 \times 10^{−27}\, kg\), so

\[\begin{align*} KE &= \dfrac{(3.7 \times 10^{-24}\, kg \,\,m\, \,s^{-1} )^2}{2 (1.6749273 \times 10^{−27}\, kg)} \\[4pt] &=4.0 \times 10^{-21} J \end{align*} \]

The neutrons released in nuclear fission are ‘fast’ neutrons, i.e. much more energetic than this. Their wavelengths be much smaller than atomic dimensions and will not be useful for neutron diffraction. We slow down these fast neutrons by introducing a "moderator", which is a material (e.g., graphite) that neutrons can penetrate, but will slow down appreciably.


## 1.8: The Bohr Theory of the Hydrogen Atom
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.08%3A_The_Bohr_Theory_of_the_Hydrogen_Atom

- Introduce the fundamentals behind the Bohr Atom and demonstrate it can predict the Rydberg's equation for the atomic spectrum of hydrogen

## Rutherford's Failed Planetary Atom

Ernest Rutherford had proposed a model of atoms based on the \(\alpha\)-particle scattering experiments of Hans Geiger and Ernest Marsden. In these experiments helium nuclei (\(\alpha\)-particles) were shot at thin gold metal foils. Most of the particles were not scattered; they passed unchanged through the thin metal foil. Some of the few that were scattered were scattered in the backward direction; i.e. they recoiled. This backward scattering requires that the foil contain heavy particles. When an \(\alpha\)-particle hits one of these heavy particles it simply recoils backward, just like a ball thrown at a brick wall. Since most of the \(α\)-particles don’t get scattered, the heavy particles (the nuclei of the atoms) must occupy only a very small region of the total space of the atom. Most of the space must be empty or occupied by very low-mass particles. These low-mass particles are the electrons that surround the nucleus.

There are some basic problems with the Rutherford model. The Coulomb force that exists between oppositely charge particles means that a positive nucleus and negative electrons should attract each other, and the atom should collapse. To prevent the collapse, the electron was postulated to be orbiting the positive nucleus. The Coulomb force (discussed below) is used to change the direction of the velocity, just as a string pulls a ball in a circular orbit around your head or the gravitational force holds the moon in orbit around the Earth. The origin for this hypothesis that suggests this perspective is plausible is the similarity of gravity and Coulombic interactions. The expression for the force of gravity between two masses (Newton's Law of gravity) is

\[F_{gravity} \propto \dfrac{m_1m_2}{r^2}\label{1.8.1}   \]

with \(m_1\) and \(m_2\) representing the mass of object 1 and 2, respectively and \(r\) representing the distance between the objects centers

The expression for the Coulomb force between two charged species is

\[F_{Coulomb} \propto \dfrac{Q_1Q_2}{r^2}\label{1.8.2}   \]

with \(Q_1\) and \(Q_2\) representing the charge of object 1 and 2, respectively and \(r\) representing the distance between the objects centers.

However, this analogy has a problem too. An electron going around in a circle is constantly being accelerated because its velocity vector is changing. A charged particle that is being accelerated emits radiation. This property is essentially how a radio transmitter works. A power supply drives electrons up and down a wire and thus transmits energy (electromagnetic radiation) that your radio receiver picks up. The radio then plays the music for you that is encoded in the waveform of the radiated energy.

Figure 1.8.1
: The classical death spiral of an electron around a nucleus. (CC BY-NC; Ümit Kaya via LibreTexts)

If the orbiting electron is generating radiation, it is losing energy. If an orbiting particle loses energy, the radius of the orbit decreases. To conserve angular momentum, the frequency of the orbiting electron increases. The frequency increases continuously as the electron collapses toward the nucleus. Since the frequency of the rotating electron and the frequency of the radiation that is emitted are the same, both change continuously to produce a continuous spectrum and not the observed discrete lines. Furthermore, if one calculates how long it takes for this collapse to occur, one finds that it takes about \(10^{‑11}\) seconds. This means that nothing in the world based on the structure of atoms could exist for longer than about \(10^{-11}\) seconds. Clearly something is terribly wrong with this classical picture, which means that something was missing at that time from the known laws of physics.

 

A conservative force is dependent only on the position of the object. If a force is conservative, it is possible to assign a numerical value for the potential at any point. When an object moves from one location to another, the force changes the potential energy of the object by an amount that does not depend on the path taken. The potential can be constructed as simple derivatives for 1-D forces:

\[F = -\dfrac{dV}{dx} \nonumber \]

or as gradients in 3-D forces

\[F = -\nabla V \nonumber \]

where \(\nabla\) is the vector of partial derivatives

\[\nabla = \left ( \dfrac{\partial}{\partial x}, \dfrac{\partial}{\partial y}, \dfrac{\partial}{\partial z} \right) \nonumber \]

The most familiar conservative forces are gravity and Coulombic forces.

The Coulomb force law (Equation \(\ref{1.8.2}\)) comes from the corresponding Coulomb potential (sometimes call electrostatic potential)

\[V(r)=\dfrac{kQ_1 Q_2}{r} \label{1.8.5}   \]

and it can be easily verified that the Coulombic force from this interaction (\(F(r)\)) is

\[F(r)=-\dfrac{dV}{dr} \label{1.8.6}   \]

As \(r\) is varied, the energy will change, so that we have an example of a potential energy curve \(V(r)\) (Figure \(\PageIndex{2; left}\)). If \(Q_1\) and \(Q_2\) are the same sign, then the curve which is a purely repulsive potential, i.e., the energy increases monotonically as the charges are brought together and decreases monotonically as they are separated. From this, it is easy to see that like charges (charges of the same sign) repel each other.

Figure 1.8.2
: Potential energy curve for the Coulomb interactions between two charges of same sign (left) and opposite signs (right). (CC BY-NC; Ümit Kaya via LibreTexts)

If the charges are of opposite sign, then the curve appears roughly Figure \(\PageIndex{2; right}\) and this is a purely attractive potential. Thus, the energy decreases as the charges are brought together, implying that opposite charges attract

## The Bohr Model

It is observed that line spectra discussed in the previous sections show that hydrogen atoms absorb and emit light at only discrete wavelengths. This observation is connected to the discrete nature of the allowed energies of a quantum mechanical system. Quantum mechanics postulates that, in contrast to classical mechanics, the energy of a system can only take on certain discrete values. This leaves us with the question: How do we determine what these allowed discrete energy values are? After all, it seems that Planck's formula for the allowed energies came out of nowhere.

The model we will describe here, due to Niels Bohr in 1913, is an early attempt to predict the allowed energies for single-electron atoms such as \(\ce{H}\), \(\ce{He^{+}}\), \(\ce{Li^{2+}}\), \(\ce{Be^{3+}}\), etc. Although Bohr's reasoning relies on classical concepts and hence, is not a correct explanation, the reasoning is interesting, and so we examine this model for its historical significance.

Figure 1.8.3
: Bohr atom with an electron revolving around a fixed nucleus. (CC BY-NC; Ümit Kaya via LibreTexts)

Consider a nucleus with charge \(+Ze\) and one electron orbiting the nucleus. In this analysis, we will use another representation of the constant \(k\) in Coulomb's law (Equation \(\ref{1.8.5}\)), which is more commonly represented in the form:

\[k=\dfrac{1}{4\pi \epsilon_0} \label{1.8.7}   \]

where \(\epsilon_0\) is known as the permittivity of free space with the numerical value \(\epsilon_0 = 8.8541878\times 10^{-12} \ C^2 J^{-1} m^{-1}\). 

The total energy of the electron (the nucleus is assumed to be fixed in space at the origin) is the sum of kinetic and potential energies: 

\[E_{total}=\underset{\text{kinetic energy}}{\dfrac{p^2}{2m_e}} - \underset{\text{potential energy}}{\dfrac{Ze^2}{4\pi \epsilon_0 r}} \nonumber \]

The force on the electron is 

\[\vec{F}=-\dfrac{Ze^2}{4\pi \epsilon_0 r^3}r \nonumber \]

and its magnitude is

\[F=|\vec{F}|=\dfrac{Ze^2}{4\pi \epsilon_0 r^3}|r|=\dfrac{Ze^2}{4\pi \epsilon_0 r^2} \nonumber \]

since \(\vec{F}=m_e \vec{a}\), the magnitude, it follows that \(|\vec{F}|=m_e |\vec{a}|\). If we assume that the orbit is circular, then the acceleration is purely centripetal, so 

\[|a|=\dfrac{v^2}{r} \nonumber \]

where \(v\) is the velocity of the electron. Equating force \(|F|\) to \(m_e |a|\), we obtain 

\[\dfrac{Ze^2}{4\pi \epsilon_0 r^2}=m_e\dfrac{v^2}{r} \nonumber \]

or 

\[\dfrac{Ze^2}{4\pi \epsilon_0}=m_e v^2 r \nonumber \]

or 

\[\dfrac{Ze^2 m_e r}{4\pi \epsilon_0}=(m_e vr)^2 \label{1.8.14}   \]

The reason for writing the equation this way is that the quantity \(m_e vr\) is the classical orbital angular momentum of the electron. Bohr was familiar with Maxwell's theory of classical electromagnetism and knew that in a classical theory, the orbiting electron should radiate energy away and eventually collapse into the nucleus (Figure 1.8.1
). He circumvented this problem by following Planck's idea underlying blackbody radiation and positing that the orbital angular momentum \(m_e vr\) of the electron could only take on specific values 

\[m_e vr=n\hbar\label{1.8.15}   \]

with \(n=1,2,3,...\).

Note that the electron must be in motion, so \(n=0\) is not allowed.

Substituting Equation \(\ref{1.8.15}\) into the Equation \(\ref{1.8.14}\), we find

\[\dfrac{Ze^2 m_e r}{4\pi \epsilon_0}=n^2 (\hbar)^2\label{1.8.16}   \]

Equation \ref{1.8.16} implies that orbits could only have certain allowed radii

\[\begin{align}r_n &= \dfrac{4\pi \epsilon_0 \hbar^2}{Ze^2 m_e}n^2 \\[4pt] &=\dfrac{a_0}{Z}n^2 \label{1.8.16B} \end{align}   \]

with \(n=1,2,3,...\). The collection of constants has been defined to be \(a_0\)

\[a_0=\dfrac{4\pi \epsilon_0 \hbar^2}{e^2 m_e} \nonumber \]

a quantity that is known as the Bohr radius.

We can also calculate the allowed momenta since \(m_e vr=n\hbar\), and \(p=m_e v\). Thus,

\[\begin{align*}p_n r_n &=n\hbar \\[4pt] p_n &=\dfrac{n\hbar}{r_n}\\[4pt] &=\dfrac{\hbar Z}{a_0 n} \\[4pt] &= \dfrac{Ze^2 m_e}{4\pi \epsilon_0 \hbar n}\end{align*} \]

From \(p_n\) and \(r_n\), we can calculate the allowed energies from 

\[E_n=\dfrac{p^2_n}{2m_e}-\dfrac{Ze^2}{4\pi \epsilon_0 r_n} \nonumber \]

Substituting in the expressions for \(p_n\) and \(r_n\) and simplifying gives 

\[E_n=-\dfrac{Z^2 e^4 m_e}{32\pi^2 \epsilon_{0}^{2}\hbar^2}\dfrac{1}{n^2}=-\dfrac{e^4 m_e}{8 \epsilon_{0}^{2}h^2}\dfrac{Z^2}{n^2} \label{1.8.20}   \]

We can redefine a new energy scale by defining the Rydberg as

\[1 \ Ry = \dfrac{e^4 m_e}{8\epsilon_{0}^{2} h^2} =2.18\times 10^{-18} \ J. \nonumber \]

and this simplifies the allowed energies predicted by the Bohr model (Equation \ref{1.8.20}) as

\[E_n=-(2.18\times 10^{-18})\dfrac{Z^2}{n^2} \ J=-\dfrac{Z^2}{n^2} \ R_y \label{1.8.21}   \]

Hence, the energy of the electron in an atom also is quantized. Equation \(\ref{1.8.21}\) gives the energies of the electronic states of the hydrogen atom. It is very useful in analyzing spectra to represent these energies graphically in an energy-level diagram. An energy-level diagram has energy plotted on the vertical axis with a horizontal line drawn to locate each energy level (Figure 1.8.4
).

Figure 1.8.4
: Energy levels predicted by the Bohr model of hydrogen (\(Z=1\)). (CC BY-NC; Ümit Kaya via LibreTexts)

These turn out to be the correct energy levels, apart from small corrections that cannot be accounted for in this pseudo-classical treatment. Despite the fact that the energies are essentially correct, the Bohr model masks the true quantum nature of the electron, which only emerges from a fully quantum mechanical analysis.

 

Calculate a value for the Bohr radius using Equation \(\ref{1.8.16}\) to check that this equation is consistent with the value 52.9 pm. What would the radius be for \(n = 1\) in the \(\ce{Li^{2+}}\) ion?

    Answer
    
    
Starting from Equation \ref{1.8.16} and solving for \(r\):

    
\[ \begin{align*} \dfrac{Ze^2m_er}{4πϵ_0} &=n^2ℏ^2 \\ r &=\dfrac{4 n^2 \hbar^2 πϵ_0}{Z e^2 m_e} \end{align*}  \nonumber \]

    
with

    
        
- \(e\) is the fundamental charge: \(e=1.60217662 \times 10^{-19}C^2\)
        
- \(m_e\) is the mass of an electron: \(m_e= 9.10938356 \times 10^{-31}kg\)
        
- \(\epsilon_o\) is the permittivity of free space: \(\epsilon_o = 8.854 \times 10^{-12}C^2N^{-1}m^{-2}\)
        
- \(\hbar\) is the reduced planks constant: \(\hbar=1.0546 \times 10^{-34}m^2kg/s\)
    

    
For the ground-state of the hydrogen atom: \(Z=1\) and \(n=1\).

    
\[ \begin{align*} r &=\dfrac{4 \hbar^2 πϵ_0}{e^2m_e} \\ &= \dfrac{4 (1.0546 \times 10^{-34}m^2kg/s)^2 \times π \times 8.854 \times 10^{-12}C^2N^{-1}m^{-2}}{(1.60217662 \times 10^{-19}C)^2(9.10938356 \times 10^{-31}kg)} \\ &=5.29 \times 10^{-11}m = 52.9\, pm\end{align*}  \nonumber \]

    
For the ground-state of the lithium +2 ion: \(Z=3\) and \(n=1\)

    
\[ \begin{align*} r &=\dfrac{4 \hbar^2 πϵ_0}{3 e^2m_e} \\ &= \dfrac{4 (1.0546 \times 10^{-34}m^2kg/s)^2 \times π \times 8.854\times10^{-12}C^2N^{-1}m^{-2}}{3(1.60217662 \times 10^{-19}C)^2(9.10938356 \times 10^{-31}kg)} \\ &=1.76 \times 10^{-11}m = 17.6 \,pm\end{align*}  \nonumber \]

    
As expected, the \(\ce{Li^{2+}}\) has a smaller radius than the \(\ce{H}\) atoms because of the increased nuclear charge.
    

 

How do the radii of the hydrogen orbits vary with \(n\)? Prepare a graph showing \(r\) as a function of \(n\). States of hydrogen atoms with \(n = 200\) have been prepared (called Rydberg states). What is the diameter of the atoms in these states?

    Answer
    
    
This is a straightforward application of Equation of \ref{1.8.16B}. The hydrogen atom has only certain allowable radii and these radii can be predicted from the equation that relates them with each \(n\). Note that the electron must be in motion so \(n = 0\) is not allowed.

    
    This plot shows the relationship of radius as a function of \(n\). Note that at \(n=1\) the radius is not zero. (CC BY-NC; Ümit Kaya via LibreTexts)
    

    
\(4 \pi \epsilon_{0}=1.113 \times 10^{-10} \mathrm{C}^{2} \mathrm{J}^{-1} \mathrm{m}^{-1}\) and \(\hbar=1.054 \times 10^{-34} \mathrm{J} \mathrm{s},\) also knowing

    
\[\begin{aligned}

    e &=1.602 \times 10^{-19} \mathrm{C} \text { with } \\

    m_{e} &=9.109 \times 10^{-31} \mathrm{kg}

    \end{aligned} \nonumber \]

    
and \(Z\) is the nuclear charge, we use this equation directly. A simplification can be made by taking advantage of the fact that

    
\[a_{0}=\frac{4 \pi \epsilon_{0} \hbar^{2}}{e^{2} m_{e}} \nonumber \]

    
resulting in

    
\[r_{n}=\frac{a_{0}}{Z} n^{2} \nonumber \]

    
where \(a_{0}=5.292 \times 10^{-11} \mathrm{m}\) which is the Bohr Radius.

    
Suppose we want to find the radius where \(n=200 . n^{2}=40000\) so plugging in directly we have

    
\[ \begin{align*} r_{n} &=\frac{\left(5.292 \times 10^{-11}\right)}{(1)}(40000) \\[4pt] &=2.117 \times 10^{-6} m \end{align*}  \nonumber \]

    
for the radius of a hydrogen atom with an electron excited to the \(\mathrm{n}=200\) state. The diameter is then \(4.234 \times 10^{-6} \mathrm{m}\).
    

## The Wave Argument for Quantization

The above discussion is based off of a classical picture of an orbiting electron with the quantization from the angular momentum (Equation \(\ref{1.8.15}\)) requirement lifted from Planck's quantization arguments. Hence, only allows certain trajectories are stable (with differing radii). However, as discussed previously, the electron will have a wavelike property also with a de Broglie wavelength \(\lambda\)

\[\lambda = \dfrac{h}{p} \nonumber \]

Hence, a larger momentum \(p\) implies a shorter wavelength. That means as \(n\) increases (Equation \(\ref{1.8.21}\)), the wavelength must also increase; this is a common feature in quantum mechanics and will be often observed. In the Bohr atom, the circular symmetry and the wave property of the electron requires that the electron waves have an integer number of wavelengths (Figure \(\PageIndex{1A}\)). If not, then the waves will overlap imperfectly and cancel out (i.e., the electron will cease to exist) as demonstrated in Figure \(\PageIndex{1B}\).

Figure 1.8.5
: Waves on a string have a wavelength related to the length of the string, allowing them to interfere constructively. (A) If we imagine the string bent into a closed circle, we get a rough idea of how electrons in circular orbits can interfere constructively. (B) If the wavelength does not fit into the circumference, the electron interferes destructively; it cannot exist in such an orbit. (CC BY-NC; Ümit Kaya via LibreTexts)

A more detailed discussion of the effect of electron waves in atoms will be discuss in the following chapters.

## Derivation of the Rydberg Equation from Bohr Model

Given a prediction of the allowed energies of a system, how could we go about verifying them? The general experimental technique known as spectroscopy permits us to probe the various differences between the allowed energies. Thus, if the prediction of the actual energies, themselves, is correct, we should also be able to predict these differences. Let us assume that we are able to place the electron in Bohr's hydrogen atom into an energy state \(E_n\) for \(n>1\), i.e. one of its so-called excited states. The electron will rapidly return to its lowest energy state, known as the ground state and, in doing so, emit light. The energy carried away by the light is determined by the condition that the total energy is conserved (Figure 1.8.6
).

Figure 1.8.6
: A simple illustration of Bohr's model of the atom, with an electron making quantum leaps. (CC BY-SA 3.0 unported; Kurzon via Wikipedia)

Thus, if \(n_i\) is the integer that characterizes the initial (excited) state of the electron, and \(n_f\) is the final state (here we imagine that \(n_f =1\), but is applicable in cases that \(n_f <n_i\), i.e., emission)

\[E_{nf}=E_{ni}-h\nu \nonumber \]

or

\[\nu=\dfrac{E_{ni}-E_{nf}}{h}=\dfrac{Z^2 e^4 m_e}{8\epsilon_{0}^{2} h^3}\left ( \dfrac{1}{n_{f}^{2}}-\dfrac{1}{n_{i}^{2}}\right ) \label{1.8.23}   \]

We can now identify the Rydberg constant \(R_H\) with the ratio of constants on the right hand side of Equation \(\ref{1.8.23}\)

\[ R_H = \dfrac {m_ee^4}{8 \epsilon ^2_0 h^3 } \nonumber \]

Evaluating \(R_H\) from the fundamental constants in this formula gives a value within 0.5% of that obtained experimentally from the hydrogen atom spectrum.

Thus, by observing the emitted light, we can determine the energy difference between the initial and final energy levels, which results in the emission spectra discussed in Sections 1.4 and 1.5. Different values of \(n_f\) determine which emission spectrum is observed, and the examples shown in the figure are named after the individuals who first observed them. The figure below shows some of the transitions possible for different \(n_f\) and \(n_i\) values discussed previously.

Figure 1.8.7
: Electron Transitions Responsible for the Various Series of Lines Observed in the Emission Spectrum of Hydrogen. The Lyman series of lines is due to transitions from higher-energy orbits to the lowest-energy orbit (n = 1); these transitions release a great deal of energy, corresponding to radiation in the ultraviolet portion of the electromagnetic spectrum. The Paschen, Brackett, and Pfund series of lines are due to transitions from higher-energy orbits to orbits with n = 3, 4, and 5, respectively; these transitions release substantially less energy, corresponding to infrared radiation. Orbits are not drawn to scale. (CC BY-NC-SA 3.0; anonymous)

If the atom absorbs light it ends up in an excited state as a result of the absorption. The absorption is only possible for light of certain frequencies, and again, conservation of energy determines what these frequencies are. If light is absorbed, then the final energy \(E_{nf}\) will be related to the initial energy \(E_{ni}\) with \(n_f >n_i\) by

\[E_{nf}=E_{ni}+h\nu \nonumber \]

or 

\[\nu=\dfrac{E_{nf}-E_{ni}}{h}=\dfrac{Z^2 e^4 m_e}{8\epsilon_{0}^{2}h^3}\left ( \dfrac{1}{n_{i}^{2}}-\dfrac{1}{n_{f}^{2}}\right ) \nonumber \]

 

    
- Calculate the energy of a photon that is produced when an electron in a hydrogen atom goes from an orbit with \(n = 4\) to an orbit with \(n = 1\).
    
- What happens to the energy of the photon as the initial value of \(n\) approaches infinity?

    Answer
    
    
a:

    
\[\begin{align*}

    E_{\text{nf}} &= E_{ni} - h\nu \\

    E_{photon} = h\nu &= E_{nf} - E_{ni}\\

    &= \frac{Z^2e^4m_e}{8\epsilon_o^2h^2}\left(\frac{1}{n_f^2} - \frac{1}{n_i^2} \right)\\

    &=\frac{e^4m_e}{8\epsilon_o^2h^2}\left(\frac{1}{1^2} - \frac{1}{4^2}\right)\\

    &=2.18 \times 10^{-18}\left(1 - \frac{1}{16} \right)\\

    &=2.04 \times 10^{-18} J

    \end{align*}  \nonumber \]

    
b:

    
As \(n_i \rightarrow \infty\)

    
\[\begin{align*}

    E_{photon} &= \frac{e^4m_e}{8\epsilon_o^2h^2}\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)\\

    \frac{1}{n_i^2} &\rightarrow 0\\

    E_{photon} &\rightarrow \frac{e^4m_e}{8\epsilon_o^2h^2}\left(\frac{1}{n_f^2}\right)\\

    \end{align*}  \nonumber \]
    

Bohr’s proposal explained the hydrogen atom spectrum, the origin of the Rydberg formula, and the value of the Rydberg constant. Specifically it demonstrated that the integers in the Rydberg formula are a manifestation of quantization. The energy, the angular momentum, and the radius of the orbiting electron all are quantized. This quantization also parallels the concept of stable orbits in the Bohr model. Only certain values of \(E\), \(M\), and \(r\) are possible, and therefore the electron cannot collapse onto the nucleus by continuously radiating energy because it can only have certain energies, and it cannot be in certain regions of space. The electron can only jump from one orbit (quantum state) to another. The quantization means that the orbits are stable, and the electron cannot spiral into the nucleus in spite of the attractive Coulomb force.

Although Bohr’s ideas successfully explained the hydrogen spectrum, they failed when applied to the spectra of other atoms. In addition a profound question remained. Why is angular momentum quantized in units of \(\hbar\)? As we shall see, de Broglie had an answer to this question, and this answer led Schrödinger to a general postulate that produces the quantization of angular momentum as a consequence. This quantization is not quite as simple as proposed by Bohr, and we will see that it is not possible to determine the distance of the electron from the nucleus as precisely as Bohr thought. In fact, since the position of the electron in the hydrogen atom is not at all as well defined as a classical orbit (such as the moon orbiting the earth) it is called an orbital. An electron orbital represents or describes the position of the electron around the nucleus in terms of a mathematical function called a wavefunction that yields the probability of positions of the electron.

## Contributors and Attributions

    
- Mark Tuckerman   (  New York University  )
    
- David M. Hanson, Erica Harvey, Robert Sweeney, Theresa Julia Zielinski (" Quantum States of Atoms and Molecules ")
    
- Template:Contriboundless


## 1.9: The Heisenberg Uncertainty Principle
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/01%3A_The_Dawn_of_the_Quantum_Theory/1.09%3A_The_Heisenberg_Uncertainty_Principle

- To understand that sometime you cannot know everything about a quantum system as demonstrated by the Heisenberg uncertainly principle.

In classical physics, studying the behavior of a physical system is often a simple task due to the fact that several physical qualities can be measured simultaneously. However, this possibility is absent in the quantum world. In 1927 the German physicist Werner Heisenberg described such limitations as the Heisenberg Uncertainty Principle, or simply the Uncertainty Principle, stating that it is not possible to measure both the momentum and position of a particle simultaneously.

The Heisenberg Uncertainty Principle is a fundamental theory in quantum mechanics that defines why a scientist cannot measure multiple quantum variables simultaneously. Until the dawn of quantum mechanics, it was held as a fact that all variables of an object could be known to exact precision simultaneously for a given moment. Newtonian physics placed no limits on how better procedures and techniques could reduce measurement uncertainty so that it was conceivable that with proper care and accuracy all information could be defined. Heisenberg made the bold proposition that there is a lower limit to this precision making our knowledge of a particle inherently uncertain.

## Probability

Matter and photons are waves, implying they are spread out over some distance. What is the position of a particle, such as an electron? Is it at the center of the wave? The answer lies in how you measure the position of an electron. Experiments show that you will find the electron at some definite location, unlike a wave. But if you set up exactly the same situation and measure it again, you will find the electron in a different location, often far outside any experimental uncertainty in your measurement. Repeated measurements will display a statistical distribution of locations that appears wavelike (Figure 1.9.1 ).

Figure 1.9.1 : The building up of the diffraction pattern of electrons scattered from a crystal surface. Each electron arrives at a definite location, which cannot be precisely predicted. The overall distribution shown at the bottom can be predicted as the diffraction of waves having the de Broglie wavelength of the electrons (CC BY 4.0; OpenStax).

After de Broglie proposed the wave nature of matter, many physicists, including Schrödinger and Heisenberg, explored the consequences. The idea quickly emerged that, because of its wave character, a particle’s trajectory and destination cannot be precisely predicted for each particle individually. However, each particle goes to a definite place (Figure 1.9.1 ). After compiling enough data, you get a distribution related to the particle’s wavelength and diffraction pattern. There is a certain probability of finding the particle at a given location, and the overall pattern is called a probability distribution. Those who developed quantum mechanics devised equations that predicted the probability distribution in various circumstances.

It is somewhat disquieting to think that you cannot predict exactly where an individual particle will go, or even follow it to its destination. Let us explore what happens if we try to follow a particle. Consider the double-slit patterns obtained for electrons and photons in Figure 1.9.2 . The interferrence patterns build up statistically as individual particles fall on the detector. This can be observed for photons or electrons—for now, let us concentrate on electrons. You might imagine that the electrons are interfering with one another as any waves do. To test this, you can lower the intensity until there is never more than one electron between the slits and the screen. The same interference pattern builds up!

This implies that a particle’s probability distribution spans both slits, and the particles actually interfere with themselves. Does this also mean that the electron goes through both slits? An electron is a basic unit of matter that is not divisible. But it is a fair question, and so we should look to see if the electron traverses one slit or the other, or both. One possibility is to have coils around the slits that detect charges moving through them. What is observed is that an electron always goes through one slit or the other; it does not split to go through both.

But there is a catch. If you determine that the electron went through one of the slits, you no longer get a double slit pattern—instead, you get single slit interference. There is no escape by using another method of determining which slit the electron went through. Knowing the particle went through one slit forces a single-slit pattern. If you do not observe which slit the electron goes through, you obtain a double-slit pattern. How does knowing which slit the electron passed through change the pattern? The answer is fundamentally important—measurement affects the system being observed. Information can be lost, and in some cases it is impossible to measure two physical quantities simultaneously to exact precision. For example, you can measure the position of a moving electron by scattering light or other electrons from it. Those probes have momentum themselves, and by scattering from the electron, they change its momentum in a manner that loses information. There is a limit to absolute knowledge, even in principle.

## Heisenberg’s Uncertainty Principle

It is mathematically possible to express the uncertainty that, Heisenberg concluded, always exists if one attempts to measure the momentum and position of particles. First, we must define the variable “x” as the position of the particle, and define “p” as the momentum of the particle. The momentum of a photon of light is known to simply be its frequency, expressed by the ratio \(h/λ\), where h represents Planck’s constant and \(\lambda\) represents the wavelength of the photon. The position of a photon of light is simply its wavelength (\(\lambda\)). To represent finite change in quantities, the Greek uppercase letter delta, or Δ, is placed in front of the quantity. Therefore,

\[\Delta{p}=\dfrac{h}{\lambda} \label{1.9.1} \]

\[\Delta{x}= \lambda \label{1.9.2} \]

By substituting \(\Delta{x}\) for \(\lambda\) into Equation \(\ref{1.9.1}\), we derive

\[\Delta{p}=\dfrac{h}{\Delta{x}} \label{1.9.3} \]

or,

\[\underset{\text{early form of uncertainty principle }}{\Delta{p}\Delta{x}=h} \label{1.9.4} \]

 

Equation \(\ref{1.9.4}\) can be derived by assuming the particle of interest is behaving as a particle, and not as a wave. Simply let \(\Delta p=mv\), and \(Δx=h/(m v)\) (from De Broglie’s expression for the wavelength of a particle). Substituting in \(Δp\) for \(mv\) in the second equation leads to Equation \(\ref{1.9.4}\).

Equation \ref{1.9.4} was further refined by Heisenberg and his colleague Niels Bohr, and was eventually rewritten as

\[\Delta{p_x}\Delta{x} \ge \dfrac{h}{4\pi} = \dfrac{\hbar}{2} \label{1.9.5} \]

with \(\hbar = \dfrac{h}{2\pi}= 1.0545718 \times 10^{-34}\; m^2 \cdot kg / s\).

Equation \(\ref{1.9.5}\) reveals that the more accurately a particle’s position is known (the smaller \(Δx\) is), the less accurately the momentum of the particle in the x direction (\(Δp_x\)) is known. Mathematically, this occurs because the smaller \(Δx\) becomes, the larger \(Δp_x\) must become in order to satisfy the inequality. However, the more accurately momentum is known the less accurately position is known (Figure 1.9.2 ).

Figure 1.9.2 : The animation shows the relevant spreads in the uncertainty for position and momentum of light/photons (light wave's corresponding photon particle). From the result of de Broglie, we know that for a particle with known momentum, \(p\) will have a precise value for its de Broglie wavelength can be determined (and hence a specific color of the light).

 

Equation \(\ref{1.9.5}\) relates the uncertainty of momentum and position. An immediate questions that arise is if \(\Delta x\) represents the full range of possible \(x\) values or if it is half (e.g., \(\langle x \rangle \pm \Delta x\)). \(\Delta x\) is the standard deviation and is a statistic measure of the spread of \(x\) values. The use of half the possible range is more accurate estimate of \(\Delta x\). As we will demonstrated later, once we construct a wavefunction to describe the system, then both \(x\) and \(\Delta x\) can be explicitly derived. However for now, Equation \ref{1.9.5} will work.

For example: If a problem argues a particle is trapped in a box of length, \(L\), then the uncertainly of it position is \(\pm L/2\). So the value of \(\Delta x\) used in Equation \(\ref{1.9.5}\) should be \(L/2\), not \(L\).

 

An electron is confined to the size of a magnesium atom with a 150 pm radius. What is the minimum uncertainty in its velocity?

###### Solution

The uncertainty principle (Equation \(\ref{1.9.5}\)):

\[\Delta{p}\Delta{x} \ge \dfrac{\hbar}{2} \nonumber \]

can be written

\[\Delta{p} \ge \dfrac{\hbar}{2 \Delta{x}} \nonumber \]

and substituting \(\Delta p=m \Delta v \) since the mass is not uncertain.

\[\Delta{v} \ge \dfrac{\hbar}{2\; m\; \Delta{x}} \nonumber \]

the relevant parameters are

    
- mass of electron \(m=m_e= 9.109383 \times 10^{-31}\; kg\)
    
- uncertainty in position: \(\Delta x=150 \times 10^{-12} m \)

\[ \begin{align*} \Delta{v} &\ge \dfrac{1.0545718 \times 10^{-34} \cancel{kg} m^{\cancel{2}} / s}{(2)\;( 9.109383 \times 10^{-31} \; \cancel{kg}) \; (150 \times 10^{-12} \; \cancel{m}) } \\[4pt] &= 3.9 \times 10^5\; m/s \end{align*} \nonumber \]

 

What is the maximum uncertainty of velocity the electron described in Example 1.9.1 ?

    Answer
    
    
Infinity. There is no limit in the maximum uncertainty, just the minimum uncertainty.
    

## Understanding the Uncertainty Principle through Wave Packets and the Slit Experiment

It is hard for most people to accept the uncertainty principle, because in classical physics the velocity and position of an object can be calculated with certainty and accuracy. However, in quantum mechanics, the wave-particle duality of electrons does not allow us to accurately calculate both the momentum and position because the wave is not in one exact location but is spread out over space. A "wave packet" can be used to demonstrate how either the momentum or position of a particle can be precisely calculated, but not both of them simultaneously. An accumulation of waves of varying wavelengths can be combined to create an average wavelength through an interference pattern: this average wavelength is called the "wave packet". The more waves that are combined in the "wave packet", the more precise the position of the particle becomes and the more uncertain the momentum becomes because more wavelengths of varying momenta are added. Conversely, if we want a more precise momentum, we would add less wavelengths to the "wave packet" and then the position would become more uncertain. Therefore, there is no way to find both the position and momentum of a particle simultaneously.

Several scientists have debated the Uncertainty Principle, including Einstein. Einstein created a slit experiment to try and disprove the Uncertainty Principle. He had light passing through a slit, which causes an uncertainty of momentum because the light behaves like a particle and a wave as it passes through the slit. Therefore, the momentum is unknown, but the initial position of the particle is known. Here is a video that demonstrates particles of light passing through a slit and as the slit becomes smaller, the final possible array of directions of the particles becomes wider. As the position of the particle becomes more precise when the slit is narrowed, the direction, or therefore the momentum, of the particle becomes less known as seen by a wider horizontal distribution of the light.

 

The speed of a 1.0 g projectile is known to within \(10^{-6}\;m/s\).

    
- Calculate the  minimum  uncertainty in its position.
    
- What is the  maximum  uncertainty of its position?

###### Solution a

From Equation \(\ref{1.9.5}\), the \(\Delta{p_x} = m \Delta v_x\) with \(m=1.0\;g\). Solving for \(\Delta{x}\) to get

\[ \begin{align*} \Delta{x} &= \dfrac{\hbar}{2m\Delta v} \\[4pt] &= \dfrac{1.0545718 \times 10^{-34} \; m^2 \cdot kg / s}{(2)(0.001 \; kg)(10^{-6} \;m/s)} \\[4pt] &= 5.3 \times 10^{-26} \,m \end{align*} \nonumber \]

This negligible for all intents and purpose as expected for any macroscopic object.

###### Solution b

Unlimited (or the size of the universe). The Heisenberg uncertainty principles does not quantify the maximum uncertainty.

 

Estimate the minimum uncertainty in the speed of an electron confined to a hydrogen atom within a diameter of \(1 \times 10^{-10} m\)?

    Answer
    
    
We need to quantify the uncertainty of the electron in position. We can estimate that as \(\pm 5 \times 10^{-10} m\). Hence, substituting the relavant numbers into Equation \ref{1.9.5} and solving for \(\Delta v\) we get

    
\[\Delta v= 1.15 \times 10^6\, km/s \nonumber \]

    
Notice that the uncertainty is significantly greater for the electron in a hydrogen atom than in the magnesium atom (Example 1.9.1 ) as expected since the magnesium atom is appreciably bigger.
    

Heisenberg’s Uncertainty Principle not only helped shape the new school of thought known today as quantum mechanics, but it also helped discredit older theories. Most importantly, the Heisenberg Uncertainty Principle made it obvious that there was a fundamental error in the Bohr model of the atom. Since the position and momentum of a particle cannot be known simultaneously, Bohr’s theory that the electron traveled in a circular path of a fixed radius orbiting the nucleus was obsolete. Furthermore, Heisenberg’s uncertainty principle, when combined with other revolutionary theories in quantum mechanics, helped shape wave mechanics and the current scientific understanding of the atom.

 

    
- Heisenberg get pulled over for speeding by the police. The officer asks him "Do you know how fast you were going?"
    
- Heisenberg replies, "No, but we know exactly where we are!"
    
- The officer looks at him confused and says "you were going 108 miles per hour!"
    
- Heisenberg throws his arms up and cries, "Great! Now we're lost!"
