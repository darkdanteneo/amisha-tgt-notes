# 32: Math Chapters
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters


## 32.1: Complex Numbers
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.01%3A_Complex_Numbers

## Real Numbers

Let us think of the ordinary numbers as set out on a line which goes to infinity in both positive and negative directions. We could start by taking a stretch of the line near the origin (that is, the point representing the number zero) and putting in the integers as follows:

Next, we could add in rational numbers, such as ½, 23/11, etc., then the irrationals like \(\sqrt{2}\), then numbers like \(\pi\), and so on, so any number you can think of has its place on this line. Now let’s take a slightly different point of view, and think of the numbers as represented by a vector from the origin to that number, so 1 is

and, for example, –2 is represented by:

Note that if a number is multiplied by –1, the corresponding vector is turned through 180 degrees. In pictures,

The “vector” 2 is turned through \(\pi\), or 180 degrees, when you multiply it by –1.

 

What are the square roots of 4?

###### Solution

Well, 2, obviously, but also –2, because multiplying the backwards pointing vector –2 by –2 not only doubles its length, but also turns it through 180 degrees, so it is now pointing in the positive direction. We seem to have invented a hard way of stating that multiplying two negatives gives a positive, but thinking in terms of turning vectors through 180 degrees will pay off soon.

## Solving Quadratic Equations

In solving the standard quadratic equation

\[ax^2 + bx + c = 0 \label{A.1}   \]

we find the solution to be:

\[ x =\dfrac{-b \pm \sqrt{b^2-ac}}{2a} \label{A.2}   \]

The problem with this is that sometimes the expression inside the square root is negative. What does that signify? For some problems in physics, it means there is no solution. For example, if I throw a ball directly upwards at 10 meters per sec, and ask when will it reach a height of 20 meters, taking g = 10 m per sec2, the solution of the quadratic equation for the time t has a negative number inside the square root, and that means that the ball doesn’t get to 20 meters, so the question didn’t really make sense.

We shall find, however, that there are other problems, in wide areas of physics, where negative numbers inside square roots have an important physical significance. For that reason, we need to come up with a scheme for interpreting them.

The simplest quadratic equation that gives trouble is:

\[x^2 + 1 = 0 \label{A.3}   \]

the solutions being

\[x = \pm \sqrt{-1}\label{A.4}   \]

What does that mean? We’ve just seen that the square of a positive number is positive, and the square of a negative number is also positive, since multiplying one negative number, which points backwards, by another, which turns any vector through 180 degrees, gives a positive vector. Another way of saying the same thing is to regard the minus sign itself, -, as an operator which turns the number it is applied to through 180 degrees. Now \((-2)\times (-2)\) has two such rotations in it, giving the full 360 degrees back to the positive axis.

To make sense of the square root of a negative number, we need to find something which when multiplied by itself gives a negative number. Let’s concentrate for the moment on the square root of –1, from the quadratic equation above. Think of –1 as the operator – acting on the vector 1, so the – turns the vector through 180 degrees. We need to find the square root of this operator, the operator which applied twice gives the rotation through 180 degrees. Put like that, it is pretty obvious that the operator we want rotates the vector 1 through 90 degrees.

But if we take a positive number, such as 1, and rotate its vector through 90 degrees only, it isn’t a number at all, at least in our original sense, since we put all known numbers on one line, and we’ve now rotated 1 away from that line. The new number created in this way is called a pure imaginary number, and is denoted by \(i\).

Once we’ve found the square root of –1, we can use it to write the square root of any other negative number—for example, \(2i\) is the square root of \(–4\). Putting together a real number from the original line with an imaginary number (a multiple of i) gives a complex number. Evidently, complex numbers fill the entire two-dimensional plane. Taking ordinary Cartesian coordinates, any point \(P\) in the plane can be written as \((x, y)\) where the point is reached from the origin by going \(x\) units in the direction of the positive real axis, then y units in the direction defined by \(i\), in other words, the \(y\) axis.

Thus the point P with coordinates (x, y) can be identified with the complex number z, where

\[z = x + iy. \label{A.5}   \]

The plane is often called the complex plane, and representing complex numbers in this way is sometimes referred to as an Argand Diagram.

Visualizing the complex numbers as two-dimensional vectors, it is clear how to add two of them together. If z1 = x1 + iy1, and z2 = x2 + iy2, then z1 + z2 = (x1 + x2) + i(y1 + y2). The real parts and imaginary parts are added separately, just like vector components.

Multiplying two complex numbers together does not have quite such a simple interpretation. It is, however, quite straightforward—ordinary algebraic rules apply, with i2 replaced where it appears by -1. So for example, to multiply z1 = x1 + iy1 by z2 = x2 + iy2,

\[z_1z_2 = (x_1 + iy_1)( x_2 + iy_2) = (x_1x_2 - y_1y_2) + i(x_1y_2 + x_2y_1). \label{A.6}   \]

## Polar Coordinates

Some properties of complex numbers are most easily understood if they are represented by using the polar coordinates \(r, \theta\) instead of \((x, y)\) to locate \(z\) in the complex plane.

Note that \(z = x + iy\) can be written \(r(\cos \theta + i \sin \theta)\) from the diagram above. In fact, this representation leads to a clearer picture of multiplication of two complex numbers:

