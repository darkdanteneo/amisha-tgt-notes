# 13.1 Introduction

In Class IX, you have studied the classification of given data into ungrouped as well as grouped frequency distributions. You have also learnt to represent the data pictorially in the form of various graphs such as bar graphs, histograms (including those of varying widths) and frequency polygons. In fact, you went a step further by studying certain numerical representatives of the ungrouped data, also called measures of central tendency, namely, mean, median and mode. In this chapter, we shall extend the study of these three measures, i.e., mean, median and mode from ungrouped data to that of grouped data. We shall also discuss the concept of cumulative frequency, the cumulative frequency distribution and how to draw cumulative frequency curves, called ogives.

## 13.2 Mean of Grouped Data

The mean (or average) of observations, as we know, is the sum of the values of all the observations divided by the total number of observations. From Class IX, recall that if  \(x_{1},x_{2},\ldots ,x_{n}\)  are observations with respective frequencies  \(f_{1},f_{2},\ldots ,f_{n},\)  then this means observation  \(x_{1}\)  occurs  \(f_{1}\)  times,  \(x_{2}\)  occurs  \(f_{2}\)  times, and so on.

Now, the sum of the values of all the observations  \(= f_{1}x_{1} + f_{2}x_{2} + \ldots +f_{n}x_{n}\)  and the number of observations  \(= f_{1} + f_{2} + \ldots +f_{n}\)

So, the mean  \(\overline{x}\)  of the data is given by

\[
\overline{x} = \frac{f_1x_1 + f_2x_2 + \cdots + f_nx_n}{f_1 + f_2 + \cdots + f_n}
\]

Recall that we can write this in short form by using the Greek letter  \(\Sigma\)  (capital sigma) which means summation. That is,

\[
\bar{x} = \frac{\sum_{i = 1}^{n}f_{i}x_{i}}{\sum_{i = 1}^{n}f_{i}}
\]

which, more briefly, is written as  \(\bar{x} = \frac{\sum f_{i}x_{i}}{\sum f_{i}}\) , if it is understood that  \(i\)  varies from 1 to  \(n\) .

Let us apply this formula to find the mean in the following example.

Example 1: The marks obtained by 30 students of Class X of a certain school in a Mathematics paper consisting of 100 marks are presented in table below. Find the mean of the marks obtained by the students.

<table><tr><td>Marks obtained (xi)</td><td>10</td><td>20</td><td>36</td><td>40</td><td>50</td><td>56</td><td>60</td><td>70</td><td>72</td><td>80</td><td>88</td><td>92</td><td>95</td></tr><tr><td>Number of students (fi)</td><td>1</td><td>1</td><td>3</td><td>4</td><td>3</td><td>2</td><td>4</td><td>4</td><td>1</td><td>1</td><td>2</td><td>3</td><td>1</td></tr></table>

Solution: Recall that to find the mean marks, we require the product of each  \(x_{i}\)  with the corresponding frequency  \(f_{i}\) . So, let us put them in a column as shown in Table 13.1.

Table 13.1  

<table><tr><td>Marks obtained (xi)</td><td>Number of students (fi)</td><td>fxi</td></tr><tr><td>10</td><td>1</td><td>10</td></tr><tr><td>20</td><td>1</td><td>20</td></tr><tr><td>36</td><td>3</td><td>108</td></tr><tr><td>40</td><td>4</td><td>160</td></tr><tr><td>50</td><td>3</td><td>150</td></tr><tr><td>56</td><td>2</td><td>112</td></tr><tr><td>60</td><td>4</td><td>240</td></tr><tr><td>70</td><td>4</td><td>280</td></tr><tr><td>72</td><td>1</td><td>72</td></tr><tr><td>80</td><td>1</td><td>80</td></tr><tr><td>88</td><td>2</td><td>176</td></tr><tr><td>92</td><td>3</td><td>276</td></tr><tr><td>95</td><td>1</td><td>95</td></tr><tr><td>Total</td><td>Σfi= 30</td><td>Σfxi= 1779</td></tr></table>

Now,

\[
\overline{x} = \frac{\Sigma f_{i}x_{i}}{\Sigma f_{i}} = \frac{1779}{30} = 59.3
\]

Therefore, the mean marks obtained is 59.3.

In most of our real life situations, data is usually so large that to make a meaningful study it needs to be condensed as grouped data. So, we need to convert given ungrouped data into grouped data and devise some method to find its mean.

Let us convert the ungrouped data of Example 1 into grouped data by forming class- intervals of width, say 15. Remember that, while allocating frequencies to each class- interval, students falling in any upper class- limit would be considered in the next class, e.g., 4 students who have obtained 40 marks would be considered in the class- interval 40- 55 and not in 25- 40. With this convention in our mind, let us form a grouped frequency distribution table (see Table 13.2).

Table 13.2  

<table><tr><td>Class interval</td><td>10 - 25</td><td>25 - 40</td><td>40 - 55</td><td>55 - 70</td><td>70 - 85</td><td>85 - 100</td></tr><tr><td>Number of students</td><td>2</td><td>3</td><td>7</td><td>6</td><td>6</td><td>6</td></tr></table>

