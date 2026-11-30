# Dutch Steps for a Child on the way: research for the Kids Module

Checked on 2026-11-30. Written to seed the built-in Dutch list of Steps for each Child (see "### Kids" in `CONTEXT.md` and ADR 0015, which says every Step deadline is an offset from the Due date or the Birth date).

## Scope and caveats

This note covers a couple living in the Netherlands who are not married, not in a registered partnership and have no samenlevingscontract, and who are both employees. Self-employed differences are mentioned briefly where they matter. "Mother" means the parent who gives birth, and "father" means the partner who recognises the child (the same rules apply to a duomoeder unless stated otherwise).

Offsets are written as "pregnancy week N", counted the way Dutch care providers count them (week 40 is the Due date), or as "N days/weeks/months after birth". Where the law gives no deadline, the offset in the table is a suggested one for the app, and it is marked "(suggested)".

Sources are primary only: the laws themselves (fetched as XML from the official BWB repository behind wetten.overheid.nl, current versions valid on 2026-11-30), rijksoverheid.nl, uwv.nl, belastingdienst.nl, svb.nl, pns.nl, rivm.nl, zorginstituutnederland.nl, notaris.nl and the gemeente Utrecht. Some sites (svb.nl, amsterdam.nl, wetten.overheid.nl's web pages) blocked automated reading, so some of their content was seen only through search-result excerpts; where that matters it is flagged. This is research, not legal advice.

## Summary table

Steps in chronological order. "Required" means a legal duty or a legal condition for a right; "Recommended" means it is advised or needed in practice but nothing legal follows from skipping it.

| # | Step | Dutch term | Who | Deadline offset | Required? | Main source |
|---|---|---|---|---|---|---|
| 1 | First midwife appointment | Eerste afspraak verloskundige | Mother (partner welcome) | Pregnancy week 10 (usually week 7–10) | Recommended | Zorginstituut |
| 2 | Prenatal screening counselling | Uitgebreid gesprek prenatale screening | Mother (both) | Pregnancy week 10 | Optional | pns.nl |
| 3 | Pregnancy blood test | Bloedonderzoek zwangeren | Mother | Pregnancy week 13 (from week 8) | Recommended | pns.nl |
| 4 | NIPT (if wanted) | NIPT | Mother | From pregnancy week 10; suggested by week 14 | Optional | pns.nl |
| 5 | 13-week ultrasound (if wanted) | 13-wekenecho (eerste trimester SEO) | Mother | Pregnancy week 12+3 to 14+3 | Optional, study only | pns.nl |
| 6 | Book maternity care | Kraamzorg aanvragen | Either | From pregnancy week 12; suggested by week 16 | Recommended | Zorginstituut |
| 7 | Tell employer about the pregnancy | Zwangerschap melden bij werkgever | Mother | No legal deadline; suggested week 12–16 | Recommended | WAZO 3:3 |
| 8 | Recognise the unborn child, choose surname and gezag | Erkenning ongeboren vrucht, naamskeuze, gezag | Father, with mother | Any time in pregnancy; suggested by week 24 | Required for legal fatherhood | BW 1:203–204, 1:5, 1:251b |
| 9 | 20-week ultrasound (if wanted) | 20-wekenecho | Mother | Pregnancy week 18–21 | Optional | pns.nl |
| 10 | Put the child on childcare waiting lists | Inschrijven kinderopvang | Both | Suggested pregnancy week 20 | Recommended | rijksoverheid.nl |
| 11 | Whooping cough vaccination in pregnancy | 22-wekenprik (kinkhoestvaccinatie) | Mother | From pregnancy week 22; suggested by week 28 | Recommended | rivm.nl |
| 12 | Wills, guardian and (optionally) a notarial samenlevingscontract | Testament, voogdij, samenlevingscontract | Both (parents) | Suggested pregnancy week 30 | Recommended | notaris.nl, Belastingdienst |
| 13 | Register partner with pension funds; check life insurance beneficiaries | Partner aanmelden pensioenfonds, begunstiging | Both (parents) | Suggested pregnancy week 30 | Recommended | rijksoverheid.nl |
| 14 | Give employer the leave start date and pregnancy statement | Zwangerschapsverlof aanvragen | Mother | Pregnancy week 33 at the latest (3 weeks before leave starts) | Required | WAZO 3:1, 3:3 |
| 15 | Partner tells employer about birth leave and extra birth leave | Geboorteverlof en aanvullend geboorteverlof melden | Father | Pregnancy week 36 (4 weeks before) | Required notice | WAZO 4:3 |
| 16 | Check employer applied for the pregnancy benefit | WAZO-uitkering (zwangerschapsuitkering) | Mother (employer applies) | Pregnancy week 32–34 (4–2 weeks before leave) | Required (by employer) | uwv.nl |
| 17 | Start pregnancy leave | Zwangerschapsverlof ingaan | Mother | Between pregnancy week 34 and 36 | Required (latest week 36) | WAZO 3:1 |
| 18 | Tell employer the baby is born | Bevalling melden aan werkgever | Mother | 2 days after birth | Required | WAZO 3:3 |
| 19 | Register the birth (gives the BSN) | Geboorteaangifte | Father (obliged); mother may | 3 days after birth (day of birth not counted) | Required | BW 1:19e |
| 20 | RSV immunisation (born October–March) | RSV-prik | Either | 2 weeks after birth | Recommended | RVP schedule |
| 21 | Heel prick test | Hielprik | Either | 7 days after birth (usually day 4–7) | Recommended | pns.nl |
| 22 | Newborn hearing test | Gehoortest | Either | 7 days after birth (some regions: a few weeks) | Recommended | pns.nl |
| 23 | Take partner birth leave | Geboorteverlof opnemen | Father | Within 4 weeks after birth | Right, use-it-or-lose-it | WAZO 4:2 |
| 24 | First JGZ home visit | Huisbezoek jeugdverpleegkundige | Both | About 2 weeks after birth | Recommended | rijksoverheid.nl |
| 25 | Register the baby with a GP | Inschrijven bij huisarts | Either | Suggested 4 weeks after birth | Recommended | (no primary source found) |
| 26 | First consultatiebureau visit | Eerste bezoek consultatiebureau | Both | About 4 weeks after birth | Recommended | rijksoverheid.nl |
| 27 | Apply for child benefit | Kinderbijslag aanvragen | Either (one parent) | Suggested 6 weeks after birth (after SVB letter) | Required to receive it | AKW art 11, 14 |
| 28 | Kindgebonden budget and toeslagen check | Kindgebonden budget, toeslagen wijzigen | Either | Suggested 8 weeks after birth | Required to receive it | Belastingdienst |
| 29 | First vaccinations | Eerste vaccinaties RVP | Either | 9 weeks (if no 22-week shot) or 3 months after birth | Recommended | RVP schedule |
| 30 | Baby's health insurance | Baby aanmelden zorgverzekering | Either | 4 months after birth | Required | Zvw art 5 |
| 31 | Take additional birth leave | Aanvullend geboorteverlof opnemen | Father | Within 6 months after birth (notice 4 weeks before) | Right | WAZO 4:2a, 4:3 |
| 32 | Apply for childcare benefit | Kinderopvangtoeslag aanvragen | Either | 3 months after the month childcare starts | Required to receive it | Belastingdienst |
| 33 | Take paid parental leave | Betaald ouderschapsverlof | Each parent | Before the child turns 1 (notice 2 months before) | Right | WAZO 6:3, 6:5 |
| 34 | Passport or ID card (if travelling) | Paspoort of identiteitskaart kind | Both with gezag | Before first trip abroad | Required only for travel | rijksoverheid.nl |

That is 34 Steps. Steps 12 and 13 concern the parents rather than the Child (see "Child" and "Step" in `CONTEXT.md`).

## The Steps in detail

### 1. First midwife appointment (eerste afspraak verloskundige)

The mother chooses a verloskundige (or a GP or gynaecologist who does obstetric care) and makes the first appointment. The Zorginstituut says the first appointment is usually between week 7 and week 10 of the pregnancy, and the government advises booking as soon as you know you are pregnant. Midwife care is in the basic insurance package and is not subject to the eigen risico, but each insurer decides which providers it contracts, so it is worth checking the policy. The verloskundige also issues the zwangerschapsverklaring (pregnancy statement with the Due date) that the employer and UWV need later.

- Who: mother (partner may attend).
- Deadline: pregnancy week 10. Earliest: as soon as the pregnancy is known.
- Required: no, recommended. Missing it delays the counselling for screening (step 2) and the blood test (step 3).
- Source: https://www.zorginstituutnederland.nl/verzekerde-zorg/v/verloskundige-zorg-zvw (checked 2026-11-30).

### 2. Prenatal screening counselling (uitgebreid gesprek prenatale screening)

At the first visit the verloskundige asks whether the parents want information about screening for Down, Edwards and Patau syndromes and physical abnormalities. If they do, there is an extended counselling conversation, which pns.nl's timeline places "before week 10". The conversation is free.

- Who: mother, both parents are welcome.
- Deadline: pregnancy week 10.
- Required: no; screening is entirely optional.
- Source: https://www.pns.nl/tijdlijn-onderzoeken-tijdens-zwangerschap-en-na-geboorte, https://www.pns.nl/nipt (checked 2026-11-30).

### 3. Pregnancy blood test (bloedonderzoek zwangeren)

A blood test for blood group, antibodies and infections, offered to every pregnant woman between week 8 and week 13.

- Who: mother.
- Deadline: pregnancy week 13. Earliest: week 8.
- Required: no, but offered as standard care.
- Source: https://www.pns.nl/tijdlijn-onderzoeken-tijdens-zwangerschap-en-na-geboorte (checked 2026-11-30).

### 4. NIPT (if wanted)

The NIPT can be done from week 10. Both the counselling and the NIPT itself are free; follow-up tests can fall under the eigen risico. There is no formal "sign-up": after the counselling the verloskundige arranges where the blood is drawn. Results usually come within 10 days. Because a follow-up test and any decision take time, an early date is sensible; the week 14 deadline below is a suggestion, not a rule.

- Who: mother.
- Deadline: from pregnancy week 10; suggested by week 14.
- Required: no.
- Source: https://www.pns.nl/nipt (checked 2026-11-30).

### 5. 13-week ultrasound (13-wekenecho / eerste trimester SEO)

The 13-week anomaly scan is only offered within the national IMITAS research study, and taking part in the study is a condition. Its window is 12+3 to 14+3 weeks. On 22 September 2026 the Gezondheidsraad advised against offering it structurally in its original form, and the Minister of VWS will decide its future by the end of 2026. An older pns.nl notice said the study offer had been extended to 1 July 2026; I could not confirm what applies after that date (see "Could not confirm"). The 2026 tariff paid to providers is €163.48.

- Who: mother.
- Deadline: pregnancy week 12+3 to 14+3.
- Required: no; availability itself is uncertain from 2027.
- Source: https://www.pns.nl/professionals/nipt-seo/etseo/wat-is-het, https://www.pns.nl/nieuws/advies-gezondheidsraad-over-13-wekenecho-gepubliceerd (checked 2026-11-30).

### 6. Book maternity care (kraamzorg aanvragen)

Parents register with a kraamzorg organisation; many accept registrations from week 12. They may choose the organisation, but the insurer contracts only some of them, which affects reimbursement, so registering via or after checking with the insurer is the usual route. About two months before the birth there is an intake. After the birth the kraamverzorgende and verloskundige set the hours: at least 24 and at most 80. Staff shortages can mean fewer hours. In 2026 the eigen bijdrage for kraamzorg at home is €5.70 per hour (no eigen bijdrage in hospital with a medical reason; extra costs in a birth centre without one). Some supplementary policies (aanvullende verzekering) reimburse the eigen bijdrage; that is insurer-specific. The Zorginstituut gives no deadline, but places run out regionally, so the app should suggest booking early.

- Who: either parent.
- Deadline: from pregnancy week 12; suggested by week 16.
- Required: no, recommended. Missing it risks no or fewer kraamzorg hours.
- Source: https://www.zorginstituutnederland.nl/verzekerde-zorg/k/kraamzorg-zvw (checked 2026-11-30); amount in Regeling zorgverzekering art. 2.36.

### 7. Tell the employer about the pregnancy

The law sets no deadline for telling the employer that you are pregnant; the only fixed deadline is that the leave start date must be given at least three weeks before leave begins (step 14). Telling earlier lets the employer adapt work that is risky in pregnancy (the RIVM publishes factsheets on this). The suggested week 12–16 reflects common practice after the first scan, not a rule.

- Who: mother.
- Deadline: none in law; suggested pregnancy week 12–16.
- Required: no (until step 14).
- Source: WAZO art. 3:3 (via https://wetten.overheid.nl/BWBR0013008) (checked 2026-11-30).

### 8. Recognise the unborn child, choose surname and gezag (erkenning ongeboren vrucht)

This is the most important Step for an unmarried couple. Without erkenning the father is not the child's legal parent: the child has no legal father, does not inherit from him, and he has no gezag.

What the law says:

- Erkenning is done by a deed made by the ambtenaar van de burgerlijke stand (at any gemeente) or by a notary (BW 1:203). It can be done before the birth ("erkenning ongeboren vrucht") or at the birth registration.
- It needs the mother's prior written consent while the child is under 16; that consent can be given when the deed is drawn up (BW 1:204 lid 1c and lid 2). Gemeenten therefore either have the mother come along or accept a signed consent form plus a copy of her ID.
- Surname: without a declaration the child keeps the mother's surname. Mother and erkenner can jointly declare at the erkenning that the child gets the father's surname, or both surnames in an order they choose (BW 1:5 lid 2, which also applies to erkenning of an unborn child). The double surname option has existed since 1 January 2024. Because it is a joint declaration, the mother must be present when the first child together gets the father's surname or a combined name. The choice binds later children of the same parents and generally cannot be changed.
- Gezag: since 1 January 2023, the mother and the person who recognised the child exercise gezag jointly (BW 1:251b lid 1). This is automatic, without a court or register request. Exceptions: a guardian has gezag, nobody has gezag (for example a minor mother without a guardian), the mother already shares gezag with someone else, or the recogniser previously had gezag over the child. The mother gets sole gezag only if mother and recogniser declare so at the erkenning (or if the court replaced her consent) (BW 1:251b lid 2). Utrecht and Amsterdam require the mother in person for that declaration. Gemeenten note the gezag choice cannot later be changed at the gemeente, only via the court.
- Erkenning made before 1 January 2023 does not give gezag automatically; parents of such children must still request it.
- Documents (Utrecht): a valid ID of both parents; more documents if either was born abroad or recently moved to the Netherlands. Costs vary per gemeente and were not stated on the Utrecht page.

Timing: there is no earliest week in law (only that there is a pregnancy). Doing it during pregnancy means the child has a legal father from birth, which matters if the baby comes early or something happens at the birth. The suggested deadline of week 24 leaves margin for a premature birth.

- Who: father, with the mother (in person for name choice or sole-gezag declaration; otherwise written consent may do).
- Deadline: any time in pregnancy; suggested by pregnancy week 24. Latest possible: at the geboorteaangifte (it can also be done later, but then the child has no legal father in between).
- Required: legally required for the father to be a parent; recommended to do before birth.
- Consequence of missing it: no legal fatherhood, no gezag, no inheritance from the father, and the father's leave rights become weaker (see steps 15, 23, 33).
- Sources: BW 1:5, 1:203, 1:204, 1:251b (https://wetten.overheid.nl/BWBR0002656); https://www.rijksoverheid.nl/themas/familie-zorg-en-gezondheid/ouderlijk-gezag/gezamenlijk-gezag-door-erkenning-vanaf-2023; https://www.rijksoverheid.nl/onderwerpen/ouderlijk-gezag/vraag-en-antwoord/wanneer-krijg-ik-niet-automatisch-gezamenlijk-gezag-door-erkenning-kind; https://loket.digitaal.utrecht.nl/nl/producten/kind-erkennen; https://www.notaris.nl/samen-verder/kinderen-krijgen (checked 2026-11-30).

### 9. 20-week ultrasound (20-wekenecho)

The structural anomaly scan is offered between week 18 and week 21. It is optional and part of the prenatal screening programme.

- Who: mother.
- Deadline: pregnancy week 18–21.
- Required: no.
- Source: https://www.pns.nl/tijdlijn-onderzoeken-tijdens-zwangerschap-en-na-geboorte (checked 2026-11-30).

### 10. Put the child on childcare waiting lists (inschrijven kinderopvang)

No rule exists for this. The government advises starting the search as early as possible and taking waiting lists into account, and points to the Landelijk Register Kinderopvang (LRK) to find registered providers. Only LRK-registered childcare qualifies for kinderopvangtoeslag. The government's own waiting-time research found that in late 2023, 15% of parents waited more than three months past their preferred start date. Many providers accept registrations during pregnancy, so the app should suggest it mid-pregnancy.

- Who: both.
- Deadline: suggested pregnancy week 20.
- Required: no.
- Source: https://www.rijksoverheid.nl/documenten/videos/2026/04/21/uitlegvideo-over-zwangerschap, https://www.rijksoverheid.nl/actueel/nieuws/2024/04/04/nieuwe-acties-tegen-personeelstekorten-kinderopvang (checked 2026-11-30).

### 11. Whooping cough vaccination in pregnancy (22-wekenprik)

From week 22 until the birth, the pregnant mother can get the DKT vaccine (diphtheria, whooping cough, tetanus), which protects the baby from birth. It is free, and she books it herself with the JGZ (usually the consultatiebureau). The RIVM also offers a free flu shot from week 22 if it falls between 15 October and 1 March. An RSV vaccine in pregnancy exists but is not in the programme and is not reimbursed; babies themselves get free RSV immunisation via the RVP (step 20). Whether the mother had the 22-week shot changes the baby's schedule (step 29).

- Who: mother.
- Deadline: from pregnancy week 22; suggested by week 28 (any time before birth works, but early in the window gives the baby more antibodies).
- Required: no, recommended.
- Source: https://www.rivm.nl/zwangerschap-en-infectieziekten/vaccinaties-tijdens-zwangerschap, https://rijksvaccinatieprogramma.nl/vaccinaties/vaccinatieschema (checked 2026-11-30).

### 12. Wills, guardian and a notarial samenlevingscontract (testament, voogdij, samenlevingscontract)

A parent-level Step. For this couple the law gives the surviving partner almost nothing:

- Without a will, an unmarried partner is not an heir. If one parent dies, the child (once recognised) inherits everything, and the surviving partner may only stay in the home for six months. A samenlevingscontract cannot make a partner an heir; only a will can. notaris.nl advises unmarried parents to both make a will.
- A will can also name a guardian (voogd) for the child if both parents die. With joint gezag (step 8), the surviving parent keeps gezag alone, so the guardian only matters if both die.
- Inheritance tax: an unmarried partner counts as a "partner" for erfbelasting only if, for at least six months before the death, they had a notarial samenlevingscontract with a mutual care obligation and lived at the same registered address (or after five years at the same address without a contract). Then the 2026 partner exemption is €828,035. Otherwise the partner is an "other recipient" with an exemption of only €2,769 in 2026 and the highest rates. Children's exemption in 2026 is €26,230.
- A samenlevingscontract can include a verblijvingsbeding, which passes jointly owned assets (such as the house) to the survivor.

- Who: both parents.
- Deadline: none; suggested pregnancy week 30 (so the six-month condition for the tax partnership starts running early).
- Required: no, strongly recommended for unmarried parents.
- Sources: https://www.notaris.nl/samen-verder/kinderen-krijgen, https://www.notaris.nl/testament/wat-u-in-een-testament-kunt-regelen-voor-uw-partner, https://www.belastingdienst.nl/wps/wcm/connect/nl/erfbelasting/content/partners-voor-de-erfbelasting, https://www.belastingdienst.nl/wps/wcm/connect/nl/erfbelasting/content/vrijstelling-erfbelasting (checked 2026-11-30).

### 13. Register the partner with pension funds; check life insurance beneficiaries

Another parent-level Step. The government advises unmarried cohabitants to report the partner to each pension fund or insurer ("Meld aan uw pensioenfonds of pensioenverzekeraar als u ongehuwd samenwoont"). Without that, the partner may not get the partnerpensioen and would have to prove cohabitation after the death (for example six months at the same address plus a child or home together). Many funds require a (notarial) samenlevingscontract as proof, so this Step often depends on step 12. The new pension rules (Wtp) apply at the latest from 1 January 2028 and may change survivor's pensions per scheme. Life insurance and annuity policies name beneficiaries by policy; there is no central rule, so the Step is a check.

- Who: both parents.
- Deadline: none; suggested pregnancy week 30.
- Required: no, recommended.
- Source: https://www.rijksoverheid.nl/vraag-en-antwoord/pensioen/wat-verandert-er-in-het-nabestaandenpensioen-door-de-nieuwe-pensioenregels (checked 2026-11-30); find funds via mijnpensioenoverzicht.nl.

### 14. Give the employer the leave start date (zwangerschapsverlof aanvragen)

The mother must tell her employer the day her pregnancy leave starts at least three weeks before that day (WAZO 3:3 lid 1a), together with the doctor's or midwife's written statement of the expected date (WAZO 3:1 lid 2). Leave must start no later than four weeks before the day after the Due date, so the latest possible notice is seven weeks before the Due date, which the government also states ("ten minste 7 weken voor uw uitgerekende bevallingsdatum").

- Who: mother.
- Deadline: pregnancy week 33 at the latest (3 weeks before the chosen start, which is between week 34 and 36).
- Required: yes.
- Source: WAZO art. 3:1, 3:3; https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zwangerschap-en-geboorte/aanvragen-zwangerschapsverlof-en-zwangerschapsuitkering (checked 2026-11-30).

### 15. Partner tells the employer about birth leave and additional birth leave

The partner must notify the employer in writing or electronically at least four weeks before the start of both geboorteverlof and aanvullend geboorteverlof, stating the period and spread (WAZO 4:3 lid 2). Start and end can be tied to the date of birth. If timely notice is impossible (for example an early birth), notice must be given as soon as possible. Note that the government page and checklist say only "as soon as possible after the birth" for the one-week leave; the statute is stricter.

The partner qualifies if he lives with the mother unmarried or has recognised the child (WAZO 4:2), so erkenning (step 8) secures the right even without being registered at the same address.

- Who: father.
- Deadline: pregnancy week 36 (four weeks before the Due date) for the birth leave; for the additional leave, four weeks before it starts.
- Required: yes, as a notice rule.
- Source: WAZO art. 4:2, 4:3; https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zwangerschap-en-geboorte/aanvullend-geboorteverlof-aanvragen (checked 2026-11-30).

### 16. Check the employer applied for the pregnancy benefit (WAZO-uitkering)

For employees the employer applies to UWV, in one go, for the pregnancy and maternity benefit (via the Verzuimmelder, message "WAZO-verlof"), between four and two weeks before leave starts. The benefit is 100% of the daily wage up to the maximum daily wage (€309.91 gross per day on UWV's current page). The employee supplies the Due date from the zwangerschapsverklaring. If the employer cannot or will not apply, or the contract ends within ten weeks before the Due date, the employee contacts UWV herself.

Self-employed: a self-employed mother applies herself for the ZEZ benefit between four and two weeks before it starts, for at least 16 weeks; late applications can be paid up to one year back. The planned Verlofwet (2028) would base the ZEZ amount on profit instead of hours.

- Who: mother (the employer applies).
- Deadline: pregnancy week 32–34 (four to two weeks before the leave start).
- Required: yes, by the employer.
- Source: https://www.uwv.nl/nl/zwangerschapsverlof-bevallingsverlof/zwangerschapsverlof-aanvragen, https://www.uwv.nl/nl/zez, https://www.uwv.nl/nl/premies-bedragen/maximum-dagloon (checked 2026-11-30).

### 17. Start pregnancy leave (zwangerschapsverlof)

Pregnancy leave may start six weeks before the day after the Due date and must start no later than four weeks before it (WAZO 3:1 lid 2). Maternity leave (bevallingsverlof) starts the day after the birth and lasts ten consecutive weeks, plus any days by which pregnancy leave was shorter than six weeks (counted to the Due date or, if earlier, the birth). The total is therefore at least 16 weeks. If the baby is born late, the extra days in pregnancy leave do not reduce the ten weeks. If the baby is in hospital for more than seven days during maternity leave, the leave is extended by up to ten weeks (statute) — UWV's page says "up to 9 weeks", a small discrepancy flagged below. Twins: start 10 to 8 weeks before.

- Who: mother.
- Deadline: between pregnancy week 34 and 36.
- Required: yes (latest start four weeks before the Due date).
- Source: WAZO art. 3:1; https://www.uwv.nl/nl/zwangerschapsverlof-bevallingsverlof/zwangerschapsverlof-bevallingsverlof-berekenen (checked 2026-11-30).

### 18. Tell the employer the baby is born

A small statutory duty that is easy to miss: the mother must report the birth to her employer no later than the second day after the birth (WAZO 3:3 lid 1b). The partner in practice tells his employer at the same moment to start birth leave.

- Who: mother.
- Deadline: 2 days after birth.
- Required: yes.
- Source: WAZO art. 3:3 (checked 2026-11-30).

### 19. Register the birth (geboorteaangifte), which gives the BSN

- Deadline: the law says the declaration must be made "binnen drie dagen na de dag der bevalling" (BW 1:19e lid 7), so the day of birth does not count. Under the general rules for deadlines, if the last day falls on a Saturday, Sunday or public holiday the deadline moves to the next working day, with at least two working days in total. The main rijksoverheid page gives a table (for example a birth on Saturday must be declared by Tuesday). A late declaration is reported by the registrar to the public prosecutor (Openbaar Ministerie), and the government warns of a possible fine. Note that the rijksoverheid "checklist" page says "within 3 working days", which is looser than the statute and the main page; the app should use calendar days.
- Who: the father (or duomoeder) is obliged to declare in person; the mother may declare but is not obliged (BW 1:19e lid 2–3). Electronic declaration, where the gemeente offers it, may be done only by the mother or the father, and needs both BSNs and confirmation by the doctor or midwife (lid 1 and 10).
- Where: the gemeente where the child was born (for a hospital birth, the hospital's gemeente), not necessarily where the parents live.
- What to bring: the declarer's ID (lid 8); the details of the birth, sex, first names, and the mother's details; the "erkenning ongeboren vrucht" deed if the child was recognised in another gemeente or by a notary. If not yet recognised, the father can recognise at the declaration with the mother's consent; for a first child the mother must come along if the child gets the father's surname.
- Results: the child is registered in the BRP and gets a BSN. The gemeente passes the birth to the SVB, which writes about kinderbijslag two to four weeks later. It is free.

- Who: father (obliged); mother may.
- Deadline: 3 days after birth, day of birth not counted, extended past weekends and holidays.
- Required: yes.
- Source: BW 1:19e (https://wetten.overheid.nl/BWBR0002656); https://www.rijksoverheid.nl/onderwerpen/aangifte-geboorte-en-naamskeuze-kind/vraag-en-antwoord/aangifte-geboorte; https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zwangerschap-en-geboorte/checklist-kind-krijgen (checked 2026-11-30).

### 20. RSV immunisation (for babies born October to March)

Since autumn 2025 all babies are offered free RSV immunisation through the RVP. Babies born October to March get it within two weeks of birth; babies born April to September get it in September or October of their first season. A maternal RSV vaccination does not rule out the baby's immunisation.

- Who: either parent (JGZ arranges).
- Deadline: 2 weeks after birth (October–March births); otherwise the next September/October.
- Required: no, recommended. Because the deadline depends on birth month, the app may need a conditional Step.
- Source: https://rijksvaccinatieprogramma.nl/vaccinaties/vaccinatieschema, https://www.rivm.nl/zwangerschap-en-infectieziekten/vaccinaties-tijdens-zwangerschap (checked 2026-11-30).

### 21. Heel prick test (hielprik)

A JGZ screener visits at home in the first week after birth, after the birth has been declared at the gemeente. It is free and voluntary (consent is asked). The screening programme's professional guidance aims for 72 to 168 hours after birth; the public page says only "the first week".

- Who: either parent (it happens at home).
- Deadline: 7 days after birth.
- Required: no, recommended. Missing it means late detection of treatable rare diseases.
- Source: https://www.pns.nl/hielprik (checked 2026-11-30).

### 22. Newborn hearing test (gehoortest)

In most regions the hearing test is done at home between day 4 and day 7, often together with the hielprik (guideline: from 96 hours and within 168 hours). In parts of Zuid-Holland and Gelderland it is done at the consultatiebureau when the baby is a few weeks old. pns.nl's timeline says "first month". Free and voluntary. After more than 24 hours in the NICU a different test is done there; parents must tell the consultatiebureau.

- Who: either.
- Deadline: 7 days after birth (regional variant: about 1 month).
- Required: no, recommended.
- Source: https://www.pns.nl/neonatale-screeningen/gehoortest-baby, https://www.pns.nl/tijdlijn-onderzoeken-tijdens-zwangerschap-en-na-geboorte (checked 2026-11-30).

### 23. Take partner birth leave (geboorteverlof)

One times the weekly working hours, at full pay from the employer, within four weeks from the day after the birth (WAZO 4:2). Days can be spread over those four weeks. Unused days lapse. Self-employed partners have no statutory birth leave.

- Who: father.
- Deadline: within 4 weeks after birth.
- Required: a right, not a duty.
- Source: WAZO art. 4:2; https://www.rijksoverheid.nl/themas/familie-zorg-en-gezondheid/zwangerschap-en-geboorte/geboorteverlof (checked 2026-11-30).

### 24. First JGZ home visit (huisbezoek)

The first JGZ contact is usually a home visit by a youth nurse in the second week after birth; the JGZ is informed through the birth registration. In Utrecht this visit also does an early screening for voorschoolse educatie. Some JGZ organisations also offer a prenatal home visit (not universal).

- Who: both.
- Deadline: about 2 weeks after birth (the JGZ schedules it; the Step is to be reachable and to call if no one has been in touch).
- Required: no.
- Source: https://www.rijksoverheid.nl/onderwerpen/jeugdhulp/vraag-en-antwoord/wat-is-het-digitaal-dossier-jeugdgezondheidszorg (checked 2026-11-30).

### 25. Register the baby with a GP (inschrijven bij huisarts)

There is no legal deadline and I found no primary government source giving one. Practices usually register a newborn on request of the parents. Suggested as a Step so the baby has a GP for illness outside JGZ visits.

- Who: either.
- Deadline: suggested 4 weeks after birth.
- Required: no.
- Source: none found (see "Could not confirm").

### 26. First consultatiebureau visit

The consultatiebureau invites parents when the baby is about one month old, then follows the baby with regular visits and the vaccinations.

- Who: both.
- Deadline: about 4 weeks after birth (by invitation).
- Required: no, but it is where the RVP vaccinations happen.
- Source: https://www.rijksoverheid.nl/onderwerpen/zwangerschap-en-geboorte/vraag-en-antwoord/bij-wie-kan-ik-terecht-met-vragen-over-de-gezondheid-en-opvoeding-van-mijn-kind (checked 2026-11-30).

### 27. Apply for child benefit (kinderbijslag)

For a first child, kinderbijslag is not automatic. After the geboorteaangifte the SVB sends a letter in two to four weeks, and one parent then applies online with DigiD (paper on request). For later children already in an existing claim the SVB adjusts automatically. If the birth was not declared within one month (or happened abroad), the parents must report it to the SVB themselves.

The right exists for a calendar quarter when the conditions are met on its first day (AKW art. 11), so the first quarter paid is the one after the birth; it is paid after each quarter ends. The right does not start earlier than one year before the first day of the quarter in which the application was made (AKW art. 14 lid 5), so a late application loses money after about a year. Amounts for age 0–5 in 2026: €295.07 per quarter in Q1–Q2 and €298.40 from 1 July 2026.

- Who: either (one parent becomes the recipient; that parent must also apply for kindgebonden budget).
- Deadline: suggested 6 weeks after birth (after the SVB letter); hard loss only after about a year.
- Required: required to receive it.
- Source: AKW art. 11, 14 (https://wetten.overheid.nl/BWBR0002368); https://www.rijksoverheid.nl/onderwerpen/kinderbijslag/vraag-en-antwoord/hoe-vraag-ik-kinderbijslag-aan; https://www.svb.nl/nl/kinderbijslag/bedragen-betaaldagen/bedragen-kinderbijslag (seen via search excerpt only) (checked 2026-11-30).

### 28. Kindgebonden budget and toeslagen check

Kindgebonden budget is an income-dependent allowance from Dienst Toeslagen. If the family already receives another toeslag (zorgtoeslag, huurtoeslag, kinderopvangtoeslag) and gets kinderbijslag, it is granted automatically and a letter follows within eight weeks of the birth. If not, the parent who receives kinderbijslag must apply via Mijn toeslagen. It starts on the first day of the month after the birth. With two incomes it may well be zero, but a check is cheap. The birth can also change existing toeslagen, which must be reported. For 2026, zorgtoeslag, huurtoeslag and kindgebonden budget can be requested until 31 December 2027 (per a Belastingdienst page; see caveat).

For unmarried parents, a shared child generally makes them each other's toeslagpartner when they live at the same address, which affects all toeslagen. I could not fetch a primary page that states this for the 2026 rules (see "Could not confirm").

- Who: either (the kinderbijslag recipient applies).
- Deadline: suggested 8 weeks after birth.
- Required: required to receive it.
- Source: https://www.belastingdienst.nl/wps/wcm/connect/nl/toeslagen-jongeren/content/ik-krijg-een-kind, https://www.belastingdienst.nl/wps/wcm/connect/nl/kindgebonden-budget/content/hoe-moet-ik-kindgebonden-budget-aanvragen, https://www.belastingdienst.nl/wps/wcm/connect/nl/toeslagen/content/tot-wanneer-kan-ik-toeslag-aanvragen (checked 2026-11-30).

### 29. First vaccinations (Rijksvaccinatieprogramma)

The current RVP schedule: RSV (step 20); at 6–9 weeks rotavirus plus DKTP-Hib-HepB, but the DKTP-Hib-HepB dose at 6–9 weeks is only given if the mother did not have the whooping cough vaccination in pregnancy; then at 3 months rotavirus, DKTP-Hib-HepB and pneumococcal; at 5 and 12 months DKTP-Hib-HepB and pneumococcal; at 14 months MMR and MenACWY. The schedule changed in 2025 (RSV and rotavirus were added). The JGZ sends invitations.

- Who: either.
- Deadline: 9 weeks after birth (first appointment, rotavirus, and DKTP if no 22-week shot); 3 months after birth otherwise.
- Required: no, voluntary, but strongly recommended.
- Source: https://rijksvaccinatieprogramma.nl/vaccinaties/vaccinatieschema (checked 2026-11-30).

### 30. Baby's health insurance (baby aanmelden bij zorgverzekeraar)

Basic health insurance is compulsory from birth. A health insurance normally starts on the day the insurer receives the request (Zvw art. 5 lid 1), but it works backwards to the day the obligation began if it starts within four months of that day (art. 5 lid 5a). So registering within four months gives cover from the birth date; registering later gives cover only from the registration date, leaving the earliest weeks (often the most expensive ones) uninsured. The baby need not be with the parents' insurer. Children under 18 pay no premium and no eigen risico.

- Who: either.
- Deadline: 4 months after birth (suggested earlier, for example 2 weeks, since it is easy once the BSN is known).
- Required: yes.
- Source: Zvw art. 5 (https://wetten.overheid.nl/BWBR0018450); https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zwangerschap-en-geboorte/checklist-kind-krijgen (checked 2026-11-30).

### 31. Take additional birth leave (aanvullend geboorteverlof)

After the one-week birth leave, the partner may take up to five whole weeks of additional leave (based on weekly hours) within six months of the birth (WAZO 4:2a). It is unpaid by the employer; UWV pays 70% of the daily wage, capped at 70% of the maximum daily wage (WAZO 4:2b). Notice: at least four weeks before it starts (WAZO 4:3 lid 2). The employer applies to UWV, from four weeks before until four weeks after the last leave day. The employer may change the planned spread for a weighty business reason up to two weeks before.

- Who: father.
- Deadline: notice 4 weeks before; leave within 6 months after birth.
- Required: a right.
- Source: WAZO art. 4:2a, 4:2b, 4:3; https://www.uwv.nl/nl/aanvullend-geboorteverlof/aanvullend-geboorteverlof-aanvragen (checked 2026-11-30).

### 32. Apply for childcare benefit (kinderopvangtoeslag)

Both parents (toeslagpartners) must work, the childcare must be in the LRK, and the child must be born and have a BSN. Apply in Mijn toeslagen once the contract is signed, and no later than three months after the month in which childcare starts; otherwise money is lost (Belastingdienst example: start 10 April 2026, apply by 31 July 2026). For 2026, working parents with income up to €56,000 get 96% of the maximum hourly price reimbursed. See "Changes 2025–2026" for 2027 and the planned new system.

- Who: either.
- Deadline: 3 months after the month childcare starts (offset in the app depends on the chosen start; a sensible default is "when childcare starts", around 4–6 months after birth).
- Required: required to receive it.
- Source: https://www.belastingdienst.nl/wps/wcm/connect/nl/kinderopvangtoeslag/content/kan-ik-kinderopvangtoeslag-krijgen, https://www.rijksoverheid.nl/actueel/nieuws/2025/09/16/meer-te-besteden-in-2026-hogere-vergoeding-kinderopvang-voor-werkenden (checked 2026-11-30).

### 33. Take paid parental leave (betaald ouderschapsverlof)

Each parent has 26 times the weekly hours of parental leave. Of that, up to nine times the weekly hours is paid by UWV at 70% of the daily wage (capped at 70% of the maximum daily wage) if taken before the child turns one (WAZO 6:3). The notice is at least two months before the leave starts, in writing (WAZO 6:5); the employer cannot refuse the leave but may, for a weighty interest, change how it is spread up to four weeks before. The employer applies to UWV. Some collective agreements top up the benefit.

For an unmarried father the right depends on being a legal parent (erkenning) or living at the same BRP address and caring for the child (WAZO 6:1).

- Who: each parent separately.
- Deadline: leave must happen before 12 months after birth; notice two months before. A sensible Step deadline is "notice by 10 months after birth" or earlier depending on when leave is planned.
- Required: a right; unused paid weeks after the first birthday become unpaid leave.
- Source: WAZO art. 6:1, 6:3, 6:5; https://www.uwv.nl/nl/betaald-ouderschapsverlof/betaald-ouderschapsverlof-opnemen; https://www.uwv.nl/nl/aanvullend-geboorteverlof/hoogte-uitkering-aanvullend-geboorteverlof-betaald-ouderschapsverlof (checked 2026-11-30).

### 34. Passport or ID card for the child (optional)

A child of any age needs its own valid passport or ID card to travel abroad. Documents for under-18s are valid for five years. The child must be present at the application. For a child under 12, consent of the parents with gezag is needed for both a passport and an ID card (written consent with a copy of ID if one parent cannot come). With joint gezag through erkenning, that means both parents. 2026 maximum fees for under-18s: passport €67.05, ID card €43.20 (the gemeente may charge less).

- Who: both parents with gezag.
- Deadline: before the first trip abroad (not seeded with a fixed offset, or "optional").
- Required: only for travel.
- Source: https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/heeft-mijn-kind-een-eigen-paspoort-of-identiteitskaart-nodig, https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/duur-geldigheid-paspoort-of-nederlandse-identiteitskaart, https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/paspoort-en-identiteitskaart/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten (checked 2026-11-30).

## Changes 2025–2026 (and announced for later)

- **Kinderopvangtoeslag 2026**: parents with income up to €56,000 get 96% of the maximum hourly price; the maximum hourly price rose by 4.84%.
- **Kinderopvangtoeslag 2027 (plan)**: at Prinsjesdag 2026 the cabinet sent an amending decision raising reimbursement percentages by €322 million, less than earlier planned. The maximum percentage would apply up to a joint income of about €72,000. Maximum hourly prices 2027: daycare €11.23 → €11.60, after-school care €9.98 → €10.31, host-parent care €8.49 → €8.77. Exact 2027 percentages were not published on that page. Source: https://www.rijksoverheid.nl/actueel/nieuws/2026/09/21/kabinet-zet-belangrijke-stap-naar-nieuwe-financieringsstelsel-kinderopvang.
- **New childcare financing (plan, 2029)**: kinderopvangtoeslag would be replaced by an income-independent payment directly to childcare providers, with all working parents getting 95.6% of the maximum hourly price (other government pages say 96%). The bill went to the Raad van State in September 2026; it is not law. Earlier plans named 2027 or 2028, so the date has moved.
- **Kinderbijslag**: raised from 1 July 2026 (age 0–5: €295.07 → €298.40 per quarter).
- **Leave**: no changes in 2025–2026 to the 70% pay for aanvullend geboorteverlof and betaald ouderschapsverlof; the WAZO version valid on 2026-11-30 dates from 1 January 2025. The maximum daily wage changes each 1 January and 1 July (currently €309.91 per day per UWV).
- **Verlofwet (plan, 2028)**: the cabinet published a bill for consultation on 29 June 2026 that would merge leave rules, equalise the windows in which most leave can be taken (often to a half-year), allow applications before, during or after the leave, and base the self-employed ZEZ benefit on profit. It says leave duration and benefit levels do not change. Intended start 2028. Source: https://www.rijksoverheid.nl/actueel/nieuws/2026/06/29/het-kabinet-komt-met-overzichtelijkere-regels-in-verlofwet.
- **13-week ultrasound**: Gezondheidsraad advice of 22 September 2026 against structural introduction in its original form; ministerial decision due by end 2026.
- **RVP**: RSV immunisation for babies (born from 1 April 2025) since autumn 2025, and rotavirus added to the schedule in 2025.
- **Kraamzorg eigen bijdrage**: €5.70 per hour in 2026 (an older rijksoverheid page still shows €5.10).
- **Pensions**: new pension rules (Wtp) apply at the latest from 1 January 2028 and change survivor's pension arrangements per scheme.
- **Earlier changes still relevant**: automatic joint gezag through erkenning since 1 January 2023; double surname option since 1 January 2024.

## Could not confirm

- **13-week ultrasound after 1 July 2026**: whether the IMITAS study offer was extended again past 1 July 2026, and the minister's end-2026 decision.
- **Birth registration wording**: the rijksoverheid checklist says "within 3 working days" while the statute and the main rijksoverheid page say three days after the day of birth with a weekend/holiday extension. I used the statute. Amsterdam's own page (blocked for automated reading) reportedly gives a slightly more generous table.
- **Hospital extension of maternity leave**: WAZO 3:1 lid 5 says up to ten weeks; UWV's page says up to nine weeks. I could not resolve which is current in practice.
- **SVB pages** (kinderbijslag application, amounts) and **Amsterdam pages** blocked automated reading; their content was seen only via search excerpts. The quarter rule and the one-year limit were confirmed in the AKW statute.
- **Toeslagpartner status for unmarried parents with a shared child**, and the new "until 31 December of the following year" deadline for applying for 2026 toeslagen (previously 1 September), were seen only in excerpts.
- **GP registration for the baby**: no primary source found giving a deadline or procedure.
- **Erkenning fee**: costs differ per gemeente and were not on the Utrecht page.
- **Kraamzorg booking deadline**: no official deadline exists; "week 12" is when many organisations accept registrations, and the week 16 deadline is a suggestion.
- **Anw survivor's benefit** (SVB) for an unmarried partner with a young child was not researched because svb.nl was not readable.
- **Life insurance beneficiary rules**: policy-specific; no primary government source.

## Sources

Laws (current versions from the official BWB repository, as published on wetten.overheid.nl):

- Burgerlijk Wetboek Boek 1 (art. 1:5, 1:19e, 1:203, 1:204, 1:251b, 1:252): https://wetten.overheid.nl/BWBR0002656
- Wet arbeid en zorg (art. 3:1, 3:3, 4:2, 4:2a, 4:2b, 4:3, 6:1, 6:3, 6:5): https://wetten.overheid.nl/BWBR0013008
- Zorgverzekeringswet (art. 5): https://wetten.overheid.nl/BWBR0018450
- Algemene Kinderbijslagwet (art. 11, 14): https://wetten.overheid.nl/BWBR0002368

Government and agency pages (all checked 2026-11-30):

- https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zwangerschap-en-geboorte/checklist-kind-krijgen
- https://www.rijksoverheid.nl/onderwerpen/aangifte-geboorte-en-naamskeuze-kind/vraag-en-antwoord/aangifte-geboorte
- https://www.rijksoverheid.nl/themas/familie-zorg-en-gezondheid/ouderlijk-gezag/gezamenlijk-gezag-door-erkenning-vanaf-2023
- https://www.rijksoverheid.nl/onderwerpen/ouderlijk-gezag/vraag-en-antwoord/wanneer-krijg-ik-niet-automatisch-gezamenlijk-gezag-door-erkenning-kind
- https://www.rijksoverheid.nl/themas/familie-zorg-en-gezondheid/zwangerschap-en-geboorte/geboorteverlof
- https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zwangerschap-en-geboorte/aanvragen-zwangerschapsverlof-en-zwangerschapsuitkering
- https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zwangerschap-en-geboorte/aanvullend-geboorteverlof-aanvragen
- https://www.rijksoverheid.nl/onderwerpen/kinderbijslag/vraag-en-antwoord/hoe-vraag-ik-kinderbijslag-aan
- https://www.rijksoverheid.nl/actueel/nieuws/2025/09/16/meer-te-besteden-in-2026-hogere-vergoeding-kinderopvang-voor-werkenden
- https://www.rijksoverheid.nl/actueel/nieuws/2026/09/21/kabinet-zet-belangrijke-stap-naar-nieuwe-financieringsstelsel-kinderopvang
- https://www.rijksoverheid.nl/actueel/nieuws/2026/06/29/het-kabinet-komt-met-overzichtelijkere-regels-in-verlofwet
- https://www.rijksoverheid.nl/vraag-en-antwoord/pensioen/wat-verandert-er-in-het-nabestaandenpensioen-door-de-nieuwe-pensioenregels
- https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/heeft-mijn-kind-een-eigen-paspoort-of-identiteitskaart-nodig
- https://www.rijksoverheid.nl/onderwerpen/jeugdhulp/vraag-en-antwoord/wat-is-het-digitaal-dossier-jeugdgezondheidszorg
- https://www.uwv.nl/nl/zwangerschapsverlof-bevallingsverlof/zwangerschapsverlof-aanvragen
- https://www.uwv.nl/nl/zwangerschapsverlof-bevallingsverlof/zwangerschapsverlof-bevallingsverlof-berekenen
- https://www.uwv.nl/nl/aanvullend-geboorteverlof/aanvullend-geboorteverlof-aanvragen
- https://www.uwv.nl/nl/aanvullend-geboorteverlof/hoogte-uitkering-aanvullend-geboorteverlof-betaald-ouderschapsverlof
- https://www.uwv.nl/nl/betaald-ouderschapsverlof/betaald-ouderschapsverlof-opnemen
- https://www.uwv.nl/nl/zez
- https://www.uwv.nl/nl/premies-bedragen/maximum-dagloon
- https://www.svb.nl/nl/kinderbijslag/bedragen-betaaldagen/bedragen-kinderbijslag
- https://www.belastingdienst.nl/wps/wcm/connect/nl/toeslagen-jongeren/content/ik-krijg-een-kind
- https://www.belastingdienst.nl/wps/wcm/connect/nl/kinderopvangtoeslag/content/kan-ik-kinderopvangtoeslag-krijgen
- https://www.belastingdienst.nl/wps/wcm/connect/nl/erfbelasting/content/partners-voor-de-erfbelasting
- https://www.belastingdienst.nl/wps/wcm/connect/nl/erfbelasting/content/vrijstelling-erfbelasting
- https://www.pns.nl/tijdlijn-onderzoeken-tijdens-zwangerschap-en-na-geboorte
- https://www.pns.nl/nipt
- https://www.pns.nl/professionals/nipt-seo/etseo/wat-is-het
- https://www.pns.nl/nieuws/advies-gezondheidsraad-over-13-wekenecho-gepubliceerd
- https://www.pns.nl/hielprik
- https://www.pns.nl/neonatale-screeningen/gehoortest-baby
- https://www.rivm.nl/zwangerschap-en-infectieziekten/vaccinaties-tijdens-zwangerschap
- https://rijksvaccinatieprogramma.nl/vaccinaties/vaccinatieschema
- https://www.zorginstituutnederland.nl/verzekerde-zorg/v/verloskundige-zorg-zvw
- https://www.zorginstituutnederland.nl/verzekerde-zorg/k/kraamzorg-zvw
- https://www.notaris.nl/samen-verder/kinderen-krijgen
- https://www.notaris.nl/testament/wat-u-in-een-testament-kunt-regelen-voor-uw-partner
- https://loket.digitaal.utrecht.nl/nl/producten/kind-erkennen