\[\begin{align} z_1z_2 &= r_2 ( \cos(\theta_1 + i\sin \theta_1) r_2( \cos(\theta_2 + i\sin \theta_2) \label{A.7} \\[4pt] & = r_1r_2 \left[ (\cos \theta_1 \cos \theta_2 - \sin \theta_1 \sin \theta_2) + i (\sin \theta_1 \cos \theta_2 + \cos \theta_1 \sin \theta_2) \right] \label{A.8} \\[4pt] & = r_1r_2 \left[ \cos(\theta_1+\theta_2) + i\sin (\theta_1+\theta_2) \right] \label{A.9} \end{align}        \]

So, if

\[ z = r(cos \theta + i\sin \theta ) = z_1z_2 \label{A.10}        \]

then

\[r = r_1r_2 \label{A.11}        \]

and

\[\theta=\theta_1\theta_2 \label{A.12}        \]

That is to say, to multiply together two complex numbers, we multiply the r’s – called the moduli – and add the phases, the \(\theta\) ’s. The modulus \(r\) is often denoted by \(|z|\), and called mod z, the phase \(\theta\) is sometimes referred to as arg z. For example, \(|i| = 1\), \(\text{arg}\; i = \pi/2\).

We can now see that, although we had to introduce these complex numbers to have a \(\sqrt{-1}\), we do not need to bring in new types of numbers to get \(\sqrt{-1}\), or \(\sqrt{i}\). Clearly, \(|\sqrt{i}|=1\), \( arg \sqrt{i} = 45°\). It is on the circle of unit radius centered at the origin, at 45°, and squaring it just doubles the angle.

## The Unit Circle

In fact this circle—called the unit circle—plays an important part in the theory of complex numbers and every point on the circle has the form

\[ z = \cos \theta + i \sin \theta = Cis(\theta) \label{A.13}        \]

Since all points on the unit circle have \(|z| = 1\), by definition, multiplying any two of them together just amounts to adding the angles, so our new function \(Cis(\theta)\) satisfies

\[ Cis(\theta_1)Cis(\theta_2)=Cis(\theta_1+\theta_2). \label{A.14}        \]

But that is just how multiplication works for exponents! That is,

\[a^{\theta_1}a^{\theta_2} = a^{\theta_1+\theta_2} \label{A.15}        \]

for \(a\) any constant, which strongly suggests that maybe our function \(Cis(\theta\) is nothing but some constant \(a\) raised to the power \(\theta\), that is,

\[ Cis(\theta) = a^{\theta}\label{A.16}        \]

It turns out to be convenient to write \(a^{\theta} = e^{(\ln a)\theta} = e^{A \theta}\), where \(A = \ln a\). This line of reasoning leads us to write

\[\cos \theta + i\sin \theta = e^{A\theta} \label{A.17}        \]

Now, for the above “addition formula” to work for multiplication, \(A\) must be a constant, independent of \(\theta\). Therefore, we can find the value of A by choosing \(\theta\) for which things are simple. We take \(\theta\) to be very small—in this limit:

\[ \cos \theta = 1 \nonumber \]

\[ \sin \theta = \theta \nonumber \]

\[ e^{A\theta} = 1+ A\theta \nonumber \]

with we drop terms of order \(\theta^2\) and higher.

Substituting these values into Equation \ref{A.17} gives \(\theta\)

So we find:

\[ (\cos \theta + i \sin \theta) e ^{i \theta} \label{A.18}        \]

To test this result, we expand \(e^{i \theta}\):

\[ \begin{align} e^{i \theta} &= 1 + i\theta + \dfrac{(i\theta)^2}{2!} + \dfrac{(i\theta)^3}{3!} + \dfrac{(i\theta)^4}{4!} + \dfrac{(i\theta)^5}{5!} ... \label{A.19a} \\[4pt] &= 1 + i\theta - \dfrac{\theta^2}{2!} - \dfrac{i\theta^3}{3!} +\dfrac{\theta^4}{4!} +\dfrac{i\theta^5}{5!} ... \label{A.19b} \\[4pt] &= \left( 1 - \dfrac{\theta^2}{2!} + \dfrac{\theta^4}{4!} \right) + i \left(\theta - \dfrac{i\theta^3}{3!}+\dfrac{i\theta^5}{5!} \right) \label{A.19c} \\[4pt]  &= \cos \theta + i\sin \theta \label{A.19d} \end{align}        \]

We write \(= \cos \theta + i\sin \theta\) in Equation \ref{A.19d} because the series in the brackets are precisely the Taylor series for \(\cos \theta\) and \(\sin \theta\) confirming our equation for \(e^{i\theta}\). Changing the sign of \(\theta\) it is easy to see that

\[ e^{-i \theta} = \cos \theta - i\sin \theta \label{A.20}        \]

so the two trigonometric functions can be expressed in terms of exponentials of complex numbers:

\[\cos (\theta) = \dfrac{1}{2} \left( e^{i\theta} + e^{-i \theta} \right) \nonumber \]

\[\sin (\theta) = \dfrac{1}{2i} \left( e^{i\theta} - e^{-i \theta} \right) \nonumber \]

 

The Euler formula states that any complex number can be written:

\[e^{i \theta} = \cos \theta + i\sin \theta \nonumber \]

## Contributors and Attributions

    
- Michael Fowler  (Beams Professor,  Department of Physics ,  University of Virginia)


## 32.2: Probability and Statistics
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.02%3A_Probability_and_Statistics

A random variable X can have more than one value x as an outcome. Which value the variable has in a particular case is a matter of chance and cannot be predicted other than that we associate a probability to the outcome. Probability \(p\) is a number between 0 and 1 that indicates the likelihood that the variable \(X\) has a particular outcome \(x\). The set of outcomes and their probabilities form a probability distribution. There are two kinds of distributions:

    
- discrete ones
    
- continuous ones

Total probability should always add up to unity.

## Discrete Distributions

A good example of a discrete distribution is a true coin. The random variable X can have two values:

    
- heads (0)
    
- tails (1)

Both have equal probability and as the sum must equal unity, the probability must be ½ for each. 'The probability that X=heads' is written formally as:

\[Pr(X=heads) = Pr(X=0) = 0.5 \nonumber \]

The random function is written as a combination of three statements.

    
- Pr(X=0) = ½
    
- Pr(X=1) = ½
    
- elsewhere Pr = 0

## Continuous Distributions

Now consider a spherical die. One could say it has an infinite number of facets that it can land on. Thus the number of outcomes \(n = ∞\), this make each probability

\[p = 1/∞=0. \nonumber \]

This creates a bit of a mathematical problem, because how can we get a total probability of unity by adding up zeros? Also, if we divide the sphere in a northern and a southern hemisphere clearly the probability that it lands on a point in say, the north should be ½. Still, p = 0 for all points. We introduce a new concept: probability density over which we integrate rather than sum. We assign an equal density to each point of the sphere and make sure that if we integrate over a hemisphere we get ½. (This involves two angles θ and φ and an integration over them and I won't go into that).

A bit simpler example of a continuous distribution than the spherical die is the 1D uniform distribution. It is the one that the Excel function =RAND() produces to good approximation. Its probability density is defined as

    
- f(x) = 1 for 0 <1>
    
- f(x) = 0 elsewhere

The figure shows a (bivariate) uniform distribution.

The probability that the outcome is smaller than 0.5 is written as Pr(X<0.5) and is found by integrating from 0 to 0.5 over f(x).

    
    
        Pr(X<0.5) = ∫ f(x).dx from 0 to 0.5 = ∫ 1.dx from 0 to 0.5 = [x]0.5-[x]0 = 0.5
    
    

Notice that in each individual outcome b the probability is indeed zero because an integral from b to b is always zero, even if the probability density f(b) is not zero. Clearly the probability and the probability density are not the same. Unfortunately the distinction between probability and probability density is often not properly made in the physical sciences. Moments can also be computed for continuous distributions by integrating over the probability density

Another well-known continuous distribution is the normal (or Gaussian) distribution, defined as:

\[f(x) = 1/[√(2π)σ] * exp(-½[(x-μ)/σ]2) \nonumber \]

(Notice the normalization factor 1/[√(2π)σ])

We can also compute moments of continuous distribution. Instead of using a summation we now have to evaluate an integral:

\[ \langle X \rangle = \int [f(x)^*x] dx \nonumber \]

\[ \langle X^2 \rangle =\int [f(x)^*x^2] dx \nonumber \]

For the normal distribution \(\langle X \rangle = μ\)

 

Compute 2> and 3> for the uniform distribution. answer>

## Indistinguishable Outcomes

When flipping two coins we could get four outcomes: two heads (0), heads plus tails (1), tails plus heads (1), two tails (2)

Each outcome is equally likely, this implies a probability of ¼ for each:

    
    
        
        
            Xtot = X1 + X2 = 0 + 0 = 0 p=¼
            Xtot = X1 + X2 = 0 + 1 = 1 p=¼
            Xtot = X1 + X2 = 1 + 0 = 1 p=¼
            Xtot = X1 + X2 = 1 + 1 = 2 p=¼
        
        
    
    

The probability of a particular outcome is often abbreviated simply to p. The two middle outcomes collapse into one with p=¼+¼= ½ if the coins are indistinguishable. We will see that this concept has very important consequences in statistical thermodynamics.

If we cannot distinguish the two outcomes leading to Xtot=1 we get the following random function:

    
    
        
        
            
            
                
- Pr(X tot =0) = ¼
                
- Pr(X tot =1) = ½
                
- Pr(X tot =2) = ¼
                
- elsewhere Pr = 0
            
            
        
        
    
    

Notice that it is quite possible to have a distribution where the probabilities differ from outcome to outcome. Often the p values are given as f(x), a function of x. An example:

X3 defined as:

    
    
        
        
            
            
                
- f(x) = (x+1)/6 for x=0,1,2;
                
- f(x) =0 elsewhere;
            
            
        
        
    
    

The factor 1/6 makes sure the probabilities add up to unity. Such a factor is known as a normalization factor. Again this concept is of prime importance in statistical thermodynamics.

Another example of a discrete distribution is a die. If it has 6 sides (the most common die) there are six outcomes, each with p= 1/6. There are also dice with n=4, 12 or 20 sides. Each outcome will then have p= 1/n.

## Moments of Distributions

In important aspect of probability distributions are the moments of the distribution. They are values computed by summing over the whole distribution.

The zero order moment is simply the sum of all p and that is unity:

    
    
        
        
            0> = ΣX0*p= Σ1*p= 1
        
        
    
    

The first moment multiplies each outcome with its probability and sums over all outcomes:

    
    
        
        
             = ΣX*p
        
        
    
    

This moment is known as the average or mean. (It is what we have done to your grades for years...)

For one coin  is ½, for two coins  is 1. (Exercise: verify this)

The second moment is computed by summing the product of the square of X and p:

    
    
        
        
            2> = ΣX2*p
        
        
    
    

    For one coin we have 2> = ½,
    For two coins 2>= [0*¼ + 1*½ + 4*¼] = 1.5

    What is 2> for X3? answer

The notation  is used a lot in quantum mechanics, often in the form <ψ*ψ> or <ψ*|h|ψ>. The <.. part is known as the bra, the ..> part as the ket. (Together bra(c)ket)

 

You have a summer job but your employer likes games of chance. At the end of every day he rolls a die and pays you the square of the outcome in dollars per hour. So on a lucky day you'd make $36.- per hour, but on a bad day $1.-. Is this a bad deal? What would you make on the average over a longer period?

To answer this we must compute the second moment 2> of the distribution:

    
    
        
        
            2> = 1/6 *[1+4+9+16+25+36] = 91/6 = $15.17 per hour.
        
        
    
    

(I have taken p=1/6 out of brackets because the value is the same for all six outcomes)

As you see in the intermezzo, the value of the second moment is in this case what you expect to be making on the long term. Moments are examples of what is know as expectation values. Another term you may run into that of a functional. A functional is a number computed by some operation (such as summation or integration) over a whole function. Moments are clearly an example of that too.


## 32.3: Partial Differentiation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.03%3A_Partial_Differentiation

The development of thermodynamics would have been unthinkable without calculus in more than one dimension (multivariate calculus) and partial differentiation is essential to the theory.

## 'Active' Variables

When applying partial differentiation it is very important to keep in mind, which symbol is the variable and which ones are the constants. Mathematicians usually write the variable as x or y and the constants as a, b or c but in Physical Chemistry the symbols are different. It sometimes helps to replace the symbols in your mind.

For example the van der Waals equation can be written as:

\[P= \dfrac{RT}{\overline{V} -b} - \dfrac{a}{\overline{V}^2} \label{eq1}        \]

Suppose we must compute the partial differential

\[ \left( \dfrac{\partial P}{\partial \overline{V}} \right)_T \nonumber \]

In this case molar volume is the variable 'x' and the pressure is the function \(f(x)\), the rest is just constants, so Equation \ref{eq1} can be rewritten in the form

\[f(x)= \dfrac{c}{x-b} - \dfrac{a}{x^2} \label{eq4}        \]

When calculating

\[ \left( \dfrac{\partial P}{\partial T} \right)_{\overline{V}} \nonumber \]

should look at Equation \ref{eq1} as:

\[f(x) = cx -d \nonumber \]

The active variable 'x' is now the temperature T and all the rest is just constants. It is useful to train your eye to pick out the one active one from all the inactive ones. Use highlighters, underline, rewrite, do whatever helps you best.

## Cross Derivatives

As shown in Equations H.5 and H.6 there are also higher order partial derivatives versus \(T\) and versus \(V\). A very interesting derivative of second order and one that is used extensively in thermodynamics is the mixed second order derivative.

\[ \left( \dfrac{\partial^2 P}{\partial T\, \partial \overline{V} } \right) = \left( \dfrac{\partial^ P}{ \partial \overline{V} \,\partial T} \right) \label{Cross1}        \]

Of course here the 'active' variable is first \(T\), then \(V\). The interesting thing about it is that it does not matter whether you first take \(T\) and then \(V\) or the other way around.

Example H-2 shows an example of how mixed derivatives can be used to translate one quantity into the other. This trick is used over and over again in thermodynamics because it allows you to replace a quantity that is really hard to measure by one (or more) that are much easier to get good experimental values for.

For example:

\[ \left( \dfrac{\partial S}{\partial V } \right)_T = \left( \dfrac{\partial P}{\partial T} \right)_V  \nonumber \]

This expression is not obvious at all. It tells you that if you study the pressure \(P\) when heating up while keeping the volume the same (which is doable) you're measuring how the entropy changes with volume under isothermal conditions. Entropy will be discussed later, suffice it to say that nobody has ever constructed a working 'entropometer'! So that is an impossible quantity to measure directly.

## The Decomposition of Changes

A very important result of multivariate calculus is that if a quantity \(Q\) is a function of more than one variable, say \(A\) and \(B\) that we can decompose any infinitesimal change \(dQ\) into infinitesimal changes in \(A\) and \(B\) in a very simple linear way:

\[dQ = \alpha \,dA + \beta dB \label{Total}        \]

\(dq\) is sometimes referred to as the total differential. The coefficients \(\alpha\) and \(\beta\) are the partial derivatives of first order versus \(A\) and \(B\). This mathematical fact is something we will be using over and over.

## Exact and Inexact differentials: State and path functions

 

Suppose you drive your car up and down a mountain. You perform two measurements: you have a barometer that measures the air pressure and you keep an eye on your gas gage. Even though the barometer will show lower values on top of the mountain, its value will return to its initial value when you return home (barring weather changes). You might wish the same would hold for your gas gage particularly at current gas prices!

Pressure is a good example of a state function (it returns to its old value if you go back to a previous state). The other (the gas gage) is a path function. (Make a detour and your bank account will tell you difference!).

The difference between state and path functions has its roots deep in mathematics and it comes in as soon as a function has two of more variables.

The gas law is a good example. The pressure depends on both temperature T and (molar) volume V. When changing the pressure a little bit, say by dP we can show that we can write that out in the two possible components dT and dV as:

\[ \begin{align} dP &= p dT + q dV \label{eq14} \\[4pt] &= \left( \dfrac{\partial S}{\partial V } \right)_V dT + \left( \dfrac{\partial P}{\partial V } \right)_T dV \label{eq5} \end{align}        \]

At first, I wrote arbitrary coefficients p and q in Equation \ref{eq14}, but as you can see they are really partial derivatives (Equation \ref{eq5}). This is another way that thermodynamics exploits multivariate calculus: it shows how total changes can be built up of various contributions.

The interesting thing is that if the function P is a state function (and your barometer will testify to that) then Equation \ref{Cross1} must hold. However, if the function is a path function, then this equality does not hold.

Thermodynamics is largely based upon exploiting the above facts:

    
- It tries to define state functions to describe energy changes
    
- It tries to decompose changes into well-defined contributions
    
- It uses partial differentials to link known quantities to unknown ones


## 32.5: Vectors
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.05%3A_Vectors

In this chapter we will review a few concepts you probably know from your physics courses. This chapter does not intend to cover the topic in a comprehensive manner, but instead touch on a few concepts that you will use in your physical chemistry classes.

A vector is a quantity that has both a magnitude and a direction, and as such they are used to specify the position, velocity and momentum of a particle, or to specify a force. Vectors are usually denoted by boldface symbols (e.g. \(\mathbf{u}\)) or with an arrow above the symbol (e.g. \(\vec{u}\)). A tilde placed above or below the name of the vector is also commonly used in shorthand (\(\widetilde{u}\),\(\underset{\sim}{u}\)).

If we multiply a number \(a\) by a vector \(\mathbf{v}\), we obtain a new vector that is parallel to the original but with a length that is \(a\) times the length of \(\mathbf{v}\). If \(a\) is negative \(a\mathbf{v}\) points in the opposite direction than \(\mathbf{v}\). We can express any vector in terms of the so-called unit vectors. These vectors, which are designated \(\hat{\mathbf{i}}\), \(\hat{\mathbf{j}}\) and \(\hat{\mathbf{k}}\), have unit length and point along the positive \(x, y\) and \(z\) axis of the cartesian coordinate system (Figure \(\PageIndex{1}\)). The symbol \(\hat{\mathbf{i}}\) is read "i-hat". Hats are used to denote that a vector has unit length.

Figure \(\PageIndex{1}\): Left: The unit vectors. Right: A vector \(\mathbf{u}\) can be expressed in terms of the unit vectors as \(\mathbf{u}=u_x\hat{\mathbf{i}}+u_y\hat{\mathbf{}j}+u_z\hat{\mathbf{k}}\) (CC BY-NC-SA; Marcia Levitus)

The length of \(\mathbf{u}\) is its magnitude (or modulus), and is usually denoted by \(u\):

\[\label{eq:vectors1} u=|u|=(u_x^2+u_y^2+u_z^2)^{1/2}  \]

If we have two vectors \(\mathbf{u}=u_x\hat{\mathbf{i}}+u_y \hat{\mathbf{j}}+u_z \hat{\mathbf{k}}\) and \(\mathbf{v}=v_x \hat{\mathbf{i}}+v_y \hat{\mathbf{j}}+v_z \hat{\mathbf{k}}\), we can add them to obtain

\[\mathbf{u}+\mathbf{v}=(u_x+v_x)\hat{\mathbf{i}}+(u_y+v_y)\hat{\mathbf{j}}+(u_z+v_z)\hat{\mathbf{k}} \nonumber \]

or subtract them to obtain:

\[\mathbf{u}-\mathbf{v}=(u_x-v_x)\hat{\mathbf{i}}+(u_y-v_y)\hat{\mathbf{j}}+(u_z-v_z)\hat{\mathbf{k}} \nonumber \]

When it comes to multiplication, we can perform the product of two vectors in two different ways. The first, which gives a scalar (a number) as the result, is called scalar product or dot product. The second, which gives a vector as a result, is called the vector (or cross) product. Both are important operations in physical chemistry.

## The Scalar Product

The scalar product of vectors \(\mathbf{u}\) and \(\mathbf{v}\), also known as the dot product or inner product, is defined as (notice the dot between the symbols representing the vectors)

\[\mathbf{u}\cdot \mathbf{v}=|\mathbf{u}||\mathbf{v}|\cos \theta \nonumber \]

where \(\theta\) is the angle between the vectors. Notice that the dot product is zero if the two vectors are perpendicular to each other, and equals the product of their absolute values if they are parallel. It is easy to prove that

\[\mathbf{u}\cdot \mathbf{v}=u_xv_x+u_yv_y+u_zv_z \nonumber \]

##### Example \(\PageIndex{1}\)

Show that the vectors

\[ \begin{align*} \mathbf{u_1} &=\dfrac{1}{\sqrt{3}}\hat{\mathbf{i}}+\dfrac{1}{\sqrt{3}}\hat{\mathbf{j}}+\dfrac{1}{\sqrt{3}}\hat{\mathbf{k}} \\[4pt] \mathbf{u_2} &=\dfrac{1}{\sqrt{6}}\hat{\mathbf{i}}-\dfrac{2}{\sqrt{6}}\hat{\mathbf{j}}+\dfrac{1}{\sqrt{6}}\hat{\mathbf{k}} \\[4pt] \mathbf{u_3} &=-\dfrac{1}{\sqrt{2}}\hat{\mathbf{i}}+\dfrac{1}{\sqrt{2}}\hat{\mathbf{k}} \end{align*} \]

are of unit length and are mutually perpendicular.

###### Solution

The length of the vectors are:

\[ \begin{align*} |\mathbf{u_1}|&=\left[\left(\dfrac{1}{\sqrt{3}}\right)^2+\left(\dfrac{1}{\sqrt{3}}\right)^2+\left(\dfrac{1}{\sqrt{3}}\right)^2\right]^{1/2}=\left[\dfrac{1}{3}+\dfrac{1}{3}+\dfrac{1}{3}\right]^{1/2}=1 \\[4pt] |\mathbf{u_2}| &=\left[\left(\dfrac{1}{\sqrt{6}}\right)^2+\left(-\dfrac{2}{\sqrt{6}}\right)^2+\left(\dfrac{1}{\sqrt{6}}\right)^2\right]^{1/2}=\left[\dfrac{1}{6}+\dfrac{4}{6}+\dfrac{1}{6}\right]^{1/2}=1 \\[4pt] |\mathbf{u_3}| &=\left[\left(-\dfrac{1}{\sqrt{2}}\right)^2+\left(\dfrac{1}{\sqrt{2}}\right)^2\right]^{1/2}=\left[\dfrac{1}{2}+\dfrac{1}{2}\right]^{1/2}=1 \end{align*} \]

To test if two vectors are perpendicular, we perform the dot product:

\[ \begin{align*} \mathbf{u_1}\cdot \mathbf{u_2}&=\left(\dfrac{1}{\sqrt{3}}\dfrac{1}{\sqrt{6}}-\dfrac{1}{\sqrt{3}}\dfrac{2}{\sqrt{6}}+\dfrac{1}{\sqrt{3}}\dfrac{1}{\sqrt{6}}\right)=0 \\[4pt] \mathbf{u_1}\cdot \mathbf{u_3} &=\left(-\dfrac{1}{\sqrt{3}}\dfrac{1}{\sqrt{2}}+\dfrac{1}{\sqrt{3}}\dfrac{1}{\sqrt{2}}\right)=0 \\[4pt] \mathbf{u_2}\cdot \mathbf{u_3} &=\left(-\dfrac{1}{\sqrt{6}}\dfrac{1}{\sqrt{2}}+\dfrac{1}{\sqrt{6}}\dfrac{1}{\sqrt{2}}\right)=0 \end{align*} \]

Therefore, we just proved that the three pairs are mutually perpendicular, and the three vectors have unit length. In other words, these vectors are the vectors \(\hat{\mathbf{i}}\), \(\hat{\mathbf{j}}\) and \(\hat{\mathbf{k}}\) rotated in space.

If the dot product of two vectors (of any dimension) is zero, we say that the two vectors are orthogonal. If the vectors have unit length, we say they are normalized. If two vectors are both normalized and they are orthogonal, we say they are orthonormal. The set of vectors shown in the previous example form an orthonormal set.[vectors:orthonormal] These concepts also apply to vectors that contain complex entries, but how do we perform the dot product in this case?

In general, the square of the modulus of a vector is

\[|\mathbf{u}|^2=\mathbf{u}\cdot \mathbf{u}=u_x^2+u_y^2+u_z^2. \nonumber \]

However, this does not work correctly for complex vectors. The square of \(i\) is -1, meaning that we risk having non-positive absolute values. To address this issue, we introduce a more general version of the dot product:

\[\mathbf{u}\cdot \mathbf{v}=u_x^*v_x+u_y^*v_y+u_z^*v_z, \nonumber \]

where the “\(*\) ” refers to the complex conjugate. Therefore, to calculate the modulus of a vector \(\mathbf{u}\) that has complex entries, we use its complex conjugate:

\[|\mathbf{u}|^2=\mathbf{u}^*\cdot \mathbf{u} \nonumber \]

##### Example \(\PageIndex{2}\): Calculating the Modulus of a vector

Calculate the modulus of the following vector:

\[\mathbf{u}=\hat{\mathbf{i}}+i \hat{\mathbf{j}} \nonumber \]

###### Solution

\[|\mathbf{u}|^2=\mathbf{u}^*\cdot \mathbf{u}=(\hat{\mathbf{i}}-i \hat{\mathbf{j}})(\hat{\mathbf{i}}+i \hat{\mathbf{j}})=(1)(1)+(-i)(i)=2\rightarrow |\mathbf{u}|=\sqrt{2} \nonumber \]

Analogously, if vectors contain complex entries, we can test whether they are orthogonal or not by checking the dot product \(\mathbf{u}^*\cdot \mathbf{v}\).

##### Example \(\PageIndex{3}\): Confirming orthogonality

Determine if the following pair of vectors are orthogonal (do not confuse the irrational number \(i\) with the unit vector \(\hat{\mathbf{i}}\)!)

\[\mathbf{u}=\hat{\mathbf{i}}+(1-i)\hat{\mathbf{j}} \nonumber \]

and

\[\mathbf{v}=(1+i)\hat{\mathbf{i}}+\hat{\mathbf{j}} \nonumber \]

###### Solution

\[\mathbf{u}^*\cdot \mathbf{v}=(\hat{\mathbf{i}}+(1+i)\hat{\mathbf{j}})((1+i)\hat{\mathbf{i}}+\hat{\mathbf{j}})=(1)(1+i)+(1+i)(1)=2+2i\neq 0 \nonumber \]

Therefore, the vectors are not orthogonal.

## The Vector Product

The vector product of two vectors is a vector defined as

\[\mathbf{u}\times \mathbf{v}=|\mathbf{u}| |\mathbf{v}| \mathbf{n} \sin\theta \nonumber \]

where \(\theta\) is again the angle between the two vectors, and \(\mathbf{n}\) is the unit vector perpendicular to the plane formed by \(\mathbf{u}\) and \(\mathbf{v}\). The direction of the vector \(\mathbf{n}\) is given by the right-hand rule. Extend your right hand and point your index finger in the direction of \(\mathbf{u}\) (the vector on the left side of the \(\times\) symbol) and your forefinger in the direction of \(\mathbf{v}\). The direction of \(\mathbf{n}\), which determines the direction of \(\mathbf{u}\times \mathbf{v}\), is the direction of your thumb. If you want to revert the multiplication, and perform \(\mathbf{v}\times \mathbf{u}\), you need to point your index finger in the direction of \(\mathbf{v}\) and your forefinger in the direction of \(\mathbf{u}\) (still using the right hand!). The resulting vector will point in the opposite direction (Figure \(\PageIndex{1}\)).

The magnitude of \(\mathbf{u}\times \mathbf{v}\) is the product of the magnitudes of the individual vectors times \(\sin \theta\). This magnitude has an interesting geometrical interpretation: it is the area of the parallelogram formed by the two vectors (Figure \(\PageIndex{1}\)).

Figure \(\PageIndex{1}\): The vector product (CC BY-NC-SA; Marcia Levitus)

The cross product can also be expressed as a determinant:

\[\mathbf{u}\times \mathbf{v}= \begin{vmatrix} \hat{\mathbf{i}}&\hat{\mathbf{j}}&\hat{\mathbf{k}}\\ u_x&u_y&u_z\\ v_x&v_y&v_z\\ \end{vmatrix} \nonumber \]

##### Example \(\PageIndex{1}\):

Given \(\mathbf{u}=-2 \hat{\mathbf{i}}+\hat{\mathbf{j}}+\hat{\mathbf{k}}\) and \(\mathbf{v}=3 \hat{\mathbf{i}}-\hat{\mathbf{j}}+\hat{\mathbf{k}}\), calculate \(\mathbf{w}=\mathbf{u}\times \mathbf{v}\) and verify that the result is perpendicular to both \(\mathbf{u}\) and \(\mathbf{v}\).

###### Solution

\[ \begin{align*} \mathbf{u}\times \mathbf{v} &= \begin{vmatrix} \hat{\mathbf{i}}&\hat{\mathbf{j}}&\hat{\mathbf{k}}\\ u_x&u_y&u_z\\ v_x&v_y&v_z\\ \end{vmatrix}=\begin{vmatrix} \hat{\mathbf{i}}&\hat{\mathbf{j}}&\hat{\mathbf{k}}\\ -2&1&1\\ 3&-1&1\\ \end{vmatrix} \\[4pt] &=\hat{\mathbf{i}}(1+1)-\hat{\mathbf{j}}(-2-3)+\hat{\mathbf{k}}(2-3) \\[4pt] &=\displaystyle{\color{Maroon}2 \hat{\mathbf{i}}+5 \hat{\mathbf{j}}-\hat{\mathbf{k}}} \end{align*} \]

To verify that two vectors are perpendicular we perform the dot product:

\[\mathbf{u} \cdot \mathbf{w}=(-2)(2)+(1)(5)+(1)(-1)=0 \nonumber \]

\[\mathbf{v} \cdot \mathbf{w}=(3)(2)+(-1)(5)+(1)(-1)=0 \nonumber \]

An important application of the cross product involves the definition of the angular momentum. If a particle with mass \(m\) moves a velocity \(\mathbf{v}\) (a vector), its (linear) momentum is \(\mathbf{p}=m\mathbf{v}\). Let \(\mathbf{r}\) be the position of the particle (another vector), then the angular momentum of the particle is defined as

\[\mathbf{l}=\mathbf{r}\times\mathbf{p} \nonumber \]

The angular momentum is therefore a vector perpendicular to both \(\mathbf{r}\) and \(\mathbf{p}\). Because the position of the particle needs to be defined with respect to a particular origin, this origin needs to be specified when defining the angular momentum.

Figure \(\PageIndex{2}\): The angular momentum of a particle of position \(\mathbf{r}\) from the origin and momentum \(\mathbf{p}=m\mathbf{v}\) (CC BY-NC-SA; Marcia Levitus)

## Vector Normalization

A vector of any given length can be divided by its modulus to create a unit vector (i.e. a vector of unit length). We will see applications of unit (or normalized) vectors in the next chapter.

For example, the vector

\[\mathbf{u}=\hat{\mathbf{i}}+\hat{\mathbf{j}}+i\hat{\mathbf{k}} \nonumber \]

has a magnitude:

\[|\mathbf{u}|^2=1^2+1^2+(-i)(i)=3\rightarrow |\mathbf{u}|=\sqrt{3} \nonumber \]

Therefore, to normalize this vector we divide all the components by its length:

\[\hat{\mathbf{u}}=\frac{1}{\sqrt{3}}\hat{\mathbf{i}}+\frac{1}{\sqrt{3}}\hat{\mathbf{j}}+\frac{i}{\sqrt{3}}\hat{\mathbf{k}} \nonumber \]

Notice that we use the “hat” to indicate that the vector has unit length.

Need help? The links below contain solved examples.

Operations with vectors: http://tinyurl.com/mw4qmz8

External links:

    
- The dot product:  http://patrickjmt.com/vectors-the-dot-product/
    
- The cross product:  http://patrickjmt.com/the-cross-product/
    
- The dot and cross product:  http://www.youtube.com/watch?v=enr7JqvehJs


## 32.6: Spherical Coordinates
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.06%3A_Spherical_Coordinates

- Understand the concept of area and volume elements in cartesian, polar and spherical coordinates.
    
- Be able to integrate functions expressed in polar or spherical coordinates.
    
- Understand how to normalize orbitals expressed in spherical coordinates, and perform calculations involving triple integrals.

 

## Coordinate Systems

The simplest coordinate system consists of coordinate axes oriented perpendicularly to each other. These coordinates are known as cartesian coordinates or rectangular coordinates, and you are already familiar with their two-dimensional and three-dimensional representation. In the plane, any point \(P\) can be represented by two signed numbers, usually written as \((x,y)\), where the coordinate \(x\) is the distance perpendicular to the \(x\) axis, and the coordinate \(y\) is the distance perpendicular to the \(y\) axis (Figure \(\PageIndex{1}\), left). In space, a point is represented by three signed numbers, usually written as \((x,y,z)\) (Figure \(\PageIndex{1}\), right).

Often, positions are represented by a vector, \(\vec{r}\), shown in red in Figure \(\PageIndex{1}\). In three dimensions, this vector can be expressed in terms of the coordinate values as \(\vec{r}=x\hat{i}+y\hat{j}+z\hat{k}\), where \(\hat{i}=(1,0,0)\), \(\hat{j}=(0,1,0)\) and \(\hat{z}=(0,0,1)\) are the so-called unit vectors.

Figure \(\PageIndex{1}\): Cartesian coordinates (CC BY-NC-SA; Marcia Levitus)

We already know that often the symmetry of a problem makes it natural (and easier!) to use other coordinate systems. In two dimensions, the polar coordinate system defines a point in the plane by two numbers: the distance \(r\) to the origin, and the angle \(\theta\) that the position vector forms with the \(x\)-axis. Notice the difference between \(\vec{r}\), a vector, and \(r\), the distance to the origin (and therefore the modulus of the vector). Vectors are often denoted in bold face (e.g. r) without the arrow on top, so be careful not to confuse it with \(r\), which is a scalar.

Figure \(\PageIndex{2}\): Plane polar coordinates (CC BY-NC-SA; Marcia Levitus)

While in cartesian coordinates \(x\), \(y\) (and \(z\) in three-dimensions) can take values from \(-\infty\) to \(\infty\), in polar coordinates \(r\) is a positive value (consistent with a distance), and \(\theta\) can take values in the range \([0,2\pi]\).

The relationship between the cartesian and polar coordinates in two dimensions can be summarized as:

\[\label{eq:coordinates_1} x=r\cos\theta  \]

\[\label{eq:coordinates_2} y=r\sin\theta  \]

\[\label{eq:coordinates_3} r^2=x^2+y^2  \]

\[\label{eq:coordinates_4} \tan \theta=y/x  \]

In three dimensions, the spherical coordinate system defines a point in space by three numbers: the distance \(r\) to the origin, a polar angle \(\phi\) that measures the angle between the positive \(x\)-axis and the line from the origin to the point \(P\) projected onto the \(xy\)-plane, and the angle \(\theta\) defined as the is the angle between the \(z\)-axis and the line from the origin to the point \(P\):

Figure \(\PageIndex{3}\): Spherical coordinates (CC BY-NC-SA; Marcia Levitus)

Before we move on, it is important to mention that depending on the field, you may see the Greek letter \(\theta\) (instead of \(\phi\)) used for the angle between the positive \(x\)-axis and the line from the origin to the point \(P\) projected onto the \(xy\)-plane. That is, \(\theta\) and \(\phi\) may appear interchanged. This can be very confusing, so you will have to be careful. When using spherical coordinates, it is important that you see how these two angles are defined so you can identify which is which.

Spherical coordinates are useful in analyzing systems that are symmetrical about a point. For example a sphere that has the cartesian equation \(x^2+y^2+z^2=R^2\) has the very simple equation \(r = R\) in spherical coordinates. Spherical coordinates are the natural coordinates for physical situations where there is spherical symmetry (e.g. atoms). The relationship between the cartesian coordinates and the spherical coordinates can be summarized as:

\[\label{eq:coordinates_5} x=r\sin\theta\cos\phi  \]

\[\label{eq:coordinates_6} y=r\sin\theta\sin\phi  \]

\[\label{eq:coordinates_7} z=r\cos\theta  \]

These relationships are not hard to derive if one considers the triangles shown in Figure \(\PageIndex{4}\):

Figure \(\PageIndex{4}\): Spherical coordinates (CC BY-NC-SA; Marcia Levitus)

## Area and Volume Elements

In any coordinate system it is useful to define a differential area and a differential volume element. In cartesian coordinates the differential area element is simply \(dA=dx\;dy\) (Figure \(\PageIndex{1}\)), and the volume element is simply \(dV=dx\;dy\;dz\).

Figure \(\PageIndex{1}\): Area and volume elements in cartesian coordinates (CC BY-NC-SA; Marcia Levitus)

We already performed double and triple integrals in cartesian coordinates, and used the area and volume elements without paying any special attention. For example, in example [c2v:c2vex1], we were required to integrate the function \({\left | \psi (x,y,z) \right |}^2\) over all space, and without thinking too much we used the volume element \(dx\;dy\;dz\) (see page ). We also knew that “all space” meant \(-\infty\leq x\leq \infty\), \(-\infty\leq y\leq \infty\) and \(-\infty\leq z\leq \infty\), and therefore we wrote:

\[\int_{-\infty }^{\infty }\int_{-\infty }^{\infty }\int_{-\infty }^{\infty }{\left | \psi (x,y,z) \right |}^2\; dx \;dy \;dz=1 \nonumber \]

But what if we had to integrate a function that is expressed in spherical coordinates? Would we just replace \(dx\;dy\;dz\) by \(dr\; d\theta\; d\phi\)? The answer is no, because the volume element in spherical coordinates depends also on the actual position of the point. This will make more sense in a minute. Coming back to coordinates in two dimensions, it is intuitive to understand why the area element in cartesian coordinates is \(dA=dx\;dy\) independently of the values of \(x\) and \(y\). This is shown in the left side of Figure \(\PageIndex{2}\). However, in polar coordinates, we see that the areas of the gray sections, which are both constructed by increasing \(r\) by \(dr\), and by increasing \(\theta\) by \(d\theta\), depend on the actual value of \(r\). Notice that the area highlighted in gray increases as we move away from the origin.

Figure \(\PageIndex{2}\): Differential of area in cartesian and polar coordinates (CC BY-NC-SA; Marcia Levitus)

The area shown in gray can be calculated from geometrical arguments as

\[dA=\left[\pi (r+dr)^2- \pi r^2\right]\dfrac{d\theta}{2\pi}. \nonumber \]

Because \(dr<<0\), we can neglect the term \((dr)^2\), and \(dA= r\; dr\;d\theta\) (see Figure \(10.2.3\)).

Figure \(\PageIndex{3}\): Differential of area in polar coordinates (CC BY-NC-SA; Marcia Levitus)

Let’s see how this affects a double integral with an example from quantum mechanics. The wave function of the ground state of a two dimensional harmonic oscillator is: \(\psi(x,y)=A e^{-a(x^2+y^2)}\). We know that the quantity \(|\psi|^2\) represents a probability density, and as such, needs to be normalized:

\[\int\limits_{all\;space} |\psi|^2\;dA=1 \nonumber \]

This statement is true regardless of whether the function is expressed in polar or cartesian coordinates. However, the limits of integration, and the expression used for \(dA\), will depend on the coordinate system used in the integration.

In cartesian coordinates, “all space” means \(-\infty<x<\infty\) and \(-\infty<y<\infty\). The differential of area is \(dA=dxdy\):

\[\int\limits_{all\;space} |\psi|^2\;dA=\int\limits_{-\infty}^{\infty}\int\limits_{-\infty}^{\infty} A^2e^{-2a(x^2+y^2)}\;dxdy=1 \nonumber \]

In polar coordinates, “all space” means \(0<r<\infty\) and \(0<\theta<2\pi\). The differential of area is \(dA=r\;drd\theta\). The function \(\psi(x,y)=A e^{-a(x^2+y^2)}\) can be expressed in polar coordinates as: \(\psi(r,\theta)=A e^{-ar^2}\)

\[\int\limits_{all\;space} |\psi|^2\;dA=\int\limits_{0}^{\infty}\int\limits_{0}^{2\pi} A^2 e^{-2ar^2}r\;d\theta dr=1 \nonumber \]

Both versions of the double integral are equivalent, and both can be solved to find the value of the normalization constant (\(A\)) that makes the double integral equal to 1. In polar coordinates:

\[\int\limits_{0}^{\infty}\int\limits_{0}^{2\pi} A^2 e^{-2ar^2}r\;d\theta dr=A^2\int\limits_{0}^{\infty}e^{-2ar^2}r\;dr\int\limits_{0}^{2\pi}\;d\theta =A^2\times\dfrac{1}{4a}\times2\pi=1 \nonumber \]

Therefore1, \(A=\sqrt{2a/\pi}\). The same value is of course obtained by integrating in cartesian coordinates.

It is now time to turn our attention to triple integrals in spherical coordinates. In cartesian coordinates, the differential volume element is simply \(dV= dx\,dy\,dz\), regardless of the values of \(x, y\) and \(z\). Using the same arguments we used for polar coordinates in the plane, we will see that the differential of volume in spherical coordinates is not \(dV=dr\,d\theta\,d\phi\). The geometrical derivation of the volume is a little bit more complicated, but from Figure \(\PageIndex{4}\) you should be able to see that \(dV\) depends on \(r\) and \(\theta\), but not on \(\phi\). The volume of the shaded region is

\[\label{eq:dv} dV=r^2\sin\theta\,d\theta\,d\phi\,dr  \]

Figure \(\PageIndex{4}\): Differential of volume in spherical coordinates (CC BY-NC-SA; Marcia Levitus)

We will exemplify the use of triple integrals in spherical coordinates with some problems from quantum mechanics. We already introduced the Schrödinger equation, and even solved it for a simple system in Section 5.4. We also mentioned that spherical coordinates are the obvious choice when writing this and other equations for systems such as atoms, which are symmetric around a point.

As we saw in the case of the particle in the box (Section 5.4), the solution of the Schrödinger equation has an arbitrary multiplicative constant. Because of the probabilistic interpretation of wave functions, we determine this constant by normalization. The same situation arises in three dimensions when we solve the Schrödinger equation to obtain the expressions that describe the possible states of the electron in the hydrogen atom (i.e. the orbitals of the atom). The Schrödinger equation is a partial differential equation in three dimensions, and the solutions will be wave functions that are functions of \(r, \theta\) and \(\phi\). The lowest energy state, which in chemistry we call the 1s orbital, turns out to be:

\[\psi_{1s}=Ae^{-r/a_0} \nonumber \]

This particular orbital depends on \(r\) only, which should not surprise a chemist given that the electron density in all \(s\)-orbitals is spherically symmetric. We will see that \(p\) and \(d\) orbitals depend on the angles as well. Regardless of the orbital, and the coordinate system, the normalization condition states that:

\[\int\limits_{all\;space} |\psi|^2\;dV=1 \nonumber \]

For a wave function expressed in cartesian coordinates,

\[\int\limits_{all\;space} |\psi|^2\;dV=\int\limits_{-\infty}^{\infty}\int\limits_{-\infty}^{\infty}\int\limits_{-\infty}^{\infty}\psi^*(x,y,z)\psi(x,y,z)\,dxdydz \nonumber \]

where we used the fact that \(|\psi|^2=\psi^* \psi\).

In spherical coordinates, “all space” means \(0\leq r\leq \infty\), \(0\leq \phi\leq 2\pi\) and \(0\leq \theta\leq \pi\). The differential \(dV\) is \(dV=r^2\sin\theta\,d\theta\,d\phi\,dr\), so

\[\int\limits_{all\;space} |\psi|^2\;dV=\int\limits_{0}^{2\pi}\int\limits_{0}^{\pi}\int\limits_{0}^{\infty}\psi^*(r,\theta,\phi)\psi(r,\theta,\phi)\,r^2\sin\theta\,dr d\theta d\phi=1 \nonumber \]

Let’s see how we can normalize orbitals using triple integrals in spherical coordinates.

##### Example \(\PageIndex{1}\)

When solving the Schrödinger equation for the hydrogen atom, we obtain \(\psi_{1s}=Ae^{-r/a_0}\), where \(A\) is an arbitrary constant that needs to be determined by normalization. Find \(A\).

###### Solution

In spherical coordinates,

\[\int\limits_{all\; space} |\psi|^2\;dV=\int\limits_{0}^{2\pi}\int\limits_{0}^{\pi}\int\limits_{0}^{\infty}\psi^*(r,\theta,\phi)\psi(r,\theta,\phi)\,r^2\sin\theta\,dr d\theta d\phi=1 \nonumber \]

because this orbital is a real function, \(\psi^*(r,\theta,\phi)\psi(r,\theta,\phi)=\psi^2(r,\theta,\phi)\). In this case, \(\psi^2(r,\theta,\phi)=A^2e^{-2r/a_0}\).

Therefore,

\[\int\limits_{0}^{2\pi}\int\limits_{0}^{\pi}\int\limits_{0}^{\infty}\psi^*(r,\theta,\phi)\psi(r,\theta,\phi) \, r^2 \sin\theta \, dr d\theta d\phi=\int\limits_{0}^{2\pi}\int\limits_{0}^{\pi}\int\limits_{0}^{\infty}A^2e^{-2r/a_0}\,r^2\sin\theta\,dr d\theta d\phi=1 \nonumber \]

\[\int\limits_{0}^{2\pi}\int\limits_{0}^{\pi}\int\limits_{0}^{\infty}A^2e^{-2r/a_0}\,r^2\sin\theta\,dr d\theta d\phi=A^2\int\limits_{0}^{2\pi}d\phi\int\limits_{0}^{\pi}\sin\theta \;d\theta\int\limits_{0}^{\infty}e^{-2r/a_0}\,r^2\;dr \nonumber \]

The result is a product of three integrals in one variable:

\[\int\limits_{0}^{2\pi}d\phi=2\pi \nonumber \]

\[\int\limits_{0}^{\pi}\sin\theta \;d\theta=-\cos\theta|_{0}^{\pi}=2 \nonumber \]

\[\int\limits_{0}^{\infty}e^{-2r/a_0}\,r^2\;dr=? \nonumber \]

From the formula sheet:

\[\int_{0}^{\infty}x^ne^{-ax}dx=\dfrac{n!}{a^{n+1}}, \nonumber \]

where \(a>0\) and \(n\) is a positive integer.

In this case, \(n=2\) and \(a=2/a_0\), so:

\[\int\limits_{0}^{\infty}e^{-2r/a_0}\,r^2\;dr=\dfrac{2!}{(2/a_0)^3}=\dfrac{2}{8/a_0^3}=\dfrac{a_0^3}{4} \nonumber \]

Putting the three pieces together:

\[A^2\int\limits_{0}^{2\pi}d\phi\int\limits_{0}^{\pi}\sin\theta \;d\theta\int\limits_{0}^{\infty}e^{-2r/a_0}\,r^2\;dr=A^2\times2\pi\times2\times \dfrac{a_0^3}{4}=1 \nonumber \]

\[A^2\times \pi \times a_0^3=1\rightarrow A=\dfrac{1}{\sqrt{\pi a_0^3}} \nonumber \]

The normalized 1s orbital is, therefore:

\[\displaystyle{\color{Maroon}\dfrac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0}} \nonumber \]


## 32.7: Determinants
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.07%3A_Determinants

The determinant is a useful value that can be computed from the elements of a square matrix

Consider row reducing the standard 2x2 matrix. Suppose that \(a\) is nonzero.

\[\begin{pmatrix} a &b \\ c &d \end{pmatrix} \nonumber \]

\[\frac{1}{a} R_1 \rightarrow R_1, \;\;\; R_2-cR_1 \rightarrow R_2 \nonumber \]

\[\begin{pmatrix} 1 &\frac{b}{a} \\ c &d \end{pmatrix} \nonumber \]

\[\begin{pmatrix} 1 & \frac{b}{a} \\ 0 & d-\frac{cb}{a}\end{pmatrix} \nonumber \]

Now notice that we cannot make the lower right corner a 1 if

\[d - \frac{cb}{a} = 0 \nonumber \]

or

\[ad - bc = 0. \nonumber \]

 

 We call \(ad - bc\) the determinant of the 2 by 2 matrix

\[\begin{pmatrix} a &b \\ c &d \end{pmatrix} \nonumber \]

it tells us when it is possible to row reduce the matrix and find a solution to the linear system.

 

The determinant of the matrix

\[\begin{pmatrix} 3 & 1\\ 5 & 2 \end{pmatrix} \nonumber \]

is

\[3(2) - 1(5) = 6 - 5 = 1. \nonumber \]

## Determinants of 3 x 3 Matrices

We define the determinant of a triangular matrix

\[\begin{pmatrix} a &d &e \\ 0 &b &f \\ 0 &0 &c \end{pmatrix} \nonumber \]

by 

\[\text{det} = abc. \nonumber \]

Notice that if we multiply a row by a constant \(k\) then the new determinant is \(k\) times the old one. We list the effect of all three row operations below.

 

The effect of the the three basic row operations on the determinant are as follows

    
- Multiplication of a row by a constant multiplies the determinant by that constant.
    
- Switching two rows changes the sign of the determinant.
    
- Replacing one row by that row + a multiply of another row has no effect on the determinant.

To find the determinant of a matrix we use the operations to make the matrix triangular and then work backwards.

 

Find the determinant of

\[\begin{pmatrix} 2 & 6 &10 \\ 2 &4 &-3 \\ 0 &4 &2 \end{pmatrix} \nonumber \]

We use row operations until the matrix is triangular.

\[\dfrac{1}{2}R_1 \rightarrow R_1 \text{(Multiplies the determinant by } \dfrac{1}{2}) \nonumber \]

\[\begin{pmatrix} 1 & 3 &5 \\ 2 &4 &-3 \\ 0 &4 &2 \end{pmatrix} \nonumber \]

\[R_2 - 2R_1 \rightarrow R_2 \text{ (No effect on the determinant)} \nonumber \]

\[\begin{pmatrix} 1 & 3 &5 \\ 0 &-2 &-13 \\ 0 &4 &2 \end{pmatrix} \nonumber \]

Note that we do not need to zero out the upper middle number. We only need to zero out the bottom left numbers.

\[R_3 + 2R_2 \rightarrow R_3 \text{ (No effect on the determinant)}. \nonumber \]

\[\begin{pmatrix} 1 & 3 &5 \\ 0 &-2 &-13 \\ 0 &0 &-24 \end{pmatrix} \nonumber \]

Note that we do not need to make the middle number a 1.

The determinant of this matrix is 48. Since this matrix has \(\frac{1}{2}\) the determinant of the original matrix, the determinant of the original matrix has 

\[\text{determinant} = 48(2) = 96. \nonumber \]

## Inverses

We call the square matrix I with all 1's down the diagonal and zeros everywhere else the identity matrix. It has the unique property that if \(A\) is a square matrix with the same dimensions then

\[AI = IA = A. \nonumber \]

Definition

If \(A\) is a square matrix then the inverse \(A^{-1}\) of \(A\) is the unique matrix such that

\[AA^{-1}=A^{-1}A=I. \nonumber \]

 

Let 

\[A=\begin{pmatrix} 2 &5 \\ 1 &3 \end{pmatrix} \nonumber \]

then

\[A^{-1}= \begin{pmatrix} 3 &-5 \\ -1 &2 \end{pmatrix}  \nonumber \]

Verify this!

Theorem: ExistEnce

The inverse of a matrix exists if and only if the determinant is nonzero.

To find the inverse of a matrix, we write a new extended matrix with the identity on the right. Then we completely row reduce, the resulting matrix on the right will be the inverse matrix.

 

\[\begin{pmatrix} 2 &-1 \\ 1 &-1 \end{pmatrix} \nonumber \]

First note that the determinant of this matrix is

\[-2 + 1 = -1 \nonumber \]

hence the inverse exists. Now we set the augmented matrix as

\[\begin{pmatrix}\begin{array}{cc|cc}2&-1&1&0 \\1&-1&0&1\end{array}\end{pmatrix} \nonumber \]

\[R_1 {\leftrightarrow} R_2 \nonumber \]

\[\begin{pmatrix}\begin{array}{cc|cc}1&-1&0&1 \\2&-1&1&0\end{array}\end{pmatrix} \nonumber \]

\[ R_2 - 2R_1 {\rightarrow} R_2 \nonumber \]

\[\begin{pmatrix}\begin{array}{cc|cc}1&-1&0&1 \\0&1&1&-2\end{array}\end{pmatrix} \nonumber \]

\[ R_1 + R_2 {\rightarrow} R_1  \nonumber \]

\[\begin{pmatrix}\begin{array}{cc|cc}1&0&1&-1 \\0&1&1&-2\end{array}\end{pmatrix} \nonumber \]

Notice that the left hand part is now the identity. The right hand side is the inverse. Hence

\[A^{-1}= \begin{pmatrix} 1&-1 \\ 1&-2 \end{pmatrix}  \nonumber \]

## Solving Equations Using Matrices

 

Suppose we have the system

\[2x - y = 3 \nonumber \]

\[ x - y = 4 \nonumber \]

Then we can write this in matrix form

\[Ax = b \nonumber \]

where

\[A=\begin{pmatrix} 2&-1 \\ 1&-1 \end{pmatrix}, \;\;\; x= \begin{pmatrix} x \\ y \end{pmatrix}, \;\;\; \text{and} \; b=\begin{pmatrix} 3\\4 \end{pmatrix} \nonumber \]

We can multiply both sides by \(A^{-1}\):

\[A^{-1}A x = A^{-1}b \nonumber \]

or

\[x = A^{-1}b \nonumber \]

From before,

\[A^{-1}=\begin{pmatrix} 1&-1 \\ 1&-2 \end{pmatrix}  \nonumber \]

Hence our solution is

\[\begin{pmatrix} -1&-5 \end{pmatrix} \nonumber \]

or

\[x = -1 \text{ and } y = 5 \nonumber \]

## Contributors and Attributions

    
- Template:LarryGreen
    
- Template:ContribMarshall


## 32.8: Matrices
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.08%3A_Matrices

- Learn the nomenclature used in linear algebra to describe matrices (rows, columns, triangular matrices, diagonal matrices, trace, transpose, singularity, etc).
    
- Learn how to add, subtract and multiply matrices.
    
- Learn the concept of inverse.
    
- Understand the use of matrices as symmetry operators.
    
- Understand the concept of orthogonality.
    
- Understand how to calculate the eigenvalues and normalized eigenvectors of a 2 × 2 matrix.
    
- Understand the concept of Hermitian matrix

 

## Definitions

An \(n \times m\) matrix is a two dimensional array of numbers with \(n\) rows and \(m\) columns. The integers \(n\) and \(m\) are called the dimensions of the matrix. If \(n = m\) then the matrix is square. The numbers in the matrix are known as matrix elements (or just elements) and are usually given subscripts to signify their position in the matrix e.g. an element \(a_{ij}\) would occupy the \(i^{th}\) row and \(j^{th}\) column of the matrix. For example:

\[M = \left(\begin{array}{ccc} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{array}\right) \label{8.1}\]

is a \(3 \times 3\) matrix with \(a_{11}=1\), \(a_{12}=2\), \(a_{13}=3\), \(a_{21}=4\) etc

In a square matrix, diagonal elements are those for which \(i\)=\(j\) (the numbers \(1\), \(5\), and \(9\) in the above example). Off-diagonal elements are those for which \(i \neq j\) (\(2\), \(3\), \(4\), \(6\), \(7\), and \(8\) in the above example). If all the off-diagonal elements are equal to zero then we have a diagonal matrix. We will see later that diagonal matrices are of considerable importance in group theory.

A unit matrix or identity matrix (usually given the symbol \(I\)) is a diagonal matrix in which all the diagonal elements are equal to \(1\). A unit matrix acting on another matrix has no effect – it is the same as the identity operation in group theory and is analogous to multiplying a number by \(1\) in everyday arithmetic.

The transpose \(A^T\) of a matrix \(A\) is the matrix that results from interchanging all the rows and columns. A symmetric matrix is the same as its transpose (\(A^T=A\) i.e. \(a_{ij} = a_{ji}\) for all values of \(i\) and \(j\)). The transpose of matrix \(M\) above (which is not symmetric) is

\[M^{T} = \left(\begin{array}{ccc} 1 & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{array}\right) \label{8.2}\]

The sum of the diagonal elements in a square matrix is called the trace (or character) of the matrix (for the above matrix, the trace is \(\chi = 1 + 5 + 9 = 15\)). The traces of matrices representing symmetry operations will turn out to be of great importance in group theory.

A vector is just a special case of a matrix in which one of the dimensions is equal to \(1\). An \(n \times 1\) matrix is a column vector; a \(1 \times m\) matrix is a row vector. The components of a vector are usually only labeled with one index. A unit vector has one element equal to \(1\) and the others equal to zero (it is the same as one row or column of an identity matrix). We can extend the idea further to say that a single number is a matrix (or vector) of dimension \(1 \times 1\).

## Matrix Algebra

    
- Two matrices with the same dimensions may be added or subtracted by adding or subtracting the elements occupying the same position in each matrix. e.g.

\[A = \begin{pmatrix} 1 & 0 & 2 \\ 2 & 2 &1 \\ 3 & 2 & 0 \end{pmatrix} \label{8.3}\]

\[B = \begin{pmatrix} 2 & 0 & -2 \\ 1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix} \label{8.4}\]

\[A + B = \begin{pmatrix} 3 & 0 & 0 \\ 3 & 2 & 2 \\ 4 & 1 & 0 \end{pmatrix} \label{8.5}\]

\[A - B = \begin{pmatrix} -1 & 0 & 4 \\ 1 & 2 & 0 \\ 2 & 3 & 0 \end{pmatrix} \label{8.6}\]

    
- A matrix may be multiplied by a constant by multiplying each element by the constant.

\[4B = \left(\begin{array}{ccc} 8 & 0 & -8 \\ 4 & 0 & 4 \\ 4 & -4 & 0 \end{array}\right) \label{8.7}\]

\[3A = \left(\begin{array}{ccc} 3 & 0 & 6 \\ 6 & 6 & 3 \\ 9 & 6 & 0 \end{array}\right) \label{8.8}\]

    
- Two matrices may be multiplied together provided that the number of columns of the first matrix is the same as the number of rows of the second matrix i.e. an \(n \times m\) matrix may be multiplied by an \(m \times l\) matrix. The resulting matrix will have dimensions \(n \times l\). To find the element \(a_{ij}\) in the product matrix, we take the dot product of row \(i\) of the first matrix and column \(j\) of the second matrix (i.e. we multiply consecutive elements together from row \(i\) of the first matrix and column \(j\) of the second matrix and add them together i.e. \(c_{ij}\) = \(\Sigma_k\) \(a_{ik}\)\(b_{jk}\) e.g. in the \(3 \times 3\) matrices \(A\) and \(B\) used in the above examples, the first element in the product matrix \(C = AB\) is \(c_{11}\) = \(a_{11}\)\(b_{11}\) + \(a_{12}\)\(b_{21}\) + \(a_{13}\)\(b_{31}\)

\[AB = \begin{pmatrix} 1 & 0 & 2 \\ 2 & 2 & 1 \\ 3 & 2 & 0 \end{pmatrix} \begin{pmatrix} 2 & 0 & -2 \\ 1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix} = \begin{pmatrix} 4 & -2 & -2 \\ 7 & -1 & -2 \\ 8 & 0 & -4 \end{pmatrix} \label{8.9}\]

An example of a matrix multiplying a vector is

\[A\textbf{v} = \begin{pmatrix} 1 & 0 & 2 \\ 2 & 2 & 1 \\ 3 & 2 & 0 \end{pmatrix} \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} = \begin{pmatrix} 7 \\ 9 \\ 7 \end{pmatrix} \label{8.10}\]

Matrix multiplication is not generally commutative, a property that mirrors the behavior found earlier for symmetry operations within a point group.

## Direct Products

The direct product of two matrices (given the symbol \(\otimes\)) is a special type of matrix product that generates a matrix of higher dimensionality if both matrices have dimension greater than one. The easiest way to demonstrate how to construct a direct product of two matrices \(A\) and \(B\) is by an example:

\[ \begin{align} A \otimes B &= \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix} \otimes \begin{pmatrix} b_{11} & b_{12} \\ b_{21} & b_{22} \end{pmatrix} \\[4pt] &= \begin{pmatrix} a_{11}B & a_{12}B \\ a_{21}B & a_{22}B \end{pmatrix} \\[4pt] &= \begin{pmatrix} a_{11}b_{11} & a_{11}b_{12} & a_{12}b_{11} & a_{12}b_{12} \\ a_{11}b_{21} & a_{11}b_{22} & a_{12}b_{21} & a_{12}b_{22} \\ a_{21}b_{11} & a_{21}b_{12} & a_{22}b_{11} & a_{22}b_{21} \\ a_{21}b_{21} & a_{21}b_{22} & a_{22}b_{21} & a_{22}b_{22} \end{pmatrix} \label{8.11} \end{align} \]

