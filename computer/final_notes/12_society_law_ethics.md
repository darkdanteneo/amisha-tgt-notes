# 12. Society, Law and Ethics

## Digital citizenship and footprint

- **Digital footprint:** data traces from online activity.
  - Active: posts, comments, uploads and form submissions.
  - Passive: logs, cookies, location/device data and tracking records.
  - May persist, be copied, indexed, combined and taken out of context.
- Before posting: verify accuracy/audience; get consent before sharing another person's image/data; avoid personal identifiers and live location.
- **Netiquette/social media:**
  - be respectful, cite sources, distinguish fact/opinion, avoid spam and caps-as-shouting
  - do not spread unverified claims
  - report abuse without amplifying it.
- Example: do not post a screenshot showing a student's name, marks, email or private conversation without permission.

## Intellectual property (IPR)

| Right | General protection | Computer example | Usually not protected |
|---|---|---|---|
| Copyright | Original expression fixed in a medium | source code, manual, graphic, music | idea/algorithm as such |
| Patent | Qualifying invention under statutory tests | eligible technical invention | abstract idea; rules vary by jurisdiction |
| Trademark | Sign distinguishing goods/services | product or service name/logo | ownership of a word for every use |
| Trade secret | Confidential information kept secret | private key, customer list, secret process | public or independently developed information |

- Copyright generally arises automatically when an original work is created; registration can help evidence but is not the source of the right.
- Software licence governs use, copying, modification and distribution.
  - Proprietary does not always mean paid; open-source does not mean public domain or no conditions.
  - **FOSS (free/libre and open-source software):** licences grant users freedoms to run/use, study source, modify and redistribute the software, subject to the licence conditions.
  - Follow notices, attribution and source/redistribution terms where required.
- **Plagiarism:** present another's work/ideas as one's own. **Infringement:** unauthorized use of protected expression. They overlap but are not identical.
- Program code may have copyright protection; software patentability depends on statutory exclusions/tests and jurisdiction. Do not claim all software is patentable.

## Cyber risks, malware and safe practice

- **Cybercrime:** unlawful activity in which a computer, device, network or data is the target, tool or setting of the offence.

| Threat | Typical action/clue | First defence |
|---|---|---|
| Phishing | deceptive message/link imitates trusted party | verify sender and destination independently |
| Fraudulent email | false identity/request for money or data | confirm through a separate known channel |
| Eavesdropping | intercepts unprotected communication | trusted encrypted channel; avoid sensitive work on unknown networks |
| Unauthorized access/hacking | exploits weakness or stolen credentials | patching, least privilege, MFA, unique passwords |
| Ransomware | blocks/exfiltrates data and demands payment | offline/versioned backups, patching, incident plan |
| Cyberbullying/trolling | targeted harassment or harmful provocation | preserve evidence, block/report, seek trusted support |

- **Malware**
  - Virus attaches to host file/program and spreads when the host runs.
  - Trojan appears legitimate but performs hidden harmful actions.
  - Adware displays/tracks advertising; behavior ranges from intrusive to malicious.
  - Ransomware blocks access, often using encryption, and extorts.
- Safe browsing: update software → use MFA/password manager → check domain and permissions → limit privileges → keep backups → report suspicious messages → isolate/report a suspected compromise.
- HTTPS encrypts connection to a domain; it does not prove the site is honest.
- Confidentiality means only authorized parties can access information; support it with access controls, minimization and encryption.
- Protect identity: never share one-time passwords (OTPs) or passwords; lock devices, review alerts and erase storage safely before transfer.

### Classify the behavior before choosing a response

