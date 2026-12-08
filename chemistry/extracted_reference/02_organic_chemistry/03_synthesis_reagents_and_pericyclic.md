# Organic chemistry reference III: synthesis and pericyclic reactions

Syllabus items x–xii. Sources: e-PG Pathshala `P09_Organic_III_Mech2` modules 10, 12–21 and 26; local Morsch chapters 9, 19–23 and 29; the individual named reaction files under `../../raw_data/02_organic_chemistry/specialized_topics/`. These are condensed working notes; draw the actual substrate before choosing a reagent.

## 10. Common reactions and mechanisms

| Name | Inputs and transformation | Mechanistic cue / example |
|---|---|---|
| Perkin | Aromatic aldehyde + acid anhydride, corresponding carboxylate base → α,β-unsaturated aromatic acid after work-up | Anhydride enolate-type nucleophile, addition and elimination; benzaldehyde + acetic anhydride → cinnamic acid |
| Michael | Stabilized carbanion/enolate adds to an α,β-unsaturated carbonyl | Conjugate 1,4-addition; protonation yields a 1,5-dicarbonyl framework |
| Robinson annulation | Michael addition followed by intramolecular aldol condensation | Builds a six-membered enone ring; a tandem C–C-bond-forming sequence |
| Dieckmann | Intramolecular Claisen condensation of a suitable diester | Cyclic β-keto ester after acid work-up; five- and six-membered rings often favourable |
| Stobbe | Succinate ester anion + aldehyde/ketone → unsaturated half-ester | Base-promoted condensation; work-up and lactone intermediate details matter |
| Mannich | Enolizable carbonyl + formaldehyde + suitable amine | Iminium electrophile + enol/enolate → β-aminocarbonyl compound |
| Knoevenagel | Active-methylene compound + aldehyde/ketone, often amine/base catalyst | Addition followed by dehydration gives substituted alkene |
| Benzoin | Aromatic aldehyde condensation, cyanide or thiamine-derived catalyst | Umpolung creates an acyl-anion equivalent; gives α-hydroxy ketone |
| Wittig | Aldehyde/ketone + phosphonium ylide → alkene + triphenylphosphine oxide | Carbonyl O replaced by the ylide carbon; product E/Z ratio depends on ylide and conditions |
| Hydroboration | Alkene + BH₃ reagent, then H₂O₂/OH⁻ | Syn addition overall; OH generally at less substituted carbon; no free carbocation rearrangement |
| Ester hydrolysis | Ester + water under acid, or OH⁻ followed by acid work-up | Tetrahedral addition–elimination; base saponification gives carboxylate and is effectively driven forward |
| Epoxidation | Alkene + peracid, e.g. mCPBA | Concerted oxygen transfer; alkene geometry retained in epoxide |

Hydrocarboxylation means adding H and a carboxyl-derived group across an unsaturated bond; different catalytic methods and substrates give different regiochemistry. The syllabus names it without specifying a single transformation, so its detailed conditions remain an explicit source-review gap. The Sharpless asymmetric epoxidation in P09 module 12 applies to appropriate allylic alcohols and a chiral catalyst system; it is not a generic stereoselectivity rule for every alkene.

**Worked sequence:** ethyl acetoacetate enolate + methyl vinyl ketone gives a Michael adduct containing a 1,5-dicarbonyl arrangement. A suitably placed enolate then attacks the other carbonyl intramolecularly; dehydration yields a cyclohexenone derivative. Check which carbonyl forms the enolate and which carbon is attacked to predict substituent locations.

## 11. Reagent selection