Though this may seem like a somewhat strange operation to carry out, direct products crop up a great deal in group theory.

## Inverse Matrices and Determinants

If two square matrices \(A\) and \(B\) multiply together to give the identity matrix I (i.e. \(AB = I\)) then \(B\) is said to be the inverse of \(A\) (written \(A^{-1}\)). If \(B\) is the inverse of \(A\) then \(A\) is also the inverse of \(B\). Recall that one of the conditions imposed upon the symmetry operations in a group is that each operation must have an inverse. It follows by analogy that any matrices we use to represent symmetry elements must also have inverses. It turns out that a square matrix only has an inverse if its determinant is non-zero. For this reason (and others which will become apparent later on when we need to solve equations involving matrices) we need to learn a little about matrix determinants and their properties.

For every square matrix, there is a unique function of all the elements that yields a single number called the determinant. Initially it probably won’t be particularly obvious why this number should be useful, but matrix determinants are of great importance both in pure mathematics and in a number of areas of science. Historically, determinants were actually around before matrices. They arose originally as a property of a system of linear equations that ‘determined’ whether the system had a unique solution. As we shall see later, when such a system of equations is recast as a matrix equation this property carries over into the matrix determinant.

There are two different definitions of a determinant, one geometric and one algebraic. In the geometric interpretation, we consider the numbers across each row of an \(n \times n\) matrix as coordinates in \(n\)-dimensional space. In a one-dimensional matrix (i.e. a number), there is only one coordinate, and the determinant can be interpreted as the (signed) length of a vector from the origin to this point. For a \(2 \times 2\) matrix we have two coordinates in a plane, and the determinant is the (signed) area of the parallelogram that includes these two points and the origin. For a \(3 \times 3\) matrix the determinant is the (signed) volume of the parallelepiped that includes the three points (in three-dimensional space) defined by the matrix and the origin. This is illustrated below. The idea extends up to higher dimensions in a similar way. In some sense then, the determinant is therefore related to the size of a matrix.