Now, for each class- interval, we require a point which would serve as the representative of the whole class. It is assumed that the frequency of each class- interval is centred around its mid- point. So the mid- point (or class mark) of each class can be chosen to represent the observations falling in the class. Recall that we find the mid- point of a class (or its class mark) by finding the average of its upper and lower limits. That is,

\[
\mathbf{Class~mark} = \frac{\mathbf{Upper~class~limit} + \mathbf{Lower~class~limit}}{2}
\]

With reference to Table 13.2, for the class 10- 25, the class mark is  \(\frac{10 + 25}{2}\) , i.e., 17.5. Similarly, we can find the class marks of the remaining class intervals. We put them in Table 13.3. These class marks serve as our  \(x_{i}\) 's. Now, in general, for the  \(i\) th class interval, we have the frequency  \(f_{i}\)  corresponding to the class mark  \(x_{i}\) . We can now proceed to compute the mean in the same manner as in Example 1.

Table 13.3  

<table><tr><td>Class interval</td><td>Number of students (fi)</td><td>Class mark (xi)</td><td>fxi</td></tr><tr><td>10 - 25</td><td>2</td><td>17.5</td><td>35.0</td></tr><tr><td>25 - 40</td><td>3</td><td>32.5</td><td>97.5</td></tr><tr><td>40 - 55</td><td>7</td><td>47.5</td><td>332.5</td></tr><tr><td>55 - 70</td><td>6</td><td>62.5</td><td>375.0</td></tr><tr><td>70 - 85</td><td>6</td><td>77.5</td><td>465.0</td></tr><tr><td>85 - 100</td><td>6</td><td>92.5</td><td>555.0</td></tr><tr><td>Total</td><td>Σfi= 30</td><td></td><td>Σfixi= 1860.0</td></tr></table>

The sum of the values in the last column gives us  \(\Sigma f_{i}x_{i}\) . So, the mean  \(\overline{x}\)  of the given data is given by

\[
\overline{x} = \frac{\Sigma f_{i}x_{i}}{\Sigma f_{i}} = \frac{1860.0}{30} = 62
\]

This new method of finding the mean is known as the Direct Method.

We observe that Tables 13.1 and 13.3 are using the same data and employing the same formula for the calculation of the mean but the results obtained are different. Can you think why this is so, and which one is more accurate? The difference in the two values is because of the mid- point assumption in Table 13.3, 59.3 being the exact mean, while 62 an approximate mean.

Sometimes when the numerical values of  \(x_{i}\)  and  \(f_{i}\)  are large, finding the product of  \(x_{i}\)  and  \(f_{i}\)  becomes tedious and time consuming. So, for such situations, let us think of a method of reducing these calculations.

We can do nothing with the  \(f_{i}\) 's, but we can change each  \(x_{i}\)  to a smaller number so that our calculations become easy. How do we do this? What about subtracting a fixed number from each of these  \(x_{i}\) 's? Let us try this method.

The first step is to choose one among the  \(x_{i}\) 's as the assumed mean, and denote it by  \(a\) . Also, to further reduce our calculation work, we may take  \(a\)  to be that  \(x_{i}\)  which lies in the centre of  \(x_{1}, x_{2}, \ldots , x_{n}\) . So, we can choose  \(a = 47.5\)  or  \(a = 62.5\) . Let us choose  \(a = 47.5\) .

The next step is to find the difference  \(d_{i}\)  between  \(a\)  and each of the  \(x_{i}\) 's, that is, the deviation of  \(a\)  from each of the  \(x_{i}\) 's.

i.e.,

\[
d_{i} = x_{i} - a = x_{i} - 47.5
\]

The third step is to find the product of  \(d_{i}\)  with the corresponding  \(f_{i},\)  and take the sum of all the  \(f_{i}d_{i}^{,}\mathrm{s}\)  . The calculations are shown in Table 13.4.

Table 13.4  

<table><tr><td>Class interval</td><td>Number of students (fi)</td><td>Class mark (xi)</td><td>d i = x i - 47.5</td><td>f i d i</td></tr><tr><td>10 - 25</td><td>2</td><td>17.5</td><td>-30</td><td>-60</td></tr><tr><td>25 - 40</td><td>3</td><td>32.5</td><td>-15</td><td>-45</td></tr><tr><td>40 - 55</td><td>7</td><td>47.5</td><td>0</td><td>0</td></tr><tr><td>55 - 70</td><td>6</td><td>62.5</td><td>15</td><td>90</td></tr><tr><td>70 - 85</td><td>6</td><td>77.5</td><td>30</td><td>180</td></tr><tr><td>85 - 100</td><td>6</td><td>92.5</td><td>45</td><td>270</td></tr><tr><td>Total</td><td>Σfi = 30</td><td></td><td></td><td>Σf i d i = 435</td></tr></table>

So, from Table 13.4, the mean of the deviations,  \(\overline{d} = \frac{\Sigma f_i d_i}{\Sigma f_i}\) .

Now, let us find the relation between  \(\overline{d}\)  and  \(\overline{x}\) .

