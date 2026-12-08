# 2: Symmetry and Group Theory
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_(Landskron)/02%3A_Symmetry_and_Group_Theory


## 2.1: Symmetry Elements and Operations
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_(Landskron)/02%3A_Symmetry_and_Group_Theory/2.01%3A_Symmetry_Elements_and_Operations

## Symmetry in Chemistry

Symmetry is actually a concept of mathematics and not of chemistry. However, symmetry, and the underlying mathematical theory for symmetry, group theory, are of tremendous importance in chemistry because they can be applied to many chemistry problems. For example it helps us to classify the structures of molecules and crystals, understand chemical bonding, predict vibrational spectra, and determine the optical activity of compounds. We will therefore first discuss the general foundations of symmetry and group theory, and then apply them to chemical problems, in particular chemical bonding.

Let us first find a definition for symmetry. Symmetry is very familiar to us as we associate symmetry with beauty, but very familiar things are not necessarily easy to define scientifically. One common definition is that symmetry is the self-similarity of an object. The more similar parts it has the more symmetric it appears. For example, we would argue that the two wings of the butterfly depicted look similar. If the left wing was very different from the right wing the butterfly would look less symmetric.

Figure 2.1.1 Symmetry depicted through an image of a butterfly (Attribution: Chemlibretexts https://chem.libretexts.org/@api/dek...jpg?revision=2 http://creativecommons.org/licenses/by-nc-sa/3.0/us/)

How can we measure the self-similarity, or symmetry of an object quantitatively? We can do this using the concept of the symmetry operation. It is defined as a movement of an object into an equivalent indistinguishable orientation. The number and kind of symmetry operations that can be carried out defines the symmetry of the object.

Definition: Symmetry Operation

Movement of an object into an equivalent indistinguishable orientation

Symmetry operations are carried out around so-called symmetry elements. A symmetry element is a point, line, or plane about which a symmetry operation is carried out. Let us understand know what symmetry elements and operations exist.

Definition: Symmetry Element

A point, line or plane about which a symmetry operation is carried out

## The Identity Operation (E)

The most simple operation is the identity operation. It can be denoted by the Schoenflies symbol E. Schoenflies symbols are the most common symbols to denote a symmetry operation. The identity operation says that each object is self-similar to itself when you do not move it in any way. This is a trivial statement, but as we will see later, the identity operation is necessary to make the mathematical framework of symmetry, group theory, complete. The identity operation is present in any object. In the example of the depicted snail shell it is the only operation (Fig. 2.1.2).

Figure 2.1.2 Snail shell (Attribution: Petr Kratochvil http://res.publicdomainfiles.com/pdf...8045418010.jpg)

## The Proper Rotation Operation

The proper rotation operation is a counter-clockwise rotation about a proper rotational axis by an angle of 360° over an integer number n. After that rotation the object must be indistinguishable from its original form. That means that the object after the rotation must superimpose the original object before the rotation. For example, when n=4, then we rotate around 90°, and after that the object must superimpose its original form. The proper rotational axis is the symmetry element associated with the proper rotation operation. It’s Schoenflies symbol is Cn, whereby n is called the order of the rotational axis. A proper rotational operation has the symbol Cnm, whereby m counts the number of times the operation is carried out. Overall we rotate by and angle of 360°× m/n when we carry out an operation Cnm. This means that when m=n, then we have rotated around 360° (Fig. 2.1.3). Then all points in the object are at their original position. It is as though we had done nothing with the object. We can also say we have reached the identity E. In mathematical form we can say that Cnn=E. If we rotated one more time, Cn(n+1), then this would be equal to rotating only one time, and thus Cn(n+1)=Cn1. For example if n=4, then rotating four times around 90° will produce the identity. We have rotated around 4 x 90°=360° which is the same a though we had not rotated at all, because all points in the object are in their original position after a 360° rotation. If we rotated 5 times around 90°, it would the same as rotating only one time.

Figure 2.1.3 Properties of the proper rotation operation

If an object has several axes with different order n, then the one with the highest order is called the principal axis. If there is more than one axis of the same order, then they get distinguished by primes if they are not conjugate. We will learn about the exact definition of conjugation somewhat later, we can however often see by inspection if two axes are conjugate. This is usually the case when they pass through the object in a equivalent way, and rotate the object in an equivalent way. Axes that pass through less many bonds, get less many primes. This is just a convention, but you have to follow it. An additional rule is that an axis which is in the same position as the principal axis gets the least number of primes. For example, a square planar molecule such as PtCl42- has a C4 principal axis standing perpendicular to the square plane of the molecule. There is an additional C2 axis where the C4 axis runs. It is present because one can also rotate around 180°, and not only around 90°. This C2 axis does not get any prime. You an see that there are four additional C2 axes, two of them are denoted C2’, and two others are denoted C2’’. You can see that the two axes which only have one prime pass through two Pt-Cl bonds, while the ones that have two primes, do not pass through any bonds. The two C2’ axes are conjugate, meaning that they transform the object in an equivalent way. The two C2’’ axes are also conjugate.

Figure 2.1.4 Proper rotational axes in the PtCl42- molecular anion. (Attribution: symotter.org/gallery)

We can now think about how we can write out the axes and their associated proper rotational operations in a systematic way. Let us first look at the symmetry elements, the proper axes: We conventionally write the principal axis first, and then all other axes from their highest to their lowest order. When there are axes of the same order, those with the least number of primes get denoted first, and those with the highest number of primes last. If there are conjugate axes then their number is placed in front of their Schoenflies symbol. For the proper axes of the PtCl42- the notation would therefore be: C4, C2, 2C2', 2C2’’. Now let us see how to denote the rotation operations that are associated with these symmetry elements. The notation follows the same rules as for the symmetry elements. In addition, we have to consider that we must not count identical operations twice, we also do not denote the operations that are the same as the identity. For the C4 axis there are four operations until we reach the identity. C41, C42, C43, and C44. For each of the C2, C2’, and C2’’ elements there are two operations until the identity is reached. C21, C22, C21’, C22’, C21’’, C22’’. The C44, the C22, the C22’, and the C22’’are the same as the identity and therefore we do not consider them. In addition we can see that the C42 is the same as the C21. This is because the C4 and the C2 axes are in the same location, and rotating two times around 90° is the same as rotating one time around 180°. By convention we eliminate the operation associated with the higher order, thus the C42. The overall notation would then be: C41, C43, C21, 2 C21’ 2 C21’’ (Fig. 2.1.5).

Figure 2.1.5 Proper rotation operations in PtCl42-

## The Reflection Operations (σ)

Let us look at reflection operations which are carried out around reflection planes, or mirror planes. Mirror planes have the Schoenflies symbol σ. When we carry out a reflection operation, then we move any point of the object to the other side of the mirror plane. There are two types of mirror planes, so-called horizontal mirror planes and vertical mirror planes. A horizontal mirror plane always stands perpendicular to the principal axis. For example in the depicted BH3 molecule there is a horizontal mirror plane that stands perpendicular to a C3 principal axis (Fig. 2.1.6). A horizontal mirror plane has the Schoenflies symbol σh.

Figure 2.1.6 Visual depiction of the horizontal mirror plane of BH3, σh (Attribution: symotter.org/gallery)

A vertical mirror plane has the property that it contains the principal axis, this means that it is part of the principal axis. It is denoted σv. The BH3 molecule has three vertical axes that pass through the three B-H bonds. You can see that each of them contain the principal C3 axis (Fig. 2.1.7). The three vertical mirror planes are conjugate, and therefore they are not distinguished by primes. We can write a coefficient 3 in front of the symbol σv to indicate that there are three conjugate vertical mirror planes.

Figure 2.1.7 Visual depiction of the vertical mirror planes of BH3, 3 σv (Attribution: symotter.org/gallery)

Now let us look at how many symmetry operations are associated with a particular mirror plane. Fortunately, things are simple here: There is only one reflection operation associated with one mirror plane. This because reflecting two times at a mirror plane produces the identity E: σv2=E. More generally, when we reflect n times, and n is an even number then this is the same as the identity or, σvn=E (n is even). When n is odd the reflecting n times is the same a reflecting only one time or, σvn=σv1 (n=odd).

The horizontal mirror plane of the BH3 molecule deserves an additional comment. Carrying out the horizontal reflection does not change the position of any atom. It is important to understand why the operation does exist despite the fact it does not change the position of any atom. The criterion is not whether the position of an atom is changed, but whether the position of the points in the object changes. In the case of the BH3 molecule the part of the molecule that is located above the mirror plane will be located below the mirror plane after the reflection operation has been carried out. Vice versa any part of the molecule that was formerly below the mirror plane will be located above the mirror plane after the reflection operation has been carried out. For example the lower half of the B atom with be above the mirror plane, and the half above the plane will be below the plane after the execution of the reflection operation.

Like non-conjugate proper rotations are distinguished by primes, also non-conjugate vertical mirror planes must be distinguished by primes. The smaller the number of bonds the vertical mirror plane contains, the larger the number of primes.

Figure 2.1.8 Non-conjugate vertical mirror planes of H2O (Attribution: symotter.org/gallery)

For example in the water molecule (Fig. 2.1.8) there are two non-conjugate vertical mirror planes. One contains the two O-H bonds, the other stands perpendicular to the first mirror plane. It is easy to see that these two mirror planes will not move the points in the atom in an equivalent way, and therefore they are not conjugate. The first mirror plane does not change the position of any atom, while the second one swaps the positions of the two hydrogen atoms. Therefore, the second mirror plane not containing any O-H bonds gets one prime the one that contains the O-H bonds doe not get a prime.

## Dihedral Reflection Planes (σd)

A special case of a vertical mirror plane is a dihedral mirror plane, denoted σd. A dihedral mirror plane bisects the angle between two conjugate C2 axes.

Figure 2.1.9 Dihedral mirror planes of PtCl42- (Attribution: symotter.org/gallery)

For example, in the PtCl42- anion (FIg. 2.1.9) there are two vertical mirror planes that bisect the angle between the two conjugate C2 axes that pass through the Pt-Cl bonds. Therefore, these mirror planes are vertical mirror planes σd.

## The Inversion Operation (i)

Let us look next at the inversion operation which is symbolized by a Schoenflies symbol i. The symmetry element associated with an inversion, is the inversion center, also called center of symmetry. It is a single point. When an inversion operation is performed, then each point of the object is moved through the inversion center to the other side. Each coordinate in the object (x,y,z) is inverted into the coordinates (-x,-y,-z).

Figure 2.1.10 The inversion operation for SF6 (Attribution: symotter.org/gallery)

For example, the octahedral molecule SF6 has an inversion center in the center of the molecule (Fig. 2.1.10). When the inversion operation is carried out, then each fluorine atom is moved through the inversion center to the other side. This means that the fluorine atoms 1 and 2 swap up their positions, the fluorine atoms 3 and 5 swap up their positions, and so do the fluorine atoms 4 and 6. The sulfur atom does not change its position. There is only one inversion operation associated with each inversion center. Inverting two times, or more generally, an integer number of two times produces the identity. Inverting an odd number of times is the same as inverting one time.

## The Rotation-Reflection Operation (Sn)

The rotation-reflection operation Sn is the most complex symmetry operation. It is carried out in two steps. First, a rotation around an improper axis is carried out. The angle is determined by the order n of the improper axis, and is 360°/n. This axis is called improper, because the object does not need to superimpose the original object after the rotation. Achieving superposition requires the second step which is the reflection at a mirror plane that stands perpendicular to the improper axis. Only after the second step the operation is complete. The presence of the rotation-reflection does not require a proper rotational axis or a regular mirror plane σ to exist, however it also do not preclude their existence.

Figure 2.1.11 The improper S4 rotation for CH4 (Attribution: symotter.org/gallery)

An example of a molecule with an improper axis is the methane molecule (Fig. 2.1.11). It has an S4 improper axis. The axis bisects the H-C-H tetrahedral bond angle. The order of the axis is four which requires that we rotate by 90° around this axis. You can see that after we carry out the rotation, the molecule does not superimpose the original molecule. Only after we reflect the rotated molecule at a mirror plane standing perpendicular to the improper axis the molecule superimposes the original molecule.

### Properties of the Rotation-Reflection Operation (Sn)

The rotation-reflection has a number of interesting properties. One of the them is that an S1 operation is the same as a reflection. This is because the order 1 implies a rotation around 360° which produces the identity, and all points within the object are in their original position. This is the same as though we had not rotated at all. This means actually we only did the second step, the reflection, and therefore the S1 is identical to a “regular” reflection. The second property is that an S2 operation is the same as an inversion. When you rotate around 180° and then reflect perpendicular to the improper axis of rotation, the positions of the points in the object change exactly the same way as they do when you invert through an inversion center.

Figure 2.1.12 Rotation-Reflection operations for SF6 (Attribution: symotter.org/gallery)

Look for example at the SF6 molecule again (Fig. 2.1.12) which has an inversion center in the center of the atom. We previously saw that when we carry out the inversion, the atoms 1 and 2 swap their position, and so do the atoms 3 and 5, as well as the atoms 4 and 6. Let us carry out the rotation-reflection, and see if the atoms change the same way. Firstly we rotate 180° around an axis that goes through the atoms 1 and 2. This leaves the positions of the atoms 1 and 2 unchanged, but swaps up the positions of the atoms 3 and 5, as well as the atoms 4 and 6. Next we must do a reflection at a plane that stands perpendicular to the improper axis. It is the plane defined by the atoms 3, 4, 5, and 6. Reflection at this plane does not change the positions of the atoms 3, 4, 5, and 6, but it swaps up the positions of the atoms 1 and 2, which lie above and below the plane, respectively. We can see that the positions of the atoms are the same as after the inversion.

The fact that we can express a reflection by an S1 rotation-reflection, and an inversion by a S2 rotation-reflection means that the reflection and the inversion are not independent symmetry operations, and we would not need them. The symmetry of an object could be fully described by the identity, proper rotations, and rotation-reflections. However, by convention, we use reflections and inversions instead of S1 and S2, simply because it is easier for the human mind to perform 1-step operations, rather than 2-step operations.

Improper rotations have different properties depending on whether the order of the axis is even or odd. For even orders, the presence of an Sn improper rotational axis implies that there must also be a proper rotational axis with an order n/2. For improper axes of even orders n the identity is produced after n rotation-reflections (Fig. 2.1.13).

Figure 2.1.13 Properties of improper rotations with even order n

For improper axes of odd order n, carrying out the rotation-reflection n times is the same as carrying out a reflection at a horizontal mirror plane. We need to do the rotation-reflection 2n times to reach the identity (Fig. 2.1.4).

Figure 2.1.14 Properties of improper axes of odd order n

### Rotation-Reflections of PF5 (an example with odd order)

Let us show these properties using two examples. Let us first look at an example with an improper rotation of odd order. The PF5 molecule has trigonal pyramidal shape with three F atoms in the equatorial plane, and two additional F atoms above and below the plane. The F atoms have been numbered from 1 to 5 as indicated by the subscripts that follow the element symbol (Fig. 2.1.15). The PF5 has an improper rotational axis S3 that stands perpendicular to the equatorial plane going through the P-F1 and P-F2 bonds. Let us carry out the S3 symmetry operations step by step and see how the atoms move.

Figure 2.1.15 S3 symmetry operations for PF5 

We would expect that after we carry out the operation six times the identity will be produced. After three rotation-reflections we would expect that the object has been moved the same way a horizontal mirror plane would do. After the first rotation-reflection the atoms F1 and F2 have swapped their positions, and the three F atoms in the equatorial plane have been rotated by 120 degrees counter-clockwise. The F5 atom now occupies the position of the F4, the F4 has been rotated into the position of the F3, and the F3 has been moved into the position of the F5. The second S3 operation again swaps up the F2 and F1 atoms, and rotates the remaining F atoms by 120°. Now the F5 atoms points toward us, the F4 atom points away from us, and the F3 atoms is in the paper plane. Carrying out the operation a third time again swaps the F1 and F2 and rotates F3, F4, and F5 counter-clockwise by 120°. Now let us compare the position of the atoms with the atom positions of the molecule we started with. We see that the position of the equatorial F atoms are same as in the beginning, but the position of the axial F1 and F2 atoms have been swapped up. This is equivalent to a reflection at a horizontal mirror plane located within the equatorial plane. This horizontal mirror plane would only swap up the axial F atoms, but would not move the equatorial ones. The S34 operation again swaps up the position of the F1 and the F2 atoms, and rotates the equatorial F atoms by 120° counter-clockwise. Now, F4 points toward us, F3 points away, and F5 is in the paper plane. After the fifth rotation-reflection F1 and F2 are again swapped so that F1 is below and F2 is above the equatorial plane. The atoms F3, F4 and F5 are rotated so that F3 is in the paper plane, F5 points toward us, and F4 points away from us. The sixth rotation-reflection again swaps up F1 and F2, and rotates the other F atoms around 120° counter-clockwise. We can now see that the produced molecule is the same as the one we started with, and the identity has been produced.

It is also noteworthy that the S32 and the S34 operation can be expressed by simpler operations, namely C32 and C31 proper rotation operations. We can understand this considering that an S32 operation requires that we reflect two times, and reflecting two times is just like not reflecting at all. So effectively, we only have two rotations around 120° which is equivalent to C32. Similarly, the S34 operation requires to reflect four times, which is the same as not reflecting at all. Thus, effectively, we only rotate four times around 120°. This is the same as rotating only one time around this angle, which is equivalent to a C31 operation.

Using similar considerations, we can also understand why the S33 operation is equivalent to a σh. In this case, we rotate 3 x 120° = 360°, and rotating around 360° is the same as not rotating at all. In addition, we carry out a reflection three times. Reflecting an odd number of times is the same as reflecting only one time. Thus overall, we effectively carry out a single reflection only.

Overall, only the S31 and the S35 operations are unique, all others can be expressed by other, simpler operations.

### Rotation-Reflections of CH4 (an example with even order)

Let us illustrate the properties of an improper rotational axis with even order using the example methane (Fig. 2.1.16).

Figure 2.1.16 S4 symmetry operations for CH4 (Attribution: symotter.org/gallery)

We previously saw that the methane molecule has an S4 improper axis. Executing the symmetry operation once moves the H atoms 1 and 2 to the right, whereby atom 1 points to the back and atom 2 points to the front. After the second rotation-reflection the atoms 1 and 2 are reflected back to the left side, but because we have rotated two times by 90° atom 2 points up, and atom 1 points down. Similarly, atoms 3 and 4 are reflected back to the right side, but atom four points toward us and atom 3 points to the back. After three rotation-reflections, the atoms 1 and 2 are again on the right side with atom 2 pointing to the back and atom 1 pointing to the front. Atoms 3 and 4 are on the left with atom 4 pointing up, and atom 3 pointing downward. After the operation is carried out four times, all atoms are back in their original position, meaning the identity has been produced. This is what we expected for an improper rotation of even order. We can see in addition that the S42 operation is the same as an C2 operation. Rotating two times about 90° is the same as rotating about 180°. Reflecting two times is the same as not reflecting at all. Therefore, effectively, we only rotated by 180° which is the same as what a C21 operation does. Because an S42 can be expressed by a C21, and an S44 is the same as the identity, only the S41 and the S43 are unique symmetry operations.

## The Symmetry of a Molecule

We have now discussed all types of symmetry elements and operations that can exist in an object. Next, let us think about how we can define the overall symmetry of an object. The overall symmetry of an object is defined as the sum of all the symmetry operations for this object. If two objects have exactly the same symmetry elements and operations then their symmetry is the same. Using the mathematical language of group theory, the mathematical theory for symmetry, we can say they belong to the same point group. The name point group comes from the fact, that it has at least one invariant point. The number of symmetry operations belonging to a point group is called the order of the point group. Let us see next what different point groups we know and how we can systematically classify them.

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.


## 2.2: Point Groups
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_(Landskron)/02%3A_Symmetry_and_Group_Theory/2.02%3A_Point_Groups

## The Low Symmetry Point Groups

### C1 Point Group

Overall, we divide point groups into three major categories: High symmetry point groups, low symmetry point groups, dihedral point groups, and rotational point groups. Let us begin with the low symmetry point groups. As the name says, these point groups only have few symmetry elements and operations. The point group C1 is the point group with the lowest symmetry. Molecules that belong to this point group only have the identity as symmetry element.

Figure 2.2.1 C1 point group of bromochlorofluromethane (Attribution: symotter.org/gallery)

An example is the bromochlorofluromethane molecule (Fig. 2.2.1). It has no symmetry element, but the identity. The name C1 comes from the symmetry element C1. A C1 operation is the same as the identity.

### Cs Point Group

The point group Cs has a mirror plane in a addition to the identity. An example is the 1,2-bromochloroethene molecule (Fig. 2.2.2).

 Figure 2.2.2 Cs point group of 1,2-bromochloroethene (Attribution: symotter.org/gallery)

This is a planar molecule and the mirror plane is within the plane of the molecule. This mirror plane does not move any atoms when the reflection operation is carried out, nonetheless it exists because any point of the molecule above the mirror plane will be found below the mirror plane after the execution of the operation. Vice versa, any point below the mirror plane will be above the mirror plane. This mirror plane does not have a vertical or horizontal mirror plane designation because no proper rotational axes exist.

### Ci Point Group

The point group Ci has the inversion as the only symmetry element besides the identity. The point group Ci is sometimes also called S2 because an S2 improper rotation-reflection is the same as an inversion. An example is the 1,2-dibromo 1,2-dichloro ethane (Fig. 2.2.3).

Figure 2.2.3 The Ci point group: 1,2-dibromo 1,2-dichloro ethane (Attribution: symotter.org/gallery)

This molecule looks quite symmetric, but it has inversion center in the middle of the carbon-carbon bond as the only symmetry element. Upon execution of the inversion operation, the two carbons swap up their positions, and so do the two bromine, the two chorine, and the two hydrogen atoms.

## The High Symmetry Point Groups

The symmetry elements of the high symmetry point groups can be more easily understood when the properties of platonic solids are understood first. Platonic solids are polyhedra made of regular polygons. In a platonic solid all faces, edges, and vertices (corners) are symmetry-equivalent. We will see that this is a property that can be used to understand the symmetry elements in high symmetry point groups. There are only five possibilities to make platonic solids from regular polygons (Fig. 2.2.4).

Figure 2.2.4 The platonic solids (Attribution: Drummyfish [CC0] https://commons.wikimedia.org/wiki/F...ransparent.svg)

The first possibility is to construct a tetrahedron from four regular triangles. The second platonic solid is the octahedron made of eight regular triangles. The third possibility is the icosahedron made of twenty triangles. In addition, six squares can be connected to form a cube, and twelve pentagons can be connected to form a dodecahedron. There are no possibilities to connect other regular polygons like hexagons to make a platonic solid.

The icosahedron is the most complex of all platonic solids. If you would like to see and study an icosahedron from the outside and inside, there is one for study on the playground of the Allentown Cedar Beach Park, in Allentown, Pennsylvania.

Figure 2.2.5 Icosahedron at Allentown Cedar Beach Park

### The Td Point Group

The tetrahedron, as well as tetrahedral molecules and anions such as CH4 and BF4- belong to the high symmetry point group Td. Let us find the symmetry elements and symmetry operations that belong to the point group Td. First, we should not forget the identity operation, E. Next, it is useful to look for the principal axes.

Figure 2.2.6 The C3 axes in a tetrahedron (Attribution: symotter.org/gallery)

The tetrahedron has four principal C3 axes (Fig. 2.2.6). It is a property of the high-symmetry point groups that they have more than one principal axis. The C3 axes go through the vertices of the tetrahedron. Because each C3 axis goes through one vertex, there are four vertices, and we know that in a platonic solid all vertices are symmetry-equivalent, we can understand that there are four C3 axes. How many unique C3 operations are associated with these axes? After three rotations around 120° we reach the identity. Therefore C33=E, and we only need to consider the C31 and the C32 rotation about 120 and 240° respectively. Because there are four C3 axes, there are four C31 and four C32 operations and eight C3 operations overall. We can express this by writing the respective numbers as coefficients in front of the Schoenflies symbol for the operations (Fig. 2.2.7).

Figure 2.2.7 Symmetry operations associated with the C3 axes in the point group Td

In addition to the C3 axes there are C2 axes (Fig. 2.2.8).

Figure 2.2.8 The C2 axes in a tetrahedron belonging to the point group Td (Attribution: symotter.org/gallery)

You can see that a C2 axis goes through two opposite edges in the tetrahedron. Because a tetrahedron has six edges, and each C2 axis go through two edges there are 6/2=3 C2 axes. There is only one C2 symmetry operation per C2 axis because we produce the identity already after two rotations. Therefore there are three C21 operations overall (Fig. 2.2.9).

Figure 2.2.9 Symmetry operations associated with the C2 axes in the point group Td

In addition, the Td point group has S4 improper rotation reflections. Like the C2 axes, they pass through the middle of two opposite edges. This also means that they are superimposing the C2 axes. Because there are six edges, and two S4 axes per edge there are 6/2=3 S4 axes (Fig. 2.2.10).

Figure 2.2.10 The S4 axes in a tetrahedron (Attribution: symotter.org/gallery)

How many operations are associated with these S4 axes? The order of the axes are even, and therefore we need four S4 operations to produce the identity. The S42 operation is the same as a C21 operation because reflecting two times is equivalent to not reflecting at all, and rotating two times by 90° is the same as rotating about 180°. Therefore overall, only S41 and S43 operations are unique operations. S42 and S44 can be expressed by the simpler operations C21 and E respectively. Because there are 3 S4 axes, there are three S41 and three S43 operations. Overall there are six S4 operations (Fig. 2.2.11).

Figure 2.2.11 Symmetry operations associated with the S4 axes in the point group Td

There are also mirror planes (Fig. 2.2.11). The planes contain a single edge of the tetrahedron, thereby bisecting the tetrahedron. There a six edges in a tetrahedron, and therefore there are 6/1=6 mirror planes.

Figure 2.2.12 The mirror planes and C2 axes in a tetrahedron belonging to the point group Td (Attribution: symotter.org/gallery)

These planes are dihedral planes because each plane contains a C3 principal axis and is bisects the angle between two C2 axes. Overall, there are three C2 axes and three C2 operations. There is one reflection operation per mirror plane because reflecting two times produces the identity. Therefore, there are six σd reflection operations (Fig. 2.2.12, right and Fig. 2.2.13).

Figure 2.2.13 Reflection operations associated with the σd mirror planes in Td

Figure 2.2.14 Summary of symmetry axes and planes in a tetrahedron with the point group Td (Attribution: symotter.org/gallery)

In sum (Fig.2.2.14 and 2.2.15) we can denote the overall symmetry of the Td point group the following way: E, 8C3, 3C2, 6S4, 6σd. In detail the unique symmetry operations are E, 4C31, 4C32, 3C21, 3S41, 3S43, 6σd.

Figure 2.2.15 Summary of the symmetry operations for the point group Td

### The Rotational Subgroup T

The high symmetry point group T is the so-called rotational subgroup of the point group Td. A rotational subgroup is a point group in which all symmetry operations but the identity and the proper rotations have been removed from a high-symmetry point group. For the point group T this leaves the 4C3, the four C32 and the three C2 operations (Fig. 2.2.17). The S4 rotation-reflections and the mirror planes have been removed. The point group T is rare.

Figure 2.2.16 Symmetry elements in the Ga4L6 cage belonging to the point group T (Attribution: symotter.org/gallery)

An example is the depicted Ga4L6 cage (Fig. 2.2.16). The Ga atoms occupy the vertices of a tetrahedron, but the point group is not Td but T because of the shape of the ligands that connect the four Ga atoms.

Figure 2.2.17 Symmetry operations for the Ga4L6 cage

### The Octahedral Point Group Oh

Another high symmetry point group is the point group Oh. Both the octahedron as well as the cube belong to this point group despite their very different shape (Fig. 2.2.18). Because they belong to the same point group they must have the same symmetry elements and operations. There are many octahedrally shaped molecules, such as the SF6.

Figure 2.2.18 SF6 and cubane with cubic and octahedral shape, respectively, belong to the point group Oh (Attribution: symotter.org/gallery)

Molecules with cubic shapes are far less common, because a cubic shape often leads to significant strain in the molecule. An example is cubane C8H8. Let us determine the symmetry elements and operations for the point group Oh using the example of the octahedron. If we used the cube, we would get exactly the same results.

There are three C4 principal axes in the octahedron. They go through two opposite vertices of the octahedron (Fig. 2.2.19). There are three C4 axes because an octahedron has six vertices which are all symmetry-equivalent because the octahedron is a platonic solid.

Figure 2.2.19 The C4 and C2 axes in the octahedral point group Oh (Attribution: symotter.org/gallery)

We can see that there are also C2 axes where the C4 axes run. This is because rotating two times around 90° is the same as rotating around 180°. What are the symmetry operations associated with these symmetry elements? Rotating four times around 90° using the C4 axes produces the identity. So we have to consider the operations C41, C42, C43 and C44. How many of these are unique? C44 is the same as the identity, so it is not unique, In addition a C42 is identical to a C21, and thus C42 is also not unique, and can be expressed by the simpler operation C21. That leaves the C41 and the C43 as the only unique symmetry operations. Because we have three C4 axes, there are 2x3=6 C4 operations, in detail there are 3C41 and three C43 operations. In addition, there are the three C21 operations belonging the the three C2 axes (Fig. 2.2.20).

Figure 2.2.20 C4 and C2 symmetry operations in the octahedral point group Oh

In addition, there are four C3 axes (Fig. 2.2.21). They are going through the center of two opposite triangular faces of the octahedron.

Figure 2.2.21 The C3 axes in the octahedral point group Oh (Attribution: symotter.org/gallery)

You see above a single C3 axis, and on the right hand side all four of these axes. How can we understand that there are four axes? An octahedron has overall eight triangular faces, and each C3 axis goes through two opposite faces, so there are 8/2=4 C3 axes. Each C3 axis has the C31 and the C32 as unique symmetry operations. The C33 is the same as the identity. So overall we have 4x2=8 operations, four of them are C31, and four of them are C32 (Fig. 2.2.22).

Figure 2.2.22 Symmetry operations of C3 in the octahedral point group Oh

Figure 2.2.23 The C2' axes in the octahedral point group Oh (Attribution: symotter.org/gallery)

In addition to the C2 axes that superimpose the C4 axes, there are C2’ axes which go though two opposite edges of the octahedron (Fig. 2.2.23). How many of them are there? An octahedron has twelve edges, and because each C2’ passes through two edges, there must be 12/2=6 C2’ axes. These axes have primes because they are not conjugate to the C2 axes that superimpose the C4 axes. For each C2’ axis there is only the C2’ 1 as the unique symmetry operation, and therefore there are overall 6 C2’1 symmetry operations (Fig. 2.2.24).

Figure 2.2.24 Symmetry operations of C2' in the octahedral point group Oh

Let us look at the mirror planes next (Fig. 2.2.25). There are horizontal mirror planes that stand perpendicular to the C4 principle axes. You can see a single one of them below on the left.

Figure 2.2.25 The horizontal mirror planes in the octahedral point group Oh (Attribution: symotter.org/gallery)

Note that this mirror plane also contains two axes, in addition to the one to which it stands perpendicular. Because it contains two principal C4 axes, it has also properties of a vertical mirror plane. Nonetheless, we call it a horizontal mirror plane because it stands perpendicular to the third C4. The horizontal properties trump the vertical ones, so to say. You can see that a single mirror plane contains four edges of the octahedron. Because there are twelve edges, there are 12/4=3 horizontal mirror planes. There is one mirror plane per principal C4 axis. There are three horizontal reflection operations because there is always only one reflection operation per mirror plane (Fig. 2.2.26).

Figure 2.2.26 Symmetry operations associated with horizontal mirror planes in the octahedral point group Oh

Next let us look for vertical mirror planes (Fig. 2.2.27). A vertical mirror plane is depicted below on the left.

Figure 2.2.27 The vertical mirror planes in the octahedral point group Oh (Attribution: symotter.org/gallery)

You can see that - contrast to the horizontal mirror planes - it does not contain any edges. Rather, it cuts through two opposite edges. You can see that this plane contains a C4 axis, but it does not stand perpendicular to the other two C4 axes. Therefore it has only the properties of a vertical mirror plane. You can see however, that the mirror plane bisects the angle between two C2’ axes which also depicted. This makes the vertical mirror planes dihedral mirror planes, σd. How may of them do we have? As previously mentioned, each mirror plane cuts through two opposite edges. There are twelve edges in an octahedron, and thus there are 12/2=6 dihedral mirror planes. You can see all of them on the right side of Fig. 2.2.27. Each mirror plane is associated with one reflection operation, therefore there are six dihedral reflection operations (Fig. 2.2.28).

Figure 2.2.28 Symmetry operations associated with vertical mirror planes in the octahedral point group Oh

Next we can ask if the point group Oh has an inversion center? Yes, there is one in the center of the octahedron (Fig. 2.2.29)!

Figure 2.2.29 The inversion center of the octahedral point group Oh (Attribution: symotter.org/gallery)

Each point in the octahedreon can be moved through the inversion center to the other side, and the produced octahedron will superimpose the original one. There is always one inversion operation associated with an inversion center (Fig. 2.2.30).

Figure 2.2.30 Symmetry operations associated with the inversion center in the octahedral point group

Next, let us look for rotation-reflections. You can see an S6 rotation-reflection operation below (Fig. 2.2.31, left).

Figure 2.2.31 The S6 rotation-reflection element of the octahedral point group Oh (Attribution: symotter.org/gallery)

The improper S6 axis passes though the centers of two opposite triangular faces. One can see that rotation about 60° alone does not make the octahedron superimpose. The reflection at a plane perpendicular to the improper axis is required to achieve superposition. Overall, the rotation-reflection swaps up the position of the two opposite triangular faces. How many S6 improper axes are there? Since each S6 passes through two faces, and an octahedron has 8 faces there must be 8/2=4 S4 axes. You can see all of them above (Fig. 2.2.31, right). Note that they are in the same position as the 4C3 axes we previously discussed. How many unique operations are associated with them? For an S6 axis we need to consider operations from S61 to S66. S66 is the same as the identity so it is not unique. The S62 is the same as a C31 because rotating two times round 60° is the same as rotating around 120°, and reflecting twice is the same as not reflecting at all. Similarly, an S64 is the same as an C32. Rotating four time by 60° is the same as rotating two times by 120° and reflecting four times is the same as not reflecting at all. Further, an S63 is the same as an inversion. After three 60° rotations we have rotated by 180°. If we reflect after that, then this is the same as an S21 operation which is the same as an inversion. Therefore, only the S61 and the S65 operations are unique, all other operations can be expressed by simpler operations (Fig. 2.2.32).

Figure 2.2.32 Symmetry operations of the rotation-reflection S6 of the octahedral point group Oh

The octahedron also has S4 improper axes, and you can see one of them below (Fig. 2.2.33, right).

Figure 2.2.33 The S4 improper axis of the octahedral point group Oh (Attribution: symotter.org/gallery)

It goes through two opposite corners of the octahedron. The S4 improper axis seemingly does the same as the C4 axis that goes through the same two opposite vertices, but actually does not. While rotating around 90° already makes the octahedron superimpose with its original form, executing the reflection operation after the rotation swaps up the position of the two vertices, and generally all points of the octahedron above and below the plane, respectively. Overall the S4 moves the points within the object differently compared to the C4 which makes it an additional, unique symmetry element. There are overall three S4 improper axes because the octahedron has six vertices and one S4 passes through two vertices (Fig. 2.2.34).

Figure 2.2.34 Symmetry operations associated with the S4 improper axis of the octahedral point group Oh

Figure 2.2.35 An overview over all symmetry elements in the octahedral point group Oh (Attribution: symotter.org/gallery)

Here is an overview over all the symmetry elements and operations (Fig. 2.2.35 and 2.2.36). Overall, there are 48 different unique operations that one can perform!

Figure 2.2.36 Summary over all symmetry operations and elements of the octahedral point group Oh

Like the point group Td , also the point group Oh has a rotational subgroup, named O. It has the identity and the same proper rotations as the point group Oh, but no other symmetry operations (Fig. 2.2.38). An example is the polyoxometalate cluster core shown below (Fig. 2.2.37). Polyoxometalates are cluster anions of the group 5 and 6 elements.

Figure 2.2.37 Proper rotations in a V6P8O24 polyoxometalate cluster core. The C3 rotation is animated. (Attribution: symotter.org/gallery)

The point group O is generally rare.

Figure 2.2.38 Symmetry elements and operations in the point group O (relative to Oh)

Another high symmetry point group is the point group Th. It can also be derived from the point group Oh. In this case the S4, the C4, the C2’, and the σd operations are removed from the octahedral symmetry. An example is the hexapyridyl iron (2+) cation (Fig. 2.2.39).

Figure 2.2.39 The hexapyridyl iron (2+) cation and its S6 and C2 symmetry elements. An S6 operation is animated.

You can see that the N-atoms of the pyridyl-ligands surround the Fe atoms octahedrally, but the symmetry is reduced from Oh to Th because of the planar shape of the pyridyl-ligands. In particular the C4 symmetry is reduced to C2. This reduction in symmetry leads to elimination of the S4, the C2’, and the σd symmetry elements (Fig. 2.2.40).

Figure 2.2.40 Symmetry operations in Fe(py)62+ in the point group Th

### The Ih Point Group

The two remaining platonic solids, the icosahedron and the dodecahedron, belong both to the icosahedral point group Ih. This is despite they are made of different polygons (Fig. 2.2.41).

Figure 2.2.41 The icosahedron and dodecahedron of the Ih point group (Attribution: symotter.org/gallery)

Because they belong to the same point group, they have exactly the same symmetry operations. An example for a molecule with icosahedral shape is the molecular anion B12H122-. An example for a molecule with dodecahedral shape is the dodecahedrane C20H20.

Figure 2.2.42 B12H122- and the dodecahedrane (Attribution: wikiwand.com https://upload.wikimedia.org/Wikipedia/commons/thumb/9/97/Dodecaborane-3D-balls.png/640px-Dodecaborane-3D-balls.png)

Let us determine the symmetry elements and symmetry operations for the example of the icosahedron. We could also use the dodecahedron, and the results would be the same. The principal axes of the icosahedron are the C5 axes. You can see one of them, going through the center of the pnetagon comprised of five triangular faces below (Fig. 2.2.43).

 

Figure 2.2.43 One of the C5 axes of the icosahedron stands perpendicular to the paper plane going through the center of a pentagon of the icosahedron (Attribution: symotter.org/gallery)

You can understand that there is a C5 when considering that there are five triangular faces making a pentagon. The C5 axis sits in the center of the pentagon. We can see that when we rotate around this C5 axis, then the produced icosahedron superimposes the original one. The C5 axis goes through two opposite vertices of the icosahedron. Because an isosahedron has 12 vertices, there must be six C5 axes overall. You can see all of them below (Fig. 2.2.44).

Figure 2.2.44 The C5 axes of the icosahedron (Attribution: symotter.org/gallery)

There are four unique symmetry operations associated with a single C5 axis, namely the C51, the C52, the C53, and the C54. The C55 is the same as the identity. Because there are six C5 axes, there are overall 6x4=24 C5 symmetry operations (Fig. 2.2.45).

Figure 2.2.45 Symmetry operations associated with the C5 axis of icosahedral point group

In addition, there are C3 axes. One of them is shown below, and you can see that it passes through the centers of two opposite triangular faces (Fig. 2.2.46).

Figure 2.2.46 One of the C3 axes of the icosahedral point group (Attribution: symotter.org/gallery)

As one rotates by 120° the atoms on the triangular faces change their position, and the resulting icosahedron superimposes the original one. As the name icosahedron says, there are twenty faces overall.

Figure 2.2.47 The C3 axes of the icosahedral point group (Attribution: symotter.org/gallery)

Because one C3 passes through two opposite axes, there are 20/2=10 C3 axes overall (Fig. 2.2.47). Each C3 axis is associated with two symmetry operations, namely C31, and C32. Thus, there are overall 10x2=20 C3 symmetry operations.

Figure 2.2.48 Symmetry operations of the C3 axes of the icosahedral point group

There are also C2 axes (Fig. 2.2.49). They pass through the centers of two opposite edges of the icosahedron. Rotating around the C2 axis shown makes the icosahedron superimpose.

Figure 2.2.49 The C2 axes of the icosahedral point group (Attribution: symotter.org/gallery)

An isosahedron has overall 30 edges. Because one C2 axis passes through the centers of two opposite edges, we can understand that there are 30/2=15 C2 axes. There is one unique C2 operation per axis, and therefore there are 15 C2 operations (Fig. 2.2.50).

Figure 2.2.50 Symmetry operations associated with the C2 axes of the icosahedral point group

We have now found all proper rotations. Let us look for mirror planes, next. You can see a mirror plane below (Fig. 2.2.51).

 

Figure 2.2.51 A mirror plane in the icosahedral point group (Attribution: symotter.org/gallery)

It contains two opposite edges. It also bisects two other edges. An icosahedron has overall 30 edges, therefore there are 30/2=15 mirror planes. You can see all of them below (Fig. 2.2.52 and Fig. 2.2.53)).

Figure 2.2.52 All the mirror planes in the icosahedral point group (Attribution: symotter.org/gallery)

Figure 2.2.53 Symmetry operations of the mirror planes in the icosahedral point group

The icosahedron also has an inversion center in the center of the icosahedron (Fig. 2.2.54 and Fig. 2.2.55)).

 

Figure 2.2.54 The inversion center in the icosahedron (Attribution: symotter.org/gallery)

As we carry out the associated, one symmetry operation, all points in the isosahedron move through the inversion center to the other side.

Figure 2.2.55 Symmetry operations of the inversion planes in the icosahedral point group

Let us now look for improper rotations. The improper rotational axes with the highest order are S10 axes. They are located in the same position as the C5 axes, and go through two opposite corners (Fig. 2.2.56).

Figure 2.2.56 The S10 improper rotational axes in the icosahedral point group (Attribution: symotter.org/gallery)

The S10 exists because in an icosahedron there are pairs of co-planar pentagons that are oriented staggered relative to each other. The rotation around 36° brings one pentagon in eclipsed position relative to the other, but superposition is only achieved after the reflection at the mirror plane perpendicular to the rotational axis. Because one S10 passes through two opposite vertices, and there are 12 vertices there are 6 S10 improper axes. For each axis there are four unique symmetry operations, the S101, the S103, the S107, and the S109. Therefore, there are overall 4x6=24 operations possible (Fig. 2.2.57).

Figure 2.2.57 Symmetry operations associated with the S10 improper rotational axes of the icosahedral point group

Are the lower order improper rotational axes? Yes, there are S6 axes that pass through the centers of two opposite triangular faces (Fig. 2.2.58). This symmetry element exists because the two triangular faces are in staggered orientation to each other. Rotation alone brings one face in eclipsed orientation relative to the other, but reflection at a mirror plane perpendicular to the axis is required to achieve superposition. The S6 axes are in the same location as the C3 axes.

Figure 2.2.58 The S6 rotation-reflections in the icosahedral point group (Attribution: symotter.org/gallery)

There are 10 S6 axes because there are twenty faces and one axis passes through two opposite faces. Only the S61 and the S65 operations are unique S6 operations, all others can be expressed by simpler operations. Therefore there are overall 10 S61+10 S65 = 20 S6 operations (Fig. 2.2.59).

Figure 2.2.59 Symmetry operations associated with the S6 rotation-reflections in the icosahedral point group

Figure 2.2.60 The symmetry elements of the icosahedral point group (Attribution: symotter.org/gallery)

We have now found all symmetry operations for the Ih symmetry. There are overall 120 operations making the point group Ih the point group with the highest symmetry (Fig. 2.2.60 and Fig. 2.2.61).

Figure 2.2.61 Summary of the symmetry operations of the icosahedral point group

Also the point group Ih has a rotational subgroup.

Figure 2.2.62 The snub-dodecahedron belonging to the point group I (Attribution: symotter.org/gallery)

It is called I. An example of an object with this symmetry is the snub-dodecahedron (Fig. 2.2.62). It has the identity, and all the proper rotation operations of the point group Oh, but the inversion, the rotation-reflections, and the mirror planes are eliminated (Fig. 2.2.63).

Figure 2.2.63 Symmetry operations of the icosahedral rotational sub group I (relative to Ih)

### Cyclic Point Groups

After having discussed high and low symmetry point groups, let us next look at cyclic point groups. They have the property that they have only a single proper n-fold rotational axis, but no other proper axes. In the most simple case they do not have any additional symmetry element such as mirror planes or rotation-reflections. These point groups are denoted Cn whereby n is the order of the proper axis. An example is the hydrogen peroxide molecule H2O2 (Fig. 2.2.64).

Figure 2.2.64 The C2 rotational axis of hydrogen peroxide

It has a so-called roof-structure due to its non-planarity. One hydrogen atom points toward us, and the other points away from us. This structure is due to the two electron-lone pairs at each sp3-hybridized oxygen atom. These electron-lone pairs consume somewhat more space than the H atoms, and there is electrostatic repulsion between the electron lone pairs. Therefore, the electron lone pairs at the different oxygen atoms try to achieve the greatest distance from each other. This forces the H-atoms out of the plane, leading to the roof-structure of the hydrogen peroxide. Because the H2O2 molecule is not planar, it only has a single C2 axis, but no other symmetry element besides the identity. The C2 axis passes through the center of the O-O bond. Execution of the C2 operation swaps up both the O and the H atoms.

Figure 2.2.65 Symmetry elements in the hydrogen peroxide molecule

Definition: Cyclic Groups Cn

Cyclic groups have one rotational axiPyramidal Groups

Another class of groups are the pyramidal groups, denoted Cnv. They have n vertical mirror planes containing the principal axis Cn in addition to the principal axis Cn. Generally molecules belonging to pyramidal groups are derived from an n-gonal pyramid. An n-gonal pyramid has an n-gonal polygon as the basis which is capped (Fig. 2.2.66).

Figure 2.2.66 n-gonal pyramids (n=3,4)

For example a trigonal pyramid has a triangular basis which is capped, a tetragonal pyramid has a square which is capped, and so on. The proper axis associated with a specific pyramid has the order n and goes through the tip of the pyramid and the center of the polygon. An example of a molecule with a trigonal pyramidal shape is the NH3 (Fig. 2.2.67).

Figure 2.2.67 C3 axis and vertical mirror planes in NH3 

The three H atoms form the triangular basis of the pyramid, which is capped by the N atom. The NH3 molecule belongs to the point group C3v. The C3 axis goes though the N atom which is the tip of the pyramid, and the center of the triangle defined by the H atoms. There are three vertical mirror planes that contain the C3 axis. Each of them goes through an N-H bond (Fig. 2.2.68).

Figure 2.2.68 Symmetry elements in NH3 

Definition: Pyramidal Groups Cnv

Pyramidal groups have n vertical plane(s) in addition to the principal axis Cn.

### The Linear Group C∞v

A special n-gonal polygon is the cone. A cone can be conceived as an n-gonal pyramid with an infinite number n of corners at the base (Fig. 2.2.69).

Figure 2.2.69 Cone having a proper rotational axis with infinite order.

In this case the order of the rotational axis that passes through the tip of the cone and the center of the circular basis is infinite. This also means that there is an infinite number of vertical mirror planes that contain the C∞ axis (Fig. 2.2.71). The point group describing the symmetry of a cone is called the linear point group C∞v. Polar, linear molecules such as CO, HF, N2O, and HCN belong to this point group. You can see the HCN molecule with its C∞ axis and its infinite number of vertical mirror planes below (Fig. 2.2.70).

Figure 2.2.70 C∞ axis of the HCN molecule

The infinite number of mirror planes, shown in blue are forming a cylinder that surround the molecule.

Figure 2.2.71 Symmetry elements of polar linear molecules

Definition: Linear group Coov 

The linear group C∞v has an infinite number of vertical mirror planes containing a C∞ axis

### Reflection Groups

If we add a horizontal mirror plane instead of n vertical mirror planes to a proper rotational axis Cn we arrive at a the reflection point group type Cnh. The presence of the horizontal mirror planes also generates an improper axis of the order n. This is because when one can rotate and reflect perpendicular to the rotational axes independently, then it must also be possible to do it in combination. An example of a molecule belong to a reflection group is the trans-difluorodiazene N2F2 (Fig. 2.2.72).

Figure 2.2.72 C2 axis and horizontal mirror plane in trans-N2F2 

It is a planar molecule with a C2 axis going through the middle of the N-N double bond, and standing perpendicular to the plane of the molecule. The horizontal mirror plane stands perpendicular to the C2 axis, and is within the plane of the molecule. There is an additional inversion center because an S2 must exist which is the same as an inversion center. The inversion center is in the middle of the N-N bonds. Overall, the molecule has the symmetry C2h.

Figure 2.2.73 Symmetry elements in N2F2 

Definition: Reflection Group Cnh

A reflection group has a horizontal plane perpendicular to the principal axis Cn

### Dihedral Groups

Dihedral groups are point groups that have n additional C2 axes that stand perpendicular to the principal axis of the order n. If there are no other symmetry elements, then the point group is of the type Dn.

Figure 2.2.74 The tris-oxolato ferrate (3-) ion and its symmetry elements

For example in the point group D3 there is a C3 principal axis, and three additional C2 axes, but no other symmetry element (Fig. 2.2.75). The tris-oxolato ferrate (3-) ion belongs to this point group (Fig. 2.2.75). You can see that the C3 axis stands perpendicular to the paper plane, and there are three C2 axes in the paper plane.

Figure 2.2.75 Symmetry elements in the dihedral group D3

Definition: Dihedral Groups Dn

In a point group of the type Dn there is a principal axis of order n, n C2 axes, but no other symmetry elements.

If a horizontal mirror plane is added to the Cn axis and the n C2 axes we arrive at the prismatic point groups Dnh (Fig. 2.2.76). The addition of the horizontal mirror plane generates further symmetry elements namely an Sn and n vertical mirror planes.

Figure 2.2.76 N-gonal prisms belong to the point group type Dnh

Generally, molecules belonging to this point group derive from n-gonal prisms. The order of the principal axis is the same as the number of corners of the polygons the prism are made of.

Definition: Prismatic Groups Dnh

In prismatic point groups there is a horizontal mirror plane perpendicular to the principal axis Cn. There are also n C2 axes.

An example for a molecule belonging to a prismatic point group is PF5 (Fig. 2.2.77).

Figure 2.2.77 The PF5 molecule belonging to the point group D3h and its symmetry elements.

It has a trigonal bipyramidal shape. The C3 axis goes through the axial F atoms of the molecule, and the three C2 axes go through the three equatorial F atom. The horizontal mirror plane stands perpendicular to the principal C3 axis and is located within the equatorial plane of the molecule. In addition, there are the vertical mirror planes that contain the C3 axis, and go through the three equatorial P-F bonds. There is also an S3 axis which superimposes the C3 axis. In sum:

Figure 2.2.78 Symmetry elements of PF5

A special case of a Dnh group is the linear group D∞h. An object that has this symmetry is a cylinder. A cylinder can be conceived as a prism with an infinite number of vertices. Thus, the principal axis that passes through a cylinder has infinite order. Because of the infinite order of the principal axis, there is an infinite number of C2 axes that stand perpendicular to the principal axis. You can see one such C2 going though the cylinder (Fig. 2.2.79).

Figure 2.2.79 Cylinder as an example of linear group D∞h

There is now also an improper axis of infinite order, as well as an infinite number of vertical mirror planes. Non-polar linear molecules like H2, CO2, and acetylene C2H2 belong to the point group D∞h. You can see the C∞ axis passing through a CO2 molecule below (Fig. 2.2.80).

Figure 2.2.80 C∞ in a CO2 molecule

You can see the infinite number of vertical mirror planes as a blue cylinder. The infinite number of C2 axes is shown a yellow lines going around the molecule. In sum:

Figure 2.2.81 Symmetry elements of linear group D∞h

Definition: Linear Group Dooh

In the point group D∞h  there is an infinite number of n C2 axes in addition to the principal axis of infinite order, an infinite number of vertical mirror planes, and one horizontal mirror plane.

If we add n vertical mirror planes to the principal axis and the n C2 axes, we arrive at the point group Dnd. The vertical mirror planes are dihedral mirror planes because they bisect the angle between the C2 axes. An example is the ethane molecule in staggered conformation which has the symmetry D3d (Fig. 2.2.82).

 

 

Figure \(\PageIndex{1}\): Paste Caption Here

Figure 2.2.82 The ethane molecule in the staggered conformation belongs to the point group type Dnd

The C3 axis goes along the C-C bond, and the 3C2 axes pass through the middle of the carbon-carbon bond, and bisect the angle between two hydrogens and one carbon atom. The three dihedral mirror planes pass through the C-H bonds. In addition, the ethane molecule has an S6 axis, and an inversion center. In sum:

Figure 2.2.83 Symmetry elements in ethane

Definition: Dnd

In this point group type there are n dihedral mirror planes that contain the Cn and bisect the angle between adjacent C2 axes

### Improper Rotational Point Groups

The last class of point groups to be discussed are the improper rotation point groups. The only have one proper rotational axis, and an improper rotational axis that has twice the order of the proper rotational axis (Fig. 2.2.85). There may be an inversion center present depending on the order of the proper and improper axes. An example the tetramethylcycloocta-tetraene molecule (Fig. 2.2.84).

Figure 2.2.84 The S4 and an C2 axes of tetramethyl cycloocta-tetraene

It has an S4 and an C2 axis as the only symmetry elements besides the identity. Rotating by 90° alone does not superimpose the molecule because two C-C double bonds lie above the plane and two below the plane. In addition, two opposite methyl groups lie above and below the plane respectively. Therefore it needs the additional reflection to achieve superposition. There is also a C2 axis which is in the same locations as the S4 axis.

Figure 2.2.85 Symmetry elements of improper rotational point groups

## Guide for the Determination of Point Groups

With the knowledge you have, you can unambiguously identify the point group of a molecule. The key to success is that you are able to see the symmetry elements in the molecule. This takes practice. With enough practice you can identify the point group of a molecule immediately. Until, you can use guides, that you can follow to identify a point group. Such a guide asks systematic questions about the presence or absence of a symmetry element. Depending on whether you answer the question with yes or no you can follow the guide in a particular direction. Eventually, after having answered enough questions the guide will lead you to the respective point group. You can see such a chart below (Fig. 2.2.86).

Figure 2.2.86 Guide for determination of point groups

You can first ask if there is at least one Cn present. If not, then the molecule must be in a low symmetry point group. If there is an inversion center, the point group is Ci. If not we can next ask, if there is a mirror plane. If yes it is Cs, and if not the point group is C1. If a low symmetry point group can be ruled out, then we can ask next, if there is a high symmetry point group. This is the case when there are either 4C3, 3C4, or 6C5 rotational axes present, standing for tetrahedral, octahedral, and icosahedral symmetry, respectively. If there is an inversion center in case a C5 is present, the point group is Ih. If not, it is I. Similarly, if there are 3C4 axes, and an inversion center, the point group must be Oh. If there is no inversion center the point group is O. If there are 4C3 axes, the point group must be T type. If there is a horizontal mirror plane in addition, then the point group must be Th. If not, we can ask next is there are dihedral mirror planes. If yes, the point group is Td, otherwise it is T. Now we have checked for all high symmetry point groups.

If a high-symmetry point groups can be ruled out, we ask if there are n C2 axes in addition to the Cn principal axis. If this is so, then we must have a dihedral group of the D type. Next we ask, if there is a horizontal mirror plane. If yes, the point group must be Dnh. If not, we ask if there are dihedral mirror planes. If yes, the point group is Dnd. If there are no mirror planes at all, then the point group is Dn. If there are no n C2 axes in addition to the Cn, the the group must be either a rotational group or an improper rotation group. We next ask, if there is a horizontal mirror plane. If yes, then the point group is of the type Cnh. If not, we ask if there are vertical mirror planes. If yes, then the point group is Cnv. If that is not the case, we ask if there is an S2n in addition to the Cn. If yes, the point group is S2n. If not, it is Cn.

### Example: Dibromonaphtalene

Let us practice the point group guide by one example. Let us look at the dibromonaphtalene molecule (Fig. 2.2.87).

Figure 2.2.87 Guide for determining the point group of dibromonaphtalene

The first question we would ask is: Can you see at least one proper rotational axis? The answer is yes. There is a C2 proper rotational axis that stands perpendicular to the plane of the molecule and goes through the center of the C-C bond that is shared by the two aromatic rings. Next we ask: Are the 6C5, 3C4 or 4C3 axes? That is clearly not the case, and thus we do not have a high symmetry point group. Next we can think about if the there are 2C2 axes in addition to the C2 axes we already found. The answer is no, so the point group cannot be a dihedral group. Next, we would ask: Is there a horizontal mirror plane. This is indeed the case. There is a horizontal mirror plane in the plane of the molecule. It does not move any atoms around, but as we discussed before, a mirror does not need to do this to exist. This identifies the point group as C2h.

## Chiral Point Groups

A chiral point group is a point group that only has proper rotation operations in addition to the identity. This is equivalent to the statement that no improper rotations must exist in a chiral point group. This includes mirror planes and inversion centers because a mirror plane is the same as an S1, and an inversion center is the same as an S2. If a molecule belongs to a chiral point group, then it has a mirror image that cannot be superimposed with the original molecule. The two mirror images are called enantiomers. An example is the bromochlorofluoromethane. You can see two enantiomers separated by a dotted line (Fig. 2.2.88).

Figure 2.2.88 Chirality in bromochlorofluoromethane

The dotted line represents a mirror plane. Note that this mirror plane is not a mirror plane in the meaning of a symmetry element. You can see that the two molecules to the left and the right of the mirror plane are mirror images respective to each other. The molecules cannot be superimposed meaning that they are enantiomers. Note that the bromochlorofluoromethane molecule on the far right is not an enantiomer to the other two. It the same molecule as the enantiomer on the far left. We only need to rotate clockwise around the C-Cl axis to make the two molecules superimpose meaning that they are the same.

Figure 2.2.89 Dibromodichloroethane

It should be pointed out that the fact that a molecule has a carbon with four different substituents is not sufficient to make it a chiral molecule. The dibromodichloroethane molecule shown above (Fig. 2.2.89) has four different substituents around the carbon atom, but it is not chiral because there is an inversion center in the middle of the C-C bond.

### Chiral High Symmetry Point Groups

Chiral groups not necessarily need to have low symmetry, in fact, the high symmetry rotational subgroups I, O, and T are chiral groups because they only have proper axes in addition to the identity (Fig. 2.2.90).

Figure 2.2.90 Objects belonging to chiral high symmetry point groups (T, O, and I from left to right).

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.


## 2.3: Matrix Representations of Symmetry Operations and Character Tables
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_(Landskron)/02%3A_Symmetry_and_Group_Theory/2.03%3A_Properties_and_Representations_of_Groups

## Matrix Representations of Symmetry Operations

Thus, far we have looked at symmetry operations qualitatively, and determined their nature by inspection. Now let us have a look how we can describe symmetry operations from a more mathematical point of view. Why do we do this? We do this to be able to understand so-called character tables which we will later need to apply symmetry to molecular orbital theory. Generally, symmetry operations can be described by matrices. When a matrix representing a symmetry operation is multiplied with coordinates of an object, then this gives the new coordinates of the object after the symmetry operation was carried out. Therefore let us briefly review matrices, and matrix multiplications in particular. A matrix is nothing but an array of numbers arranged into rows and columns. When we multiply to matrices, we must multiply each row with each column of the matrix. When the first matrix Aik has i rows and k columns and the second matrix Bkj has k rows and j columns, then the product matrix Cij has i rows and j columns. A requirement for a matrix multiplication is that the number of columns of the first matrix is the same as the number of the rows of the second column. Otherwise, one can just not multiply each row with each column of the two matrices.

Figure 2.3.1 Review on multiplying matrices

Let us do this by a few examples.

### Example 1 of Matrix Multiplication

In the first example we multiply two 2x2 matrices, meaning that they both have two rows and two columns (Fig. 2.3.2). First, we need to check if the two matrices can be multiplied. We can see that the number columns of the first matrix is 2, and the number of rows of the second matrix is also 2. Therefore, we can multiply the two matrices.

Figure 2.3.2 Example 1 of matrix multiplication

The product matrix is expected to be also a 2x2 matrix. Now we need to multiply the first row of the first matrix with the first column of the second matrix, and that means that we to multiply 1x7 and 5x4. The sum of 1x7+5x4=27 gives us the first character of the first row of the product matrix. Next, we multiply the first row of the first matrix with the second column of the second matrix. So we have to multiply 1x3 and 5x8. The sum of the two products gives the second character of the first row of the product matrix. Because the second matrix has no additional column, there is no further column with which the first row of the first matrix could be multiplied. Therefore, we now go to the second row of the first matrix, and multiply it with the first column of the second matrix. This gives the products 2x7 and 6x4. When added together, then this gives 38, and this is now the first character of the second row of the product matrix. Lastly, we multiply the second row of the first matrix with the second row of the second matrix. This gives 2x3 and 6x8 which gives 54 when added together. This is the second character in the second row of the product matrix.

### Example 2 of Matrix Multiplication

In the next example, we multiply a 1x3 matrix with a 3x3 matrix (Fig. 2.3.3). This is possible because the number of the columns of the second matrix is 3, and the number of rows of the second matrix is also 3.

Figure 2.3.3 Example 2 of matrix multiplication

The product matrix would be expected to have one row and three columns. The first matrix has only one row, so we multiply it with the three columns of the second matrix. Multiplying the first row of the first matrix with the first column of the second matrix gives (1)(1) + (2)(0) + (3)(0) = 1. This is the first character in the first, and only row in the product matrix. The multiplication of the first row of the first matrix with the second column of the second matrix is (1)(0) + (2)(-1) + (3)(0) = -2 which is the second character of the first row of the product matrix. The multiplication of the first row of the first matrix with the third column of the second matrix gives (1)(0) + (2)(0) + (3)(1) = 3. This is the third character of the first row of the product matrix. Overall, the product matrix is [1 -2 3].

### Example 3 of Matrix Multiplication

In the last example let us multiply a 3x3 matrix with a 3x1 matrix (Fig. 2.3.4). Again, the number of the columns of the first matrix is the same as the number of the rows of the second matrix, they are both 3. Thus, we can multiply the two matrices.

Figure 2.3.4 Example 3 of matrix multiplication

Multiplying the first row of the first matrix with the first, and in this case only column of the second matrix gives 1x1 + 0x2 + 0x3 = 1. This is the first and only character of the first row of the product matrix. The second matrix has only one column, therefore we multiply the second row of the first matrix with the only column of the second matrix in the next step. This gives 0x1 + (-1)x2 + 0x3 = -2. This the character of the second row of the product matrix. Lastly, we multiply the third row of the first matrix with the column of the second matrix. This gives 0x1 + 0x2 + 1x3 = 3. This is the character of the third row of the product matrix.

## Applying Matrix Multiplications to Symmetry Operations

So what do symmetry operations have to do with the multiplication of matrices? The answer is that a symmetry operation can be described as a matrix, and the multiplication of this matrix with the matrix that represents the coordinates of the position of the points in an object, will give the new coordinates of the object after the symmetry operation has been carried out (Fig. 2.3.5).

Figure 2.3.5 Relationships between symmetry operations and matrices

### Example H2O

A matrix that represents a symmetry operation is a 3x3 matrix and the matrix that describes coordinates is a 3x1 matrix. When two are multiplied then this gives a 3x1 matrix that describes the new coordinates of the object. For example, let us look at the water molecule H2O.

Figure 2.3.6 Transformation of coordinates in H2O upon application of the C2 symmetry operation

We can define a coordinate system in the water molecule so that the molecule is within the xz plane, whereby the z-axis is chosen so that it bisects the H-O-H bond angle. The y-axis would stand perpendicular and point into the board plane (Fig. 2.3.6). Any point within the water molecule, would have coordinates x,y,z that are defined by vectors , ,  that point to these coordinates. For example, the center of a particular hydrogen atoms would have specific coordinates that would be described by three vectors that when added up, would point to the center of the hydrogen atom. Now let us think how the coordinates will change as we carry out a specific symmetry operations. For instance, take the C2 symmetry operation that is carried out around the z-axis. How will the rotation change, the x,y, and z coordinates, respectively?

The x-coordinate is defined by a vector pointing into x-direction. As we rotate this vector 180° around the z-axis, it will retain its length but will point into the opposite direction (Fig. 2.3.6). Hence, we can say that the coordinate x has changed its algebraic sign, and is now –x. Now what about the y-coordinate? A vector pointing into y-direction will also be rotated around 180°, and point into the opposite direction. That means it is –y after the execution of the symmetry operation. Finally, how will the z-coordinate change? Because we rotate around z, there will not be any change to the z-vector, and thus the new coordinate z will be identical to the old coordinate z. If we represent the three vectors of the old coordinates by a 3x1 matrix , ,  , the new coordinates of the matrix ', ', ' are represented by the matrix -,- ,  . The matrix that when multiplied with the matrix for the old coordinates gives the matrix for the new coordinates, would be the matrix that would represent the symmetry operation C2. In the case of the C2 symmetry operation the matrix has the form below (Fig. 2.3.7).

Figure 2.3.7 C2 symmetry operation for H2O in matrix form

We can show that this matrix correctly represents the symmetry operation C2 by applying the multiplication rules for matrices. Multiplying the first row of the matrix for C2 with the only column of the matrix for the old coordinates would give (-1 x ) + (0 x ) + (0 x ) = -  for the first character of the product matrix. Multiplying the second row of the matrix representation of C2 with the only column of the matrix for the old coordinates gives (0 x ) + (-1 x ) + (0 x ) = -  for the second character of the product matrix. Multiplication of the third row of the matrix for C2 with the column of the matrix for the old coordinates gives (0 x ) +(0 x ) + (1 x ) =  This proves that the matrix correctly represents the symmetry operation C2.

Figure 2.3.8 The symmetry operation C2 in matrix form transforming the coordinates in H2O

We can develop the matrix representation for the σ(xz) reflection operation along the same line we did for the C2 operation. Let us first think about how the vectors representing the coordinate changes as the reflection operation is carried out. The vectors  and  do not change because they are within the xz mirror plane. However, the vector changes its direction as it is reflected to the other side of the mirror plane. Thus, the y-coordinate changes its algebraic sign.

Figure 2.3.9 Transformation of coordinates of H2O upon the application of the σxz symmetry operation

The matrix representing the new coordinates therefore has the form , - ,  . The matrix that when multiplied with the matrix of the old coordinates, gives the matrix of the new coordinates must be the matrix representing the symmetry operation σxz. It has the form below (Fig. 2.3.10).

Figure 2.3.10 σxz symmetry operation in H2O in matrix form

We could again show using the multiplication rules for matrices that multiplication of this matrix with the matrix for the old coordinates gives the matrix for the new coordinates (Fig. 2.3.11).

Figure 2.3.11 the symmetry operation for σxz in matrix form transforming the coordinates of H2O.

We can apply the same process for the σ(yz) symmetry operation. The σ(yz) mirror plane contains the coordinates y and z, and thus their vectors do not change upon the application of the symmetry operation. However, the vector  changes its direction upon reflection at the yz plane, and thus the algebraic sign of the x-coordinate changes (Fig. 2.3.12).

Figure 2.3.12 Transformation of the coordinates in H2O upon the application of the σyz symmetry operation

The matrix for the new coordinates is thus -, ,  . In this case the matrix that when multiplied with the matrix of the old coordinates , ,  gives the matrix with the new coordinates -, ,  has the form below (Fig. 2.3.13).

Figure 2.3.13 σyz symmetry operation in H2O in matrix form

We could again use the multiplication rules for matrices to show that the above matrix is the correct matrix representation of the symmetry operation σ(yz), Fig. 2.3.14.

Figure 2.3.14 The multiplication of the σyz operation in matrix form with the coordinates of H2O produces the new coordinates for H2O

Figure 2.3.15 Transformation of the coordinates of H2O by the E symmetry operation

Lastly, we can also determine the matrix representation of the identity operation (Fig. 2.3.15). It has the form below (Fig. 2.3.16).

Figure 2.3.16 E symmetry operation in H2O in matrix form

Like previously, we could use the multiplication rules to show that this matrix produces the correct matrix for the new coordinates. Since the identity does nothing to an object (Fig. 2.3.15), the new coordinates are the same as the old coordinates (Fig. 2.3.17).

Figure 2.3.17 Multiplication of the symmetry operation E for H2O with the coordinates of H2O produces the correct, new coordinates for H2O

## Reducible and Irreducible Representations

Let us look closer at the four matrices that we just derived (Fig. 2.3.18).

Figure 2.3.18 The four matrices for the symmetry operations in the point group C2v

It is noteworthy that all characters are zero, except those on a diagonal that goes from the top left corner in the matrix to the bottom right corner. This diagonal is called the trace of the matrix. With good justification we can say that the characters on the trace of the matrix tell us what the symmetry operation does with a coordinate. If it is a -1 the algebraic sign of the coordinate changes, if it is +1, it does not. If we write the characters of the trace of the matrices that belong to a specific coordinate on a line underneath the symmetry operations, we get what is called an irreducible representation for the specific coordinate (Fig. 2.3.19).

Figure 2.3.19 The irreducible and reducible representations associates with the coordinates in H2O

For example, for the x-coordinate the characters of the traces of the matrices for the symmetry operations E, C2, σyz, σxz, are 1, -1, -1, and 1, respectively. For the y-coordinate the characters would be 1, -1, 1, and -1, and for the z- coordinate they are 1, 1, 1, and 1. The use of an irreducible representation is that it tells us directly in a concise form what the symmetry operations do to a specific coordinate. The sum of two or more irreducible representations is a so-called reducible representation. If we sum up the three irreducible representations of Fig. 2.3.19, then this gives a reducible representation with the characters 1+1+1=3, (-1)+(-1)+1=-1, (-1)+1+1=1, and 1+(-1)+1=1. We will see about the use of reducible representations in a little bit.

### Symmetry Types of Irreducible Representations

The specific characters in an irreducible representation determine the symmetry type of the irreducible representation. It is denoted by a capital letter with subscripts and/or superscripts. For example the irreducible representation for the x-coordinate is of the type B1 (Fig. 2.3.20)

Figure 2.3.20 Symmetry types of of the irreducible representations associated with the coordinates of H2O

B means that the symmetry is anti-symmetric with regard to the principal axis (Fig. 2.3.21).

Figure 2.3.21 The definition of the B irreducible representation

Anti-symmetric means that the algebraic sign of the coordinate changes as we rotate. In this case the principal axis is the C2 axis. We can see that the algebraic sign changes because the character of the irreducible representation for the x-coordinate underneath C2 is -1. The subscript 1 means that the representation is symmetric to a C2 perpendicular to the principal axis, or if lacking to a vertical σv (Figure 2.3.22)

Figure 2.3.22 The definition of the subscript 1 in an irreducible representation

In this case, we do not have a C2 perpendicular to the C2 which is our principal axis, but we have two vertical mirror planes. Symmetric means that the coordinate does not change its algebraic sign as the symmetry operation is carried out. We can see that this is true for the reflection with the lower number of primes which comes first in our considerations. It is indicated by the character +1 underneath the symmetry operation.

The irreducible representation of the y-coordinate has the symmetry type B2 (Fig.2.3.20) The symmetry type is again B, because the character underneath C2 is -1. The subscript is 2 in this case, and this means that the representation is antisymmetric to a C2 perpendicular to the principal axis or, if lacking to a vertical plane σv (Fig. 2.3.23)

Figure 2.3.23 The definition of the subscript 2 in the irreducible representation

We can see that the σv(xz) is anti-symmetric as indicated by the character -1 in the irreducible representation. Lastly, let us look at the symmetry type of the irreducible representation for the z-coordinate which is A1 (Fig. 2.3.20) A means symmetric with regard to rotation around the principle axis (Fig. 2.3.24).

Figure 2.3.24 The definition of the A irreducible representation

We can confirm the symmetric situation for the rotation around z by verifying that the character underneath the principal axis C2 is +1.

## Symmetry Types of Orbitals

Irreducible representations are more powerful than only telling you the symmetry type of a specific coordinate in a point group. More generally, they can tell the symmetry type of a mathematical function in a specific point group. Remember, that orbitals are mathematically wave functions. Thus, it should be possible to assign orbitals to a symmetry type within a given point group. Let us look for example, at the 2s and the 2p orbitals of the oxygen atom in the water molecule. Let us consider the 2s orbital first, and determine what the symmetry operations do with it. We can see that no symmetry operation changes the 2s orbital in any way, thus all characters of the irreducible representation that belongs to the orbital should be +1. We can see that this is only the case for the irreducible representation with the symmetry type A1. Therefore we can say that the 2s orbital of the O-atom in the water molecule has the symmetry type A1 (Fig. 2.3.25).

Figure 2.3.25 The 2s orbital of the O-atom in the water molecule has the symmetry type A1

Next, let us determine the symmetry type of the 2pz orbital. The 2pz orbital is oriented along the z-axis around which we rotate. When carrying a C2 operation we can see that this operation does not make any changes to the orbital. The same is true for the two reflection operations. Again, we can see that the symmetry operations do not change the 2pz orbital in any way, and therefore it also must belong to the symmetry type A1 (Fig. 2.3.26)

Figure 2.3.26 The 2pz orbital of the O-atom in the water molecule has the symmetry type A1

For the 2px orbital the situation is different though (Fig. 2.3.27). We can see that rotating around the C2 axis changes the algebraic sign of the orbital. This means that the 2px orbital should belong to a symmetry type which has a character of -1 for the C2 operation. We can see that this can be the B1 or the B2 symmetry type, but not A1. This rules out the A1 symmetry type. We still need to decide if the symmetry type is B1 or B2. For B1 reflection at the σv(xz) mirror plane would need to be symmetric, and for B2 it would need to be anti-symmetric. We can see that the orbital does not change when we carry out the σv (xz) reflection, and thus the symmetry type must be B1.

Figure 2.3.27 The 2px orbital of the O-atom in the water molecule having the symmetry type B1

Lastly let us determine the symmetry type of the 2py orbital (Fig. 2.3.28). The 2py orbital is oriented perpendicular to the paper plane, the blue lobe points to the front, and the orange one, hardly visible points to the back. We can see that when we rotate around 180° the orange lobe points to the front, and the blue one points to the back. That means that the wave function of the orbital has changed its algebraic sign. Therefore, it must be of B symmetry type. Which one is it? B1 or B2? We can see that in this case the σv(xz) does change the algebraic sign of the wave function because the front lobe of the orbital gets reflected to the back, and the lobe in the back gets reflected to the front. Thus, it is antisymmetric with respect to σv(xz) and thus it must belong to the symmetry type B2.

Figure 2.3.28 The 2py orbital of the O-atom in the water molecule having the symmetry type B2

We could have determined the symmetry types of the orbitals also from a more mathematical perspective. Remember when we discussed the atomic orbitals we saw that the wave function of a pz orbital is a linear function of the z-coordinate (Fig. 2.3.29). Therefore it has the same symmetry type as the z coordinate, namely A1. A py orbital is a linear function of y, therefore it has the same symmetry type as the coordinate y: B2. A px orbital is only a function of x, therefore its symmetry type is that of the coordinate x: B1. The 2s orbital is not a function of any coordinate. Because of that it must belong to the symmetry type in which all characters are +1 which is the A1 symmetry type in the point group C2v.

Figure 2.3.29 The angular wave functions of the 2s and 2p orbitals in cartesian coordinates.

By the same means we can also determine the symmetry type of the d orbitals of the O atom in H2O. They are not occupied, and not involved in the bonding, but nonetheless they are possible states for the electrons. Let us determine them using the table below (Fig. 2.3.30)

Figure 2.3.30 Character table for the point group C2v

Does the 3dz2 – orbital change when the symmetry operations are carried out (Fig. 2.3.31)? No, it does not! Therefore, it has the symmetry type A1.

Figure 2.3.31 The 3dz2 orbital of the O atom of the water molecule has the symmetry type A1

What about the 3dxz? The 3dxz orbital changes its algebraic sign when the C2 operation is carried out, but not when the reflections are carried out. Therefore, it is of B1 symmetry type (Fig. 2.3.32).

Figure 2.3.32 The 3dxz orbital of the O atom of the water molecule has the symmetry type B1

The 3dx2-y2-orbital also does not change when the symmetry operations are executed, thus it is of symmetry type A1 (Fig. 2.3.33)

Figure 2.3.33 The 3dx2-y2 orbital of the O atom of the water molecule has the symmetry type A1

For the dyz orbital rotation and the σv(xz) reflection changes the algebraic sign, therefore it is B2 (Fig. 2.3.24).

Figure 2.3.34 The 3dyz orbital of the O atom of the water molecule has the symmetry type B2

For the 3dxy we can see that rotation does not change the orbital, but the σv(xz) reflection does. This means that the symmetry type must be A2 (Fig. 2.3.35).

Figure 2.3.35 The 3dxy orbital of the O atom of the water molecule has the symmetry type A2

This is a new symmetry type which also belongs to the point group C2v. No single coordinate is of this symmetry type, but mathematical functions that are the product of the coordinates x and y, such as the 3dxy orbital are. Similarly, because the 3dz2 orbital is a function of z2 and the 3dz2 has the symmetry type A1 any function of z2 has this symmetry type. Analogously, any function which is the product of the x and the z coordinate belongs to the symmetry type B1, any function which is a function of x2-y2 belongs to the symmetry type A1, and any function which is a product of y and z belongs to the symmetry type B2.

## Character Tables

There is only a finite number of irreducible representations and symmetry types in a specific point group.

Generally, all the irreducible representations that are possible in a specific point group define the so-called character table of the point group Fig. 2.3.36).

Definition: Character Table

A complete set of irreducible representations in a point group defines its character table

Character tables describe what the symmetry operations of a point group do with a mathematical function. You can see the complete character table of the point group C2v below (Fig. 2.3.36).

Figure 2.3.36 Character table for the point group C2v

It is made of several rows and columns. In the first column you can find the point group symbol to the very left, and then the symbols for the different symmetry types of the irreducible representations the point group has. Then, there are several columns with symmetry operations in the first row, and the characters for the irreducible representations below. Each of these columns is called a class. Symmetry operations that are conjugate are grouped into the same column, or the same class. For the point group C2v, each operation gets its own column and that means that they are all non-conjugate. But this is not always true, in many other point groups there are several symmetry operations that are conjugate, and listed in the same column. We have already discussed qualitatively that conjugate operations transform the coordinates of an object in a similar way. Now we have a more exact definition which is that whenever the characters for the operations in their irreducible representations are the same, they belong to the same class.

Figure 2.3.37 Transformation of a rotational vector rotating around z by the symmetry operations in the C2v point group

The sum of characters underneath the identity operation E defines the dimension of the point group. For C2v the dimension of the point group is 1+1+1+1=4. The order (h) of the point group is just the sum of all symmetry operations in the point group. For C2v the order is 4. In the two far right columns of the character table you can find the mathematical functions that belong to the different irreducible representations. In the second column from the right linear and rotational functions are listed, and in the far right column square functions are listed. For example, the letter z is in the row associated with the symmetry type A1. This means that any linear function of the z-coordinate has the symmetry type A1. The letters x and y are in rows for the symmetry type B1 and B2 respectively. This means that any linear function of x and y has the symmetry type B1 and B2 respectively.

You can also see the symbols Rz, Rx, and Ry in the same column. These symbols stand for rotational functions around the z, x, and y axis respectively. Rz is in the row of the symmetry type A2, which means that any rotational function of z has the symmetry type A2. How can we understand that? Consider a rotational vector around z that indicates clockwise rotation (Fig. 2.3.37). If we rotate this vector by 180° counter-clockwise it will not change its direction, it will still point clock-wise, and thus the character underneath C2 in the character table should be a 1. This rules out that the symmetry is B type, it must be either A1 or A2 type. We can further see that when we reflect this vector at the two vertical mirror planes, it reverses its direction, now pointing counter-clockwise. Therefore, the characters underneath the two mirror planes should be both -1. This means that the symmetry type must be A2. If we did the same exercise with the Rx and the Ry rotational vectors we could show that they belong to the symmetry types B2 and B1 respectively. In the last column the square functions are listed. The row in which the function is located gives you the information about the symmetry type of the square function. For example any function of x2, y2, or z2 has the symmetry type A1, a function that is a product of x and y has the symmetry type A2 and so forth.

### Matrix Representations of Symmetry Operations in C3v

Now let us go from the point group C2v to the point group C3v and determine the matrix representations of the symmetry operations. We will see that for this, and more generally for any point group with rotational axes with an order higher than 2, a symmetry degeneracy is possible, which means that two or even all three coordinates belong to the same symmetry type. The coordinates do not change independently upon the execution of a symmetry operation, they are linked to each other. Let us look at the ammonia molecule that belongs to the point group C3v.

Figure 2.3.38 A suitable representation of the coordinate system in the ammonia molecule belonging to the C3v point group

We can define the coordinate system so that the x-axis points to the right, the z-axis point to the to top , and the y-axis stands perpendicular to the paper plane (Fig. 2.3.38). The ammonia molecule is oriented so that its pyramid points into z-direction, and one of the three N-H bonds is within the xz plane.

Now let us see how the coordinates change when we rotate the molecule by an arbitrary general angle θ around the z-axis. In the diagram shown below, we now look along the z-axis, and the xy plane is within the paper plane (Fig. 2.3.39).

Figure 2.3.39 Transformation of x and y coordinates by rotation of the molecule of ammonia around an arbitrary angle θ

We can see that the rotation changes both the x and and the y coordinate together, but leaves the z-coordinate unaffected. According to trigonometry the new x-coordinate x’ is x’ = x cos θ - y sin θ. The new coordinate y’ is y’ = x sin θ + y cos θ.

The matrix representation of a symmetry operation that rotates around an arbitrary angle must be able to convert the old coordinates x,y,z into the new coordinates below (Fig. 2.3.40).

Figure 2.3.40 The new coordinates (matrix form) of the NH3 molecule after the rotation around an arbitrary angle θ

The matrix which is able to do this has the form below (Fig. 2.3.41)

Figure 2.3.41 Matrix representation for the rotation operation around an arbitrary angle θ

We could again use the multiplication rules for matrices to show that this matrix is the correct matrix.

The matrix that we just developed rotates around a general angle θ. What does this matrix look like in the point group C3v where we rotate around 120° and 240°? Well, all we need to do is to insert the values of 120° and 240° for θ into the matrix. The sinus of 120° is -√3/2, and the sinus of 240° is √3/2. The cosinus of 120° and 240° are both -1/2 (Fig. 2.3.42).

Figure 2.3.42 The values of sinus and cosinus for a 120° and 240° clockwise rotation

Note that these are the values for clockwise rotation. Because the C3 operations rotate anti-clockwise, we must use the values for the 240° rotation for the C31 and the values for the 120° rotation for the C32 operation. Considering this, the matrix for the C32 operation and the matrix for the C31 operation are the matrices shown below (Fig. 2.3.43).

Figure 2.3.43 The matrices for the C32 operation and the C31 operation

We can see there is a significant difference to the all the matrices we saw before. There are non-zero characters not only on the trace of the matrix, but also on other positions within the matrix, in particular in the first two rows which represent the x and the y coordinates. This is a consequence of the fact that the x and the y coordinates are no longer independent in C3v, they change in a dependent way. We say that they are degenerate.

Now can we determine the remaining symmetry operations in C3v. There are three conjugate vertical mirror planes to consider. The first mirror plane stands within the xz plane and passes through the N-H bond that is within the xz plane. The matrix for it is simple. It has the form below (Fig. 2.3.44).

Figure 2.3.44 The matrix for the first mirror plane in the C3v point group

It is straightforward to understand why the matrix has this form. Because the mirror plane is in the xz plane the coordinates x and z are not affected by the reflection at this plane. Therefore there are two +1 characters on the trace of the matrix in the rows for the x and the z coordinates, respectively, and all other characters in these rows are 0. The character in the second row on the trace of the matrix is -1 because the algebraic sign of the y-coordinate changes as we reflect at the xz plane. However, the other two mirror planes are not co-planar with any two coordinates, and for these planes the x and the y coordinates are dependent again. The matrix for the second mirror plane and the matrix for the third one are shown below (Fig. 2.3.45).

Figure 2.3.45 The matrices for the second mirror plane and the matrix for the third mirror plane in C3v

We will not derive them in detail here. It is enough for us to understand here that these matrices have more complex forms with non-zero values outside the trace of the matrix because of the degeneracy of the x and y coordinates. Lastly, we should not forget the identity. Because the identity does nothing with an object, its matrix is always the matrix below in any point group (Fig. 2.3.46).

Figure 2.3.46 The identity matrix for any point group

Because we know now the matrix representations of the symmetry operations we can understand the character table for the point group C3v (Fig. 2.3.47)

Figure 2.3.47 The character table for the point group C3v

The character table has three classes for the three groups of non-conjugate symmetry operations. In the first class there is only the identity. You can see that the second class contains the C31 and the C32 operations, summarized as 2C3. The third class contains the 3 conjugate σv operations. In the point group C3v there are three irreducible representations. The first two have the symmetry types A1 and A2 respectively, the third of is of type E. The last one is new to us. It stands for “double degeneracy”, and this symmetry type exists due to the double-degeneracy of the x and the y coordinate. You can see that the character table explicitly states that x and y are double-degenerate when you look into the last column of the character table. The letters x and y are in parentheses separated by a comma. The parentheses indicate the degeneracy of these two coordinates. More generally, any two functions that are linear functions of x or y are degenerate in C3v. You can see that there are also other functions that are degenerate. For instance functions of x2-y2 and xy are degenerate. Also functions of xz and yz are degenerate.

You can see that the characters in the irreproducible representation of the E symmetry type are also unusual. Previously, we only encountered the characters 1 and -1. However, the character underneath the identity is 2, and the character in the class for the vertical mirror planes is 0. How can we understand these characters? The answer has to do with the double-degeneracy of the x and y coordinates. Because of this double-degeneracy, the characters in the irreducible representations are the sum of the characters on the trace of the matrices for the x and y coordinate. Let us check what they are. You can see the three matrices representing the three classes of the symmetry operations below (Fig. 2.3.48).

Figure 2.3.48 The three matrices representing the three classes of symmetry operations

For the identity the sum of the two characters is 1+1=2 which explains the character 2 in the irreducible representation E. For the matrix representing the C3 operations the characters on the trace of the matrix for x and y are -1/2. When summed up -1/2 + (-1/2) gives -1 which explains the character -1 in the irreducible representation. Lastly for the matrix representing the vertical mirror planes the characters on the trace of the matrix for the x and y coordinates are 1 and -1, respectively. -1+1=0 which explains the character 0 in the irreducible representation of the symmetry type E.

The z coordinate has the symmetry type A1 which is straightforward to understand because the characters for z on the trace of the matrices for the three different classes of symmetry operations are all 1. You can also see from the character table that there is again an irreducible representation to which no coordinate belongs to. It is the one with the symmetry type A2. In C3v only rotational functions around z have that symmetry type.

## Symmetry Types of Degenerate Irreducible Representations

There are not only double-degenerate irreducible representations, denoted by a symbol E, there can also be triply-degenerate ones, indicated by a symbol T. In this case all three coordinates x, y, and z are degenerate. Triple-degeneracy does not appear in the point group C3v, but in other point groups, in particular the high-symmetry point groups (Fig. 2.3.49).

Figure 2.3.49 The definition of "E" and "D" irreducible representations

Both the E and T symbols can carry subscripts and primes that have specific meanings. The prime (‘) and (“) double prime in the symmetry representation label indicates “symmetric” or “anti-symmetric” with respect to σh, e.g. E` or E``(Fig. 2.3.50).

Figure 2.3.50 The definition of prime (') and ('') in irreducible representations

The subscripts g and u stand for the German words “gerade” and “ungerade” and a g and a u indicates “symmetric” or “anti-symmetric” with respect to inversion, i, respectively (Fig. 2.3.51).

Figure 2.3.51 The definition of g (gerade) and u (ungerade) in irreducible representations

For example, there can be symmetry types like Tg or Eu. There are other subscripts possible, and we do not need to go through them exhaustively. It is enough to understand that they indicate a certain symmetry property in a symmetry type.

## Character Tables and Degenerated Orbitals

One of the most useful properties of character tables are that one can identify degenerate orbitals very easily. For example, a quick look into the character table of the point group C3v reveals that the 2px and the 2py orbital in NH3 must be degenerate (Fig. 2.3.52).

Figure 2.3.52 Character table of the C3v point group

This is because the 2px orbital is a linear function of x, and the 2py orbital is a linear function of y, and linear functions of x and y are listed in parentheses in the double-degenerate irreducible representation of the type E. This double-degeneracy could also be derived by inspecting the orbitals in the NH3 molecule, but this is not as easy as looking up the character table. You can see the 2px and the 2py orbitals in the ammonia molecule below (Fig. 2.3.53).

Figure 2.3.53 The 2px and 2py orbitals in ammonia

The two orbitals stand perpendicular to each other, but the NH3 molecule has C3 rotational symmetry. Therefore, why would the two orbitals be symmetry-degenerate? If they are degenerate, then there must be at least one symmetry operation that can interconvert the two orbitals. From the above depiction it not obvious what symmetry operation this could be.

### Identifying the Double Degeneracy of 2px and 2py in NH3

We can do a little trick to see that a reflection operation is the one that can interconvert the two orbitals. The trick is to rotate the coordinate system by 45°. You can see the ammonia molecule in the bird’s perspective below (Fig. 2.3.54).

Figure 2.3.54 Ammonia in the bird's perspective with an arrow indicating the reflection plane that interconverts 2px and 2py

This means that we look perpendicular to the base of the pyramid. You can see the NH3 molecule with its three mirror planes above. Now we can choose our coordinate system so that the x and the y axes are rotated 45° with respect to one of the mirror planes. By definition, the 2px orbital must be oriented along the x-axis, and the 2py orbital must be oriented along the y-axis. You can see that one of the mirror planes, namely the one that oriented vertically, is able to interconvert the two orbitals. Upon reflection, the left and the right lobes of both orbitals will swap up their positions, so that after the symmetry operation is complete, the 2p orbitals are interconverted. Overall we can see that proving the degeneracy of two orbitals by inspection can be tricky. A quick look into the character table can tell us much more easily if two orbitals are degenerate.

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.


## Concept Review Questions Chapter 2
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_(Landskron)/02%3A_Symmetry_and_Group_Theory/Concept_Review_Questions_Chapter_2

## Concept Review Questions

### Section 1

1. What is the definition of symmetry, a symmetry operation, and a symmetry element?

2. There are five basic types of symmetry operations. Name them.

3. Of these five types of operations, two are not independent (i.e. they can be expressed by two of the three others). Name the two operations and explain why they are not independent.

4. What is the definition of the identity operation?

5. What is the definition of a proper rotational axis, and a proper rotation operation?

6. What is the definition of a mirror plane and a reflection operation?

7. What is the definition of an improper rotational axis and a rotation-reflection operation?

8. What is the definition of an inversion center and an inversion operation?

9. What is a principal axis?

10. What is the definition of a horizontal, vertical, and dihedral mirror plane, respectively?

11. What are the rules for giving axes and mirror planes primes?

12. How often do you have to carry out a proper rotation (order n), a reflection, an inversion, and a rotation-reflection (order n), respectively until you have reached the identity?

### Section 2

1. What is a Platonic Solid?

2. Name the possible platonic solids.

3. Draw an icosahedron according to the rules that you have learned in class.

4. Which are the three low symmetry point groups? Which symmetry elements do they contain?

5. Name all high symmetry point groups.

6. What is a rotational subgroup?

7. What symmetry properties does a rotational point group have?

8. What symmetry properties does a dihedral point group have?

9. What different types of rotational point groups do you know?

10. What types of dihedral point group do you know?

### Section 3

1. What is a matrix?

2. What are the multiplication rules for matrices?

3. Explain why transformation matrices represent symmetry operations?

4. What is an irreducible representation?

5. What is a reducible representation?

6. What is meant by an A and B symmetry type of an irreducible representation?

7. Explain briefly, why there are non-zero entries on positions other than those on the trace of the matrix for C3 symmetry operations?

8. The x and y coordinates are dependent for C3 rotations around the z axis in the point group C3v. Explain.

9. The irreducible representation of the type E contains characters other than +1 and -1. Explain how these characters are generated?

10. Two orbitals are degenerate when a symmetry operation can interconvert them. Show how the double degeneracy of the 2px and the 2py orbitals in the point group C3v can be demonstrated using this principle.

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.


## Homework Problems Chapter 2
Source: https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Coordination_Chemistry_(Landskron)/02%3A_Symmetry_and_Group_Theory/Homework_Problems_Chapter_2

## Homework Problems

### Section 2

Exercise 1

Determine all symmetry elements and all unique symmetry operations of the following molecules:

a) 

b) 

c) 

d) 

e) bromine tetrafluoride

f) Boric acid

g) Dinitrogen tetroxide

h) 

i) 

j) 

k) 

l) 

m) 

    Answer
    
    
a) 

    
b) 

    
c) 

    
d) 

    
e) 

    
f) 

    
g) 

    
h) 

    
i) 

    
j) 

    
k) 

    
l) 

    
m) 
    

Exercise 2

When is a molecule chiral?

a) It has no mirror planes

b) It is has no inversion center

c) It has no principal axis

d) It has no rotation reflections (improper rotations)

    Answer
    
    
d) It has no rotation reflections (improper rotations)
    

Exercise 3

If a molecule has a principal axis Cn , and n additional C2 axes standing perpendicular to Cn then it belongs to

a) A dihedral point group

b) A rotational point group

c) A low symmetry point group

d) A high symmetry point group

    Answer
    
    
a) A dihedral point group
    

Exercise 4

Which of the following molecules are chiral:

a) CH4

b) CHCl3

c) HCFClBr

d) HOF

e) BHFCl

    Answer
    
    
c) HCFClBr
    

Exercise 5

Determine the point groups of the molecules at symmetry.otterbein.edu/challenge/index.html until you feel that you can determine point groups effortlessly

### Section 3

Exercise 1

Can the following matrices be multiplied and if so what is the product matrix?

a) 

b) 

c) 

d) 

    Answer
    
    
a) 

    
b) 

    
c) 

    
d) 

    

    

Exercise 2

Determine the irreducible representations for the following orbitals in the point group D2h.

The z axis is defined as the axis of the principal C2 axis. C2’ is defined as the axis rotating around y. σv is defined as the xz plane.

    Answer
    
    

    

Exercise 3

Determine the matrix representations of the symmetry elements of the following point groups:

a) D2

Define principal C2 axis as the axis running along z. C2’ runs along x.

b) C3

If we define the principal C3 axis running along the z axis:

    Answer
    
    
a) 

    
b) 
    

Dr. Kai Landskron (Lehigh University). If you like this textbook, please consider to make a donation to support the author's research at Lehigh University: Click Here to Donate.