The algebraic definition of the determinant of an \(nxn\) matrix is a sum over all the possible products (permutations) of n elements taken from different rows and columns. The number of terms in the sum is \(n!\), the number of possible permutations of \(n\) values (i.e. \(2\) for a \(2 \times 2\) matrix, \(6\) for a \(3 \times 3\) matrix etc). Each term in the sum is given a positive or a negative sign depending on whether the number of permutation inversions in the product is even or odd. A permutation inversion is just a pair of elements that are out of order when described by their indices. For example, for a set of four elements \(\begin{pmatrix} a_1, a_2, a_3, a_4 \end{pmatrix}\), the permutation \(a_1 a_2 a_3 a_4\) has all the elements in their correct order (i.e. in order of increasing index). However, the permutation \(a_2 a_4 a_1 a_3\) contains the permutation inversions \(a_2 a_1\), \(a_4 a_1\), \(a_4 a_3\).

For example, for a two-dimensional matrix

\[\begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix} \label{8.12}\]

where the subscripts label the row and column positions of the elements, there are \(2\) possible products/permutations involving elements from different rows and column, \(a_{11}\)\(a_{22}\) and \(a_{12}\)\(a_{21}\). In the second term, there is a permutation inversion involving the column indices \(2\) and \(1\) (permutation inversions involving the row and column indices should be looked for separately) so this term takes a negative sign, and the determinant is \(a_{11}\)\(a_{22}\) - \(a_{12}\)\(a_{21}\).