| Reagent | Main role | Selection detail |
|---|---|---|
| BF₃·etherate | Lewis acid; activates electron-rich O-containing groups | Moisture sensitive; catalytic or stoichiometric use depends on transformation |
| NBS | Controlled bromination, especially allylic/benzylic under radical conditions | Light/initiator and solvent determine pathway |
| Diazomethane CH₂N₂ | Methylates carboxylic acids to methyl esters; carbene precursor | Hazardous and toxic; synthetic use requires controlled professional procedures |
| Pb(OAc)₄ | Oxidative cleavage of vicinal diols | A 1,2-diol can split into two carbonyl fragments |
| OsO₄ then reductive work-up | Syn dihydroxylation of alkene | The diol's relative stereochemistry follows syn addition |
| Prévost / Woodward conditions | Iodine/carboxylate mediated dihydroxylation | Classical dry Prévost often anti; wet Woodward often syn; substrate and conditions matter |
| LiAlH₄ | Strong hydride donor; reduces esters/acids/amides as well as aldehydes/ketones | Anhydrous conditions then controlled work-up; carbonyl product depends on starting derivative |
| NaBH₄ | Commonly reduces aldehydes and ketones | Ordinary conditions generally do not reduce unactivated carboxylic acids or esters readily |
| RMgX / RLi | Nucleophilic carbon equivalents for C–C bond formation | Destroyed by acidic protons; carbonyl addition followed by work-up |
| Organozinc | Carbon nucleophile, generally less reactive and often more functional-group tolerant | Structure and catalyst matter; e.g. Reformatsky organozinc addition |
| Wilkinson catalyst RhCl(PPh₃)₃ | Homogeneous catalytic hydrogenation of suitable alkenes | Catalyst/substrate and solvent affect chemoselectivity |
| 1,3-Dithiane | Protection and umpolung of carbonyl-derived carbon | Lithiation at C2 yields an acyl-anion equivalent; alkylate then deprotect |
| Grubbs catalyst | Olefin metathesis | Exchanges alkene fragments; can close rings (RCM) or cross-couple (CM) |
| DCC | Coupling/dehydrating agent | Carboxylic acid + amine → amide via activated acid intermediate; urea by-product |
| LDA | Strong, bulky non-nucleophilic base | Often gives kinetic enolate at low temperature under suitable conditions |
| DDQ | Oxidant/dehydrogenating reagent | Useful for oxidative dehydrogenation and selected protecting-group removal |

Preparation methods for each reagent are not comprehensively extracted here. Refer to the relevant module and specialized file before treating this list as coverage of that specific syllabus requirement.

## 12. Pericyclic reactions

Pericyclic transformations are concerted reactions proceeding through a cyclic array of interacting orbitals. Orbital symmetry and the number of electrons, as well as thermal versus photochemical conditions, determine the allowed stereochemical pathway. For a conjugated system the frontier molecular orbitals are HOMO and LUMO; each additional π molecular orbital adds a node. Ethylene has bonding π and antibonding π*; butadiene has four π orbitals; hexatriene has six. Allyl has three p orbitals, including a nonbonding orbital. The frontier orbital occupancy changes on excitation.

**Electrocyclic ring closure/opening:** in the usual ground-state thermal case, 4n π electrons close conrotatorily and 4n+2 π electrons disrotatorily; the photochemical rule reverses. Example: thermal ring closure of a 4π butadiene system is conrotatory; thermal 6π hexatriene ring closure is disrotatory. Conrotation means terminal p orbitals rotate in the same sense, disrotation in opposite senses. Apply the motion to the drawn geometry to determine substituent stereochemistry.

**Cycloaddition:** thermal Diels–Alder is a [4+2] cycloaddition of diene and dienophile, normally suprafacial on both components and stereospecific; conjugated diene must access an s-cis conformation. Endo preference is common under kinetic conditions but is not absolute. A simple thermal [2+2] suprafacial/suprafacial alkene reaction is symmetry-forbidden in the ideal concerted model; photochemical excitation can make it allowed. Ketenes can react by special geometries and should not be forced into the simple alkene rule. A 1,3-dipole + dipolarophile gives a five-membered ring; cheletropic reaction makes/breaks two bonds to the same atom.

**Sigmatropic rearrangements:** `[i,j]` describes locations of the migrating σ bond in the reorganized framework. Thermal Cope ([3,3], six-carbon array) and Claisen ([3,3], oxygen-containing allyl vinyl ether) rearrangements proceed through a cyclic transition state and can be stereospecific. Aza-Cope substitutes nitrogen into an analogous rearrangement manifold. Suprafacial means bonding change occurs on the same face of the reacting π system, antarafacial on opposite faces; geometric accessibility can make a symmetry-allowed process impractical. The ene reaction transfers an allylic H from an alkene (ene) to an enophile while forming a new σ bond and shifting the alkene.

Correlation diagrams, detailed PMO/FMO derivations, ketene [2+2] orientation and carbon/ hydrogen sigmatropic selection tables need further extraction from appropriate sources; do not regard the compact rules above as a complete substitute. See Morsch chapter 29 and specialized `Woodward–Hoffmann_rules.md`, `Electrocyclic_reaction.md`, `Sigmatropic_reaction.md`, `Ene_reaction.md`.
