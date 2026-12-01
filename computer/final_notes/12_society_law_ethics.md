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
- Protect identity: never share OTP/passwords; lock devices; review alerts; erase storage safely before transfer.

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
- Legal provisions change; this is an exam summary, not legal advice. Consult current official text/judgment for a real case.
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

## Quick check

- A copied program may raise plagiarism and copyright issues; the licence determines reuse rights.
- HTTPS protects transport to a domain, not the truth of a message.
- A fake bank login link is phishing; using stolen credentials to impersonate someone may engage separate provisions.
- Preserve evidence, avoid retaliatory sharing and report harm through a trusted route.

## Sources

- [India Code: current IT Act, 2000 text](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&filename=a2000-21.pdf&type=actfile); [Supreme Court judgment: *Shreya Singhal v. Union of India*](https://cdnbbsr.s3waas.gov.in/s3ec0490f1f4972d133619a60c30f3559e/documents/aor_notice_circular/35.pdf).
- IP India: [Copyright Act](https://ipindia.gov.in/acts/copyright-act-1957), [Patents Act](https://ipindia.gov.in/acts/patent-act-1970), [Trade Marks Act](https://ipindia.gov.in/acts/trademark-act-1999).
- [MoEFCC E-Waste Rules 2022](https://moef.gov.in/uploads/2022/11/E-Waste-Management-Rules-2022.pdf) and [amendment index](https://moef.gov.in/index.php/rules-regulations-3).
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [WAI accessibility principles](https://www.w3.org/WAI/fundamentals/accessibility-principles/).