Since in obtaining  \(d\) , we subtracted  \(a\)  from each  \(x_i\) , so, in order to get the mean  \(\overline{x}\) , we need to add  \(a\)  to  \(\overline{d}\) . This can be explained mathematically as:

Mean of deviations,

\[
\begin{array}{r l}{\overline{{d}} = \frac{\Sigma f_{i}d_{i}}{\Sigma f_{i}}}\\ {\overline{{d}} = \frac{\Sigma f_{i}(x_{i} - a)}{\Sigma f_{i}}}\\ {= \frac{\Sigma f_{i}x_{i}}{\Sigma f_{i}} -\frac{\Sigma f_{i}a}{\Sigma f_{i}}}\\ {= \overline{{x}} -a\frac{\Sigma f_{i}}{\Sigma f_{i}}}\\ {= \overline{{x}} -a}\\ {\overline{{x}} = a + \overline{{d}}}\\ {\overline{{x}} = a + \frac{\Sigma f_{i}d_{i}}{\Sigma f_{i}}} \end{array}
\]

So,

So,

i.e.,

Substituting the values of  \(a\) ,  \(\Sigma f_i d_i\)  and  \(\Sigma f_i\)  from Table 13.4, we get

\[
\overline{x} = 47.5 + \frac{435}{30} = 47.5 + 14.5 = 62.
\]

Therefore, the mean of the marks obtained by the students is 62.

The method discussed above is called the Assumed Mean Method.

Activity 1: From the Table 13.3 find the mean by taking each of  \(x_i\)  (i.e., 17.5, 32.5, and so on) as  \(a\) . What do you observe? You will find that the mean determined in each case is the same, i.e., 62. (Why?)

So, we can say that the value of the mean obtained does not depend on the choice of  \(a\) .

Observe that in Table 13.4, the values in Column 4 are all multiples of 15. So, if we divide the values in the entire Column 4 by 15, we would get smaller numbers to multiply with  \(f_i\) . (Here, 15 is the class size of each class interval.)

So, let  \(u_i = \frac{x_i - a}{h}\) , where  \(a\)  is the assumed mean and  \(h\)  is the class size.

Now, we calculate  \(u_i\)  in this way and continue as before (i.e., find  \(f_i u_i\)  and then  \(\Sigma f_i u_i\) ). Taking  \(h = 15\) , let us form Table 13.5.

Table 13.5  

<table><tr><td>Class interval</td><td>f i</td><td>xi</td><td>d i = x i - a</td><td>ui = x i - a / h</td><td>f i ui</td></tr><tr><td>10 - 25</td><td>2</td><td>17.5</td><td>-30</td><td>-2</td><td>-4</td></tr><tr><td>25 - 40</td><td>3</td><td>32.5</td><td>-15</td><td>-1</td><td>-3</td></tr><tr><td>40 - 55</td><td>7</td><td>47.5</td><td>0</td><td>0</td><td>0</td></tr><tr><td>55 - 70</td><td>6</td><td>62.5</td><td>15</td><td>1</td><td>6</td></tr><tr><td>70 - 85</td><td>6</td><td>77.5</td><td>30</td><td>2</td><td>12</td></tr><tr><td>85 - 100</td><td>6</td><td>92.5</td><td>45</td><td>3</td><td>18</td></tr><tr><td>Total</td><td>Σf i = 30</td><td></td><td></td><td></td><td>Σf i ui = 29</td></tr></table>

Let

\[
\overline{u} = \frac{\Sigma f_i u_i}{\Sigma f_i}
\]

Here, again let us find the relation between  \(\overline{u}\)  and  \(\overline{x}\) .

We have,

\[
u_{i} = \frac{x_{i} - a}{h}
\]

Therefore,

\[
\overline{u} = \frac{\Sigma f_i\frac{(x_i - a)}{h}}{\Sigma f_i} = \frac{1}{h}\left[\frac{\Sigma f_i x_i - a\Sigma f_i}{\Sigma f_i}\right]
\]

\[
\begin{array}{l}{= \frac{1}{h}\bigg[\frac{\Sigma f_i x_i}{\Sigma f_i} -a\frac{\Sigma f_i}{\Sigma f_i}\bigg]}\\ {= \frac{1}{h} [\overline{x} -a]} \end{array}
\]

So,

i.e.,

So,

\[
\begin{array}{l}{h\overline{u} = \overline{x} -a}\\ {\overline{x} = a + h\overline{u}}\\ {\overline{x} = a + h\left(\frac{\Sigma f_iu_i}{\Sigma f_i}\right)} \end{array}
\]

Now, substituting the values of  \(a\) ,  \(h\) ,  \(\Sigma f_i u_i\)  and  \(\Sigma f_i\)  from Table 14.5, we get

\[
\begin{array}{l}\overline{x} = 47.5 + 15\times \left(\frac{29}{30}\right)\\ \displaystyle = 47.5 + 14.5 = 62 \end{array}
\]

So, the mean marks obtained by a student is 62.

The method discussed above is called the Step- deviation method.

We note that :

