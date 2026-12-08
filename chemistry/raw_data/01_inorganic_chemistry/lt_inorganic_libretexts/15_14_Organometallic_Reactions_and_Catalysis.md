# 14: Organometallic Reactions and Catalysis
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis


## 14.1.1: Ligand Dissociation and Substitution
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.01%3A_Ligand_Dissociation_and_Substitution

As discussed in Chapter 13, ligand substitution is characterized by a continuum of mechanisms bound by associative (A) and dissociative (D) extremes. At the associative extreme, the first step is an Associative reaction; the incoming ligand forms a bond to the metal and creates an intermediate of higher coordination number. Then the departing ligand takes its lone pair and leaves. At the dissociative extreme, the fist step is a Dissociative reaction and the order of events is opposite; a ligand departs and a new complex with lower coordination number forms. Then, a new ligand associates with the complex in the second step. Sometimes, instead of reacting, the "intermediate" is simply a stable complex with a different coordination number than the reactant.

The most common reactions that are used to create new complexes are Dissociations and Substitutions (involving both Dissociation and Association steps). Associative substitution is common for 16-electron complexes (like \(d^8\) complexes of Ni, Pd, and Pt), while both Dissociation and Dissociative Substitution are the norm for 18-electron complexes. Then again, reality is often more complicated than these extremes. In some cases, evidence is available for interchange (\(I_a\) or \(I_d\)).

In this subsection, we’ll explore ligand substitution reactions and mechanisms in the context of organometallic chemistry. We’d like to be able to (a) predict whether a mechanism is likely to be associative or dissociative; (b) propose a reasonable mechanism from given experimental data; and (c) describe the results we’d expect given a particular mechanism. Keep these goals in mind as you learn the theoretical and experimental nuts and bolts of substitution reactions.

## Dissociation

Carbonyl compounds are known to undergo dissociation reactions upon heating or irradiation with light. For example, upon heating, the the cyclopentadienylmolybdenum tricarbonyl dimer (\(\ce{Cp2Mo2(CO)6}\)), where Cp is the cyclopentadienyl ligand) loses a CO ligand from each Mo ion, and a triple bond between the Mo ions is formed (Top, Figure \(\PageIndex{1}\)). An example of a photoactivated dissociation of CO is the case of neutral iron pentacarbonyl, \(\ce{Fe(CO)5}\). Irradiation of \(\ce{Fe(CO)5}\) with UV produces \(\ce{Fe(CO)4}\) (Bottom, Figure \(\PageIndex{1}\)).

Figure \(\PageIndex{1}\): Dissociation reactions: Top, the thermally-activated dissociation of CO from cyclopentadienylmolybdenum tricarbonyl dimer. Bottom, the photochemically-activated dissociation of CO from ironpentacarbonyl. (CC-BY-SA; Kathryn Haas)

However, in each of the cases shown above, the product complex is reactive toward ligand association, usually resulting in an overall substitution. The cyclopentadienylmolybdenum dicarbonyl dimer shown on the top of Figure \(\PageIndex{1}\) binds a variety of substrates across the metal-metal triple bond. And the iron tetracarbonyl complex shown on the bottom in Figure \(\PageIndex{1}\) readily captures a variety of ligands to result in an overall substitution (example given below); when a ligand doe not associate with it, \(\ce{Fe2(CO)9}\) is produced.

Sources: Iron Pentacarbonyl and Cyclopentadienylmolybdenum tricarbonyl dimer articles from Wikipedia.

## Dissociative Substitution

Associative substitution is unlikely for saturated, 18-electron complexes—coordination of another ligand would produce a 20-electron intermediate. For 18-electron complexes, dissociative substitution mechanisms involving 16-electron intermediates are more likely. In a slow step with positive entropy of activation, the departing ligand leaves, generating a coordinatively unsaturated intermediate. The incoming ligand then enters the coordination sphere of the metal to generate the product. For the remainder of this post, we’ll focus on the kinetics of the reaction and the nature of the unsaturated intermediate (which influences the stereochemistry of the reaction). The reverse of the first step, re-coordination of the departing ligand (rate constant k–1), is often competitive with dissociation.

Figure \(\PageIndex{7}\): A general scheme for dissociative ligand substitution. There’s more to the intermediate than meets the eye! (Michael Evans)

### Reaction Kinetics

Let’s begin with the general situation in which \(k_1\) and \(k_{–1}\) are similar in magnitude. Since \(k_1\) is rate limiting, \(k_2\) is assumed to be much larger than \(k_1\) and \(k_{–1}\). Most importantly, we need to assume that variation in the concentration of the unsaturated intermediate is essentially zero. This is called the steady state approximation, and it allows us to set up an equation that relates reaction rate to observable concentrations Hold onto that for a second; first, we can use step 2 to establish a preliminary rate expression.

\[\text{rate} = k_2[L_nM–◊][Li] \tag{1}\]

Of course, the unsaturated complex is present in very small concentration and is unmeasurable, so this equation doesn’t help us much. We need to remove the concentration of the unmeasurable intermediate from (1), and the steady state approximation helps us do this. We can express variation in the concentration of the unsaturated intermediate as (processes that make it) minus (processes that destroy it), multiplying by an arbitrary time length to make the units work out. All of that equals zero, according to the SS approximation. The painful math is almost over! Since Δt must not be zero, the other factor, the collection of terms, must equal zero.

\[ Δ[L_nM–◊] = 0 = (k1[L_nM–L^d] – k–1[L_nM–◊][L^d] – k_2[L_nM–◊][Li])Δt \tag{2}\]

\[0 = k_1[L_nM–Ld] – k_{-1}[L_nM–◊][Ld] – k_2[L_nM–◊][Li] \tag{3}\]

Rearranging to solve for \([L_nM–◊]\), we arrive at the following.