For a \(3 \times 3\) matrix

\[\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix} \label{8.13}\]

the possible combinations of elements from different rows and columns, together with the sign from the number of permutations required to put their indices in numerical order are:

\[\begin{array}{rl}a_{11} a_{22} a_{33} & (0 \: \text{inversions}) \\ -a_{11} a_{23} a_{32} & (1 \: \text{inversion -} \: 3>2 \: \text{in the column indices}) \\ -a_{12} a_{21} a_{33} & (1 \: \text{inversion -} \: 2>1 \: \text{in the column indices}) \\ a_{12} a_{23} a_{31} & (2 \: \text{inversions -} \: 2>1 \: \text{and} \: 3>1 \: \text{in the column indices}) \\ a_{13} a_{21} a_{32} & (2 \: \text{inversions -} \: 3>1 \: \text{and} \: 3>2 \: \text{in the column indices}) \\ -a_{13} a_{22} a_{31} & (3 \: \text{inversions -} \: 3>2, 3>1, \: \text{and} \: 2>1 \: \text{in the column indices}) \end{array} \label{8.14}\]

and the determinant is simply the sum of these terms.

This may all seem a little complicated, but in practice there is a fairly systematic procedure for calculating determinants. The determinant of a matrix \(A\) is usually written det(\(A\)) or |\(a\)|.

For a \(2 \times 2\) matrix

\[A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}; det(A) = |A| = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc \label{8.15}\]

For a \(3 \times 3\) matrix

\[B = \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix}; det(B) = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix} \label{8.16}\]

For a \(4x4\) matrix

\[C = \begin{pmatrix} a & b & c & d \\ e & f & g & h \\ i & j & k & l \\ m & n & o & p \end{pmatrix}; det(C) = a\begin{vmatrix} f & g & h \\ j & k & l \\ n & o & p \end{vmatrix} - b\begin{vmatrix} e & g & h \\ i & k & l \\ m & o & p \end{vmatrix} + c\begin{vmatrix} e & f & h \\ i & j & l \\ m & n & p \end{vmatrix} - d\begin{vmatrix} e & f & g \\ i & j & k \\ m & n & o \end{vmatrix} \label{8.17}\]

