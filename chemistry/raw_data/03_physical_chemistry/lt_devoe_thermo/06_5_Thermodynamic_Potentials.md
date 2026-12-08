# 5: Thermodynamic Potentials
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials


## 5.1: Total Differential of a Dependent Variable
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.01%3A_Total_Differential_of_a_Dependent_Variable

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

Recall from Sec. 2.4.1 that the state of the system at each instant is defined by a certain minimum number of state functions, the independent variables. State functions not treated as independent variables are dependent variables. Infinitesimal changes in any of the independent variables will, in general, cause an infinitesimal change in each dependent variable.

A dependent variable is a function of the independent variables. The total differential of a dependent variable is an expression for the infinitesimal change of the variable in terms of the infinitesimal changes of the independent variables. As explained in Sec. F.2 of Appendix F, the expression can be written as a sum of terms, one for each independent variable. Each term is the product of a partial derivative with respect to one of the independent variables and the infinitesimal change of that independent variable. For example, if the system has two independent variables, and we take these to be \(T\) and \(V\), the expression for the total differential of the pressure is \begin{equation} \difp = \Pd{p}{T}{V}\dif T + \Pd{p}{V}{T}\dif V \tag{5.1.1} \end{equation} Thus, in the case of a fixed amount of an ideal gas with pressure given by \(p=nRT/V\), the total differential of the pressure can be written \begin{equation} \difp = \frac{nR}{V}\dif T - \frac{nRT}{V^2}\dif V \tag{5.1.2} \end{equation}