| Scenario | Classification | Useful distinction / response |
|---|---|---|
| A message copies a bank's logo, urges a student to “verify now,” and links to a lookalike login page | Phishing attempt (social engineering) | The lure is not itself malware. Do not open the link or enter a password/OTP; navigate through the bank's known app/site and report the message. If someone uses impersonation to cheat, legal characterization depends on the facts; “phishing” is not a single section number. |
| A learner installs a “free notes viewer” that secretly records keystrokes | Trojan behavior; spyware/keylogger is the payload | Trojan describes deceptive delivery/appearance; spyware describes what it does. Disconnect/report through the responsible IT contact, preserve relevant evidence and use a clean trusted device to reset exposed credentials. |
| A shared school folder's files are encrypted and a note demands payment | Ransomware (malware) incident | Stop syncing/sharing affected devices, alert incident response, preserve logs and restore from tested clean backups only after containment. Do not forward the executable or ransom note beyond the response team. |
| A project uses copied commercial code with the copyright notice removed | Possible copyright infringement and plagiarism | Plagiarism is misrepresenting authorship; infringement concerns unauthorized use of protected expression. They can overlap, but one does not prove the other. Check licence/permission and correct attribution; ask a qualified adviser about legal consequences. |
| A student reuses an MIT-licensed library in a distributed class app | FOSS reuse under licence conditions | Keep the copyright and licence notice and meet any applicable conditions. “Open source” is not public domain; read the exact licence. If adapting and distributing software under a copyleft licence such as GPL, review the applicable source-sharing and notice obligations before distribution. |
| A teacher posts a video lesson without captions or gives a screen-reader user an image-only worksheet | Accessibility barrier | Provide accurate captions/transcript and a tagged, keyboard-usable document with meaningful text alternatives; check contrast and allow scalable text. Offer an equivalent accessible route so the learner can complete the same learning task. WCAG is a useful technical benchmark; do not assume every recommendation is automatically a legal duty in every setting. |

These are recognition and safe-response exercises, not legal determinations. A suspicious message may be only an attempt; classify any resulting access, impersonation, data loss or financial harm separately.

~~~mermaid
flowchart LR
  M[Unexpected message] --> V{Verify independently}
  V -->|Unverified, urgent, asks for secret| S[Do not click, reply or share OTP]
  S --> R[Report or block; preserve evidence]
  V -->|Verified through known channel| A[Open known official site or app]
  A --> P[Use MFA and least privilege]
~~~

- Text fallback: pause → verify using a separately known channel → reject urgent credential requests → report suspicious messages → use a known official address.

## Indian legal context

- **Information Technology Act, 2000:**
  - recognizes electronic records/signatures and defines cyber-related offences, powers and intermediary provisions
  - it has been amended.
- Selected section themes (check the current consolidated Act for exact elements):
  - §43: specified unauthorized acts affecting computer resources; §66: dishonest/fraudulent acts corresponding to §43.
  - §65: tampering with computer source documents.
  - §§66B–66D: receiving stolen computer resources; identity theft; online cheating by personation.
  - §66E: specified privacy violations; §66F: cyberterrorism.
  - §§67, 67A, 67B: specified obscene, sexually explicit and child sexual-abuse material in electronic form.
- **§66A is not a valid offence:**
  - the Supreme Court struck it down in *Shreya Singhal v. Union of India* (2015)
  - the current consolidated Act records its later omission. Do not teach §66A as current law.
- Software/data also intersect with Copyright Act 1957, Patents Act 1970, Trade Marks Act 1999 and applicable privacy rules.

## E-waste, inclusion and responsible design

- E-waste = discarded electrical/electronic equipment and covered components; unsafe informal dismantling can expose workers/environment to hazardous material.
- Prefer repair, reuse, refurbishment and authorized recycling:
  - erase personal data before transfer
  - follow current E-Waste Management Rules and producer take-back instructions.
- **Digital divide:** unequal access to devices, connectivity, electricity, language support, skills and accessible content.
- Inclusive computer teaching/design:
  - keyboard access, captions/transcripts, meaningful alt text, screen-reader labels, adequate contrast, scalable text and plain-language instructions;
  - accessible file formats, assistive-technology-compatible materials and reasonable alternatives;
  - avoid gender stereotypes; represent diverse users; protect learners from harassment/discriminatory access.