and so on in higher dimensions. Note that the submatrices in the \(3 \times 3\) example above are just the matrices formed from the original matrix \(B\) that don’t include any elements from the same row or column as the premultiplying factors from the first row.

Matrix determinants have a number of important properties:

    
- The determinant of the identity matrix is \(1\).

\[e.g. \begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} = \begin{vmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{vmatrix} = 1 \label{8.18}\]

    
- The determinant of a matrix is the same as the determinant of its transpose i.e. det(\(a\)) = det(\(A^{T}\))

\[e.g. \begin{vmatrix} a & b \\ c & d \end{vmatrix} = \begin{vmatrix} a & c \\ b & d \end{vmatrix} \label{8.19}\]

    
- The determinant changes sign when any two rows or any two columns are interchanged

\[e.g. \begin{vmatrix} a & b \\ c & d \end{vmatrix} = -\begin{vmatrix} b & a \\ d & c \end{vmatrix} = -\begin{vmatrix} c & d \\ a & b \end{vmatrix} = \begin{vmatrix} d & c \\ b & a \end{vmatrix} \label{8.20}\]

    
- The determinant is zero if any row or column is entirely zero, or if any two rows or columns are equal or a multiple of one another.

\[e.g. \begin{vmatrix} 1 & 2 \\ 0 & 0 \end{vmatrix} = 0, \begin{vmatrix} 1 & 2 \\ 2 & 4 \end{vmatrix} = 0 \label{8.21}\]

    
- The determinant is unchanged by adding any linear combination of rows (or columns) to another row (or column).
    
- The determinant of the product of two matrices is the same as the product of the determinants of the two matrices i.e. det(\(AB\)) = det(\(A\))det(\(B\)).

The requirement that in order for a matrix to have an inverse it must have a non-zero determinant follows from property vi). As mentioned previously, the product of a matrix and its inverse yields the identity matrix I. We therefore have:

\[\begin{array}{rcl} det(A^{-1} A) = det(A^{-1}) det(A) & = & det(I) \\ det(A^{-1}) & = & det(I)/det(A) = 1/det(A) \end{array} \label{8.22}\]

It follows that a matrix \(A\) can only have an inverse if its determinant is non-zero, otherwise the determinant of its inverse would be undefined.


## 32.9: Series and Limits
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.09%3A_Series_and_Limits

## Maclaurin Series

A function \(f(x)\) can be expressed as a series in powers of \(x\) as long as \(f(x)\) and all its derivatives are finite at \(x=0\). For example, we will prove shortly that the function \(f(x) = \dfrac{1}{1-x}\) can be expressed as the following infinite sum:

\[\label{eq1}\dfrac{1}{1-x}=1+x+x^2+x^3+x^4 + \ldots  \]

We can write this statement in this more elegant way:

\[\label{eq2}\dfrac{1}{1-x}=\displaystyle\sum_{n=0}^{\infty} x^{n}  \]

If you are not familiar with this notation, the right side of the equation reads “sum from \(n=0\) to \(n=\infty\) of \(x^n.\)” When \(n=0\), \(x^n = 1\), when \(n=1\), \(x^n = x\), when \(n=2\), \(x^n = x^2\), etc (compare with Equation \ref{eq1}). The term “series in powers of \(x\)” means a sum in which each summand is a power of the variable \(x\). Note that the number 1 is a power of \(x\) as well (\(x^0=1\)). Also, note that both Equations \ref{eq1} and \ref{eq2} are exact, they are not approximations.

Similarly, we will see shortly that the function \(e^x\) can be expressed as another infinite sum in powers of \(x\) (i.e. a Maclaurin series) as:

\[\label{expfunction}e^x=1+x+\dfrac{1}{2} x^2+\dfrac{1}{6}x^3+\dfrac{1}{24}x^4 + \ldots   \]

Or, more elegantly:

\[\label{expfunction2}e^x=\displaystyle\sum_{n=0}^{\infty}\dfrac{1}{n!} x^{n}  \]

where \(n!\) is read “n factorial” and represents the product \(1\times 2\times 3...\times n\). If you are not familiar with factorials, be sure you understand why \(4! = 24\). Also, remember that by definition \(0! = 1\), not zero.

At this point you should have two questions: 1) how do I construct the Maclaurin series of a given function, and 2) why on earth would I want to do this if \(\dfrac{1}{1-x}\) and \(e^x\) are fine-looking functions as they are. The answer to the first question is easy, and although you should know this from your calculus classes we will review it again in a moment. The answer to the second question is trickier, and it is what most students find confusing about this topic. We will discuss different examples that aim to show a variety of situations in which expressing functions in this way is helpful.

## How to obtain the Maclaurin Series of a Function

In general, a well-behaved function (\(f(x)\) and all its derivatives are finite at \(x=0\)) will be expressed as an infinite sum of powers of \(x\) like this:

\[\label{eq3}f(x)=\displaystyle\sum_{n=0}^{\infty}a_n x^{n}=a_0+a_1 x + a_2 x^2 + \ldots + a_n x^n  \]

Be sure you understand why the two expressions in Equation \ref{eq3} are identical ways of expressing an infinite sum. The terms \(a_n\) are called the coefficients, and are constants (that is, they are NOT functions of \(x\)). If you end up with the variable \(x\) in one of your coefficients go back and check what you did wrong! For example, in the case of \(e^x\) (Equation \ref{expfunction}), \(a_0 =1, a_1=1, a_2 = 1/2, a_3=1/6, etc\). In the example of Equation \ref{eq1}, all the coefficients equal 1. We just saw that two very different functions can be expressed using the same set of functions (the powers of \(x\)). What makes \(\dfrac{1}{1-x}\) different from \(e^x\) are the coefficients \(a_n\). As we will see shortly, the coefficients can be negative, positive, or zero.

How do we calculate the coefficients? Each coefficient is calculated as:

\[\label{series:coefficients}a_n=\dfrac{1}{n!} \left( \dfrac{d^n f(x)}{dx^n} \right)_0  \]

That is, the \(n\)-th coefficient equals one over the factorial of \(n\) multiplied by the \(n\)-th derivative of the function \(f(x)\) evaluated at zero. For example, if we want to calculate \(a_2\) for the function \(f(x)=\dfrac{1}{1-x}\), we need to get the second derivative of \(f(x)\), evaluate it at \(x=0\), and divide the result by \(2!\). Do it yourself and verify that \(a_2=1\). In the case of \(a_0\) we need the zeroth-order derivative, which equals the function itself (that is, \(a_0 = f(0)\), because \(\dfrac{1}{0!}=1\)). It is important to stress that although the derivatives are usually functions of \(x\), the coefficients are constants because they are expressed in terms of the derivatives evaluated at \(x=0\).

Note that in order to obtain a Maclaurin series we evaluate the function and its derivatives at \(x=0\). This procedure is also called the expansion of the function around (or about) zero. We can expand functions around other numbers, and these series are called Taylor series (see Section 3).

##### Example \(\PageIndex{1}\)

Obtain the Maclaurin series of \(sin(x)\).

###### Solution

We need to obtain all the coefficients (\(a_0, a_1...etc\)). Because there are infinitely many coefficients, we will calculate a few and we will find a general pattern to express the rest. We will need several derivatives of \(sin(x)\), so let’s make a table:

     | 
        

             | \(n\)
             | \(\dfrac{d^n f(x)}{dx^n}\)
             | \(\left( \dfrac{d^n f(x)}{dx^n} \right)_0\)
        
    
    
        

             | 0
             | \(\sin (x)\)
             | 0
        
        

             | 1
             | \(\cos (x)\)
             | 1
        
        

             | 2
             | \(-\sin (x)\)
             | 0
        
        

             | 3
             | \(-\cos (x)\)
             | -1
        
        

             | 4
             | \(\sin (x)\)
             | 0
        
        

             | 5
             | \(\cos (x)\)
             | 1
        
    

Remember that each coefficient equals \(\left( \dfrac{d^n f(x)}{dx^n} \right)_0\) divided by \(n!\), therefore:

     | 
        

             | \(n\)
             | \(n!\)
             | \(a_n\)
        
    
    
        

             | 0
             | 1
             | 0
        
        

             | 1
             | 1
             | 1
        
        

             | 2
             | 2
             | 0
        
        

             | 3
             | \(6\)
             | \(-\dfrac{1}{6}\)
        
        

             | 4
             | \(24\)
             | 0
        
        

             | 5
             | \(120\)
             | \(\dfrac{1}{120}\)
        
    

This is enough information to see the pattern (you can go to higher values of \(n\) if you don’t see it yet):

    
- the coefficients for even values of \(n\) equal zero.
    
- the coefficients for \(n = 1, 5, 9, 13,...\) equal \(1/n!\)
    
- the coefficients for \(n = 3, 7, 11, 15,...\) equal \(-1/n!\).

Recall that the general expression for a Maclaurin series is \(a_0+a_1 x + a_2 x^2...a_n x^n\), and replace \(a_0...a_n\) by the coefficients we just found:

\[\displaystyle{\color{Maroon}\sin (x) = x - \dfrac{1}{3!} x^3+ \dfrac{1}{5!} x^5 -\dfrac{1}{7!} x^7...} \nonumber \]

This is a correct way of writing the series, but in the next example we will see how to write it more elegantly as a sum.

##### Example \(\PageIndex{2}\)

Express the Maclaurin series of \(\sin (x)\) as a sum.

###### Solution

In the previous example we found that:

\[\label{series:sin}\sin (x) = x - \dfrac{1}{3!} x^3+ \dfrac{1}{5!} x^5 -\dfrac{1}{7!} x^7...  \]

We want to express this as a sum:

\[\displaystyle\sum_{n=0}^{\infty}a_n x^{n} \nonumber \]

The key here is to express the coefficients \(a_n\) in terms of \(n\). We just concluded that 1) the coefficients for even values of \(n\) equal zero, 2) the coefficients for \(n = 1, 5, 9, 13,...\) equal \(1/n!\) and 3) the coefficients for \(n = 3, 7, 11,...\) equal \(-1/n!\). How do we put all this information together in a unique expression? Here are three possible (and equally good) answers:

    
- \(\displaystyle{\color{Maroon}\sin (x)=\displaystyle\sum_{n=0}^{\infty} \left( -1 \right) ^n \dfrac{1}{(2n+1)!} x^{2n+1}}\)
    
- \(\displaystyle{\color{Maroon}\sin (x)=\displaystyle\sum_{n=1}^{\infty} \left( -1 \right) ^{(n+1)} \dfrac{1}{(2n-1)!} x^{2n-1}}\)
    
- \(\displaystyle{\color{Maroon}\sin (x)=\displaystyle\sum_{n=0}^{\infty} cos(n \pi) \dfrac{1}{(2n+1)!} x^{2n+1}}\)

This may look impossibly hard to figure out, but let me share a few tricks with you. First, we notice that the sign in Equation \ref{series:sin} alternates, starting with a “+”. A mathematical way of doing this is with a term \((-1)^n\) if your sum starts with \(n=0\), or \((-1)^{(n+1)}\) if you sum starts with \(n=1\). Note that \(\cos (n \pi)\) does the same trick.

     | 
        

             | \(n\)
             | \((-1)^n\)
             | \((-1)^{n+1}\)
             | \(\cos (n \pi)\)
        
    
    
        

             | 0
             | 1
             | -1
             | 1
        
        

             | 1
             | -1
             | 1
             | -1
        
        

             | 2
             | 1
             | -1
             | 1
        
        

             | 3
             | -1
             | 1
             | -1
        
    

We have the correct sign for each term, but we need to generate the numbers \(1, \dfrac{1}{3!}, \dfrac{1}{5!}, \dfrac{1}{7!},...\) Notice that the number “1” can be expressed as \(\dfrac{1}{1!}\). To do this, we introduce the second trick of the day: we will use the expression \(2n+1\) to generate odd numbers (if you start your sum with \(n=0\)) or \(2n-1\) (if you start at \(n=1\)). Therefore, the expression \(\dfrac{1}{(2n+1)!}\) gives \(1, \dfrac{1}{3!}, \dfrac{1}{5!}, \dfrac{1}{7!},...\), which is what we need in the first and third examples (when the sum starts at zero).

Lastly, we need to use only odd powers of \(x\). The expression \(x^{(2n+1)}\) generates the terms \(x, x^3, x^5...\) when you start at \(n=0\), and \(x^{(2n-1)}\) achieves the same when you start your series at \(n=1\).

Confused about writing sums using the sum operator \((\sum)\)? This video will help: http://tinyurl.com/lvwd36q

Need help? The links below contain solved examples.

External links:

Finding the maclaurin series of a function I: http://patrickjmt.com/taylor-and-maclaurin-series-example-1/

Finding the maclaurin series of a function II: http://www.youtube.com/watch?v= dp2ovDuWhro 

Finding the maclaurin series of a function III: http://www.youtube.com/watch?v= WWe7pZjc4s8

## Graphical Representation

From Equation \(\ref{eq3}\) and the examples we discussed above, it should be clear at this point that any function whose derivatives are finite at \(x=0\) can be expressed by using the same set of functions: the powers of \(x\). We will call these functions the basis set. A basis set is a collection of linearly independent functions that can represent other functions when used in a linear combination.

Figure \(\PageIndex{1}\): Some of the functions of the basis set for a Maclaurin expansion (CC BY-NC-SA; Marcia Levitus)