- the step-deviation method will be convenient to apply if all the  \(d_i\) 's have a common factor.- The mean obtained by all the three methods is the same.- The assumed mean method and step-deviation method are just simplified forms of the direct method.- The formula  \(\overline{x} = a + h \overline{u}\)  still holds if  \(a\)  and  \(h\)  are not as given above, but are any non-zero numbers such that  \(u_i = \frac{x_i - a}{h}\) .

Let us apply these methods in another example.

Example 2 : The table below gives the percentage distribution of female teachers in the primary schools of rural areas of various states and union territories (U.T.) of India. Find the mean percentage of female teachers by all the three methods discussed in this section.

<table><tr><td>Percentage of female teachers</td><td>15 - 25</td><td>25 - 35</td><td>35 - 45</td><td>45 - 55</td><td>55 - 65</td><td>65 - 75</td><td>75 - 85</td></tr><tr><td>Number of States/U.T.</td><td>6</td><td>11</td><td>7</td><td>4</td><td>4</td><td>2</td><td>1</td></tr></table>

Source : Seventh All India School Education Survey conducted by NCERT

Solution : Let us find the class marks,  \(x_{i}\) , of each class, and put them in a column (see Table 13.6):

Table 13.6  

<table><tr><td>Percentage of female teachers</td><td>Number of States /U.T. (fi)</td><td>xi</td></tr><tr><td>15 - 25</td><td>6</td><td>20</td></tr><tr><td>25 - 35</td><td>11</td><td>30</td></tr><tr><td>35 - 45</td><td>7</td><td>40</td></tr><tr><td>45 - 55</td><td>4</td><td>50</td></tr><tr><td>55 - 65</td><td>4</td><td>60</td></tr><tr><td>65 - 75</td><td>2</td><td>70</td></tr><tr><td>75 - 85</td><td>1</td><td>80</td></tr></table>

Here we take  \(a = 50\) ,  \(h = 10\) , then  \(d_{i} = x_{i} - 50\)  and  \(u_{i} = \frac{x_{i} - 50}{10}\) .

We now find  \(d_{i}\)  and  \(u_{i}\)  and put them in Table 13.7.

Table 13.7  

<table><tr><td>Percentage of female teachers</td><td>Number of states/U.T. (fi)</td><td>xi</td><td>d i = x i - 50</td><td>u i = x i - 50
10</td><td>f i x i</td><td>f i d i</td><td>f i u i</td></tr><tr><td>15 - 25</td><td>6</td><td>20</td><td>-30</td><td>-3</td><td>120</td><td>-180</td><td>-18</td></tr><tr><td>25 - 35</td><td>11</td><td>30</td><td>-20</td><td>-2</td><td>330</td><td>-220</td><td>-22</td></tr><tr><td>35 - 45</td><td>7</td><td>40</td><td>-10</td><td>-1</td><td>280</td><td>-70</td><td>-7</td></tr><tr><td>45 - 55</td><td>4</td><td>50</td><td>0</td><td>0</td><td>200</td><td>0</td><td>0</td></tr><tr><td>55 - 65</td><td>4</td><td>60</td><td>10</td><td>1</td><td>240</td><td>40</td><td>4</td></tr><tr><td>65 - 75</td><td>2</td><td>70</td><td>20</td><td>2</td><td>140</td><td>40</td><td>4</td></tr><tr><td>75 - 85</td><td>1</td><td>80</td><td>30</td><td>3</td><td>80</td><td>30</td><td>3</td></tr><tr><td>Total</td><td>35</td><td></td><td></td><td></td><td>1390</td><td>-360</td><td>-36</td></tr></table>

From the table above, we obtain  \(\Sigma f_{i} = 35\) ,  \(\Sigma f_{i}x_{i} = 1390\) ,

\[
\Sigma f_{i}d_{i} = -360, \Sigma f_{i}u_{i} = -36.
\]

Using the direct method,  \(\overline{x} = \frac{\Sigma f_{i}x_{i}}{\Sigma f_{i}} = \frac{1390}{35} = 39.71\)

Using the assumed mean method,

\[
\overline{x} = a + \frac{\Sigma f_{i}d_{i}}{\Sigma f_{i}} = 50 + \frac{(-360)}{35} = 39.71
\]

Using the step- deviation method,

\[
\overline{x} = a + \left(\frac{\Sigma f_{i}u_{i}}{\Sigma f_{i}}\right) \times h = 50 + \left(\frac{-36}{35}\right) \times 10 = 39.71
\]

Therefore, the mean percentage of female teachers in the primary schools of rural areas is 39.71.

Remark : The result obtained by all the three methods is the same. So the choice of method to be used depends on the numerical values of  \(x_{i}\)  and  \(f_{i}\) . If  \(x_{i}\)  and  \(f_{i}\)  are sufficiently small, then the direct method is an appropriate choice. If  \(x_{i}\)  and  \(f_{i}\)  are numerically large numbers, then we can go for the assumed mean method or step- deviation method. If the class sizes are unequal, and  \(x_{i}\)  are large numerically, we can still apply the step- deviation method by taking  \(h\)  to be a suitable divisor of all the  \(d_{i}\) 's.