\[ [L_nM–◊] = k_1 \dfrac{[L_nM–L_d]}{(k_{-1}[L_d] + k_2[Li]} \tag{4}\]

Finally, substituting into equation (1) we reach a verifiable rate equation.

\[ \text{rate} = k_2k_1 \dfrac{[L_nM–Ld][Li]}{(k_{-1}[L_d] + k_2[Li]} \tag{5}\]

When \(k_{–1}\) is negligibly small, (5) reduces to the familiar equation (6), typical of dissociative reactions like SN1.

\[\text{rate} = k_1[L_nM–L_d] \tag{6}\]

Unlike the associative rate law, this rate does not depend on the concentration of incoming ligand. For reactions that are better described by (5), we can drown the reaction in incoming ligand to make \(k_2[Li]\) far greater than \(k_{-1}[Ld]\), essentially forcing the reaction to fit equation (6).

### The Unsaturated Intermediate & Stereochemistry

Dissociation of a ligand from an octahedral complex generates an usaturated ML5 intermediate. When all five of the remaining ligands are L-type, as in Cr(CO)5, the metal has 6 d electrons for a total electron count of 16. The trigonal bipyramidal geometry presents electronic problems (unpaired electrons) for 6 d electrons, as the figure below shows. The orbital energy levels come from crystal field theory. Distortion to a square pyramid or a distorted TBP geometry removes the electronic issue, and so five-coordinate d6 complexes typically have square pyramidal or distorted TBP geometries. This is just the geometry prediction process in action!

Figure \(\PageIndex{8}\): TBP geometry is electronically disfavored for d6 metals. Distorted TBP and SP geometries are favored. (Michael Evans)

When the intermediate adopts square pyramidal geometry (favored for good π-acceptors and σ-donors…why?), the incoming ligand can simply approach where the departing ligand left, resulting in retention of stereochemistry. Inversion is more likely when the intermediate is a distorted trigonal bipyramid (favored for good π-donors). As we’ve already seen for associative substitution, fluxionality in the five-coordinate intermediate can complicate the stereochemistry of the reaction.

### Encouraging Dissocative Substitution

In general, introducing structural features that either stabilize the unsaturated intermediate or destabilize the starting complex can encourage dissociative substitution. Both of these strategies lower the activation barrier for the reaction. Other, quirky ways to encourage dissociation include photochemical methods, oxidation/reduction, and ligand abstraction.

Let’s begin with features that stabilize the unsaturated intermediate. Electronically, the intermediate loves it when its d electron count is nicely matched to its crystal field orbitals. As you study organometallic chemistry, you’ll learn that there are certain “natural” d electron counts for particular geometries that fit well with the metal-centered orbitals predicted by crystal field theory. Octahedral geometry is great for six d electrons, for example, and square planar geometry loves eight d electrons. Complexes with “natural” d electron counts—but bearing one extra ligand—are ripe for dissociative substitution. The classic examples are d8 TBP complexes, which become d8 square planar complexes (think Pt(II) and Pd(II)) upon dissociation. Similar factors actually stabilize starting 18-electron complexes, making them less reactive in dissociative substitution reactions. d6 octahedral complexes are particularly happy, and react most slowly in dissociative substitutions. The three most common types of 18-electron complexes, from fastest to slowest at dissociative substitution, are:

\(d^8\) TBP > \(d^10\) tetrahedral > \(d^6\) octahedral

Destabilization of the starting complex is commonly accomplished by adding steric bulk to its ligands. Naturally, dissociation relieves steric congestion in the starting complex. Chelation has the opposite effect, and tends to steel the starting complex against dissociation.

Figure \(\PageIndex{9}\): As steric bulk on the ligand increases, dissociation becomes more favorable. (Michael Evans)

I plan to cover the “quirky” methods in a post of their own, but these include strategies like N-oxides for CO removal, photochemical cleavage of the metal–departing ligand bond, and the use of silver cation to abstract halide ligands. Oxidation and reduction can also be used to encourage substitution: 17- and 19-electron complexes are much more reactive toward substitution than their 18-electron analogues.

## Associative Substitutions

Despite the sanctity of the 18-electron rule in organometallic chemistry, a wide variety of stable complexes possess fewer than 18 total electrons at the metal center. Perhaps the most famous examples of these complexes are 14- and 16-electron complexes of group 10 metals (Ni, Pt, Pd). Ligand substitution in complexes of this class typically occurs via an associative mechanism, involving approach of the incoming ligand to the complex before departure of the leaving group. If we keep this principle in mind, it seems easy enough to predict when ligand substitution is likely to be associative. But how can we spot an associative mechanism in experimental data, and what are some of the consequences of this mechanism?

Figure \(\PageIndex{2}\): Associative substitution. (Michael Evans)

The prototypical mechanism of associative ligand substitution. The first step is rate-determining. A typical mechanism for associative ligand substitution is shown above. It should be noted that square pyramidal geometry is also possible for the intermediate, but is less common. Let’s begin with the kinetics of the reaction.

### Reaction Kinetics for Associative Reactions

Reaction kinetics are commonly used to elucidate organometallic reaction mechanisms, and ligand substitution is no exception. Different mechanisms of substitution may follow different rate laws, so plotting the dependence of reaction rate on concentration often allows us to distinguish mechanisms. Associative substitution’s rate law is analogous to that of the SN2 reaction—rate depends on the concentrations of both starting materials.

\[ L_nM–L^d + L_i → L_nM–L_i + L^d \]

\[ \dfrac{d[L_nM–L^i]}{dt} = rate = k_1[L_nM–L^d][L^i] \]

The easiest way to determine this rate law is to use pseudo-first-order conditions. Although the rate law is second order overall, if we could somehow render the concentration of the incoming ligand unchanging, the reaction would appear first order. The observed rate constant under these conditions reflects the constancy of the incoming ligand’s concentration (\(k_{obs} = k_1[L^i]\), where both \(k_1\) and \([Li]\) are constants). How can we make the concentration of the incoming ligand invariant, you ask? We can drown the reaction in ligand to achieve this. The teensy weensy bit actually used up in the reaction has a negligible effect on the concentration of the “sea” of starting ligand we began with. The observed rate is equal to \(k_{obs}[L_nM–L^d]\), as shown by the purple trace below. By determining \(k_{obs}\) at a variety of \([L^i]\) values, we can finally isolate \(k_1\), the rate constant for the slow step. The red trace below at right shows the idea.

Figure \(\PageIndex{3}\): Associative substitution under pseudo-first-order conditions. The reaction is “swamped out” with incoming ligand. (Michael Evans)

In many cases, the red trace ends up with a non-zero y-intercept…curious, if we limit ourselves to the simple mechanism shown in the first figure of this post. A non-zero intercept suggests a more complex mechanism. We need to add a new term (called \(k_s\) for reasons to become clear shortly) to our first set of equations:

\[rate = (k_1[L_i] + k_s)[L_nM–L^d]\]

\[k_{obs} = k_1[L_i] + k_s\]

The full rate law suggests that some other step (with rate ks[LnM–Ld]) independent of incoming ligand is involved in the mechanism. To explain this observation, we can invoke the solvent as a reactant. Solvent can associate with the complex first in a slow step, then incoming ligand can displace the solvent in a fast step. Solvent concentration doesn’t enter the rate law because, well, it’s drowning the reactants and its concentration undergoes negligible change! An example of this mechanism in the context of Pt(II) chemistry is shown below.

Figure \(\PageIndex{4}\): Associative substitution with solvent participation—a head-scratching mechanism for many an organometallic grad student! (Michael Evans)

As an aside, it’s worth mentioning that the entropy of activation of associative substitution is typically negative. Entropy decreases as the incoming ligand and complex come together in the rate-determining step. Dissociative substitution shows the opposite behavior: loss of the departing ligand in the RDS increases entropy, resulting in positive entropy of activation.

### Stereochemistry of Associative Substitution

As we saw in discussions of the trans effect, the entering and departing ligands both occupy equatorial positions in the trigonal bipyramidal intermediate. Microscopic reversibility is to blame: the mechanism of the forward substitution (displacement of the leaving by the incoming ligand) must be the same as the mechanism of the reverse reaction (displacement of the incoming by the leaving ligand). This can be a confusing point, so let’s examine an alternative mechanism that violates microscopic reversibility.

Figure \(\PageIndex{5}\): A mechanism involving approach to an axial position and departure from an equatorial position violates microscopic reversibility. Forward and reverse reactions a and b differ! (Michael Evans)

The figure above shows why a mechanism involving axial approach and equatorial departure (or vice versa) is not possible. The forward and reverse reactions differ, in fact, in both steps. In forward mechanism a, the incoming ligand enters an axial site. But in the reverse reaction, the incoming ligand (viz., the departing ligand in mechanism a) sits on an equatorial site. The second steps of each mechanism differ too—a involves loss of an equatorial ligand, while b involves loss of an axial ligand. Long story short, this mechanism violates microscopic reversibility. And what about a mechanism involving axial approach and axial departure? Such a mechanism is unlikely on electronic grounds. The equatorial sites are more electron rich than the axial sites, and σ bonding to the axial \(d_{z^2}\) orbital is expected to be strong. Intuitively, then, loss of ligand from an axial site is less favorable than loss from an equatorial site.

I know what you’re thinking: what the heck does all of this have to do with stereochemistry? Notice that, in the equatorial-equatorial mechanism (first figure of this post), the axial ligands don’t move at all. The configuration of the starting complex is thus retained in the product. Although retention is “normal,” complications often arise because five-coordinate TBP complexes—like other odd-coordinate organometallic complexes—are often fluxional. Axial and equatorial ligands can rapidly exchange through a process called Berry pseudorotation, which resembles the axial ligands “cutting through” a pair of equatorial ligands like scissors (animation!). Fluxionality means that all stereochemical bets are off, since any ligand can feasibly occupy an equatorial site. In the example below, the departing ligand starts out cis to L, but the incoming ligand ends up trans to L.

Figure \(\PageIndex{6}\): Berry pseudorotation in the midst of associative ligand substitution. (Michael Evans)

### Associative Substitution in 18-electron Complexes?

Associative substitution can occur in 18-electron complexes if it’s preceded by the dissociation of a ligand. For example, changes in the hapticity of cyclopentadienyl or indenyl ligands may open up a coordination site, which can be occupied by a new ligand to kick off associative substitution. An allyl ligand may convert from its π to σ form, leaving an open coordination site where the π bond left. A particularly interesting case is the nitrosyl ligand—conversion from its linear to bent form opens up a site for coordination of an external ligand.

### Summary of Associative Substitution

Associative ligand substitution is common for complexes with 16 total electrons or fewer. The reaction is characterized by a second-order rate law, the possibility of solvent participation, and a trigonal bipyramidal intermediate that is often fluxional. An open coordination site is essential for associative substitution, but such sites are often hidden in the dynamism of 18-electron complexes with labile ligands.

Dr. Michael Evans (Georgia Tech)

## Quirky Substitutions

Over the years, a variety of “quirky” substitution methods have been developed. All of these have the common goal of facilitating substitution in complexes that would otherwise be inert. It’s an age-old challenge: how can we turn a stable complex into something unstable enough to react? Photochemical excitation, oxidation/reduction, and radical chains all do the job, and have all been well studied. We’ll look at a few examples in this post—remember these methods when simple associative or dissociative substitution won’t get the job done.

### Photochemical Substitution

Substitution reactions of dative ligands—most famously, CO—may be facilitated by photochemical excitation. We just discussed the photochemically-activated dissociation of CO from ironpentacarbonyl above; that reaction is often used to accomplish substitution of a CO ligand. Other CO complexes also undergo photochemically-activated CO substitution reactions. Two examples are shown below. The first reaction yields only monosubstituted product without ultraviolet light, even in the presence of a strongly donating phosphine.

Figure \(\PageIndex{10}\):Dissociative photochemical substitutions of CO and dinitrogen. (Michael Evans)

All signs point to dissociative mechanisms for these reactions (the starting complexes have 18 total electrons each). Excitation, then, must increase the M–L antibonding character of the complex’s electrons; exactly how this increase in antibonding character happens has been a matter of some debate. Originally, the prevailing explanation was that the LUMO bears M–L antibonding character, and excitation kicks an electron up from the HOMO to the LUMO, encouraging cleavage of the M–L bond. A more recent, more subtle explanation backed by calculations supports the involvement of a metal-to-ligand charge-transfer state along with the “classical” ligand-field excited state.

### Oxidation/Reduction

Imagine a screaming baby without her pacifier—that’s a nice analogy for an odd-electron organometallic complex. Complexes bearing 17 and 19 total electrons are much more reactive toward substitution than their even-electron counterparts. Single-electron oxidation and reduction (“popping out the pacifier,” if you will) can thus be used to efficiently turn on substitution. As you might expect, oxidation and reduction work best on electron-rich and electron-poor complexes, respectively. The Mn complex in the oxidative example below, for instance, includes a strongly donating MeCp group (not shown).

Figure \(\PageIndex{11}\): Oxidation accelerates substitution in electron-rich complexes through a chain process. (Michael Evans)

Reduction works well for electron-poor metal carbonyl complexes, which are happy to accept an additional electron.

There is a two-electron oxidation method that’s also worth knowing: the oxidation of CO with amine oxides. This nifty little method releases carbon dioxide, amine, and an unsaturated complex that may be quenched by a ligand hanging around. The trick is addition to the CO ligand followed by elimination of the unsaturated complex. As the oxidized CO2 and reduced amine float away, the metal complex finds another ligand.

Figure \(\PageIndex{12}\): Oxidation of CO with amine oxides. A fun method for dissociative substitution of metal carbonyls! (Michael Evans)

### Radical Chain Processes

Atom abstraction from 18-electron complexes produces neutral 17-electron intermediates, which are susceptible to ligand substitution via radical chain mechanisms. The fact that the intermediates are neutral distinguishes these methods from oxidation-based methods. First-row metal hydrides are great for these reactions, owing to their relatively weak M–H bonds. One example is shown below.

Figure \(\PageIndex{13}\): Radical-chain substitution involving atom abstraction. (Michael Evans)

After abstraction of the hydrogen atom by initiator, substitution is rapid and may occur multiple times. Propagation begins anew when the substituted radical abstracts hydrogen from the starting material to regenerate the propagating radical and form the product. These quirky methods are nice to have in your back pocket when you’re backed into a synthetic corner—sometimes, conventional associative and dissociative substitution just won’t do the job. In the next post, we’ll press on to oxidative addition.

Template:Evans


## 14.1.2: Oxidative Addition
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.02%3A_Oxidative_Addition

An oxidative addition is a reaction in which the coordination number and the oxidation state of the metal ion both increase by 2. In other words, the metal becomes oxidized by two electrons as the coordination number increases by 2 ligands. The microscopic reverse of oxidative addition is reductive elimination (discussed in the next section).

Oxidative addition can occur in a cis- or trans-fashion. A cis-addition means that two ligands are added so that they have cis-orientation to each other after the reaction is complete. A trans-addition implies that two new ligands are in opposite, trans-position after they have been added. We can further distinguish between mononuclear and dinuclear additions. Mononuclear addition involves a complex with a single metal. Dinuclear additions are additions to a metal-metal bond. The addition cleaves the metal-metal bond and adds one ligand to each fragment.

Figure \(\PageIndex{1}\): Mononuclear oxidative cis-addition (Attribution: A. Vedernikov, U Maryland (modified))

Let's explore a few examples. The first example is a mononuclear cis-addition (Fig. \(\PageIndex{1}\)). In the reaction we add dihydrogen to a square planar iridium complex. After the reaction there are two additional hydrido ligands, and the coordination number has increased from 4 to 6. We can see that the two hydrido ligands are oriented in cis-fashion relative to each other. We can verify that the addition of the hydrido ligands oxidized the metal by determining the oxidation number of the metal before and after the reaction. There are three neutral ligands and one negatively charged chloro ligand. There is no overall charge at the complex. This means that the oxidation number of Ir is +1. After the reaction, there are the two hydrido ligands that have both a -1 charge. Remember, we get the charge at a ligand by cleaving the metal-ligand bond so that all electrons in the bond get assigned to the ligand. This means the oxidation number must be increased by +2, and is +3 after the reaction.

We can rationalize why the addition occurs in cis-fashion and not in trans-fashion. The two hydrido ligands are the smallest ligands, therefore, steric repulsion is minimized in the complex is minimized when the two hydrido ligands are in cis-position.

Figure \(\PageIndex{2}\): Mononuclear oxidative trans-addition (Attribution: A. Vedernikov, U Maryland (modified))

The second example is a mononuclear trans-addition (Fig. \(\PageIndex{2}\)). In this reaction CH3Br is added to the iridium complex. In this case the two new ligands, a CH3 and the Br group are in opposite position. Again, the coordination number increases from four to six. We can again verify that an oxidation has occurred by analyzing the oxidation number of Ir. As previously determined, the oxidation number of iridium in the reactant complex is +1. Let us analyze the product complex. The chloro ligand and the bromo ligand have a 1- charge. In addition to that also the CH3 ligand has a 1- charge assuming that we treat the Ir-C bond as a dative bond. Thus, the oxidation number of Ir must be +3 to give a neutral complex.

Figure \(\PageIndex{3}\): Dinuclear addition (Attribution: A. Vedernikov, U Maryland (modified))

The third example is a dinuclear addition (Fig. \(\PageIndex{3}\)). This addition is neither cis nor trans because it cleaves a metal-metal bond, and the one new ligand is added to each fragment. In the example the Co-Co bond of the dicobalt octacarbonyl gets cleaved upon the reaction with dihydrogen, and two HCo(CO)4 complexes with Co-H bonds form. In this case the coordination number does not increase. Both the reactant and the products have the coordination number 5. We can see that an oxidation of Co has occurred by comparing the oxidation numbers. In the reactant the oxidation number of Co is zero because all CO ligands are neutral and the complex is overall neutral. In the carbonyl hydride product, Co has the oxidation number +1, because the hydrido ligand has a 1- charge.

## Oxidative Additions with Intact Ligands

In the previous examples, the ligands that reacted with the complexes lost their integrity. The H-H bond in the H2 molecule cleaved to form the hydrido ligands, and the C-Br bond in CH3Br was cleaved to form separate Br and methyl ligands. Not all ligands lose their integrity upon their addition, in particular when they contain multiple bonds. These ligands are called intact ligands. In these cases the bond order between two atoms in the ligand is decreased, but the bond order is still at least 1. For example, the alkyne ligand shown belo decreases from a carbon-carbon bond order of three to a bond order of two after it binds to Pt.

Figure \(\PageIndex{4}\): Oxidative addition with intact ligands (Attribution: A. Vedernikov, U Maryland (modified))

Examples for intact ligands are are alkenes, alkynes, O2, etc. In an oxidative addition with an alkyne for example, the alkyne binds side-on to the transition metal under the formation of two metal-C single bonds, and the reduction of the bond order within the alkyne from 3 to 2 (Fig. \(\PageIndex{4}\)). In the shown reaction, a diphenyl ethine molecule adds to tris(triphenyl phosphine) platinum under the formation of two Pt-C single bonds. The C-C triple bond in the ligand becomes a double bond. This reaction occurs under loss of one of the three triphenyl phosphine ligands. The coordination number at the metal increases from 3 to 4. We can again show that the reaction is oxidative by comparing the oxidation numbers of the metal. In the reactant, Pt has the oxidation number 0 because the three triphenyl phosphine ligands have no charge and the complex has overall no charge. After the reaction, the oxidation number of Pt is +2. This is because when we assign the four electrons of the two Pt-C single bonds to the ligand, the ligand becomes a (Ph-C=C-Ph)2- ligand with each C atom carrying a 1- charge. Because the product complex is overall neutral, the oxidation number of Pt is +2.

## Nucleophilic Displacement Reactions

Another important reaction is the nucleophilic displacement reaction. This type of reaction can be classified as an oxidative addition although it does not strictly meet the definnition. In these reactions a metal complex (typically an anion) acts as a nucleophile. A ligand is added, but no electrons are added to the complex. The reactions can be extremely useful for the synthesis of organic compounds. The utility results mostly from the fact that an organic electrophile is turned into a nucleophile.

Figure \(\PageIndex{5}\): Mononuclear oxidative trans-addition (Attribution: A. Vedernikov, U Maryland (modified)): Examples of nucleophilic displacement reactions

For example, tetracarbonyl ferrate (2-), also known as Collman’s reagent reacts with alkyl halides to form alkyl tetracarbonyl ferrate (-) (Fig. \(\PageIndex{5}\)). We can check that the addition of the alkyl group did not add any electrons by counting the electrons before and after the reaction. The Fe(CO)42- anion is an 18e complex. Applying the neutral atom method to the electron counting in [R-Fe(CO)4]- means that Fe contributes 8e, the 1- charge adds 1e, the CO ligands 4x2=8 electrons and the alkyl ligand 1e. This gives 8+1+8+1=18 electrons. Also the oxidation number of Fe has not changed upon the addition of the ligand. It is -2 before and after the reaction.

In the alkyltetracarbonyl ferrate (1-) anion, the group R which was formerly an electrophile in R-X, can now act as a nucleophile due to the fact that the Fe-C bond is polarized toward the C-atom. As a nucleophile it can for instance react with protons to form an alkane. It can also react with oxygen to form a carboxylic acid. In the presence of another alkyl halide R’-X it can form a ketone R-C(O)-R’. It can also insert CO into the Fe-C bonding in a so-called migratory insertion reaction, and the reaction product can react with acid to form an aldehyde. With dihalogens X2 it can form acyl chloride. Collman’s reagent cannot only add alkyl halides by also acyl halides to form acyl tetracarbonyl ferrates (-).


## 14.1.3: Reductive Elimination
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.03%3A_Reductive_Elimination

## Reductive Elimination Reactions

Reductive elimination is the microscopic reverse of oxidative addition. The reductive elimination can only occur when the two ligands to be eliminated are in cis-position.

Figure \(\PageIndex{1}\): Reductive elimination (Attribution: A. Vedernikov, U Maryland.)

For instance the previously discussed oxidative cis-addition of H2 to the iridium complex is reversible, and the reverse is called the reductive elimination (Fig. \(\PageIndex{1}\)). The cis-orientation of the two hydrido ligands is necessary to form an H-H bond. The reaction can be thought of going along a reaction path in which the Ir-H bonds become gradually larger and and the H-H distance gradually smaller until the H2 molecule is eliminated from the complex.

During reductive elimination, the electrons in the M–X bond head toward ligand Y, and the electrons in M–Y head to the metal. The eliminating ligands are always X-type! On the whole, the oxidation state of the metal decreases by two units, two new open coordination sites become available, and an X–Y bond forms. What does the change in oxidation state suggest about changes in electron density at the metal? As suggested by the name “reductive,” the metal gains electrons. The ligands lose electrons as the new X–Y bond cannot possibly be polarized to both X and Y, as the original M–X and M–Y bonds were. Using these ideas, you may already be thinking about reactivity trends in reductive elimination…hold that thought.

It’s been observed in a number of cases that a ligand dissociates from octahedral complexes before concerted reductive elimination occurs. Presumably, dissociation to form a distorted TBP geometry brings the eliminating groups closer to one another to facilitate elimination.

Figure \(\PageIndex{2}\): Reductive elimination is faster from five-coordinate than six-coordinate complexes. (Michael Evans)

Square planar complexes may either take on an additional fifth ligand or lose a ligand to form an odd-coordinate complex before reductive elimination. Direct reductive elimination without dissociation or association is possible, too.

Reactivity trends in reductive elimination are opposite those of oxidative addition. More electron-rich ligands bearing electron-donating groups react more rapidly, since the ligands lose electron density as the reaction proceeds. More electron-poor metal centers—bearing π-acidic ligands and/or ligands with electron-withdrawing groups—react more rapidly, since the metal center gains electrons. Sterically bulky ancillary ligands promote reductive elimination since the release of X and Y can “ease” steric strain in the starting complex. Steric hindrance helps explain, for example, why coordination of a fifth ligand to a square planar complex promotes reductive elimination even though coordination increases electron density at the metal center. A second example: trends in rates of reductive eliminations of alkanes parallel the steric demands of the eliminating ligands: C–C > C–H > H–H.

Figure \(\PageIndex{3}\): Reactivity trends for reductive eliminations. (Michael Evans)

Mechanistic trends for reductive elimination actually parallel trends in mechanisms of oxidative addition, since these two reactions are the microscopic reverse of one another. Non-polar and moderately polar ligands react by concerted or radical mechanisms; highly polarized ligands and/or very electrophilic metal complexes react by ionic (SN2) mechanisms. The thermodynamics of reductive elimination must be favorable in order for it to occur! Most carbon–halogen reductive eliminations, for example, are thermodynamically unfavorable (this has turned out to be a good thing, especially for cross-coupling reactions).

Reductive elimination is an important step in many catalytic cycles—it usually comes near the “end” of catalytic mechanisms, just before product formation. For some catalytic cycles it’s the turnover-limiting step, making it very important to consider! Hydrocyanation is a classic example; in the mechanism of this reaction, reductive elimination of C–CN is the slow step. Electron-poor alkyl ligands, derived from electron-poor olefins like unsaturated ketones, are bad enough at reductive elimination to prevent turnover altogether! Of course, the electronegative CN ligand is not helping things either…how would you design the ancillary ligands L to speed up this step?

Figure \(\PageIndex{4}\): Reductive elimination is the turnover-limiting step of hydrocyanation. How would you design L to speed it up? (Michael Evans)

Dr. Michael Evans (Georgia Tech)

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.


## 14.1.4: Sigma Bond Metathasis
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.04%3A_Sigma_Bond_Metathasis

Metal compounds with \(d^0\) electron count are able to activate C-H bonds through \(\sigma\) bond metathesis reactions. \(\sigma\)-bond metathesis is a chemical reaction wherein a metal-ligand \(\sigma\) bond undergoes metathesis (exchange of parts) with the sigma bond in some other reagent. The reaction is illustrated by the exchange of lutetium(III) methyl complex with a hydrocarbon (R-H) (Figure \(\PageIndex{1}\)). The oxidation state of the metal ion does not change during the reaction. This reactivity was first observed by Patricia L. Watson, a researcher at duPont.

Figure \(\PageIndex{1}\): Example of \(\sigma\) bond metathesis; exchange of lutetium(III) methyl complex with a hydrocarbon. The R-H bond is activated and a new C-H bond is created. (CC-BY-SA; Kathryn Haas)

The reaction is mainly observed for complexes of metals with \(d^0\) electron configuration, e.g. complexes of Sc(III), Zr(IV), Nb(IV), Ta(V), etc. Complexes of the f-block elements also participate, regardless of the number of f-electrons. For metals unsuited for redox, sigma bond metathesis provides a pathway for introducing substituents.

The details of the reaction mechanism are somewhat a matter of debate, however a currently accepted model is that it precedes through a cycloaddition and via a "kite-shaped" transition state (Figure \(\PageIndex{2}\)). Indeed, the rate of the reaction is characterized by a highly negative entropy of activation, indicating an ordered transition state.

Figure \(\PageIndex{2}\): The currently accepted mode for the mechanism of \(\sigma\) bond metathesis involving a kite-like transition state. (CC-BY-SA; Kathryn Haas)

The reaction attracted much attention because hydrocarbons are normally unreactive substrates, whereas some sigma-bond metatheses are facile. Unfortunately the reaction does not readily allow the introduction of functional groups. It has been suggested that dehydrocoupling reactions proceed via sigma-bond metathesis.

Sources:

    
- https://en.Wikipedia.org/wiki/Sigma-bond_metathesis
    
- Waterman, Rory  (2013). "σ-Bond Metathesis: A 30-Year Retrospective".  Organometallics .  32 : 7249–7263.  doi : 10.1021/om400760k .


## 14.1.5: Application of Pincer Ligands
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.01%3A_Reactions_Involving_Gain_or_Loss_of_Ligands/14.1.05%3A_Application_of_Pincer_Ligands

Pincer ligands are chelating agents that bind tightly to three adjacent coplanar sites of a metal complex. Stoichiometric and catalytic applications of pincer complexes have been studied at an accelerating pace since the mid-1970s.

Pincers often include one anionic, two-electron donor flanked by two neutral, two-electron donor groups. It consists of a rigid, planar backbone, usually consisting of aryl frameworks. The inflexibility of the pincer-metal interaction confers high thermal stability to the resulting complexes. This stability is in part ascribed to the constrained geometry of the pincer, which inhibits ligand exchange and cyclometallation of the pincer. In contrast, cyclometallation is often a significant deactivation process in the case of other types of chelates, in particular limiting their ability to effect C-H bond activation. The pincer ligand also creates a hydrophobic pocket around the reactive coordination site.

There are various types of pincer ligands that are used in transition metal catalysis. Often, they have the same two-electron donor flanking the metal centre, but this is not a requirement. Early examples of pincer ligands were anionic with a carbanion as the central donor site and flanking phosphine donors; these compounds are referred to as PCP pincers. Although the most common class of pincer ligands features PCP donor sets, variations have been developed where the phosphines are replaced by thioethers and tertiary amines. Many pincer ligands also feature nitrogenous donors at the central coordinating group position (see figure), such as pyridines. By altering the properties of the pincer ligands, it is possible to significantly alter the chemistry at the metal centre. Changing the hardness/softness of the donor, using electron-withdrawing groups (EWGs) in the backbone, and the altering the steric constraints of the ligands are all methods used to tune the reactivity at the metal centre.

Figure \(\PageIndex{1}\): Examples of transition metal pincer complexes. (Scott0, Examples pincer complexes, CC BY-SA 3.0)

## The Role of Pincer Complexes in Catalysis

### Suzuki-Miyaura coupling

Pincer complexes have been shown to catalyse Suzuki-Miyaura coupling reactions, a versatile carbon-carbon bond forming reaction. Suzuki-Miyaura coupling (or Suzuki coupling) is a metal catalyzed reaction, typically with Pd, between an alkenyl (vinyl), aryl, or alkynyl organoborane (boronic acid or boronic ester, or special cases with aryl trifluoroborane) and halide or triflate under basic conditions. This reaction is used to create carbon-carbon bonds to produce conjugated systems of alkenes, styrenes, or biaryl compounds (Scheme 1). 

Scheme \(\PageIndex{2}\): General reaction scheme of Suzuki cross coupling reaction. (Suzuki-Miyaura Coupling)

Modified conditions have demonstrated reactivity with less reactive substrates such as alkyl boranes (BR­3) or aryl or alkenyl chlorides by amending the base and ligands employed.

Figure \(\PageIndex{3}\): Suzuki coupling proceeds via three basic steps: oxidative addition, transmetallation, and reductive elimination. (Suzuki-Miyaura Coupling)

### Sonogashira Coupling

The Sonogashira reaction (also called the Sonogashira-Hagihara reaction) is the cross coupling of aryl or vinyl halides with terminal alkynes to generate conjugated enynes and arylalkynes (Scheme 1). The reaction typically proceeds in the presence of a palladium(0) catalyst, a copper(I) cocatalyst, and an imine base. Alternative procedures describe Sonogashira coupling reactions performed without the Cu(I) cocatalyst.

Scheme \(\PageIndex{4}\): General reaction for Sonogashira Coupling. (Jcap17, Sonogashira Cross-Coupling Reaction, CC BY-SA 3.0)

### Dehydrogenation of alkanes

Alkanes undergo dehydrogenation at high temperatures. Typically this conversion is promoted heterogeneously because typically homogeneous catalysts do not survive the required temperatures (~200 °C) The corresponding conversion can be catalyzed homogeneously by pincer catalysts, which are sufficiently thermally robust. Proof of concept was established in 1996 by Jensen and co-workers. They reported that an iridium and rhodium pincer complex catalyze the dehydrogenation of cyclooctane with a turnover frequency of 12 min−1 at 200 °C. They found that the dehydrogenation was performed at a rate two orders of magnitude greater than those previously reported. The iridium pincer complex was also found to exhibit higher activity than the rhodium complex. This rate difference may be due to the availability of the Ir(V) oxidation state which allows stronger Ir-C and Ir-H bonds.

The homogeneously catalyzed process can be coupled to other reactions such as alkene metathesis. Such tandem reactions have not been demonstrated with heterogeneous catalysts.

Figure \(\PageIndex{5}\): Iridium pincer complex catalyzing the dehydrogenation of cyclooctane to cyclooctene. (Paul Gray, Iridium Pincer Catalysis, CC BY-SA 3.0)

Sources: 

    
- https://en.Wikipedia.org/wiki/Transi...pincer_complex
    
- Sonogashira Coupling
    
- Suzuki-Miyaura Coupling


## 14.2.1: Introduction to Insertion
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.02%3A_Reactions_Invloving_Modification_of_Unsaturated_Ligands/14.2.01%3A_Introduction_to_Insertion

We’ve seen that the metal-ligand bond is generally polarized toward the ligand, making the ligand nucleophilic. The ligand is especially nucleophilic in the case of X-type (anionic) ligands. When a nucleophilic, X-type ligand is positioned cis to a neutral, unsaturated ligand (L) in an organometallic complex, a migratory insertion reaction can occur. In a migratory insertion reaction, an anionic ligand (\(\ce{X^-}\)) and a neutral unsaturated ligand (L) couple to form a new anionic ligand (\(\ce{^- LX}) that is attached to the same metal (Figure \(\PageIndex{1}\)). The overall result is that an M-X bond is broken and M and X are added across a \(\pi\) bond of L. There is no change in oxidation state at the metal (unless the ligand is an alkylidene/alkylidyne), but the total electron count of the complex decreases by two during the actual insertion event.

Figure \(\PageIndex{1}\): Migratory insertion (CC-BY-SA; Kathryn Haas)

The migratory insertion results in a decrease in coordination number and the creation of an open coordination site on the complex. The open coordination site can be filled by an added ligand (L') (Figure \(\PageIndex{1}\)). The reverse of the insertion reaction is called a deinsertion. To drive the chemical equilibrium in the forward (insertion) direction, the reactant neutral ligand (or another neutral ligand) can be added in excess so that the neutral ligand fills the vacancy in the product complex and prevents the reverse (deinsertion) reaction. Typical neutral, unsaturated ligands are CO, olefins, alkynes, carbenes, dioxygen, carbon dioxide, and nitriles. Typical anionic ligands are hydrido, alkyl, aryl, alkoxy, and amido-ligands Figure \(\PageIndex{1}\).

The open site may appear where the unsaturated ligand was or where the X-type ligand was, depending on which group actually moved (see below). It is more common that the anionic X ligand moves (Figure \(\PageIndex{2}\)).

Figure \(\PageIndex{2}\): X can migrate onto unsaturated ligand L, or L can move to the original position of X. The former is more common for CO insertions. (CC-BY-SA; Kathryn Haas)

We can distinguish between two types of insertions, which differ in the number of atoms in the unsaturated ligand involved in the step. Insertions of CO, carbenes, and other η1 unsaturated ligands are called 1,1-insertions because the X-type ligand moves from its current location on the metal to one spot over, on the atom bound to the metal. η2 ligands like alkenes and alkynes can also participate in migratory insertion; these reactions are called 1,2-insertions because the X-type ligand slides two atoms over, from the metal to the distal atom of the unsaturated ligand (Figure \(\PageIndex{4}\)).

Figure \(\PageIndex{4}\): 1,2-insertion of an alkene and hydride. In some cases, an agostic interaction has been observed in the unsaturated intermediate. (Michael Evans)

This is really starting to look like the addition of M and X across a π bond! However, we should take care to distinguish this completely intramolecular process from the attack of a nucleophile or electrophile on a coordinated π system, which is a different beast altogether. Confusingly, chemists often jumble up all of these processes using words like “hydrometalation,” “carbometalation,” “aminometalation,” etc. Another case of big words being used to obscure ignorance! We’ll look at nucleophilic and electrophilic attack on coordinated ligands in separate posts.


## 14.2.2: CO Insertions (Alkyl Migration)
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.02%3A_Reactions_Invloving_Modification_of_Unsaturated_Ligands/14.2.02%3A_CO_Insertions_(Alkyl_Migration)

One of the most common types of migratory insertions is carbonyl insertion (Figure \(\PageIndex{3}\)). The carbonyl insertion produces an acyl group. Notice in the example below that the complex goes from 18 to 16 total electrons after insertion. A dative ligand comes in to fill the empty coordination site. L can be a neutral or anionic ligand, and it can even be the carbonyl oxygen itself. To drive the reaction, the reaction can be carried out in the presence of a neutral ligand like free CO, which occupies the vacant site.

Figure \(\PageIndex{1}\): Migratory insertion into a metal-carbon bond. (Michael Evans)

### Reactivity Trends in CO Insertions

Certain conditions must be met for migratory insertion to occur: the two ligands undergoing the process must be cis, and the complex must be stable with two fewer total electrons. Thermodynamically, the formed Y–X and covalent M–Y bonds must be more stable than the broken M–X and dative M–Y bonds for insertion to be favored. When the opposite is true, the microscopic reverse (elimination or deinsertion) will occur spontaneously.

Migratory aptitudes for insertion into CO have been studied extensively, and the general conclusion here is “it’s complicated.” A few ligands characterized by remarkably stable metal-ligand bonds don’t undergo insertion for thermodynamic reasons—the M–X bond is just too darn strong. Perfluoroalkyl complexes and metal hydrides are two notable examples. Electron-withdrawing groups on the X-type ligand, which strengthen the M–X bond, slow down insertion (likely for thermodynamic reasons though…Hammond’s postulate in action).

What factors affect the relative speed (kinetics) of favorable insertions? Sterics is one important variable. Both 1,1- and 1,2-insertions can relieve steric strain at the metal center by spreading out the ligands involved in the step. In 1,2-insertions, the X-type ligand removes itself completely from the metal! Unsurprisingly, then, bulky ligands undergo insertions more rapidly than smaller ligands. Complexes of the first-row metals tend to react more rapidly than analogous second-row metal complexes, and second-row metal complexes react faster than third-row metal complexes. This trend fits in nicely with the typical trend in M–C bond strengths: first row < second row < third row. Lewis acids help accelerate insertions into CO by coordinating to CO and making the carbonyl carbon more electrophilic. For a similar reason, CO ligands bound to electron-poor metal centers undergo insertion more rapidly than CO’s bound to electron-rich metals. Finally, for reasons that are still unclear, one-electron oxidation often increases the rate of CO insertion substantially.

Although the thermodynamics of alkene 1,2-insertion are more favorable for metal-carbon than metal-hydrogen bonds, M–H bonds react much more rapidly than M–C bonds in 1,2-insertions. This fact has been exploited for olefin hydrogenation, which would be much less useful if it had to complete with olefin polymerization (the result of repeated insertion of C=C into M–C) in the same reaction flask! More on that in the next post.

### Stereochemistry in CO Insertions

Migratory insertion steps are full of stereochemistry! Configuration at the migrating alkyl group is retainedduring insertion—a nice piece of evidence supporting a concerted, intramolecular mechanism of migration.

Figure \(\PageIndex{2}\): Migratory insertion occurs with retention of configuration at the migrating alkyl group. Two different views of the same reaction are shown here. (Michael Evans)

What about stereochemistry at the metal center? Migratory insertion may create a stereogenic center at the metal—see the iron example above. Whether the X-type ligand moves onto the unsaturated ligand or vice versa will impact the configuration of the product complex. Calderazzo’s study of this issue is one of my favorite experiments in all of organometallic chemistry! He took the simple labeled substrate in the figure below and treated it with dative ligand, encouraging insertion. Four products of insertion are possible, corresponding to reaction of the four CO ligands cis to the methyl ligand. Try drawing a few curved arrows to wrap your mind around the four possibilities, and consider both CO migration and Me migration as possible at this point.

Figure \(\PageIndex{3}\): Insertion of the labeled complex shown could produce four products. Calderazzo did not observe product D, supporting a mechanism involving Me migration to CO. (Michael Evans)

Note that product D is impossible if we only allow the Me group to migrate—the spot trans to the labeled CO is another CO ligand, so that spot can only pick up L if CO migrates (not if Me migrates). On the other hand, product C must have come from the migration of Me, since the Me group has moved from a cis to a transposition relative to the labeled CO in product C. Calderazzo observed products A, B, and C, but not D, supporting a mechanism involving Me migration. Other experiments since support the idea that most of the time, the alkyl group migrates onto CO. Slick, huh?

I won’t address insertions into alkylidenes, alkylidynes, and other one-atom unsaturated ligands in this post, as insertions into CO are by far the most popular 1,1 insertions in organometallic chemistry. In the next post, we’ll dig more deeply into 1,2-insertions of alkenes and alkynes. Thanks for reading!


## 14.2.3: Migratory Insertion-1,2-Insertions
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.02%3A_Reactions_Invloving_Modification_of_Unsaturated_Ligands/14.2.03%3A_Migratory_Insertion-12-Insertions

Insertions of \(\pi\) systems into M-X bonds are appealing in the sense that they establish two new \(\sigma\) bonds in one step, in a stereocontrolled manner. As we saw in the last post, however, we should take care to distinguish these fully intramolecular migratory insertions from intermolecular attack of a nucleophile or electrophile on a coordinated \(\pi\)-system ligand. The reverse reaction of migratory insertion, \(\beta\)-elimination, is not the same as the reverse of nucleophilic or electrophilic attack on a coordinated \(\pi\) system.

Figure \(\PageIndex{1}\): 1,2-Insertion is dinstinct from nucleophilic/electrophilic attack on coordinated ligands. (Michael Evans)

Like 1,1-insertions, 1,2-insertions generate a vacant site on the metal, which is usually filled by external ligand. For unsymmetrical alkenes, it’s important to think about site selectivity: which atom of the alkene will end up bound to metal, and which to the other ligand? To make predictions about site selectivity we can appeal to the classic picture of the M–X bond as M + X–. Asymmetric, polarized \(\pi\) ligands contain one atom with excess partial charge; this atom hooks up with the complementary atom in the M–R bond during insertion. Resonance is our best friend here!

Figure \(\PageIndex{2}\): The site selectivity of 1,2-insertion can be predicted using resonance forms and partial charges. (Michael Evans)

A nice study by Yu and Spencer illustrates these effects in homogeneous palladium- and rhodium-catalyzed hydrogenation reactions. Unactivated alkenes generally exhibit lower site selectivity than activated ones, although steric differences between the two ends of the double bond can promote selectivity.

## Reactivity Trends in 1,2-Insertions

The thermodynamics of 1,2-insertions of alkenes depend strongly on the alkene, but we can gain great insight by examining the structure of the product alkyl. Coordinated alkenes that give strong metal-alkyl bonds after migratory insertion tend to undergo the process. Hence, electron-withdrawing groups, such as carbonyls and fluorine atoms, tend to encourage migratory insertion—remember that alkyl complexes bearing these groups tend to have stable M–C bonds.

Insertions of alkenes into both M–H and M–R (R = alkyl) are favored thermodynamically, but the kinetics of M–R insertion are much slower. This observation reflects a pervasive trend in organometallic chemistry: M–H bonds react more rapidly than M–R bonds. The same is true of the reverse, \(\beta\)-elimination. Even in cases when both hydride and alkyl elimination are thermodynamically favored, \(\beta\)-hydride elimination is much faster. Although insertion into M–R is relatively slow, this elementary step is critical for olefin polymerizations that form polyalkenes (Ziegler-Natta polymerization). This reaction deserves a post all its own!

As the strength of the M–X bond increases, the likelihood that an L-type \(\pi\) ligand will insert into the bond goes down. Hence, while insertions into M–H and M–C are relatively common, insertions into M–N and M–O bonds are more rare. Lanthanides and palladium are known to promote insertion into M–N in some cases, but products with identical connectivity can come from external attack of nitrogen on a coordinated \(\pi\) ligand. The diastereoselectivity of these reactions provides mechanistic insight—since migratory insertion is syn (see below), a syn relationship between Pd and N is to be expected in the products of migratory insertion. An anti relationship indicates external attack by nitrogen or oxygen.

Figure \(\PageIndex{3}\): The diastereoselectivity of formal insertions provides insight about their mechanisms. (Michael Evans)

## Stereochemistry of 1,2-Insertions

1,2-Insertion may establish two stereocenters at once, so the stereochemistry of the process is critical! Furthermore, 1,2-insertions and \(\beta\)-eliminations are bound by important stereoelectronic requirements. An analogy can be made to the E2 elimination of organic chemistry, which also has strict stereoelectronic demands. For migratory insertion to proceed, the alkene and X-type ligand must be syncoplanar during insertion; as a consequence of this alignment, X and MLn end up on the same face of the alkene after insertion. In other words, insertions into alkenes take place in a syn fashion. Complexes that have difficulty achieving a coplanar arrangement of C=C and M–X undergo insertion very slowly, if at all.

Figure \(\PageIndex{4}\): 1,2-Insertions take place in a syn fashion. The metal and X end up bound to the same face of the alkene.

(Michael Evans)

This observation has important implications for \(\beta\)-elimination, too—the eliminating X and the metal must have the ability to align syn.

## Insertions of Other \(\pi\) Systems

To close this post, let’s examine insertions into \(\pi\) ligands other than alkenes briefly. Insertions of alkynes into metal-hydride bonds are known, and are sometimes involved in reactions that I refer to collectively as “hydrostuffylation”: hydrosilylation, hydroesterification, hydrogenation, and other net H–X additions across the \(\pi\) bond. Strangely, some insertions of alkynes yield trans products, even though cis products are to be expected from syn addition of M–X. The mechanisms of these processes involve initial syn addition followed by isomerization to the trans complex via an interesting resonance form. The cis complex is the kinetic product, but it isomerizes over time to the more thermodynamically stable trans complex.

Figure \(\PageIndex{5}\): Migratory insertions of alkynes into M–H produce alkenyl complexes, which have been known to isomerize. (Michael Evans)

The strongly donating Cp* ligand supports the legitimacy of the zwitterionic resonance form—and suggests that the C=C bond may be weaker than it first appears!

Polyenes can participate in migratory insertion, and insertions of polyenes are usually quite favored because stabilized \(\pi\)-allyl complexes result. In one mind-bending case, a coordinated arene inserts into an M–Me bond in a syn fashion!

Have you ever stopped to consider that the addition of methyllithium to an aldehyde is a formal insertion of the carbonyl group into the Li–Me bond? It’s true! We can think of these as (very) early-metal “insertion” reactions. Despite this precedent, migratory insertion reactions of carbonyls and imines into late-metal hydride and alkyl bonds are surprisingly hard to come by. Rhodium is the most famous metal that can make this happen—rhodium has been used in complexes for arylation and vinylation, for example. Insertion of X=C into the M–R bond is usually followed by \(\beta\)-hydride elimination, which has the nifty effect of replacing H in aldehydes and aldimines with an aryl or vinyl group.

## Contributors and Attributions

Dr. Michael Evans (Georgia Tech)


## 14.2.4: β-Elimination Reactions
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.02%3A_Reactions_Invloving_Modification_of_Unsaturated_Ligands/14.2.04%3A_-Elimination_Reactions

In organic chemistry class, one learns that elimination reactions involve the cleavage of a σ bond and formation of a π bond. A nucleophilic pair of electrons (either from another bond or a lone pair) heads into a new π bond as a leaving group departs. This process is called β-elimination because the bond β to the nucleophilic pair of electrons breaks. Transition metal complexes can participate in their own version of β-elimination, and metal alkyl complexes famously do so. Almost by definition, metal alkyls contain a nucleophilic bond—the M–C bond! This bond can be so polarized toward carbon, in fact, that it can promote the elimination of some of the world’s worst leaving groups, like –H and –CH3. Unlike the organic case, however, the leaving group is not lost completely in organometallic β-eliminations. As the metal donates electrons, it receives electrons from the departing leaving group. When the reaction is complete, the metal has picked up a new π-bound ligand and exchanged one X-type ligand for another.

Figure \(\PageIndex{1}\): Comparing organic and organometallic β-eliminations. A nucleophilic bond or lone pair promotes loss or migration of a leaving group. (Michael Evans)

In this post, we’ll flesh out the mechanism of β-elimination reactions by looking at the conditions required for their occurrence and their reactivity trends. Many of the trends associated with β-eliminations are the opposite of analogous trends in 1,2-insertion reactions. A future post will address other types of elimination reactions.

## β-Hydride Elimination

The most famous and ubiquitous type of β-elimination is β-hydride elimination, which involves the formation of a π bond and an M–H bond. Metal alkyls that contain β-hydrogens experience rapid elimination of these hydrogens, provided a few other conditions are met.

The complex must have an open coordination site and an accessible, empty orbital on the metal center. The leaving group (–H) needs a place to land. Notice that after β-elimination, the metal has picked up one more ligand—it needs an empty spot for that ligand for elimination to occur. We can envision hydride “attacking” the empty orbital on the metal center as an important orbital interaction in this process.

The M–Cα and Cβ–H bonds must have the ability to align in a syn coplanar arrangement. By “syn coplanar” we mean that all four atoms are in a plane and that the M–Cα and Cβ–H bonds are on the same side of the Cα–Cβ bond (a dihedral angle of 0°). You can see that conformation in the figure above. In the syn coplanar arrangement, the C–H bond departing from the ligand is optimally lined up with the empty orbital on the metal center. Hindered or cyclic complexes that cannot achieve this conformation do not undergo β-hydride elimination. The need for a syn coplanar conformation has important implications for eliminations that may establish diastereomeric olefins: β-elimination is stereospecific. One diastereomer leads to the (E)-olefin, and the other leads to the (Z)-olefin.

Figure \(\PageIndex{2}\): β-elimination is stereospecific. One diastereomer of reactant leads to the (Z)-olefin and the other to the (E)-olefin. (Michael Evans)

The complex must possess 16 or fewer total electrons. Examine the first figure one more time—notice that the total electron count of the complex increases by 2 during β-hydride elimination. Complexes with 18 total electrons don’t undergo β-elimination because the product would end up with 20 total electrons. Of course, dissociation of a loose ligand can produce a 16-electron complex pretty easily, so watch out for ligand dissociation when considering the possibility of β-elimination in a complex. Ligand dissociation may be reversible, but β-Hydride elimination is almost always irreversible.

The metal must bear at least 2 d electrons. Now this seems a bit strange, as the metal has served as nothing but an empty bin for electrons in our discussion so far. Why would the metal center need electrons for β-hydride elimination to occur? The answer lies in an old friend: backbonding. The σ C–H → M orbital interaction mentioned above is not enough to promote elimination on its own; an M → σ* C–H interaction is also required! I’ve said it before, and I’ll say it again: backbonding is everywhere in organometallic chemistry. If you can understand and articulate it, you’ll blow your instructor’s mind.

## Other β-Elimination Reactions

The leaving group does not need to be hydrogen, of course, and a number of more electronegative groups come to mind as better candidates for leaving groups. β-Alkoxy and β-amino eliminations are usually thermodynamically favored thanks to the formation of strong M–O and M–N bonds, respectively. These reactions are so favored in β-alkoxyalkyl “complexes” of alkali and alkaline earth metals (R–Li, R–MgBr, etc.) that using these as σ-nucleophiles at carbon is untenable. Such compounds eliminate immediately upon their formation. I had an organic synthesis professor in undergrad who was obsessed with this—using a β-alkoxyalkyl lithium or β-alkoxyalkyl Grignard reagent in a synthesis was a recipe for red ink. β-Haloalkyls were naturally off limits too.

Figure \(\PageIndex{3}\): Watch out…these are not stable compounds! (Michael Evans)

The atom bound to the metal doesn’t have to be carbon. β-Elimination of alkoxy ligands affords ketones or aldehydes bound at oxygen or through the C=O π bond (this step is important in many transfer hydrogenations, and an analogous process occurs in the Oppenauer oxidation). Amido ligands can undergo β-elimination to afford complexes of imines; however, this process tends to be slower than β-alkoxy elimination.

Figure \(\PageIndex{4}\): β-Elimination helps transfer the elements of dihydrogen from one organic compound to another.. (Michael Evans)

Incidentally, I haven’t seen any examples in which the β atom is not carbon, but would be interested if anyone knows of an example!

## Applications of β-Eliminations

As with many concepts in organometallic chemistry, there are two ways to think about applications of β-elimination. One can take either the “inorganic” perspective, which focuses on the metal center, or the “organic” perspective, which focuses on the ligands.

With the metal center in focus, we can recognize that β-hydride elimination has the wonderful side effect of establishing an M–H bond—a feat generally difficult to achieve in a selective manner via oxidative addition of X–H. If the ligand from which the hydrogen came displaced something more electronegative, the whole process represents reduction at the metal center. For example, imagine rhodium(III) chloride is mixed with sodium isopropoxide, NaOCH(CH3)2. The isopropoxide easily displaces chloride, and subsequent β-hydride elimination affords a rhodium hydride, formally reduced with respect to the chloride starting material. See p. 236 of this review for more.

With the ligand in focus, we see that the organic ligand is oxidized in the course of β-hydride elimination. Notice that the metal is reduced and the ligand oxidized! A π bond replaces a σ bond in the ligand, and if the conditions are right, this represents a bona fide oxidation (as opposed to a mere elimination). For example, oxidative addition into a C–H bond followed by β-hydride elimination at a C–H bond next door sets up an alkene where two adjacent C–H bonds existed before, an oxidation process. These dehydrogenation reactions are incredibly appealing in a theoretical sense, but still at an early stage when it comes to scope and practicality.

## Summary

We already encountered β-hydride elimination in an earlier series of posts on metal alkyl complexes, where we noted that it’s a very common decomposition pathway for metal alkyls. β-Hydride elimination isn’t all bad, however, as it can be an important step in catalytic reactions that result in the oxidation of organic substrates (dehydrogenations and transfer hydrogenations) and in reactions that reduce metal halides to metal hydrides. The general idea of β-elimination involves the transfer of a leaving group from a ligand to the metal center with simultaneous formation of a π bond in the ligand. β-Elimination requires an open coordination site and at least two d electrons on the metal center, and eliminations of chiral complexes are stereospecific. The leaving group is commonly hydrogen, but need not be—the more electronegative the leaving group, the more favorable the elimination. Stronger π bonds in the product also encourage β-elimination, so eliminations that form carbonyl compounds or imines are common.

In the next post, we’ll explore other types of organometallic elimination reactions, which establish π bonds at different positions in metal alkyl or other complexes. α-Eliminations, for example, establish metal-carbon, -oxygen, or -nitrogen multiple bonds, which are generally difficult to forge through other means

## Contributors and Attributions

    
- Dr. Michael Evans  ( Georgia Tech )


## 14.2.5: Abstraction and Addition
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.02%3A_Reactions_Invloving_Modification_of_Unsaturated_Ligands/14.2.05%3A_Abstraction_and_Addition

The nucleophilic and electrophilic addition and abstraction reactions can be viewed as ways of activating a ligand toward reaction with an external reagent. The external reagent reacts directly with the ligand, not with the metal center. The external reagent may be a nucleophile (Lewis Base) or an electrophile (Lewis acid).

## Nucleophilic Addition and Abstraction

The reaction of an activated ligand with a nucleophilic reagent is favored if the activated ligand is electron poor. When the metal complex is either cationic and/or has spectator ligands that are are electron withdrawing, the reactive ligand becomes activated by being depleted of electron density. The attack of the nucleophile may result in the formation of a new bond between the nucleophile and the activated unsaturated substrate, in which case it is called nucleophilic addition. Alternatively, the reaction may result in an abstraction of a part or the whole of the activated ligand, in which case it is called the nucleophilic abstraction. Some examples of nucleophilic addition and the abstraction reactions are discussed below.

### Nucleophilic Addition

An example of a nucleophilic addition reaction is shown in Figure \(\PageIndex{1}\). The olefin is activated by its interaction with platinum. Pyridine is the nucleophile, and the result is a new \(\ce{C-N}\) bond.

Figure \(\PageIndex{1}\): An example of addition of a nucleophile to an activated ligand.

### Nucleophilic Abstraction

An example of a nucleophilic abstraction reaction is shown in Figure \(\PageIndex{2}\).

Figure \(\PageIndex{2}\): An example of abstraction by a nucleophile.

## Electrophilic Addition and Abstraction

Similar to the nucleophilic addition and abstraction reactions, the electrophilic counterparts of these reactions also exist. An electrophilic attack is favored if the ligand-metal fragment is more electron rich. When the complex is anionic, the metal center is at low oxidation state, and/or when the spectator ligands are electron donating, the ligand becomes activated toward reaction with an electrophile. The reaction of activated ligands with electrophilic substrates may result in the formation of a new bond between the electrophile and the activated unsaturated substrate, in which case it is called electrophilic addition, or may result in an abstraction of a part or the whole of the activated ligand, in which case it is called the electrophilic abstraction.

### Electrophilic Addition

An example of an electrophile being added to an activated ligand is shown in Figure \(\PageIndex{3}\). The allylic anion ligand uses its \(\pi\) electrons to react with hydrogen ion. This adds a hydrogen to the ligand, converting it from an anionic X-type ligand to a neutral L-type ligand .

Figure \(\PageIndex{3}\): An example of electrophilic addition to an activated ligand.

### Electrophilic Abstraction

Depending on whether the abstraction occurs at the \(\alpha\) or \(\beta\) position with respect to the metal ion, the reaction is either classified as an \(\alpha\)-abstraction or a \(\beta\)-abstraction.

An example of an \(\alpha\) electrophilic abstraction reaction is shown in Figure \(\PageIndex{4}\).

Figure \(\PageIndex{4}\): An example of an electrophilic \(\alpha\)-abstraction. (CC-BY-SA; Kathryn Haas)

Two examples of a \(\beta\) electrophilic abstraction are shown in Figure \(\PageIndex{5}\).

Figure \(\PageIndex{5}\): Two examples of electrophilic \(\beta\)-abstraction. (CC-BY-SA; Kathryn Haas)


## 14.3.1: Catalytic Deuteration
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.03%3A_Organometallic_Catalysts/14.3.01%3A_Catalytic_Deuteration

## Catalytic Deuteration of Benzene

Combinations of oxidative additions and reductive eliminations have many applications in the synthesis of organic molecules using an organometallic reactant.

Figure \(\PageIndex{1}\) Deuteration of benzene

An example is the deuteration of benzene (Fig. \(\PageIndex{1}\)). Deuterated benzene is an important solvent in NMR spectroscopy. Industrially, the deuteration is done using a dicyclopentadienyltrihydridotantalum(V) catalyst starting out from benzene and D2. The D2 is provided in excess to drive the chemical equilibrium to the right side.

Figure \(\PageIndex{2}\) Mechanism of the catalytic deuteration of benzene

How does this reaction work mechanistically? This 18e Cp2TaH3 is actually a precatalyst that is in chemical equilibrium with H2 and the 16e dicyclopentadienylhydrido tantalum(III) which is the actual catalyst (Fig. \(\PageIndex{2}\)). Elimination of H2 from the Ta(V) catalyst is a reductive elimination (RE) and the re-addition of H2 to the Ta(III) species an oxidative addition (OA). In the presence of benzene, the Ta(III) species can oxidatively add benzene to form an 18e Ta(V) complex. This complex can reductively eliminate H2 to form a 16e Cp2Ta(III)-Ph complex. In the presence of deuterium this complex can add D2 oxidatively to form an 18e Cp2D2Ta(V)-Ph complex. This species can then reductively eliminate a monodeuterated benzene molecule under formation of Cp2Ta(III)-D. In the presence of enough D2 this monodeuterated benzene can be further deuterated in subsequent catalytic cycles.


## 14.3.2: Hydroformylation
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.03%3A_Organometallic_Catalysts/14.3.02%3A_Hydroformylation

## Catalytic Olefin Hydroformylation

An important industrial reaction is the catalytic hydroformylation reaction, also known as oxo-process (Figure \(\PageIndex{1}\)). It was discovered in 1938 by Otto Roelen at BASF. In the hydroformylation reaction an H atom and a formyl group are added to an alkene to form aldehydes. The reaction can produce both branched an linear aldehydes from terminal alkenes, CO, and H2 using a carbonyl hydrides such as HCo(CO)4 as a catalyst. The reaction is performed at about 100°C at a pressure of up to 100 atm.

Figure \(\PageIndex{1}\): Catalytic olefin hydroformylation

### Mechanism of the Catalytic Olefin Hydroformylation by HCo(CO)4

How does the hydroformylation work mechanistically?

Figure \(\PageIndex{2}\): Mechanism of the catalytic olefin hydroformylation by HCo(CO)4 (Attribution: A. Vedernikov, U Maryland (modified).)

The mechanism is illustrated for the hydroformylation of propene (Fig. \(\PageIndex{2}\):). The actual catalyst HCo(CO)4 is first formed from its precatalyst Co2(CO)8 in the presence of H2 in a dinuclear oxidative addition reaction. The catalyst can undergo a substitution reaction in which a CO ligand is replaced by the olefin that binds side-on to the cobalt. This species can then undergo a migratory olefin insertion reaction. This leads to a mixture of linear and branched alkyl groups attached to the Co. A new CO ligand can add to the vacant site. The alkyl group can then insert into a carbonyl group in another migratory insert step, and the vacant site can be reoccupied by a new CO molecule. Then, H2 is added in an oxidative addition. This is the slowest and rate-limiting step in the catalytic cycle. From the addition product the aldehyde can then be eliminated in a reductive elimination reaction. Addition of CO regenerates the catalyst, and the catalytic cycle can begin again.

### Hydrocarbonylations

After the hydroformylation, a number of other hydrocarbonylations were developed, and industrially deployed.

Figure \(\PageIndex{3}\): Hydrocarbonylation reactions

When hydrogen is replaced by H2O hydrocarboxylations of alkenes lead to carboxylic acids (Fig. \(\PageIndex{3}\):). With an alcohol instead of H2 hydroalkoxycarbonylcations lead to esters. The employment of amines instead of H2 leads to amides in hydroamidocarbonylation reactions.


## 14.3.3: Monsanto Acetic Acid Process
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.03%3A_Organometallic_Catalysts/14.3.03%3A_Monsanto_Acetic_Acid_Process

## The Monsanto Acetic Acid Process

Another carbonylation reaction involving an organometallic catalyst is the Monsanto acetic acid process (Figure \(\PageIndex{1}\)). It has been introduced by Monsanto in the 1970s for the industrial production of acetic acid from methanol. The reaction involves dual catalysis with HI and [RhI2(CO)2]- as a co-catalysts. How does this reaction work?

Figure \(\PageIndex{1}\): The catalytic cycle in the Monsanto acetic acid process

In the first step methanol reacts with HI to form methyl iodide. The methyl iodide then reacts with the Rh-catalyst in an oxidative addition reaction in which a methyl and an iodo group are added in trans-fashion to the square-planar Rh-complex to give an octahedral complex. The octahedral complex then undergoes a migratory insertion reaction with CO producing an acyl group and a vacant site. A CO molecule can then add to the vacant site. The acetyl iodide can then be eliminated in a reductive elimination to reform the Rh-catalyst thereby closing the catalytic cycle. The acetyl iodide can then react with methanol to form new methyl iodide and acetic acid. The methyl iodide can start a new catalytic cycle with the Rh-catalyst.


## 14.3.4: Wacker (Smidt) Process
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.03%3A_Organometallic_Catalysts/14.3.04%3A_Wacker_(Smidt)_Process

See also Wacker Oxidation (Wikipedia) 

The Wacker oxidation refers generally to the transformation of a terminal or 1,2-disubstituted alkene to a ketone through the action of catalytic palladium(II), water, and a co-oxidant. Variants of the reaction yield aldehydes, allylic/vinylic ethers, and allylic/vinylic amines. Because of the ease with which terminal alkenes may be prepared and the versatility of the methyl ketone group installed by the reaction, the Wacker oxidation has been employed extensively in organic synthesis.[1]

## Introduction

The stoichiometric conversion of ethylene to acetaldehyde by an acidic, aqueous solution of PdCl2 was discovered over a century ago,[2] but fifty years passed between the discovery of this reaction and the development of a catalytic method. In 1959, researchers at Wacker Chemie reported that a similar transformation takes place in an aqueous, acidic solution of catalytic PdCl2 and a stoichiometric amount of CuCl2 through which oxygen is bubbled (Equ. \(\PageIndex{1}\)).[3]

Equation \(\PageIndex{1}\)

Since this initial report, the Wacker process has been widely applied in organic synthesis and has been extended to other classes of substrates and products. To encourage mixing of the organic reactants with the aqueous phase, a co-solvent is generally employed along with water. Dimethylformamide (DMF) is a common choice; when DMF is used as a co-solvent with a stoichiometric amount of CuCl under balloon pressure of oxygen, the reaction is called the "Tsuji-Wacker oxidation."[4] Applications of the Wacker oxidation to organic synthesis typically involve the installation of a methyl ketone moiety, which may subsequently undergo nucleophilic addition or deprotonation to form an enolate.

## Mechanism and Stereochemistry

### Prevailing Mechanism: Water Nucleophile

The mechanism of the Wacker oxidation has been studied both experimentally and theoretically (Eq. 2). The first step of the Wacker oxidation involves coordination of the the alkene to the palladium center to form π-complex 2. Evidence for this step is provided by the relative sluggishness of electron-poor alkenes, which generally require higher catalyst loadings than unactivated alkenes. Hydroxypalladation then occurs to yield either zwitterionic complex 3 or neutral complex 4 depending on the mode of hydroxypalladation (see below). Studies employing deuterated substrates suggest that β-hydride elimination then occurs to afford enol complex 5, which re-inserts into the Pd-H bond to afford complex 6.[5] Computational studies support the involvement of chloride-assisted deprotonation in the subsequent step,[6] which affords the product and palladium(0). Oxidation of palladium(0) by copper(II) then occurs, regenerating palladium(II) species 1. The role of copper(II) in the mechanism is poorly understood at present.

Equation \(\PageIndex{2}\)

(2)

The mode of hydroxypalladation is an important issue for the Wacker oxidation. Hydroxypalladation may occur either in a syn fashion through an inner-sphere mechanism or in an anti fashion via nucleophilic attack on the coordinated alkene (Eq. 3). Although the stereocenter in 4 is ultimately destroyed upon elimination, the mode of hydroxypalladation can influence the site selectivity of the reaction. Markovnikov-type addition of water to the more substituted carbon of the alkene forms a methyl ketone, while attack of water at the less substituted position ultimately yields an aldehyde. The mode of hydroxypalladation has been shown to affect the distribution of ketone and aldehyde products, and is also important in stereoselective Wacker cyclization reactions.

Equation \(\PageIndex{3}\)

(3)

At low concentrations of chloride ion, syn-hydroxypalladation appears to be the norm.[7] Water coordinates to the metal and migratory insertion into the Pd-OH bond occurs to generate 4 directly. At high concentrations of chloride ion, chloride competes with hydroxide for binding at palladium, and thus anti-hydroxypalladation may occur.[8]

### Prevailing Mechanism: Alcohol Nucleophiles

Alcohols may also be employed as nucleophiles in the Wacker process. The initial steps of the mechanism are similar to those for the Wacker oxidation with water, but the mechanisms diverge at alkoxy complex 11 (Eq. 4). Elimination of palladium occurs to generate an oxocarbenium ion, which may be captured by solvent to generate an acetal. Small amounts of vinyl ether products support the intermediacy of complex 10.[9]

Equation \(\PageIndex{4}\)

### Enantioselective Variants

When the substrate contains a tethered nucleophile, such as a hydroxyl group or protected amine, the nucleophile may react to form a cyclic, allylic or vinylic ether or amine after β-hydride elimination. This process is known as the "Wacker cyclization," and when the product is allylic, a stereocenter may be established. Chiral ligands have been used to render the Wacker cyclization enantioselective. For example, use of tetra(dihydrooxazoline) ligand 12 and benzoquinone (BQ) as a co-oxidant resulted in formation of allylic ether product in an enantiomeric ratio of 98:2 (Eq. 5). [10]

Equation \(\PageIndex{5}\)

The Wacker process may also establish a stereocenter in 1,1-disubstituted alkenes via acetal formation. A chiral auxiliary in the alkene has been used successfully to generate chiral acetals with high diastereomeric ratio. The acetal forms at the more electron-deficient site of the alkene (Eq. 6).[11]

Equation \(\PageIndex{6}\)

## Scope and Limitations

Terminal alkenes are the most commonly employed substrates for the Wacker oxidation. Oxygen-containing functionality far from the reactive alkene is well tolerated by the reaction because palladium reacts selectively with the alkene in preference to lone pairs on oxygen. Wacker oxidation followed by intramolecular aldol condensation is a convenient method for the rapid synthesis of carbocycles (Eq. 7).[12]

Equation \(\PageIndex{7}\)

 

The original Wacker process and Tsuji-Wacker conditions can present problems for substrates containing acid-sensitive functionality, such as acetals and silyl ethers. Use of copper(II) chloride leads to the generation of strongly acidic hydrochloric acid. To mitigate this issue, a method employing copper(II) acetate has been developed. Some acid-sensitive groups are able to withstand the milder acetic acid generated by this method (Eq. 8).[13] Under similar conditions involving copper(I) chloride, a yield of only 56% was obtained.

Equation \(\PageIndex{8}\)

 

Unprotected amines coordinate strongly to palladium and thus cause problems for Wacker oxidations. Amines protected with electron-withdrawing substituents often do not interfere in Wacker oxidations,[14] although they may participate in aza-Wacker cyclizations if appropriately positioned in the substrate (see below).

Tri-substituted alkenes are completely inert to the conditions of the Wacker oxidation; only terminal and 1,1-disubstituted alkenes react. Terminal alkenes are usually oxidized selectively over internal alkenes, except under rather specialized circumstances.[15] Eq. 9 represents a typical case of selectivity for terminal alkenes.[14]

Equation \(\PageIndex{9}\)

 

Lewis-basic functionality in the allylic or homoallylic position relative to the reactive alkene may cause unpredictable site selectivity in Wacker oxidations. Under standard Tsuji-Wacker conditions, unprotected allylic alcohols form mixtures of methyl ketone and aldehyde products.[16] The catalyst Pd(Quinox)Cl2 was developed to address this problem; allylic alcohols react selectively in the presence of this catalyst to afford methyl ketones (Eq. 10).[17] tert-Butyl hydroperoxide (TBHP) is used as the oxygen source in this reaction.

Equation \(\PageIndex{10}\)

 

Protected, homoallylic alcohols generally form the methyl ketone selectively, but results are more unpredictable for unprotected homoallylic alcohols.[18]

Protected allylic amines generally give higher yields of aldehyde than comparable protected allylic alcohols; these results suggest that coordination of palladium to the Lewis base is responsible for the formation of aldehydes. Using a phthalimide group in the allylic position, the Wacker oxidation may be rendered completely selective for aldehydes (Eq. 11).[19]

Equation \(\PageIndex{11}\)

 

Site selectivity in reactions of internal alkenes is low unless an allylic or homoallylic Lewis base is present in the substrate. Electron-withdrawing groups can direct oxidation to the β position of the alkene (Eq. 12), but relatively high catalyst loadings are required.[20]

Equation \(\PageIndex{12}\)

 

When an appropriately situated nucleophile is present in the substrate, Wacker cyclization may occur to yield an allylic or vinylic ether (Eq. 13).[21] The aza-Wacker cyclization involves protected amino nucleophiles such as sulfonamides.[22]

Equation \(\PageIndex{13}\)

 

When an alcohol is used in stoichiometric or solvent quantities or a diol is present in the substrate, acetal formation may occur. Acetal formation, like ketone formation, generally occurs with Markovnikov selectivity. For example, a Michael acceptor forms an acetal at the β position in the presence of (R,R)-2,4-pentanediol (Eq. 14).[23]

Equation \(\PageIndex{14}\)

 

## Synthetic Applications

The Wacker oxidation has been used extensively in organic synthesis. A number of methods exist for the installation of terminal alkenes and the methyl ketone products of the reaction can be elaborated easily to more complex compounds. In addition, the reaction is aerobic and operationally simple.

The Wacker oxidation was employed in the course of synthesis of the macrolide elaiolide. Oxidation at two terminal alkenes in a C2-symmetric intermediate afforded a diketone, which was subsequently elaborated to the symmetric natural product (Eq. 15).[24] Notably, the internal alkenes and esters in the intermediate appeared not to affect the oxidation.

Equation \(\PageIndex{15}\)

 

A modification of Tsuji-Wacker conditions employing copper(II) acetate was used in the course of a synthesis of hennoxazole A (Eq. 16).[25] After the oxidation, deprotection under acidic conditions led to the intramolecular formation of an acetal present in the target compound.

Equation \(\PageIndex{16}\)

 

## Comparison to Other Methods

Few true alternatives to the Wacker oxidation (that is, other hydration-oxidation reactions) are known. One rather harsh method involves oxymercuration followed by transmetalation to palladium (Eq. 17).[26]

Equation \(\PageIndex{17}\)

 

## Experimental Conditions and Procedure

### Typical Conditions

Tsuji-Wacker conditions represent a good starting point for experimental conditions for this reaction. Water is mixed with an organic co-solvent (often DMF) and 10 mol% PdCl2, stoichiometric CuCl, and 1 atmosphere of oxygen gas. Copper(I) salts are generally superior to copper(II) salts because the former minimize the concentration of chloride in solution, encouraging syn-hydroxypalladation. Copper(I) is rapidly oxidized to copper(II) by dissolved oxygen; a period of 30 minutes prior to the introduction of the substrate is used to ensure that this oxidation is complete. For situations in which Tsuji-Wacker conditions fail, a wide variety of modifications of the reaction conditions may be employed.

Using high oxygen pressure and a judicious choice of solvent, Wacker oxidations can be carried out without the need for a co-oxidant. Certain ligands also promote direct O2-coupled oxidations.[27]

Peroxides may also be used as the oxygen source in Wacker oxidations; these reactions do not require a co-oxidant. In the Pd(Quinox)/TBHP system, silver hexafluoroantimonate serves as a scavenger of chloride ions.

### Experimental Procedure[4]

Equation \(\PageIndex{18}\)

 

A 100-mL, 3-necked, round-bottomed flask was fitted with a magnetic stirring bar and a pressure-equalizing dropping funnel containing 1-decene (4.2 g, 30 mmol, 1.0 equiv). The flask was charged with a mixture of PdCl2 (0.53 g, 3 mmol, 0.1 equiv), CuCl (2.97 g, 30 mmol, 1.0 equiv) and aqueous DMF (DMF/H 2O = 7:1, 24 mL). With the other outlets securely stoppered and wired down, an oxygen-filled balloon was placed over one neck, and the mixture was stirred at rt to allow oxygen uptake. After 1 h, the 1-decene (4.2 g, 30 mmol) was added over 10 min, and the solution was stirred vigorously at rt under an oxygen balloon. The color of the solution turned from green to black within 15 min and returned gradually to green. After 24 h, the mixture was poured into cold 3 N HCl (100 mL) and extracted with five, 50 mL portions of ether. The extracts were combined and washed successively with 50 mL of saturated aqueous NaHCO3 solution, 50 mL of brine, and then dried over anhydrous magnesium sulfate. The solvent was removed by evaporation and the residue was distilled using a 15 cm Vigreux column to give 2-decanone as a colorless oil (3.0–3.4 g, 65–73%): bp 43.5 °C (1 mm Hg); IR (neat) 1722 cm–1; 1H NMR (CCl4) δ 2.37 (t, J = 7 Hz, 2H), 2.02 (s, 3H), 0.7–1.8 (m, 15H).

## References

    
- Michel, B. W.; Steffens, L. D.; Sigman, M. S.  Org. React.   2014 ,  84 , 2. (doi: 10.1002/0471264180.or084.02)
    
- Phillips, F. C.  Am. Chem. J.   1894 ,  16 , 255.
    
- Smidt, J.; Hafner, W.; Jira, R.; Sedlmeier, J.; Sieber, R.; Ruttinger, R.; Kojer, H.  Angew. Chem.   1959 ,  71 , 176.
    
- a     b    Tsuji, J.; Nagashima, H.; Nemoto, H.  Org. Synth.   1984 ,  62 , 9.
    
- Smidt, J.; Hafner, W.; Jira, R.; Sieber, R.; Sedlmeier, J.; Sabel, A.  Angew. Chem.   1962 ,  74 , 93.
    
- Eshtiagh-Hosseini, H.; Beyramabadi, S. A.; Morsali, A.; Housaindokht, M. R.  J. Mol. Struct.: THEOCHEM   2010 ,  941 , 138.
    
- Henry, P. M.  J. Am. Chem. Soc.   1964 ,  86 , 3246.
    
- Bäckvall, J. E.; Akermark, B.; Ljunggren, S. O.  J. Chem. Soc., Chem. Commun.   1977 , 264.
    
- Balija, A. M.; Stowers, K. J.; Schultz, M. J.; Sigman, M. S.  Org. Lett.   2006 ,  8 , 1121.
    
- Zhang, Y. J.; Wang, F.; Zhang, W.  J. Org. Chem.   2007 ,  72 , 9208.
    
- Hosokawa, T.; Yamanaka, T.; Itotani, M.; Murahashi, S.-I.  J. Org. Chem.   1995 ,  60 , 6159.
    
- Srikrishna, A.; Kumar, P. P.  J. Indian Chem. Soc.   1999 ,  76 , 521.
    
- Smith, A. B., III; Cho, Y. S.; Friestad, G. K.  Tetrahedron Lett.   1998 ,  39 , 8765.
    
- a     b    Reginato, G.; Mordini, A.; Verrucci, M.; Degl'Innocenti, A.; Capperucci, A.  Tetrahedron: Asymmetry   2000 ,  11 , 3759.
    
- Ho, T.-L.; Chang, M. H.; Chen, C.  Tetrahedron Lett.   2003 ,  44 , 6955.
    
- Muzart, J.  Tetrahedron   2007 ,  63 , 7505.
    
- Michel, B. W.; Camelio, A. M.; Cornell, C. N.; Sigman, M. S.  J. Am. Chem. Soc.   2009 ,  131 , 6076.
    
- Kang, S.-K.; Jung, K.-Y.; Chung, J.-U.; Namkoong, E.-Y.; Kim, T.-H.  J. Org. Chem.   1995 ,  60 , 4678.
    
- Weiner, B.; Baeza, A.; Jerphagnon, T.; Feringa, B. L.  J. Am. Chem. Soc.   2009 ,  131 , 9473.
    
- Yan, B.; Spilling, C. D.  J. Org. Chem.   2008 ,  73 , 5385.
    
- Mitsudome, T.; Umetani, T.; Nosaka, N.; Mori, K.; Mizugaki, T.; Ebitani, K.; Kaneda, K.  Angew. Chem., Int. Ed.   2006 ,  45 , 481.
    
- Hegedus, L. S.; McKearin, J. M.  J. Am. Chem. Soc.   1982 ,  104 , 2444.
    
- Hosokawa, T.; Ataka, Y.; Murahashi, S.  Bull. Chem. Soc. Jpn.   1990 ,  63 , 166.
    
- Barth, R.; Mulzer, J.  Tetrahedron   2008 ,  64 , 4718.
    
- Yokokawa, F.; Asano, T.; Shioiri, T.  Tetrahedron   2001 ,  57 , 6311.
    
- Ellis, J. M.; Crimmins, M. T.  Chem. Rev.   2008 ,  108 , 5278.
    
- Cornell, C. N.; Sigman, M. S.  Org. Lett.   2006 ,  8 , 4117.

### Contributors

    
- This page is based on   Organic Reactions  . The primary collection of full  Organic Reactions  chapters is maintained by John Wiley & Sons.


## 14.3.5: Hydrogenation by Wilkinson's Catalyst
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.03%3A_Organometallic_Catalysts/14.3.05%3A_Hydrogenation_by_Wilkinson's_Catalyst

## Organometallic Compounds as Hydrogenation Catalysts

Migratory insertions play an important role in catalysis.

Figure \(\PageIndex{1}\): Mechanism of the Wilkinson hydrogenation catalyst (Attribution: Smokefoot / CC BY-SA (https://creativecommons.org/licenses/by-sa/4.0) https://commons.wikimedia.org/wiki/F...cleJMBrown.png)

For example a Rh-catalyst called the Wilkinson catalyst is an effective hydrogenation catalyst for olefins. The mechanism of the hydrogenation involves a combination of oxidative additions, olefin migratory insertions, and reductive eliminations (Fig. \(\PageIndex{1}\)). Wilkinson’s catalyst is the square planar chloro tris(triphenylphosphine) rhodium(I) complex. This molecule is actually a precatalyst that becomes the actual catalyst when it statistically loses a triphenylphosphine ligand producing chloro bis(triphenylphosphine) rhodium(I). The loss of this ligand is a reversible reaction, and thus the catalyst is in chemical equilibrium with the precatalyst. The actually catalyst is in a second chemical equilibrium with its dimer. The chloro bis(triphenylphosphine) rhodium(I) catalyst can undergo an oxidative addition in the presence of hydrogen to form a trigonal bipyramidal chlorodihydrido bis(triphenylphosphine) (III) rhodium complex. This species is in chemical equilibrium with an octahedral chlorodihydrido tris(triphenyl phosphine) rhodium(III) species that can form due to the presence of free triphenylphosphine ligands in the system. The trigonal bipyramidal species can then add an olefin that binds side-on to the Rh. Because the olefin is in cis-position to the hydride ligand it can undergo an olefin insertion. The Rh-C bond can either form with the first or the second carbon in the carbon chain of the olefin, giving a linear and a branched alkyl complex, respectively. The branched complex can undergo a β-hydride elimination thereby reforming the trigonal bipyramidal Rh-complex, and an olefin. This reaction is a side-reaction because the branched alkyl complex is sterically more crowded than the linear complex. The linear alkyl Rh complex can undergo a reductive elimination to form the linear alkane and the RhCl(PPh3)2 catalyst. This completes the catalytic cycle, and a new cycle can start.


## 14.3.6: Olefin Metathesis
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.03%3A_Organometallic_Catalysts/14.3.06%3A_Olefin_Metathesis

## Olefin Metathesis

Figure \(\PageIndex{1}\): Olefin metathesis

Olefin metathesis is a reaction which allows to cut and rearrange C=C double bonds in olefins to make new olefins (Fig. \(\PageIndex{1}\)). Formally, the carbon-carbon bond of the reactant is cleaved homoleptically and the two carbene fragments are combined in a different way. This reaction is typically an equilibrium reaction, and neither the reactants nor the products are clearly favored. This reaction is catalyzed by molybdenum arylamido carbene complexes or ruthenium carbene complexes.

Figure \(\PageIndex{2}\): Shrock catalyst (Attribution: R._Schrock_-_IChO_2012_Opening_Ceremony.JPG: A.mela93derivative work: Materialscientist / CC BY-SA (https://creativecommons.org/licenses/by-sa/3.0) https://commons.wikimedia.org/wiki/F...hrock_2012.jpg) and (Attribution: The Royal Society / CC BY-SA (https://creativecommons.org/licenses/by-sa/3.0) https://commons.wikimedia.org/wiki/F...al_Society.jpg)

The former are called Shrock catalysts, and the latter Grubbs catalysts named after their discoverers Richard Shrock and Robert Grubbs who received the Nobel prize for Chemistry in 2005 (Fig. \(\PageIndex{2}\)). The Schrock catalysts are more active, but also very sensitive to air and water. The Grubbs catalysts, while less active, are less sensitive to air and water.

Figure \(\PageIndex{3}\): Regular metathesis

Olefin metathesis often allows for simpler preparation of olefins compared to other methods. Olefin metathesis is particularly powerful when one olefin product is gaseous because then it can be quite easily removed from the chemical equilibrium by purging. This drives the chemical equilibrium to the right side. An example is the preparation of 5-decene from 1-hexene. Cleavage of the C=C double bond in the hexene leads to C5 and C1 carbene fragments (Fig. \(\PageIndex{3}\)). The two C1 fragments can combine to form ethylene and the two C5 fragments combine to 5-decene. The ethylene is volatile and can be purged from the reaction system thereby driving the chemical reaction to the right side.

Figure \(\PageIndex{4}\): Acylic diene metathesis (ADMET)

The same principles can also be applied to produce polymers from dienes with two terminal C=C double bonds at the chain ends. This is called acylic diene metathesis (ADMET), Fig. \(\PageIndex{4}\). For instance the cleavage of the two terminal double bonds in a diene with seven C atoms leads to C1 and C5 fragments. The C1 fragments can combine to form ethylene, and the C5 fragments can combine to make an unsaturated polymer of the type [CH(CH2)3CH]n. Again, the reaction can be driven to the right side by removing the gaseous ethylene from the reaction mixture through purging.

Figure \(\PageIndex{5}\): Ring-opening metathesis polymerization (ROMP)

Another variation of olefin metathesis is ring-opening metathesis polymerization (ROMP). It allows to make polymers from strained cycloolefins, for example norbornene. The reaction driving force is the relief of the strain. Because the strain is removed in the polymer, the chemical equilibrium lies far on the right side. The reaction product in norbornene is a polymer with 5-membered rings that are interconnected by ethylene -CH=CH- units (Fig. \(\PageIndex{5}\)).

Figure \(\PageIndex{6}\): Ring-closing metathesis (RCM)

The opposite of ROMP is ring-closure metathesis (RCM). RCM allows for the preparation of unstrained rings with C=C double bonds from dienes with C=C double bonds that are five or six carbon atoms apart. This distance is suitable to produce unstrained rings. In the shown example a five-membered ring with a C=C double bond is formed from a diene with terminal C=C double bonds that are five atoms apart.

### The Mechanism of Olefin Metathesis

What is the mechanism of olefin metathesis?

Figure \(\PageIndex{7}\): The mechanism of olefin metathesis

In the first step, the alkene adds to the the carbene fragment of the catalyst in a 2+2 cycloaddition reaction to produce an unstable intermediate with a highly strained four-membered ring (Fig. \(\PageIndex{7}\)). This four membered ring can open to produce the first new alkene product R-CH=CH-R and a metal carbene species. This metal carbene can react with another reactant olefin to form another highly stained 4-ring intermediate via a 2+2 cycloaddition reaction. This ring can then reopen again to produce the second alkene metathesis product, in this case ethylene, and the original catalyst. The regenerated catalyst can then start a new catalytic cycle.

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.


## 14.4.1: Ziegler-Natta Polymerizations
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.04%3A_Heterogeneous_Catalysts/14.4.01%3A_Ziegler-Natta_Polymerizations

Another example of an organometallic catalytic reaction is the Ziegler-Natta olefin polymerization. This reaction is of high industrial importance for the production of olefins like polyethylene. There are both heterogeneous and homogeneous Ziegler-Natta catalysts. The mechanism for the homogeneous catalysts is generally well understood. Homogeneous catalysts are typically metallocene catalysts.

Figure \(\PageIndex{1}\): Zirconium-based Ziegler-Natta catalyst (Attribution: A. Vedernikov, U Maryland (modified).)

An example of a zirconium-based catalyst is shown (Fig. \(\PageIndex{1}\)). The catalyst is a coordinatively unsaturated complex cation with two cyclopentadienyl rings and a methyl group. The catalyst is formed from its precatalyst, a neutral molecule with an additional chloro ligand. The catalyst oxidatively adds an olefin like an ethylene molecule to the coordinatively unsaturated site. This step is followed an olefin insertion step that produces a propyl group. The migratory insertion leads to the formation of a vacant site, that can be re-oocupied by another ethylene molecule. This molecule can insert into the propyl chain thereby prolonging the propyl chain to a pentyl chain. The olefin insertion step generates another vacant site that can be reoccupied by a new ethylene molecule. Repeating the catalytic cycle many times eventually leads to polyethylene.

The Ziegler-Natta (ZN) catalyst, named after two chemists: Karl Ziegler and Giulio Natta, is a powerful tool to polymerize α-olefins with high linearity and stereoselectivity (Figure 1). A typical ZN catalyst system usually contains two parts: a transition metal (Group IV metals, like Ti, Zr, Hf) compound and an organoaluminum compound (co-catalyst). The common examples of ZN catalyst systems include TiCl4 + Et3Al and TiCl3 + AlEt2Cl.

Figure \(\PageIndex{2}\): The generic reaction equation for polymerization of -olefins.

In 1953, German chemist Karl Ziegler discovered a catalytic system able to polymerize ethylene into linear, high molecular weight polyethylene which conventional polymerization techniques could not make.1 The system contained a transition metal halide with a main group element alkyl compound (Figure \(\PageIndex{3}\)).

Figure \(\PageIndex{3}\): Linear polyethylene obtained by Ziegler’s catalytic system (20-70 ).

Following the catalytic design, Italian chemist Giulio Natta found that polymerization of α-olefins resulted in stereoregular structures,2 either syndiotactic or isotactic, depending on the catalyst used (Figure \(\PageIndex{4}\)). Because of these important discoveries, Karl Ziegler and Giulio Natta shared the Nobel Prize in Chemistry in 1963.

Figure \(\PageIndex{4}\): The ZN catalytic polymerization of linear polypropene with two different stereoregular structures.

### Advantages over traditional polymerization method

Traditionally, polymerization of α-olefins was done by radical polymerization (Figure \(\PageIndex{5}\)). Problem with this technique was that the formation of undesired allylic radicals leaded to branched polymers.3 For example, radical polymerization of propene gived branched polymers with large molecular weight distribution. Also, radical polymerization had no control over stereochemistry. Linear unbranched polyethylene and stereoregulated polypropylene could not be fabricated by free radical polymerization. This technique largely limited the potential applications of these polymeric materials.

Figure \(\PageIndex{5}\): The radical polymerization of propylene using traditional method.

The invention of ZN catalyst successfully addressed these two problems. The catalyst can give linear α-olefin polymers with high and controllable molecular weights. Moreover, it makes the fabrication of polymers with specific tacticity possible. By controlling the stereochemistry of products, either syndiotactic or isotactic polymers can be achieved.

## Mechanism of Ziegler-Natta catalytic polymerization

### Activation of Ziegler-Natta catalyst

It is necessary to understand the catalyst’s structure before understanding how this catalyst system works. Herein, TiCl4+AlEt3 catalyst system is taken as an example. The titanium chloride compound has a crystal structure in which each Ti atom is coordinated to 6 chlorine atoms. On the crystal surface, a Ti atom is surrounded by 5 chlorine atoms with one empty orbital to be filled. When Et3Al comes in, it donates an ethyl group to Ti atom and the Al atom is coordinated to one of the chlorine atoms. Meanwhile, one chlorine atom from titanium is kicked out during this process. Thus, the catalyst system still has an empty orbital (Figure \(\PageIndex{6}\)). The catalyst is activated by the coordination of AlEt3 to Ti atom.

Figure \(\PageIndex{6}\): The activation of ZN catalyst system by coordination of AlEt3 to Ti atom.

### Initiation step

The polymerization reaction is initiated by forming alkene-metal complex. When a vinyl monomer like propylene comes to the active metal center, it can be coordinated to Ti atom by overlapping their orbitals. As shown in Figure \(\PageIndex{7}\), there is an empty dxy orbital and a filled dx2-y2 orbital in Ti’s outermost shell (the other four orbitals are not shown here). The carbon-carbon double bond of alkene has a pi bond, which consists of a filled pi-bonding orbital and an empty pi-antibonding orbital. So, the alkene's pi-bonding orbital and the Ti's dxy orbital come together and share a pair of electrons. Once they're together, that Ti’s dx2-y2 orbital comes mighty close to the pi-antibonding orbital, sharing another pair of electrons.

Figure \(\PageIndex{7}\): Molecular orbitals representation of monomer coordinating to metal center.

The formed alkene-metal complex (1) then goes through electron shuffling, with several pairs of electrons shifting their positions: The pair of electrons from the carbon-carbon pi-bond shifts to form Ti-carbon bond, while the pair of electrons from the bond between Ti and AlEt3’ ethyl group shifts to form a bond between the ethyl group and the methyl-substituted carbon of propylene (Figure \(\PageIndex{8}\)). After electron shuffling, Ti is back with an empty orbital again, needing electrons to fill it (2).

Figure \(\PageIndex{8}\): The formation process of alkene-metal complex.

### Propagation step

When other propylene molecules come in, this process starts over and over, giving linear polypropylene (Figure \(\PageIndex{9}\)).

Figure \(\PageIndex{9}\): Propagation towards polymeric chains.

### Termination step

Termination is the final step of a chain-growth polymerization, forming “dead” polymers (desired products). Figure \(\PageIndex{10}\) illustrates several termination approaches developed with the aid of co-catalyst AlEt3.4

Figure \(\PageIndex{10}\): Three termination approaches: (a) β-elimination from the polymer chain, forming metal hydride; (b) β-elimination with hydrogen transfer to monomer; (c)hydrogenation.

## Mechanistic study: kinetic isotope effect experiments

Unlike the mechanism discussed above, there is also a competing mechanism proposed by Ivin and coworkers.5 They proposed that a 1,2-hydrogen shift occurs prior to monomer association, giving a carbene intermediate (Figure \(\PageIndex{11}\)).

Figure \(\PageIndex{11}\): Alternative propagation mechanism: hydride shift prior to monomer association.

To determine the actual mechanism, Grubbs6 conducted kinetic isotope effect (KIE) experiments. Due to their different weights, carbon-deuterium bond reacts slower than carbon-hydrogen bond (Figure \(\PageIndex{12}\)). If such bonds are involved in the rate-determining step, the isotopic species should proceed in lower rate.

Figure \(\PageIndex{12}\): Carbon-deuterium bonds react slower than carbon-hydrogen bonds.

In Grubbs’s experiment, deuterated ethylene and normal ethylene were catalyzed by Ziegler-Natta catalyst with 1:1 ratio (Figure \(\PageIndex{13}\)). The result showed that H/D ratio in the resulting polymers was still 1:1.6 This indicated that no carbon-hydrogen bond cleavage or formation is involved in the rate determining step. Therefore, the mechanism proposed by Ivin was excluded.

Figure \(\PageIndex{13}\): KIE experiment excludes Ivin’s mechanism.

## Regio- and stero-selectivity

### Regio-selectivity

For propene polymerization, most ZN catalysts are highly regioselective, favoring 1,2-primary insertion [M-R + CH2=CH(Me)=M-CH2-CH(Me)(R)] (Figure \(\PageIndex{14}\)), due to electronic and steric effects.7

Figure \(\PageIndex{14}\): Primary insertion occurs in ZN-catalytic system to give regioselective products.

### Stereo-selectivity

Stereochemistry of polymers made from ZN-catalyst can be well regulated by rational design of ligands. By using different ligand system, either syndiotactic or isotactic polymers can be obtained (Figure \(\PageIndex{15}\)).

The relative stereochemistry of adjacent chiral centers within a macromolecule is defined as tacticity. Three kinds of stereochemistry are possible: isotactic, syndiotactic and atactic. In isotactic polymers, substituents are located on the same side of the polymer backbone, while substituents on syodiotactic polymers have alternative positions. In atactic polymers, substituents are placed randomly along the chain.

Figure \(\PageIndex{15}\): Tacticity of macromolecules

Choice of ZN catalyst regulates the stereochemistry. We use propylene polymerization as an example here. Recall the mechanism section, a monomer approaches the metal center and forms a four-membered ring intermediate. The binding of a monomer to the reactive metal-carbon bond should occur in from the least hindered site.8 As shown in Figure \(\PageIndex{16}\), the trans-complex in which methyl on the growing chain is trans to the methyl group on the incoming monomer, should be energetically favored than the cis-complex, as the trans-complex experience less steric effect.

Figure \(\PageIndex{16}\): The active state a (trans) is more stable than b (cis) due to less steric effects of methyl groups.

Following the trans- complex, the methyl group on the newly added monomer is trans to that on the previous monomer. The step repeats so that a syndiotactic polypropylene is obtained (Figure \(\PageIndex{17}\)a). However, if the metal center is coordinated with bulky ligands (e.g. –iBu, -Et2 groups), as denoted by Y in Figure \(\PageIndex{17}\)b, the incoming monomer will adopt a cis-conformation to avoid serious steric effect with the bulky ligand. Thus, at the presence of bulky ligand, the propylene monomer is cis to the growing chain. This results in a isotactic product.

Figure \(\PageIndex{17}\): a. Trans-intermediate avoids 1,3-strain of methyl groups, producing syndiotactic polypropylene; b. at the presence of bulky ligand Y, a cis-intermediate is adopted, generating isotactic polypropylene.

## Applications

ZN catalysts have provided a worldwide profitable industry with production of more than 160 billion pounds and creation of numerous positions.9 These products have been extensively applied in different areas, largely improving the quality of people’s life. They can catalyze α-olefins to produce various commercial polymers, like polyethylene, polypropylene and Polybutene-1. Polyethylene and polypropylene is reported to be the top two widely used synthetic plastic in the word.10

Among the polyethylene fabricated by ZN catalysts, there are three major classes: high density polyethylene (HDPE), linear low density polyethylene (LLDPE), and ultra-high molecular weight polyethylene (UHMWPE). HDPE, a linear homopolymer, is widely applied in garbage containers, detergent bottles and water pipes because of its high tensile strength. Compared with HDPE whose branching degree is quite low, LLDPE has many short branches. Its better toughness, flexibility and stress-cracking resistance makes it suitable for materials like cable coverings, bubble wrap and so on. UHMWPE is polyethylene with a molecular weight between 3.5 and 7.5 million. This material is extremely tough and chemically resistant. Therefore, it is often used to make gears and artificial joints.

Compared to polyethylene, polypropylene has enhanced mechanical properties and thermal resistance because of the additional methyl group. Moreover, isotactic polypropylene is stiffer and more resistant to creep than atactic polypropylene. Polypropylene has a wide range of applications in clothing, medical plastics, food packing, and building construction.

## Substrate scope and limitations

ZN catalysts are effective for polymerization of α-Olefins (ethylene, propylene) and some dienes (butadiene, isoprene). However, they don’t work for some other monomers, such as 1.2 disubstituted double bonds. Vinyl chloride cannot be polymerized by ZN catalyst either, because free radical vinyl polymerization is initiated during the reaction. Another situation that ZN catalysts don’t work is when the substrate is acrylate. The reason is that ZN catalysts often initiate anionic vinyl polymerization in those monomers.11

## References

    
- Ziegler, K.; Holzkamp, E.; Breil, H.; Martin, H., Polymerisation Von Athylen Und Anderen Olefinen. Angew Chem Int Edit 1955, 67 (16), 426-426.
    
- Natta, G., Une Nouvelle Classe De Polymeres D Alpha-Olefines Ayant Une Regularite De Structure Exceptionnelle. J Polym Sci 1955, 16 (82), 143-154.
    
- Mulhaupt, R., Catalytic polymerization and post polymerization catalysis fifty years after the discovery of Ziegler's catalysts. Macromol Chem Phys 2003, 204 (2), 289-327.
    
- Sinn, H.; Kaminsky, W., Ziegler-Natta Catalysis. In Advances in Organometallic Chemistry, Stone, F. G. A.; Robert, W., Eds. Academic Press: 1980; Vol. Volume 18, pp 99-149.
    
- Ivin, K. J.; Rooney, J. J.; Stewart, C. D.; Green, M. L.; Mahtab, R., Mechanism for the stereospecific polymerization of olefins by Ziegler–Natta catalysts. Journal of the Chemical Society, Chemical Communications 1978, (14), 604-606.
    
- Soto, J.; Steigerwald, M. L.; Grubbs, R. H., Concerning the Mechanism of Ziegler-Natta Polymerization - Isotope Effects on Propagation Rates. J Am Chem Soc 1982, 104 (16), 4479-4480.
    
- Busico, V.; Cipullo, R.; Pellecchia, R.; Ronca, S.; Roviello, G.; Talarico, G., Design of stereoselective Ziegler-Natta propene polymerization catalysts. P Natl Acad Sci USA 2006, 103 (42), 15321-15326.
    
- Zambelli, A., Stereoregulation of Propylene Polymerization. Abstr Pap Am Chem S 1974, 34-34.
    
- Ittel, S. D.; Johnson, L. K.; Brookhart, M., Late-metal catalysts for ethylene homo- and copolymerization. Chem Rev 2000, 100 (4), 1169-1203.
    
- Macbride, R. R., High Molecular-Weight Polyethylene Drums Show Signs of Becoming Big Business. Mod Plast 1975, 52 (12), 10-&.
    
- Ivan, B., Comparison of Living Polymerization Systems. Macromol Symp 1994, 88, 201-215.

## Contributors and Attributions

    
- Fangyuan Dong and Ru Deng


## 14.4.2: Water-Gas Shift Reaction
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.04%3A_Heterogeneous_Catalysts/14.4.02%3A_Water-Gas_Shift_Reaction

The water-gas shift reaction (WGSR) describes the reaction of carbon monoxide and water vapor (steam) at very high temperatures to form carbon dioxide and hydrogen:

\[\ce{CO + H2O <=> CO2 + H2}\]

The WGSR is a highly valuable industrial reaction that is used in the manufacture of ammonia, hydrocarbons, methanol, and hydrogen. Its most important application is in the conversion of carbon monoxide or other hydrocarbons to produce hydrogen gas, an important source of fuel for a modern hydrogen economy. If hydrogen could be produced at low cost and using a renewable resource, it could significantly advance the movement to sustainable energy.

Most of the catalysts that are used for this process are heterogeneous catalysts. Unfortunately, the process using heterogeneous catalysts occurs only at extremely high temperatures and pressures. The high energy cost of performing the reaction limits its industrial utility, and there are efforts to produce homogeneous catalysts that catalyze the reaction at more mild conditions. Another limitation is that the reaction requires sufficient quantities of \(\ce{CO}\), which are primarily obtained from non-renewable coal or petroleum sources. However, there are processes that can convert methane gas, which is an abundant greenhouse gas, to \(\ce{}\).

The WGSR has been extensively studied for over a hundred years. The kinetically relevant mechanism depends on the catalyst composition and the temperature. Two mechanisms have been proposed: an associative Langmuir–Hinshelwood mechanism and a redox mechanism. The redox mechanism is generally regarded as kinetically relevant during the high-temperature WGSR (> 350 °C) over the industrial Fe-Cr catalyst. Historically, there has been much more controversy surrounding the mechanism at low temperatures. Recent experimental studies confirm that the associative carboxyl mechanism is the predominant low temperature pathway on metal-oxide-supported transition metal catalysts.

### Associative mechanism

In 1920 Armstrong and Hilditch first proposed the associative mechanism. In this mechanism CO and H2O are adsorbed onto the surface of the catalyst, followed by formation of an intermediate and the desorption of H2 and CO2. In general, H2O dissociates onto the catalyst to yield adsorbed OH and H. The dissociated water reacts with CO to form a carboxyl or formate intermediate. The intermediate subsequently dehydrogenates to yield CO2 and adsorbed H. Two adsorbed H atoms recombine to form H2.

There has been significant controversy surrounding the kinetically relevant intermediate during the associative mechanism. Experimental studies indicate that both intermediates contribute to the reaction rate over metal oxide supported transition metal catalysts. However, the carboxyl pathway accounts for about 90% of the total rate owing to the thermodynamic stability of adsorbed formate on the oxide support. The active site for carboxyl formation consists of a metal atom adjacent to an adsorbed hydroxyl. This ensemble is readily formed at the metal-oxide interface and explains the much higher activity of oxide-supported transition metals relative to extended metal surfaces. The turn-over-frequency for the WGSR is proportional to the equilibrium constant of hydroxyl formation, which rationalizes why reducible oxide supports (e.g. CeO2) are more active than irreducible supports (e.g. SiO2) and extended metal surfaces (e.g. Pt). In contrast to the active site for carboxyl formation, formate formation occurs on extended metal surfaces. The formate intermediate can be eliminated during the WGSR by using oxide-supported atomically dispersed transition metal catalysts, further confirming the kinetic dominance of the carboxyl pathway.

### Redox mechanism

The redox mechanism involves a change in the oxidation state of the catalytic material. In this mechanism, CO is oxidized by an O-atom intrinsically belonging to the catalytic material to form CO2. A water molecule undergoes dissociative adsorption at the newly formed O-vacancy to yield two hydroxyls. The hydroxyls disproportionate to yield H2 and return the catalytic surface back to its pre-reaction state.

Figure \(\PageIndex{1}\): Proposed associative and redox mechanisms of the water gas shift reaction. (Zwickipedia, WGS mechanism, CC BY-SA 3.0)

Source: https://en.Wikipedia.org/wiki/Water%...shift_reaction


## 14.5.1: Concept Review Questions Chapter 12
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.05%3A_Problems/14.5.01%3A_Concept_Review_Questions_Chapter_12

## Concept Review Questions

### Section 1

1) What is an oxidative addition?

2) What is a reductive elimination?

3) What is a cis and a trans addition, respectively?

4) Does the coordination number in oxidative additions always increase? Explain.

5) What is the reverse reaction of an oxidative addition?

6) What is a migratory insertion?

7) Are migratory insertions reversible reactions?

### Section 2

1) Why are transition metal alkyl complexes that have alkyl groups longer than 1 carbon atom often unstable?

