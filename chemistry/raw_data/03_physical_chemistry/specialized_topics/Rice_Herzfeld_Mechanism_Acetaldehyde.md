# Rice-Herzfeld Mechanism: Acetaldehyde Decomposition (3/2 Order) & Ethane Dissociation

(Collected reference for HPRCA Syllabus Section 1.c.vii: Kinetics of Complex Reactions)

## Thermal Decomposition of Acetaldehyde ($\text{CH}_3\text{CHO} \to \text{CH}_4 + \text{CO}$)
Experimental rate law: $\text{Rate} = \frac{d[\text{CH}_4]}{dt} = k[\text{CH}_3\text{CHO}]^{3/2}$

### Elementary Steps:
1. Initiation: $\text{CH}_3\text{CHO} \xrightarrow{k_1} \dot{\text{C}}\text{H}_3 + \dot{\text{C}}\text{HO}$
2. Propagation: $\dot{\text{C}}\text{H}_3 + \text{CH}_3\text{CHO} \xrightarrow{k_2} \text{CH}_4 + \dot{\text{C}}\text{H}_2\text{CHO}$
3. Propagation: $\dot{\text{C}}\text{H}_2\text{CHO} \xrightarrow{k_3} \dot{\text{C}}\text{H}_3 + \text{CO}$
4. Termination: $\dot{\text{C}}\text{H}_3 + \dot{\text{C}}\text{H}_3 \xrightarrow{k_4} \text{C}_2\text{H}_6$

### Steady-State Approximation:
- $\frac{d[\dot{\text{C}}\text{H}_2\text{CHO}]}{dt} = k_2[\dot{\text{C}}\text{H}_3][\text{CH}_3\text{CHO}] - k_3[\dot{\text{C}}\text{H}_2\text{CHO}] = 0$
- $\frac{d[\dot{\text{C}}\text{H}_3]}{dt} = k_1[\text{CH}_3\text{CHO}] - 2k_4[\dot{\text{C}}\text{H}_3]^2 = 0 \implies [\dot{\text{C}}\text{H}_3] = \left(\frac{k_1}{2k_4}\right)^{1/2}[\text{CH}_3\text{CHO}]^{1/2}$
- Rate of $\text{CH}_4$ formation:
  $$\frac{d[\text{CH}_4]}{dt} = k_2[\dot{\text{C}}\text{H}_3][\text{CH}_3\text{CHO}] = k_2\left(\frac{k_1}{2k_4}\right)^{1/2}[\text{CH}_3\text{CHO}]^{3/2}$$

Note: Under modified termination pathways (e.g., $\dot{\text{C}}\text{H}_3 + \dot{\text{C}}\text{H}_2\text{CHO}$ cross-termination) or high-pressure unimolecular initiation limits, Rice-Herzfeld mechanisms yield orders of $1/2$, $1$, or $3/2$ depending on whether initiation is unimolecular/bimolecular and which radical dominates termination.