Example 3: The distribution below shows the number of wickets taken by bowlers in one- day cricket matches. Find the mean number of wickets by choosing a suitable method. What does the mean signify?

<table><tr><td>Number of wickets</td><td>20 - 60</td><td>60 - 100</td><td>100 - 150</td><td>150 - 250</td><td>250 - 350</td><td>350 - 450</td></tr><tr><td>Number of bowlers</td><td>7</td><td>5</td><td>16</td><td>12</td><td>2</td><td>3</td></tr></table>

Solution: Here, the class size varies, and the  \(x_{i}\) s are large. Let us still apply the step- deviation method with  \(a = 200\)  and  \(h = 20\) . Then, we obtain the data as in Table 13.8.

Table 13.8  

<table><tr><td>Number of wickets taken</td><td>Number of bowlers (fi)</td><td>xi</td><td>d i = x i - 200</td><td>u i = d i / 20</td><td>u i f i</td></tr><tr><td>20 - 60</td><td>7</td><td>40</td><td>-160</td><td>-8</td><td>-56</td></tr><tr><td>60 - 100</td><td>5</td><td>80</td><td>-120</td><td>-6</td><td>-30</td></tr><tr><td>100 - 150</td><td>16</td><td>125</td><td>-75</td><td>-3.75</td><td>-60</td></tr><tr><td>150 - 250</td><td>12</td><td>200</td><td>0</td><td>0</td><td>0</td></tr><tr><td>250 - 350</td><td>2</td><td>300</td><td>100</td><td>5</td><td>10</td></tr><tr><td>350 - 450</td><td>3</td><td>400</td><td>200</td><td>10</td><td>30</td></tr><tr><td>Total</td><td>45</td><td></td><td></td><td></td><td>-106</td></tr></table>

So,  \(\overline{u} = \frac{- 106}{45}\) . Therefore,  \(\overline{x} = 200 + 20\left(\frac{- 106}{45}\right) = 200 - 47.11 = 152.89\) .

This tells us that, on an average, the number of wickets taken by these 45 bowlers in one- day cricket is 152.89.

Now, let us see how well you can apply the concepts discussed in this section!

Activity 2 :

Divide the students of your class into three groups and ask each group to do one of the following activities.

1. Collect the marks obtained by all the students of your class in Mathematics in the latest examination conducted by your school. Form a grouped frequency distribution of the data obtained.  
2. Collect the daily maximum temperatures recorded for a period of 30 days in your city. Present this data as a grouped frequency table.  
3. Measure the heights of all the students of your class (in cm) and form a grouped frequency distribution table of this data.

After all the groups have collected the data and formed grouped frequency distribution tables, the groups should find the mean in each case by the method which they find appropriate.

EXERCISE 13.1

1. A survey was conducted by a group of students as a part of their environment awareness programme, in which they collected the following data regarding the number of plants in 20 houses in a locality. Find the mean number of plants per house.

<table><tr><td>Number of plants</td><td>0 - 2</td><td>2 - 4</td><td>4 - 6</td><td>6 - 8</td><td>8 - 10</td><td>10 - 12</td><td>12 - 14</td></tr><tr><td>Number of houses</td><td>1</td><td>2</td><td>1</td><td>5</td><td>6</td><td>2</td><td>3</td></tr></table>

Which method did you use for finding the mean, and why?

2. Consider the following distribution of daily wages of 50 workers of a factory.

<table><tr><td>Daily wages (in ₹)</td><td>500 - 520</td><td>520 - 540</td><td>540 - 560</td><td>560 - 580</td><td>580 - 600</td></tr><tr><td>Number of workers</td><td>12</td><td>14</td><td>8</td><td>6</td><td>10</td></tr></table>

Find the mean daily wages of the workers of the factory by using an appropriate method.

3. The following distribution shows the daily pocket allowance of children of a locality. The mean pocket allowance is Rs 18. Find the missing frequency  \(f\) .

<table><tr><td>Daily pocket allowance (in ₹)</td><td>11 - 13</td><td>13 - 15</td><td>15 - 17</td><td>17 - 19</td><td>19 - 21</td><td>21 - 23</td><td>23 - 25</td></tr><tr><td>Number of children</td><td>7</td><td>6</td><td>9</td><td>13</td><td>f</td><td>5</td><td>4</td></tr></table>

4. Thirty women were examined in a hospital by a doctor and the number of heartbeats per minute were recorded and summarised as follows. Find the mean heartbeats per minute for these women, choosing a suitable method.

<table><tr><td>Number of heartbeats per minute</td><td>65 - 68</td><td>68 - 71</td><td>71 - 74</td><td>74 - 77</td><td>77 - 80</td><td>80 - 83</td><td>83 - 86</td></tr><tr><td>Number of women</td><td>2</td><td>4</td><td>3</td><td>8</td><td>7</td><td>4</td><td>2</td></tr></table>

5. In a retail market, fruit vendors were selling mangoes kept in packing boxes. These boxes contained varying number of mangoes. The following was the distribution of mangoes according to the number of boxes.