- Build accessibility in and test with users; do not leave it as a final add-on.
- **Teaching example:**
  - rotate device/operator roles so every learner gets hands-on time
  - provide keyboard/screen-reader-compatible tasks, captions and accessible alternatives
  - intervene consistently against gendered task assignment or online harassment.

## Applied privacy, endpoint security and dated law notes

- **Social-profile portfolio (July paper Q23):** LinkedIn's **Featured** section is intended to showcase selected work samples such as posts, documents, media and links; it is distinct from an automatically chronological activity feed. Curate a class project, remove metadata/private learner details, get permission for other people's work/images, and review audience visibility before posting. (Menu labels and product features can change.)
- **Endpoint security (Q56):** endpoint means a connected device such as a laptop, phone, server or IoT device. Endpoint security reduces risk through supported OS/apps, anti-malware/EDR where managed, encryption, screen lock, least privilege, safe configuration and incident reporting. It does not mean “endpoint” is a kind of network security only.
- **Malware (Q65):** malware is malicious software intended to disrupt, damage, spy on or gain unauthorized access to systems. A Trojan disguises itself as legitimate; a virus attaches to a host; ransomware blocks/exfiltrates data for extortion. “Hackers” is a person label, not the software category.
- **Dated Indian privacy-law study note (checked 5 Dec 2026):** the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 are official instruments. The Act commencement notification of 13 Nov 2025 phases commencement: some institutional/procedural provisions began on publication; the specified one-year provisions began on 13 Nov 2026; and Act sections 3–5, most of section 6, sections 7–17 and other listed provisions are scheduled for 13 May 2027. Under the Rules' own schedule, rules 1, 2 and 17–21 began on publication, rule 4 on 13 Nov 2026, and rules 3, 5–16, 22 and 23 are scheduled for 13 May 2027. Thus, as of this note's date, the core processing duties in the 18-month tranche are not yet commenced. Use minimization, restricted access, retention controls and secure disposal as sound practice, without presenting future duties as already effective. Check the latest Gazette and corrigenda before an exam or operational use.
- **E-waste (checked 5 Dec 2026):** E-Waste (Management) Rules, 2022 establish a producer-responsibility and registered-channel framework. MoEFCC's rules list shows the 2023 amendments and 2024 amendments, including G.S.R. 164(E) of 8 Mar 2024; the MoEFCC page should be checked for later amendments and current portal procedures. Securely erase storage and use the registered channel appropriate to the equipment; specific duties depend on the covered product and regulated party.
- **July 2026 paper practice (Q23, Q56, Q65):** identify Featured as the curated work showcase; choose endpoint security for reducing risks across connected devices; identify malware as the general harmful software class, then name a subtype only if its behavior is specified.

**Syllabus check:** digital footprints/netiquette, privacy/safe sharing, IPR/FOSS/plagiarism, IT/data-protection/e-waste, cybercrime and malware defenses, and gender/disability access practices are covered above.

**Recall:** How does Featured differ from Activity? Why is endpoint security a device-level layer? **Scenario:** A learner wants to post a team project; remove personal data, obtain consent, attribute licensed materials and select a suitable audience.

**Sources:** [IT Act, 2000 (India Code)](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&filename=a2000-21.pdf&type=actfile); [DPDP Act & Rules, MeitY](https://www.meity.gov.in/data-protection-framework); [DPDP commencement notification, 13 Nov 2025](https://egazette.gov.in/WriteReadData/2025/267647.pdf); [MoEFCC E-waste rules and amendments](https://moef.gov.in/rules-regulations-3); [LinkedIn Featured section FAQ](https://www.linkedin.com/help/linkedin/answer/a552452/featured-section-on-your-profile-faqs); [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/); evidence [C12](../final_notes_support/evidence/C12.md).
## Quick check

- A copied program may raise plagiarism and copyright issues; the licence determines reuse rights.
- HTTPS protects transport to a domain, not the truth of a message.
- A fake bank login link is phishing; using stolen credentials to impersonate someone may engage separate provisions.
- Preserve evidence, avoid retaliatory sharing and report harm through a trusted route.