Figure \(\PageIndex{1}\) is a graphic representation of the first four functions of this basis set. To be fair, the first function of the set is \(x^0=1\), so these would be the second, third, fourth and fifth. The full basis set is of course infinite in length. If we mix all the functions of the set with equal weights (we put the same amount of \(x^2\) than we put \(x^{245}\) or \(x^{0}\)), we obtain \((1-x)^{-1}\) (Equation \ref{eq1}. If we use only the odd terms, alternate the sign starting with a ‘+’, and weigh each term less and less using the expression \(1/(2n-1)!\) for the \(n-th\) term, we obtain \(\sin{x}\) (Equation \ref{series:sin}). This is illustrated in Figure \(\PageIndex{2}\), where we multiply the even powers of \(x\) by zero, and use different weights for the rest. Note that the ‘etcetera’ is crucial, as we would need to include an infinite number of functions to obtain the function \(\sin{x}\) exactly.

Figure \(\PageIndex{2}\): Construction of \(\sin x\) using the powers of \(x\) as the basis set. (CC BY-NC-SA; Marcia Levitus)

Although we need an infinite number of terms to express a function exactly (unless the function is a polynomial, of course), in many cases we will observe that the weight (the coefficient) of each power of \(x\) gets smaller and smaller as we increase the power. For example, in the case of \(\sin{x}\), the contribution of \(x^3\) is \(1/6 th\) of the contribution of \(x\) (in absolute terms), and the contribution of \(x^5\) is \(1/120 th\). This tells you that the first terms are much more important than the rest, although all are needed if we want the sum to represent \(\sin{x}\) exactly. What if we are happy with a ‘pretty good’ approximation of \(\sin{x}\)? Let’s see what happens if we use up to \(x^3\) and drop the higher terms. The result is plotted in blue in Figure \(\PageIndex{3}\) together with \(\sin{x}\) in red. We can see that the function \(x-1/6 x^3\) is a very good approximation of \(\sin{x}\) as long as we stay close to \(x=0\). As we move further away from the origin the approximation gets worse and worse, and we would need to include higher powers of \(x\) to get it better. This should be clear from eq. [series:sin], since the terms \(x^n\) get smaller and smaller with increasing \(n\) if \(x\) is a small number. Therefore, if \(x\) is small, we could write \(\sin (x) \approx x - \dfrac{1}{3!} x^3\), where the symbol \(\approx\) means approximately equal.

Figure \(\PageIndex{3}\): Approximation of \(\sin{x}\) up to the third power of \(x\). The curve in blue is the function \(x-1/6 x^3\), and the curve in red is \(\sin{x}\) (CC BY-NC-SA; Marcia Levitus)

But why stopping at \(n=3\) and not \(n=1\) or 5? The above argument suggests that the function \(x\) might be a good approximation of \(\sin{x}\) around \(x=0\), when the term \(x^3\) is much smaller than the term \(x\). This is in fact this is the case, as shown in Figure \(\PageIndex{4}\).

We have seen that we can get good approximations of a function by truncating the series (i.e. not using the infinite terms). Students usually get frustrated and want to know how many terms are ‘correct’. It takes a little bit of practice to realize there is no universal answer to this question. We would need some context to analyze how good of an approximation we are happy with. For example, are we satisfied with the small error we see at \(x= 0.5\) in Figure \(\PageIndex{4}\)? It all depends on the context. Maybe we are performing experiments where we have other sources of error that are much worse than this, so using an extra term will not improve the overall situation anyway. Maybe we are performing very precise experiments where this difference is significant. As you see, discussing how many terms are needed in an approximation out of context is not very useful. We will discuss this particular approximation when we learn about second order differential equations and analyze the problem of the pendulum, so hopefully things will make more sense then.

Figure \(\PageIndex{4}\): Approximation of \(\sin{x}\) up to the first power of \(x\). The curve in blue is the function \(x\), and the curve in red is \(\sin{x}\) (CC BY-NC-SA; Marcia Levitus)

## Linear Approximations

If you take a look at Equation \(3.1.5\) you will see that we can always approximate a function as \(a_0+a_1x\) as long as \(x\) is small. When we say ‘any function’ we of course imply that the function and all its derivatives need to be finite at \(x=0\). Looking at the definitions of the coefficients, we can write:

\[\label{eq1} f (x) \approx f(0) +f'(0)x  \]

We call this a linear approximation because Equation \ref{eq1} is the equation of a straight line. The slope of this line is \(f'(0)\) and the \(y\)-intercept is \(f(0)\).

A fair question at this point is ‘why are we even talking about approximations?’ What is so complicated about the functions \(\sin{x}\), \(e^x\) or \(\ln{(x+1)}\) that we need to look for an approximation? Are we getting too lazy? To illustrate this issue, let’s consider the problem of the pendulum, which we will solve in detail in the chapter devoted to differential equations. The problem is illustrated in Figure \(\PageIndex{1}\), and those of you who took a physics course will recognize the equation below, which represents the law of motion of a simple pendulum. The second derivative refers to the acceleration, and the \(\sin \theta\) term is due to the component of the net force along the direction of motion. We will discuss this in more detail later in this semester, so for now just accept the fact that, for this system, Newton’s law can be written as:

\[\frac{d^2\theta(t)}{dt^2}+\frac{g}{l} \sin{\theta(t)}=0 \nonumber \]

Figure \(\PageIndex{1}\): A rigid pendulum with massless and inextensible cord of length \(l\). The motion is assumed to occur in two dimensions, and the friction is assumed to be negligible. The mass of the object is \(m\), and \(g\) is the acceleration due to gravity. (CC BY-NC-SA; Marcia Levitus)

This equation should be easy to solve, right? It has only a few terms, nothing too fancy other than an innocent sine function...How difficult can it be to obtain \(\theta(t)\)? Unfortunately, this differential equation does not have an analytical solution! An analytical solution means that the solution can be expressed in terms of a finite number of elementary functions (such as sine, cosine, exponentials, etc). Differential equations are sometimes deceiving in this way: they look simple, but they might be incredibly hard to solve, or even impossible! The fact that we cannot write down an analytical solution does not mean there is no solution to the problem. You can swing a pendulum and measure \(\theta(t)\) and create a table of numbers, and in principle you can be as precise as you want to be. Yet, you will not be able to create a function that reflects your numeric results. We will see that we can solve equations like this numerically, but not analytically. Disappointing, isn’t it? Well... don’t be. A lot of what we know about molecules and chemical reactions came from the work of physical chemists, who know how to solve problems using numerical methods. The fact that we cannot obtain an analytical expression that describes a particular physical or chemical system does not mean we cannot solve the problem numerically and learn a lot anyway!

But what if we are interested in small displacements only (that is, the pendulum swings close to the vertical axis at all times)? In this case, \(\theta<<1\), and as we saw \(\sin{\theta}\approx\theta\) (see Figure \(3.1.4\)). If this is the case, we have now:

\[\frac{d^2\theta(t)}{dt^2}+\frac{g}{l} \theta(t)=0 \nonumber \]

As it turns out, and as we will see in Chapter 2, in this case it is very easy to obtain the solution we are looking for:

\[\theta(t)=\theta(t=0)\cos \left((\frac{g}{l})^{1/2}t \right) \nonumber \]

This solution is the familiar ‘back and forth’ oscillatory motion of the pendulum you are familiar with. What you might have not known until today is that this solution assumes \(\sin{\theta}\approx\theta\) and is therefore valid only if \(\theta<<1\)!

There are lots of ‘hidden’ linear approximations in the equations you have learned in your physics and chemistry courses. You may recall your teachers telling you that a give equation is valid only at low concentrations, or low pressures, or low... you hopefully get the point. A pendulum is of course not particularly interesting when it comes to chemistry, but as we will see through many examples during the semester, oscillations, generally speaking, are. The example below illustrates the use of series to a problem involving diatomic molecules, but before discussing it we need to provide some background.

The vibrations of a diatomic molecule are often modeled in terms of the so-called Morse potential. This equation does not provide an exact description of the vibrations of the molecule under any condition, but it does a pretty good job for many purposes.

\[\label{morse}V(R)=D_e\left(1-e^{-k(R-R_e)}\right)^2  \]

Here, \(R\) is the distance between the nuclei of the two atoms, \(R_e\) is the distance at equilibrium (i.e. the equilibrium bond length), \(D_e\) is the dissociation energy of the molecule, \(k\) is a constant that measures the strength of the bond, and \(V\) is the potential energy. Note that \(R_e\) is the distance at which the potential energy is a minimum, and that is why we call this the equilibrium distance. We would need to apply energy to separate the atoms even more, or to push them closer (Figure \(\PageIndex{2}\)).

At room temperature, there is enough thermal energy to induce small vibrations that displace the atoms from their equilibrium positions, but for stable molecules, the displacement is very small: \(R-R_e\rightarrow0\). In the next example we will prove that under these conditions, the potential looks like a parabola, or in mathematical terms, \(V(R)\) is proportional to the square of the displacement. This type of potential is called a ’harmonic potential’. A vibration is said to be simple harmonic if the potential is proportional to the square of the displacement (as in the simple spring problems you may have studied in physics).

Figure \(\PageIndex{2}\): The Morse potential (CC BY-NC-SA; Marcia Levitus)

##### Example \(\PageIndex{1}\)

Expand the Morse potential as a power series and prove that the vibrations of the molecule are approximately simple harmonic if the displacement \(R-R_e\) is small.

###### Solution

The relevant variable in this problem is the displacement \(R-R_e\), not the actual distance \(R\). Let’s call the displacement \(R-R_e=x\), and let’s rewrite Equation \ref{morse} as

\[\label{morse2}V(R)=D_e\left(1-e^{-kx}\right)^2  \]

The goal is to prove that \(V(R) =cx^2\) (i.e. the potential is proportional to the square of the displacement) when \(x\rightarrow0\). The constant \(c\) is the proportionality constant. We can approach this in two different ways. One option is to expand the function shown in Equation \ref{morse2} around zero. This would be correct, but it but involve some unnecessary work. The variable \(x\) appears only in the exponential term, so a simpler option is to expand the exponential function, and plug the result of this expansion back in Equation \ref{morse2}. Let’s see how this works:

We want to expand \(e^{-kx}\) as \(a_0+a_1 x + a_2 x^2...a_n x^n\), and we know that the coefficients are \(a_n=\frac{1}{n!} \left( \frac{d^n f(x)}{dx^n} \right)_0.\)

The coefficient \(a_0\) is \(f(0)=1\). The first three derivatives of \(f(x)=e^{-kx}\) are

    
- \(f'(x)=-ke^{-kx}\)
    
- \(f''(x)=k^2e^{-kx}\)
    
- \(f'''(x)=-k^3e^{-kx}\)

When evaluated at \(x=0\) we obtain, \(-k, k^2, -k^3...\)

and therefore \(a_n=\frac{(-1)^n k^n}{n!}\) for \(n=0, 1, 2...\).

Therefore,

\[e^{-kx}=1-kx+k^2x^2/2!-k^3x^3/3!+k^4x^4/4!... \nonumber \]

and

\[1-e^{-kx}=+kx-k^2x^2/2!+k^3x^3/3!-k^4x^4/4!... \nonumber \]

From the last result, when \(x<<1\), we know that the terms in \(x^2, x^3...\) will be increasingly smaller, so \(1-e^{-kx}\approx kx\) and \((1-e^{-kx})^2\approx k^2x^2\).

Plugging this result in Equation \ref{morse2} we obtain \(V(R) \approx D_e k^2 x^2\), so we demonstrated that the potential is proportional to the square of the displacement when the displacement is small (the proportionality constant is \(D_e k^2\)). Therefore, stable diatomic molecules at room temperatures behave pretty much like a spring! (Don’t take this too literally. As we will discuss later, microscopic springs do not behave like macroscopic springs at all).

## Taylor Series

Before discussing more applications of Maclaurin series, let’s expand our discussion to the more general case where we expand a function around values different from zero. Let’s say that we want to expand a function around the number \(h\). If \(h=0\), we call the series a Maclaurin series, and if \(h\neq0\) we call the series a Taylor series. Because Maclaurin series are a special case of the more general case, we can call all the series Taylor series and omit the distinction. The following is true for a function \(f(x)\) as long as the function and all its derivatives are finite at \(h\):

\[\label{taylor} f(x)=a_0 + a_1(x-h)+a_2(x-h)^2+...+a_n(x-h)^n = \displaystyle\sum_{n=0}^{\infty}a_n(x-h)^n  \]

The coefficients are calculated as

\[\label{taylorcoeff} a_n=\frac{1}{n!}\left( \frac{d^n f}{dx^n}\right)_h  \]

Notice that instead of evaluating the function and its derivatives at \(x=0\) we now evaluate them at \(x=h\), and that the basis set is now \(1, (x-h), (x-h)^2,...,(x-h)^n\) instead of \(1, x, x^2,...,x^n\). A Taylor series will be a good approximation of the function at values of \(x\) close to \(h\), in the same way Maclaurin series provide good approximations close to zero.

To see how this works let’s go back to the exponential function. Recall that the Maclaurin expansion of \(e^x\) is shown in Equation \(3.1.3\). We know what happens if we expand around zero, so to practice, let’s expand around \(h=1\). The coefficient \(a_0\) is \(f(1)= e^1=e\). All the derivatives are \(e^x\), so \(f'(1)=f''(1)=f'''(1)...=e.\) Therefore, \(a_n=\frac{e}{n!}\) and the series is therefore

\[\label{taylorexp} e\left[ 1+(x-1)+\frac{1}{2}(x-1)^2+\frac{1}{6}(x-1)^3+... \right]=\displaystyle\sum_{n=0}^{\infty}\frac{e}{n!}(x-1)^n  \]

We can use the same arguments we used before to conclude that \(e^x\approx ex\) if \(x\approx 1\). If \(x\approx 1\), \((x-1)\approx 0\), and the terms \((x-1)^2, (x-1)^3\) will be smaller and smaller and will contribute less and less to the sum. Therefore,

\[e^x \approx e \left[ 1+(x-1) \right]=ex. \nonumber \]

This is the equation of a straight line with slope \(e\) and \(y\)-intercept 0. In fact, from Equation \(3.1.7\) we can see that all functions will look linear at values close to \(h\). This is illustrated in Figure \(\PageIndex{1}\), which shows the exponential function (red) together with the functions \(1+x\) (magenta) and \(ex\) (blue). Not surprisingly, the function \(1+x\) provides a good approximation of \(e^x\) at values close to zero (see Equation \(3.1.3\)) and the function \(ex\) provides a good approximation around \(x=1\) (Equation \ref{taylorexp}).

Figure \(\PageIndex{1}\): Two linear approximations of the exponential function. The function \(e^x\) is plotted in red together with the function \(y = 1+x\) (magenta) and \(y=ex\) (blue). (CC BY-NC-SA; Marcia Levitus)

##### Example \(\PageIndex{1}\):

Expand \(f(x)=\ln{x}\) about \(x=1\)

###### Solution

\[f(x)=a_0 + a_1(x-h)+a_2(x-h)^2+...+a_n(x-h)^n, a_n=\frac{1}{n!}\left( \frac{d^n f}{dx^n}\right)_h \nonumber \]

\[a_0=f(1)=\ln(1)=0 \nonumber \]

The derivatives of \(\ln{x}\) are:

\[f'(x) = 1/x, f''(x)=-1/x^2, f'''(x) = 2/x^3, f^{(4)}(x)=-6/x^4, f^{(5)}(x)=24/x^5... \nonumber \]

and therefore,

\[f'(1) = 1, f''(1)=-1, f'''(1) = 2, f^{(4)}(1)=-6, f^{(5)}(1)=24.... \nonumber \]

To calculate the coefficients, we need to divide by \(n!\):

    
- \(a_1=f'(1)/1!=1\)
    
- \(a_2=f''(1)/2!=-1/2\)
    
- \(a_3=f'''(1)/3!=2/3!=1/3\)
    
- \(a_4=f^{(4)}(1)/4!=-6/4!=-1/4\)
    
- \(a_n=(-1)^{n+1}/n\)

The series is therefore:

\[f(x)=0 + 1(x-1)-1/2 (x-1)^2+1/3 (x-1)^3...=\displaystyle{\color{Maroon}\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}(x-1)^{n}} \nonumber \]

Note that we start the sum at \(n=1\) because \(a_0=0\), so the term for \(n=0\) does not have any contribution.

Need help? The links below contain solved examples.

External links:

Finding the Taylor series of a function I: http://patrickjmt.com/taylor-and-maclaurin-series-example-2/

## Other Applications of Mclaurin and Taylor series

So far we have discussed how we can use power series to approximate more complex functions around a particular value. This is very common in physical chemistry, and you will apply it frequently in future courses. There are other useful applications of Taylor series in the physical sciences. Sometimes, we may use relationships to derive equations or prove relationships. Example \(\PageIndex{1}\) illustrates this last point.

##### Example \(\PageIndex{1}\)

Calculate the following sum (\(\lambda\) is a positive constant)

\[\displaystyle\sum_{k=0}^{\infty}\frac{\lambda^k e^{-\lambda}}{k!} \nonumber \]

###### Solution

Let’s ‘spell out’ the sum:

\[\displaystyle\sum_{k=0}^{\infty}\frac{\lambda^k e^{-\lambda}}{k!}=e^{-\lambda} \left[1+\frac{\lambda^1}{1!}+\frac{\lambda^2}{2!}+\frac{\lambda^3}{3!}...\right] \nonumber \]

The sum within the brackets is exactly \(e^\lambda\). This is exact, and not an approximation, because we have all infinite terms.

Therefore,

\[ \sum_{k=0}^{\infty}\frac{\lambda^k e^{-\lambda}}{k!}=e^{-\lambda}e^\lambda=1 \nonumber \]

This would require that you recognize the term within brackets as the Maclaurin series of the exponential function. One simpler version of the problem would be to ask you to prove that the sum equals 1.

There are more ways we can use Taylor series in the physical sciences. We will see another type of application when we study differential equations. In fact, power series are extremely important in finding the solutions of a large number of equations that arise in quantum mechanics. The description of atomic orbitals, for example, require that we solve differential equations that involve expressing functions as power series.


## 32.10.1: Fourier Analysis in Matlab
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.10%3A_Fourier_Analysis/32.10.01%3A_Fourier_Analysis_in_Matlab

Fourier analysis encompasses a vast spectrum of mathematics with parts that, at first glance, may appear quite different. In the sciences and engineering the process of decomposing a function into simpler pieces is often called an analysis. The corresponding operation of rebuilding the function from these pieces is known as synthesis. In this context the term Fourier synthesis describes the act of rebuilding and the term Fourier analysis describes the process of breaking the function into a sum of simpler pieces. In mathematics, the term Fourier analysis often refers to the study of both operations.

## Introduction

In Fourier analysis, the term Fourier transform often refers to the process that decomposes a given function into the basic pieces. This process results in another function that describes how much of each basic piece are in the original function. It is common practice to also use the term Fourier transform to refer to this function. However, the transform is often given a more specific name depending upon the domain and other properties of the function being transformed, as elaborated below. Moreover, the original concept of Fourier analysis has been extended over time to apply to more and more abstract and general situations and the general field is often known as harmonic analysis.

## (Continuous) Fourier transform

Most often, the unqualified term Fourier transform refers to the transform of functions of a continuous real argument, such as time (t). In this case the Fourier transform describes a function ƒ(t) in terms of basic complex exponentials of various frequencies. In terms of ordinary frequency ν, the Fourier transform is given by the complex number.

Evaluating this quantity for all values of ν produces the frequency-domain function.

## Matlab and the FFT

Matlab's FFT function is an effective tool for computing the discrete Fourier transform of a signal.The following code examples will help you to understand the details of using the FFT function.

### Example 1

The typical syntax for computing the FFT of a signal is FFT(x,N) where x is the signal, x[n], you wish to transform, and N is the number of points in the FFT. N must be at least

as large as the number of samples in x[n]. To demonstrate the effect of changing the value of N,

synthesize a cosine with 30 samples at 10 samples per period.

    
- n = [0:29];
    
- x = cos(2*pi*n/10);

Define 3 different values for N. Then take the transform of x[n] for each of the 3 values that were

defined. The abs function find the magnitude of the transform, as we are not concerned with distinguishing between real and imaginary components.

    
- N1 = 64;
    
- N2 = 128;
    
- N3 = 256;
    
- X1 = abs(fft(x,N1));
    
- X2 = abs(fft(x,N2));
    
- X3 = abs(fft(x,N3));

The frequency scale begins at 0 and extends to N - 1 for an N-point FFT. We then normalize the scale so that it extends from 0 to 1 - 1/N

    
- F1 = [0 : N1 - 1]/N1;
    
- F2 = [0 : N2 - 1]/N2;
    
- F3 = [0 : N3 - 1]/N3;

Plot each of the transforms one above the other

    
- subplot(3,1,1)
    
- plot(F1,X1,'-x'),title('N = 64'),axis([0 1 0 20])
    
- subplot(3,1,2)
    
- plot(F2,X2,'-x'),title('N = 128'),axis([0 1 0 20])
    
- subplot(3,1,3)
    
- plot(F3,X3,'-x'),title('N = 256'),axis([0 1 0 20])

Upon examining the plot one can see that each of the transforms adheres to the same shape, differing only in the number of samples used to approximate that shape. What happens if N is the same as the number of samples in x[n]? To find out, set N1 = 30. What does the resulting plot look like? Why does it look like this?

### Example 2

In the last example the length of x[n] was limited to 3 periods in length. Now, let's choose a large value for N (for a transform with many points), and vary the number of repetitions of the fundamental period.

    
- n = [0:29];
    
- x1 = cos(2*pi*n/10); % 3 periods
    
- x2 = [x1 x1]; %   6 periods
    
- x3 = [x1 x1 x1]; % 9 periods

    
- N = 2048;
    
- X1 = abs(fft(x1,N));
    
- X2 = abs(fft(x2,N));
    
- X3 = abs(fft(x3,N));
    
- F = [0:N-1]/N;

    
- subplot(3,1,1)
    
- plot(F,X1),title('3 periods'),axis([0 1 0 50])
    
- subplot(3,1,2)
    
- plot(F,X2),title('6 periods'),axis([0 1 0 50])
    
- subplot(3,1,3)
    
- plot(F,X3),title('9 periods'),axis([0 1 0 50])

The previous code will produce three plots. The first plot, the transform of 3 periods of a cosine, looks like the magnitude of 2 sincs with the center of the first sinc at 0.1fs and the second at 0.9fs.

The second plot also has a sinc-like appearance, but its frequency is higher and it has a larger magnitude at 0:1fs and 0:9fs. Similarly, the third plot has a larger sinc frequency and magnitude.

As x[n] is extended to a large number of periods, the sincs will begin to look more and more like impulses.

But I thought a sinusoid transformed to an impulse, why do we have sincs in the frequency domain? When the FFT is computed with an N larger than the number of samples in x[n], it fills in the samples after x[n] with zeros. Example 2 had an x[n] that was 30 samples long, but the FFT had an N = 2048. When Matlab computes the FFT, it automatically fills the spaces from n = 30 to n = 2047 with zeros. This is like taking a sinusoid and multiplying it with a rectangular box of length 30. A multiplication of a box and a sinusoid in the time domain should result in the convolution of a sinc with impulses in the frequency domain. Furthermore, increasing the width of the box in the time domain should increase the frequency of the sinc in the frequency domain. The previous Matlab experiment supports this conclusion.

## Identifying Signals in noise with FFT

A common use of Fourier transforms is to find the frequency components of a signal buried in a noisy time domain signal. Consider data sampled at 1000 Hz. Form a signal containing a 50 Hz sinusoid of amplitude 0.7 and 120 Hz sinusoid of amplitude 1 and corrupt it with some zero-mean random noise:

    
- Fs = 1000; % Sampling frequency
    
- T = 1/Fs; % Sample time
    
- L = 1000; % Length of signal
    
- t = (0:L-1)*T; % Time vector
    
- x = 0.7*sin(2*pi*50*t) + sin(2*pi*120*t);  
     % Sum of a 50 Hz sinusoid and a 120 Hz sinusoid
    
- y = x + 2*randn(size(t)); % Sinusoids plus noise
    
- plot(Fs*t(1:50),y(1:50))
    
- title('Signal Corrupted with Zero-Mean Random Noise')
    
- xlabel('time (milliseconds)')

It is difficult to identify the frequency components by looking at the original signal. Converting to the frequency domain, the discrete Fourier transform of the noisy signal y is found by taking the fast Fourier transform (FFT):

    
- NFFT = 2^nextpow2(L); % Next power of 2 from length of y
    
- Y = fft(y,NFFT)/L;
    
- f = Fs/2*linspace(0,1,NFFT/2+1);    % Plot single-sided amplitude spectrum.
    
- plot(f,2*abs(Y(1:NFFT/2+1)))
    
- title('Single-Sided Amplitude Spectrum of y(t)')
    
- xlabel('Frequency (Hz)')
    
- ylabel('|Y(f)|')

The main reason the amplitudes are not exactly at 0.7 and 1 is because of the noise. Several executions of this code (including recomputation of y) will produce different approximations to 0.7 and 1. The other reason is that you have a finite length signal. Increasing L from 1000 to 10000 in the example above will produce much better approximations on average.

## Outside Links

    
- http://www.chem.uoa.gr/applets/Apple...FourAnal2.html

## Contributors and Attributions


## 32.10.2: Fourier Synthesis of Periodic Waveforms
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.10%3A_Fourier_Analysis/32.10.02%3A_Fourier_Synthesis_of_Periodic_Waveforms

Java Developed by Dr. Constantinos E. Efstathiou, Laboratory of Analytical Chemistry, National and Kapodistrian University of Athens

 
Your browser does not support iframes.</p>


## 32.11: The Binomial Distribution and Stirling's Appromixation
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)/32%3A_Math_Chapters/32.11%3A_The_Binomial_Distribution_and_Stirling's_Appromixation

Stirling's approximation is named after the Scottish mathematician James Stirling (1692-1770). In confronting statistical problems we often encounter factorials of very large numbers. The factorial \(N!\) is a product \(N(N-1)(N-2)...(2)(1)\). Therefore, \(\ln \,N!\) is a sum

\[\left.\ln N!\right. = \ln 1 + \ln 2 + \ln 3 + ... + \ln N = \sum_{k=1}^N \ln k. \label{1} \]

where we have used the property of logarithms that \(\log(abc) =\log(a) + \log(b) +\log(c)\). The sum is shown in figure below.

Using Euler-MacLaurin formula one has

\[\sum_{k=1}^N \ln k=\int_1^N \ln x\,dx+\sum_{k=1}^p\frac{B_{2k}}{2k(2k-1)}\left(\frac{1}{n^{2k-1}}-1\right)+R , \label{2} \]

where B1 = −1/2, B2 = 1/6, B3 = 0, B4 = −1/30, B5 = 0, B6 = 1/42, B7 = 0, B8 = −1/30, ... are the Bernoulli numbers, and \(R\) is an error term which is normally small for suitable values of \(p\).

Then, for large \(N\),

\[\ln N! \sim \int_1^N \ln x\,dx \approx N \ln N -N . \label{3} \]

after some further manipulation one arrives at (apparently Stirling's contribution was the prefactor of \(\sqrt{2\pi})\)

\[N! = \sqrt{2 \pi N} \; N^{N} e^{-N} e^{\lambda_N} \label{4} \]

where

\[\dfrac{1}{12N+1} < \lambda_N < \frac{1}{12N}. \label{5} \]

The sum of the area under the blue rectangles shown below up to \(N\) is \(\ln N!\). As you can see the rectangles begin to closely approximate the red curve as \(m\) gets larger. The area under the curve is given the integral of \(\ln x\).

\[ \ln N! = \sum_{m=1}^N \ln m \approx \int_1^N \ln x\, dx \label{6} \]

To solve the integral use integration by parts

\[ \int u\,dv=uv-\int v\,dy \label{7A} \]

Here we let \(u = \ln x\) and \(dv = dx\). Then \(v = x\) and \(du = \frac{dx}{x}\).

\[ \int_0^N \ln x \, dx = x \ln x|_0^N - \int_0^N x \dfrac{dx}{x} \label{7B} \]

Notice that \(x/x = 1\) in the last integral and \(x \ln x\) is 0 when evaluated at zero, so we have

\[ \int_0^N \ln x \, dx = N \ln N - \int_0^N dx \label{8} \]

Which gives us Stirling’s approximation: \(\ln N! = N \ln N – N\). As is clear from the figure above Stirling’s approximation gets better as the number N gets larger (Table \(\PageIndex{1}\)).

    Table \(\PageIndex{1}\): Evaluation of Approximation with absolute values
     | 
        

             | N
             | N!
             | ln N!
             | N ln N – N
             | Error
        
    
    
        

             | 10
             | 3.63 x 106
             | 15.1
             | 13.02
             | 13.8%
        
        

             | 50
             | 3.04 x 1064
             | 148.4
             | 145.6
             | 1.88%
        
        

             | 100
             | 9.33 x 10157
             | 363.7
             | 360.5
             | 0.88%
        
        

             | 150
             | 5.71 x 10262
             | 605.0
             | 601.6
             | 0.56%
        
    

Calculators often overheat at 200!, which is all right since clearly result are converging. In thermodynamics, we are often dealing very large N (i.e., of the order of Avagadro’s number) and for these values Stirling’s approximation is excellent.

## References

    
- J. Stirling "Methodus differentialis, sive tractatus de summation et interpolation serierum infinitarium", London (1730). English translation by J. Holliday "The Differential Method: A Treatise of the Summation and Interpolation of Infinite Series" (1749)