<table><tr><td>Number of mangoes</td><td>50 - 52</td><td>53 - 55</td><td>56 - 58</td><td>59 - 61</td><td>62 - 64</td></tr><tr><td>Number of boxes</td><td>15</td><td>110</td><td>135</td><td>115</td><td>25</td></tr></table>

Find the mean number of mangoes kept in a packing box. Which method of finding the mean did you choose?

6. The table below shows the daily expenditure on food of 25 households in a locality.

<table><tr><td>Daily expenditure (in ₹)</td><td>100 - 150</td><td>150 - 200</td><td>200 - 250</td><td>250 - 300</td><td>300 - 350</td></tr><tr><td>Number of households</td><td>4</td><td>5</td><td>12</td><td>2</td><td>2</td></tr></table>

Find the mean daily expenditure on food by a suitable method.

7. To find out the concentration of  \(\mathrm{SO}_2\)  in the air (in parts per million, i.e., ppm), the data was collected for 30 localities in a certain city and is presented below:

<table><tr><td>Concentration of SO2 (in ppm)</td><td>Frequency</td></tr><tr><td>0.00 - 0.04</td><td>4</td></tr><tr><td>0.04 - 0.08</td><td>9</td></tr><tr><td>0.08 - 0.12</td><td>9</td></tr><tr><td>0.12 - 0.16</td><td>2</td></tr><tr><td>0.16 - 0.20</td><td>4</td></tr><tr><td>0.20 - 0.24</td><td>2</td></tr></table>

Find the mean concentration of  \(\mathrm{SO}_2\)  in the air.

8. A class teacher has the following absentee record of 40 students of a class for the whole term. Find the mean number of days a student was absent.

<table><tr><td>Number of days</td><td>0 - 6</td><td>6 - 10</td><td>10 - 14</td><td>14 - 20</td><td>20 - 28</td><td>28 - 38</td><td>38 - 40</td></tr><tr><td>Number of students</td><td>11</td><td>10</td><td>7</td><td>4</td><td>4</td><td>3</td><td>1</td></tr></table>

9. The following table gives the literacy rate (in percentage) of 35 cities. Find the mean literacy rate.

<table><tr><td>Literacy rate (in %)</td><td>45 - 55</td><td>55 - 65</td><td>65 - 75</td><td>75 - 85</td><td>85 - 95</td></tr><tr><td>Number of cities</td><td>3</td><td>10</td><td>11</td><td>8</td><td>3</td></tr></table>

## 13.3 Mode of Grouped Data

Recall from Class IX, a mode is that value among the observations which occurs most often, that is, the value of the observation having the maximum frequency. Further, we discussed finding the mode of ungrouped data. Here, we shall discuss ways of obtaining a mode of grouped data. It is possible that more than one value may have the same maximum frequency. In such situations, the data is said to be multimodal. Though grouped data can also be multimodal, we shall restrict ourselves to problems having a single mode only.

Let us first recall how we found the mode for ungrouped data through the following example.

Example 4: The wickets taken by a bowler in 10 cricket matches are as follows:

\[
2645021323
\]

Find the mode of the data.

Solution: Let us form the frequency distribution table of the given data as follows:

<table><tr><td>Number of wickets</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><td>Number of matches</td><td>1</td><td>1</td><td>3</td><td>2</td><td>1</td><td>1</td><td>1</td></tr></table>

Clearly, 2 is the number of wickets taken by the bowler in the maximum number (i.e., 3) of matches. So, the mode of this data is 2.

In a grouped frequency distribution, it is not possible to determine the mode by looking at the frequencies. Here, we can only locate a class with the maximum frequency, called the modal class. The mode is a value inside the modal class, and is given by the formula:

\[
{\mathrm{Mode}}=l+\left(\frac{f_1-f_0}{2f_1-f_0-f_2}\right)\times h
\]

where  \(l =\)  lower limit of the modal class,

\(h =\)  size of the class interval (assuming all class sizes to be equal),  \(f_{1} =\)  frequency of the modal class,  \(f_{0} =\)  frequency of the class preceding the modal class,  \(f_{2} =\)  frequency of the class succeeding the modal class.

Let us consider the following examples to illustrate the use of this formula.

Example 5 : A survey conducted on 20 households in a locality by a group of students resulted in the following frequency table for the number of family members in a household:

<table><tr><td>Family size</td><td>1 - 3</td><td>3 - 5</td><td>5 - 7</td><td>7 - 9</td><td>9 - 11</td></tr><tr><td>Number of families</td><td>7</td><td>8</td><td>2</td><td>2</td><td>1</td></tr></table>

Find the mode of this data.

Solution : Here the maximum class frequency is 8, and the class corresponding to this frequency is 3 - 5. So, the modal class is 3 - 5.

Now

modal class  \(= 3 - 5\)  , lower limit  \((l)\)  of modal class  \(= 3\)  , class size  \((h) = 2\)  frequency  \((f_{1})\)  of the modal class  \(= 8\)  frequency  \((f_0)\)  of class preceding the modal class  \(= 7\)  frequency  \((f_{2})\)  of class succeeding the modal class  \(= 2\)