2) What is meant by beta-hydride elimination?

3) What is alpha-abstraction?

4) What is a nucleophilic displacement reaction?

5) What is meant by an oxidative addition of an intact ligand?

6) Write the catalytic cyclic for the deuteration of benzene with Cp2TaH3 as a catalyst. Name each reaction step.

7) What is Collman’s reagent and how is it being used?

8) What is Wilkinson’s catalyst, and what reactions can it be used for. Write the catalytic cycle.

9) Write done the reaction mechanism for the Ziegler-Natta olefin polymerization.

10) What is carbene migratory insertion?

11) Write down the catalytic cycle for the hydroformylation of olefins.

12) Name three hydrocarbonylation reactions. What are the reactants?

13) Write down the mechanism for the Monsanto acetic acid process.

14) What is olefin metathesis?

15) What is ring-opening olefin polymerization (ROMP)?

16) What is acyclic diene metathesis?

17) Why are olefins with terminal C=C double bonds particularly useful in olefin metathesis?

18) What is ring-closing metathesis?

19) What are the characteristics of Schrock and Grubbs catalysts, respectively?

20) Write down the catalytic cycle for olefin metathesis.

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.


## 14.5.2: Homework Problems Chapter 12
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/14%3A_Organometallic_Reactions_and_Catalysis/14.05%3A_Problems/14.5.02%3A_Homework_Problems_Chapter_12