## 5.2: Total Differential of the Internal Energy
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.02%3A_Total_Differential_of_the_Internal_Energy

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
For a closed system undergoing processes in which the only kind of work is expansion work, the first law becomes \(\dif U=\dq+\dw=\dq-p\bd\dif V\).  Since it will often be useful to make a distinction between expansion work and other kinds of work, this e-book will sometimes write the first law in the form \begin{gather} \s{ \dif U = \dq - p\bd \dif V + \dw' } \tag{5.2.1} \cond{(closed system)} \end{gather} where \(\dw'\) is nonexpansion work—that is, any thermodynamic work that is not expansion work. 
    Consider a closed system of one chemical component (e.g., a pure substance) in a single homogeneous phase.  The only kind of work is expansion work, with \(V\) as the work variable.  This kind of system has two independent variables (Sec. 2.4.3).  During a reversible process in this system, the heat is \(\dq=T\dif S\), the work is \(\dw=-p\dif V\), and an infinitesimal internal energy change is given by \begin{gather} \s{ \dif U = T \dif S - p \dif V } \tag{5.2.2} \cond{(closed system, \(C{=}1\),} \nextcond{\(P{=}1\), \(\dw'{=}0\))} \end{gather} In the conditions of validity shown next to this equation, \(C{=}1\) means there is one component (\(C\) is the number of components) and \(P{=}1\) means there is one phase (\(P\) is the number of phases). 
    The appearance of the intensive variables \(T\) and \(p\) in Eq. 5.2.2 implies, of course, that the temperature and pressure are uniform throughout the system during the process.  If they were not uniform, the phase would not be homogeneous and there would be more than two independent variables.  The temperature and pressure are strictly uniform only if the process is reversible; it is not necessary to include “reversible” as one of the conditions of validity. 
    A real process approaches a reversible process in the limit of infinite slowness.  For all practical purposes, therefore, we may apply Eq. 5.2.2 to a process obeying the conditions of validity and taking place so slowly that the temperature and pressure remain essentially uniform—that is, for a process in which the system stays very close to thermal and mechanical equilibrium. 
    Because the system under consideration has two independent variables, Eq. 5.2.2 is an expression for the total differential of \(U\) with \(S\) and \(V\) as the independent variables.  In general, an expression for the differential \(\dif X\) of a state function \(X\) is a total differential if  
- Note that the work coordinate of any kind of dissipative work—work without a reversible limit—cannot appear in the expression for a total differential, because it is not a state function (Sec. 3.10).      As explained in Appendix F, we may identify the coefficient of each term in an expression for the total differential of a state function as a partial derivative of the function.  We identify the coefficients on the right side of Eq. 5.2.2 as follows: \begin{equation} T=\Pd{U}{S}{V} \qquad -p=\Pd{U}{V}{S} \tag{5.2.3} \end{equation}       The quantity given by the third partial derivative, \(\pd{U}{n}{S,V}\), is represented by the symbol \(\mu\) (mu).  This quantity is an intensive state function called the  chemical potential .        With these substitutions, Eq. 5.2.4 becomes \begin{gather} \s{\dif U = T \dif S - p \dif V + \mu \dif n} \tag{5.2.5} \cond{(pure substance,} \nextcond{\(P{=}1\), \(\dw'{=}0\))} \end{gather} and this is a valid expression for the total differential of \(U\) under the given conditions.       If a system contains a mixture of \(s\) different substances in a single phase, and the system is open so that the amount of each substance can vary independently, there are \(2+s\) independent variables and the total differential of \(U\) can be written \begin{gather} \s{\dif U = T \dif S - p \dif V + \sum_{i=1}^s \mu_i \dif n_i} \tag{5.2.6} \cond{(open system,} \nextcond{\(P{=}1\), \(\dw'{=}0\))} \end{gather} The coefficient \(\mu_i\) is the chemical potential of substance \(i\).  We identify it as the partial derivative \(\pd{U}{n_i}{S,V,n_{j\ne i}}\).   The term \(-p\dif V\) on the right side of Eq. 5.2.6 is the reversible work.  However, the term \(T\dif S\) does not equal the reversible heat as it would if the system were closed.  This is because the entropy change \(\dif S\) is partly due to the entropy of the matter transferred across the boundary.  It follows that the remaining term, \(\sum_i\mu_i\dif n_i\) (sometimes called the “chemical work”), should not be interpreted as the energy brought into the system by the transfer of matter.        Suppose that in addition to expansion work, other kinds of reversible work are possible.  Each work coordinate adds an additional independent variable.  Thus, for a closed system of one component in one phase, with reversible nonexpansion work given by \(\dw'=Y\dif X\), the total differential of \(U\) becomes \begin{gather} \s{\dif U = T\dif S - p\dif V + Y\dif X} \tag{5.2.7} \cond{(closed system,} \nextcond{\(C{=}1\), \(P{=}1\))} \end{gather}


## 5.3: Enthalpy, Helmholtz Energy, and Gibbs Energy
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.03%3A_Enthalpy_Helmholtz_Energy_and_Gibbs_Energy

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
For the moment we shall confine our attention to closed systems with one component in one phase.  The total differential of the internal energy in such a system is given by Eq. 5.2.2: \(\dif U = T \dif S - p \dif V\).  The independent variables in this equation, \(S\) and \(V\), are called the natural variables of \(U\). 
    In the laboratory, entropy and volume may not be the most convenient variables to measure and control.  Entropy is especially inconvenient, as its value cannot be measured directly.  The way to change the independent variables is to make Legendre transforms, as explained in Sec. F.4 in Appendix F. 
    A Legendre transform of a dependent variable is made by subtracting one or more products of conjugate variables.  In the total differential \(\dif U = T \dif S - p \dif V\), \(T\) and \(S\) are conjugates (that is, they comprise a conjugate pair), and \(-p\) and \(V\) are conjugates.  Thus the products that can be subtracted from \(U\) are either \(TS\) or \(-pV\), or both.  Three Legendre transforms of the internal energy are possible, defined as follows: \begin{equation} \textbf{Enthalpy} \qquad H \defn U+pV \tag{5.3.1} \end{equation} \begin{equation} \textbf{Helmholtz energy} \qquad A \defn U-TS \tag{5.3.2} \end{equation} \begin{equation} \textbf{Gibbs energy} \qquad G \defn U-TS+pV = H-TS \tag{5.3.3} \end{equation} These definitions are used whether or not the system has only two independent variables.    
    The enthalpy, Helmholtz energy, and Gibbs energy are important functions used extensively in thermodynamics.  They are state functions (because the quantities used to define them are state functions) and are extensive (because \(U\), \(S\), and \(V\) are extensive).  If temperature or pressure are not uniform in the system, we can apply the definitions to constituent phases, or to subsystems small enough to be essentially uniform, and sum over the phases or subsystems. 
Alternative names for the Helmholtz energy are Helmholtz function, Helmholtz free energy, and work function.  Alternative names for the Gibbs energy are Gibbs function and Gibbs free energy.  Both the Helmholtz energy and Gibbs energy have been called simply free energy, and the symbol \(F\) has been used for both.  The nomenclature in this e-book follows the recommendations of the IUPAC Green Book (E. Richard Cohen et al, Quantities, Units and Symbols in Physical Chemistry, 3rd edition, RSC Publishing, Cambridge, 2007).  
    Expressions for infinitesimal changes of \(H\), \(A\), and \(G\) are obtained by applying the rules of differentiation to their defining equations: \begin{equation} \dif H = \dif U + p \dif V + V \difp \tag{5.3.4} \end{equation} \begin{equation} \dif A = \dif U - T \dif S - S \dif T \tag{5.3.5} \end{equation} \begin{equation} \dif G = \dif U - T\dif S - S\dif T + p\dif V + V\difp \tag{5.3.6} \end{equation} These expressions for \(\dif H\), \(\dif A\), and \(\dif G\) are general expressions for any system or phase with uniform \(T\) and \(p\).  They are not total differentials of \(H\), \(A\), and \(G\), as the variables in the differentials in each expression are not independent. 
    A useful property of the enthalpy in a closed system can be found by replacing \(\dif U\) in Eq. 5.3.4 by the first law expression \(\dq-p\dif V+\dw'\), to obtain \(\dif H = \dq + V\difp + \dw'\).  Thus, in a process at constant pressure (\(\difp = 0\)) with expansion work only (\(\dw'{=}0\)), we have \begin{gather} \s{ \dif H = \dq } \tag{5.3.7} \cond{(closed system, constant \(p\),} \nextcond{\(\dw'{=}0\))} \end{gather} The enthalpy change under these conditions is equal to the heat.  The integrated form of this relation is \(\int\!\dif H=\int\!\dq\), or \begin{gather} \s{\Del H = q} \tag{5.3.8} \cond{(closed system, constant \(p\),} \nextcond{\(w'{=}0\))} \end{gather} 
    Equation 5.3.7 is analogous to the following relation involving the internal energy, obtained from the first law: \begin{gather} \s{ \dif U = \dq} \tag{5.3.9} \cond{(closed system, constant \(V\),} \nextcond{\(\dw'{=}0\))} \end{gather} That is, in a process at constant volume with expansion work only, the internal energy change is equal to the heat.


## 5.4: Closed Systems
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.04%3A_Closed_Systems

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
In order to find expressions for the total differentials of \(H\), \(A\), and \(G\) in a closed system with one component in one phase, we must replace \(\dif U\) in Eqs. 5.3.4–5.3.6 with \begin{equation} \dif U = T\dif S-p\dif V \tag{5.4.1} \end{equation} to obtain \begin{equation} \dif H = T \dif S + V \difp \tag{5.4.2} \end{equation} \begin{equation} \dif A = -S \dif T - p \dif V \tag{5.4.3} \end{equation} \begin{equation} \dif G = -S \dif T + V \difp \tag{5.4.4} \end{equation} Equations 5.4.1–5.4.4 are sometimes called the Gibbs equations.  They are expressions for the total differentials of the thermodynamic potentials \(U\), \(H\), \(A\), and \(G\) in closed systems of one component in one phase with expansion work only.  Each equation shows how the dependent variable on the left side varies as a function of changes in two independent variables (the natural variables of the dependent variable) on the right side. 
    By identifying the coefficients on the right side of Eqs. 5.4.1–5.4.4, we obtain the following relations (which again are valid for a closed system of one component in one phase with expansion work only): 
    from Eq. 5.4.1: \begin{equation} \Pd{U}{S}{V} = T \tag{5.4.5} \end{equation} \begin{equation} \Pd{U}{V}{S} = -p \tag{5.4.6} \end{equation} 
    from Eq. 5.4.2: \begin{equation} \Pd{H}{S}{p} = T \tag{5.4.7} \end{equation} \begin{equation} \Pd{H}{p}{S} = V \tag{5.4.8} \end{equation} 
    from Eq. 5.4.3: \begin{equation} \Pd{A}{T}{V} = -S \tag{5.4.9} \end{equation} \begin{equation} \Pd{A}{V}{T} = -p \tag{5.4.10} \end{equation} 
    from Eq. 5.4.4: \begin{equation} \Pd{G}{T}{p} = -S \tag{5.4.11} \end{equation} \begin{equation} \Pd{G}{p}{T} = V \tag{5.4.12} \end{equation} 
    This e-book now uses for the first time an extremely useful mathematical tool called the reciprocity relation of a total differential (Sec. F.2).  Suppose the independent variables are \(x\) and \(y\) and the total differential of a dependent state function \(f\) is given by \begin{equation} \df = a\dx + b\dif y \tag{5.4.13} \end{equation} where \(a\) and \(b\) are functions of \(x\) and \(y\).  Then the reciprocity relation is \begin{equation} \Pd{a}{y}{x} = \Pd{b}{x}{y} \tag{5.4.14} \end{equation} 
    The reciprocity relations obtained from the Gibbs equations (Eqs. 5.4.1–5.4.4) are called Maxwell relations (again valid for a closed system with \(C{=}1\), \(P{=}1\), and \(\dw'{=}0\)): 
    from Eq. 5.4.1: \begin{equation} \Pd{T}{V}{S} = -\Pd{p}{S}{V} \tag{5.4.15} \end{equation} 
    from Eq. 5.4.2: \begin{equation} \Pd{T}{p}{S} = \Pd{V}{S}{p} \tag{5.4.16} \end{equation} 
    from Eq. 5.4.3: \begin{equation} \Pd{S}{V}{T} = \Pd{p}{T}{V} \tag{5.4.17} \end{equation} 
    from Eq. 5.4.4: \begin{equation} -\Pd{S}{p}{T} = \Pd{V}{T}{p} \tag{5.4.18} \end{equation}


## 5.5: Open Systems
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.05%3A_Open_Systems

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
An open system of one substance in one phase, with expansion work only, has three independent variables.  The total differential of \(U\) is given by Eq. 5.2.5: \begin{equation} \dif U = T \dif S - p \dif V + \mu \dif n \tag{5.5.1} \end{equation} In this open system the natural variables of \(U\) are \(S\), \(V\), and \(n\).  Substituting this expression for \(\dif U\) into the expressions for \(\dif H\), \(\dif A\), and \(\dif G\) given by Eqs. 5.3.4–5.3.6, we obtain the following total differentials: \begin{equation} \dif H = T \dif S + V \difp + \mu \dif n \tag{5.5.2} \end{equation} \begin{equation} \dif A = -S \dif T - p \dif V + \mu \dif n \tag{5.5.3} \end{equation} \begin{equation} \dif G = -S \dif T + V \difp + \mu \dif n \tag{5.5.4} \end{equation} Note that these are the same as the four Gibbs equations (Eqs. 5.4.1–5.4.4) with the addition of a term \(\mu \dif n\) to allow for a change in the amount of substance. 
    Identification of the coefficient of the last term on the right side of each of these equations shows that the chemical potential can be equated to four different partial derivatives: \begin{equation} \mu = \Pd{U}{n}{S,V} = \Pd{H}{n}{S,p} = \Pd{A}{n}{T,V} = \Pd{G}{n}{T,p} \tag{5.5.5} \end{equation} All four of these partial derivatives must have the same value for a given state of the system; the value, of course, depends on what that state is. 
    The last partial derivative on the right side of Eq. 5.5.5, \(\pd{G}{n}{T,p}\), is especially interesting because it is the rate at which the Gibbs energy increases with the amount of substance added to a system whose intensive properties remain constant.  Thus, \(\mu\) is revealed to be equal to \(G\m\), the molar Gibbs energy of the substance.  
    Suppose the system contains several substances or species in a single phase (a mixture) whose amounts can be varied independently.  We again assume the only work is expansion work.  Then, making use of Eq. 5.2.6, we find the total differentials of the thermodynamic potentials are given by 
    \begin{equation} \dif U = T \dif S - p \dif V + \sum_i\mu_i\dif n_i \tag{5.5.6} \end{equation} \begin{equation} \dif H = T \dif S + V \difp + \sum_i\mu_i\dif n_i \tag{5.5.7} \end{equation} \begin{equation} \dif A = -S \dif T - p \dif V + \sum_i\mu_i\dif n_i \tag{5.5.8} \end{equation} \begin{equation} \dif G = -S \dif T + V \difp + \sum_i\mu_i\dif n_i \tag{5.5.9} \end{equation} The independent variables on the right side of each of these equations are the natural variables of the corresponding thermodynamic potential.  Section F.4 shows that all of the information contained in an algebraic expression for a state function is preserved in a Legendre transform of the function.  What this means for the thermodynamic potentials is that an expression for any one of them, as a function of its natural variables, can be converted to an expression for each of the other thermodynamic potentials as a function of its natural variables. 
    Willard Gibbs, after whom the Gibbs energy is named, called Eqs. 5.5.6–5.5.9 the fundamental equations of thermodynamics, because from any single one of them not only the other thermodynamic potentials but also all thermal, mechanical, and chemical properties of the system can be deduced (J. Willard Gibbs, in Henry Andrews Bumstead and Ralph Gibbs Van Name, editors, The Scientific Papers of J. Willard Gibbs, Vol. I, Ox Bow Press, Woodbridge, Connecticut, 1993, p. 86).  Problem 5.4 illustrates this useful application of the total differential of a thermodynamic potential. 
    In Eqs. 5.5.6–5.5.9, the coefficient \(\mu_i\) is the chemical potential of species \(i\).  The equations show that \(\mu_i\) can be equated to four different partial derivatives, similar to the equalities shown in Eq. 5.5.5 for a pure substance: \begin{equation} \mu_i = \Pd{U}{n_i}{S,V,n_{j \ne i}} = \Pd{H}{n_i}{S,p,n_{j \ne i}} = \Pd{A}{n_i}{T,V,n_{j \ne i}} = \Pd{G}{n_i}{T,p,n_{j \ne i}} \tag{5.5.10} \end{equation} The partial derivative \(\pd{G}{n_i}{T,P,n_{j \ne i}}\) is called the partial molar Gibbs energy of species \(i\), another name for the chemical potential as will be discussed in Sec. 9.2.6.


## 5.6: Expressions for Heat Capacity
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.06%3A_Expressions_for_Heat_Capacity

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
As explained in Sec. 3.1.5, the heat capacity of a closed system is defined as the ratio of an infinitesimal quantity of heat transferred across the boundary under specified conditions and the resulting infinitesimal temperature change: \(\tx{heat capacity} \defn \dq/\dif T\).  The heat capacities of isochoric (constant volume) and isobaric (constant pressure) processes are of particular interest. 
    The heat capacity at constant volume, \(C_V\), is the ratio \(\dq/\dif T\) for a process in a closed constant-volume system with no nonexpansion work—that is, no work at all.  The first law shows that under these conditions the internal energy change equals the heat: \(\dif U=\dq\) (Eq. 5.3.9).  We can replace \(\dq\) by \(\dif U\) and write \(C_V\) as a partial derivative: \begin{gather} \s{ C_V = \Pd{U}{T}{V} } \tag{5.6.1} \cond{(closed system)} \end{gather} 
If the closed system has more than two independent variables, additional conditions are needed to define \(C_V\) unambiguously.  For instance, if the system is a gas mixture in which reaction can occur, we might specify that the system remains in reaction equilibrium as \(T\) changes at constant \(V\). 
    Equation 5.6.1 does not require the condition \(\dw'{=}0\), because all quantities appearing in the equation are state functions whose relations to one another are fixed by the nature of the system and not by the path.  Thus, if heat transfer into the system at constant \(V\) causes \(U\) to increase at a certain rate with respect to \(T\), and this rate is defined as \(C_V\), the performance of electrical work on the system at constant \(V\) will cause the same rate of increase of \(U\) with respect to \(T\) and can equally well be used to evaluate \(C_V\).  
    Note that \(C_V\) is a state function whose value depends on the state of the system—that is, on \(T\), \(V\), and any additional independent variables.  \(C_V\) is an extensive property: the combination of two identical phases has twice the value of \(C_V\) that one of the phases has by itself. 
    For a phase containing a pure substance, the molar heat capacity at constant volume is defined by \(\CVm \defn C_V/n\).  \(\CVm\) is an intensive property. 
    If the system is an ideal gas, its internal energy depends only on \(T\), regardless of whether \(V\) is constant, and Eq. 5.6.1 can be simplified to \begin{gather} \s{ C_V = \frac{\dif U}{\dif T}} \tag{5.6.2} \cond{(closed system, ideal gas)} \end{gather} Thus the internal energy change of an ideal gas is given by \(\dif U=C_V\dif T\), as mentioned earlier in Sec. 3.5.3. 
    The heat capacity at constant pressure, \(C_p\), is the ratio \(\dq/\dif T\) for a process in a closed system with a constant, uniform pressure and with expansion work only.  Under these conditions, the heat \(\dq\) is equal to the enthalpy change \(\dif H\) (Eq. 5.3.7), and we obtain a relation analogous to Eq. 5.6.1: \begin{gather} \s{ C_p = \Pd{H}{T}{\!p} } \tag{5.6.3} \cond{(closed system)} \end{gather} \(C_p\) is an extensive state function.  For a phase containing a pure substance, the molar heat capacity at constant pressure is \(\Cpm = C_p/n\), an intensive property. 
    Since the enthalpy of a fixed amount of an ideal gas depends only on \(T\) (Prob. 5.1), we can write a relation analogous to Eq. 5.6.2: \begin{gather} \s{ C_p = \frac{\dif H}{\dif T}} \tag{5.6.4} \cond{(closed system, ideal gas)} \end{gather}


## 5.7: Surface Work
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.07%3A_Surface_Work

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
Sometimes we need more than the usual two independent variables to describe an equilibrium state of a closed system of one substance in one phase.  This is the case when, in addition to expansion work, another kind of work is possible.  The total differential of \(U\) is then given by \(\dif U = T\dif S - p\dif V + Y\dif X\) (Eq. 5.2.7), where \(Y\dif X\) represents the nonexpansion work \(\dw'\). 
    A good example of this situation is surface work in a system in which surface area is relevant to the description of the state.  
    A liquid–gas interface behaves somewhat like a stretched membrane.  The upper and lower surfaces of the liquid film in the device depicted in Fig. 5.1 exert a force \(F\) on the sliding rod, tending to pull it in the direction that reduces the surface area.  We can measure the force by determining the opposing force \(F\subs{ext}\) needed to prevent the rod from moving.  This force is found to be proportional to the length of the rod and independent of the rod position \(x\).  The force also depends on the temperature and pressure. 
    The surface tension or interfacial tension, \(\g\), is the force exerted by an interfacial surface per unit length.  The film shown in Fig. 5.1 has two surfaces, so we have \(\g = F/2l\) where \(l\) is the rod length. 
    To increase the surface area of the film by a practically-reversible process, we slowly pull the rod to the right in the \(+x\) direction.  The system is the liquid.  The \(x\) component of the force exerted by the system on the surroundings at the moving boundary, \(F_x\sups{sys}\), is equal to \(-F\) (\(F\) is positive and \(F_x\sups{sys}\) is negative).  The displacement of the rod results in surface work given by Eq. 3.1.2: \(\dw' = -F_x\sups{sys}\dx = 2\g l\dx\).  The increase in surface area, \(\dif A\subs{s}\), is \(2l\dx\), so the surface work is \(\dw' = \g \dif A\subs{s}\) where \(\g\) is the work coefficient and \(A\subs{s}\) is the work coordinate.  Equation 5.2.7 becomes \begin{equation} \dif U=T\dif S -p\dif V+\g\dif A\subs{s} \tag{5.7.1} \end{equation} Substitution into Eq. 5.3.6 gives \begin{equation} \dif G = -S \dif T + V \difp + \g \dif A\subs{s} \tag{5.7.2} \end{equation} which is the total differential of \(G\) with \(T\), \(p\), and \(A\subs{s}\) as the independent variables.  Identifying the coefficient of the last term on the right side as a partial derivative, we find the following expression for the surface tension: \begin{equation} \g = \Pd{G}{A\subs{s}}{T,p} \tag{5.7.3} \end{equation} That is, the surface tension is not only a force per unit length, but also a Gibbs energy per unit area. 
    From Eq. 5.7.2, we obtain the reciprocity relation \begin{equation} \Pd{\g}{T}{p,A\subs{s}} = -\Pd{S}{A\subs{s}}{T,p} \tag{5.7.4} \end{equation} It is valid to replace the partial derivative on the left side by \(\pd{\g}{T}{p}\) because \(\g\) is independent of \(A\subs{s}\).  Thus, the variation of surface tension with temperature tells us how the entropy of the liquid varies with surface area.


## 5.8: Criteria for Spontaneity
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.08%3A_Criteria_for_Spontaneity

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
In this section we combine the first and second laws in order to derive some general relations for changes during a reversible or irreversible process of a closed system.  The temperature and pressure will be assumed to be practically uniform during the process, even if the process is irreversible.  For example, the volume might be changing at a finite rate but very slowly, or there might be a spontaneous homogeneous reaction in a mixture of uniform temperature and pressure. 
    The second law states that \(\dif S\) is equal to \(\dq/T\) if the process is reversible, and is greater than \(\dq/T\) if the process is irreversible: \begin{gather} \s{\dif S \ge \dq/T} \tag{5.8.1} \cond{(\({}\subs{ rev}\sups{ irrev}\), closed system)} \end{gather} or \begin{gather} \s{ \dq \le T \dif S } \tag{5.8.2} \cond{(\({}\subs{ rev}\sups{ irrev}\), closed system)} \end{gather} The inequalities in these relations refer to an irreversible process and the equalities to a reversible process, as indicated by the notation \({}\subs{ rev}\sups{ irrev}\). 
    When we substitute \(\dq\) from Eq. 5.8.2 into the first law in the form \(\dif U=\dq-p\dif V+\dw'\), where \(\dw'\) is nonexpansion work, we obtain the relation \begin{gather} \s{ \dif U \le T \dif S - p \dif V + \dw' } \tag{5.8.3} \cond{(\({}\subs{ rev}\sups{ irrev}\), closed system)} \end{gather} We substitute this relation for \(\dif U\) into the differentials of enthalpy, Helmholtz energy, and Gibbs energy given by Eqs. 5.3.4–5.3.6 to obtain three more relations: 
    \begin{gather} \s{ \dif H \le T \dif S + V \difp + \dw' } \tag{5.8.4} \cond{(\({}\subs{ rev}\sups{ irrev}\), closed system)} \end{gather} \begin{gather} \s{ \dif A \le -S \dif T - p \dif V + \dw' } \tag{5.8.5} \cond{(\({}\subs{ rev}\sups{ irrev}\), closed system)} \end{gather} \begin{gather} \s{ \dif G \le -S \dif T + V \difp + \dw' } \tag{5.8.6} \cond{(\({}\subs{ rev}\sups{ irrev}\), closed system)} \end{gather} 
    The last two of these relations provide valuable criteria for spontaneity under common laboratory conditions.  Equation 5.8.5 shows that during a spontaneous irreversible change at constant temperature and volume, \(\dif A\) is less than \(\dw'\).  If the only work is expansion work (i.e., \(\dw'\) is zero), the Helmholtz energy decreases during a spontaneous process at constant \(T\) and \(V\) and has its minimum value when the system reaches an equilibrium state. 
    Equation 5.8.6 is especially useful.  From it, we can conclude the following:  
- Ben-Amotz and Honig ( J. Chem. Phys. ,  118 , 5932–5936, 2003;  J. Chem. Educ. ,  83 , 132–137, 2006) developed a “rectification” procedure that simplifies the mathematical manipulation of inequalities.  Following this procedure, we can write \begin{equation} \dif S = \dq/T + \dBar\theta \tag{5.8.7} \end{equation} where \(\dBar\theta\) is an  excess entropy function  that is positive for an irreversible change and zero for a reversible change (\(\dBar\theta \geq 0\)).  Solving for \(\dq\) gives the expression \(\dq=T\dif S-T\dBar\theta\) that, when substituted in the first law expression \(\dif U=\dq-p\dif V+\dw'\), produces \begin{equation} \dif U = T\dif S-p\dif V+\dw'-T\dBar\theta \tag{5.8.8} \end{equation} The equality of this equation is equivalent to the combined equality and inequality of Eq. 5.8.3.  Then by substitution of this expression for \(\dif U\) into Eqs. 5.3.4–5.3.6, we obtain equalities equivalent to Eqs. 5.8.4–5.8.6, for example \begin{equation} \dif G = -S\dif T + V\difp + \dw' - T\dBar\theta \tag{5.8.9} \end{equation} Equation 5.8.9 tells us that during a process at constant \(T\) and \(p\), with expansion work only (\(\dw'{=}0\)), \(\dif G\) has the same sign as \(-T\dBar\theta\): negative for an irreversible change and zero for a reversible change.


## 5.9: Chapter 5 Problems
Source: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry/05%3A_Thermodynamic_Potentials/5.09%3A_Chapter_5_Problems

\( \newcommand{\tx}[1]{\text{#1}}      % text in math mode\)

 \( \newcommand{\subs}[1]{_{\text{#1}}} % subscript text\)

 \( \newcommand{\sups}[1]{^{\text{#1}}} % superscript text\)

 \( \newcommand{\st}{^\circ}            % standard state symbol\)

 \( \newcommand{\id}{^{\text{id}}}      % ideal\)

 \( \newcommand{\rf}{^{\text{ref}}}     % reference state\)

 \( \newcommand{\units}[1]{\mbox{$\thinspace$#1}}\)

 \( \newcommand{\K}{\units{K}}  % kelvins\)

 \( \newcommand{\degC}{^\circ\text{C}} % degrees Celsius\)

 \( \newcommand{\br}{\units{bar}}  % bar (\bar is already defined)\)

 \( \newcommand{\Pa}{\units{Pa}}\)

 \( \newcommand{\mol}{\units{mol}}  % mole\)

 \( \newcommand{\V}{\units{V}}  % volts\)

 \( \newcommand{\timesten}[1]{\mbox{$\,\times\,10^{#1}$}}\)

 \( \newcommand{\per}{^{-1}}  % minus one power\)

 \( \newcommand{\m}{_{\text{m}}}  % subscript m for molar quantity\)

 \( \newcommand{\CVm}{C_{V,\text{m}}} % molar heat capacity at const.V\)

 \( \newcommand{\Cpm}{C_{p,\text{m}}} % molar heat capacity at const.p\)

 \( \newcommand{\kT}{\kappa_T} % isothermal compressibility\)

 \( \newcommand{\A}{_{\text{A}}}  % subscript A for solvent or state A\)

 \( \newcommand{\B}{_{\text{B}}}  % subscript B for solute or state B\)

 \( \newcommand{\bd}{_{\text{b}}}  % subscript b for boundary or boiling point\)

 \( \newcommand{\C}{_{\text{C}}}  % subscript C\)

 \( \newcommand{\f}{_{\text{f}}}  % subscript f for freezing point\)

 \( \newcommand{\mA}{_{\text{m},\text{A}}} % subscript m,A (m=molar)\)

 \( \newcommand{\mB}{_{\text{m},\text{B}}} % subscript m,B (m=molar)\)

 \( \newcommand{\mi}{_{\text{m},i}}        % subscript m,i (m=molar)\)

 \( \newcommand{\fA}{_{\text{f},\text{A}}} % subscript f,A (for fr. pt.)\)

 \( \newcommand{\fB}{_{\text{f},\text{B}}} % subscript f,B (for fr. pt.)\)

 \( \newcommand{\xbB}{_{x,\text{B}}}       % x basis, B\)

 \( \newcommand{\xbC}{_{x,\text{C}}}       % x basis, C\)

 \( \newcommand{\cbB}{_{c,\text{B}}}       % c basis, B\)

 \( \newcommand{\mbB}{_{m,\text{B}}}       % m basis, B\)

 \( \newcommand{\kHi}{k_{\text{H},i}}      % Henry's law constant, x basis, i\)

 \( \newcommand{\kHB}{k_{\text{H,B}}}      % Henry's law constant, x basis, B\)

 \( \newcommand{\arrow}{\,\rightarrow\,} % right arrow with extra spaces\)

 \( \newcommand{\arrows}{\,\rightleftharpoons\,} % double arrows with extra spaces\)

 \( \newcommand{\ra}{\rightarrow} % right arrow (can be used in text mode)\)

 \( \newcommand{\eq}{\subs{eq}} % equilibrium state\)

 \( \newcommand{\onehalf}{\textstyle\frac{1}{2}\D} % small 1/2 for display equation\)

 \( \newcommand{\sys}{\subs{sys}} % system property\)

 \( \newcommand{\sur}{\sups{sur}} % surroundings\)

 \( \renewcommand{\in}{\sups{int}} % internal\)

 \( \newcommand{\lab}{\subs{lab}} % lab frame\)

 \( \newcommand{\cm}{\subs{cm}} % center of mass\)

 \( \newcommand{\rev}{\subs{rev}} % reversible\)

 \( \newcommand{\irr}{\subs{irr}} % irreversible\)

 \( \newcommand{\fric}{\subs{fric}} % friction\)

 \( \newcommand{\diss}{\subs{diss}} % dissipation\)

 \( \newcommand{\el}{\subs{el}} % electrical\)

 \( \newcommand{\cell}{\subs{cell}} % cell\)

 \( \newcommand{\As}{A\subs{s}} % surface area\)

 \( \newcommand{\E}{^\mathsf{E}} % excess quantity (superscript)\)

 \( \newcommand{\allni}{\{n_i \}} % set of all n_i\)

 \( \newcommand{\sol}{\hspace{-.1em}\tx{(sol)}}\)

 \( \newcommand{\solmB}{\tx{(sol,$\,$$m\B$)}}\)

 \( \newcommand{\dil}{\tx{(dil)}}\)

 \( \newcommand{\sln}{\tx{(sln)}}\)

 \( \newcommand{\mix}{\tx{(mix)}}\)

 \( \newcommand{\rxn}{\tx{(rxn)}}\)

 \( \newcommand{\expt}{\tx{(expt)}}\)

 \( \newcommand{\solid}{\tx{(s)}}\)

 \( \newcommand{\liquid}{\tx{(l)}}\)

 \( \newcommand{\gas}{\tx{(g)}}\)

 \( \newcommand{\pha}{\alpha}        % phase alpha\)

 \( \newcommand{\phb}{\beta}         % phase beta\)

 \( \newcommand{\phg}{\gamma}        % phase gamma\)

 \( \newcommand{\aph}{^{\alpha}}     % alpha phase superscript\)

 \( \newcommand{\bph}{^{\beta}}      % beta phase superscript\)

 \( \newcommand{\gph}{^{\gamma}}     % gamma phase superscript\)

 \( \newcommand{\aphp}{^{\alpha'}}   % alpha prime phase superscript\)

 \( \newcommand{\bphp}{^{\beta'}}    % beta prime phase superscript\)

 \( \newcommand{\gphp}{^{\gamma'}}   % gamma prime phase superscript\)

 \( \newcommand{\apht}{\small\aph} % alpha phase tiny superscript\)

 \( \newcommand{\bpht}{\small\bph} % beta phase tiny superscript\)

 \( \newcommand{\gpht}{\small\gph} % gamma phase tiny superscript\)

\( \newcommand{\upOmega}{\Omega}\)

 \( \newcommand{\dif}{\mathop{}\!\mathrm{d}}   % roman d in math mode, preceded by space\)

 \( \newcommand{\Dif}{\mathop{}\!\mathrm{D}}   % roman D in math mode, preceded by space\)

 \( \newcommand{\df}{\dif\hspace{0.05em} f} % df\)

 \(\newcommand{\dBar}{\mathop{}\!\mathrm{d}\hspace-.3em\raise1.05ex{\Rule{.8ex}{.125ex}{0ex}}} % inexact differential \)

 \( \newcommand{\dq}{\dBar q} % heat differential\)

 \( \newcommand{\dw}{\dBar w} % work differential\)

 \( \newcommand{\dQ}{\dBar Q} % infinitesimal charge\)

 \( \newcommand{\dx}{\dif\hspace{0.05em} x} % dx\)

 \( \newcommand{\dt}{\dif\hspace{0.05em} t} % dt\)

 \( \newcommand{\difp}{\dif\hspace{0.05em} p} % dp\)

 \( \newcommand{\Del}{\Delta}\)

 \( \newcommand{\Delsub}[1]{\Delta_{\text{#1}}}\)

 \( \newcommand{\pd}[3]{(\partial #1 / \partial #2 )_{#3}} % \pd{}{}{} - partial derivative, one line\)

 \( \newcommand{\Pd}[3]{\left( \dfrac {\partial #1} {\partial #2}\right)_{#3}} % Pd{}{}{} - Partial derivative, built-up\)

 \( \newcommand{\bpd}[3]{[ \partial #1 / \partial #2 ]_{#3}}\)

 \( \newcommand{\bPd}[3]{\left[ \dfrac {\partial #1} {\partial #2}\right]_{#3}}\)

 \( \newcommand{\dotprod}{\small\bullet}\)

 \( \newcommand{\fug}{f} % fugacity\)

 \( \newcommand{\g}{\gamma} % solute activity coefficient, or gamma in general\)

 \( \newcommand{\G}{\varGamma} % activity coefficient of a reference state (pressure factor)\)

 \( \newcommand{\ecp}{\widetilde{\mu}} % electrochemical or total potential\)

 \( \newcommand{\Eeq}{E\subs{cell, eq}} % equilibrium cell potential\)

 \( \newcommand{\Ej}{E\subs{j}} % liquid junction potential\)

 \( \newcommand{\mue}{\mu\subs{e}} % electron chemical potential\)

\( \newcommand{\defn}{\,\stackrel{\mathrm{def}}{=}\,} % "equal by definition" symbol\)

 \( \newcommand{\D}{\displaystyle} % for a line in built-up\)

 \( \newcommand{\s}{\smash[b]} % use in equations with conditions of validity\)

 \( \newcommand{\cond}[1]{\\[-2.5pt]{}\tag*{#1}}\)

 \( \newcommand{\nextcond}[1]{\\[-5pt]{}\tag*{#1}}\)

 \( \newcommand{\R}{8.3145\units{J$\,$K$\per\,$mol$\per$}}     % gas constant value\)

 \( \newcommand{\Rsix}{8.31447\units{J$\,$K$\per\,$mol$\per$}} % gas constant value - 6 sig figs\)

\( \newcommand{\jn}{\hspace3pt\lower.3ex{\Rule{.6pt}{2ex}{0ex}}\hspace3pt} \)

\( \newcommand{\ljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}} \hspace3pt} \)

\( \newcommand{\lljn}{\hspace3pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace1.4pt\lower.3ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise.45ex{\Rule{.6pt}{.5ex}{0ex}}\hspace-.6pt\raise1.2ex{\Rule{.6pt}{.5ex}{0ex}}\hspace3pt} \) 

 
An underlined problem number or problem-part letter indicates that the numerical answer appears in Appendix I. 
5.1
 Show that the enthalpy of a fixed amount of an ideal gas depends only on the temperature. 
5.2
 From concepts in this chapter, show that the heat capacities \(C_V\) and \(C_p\) of a fixed amount of an ideal gas are functions only of \(T\). 
5.3
 During the reversible expansion of a fixed amount of an ideal gas, each increment of heat is given by the expression \(\dq=C_V \dif T + (nRT/V)\dif V\) (Eq. 4.3.4). 
(a) A necessary and sufficient condition for this expression to be an exact differential is that the reciprocity relation must be satisfied for the independent variables \(T\) and \(V\) (see Appendix F).  Apply this test to show that the expression is not an exact differential, and that heat therefore is not a state function. 
(b) By the same method, show that the entropy increment during the reversible expansion, given by the expression \(\dif S=\dq/T\), is an exact differential, so that entropy is a state function. 
5.4 
This problem illustrates how an expression for one of the thermodynamic potentials as a function of its natural variables contains the information needed to obtain expressions for the other thermodynamic potentials and many other state functions. 
From statistical mechanical theory, a simple model for a hypothetical “hard-sphere” liquid (spherical molecules of finite size without attractive intermolecular forces) gives the following expression for the Helmholtz energy with its natural variables \(T\), \(V\), and \(n\) as the independent variables: \[ A = -nRT\ln\left[cT^{3/2}\left(\frac{V}{n}-b\right)\right] - nRT + na \] Here \(a\), \(b\), and \(c\) are constants.  Derive expressions for the following state functions of this hypothetical liquid as functions of \(T\), \(V\), and \(n\). 
(a) The entropy, \(S\) 
(b) The pressure, \(p\) 
(c) The chemical potential, \(\mu\) 
(d) The internal energy, \(U\) 
(e) The enthalpy, \(H\) 
(f) The Gibbs energy, \(G\) 
(g) The heat capacity at constant volume, \(C_V\) 
(h) The heat capacity at constant pressure, \(C_p\) (hint: use the expression for \(p\) to solve for \(V\) as a function of \(T\), \(p\), and \(n\); then use \(H=U+pV\))  
5.6
 Use the data in Table 5.1 to evaluate \(\pd{S}{A\subs{s}}{T,p}\) at \(25\units{\(\degC\)}\), which is the rate at which the entropy changes with the area of the air–water interface at this temperature. 
5.7
 When an ordinary rubber band is hung from a clamp and stretched with constant downward force \(F\) by a weight attached to the bottom end, gentle heating is observed to cause the rubber band to contract in length.  To keep the length \(l\) of the rubber band constant during heating, \(F\) must be increased.  The stretching work is given by \(\dw'=F\dif l\).  From this information, find the sign of the partial derivative \(\pd{T}{l}{S,p}\); then predict whether stretching of the rubber band will cause a heating or a cooling effect. 
(Hint: make a Legendre transform of \(U\) whose total differential has the independent variables needed for the partial derivative, and write a reciprocity relation.) 
You can check your prediction experimentally by touching a rubber band to the side of your face before and after you rapidly stretch it.