Now, let us substitute these values in the formula :

\[
\begin{array}{l}{\mathrm{Mode} = l + \left(\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\right)\times h}\\ {}\\ {= 3 + \left(\frac{8 - 7}{2\times 8 - 7 - 2}\right)\times 2 = 3 + \frac{2}{7} = 3.286} \end{array}
\]

Therefore, the mode of the data above is 3.286.

Example 6: The marks distribution of 30 students in a mathematics examination are given in Table 13.3 of Example 1. Find the mode of this data. Also compare and interpret the mode and the mean.

Solution: Refer to Table 13.3 of Example 1. Since the maximum number of students (i.e., 7) have got marks in the interval 40 - 55, the modal class is 40 - 55. Therefore, the lower limit  \((l)\)  of the modal class  \(= 40\)

the class size  \((h) = 15\)

the frequency  \((f_{1})\)  of modal class  \(= 7\)

the frequency  \((f_{0})\)  of the class preceding the modal class  \(= 3\)

the frequency  \((f_{2})\)  of the class succeeding the modal class  \(= 6\)

Now, using the formula:

\[
\begin{array}{l}{\mathrm{Mode} = l + \left(\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\right)\times h,}\\ {\mathrm{Mode} = 40 + \left(\frac{7 - 3}{14 - 6 - 3}\right)\times 15 = 52} \end{array}
\]

we get

So, the mode marks is 52.

Now, from Example 1, you know that the mean marks is 62.

So, the maximum number of students obtained 52 marks, while on an average a student obtained 62 marks.

Remarks :

1. In Example 6, the mode is less than the mean. But for some other problems it may be equal or more than the mean also.

2. It depends upon the demand of the situation whether we are interested in finding the average marks obtained by the students or the average of the marks obtained by most

of the students. In the first situation, the mean is required and in the second situation, the mode is required.

Activity 3: Continuing with the same groups as formed in Activity 2 and the situations assigned to the groups. Ask each group to find the mode of the data. They should also compare this with the mean, and interpret the meaning of both.

Remark: The mode can also be calculated for grouped data with unequal class sizes. However, we shall not be discussing it.

EXERCISE 13.2

1. The following table shows the ages of the patients admitted in a hospital during a year:

<table><tr><td>Age (in years)</td><td>5 - 15</td><td>15 - 25</td><td>25 - 35</td><td>35 - 45</td><td>45 - 55</td><td>55 - 65</td></tr><tr><td>Number of patients</td><td>6</td><td>11</td><td>21</td><td>23</td><td>14</td><td>5</td></tr></table>

Find the mode and the mean of the data given above. Compare and interpret the two measures of central tendency.

2. The following data gives the information on the observed lifetimes (in hours) of 225 electrical components:

<table><tr><td>Lifetimes (in hours)</td><td>0 - 20</td><td>20 - 40</td><td>40 - 60</td><td>60 - 80</td><td>80 - 100</td><td>100 - 120</td></tr><tr><td>Frequency</td><td>10</td><td>35</td><td>52</td><td>61</td><td>38</td><td>29</td></tr></table>

Determine the modal lifetimes of the components.

3. The following data gives the distribution of total monthly household expenditure of 200 families of a village. Find the modal monthly expenditure of the families. Also, find the mean monthly expenditure:

<table><tr><td>Expenditure (in ₹)</td><td>Number of families</td></tr><tr><td>1000 - 1500</td><td>24</td></tr><tr><td>1500 - 2000</td><td>40</td></tr><tr><td>2000 - 2500</td><td>33</td></tr><tr><td>2500 - 3000</td><td>28</td></tr><tr><td>3000 - 3500</td><td>30</td></tr><tr><td>3500 - 4000</td><td>22</td></tr><tr><td>4000 - 4500</td><td>16</td></tr><tr><td>4500 - 5000</td><td>7</td></tr></table>

4. The following distribution gives the state-wise teacher-student ratio in higher secondary schools of India. Find the mode and mean of this data. Interpret the two measures.

<table><tr><td>Number of students per teacher</td><td>Number of states / U.T.</td></tr><tr><td>15 - 20</td><td>3</td></tr><tr><td>20 - 25</td><td>8</td></tr><tr><td>25 - 30</td><td>9</td></tr><tr><td>30 - 35</td><td>10</td></tr><tr><td>35 - 40</td><td>3</td></tr><tr><td>40 - 45</td><td>0</td></tr><tr><td>45 - 50</td><td>0</td></tr><tr><td>50 - 55</td><td>2</td></tr></table>

5. The given distribution shows the number of runs scored by some top batsmen of the world in one-day international cricket matches.

<table><tr><td>Runs scored</td><td>Number of batsmen</td></tr><tr><td>3000 - 4000</td><td>4</td></tr><tr><td>4000 - 5000</td><td>18</td></tr><tr><td>5000 - 6000</td><td>9</td></tr><tr><td>6000 - 7000</td><td>7</td></tr><tr><td>7000 - 8000</td><td>6</td></tr><tr><td>8000 - 9000</td><td>3</td></tr><tr><td>9000 - 10000</td><td>1</td></tr><tr><td>10000 - 1000</td><td>1</td></tr></table>