## Homework Problems

### Section 1

Exercise 1

The coordination compound CH3Co(CO)4 undegoes a migratory insertion. What is the reaction product?

    Answer
    
    

    

### Section 2

Exercise 1

Identify all oxidative additions in the catalytic cycle of olefin hydroformylation:

    Answer
    
    
Step D --> E is an oxidative addition

    
Formation of HCo(CO)4 from Co2(CO)8 is also an oxidative addition.
    

Exercise 2

1. What are the reaction products of the following olefin metathesis reactions?

a) 2 CH2=CH-Ph -->

b) n CH2=CH-CH=CH2 -->

    Answer
    
    
a) CH2=CH2 and Ph-CH=CH-Ph

    
b) CH2=CH2 and (CH=CH)n
    

Exercise 3

What reaction product would you expect would you expect from the following reaction:

Fe(CO)42- + CH3CH2I -->

Name the reaction.

    Answer
    
    
Fe(CO)4CH2CH3- + I- Nucleophilic displacement
    

Exercise 4

Which of the following phosphines would you expect to be most suitable to stabilize metals in low oxidation states:

a) P(CF3)3

b) P(CH3)3

c) PH3

    Answer
    
    
a) P(CF3)3
    

Exercise 5

What reaction product would you expect from the following reaction?

Pt(PPh3)4 + 4 NPh3 -->

    Answer
    
    
There would be no reaction.
    

Exercise 6

Which of the following complexes would likely be unstable:

a) [PtCl3(C2H5)]2-

b) [PtCl3(CH3)]2-

c) PtCl42-

    Answer
    
    
a) [PtCl3(C2H5)]2-
    

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.