Find the mode of the data.

6. A student noted the number of cars passing through a spot on a road for 100 periods each of 3 minutes and summarised it in the table given below. Find the mode of the data:

<table><tr><td>Number of cars</td><td>0 - 10</td><td>10 - 20</td><td>20 - 30</td><td>30 - 40</td><td>40 - 50</td><td>50 - 60</td><td>60 - 70</td><td>70 - 80</td></tr><tr><td>Frequency</td><td>7</td><td>14</td><td>13</td><td>12</td><td>20</td><td>11</td><td>15</td><td>8</td></tr></table>

## 13.4 Median of Grouped Data

As you have studied in Class IX, the median is a measure of central tendency which gives the value of the middle- most observation in the data. Recall that for finding the median of ungrouped data, we first arrange the data values of the observations in ascending order. Then, if  \(n\)  is odd, the median is the  \(\left(\frac{n + 1}{2}\right)\)  th observation. And, if  \(n\)  is even, then the median will be the average of the  \(\frac{n}{2}\)  th and the  \(\left(\frac{n}{2} +1\right)\)  th observations.

Suppose, we have to find the median of the following data, which gives the marks, out of 50, obtained by 100 students in a test :

<table><tr><td>Marks obtained</td><td>20</td><td>29</td><td>28</td><td>33</td><td>42</td><td>38</td><td>43</td><td>25</td></tr><tr><td>Number of students</td><td>6</td><td>28</td><td>24</td><td>15</td><td>2</td><td>4</td><td>1</td><td>20</td></tr></table>

First, we arrange the marks in ascending order and prepare a frequency table as follows :

Table 13.9  

<table><tr><td>Marks obtained</td><td>Number of students (Frequency)</td></tr><tr><td>20</td><td>6</td></tr><tr><td>25</td><td>20</td></tr><tr><td>28</td><td>24</td></tr><tr><td>29</td><td>28</td></tr><tr><td>33</td><td>15</td></tr><tr><td>38</td><td>4</td></tr><tr><td>42</td><td>2</td></tr><tr><td>43</td><td>1</td></tr><tr><td>Total</td><td>100</td></tr></table>

Here  \(n = 100\) , which is even. The median will be the average of the  \(\frac{n}{2}\)  th and the  \(\left(\frac{n}{2} + 1\right)\) th observations, i.e., the 50th and 51st observations. To find these observations, we proceed as follows:

Table 13.10  

<table><tr><td>Marks obtained</td><td>Number of students</td></tr><tr><td>20</td><td>6</td></tr><tr><td>upto 25</td><td>6 + 20 = 26</td></tr><tr><td>upto 28</td><td>26 + 24 = 50</td></tr><tr><td>upto 29</td><td>50 + 28 = 78</td></tr><tr><td>upto 33</td><td>78 + 15 = 93</td></tr><tr><td>upto 38</td><td>93 + 4 = 97</td></tr><tr><td>upto 42</td><td>97 + 2 = 99</td></tr><tr><td>upto 43</td><td>99 + 1 = 100</td></tr></table>

Now we add another column depicting this information to the frequency table above and name it as cumulative frequency column.

Table 13.11  

<table><tr><td>Marks obtained</td><td>Number of students</td><td>Cumulative frequency</td></tr><tr><td>20</td><td>6</td><td>6</td></tr><tr><td>25</td><td>20</td><td>26</td></tr><tr><td>28</td><td>24</td><td>50</td></tr><tr><td>29</td><td>28</td><td>78</td></tr><tr><td>33</td><td>15</td><td>93</td></tr><tr><td>38</td><td>4</td><td>97</td></tr><tr><td>42</td><td>2</td><td>99</td></tr><tr><td>43</td><td>1</td><td>100</td></tr></table>

From the table above, we see that:

So,

\[
\mathrm{Median} = \frac{28 + 29}{2} = 28.5
\]

Remark : The part of Table 13.11 consisting Column 1 and Column 3 is known as Cumulative Frequency Table. The median marks 28.5 conveys the information that about  \(50\%\)  students obtained marks less than 28.5 and another  \(50\%\)  students obtained marks more than 28.5.

Now, let us see how to obtain the median of grouped data, through the following situation.

Consider a grouped frequency distribution of marks obtained, out of 100, by 53 students, in a certain examination, as follows:

Table 13.12  

<table><tr><td>Marks</td><td>Number of students</td></tr><tr><td>0 - 10</td><td>5</td></tr><tr><td>10 - 20</td><td>3</td></tr><tr><td>20 - 30</td><td>4</td></tr><tr><td>30 - 40</td><td>3</td></tr><tr><td>40 - 50</td><td>3</td></tr><tr><td>50 - 60</td><td>4</td></tr><tr><td>60 - 70</td><td>7</td></tr><tr><td>70 - 80</td><td>9</td></tr><tr><td>80 - 90</td><td>7</td></tr><tr><td>90 - 100</td><td>8</td></tr></table>

From the table above, try to answer the following questions:

How many students have scored marks less than 10? The answer is clearly 5.