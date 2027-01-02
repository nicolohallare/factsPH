/* ============================================================
   FactsPH · 2028 Elections section
   ------------------------------------------------------------
   To add a new survey: copy one block in POLLS (or H2H for
   head-to-head match-ups), fill in every field, commit.
   Everything else (averages, charts, confidence) recomputes.
   Rules: only numbers you saw in a source; put every source
   link in `src`; anything odd goes in `flags`.
   `added` = the date the survey was added to FactsPH. The app uses it
   to show "New survey" alerts; if left out, `released` is used.
   ============================================================ */

const EL_AS_OF = '2027-01-02'; // date the data below was last checked

// ── Candidates ────────────────────────────────────────────────
// status: 'declared' | 'out' (publicly ruled out) | 'barred' (disqualified from office) | 'undeclared'
const EL_CANDS = {
  sara:  { name: 'Sara Duterte',    color: '#c26a1f', status: 'barred',
           note: 'Announced Feb 18, 2026. Convicted by the Senate impeachment court on Dec 17, 2026 (15 guilty, 4 not guilty, 1 abstention); the judgment removes her as Vice President and disqualifies her from any government office, so she cannot run in 2028. Every survey with her name was taken before the verdict. Her defense says its only remedy would be the Supreme Court, on the vote threshold. On Dec 29 she said she is “still the Vice President” and that she will run for president “if the Lord permits” (GMA News, Dec 30).',
           src: [['GMA, Dec 30 2026 (Duterte: still VP, 2028 run)', 'https://www.gmanetwork.com/news/topstories/nation/1014085/sara-duterte-says-she-is-still-vp-leaves-her-2028-presidential-run-to-god/story/'],
                 ['GMA, Dec 17 2026 (verdict)', 'https://www.gmanetwork.com/news/topstories/nation/1013007/marcos-bares-quality-he-s-looking-for-in-next-vp-after-sara-duterte-convicted/story/'],
                 ['Manila Bulletin, Dec 17 2026 (defense)', 'https://mb.com.ph/2026/12/17/dutertes-defense-team-we-were-just-as-surprised-as-you'],
                 ['Arab News, Feb 18 2026', 'https://www.arabnews.com/node/2633452/world'],
                 ['Inquirer, trial highlights', 'https://newsinfo.inquirer.net/2312504/icymi-sara-duterte-impeachment-trial-week-12-highlights']] },
  leni:  { name: 'Leni Robredo',    color: '#5b5fc7', status: 'out',
           note: 'Ruled out a national run on Apr 21, 2026; plans a second term as Naga mayor. Repeated on Nov 9, 2026 that her door to a 2028 run "is already closed."',
           src: [['Inquirer', 'https://plus.inquirer.net/news/leni-rules-out-natl-run-in-28/'],
                 ['GMA News, Nov 9 2026', 'https://www.gmanetwork.com/news/topstories/nation/1008836/leni-robredo-won-t-run-for-president-in-2028-will-support-deserving-candidate/story'],
                 ['Daily Tribune, Nov 9 2026', 'https://tribune.net.ph/2026/11/09/robredo-says-its-final-im-not-running-for-any-natl-post']] },
  tulfo: { name: 'Raffy Tulfo',     color: '#0f9488', status: 'out',
           note: 'Ruled out a presidential or VP run on May 5, 2026; seeking Senate re-election. Asked to be left out of 2028 polls.',
           src: [['GMA News', 'https://www.gmanetwork.com/news_duplicate/balitambayan/balita/986540/raffy-tulfo-walang-balak-tumakbong-pangulo-sa-2028-polls-na-puwede-niyang-makalaban-si-sara-duter/story/']] },
  risa:  { name: 'Risa Hontiveros', color: '#7a8b2f', status: 'undeclared', note: '', src: [] },
  isko:  { name: 'Isko Moreno',     color: '#3d8fc4', status: 'undeclared', note: '', src: [] },
  bam:   { name: 'Bam Aquino',      color: '#b04545', status: 'undeclared', note: '', src: [] },
  go:    { name: 'Bong Go',         color: '#6b6b6b', status: 'undeclared', note: '', src: [] },
};

// ── Multi-candidate ("list") surveys, newest first ────────────
// undec = don't know + refused + none.  indep:true only when a source says it wasn't commissioned.  include:false keeps a poll
// out of the average (reason in `exclude`) but still shows it.
const EL_POLLS = [
  { pollster: 'Tangere', start: '2026-12-23', end: '2026-12-26', released: '2026-12-29',
    n: 1400, moe: 2.77, method: 'Mobile app', sponsor: null, q: 'Three-way match-up: Baste Duterte vs. Bam Aquino vs. Raffy Tulfo (Sara Duterte not in this question; wording not published)',
    added: '2026-12-30',
    r: { bam: 25, tulfo: 15 }, other: 'Baste Duterte 47', undec: 13,
    include: false, exclude: 'A three-way match-up without Sara Duterte, who was removed and disqualified on December 17, so it is not comparable with the list surveys in the average.',
    flags: ['First presidential survey here taken after Duterte’s conviction (fieldwork December 23–26).', 'Undecided here is the 13% who “did not choose any of the three candidates,” as reported.', 'Only one source opened (The Global Filipino Magazine, Dec 29); it does not state the method or sponsor. Method and margin of error match Tangere’s Senate survey from the same fieldwork (Manila Times via Newswav), which calls it mobile-based and noncommissioned.'],
    src: [['The Global Filipino Magazine, Dec 29 2026', 'https://theglobalfilipinomagazine.com/baste-duterte-leads-three-way-presidential-survey-with-47-tangere-poll-shows/']] },
  { pollster: 'Pulse Asia', start: '2026-12-01', end: '2026-12-08', released: '2026-12-23',
    n: null, moe: null, method: 'Not stated', sponsor: null, q: '2028 presidential preference (question wording not published)',
    added: '2026-12-24',
    r: { sara: 54, risa: 12 }, other: 'Erwin Tulfo 15', undec: null,
    include: false, exclude: 'Not yet released by Pulse Asia: reported by one outlet that says it obtained the survey, without sample size, margin of error, method or the full list. Will be added to the average once Pulse Asia publishes it.',
    flags: ['Daily Tribune (Dec 23) says it obtained the survey; no release on pulseasia.ph as of Dec 24. Fieldwork was before Duterte’s December 17 conviction.', 'Only the top three were reported: Sara Duterte 54, Sen. Erwin Tulfo 15, Risa Hontiveros 12. Robredo and Raffy Tulfo, on Pulse Asia’s September list, were not mentioned.', 'Sara Duterte by area: Mindanao 95, Visayas 50, NCR 46, Balance Luzon 37.', 'Vice-presidential question in the same survey: Bong Go 31, Robin Padilla 18, Bam Aquino 16, Grace Poe 16.'],
    src: [['Daily Tribune, Dec 23 2026', 'https://tribune.net.ph/2026/12/23/sara-hit-54-before-impeachment-ax-fell']] },
  { pollster: 'Publicus Asia', start: '2026-12-05', end: '2026-12-07', released: '2026-12-15',
    n: 1549, moe: null, method: 'Online panel', sponsor: null, q: 'Whom they are “predisposed to vote” for if the presidential election were held today (exact wording not published)',
    added: '2026-12-16',
    r: { sara: 30, leni: 23, bam: 13 }, other: '', undec: null,
    include: false, exclude: 'An opt-in online panel, not a random sample of voters, so its error can’t be measured. Same rule as Publicus’ Senate survey.',
    flags: ['Pahayag 2026 End of the Year survey: registered voters drawn from PureSpectrum’s research panel. No margin of error reported.', 'Only the top three were published in the source we opened; the other 34% and the undecided share are not broken down.', 'Vice-presidential question in the same survey: Baste Duterte 14, Bong Go 9, Rodante Marcoleta 7, none of those listed or undecided 53.', 'Only one full source opened (Manila Times via Newswav). Sponsor not stated.'],
    src: [['Manila Times via Newswav, Dec 15 2026', 'https://newswav.com/article/sara-duterte-leads-in-pahayag-presidential-survey-A2612_BljyeL']] },
  { pollster: 'VoxPop Research', start: '2026-10-26', end: '2026-11-02', released: '2026-12-09',
    n: 1494, moe: null, method: 'Face-to-face', sponsor: null, q: '2028 presidential preference among Metro Manila voters aged 18 to 30 (question wording not published)',
    added: '2026-12-10',
    r: { leni: 30.66, sara: 30.53, tulfo: 10.84, isko: 10.31, bam: 4.69, risa: 2.54 }, other: 'Kiko Pangilinan 2.61, Imee Marcos 2.41, Manny Pacquiao 1.61, Jonvic Remulla 0.87', undec: null,
    include: false, exclude: 'A youth survey (ages 18–30) in Metro Manila only, not a national sample of voters.',
    flags: ['1,600 sampled; 1,494 completed interviews. Margin of error, sponsor and undecided share not reported in the source we opened.', 'Described as VoxPop Research’s inaugural youth sentiment survey. Only one source opened (Manila Times via Newswav, Dec 9).'],
    src: [['Manila Times via Newswav, Dec 9 2026', 'https://newswav.com/article/sara-leni-tied-as-youth-s-choice-for-president-in-2028-survey-A2612_mlJp4U']] },
  { pollster: 'Arkipelago Analytics', start: '2026-10-21', end: '2026-10-28', released: '2026-12-03',
    n: 2637, moe: 2, method: 'Face-to-face', sponsor: null, q: 'Presidential preference with three names: Sara Duterte, Leni Robredo, Raffy Tulfo (question wording not published)',
    added: '2026-12-13',
    r: { sara: 54, leni: 30, tulfo: 12 }, other: '', undec: null,
    include: false, exclude: 'Only three names were asked, and two of them (Robredo and Raffy Tulfo) have ruled out a run; the question wording is not published. Kept out like Arkipelago’s Senate surveys.',
    flags: ['Margin of error ±2 points at a 96% confidence level nationally, ±5 points at 95% for regions. Weighted by region, sex and class to COMELEC voter-registration data (68,618,667 voters).', 'The three shares add up to 96%; the sources we opened do not say what the other 4% is, and no undecided share is reported. Sponsor not stated.', 'Regions (Duterte–Robredo–Tulfo): Metro Manila 42–32–22; rest of Luzon 36–45–14; Visayas 66–19–11; Mindanao 83–11–5.', 'Vice-presidential question in the same survey: Bong Go 32, Alan Peter Cayetano 20, Bam Aquino 19, Grace Poe 12, Erwin Tulfo 11, Kiko Pangilinan 4, Nic Torre 1 (Panay News).', 'Same survey as Arkipelago’s October Senate survey. Found late: released December 3, added December 13.'],
    src: [['Manila Bulletin, Dec 3 2026', 'https://mb.com.ph/2026/12/03/sara-duterte-leads-arkipelago-analytics-2028-presidential-survey-with-54-robredo-tops-balance-luzon'],
          ['Panay News, Dec 12 2026', 'https://www.panaynews.net/sara-duterte-bong-go-lead-2028-presidential-vice-presidential-preference-surveys/']] },
  { pollster: 'Tangere', start: '2026-11-10', end: '2026-11-13', released: '2026-11-18',
    n: 1800, moe: 2.4, method: 'Mobile app', sponsor: null, indep: true, q: 'Three-way match-up: Bam Aquino vs. Bong Go vs. Gibo Teodoro (Sara Duterte and Leni Robredo not in this question)',
    added: '2026-11-19',
    r: { bam: 34, go: 33 }, other: 'Teodoro 10', undec: 23,
    include: false, exclude: 'Match-ups without Sara Duterte (and without Robredo, who has ruled out a run), so they are not comparable with the list surveys.',
    flags: ['Other match-ups in the same survey: Aquino 39 vs. Robin Padilla 31 (undecided/abstain 30); Hontiveros 25 vs. Padilla 35 (39); Go 39, Hontiveros 23, Teodoro 10 (28).', 'Tangere says 70–80% of Robredo supporters would move to Aquino and 50–60% to Hontiveros, and 95% of Sara Duterte’s base would move to Baste Duterte.', 'Undecided here is “abstain”, as reported. Question wording not published in the sources we opened.', 'The Daily Tribune (Nov 22) confirms the fieldwork dates, sample, margin of error and the Padilla 35 vs. Hontiveros 25 match-up (“almost 40 percent” abstained).'],
    src: [['Manila Times via Newswav, Nov 18 2026', 'https://newswav.com/article/bam-aquino-emerges-as-strong-opposition-bet-after-robredo-exit-survey-A2611_IxrRPA'],
          ['Daily Tribune, Nov 22 2026', 'https://tribune.net.ph/2026/11/21/padilla-nilampaso-si-hontiveros-sa-presidential-survey']] },

  { pollster: 'OCTA Research', start: '2026-09-28', end: '2026-10-04', released: '2026-11-10',
    n: 1200, moe: 3, method: 'Face-to-face', sponsor: null, indep: true, q: 'Tandem match-up: Robredo–Tulfo vs. Baste Duterte–Padilla (Sara Duterte not in this question)',
    added: '2026-11-14',
    r: { leni: 43 }, other: 'Baste Duterte–Robin Padilla 39% (Robredo’s running mate: Raffy Tulfo)', undec: 18,
    include: false, exclude: 'A two-tandem question (president and VP pairs) without Sara Duterte, so it is not comparable with the list surveys. Same OCTA survey as the 40–33 Sara Duterte vs. Robredo match-up.',
    flags: ['Undecided = neither tandem or don’t know. Registered voters only: Robredo–Tulfo 43, Duterte–Padilla 40, uncommitted 17.', 'By region (Robredo–Tulfo vs. Duterte–Padilla): Balance Luzon 61–19, NCR 49–32, Visayas 41–43, Mindanao 4–81.', 'OCTA calls it its first tandem measurement, a baseline.'],
    src: [['GMA News, Nov 10 2026', 'https://www.gmanetwork.com/news/topstories/nation/1008907/survey-shows-leni-robredo-raffy-tulfo-leading-baste-duterte-robin-padilla-in-octa-2028-hypothetical-ta/story/'],
          ['Manila Times via Newswav, Nov 10 2026', 'https://newswav.com/article/robredo-tulfo-leads-duterte-padilla-in-octa-s-first-tandem-poll-A2611_2nWUlb']] },

  { pollster: 'WR Numero', start: '2026-10-07', end: '2026-10-13', released: '2026-11-04',
    n: 1225, moe: 2.6, method: 'Face-to-face', sponsor: null, q: 'List question (first choice), with a second-choice follow-up',
    added: '2026-11-12',
    r: { sara: 42.4, leni: 15.9, tulfo: 6.7, bam: 2.5, risa: 2.0 }, other: 'Baste Duterte 6.9, Padilla 3.8, Pangilinan 1.9, Teodoro 1.5', undec: null,
    flags: ['Undecided share not published in any source we opened.', 'Margin of error: Mindanao Times says ±2.6; SunStar says it was not reported.', 'Second choice: Baste Duterte 21.3, Tulfo 10.0, Robredo 9.4, Padilla 9.3, Sara Duterte 8.6.'],
    src: [['Mindanao Times', 'https://www.mindanaotimes.com.ph/second-choice/'],
          ['SunStar Davao', 'https://www.sunstar.com.ph/davao/survey-duterte-siblings-most-preferred-presidential-bets']] },

  { pollster: 'Momentum Research', start: '2026-10-16', end: '2026-10-19', released: '2026-10-27',
    n: 1401, moe: 2.6, method: 'Face-to-face', sponsor: null, indep: true, q: 'Two-way match-up: Robredo vs. Baste Duterte (Sara Duterte not in this question)',
    added: '2026-10-29',
    r: { leni: 45.7 }, other: 'Baste Duterte 43.2%', undec: 11,
    include: false, exclude: 'A two-way Robredo vs. Baste Duterte question without Sara Duterte, so it is not comparable with the list surveys. The same survey had Sara Duterte leading two- and three-way match-ups by more than 20 points at about 44%, but exact figures were not published in any source we could open.',
    flags: ['Undecided = 6.4 unsure + 4.6 declined.', 'Only one source opened (Iloilo Metropolitan Times, Oct 27); it cites the Momentum Research dashboard. Release date is the earliest report found.'],
    src: [['Iloilo Metropolitan Times, Oct 27 2026', 'https://www.imtnews.ph/filipinos-split-between-robredo-baste-duterte-in-two-way-race-for-president-survey/']] },

  { pollster: 'Pulse Asia', start: '2026-09-17', end: '2026-09-24', released: '2026-10-12',
    n: 2400, moe: 2, method: 'Face-to-face', sponsor: null, indep: true, q: 'List question: "whom would you vote for as President"',
    r: { sara: 50, leni: 26, tulfo: 12, risa: 3 }, other: 'Teodoro 1, Dizon 1, Magalong 0.3, others 0.2', undec: 7,
    flags: [], src: [['Pulse Asia release (PDF)', 'https://pulseasia.ph/wp-content/uploads/2026/10/MR1-UB2026-3-MR-on-the-May-2028-Elections-Final.pdf']] },

  { pollster: 'Tangere', start: '2026-09-30', end: '2026-10-03', released: '2026-10-07',
    n: 1800, moe: 2.4, method: 'Mobile app', sponsor: null, indep: true, q: 'List question without Sara Duterte',
    r: { leni: 29, tulfo: 14, go: 18 }, other: 'Baste Duterte 22', undec: null,
    include: false, exclude: 'Sara Duterte was not on the list, so it is not comparable with the others.',
    flags: ['A separate scenario without Robredo and Tulfo had Baste Duterte 29, Go 26, B. Aquino 20.'],
    src: [['Manila Times', 'https://www.manilatimes.net/2026/10/07/news/robredo-baste-duterte-emerge-top-presidential-bets-in-2028-survey/2440594']] },

  { pollster: 'Momentum Research', start: '2026-08-18', end: '2026-08-23', released: '2026-10-12',
    n: 1487, moe: 2.5, method: 'Face-to-face', sponsor: null, q: 'List question: "who they would vote as president among the names listed"',
    added: '2026-10-22', indep: true,
    r: { sara: 45.8, leni: 19.5, tulfo: 13.3, bam: 3.9, go: 2.4, risa: 2.1 }, other: 'Remulla 0.5, Pangilinan 0.0', undec: 12.5,
    flags: ['Reported Oct 12 (Manila Times) and Oct 22 (Daily Guardian); the full list and undecided figure are from Daily Guardian.'],
    src: [['Daily Guardian, Oct 22 2026', 'https://www.dailyguardian.com.ph/blog/sara-duterte-still-tops-2028-poll-leni-robredo-second'],
          ['Manila Times, Oct 12 2026', 'https://www.manilatimes.net/2026/10/12/tmt-anniversary/no-clear-challenger-to-presidential-survey-frontrunner-sara/2441843'],
          ['Manila Times, Oct 9 2026 (method)', 'https://www.manilatimes.net/2026/10/09/news/marcos-keeps-negative-duterte-positive-approval-ratings-in-aug-survey/2442347']] },

  { pollster: 'OCTA Research', start: '2026-07-04', end: '2026-07-11', released: '2026-09-25',
    n: 1200, moe: 3, method: 'Face-to-face', sponsor: null, indep: true, q: 'Tandem match-up: Sara Duterte–Robin Padilla vs. Robredo–Bam Aquino',
    added: '2026-11-19',
    r: { sara: 48 }, other: 'Leni Robredo–Bam Aquino 36% (Duterte’s running mate: Robin Padilla)', undec: 16,
    include: false, exclude: 'A two-tandem question (president and VP pairs), so it is not comparable with the list surveys. Found late: released in September, added in November.',
    flags: ['GMA calls the 12-point gap the narrowest between these two tandems to date.', 'A Philstar opinion column (Ronald Llamas, Sep 27) gives regional figures (Duterte–Padilla vs. Robredo–Aquino: NCR 45–33, Balance Luzon 24–54, Visayas 60–30, Mindanao 86–5) and a second tandem from the same survey: Robredo–Raffy Tulfo 45 vs. Sara Duterte–Imee Marcos 42. Not confirmed in a news report.', 'Conflict: OCTA’s November release reportedly called its Robredo–Tulfo vs. Baste Duterte–Padilla question its first tandem measurement, though this July survey already had tandem questions.'],
    src: [['GMA News, Sep 25 2026', 'https://www.gmanetwork.com/news/topstories/nation/1003641/hypothetical-tandem-of-sara-duterte-robin-padilla-leads-over-leni-robredo-bam-aquino-says-octa-researc/story/'],
          ['Philstar opinion column, Sep 27 2026', 'https://www.philstar.com/headlines/2026/09/27/2559132/saras-unbeatable-myth-shattered']] },

  { pollster: 'Momentum Research', start: '2026-07-13', end: '2026-07-16', released: '2026-08-10',
    n: 1438, moe: 2.6, method: 'Face-to-face', sponsor: null, indep: true, q: 'Closed list of 8 names',
    r: { sara: 44.2, leni: 23.8, tulfo: 12.2, risa: 2.4, bam: 2.0, go: 1.8 }, other: 'Pangilinan 1.0, Remulla 0.5', undec: 11.9,
    flags: ['Newer firm; no published track record or methodology page found.'],
    src: [['SunStar', 'https://www.sunstar.com.ph/davao/latest-survey-sara-tulfo-top-choices-for-president-vp-in-2028']] },

  { pollster: 'Pulse Asia', start: '2026-06-28', end: '2026-07-06', released: '2026-07-22',
    n: 2400, moe: 2, method: 'Face-to-face', sponsor: null, indep: true, q: 'List question, one answer',
    r: { sara: 49, leni: 26, tulfo: 14 }, other: 'Dizon 1, Magalong 1, Torre 0.1', undec: 9,
    flags: ['Pulse release gives fieldwork as "June 28 to July 3, 6, 2026"; news reports say June 28 to July 3.'], src: [['Pulse Asia release (PDF)', 'https://pulseasia.ph/wp-content/uploads/2026/07/MR2-UB2026-2-MR-on-the-May-2028-Elections-Final.pdf']] },

  { pollster: 'WR Numero', start: '2026-06-09', end: '2026-06-16', released: '2026-07-31',
    n: 1432, moe: 2.6, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 39.4, leni: 20.9, tulfo: 14.2, go: 3.6, bam: 2.7, risa: 2.1 }, other: '', undec: 17,
    flags: ['Sample reported as 1,432 by two outlets and 1,500 by one.', 'One outlet printed Robredo at 29.09%, likely a typo; two others say 20.9%.'],
    src: [['Philstar', 'https://www.philstar.com/opinion/2026/08/12/2548654/survey-shows-presidential-preference-2028']] },

  { pollster: 'OCTA Research', start: '2026-03-19', end: '2026-03-25', released: '2026-04-24',
    n: 1200, moe: 3, method: 'Face-to-face', sponsor: null, indep: true, q: 'List of 26 names',
    r: { sara: 33, leni: 21, isko: 10, tulfo: 9, bam: 4 }, other: 'Other names combined 20', undec: 3,
    flags: ['A 26-name list spreads support thinner than shorter lists.', 'Undecided reported as 2% (OCTA, GMA) and 3% (Philstar).'],
    src: [['OCTA Research', 'https://octaresearch.com/?p=2177']] },

  { pollster: 'WR Numero', start: '2026-03-10', end: '2026-03-17', released: '2026-04-07',
    n: 1455, moe: 3, method: 'Face-to-face', sponsor: null, q: 'List question',
    r: { sara: 35.9, tulfo: 19, leni: 16, go: 4, bam: 3 }, other: 'Pangilinan 1; six others under 1', undec: 19.4,
    flags: ['Wikipedia lists Robredo 18.5 and Tulfo 13.3. Three news reports give Tulfo 19 and Robredo 16; we use those.'],
    src: [['SunStar', 'https://www.sunstar.com.ph/davao/vp-sara-maintains-lead-in-2028-presidential-race'],
          ['Radyo Natin', 'https://www.radyonatin.com.ph/post/duterte-leads-2028-presidential-polls-bong-go-tops-vice-president-race-wr-numero-research-early-survey']] },

  { pollster: 'Tangere', start: '2026-02-19', end: '2026-02-20', released: '2026-02-21',
    n: 1200, moe: 2.77, method: 'Mobile app', sponsor: null, q: 'List question',
    r: { sara: 43, leni: 27, tulfo: 15, risa: 3 }, other: '', undec: 12,
    flags: ['Figures as listed on Wikipedia, citing the Manila Times; we could not open the original article.'],
    src: [['Manila Times', 'https://www.manilatimes.net/2026/02/21/news/duterte-ahead-in-early-presidential-poll/2282234']] },

  { pollster: 'WR Numero', start: '2025-11-21', end: '2025-11-28', released: '2025-12-03',
    n: 1412, moe: 3, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 33.3, tulfo: 13.4, leni: 13.0, go: 4, risa: 2.4 }, other: 'Poe 3.3, Padilla 3.3', undec: 22.2,
    flags: [], src: [['Mindanao Times', 'https://www.mindanaotimes.com.ph/vp-sara-maintains-significant-lead-in-latest-presidential-preference-survey/']] },

  { pollster: 'WR Numero', start: '2025-07-29', end: '2025-08-06', released: '2025-08-13',
    n: 1418, moe: null, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 31.4, leni: 13.3, tulfo: 10.3, go: 6.5, bam: 3.1 }, other: 'I. Marcos 4.4; not on list 4.3', undec: 18,
    flags: ['Fieldwork end reported as Aug 5 and Aug 6.'],
    src: [['PhilSTAR Life', 'https://philstarlife.com/living/465068-sara-duterte-bong-top-choice-president-vice-president-2028']] },

  // Older rounds: shown in the trend and list, outside the 12-month average window
  { pollster: 'WR Numero', start: '2025-03-31', end: '2025-04-07', released: '2025-05-06', n: 1894, moe: 2, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 30.2, tulfo: 17.9, leni: 12.7, go: 4.0, risa: 2.3 }, other: 'Poe 4.7, I. Marcos 3.8', undec: 17.5,
    flags: ['Sample given as 1,894 (Rolling Stone PH) and 1,834 (Wikipedia).'], src: [['Wikipedia table', 'https://en.wikipedia.org/wiki/Opinion_polling_for_the_2028_Philippine_presidential_election']] },
  { pollster: 'WR Numero', start: '2025-02-10', end: '2025-02-18', released: '2025-03-03', n: 1814, moe: 2, method: 'Not stated', sponsor: null, indep: true, q: 'List question',
    r: { sara: 29.1, tulfo: 19.3, leni: 12.4, risa: 1.1 }, other: 'Pacquiao 4.1, Poe 3.8', undec: 22.6,
    flags: [], src: [['Wikipedia table', 'https://en.wikipedia.org/wiki/Opinion_polling_for_the_2028_Philippine_presidential_election']] },
  { pollster: 'WR Numero', start: '2024-09-05', end: '2024-09-23', released: '2024-11-18', n: 1729, moe: 2, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 24, tulfo: 24, leni: 9, risa: 4 }, other: '', undec: 18,
    flags: [], src: [['Wikipedia table', 'https://en.wikipedia.org/wiki/Opinion_polling_for_the_2028_Philippine_presidential_election']] },
  { pollster: 'Oculum', start: '2024-06-25', end: '2024-06-30', released: '2024-07-15', n: 1200, moe: 3, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 25.4, tulfo: 18.5, leni: 10.6, risa: 2.9, isko: 4.8 }, other: '', undec: 20.4,
    flags: [], src: [['Wikipedia table', 'https://en.wikipedia.org/wiki/Opinion_polling_for_the_2028_Philippine_presidential_election']] },
  { pollster: 'Pulse Asia', start: '2024-03-06', end: '2024-03-10', released: '2024-04-03', n: 1200, moe: 2.8, method: 'Face-to-face', sponsor: null, q: '"Who would you vote for if the elections were held today?"',
    r: { tulfo: 35, sara: 34, leni: 11, risa: 1 }, other: 'I. Marcos 5, Pacquiao 3, Padilla 2', undec: 7,
    flags: [], src: [['Pulse Asia release (PDF)', 'https://pulseasia.ph/wp-content/uploads/2024/04/UB-Mar-2024-Presidential-and-Vice-presidential-Prefence.pdf']] },
  { pollster: 'Oculum', start: '2024-02-21', end: '2024-02-29', released: '2024-03-10', n: 3000, moe: 2, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 42, tulfo: 17, leni: 10, isko: 4 }, other: '', undec: 14,
    flags: [], src: [['Wikipedia table', 'https://en.wikipedia.org/wiki/Opinion_polling_for_the_2028_Philippine_presidential_election']] },
  { pollster: 'WR Numero', start: '2023-11-24', end: '2023-12-24', released: '2024-01-10', n: 1500, moe: null, method: 'Not stated', sponsor: null, q: 'List question',
    r: { sara: 36, tulfo: 23, leni: 9, risa: 1 }, other: '', undec: 14,
    flags: [], src: [['Wikipedia table', 'https://en.wikipedia.org/wiki/Opinion_polling_for_the_2028_Philippine_presidential_election']] },
  { pollster: 'SWS', start: '2023-04-15', end: '2023-04-18', released: '2023-05-01', n: 1200, moe: 3, method: 'Face-to-face', sponsor: 'sponsor not given', q: 'List question',
    r: { sara: 28, tulfo: 11, leni: 6 }, other: '', undec: 41,
    flags: ['Robredo given as 6 (Wikipedia) and 4 (a Philstar column).'], src: [['Wikipedia table', 'https://en.wikipedia.org/wiki/Opinion_polling_for_the_2028_Philippine_presidential_election']] },
];

// ── Head-to-head match-ups ────────────────────────────────────
const EL_H2H = [
  { a: 'sara', b: 'leni', pollster: 'Momentum Research', start: '2026-11-13', end: '2026-11-17', released: '2026-12-09', added: '2026-12-10', n: 1216, moe: 2.8, sponsor: null, va: 54, vb: 39, undec: null,
    note: 'Non-commissioned National Momentum Survey, face-to-face. Undecided share not reported in the sources we opened (Manila Times article itself could not be opened). Same Duterte–Robredo figures (54–39) as Momentum’s July survey.',
    src: [['Manila Times via Newswav, Dec 9 2026', 'https://newswav.com/article/sara-duterte-leads-robredo-by-15-points-in-2028-presidential-matchup-survey-A2612_WF89IR'], ['Head Topics (Manila Times), Dec 9 2026', 'https://ph.headtopics.com/news/sara-duterte-leads-robredo-by-15-points-in-2028-90578349']] },
  { a: 'sara', b: 'leni', pollster: 'OCTA Research', start: '2026-09-28', end: '2026-10-04', released: '2026-11-04', added: '2026-11-05', n: 1200, moe: 3, sponsor: null, va: 40, vb: 33, undec: 27,
    note: 'Undecided/neither 26, refused 1. By region (Duterte–Robredo): Mindanao 71–2, Visayas 46–27, Balance Luzon 24–49, NCR 32–39.',
    src: [['Manila Times, Nov 4 2026', 'https://www.manilatimes.net/2026/11/04/news/dutertes-lead-over-robredo-narrows-to-7-points-in-octa-survey/2461287'],
          ['SunStar', 'https://www.sunstar.com.ph/davao/saras-lead-vs-leni-continues']] },
  { a: 'sara', b: 'leni', pollster: 'Pulse Asia', start: '2026-09-17', end: '2026-09-24', n: 2400, moe: 2, sponsor: null, va: 54, vb: 40, undec: 6.3,
    src: [['Pulse Asia (PDF)', 'https://pulseasia.ph/wp-content/uploads/2026/10/MR1-UB2026-3-MR-on-the-May-2028-Elections-Final.pdf']] },
  { a: 'sara', b: 'leni', pollster: 'Momentum Research', start: '2026-08-18', end: '2026-08-23', n: 1487, moe: 2.5, sponsor: null, va: 58.3, vb: 33.6, undec: null,
    src: [['Manila Times, Oct 12 2026', 'https://www.manilatimes.net/2026/10/12/tmt-anniversary/no-clear-challenger-to-presidential-survey-frontrunner-sara/2441843']] },
  { a: 'sara', b: 'leni', pollster: 'Momentum Research', start: '2026-07-13', end: '2026-07-16', n: 1438, moe: 2.6, sponsor: null, va: 54, vb: 39, undec: 7,
    src: [['SunStar', 'https://www.sunstar.com.ph/davao/sara-beats-leni-in-latest-survey']] },
  { a: 'sara', b: 'leni', pollster: 'OCTA Research', start: '2026-07-04', end: '2026-07-11', n: 1200, moe: 3, sponsor: null, va: 43, vb: 34, undec: 22,
    src: [['OCTA Research', 'https://octaresearch.com/?p=2411']] },
  { a: 'sara', b: 'leni', pollster: 'Pulse Asia', start: '2026-06-28', end: '2026-07-06', n: 2400, moe: 2, sponsor: null, va: 52, vb: 39, undec: 8.4,
    src: [['Pulse Asia (PDF)', 'https://pulseasia.ph/wp-content/uploads/2026/07/MR2-UB2026-2-MR-on-the-May-2028-Elections-Final.pdf']] },
  { a: 'sara', b: 'leni', pollster: 'WR Numero', start: '2026-06-09', end: '2026-06-16', n: 1432, moe: 2.6, sponsor: null, va: 50, vb: 40, undec: 10,
    src: [['Philstar', 'https://www.philstar.com/opinion/2026/08/12/2548654/survey-shows-presidential-preference-2028']] },
  { a: 'sara', b: 'leni', pollster: 'Pulse Asia', start: '2026-05-03', end: '2026-05-07', n: 1500, moe: 2.5, sponsor: 'Stratbase Group', va: 51, vb: 41, undec: 8,
    src: [['Philstar', 'https://www.philstar.com/headlines/2026/05/30/2531651/leni-robredo-closes-sara-duterte-hypothetical-2028-race-poll/amp/'],
          ['GMA News', 'https://www.gmanetwork.com/news/topstories/nation/989597/sara-duterte-robredo-presidential-poll/story/']] },
  { a: 'sara', b: 'leni', pollster: 'OCTA Research', start: '2026-03-19', end: '2026-03-25', n: 1200, moe: 3, sponsor: null, va: 46, vb: 35, undec: 19,
    src: [['OCTA Research', 'https://octaresearch.com/?p=2177']] },
  { a: 'sara', b: 'leni', pollster: 'Pulse Asia', start: '2026-02-27', end: '2026-03-02', n: 1200, moe: 2.8, sponsor: "Office of Sen. Zubiri", va: 51, vb: 43, undec: 6,
    src: [['Philstar', 'https://www.philstar.com/headlines/2026/05/05/2525809/robredo-cuts-dutertes-wide-lead-hypothetical-2028-pulse-poll']] },
  { a: 'sara', b: 'risa', pollster: 'Momentum Research', start: '2026-11-13', end: '2026-11-17', released: '2026-12-09', added: '2026-12-10', n: 1216, moe: 2.8, sponsor: null, va: 64, vb: 26, undec: null,
    note: 'Non-commissioned National Momentum Survey, face-to-face. Undecided share not reported in the sources we opened (Manila Times article itself could not be opened). Same Duterte–Robredo figures (54–39) as Momentum’s July survey.',
    src: [['Manila Times via Newswav, Dec 9 2026', 'https://newswav.com/article/sara-duterte-leads-robredo-by-15-points-in-2028-presidential-matchup-survey-A2612_WF89IR'], ['Head Topics (Manila Times), Dec 9 2026', 'https://ph.headtopics.com/news/sara-duterte-leads-robredo-by-15-points-in-2028-90578349']] },
  { a: 'sara', b: 'risa', pollster: 'Momentum Research', start: '2026-08-18', end: '2026-08-23', n: 1487, moe: 2.5, sponsor: null, va: 64.9, vb: 22.6, undec: null,
    src: [['Daily Guardian', 'https://www.dailyguardian.com.ph/blog/sara-duterte-still-tops-2028-poll-leni-robredo-second']] },
  { a: 'sara', b: 'risa', pollster: 'Pulse Asia', start: '2026-09-17', end: '2026-09-24', n: 2400, moe: 2, sponsor: null, va: 60, vb: 23, undec: 17.4,
    src: [['Pulse Asia (PDF)', 'https://pulseasia.ph/wp-content/uploads/2026/10/MR1-UB2026-3-MR-on-the-May-2028-Elections-Final.pdf']] },
  { a: 'sara', b: 'risa', pollster: 'Pulse Asia', start: '2026-06-28', end: '2026-07-06', n: 2400, moe: 2, sponsor: null, va: 60, vb: 21, undec: 19,
    src: [['Pulse Asia (PDF)', 'https://pulseasia.ph/wp-content/uploads/2026/07/MR2-UB2026-2-MR-on-the-May-2028-Elections-Final.pdf']] },
  { a: 'sara', b: 'tulfo', pollster: 'Momentum Research', start: '2026-11-13', end: '2026-11-17', released: '2026-12-09', added: '2026-12-10', n: 1216, moe: 2.8, sponsor: null, va: 54, vb: 36, undec: null,
    note: 'Non-commissioned National Momentum Survey, face-to-face. Undecided share not reported in the sources we opened (Manila Times article itself could not be opened). Same Duterte–Robredo figures (54–39) as Momentum’s July survey.',
    src: [['Manila Times via Newswav, Dec 9 2026', 'https://newswav.com/article/sara-duterte-leads-robredo-by-15-points-in-2028-presidential-matchup-survey-A2612_WF89IR'], ['Head Topics (Manila Times), Dec 9 2026', 'https://ph.headtopics.com/news/sara-duterte-leads-robredo-by-15-points-in-2028-90578349']] },
  { a: 'sara', b: 'bam', pollster: 'Momentum Research', start: '2026-11-13', end: '2026-11-17', released: '2026-12-09', added: '2026-12-10', n: 1216, moe: 2.8, sponsor: null, va: 62, vb: 29, undec: null,
    note: 'Non-commissioned National Momentum Survey, face-to-face. Undecided share not reported in the sources we opened (Manila Times article itself could not be opened). Same Duterte–Robredo figures (54–39) as Momentum’s July survey.',
    src: [['Manila Times via Newswav, Dec 9 2026', 'https://newswav.com/article/sara-duterte-leads-robredo-by-15-points-in-2028-presidential-matchup-survey-A2612_WF89IR'], ['Head Topics (Manila Times), Dec 9 2026', 'https://ph.headtopics.com/news/sara-duterte-leads-robredo-by-15-points-in-2028-90578349']] },
  { a: 'sara', b: 'tulfo', pollster: 'Pulse Asia', start: '2026-02-27', end: '2026-03-02', n: 1200, moe: 2.8, sponsor: "Office of Sen. Zubiri", va: 46, vb: 46, undec: 7,
    src: [['PhilSTAR Life', 'https://philstarlife.com/news-and-views/630186-sara-duterte-raffy-tulfo-tie-pulse-asia-survey']] },
];

// ── Key dates (sourced) ──────────────────────────────────────
const EL_TIMELINE = [
  { date: '2026-02-18', text: 'Sara Duterte announces her presidential bid.', src: 'https://www.arabnews.com/node/2633452/world' },
  { date: '2026-04-21', text: 'Leni Robredo rules out a national run in 2028.', src: 'https://plus.inquirer.net/news/leni-rules-out-natl-run-in-28/' },
  { date: '2026-05-05', text: 'Raffy Tulfo rules out a presidential or VP run.', src: 'https://www.gmanetwork.com/news_duplicate/balitambayan/balita/986540/raffy-tulfo-walang-balak-tumakbong-pangulo-sa-2028-polls-na-puwede-niyang-makalaban-si-sara-duter/story/' },
  { date: '2026-09-23', text: 'Impeachment court sets 14 of 20 eligible senators as the votes needed to convict.', src: 'https://www.illawarramercury.com.au/story/9356262/philippine-senate-lowers-votes-to-convict-vp-duterte/' },
  { date: '2026-10-13', text: 'Impeachment court lets prosecutors drop three of four charges against Sara Duterte; only the unexplained-wealth charge remains.', src: 'https://www.philstar.com/headlines/2026/10/13/2562940/impeach-court-grants-prosecution-bid-drop-3-4-charges-vs-vp-sara' },
  { date: '2026-11-09', text: 'Sara Duterte’s defense begins presenting its case in the impeachment trial.', src: 'https://www.manilatimes.net/2026/11/09/news/vp-saras-impeachment-trial-resumes/2464835' },
  { date: '2026-11-09', text: 'Leni Robredo again rules out a 2028 run, saying at a Naga City briefing that the door "is already closed."', src: 'https://tribune.net.ph/2026/11/09/robredo-says-its-final-im-not-running-for-any-natl-post' },
  { date: '2026-12-17', text: 'The Senate impeachment court convicts Sara Duterte, 15–4 with one abstention, removing her as Vice President and barring her from public office. She cannot run in 2028 unless the judgment is overturned.', src: 'https://www.gmanetwork.com/news/topstories/nation/1013007/marcos-bares-quality-he-s-looking-for-in-next-vp-after-sara-duterte-convicted/story/' },
  { date: '2026-11-04', text: 'OCTA: Sara Duterte’s one-on-one lead over Leni Robredo narrows to 7 points (40–33), from 11 in March.', src: 'https://www.manilatimes.net/2026/11/04/news/dutertes-lead-over-robredo-narrows-to-7-points-in-octa-survey/2461287' },
  { date: '2027-10-01', text: 'Filing of certificates of candidacy (Oct 1–8, 2027). The field becomes official.', src: 'https://en.wikipedia.org/wiki/2028_Philippine_presidential_election', future: true },
  { date: '2028-05-08', text: 'Election day.', src: 'https://en.wikipedia.org/wiki/2028_Philippine_presidential_election', future: true },
];

/* ============================================================
   Computation
   ============================================================ */
// ── Senate surveys (May 2028: 12 seats; voters pick up to 12 names) ──
// r = { 'Full Name': percent }. Names are kept exactly as each pollster published them.
// SEN_PEOPLE adds optional facts per name (only sourced ones).
const EL_SEN_POLLS = [
  {"pollster": "Tangere", "start": "2026-12-23", "end": "2026-12-26", "released": "2026-12-30", "added": "2026-12-30", "n": 1400, "moe": 2.77, "method": "Mobile app", "indep": true, "q": "Senate preference for 2028 (question wording not published)", "r": {"Paolo Duterte": 42, "Robin Padilla": 40, "Grace Poe": 37, "Manny Pacquiao": 34, "Raffy Tulfo": 32, "Ben Tulfo": 30, "Chel Diokno": 29, "Sonny Angara": 27, "Chiz Escudero": 25, "Dingdong Dantes": 23, "Loren Legarda": 21, "Jimmy Bondoc": 20, "Alan Peter Cayetano": 20, "Mark Villar": 16, "Leila de Lima": 13}, "flags": ["First Senate survey here taken after Sara Duterte’s December 17 conviction. Tangere removed Davao City Mayor Sebastian “Baste” Duterte, who led its October and November lists, from the senatorial list.", "Figures are whole numbers as reported; the 14th-ranked name and ranks 16th–21st were not published. Cayetano is 13th and Villar 15th, as reported.", "The article compares with “November” figures that do not all match the November 24–28 survey we have: it says Cayetano was 5th with 34% (our November figure is 29.4%, 8th; 34.6%, 5th, was October) and Diokno 22% (November 23.5%, October 22.1%). Paolo Duterte’s 31% (7th) matches both.", "Stratified random sampling with quotas through a mobile app; regional mix Metro Manila 12%, North Luzon 23%, South Luzon 22%, Visayas 20%, Mindanao 23%. Margin of error ±2.77 at 95% confidence.", "Only one source opened (Manila Times via Newswav, Dec 30); the Manila Times page itself could not be loaded."], "src": [["Manila Times via Newswav, Dec 30 2026", "https://newswav.com/article/paolo-duterte-leads-2028-senate-survey-A2612_4nigps"]], "sponsor": null},
  {"pollster": "Pulse Asia", "start": "2026-12-01", "end": "2026-12-08", "released": "2026-12-23", "added": "2026-12-24", "method": "Not stated", "q": "Senate preference for 2028 (question wording not published)", "r": {"Grace Poe": 53.5, "Robin Padilla": 47.6, "Alan Peter Cayetano": 43.6, "Raffy Tulfo": 42.7, "Baste Duterte": 40.9, "Loren Legarda": 36.0, "Sonny Angara": 34.1, "Chiz Escudero": 33.9, "Nancy Binay": 33.2, "Manny Pacquiao": 28.7, "JV Ejercito": 26.4, "Jinggoy Estrada": 22.7}, "include": false, "exclude": "Not yet released by Pulse Asia; the one outlet that reported it gives no sample size or margin of error.", "flags": ["Daily Tribune (Dec 23) says it obtained the survey; only the top 12 were reported."], "src": [["Daily Tribune, Dec 23 2026", "https://tribune.net.ph/2026/12/23/sara-hit-54-before-impeachment-ax-fell"]]},
  {"pollster": "Tangere", "start": "2026-11-24", "end": "2026-11-28", "released": "2026-11-30", "added": "2026-12-01", "n": 2400, "moe": 1.96, "method": "Mobile app", "indep": true, "q": "Senate preference for 2028 (question wording not published)", "r": {"Baste Duterte": 41.8, "Grace Poe": 36.7, "Robin Padilla": 35.0, "Raffy Tulfo": 34.5, "Manny Pacquiao": 34.3, "Ben Tulfo": 33.5, "Paolo Duterte": 31.6, "Alan Peter Cayetano": 29.4, "Chiz Escudero": 25.6, "Sonny Angara": 25.0, "Dingdong Dantes": 24.8, "Chel Diokno": 23.5, "Rex Gatchalian": 20.9, "Loren Legarda": 20.1, "Jimmy Bondoc": 19.4, "Zia Adiong": 17.9, "Mark Lapid": 13.7, "Vice Ganda": 13.5}, "flags": ["Names ranked 17th–22nd were not published (Mark Lapid is 23rd and Vice Ganda 24th).", "Ranks for Ben Tulfo (6th), Paolo Duterte (7th) and Chiz Escudero (9th) follow from their figures; the article does not state them.", "Vico Sotto is not among the published names; Tangere’s September list left him out, saying he will not run.", "Stratified random sampling with quotas through a mobile app; regional mix Metro Manila 12%, North Luzon 23%, South Luzon 22%, Visayas 20%, Mindanao 23%.", "Only one source opened (Manila Times via Newswav, Nov 30); its changes from October match the figures we have for Tangere’s October survey."], "src": [["Manila Times via Newswav, Nov 30 2026", "https://newswav.com/article/pacquiao-surges-to-fifth-in-november-senatorial-survey-baste-duterte-stays-A2611_tBWfuI"]], "sponsor": null},
  {"pollster": "Arkipelago Analytics", "start": "2026-10-21", "end": "2026-10-28", "released": "2026-11-27", "added": "2026-12-06", "n": 2637, "moe": 2, "method": "Face-to-face", "q": "Senatorial preference, 41 names (question wording not published; election year not stated in the survey reports)", "r": {"Baste Duterte": 53.0, "Leni Robredo": 48.0, "Alan Peter Cayetano": 46.0, "Robin Padilla": 46.0, "Raffy Tulfo": 44.0, "Loren Legarda": 43.0, "Grace Poe": 42.0, "Paolo Duterte": 42.0, "Chiz Escudero": 34.0, "Mike Defensor": 29.0, "Jinggoy Estrada": 29.0, "Manny Pacquiao": 29.0, "Ben Tulfo": 24.0, "Mark Lapid": 24.0, "Mark Villar": 23.0, "Nancy Binay": 23.0, "Sonny Angara": 23.0}, "include": false, "exclude": "Kept out like Arkipelago’s earlier surveys: the question wording is not published and the survey reports do not say it asks about 2028 (Edge Davao describes the names as potential 2028 candidates). Only 17 of 41 names were published.", "flags": ["Only 17 of the 41 names measured were published (Panay News); the Manila Times report lists the top 13.", "Margin of error ±2 points at a 96% confidence level nationally, ±5 points at 95% for regions. Weighted by region and sex to COMELEC voter-registration data.", "Regions: Metro Manila Robredo 61, Raffy Tulfo 51, Poe 47, Baste Duterte 42; rest of Luzon Robredo 55, Raffy Tulfo 53, Poe 47, Baste Duterte 33; Visayas Baste Duterte 68, Paolo Duterte 66, Legarda 56, Padilla 54; Mindanao Baste Duterte 83, Paolo Duterte 81, Legarda 68, Padilla 64, Cayetano 63.", "Robredo has said she will not run for a national post in 2028.", "Sponsor not stated. Same sample size (2,637) as Arkipelago’s February and May surveys.", "Found late: released November 27, added December 6."], "src": [["Panay News, Nov 29", "https://www.panaynews.net/baste-duterte-leads-arkipelago-senate-survey-with-53-percent-robredo-leads-in-metro-manila-and-the-rest-of-luzon-while-baste-duterte-posts-the-highest-ratings-in-the-visayas-and-mindanao/"], ["Manila Times via Newswav, Nov 29", "https://newswav.com/article/dutertes-dominate-senatorial-survey-A2611_Yczeqp"], ["Edge Davao, Dec 2", "https://edgedavao.net/the-big-news/2026/12/baste-among-potential-senate-bets-in-tangeres-2028-survey/"]], "sponsor": null},
  {"pollster": "Tangere", "start": "2026-10-21", "end": "2026-10-23", "released": "2026-10-25", "added": "2026-11-19", "n": 2400, "moe": 2, "method": "Mobile app", "indep": true, "q": "Senate preference for 2028 (question wording not published)", "r": {"Baste Duterte": 42.7, "Grace Poe": 38.3, "Raffy Tulfo": 36.5, "Robin Padilla": 36.4, "Alan Peter Cayetano": 34.6, "Ben Tulfo": 32.7, "Paolo Duterte": 30.6, "Manny Pacquiao": 29.2, "Chiz Escudero": 24.9, "Sonny Angara": 22.5, "Chel Diokno": 22.1, "Dingdong Dantes": 20.7, "Loren Legarda": 19.5, "Joy Belmonte": 17.2, "Zia Adiong": 16.7, "Bonifacio Bosita": 15.2}, "flags": ["Found late: released in October, added in November.", "Names ranked 14th–15th, 17th–18th and 20th were not published; ranks 8–11 appear in only one source (Manila Times via Newswav).", "Vico Sotto is not among the published names; Tangere’s September list left him out, saying he will not run.", "Released Oct 25 in the Manila Times, the earliest report found."], "src": [["Manila Times via Newswav, Oct 25 2026", "https://newswav.com/article/baste-duterte-surges-to-top-of-2028-senate-survey-dantes-enters-magic-12-A2610_stwdpE"], ["Sunday Punch, Oct 26 2026", "https://sundaypunch.ph/baste-duterte-leads-latest-2028-senate-survey-as-cayetano-climbs-to-fifth-dingdong-dantes-enters-magic-12/"]], "sponsor": null},
  {"pollster": "Momentum Research", "start": "2026-10-16", "end": "2026-10-19", "released": "2026-11-10", "added": "2026-11-12", "n": 1401, "moe": 2.6, "method": "Face-to-face", "indep": true, "q": "Up to 12 names from a list of 51", "r": {"Robin Padilla": 37.0, "Baste Duterte": 36.0, "Alan Peter Cayetano": 35.0, "Raffy Tulfo": 34.0, "Vico Sotto": 32.0, "Grace Poe": 29.0, "Manny Pacquiao": 26.0, "Chiz Escudero": 23.0, "Loren Legarda": 23.0, "Paolo Duterte": 21.0, "Nancy Binay": 19.0, "Ben Tulfo": 17.0}, "flags": ["Only the top 12 names were published.", "Gen Z voters: Baste Duterte 47, Padilla 40, Sotto 33, Cayetano 27."], "src": [["The Global Filipino Magazine", "https://theglobalfilipinomagazine.com/baste-duterte-is-gen-zs-top-pick-for-senator-in-early-2028-survey"]], "sponsor": null},
  {"pollster": "WR Numero", "start": "2026-10-01", "end": "2026-10-31", "released": "2026-11-09", "method": "Not stated", "q": "Senate preference (exact question and fieldwork dates not published; shown as October)", "r": {"Alan Peter Cayetano": 39.0, "Robin Padilla": 37.0, "Raffy Tulfo": 32.0, "Vico Sotto": 32.0, "Grace Poe": 30.0}, "include": false, "exclude": "Only five names, no fieldwork dates and no sample size were published in any source we could open.", "flags": ["Undecided 14%, down from 19.4% in June.", "One of the sources is Sen. Cayetano’s own press release."], "src": [["Cayetano press release", "https://alanpetercayetano.com/press/cayetano-continues-to-rank-among-top-choices-in-2028-senate-polls/"], ["Boracay Island News", "https://www.boracayislandnews.com/cayetano-nangunguna-sa-paunang-2028-senatorial-survey"]], "sponsor": null},
  {"pollster": "Publicus Asia", "start": "2026-10-01", "end": "2026-10-04", "released": "2026-10-20", "n": 1581, "method": "Online panel", "q": "Senate voting preference", "r": {"Vico Sotto": 39.0, "Chel Diokno": 28.0, "Grace Poe": 23.0, "Baste Duterte": 23.0, "Alan Peter Cayetano": 23.0, "Raffy Tulfo": 22.0, "Leila de Lima": 21.0, "Robin Padilla": 20.0, "Gibo Teodoro": 20.0, "Chiz Escudero": 19.0}, "include": false, "exclude": "An opt-in online panel, not a random sample, so its error can’t be measured the way the others can.", "flags": ["Heidi Mendoza and Willie Ong tied for 11th–12th; their percentages were not published."], "src": [["DZRH", "https://www.dzrh.com.ph/post/vico-sotto-chel-diokno-top-publicus-asias-2028-senatorial-preference-survey"]], "sponsor": null},
  {"pollster": "OCTA Research", "start": "2026-09-28", "end": "2026-10-04", "released": "2026-10-19", "n": 1200, "moe": 3, "method": "Face-to-face", "indep": true, "q": "\"If the May 2028 elections will be held today, who will you likely vote for as SENATOR?\" Up to 12.", "r": {"Raffy Tulfo": 47.0, "Robin Padilla": 45.0, "Alan Peter Cayetano": 44.0, "Vico Sotto": 42.0, "Grace Poe": 36.0, "Baste Duterte": 36.0, "Loren Legarda": 31.0, "Abby Binay": 29.0, "Mark Lapid": 28.0, "Chiz Escudero": 27.0, "Sonny Angara": 25.0, "Manny Pacquiao": 25.0, "Ben Tulfo": 23.0, "Jinggoy Estrada": 22.0, "Koko Pimentel": 20.0, "Sal Panelo": 20.0, "Mark Villar": 19.0, "Gringo Honasan": 18.0, "Francis Tolentino": 18.0, "Gibo Teodoro": 16.0, "Willie Revillame": 16.0, "Benhur Abalos": 16.0, "Bonifacio Bosita": 16.0, "JV Ejercito": 16.0, "Bong Revilla": 15.0, "Franklin Drilon": 15.0, "Ace Barbers": 15.0}, "flags": ["OCTA issued an erratum the same day to add Baste Duterte.", "Philstar names the Makati mayor “Abby” Binay; Pulse Asia lists Nancy Binay as Makati mayor. Shown as reported."], "src": [["Philstar", "https://www.philstar.com/headlines/2026/10/19/2564265/raffy-tulfo-padilla-cayetano-vico-sotto-statistically-tied-hypothetical-2028-senate-race"], ["Inquirer", "https://www.inquirer.net/493342/raffy-tulfo-overtakes-padilla-in-octas-2028-senate-survey/"]], "sponsor": null},
  {"pollster": "Pulse Asia", "start": "2026-09-17", "end": "2026-09-24", "released": "2026-10-12", "n": 2400, "moe": 2, "method": "Face-to-face", "indep": true, "q": "Up to 12 names from a list of 66", "r": {"Grace Poe": 50.2, "Alan Peter Cayetano": 46.5, "Robin Padilla": 45.9, "Raffy Tulfo": 44.4, "Baste Duterte": 37.2, "Manny Pacquiao": 36.5, "Loren Legarda": 33.0, "Nancy Binay": 31.7, "Chiz Escudero": 30.1, "Sonny Angara": 26.3, "Ben Tulfo": 21.5, "Mark Lapid": 19.8, "Jinggoy Estrada": 18.2, "Willie Revillame": 17.7, "Mike Defensor": 16.9, "Mark Villar": 16.6, "Mar Roxas": 16.5, "JV Ejercito": 15.5, "Koko Pimentel": 14.2, "Rex Gatchalian": 14.1, "Bong Revilla": 13.8, "Benhur Abalos": 13.7, "Chel Diokno": 11.8, "Francis Tolentino": 11.5, "Ralph Recto": 11.4, "Leila de Lima": 11.2}, "flags": ["Vico Sotto was not on Pulse Asia’s list.", "Voters named 7 people on average; 22% named a full 12."], "src": [["Pulse Asia release (PDF)", "https://pulseasia.ph/wp-content/uploads/2026/10/MR1-UB2026-3-MR-on-the-May-2028-Elections-Final.pdf"]], "sponsor": null},
  {"pollster": "Tangere", "start": "2026-09-10", "end": "2026-09-14", "released": "2026-09-21", "n": 2400, "moe": 2, "method": "Mobile app", "indep": true, "q": "Senate preference, up to 12", "r": {"Raffy Tulfo": 39.9, "Grace Poe": 36.7, "Robin Padilla": 34.0, "Baste Duterte": 33.7, "Paolo Duterte": 32.8, "Manny Pacquiao": 32.5, "Ben Tulfo": 30.8, "Chiz Escudero": 27.3, "Alan Peter Cayetano": 26.6, "Sonny Angara": 23.6, "Chel Diokno": 22.9, "Loren Legarda": 22.5, "Nancy Binay": 19.0, "Jimmy Bondoc": 18.5, "Joy Belmonte": 15.2, "Mike Defensor": 14.5, "Richard Mata": 13.1, "Zia Adiong": 12.5}, "flags": ["Left out Vico Sotto, Isko Moreno and Leni Robredo, saying they will not run. Other names may score higher as a result."], "src": [["Tangere", "https://tangereapp.com/tangere-2028-senatorial-survey-september/"]], "sponsor": null},
  {"pollster": "Tangere", "start": "2026-08-12", "end": "2026-08-15", "released": "2026-08-22", "n": 2400, "moe": 1.96, "method": "Mobile app", "indep": true, "q": "Up to 12 names from a list of 75", "r": {"Vico Sotto": 42.1, "Baste Duterte": 37.0, "Raffy Tulfo": 36.5, "Robin Padilla": 36.0, "Grace Poe": 35.8, "Alan Peter Cayetano": 32.3, "Paolo Duterte": 31.6, "Leni Robredo": 30.8, "Isko Moreno": 30.8, "Ben Tulfo": 28.7, "Manny Pacquiao": 28.0, "Chel Diokno": 25.1, "Chiz Escudero": 24.3, "Loren Legarda": 20.6, "Francis Tolentino": 16.7, "Richard Mata": 15.1, "JV Ejercito": 11.5, "Mark Villar": 9.6}, "flags": ["The article skips some ranks, so names between 15th and 33rd are partly missing.", "The same article also says Tulfo placed 4th."], "src": [["Newswav", "https://newswav.com/article/vico-sotto-takes-lead-in-tangere-senate-poll-A2608_KKxD6v"]], "sponsor": null},
  {"pollster": "OCTA Research", "start": "2026-07-04", "end": "2026-07-11", "released": "2026-07-29", "n": 1200, "moe": 3, "method": "Face-to-face", "indep": true, "q": "\"If the May 2028 elections will be held today, who will you likely vote for as SENATOR?\" Up to 12.", "r": {"Robin Padilla": 53.9, "Raffy Tulfo": 47.4, "Alan Peter Cayetano": 45.4, "Grace Poe": 44.5, "Vico Sotto": 42.0, "Loren Legarda": 39.0, "Manny Pacquiao": 34.5, "Paolo Duterte": 34.3, "Ben Tulfo": 31.0, "Abby Binay": 26.1, "Jinggoy Estrada": 25.5, "Mark Lapid": 25.0, "Chiz Escudero": 23.2, "Koko Pimentel": 21.2, "Mark Villar": 19.5, "Sonny Angara": 19.2, "Sal Panelo": 18.4, "JV Ejercito": 18.1, "Gringo Honasan": 16.9, "Philip Salvador": 16.3, "Nicolas Torre III": 15.5, "Willie Revillame": 15.1, "Bonifacio Bosita": 14.9, "Leila de Lima": 13.7, "Benhur Abalos": 13.3, "Antonio Trillanes": 12.9, "Francis Tolentino": 12.5, "Ralph Recto": 12.0, "Gibo Teodoro": 11.2, "Chel Diokno": 10.6}, "flags": ["Baste Duterte was not on this list.", "Newswav says 1,200 registered voters; other outlets say adults."], "src": [["Philstar", "https://www.philstar.com/headlines/2026/07/29/2545571/robin-padilla-leads-hypothetical-2028-senate-race-vico-sotto-cracks-top-5-survey"], ["GMA News", "https://www.gmanetwork.com/news/topstories/nation/996537/robin-padilla-raffy-tulfo-alan-peter-cayetano-top-voting-preference-for-senatorial-polls-octa/story/"]], "sponsor": null},
  {"pollster": "Momentum Research", "start": "2026-07-13", "end": "2026-07-16", "released": "2026-08-14", "n": 1438, "moe": 2.6, "method": "Face-to-face", "indep": true, "q": "Up to 12 names from a list of 50", "r": {"Robin Padilla": 43.9, "Alan Peter Cayetano": 43.4, "Raffy Tulfo": 38.2, "Baste Duterte": 34.8, "Grace Poe": 33.7, "Vico Sotto": 32.9, "Loren Legarda": 31.0, "Manny Pacquiao": 24.2, "Nancy Binay": 23.6, "Chiz Escudero": 23.0, "Paolo Duterte": 22.4, "Cynthia Villar": 19.1, "Jinggoy Estrada": 18.3, "Ben Tulfo": 17.6, "Abby Binay": 15.0, "Sonny Angara": 14.6, "Mark Villar": 14.5, "Koko Pimentel": 13.5, "JV Ejercito": 12.9, "Bong Revilla": 12.7, "Chel Diokno": 12.4, "Philip Salvador": 11.8, "Francis Tolentino": 11.4, "Leila de Lima": 11.4, "Jimmy Bondoc": 10.6}, "flags": ["Undecided 8.2, declined 2.7."], "src": [["Newswav", "https://newswav.com/article/incumbent-senators-lead-2028-survey-A2608_1XaMNd"]], "sponsor": null},
  {"pollster": "Pulse Asia", "start": "2026-06-28", "end": "2026-07-06", "released": "2026-07-22", "n": 2400, "moe": 2, "method": "Face-to-face", "indep": true, "q": "Up to 12 names from a list of 53", "r": {"Robin Padilla": 48.4, "Vico Sotto": 47.9, "Raffy Tulfo": 43.9, "Alan Peter Cayetano": 43.2, "Loren Legarda": 40.3, "Manny Pacquiao": 35.6, "Nancy Binay": 32.4, "Sonny Angara": 27.2, "Mark Villar": 26.1, "Ben Tulfo": 20.7, "Jinggoy Estrada": 19.5, "Willie Revillame": 19.0, "Chiz Escudero": 17.2, "Mike Defensor": 17.1, "Mar Roxas": 17.1, "Benhur Abalos": 17.0, "Mark Lapid": 16.9, "Philip Salvador": 14.9, "Jimmy Bondoc": 14.9, "JV Ejercito": 14.2}, "flags": ["Grace Poe and Baste Duterte were not on this list.", "Pulse Asia’s first 2028 Senate round."], "src": [["Pulse Asia release (PDF)", "https://pulseasia.ph/wp-content/uploads/2026/07/MR2-UB2026-2-MR-on-the-May-2028-Elections-Final.pdf"]], "sponsor": null},
  {"pollster": "Tangere", "start": "2026-06-23", "end": "2026-06-27", "released": "2026-07-22", "n": 1500, "moe": 2.15, "method": "Mobile app", "q": "Senate preference, up to 12", "r": {"Raffy Tulfo": 37.6, "Vico Sotto": 36.0, "Grace Poe": 35.6, "Isko Moreno": 34.7, "Baste Duterte": 34.3, "Paolo Duterte": 34.1, "Robin Padilla": 32.3, "Chiz Escudero": 30.9, "Sonny Angara": 28.3, "Manny Pacquiao": 26.1, "Alan Peter Cayetano": 25.0, "Chel Diokno": 20.3, "Benhur Abalos": 19.9, "Loren Legarda": 19.6, "Rex Gatchalian": 19.4}, "flags": [], "src": [["Tangere", "https://tangereapp.com/tulfo-sotto-and-poe-lead-tangeres-2028-senatorial-preference-survey-as-race-tightens/"]], "sponsor": null},
  {"pollster": "Arkipelago Analytics", "start": "2026-05-26", "end": "2026-06-02", "released": "2026-06-29", "n": 2637, "method": "Face-to-face", "q": "Senate election preference (election year not stated)", "r": {"Baste Duterte": 48.0, "Leni Robredo": 48.0, "Robin Padilla": 48.0, "Vico Sotto": 45.0, "Loren Legarda": 45.0, "Raffy Tulfo": 42.0, "Alan Peter Cayetano": 42.0, "Paolo Duterte": 39.0, "Chiz Escudero": 39.0, "Mark Villar": 39.0, "Dingdong Dantes": 35.0, "Grace Poe": 35.0}, "include": false, "exclude": "The published results are rounded into tie groups, and the article does not say the question is about 2028.", "flags": [], "src": [["OneNews", "https://www.onenews.ph/articles/baste-duterte-leni-robredo-robin-padilla-lead-senate-preference-survey"]], "sponsor": null},
  {"pollster": "Tangere", "start": "2026-04-01", "end": "2026-04-03", "released": "2026-04-23", "added": "2026-11-19", "n": 1500, "moe": 2.15, "method": "Mobile app", "indep": true, "q": "Senate preference for 2028 (question wording not published)", "r": {"Raffy Tulfo": 44.8, "Grace Poe": 40.1, "Loren Legarda": 39.3, "Isko Moreno": 38.2, "Baste Duterte": 37.9, "Paolo Duterte": 36.9, "Sonny Angara": 29.2, "Rex Gatchalian": 24.8, "Ben Tulfo": 24.1, "Chel Diokno": 22.3, "Dingdong Dantes": 21.7, "Benhur Abalos": 21.3}, "flags": ["Found late: released in April, added in November.", "Ben Tulfo is reported as 12th, so the names ranked 9th–11th (between 24.1 and 24.8) were not published.", "Robin Padilla and Vico Sotto are not among the published names; Tangere’s February list left both out.", "Method given as nationwide stratified random sampling; the Manila Times calls it noncommissioned. Release date is the earliest report found (Apr 23)."], "src": [["Manila Times via Newswav, Apr 23 2026", "https://newswav.com/article/tulfo-poe-lead-magic-12-in-survey-A2604_aUNvTU"], ["Diskurso PH, Apr 23 2026", "https://www.diskurso.ph/news/2026/04/23/raffy-tulfo-grace-poe-lead-survey-battle-for-magic-12-heats-up"]], "sponsor": null},
  {"pollster": "Arkipelago Analytics", "start": "2026-02-26", "end": "2026-03-06", "released": "2026-04-01", "n": 2637, "moe": 2, "method": "Face-to-face", "q": "Senate election preference (election year not stated)", "r": {"Baste Duterte": 47.0, "Raffy Tulfo": 47.0, "Vico Sotto": 47.0, "Robin Padilla": 42.0, "Loren Legarda": 42.0, "Leni Robredo": 42.0, "Alan Peter Cayetano": 39.0, "Paolo Duterte": 39.0, "Chiz Escudero": 39.0}, "include": false, "exclude": "The published results are rounded into tie groups, and the article does not say the question is about 2028.", "flags": ["SunStar and Edge Davao list different names in the lower groups."], "src": [["SunStar Davao", "https://www.sunstar.com.ph/davao/baste-duterte-raffy-tulfo-vico-sotto-lead-2026-voting-survey-arkipelago-analytics"]], "sponsor": null},
  {"pollster": "Tangere", "start": "2026-02-02", "end": "2026-02-06", "released": "2026-02-12", "n": 2000, "moe": 2.15, "method": "Mobile app", "indep": true, "q": "Senate preference, up to 12", "r": {"Raffy Tulfo": 49.8, "Grace Poe": 43.5, "Alan Peter Cayetano": 38.0, "Loren Legarda": 38.0, "Paolo Duterte": 37.1, "Baste Duterte": 36.6, "Rex Gatchalian": 34.4, "Manny Pacquiao": 31.2, "Chiz Escudero": 30.2, "Ben Tulfo": 30.1, "Joy Belmonte": 29.3, "Sonny Angara": 28.4, "Chel Diokno": 27.4, "Francis Zamora": 19.8, "Benjie Magalong": 15.1, "Lala Sotto": 14.7}, "flags": ["Left out Robin Padilla and Vico Sotto, then reported as not running. Both returned in later surveys.", "The reported ranks don’t match the percentages in one source."], "src": [["DZRH", "https://www.dzrh.com.ph/post/raffy-tulfo-grace-poe-lead-tangeres-2028-senatorial-race"], ["Newswav", "https://newswav.com/article/tulfo-poe-top-2028-senatorial-poll-after-padilla-sotto-exit-A2602_ZP8x04"]], "sponsor": null},
  {"pollster": "Tangere", "start": "2025-07-18", "end": "2025-07-20", "released": "2025-07-24", "n": 2400, "moe": 1.96, "method": "Mobile app", "indep": true, "q": "Up to 12 names from a list of 42", "r": {"Vico Sotto": 61.0, "Raffy Tulfo": 55.3, "Grace Poe": 46.1, "Chiz Escudero": 37.7, "Loren Legarda": 37.0, "Paolo Duterte": 36.6, "Alan Peter Cayetano": 34.8, "Ben Tulfo": 32.2, "Robin Padilla": 30.1, "Benhur Abalos": 29.0, "Sonny Angara": 27.7, "Bong Revilla": 26.7}, "flags": [], "src": [["Manila Bulletin", "https://mb.com.ph/2025/07/26/vico-sotto-dominates-early-2028-senate-race-survey-with-61research-firm"]], "sponsor": null}
];
const SEN_PEOPLE = {
  "Leni Robredo": {"note": "Has said she will not run for a national post in 2028 (April 21; repeated November 9)."},
  "Vico Sotto": {"note": "Tangere left him off its September list, saying he has said he will not run."}
};

// ── Senate impeachment trial of Vice President Sara Duterte ──
const EL_TRIAL = {
  asOf: '2027-01-02',
  stage: 'Sara Duterte was convicted on December 17: 15 of the 20 senator-judges able to vote found her guilty of the unexplained-wealth charge, one more than the 14 needed, which removed her as Vice President and disqualifies her from any government office. On December 23 the Senate and the House separately confirmed Sen. Vicente “Tito” Sotto III, President Marcos’ nominee, as Vice President, and he took his oath on December 24. Motions asking the Supreme Court to require 16 votes are still pending, and the Court says it has issued no restraining order; Duterte says she is still Vice President, while Sotto calls the conviction “final and unappealable.”',
  details: [
    'Only Article II is left: assets and business interests the prosecution says were not declared in her SALN, at least ₱817.87 million. Prosecutors dropped the other three charges (confidential funds, bribery, threats) on October 13.',
    'The defense started on November 9. Witnesses so far include local assessors, a GenCorp lawyer who said Duterte received ₱2.14 million from a Jollibee branch investment with no written records, and people explaining specific card charges. By November 12 the defense had dropped all 16 of its bank witnesses; the prosecution said it had wanted to question the last of them, a BPI official, about records suggesting dollar accounts.',
    'The trial paused for the ASEAN Summit: the November 13 hearing was cancelled and the court resumed on November 19, with November 20 also set. The defense says it will present 8 to 10 more witnesses; on November 15 it asked the court to subpoena four of them (an anti-money-laundering consultant and officials of the DTI, FDA and CITEM) on Cale88 Foods Corporation’s registrations and communications, according to prosecutor Rep. Joel Chua. The prosecution said on November 16 that defense witnesses’ ties to the Duterte family undercut their credibility. Philstar and Bombo Radyo reported on November 17, citing the court’s subpoenas, that the defense has no plan to present Duterte herself or her husband, Mans Carpio, as witnesses; only the four subpoenaed witnesses are set for November 19 and 20. GMA News names them as Rainer Dela Fuente of AML Consulting PH, DTI Undersecretary Ceferino Rodolfo, FDA director Pilar Marilyn Pagayunan and CITEM department manager Rowena Mendoza (or a CITEM representative). On November 18, prosecutor Rep. Joel Chua said the defense should wrap up within the next few hearings, and prosecutor Rep. Terry Ridon said he expects the defense to finish by the end of November and hopes for a decision from the court within December. Court spokesperson Reginald Tongol said on November 13 that at 3 to 4 witnesses a day the defense will likely finish by the end of November. GMA News reports the court then pauses for the Senate’s 2027 budget debates, with trial expected to resume on December 1. The prosecution said on November 14 it sees no need to present more evidence or rebuttal witnesses for now. No verdict date has been set; lead prosecutor Rep. Gerville Luistro and Duterte’s spokesperson Paolo Panelo both said they expect a verdict before Christmas. Tongol also said that a decision would come almost a month after the defense rests (10 days for the defense’s formal offer of exhibits, 10 days for the prosecution to comment, then 3 to 5 days for the court to rule), and that the trial slipping into December is “highly possible.” The presiding officer, Sen. Chiz Escudero, said there is no fixed timeline but he hopes it wraps up by December.',
    'The trial resumed on November 19 (Day 44) with Rainer Dela Fuente, a former Anti-Money Laundering Council official, who said he had not received or read prosecution witness Alexander Cabrera’s 50-page forensic report before testifying; defense counsel Mark Vinluan said the defense chose to show the documents in open court instead. On November 20 (Day 45) the defense presented witnesses on Cale88 Foods, a declared asset of Duterte’s husband. GMA reports that DTI Undersecretary Ceferino Rodolfo testified Cale88 is a registered small business that stopped operating in 2025 after a change in ownership, with declared sales of ₱208 million from 2022 to 2025; senator-judges raised about ₱1.2 billion in Cale88 inflows and outflows flagged in Anti-Money Laundering Council records. Rodolfo cited 201 employees in 2024 and 50 in 2025 in Board of Investments filings, but zero and two in SEC filings. FDA director Pilar Marilyn Pagayunan said Cale88 had product registrations but she could not testify on its capacity to produce over 400,000 kilos of banana chips; defense counsel Justin Gular said a “proper witness” on production would be presented. The court also ordered Duterte’s spokesperson Paolo Panelo to explain his remarks alleging bias by some senator-judges; GMA reports the show-cause order was emailed on November 20 with a November 23 deadline, and Panelo has said his remarks are protected free speech. That day Escudero first listed November 26–27, December 1–4 and December 7–11 as trial dates, then cancelled November 26 and 27 because, defense counsel Sheila Sison said, the next defense witnesses were not available. The trial resumes on December 1 (10 a.m.–3 p.m.) with four trial days that week and up to five more the following week as needed. Escudero said he hopes the court can decide the case “before we adjourn as a Congress and before the year is over.” Philstar reported on November 22 that the court’s calendar sets December 1–4 for the rest of the defense evidence, December 9–11 for the formal offer of evidence, and December 14 and 16–18 for oral arguments and the final roll-call vote, barring rebuttal or sur-rebuttal extensions, with a judgment targeted before Congress adjourns on December 18. Senate President Sherwin Gatchalian called a pre-Christmas verdict his “personal” preference but said the date is a “moving target.” Defense spokesperson Michael Poa said the defense is “down to around five or six” witnesses; Sison earlier put the remaining defense witnesses at eight to ten. At a November 21 news forum, prosecution spokesman Rep. Zia Alonto Adiong said Cale88 reported about ₱208 million in sales while Anti-Money Laundering Council records presented in court show about ₱776 million in inward remittances, a gap he said raises possible tax fraud; prosecutor Rep. Terry Ridon said the defense should address the discrepancy with its remaining witnesses (Manila Times, November 22). The defense had not responded as of that report. On November 22, prosecutor Rep. Joel Chua said the defense had presented “around eight witnesses” and “there is nothing that has been substantial,” and that prosecutors are ready to cross-examine Duterte and Mans Carpio if the defense calls them (Daily Tribune). On November 23, Interior Secretary Jonvic Remulla said he had told the police to prepare for the worst case ahead of the verdict, adding, “I think everyone is ready to accept whatever the verdict of our Senate will be” (Philstar). At a briefing reported on November 24, prosecution spokesman Adiong said the defense had not presented witnesses who directly address the ₱817.87 million in alleged unexplained wealth, and prosecution witness Alexander Cabrera said the defense had not proven anything “even a single document” (Philstar). Panelo’s reply to the show-cause order was due November 23. The Daily Tribune reported on November 24 that he has submitted his explanation, citing the Supreme Court’s ruling in Luna v. Sotto and saying his criticism of “almost all” senator-judges was fair comment that did not single out the majority or minority bloc; Escudero has said the order gave Panelo a chance to explain and was not a finding of contempt. No court action on the reply has been reported in the sources we opened. On November 24, Panelo told DZRH that the trial could wrap up in December; the hearing dates he cited are December 1–4, December 7, December 9–11 and December 14–16, with December 17 reserved as an additional session day if necessary, before Congress adjourns on December 18. He said the last he heard from Poa was five to six defense witnesses remaining, though he had read a report of up to eight and was not sure. The same day, PNP chief Gen. Jose Melencio Nartatez Jr. said the police have stepped up security preparations ahead of the verdict, “not because we expect trouble but because public safety demands foresight and readiness” (Daily Tribune). The Manila Times reported on November 25 that the trial could conclude as early as December 16 or 18, with at least two defense witnesses scheduled a day on December 1–4 and December 7 tentatively set for the rest of the defense presentation or the formal offer of evidence; it put the defense’s remaining witnesses at eight to ten. At a House briefing reported on November 26, House Deputy Speaker Janette Garin said the defense has presented nine witnesses and that “instead of providing answers, they only raised further questions,” and she and Deputy Speaker Jefferson Khonghun urged Duterte to testify herself (Manila Times). GMA News reported on November 25 that, according to presiding officer Escudero, the couple’s declared joint SALN net worth for 2022 to 2025 was ₱336 million against ₱424 million in bank transactions in Anti-Money Laundering Council records for the same years, and ₱840 million against ₱4.4 billion for 2007 to 2025; Garin said “no survey can erase the accountability of any high-ranking official.” On November 26 Duterte appeared before senators for the first time during the trial, to defend the Office of the Vice President’s proposed 2027 budget of ₱785.2 million, which was approved in about two minutes without questions; she declined to say whether she will attend when the trial resumes on December 1 (Daily Tribune). The same day, lead prosecutor Rep. Gerville Luistro said the defense had submitted only two witness names for December 1, Customs Deputy Commissioner Agaton Teodoro Uvero and Dr. Lourdes Tingson-Lebosada of Cale88 Foods, and asked the court to subpoena them; she called it “medyo nakakabitin” (a bit lacking), said the prosecution had hoped for the full list so the court could schedule the rest of the trial, and said only Duterte can explain all the allegations (GMA News). Court spokesperson Reginald Tongol said the court issued the subpoenas on November 25 and served them on November 26: Uvero is to testify on Cale88’s export records with the Bureau of Customs, and Tingson-Lebosada, described as Duterte’s dentist and a former co-owner of Cale88 with Mans Carpio, on the company’s structure, registrations, operations, finances and ownership. Tongol said the two names meet the minimum for resuming hearings on December 1, and that any witnesses for December 2–4 must follow the court’s order requiring five days’ notice and at least two witnesses per hearing day. Prosecutor Rep. Terry Ridon said there is no full witness list yet (Philstar, November 28). At a November 27 press conference, Duterte said resignation is “out of the question,” that she and her defense team are “preparing for the worst,” and that “we will accept whatever it is that the judgment of the Senate impeachment court will give” (GMA News). She said she was still unsure whether she would appear in person to receive the verdict, citing activities in Davao in December (Philstar). Philstar reported on November 29 that, with only two defense witnesses named for four trial dates this week, prosecutors are preparing for the possibility that Duterte appears as a “surprise witness”; Rep. Joel Chua said the panel “is ready in case our Vice President appears as witness for the defense,” and listed the other scenarios as another postponement or the defense resting after two or three witnesses. On November 29 the defense filed a notarized manifestation that Duterte will testify as a defense witness on Friday, December 4, “to refute all the allegations and malicious accusations against her under the Articles of Impeachment,” court spokesperson Reginald Tongol said; no subpoena is needed because she is appearing voluntarily (GMA News, November 30). Defense spokesperson Michael Poa confirmed it. Prosecutor Rep. Joel Chua said a lawyer has already been assigned to cross-examine her (Daily Tribune, November 29). On November 30, prosecutor Rep. Joel Chua asked whether Duterte’s testimony would cover all four original articles, since the defense manifestation says she will refute “all allegations,” and whether prosecutors could then cross-examine and present rebuttal evidence on all of them; private prosecutor Benjamin Tolosa said the three dropped articles are settled under Escudero’s ruling, and Rep. Terry Ridon said prosecutors would oppose admitting her testimony without cross-examination (Daily Tribune). The two December 1 defense witnesses are expected to testify on Cale88, which the Daily Tribune says allegedly received ₱319 million in inward remittances from China.',
    'The trial resumed on December 1 (Day 46) with Bureau of Customs Deputy Commissioner Agaton Uvero, who testified for the defense that Cale88 Foods exported banana chips to China, Russia and other countries, with a customs value of ₱26 million in 2023, ₱167 million in 2024 and ₱43.9 million in 2025; asked by Escudero, he said “these documents prove actual exportation of goods.” Private prosecutor Benjamin Tolosa Jr. countered that customs records do not prove actual export. Uvero said 82 export shipments went through the low-risk yellow lane and were not physically inspected, and on the export volumes compared with the firm’s capital said, “It seems that the numbers don’t match.” He also confirmed that the Manases Carpio listed as a Cale88 stockholder is Duterte’s husband (Philstar). Sen. Risa Hontiveros said the ₱238 million in remittances Cale88 declared to Customs for 2022–2025 was about ₱500 million short of the ₱776 million in Anti-Money Laundering Council records for the same years (GMA News). Court spokesperson Reginald Tongol said Duterte may invoke her right against self-incrimination when she testifies on December 4; private prosecutor Lorna Kapunan said that right does not apply because “she’s not being tried for a crime” (GMA News). Defense co-counsel Michael Poa said “the time is right” for Duterte to testify and would not say whether she will be the last defense witness (Philstar). Uvero’s cross-examination continues on December 2 (Day 47), and Duterte’s co-owner in Cale88, Dr. Lourdes Tingson-Lebosada, is the next defense witness.',
    'On December 2 (Day 47), Uvero said under cross-examination by private prosecutor Benjamin Tolosa Jr. that he had not read prosecution witness Alexander Cabrera’s report and did not say categorically whether he could dispute it. Defense witness Dr. Lourdes Lebosada, Mans Carpio’s former partner in Cale88, said Carpio put in ₱10 million as capital, that the firm had 50 to 200 employees in 2023–2025 (calling the two-employee filing an online-form error), and that she and Carpio sold the loss-making company in October 2025 (GMA News). Asked about Anti-Money Laundering Council records of inward remittances, including from Kazakhstan, Tajikistan, the UAE and the US, she first said, “I don’t know where the AMLC got the information,” then said buyers in those countries may have paid the firm and that she knew only where shipments went (Philstar). Sen. Erwin Tulfo warned she could be cited for contempt; Sen. Pia Cayetano objected to the threat, and the defense said it would invoke the court’s November 12 ruling on remarks against witnesses. Sen. Panfilo Lacson asked that the AMLC witness be recalled to validate the remittance records. Lebosada returns on December 3 (Day 48), and Duterte’s own testimony is still expected on December 4 (GMA News, Philstar).',
    'On December 3 (Day 48), Lebosada returned to the stand. She said she and Carpio sold Cale88 for ₱12 million to Pikimong Pikimong Philippines Corp.; under questioning by private prosecutor James Alih she confirmed the October 8 sale contract was not notarized. She said she and Carpio put in no working capital, which Sens. Risa Hontiveros and Win Gatchalian reportedly called impossible. She confirmed Cale88 received about US$90,000 (₱5.7 million) from Kazakhstan for banana exports, in two US$38,000 remittances and one of US$14,992, and said Duterte only posed for a photo holding Cale88 banana chips and was not an endorser. Presiding officer Chiz Escudero said there is no proof that a reported terrorist-group member is the same person as a Cale88 client from Kazakhstan (GMA News live updates). Asked whether it has more witnesses after Duterte, the defense said it would answer “in due time”; the court aims to finish Duterte’s testimony in one day (GMA News, December 4).',
    'On December 4 (Day 49), Duterte testified as the defense’s last witness, her first appearance before the court since the trial began in July; she answered questions from the prosecution and senator-judges for nearly 11 hours (Philippine News Agency). Asked by defense counsel Michael Poa why she took the stand, she said there are questions about her SALN that only she, and her husband Manases Carpio, can answer, and that she had always said she would answer “in the proper forum” (GMA News, Philstar). She said she has known businessman Samuel “Sammy” Uy since childhood but denied receiving any manager’s check or money from him (GMA News). Lead defense counsel Sheila Sison then told the court, “With the testimony of the Vice President, the defense now rests.” Presiding officer Chiz Escudero set a tentative schedule: more marking of defense exhibits on December 7, the defense’s formal offer of evidence due December 14 (he rejected Sison’s objection to the 10-day period), the prosecution’s comment within five days of receiving it, closing arguments December 16 at 3 p.m., and the vote December 17 at 10 a.m., with each senator-judge given up to 15 minutes to explain their vote and Escudero voting last. He said December 16 and 17 could move if the prosecution uses its full period or the court needs more time on the formal offer (PNA, GMA News).',
    'After Duterte testified, lead prosecutor Rep. Gerville Luistro said her testimony strengthened the case, calling it “a story, not documents” because she offered no papers to back her explanations; she said properties Duterte described as gifts from her parents appear in her SALNs as purchases with acquisition costs, and that Duterte’s acknowledged stake in GenCorp confirmed an earlier prosecution claim. Luistro also called “suspicious” the timing of an amended SALN Duterte filed on June 26, a day after the pre-trial conference, saying prosecutors had “zero knowledge” of it. Palace press officer Claire Castro said Duterte chose to play the victim instead of answering the allegations. Philstar (December 6) reports the court is expected to rule on the admissibility of the defense’s evidence on December 15, the day after the formal offer is due.',
    'Pending at the Supreme Court as of December 3: a petition by Sens. Robin Padilla and Bong Go against the 14-vote rule. The Court has asked for comments but has not stopped the trial. Duterte has also asked the Court to void the September 23 ruling and restore the 16-vote threshold, in a petition for certiorari and prohibition that seeks a temporary restraining order or status quo ante order; it argues the court “crafted a new rule in the middle of trial to operate only against the Petitioner” (Philstar, December 2). Her spokesperson Paolo Panelo confirmed the petition on December 2 and said that without a restraining order the court can proceed to judgment (Daily Tribune). SunStar quotes Panelo as saying it was filed on November 6; other reports we opened give no filing date. On December 3 the Supreme Court en banc released a resolution ordering the Senate and the House to comment on Duterte’s petition and on her requests for a status quo ante order, restraining order and injunction within a non-extendible five days from notice; it granted no relief and has not ruled on the merits (Philstar, The Filipino Times). The Office of the Solicitor General said it received the resolution on December 2 and that comments are due Monday, December 7 (The Filipino Times).',
    'On December 6, Senate President Sherwin Gatchalian told dzBB that the vote-threshold question is “up to the Supreme Court” and that he hopes the Court rules before the impeachment court’s verdict; he said he had not been pressured and hopes Duterte will respect whatever the court decides (GMA News). The same day, prosecutor Rep. Joel Chua said perpetual disqualification from public office is among the penalties the prosecution asked for in the Articles of Impeachment, calling it “an accessory penalty”; he said any criminal case would be separate (Daily Tribune).',
    'At a December 5 news forum, lead prosecutor Rep. Gerville Luistro said the prosecution is seeking 16 conviction votes, which would make the dispute over the vote threshold moot, while saying a conviction with 14 votes on December 17 is the situation as it stands (Inquirer). On December 7, defense spokesperson Michael Poa said the defense expects Duterte to be acquitted: “We are very satisfied with the way her testimony went. We don’t see the need to present any other witness.” He acknowledged that “politics comes into play,” and said Duterte amended her 2025 SALN after getting missing valuations for a commercial building in Davao City, adding, “We weren’t thinking about the pre-trial at the time” (Daily Tribune). Prosecutors Rep. Joel Chua and Luistro questioned why the amendment was not disclosed earlier.',
    'On December 7, the Office of the Solicitor General, representing the Senate impeachment court, filed its comment asking the Supreme Court to dismiss Duterte’s petition and to deny her requests for a status quo ante order, restraining order and injunction (Philstar, Daily Tribune). It argued that the court “neither amended nor violated the Constitution but sought out the proper application of its provision,” that the two-thirds rule counts only senators able to sit as judges, and that Duterte has no established right to a 16-vote threshold. Philstar reported no House filing; House prosecutors urged senator-judges to weigh “only the evidence” presented. No Supreme Court ruling had been reported as of December 9.',
    'On December 9, the Supreme Court en banc, in a special session, denied by majority vote the consolidated petitions of Duterte and of Sens. Robin Padilla and Bong Go against the September 23 ruling, upholding the count of two-thirds of the senator-judges able to take part (Philstar, GMA News, Daily Tribune). Court spokesperson Camille Ting said the full rulings would be released on Friday, December 11; the vote breakdown was not announced. Defense spokesperson Michael Poa said, “We respect the decision of the Supreme Court,” but maintained that the Constitution requires two-thirds of all senators, adding, “We will carefully study the Court’s decision and consider the appropriate legal remedies available to us.” Sen. Bong Go said he respects the ruling and will vote based on what he believes is right; Sen. Robin Padilla said the decision saddens him (GMA News).',
    'On December 9, court spokesperson Regie Tongol said senator-judges must be physically present to vote: “Long-distance participation or video conference is not allowed by the rules” (Philstar). On December 10 he said the December 17 vote moves to 1 p.m. from 10 a.m. Escudero will first state the court’s findings and its determination of the voting threshold; senator-judges then vote “guilty” or “not guilty” in alphabetical order, with Senate President Sherwin Gatchalian last, and each may take up to 15 minutes to explain. Under the court’s advisory, failing to reach two-thirds means acquittal (GMA News). Each side gets one hour for closing arguments on December 16 (Inquirer). Palace press officer Claire Castro said the administration respects the Supreme Court ruling (GMA News). Defense counsel Michael Poa said Duterte “never considered” resigning before the verdict (GMA News). Lead prosecutor Rep. Gerville Luistro said the baseline is 20 senator-judges, so 14 votes convict, and that the prosecution intends to comment on the defense’s formal offer of evidence on the evening of December 14 or the next morning (Philstar, December 11). As of December 11 we had not found reports that the Supreme Court’s full decision had been released.',
    'On December 11 the Supreme Court released its decision, dated December 9: by a 9–5 vote, with Associate Justice Raul Villanueva writing for the majority, it ruled that how the Senate computes the two-thirds conviction threshold is a political question beyond judicial review, and denied the requests for a status quo ante order, restraining order and injunction (Daily Tribune). The dissenters were Senior Associate Justice Marvic Leonen and Justices Ramon Paul Hernando, Henri Jean Paul Inting, Samuel Gaerlan and Antonio Kho Jr.; Leonen wrote, “The principal issue is not a political question. We should exercise our duty of judicial review,” and Kho called the majority vote “a grievous mistake” (GMA News). The Daily Tribune reports that Hernando and Inting said the threshold is 16 of 24. The same day, presiding officer Chiz Escudero said his position that 16 votes are needed “remains unchanged” but that it is his duty to implement the Court’s decisions: “I am not the Court. I am merely the custodian of its proceedings, not the arbiter of its collective will” (GMA News). Prosecutor Rep. Terry Ridon said there is “no more legal impediment” to the December 17 vote, and lead prosecutor Rep. Gerville Luistro urged the public to accept the verdict: “Whether you are for conviction or for acquittal, it is high time we put a closure to all of this” (Philstar, December 11).',
    'On December 11, presiding officer Chiz Escudero issued a show-cause order giving political analyst Malou Tiquia three calendar days to explain in a verified answer why she should not be cited for indirect contempt over her claim, made in a December 8 radio interview, that senators were being offered up to ₱3 billion each in connection with the trial (Philstar). Tiquia confirmed receiving the order and said on Facebook she would answer it (GMA News). On December 12, Sen. Panfilo Lacson said he had never received such an offer and would file a resolution for a Senate inquiry into the claim, after Senate Minority Leader Alan Peter Cayetano denied it (Philstar). Defense spokesperson Michael Poa said on December 11 that the defense’s formal offer of evidence was under review and would be filed by the Monday, December 14 deadline, with closing-argument preparations running at the same time (GMA News).',
    'On December 12, prosecutor Rep. Terry Ridon said the prosecution had “already fulfilled its mandate” and leaves the decision to the senator-judges: “We have high confidence in the evidence that we have presented” (GMA News). Senate Secretary and clerk of court Renato Bantug said the December 17 vote starts at 1 p.m. and could run five to six hours, ending between 6 and 7 p.m.; senator-judges vote alphabetically, starting with Sen. Bam Aquino, with Senate President Sherwin Gatchalian last, and the result is announced after his vote. As of December 12 the defense had not yet filed its formal offer of evidence; if the prosecution comments on Monday, the court may rule on admissibility on Tuesday (Inquirer, December 13).',
    'On December 13, presiding officer Chiz Escudero said he is waiting for a Senate report on the “multiplicand,” the number of senators who can vote, which is multiplied by two-thirds to set the conviction threshold; Sen. Erwin Tulfo had written asking for the number after the Supreme Court ruling, and Escudero referred the letter to the Senate (Manila Bulletin). Four senators have been absent from the trial: Ronald “Bato” dela Rosa, Loren Legarda, Jinggoy Estrada and Rodante Marcoleta. In a podcast interview Escudero said dela Rosa could vote if he appears and first takes his oath as a judge (“if Senator Bato shows up, he simply needs to take an oath before he can participate”), that Legarda has already taken her oath and may participate, and that Estrada and Marcoleta, who are detained, can take part only after the court rules on their cases. He said he still believes 16 votes are required but that the Senate’s collective decision, based on the report, will prevail; the working figure of 20 senators means 14 votes convict, while full attendance of 24 would mean 16 (Daily Tribune, December 13–14).',
    'On December 14 the defense filed its formal offer of evidence, received at 4:31 p.m. on the deadline day (GMA News). The exhibits include Duterte’s SALNs from June 2022 through 2025, a USB of documents she identified when she testified on December 4, summaries of her and her husband Manases Carpio’s income, bank letters and certifications from Philippine Savings Bank and BPI on dollar accounts, tax declarations, real-property documents, and records of companies including GenCorp Industries, Timesquare Bee Foods, Great Jolly Times Food, Metro City Chow Foods and Cale88 (Inquirer, GMA News, Daily Tribune). In the 24-page offer, the defense says the documents “directly controvert” Article II; that she declared her assets “faithfully, fully, accurately, and in good faith”; that forensic accountant Alexander Cabrera’s report is erroneous and “malicious”; that the income attributed to her in the Articles of Impeachment is “grossly inaccurate”; that bank accounts attributed to her are false; and, according to the Daily Tribune, that the Anti-Money Laundering Council findings rested on unverified media reports and accounts of House proceedings. It says she has waived bank secrecy on dollar accounts in her name. The defense did not release copies to the media (Manila Bulletin). Court spokesperson Regie Tongol said the court will wait for the prosecution’s comment or opposition before acting on the offer (GMA News); the prosecution had said it would file by December 15 (Inquirer). Separately, in a podcast released December 13, presiding officer Chiz Escudero said that if Duterte is convicted the Senate has discretion to impose removal alone or removal with perpetual disqualification; unless a senator-judge moves to vote on them separately, the court would follow the 2012 Corona precedent and impose both together (Philstar, December 14).',
    'On December 14, Duterte and Sens. Robin Padilla and Bong Go filed a 50-page motion asking the Supreme Court to reconsider its December 9 ruling, declare that at least 16 of 24 senators must concur to convict, and issue a restraining or status quo ante order (Philstar, Inquirer). They argue the two-thirds base is part of the constitutional limit and not for the Senate to redefine. Retired Justice Antonio Carpio said a new ruling would be unlikely and would be “moot and academic already by the 17th” (Inquirer). The Court is on its Christmas break until January, and it was not known whether a special session would be called (Manila Bulletin). The same day, political analyst Malou Tiquia answered the court’s show-cause order over her claim that senators were offered ₱3 billion each (Inquirer, DZRH). The NBI subpoenaed her to substantiate the claim; its director, Melvin Matibag, said she is not a suspect (Inquirer), and Philstar reports she is due to appear on December 21. Gatchalian said Sen. Jinggoy Estrada cannot vote even if granted bail, because he is under preventive suspension (Inquirer).',
    'In a 25-page comment filed late on December 14 and released on December 15, the prosecution did not principally object to admitting the defense’s documents but said “the existence of a sworn SALN does not establish its accuracy or completeness” and that they must be checked against bank, tax, insurance and investment records. It called the income summaries self-serving, and said the PSBank and BPI papers confirm dollar accounts of Duterte and her husband but do not show the money was declared or where it came from (GMA News, Inquirer). On December 15 at 4:45 p.m. the court admitted all documentary and object exhibits the defense offered and deemed the defense to have rested. Spokesperson Regie Tongol said admission does not mean the contents are accepted as true: “Determining credibility and probative weight belongs exclusively to the senator-judges.” PSBank certifications without a bank-secrecy waiver count only for what their text says, and Quezon City prosecutor and travel records only show that proceedings or transactions took place. A second order sets which exhibits are public, redacted, supervised or sealed (GMA News). Also on December 15, NBI director Melvin Matibag said the bureau would arrest Sen. Ronald “Bato” dela Rosa if he appears at the Senate on December 17. Sen. Loren Legarda, who also faces an arrest warrant in a separate plunder case, called the charges “lawfare” (Philstar) and said “no senator should be punished for their vote”; DZRH’s report does not say whether she will attend. Private prosecutor Amando Virgil Ligutan questioned whether it is fair for senators who missed the trial to vote, saying he was not speaking for the panel (Inquirer). The PNP put the whole country on full alert from December 15 to 18, saying there is no specific threat (Philstar). For closing arguments on December 16, each side gets one hour and up to two speakers; the prosecution opens and closes (GMA News).',
    'On December 16, both sides gave closing arguments. For the prosecution, Rep. Gerville Luistro said ten defense explanations were “ampaw,” puffed rice that is mostly air, and set the couple’s combined after-tax income of ₱85.34 million for 2007–2025, from BIR records, against the ₱817.87 million she said is unexplained for 2022–2025; Philstar notes the two figures cover different periods. She said Duterte’s 32 million votes are “not a license to betray the people’s trust.” Rep. Chel Diokno said Duterte did not dispute the records used by forensic accountant Alexander Cabrera and admitted preparing her own SALN (Philstar). For the defense, lead counsel Sheila Sison said the estimate was “built on layers and layers of assumptions,” that Cabrera relied only on documents from the prosecution, that errors in the SALNs were honest mistakes later corrected, and that “evidence is weighed, not counted” (Daily Tribune, Philstar). She told the court, “The only duty therefore of this court, with all due respect, is to acquit” (GMA News). Escudero then declared the case submitted for a vote. He said he will explain the vote threshold before the roll call, based on a report from Senate President Sherwin Gatchalian on the senators’ status (Philstar). Spokesperson Reginald Tongol said removal and disqualification may be voted on separately (Inquirer). The court heard 27 prosecution and 12 defense witnesses and admitted 3,466 exhibits (Inquirer, Philstar). Sen. Loren Legarda’s lawyer, Antonio La Viña, said she will not attend because she would be arrested on her return (Philstar).',
    'On December 17 the senator-judges voted from 1 p.m., taking almost four hours. Escudero announced that 20 senators were able to take part, so 14 votes would convict. Fifteen voted guilty: Bam Aquino, Pia Cayetano, JV Ejercito, Chiz Escudero, Risa Hontiveros, Panfilo Lacson, Lito Lapid, Kiko Pangilinan, Tito Sotto, Erwin Tulfo, Raffy Tulfo, Joel Villanueva, Mark Villar, Juan Miguel Zubiri and, last, Senate President Sherwin Gatchalian. Four voted not guilty: Bong Go, Imee Marcos, Robin Padilla and Camille Villar. Sen. Alan Peter Cayetano said his vote was “for a mistrial”; it was recorded as an abstention. Bato dela Rosa, Jinggoy Estrada, Rodante Marcoleta and Loren Legarda did not take part (GMA News, Manila Bulletin, Philstar). Clerk of court Renato Bantug read the penalty: “removal from office and disqualification to hold any office under the Republic of the Philippines”; no separate vote on disqualification was reported. Escudero ordered copies of the judgment sent to Duterte, the House, the Office of the President, the Civil Service Commission and the Commission on Elections, and the court adjourned sine die (Manila Bulletin). It is the first time a Senate impeachment court has convicted an elected official (GMA News). Duterte did not attend. Defense spokesperson Michael Poa said the defense respects the decision, disagrees with it, and had not yet discussed next steps with her; he said the only remedy would be to go to the Supreme Court on the vote threshold, not the merits (Manila Bulletin, Inquirer, ABC News). The motion asking the Supreme Court to reconsider its 14-vote ruling, filed December 14, was still pending in the reports we opened. President Marcos said in a video statement that the Constitution prevailed and that he will nominate a new Vice President from among members of Congress “in the coming days”; the nominee needs a majority vote in each chamber (GMA News).',
    'On December 18, on the sidelines of a Mass in Davao City, Duterte said the verdict was “not surprising” and added: “I have accepted it. I did not encourage people to protest or to reject it.” She said, “There was no negotiation, there was no horse trading to get their votes,” and that she was not thinking about the 2028 election (The Freeman). AFP reports she said there were “many valid legal questions in the impeachment” and that people should wait for her lawyers to meet; she had not spoken to them since the verdict. UP law professor Michael Tiu Jr. said the judgment cannot be reversed and is immediately executory (GMA News), and former Justice Antonio Carpio said the pending motion for reconsideration at the Supreme Court will be dismissed as “moot and academic” (Daily Tribune); no Court action on the motion had been reported in the sources we opened. Palace press officer Claire Castro said Marcos has no shortlist yet for Vice President: “I haven’t been told the timeline yet,” adding that “this cannot be prolonged” (Philstar). Names reported as possible nominees include Senate President Sherwin Gatchalian, Speaker Faustino Dy III, Senate Majority Leader Juan Miguel Zubiri, Senate President Pro Tempore Tito Sotto and Sen. Lito Lapid; Sen. Chiz Escudero has said he is not interested (Philstar).',
    'On December 19, Supreme Court spokesperson Camille Sue Mae Ting said the Court is not overly sensitive to public criticism (“Ang Korte Suprema ay hindi very sensitive sa public criticisms”) amid backlash over its rulings on the case. The petitioners’ motion for reconsideration of the December 9 ruling upholding the 14-vote threshold was still pending; the Court resumes regular sessions in January 2027 (Daily Tribune).',
    'On December 21, Sotto accepted the nomination “subject to the confirmation of Congress voting separately,” saying he would not seek a Cabinet post or confidential funds and would donate his salary to a scholarship program (GMA). Sen. Robin Padilla said those who voted against conviction should abstain in the confirmation vote (Daily Tribune). On December 22, Padilla and Sen. Bong Go, through lawyer Israelito Torreon, filed an urgent motion asking the Supreme Court for a temporary restraining order and status quo ante order to halt the confirmation. Torreon said, “The only vacancy claimed is the one the Judgment purports to create,” and “A conviction without the sixteen votes the Constitution requires is void” (GMA). Gatchalian said the Senate would count a majority from the same 20-member base used for the verdict, so 11 votes would confirm; Sen. JV Ejercito said the Senate majority would drop from 14 to 13 once Sotto leaves (Inquirer, Dec 23).',
    'On December 23, the Senate’s last session day of the year, Congress confirmed Sotto as Vice President. The Senate adopted Proposed Senate Resolution No. 822 “without objection,” and the House adopted House Resolution No. 1742 (PNA); SunStar reports the House vote was viva voce, so no tally was recorded. The Daily Tribune reports that no opposition senators attended the Senate vote, though they had attended a committee hearing earlier that day. Sotto said Sens. Bong Go and Robin Padilla have no legal standing to ask the Supreme Court to stop his confirmation: “They are not the parties in interest” (Inquirer). In a statement the same day, the Supreme Court said the motions on its December 9 decision “remain pending,” that “the Court En Banc has issued no temporary restraining order or status quo ante order,” that no special session has been called, and that “the administration of the oath does not anticipate resolving these motions” (PNA). Sotto was scheduled to take his oath before Senior Associate Justice Marvic Leonen at the Supreme Court in Manila at 11 a.m. on December 24 (Manila Bulletin, PNA). Senate President Sherwin Gatchalian: “Congratulations to our new vice president, Vice President Vicente Sotto III” (Philstar).',
    'On December 24, Sotto took his oath as Vice President at the Supreme Court before Senior Associate Justice Marvic Leonen, whom he had asked to administer it (Philstar, Inquirer). Leonen, who dissented from the December 9 ruling on the vote threshold, said: “My personal belief in the cogency of that dissent cannot displace the consequences of a majority decision” (Philstar, GMA News). Sotto’s wife, Helen Gamboa, and his brothers attended (The Filipino Times). The motions asking the Court to reconsider its December 9 ruling remain pending; the Court said on December 23 that the oath “does not anticipate resolving these motions.” The same day, the Manila Times reported a non-commissioned Tangere survey (December 18–20, 1,400 respondents, mobile app, ±2.57 points) in which 55% favored continued legal challenges or protests against the verdict, 47% said their trust in the Senate had decreased, 67% expected renewed political disputes, and fewer than 40% believed the verdict followed fair procedures and the Constitution; 61% of those who followed the trial believed political interests shaped the outcome before it began. The opposing and undecided shares were not given in the reports we opened, so it is not charted in Public opinion. Duterte supporters made up 39% of the sample (Manila Times via Newswav).',
    'On December 25, in a chance interview with reporters in Davao City, Duterte said her legal team was still studying its next steps after her removal: “we will shift the battle within the courts with regard to the legality of my removal” (Inquirer). She did not say which court or when. Asked about Vice President Sotto, who voted to convict her, she said she would have declined the post out of “delicadeza” in his place and had nothing to say to him; Sotto said “No comment.” On December 18 she had said she accepted the verdict.',
    'On December 25, Sotto told reporters he would “set everything right” at the Office of the Vice President (“itutuwid ko lang lahat”) and would not allow alleged overspending, but that Duterte’s possible liabilities are for others: “There are other agencies in charge of that.” He said permanent OVP employees would stay, coterminous hires would be kept only in essential posts, and he plans to meet former Vice President Leni Robredo on January 3 or 4 (Philstar). The Ombudsman has yet to resolve complaints over ₱612.5 million in confidential funds received by the OVP and the Education Department under Duterte (Philstar). On December 26, prosecutor Rep. Terry Ridon said that Duterte, having earlier accepted the verdict, had accepted “both the legal and political consequences of her conviction,” and that “she will be grasping at straws if she thinks she can further challenge her conviction” or Sotto’s succession (GMA News, Daily Tribune). Duterte has said her office is preparing the transition; as of December 27 we found no report of a new court filing.',
    'On December 27, Palace Press Officer Claire Castro told dzBB that the cases against Duterte, including the grave-threats cases over her alleged threat against President Marcos, the First Lady and former House Speaker Martin Romualdez, will go ahead even if she and Marcos reconcile, talks the President is open to “without conditions” (“walang kondisyon”). Castro said the cases rest on evidence, not a personal feud: “Hindi naman ginagawa ang ebidensya para lang kasuhan ang isang tao” (GMA News translates: “Evidence is not fabricated just to file charges against someone”). The same day, Vice President Sotto, who had offered to help bring the two together, told dzBB that Duterte does not speak for the entire opposition: “if she herself does not want to, that is no longer my problem” (Philstar, Dec 28). As of December 28 we found no report of a new court filing by Duterte; the Supreme Court motions on the vote threshold remain pending.',
    'On December 29, after visiting her father at the ICC Detention Center in The Hague, Duterte told Netherlands-based vlogger Alvin&Tourism, “Ako pa rin naman talaga ’yung vice president” (GMA News translates: “I am, in fact, still the Vice President”), and said her side had pursued the impeachment outcome “on a legal front” rather than cause more turmoil. Asked by her father whether she would still run for president, she said in Bisaya, “Kung tugtan sa Ginoo, modagan kog Presidente” (“If the Lord permits, I will run for President”) (GMA News, Dec 30). Sotto took his oath on December 24, and the judgment disqualifies her from any government office; the motions asking the Supreme Court to require 16 votes, which her side’s lawyers say would void the conviction, remain pending. Separately, lawyer Jimmy Bondoc wrote on Facebook that Sen. Bong Go told him the right time for reconciliation would be once former President Duterte is allowed to return home, and that Go “cannot speak on behalf of the Duterte family” (GMA News, Dec 29). As of December 30 we found no report of a new court filing.',
    'Found late: on December 15, lawyer Israelito Torreon, counsel for Sens. Robin Padilla and Bong Go, told DZRH that Duterte was not part of their motion for reconsideration in G.R. No. E-08751 (“hindi po kasali si VP Sara Duterte”), and that her name appears in the case title only because the two petitions were consolidated. Philstar and the Inquirer had reported the December 14 motion as filed by Duterte together with the two senators; we have not confirmed whether she filed a separate motion of her own.',
    'On December 30, Vice President Sotto said Duterte cannot reclaim the vice presidency, calling the impeachment court’s decision “final and unappealable” (Philstar, Dec 31). Prosecutor Rep. Terry Ridon said “it seems the former vice president is still in the denial stage” and that the outcome leaves her no legal recourse; Rep. Zia Alonto Adiong said her defense failed to convince the senator-judges and the public, adding, “It is clear that she is guilty” (Inquirer, Dec 30). Rep. Leila de Lima called for prayers that “she may accept reality and accept the accountability process” (Philstar, Dec 31). Duterte ally Jimmy Bondoc, a lawyer, raised the possibility of a quo warranto petition against Sotto, citing what he called irregularities in the December 23 confirmation (only nine of 24 senators physically present and approval by acclamation rather than a roll call) and possible omissions in Sotto’s SALN; Duterte said she had not yet met her lawyers about her next move (Philstar, Dec 31). Retired Senior Associate Justice Antonio Carpio told ABS-CBN News that only the Solicitor General or a person claiming the office can file quo warranto, that a petition against Sotto would be “dismissed outright,” and that there is “no more legal remedy” to restore Duterte (as reported by Philstar, Dec 31). As of December 31 we found no report of a new court filing; the Supreme Court motions on the vote threshold remain pending.',
    'On December 21, political analyst Malou Tiquia appeared at the NBI with her lawyer over her claim that senator-judges were offered ₱3 billion each to convict Duterte; she did not name her source and submitted the same explanation she had filed with the impeachment court, invoking the Sotto Law, which protects journalists’ confidential sources (Philstar, Dec 25; Daily Tribune, Dec 29). NBI Director Melvin Matibag said on December 23 that her use of “him” in an earlier interview may point to two senators, whom he did not name, and questioned whether the Sotto Law covers her; he said she is neither an accused nor a subject of the investigation and that the bureau wants to find out whether any senator-judge accepted an offer, not who her source is (Philstar; GMA News, Dec 28). On December 29 he said her reply was not enough (“Hindi po sapat para sa amin”) and that the NBI plans to subpoena her again in the first or second week of January; if she does not explain, it will send a report with recommendations to the Justice Department (Daily Tribune).',
    'On December 31, speaking in The Hague, where she was visiting her father, Duterte called the ₱7.2-trillion 2027 budget “para sa pamamulitika” (for politicking) in a pre-election year (GMA News). Philstar (January 1) reports her saying, “There were many politicians who profited from destroying my name, and they used government funds”; she did not name them. Neither report describes a new court filing by her side. Found late: on December 21 the Justice Department said her arraignment in a separate case, grave threats over her November 2024 remarks about President Marcos, the First Lady and former Speaker Martin Romualdez, is set for January 29, 2027, at 8:30 a.m. at the Quezon City Regional Trial Court; she has denied the allegations, and Justice Secretary Fredderick Vida said the case will proceed after her conviction (Inquirer).',
  ],
  // Each card: the question, what each side says (attributed), and what witnesses/documents showed, as reported.
  evidence: [
    { q: 'Did her wealth grow beyond what she declared?',
      pros: ['The House prosecutors say Duterte and her husband have at least ₱817.87 million in assets and income they cannot explain from her declared earnings.',
             'In their comment on the defense’s documents, prosecutors say “the existence of a sworn SALN does not establish its accuracy or completeness” and call her income summaries self-serving, with no supporting records.',
             'In closing, Luistro set the couple’s ₱85.34 million combined after-tax income for 2007–2025, from BIR records, against the ₱817.87 million she said is unexplained. Philstar notes the two figures cover different periods.'],
      def: ['Duterte testified on December 4 that there are questions about her SALN that only she and her husband can answer, and that she had always said she would answer “in the proper forum.”',
            'Lead prosecutor Gerville Luistro says she described some properties as gifts from her parents; Luistro says the same properties appear in her SALNs as purchases with acquisition costs.',
            'In its December 14 formal offer, the defense says she declared her assets “faithfully, fully, accurately, and in good faith,” that forensic accountant Alexander Cabrera’s report is erroneous and “malicious,” and that the income attributed to her is “grossly inaccurate.” The Daily Tribune reports it also says the AMLC findings rested on unverified media reports.',
            'In closing, lead counsel Sheila Sison said the ₱817.87 million estimate was “built on layers and layers of assumptions” and that Cabrera relied only on documents from the prosecution. The defense says her cash was declared under “others” in her SALNs and that errors were honest mistakes later corrected.'],
      record: ['On December 17 the court found her guilty on this charge, 15 votes to 4 with one abstention.',
               'Presiding officer Chiz Escudero noted the couple’s joint SALN net worth for 2022–2025 was ₱336 million, while Anti-Money Laundering Council (AMLC) records show ₱424 million in bank transactions for the same years. For 2007–2025: ₱840 million declared against ₱4.4 billion in transactions.',
               'Duterte filed an amended SALN on June 26, a day after the pre-trial conference. Prosecutors call the timing “suspicious.”',
               'On December 15 the court admitted all the documents the defense offered. It said this does not mean their contents are accepted as true; how much they weigh is for the senator-judges.'],
      src: [['Philstar, Dec 16 (prosecution’s closing)', 'https://www.philstar.com/headlines/2026/12/16/2577248/prosecutions-closing-luistro-cites-defenses-10-ampaws-saras-saln-discrepancies'],
            ['Daily Tribune, Dec 16 (defense’s closing)', 'https://tribune.net.ph/2026/12/16/sara-defense-prosecution-failed-to-prove-alleged-unexplained-wealth'],
            ['Philstar, Dec 16 (recap of both closings)', 'https://www.philstar.com/headlines/2026/12/16/2577260/sara-duterte-trial-recap-dec-16-ampaw-and-absurdities-drive-final-arguments'],
            ['GMA, Dec 15 (prosecution’s comment)', 'https://www.gmanetwork.com/news/topstories/nation/1012676/prosecution-to-senator-judges-cross-check-sara-duterte-s-evidence-with-ours/story/'],
            ['GMA, Dec 15 (evidence admitted)', 'https://www.gmanetwork.com/news/topstories/nation/1012731/senate-impeachment-court-admits-all-defense-evidence-in-sara-duterte-trial/story/'],
            ['GMA, Nov 25', 'https://www.gmanetwork.com/news/topstories/nation/1010773/house-leaders-vp-sara-s-survey-scores-not-a-pass-for-unexplained-wealth/story/'],
            ['GMA, Dec 4', 'https://www.gmanetwork.com/news/topstories/nation/1011657/sara-duterte-on-why-she-testified-in-trial-there-are-questions-only-i-can-answer/story/'],
            ['Philstar, Dec 6', 'https://www.philstar.com/headlines/2026/12/06/2574948/sara-strengthened-impeach-case-prosecutors-claim'],
            ['GMA, Dec 14 (formal offer)', 'https://www.gmanetwork.com/news/topstories/nation/1012619/sara-duterte-submits-salns-bank-records-to-counter-impeachment-allegations/story/'],
            ['Daily Tribune, Dec 15 (formal offer)', 'https://tribune.net.ph/2026/12/14/sara-defense-disputes-amlc-forensic-findings'],
            ['Reuters via BusinessDay, Nov 9', 'https://www.businessday.co.za/world/2026-11-09-explainer-where-does-philippine-vp-sara-dutertes-impeachment-trial-stand/']] },
    { q: 'Cale88 Foods, her husband’s banana-chip company',
      pros: ['Cale88 reported about ₱208 million in sales for 2022–2025, but AMLC records show about ₱776 million in money sent to it from abroad. Prosecutors say the gap points to possible tax fraud.'],
      def: ['A Bureau of Customs deputy commissioner testified that Cale88 exported banana chips to China, Russia and other countries: ₱26 million in 2023, ₱167 million in 2024, ₱43.9 million in 2025. “These documents prove actual exportation of goods.”',
            'Former co-owner Dr. Lourdes Lebosada said buyers abroad may have paid the company, and that she and Mans Carpio sold the loss-making firm in October 2025 for ₱12 million.',
            'In closing, the defense said Duterte was not a shareholder, director or officer of Cale88, and that duplicate entries in the AMLC report inflated the money flows.'],
      record: ['82 export shipments went through the low-risk “yellow lane” and were not physically inspected. Asked about export volumes versus the firm’s capital, the Customs official said, “It seems that the numbers don’t match.”',
               'Sen. Risa Hontiveros noted Cale88 declared ₱238 million in remittances to Customs, about ₱500 million less than the ₱776 million in AMLC records.',
               'The October 2025 sale contract was not notarized. Lebosada confirmed about US$90,000 (₱5.7 million) came from Kazakhstan.'],
      src: [['Daily Tribune, Dec 16 (defense’s closing)', 'https://tribune.net.ph/2026/12/16/sara-defense-prosecution-failed-to-prove-alleged-unexplained-wealth'],
            ['Manila Times, Nov 22', 'https://www.manilatimes.net/2026/11/22/news/cale88-opens-up-vp-to-tax-fraud-charges/2475549'],
            ['GMA, Dec 1', 'https://www.gmanetwork.com/news/topstories/nation/1011372/sara-duterte-impeachment-trial-day-46-cale88-s-exports-to-china-confirmed/story/'],
            ['GMA, Dec 2', 'https://www.gmanetwork.com/news/topstories/nation/1011495/sara-duterte-impeachment-trial-day-47-cale88-s-financial-controversies-highlighted/story/'],
            ['GMA, Dec 3', 'https://www.gmanetwork.com/news/topstories/nation/1011510/live-updates-sara-duterte-impeachment-trial-dec-3-2026/story/']] },
    { q: 'Income from a Jollibee branch (GenCorp)',
      pros: ['Prosecutors say Duterte’s own testimony about her stake in GenCorp confirmed what they had alleged.',
             'In closing, they said GenCorp won 49 government contracts worth ₱35.88 million from 2022, mostly from Davao City while her brother Sebastian Duterte was mayor.'],
      def: ['A GenCorp lawyer testified that Duterte received ₱2.14 million in 2022–2025 as returns on an investment in a Jollibee branch in Davao City.',
            'In closing, the defense called her a passive investor and said the 20% ownership share used in the prosecution’s estimate had no documentary basis.'],
      record: ['The witness admitted there were no written records of the amount or the terms of the investment.'],
      src: [['Philstar, Dec 16 (recap of both closings)', 'https://www.philstar.com/headlines/2026/12/16/2577260/sara-duterte-trial-recap-dec-16-ampaw-and-absurdities-drive-final-arguments'],
            ['Daily Tribune, Dec 16 (defense’s closing)', 'https://tribune.net.ph/2026/12/16/sara-defense-prosecution-failed-to-prove-alleged-unexplained-wealth'],
            ['GMA, Nov 11', 'https://gmanetwork.com/news/topstories/nation/1009172/vp-sara-impeachment-trial-future-defense-witnesses-could-fill-in-gaps-says-poa/story'],
            ['Philstar, Dec 6', 'https://www.philstar.com/headlines/2026/12/06/2574948/sara-strengthened-impeach-case-prosecutors-claim']] },
    { q: 'Bank records',
      pros: ['Prosecutors said they wanted to question a BPI official about records suggesting dollar accounts.',
             'They say the PSBank and BPI papers confirm dollar accounts of Duterte and her husband but do not show the money was declared or where it came from, and that she gave no proof these are her only dollar accounts.'],
      def: ['The defense dropped all 16 of the bank officials it had listed as witnesses.',
            'In its December 14 formal offer, the defense submitted certifications from Philippine Savings Bank and BPI on her dollar accounts, says bank accounts attributed to her are false, and says she has waived bank secrecy on dollar accounts in her name.'],
      record: ['No bank official testified for the defense.',
               'In admitting the defense’s documents on December 15, the court said PSBank certifications without a bank-secrecy waiver count only for what their text says.'],
      src: [['GMA, Dec 15 (evidence admitted)', 'https://www.gmanetwork.com/news/topstories/nation/1012731/senate-impeachment-court-admits-all-defense-evidence-in-sara-duterte-trial/story/'],
            ['GMA, Dec 15 (prosecution’s comment)', 'https://www.gmanetwork.com/news/topstories/nation/1012676/prosecution-to-senator-judges-cross-check-sara-duterte-s-evidence-with-ours/story/'],
            ['Philstar, Nov 13', 'https://philstar.com/headlines/2026/11/13/2569871/sara-dutertes-defense-drops-all-16-bank-witnesses-trial'],
            ['GMA, Dec 14 (formal offer)', 'https://www.gmanetwork.com/news/topstories/nation/1012619/sara-duterte-submits-salns-bank-records-to-counter-impeachment-allegations/story/'],
            ['Daily Tribune, Dec 15 (formal offer)', 'https://tribune.net.ph/2026/12/14/sara-defense-disputes-amlc-forensic-findings']] },
    { q: 'Money from businessman Sammy Uy',
      pros: ['The prosecution asked her about money from Samuel “Sammy” Uy.'],
      def: ['Duterte testified she has known Uy since childhood but denied receiving any manager’s check or money from him.'],
      record: [],
      src: [['GMA, Dec 4', 'https://www.gmanetwork.com/news/topstories/nation/1011666/sara-duterte-denies-receiving-money-from-sammy-uy/story/']] },
  ],
  // Short version for the top of the screen; `details` below is the full day-by-day log.
  brief: [
    'On December 17 the Senate convicted Sara Duterte of the one remaining charge, unexplained wealth. 15 senator-judges voted guilty, 4 not guilty, 1 abstained; 14 were needed.',
    'She is removed as Vice President and barred from any government office, which ends her 2028 presidential run unless the judgment is overturned.',
    'Duterte said on December 18 that she accepted the verdict, but on December 25 that her side would “shift the battle within the courts,” and on December 29 that she is “still the Vice President” and would run for president “if the Lord permits” (Inquirer; GMA News). Sotto calls the conviction “final and unappealable”; an ally of Duterte has floated a quo warranto petition against him, which retired Justice Antonio Carpio says would be “dismissed outright” (Philstar, Dec 31). Motions asking the Supreme Court to require 16 votes remain pending; the Court said on December 23 it has issued no restraining or status quo ante order (PNA).',
    'On December 21 President Marcos nominated Sen. Vicente “Tito” Sotto III, one of the 15 who voted guilty, as Vice President. On December 23 the Senate adopted the confirming resolution “without objection” and the House approved it by voice vote, so no tallies were recorded (PNA, SunStar); opposition senators did not attend the Senate vote (Daily Tribune). Sotto took his oath before Senior Associate Justice Marvic Leonen at the Supreme Court on December 24 and will serve until June 30, 2028 (Philstar, Inquirer).',
  ],
  stageSrc: [['Philstar, Jan 1 (Duterte: politicians profited from destroying my name)', 'https://www.philstar.com/headlines/2027/01/01/2580285/politicians-divide-spoils-budget-sara'],
             ['GMA, Dec 31 (Duterte on 2027 budget)', 'https://www.gmanetwork.com/news/topstories/nation/1014216/sara-duterte-says-she-s-too-old-to-believe-in-new-year-s-resolutions/story/'],
             ['Inquirer, Dec 21 (grave-threats arraignment Jan 29)', 'https://newsinfo.inquirer.net/2361070/doj-sara-dutertes-arraignment-on-grave-threats-set-for-january'],
             ['Daily Tribune, Dec 29 (NBI to subpoena Tiquia again in January)', 'https://tribune.net.ph/2026/12/29/nbi-to-issue-another-subpoena-to-tiquia-in-january'],
             ['GMA, Dec 28 (NBI summons Tiquia again)', 'https://www.gmanetwork.com/news/topstories/nation/1013958/nbi-summons-malou-tiquia-again-to-explain-p3-billion-bribery-claims/story/'],
             ['Philstar, Dec 25 (NBI: claim may point to 2 senators)', 'https://www.philstar.com/metro/2026/12/25/2579036/nbi-tiquias-p3-billion-bribe-claim-points-2-senators'],
             ['Philstar, Dec 31 (Sotto: “final and unappealable”; Carpio on quo warranto)', 'https://www.philstar.com/headlines/2026/12/31/2580129/sotto-saras-ouster-final-unappealable'],
             ['Philstar, Dec 31 (reactions; Bondoc on quo warranto)', 'https://www.philstar.com/headlines/2026/12/31/2580131/sara-i-am-still-vp'],
             ['Inquirer, Dec 30 (Ridon, Adiong)', 'https://newsinfo.inquirer.net/2365490/sara-duterte-in-denial-stage-for-clinging-to-vp-post-ridon'],
             ['GMA, Dec 30 (Duterte: “still the Vice President”)', 'https://www.gmanetwork.com/news/topstories/nation/1014085/sara-duterte-says-she-is-still-vp-leaves-her-2028-presidential-run-to-god/story/'],
             ['GMA, Dec 29 (Go on reconciliation)', 'https://gmanetwork.com/news/topstories/nation/1014053/bong-go-time-to-reconcile-is-when-rodrigo-duterte-s-back-in-ph/story'],
             ['GMA, Dec 27 (Palace: cases will proceed)', 'https://www.gmanetwork.com/news/topstories/nation/1013834/palace-reconciliation-talks-won-t-affect-cases-vs-sara-duterte/story/'],
             ['Philstar, Dec 28 (Sotto: Duterte does not speak for whole opposition)', 'https://www.philstar.com/headlines/2026/12/28/2579471/sara-does-not-speak-entire-opposition-sotto'],
             ['DZRH, Dec 15 (Torreon: Duterte not in Padilla-Go motion)', 'https://www.dzrh.com.ph/post/torreon-clarifies-vp-sara-not-included-in-motion-for-reconsideration-before-sc'],
             ['GMA, Dec 26 (Ridon)', 'https://gmanetwork.com/news/topstories/nation/1013773/sara-duterte-grasping-at-straws-in-possible-challenge-to-impeachment-conviction-ridon/story'],
             ['Philstar, Dec 25 (Sotto on OVP)', 'https://philstar.com/headlines/2026/12/25/2579064/sotto-fix-problems-ovp-leave-dutertes-liabilities-other-agencies'],
             ['Inquirer, Dec 25 (Duterte on court challenge)', 'https://newsinfo.inquirer.net/2363368/sara-duterte-i-wouldnt-have-accepted-it-out-of-delicadeza'],
             ['Philstar, Dec 24 (Sotto takes oath)', 'https://www.philstar.com/headlines/2026/12/24/2578904/tito-sotto-takes-oath-new-vice-president'],
             ['Inquirer, Dec 24 (Sotto takes oath)', 'https://newsinfo.inquirer.net/2362791/tito-sotto-takes-oath-as-vp-on-christmas-eve'],
             ['PNA, Dec 23 (Congress confirms Sotto)', 'https://www.pna.gov.ph/article/senate-house-confirm-sotto-as-16th-philippine-vice-president'],
             ['PNA, Dec 23 (SC statement; oath)', 'https://www.pna.gov.ph/article/vp-sotto-to-take-his-oath-before-justice-leonen-dec-24-sc'],
             ['Philstar, Dec 23 (Congress confirms Sotto)', 'https://www.philstar.com/headlines/2026/12/23/2578705/congress-confirms-tito-sotto-philippines-16th-vice-president'],
             ['Manila Bulletin, Dec 23 (oath at 11 a.m.)', 'https://mb.com.ph/2026/12/23/senate-house-confirms-sotto-as-new-vice-president'],
             ['SunStar, Dec 23 (House viva voce vote)', 'https://www.sunstar.com.ph/manila/tito-sotto-is-philippines-16th-vice-president'],
             ['Daily Tribune, Dec 23 (opposition absent)', 'https://tribune.net.ph/2026/12/23/sotto-takes-vp-oath-on-christmas-eve'],
             ['Inquirer, Dec 23 (Sotto on legal standing)', 'https://newsinfo.inquirer.net/2362231/sotto-says-go-padilla-have-no-legal-standing-to-block-his-vp-nomination'],
             ['GMA, Dec 22 (Padilla and Go ask SC to stop confirmation)', 'https://www.gmanetwork.com/news/topstories/nation/1013451/robin-padilla-bong-go-ask-sc-to-stop-sotto-s-confirmation-as-vp/story/'],
             ['Inquirer, Dec 23 (20-member base; majority down to 13)', 'https://newsinfo.inquirer.net/2362042/senate-majority-down-to-thin-13-once-sotto-becomes-vp'],
             ['Daily Tribune, Dec 21 (minority to abstain)', 'https://tribune.net.ph/2026/12/21/senate-minority-to-abstain-from-sottos-vp-nomination'],
             ['GMA, Dec 21 (Sotto accepts)', 'https://www.gmanetwork.com/news/topstories/nation/1013293/tito-sotto-accepts-nomination-as-vice-president/story/'],
             ['Inquirer, Dec 21 (Sotto nominated)', 'https://newsinfo.inquirer.net/2360813/marcos-nominates-tito-sotto-as-next-vice-president'],
             ['Inquirer, Dec 21 (Senate eyes Dec 23 confirmation)', 'https://newsinfo.inquirer.net/2361022/senate-eyes-sottos-confirmation-as-vice-president-on-wednesday'],
             ['GMA, Dec 20 (Palace sources: VP pick to be announced Dec 21)', 'https://www.gmanetwork.com/news/topstories/nation/1013219/marcos-to-announce-new-vice-president-on-dec-21/story/'],
             ['Daily Tribune, Dec 19 (SC motion pending)', 'https://tribune.net.ph/2026/12/19/sc-welcomes-reasonable-criticism-amid-backlash-over-duterte-rulings'],
             ['The Freeman, Dec 19 (Duterte accepts verdict)', 'https://www.philstar.com/the-freeman/cebu-business/2026/12/19/2577870/sara-accepts-guilty-verdict'],
             ['AFP via The Daily Star, Dec 19 (Duterte in Davao)', 'https://www.thedailystar.net/news/world/news/deposed-philippine-vp-says-she-accepts-senate-verdict-4364396'],
             ['Philstar, Dec 19 (Palace: no VP shortlist yet)', 'https://www.philstar.com/headlines/2026/12/19/2577806/palace-no-vp-shortlist-yet'],
             ['Philstar, Dec 18 (possible VP nominees)', 'https://www.philstar.com/headlines/2026/12/18/2577585/who-will-replace-sara-marcos-names-vp-in-coming-days'],
             ['GMA, Dec 18 (law professor: ruling cannot be reversed)', 'https://www.gmanetwork.com/news/topstories/nation/1013061/up-law-prof-sara-duterte-s-conviction-cannot-be-overturned/story/'],
             ['Daily Tribune, Dec 18 (lawyers doubt Supreme Court reversal)', 'https://tribune.net.ph/2026/12/18/lawyers-doubt-sc-will-reverse-saras-conviction-after-threshold-ruling-junked'],
             ['GMA, Dec 17 (verdict; Marcos to name new VP)', 'https://www.gmanetwork.com/news/topstories/nation/1013007/marcos-bares-quality-he-s-looking-for-in-next-vp-after-sara-duterte-convicted/story/'],
             ['Manila Bulletin, Dec 17 (votes by name; judgment)', 'https://mb.com.ph/2026/12/17/guilty-sara-dutertes-political-future-collapses-in-historic-senate-impeachment-court-verdict'],
             ['Philstar, Dec 17 (verdict)', 'https://www.philstar.com/headlines/2026/12/17/2577479/sara-duterte-convicted-barred-office-historic-impeachment-vote'],
             ['Manila Bulletin, Dec 17 (defense reaction)', 'https://mb.com.ph/2026/12/17/dutertes-defense-team-we-were-just-as-surprised-as-you'],
             ['Inquirer, Dec 17 (defense: next steps not yet discussed)', 'https://newsinfo.inquirer.net/2359557/vp-sara-dutertes-team-says-it-still-needs-to-discuss-next-move'],
             ['ABC News, Dec 17 (verdict; reactions)', 'https://www.abc.net.au/news/2026-12-17/philippines-vice-president-sara-duterte-impeachment-vote/107509604'],
             ['GMA, Dec 17 (live updates: threshold, first votes)', 'https://www.gmanetwork.com/news/topstories/nation/1012898/live-updates-sara-duterte-impeachment-trial-the-verdict-dec-17-2026/story/'],
             ['GMA, Dec 17 (the verdict: preview)', 'https://www.gmanetwork.com/news/topstories/nation/1012834/sara-duterte-impeachment-trial-the-verdict/story/'],
             ['Inquirer, Dec 17 (vote on the final question; procedure)', 'https://newsinfo.inquirer.net/2358923/impeach-court-votes-on-final-question-today'],
             ['Philstar, Dec 17 (threshold; separate vote on disqualification)', 'https://www.philstar.com/headlines/2026/12/17/2577350/permanent-dq-automatic-conviction-senators-decide'],
             ['Philstar, Dec 17 (prosecution’s closing)', 'https://www.philstar.com/headlines/2026/12/17/2577355/prosecution-look-evidence-not-ampaw'],
             ['GMA, Dec 16 (case submitted for a vote)', 'https://www.gmanetwork.com/news/topstories/nation/1012858/sara-duterte-s-impeachment-case-now-submitted-for-voting-escudero/story/'],
             ['GMA, Dec 16 (defense’s closing)', 'https://www.gmanetwork.com/news/topstories/nation/1012841/lead-defense-counsel-sison-says-prosecution-failed-to-prove-case-vs-sara-duterte/story/'],
             ['Daily Tribune, Dec 16 (defense’s closing)', 'https://tribune.net.ph/2026/12/16/sara-defense-prosecution-failed-to-prove-alleged-unexplained-wealth'],
             ['Philstar, Dec 16 (recap of both closings)', 'https://www.philstar.com/headlines/2026/12/16/2577260/sara-duterte-trial-recap-dec-16-ampaw-and-absurdities-drive-final-arguments'],
             ['Philstar, Dec 16 (prosecution’s closing: figures)', 'https://www.philstar.com/headlines/2026/12/16/2577248/prosecutions-closing-luistro-cites-defenses-10-ampaws-saras-saln-discrepancies'],
             ['Philstar, Dec 16 (police, NBI on Legarda and dela Rosa)', 'https://www.philstar.com/headlines/2026/12/16/2577237/police-nbi-vow-arrest-legarda-dela-rosa-if-they-appear-impeach-vote'],
             ['GMA, Dec 16 (Day 50: what to expect)', 'https://gmanetwork.com/news/topstories/nation/1012770/sara-duterte-impeachment-trial-day-50-what-to-expect/story'],
             ['GMA, Dec 15 (court admits all defense evidence)', 'https://www.gmanetwork.com/news/topstories/nation/1012731/senate-impeachment-court-admits-all-defense-evidence-in-sara-duterte-trial/story/'],
             ['Inquirer, Dec 15 (court admits all defense evidence)', 'https://newsinfo.inquirer.net/2358247/impeachment-court-admits-all-evidence-offered-by-vp-duterte-camp'],
             ['GMA, Dec 15 (prosecution’s comment on the evidence)', 'https://www.gmanetwork.com/news/topstories/nation/1012676/prosecution-to-senator-judges-cross-check-sara-duterte-s-evidence-with-ours/story/'],
             ['Inquirer, Dec 15 (prosecution’s comment)', 'https://newsinfo.inquirer.net/2357854/prosecution-says-dutertes-evidence-admission-does-not-validate-claims'],
             ['Philstar, Dec 15 (motion for reconsideration)', 'https://www.philstar.com/headlines/2026/12/15/2577009/sara-duterte-2-senators-ask-supreme-court-restore-16-vote-impeachment-threshold'],
             ['Philstar, Dec 16 (motion; NBI and Tiquia)', 'https://www.philstar.com/headlines/2026/12/16/2577161/vp-allies-ask-sc-reconsider-impeach-vote-ruling'],
             ['Inquirer, Dec 15 (motion; Carpio)', 'https://newsinfo.inquirer.net/2357939/vp-sara-asks-sc-to-reverse-conviction-threshold-ruling-days-before-judgment-day'],
             ['Manila Bulletin, Dec 15 (motion; Court on break)', 'https://mb.com.ph/2026/12/15/vp-sara-2-senators-ask-sc-to-reconsider-ruling-on-impeachment-conviction-threshold'],
             ['Philstar, Dec 15 (what to watch; 14 or 15 votes)', 'https://www.philstar.com/headlines/2026/12/15/2576970/sara-dutertes-impeachment-trial-heads-toward-verdict-heres-what-watch'],
             ['Philstar, Dec 16 (NBI on dela Rosa; Legarda)', 'https://www.philstar.com/headlines/2026/12/16/2577199/nbi-arrest-bato-if-he-appears-trial'],
             ['DZRH, Dec 15 (Legarda)', 'https://www.dzrh.com.ph/post/legarda-no-senator-should-be-punished-for-their-vote-ahead-of-vp-duterte-impeachment-verdict'],
             ['Inquirer, Dec 14 (Estrada barred from voting)', 'https://newsinfo.inquirer.net/2357372/estradas-suspension-bars-him-from-voting-in-impeachment-gatchalian'],
             ['Inquirer, Dec 15 (Ligutan on absent senators)', 'https://newsinfo.inquirer.net/2358101/ligutan-on-absent-senators-voting-its-a-question-of-fairness'],
             ['Philstar, Dec 15 (PNP full alert)', 'https://www.philstar.com/headlines/2026/12/15/2577010/pnp-places-entire-country-under-full-alert-ahead-sara-duterte-impeachment-verdict'],
             ['Inquirer, Dec 14 (Tiquia answers court)', 'https://newsinfo.inquirer.net/2357482/malou-tiquia-responds-to-senate-impeachment-court-show-cause-order'],
             ['DZRH, Dec 15 (Tiquia)', 'https://www.dzrh.com.ph/post/tiquia-refutes-claims-she-filed-verified-answer-to-senate-impeachment-courts-show-cause-order-via-messenger'],
             ['Inquirer, Dec 15 (NBI subpoena)', 'https://newsinfo.inquirer.net/2357938/nbi-subpoenas-malou-tiquia-over-p3b-bribery-claim-vs-senator-judges'],
             ['GMA, Dec 14 (formal offer filed; court awaits prosecution comment)', 'https://www.gmanetwork.com/news/topstories/nation/1012619/sara-duterte-submits-salns-bank-records-to-counter-impeachment-allegations/story/'],
             ['Inquirer, Dec 14 (formal offer; closing-argument format)', 'https://newsinfo.inquirer.net/2357510/duterte-camp-files-formal-offer-of-evidence-before-deadline-ends'],
             ['Daily Tribune, Dec 15 (defense disputes AMLC, forensic findings)', 'https://tribune.net.ph/2026/12/14/sara-defense-disputes-amlc-forensic-findings'],
             ['Manila Bulletin, Dec 14 (formal offer filed)', 'https://mb.com.ph/2026/12/14/vp-duterte-defense-submits-formal-offer-of-evidence-to-impeachment-court'],
             ['Philstar, Dec 14 (Escudero on separate disqualification vote)', 'https://www.philstar.com/headlines/2026/12/14/2576791/senate-court-may-vote-separately-saras-perpetual-disqualification-says-chiz'],
             ['Daily Tribune, Dec 14 (Escudero: Bato may vote if he takes oath)', 'https://tribune.net.ph/2026/12/13/chiz-says-bato-may-yet-vote'],
             ['Manila Bulletin, Dec 13 (court awaits report on who can vote)', 'https://mb.com.ph/2026/12/13/escudero-senate-court-waiting-for-report-on-who-can-vote-on-vp-saras-impeachment'],
             ['Inquirer, Dec 13 (vote-day procedure)', 'https://newsinfo.inquirer.net/2356710/judgment-day-vp-dutertes-fate-may-be-known-by-thursday-night'],
             ['GMA, Dec 12 (Ridon: prosecution leaves fate to senator-judges)', 'https://www.gmanetwork.com/news/topstories/nation/1012413/prosecution-leaves-sara-duterte-s-fate-to-senator-judges-as-verdict-nears/story/'],
             ['Philstar, Dec 12 (Lacson; Tiquia show-cause order)', 'https://www.philstar.com/headlines/2026/12/12/2576389/lacson-seeks-probe-analysts-p3-b-bribery-claim-sara-duterte-impeachment'],
             ['GMA, Dec 11 (defense finalizing formal offer)', 'https://www.gmanetwork.com/news/topstories/nation/1012369/sara-duterte-defense-team-finalizing-formal-offer-of-evidence/story/'],
             ['Daily Tribune, Dec 11 (SC decision released, 9–5)', 'https://tribune.net.ph/2026/12/11/sc-upholds-senate-authority-to-determine-votes-needed-to-convict-sara'],
             ['GMA, Dec 11 (five dissenting justices)', 'https://www.gmanetwork.com/news/topstories/nation/1012374/5-sc-justices-object-to-threshold-ruling-not-a-political-question/story/'],
             ['GMA, Dec 11 (Escudero on SC ruling)', 'https://www.gmanetwork.com/news/topstories/nation/1012370/escudero-respects-sc-decision-maintains-16-votes-needed-to-convict-sara-duterte/story/'],
             ['Philstar, Dec 11 (prosecutors on SC ruling)', 'https://www.philstar.com/headlines/2026/12/11/2576102/sc-ruling-vp-trial-paves-way-december-17-verdict'],
             ['GMA, Dec 10 (Dec 17 vote moved to 1 p.m.)', 'https://www.gmanetwork.com/news/topstories/nation/1012221/senate-adjusts-schedule-for-dec-17-voting-on-sara-duterte-impeachment/story/'],
             ['Inquirer, Dec 11 (what to expect)', 'https://newsinfo.inquirer.net/2355883/1-week-to-sara-dutertes-judgment-day-what-to-expect'],
             ['Philstar, Dec 9 (Supreme Court ruling)', 'https://www.philstar.com/headlines/2026/12/09/2575711/sc-rejects-sara-dutertes-petition-questioning-impeachment-vote-threshold'],
             ['GMA, Dec 9 (reactions)', 'https://gmanetwork.com/news/topstories/nation/1012165/sara-duterte-camp-to-explore-legal-options-on-sc-s-conviction-vote-ruling/story'],
             ['Daily Tribune, Dec 9 (Supreme Court ruling)', 'https://tribune.net.ph/2026/12/09/sc-junks-sara-petition-vs-14-vote-threshold'],
             ['Philstar, Dec 9 (OSG comment)', 'https://www.philstar.com/headlines/2026/12/09/2575656/impeach-court-asks-sc-junk-vp-petition-votes'],
             ['Philstar, Dec 8 (OSG comment)', 'https://www.philstar.com/headlines/2026/12/08/2575461/senate-impeachment-court-asks-sc-junk-sara-dutertes-16-vote-petition'],
             ['Daily Tribune, Dec 8 (OSG comment)', 'https://tribune.net.ph/2026/12/08/osg-asks-sc-to-dismiss-saras-challenge-to-14-vote-conviction-threshold'],
             ['Daily Tribune, Dec 7 (defense expects acquittal)', 'https://tribune.net.ph/2026/12/07/saras-team-sees-acquittal'],
             ['Inquirer, Dec 5 (Luistro seeks 16 votes)', 'https://newsinfo.inquirer.net/2352649/luistro-seeks-16-conviction-votes-amid-dutertes-pending-petition'],
             ['GMA, Dec 6 (Gatchalian defers to SC)', 'https://www.gmanetwork.com/news/topstories/nation/1011812/sherwin-gatchalian-defers-to-sc-on-impeachment-voting-threshold/story/'],
             ['Daily Tribune, Dec 6 (Chua on disqualification)', 'https://tribune.net.ph/2026/12/06/chua-perpetual-disqualification-vs-vp-sara-part-of-prosecutions-prayer'],
             ['Philstar, Dec 6 (prosecution on testimony; Dec 15 ruling on evidence)', 'https://www.philstar.com/headlines/2026/12/06/2574948/sara-strengthened-impeach-case-prosecutors-claim'],
             ['PNA, Dec 4 (defense rests; Dec 17 vote)', 'https://www.pna.gov.ph/article/senate-court-sets-tentative-dec-17-vote-on-vp-sara-impeachment'],
             ['GMA, Dec 4 (verdict eyed Dec 17)', 'https://www.gmanetwork.com/news/topstories/nation/1011719/impeachment-court-eyes-verdict-in-sara-duterte-trial-on-dec-17/story/'],
             ['GMA, Dec 4 (why she testified)', 'https://www.gmanetwork.com/news/topstories/nation/1011657/sara-duterte-on-why-she-testified-in-trial-there-are-questions-only-i-can-answer/story/'],
             ['GMA, Dec 4 (Sammy Uy)', 'https://www.gmanetwork.com/news/topstories/nation/1011666/sara-duterte-denies-receiving-money-from-sammy-uy/story/'],
             ['Philstar, Dec 4 (testimony)', 'https://www.philstar.com/headlines/2026/12/04/2574399/vp-sara-duterte-testifies-own-impeachment-trial'],
             ['GMA, Dec 4 (Day 49 preview)', 'https://www.gmanetwork.com/news/topstories/nation/1011615/sara-duterte-impeachment-trial-day-49-what-to-expect/story/'],
             ['GMA, Dec 3 (Day 48 live updates)', 'https://www.gmanetwork.com/news/topstories/nation/1011510/live-updates-sara-duterte-impeachment-trial-dec-3-2026/story/'],
             ['Philstar, Dec 4 (SC orders comment)', 'https://www.philstar.com/headlines/2026/12/04/2574474/sc-orders-senate-answer-vps-impeach-vote-petition'],
             ['The Filipino Times, Dec 3 (SC orders comment)', 'https://filipinotimes.net/latest-news/2026/12/03/sc-orders-senate-house-to-answer-sara-duterte-plea-on-impeachment-vote-threshold/'],
             ['GMA, Dec 2 (Day 47)', 'https://www.gmanetwork.com/news/topstories/nation/1011495/sara-duterte-impeachment-trial-day-47-cale88-s-financial-controversies-highlighted/story/'],
             ['Philstar, Dec 3 (Lebosada testimony)', 'https://www.philstar.com/headlines/2026/12/03/2574274/senators-frustrated-over-flipflopping-vp-defense-witness'],
             ['GMA, Dec 3 (Day 48 preview)', 'https://www.gmanetwork.com/news/topstories/nation/1011504/sara-duterte-impeachment-trial-day-48-what-to-expect/story/'],
             ['Philstar, Dec 2 (Duterte SC petition)', 'https://www.philstar.com/headlines/2026/12/02/2574174/sara-duterte-pushes-restore-16-vote-threshold-impeachment-conviction'],
             ['Daily Tribune, Dec 2 (Panelo on SC petition)', 'https://tribune.net.ph/2026/12/02/sara-asks-sc-to-void-senate-ruling-in-impeach-vote-threshold-spox'],
             ['SunStar, Dec 2 (SC petition)', 'https://www.sunstar.com.ph/manila/sara-duterte-challenges-impeachment-court-ruling-on-voting-threshold'],
             ['GMA, Dec 1 (Day 46)', 'https://www.gmanetwork.com/news/topstories/nation/1011372/sara-duterte-impeachment-trial-day-46-cale88-s-exports-to-china-confirmed/story/'],
             ['Philstar, Dec 1 (Poa; Uvero testimony)', 'https://www.philstar.com/headlines/2026/12/01/2573942/why-sara-duterte-taking-stand-now-defense-says-time-right'],
             ['GMA, Dec 2 (Day 47 preview)', 'https://www.gmanetwork.com/news/topstories/nation/1011386/live-updates-sara-duterte-impeachment-trial-december-2-2026/story/'],
             ['Daily Tribune, Nov 30 (scope of Duterte testimony)', 'https://tribune.net.ph/2026/11/30/prosecution-bares-possibility-vp-sara-testifies-on-all-articles-of-impeachment'],
             ['GMA, Nov 30 (Duterte to testify Dec 4)', 'https://www.gmanetwork.com/news/topstories/nation/1011149/senate-impeachment-court-receives-manifestation-for-sara-duterte-to-testify-on-friday-december-4-2026/story/'],
             ['Daily Tribune, Nov 29 (defense manifestation)', 'https://tribune.net.ph/2026/11/29/sara-duterte-to-testify-in-impeachment-trial-on-4-december'],
             ['Philstar, Nov 30 (Poa statement)', 'https://www.philstar.com/headlines/2026/11/30/2573637/sara-testify-impeachment-trial-december-4'],
             ['Philstar, Nov 29 (prosecution on possible Duterte testimony)', 'https://www.philstar.com/headlines/2026/11/29/2573430/prosecutors-preparing-vp-showdown'],
             ['Philstar, Nov 28 (subpoenas served)', 'https://www.philstar.com/headlines/2026/11/28/2573119/impeachment-court-summons-boc-official-carpio-business-partner'],
             ['GMA, Nov 27 (Duterte press conference)', 'https://www.gmanetwork.com/news/topstories/nation/1010961/sara-duterte-says-resignation-out-of-the-question-amid-impeachment-trial/story/'],
             ['Philstar, Nov 27 (Duterte on verdict)', 'https://www.philstar.com/headlines/2026/11/27/2573060/vp-sara-duterte-we-will-accept-whatever-impeachment-verdict'],
             ['GMA, Nov 26 (Luistro on December 1 witnesses)', 'https://www.gmanetwork.com/news/topstories/nation/1010899/sara-duterte-can-best-answer-allegations-says-house-prosecutor/story/'],
             ['Daily Tribune, Nov 26 (OVP budget)', 'https://tribune.net.ph/2026/11/26/sara-faces-senators-to-defend-budget-still-mum-on-impeachment-apperance'],
             ['GMA, Nov 25 (Escudero on SALN vs bank figures)', 'https://www.gmanetwork.com/news/topstories/nation/1010773/house-leaders-vp-sara-s-survey-scores-not-a-pass-for-unexplained-wealth/story/'],
             ['Manila Times, Nov 26 (House leaders urge Duterte to testify)', 'https://www.manilatimes.net/2026/11/26/news/national/lawmakers-urge-duterte-to-testify/2477775'],
             ['Daily Tribune, Nov 24 (Panelo reply)', 'https://tribune.net.ph/2026/11/24/panelo-invokes-free-speech-in-reply-to-senate-show-cause-order'],
             ['Manila Times, Nov 25 (verdict timing)', 'https://www.manilatimes.net/2026/11/25/news/impeachment-verdict-expected-next-month/2477352'],
             ['DZRH, Nov 24 (Panelo on schedule)', 'https://www.dzrh.com.ph/post/vp-sara-impeachment-trial-may-wrap-up-in-december-panelo'],
             ['Daily Tribune, Nov 24 (PNP security)', 'https://tribune.net.ph/2026/11/24/pnp-steps-up-security-preparations-ahead-duterte-impeachment-verdict'],
             ['Philstar, Nov 24 (prosecution on defense witnesses)', 'https://www.philstar.com/headlines/2026/11/24/2572223/vp-defense-struggling-find-credible-witnesses-prosecution'],
             ['Philstar, Nov 23 (PNP on alert)', 'https://www.philstar.com/headlines/2026/11/23/2572081/pnp-alert-ahead-vp-sara-impeachment-verdict-says-dilg-chief'],
             ['Daily Tribune, Nov 22 (Chua)', 'https://tribune.net.ph/2026/11/22/chua-maintains-prosecutors-ready-to-cross-examine-vp-sara-mans-carpio'],
             ['Manila Times, Nov 22 (Adiong on Cale88)', 'https://www.manilatimes.net/2026/11/22/news/cale88-opens-up-vp-to-tax-fraud-charges/2475549'],
             ['GMA, Nov 22 (Panelo deadline)', 'https://www.gmanetwork.com/news/topstories/nation/1010404/sara-duterte-spox-given-until-nov-23-to-respond-to-senate-show-cause-order/story/'],
             ['Philstar, Nov 22 (calendar)', 'https://www.philstar.com/headlines/2026/11/22/2571800/senate-impeach-court-set-take-short-break'],
             ['GMA, Nov 20 (Day 45 testimony)', 'https://www.gmanetwork.com/news/topstories/nation/1010253/sara-duterte-impeachment-trial-day-45-cale88-seen-as-small-time-despite-millions-in-money-flows/story/'],
             ['GMA, Nov 20 (schedule)', 'https://www.gmanetwork.com/news/topstories/nation/1010235/sara-duterte-trial-dates-on-nov-26-and-27-reset-over-defense-witnesses-unavailability/story/'],
             ['Manila Times, Nov 19 (Day 44)', 'https://www.manilatimes.net/2026/11/19/news/defense-witness-who-never-read-report-on-dutertes-wealth-grilled-in-impeachment-trial/2473817'],
             ['GMA, Nov 20 (Day 45 witnesses)', 'https://www.gmanetwork.com/news/topstories/nation/1010159/live-updates-sara-duterte-impeachment-trial-november-20-2026/story/'],
             ['GMA, Nov 19 (Day 44 witnesses)', 'https://www.gmanetwork.com/news/topstories/nation/1009985/sara-duterte-impeachment-trial-day-44-what-to-expect/story/'],
             ['Manila Times, Nov 18 (Ridon)', 'https://www.manilatimes.net/2026/11/18/news/verdict-in-vps-impeachment-trial-expected-next-month/2472304'],
             ['Philstar, Nov 18 (Chua)', 'https://www.philstar.com/headlines/2026/11/18/2570995/sara-duterte-impeachment-trial-should-be-more-halfway-done-says-prosecution'],
             ['Philstar (Filipino), Nov 17 (no Duterte or Carpio testimony)', 'https://www.philstar.com/pilipino-star-ngayon/bansa/2026/11/17/2570603/vp-sara-mans-carpio-hindi-haharap-ng-depensa'],
             ['Bombo Radyo Cauayan, Nov 17', 'https://cauayan.bomboradyo.com/vp-sara-duterte-at-mister-nitong-si-mans-carpio-hindi-kabilang-sa-mga-testigong-ihaharap-ng-depensa-sa-impeachment-trial/'],
             ['Daily Tribune, Nov 16 (four witnesses)', 'https://tribune.net.ph/2026/11/16/sara-defense-taps-4-witnesses'],
             ['GMA, Nov 15 (subpoenas)', 'https://www.gmanetwork.com/news/topstories/nation/1009602/defense-team-seeks-subpoenas-for-4-witnesses-in-vp-sara-trial-prosecution-says/story/'],
             ['Philstar, Nov 16 (witness ties)', 'https://www.philstar.com/headlines/2026/11/16/2570384/defense-witnesses-ties-dutertes-questioned'],
             ['GMA, Nov 14 (prosecution)', 'https://www.gmanetwork.com/news/topstories/nation/1009474/prosecution-sees-no-need-for-more-evidence-in-sara-duterte-impeachment-trial/story/'],
             ['GMA, Nov 13 (what’s next)', 'https://www.gmanetwork.com/news/topstories/nation/1009433/sara-duterte-defense-seen-to-end-presentation-within-november-what-next/story/'],
             ['Daily Tribune, Nov 14', 'https://tribune.net.ph/2026/11/14/prosecution-sees-no-need-for-additional-witnesses-in-sara-duterte-impeachment-trial'],
             ['Daily Tribune, Nov 13 (decision timeline)', 'https://tribune.net.ph/2026/11/13/saras-impeachment-fate-to-be-decided-20-25-days-after-defense-rests'],
             ['Philstar, Nov 13 (bank witnesses)', 'https://philstar.com/headlines/2026/11/13/2569871/sara-dutertes-defense-drops-all-16-bank-witnesses-trial'],
             ['Journal News, Nov 12', 'https://journalnews.com.ph/vp-sara-trial-resumes-nov-19-defense-to-present-8-to-10-more-witnesses-sison-says/'],
             ['Philstar (Filipino), Nov 13', 'https://www.philstar.com/pilipino-star-ngayon/bansa/2026/11/13/2569784/impeachment-itutuloy-tapos-ng-asean'],
             ['DZRH, Nov 12', 'https://www.dzrh.com.ph/post/day-43-of-vp-sara-duterte-impeachment-trial-or-november-12-2026'],
             ['Reuters via BusinessDay, Nov 9', 'https://www.businessday.co.za/world/2026-11-09-explainer-where-does-philippine-vp-sara-dutertes-impeachment-trial-stand/'],
             ['GMA, Nov 11', 'https://gmanetwork.com/news/topstories/nation/1009172/vp-sara-impeachment-trial-future-defense-witnesses-could-fill-in-gaps-says-poa/story'],
             ['DZRH schedule', 'https://www.dzrh.com.ph/post/court-sets-november-schedule-for-vp-sara-duterte-impeachment-trial'],
             ['Daily Tribune, SC petition', 'https://tribune.net.ph/amp/story/2026/11/04/osg-urges-sc-to-junk-petition-vs-sara-impeachment-voting-threshold']],
  seats: {
    total: 24, eligible: 20, needed: 14,
    note: 'On September 23 the court voted 13–1 to count two-thirds of the senators able to take part, not of all 24. On December 17 Escudero confirmed 20 were able to vote, so 14 votes convicted. Four did not take part: Jinggoy Estrada and Rodante Marcoleta (detained in separate plunder cases), Bato dela Rosa (in hiding amid an ICC arrest order) and Loren Legarda (facing an arrest warrant in a separate case). The final vote was 15 guilty, 4 not guilty, 1 abstention. Under the old count of all 24 senators, 16 would have been needed. The Supreme Court upheld the 14-vote rule on December 9; a motion to reconsider, filed December 14, was still pending.',
    src: [['GMA, Dec 17 (verdict; 20 senators able to take part)', 'https://www.gmanetwork.com/news/topstories/nation/1013007/marcos-bares-quality-he-s-looking-for-in-next-vp-after-sara-duterte-convicted/story/'],
          ['ABC News, Dec 17', 'https://www.abc.net.au/news/2026-12-17/philippines-vice-president-sara-duterte-impeachment-vote/107509604'],
          ['Philstar, Dec 16 (Legarda, dela Rosa)', 'https://www.philstar.com/headlines/2026/12/16/2577237/police-nbi-vow-arrest-legarda-dela-rosa-if-they-appear-impeach-vote'],
          ['Daily Tribune, Sep 23', 'https://tribune.net.ph/2026/09/23/when-16-is-not-16-senate-rewrites-impeach-math-2'],
          ['Asia News Network', 'https://asianews.network/2-3-rule-revisited-fewer-votes-needed-to-convict-philippine-vp-sara-duterte/'],
          ['Daily Tribune, Nov 5', 'https://tribune.net.ph/2026/11/05/luistro-warns-impeachment-chaos-looms-sans-sc-ruling'],
          ['Philstar, Dec 9', 'https://www.philstar.com/headlines/2026/12/09/2575711/sc-rejects-sara-dutertes-petition-questioning-impeachment-vote-threshold'],
          ['Philstar, Dec 15 (14 or 15 votes)', 'https://www.philstar.com/headlines/2026/12/15/2576970/sara-dutertes-impeachment-trial-heads-toward-verdict-heres-what-watch'],
          ['Philstar, Dec 15 (motion)', 'https://www.philstar.com/headlines/2026/12/15/2577009/sara-duterte-2-senators-ask-supreme-court-restore-16-vote-impeachment-threshold']],
  },
  outcomes: [
    'Convicted on December 17, 15–4 with one abstention. The judgment removes her as Vice President and disqualifies her from any government office, so she cannot run for president in 2028. A conviction is not a criminal finding; she still faces separate cases, including grave threats (Philstar, ABC News).',
    'Next: on December 23 Congress confirmed Sen. Vicente “Tito” Sotto III, President Marcos’ nominee, as Vice President; he took his oath on December 24 and will serve until June 30, 2028. With his Senate seat vacated, Comelec chairman George Garcia has said 13 senators would be elected in May 2028, the 13th serving only until 2031 (Philstar). Her defense says its only legal option is the Supreme Court, challenging the vote threshold; on December 23 the Court said that motion is still pending, that it has issued no restraining order, and that no special session has been called (PNA). On December 18 Duterte said she accepts the verdict but did not rule out legal action.',
  ],
  outcomesSrc: [['Philstar, Dec 24 (Sotto takes oath)', 'https://www.philstar.com/headlines/2026/12/24/2578904/tito-sotto-takes-oath-new-vice-president'],
                ['PNA, Dec 23 (Congress confirms Sotto)', 'https://www.pna.gov.ph/article/senate-house-confirm-sotto-as-16th-philippine-vice-president'],
                ['PNA, Dec 23 (SC statement; oath)', 'https://www.pna.gov.ph/article/vp-sotto-to-take-his-oath-before-justice-leonen-dec-24-sc'],
                ['Inquirer, Dec 21 (Sotto nominated)', 'https://newsinfo.inquirer.net/2360813/marcos-nominates-tito-sotto-as-next-vice-president'],
                ['Inquirer, Dec 21 (Senate eyes Dec 23 confirmation)', 'https://newsinfo.inquirer.net/2361022/senate-eyes-sottos-confirmation-as-vice-president-on-wednesday'],
                ['Philstar, Dec 21 (Sotto; Comelec on Senate seat)', 'https://www.philstar.com/headlines/2026/12/21/2578254/tito-sotto-named-vice-president'],
                ['Daily Tribune, Dec 19 (SC motion pending)', 'https://tribune.net.ph/2026/12/19/sc-welcomes-reasonable-criticism-amid-backlash-over-duterte-rulings'],
                ['The Freeman, Dec 19 (Duterte accepts verdict)', 'https://www.philstar.com/the-freeman/cebu-business/2026/12/19/2577870/sara-accepts-guilty-verdict'],
                ['Philstar, Dec 19 (Palace: no VP shortlist yet)', 'https://www.philstar.com/headlines/2026/12/19/2577806/palace-no-vp-shortlist-yet'],
                ['GMA, Dec 17 (verdict; Marcos)', 'https://www.gmanetwork.com/news/topstories/nation/1013007/marcos-bares-quality-he-s-looking-for-in-next-vp-after-sara-duterte-convicted/story/'],
                ['Philstar, Dec 17 (verdict; succession)', 'https://www.philstar.com/headlines/2026/12/17/2577479/sara-duterte-convicted-barred-office-historic-impeachment-vote'],
                ['Manila Bulletin, Dec 17 (defense)', 'https://mb.com.ph/2026/12/17/dutertes-defense-team-we-were-just-as-surprised-as-you'],
                ['Reuters via BusinessDay', 'https://www.businessday.co.za/world/2026-11-09-explainer-where-does-philippine-vp-sara-dutertes-impeachment-trial-stand/'],
                ['Daily Tribune, Oct 16', 'https://tribune.net.ph/2026/10/16/sara-barred-from-2028-race-if-convicted-prosecutor-insists'],
                ['Philstar, Dec 14', 'https://www.philstar.com/headlines/2026/12/14/2576791/senate-court-may-vote-separately-saras-perpetual-disqualification-says-chiz']],
  opinion: [
    { pollster: 'Momentum Research', start: '2026-12-10', end: '2026-12-13', n: 1524, moe: 2.5,
      q: 'Which verdict would you accept? (paraphrased; exact wording not published)', convict: 24.6, acquit: 29.3, convictLbl: 'Only a conviction', acquitLbl: 'Only an acquittal',
      note: 'This asks which verdict people would accept, not which they want. Either verdict 33.8, unsure 10.7, declined 1.5. Fieldwork ended four days before the vote. The 834 who would accept only one outcome were asked what they would do if the ruling went against them (margin ±3.4): respect the decision 64.3%, post on social media 10%, join a protest outside the Senate 8.7%, file or sign a Supreme Court petition 7.4%, undecided 9.6%; respect was lowest in Mindanao (56%) and among Duterte supporters (59%). Same survey, rating Duterte’s December 4 explanations as unacceptable vs acceptable: amended SALN 53–32, money in relatives’ accounts 53–36, properties declared as purchases but described as gifts 51–38, GenCorp not a conflict of interest 46–42 (within the margin of error). 53.3% said senator-judges who are detained, evading arrest or on medical leave should not be allowed to vote (multiple answers allowed). Face-to-face interviews; described as non-commissioned. Released December 15–18; added December 19.',
      src: [['Daily Guardian, Dec 18 (verdict acceptance)', 'https://www.dailyguardian.com.ph/blog/sara-duterte-convicted-most-filipinos-said-they-would-respect-verdict'],
            ['Daily Guardian, Dec 17 (verdict acceptance)', 'https://www.dailyguardian.com.ph/blog/most-filipinos-would-respect-sara-duterte-verdict-survey-finds'],
            ['Interaksyon, Dec 16 (explanations)', 'https://interaksyon.philstar.com/politics-issues/2026/12/16/323580/survey-53-of-filipinos-reject-sara-dutertes-explanations-on-wealth-bank-accounts/'],
            ['Philstar, Dec 15 (explanations)', 'https://www.philstar.com/headlines/2026/12/15/2577038/filipinos-find-sara-dutertes-saln-family-money-claims-most-unacceptable-survey'],
            ['Daily Guardian, Dec 17 (absent senators)', 'https://www.dailyguardian.com.ph/blog/53-oppose-absent-senators-voting-in-sara-duterte-impeachment-trial']] },
    { pollster: 'Pulso Intelligence Labs', start: '2026-12-12', end: '2026-12-15', n: 2191, moe: 2.5,
      q: 'Will senators decide mainly on political alliances and other considerations, or on the evidence? (paraphrased; exact wording not published)', convict: 56, acquit: 34, convictLbl: 'Alliances, other', acquitLbl: 'Evidence',
      note: 'This asks what people expect, not which verdict they want. Not sure 10. Asked of 2,084 who had heard of the trial. The Daily Guardian computed from Pulso’s figures that 41.2% of them expect an acquittal, 26.9% a conviction and 31.9% are not sure. Online panel drawn from a mobile app, not a random sample, so the stated margin of error should be read with caution. Pulso, the research arm of the law firm Geronimo Law, says it funded the survey itself. Only one source opened.',
      src: [['Daily Guardian, Dec 17', 'https://www.dailyguardian.com.ph/blog/56-expect-alliances-not-evidence-to-decide-sara-duterte-verdict']] },
    { pollster: 'RPMD Foundation', start: '2026-12-05', end: '2026-12-10', n: 10000, moe: 1,
      q: 'Convict or acquit, given the evidence and arguments in the trial? (paraphrased; exact wording not published)', convict: 65.8, acquit: 24.5,
      note: 'Undecided 9.7. Same survey: 70.3% will respect the verdict either way, 20.5% will not, 9.2% undecided. Conviction is far higher here than in other surveys from about the same dates (Tangere, December 6–8: convict 44, acquit 29), so treat it with caution. Respondents came from RPMD’s own database of registered voters, with AI-assisted interviews; no regional results in the sources we opened. Described as not commissioned; done with iSTORYA News and 1NewsPH. Reported from December 13. Found late: added December 17.',
      src: [['Philstar, Dec 17', 'https://www.philstar.com/headlines/2026/12/17/2577346/658-favor-vp-saras-conviction-poll'],
            ['Police Files Tonite, Dec 13 (Filipino)', 'https://www.policefilestonite.net/2026/12/13/65-8-pabor-sa-conviction-ni-vp-sara-70-3-rerespetuhin-ang-hatol-rpmd/']] },
    { pollster: 'Publicus Asia', start: '2026-12-05', end: '2026-12-07', n: 1549, moe: null,
      q: 'What do you expect the outcome to be? (paraphrased; exact wording not published)', convict: 38, acquit: 35, convictLbl: 'Expect conviction', acquitLbl: 'Expect acquittal',
      note: 'This asks what people expect, not what they want. Undecided or no opinion 27. In October it was 44 expect conviction, 31 acquittal. Same survey: 44% found the defense’s evidence unconvincing, 41% convincing, 15% could not assess; 49% say it is likely that at least 14 senators vote to convict, 34% unlikely, 16% undecided. Mindanao: 55 expect acquittal, 16 conviction. NCR: 53 conviction, 21 acquittal. Online panel of registered voters, not a random sample, so no margin of error. Released December 14.',
      src: [['Manila Times via Newswav, Dec 15', 'https://newswav.com/article/reelection-senators-seen-favoring-vp-s-acquittal-A2612_PJ3SZN'],
            ['The Global Filipino Magazine, Dec 14', 'https://theglobalfilipinomagazine.com/sara-duterte-impeachment-trial-38-expect-conviction-35-predict-acquittal/']] },
    { pollster: 'Tangere', start: '2026-12-06', end: '2026-12-08', n: 1400, moe: 2.57,
      q: 'Convict or acquit? (exact wording not published)', convict: 44, acquit: 29,
      note: 'Undecided 27. Taken after Duterte testified on December 4. Tangere’s July round: convict 32, acquit 30, undecided 38. Non-commissioned; mobile app with stratified random and quota sampling. Same survey: 63% say she presented no evidence for her claims, 62% that she did not refute AMLC, BIR and Customs reports, 61% that she gave no clear answers, 60% that forensic accountant Alexander Cabrera’s findings went unrefuted, 54% that the unexplained-wealth allegations were not adequately explained. Convict: Southern Luzon and Bicol 62, Northern and Central Luzon 61, NCR 56. Mindanao: acquit 53, convict 15. Visayas: convict 30, acquit 21, undecided 49. Duterte supporters: acquit 62, convict 5. Released December 10; House prosecution spokespeople cited it the same day (PNA, Manila Bulletin).',
      src: [['Manila Times via Newswav, Dec 10', 'https://newswav.com/article/44-favor-sara-duterte-conviction-29-acquittal-survey-A2612_na0NFS'],
            ['PNA, Dec 10', 'https://www.pna.gov.ph/article/vp-sara-testimony-backfires-as-support-for-conviction-jumps-to-44'],
            ['Manila Bulletin, Dec 10', 'https://mb.com.ph/2026/12/10/did-vp-saras-sympathy-maneuver-backfire-ranking-solons-react-to-survey-results']] },
    { pollster: 'Momentum Research', start: '2026-11-13', end: '2026-11-17', n: 1216, moe: 2.8,
      q: 'Convict or acquit on the unexplained-wealth charge?', convict: 38, acquit: 36,
      note: 'Released November 28 (Manila Times). The 2-point gap is within the margin of error. Asked which verdict they would accept: either 36%, only an acquittal 25%, only a conviction 23%, undecided or declined 16%. By region: Mindanao 59% acquit; Metro Manila 50% convict; rest of Luzon 46% convict; Visayas 37% convict, 34% acquit. Undecided share for the convict/acquit question not given in the source. Only one source opened.',
      src: [['Manila Times, Nov 28', 'https://www.manilatimes.net/2026/11/28/news/president-gets-60-dissatisfaction-rating/2478862']] },
    { pollster: 'OCTA Research', start: '2026-10-26', end: '2026-10-30', n: 1200, moe: 3,
      q: 'Should the Senate convict and remove her from office, or acquit? (exact wording not published)', convict: 37, acquit: 31,
      note: 'Released December 1 (GMA News); a special OCTA survey, face-to-face. Too early to tell or need more evidence 27, no opinion 5 (GMA gives convict as “at least 37%”). Earlier OCTA rounds: convict 17, acquit 21 (July); convict 21, acquit 25 (late September–early October). Philstar (Dec 2) confirms convict 37, acquit 31, too early to tell 27, and the July and September figures. NCR: 51% convict. Mindanao: 68% acquit. Convict minus acquit: +31 in Balance Luzon, +30 in NCR, −59 in Mindanao. OCTA calls conviction “a plurality view, not a majority view” and notes the survey was taken before the defense presented its evidence. Sponsor not stated.',
      src: [['GMA News, Dec 1', 'https://www.gmanetwork.com/news/topstories/nation/1011247/survey-shows-increase-in-filipinos-favoring-conviction-of-vp-sara-duterte/story/'],
            ['Philstar, Dec 2', 'https://www.philstar.com/headlines/2026/12/02/2574089/more-pinoys-back-sara-conviction-octa-poll']] },
    { pollster: 'Momentum Research', start: '2026-10-16', end: '2026-10-19', n: 1401, moe: 2.6,
      q: 'Should she be convicted or acquitted?', convict: 38.8, acquit: 33.8,
      note: 'Undecided 22.6, refused 4.7. Asked which verdict they would accept: only a conviction 32%, only an acquittal 24%, either 27% (Philstar fact check, Nov 20).',
      src: [['Daily Guardian, Oct 31', 'https://www.dailyguardian.com.ph/blog/more-filipinos-favor-sara-duterte-conviction-october-survey-finds'],
            ['Philstar fact check, Nov 20', 'https://www.philstar.com/headlines/2026/11/20/2571458/fact-check-facebook-reel-twists-survey-findings-sara-duterte-impeachment']] },
    { pollster: 'Momentum Research', start: '2026-10-16', end: '2026-10-19', n: 1401, moe: 2.6,
      q: 'Is it acceptable for her to own businesses or hold business interests while in office? (asked in Filipino after noting the Constitution bars the VP from business participation)', convict: 50, acquit: 36, convictLbl: 'Unacceptable', acquitLbl: 'Acceptable',
      note: 'Unacceptable = 41 unacceptable + 9 very unacceptable; acceptable = 32 + 4 very acceptable. Unsure 11, refused 3. Unacceptable vs acceptable: Metro Manila 66–30, rest of Luzon 58–32, Visayas 50–31, Mindanao 24–52. Not commissioned; face-to-face. Released November 12. Found late: added December 10.',
      src: [['Daily Guardian, Nov 13', 'https://www.dailyguardian.com.ph/blog/half-of-filipinos-find-sara-dutertes-business-interests-unacceptable']] },
    { pollster: 'OCTA Research', start: '2026-09-28', end: '2026-10-04', n: 1200, moe: 3,
      q: 'Convict or acquit?', convict: 21, acquit: 25,
      note: '47% said they need to see the evidence first. NCR: convict 34, acquit 17. Mindanao: acquit 52. At the start of the trial it was convict 17, acquit 21.',
      src: [['GMA News, Oct 21', 'https://www.gmanetwork.com/news/topstories/nation/1006632/acquit-or-convict-filipinos-split-over-vp-sara-duterte-impeachment-trial-in-latest-octa-survey/story/']] },
    { pollster: 'Publicus Asia', start: '2026-10-01', end: '2026-10-04', n: 1581, moe: null,
      q: 'What do you expect the outcome to be?', convict: 44, acquit: 31, convictLbl: 'Expect conviction', acquitLbl: 'Expect acquittal',
      note: 'This asks what people expect, not what they want. Online panel, not a random sample, so no margin of error. Done before three charges were dropped.',
      src: [['Manila Times, Oct 14', 'https://www.manilatimes.net/2026/10/14/news/44-expect-sara-dutertes-conviction-in-impeachment-trial-survey/2445251']] },
    { pollster: 'Publicus Asia', start: '2026-10-01', end: '2026-10-04', n: 1581, moe: null,
      q: 'If you were a senator-judge, how would you vote on the unexplained-wealth allegations, based on what you know now? (paraphrased; exact wording not published)', convict: 42, acquit: 25,
      note: 'Abstain 13, want more information 20. Same Pahayag Q3 round as the expectation question (44% expect conviction, 31% acquittal). Online panel, not a random sample, so no margin of error. Done before three charges were dropped. Only one source opened, which gives fieldwork only as “October”; dates and sample size are from the other Pahayag Q3 reports. Found late: added December 12.',
      src: [['NewsWatch Plus, Dec 11', 'https://www.newswatchplus.ph/2026/12/11/surveys-show-more-respondents-expect-duterte-conviction-days-ahead-of-impeachment-verdict/']] },
    { pollster: 'SWS', start: '2026-09-21', end: '2026-09-27', n: 1500, moe: 3,
      q: '“The decision of the Senate in the impeachment trial should be accepted, whether Vice President Duterte is acquitted or convicted.”', convict: 51, acquit: 26, convictLbl: 'Should accept the verdict', acquitLbl: 'Disagree',
      note: 'This asks whether the verdict should be accepted, not which verdict people want. Undecided 24 (figures add to 101 from rounding); net +25. Same survey: 78% say it is important that Duterte testify personally (15% not important); satisfaction with the defense 47% vs 24% dissatisfied (net +23), with the prosecution 30% vs 35% (net −5). Belief in the unexplained-wealth charge: 25% believe, 38% do not. Not commissioned; released October 28, before three charges were dropped. Found late: added November 27.',
      src: [['Daily Tribune, Oct 29', 'https://tribune.net.ph/2026/10/29/testify-sara-told-by-8-of-10-pinoys'],
            ['Our Brew, Oct 30', 'https://www.ourbrew.ph/net-satisfaction-with-the-prosecution-of-the-impeachment-case-at-5-with-the-defense-of-vice-president-sara-duterte-at-23-sws/']] },
    { pollster: 'Pulso Intelligence Labs', start: '2026-08-15', end: '2026-08-16', n: 1500, moe: null,
      q: '“If the decision were yours today, how would you rule on the impeachment of Vice President Sara Duterte?”', convict: 34, acquit: 49, convictLbl: 'Guilty', acquitLbl: 'Not guilty',
      note: 'Neutral 17. Done early in the trial, when all four charges were still in place. Online panel drawn from a mobile app, not a random sample; no margin of error stated. Pulso, the research arm of the law firm Geronimo Law, says it funded the survey itself. Found late: added December 17.',
      src: [['Pulso report (PDF)', 'https://cdn.prod.website-files.com/6a5de005a7826c08d8fbcd93/6a8552c6793a96d55948a4ee_Pulso_SenatorJudge_Scorecard_WhitePaper_Wave01.pdf'],
            ['Daily Guardian, Aug 24', 'https://www.dailyguardian.com.ph/blog/escudero-tops-senator-judge-ratings-49-would-acquit-vp-sara-duterte']] },
    { pollster: 'Pulso Intelligence Labs', start: '2026-07-19', end: '2026-07-22', n: 2067, moe: null,
      q: '“Do you believe VP Sara Duterte is guilty of the charges in her impeachment trial?”', convict: 32.4, acquit: 41.1, convictLbl: 'Guilty', acquitLbl: 'Not guilty',
      note: 'Not sure 26.5. Not guilty vs guilty: Mindanao 64–11, Visayas 50–24, Metro Manila 29–46, rest of Luzon 28–44. Done early in the trial, when all four charges were still in place. Online panel, not a random sample; no margin of error stated. Pulso says it funded the survey itself. Only Pulso’s own report opened. Found late: added December 17.',
      src: [['Pulso report (PDF)', 'https://cdn.prod.website-files.com/6a5de005a7826c08d8fbcd93/6a6e09e29598626f56865720_Pulso_Impeachment_Survey_Report_July2026.pdf']] },
  ],
  timeline: [
    { date: '2026-05-11', text: 'House impeaches Sara Duterte: 257 yes, 25 no, 9 abstain.', src: 'https://en.wikipedia.org/wiki/Second_impeachment_of_Sara_Duterte' },
    { date: '2026-07-06', text: 'Trial opens. Escudero is elected presiding officer and rules 16 votes are needed to convict.', src: 'https://en.wikipedia.org/wiki/Second_impeachment_of_Sara_Duterte' },
    { date: '2026-09-23', text: 'Court votes 13–1 to count only senators able to take part: 14 of 20 votes now convict.', src: 'https://tribune.net.ph/2026/09/23/when-16-is-not-16-senate-rewrites-impeach-math-2' },
    { date: '2026-09-30', text: 'Supreme Court dismisses three petitions against the vote rule.', src: 'https://www.philstar.com/headlines/2026/09/30/2560026/sc-dismisses-petitions-vs-vote-threshold-sara-duterte-impeachment-trial' },
    { date: '2026-10-13', text: 'Prosecution drops three of four charges; only unexplained wealth remains.', src: 'https://www.manilatimes.net/2026/10/13/news/prosecution-drops-3-impeachment-articles-vs-sara-duterte/2444253' },
    { date: '2026-10-14', text: 'Supreme Court asks for comments on the Padilla–Go petition against the 14-vote rule.', src: 'https://tribune.net.ph/2026/10/29/sc-orders-congress-to-respond-to-challenge-on-sara-impeachment-voting-rule' },
    { date: '2026-11-09', text: 'Defense begins presenting witnesses.', src: 'https://www.manilatimes.net/2026/11/09/news/vp-saras-impeachment-trial-resumes/2464835' },
    { date: '2026-11-12', text: 'Day 43: defense drops the last of its 16 bank witnesses.', src: 'https://philstar.com/headlines/2026/11/13/2569871/sara-dutertes-defense-drops-all-16-bank-witnesses-trial' },
    { date: '2026-11-13', text: 'Hearing cancelled for the ASEAN Summit; the Senate area is locked down.', src: 'https://journalnews.com.ph/vp-sara-trial-resumes-nov-19-defense-to-present-8-to-10-more-witnesses-sison-says/' },
    { date: '2026-11-13', text: 'Court spokesperson: a decision would come almost a month after the defense rests.', src: 'https://tribune.net.ph/2026/11/13/saras-impeachment-fate-to-be-decided-20-25-days-after-defense-rests' },
    { date: '2026-11-14', text: 'Prosecution says it sees no need to present more evidence or rebuttal witnesses for now.', src: 'https://www.gmanetwork.com/news/topstories/nation/1009474/prosecution-sees-no-need-for-more-evidence-in-sara-duterte-impeachment-trial/story/' },
    { date: '2026-11-15', text: 'Defense asks the court to subpoena four more witnesses on Cale88 Foods’ business registrations.', src: 'https://www.gmanetwork.com/news/topstories/nation/1009602/defense-team-seeks-subpoenas-for-4-witnesses-in-vp-sara-trial-prosecution-says/story/' },
    { date: '2026-11-17', text: 'Reports citing the court’s subpoenas: the defense has no plan to call Sara Duterte or her husband, Mans Carpio, as witnesses.', src: 'https://www.philstar.com/pilipino-star-ngayon/bansa/2026/11/17/2570603/vp-sara-mans-carpio-hindi-haharap-ng-depensa' },
    { date: '2026-11-18', text: 'Prosecutors say the defense should finish soon; Rep. Terry Ridon hopes for a decision within December.', src: 'https://www.manilatimes.net/2026/11/18/news/verdict-in-vps-impeachment-trial-expected-next-month/2472304' },
    { date: '2026-11-19', text: 'Day 44: trial resumes after the ASEAN break; defense witness Rainer Dela Fuente, a former AMLC official, admits he had not read the prosecution’s forensic report on Duterte’s wealth.', src: 'https://www.manilatimes.net/2026/11/19/news/defense-witness-who-never-read-report-on-dutertes-wealth-grilled-in-impeachment-trial/2473817' },
    { date: '2026-11-20', text: 'Day 45: DTI and FDA officials testify on Cale88 Foods; a DTI official cites ₱208 million in declared sales for 2022–2025, while senator-judges point to about ₱1.2 billion in flagged money flows.', src: 'https://www.gmanetwork.com/news/topstories/nation/1010253/sara-duterte-impeachment-trial-day-45-cale88-seen-as-small-time-despite-millions-in-money-flows/story/' },
    { date: '2026-11-20', text: 'Court cancels November 26–27 hearings because defense witnesses are unavailable; trial to resume December 1. Escudero hopes for a decision before the year ends.', src: 'https://www.gmanetwork.com/news/topstories/nation/1010235/sara-duterte-trial-dates-on-nov-26-and-27-reset-over-defense-witnesses-unavailability/story/' },
    { date: '2026-11-22', text: 'Court calendar (per Philstar): formal offer of evidence December 9–11; oral arguments and final roll-call vote December 14 and 16–18, barring extensions; judgment targeted before Congress adjourns December 18.', src: 'https://www.philstar.com/headlines/2026/11/22/2571800/senate-impeach-court-set-take-short-break' },
    { date: '2026-11-23', text: 'Interior Secretary Jonvic Remulla says he told the police to prepare for the worst case ahead of the verdict.', src: 'https://www.philstar.com/headlines/2026/11/23/2572081/pnp-alert-ahead-vp-sara-impeachment-verdict-says-dilg-chief' },
    { date: '2026-11-24', text: 'Duterte spokesperson Paolo Panelo submits his explanation to the court’s show-cause order, invoking free speech.', src: 'https://tribune.net.ph/2026/11/24/panelo-invokes-free-speech-in-reply-to-senate-show-cause-order' },
    { date: '2026-11-26', text: 'Duterte faces senators for the first time during the trial, to defend her office’s 2027 budget (approved in about two minutes); she does not say whether she will attend the trial. The defense names two witnesses for December 1, a Customs deputy commissioner and a Cale88 Foods official.', src: 'https://www.gmanetwork.com/news/topstories/nation/1010899/sara-duterte-can-best-answer-allegations-says-house-prosecutor/story/' },
    { date: '2026-11-26', text: 'Court serves subpoenas (issued November 25) on the two December 1 defense witnesses; further witnesses need five days’ notice, at least two per hearing day.', src: 'https://www.philstar.com/headlines/2026/11/28/2573119/impeachment-court-summons-boc-official-carpio-business-partner' },
    { date: '2026-11-27', text: 'Duterte says resignation is “out of the question” and she will accept whatever verdict the court gives; she is “preparing for the worst.”', src: 'https://www.gmanetwork.com/news/topstories/nation/1010961/sara-duterte-says-resignation-out-of-the-question-amid-impeachment-trial/story/' },
    { date: '2026-11-29', text: 'Defense tells the court Duterte will testify in her own defense on December 4; the court says no subpoena is needed since she appears voluntarily.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011149/senate-impeachment-court-receives-manifestation-for-sara-duterte-to-testify-on-friday-december-4-2026/story/' },
    { date: '2026-12-01', text: 'Day 46: trial resumes. A Customs deputy commissioner testifies that Cale88 Foods exported banana chips to China and Russia; 82 shipments were not physically inspected, and Sen. Hontiveros notes a gap of about ₱500 million between declared remittances and AMLC records.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011372/sara-duterte-impeachment-trial-day-46-cale88-s-exports-to-china-confirmed/story/' },
    { date: '2026-12-02', text: 'Day 47: Cale88 co-owner Lourdes Lebosada testifies for the defense; senator-judges press her on AMLC records of foreign remittances, and Sen. Erwin Tulfo warns of contempt.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011495/sara-duterte-impeachment-trial-day-47-cale88-s-financial-controversies-highlighted/story/' },
    { date: '2026-12-02', text: 'Duterte’s camp confirms she has asked the Supreme Court to void the 14-vote ruling and restore the 16-vote threshold, with a request for a restraining order.', src: 'https://www.philstar.com/headlines/2026/12/02/2574174/sara-duterte-pushes-restore-16-vote-threshold-impeachment-conviction' },
    { date: '2026-12-03', text: 'Day 48: Lebosada says Cale88 was sold for ₱12 million under an unnotarized contract and confirms about US$90,000 in remittances from Kazakhstan.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011510/live-updates-sara-duterte-impeachment-trial-dec-3-2026/story/' },
    { date: '2026-12-03', text: 'Supreme Court orders the Senate and House to comment within five days on Duterte’s petition to restore the 16-vote threshold; no restraining order granted.', src: 'https://www.philstar.com/headlines/2026/12/04/2574474/sc-orders-senate-answer-vps-impeach-vote-petition' },
    { date: '2026-12-04', text: 'Day 49: Duterte testifies in her own defense for nearly 11 hours, then the defense rests. The court tentatively sets closing arguments for December 16 and the vote for December 17.', src: 'https://www.pna.gov.ph/article/senate-court-sets-tentative-dec-17-vote-on-vp-sara-impeachment' },
    { date: '2026-12-06', text: 'Lead prosecutor Gerville Luistro says Duterte’s testimony strengthened the case, calling it “a story, not documents,” and calls the timing of her June 26 amended SALN “suspicious.”', src: 'https://www.philstar.com/headlines/2026/12/06/2574948/sara-strengthened-impeach-case-prosecutors-claim' },
    { date: '2026-12-06', text: 'Senate President Sherwin Gatchalian says the vote threshold is “up to the Supreme Court” and hopes it rules before the verdict.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011812/sherwin-gatchalian-defers-to-sc-on-impeachment-voting-threshold/story/' },
    { date: '2026-12-07', text: 'Defense spokesperson Michael Poa says the defense expects an acquittal and sees no need for more witnesses.', src: 'https://tribune.net.ph/2026/12/07/saras-team-sees-acquittal' },
    { date: '2026-12-07', text: 'The Solicitor General, for the impeachment court, asks the Supreme Court to dismiss Duterte’s petition to restore the 16-vote threshold and to deny her request for a restraining order.', src: 'https://www.philstar.com/headlines/2026/12/08/2575461/senate-impeachment-court-asks-sc-junk-sara-dutertes-16-vote-petition' },
    { date: '2026-12-09', text: 'Supreme Court, by majority vote, denies the petitions of Duterte and of Sens. Padilla and Go against the 14-vote rule; Duterte’s defense says it will study its legal remedies.', src: 'https://www.philstar.com/headlines/2026/12/09/2575711/sc-rejects-sara-dutertes-petition-questioning-impeachment-vote-threshold' },
    { date: '2026-12-09', text: 'Court spokesperson: senator-judges must be in the chamber to vote; no video conference.', src: 'https://www.philstar.com/headlines/2026/12/10/2575695/impeach-court-sara-vote-senator-judges-physical-presence-required' },
    { date: '2026-12-10', text: 'Court moves the December 17 vote to 1 p.m. Defense counsel Michael Poa says Duterte “never considered” resigning.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012221/senate-adjusts-schedule-for-dec-17-voting-on-sara-duterte-impeachment/story/' },
    { date: '2026-12-10', text: 'Tangere survey (December 6–8): 44% say convict, 29% acquit, 27% undecided.', src: 'https://www.pna.gov.ph/article/vp-sara-testimony-backfires-as-support-for-conviction-jumps-to-44' },
    { date: '2026-12-11', text: 'Supreme Court releases its decision: 9–5, the vote count is a political question for the Senate. Escudero says he still believes 16 votes are needed but will implement the ruling.', src: 'https://tribune.net.ph/2026/12/11/sc-upholds-senate-authority-to-determine-votes-needed-to-convict-sara' },
    { date: '2026-12-11', text: 'Court orders political analyst Malou Tiquia to explain within three days why she should not be cited for contempt over her claim that senators were offered up to ₱3 billion each.', src: 'https://www.philstar.com/headlines/2026/12/12/2576389/lacson-seeks-probe-analysts-p3-b-bribery-claim-sara-duterte-impeachment' },
    { date: '2026-12-12', text: 'Sen. Panfilo Lacson says he never received such an offer and will seek a Senate inquiry into Tiquia’s claim.', src: 'https://www.philstar.com/headlines/2026/12/12/2576389/lacson-seeks-probe-analysts-p3-b-bribery-claim-sara-duterte-impeachment' },
    { date: '2026-12-12', text: 'Prosecutor Rep. Terry Ridon says the prosecution has “high confidence” in its evidence and leaves the verdict to the senator-judges.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012413/prosecution-leaves-sara-duterte-s-fate-to-senator-judges-as-verdict-nears/story/' },
    { date: '2026-12-13', text: 'Escudero says he awaits a Senate report on how many senators can vote, which sets the two-thirds threshold; he says Sen. Bato dela Rosa could vote if he appears and takes his oath.', src: 'https://mb.com.ph/2026/12/13/escudero-senate-court-waiting-for-report-on-who-can-vote-on-vp-saras-impeachment' },
    { date: '2026-12-13', text: 'Escudero says the Senate may vote separately on barring Duterte from office if she is convicted; otherwise removal and disqualification would be imposed together, as in the Corona trial.', src: 'https://www.philstar.com/headlines/2026/12/14/2576791/senate-court-may-vote-separately-saras-perpetual-disqualification-says-chiz' },
    { date: '2026-12-14', text: 'Defense files its formal offer of evidence, including her SALNs, income summaries and bank certifications, calling the prosecution’s forensic report “malicious”; the court waits for the prosecution’s comment.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012619/sara-duterte-submits-salns-bank-records-to-counter-impeachment-allegations/story/' },
    { date: '2026-12-14', text: 'Duterte and Sens. Robin Padilla and Bong Go ask the Supreme Court to reconsider its ruling, require 16 votes to convict, and issue a restraining order.', src: 'https://www.philstar.com/headlines/2026/12/15/2577009/sara-duterte-2-senators-ask-supreme-court-restore-16-vote-impeachment-threshold' },
    { date: '2026-12-15', text: 'Prosecutors’ comment on the defense’s documents is released: they say a sworn SALN “does not establish its accuracy or completeness” and should be checked against bank and tax records.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012676/prosecution-to-senator-judges-cross-check-sara-duterte-s-evidence-with-ours/story/' },
    { date: '2026-12-15', text: 'Court admits all the defense’s documents, ending the evidence phase. It says admission does not mean the contents are accepted as true.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012731/senate-impeachment-court-admits-all-defense-evidence-in-sara-duterte-trial/story/' },
    { date: '2026-12-15', text: 'The NBI says it will arrest Sen. Bato dela Rosa, who faces an ICC warrant, if he appears at the Senate for the vote.', src: 'https://www.philstar.com/headlines/2026/12/16/2577199/nbi-arrest-bato-if-he-appears-trial' },
    { date: '2026-12-16', text: 'Sen. Loren Legarda’s lawyer says she will not attend the vote. Police say they would serve her arrest warrant in a separate plunder case if she returns.', src: 'https://www.philstar.com/headlines/2026/12/16/2577237/police-nbi-vow-arrest-legarda-dela-rosa-if-they-appear-impeach-vote' },
    { date: '2026-12-16', text: 'Closing arguments. Luistro and Diokno speak for the prosecution, Sheila Sison for the defense. Escudero declares the case submitted for a vote.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012858/sara-duterte-s-impeachment-case-now-submitted-for-voting-escudero/story/' },
    { date: '2026-12-17', text: 'Verdict: 15 of 20 senator-judges vote guilty, 4 not guilty, 1 abstains. Duterte is removed as Vice President and barred from public office. The defense says it respects but disagrees with the decision.', src: 'https://www.gmanetwork.com/news/topstories/nation/1013007/marcos-bares-quality-he-s-looking-for-in-next-vp-after-sara-duterte-convicted/story/' },
    { date: '2026-12-17', text: 'President Marcos says he will nominate a new Vice President from Congress “in the coming days.”', src: 'https://www.gmanetwork.com/news/topstories/nation/1013007/marcos-bares-quality-he-s-looking-for-in-next-vp-after-sara-duterte-convicted/story/' },
    { date: '2026-12-18', text: 'Duterte says in Davao City that she accepts the verdict and did not encourage protests; she has not yet met her lawyers. The Palace says Marcos has no shortlist for Vice President yet.', src: 'https://www.philstar.com/the-freeman/cebu-business/2026/12/19/2577870/sara-accepts-guilty-verdict' },
    { date: '2026-12-19', text: 'Supreme Court spokesperson says the Court is not overly sensitive to criticism of its rulings on the case. The motion to restore the 16-vote threshold is still pending; regular sessions resume in January 2027.', src: 'https://tribune.net.ph/2026/12/19/sc-welcomes-reasonable-criticism-amid-backlash-over-duterte-rulings' },
    { date: '2026-12-19', text: 'Sen. Panfilo Lacson says in a radio interview that Sen. Migz Zubiri, who voted guilty, got a phone call shortly before the verdict pressuring him to acquit, with a promise Lacson calls “quite substantial.” Lacson does not say who called or what was offered; Zubiri had not responded publicly as of December 20.', src: 'https://newsinfo.inquirer.net/2360833/zubiri-offered-substantial-promise-to-spare-sara-duterte-lacson' },
    { date: '2026-12-20', text: 'Palace sources tell GMA News that President Marcos will announce his choice for Vice President on December 21; Congress must confirm the nominee.', src: 'https://www.gmanetwork.com/news/topstories/nation/1013219/marcos-to-announce-new-vice-president-on-dec-21/story/' },
    { date: '2026-12-21', text: 'President Marcos nominates Sen. Vicente “Tito” Sotto III, Senate President Pro Tempore and one of the 15 who voted to convict, as Vice President, “subject to confirmation by both Houses of Congress.” Senate President Sherwin Gatchalian says the Senate is aiming to confirm him on December 23.', src: 'https://newsinfo.inquirer.net/2360813/marcos-nominates-tito-sotto-as-next-vice-president' },
    { date: '2026-12-21', text: 'Sotto accepts the nomination. Sen. Robin Padilla says senators who voted to acquit should abstain in the confirmation vote, while wishing Sotto success.', src: 'https://tribune.net.ph/2026/12/21/senate-minority-to-abstain-from-sottos-vp-nomination' },
    { date: '2026-12-22', text: 'Sens. Robin Padilla and Bong Go ask the Supreme Court for a restraining order to halt Sotto’s confirmation, arguing there is no vacancy because a conviction without 16 votes is void, and ask it to decide their pending motion “with dispatch.”', src: 'https://www.gmanetwork.com/news/topstories/nation/1013451/robin-padilla-bong-go-ask-sc-to-stop-sotto-s-confirmation-as-vp/story/' },
    { date: '2026-12-23', text: 'Congress confirms Sotto as Vice President: the Senate adopts the resolution “without objection” and the House approves it by voice vote, so no tallies are recorded. Opposition senators do not attend the Senate vote.', src: 'https://www.pna.gov.ph/article/senate-house-confirm-sotto-as-16th-philippine-vice-president' },
    { date: '2026-12-23', text: 'The Supreme Court says the motions on its December 9 ruling remain pending, that it has issued no restraining or status quo ante order, and that no special session has been called.', src: 'https://www.pna.gov.ph/article/vp-sotto-to-take-his-oath-before-justice-leonen-dec-24-sc' },
    { date: '2026-12-24', text: 'Sotto takes his oath as the 16th Vice President before Senior Associate Justice Marvic Leonen at the Supreme Court. Leonen, who dissented on the vote threshold, says his dissent “cannot displace the consequences of a majority decision.”', src: 'https://www.philstar.com/headlines/2026/12/24/2578904/tito-sotto-takes-oath-new-vice-president' },
    { date: '2026-12-25', text: 'Duterte says in Davao City that her side will “shift the battle within the courts with regard to the legality of my removal,” with her lawyers still studying next steps, and that she would have declined the vice presidency out of “delicadeza” in Sotto’s place. Sotto says “No comment.”', src: 'https://newsinfo.inquirer.net/2363368/sara-duterte-i-wouldnt-have-accepted-it-out-of-delicadeza' },
    { date: '2026-12-26', text: 'Prosecutor Rep. Terry Ridon says Duterte, having accepted the verdict, accepted its legal and political consequences, and would be “grasping at straws” to challenge her conviction or Sotto’s succession.', src: 'https://gmanetwork.com/news/topstories/nation/1013773/sara-duterte-grasping-at-straws-in-possible-challenge-to-impeachment-conviction-ridon/story' },
    { date: '2026-12-29', text: 'In The Hague, Duterte says she is “still the Vice President” and that she will run for president “if the Lord permits.”', src: 'https://www.gmanetwork.com/news/topstories/nation/1014085/sara-duterte-says-she-is-still-vp-leaves-her-2028-presidential-run-to-god/story/' },
    { date: '2026-12-30', text: 'Vice President Sotto calls the conviction “final and unappealable.” Duterte ally Jimmy Bondoc raises a possible quo warranto petition against Sotto; retired Justice Antonio Carpio says such a petition would be “dismissed outright.”', src: 'https://www.philstar.com/headlines/2026/12/31/2580129/sotto-saras-ouster-final-unappealable' },
    { date: '2026-12-31', text: 'In The Hague, Duterte says politicians “profited from destroying my name” using government funds, without naming them, and calls the 2027 budget “for politicking.”', src: 'https://www.philstar.com/headlines/2027/01/01/2580285/politicians-divide-spoils-budget-sara' },
    { date: '2027-01-29', text: 'Scheduled: arraignment in a separate grave-threats case against Duterte at the Quezon City Regional Trial Court, 8:30 a.m., per the Justice Department. She denies the allegations.', src: 'https://newsinfo.inquirer.net/2361070/doj-sara-dutertes-arraignment-on-grave-threats-set-for-january', future: true },
  ],
};

// Former President Rodrigo Duterte's crimes-against-humanity trial at the International Criminal Court.
// Same shape as EL_TRIAL. Keep claims attributed; never present an allegation as a finding.
const EL_ICC = {
  asOf: '2027-01-02',
  stage: 'The trial opened on November 30 in The Hague and Duterte pleaded not guilty. Five prosecution witnesses testified over nine hearing days; hearings resume on January 12, 2027, with shorter days that the judges ordered on December 17 after the defense cited his declining health.',
  brief: [
    'He faces three counts of crimes against humanity (murder and attempted murder) over drug-war killings from 2011 to 2019, when he was Davao City mayor and then president.',
    'Prosecutors plan to call about 100 witnesses. The trial is expected to run well into 2027; a verdict is unlikely before 2028.',
    'In December the judges allowed prosecutors to use the recorded testimony of two more witnesses, who are expected to appear in court between January 12 and February 19, 2027. They refused to let prosecutors add 10 late pieces of evidence.',
    'He has been in ICC detention in The Hague since his arrest in March 2025. On October 8 the judges found him fit to stand trial and denied his request for release. On December 17, after the defense said his condition had declined, the judges cut hearings to two 1.5-hour sessions, four days a week, “as a matter of prudence”; they refused extra week-long breaks because the court’s medical officer had advised no change.',
  ],
  stageSrc: [['GMA, Dec 30 (legal advisers for witnesses P-0001 and P-0026)', 'https://www.gmanetwork.com/news/topstories/nation/1014095/legal-advisers-appointed-to-two-icc-witnesses-vs-rodrigo-duterte/story/'],
             ['Daily Tribune, Dec 30 (legal advisers)', 'https://tribune.net.ph/2026/12/30/two-international-lawyers-named-as-legal-advisers-to-two-unnamed-witnesses-by-icc-prosecutors'],
             ['GMA, Dec 25 (ICC on US sanctions)', 'https://www.gmanetwork.com/news/topstories/nation/1013661/icc-says-duterte-trial-will-not-be-affected-by-us-sanctions-amid-banking-uncertainty/story/'],
             ['Vera Files, Dec 24 (Gosnell joins defense)', 'https://verafiles.org/articles/canadian-lawyer-christopher-gosnell-joins-dutertes-icc-defense-team-after-presiding-over-kosovo-leader-conviction'],
             ['GMA, Dec 19 (P-0002 filing)', 'https://www.gmanetwork.com/news/topstories/nation/1013162/icc-prosecutors-seek-to-retain-ex-davao-cop-s-testimony-in-rodrigo-duterte-case/story/'],
             ['GMA, Dec 18 (revised hearing schedule)', 'https://www.gmanetwork.com/news/topstories/nation/1013104/icc-revises-hearing-schedule-for-rodrigo-duterte-s-trial/story/'],
             ['GMA, Dec 15 (recorded testimony of P-0019 and P-0025 allowed)', 'https://www.gmanetwork.com/news/topstories/nation/1012753/witnesses-on-dds-kian-and-parojinog-killings-allowed-into-rodrigo-duterte-s-icc-case/story/'],
             ['Inquirer, Dec 15 (recorded testimony)', 'https://newsinfo.inquirer.net/2358277/icc-chamber-oks-submission-of-recorded-testimonies-of-2-witnesses'],
             ['GMA, Dec 15 (late evidence rejected)', 'https://www.gmanetwork.com/news/topstories/nation/1012710/icc-rejects-prosecution-s-plea-to-add-evidence-in-rodrigo-duterte-trial/story/'],
             ['Philstar, Dec 10 (Go testifies; trial resumes Jan 12)', 'https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12'],
             ['GMA, Dec 10 (Day 9, Go)', 'https://www.gmanetwork.com/news/topstories/nation/1012281/rodrigo-duterte-icc-trial-december-10-2026-killings-relived-through-photos/story/'],
             ['GMA, Dec 9 (Lerma concludes)', 'https://www.gmanetwork.com/news/topstories/nation/1012170/rodrigo-duterte-icc-trial-december-9-2026-photojournalist-recounts-pictures-of-drug-war-deaths/story/'],
             ['GMA, Dec 8 (Day 7, Iglesias cross; Lerma)', 'https://www.gmanetwork.com/news/topstories/nation/1012061/rodrigo-duterte-icc-trial-dec-8-2026-third-prosecution-witness-concludes-testimony-fourth-takes-stand/story/'],
             ['Philstar, Dec 8 (Iglesias cross-examination)', 'https://www.philstar.com/headlines/2026/12/08/2575651/icc-witness-defends-duterte-drug-war-study-defense-questions-data'],
             ['GMA, Dec 7 (Day 6, Iglesias)', 'https://www.gmanetwork.com/news/topstories/content/1011964/rodrigo-duterte-icc-trial-dec-7-2026-third-prosecution-witness-testifies-on-pattern-of-violence/story/'],
             ['Philstar, Dec 7 (week 2; Dec 18 recess)', 'https://www.philstar.com/headlines/2026/12/07/2575185/week-2-dutertes-trial-3rd-witness-patterns-violence-take-focus-icc'],
             ['GMA, Dec 5 (Day 5, Alston)', 'https://www.gmanetwork.com/news/topstories/nation/1011724/rodrigo-duterte-icc-trial-day-5-ends-after-ex-un-rapporteur-s-testimony/story'],
             ['GMA, Dec 4 (live updates; next session Dec 7)', 'https://www.gmanetwork.com/news/topstories/nation/1011632/live-updates-rodrigo-duterte-trial-at-icc-dec-4-2026/story/'],
             ['Al Jazeera, Nov 30', 'https://aljazeera.com/news/2026/11/30/ex-philippine-leader-duterte-pleads-not-guilty-at-icc-trial'],
             ['The Star, Nov 24 (100 witnesses)', 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/24/around-100-prosecution-witnesses-to-testify-in-ex-philippine-president-rodrigo-duterte-icc-trial'],
             ['Al Jazeera, Oct 8 (fit for trial)', 'https://www.aljazeera.com/news/2026/10/8/philippines-ex-president-duterte-fit-to-stand-trial-icc-rules'],
             ['Coalition for the ICC (charges confirmed)', 'https://www.coalitionfortheicc.org/news/philippines-icc-confirms-jurisdiction-and-charges-case-against-duterte']],
  charges: [
    { title: 'Count 1: Davao, 2013–2016', text: 'Killings in and around Davao City while he was mayor, which prosecutors link to the “Davao Death Squad.” As filed: 19 victims in 9 incidents.' },
    { title: 'Count 2: “High-value targets,” 2016–2017', text: 'Killings of people labeled high-value drug targets in his first year as president. As filed: 14 victims in 5 incidents.' },
    { title: 'Count 3: Barangay clearance operations, 2016–2018', text: 'Killings and attempted killings in barangay anti-drug operations, mostly of drug users and small-time pushers. As filed: 45 victims.' },
  ],
  chargesNote: 'The charges use a sample of cases, not every death in the drug war. At the trial’s opening, reports put the total at more than 80 murders plus 2 attempted murders (outlets give 84 or 85 murders). The counts above are from the charge sheet as reported in September 2025. Conviction carries up to life in prison.',
  chargesSrc: [['Philstar, Sep 23, 2025', 'https://www.philstar.com/headlines/2025/09/23/2474854/3-counts-crimes-breaking-down-iccs-charges-against-duterte'],
               ['Foreign Policy, Dec 2', 'https://foreignpolicy.com/2026/12/02/duterte-icc-trial-philippines-war-on-drugs/'],
               ['Inquirer, Dec 3', 'https://globalnation.inquirer.net/351235/rodrigo-dutertes-kill-remarks-not-rhetoric-ressa']],
  numbers: [
    ['6,252', 'deaths acknowledged by the police'],
    ['8,320', 'killings documented by the Truth Commission, 2016–2022, as a minimum count'],
    ['12,000–30,000', 'deaths estimated by ICC prosecutors and rights groups, 2016–2019'],
    ['500+', 'victims allowed to take part in the trial through their lawyers'],
  ],
  numbersSrc: [['Al Jazeera, Nov 30', 'https://aljazeera.com/news/2026/11/30/ex-philippine-leader-duterte-pleads-not-guilty-at-icc-trial'],
               ['Daily Tribune, Dec 3', 'https://tribune.net.ph/2026/12/03/ressa-no-firsthand-account-of-killings'],
               ['The Star, Nov 24', 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/24/around-100-prosecution-witnesses-to-testify-in-ex-philippine-president-rodrigo-duterte-icc-trial']],
  evidence: [
    { q: 'Was there a plan to kill?',
      pros: ['Senior trial lawyer Julian Nicholls said death squads that Duterte created, funded and armed carried out the killings, and that hired killers acted only after his personal approval. “It was not a war of any kind, but deliberate mass killings.”',
             'Prosecutors cite his own words, including “I have a death squad,” a claim that he toasted with champagne when the Davao squad was formed, and video of a December 2013 daytime triple murder at Agdao market.'],
      def: ['Defense lawyer Peter Haynes said there was no state-wide policy and no widespread or systematic attack: life “went on as normal,” and “Rodrigo Duterte was not attacking the civilian population.”',
            'The defense says he cannot be held responsible for killings attributed to police and armed groups.'],
      record: ['In April 2026 the pre-trial judges found “substantial grounds” to believe he committed the crimes charged and sent the case to trial. That is the standard for a trial to go ahead, not a verdict.'],
      src: [['Interaksyon (Philstar), Nov 30', 'https://interaksyon.philstar.com/politics-issues/2026/11/30/322742/duterte-pleads-not-guilty-at-icc-trial/'],
            ['AP via WSB-TV, Dec 1', 'https://www.wsbtv.com/news/world/duterte-defense/CFV5OKV5RI5DTPBS2L2KLCO5KE/'],
            ['JURIST, Apr 2026', 'https://www.jurist.org/news/2026/04/icc-confirms-charges-against-philippines-ex-president-duterte/']] },
    { q: 'Were his “kill” remarks orders or just talk?',
      pros: ['First witness Maria Ressa, a journalist, testified that his remarks “wasn’t rhetoric” and that killings followed them.'],
      def: ['The defense says phrases like “I will kill you” are common in Visayan and Cebuano speech (“bugalbugal”) and do not show intent to murder.',
            'The defense has asked the court to bar Ressa from giving expert opinions, saying she lacks the expertise and is not impartial.'],
      record: ['Under cross-examination Ressa said she did not personally witness the killings or visit the crime scenes; her account relies on other journalists and sources.',
               'In a decision dated November 25 and made public on December 7, the judges rejected the defense’s bid to disqualify her, finding she “possesses the requisite qualifications to be considered an expert in respect of online (dis)information.” They said there is “no requirement that an expert have formal academic qualifications,” and that questions of objectivity are weighed with the evidence and can be tested in cross-examination.'],
      src: [['Inquirer, Dec 3', 'https://globalnation.inquirer.net/351235/rodrigo-dutertes-kill-remarks-not-rhetoric-ressa'],
            ['Daily Tribune, Dec 3', 'https://tribune.net.ph/2026/12/03/ressa-no-firsthand-account-of-killings'],
            ['Daily Tribune, Dec 5', 'https://tribune.net.ph/2026/12/05/duterte-defense-challenges-ressas-qualifications-as-icc-expert-witness'],
            ['GMA, Dec 8 (ruling on Ressa)', 'https://www.gmanetwork.com/news/topstories/nation/1011967/icc-rejected-rodrigo-duterte-camp-s-bid-to-block-ressa-a-week-before-her-testimony/story/'],
            ['Philstar, Dec 1', 'https://www.philstar.com/headlines/2026/12/01/2573806/start-duterte-trial-marks-beginning-true-justice']] },
    { q: 'What did a UN investigator find in Davao?',
      pros: ['The prosecution called Philip Alston, a former UN Special Rapporteur on extrajudicial killings who visited the Philippines in 2007 and looked into the “Davao Death Squad.”'],
      def: ['Under cross-examination by defense lawyer Kate Gibson, Alston confirmed that for the period covered by the charges, his knowledge came from reports and the Philippine press, not first-hand.'],
      record: ['Alston testified that it was made clear to him that Duterte “essentially controlled everything that happened in Davao,” and that a “climate of fear” kept officials from investigating the killings.',
               'He described victims being warned they were on a list of “undesirables,” then shot, often in broad daylight, by two killers on a motor scooter who did not hide their faces, which he said sent “a strong message of impunity.” He said victims were mostly poor Filipinos.',
               'He told the court, “I am not in a position to collect what you would consider to be evidence.”'],
      src: [['GMA, Dec 5', 'https://www.gmanetwork.com/news/topstories/nation/1011724/rodrigo-duterte-icc-trial-day-5-ends-after-ex-un-rapporteur-s-testimony/story'],
            ['AFP via Khaleej Times, Dec 4', 'https://www.khaleejtimes.com/world/asia/victims-killed-in-broad-daylight-ex-un-official-tells-duterte-icc-trial-2'],
            ['Daily Tribune, Dec 4', 'https://tribune.net.ph/2026/12/04/un-rapporteur-surfaces-as-witness']] },
    { q: 'Was there a pattern to the killings?',
      pros: ['The prosecution called Sol Iglesias, a University of the Philippines professor listed in court records as “P-1400,” as an expert on patterns of violence in Davao and in the national drug war.'],
      def: ['Under cross-examination on December 8, lead defense counsel Peter Haynes said her data had “a number of methodological issues which make them unreliable,” pointing to entries that counted survivors as dead or listed the same killing twice (Philstar).',
            'Haynes argued her model was “incapable of demonstrating” that Duterte centrally controlled the killings, and that she had not interviewed mayors or local police commanders.'],
      record: ['Iglesias testified that Davao Death Squad killings began in 1998, rose after then-President Gloria Arroyo endorsed Duterte’s “methods” in mid-2002, and fell after Philip Alston’s 2007 visit and a 2009 Commission on Human Rights probe.',
               'She likened the violence to a faucet that can be turned on and off, GMA News reports, and said the same pattern appeared in the national drug war, with declines after public outcry over the killings of Jee Ick-joo and Kian delos Santos.',
               'She said the odds that the pattern was coincidence were “less than 5 out of 100” and told the court, “There’s no other plausible explanation for the violence. It is the Duterte presidency.”',
               'Under cross-examination she said the defense had raised “about six questionable incidents out of more than 7,000” and that the number was too small to change her figures, though she said she would need to check her full dataset; she called the drop in violence after the January 30, 2017 stop order “the most compelling” evidence of central control (Philstar). Her data came from ACLED, which compiles violence reports from the news.',
               'The prosecution said the defense was focusing on about six cases out of thousands; Presiding Judge Joanna Korner agreed to its request that the defense give advance notice of specific entries it will raise (GMA).'],
      src: [['Philstar, Dec 8', 'https://www.philstar.com/headlines/2026/12/08/2575651/icc-witness-defends-duterte-drug-war-study-defense-questions-data'],
            ['GMA, Dec 8', 'https://www.gmanetwork.com/news/topstories/nation/1012061/rodrigo-duterte-icc-trial-dec-8-2026-third-prosecution-witness-concludes-testimony-fourth-takes-stand/story/'],
            ['GMA, Dec 7', 'https://www.gmanetwork.com/news/topstories/content/1011964/rodrigo-duterte-icc-trial-dec-7-2026-third-prosecution-witness-testifies-on-pattern-of-violence/story/'],
            ['Inquirer live updates, Dec 7', 'https://www.inquirer.net/498232/live-updates-rodrigo-duterte-on-icc-trial-dec-7-2026/']] },
    { q: 'What did journalists see at the crime scenes?',
      pros: ['The prosecution called photojournalist Raffy Lerma (“P-1263” in court records), known for the drug-war photo “The Pietà,” and is expected to have him testify about documenting killings, including charged incidents (GMA).',
             'The prosecution then called freelance photojournalist Vincent Go (“P-0009”), who also documented killings (Philstar).'],
      def: ['In a brief cross-examination on December 9, defense counsel Havneet Sethi asked whether entries in the Inquirer’s “Kill List” (a love triangle, a domestic stabbing, a fatal car crash) were connected to the anti-drug campaign. Lerma said those cases were from provinces he did not cover, that he had no direct role in compiling the list, and suggested asking the reporters who did.',
            'On December 10, Sethi cited earlier interviews in which Go said killings under the late Manila Mayor Alfredo Lim had a similar style, and in which he said deaths continued under President Marcos; Go replied that the Marcos-era killings appeared to be gang revenge killings of people who had cooperated with the police (GMA). The defense used about 10 minutes of the hour it had estimated (Philstar).'],
      record: ['Lerma testified on December 8 about covering drug-war crime scenes on the night shift. Of his first, he said, “I heard people in my surroundings, they are cursing at the bodies,” and said “this was not the Filipinos I knew.”',
               'He testified that police reports became harder for journalists to get as criticism grew, and that police asked journalists to sign documents saying they had witnessed anti-drug operations they had not attended.',
               'On December 9 he described his photos of a body still in handcuffs (“This is the first time I’ve seen someone killed with handcuffs on”), a man whose gun lay at an odd angle with wrist marks suggesting he had been cuffed, and bodies with plastic or tape wrapped around their heads. Asked by victims’ lawyer Joel Butuyan about public perception, he said: “What was right became wrong, and what was wrong became right. That is the legacy of the former president, and I cannot accept that.”',
               'Go testified on December 10 that he covered killings from July 2016 to June 2022, up to five times a week, and logged “more than 900 crime scenes.” He said, “we’ve never seen such systematic ways of killings,” and that police operations ending in killings kept happening in dark, isolated places, which he found “quite strange” (Philstar). He showed photos and a video of drug-war victim Benjamin Visda being taken away by police in handcuffs, and told victims’ lawyer Gilbert Andres that the killings were often concentrated on the poor (GMA).'],
      src: [['GMA, Dec 10 (Go)', 'https://www.gmanetwork.com/news/topstories/nation/1012281/rodrigo-duterte-icc-trial-december-10-2026-killings-relived-through-photos/story/'],
            ['Philstar, Dec 10 (Go)', 'https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12'],
            ['Philstar, Dec 11 (Go)', 'https://www.philstar.com/headlines/2026/12/11/2576109/another-fotog-testifies-duterte-icc-trial'],
            ['GMA, Dec 9', 'https://www.gmanetwork.com/news/topstories/nation/1012170/rodrigo-duterte-icc-trial-december-9-2026-photojournalist-recounts-pictures-of-drug-war-deaths/story/'],
            ['GMA, Dec 8', 'https://www.gmanetwork.com/news/topstories/nation/1012061/rodrigo-duterte-icc-trial-dec-8-2026-third-prosecution-witness-concludes-testimony-fourth-takes-stand/story/']] },
    { q: 'What new evidence have the judges allowed?',
      pros: ['Prosecutors say witness P-0019’s recorded testimony covers the “Davao Death Squad” and Duterte’s knowledge and intent, and that P-0025’s shows a policy to “neutralize” alleged criminals. P-0025’s covers, among others, the 2017 killings of Reynaldo Parojinog Sr. and Kian delos Santos.',
             'Prosecutors also asked on November 24 to add 10 items to their evidence list, after the August 31 deadline, saying they first needed safety precautions for a witness.'],
      def: ['The defense did not object to the two recorded testimonies, but noted that 11 of the 12 items filed with P-0019’s were news articles the witness never mentioned.',
            'It opposed the 10 late items, calling the prosecution’s reasons insufficient.'],
      record: ['In a decision reported on December 15, the judges allowed both recorded testimonies, provided the witnesses appear in court and consent. They rejected the 11 news articles and allowed five items with P-0025’s.',
               'In a decision dated December 14, they refused the 10 late items, saying prosecutors knew by June that they would get the material and should have asked for more time before the deadline.'],
      src: [['GMA, Dec 15 (recorded testimony)', 'https://www.gmanetwork.com/news/topstories/nation/1012753/witnesses-on-dds-kian-and-parojinog-killings-allowed-into-rodrigo-duterte-s-icc-case/story/'],
            ['Inquirer, Dec 15 (recorded testimony)', 'https://newsinfo.inquirer.net/2358277/icc-chamber-oks-submission-of-recorded-testimonies-of-2-witnesses'],
            ['GMA, Dec 15 (late evidence)', 'https://www.gmanetwork.com/news/topstories/nation/1012710/icc-rejects-prosecution-s-plea-to-add-evidence-in-rodrigo-duterte-trial/story/']] },
    { q: 'Should a former Davao policeman’s written statement be admitted?',
      pros: ['Prosecutors want to use the prior statement of witness P-0002, described in public filings as a former Davao City police officer and alleged member of the “Davao Death Squad.” In a December 11 reply, made public about a week later, Acting Prosecutor Mame Mandiaye Niang said the defense “does not accurately characterize P-0002’s evidence,” that its assertions “are unsupported, and have no bearing on the reliability of P-0002’s evidence,” and that P-0002 read his affidavit page by page before signing it.'],
      def: ['In a November 12 filing, defense counsel Peter Haynes asked the judges to exclude the evidence, citing “serious deficiencies in the reliability and probative value,” and said the statement portrays a witness who is “emotionally unstable” and “deeply hostile towards Mr Duterte,” pointing to handwritten notes it said contained insults aimed at him.'],
      record: ['No ruling on P-0002’s evidence had been reported as of December 19.'],
      src: [['GMA, Dec 19', 'https://www.gmanetwork.com/news/topstories/nation/1013162/icc-prosecutors-seek-to-retain-ex-davao-cop-s-testimony-in-rodrigo-duterte-case/story/'],
            ['Inquirer, Dec 19', 'https://globalnation.inquirer.net/353201/icc-prosecutors-accuse-duterte-lawyers-of-vilifying-key-dds-witness']] },
    { q: 'Can the ICC try him after the Philippines left?',
      pros: ['Prosecutors say the court can try crimes committed while the Philippines was still a member.'],
      def: ['The defense argues the case belongs in the Philippines and “should not be here.”'],
      record: ['The Philippines’ withdrawal took effect on March 17, 2019. On April 22, 2026 the ICC Appeals Chamber ruled the court can try crimes committed before then. The charges cover November 2011 to March 16, 2019.'],
      src: [['Coalition for the ICC', 'https://www.coalitionfortheicc.org/news/philippines-icc-confirms-jurisdiction-and-charges-case-against-duterte'],
            ['AP via WSB-TV, Dec 1', 'https://www.wsbtv.com/news/world/duterte-defense/CFV5OKV5RI5DTPBS2L2KLCO5KE/']] },
    { q: 'Is he well enough to stand trial?',
      pros: [],
      def: ['His lawyers argued serious memory loss leaves him unable to follow the case or recall the past.'],
      record: ['On October 8, 2026, after independent medical experts examined him, the judges found him fit to stand trial and able to “effectively exercise his fair trial rights.”'],
      src: [['Al Jazeera, Oct 8', 'https://www.aljazeera.com/news/2026/10/8/philippines-ex-president-duterte-fit-to-stand-trial-icc-rules']] },
  ],
  outcomes: [
    'If convicted: up to life in prison. Either side can appeal.',
    'If acquitted: he is released. The prosecution can appeal.',
    'A verdict is unlikely before 2028, so the case will still be running during the 2028 campaign.',
  ],
  outcomesSrc: [['Interaksyon (Philstar), Nov 30', 'https://interaksyon.philstar.com/politics-issues/2026/11/30/322742/duterte-pleads-not-guilty-at-icc-trial/']],
  opinion: [
    { pollster: 'Momentum Research', start: '2026-10-16', end: '2026-10-19', n: 1401, moe: 2.6,
      q: 'Should the ICC convict or acquit Rodrigo Duterte?', convict: 25.6, acquit: 35.2,
      note: 'Too early to tell 29, unsure 7.6, declined 2.5. Mindanao: acquit 60, convict 6. NCR: acquit 44, convict 25. Visayas: convict 37. Not commissioned; face-to-face. Released December 1.',
      src: [['Daily Guardian, Dec 1', 'https://www.dailyguardian.com.ph/blog/filipinos-split-on-dutertes-icc-verdict-as-trial-nears-momentum-research'],
            ['Philstar, Dec 1', 'https://www.philstar.com/headlines/2026/12/01/2573806/start-duterte-trial-marks-beginning-true-justice']] },
    { pollster: 'Momentum Research', start: '2026-10-16', end: '2026-10-19', n: 1401, moe: 2.6,
      q: 'Do you agree with the ICC ruling that he is fit to stand trial?', convict: 53, acquit: 38, convictLbl: 'Agree', acquitLbl: 'Disagree',
      note: 'Unsure/refused 9. Same survey: 78% say it is important that he personally face his trial; 16% say it is not. Mindanao: 30 agree, 57 disagree. Released November 24.',
      src: [['Daily Guardian, Nov 24', 'https://www.dailyguardian.com.ph/blog/most-filipinos-agree-duterte-fit-for-icc-trial-survey-finds']] },
    { pollster: 'SWS', start: '2025-09-24', end: '2025-09-30', n: 1500, moe: 3,
      q: 'Should he be held accountable at the ICC for drug-war killings?', convict: 50, acquit: 32, convictLbl: 'Agree', acquitLbl: 'Disagree',
      note: 'Undecided 15, don’t know enough 4. Agree: Visayas 54, Metro Manila 53, Balance Luzon 52, Mindanao 39. Commissioned by the Stratbase Group. Face-to-face. Released October 13, 2025.',
      sponsor: 'Stratbase Group',
      src: [['GMA News, Oct 13, 2025', 'https://www.gmanetwork.com/news/topstories/nation/962217/majority-of-filipinos-want-ex-pres-duterte-held-accountable-for-drug-war-sws/story/'],
            ['SunStar, Oct 13, 2025', 'https://www.sunstar.com.ph/cebu/sws-50-percent-of-filipinos-want-duterte-to-face-icc-trial']] },
  ],
  timeline: [
    { date: '2019-03-17', text: 'The Philippines’ withdrawal from the ICC takes effect, a year after it was filed.', src: 'https://www.coalitionfortheicc.org/news/philippines-icc-confirms-jurisdiction-and-charges-case-against-duterte' },
    { date: '2025-03-12', text: 'Duterte is arrested in Manila on an ICC warrant and flown to The Hague.', src: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/24/around-100-prosecution-witnesses-to-testify-in-ex-philippine-president-rodrigo-duterte-icc-trial' },
    { date: '2025-09-23', text: 'The charges are made public: three counts of crimes against humanity.', src: 'https://www.philstar.com/headlines/2025/09/23/2474854/3-counts-crimes-breaking-down-iccs-charges-against-duterte' },
    { date: '2026-04-22', text: 'Appeals Chamber rules the ICC can try crimes committed while the Philippines was a member.', src: 'https://www.coalitionfortheicc.org/news/philippines-icc-confirms-jurisdiction-and-charges-case-against-duterte' },
    { date: '2026-04-23', text: 'Pre-trial judges unanimously confirm all charges and send the case to trial.', src: 'https://www.coalitionfortheicc.org/news/philippines-icc-confirms-jurisdiction-and-charges-case-against-duterte' },
    { date: '2026-04-24', text: 'Trial Chamber III is formed: Judges Joanna Korner (presiding), Keebong Paek and Nicolas Guillou.', src: 'https://www.coalitionfortheicc.org/news/philippines-icc-confirms-jurisdiction-and-charges-case-against-duterte' },
    { date: '2026-10-08', text: 'Judges find him fit to stand trial and deny his request for release.', src: 'https://www.aljazeera.com/news/2026/10/8/philippines-ex-president-duterte-fit-to-stand-trial-icc-rules' },
    { date: '2026-11-30', text: 'Trial opens. Duterte: “I plead not guilty to all the three charges.”', src: 'https://interaksyon.philstar.com/politics-issues/2026/11/30/322742/duterte-pleads-not-guilty-at-icc-trial/' },
    { date: '2026-12-01', text: 'Defense opening statement by Peter Haynes. First prosecution witness, journalist Maria Ressa, begins testifying.', src: 'https://www.wsbtv.com/news/world/duterte-defense/CFV5OKV5RI5DTPBS2L2KLCO5KE/' },
    { date: '2026-12-03', text: 'Ressa finishes. The second witness, a former UN Special Rapporteur on extrajudicial killings (“P-1100”), takes the stand.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011617/rodrigo-duterte-icc-trial-p-1100-is-second-to-take-prosecution-witness-stand/story/' },
    { date: '2026-12-04', text: 'Former UN Special Rapporteur Philip Alston testifies about killings in Davao while Duterte was mayor; under cross-examination he confirms his knowledge of the charge period comes from reports and the press.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011724/rodrigo-duterte-icc-trial-day-5-ends-after-ex-un-rapporteur-s-testimony/story' },
    { date: '2026-12-07', text: 'Week two opens. Third prosecution witness, UP professor Sol Iglesias (“P-1400”), testifies that killings followed a pattern that could be turned on and off; the defense begins cross-examination.', src: 'https://www.gmanetwork.com/news/topstories/content/1011964/rodrigo-duterte-icc-trial-dec-7-2026-third-prosecution-witness-testifies-on-pattern-of-violence/story/' },
    { date: '2026-12-07', text: 'The chamber publishes its November 25 decision rejecting the defense’s bid to disqualify Ressa as an expert witness.', src: 'https://www.gmanetwork.com/news/topstories/nation/1011967/icc-rejected-rodrigo-duterte-camp-s-bid-to-block-ressa-a-week-before-her-testimony/story/' },
    { date: '2026-12-08', text: 'Iglesias finishes; the defense challenges her data, citing duplicates and survivors listed as dead. Fourth prosecution witness, photojournalist Raffy Lerma (“P-1263”), begins testifying about drug-war crime scenes.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012061/rodrigo-duterte-icc-trial-dec-8-2026-third-prosecution-witness-concludes-testimony-fourth-takes-stand/story/' },
    { date: '2026-12-09', text: 'Lerma finishes after a brief defense cross-examination. The next prosecution witness is not ready; Judge Korner calls the lost court time unacceptable.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012170/rodrigo-duterte-icc-trial-december-9-2026-photojournalist-recounts-pictures-of-drug-war-deaths/story/' },
    { date: '2026-12-09', text: 'A redacted version of a December 3 defense filing is made public, opposing the prosecution’s bid to add 10 items (photos, a video and a sketch map) to its evidence nearly three months after the August 31 deadline; the defense calls the request “misconceived.”', src: 'https://www.gmanetwork.com/news/topstories/nation/1012289/rodrigo-duterte-camp-urges-icc-drop-prosecution-s-bid-for-10-new-evidence-items/story/' },
    { date: '2026-12-10', text: 'Fifth prosecution witness, photojournalist Vincent Go (“P-0009”), testifies that he logged more than 900 drug-war crime scenes. Questioning ends early and the court adjourns for the year; Judge Korner asks both sides for accurate time estimates.', src: 'https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12' },
    { date: '2026-12-10', text: 'The chamber publishes its November 20 decision allowing a UN representative in the courtroom during Alston’s testimony, a condition the UN set for waiving his appearance; the defense took no position.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012381/icc-allowed-conditions-for-alston-s-court-appearance-in-rodrigo-duterte-trial/story/' },
    { date: '2026-12-14', text: 'Judges refuse the prosecution’s request to add 10 items to its evidence list after the August 31 deadline.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012710/icc-rejects-prosecution-s-plea-to-add-evidence-in-rodrigo-duterte-trial/story/' },
    { date: '2026-12-15', text: 'A decision is made public allowing the recorded testimony of two witnesses, P-0019 and P-0025, provided they appear in court and consent. GMA dates the decision December 14; the Inquirer and Philstar say December 15.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012753/witnesses-on-dds-kian-and-parojinog-killings-allowed-into-rodrigo-duterte-s-icc-case/story/' },
    { date: '2026-12-15', text: 'The court’s Registry publishes 50 email threads from September to November on how the trial was prepared. They show the judges refused to let Duterte’s lawyers enter his plea for him, but let him stay seated while the charges were read.', src: 'https://www.gmanetwork.com/news/topstories/nation/1012894/unsealed-icc-emails-shed-light-on-behind-the-scenes-rulings-in-rodrigo-duterte-trial/story/' },
    { date: '2026-12-17', text: 'Judges partly grant a defense request citing Duterte’s declining health: from January, two 1.5-hour sessions a day, four days a week, usually no Wednesdays. They refuse extra week-long breaks, saying the medical officer advised no change. The prosecution and victims’ lawyers had opposed parts of the request; in a December 15 filing, prosecutors opposed a March 22–24 break because witnesses are scheduled, but did not object to a February 1–5 recess (DZRH, which dates the decision December 18).', src: 'https://www.gmanetwork.com/news/topstories/nation/1013104/icc-revises-hearing-schedule-for-rodrigo-duterte-s-trial/story/' },
    { date: '2026-12-19', text: 'A December 11 prosecution reply is made public asking the judges to reject the defense’s bid to exclude the statement of P-0002, a former Davao City policeman; prosecutors call the defense claims “baseless speculation.” No ruling yet. GMA says the reply was filed December 11 and published in redacted form seven days later; Philstar (December 21) describes it as a response dated December 18.', src: 'https://globalnation.inquirer.net/353201/icc-prosecutors-accuse-duterte-lawyers-of-vilifying-key-dds-witness' },
    { date: '2026-12-21', text: 'The Registry formalizes the appointment of Canadian lawyer Christopher Gosnell as associate counsel for Duterte, effective January 1, 2027. Gosnell is a judge at the Kosovo Specialist Chambers and has been counsel in ICC, ICTY and ICTR cases.', src: 'https://verafiles.org/articles/canadian-lawyer-christopher-gosnell-joins-dutertes-icc-defense-team-after-presiding-over-kosovo-leader-conviction' },
    { date: '2026-12-25', text: 'ICC spokesperson Oriane Maillet says US sanctions will not be allowed “to affect our investigations and judicial proceedings,” amid reports that the court’s bank, ABN AMRO, may wind down services from February 2027; she said the bank had not formally notified the court of any change.', src: 'https://www.gmanetwork.com/news/topstories/nation/1013661/icc-says-duterte-trial-will-not-be-affected-by-us-sanctions-amid-banking-uncertainty/story/' },
    { date: '2026-12-29', text: 'Registry notifications are made public: on December 24 it appointed legal advisers under Rule 74 (self-incrimination) for two prosecution witnesses, Thierry Granturco for P-0001 and Nicolas Pereyra for P-0026. Their evidence is expected to corroborate Philip Alston’s; the filings do not say when they will testify.', src: 'https://www.gmanetwork.com/news/topstories/nation/1014095/legal-advisers-appointed-to-two-icc-witnesses-vs-rodrigo-duterte/story/' },
    { date: '2027-01-12', text: 'Trial resumes after the winter recess, on the shorter schedule. The first evidence block runs to February 19; the next are March 1–24 and April 5–30.', src: 'https://www.gmanetwork.com/news/topstories/nation/1013104/icc-revises-hearing-schedule-for-rodrigo-duterte-s-trial/story/', future: true },
  ],
};

const ELS = (() => {
  const DAY = 864e5, HALF_LIFE = 90, WINDOW = 365, asOf = Date.parse(EL_AS_OF);
  const mid = p => (Date.parse(p.start) + Date.parse(p.end)) / 2;
  const weight = p => Math.pow(0.5, ((asOf - mid(p)) / DAY) / HALF_LIFE) * Math.sqrt((p.n || 1200) / 1200);
  const inAverage = p => p.include === false ? { ok: false, why: p.exclude }
    : (asOf - mid(p)) / DAY > WINDOW ? { ok: false, why: 'Older than 12 months; shown for history only.' } : { ok: true };
  const used = EL_SEN_POLLS.filter(p => inAverage(p).ok);
  const names = [...new Set(used.flatMap(p => Object.keys(p.r)))];
  const rows = names.map(name => {
    const ps = used.filter(p => p.r[name] != null);
    const W = ps.reduce((s, p) => s + weight(p), 0);
    const avg = ps.reduce((s, p) => s + weight(p) * p.r[name], 0) / W;
    const vals = ps.map(p => p.r[name]);
    // how much the surveys disagree about this name (weighted spread), at least 2 points
    const sd = Math.max(2, Math.sqrt(ps.reduce((s, p) => s + weight(p) / W * (p.r[name] - avg) ** 2, 0)));
    return { name, avg, sd, polls: ps.length, of: used.length, min: Math.min(...vals), max: Math.max(...vals),
      parts: ps.map(p => ({ p, v: p.r[name], share: weight(p) / W })) };
  });
  // A name needs 2+ surveys to be averaged
  const ranked = rows.filter(r => r.polls >= 2).sort((a, b) => b.avg - a.avg);
  const single = rows.filter(r => r.polls === 1).sort((a, b) => b.avg - a.avg);

  // Chance of finishing in the top 12: simulate the election many times
  function rng(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  const cache = {};
  function top12(swing, N = 10000) {
    if (cache[swing]) return cache[swing];
    const r = rng(2028), hits = ranked.map(() => 0);
    for (let i = 0; i < N; i++) {
      const sim = ranked.map((a, j) => ({ j, v: a.avg + gauss(r) * a.sd + gauss(r) * swing }));
      sim.sort((a, b) => b.v - a.v);
      for (let k = 0; k < Math.min(12, sim.length); k++) hits[sim[k].j]++;
    }
    return (cache[swing] = ranked.map((a, j) => ({ ...a, p: hits[j] / N })));
  }
  const addedOn = p => Date.parse(p.added || p.released || p.end);
  const latest = [...EL_SEN_POLLS].sort((a, b) => addedOn(b) - addedOn(a))[0] || null;
  return { used, ranked, single, top12, weight, inAverage, addedOn, latest, total: EL_SEN_POLLS.length };
})();

const EL = (() => {
  const DAY = 864e5;
  const HALF_LIFE = 90;      // days: a poll's weight halves every 90 days
  const WINDOW = 365;        // days: only polls this recent count toward the average
  const asOf = Date.parse(EL_AS_OF);
  const mid = p => (Date.parse(p.start) + Date.parse(p.end)) / 2;
  const ageDays = p => (asOf - mid(p)) / DAY;

  const recencyW = p => Math.pow(0.5, ageDays(p) / HALF_LIFE);
  const sampleW = p => Math.sqrt((p.n || 1200) / 1200);
  const weight = p => recencyW(p) * sampleW(p);

  function inAverage(p) {
    if (p.include === false) return { ok: false, why: p.exclude };
    if (ageDays(p) > WINDOW) return { ok: false, why: 'Older than 12 months; shown for history only.' };
    return { ok: true };
  }
  const used = EL_POLLS.filter(p => inAverage(p).ok);
  const totalW = used.reduce((s, p) => s + weight(p), 0);

  // Weighted average per candidate, over the polls that included them
  function average(key, polls = used) {
    const rows = polls.filter(p => p.r[key] != null);
    if (!rows.length) return null;
    const w = rows.reduce((s, p) => s + weight(p), 0);
    const v = rows.reduce((s, p) => s + weight(p) * p.r[key], 0) / w;
    const vals = rows.map(p => p.r[key]);
    return {
      key, avg: v, polls: rows.length, of: polls.length,
      min: Math.min(...vals), max: Math.max(...vals),
      parts: rows.map(p => ({ p, v: p.r[key], share: weight(p) / w })),
    };
  }
  const undecAvg = (() => {
    const rows = used.filter(p => p.undec != null);
    const w = rows.reduce((s, p) => s + weight(p), 0);
    return rows.reduce((s, p) => s + weight(p) * p.undec, 0) / w;
  })();

  const ranked = Object.keys(EL_CANDS).map(k => average(k)).filter(Boolean)
    .filter(a => a.polls >= 2)           // a name asked in only one survey has no average yet
    .sort((a, b) => b.avg - a.avg);
  const single = Object.keys(EL_CANDS).map(k => average(k)).filter(a => a && a.polls === 1);

  // Normal CDF (Abramowitz-Stegun erf)
  function phi(z) {
    const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2);
    return 0.5 * (1 + (z < 0 ? -y : y));
  }

  // Confidence that X is truly ahead of Y, pooling polls that asked about both.
  // Each poll's lead has sampling error from its sample size; polls also disagree
  // with each other (different methods/lists). We take whichever error is larger.
  function leadConfidence(getPair, polls) {
    const rows = polls.map(p => ({ p, ...getPair(p) })).filter(r => r.x != null && r.y != null);
    if (rows.length < 2) return null;
    const ws = rows.map(r => weight(r.p));
    const W = ws.reduce((a, b) => a + b, 0), W2 = ws.reduce((a, b) => a + b * b, 0);
    const d = rows.map(r => r.x - r.y);
    const D = d.reduce((s, x, i) => s + ws[i] * x, 0) / W;
    const se = rows.map(r => { const a = r.x / 100, b = r.y / 100; return 100 * Math.sqrt((a + b - (a - b) ** 2) / (r.p.n || 1200)); });
    const seSampling = Math.sqrt(rows.reduce((s, r, i) => s + ws[i] ** 2 * se[i] ** 2, 0)) / W;
    const seBetween = Math.sqrt(rows.reduce((s, r, i) => s + ws[i] ** 2 * (d[i] - D) ** 2, 0)) / W * Math.sqrt(rows.length / Math.max(rows.length - 1, 1));
    const SE = Math.max(seSampling, seBetween);
    const perPoll = rows.map((r, i) => ({ p: r.p, lead: d[i], z: d[i] / se[i], clear: Math.abs(d[i]) > 1.96 * se[i] }));
    return { lead: D, se: SE, lo: D - 1.96 * SE, hi: D + 1.96 * SE, conf: phi(D / SE), n: rows.length, perPoll, seSampling, seBetween };
  }

  const top = ranked[0], second = ranked[1];
  const listLead = top && second ? leadConfidence(p => ({ x: p.r[top.key], y: p.r[second.key] }), used) : null;

  function h2hSummary(a, b) {
    const rows = EL_H2H.filter(h => h.a === a && h.b === b && (asOf - Date.parse(h.end)) / DAY <= WINDOW);
    if (!rows.length) return null;
    const w = rows.map(h => Math.pow(0.5, ((asOf - (Date.parse(h.start) + Date.parse(h.end)) / 2) / DAY) / HALF_LIFE) * Math.sqrt(h.n / 1200));
    const W = w.reduce((s, x) => s + x, 0);
    const va = rows.reduce((s, h, i) => s + w[i] * h.va, 0) / W, vb = rows.reduce((s, h, i) => s + w[i] * h.vb, 0) / W;
    const asPoll = rows.map(h => ({ ...h, r: { [a]: h.va, [b]: h.vb } }));
    const lc = leadConfidence(p => ({ x: p.va, y: p.vb }), asPoll);
    return { a, b, rows, va, vb, lc };
  }

  // ── Progress over time ──────────────────────────────────────
  // A survey counts from the day it was made public (released, else fieldwork end).
  const avail = p => Date.parse(p.released || p.end);
  const addedOn = p => Date.parse(p.added || p.released || p.end);
  const wAt = (p, when) => Math.pow(0.5, ((when - mid(p)) / DAY) / HALF_LIFE) * sampleW(p);
  const poolAt = (when, skip) => EL_POLLS.filter(p => p !== skip && p.include !== false && avail(p) <= when
    && when >= mid(p) && (when - mid(p)) / DAY <= WINDOW);
  // The average for one candidate as it stood on a given date (same method as today's average)
  function averageAt(key, when, skip) {
    const rows = poolAt(when, skip).filter(p => p.r[key] != null);
    if (!rows.length) return null;
    let sw = 0, sv = 0;
    rows.forEach(p => { const w = wAt(p, when); sw += w; sv += w * p.r[key]; });
    return sv / sw;
  }
  // What one survey did: the average right before vs right after it came out, and its weight then and now
  function impact(p, keys) {
    const when = avail(p), pool = poolAt(when);
    const tw = pool.reduce((s, q) => s + wAt(q, when), 0);
    return {
      p, when,
      weightThen: pool.includes(p) ? wAt(p, when) / tw : 0,
      weightNow: inAverage(p).ok ? weight(p) / totalW : 0,
      moves: keys.filter(k => p.r[k] != null).map(k => ({ key: k, before: averageAt(k, when, p), after: averageAt(k, when) })),
      // effect on TODAY's average: today's average with vs without this survey
      today: keys.filter(k => p.r[k] != null && inAverage(p).ok).map(k => {
        const a = average(k), b = average(k, used.filter(q => q !== p));
        return { key: k, without: b ? b.avg : null, with: a ? a.avg : null };
      }),
    };
  }
  const updates = [...EL_POLLS].sort((a, b) => addedOn(b) - addedOn(a) || avail(b) - avail(a));
  // head-to-head-only releases also count as news when they carry `added`
  const h2hUpdates = EL_H2H.filter(h => h.added).sort((a, b) => addedOn(b) - addedOn(a));
  const latestAdded = [...updates.slice(0, 1), ...h2hUpdates.slice(0, 1)].map(addedOn);
  const latestUpdate = latestAdded.length ? new Date(Math.max(...latestAdded)).toISOString().slice(0, 10) : EL_AS_OF;

  // ── Chances of finishing first ──────────────────────────────
  // Simulation: each candidate's election-day share = today's average
  //   + survey uncertainty (how much the surveys disagree about them)
  //   + a "swing" for everything that can change before election day (σ in points, chosen by the reader).
  // Same random seed every time, so the numbers don't jump around between visits.
  function rng(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  const spread = a => Math.max(1, Math.sqrt(a.parts.reduce((s, { v, share }) => s + share * (v - a.avg) ** 2, 0)));
  const chanceCache = {};
  function chances(swing, N = 20000) {
    if (chanceCache[swing]) return chanceCache[swing];
    const r = rng(2028), wins = Object.fromEntries(ranked.map(a => [a.key, 0])), sd = ranked.map(spread);
    for (let i = 0; i < N; i++) {
      let best = -1e9, bk = null;
      ranked.forEach((a, j) => { const v = a.avg + gauss(r) * sd[j] + gauss(r) * swing; if (v > best) { best = v; bk = a.key; } });
      wins[bk]++;
    }
    return (chanceCache[swing] = ranked.map((a, j) => ({ key: a.key, p: wins[a.key] / N, avg: a.avg, sd: sd[j] })));
  }
  // Two-way version for head-to-head match-ups: each side can swing by σ, so the lead swings by σ√2
  function h2hChance(a, b, swing) {
    const s = h2hSummary(a, b); if (!s) return null;
    const se = s.lc ? s.lc.se : 3;
    return phi((s.va - s.vb) / Math.sqrt(se * se + 2 * swing * swing));
  }

  return { weight, recencyW, sampleW, inAverage, used, totalW, average, ranked, single, undecAvg, listLead, h2hSummary, phi, ageDays, HALF_LIFE, WINDOW,
    avail, addedOn, averageAt, impact, updates, h2hUpdates, latestUpdate, chances, h2hChance, spread };
})();

/* ============================================================
   Rendering
   ============================================================ */
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtD = (s, o = { month: 'short', day: 'numeric', year: 'numeric' }) => new Date(s + 'T00:00:00').toLocaleDateString('en-PH', o);
  const range = p => {
    const a = new Date(p.start + 'T00:00:00'), b = new Date(p.end + 'T00:00:00');
    const sameM = a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();
    return sameM ? `${a.toLocaleDateString('en-PH', { month: 'short' })} ${a.getDate()}–${b.getDate()}, ${b.getFullYear()}`
      : `${a.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })} – ${b.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };
  const pct = (v, d = 1) => v == null ? '—' : (Math.round(v * 10 ** d) / 10 ** d).toFixed(d).replace(/\.0$/, '') + '%';
  const pts = v => Math.abs(v) < 0.05 ? '0.0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1);
  const C = k => EL_CANDS[k];
  const STATUS = { declared: ['Declared', 'st-dec'], out: ['Ruled out', 'st-out'], barred: ['Barred from office', 'st-out'], undeclared: ['Not declared', 'st-und'] };
  const links = src => (src || []).map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join(' · ');

  // ── Styles (uses FactsPH tokens from index.html) ──
  const css = `
  #el-panel{display:none;position:fixed;inset:0;background:var(--bg);z-index:150;overflow-y:auto;-webkit-overflow-scrolling:touch}
  #el-panel .el-wrap{max-width:430px;margin:0 auto;padding:0 0 120px}
  .el-head{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.97);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid var(--border);padding:14px 16px 0;padding-top:max(14px,env(safe-area-inset-top))}
  .el-top{display:flex;align-items:flex-start;justify-content:space-between}
  .el-title{font-family:var(--fh);font-size:calc(22px*var(--ts,1));font-weight:700;letter-spacing:-.2px}
  .el-title em{font-style:italic;font-weight:400;color:var(--gold)}
  .el-sub{font-size:calc(13px*var(--ts,1));color:var(--muted);font-style:italic;margin-top:2px}
  .el-x{background:none;border:none;font-size:calc(23px*var(--ts,1));cursor:pointer;color:var(--muted);padding:0 4px;line-height:1}
  .el-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:12px 0 10px}
  .el-tabs::-webkit-scrollbar{display:none}
  .el-tab{flex-shrink:0;min-height:40px;padding:6px 14px;border-radius:4px;font-size:calc(14px*var(--ts,1));font-weight:500;border:1px solid var(--border2);background:transparent;color:var(--muted);font-family:var(--fb);cursor:pointer}
  .el-tab.on{background:var(--gold);border-color:var(--gold);color:#ffffff;font-weight:600}
  .el-body{padding:14px 12px 0}
  .el-card{background:var(--s1);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:10px;box-shadow:0 1px 4px rgba(0,0,0,.06)}
  .el-lbl{font-size:calc(12px*var(--ts,1));font-weight:700;color:var(--muted);margin-bottom:10px}
  .el-h{font-family:var(--fh);font-size:calc(18px*var(--ts,1));font-weight:700;line-height:1.35;margin-bottom:6px}
  .el-p{font-size:calc(15px*var(--ts,1));line-height:1.65;color:var(--muted2)}
  .el-p+.el-p{margin-top:8px}
  .el-p a,.el-src a{color:var(--gold);text-decoration:none}
  .el-note{font-size:calc(13px*var(--ts,1));line-height:1.6;color:var(--muted2);padding:10px 12px;background:var(--gold-dim);border-radius:8px;border-left:3px solid var(--gold);margin-bottom:10px}
  .el-row{padding:11px 0;border-bottom:1px solid var(--border);cursor:pointer}
  .el-row:last-child{border-bottom:none}
  .el-rtop{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:6px}
  .el-name{font-size:calc(16px*var(--ts,1));font-weight:600;display:flex;align-items:center;gap:7px;flex-wrap:wrap}
  .el-sw{width:9px;height:9px;border-radius:50%;flex-shrink:0;display:inline-block}
  .el-num{font-family:var(--fh);font-size:calc(22px*var(--ts,1));font-weight:700;white-space:nowrap}
  .el-bar{height:7px;background:var(--s3);border-radius:4px;position:relative;overflow:visible}
  .el-fill{height:100%;border-radius:4px}
  .el-rng{position:absolute;top:-3px;height:13px;border-left:1.5px solid var(--muted);border-right:1.5px solid var(--muted);opacity:.55}
  .el-meta{font-size:calc(13px*var(--ts,1));color:var(--muted);margin-top:6px;display:flex;justify-content:space-between;gap:8px}
  .el-st{font-size:calc(12px*var(--ts,1));font-weight:700;padding:2px 6px;border-radius:3px}
  .st-dec{background:var(--gold-dim);color:var(--gold)}
  .st-out{background:rgba(176,48,48,.08);color:var(--red)}
  .st-und{background:var(--s2);color:var(--muted)}
  .el-parts{display:none;margin-top:10px;padding:10px;background:var(--s2);border-radius:8px}
  .el-row.open .el-parts{display:block}
  .el-part{display:grid;grid-template-columns:1fr 46px 52px;gap:6px;font-size:calc(13px*var(--ts,1));padding:4px 0;color:var(--muted2);align-items:center}
  .el-part b{font-weight:600;color:var(--text)}
  .el-wbar{height:4px;background:var(--gold);border-radius:2px;opacity:.6}
  .el-stat{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
  .el-stat div{background:var(--s2);border-radius:8px;padding:10px}
  .el-stat b{display:block;font-family:var(--fh);font-size:calc(20px*var(--ts,1))}
  .el-stat span{font-size:calc(12px*var(--ts,1));color:var(--muted);letter-spacing:.04em}
  .el-poll{background:var(--s1);border:1px solid var(--border);border-radius:12px;padding:13px 14px;margin-bottom:10px}
  .el-poll.out{opacity:.72}
  .el-ptop{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
  .el-pname{font-weight:700;font-size:calc(16px*var(--ts,1))}
  .el-pdate{font-size:calc(13px*var(--ts,1));color:var(--muted)}
  .el-disc{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:calc(12px*var(--ts,1));color:var(--muted2);margin:6px 0 10px}
  .el-disc .miss{color:var(--red)}
  .el-mini{display:grid;grid-template-columns:96px 1fr 40px;gap:6px;align-items:center;font-size:calc(13px*var(--ts,1));margin-bottom:4px}
  .el-mini .el-bar{height:6px}
  .el-flag{font-size:calc(13px*var(--ts,1));color:var(--muted2);margin-top:6px;padding-left:10px;border-left:2px solid var(--border2);line-height:1.5}
  .el-inc{font-size:calc(12px*var(--ts,1));font-weight:600;letter-spacing:.05em;margin-top:8px}
  .el-inc.y{color:var(--green)}.el-inc.n{color:var(--red)}
  .el-src{font-size:calc(13px*var(--ts,1));margin-top:6px}
  .el-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
  .el-chip{display:inline-flex;align-items:center;gap:5px;font-size:calc(13px*var(--ts,1));padding:4px 9px;border-radius:20px;border:1px solid var(--border2);background:var(--s1);cursor:pointer;font-family:var(--fb);color:var(--text)}
  .el-chip.off{opacity:.35}
  .el-h2h{margin:10px 0 4px;height:26px;display:flex;border-radius:6px;overflow:hidden;font-size:calc(13px*var(--ts,1));font-weight:700;color:#fff}
  .el-h2h div{display:flex;align-items:center;padding:0 8px;white-space:nowrap}
  .el-h2h .u{background:var(--s3);color:var(--muted2);justify-content:center}
  .el-tl{position:relative;padding-left:16px}
  .el-tl:before{content:'';position:absolute;left:4px;top:4px;bottom:4px;width:1px;background:var(--border2)}
  .el-tli{position:relative;padding:0 0 12px}
  .el-tli:before{content:'';position:absolute;left:-15px;top:4px;width:9px;height:9px;border-radius:50%;background:var(--gold)}
  .el-tli.f:before{background:var(--s1);border:1.5px solid var(--gold);width:6px;height:6px}
  .el-tli small{display:block;font-size:calc(12px*var(--ts,1));font-weight:600;color:var(--muted)}
  .el-tli span{font-size:calc(15px*var(--ts,1));line-height:1.5}
  .el-tli a{color:var(--gold);text-decoration:none;font-size:calc(13px*var(--ts,1))}
  .el-strip{position:relative;height:30px;margin:4px 0 2px}
  .el-strip .ax{position:absolute;left:0;right:0;top:14px;height:1px;background:var(--border2)}
  .el-strip .dot{position:absolute;top:8px;width:13px;height:13px;margin-left:-6.5px;border-radius:50%;border:2px solid var(--s1)}
  .el-strip .avg{position:absolute;top:3px;height:23px;width:2px;margin-left:-1px;background:var(--text)}
  .el-hs{display:grid;grid-template-columns:1fr 50px 50px 50px;gap:4px;font-size:calc(13px*var(--ts,1));padding:6px 0;border-bottom:1px solid var(--border)}
  .el-hs.h{font-size:calc(12px*var(--ts,1));font-weight:700;color:var(--muted)}
  .el-hs span:not(:first-child){text-align:right}
  .el-formula{font-family:ui-monospace,Menlo,monospace;font-size:calc(13px*var(--ts,1));background:var(--s2);padding:8px 10px;border-radius:6px;margin:8px 0;color:var(--text);overflow-x:auto}
  .el-newcard{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold-dim)}
  .el-upd{padding:10px 0;border-bottom:1px solid var(--border)} .el-upd:last-child{border-bottom:none;padding-bottom:0}
  .el-newtag{display:inline-block;background:var(--gold);color:#ffffff;font-size:calc(11px*var(--ts,1));font-weight:700;letter-spacing:.06em;padding:1px 6px;border-radius:3px;vertical-align:2px}
  .el-moves{display:flex;flex-direction:column;gap:3px;font-size:calc(14px*var(--ts,1));color:var(--muted2)}
  .el-moves .el-sw{margin-right:6px}
  .el-moves .up{color:var(--green);font-weight:600} .el-moves .dn{color:var(--red);font-weight:600} .el-moves .eq{color:var(--muted)}
  .el-log{padding:10px 0;border-bottom:1px solid var(--border)} .el-log:last-child{border-bottom:none}
  .el-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .el-seg button{min-height:44px;border:1px solid var(--border2);background:var(--s1);border-radius:8px;font-family:var(--fb);font-size:calc(14px*var(--ts,1));color:var(--muted2);cursor:pointer;padding:6px}
  .el-seg button.on{background:var(--gold);border-color:var(--gold);color:#ffffff;font-weight:600}
  .el-crow{padding:10px 0;border-bottom:1px solid var(--border)} .el-crow:last-of-type{border-bottom:none}
  svg.el-chart text{font-family:var(--fb);font-size:calc(12px*var(--ts,1));fill:var(--muted)}
  .el-sec{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:var(--s2);border:1px solid var(--border2);border-radius:10px;padding:4px;margin-top:12px}
  .el-sec button{min-height:44px;border:none;background:transparent;border-radius:7px;font-family:var(--fb);font-size:calc(15px*min(var(--ts,1),1.15));font-weight:600;color:var(--muted2);cursor:pointer}
  .el-sec button.on{background:var(--s1);color:var(--text);box-shadow:0 1px 3px rgba(0,0,0,.12)}
  .el-sec button .dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--red);margin-left:5px;vertical-align:2px}
  .sn-row{display:grid;grid-template-columns:28px 1fr auto;gap:8px;align-items:center;padding:9px 0;border-bottom:1px solid var(--border)}
  .sn-rank{font-family:var(--fh);font-weight:700;color:var(--muted);text-align:right;font-size:calc(15px*var(--ts,1))}
  .sn-name{font-size:calc(16px*var(--ts,1));font-weight:600;line-height:1.3}
  .sn-sub{font-size:calc(13px*var(--ts,1));color:var(--muted);margin-top:2px}
  .sn-bar{height:8px;background:var(--s3);border-radius:4px;margin-top:6px;position:relative}
  .sn-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:#5b5fc7}
  .sn-bar.out i{background:#a9a6c9}
  .sn-bar b{position:absolute;top:-3px;height:14px;border-left:1.5px solid var(--muted);border-right:1.5px solid var(--muted);opacity:.5}
  .sn-num{text-align:right;font-family:var(--fh);font-weight:700;font-size:calc(18px*var(--ts,1));white-space:nowrap}
  .sn-chance{font-family:var(--fb);font-weight:500;font-size:calc(12px*var(--ts,1));color:var(--muted2);display:block}
  .sn-cut{display:flex;align-items:center;gap:8px;margin:6px 0;font-size:calc(12px*var(--ts,1));font-weight:700;color:var(--gold)}
  .sn-cut:before,.sn-cut:after{content:'';flex:1;height:2px;background:var(--gold);opacity:.5}
  .tr-stage{font-family:var(--fh);font-size:calc(19px*var(--ts,1));font-weight:700;line-height:1.35;margin:4px 0 8px}
  .tr-seats{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;margin:10px 0 6px}
  .tr-seats span{aspect-ratio:1;border-radius:4px;background:var(--s3);border:1px solid var(--border2)}
  .tr-seats span.need{background:#2f6db5;border-color:#2f6db5}
  .tr-seats span.off{background:transparent;border-style:dashed}
  .tr-key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:calc(13px*var(--ts,1));color:var(--muted2)}
  .tr-key i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-1px;margin-right:5px;border:1px solid var(--border2)}
  .tr-op{margin:10px 0 4px}
  .tr-opbar{display:flex;height:30px;border-radius:6px;overflow:hidden;gap:2px;font-size:calc(13px*var(--ts,1));font-weight:700;color:#fff}
  .tr-opbar div{display:flex;align-items:center;justify-content:center;white-space:nowrap;min-width:0}
  .tr-opbar .cv{background:#2f6db5} .tr-opbar .aq{background:#b5562f} .tr-opbar .un{background:#e1e6ee;color:var(--muted2)}
  .tr-q{font-size:calc(16px*var(--ts,1));font-weight:600;line-height:1.4;margin:4px 0 8px}
  .tr-legend{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:calc(13px*var(--ts,1));color:var(--muted2);margin-top:6px}
  .tr-legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
  .tr-legend i.cv{background:#2f6db5} .tr-legend i.aq{background:#b5562f} .tr-legend i.un{background:#e1e6ee;border:1px solid var(--border2)}
  .tr-lead{font-size:calc(14px*var(--ts,1));font-weight:600;margin-top:6px}
  .tr-more{margin-top:6px;font-size:calc(14px*var(--ts,1));color:var(--muted2);line-height:1.55}
  .tr-more summary{cursor:pointer;font-weight:600;color:var(--text);min-height:36px;display:flex;align-items:center}
  .tr-hr{border:none;border-top:1px solid var(--border);margin:14px 0}
  .tr-big{font-size:calc(24px*var(--ts,1));font-weight:800;letter-spacing:-.3px;margin:2px 0 6px}
  .ev .el-h{margin-bottom:10px}
  .ev-col{border-left:4px solid var(--border2);padding:2px 0 2px 12px;margin:0 0 12px}
  .ev-col p{font-size:calc(15px*var(--ts,1));line-height:1.6;color:var(--muted2)}
  .ev-col p+p{margin-top:6px}
  .ev-col.pr{border-color:#2f6db5} .ev-col.df{border-color:#b5562f} .ev-col.rc{border-color:var(--sun)}
  .ev-who{font-size:calc(14px*var(--ts,1));font-weight:800;color:var(--text);margin-bottom:4px}
  .tr-next{background:var(--gold-dim);border-radius:10px;padding:10px 12px;margin-top:10px;font-size:calc(15px*var(--ts,1));line-height:1.5}
  .tr-next div+div{margin-top:4px}
  .tr-jump{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
  .tr-jump button{flex:1;min-height:46px;border-radius:999px;border:2px solid var(--text);background:#fff;color:var(--text);font-family:var(--fb);font-weight:700;font-size:calc(15px*var(--ts,1));cursor:pointer}
  .tr-charge{padding:8px 0;border-bottom:1px solid var(--border)}
  .tr-charge b{font-size:calc(16px*var(--ts,1))}
  .tr-charge p{font-size:calc(15px*var(--ts,1));line-height:1.55;color:var(--muted2);margin-top:2px}
  .tr-nums{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .tr-nums div{background:var(--s2);border-radius:10px;padding:10px}
  .tr-nums b{display:block;font-size:calc(22px*var(--ts,1));font-weight:800}
  .tr-nums span{font-size:calc(13px*var(--ts,1));color:var(--muted2);line-height:1.4}
  .tr-log summary{cursor:pointer;font-weight:700;min-height:40px;display:flex;align-items:center}
  .el-tabs.wrap{flex-wrap:wrap;overflow:visible}
  .el-head{position:relative}
  /* civic look */
  .el-head{background:rgba(255,255,255,.97)}
  .el-title{font-weight:800;letter-spacing:-.4px;font-size:calc(24px*var(--ts,1))}
  .el-title em{font-style:normal;font-weight:800;color:var(--text)}
  .el-sub{font-style:normal}
  .el-sec{background:var(--s2);border-color:var(--border);border-radius:16px;grid-template-columns:1fr 1fr}
  .el-sec button{border-radius:12px;color:var(--muted2)}
  .el-sec button.on{background:var(--text);color:#fff;box-shadow:inset 0 -3px 0 var(--sun)}
  .el-tab{border-radius:999px;color:var(--text);font-weight:600}
  .el-tab.on{background:#fff;color:var(--text);border-color:var(--text);box-shadow:inset 0 -3px 0 var(--sun)}
  .el-card{box-shadow:none;border-radius:14px}
  .el-lbl{font-size:calc(15px*var(--ts,1));font-weight:700;color:var(--text);letter-spacing:0;margin-bottom:8px}
  .el-h{font-weight:700;font-size:calc(19px*var(--ts,1))}
  .el-p a,.el-src a{color:var(--text);text-decoration:underline;text-decoration-color:var(--border2);text-underline-offset:3px}
  .el-note{background:var(--gold-dim);border-left:4px solid var(--sun);color:var(--text)}
  .el-st{letter-spacing:0;border-radius:999px}
  .el-tli small{letter-spacing:0;font-weight:700;color:var(--text)}
  .el-hs.h{letter-spacing:0}
  .sn-cut{color:var(--text);letter-spacing:0;font-size:calc(13px*var(--ts,1))}
  .sn-cut:before,.sn-cut:after{background:var(--sun);opacity:1;height:3px;border-radius:2px}
  .sn-rank,.sn-num,.tr-stage{font-family:var(--fh)}
  .sn-num{font-weight:800}
  .tr-stage{font-weight:800;letter-spacing:-.2px}
  .tr-opbar .un{background:#e1e6ee}
  `;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  const panel = document.createElement('div');
  panel.id = 'el-panel';
  panel.innerHTML = `<div class="el-wrap">
    <div class="el-head">
      <div class="el-top">
        <div><div class="el-title">2028 race and trials</div>
        <div class="el-sub" id="el-sub"></div></div>
        <button class="el-x" aria-label="Close" onclick="showView('brief')">✕</button>
      </div>
      <div class="el-sec" id="el-sec" role="tablist" aria-label="Section"></div>
      <div class="el-tabs" id="el-tabs"></div>
    </div>
    <div class="el-body" id="el-body"></div>
  </div>`;
  document.body.appendChild(panel);

  const TABS = [['overview', 'Overview'], ['chances', 'Chances'], ['trend', 'Progress'], ['h2h', 'Head-to-head'], ['polls', 'All surveys'], ['pollsters', 'Pollsters'], ['method', 'Method']];
  let cur = 'overview';
  const hidden = new Set();
  const DAYMS = 864e5;
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

  // How much can the race still change before election day? (σ, in percentage points)
  const SWINGS = [
    { k: 0,  label: 'If the vote were today', note: 'Only the uncertainty in today’s surveys. Assumes nothing changes before election day.' },
    { k: 8,  label: 'Small changes', note: 'Each candidate’s share could plausibly move about 8 points either way by election day.' },
    { k: 15, label: 'Moderate changes', note: 'About 15 points either way. Still smaller than what happened in 2016 and 2022.' },
    { k: 25, label: 'Like 2016 & 2022', note: 'About 25 points either way, the size of the late swings in the last two elections (see below).' },
  ];
  let swing = (() => { const v = +store.get('factsph-swing'); return SWINGS.some(x => x.k === v) && store.get('factsph-swing') != null ? v : 25; })();
  const PLAIN = k => C(k).name.split(' ').pop();
  const lastSeen = () => store.get('factsph-el-seen') || '';
  const isNew = p => new Date(EL.addedOn(p)).toISOString().slice(0, 10) > lastSeen();

  const SECTIONS = [['president', 'President'], ['senate', 'Senate'], ['trial', 'VP trial'], ['icc', 'Duterte at ICC']];
  // Sub-tabs inside Senate and the two trials
  const SUBTABS = {
    senate: [['magic', 'Magic 12'], ['surveys', 'The surveys'], ['how', 'How it works']],
    trial: [['stand', 'Where it stands'], ['evidence', 'The evidence'], ['opinion', 'Public opinion'], ['timeline', 'Timeline']],
    icc: [['stand', 'Where it stands'], ['evidence', 'The evidence'], ['opinion', 'Public opinion'], ['timeline', 'Timeline']],
  };
  const sub = { senate: 'magic', trial: 'stand', icc: 'stand' };
  try { Object.assign(sub, JSON.parse(store.get('factsph-el-sub') || '{}')); } catch (e) {}
  let section = (() => { const v = store.get('factsph-el-section'); return SECTIONS.some(x => x[0] === v) ? v : 'president'; })();
  const SUBS = {
    president: 'Presidential surveys, pooled and explained',
    senate: 'Senate surveys: who is in the Magic 12',
    trial: 'The Senate impeachment trial of VP Sara Duterte',
    icc: 'Former President Rodrigo Duterte’s trial at the International Criminal Court',
  };
  const senNew = () => ELS.latest && (Date.now() - ELS.addedOn(ELS.latest)) / DAYMS <= 14 && new Date(ELS.addedOn(ELS.latest)).toISOString().slice(0, 10) > (store.get('factsph-sen-seen') || '');
  function tabs() {
    $('#el-sub').textContent = `${SUBS[section]} · data as of ${fmtD(EL_AS_OF)}`;
    $('#el-sec').innerHTML = SECTIONS.map(([k, l]) => `<button role="tab" aria-selected="${k === section}" class="${k === section ? 'on' : ''}" onclick="FactsElections.section('${k}')">${l}${k === 'senate' && senNew() ? '<span class="dot" aria-label="new"></span>' : ''}</button>`).join('');
    $('#el-tabs').classList.toggle('wrap', section !== 'president');
    $('#el-tabs').innerHTML = section === 'president'
      ? TABS.map(([k, l]) => `<button class="el-tab${k === cur ? ' on' : ''}" onclick="FactsElections.go('${k}')">${l}</button>`).join('')
      : SUBTABS[section].map(([k, l]) => `<button class="el-tab${k === sub[section] ? ' on' : ''}" onclick="FactsElections.sub('${k}')">${l}</button>`).join('');
  }

  // ── Overview ──
  function overview() {
    const r = EL.ranked, top = r[0], lc = EL.listLead;
    const outs = r.slice(1, 3).filter(a => C(a.key).status === 'out').map(a => C(a.key).name);
    const max = Math.max(...r.map(a => a.max), 1);
    const rows = r.map((a, i) => {
      const c = C(a.key), [sl, sc] = STATUS[c.status];
      const parts = a.parts.sort((x, y) => y.share - x.share).map(({ p, v, share }) =>
        `<div class="el-part"><span><b>${esc(p.pollster)}</b> · ${range(p)}</span><span style="text-align:right">${pct(v)}</span><span><div class="el-wbar" style="width:${Math.max(4, share * 100)}%"></div><div style="font-size:calc(12px*var(--ts,1));color:var(--muted)">${Math.round(share * 100)}% wt</div></span></div>`).join('');
      return `<div class="el-row" onclick="this.classList.toggle('open')">
        <div class="el-rtop"><div class="el-name"><span class="el-sw" style="background:${c.color}"></span>${esc(c.name)} <span class="el-st ${sc}">${sl}</span></div>
        <div class="el-num">${pct(a.avg)}</div></div>
        <div class="el-bar"><div class="el-fill" style="width:${a.avg / max * 100}%;background:${c.color}"></div>
          ${a.polls > 1 ? `<div class="el-rng" style="left:${a.min / max * 100}%;width:${(a.max - a.min) / max * 100}%"></div>` : ''}</div>
        <div class="el-meta"><span>Range ${pct(a.min)}–${pct(a.max)}</span><span>in ${a.polls} of ${a.of} surveys · tap for breakdown</span></div>
        ${c.note ? `<div class="el-flag" style="margin-top:8px">${esc(c.note)} <span class="el-src">${links(c.src)}</span></div>` : ''}
        <div class="el-parts"><div class="el-lbl" style="margin-bottom:6px">Where ${pct(a.avg)} comes from</div>${parts}</div>
      </div>`;
    }).join('');

    const conf = lc ? (lc.conf > .99 ? 'over 99%' : Math.round(lc.conf * 100) + '%') : '—';
    const h = EL.h2hSummary('sara', 'leni');
    const ch = EL.chances(swing).slice().sort((a, b) => b.p - a.p);
    return `${whatsNew()}
      <div class="el-card">
        <div class="el-lbl">The picture right now</div>
        <div class="el-h">${esc(C(top.key).name)} leads the poll average by ${lc ? lc.lead.toFixed(1) : '—'} points.</div>
        <p class="el-p">${C(top.key).status === 'barred' ? `${esc(C(top.key).name)} was convicted by the Senate impeachment court on December 17, 2026 and is barred from public office, so she cannot run unless that is overturned. Every survey below was taken before the verdict. ` : ''}${outs.length ? `But the next ${outs.length === 2 ? 'two names' : 'name'} in the surveys, ${outs.join(' and ')}, ${outs.length === 2 ? 'have both' : 'has'} publicly ruled out running. Pollsters keep asking about them, so their numbers measure goodwill more than a real race.` : ''}
        The field becomes official only when candidates file in October 2027.</p>
        <div class="el-stat">
          <div><b>${EL.used.length}</b><span>surveys in the average (last 12 months)</span></div>
          <div><b>${pct(EL.undecAvg)}</b><span>average undecided / none</span></div>
          <div onclick="FactsElections.go('chances')" style="cursor:pointer"><b>${chanceTxt(ch[0].p)}</b><span>${esc(PLAIN(ch[0].key))}’s chance of finishing first (${esc(SWINGS.find(x => x.k === swing).label.toLowerCase())}) · see Chances ›</span></div>
          <div><b>${h ? pct(h.va, 0) + '–' + pct(h.vb, 0) : '—'}</b><span>Duterte vs Robredo, head-to-head avg</span></div>
        </div>
      </div>
      <div class="el-card"><div class="el-lbl">Weighted polling average · list questions</div>${rows}
        ${EL.single.length ? `<div class="el-meta" style="margin-top:10px;display:block">Asked about in only one survey, so not averaged: ${EL.single.map(a => `${esc(C(a.key).name)} ${pct(a.avg)} (${esc(a.parts[0].p.pollster)}, ${fmtD(a.parts[0].p.end, { month: 'short', year: 'numeric' })})`).join('; ')}.</div>` : ''}</div>
      <div class="el-note">This is a snapshot of preferences ${Math.round((Date.parse('2028-05-08') - Date.parse(EL_AS_OF)) / 864e5 / 30.4)} months before election day, not a forecast. In mid-2015, Grace Poe led most surveys for the 2016 race; Rodrigo Duterte, who hadn't declared yet, won.</div>
      <div class="el-card"><div class="el-lbl">Key dates</div><div class="el-tl">${EL_TIMELINE.map(t =>
        `<div class="el-tli${t.future ? ' f' : ''}"><small>${fmtD(t.date)}</small><span>${esc(t.text)}</span> <a href="${esc(t.src)}" target="_blank" rel="noopener">source ↗</a></div>`).join('')}</div></div>`;
  }

  const chanceTxt = p => p >= 0.995 ? 'over 99%' : p < 0.005 ? 'under 1%' : Math.round(p * 100) + '%';
  const mv = (a, b) => a == null || b == null ? '' : `${pct(a)} → ${pct(b)} <span class="${b - a >= 0.05 ? 'up' : b - a <= -0.05 ? 'dn' : 'eq'}">(${pts(b - a)})</span>`;

  // ── What's new: surveys added in the last 30 days, and what each did to the average ──
  function whatsNew() {
    const keys = EL.ranked.slice(0, 3).map(a => a.key);
    const within = x => (Date.now() - EL.addedOn(x)) / DAYMS <= 30;
    const items = [...EL.updates.filter(within).slice(0, 3), ...EL.h2hUpdates.filter(within).slice(0, 2)]
      .sort((a, b) => EL.addedOn(b) - EL.addedOn(a)).slice(0, 4);
    if (!items.length) return '';
    const added = x => `Added ${fmtD(new Date(EL.addedOn(x)).toISOString().slice(0, 10), { month: 'short', day: 'numeric' })}`;
    const row = x => {
      if (x.va != null) {   // one-on-one match-up
        const s = EL.h2hSummary(x.a, x.b);
        const prev = s && s.rows.filter(r => r !== x && r.pollster === x.pollster)[0];
        return `<div class="el-upd">
          <div class="el-ptop"><span class="el-pname">${isNew(x) ? '<span class="el-newtag">NEW</span> ' : ''}${esc(x.pollster)} · one-on-one</span><span class="el-pdate">${range(x)}</span></div>
          <div class="el-p" style="margin:4px 0 6px"><b>${esc(PLAIN(x.a))} ${pct(x.va, 0)} vs ${esc(PLAIN(x.b))} ${pct(x.vb, 0)}</b>${prev ? ` <span style="color:var(--muted)">(${esc(x.pollster)}’s previous round: ${prev.va}–${prev.vb})</span>` : ''}</div>
          ${s ? `<div class="el-moves"><div>One-on-one average now: ${esc(PLAIN(x.a))} ${pct(s.va, 0)} – ${esc(PLAIN(x.b))} ${pct(s.vb, 0)}</div></div>` : ''}
          ${x.note ? `<div class="el-meta" style="display:block;margin-top:4px">${esc(x.note)}</div>` : ''}
          <div class="el-meta" style="display:block;margin-top:4px">${added(x)} · <a href="#" onclick="FactsElections.go('h2h');return false" style="color:var(--gold)">all match-ups ›</a></div>
        </div>`;
      }
      const p = x, im = EL.impact(p, keys), inc = EL.inAverage(p);
      const top = Object.entries(p.r).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${esc(C(k) ? PLAIN(k) : k)} ${pct(v)}`).join(' · ');
      return `<div class="el-upd">
        <div class="el-ptop"><span class="el-pname">${isNew(p) ? '<span class="el-newtag">NEW</span> ' : ''}${esc(p.pollster)}</span><span class="el-pdate">${range(p)}</span></div>
        <div class="el-p" style="margin:4px 0 6px"><b>${top}${p.other && Object.keys(p.r).length < 2 ? ' · ' + esc(p.other) : ''}</b></div>
        ${inc.ok ? `<div class="el-meta" style="display:block;margin:0 0 4px">Weight in today’s average: <b>${Math.round(im.weightNow * 100)}%</b> of all surveys</div>
        <div class="el-moves">${im.today.map(m => `<div><span class="el-sw" style="background:${C(m.key).color}"></span>${esc(PLAIN(m.key))}: average ${mv(m.without, m.with)}</div>`).join('')}</div>`
        : `<div class="el-flag">Not counted in the average: ${esc(inc.why)}</div>`}
        <div class="el-meta" style="display:block;margin-top:4px">${added(p)} · <a href="#" onclick="FactsElections.go('polls');return false" style="color:var(--gold)">full details ›</a></div>
      </div>`;
    };
    return `<div class="el-card el-newcard"><div class="el-lbl">What’s new · latest surveys</div>${items.map(row).join('')}</div>`;
  }

  // ── Chances of finishing first ──
  function chancesView() {
    const res = EL.chances(swing).slice().sort((a, b) => b.p - a.p);
    const S = SWINGS.find(x => x.k === swing);
    const rows = res.map(r => {
      const c = C(r.key), [sl, sc] = STATUS[c.status];
      return `<div class="el-crow">
        <div class="el-rtop"><div class="el-name"><span class="el-sw" style="background:${c.color}"></span>${esc(c.name)} <span class="el-st ${sc}">${sl}</span></div><div class="el-num">${chanceTxt(r.p)}</div></div>
        <div class="el-bar"><div class="el-fill" style="width:${Math.max(r.p * 100, 0.6)}%;background:${c.color}"></div></div>
        <div class="el-meta"><span>Poll average ${pct(r.avg)}</span><span>surveys disagree by ±${r.sd.toFixed(1)}</span></div>
      </div>`;
    }).join('');
    const hh = [['sara', 'leni'], ['sara', 'risa']].map(([a, b]) => { const p = EL.h2hChance(a, b, swing); return p == null ? '' :
      `<div class="el-hs"><span>${esc(PLAIN(a))} vs ${esc(PLAIN(b))}</span><span></span><span>${esc(PLAIN(a))}</span><span><b>${chanceTxt(p)}</b></span></div>`; }).join('');
    return `<div class="el-card">
      <div class="el-lbl">Chance of finishing first</div>
      <div class="el-seg" role="group" aria-label="How much can the race change">${SWINGS.map(x => `<button class="${x.k === swing ? 'on' : ''}" onclick="FactsElections.swing(${x.k})">${esc(x.label)}</button>`).join('')}</div>
      <p class="el-p" style="margin:8px 0 10px">${esc(S.note)}</p>
      ${res.some(r => C(r.key).status === 'barred') ? `<div class="el-flag" style="margin-bottom:8px">${res.filter(r => C(r.key).status === 'barred').map(r => esc(C(r.key).name)).join(', ')} is barred from public office after the December 17, 2026 impeachment conviction. These chances use surveys taken before the verdict.</div>` : ''}
      ${rows}
      <div class="el-meta" style="display:block;margin-top:8px">Based on 20,000 simulated elections using the poll averages. Candidates asked about in only one survey are left out.</div>
    </div>
    <div class="el-card"><div class="el-lbl">One-on-one match-ups · same assumption</div>
      <div class="el-hs h"><span>Match-up</span><span></span><span>Chance for</span><span></span></div>${hh}
      <p class="el-p" style="margin-top:8px">From the head-to-head surveys, where voters choose between only two names.</p></div>
    <div class="el-note"><b>Read this before trusting any percentage.</b> Robredo and Tulfo have said they won’t run, and no one has filed yet; that happens in October 2027. Sara Duterte’s impeachment trial is ongoing, and a conviction would bar her from running. None of this is in the numbers above.</div>
    <div class="el-card"><div class="el-lbl">Why the swing matters so much</div>
      <p class="el-p">In the last two elections, the leader eight months out did not win:</p>
      <p class="el-p"><b>2016:</b> In September 2015, Pulse Asia had Grace Poe ahead at 26% and Rodrigo Duterte at 16%. Duterte won with 39%, a 23-point rise. <span class="el-src"><a href="https://newsinfo.inquirer.net/725880/poe-leads-pulse-asia-poll-roxas-binay-duterte-tied-in-2nd-place" target="_blank" rel="noopener">Inquirer ↗</a> · <a href="https://en.wikipedia.org/wiki/2016_Philippine_presidential_election" target="_blank" rel="noopener">results ↗</a></span></p>
      <p class="el-p"><b>2022:</b> In September 2021, Pulse Asia had Sara Duterte ahead at 20%, Bongbong Marcos at 15% and Leni Robredo at 8%. Sara Duterte ran for vice president instead; Marcos won with 58.8%, a 44-point rise, and Robredo got 27.9%. <span class="el-src"><a href="https://en.wikipedia.org/wiki/Opinion_polling_for_the_2022_Philippine_presidential_election" target="_blank" rel="noopener">polls & results ↗</a></span></p>
      <p class="el-p">That is why “Like 2016 & 2022” is the default here. Today we are ${Math.round((Date.parse('2028-05-08') - Date.parse(EL_AS_OF)) / DAYMS / 30.4)} months out, even earlier than those comparisons.</p></div>`;
  }

  // ── Head-to-head ──
  function h2h() {
    const pairs = [['sara', 'leni'], ['sara', 'risa'], ['sara', 'tulfo'], ['sara', 'bam']];
    return `<div class="el-note">Head-to-head questions ask voters to pick between just two names. They show how support might consolidate if the race narrows, which a 10-name list can't.</div>` +
      pairs.map(([a, b]) => {
        const s = EL.h2hSummary(a, b); if (!s) return '';
        const A = C(a), B = C(b), lc = s.lc;
        const und = Math.max(0, 100 - s.va - s.vb);
        const rows = s.rows.map(hh => {
          const se = 100 * Math.sqrt(((hh.va + hh.vb) / 100 - ((hh.va - hh.vb) / 100) ** 2) / hh.n);
          const clear = Math.abs(hh.va - hh.vb) > 1.96 * se;
          return `<div class="el-hs"><span><b>${esc(hh.pollster)}</b> · ${range(hh)}${hh.sponsor ? `<br><span style="color:var(--red);font-size:calc(12px*var(--ts,1))">Commissioned: ${esc(hh.sponsor)}</span>` : ''}<br><span class="el-src">${links(hh.src)}</span></span>
            <span>${hh.va}</span><span>${hh.vb}</span><span style="color:${clear ? 'var(--text)' : 'var(--red)'}">${hh.va === hh.vb ? 'tie' : pts(hh.va - hh.vb)}${clear ? '' : '*'}</span></div>`;
        }).join('');
        return `<div class="el-card">
          <div class="el-lbl">${esc(A.name)} vs ${esc(B.name)} · ${s.rows.length} survey${s.rows.length > 1 ? 's' : ''}</div>
          <div class="el-h2h"><div style="width:${s.va}%;background:${A.color}">${pct(s.va, 0)}</div><div class="u" style="width:${und}%">${und >= 6 ? pct(und, 0) : ''}</div><div style="width:${s.vb}%;background:${B.color};justify-content:flex-end">${pct(s.vb, 0)}</div></div>
          <div class="el-meta" style="margin:0 0 8px"><span>${esc(A.name)}</span><span>undecided</span><span>${esc(B.name)}</span></div>
          ${lc ? `<p class="el-p">Average lead <b>${pts(lc.lead)}</b> points, plausible range ${pts(lc.lo)} to ${pts(lc.hi)}. Confidence ${esc(A.name.split(' ')[1] || A.name)} is ahead in this match-up today: <b>${lc.conf > .99 ? 'over 99%' : Math.round(lc.conf * 100) + '%'}</b>.</p>`
          : `<p class="el-p">Only one survey has asked this match-up, so there's no average yet.</p>`}
          ${B.status === 'out' ? `<div class="el-flag">${esc(B.name)} has ruled out running; this match-up is hypothetical.</div>` : ''}
          <div style="margin-top:10px"><div class="el-hs h"><span>Survey</span><span>${esc(A.name.split(' ').pop())}</span><span>${esc(B.name.split(' ').pop())}</span><span>Lead</span></div>${rows}</div>
          ${s.rows.some(hh => Math.abs(hh.va - hh.vb) <= 1.96 * 100 * Math.sqrt(((hh.va + hh.vb) / 100 - ((hh.va - hh.vb) / 100) ** 2) / hh.n)) ? '<div class="el-meta">* within that survey\'s margin of error: a statistical tie</div>' : ''}
        </div>`;
      }).join('');
  }

  // ── All surveys ──
  function polls() {
    return `<div class="el-note">The Fair Election Act (RA 9006) requires published election surveys to disclose who commissioned and conducted them, when, how, how many people were asked, and the margin of error. Every card below shows those fields; anything a survey didn't report is marked in red.</div>` +
      EL_POLLS.map(p => {
        const inc = EL.inAverage(p);
        const share = inc.ok ? EL.weight(p) / EL.totalW : 0;
        const res = Object.entries(p.r).sort((a, b) => b[1] - a[1]).map(([k, v]) => {
          const c = C(k);
          return `<div class="el-mini"><span>${esc(c ? c.name : k)}</span><div class="el-bar"><div class="el-fill" style="width:${v / 60 * 100}%;background:${c ? c.color : 'var(--muted)'}"></div></div><span style="text-align:right;font-weight:600">${pct(v)}</span></div>`;
        }).join('');
        const miss = t => `<span class="miss">${t}: not reported</span>`;
        return `<div class="el-poll${inc.ok ? '' : ' out'}">
          <div class="el-ptop"><span class="el-pname">${esc(p.pollster)}</span><span class="el-pdate">${range(p)}</span></div>
          <div class="el-disc">
            ${p.n ? `<span>n = ${p.n.toLocaleString()}</span>` : miss('Sample')}
            ${p.moe ? `<span>±${p.moe} pts</span>` : miss('Margin of error')}
            ${p.method && p.method !== 'Not stated' ? `<span>${esc(p.method)}</span>` : miss('Method')}
            ${p.sponsor ? `<span style="color:var(--red);font-weight:600">Commissioned: ${esc(p.sponsor)}</span>` : p.indep ? '<span>Not commissioned</span>' : miss('Sponsor')}
            ${p.released ? `<span>Released ${fmtD(p.released, { month: 'short', day: 'numeric' })}</span>` : ''}
          </div>
          ${res}
          ${p.other ? `<div class="el-meta" style="margin-top:2px"><span>Others: ${esc(p.other)}</span></div>` : ''}
          <div class="el-meta" style="margin-top:2px"><span>Undecided / none: ${p.undec == null ? 'not reported' : pct(p.undec)}</span><span>${esc(p.q || '')}</span></div>
          ${(p.flags || []).map(f => `<div class="el-flag">⚠ ${esc(f)}</div>`).join('')}
          <div class="el-inc ${inc.ok ? 'y' : 'n'}">${inc.ok ? `✓ In the average · ${Math.round(share * 100)}% of total weight` : `✕ Not in the average · ${esc(inc.why)}`}</div>
          <div class="el-src">${links(p.src)}</div>
        </div>`;
      }).join('');
  }

  // ── Progress: the average as it stood on each date, and what each survey did to it ──
  function trend() {
    const keys = ['sara', 'leni', 'tulfo'];
    const t0 = Date.parse('2024-01-01'), t1 = Date.parse(EL_AS_OF);
    const W = 360, H = 230, L = 26, R = 8, T = 10, B = 22;
    const x = t => L + (t - t0) / (t1 - t0) * (W - L - R), y = v => T + (1 - v / 60) * (H - T - B);
    const mid = p => (Date.parse(p.start) + Date.parse(p.end)) / 2;
    let g = '';
    [0, 10, 20, 30, 40, 50, 60].forEach(v => g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--border)" stroke-width="${v ? .6 : 1}"/><text x="${L - 4}" y="${y(v) + 3}" text-anchor="end">${v}</text>`);
    ['2025', '2026'].forEach(yr => { const t = Date.parse(yr + '-01-01'); g += `<line x1="${x(t)}" x2="${x(t)}" y1="${T}" y2="${H - B}" stroke="var(--border)" stroke-width=".6" stroke-dasharray="2 3"/><text x="${x(t)}" y="${H - 8}" text-anchor="middle">${yr}</text>`; });
    g += `<text x="${x(t0) + 2}" y="${H - 8}">2024</text>`;
    keys.filter(k => !hidden.has(k)).forEach(k => {
      const c = C(k);
      // step through time weekly; the average only changes when a new survey comes out (and slowly as weights age)
      let path = '', pen = false;
      for (let t = t0; t <= t1 + 1; t += 7 * DAYMS) {
        const v = EL.averageAt(k, Math.min(t, t1));
        if (v == null) { pen = false; continue; }
        path += (pen ? 'L' : 'M') + x(Math.min(t, t1)).toFixed(1) + ',' + y(v).toFixed(1); pen = true;
      }
      g += `<path d="${path}" fill="none" stroke="${c.color}" stroke-width="2.6" stroke-linejoin="round" opacity=".95"/>`;
      EL_POLLS.filter(p => p.include !== false && p.r[k] != null && mid(p) >= t0).forEach(p =>
        g += `<circle cx="${x(mid(p)).toFixed(1)}" cy="${y(p.r[k]).toFixed(1)}" r="2.6" fill="${c.color}" fill-opacity=".25" stroke="${c.color}" stroke-opacity=".6" stroke-width=".8"><title>${esc(c.name)} ${p.r[k]}% · ${esc(p.pollster)} · ${range(p)}</title></circle>`);
    });
    const chips = keys.map(k => `<button class="el-chip${hidden.has(k) ? ' off' : ''}" onclick="FactsElections.toggle('${k}')"><span class="el-sw" style="background:${C(k).color}"></span>${esc(C(k).name)}</button>`).join('');

    // Change log: every survey in the 12-month window, newest first
    const log = EL_POLLS.filter(p => p.include !== false && (Date.parse(EL_AS_OF) - EL.avail(p)) / DAYMS <= 400)
      .sort((a, b) => EL.avail(b) - EL.avail(a)).map(p => {
        const im = EL.impact(p, keys);
        return `<div class="el-log">
          <div class="el-ptop"><span class="el-pname">${esc(p.pollster)}</span><span class="el-pdate">out ${fmtD(new Date(im.when).toISOString().slice(0, 10), { month: 'short', day: 'numeric', year: 'numeric' })}</span></div>
          <div class="el-meta" style="display:block;margin:2px 0 4px">Weight when it came out: <b>${Math.round(im.weightThen * 100)}%</b> · today: <b>${Math.round(im.weightNow * 100)}%</b> <span style="color:var(--muted)">(newer surveys take over as it ages)</span></div>
          <div class="el-moves">${im.moves.map(m => `<div><span class="el-sw" style="background:${C(m.key).color}"></span>${esc(PLAIN(m.key))} ${pct(p.r[m.key])} → average ${m.before == null ? `starts at ${pct(m.after)}` : mv(m.before, m.after)}</div>`).join('')}</div>
        </div>`;
      }).join('');

    const now = keys.map(k => ({ k, v: EL.averageAt(k, Date.parse(EL_AS_OF)), v3: EL.averageAt(k, Date.parse(EL_AS_OF) - 90 * DAYMS), v12: EL.averageAt(k, Date.parse(EL_AS_OF) - 365 * DAYMS) }));
    return `<div class="el-card"><div class="el-lbl">The poll average over time</div>
      <div class="el-chips">${chips}</div>
      <svg class="el-chart" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Poll average over time">${g}</svg>
      <p class="el-p" style="margin-top:6px">Lines show the weighted average as it stood on each date, using only surveys public by then. Faint dots are individual surveys.</p>
      <div style="margin-top:8px"><div class="el-hs h"><span>Average</span><span>now</span><span>3 mo ago</span><span>1 yr ago</span></div>
      ${now.map(n => `<div class="el-hs"><span><span class="el-sw" style="background:${C(n.k).color}"></span> ${esc(C(n.k).name)}</span><span><b>${pct(n.v)}</b></span><span>${pct(n.v3)}</span><span>${pct(n.v12)}</span></div>`).join('')}</div></div>
      <div class="el-card"><div class="el-lbl">What each survey did to the average</div>
      <p class="el-p" style="margin-bottom:8px">Newest first. Each row shows that survey's numbers and how the average moved the day it came out.</p>${log}</div>
      <div class="el-card"><div class="el-lbl">What changed</div>
      <p class="el-p">In 2024, Raffy Tulfo twice matched or edged Sara Duterte (Pulse Asia, March: 35% vs 34%; WR Numero, September: tied at 24%). Since 2025 Duterte has led every survey, and Robredo has overtaken Tulfo for second in most 2026 rounds.</p>
      <p class="el-p">Duterte's numbers also depend heavily on the list: 33% on OCTA's 26-name list vs 50% on Pulse Asia's shorter list in September 2026.</p></div>`;
  }

  // ── Pollsters / divergence ──
  function pollsters() {
    const keys = ['sara', 'leni', 'tulfo'];
    const PC = { 'Pulse Asia': '#1a5eb8', 'WR Numero': '#c26a1f', 'OCTA Research': '#2a7a48', 'Tangere': '#b03070', 'Momentum Research': '#6040a0' };
    const ps = EL.used;
    const strips = keys.map(k => {
      const a = EL.average(k); if (!a) return '';
      const dots = a.parts.map(({ p, v }) => `<div class="dot" style="left:${v / 60 * 100}%;background:${PC[p.pollster] || 'var(--muted)'}" title="${esc(p.pollster)} ${v}%"></div>`).join('');
      return `<div style="margin-bottom:12px"><div class="el-rtop" style="margin-bottom:0"><span class="el-name"><span class="el-sw" style="background:${C(k).color}"></span>${esc(C(k).name)}</span><span style="font-size:calc(13px*var(--ts,1));color:var(--muted)">spread ${(a.max - a.min).toFixed(1)} pts</span></div>
        <div class="el-strip"><div class="ax"></div><div class="avg" style="left:${a.avg / 60 * 100}%"></div>${dots}</div>
        <div class="el-meta" style="margin-top:0"><span>0%</span><span>avg ${pct(a.avg)}</span><span>60%</span></div></div>`;
    }).join('');
    const legend = Object.entries(PC).filter(([n]) => ps.some(p => p.pollster === n)).map(([n, c]) => `<span class="el-chip" style="cursor:default"><span class="el-sw" style="background:${c}"></span>${n}</span>`).join('');

    // House effect: each pollster's average gap from the overall average
    const avgs = Object.fromEntries(keys.map(k => [k, EL.average(k)?.avg]));
    const names = [...new Set(ps.map(p => p.pollster))];
    const house = names.map(n => {
      const mine = ps.filter(p => p.pollster === n);
      const dev = k => { const v = mine.filter(p => p.r[k] != null).map(p => p.r[k] - avgs[k]); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
      return `<div class="el-hs"><span><b>${esc(n)}</b> · ${mine.length} survey${mine.length > 1 ? 's' : ''}</span>${keys.map(k => { const d = dev(k); return `<span>${d == null ? '—' : pts(d)}</span>`; }).join('')}</div>`;
    }).join('');

    return `<div class="el-card"><div class="el-lbl">How far apart the pollsters are</div>
      <div class="el-chips">${legend}</div>${strips}
      <p class="el-p">Black tick = weighted average. A wide spread means the method matters as much as the voters.</p></div>
      <div class="el-card"><div class="el-lbl">House effects · vs the average, in points</div>
      <div class="el-hs h"><span>Pollster</span><span>Duterte</span><span>Robredo</span><span>Tulfo</span></div>${house}
      <p class="el-p" style="margin-top:8px">A consistent plus or minus suggests the pollster's method leans that way. With one or two surveys per firm, treat these as hints, not verdicts.</p></div>
      <div class="el-card"><div class="el-lbl">Why the numbers differ</div>
      <p class="el-p"><b>How many names are on the list.</b> OCTA's March 2026 list had 26 names and 20% went to "others". Shorter lists concentrate support on the front-runners.</p>
      <p class="el-p"><b>How undecided voters are handled.</b> Undecided ranged from 3% (OCTA) to 19% (WR Numero) in 2026. Pushing respondents to choose raises everyone's numbers.</p>
      <p class="el-p"><b>Face-to-face vs mobile app.</b> Pulse Asia, OCTA and Momentum interview in person, as did WR Numero in March 2026. Tangere uses a mobile app, which reaches people with smartphones and data and can miss older and rural voters.</p>
      <p class="el-p"><b>Who paid.</b> Commissioned surveys are flagged in red. The pollster still runs the fieldwork, but the sponsor often picks which match-ups get asked and when results are released.</p></div>`;
  }

  // ── Method ──
  function method() {
    const lc = EL.listLead;
    return `<div class="el-card"><div class="el-lbl">How the average works</div>
      <p class="el-p">We pool every list-style presidential survey from the last 12 months. Each survey gets a weight:</p>
      <div class="el-formula">weight = 0.5^(age in days ÷ ${EL.HALF_LIFE}) × √(sample size ÷ 1,200)</div>
      <p class="el-p">So a survey loses half its weight every ${EL.HALF_LIFE} days, and a 2,400-person survey counts about 1.4× a 1,200-person one. Each candidate's average uses only the surveys that included them. Tap any candidate on the Overview tab to see every survey's share of the weight.</p>
      <p class="el-p">We don't adjust for pollster "quality" or lean. Every survey's raw numbers are shown, and the Pollsters tab shows how far each firm sits from the average so you can judge for yourself.</p></div>
      <div class="el-card"><div class="el-lbl">How "confidence the leader is ahead" works</div>
      <p class="el-p">For every survey that asked about both of the top two, we take the gap between them and its sampling error. We then pool the gaps with the same weights. Two sources of error are measured: sampling error inside each survey, and disagreement between surveys. We use whichever is larger.</p>
      ${lc ? `<div class="el-formula">lead ${lc.lead.toFixed(1)} pts · sampling SE ${lc.seSampling.toFixed(2)} · between-survey SE ${lc.seBetween.toFixed(2)}<br>confidence = Φ(lead ÷ SE) = ${(lc.conf * 100).toFixed(lc.conf > .999 ? 2 : 1)}%</div>` : ''}
      <p class="el-p">This answers "is the leader really ahead in today's surveys?" It is not a chance of winning in May 2028: it can't account for who actually files, the impeachment outcome, alliances, or how 19 months of campaigning moves voters.</p></div>
      <div class="el-card"><div class="el-lbl">How the Chances tab works</div>
      <p class="el-p">We simulate the election 20,000 times. In each run, every candidate's share starts at their poll average and moves by two random amounts: one for how much the surveys disagree about them, and one for how much the race can change before election day (the "swing" you choose). Whoever is highest wins that run. A candidate's chance is the share of runs they win.</p>
      <div class="el-formula">share = average + N(0, survey disagreement) + N(0, swing)</div>
      <p class="el-p">Swing choices: 0, 8, 15 or 25 points. The default, 25, matches the size of the late moves in 2016 and 2022. The model can't know who will actually file, the impeachment outcome, or alliances, so treat these as "what the surveys imply under this assumption", not predictions.</p></div>
      <div class="el-card"><div class="el-lbl">What gets included</div>
      <p class="el-p">Published surveys from named firms with a fieldwork date and sample size. Commissioned surveys are included and flagged. A survey stays out of the average if it left out a front-runner, if its figures can't be confirmed, or if it's over a year old. Excluded surveys still appear on the All surveys tab, with the reason.</p>
      <p class="el-p">Not included: online "polls" anyone can vote in, social media engagement counts, and unsourced survey images (Rappler has fact-checked AI-generated ones).</p></div>
      <div class="el-card"><div class="el-lbl">Corrections</div>
      <p class="el-p">Where sources disagree, the conflict is noted on that survey's card along with the figure we used. Spotted an error or a survey we missed? Email <a href="mailto:hello@factsph.app?subject=2028%20polls%20correction">hello@factsph.app</a>.</p></div>`;
  }

  // ── Senate ──
  const SEN_SWINGS = [
    { k: 0, label: 'If the vote were today', note: 'Only the uncertainty in today’s surveys.' },
    { k: 5, label: 'Some changes', note: 'Each name’s share could move about 5 points either way by election day.' },
    { k: 10, label: 'Big changes', note: 'Each name’s share could move about 10 points either way by election day.' },
  ];
  let senSwing = (() => { const v = store.get('factsph-sen-swing'); return SEN_SWINGS.some(x => String(x.k) === v) ? +v : 5; })();
  const senLink = n => SEN_PEOPLE[n] && SEN_PEOPLE[n].note ? `<div class="sn-sub">${esc(SEN_PEOPLE[n].note)}</div>` : '';
  function senateView() {
    if (!ELS.total) return `<div class="el-card"><p class="el-p">No Senate surveys have been added yet.</p></div>`;
    const res = ELS.top12(senSwing);
    const max = Math.max(...res.map(r => r.max), 1);
    const S = SEN_SWINGS.find(x => x.k === senSwing);
    const SHOW = 20, rest = res.slice(SHOW);
    const rows = res.slice(0, SHOW).map((r, i) => `${i === 12 ? '<div class="sn-cut">12 seats · cut-off</div>' : ''}
      <div class="sn-row" onclick="this.nextElementSibling.classList.toggle('open')" style="cursor:pointer">
        <div class="sn-rank">${i + 1}</div>
        <div><div class="sn-name">${esc(r.name)}</div>
          <div class="sn-bar${i >= 12 ? ' out' : ''}"><i style="width:${r.avg / max * 100}%"></i>${r.polls > 1 ? `<b style="left:${r.min / max * 100}%;width:${(r.max - r.min) / max * 100}%"></b>` : ''}</div>
          <div class="sn-sub">Range ${pct(r.min)}–${pct(r.max)} · in ${r.polls} of ${r.of} surveys</div>${senLink(r.name)}</div>
        <div class="sn-num">${pct(r.avg)}<span class="sn-chance">${chanceTxt(r.p)} top-12 chance</span></div>
      </div>
      <div class="el-parts">${r.parts.slice().sort((a, b) => b.share - a.share).map(({ p, v, share }) => `<div class="el-part"><span><b>${esc(p.pollster)}</b> · ${range(p)}</span><span style="text-align:right">${pct(v)}</span><span><div class="el-wbar" style="width:${Math.max(4, share * 100)}%"></div><div style="font-size:calc(12px*var(--ts,1));color:var(--muted)">${Math.round(share * 100)}% wt</div></span></div>`).join('')}</div>`).join('');
    const more = rest.length ? `<div class="el-meta" style="display:block;margin-top:10px">Also averaged, below #${SHOW}: ${rest.map(r => `${esc(r.name)} ${pct(r.avg)}`).join('; ')}.</div>` : '';
    const singles = ELS.single.length ? `<div class="el-meta" style="display:block;margin-top:10px">In only one survey so far, so not averaged: ${ELS.single.slice(0, 12).map(r => `${esc(r.name)} ${pct(r.avg)} (${esc(r.parts[0].p.pollster)})`).join('; ')}${ELS.single.length > 12 ? `; and ${ELS.single.length - 12} more` : ''}.</div>` : '';
    const polls = EL_SEN_POLLS.map(p => {
      const inc = ELS.inAverage(p);
      const top = Object.entries(p.r).sort((a, b) => b[1] - a[1]);
      const miss = t => `<span class="miss">${t}: not reported</span>`;
      return `<div class="el-poll${inc.ok ? '' : ' out'}">
        <div class="el-ptop"><span class="el-pname">${esc(p.pollster)}</span><span class="el-pdate">${range(p)}</span></div>
        <div class="el-disc">
          ${p.n ? `<span>n = ${p.n.toLocaleString()}</span>` : miss('Sample')}
          ${p.moe ? `<span>±${p.moe} pts</span>` : miss('Margin of error')}
          ${p.method && p.method !== 'Not stated' ? `<span>${esc(p.method)}</span>` : miss('Method')}
          ${p.sponsor ? `<span style="color:var(--red);font-weight:600">Commissioned: ${esc(p.sponsor)}</span>` : p.indep ? '<span>Not commissioned</span>' : miss('Sponsor')}
          ${p.released ? `<span>Released ${fmtD(p.released, { month: 'short', day: 'numeric' })}</span>` : ''}
        </div>
        <ol class="el-p" style="margin:0 0 0 22px;columns:2;column-gap:18px">${top.slice(0, 16).map(([n, v]) => `<li style="break-inside:avoid">${esc(n)} <b>${pct(v)}</b></li>`).join('')}</ol>
        ${top.length > 16 ? `<div class="el-meta" style="display:block">…and ${top.length - 16} more names</div>` : ''}
        ${p.q ? `<div class="el-meta" style="display:block;margin-top:4px">${esc(p.q)}</div>` : ''}
        ${(p.flags || []).map(f => `<div class="el-flag">⚠ ${esc(f)}</div>`).join('')}
        <div class="el-inc ${inc.ok ? 'y' : 'n'}">${inc.ok ? '✓ In the Senate average' : `✕ Not in the average · ${esc(inc.why)}`}</div>
        <div class="el-src">${links(p.src)}</div>
      </div>`;
    }).join('');
    if (sub.senate === 'surveys') return `<div class="el-card"><div class="el-lbl">The Senate surveys</div><p class="el-p">Every 2028 Senate survey FactsPH has found, newest first, with what each one disclosed. Grayed-out surveys are listed but not counted in the average.</p></div>${polls}`;
    if (sub.senate === 'how') return `<div class="el-card">
        <div class="el-lbl">How the Senate race works</div>
        <p class="el-p">12 of the 24 Senate seats are up in May 2028. Each voter can pick up to 12 names, and the 12 with the most votes win. Surveys ask the same way, so a name’s percentage is the share of voters who included them in their list.</p>
      </div>
      <div class="el-card">
        <div class="el-lbl">How the average is made</div>
        <p class="el-p">Each survey counts more when it is newer (its weight halves every 90 days) and when it has a bigger sample. Surveys older than 12 months, opt-in online panels, and surveys that did not publish dates or sample sizes are left out. A name needs to appear in at least two surveys to be averaged.</p>
        <p class="el-p">The “top-12 chance” comes from 10,000 simulated elections. Each run moves every name up or down by the spread between surveys plus the amount of change you pick (none, about 5 points, or about 10 points).</p>
      </div>
      <div class="el-note">No one has filed to run yet; that happens in October 2027. Surveys this early mostly measure name recognition.</div>`;
    return `<div class="el-card" style="display:none">
        <div class="el-lbl">How the Senate race works</div>
        <p class="el-p">12 of the 24 Senate seats are up in May 2028. Each voter can pick up to 12 names, and the 12 with the most votes win. Surveys ask the same way, so a name’s percentage is the share of voters who included them in their list.</p>
      </div>
      <div class="el-card">
        <div class="el-lbl">Weighted average · ${ELS.used.length} survey${ELS.used.length === 1 ? '' : 's'}</div>
        <div class="el-seg" style="grid-template-columns:1fr 1fr 1fr">${SEN_SWINGS.map(x => `<button class="${x.k === senSwing ? 'on' : ''}" onclick="FactsElections.senSwing(${x.k})">${esc(x.label)}</button>`).join('')}</div>
        <p class="el-p" style="margin:8px 0 6px">${esc(S.note)} The “top-12 chance” is how often each name finished in the top 12 across 10,000 simulated elections. Tap a name to see which surveys its average comes from.</p>
        ${rows}${more}${singles}
      </div>
      <div class="el-note">No one has filed to run yet; that happens in October 2027. Surveys this early mostly measure name recognition. See “The surveys” for every list and “How it works” for the method.</div>`;
  }

  // ── Trials (VP impeachment, Duterte at the ICC) ──
  const isVerdictQ = o => !o.convictLbl;
  function opBar(o) {
    const u = Math.max(0, Math.round((100 - o.convict - o.acquit) * 10) / 10);
    const L1 = o.convictLbl || 'Convict', L2 = o.acquitLbl || 'Acquit';
    const lead = Math.round((o.convict - o.acquit) * 10) / 10;
    const close = o.moe && Math.abs(lead) <= 2 * o.moe;
    return `<div class="tr-op">
      <div class="el-ptop"><span class="el-pname">${esc(o.pollster)}</span><span class="el-pdate">${range(o)}</span></div>
      <div class="tr-q">${esc(o.q)}</div>
      <div class="tr-opbar" role="img" aria-label="${esc(L1)} ${o.convict}%, ${esc(L2)} ${o.acquit}%, the rest ${u}%">
        <div class="cv" style="width:${o.convict}%">${o.convict}%</div><div class="un" style="width:${u}%">${u >= 9 ? u + '%' : ''}</div><div class="aq" style="width:${o.acquit}%">${o.acquit}%</div></div>
      <div class="tr-legend"><span><i class="cv"></i>${esc(L1)}</span><span><i class="un"></i>Undecided / other</span><span><i class="aq"></i>${esc(L2)}</span></div>
      <div class="tr-lead">${lead === 0 ? 'Tied' : `${esc(lead > 0 ? L1 : L2)} ahead by ${Math.abs(lead)} points`}${close ? ', too close to call' : ''}</div>
      <div class="el-meta" style="display:block">${o.moe ? `Margin of error ±${o.moe} points` : 'No margin of error: not a random sample'}${o.n ? ` · ${o.n.toLocaleString()} people asked` : ''}${o.sponsor ? ` · commissioned by ${esc(o.sponsor)}` : ''}</div>
      ${o.note ? `<details class="tr-more"><summary>Details and breakdown</summary><p>${esc(o.note)}</p></details>` : ''}
      <div class="el-src">${links(o.src)}</div>
    </div>`;
  }
  function evCard(e) {
    const col = (cls, title, arr) => arr && arr.length ? `<div class="ev-col ${cls}"><div class="ev-who">${title}</div>${arr.map(x => `<p>${esc(x)}</p>`).join('')}</div>` : '';
    return `<div class="el-card ev">
      <div class="el-h">${esc(e.q)}</div>
      ${col('pr', 'Prosecution says', e.pros)}
      ${col('df', 'Defense says', e.def)}
      ${col('rc', 'What witnesses and documents showed', e.record)}
      <div class="el-src">${links(e.src)}</div>
    </div>`;
  }
  function caseView(kind) {
    const T = kind === 'icc' ? (typeof EL_ICC !== 'undefined' ? EL_ICC : null) : EL_TRIAL;
    if (!T) return `<div class="el-card"><p class="el-p">Trial information is being updated.</p></div>`;
    const tab = sub[kind];
    const who = kind === 'icc' ? 'the three ICC judges' : 'the senator-judges';
    const next = T.timeline.filter(t => t.future).slice(0, 4);
    if (tab === 'evidence') return `<div class="el-note">What each side has argued in court, and what witnesses and documents showed, as reported by the news outlets linked. These are claims, not findings: ${who} decide what they prove.</div>
      ${(T.evidence || []).map(evCard).join('')}`;
    if (tab === 'opinion') {
      const ops = (T.opinion || []).slice().sort((a, b) => Date.parse(b.end) - Date.parse(a.end));
      const vq = ops.filter(isVerdictQ), other = ops.filter(o => !isVerdictQ(o));
      const latest = vq[0];
      const head = latest ? `<div class="el-card">
          <div class="el-lbl">Convict or acquit? Latest survey</div>
          <div class="tr-big">${latest.moe && Math.abs(latest.convict - latest.acquit) <= 2 * latest.moe ? 'Too close to call' : latest.convict > latest.acquit ? 'More say convict' : latest.convict < latest.acquit ? 'More say acquit' : 'Evenly split'}</div>
          <p class="el-p">${esc(latest.pollster)}, ${range(latest)}: convict ${latest.convict}%, acquit ${latest.acquit}%. ${vq.length > 1 ? `${vq.length} surveys have asked this; all are shown below, newest first.` : ''} “Too close to call” means the gap is smaller than twice the margin of error. Surveys measure opinion, not guilt: the verdict rests on the evidence before ${who}.</p>
        </div>` : '';
      return `${head}
        ${vq.length ? `<div class="el-card"><div class="el-lbl">Should ${kind === 'icc' ? 'he' : 'she'} be convicted or acquitted?</div>${vq.map(opBar).join('<hr class="tr-hr">')}</div>` : ''}
        ${other.length ? `<div class="el-card"><div class="el-lbl">Other questions about the trial</div>${other.map(opBar).join('<hr class="tr-hr">')}</div>` : ''}`;
    }
    if (tab === 'timeline') return `<div class="el-card"><div class="el-lbl">Timeline</div><div class="el-tl">${T.timeline.slice().reverse().map(t =>
        `<div class="el-tli${t.future ? ' f' : ''}"><small>${fmtD(t.date)}${t.future ? ' · coming up' : ''}</small><span>${esc(t.text)}</span> <a href="${esc(t.src)}" target="_blank" rel="noopener">source ↗</a></div>`).join('')}</div></div>
      ${T.details && T.details.length ? `<details class="el-card tr-log"><summary>Day-by-day notes (long)</summary>${T.details.map(d => `<p class="el-p">${esc(d)}</p>`).join('')}<div class="el-src">${links(T.stageSrc)}</div></details>` : ''}`;
    // Where it stands
    let seats = '';
    if (T.seats) {
      const sq = Array.from({ length: T.seats.total }, (_, i) => `<span class="${i >= T.seats.eligible ? 'off' : i < T.seats.needed ? 'need' : ''}"></span>`).join('');
      seats = `<div class="el-card">
        <div class="el-lbl">Votes needed to convict</div>
        <div class="el-h">${T.seats.needed} of ${T.seats.eligible} senator-judges</div>
        <div class="tr-seats" role="img" aria-label="${T.seats.needed} of ${T.seats.eligible} votes needed; ${T.seats.total - T.seats.eligible} senators not taking part">${sq}</div>
        <div class="tr-key"><span><i style="background:#2f6db5;border-color:#2f6db5"></i>Votes needed (${T.seats.needed})</span><span><i style="background:var(--s3)"></i>Other senator-judges (${T.seats.eligible - T.seats.needed})</span><span><i style="border-style:dashed"></i>Not taking part (${T.seats.total - T.seats.eligible})</span></div>
        <p class="el-p" style="margin-top:8px">${esc(T.seats.note)}</p>
        <div class="el-src">${links(T.seats.src)}</div>
      </div>`;
    }
    const charges = T.charges ? `<div class="el-card">
        <div class="el-lbl">The charges</div>
        ${T.charges.map(c => `<div class="tr-charge"><b>${esc(c.title)}</b><p>${esc(c.text)}</p></div>`).join('')}
        <p class="el-p" style="margin-top:6px">${esc(T.chargesNote || '')}</p>
        <div class="el-src">${links(T.chargesSrc)}</div>
      </div>` : '';
    const nums = T.numbers ? `<div class="el-card">
        <div class="el-lbl">The drug war in numbers</div>
        <div class="tr-nums">${T.numbers.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
        <div class="el-src">${links(T.numbersSrc)}</div>
      </div>` : '';
    return `<div class="el-card">
        <div class="el-lbl">As of ${fmtD(T.asOf)}</div>
        <div class="tr-stage">${esc(T.stage)}</div>
        ${(T.brief || []).map(d => `<p class="el-p">${esc(d)}</p>`).join('')}
        ${next.length ? `<div class="tr-next"><div class="ev-who">Coming up</div>${next.map(t => `<div><b>${fmtD(t.date, { month: 'short', day: 'numeric' })}</b> ${esc(t.text)}</div>`).join('')}</div>` : ''}
        <div class="tr-jump"><button onclick="FactsElections.sub('evidence')">See the evidence</button><button onclick="FactsElections.sub('opinion')">See the surveys</button></div>
      </div>
      ${seats}${charges}${nums}
      <div class="el-card">
        <div class="el-lbl">${kind === 'icc' ? 'What happens next' : 'If she is convicted / acquitted'}</div>
        ${T.outcomes.map(d => `<p class="el-p">${esc(d)}</p>`).join('')}
        <div class="el-src">${links(T.outcomesSrc)}</div>
      </div>
      <div class="el-note">FactsPH does not predict verdicts or how individual ${kind === 'icc' ? 'judges' : 'senators'} will vote. Positions are shown only when stated publicly, with a source.</div>`;
  }

  const VIEWS = { overview, chances: chancesView, h2h, polls, trend, pollsters, method };
  function render() {
    if (section === 'senate' && ELS.latest) store.set('factsph-sen-seen', new Date(ELS.addedOn(ELS.latest)).toISOString().slice(0, 10));
    tabs();
    $('#el-body').innerHTML = section === 'senate' ? senateView() : section === 'trial' ? caseView('trial') : section === 'icc' ? caseView('icc') : VIEWS[cur]();
  }
  // A survey added since this device last opened the 2028 tab (and within 14 days) counts as "new"
  function newSurvey() {
    const p = EL.updates[0], h = EL.h2hUpdates[0];
    const fresh = x => x && (Date.now() - EL.addedOn(x)) / DAYMS <= 14 && isNew(x);
    const pick = [p, h].filter(fresh).sort((a, b) => EL.addedOn(b) - EL.addedOn(a))[0];
    if (!pick) return null;
    if (pick === h) return { pollster: h.pollster, dates: range(h), top: `${PLAIN(h.a)} ${pct(h.va, 0)} vs ${PLAIN(h.b)} ${pct(h.vb, 0)}, one-on-one` };
    const top = Object.entries(p.r).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k, v]) => `${C(k) ? PLAIN(k) : k} ${pct(v)}`).join(', ');
    return { pollster: p.pollster, dates: range(p), top };
  }

  window.FactsElections = {
    open() { panel.style.display = 'block'; render(); panel.scrollTop = 0; if (location.hash !== '#2028') history.replaceState(null, '', '#2028');
      store.set('factsph-el-seen', EL.latestUpdate); if (window.onElectionsSeen) window.onElectionsSeen(); },
    newSurvey,
    swing(k) { swing = k; store.set('factsph-swing', String(k)); render(); },
    senSwing(k) { senSwing = k; store.set('factsph-sen-swing', String(k)); render(); },
    section(k) { section = k; store.set('factsph-el-section', k); render(); panel.scrollTop = 0; },
    sub(k) { sub[section] = k; store.set('factsph-el-sub', JSON.stringify(sub)); render(); panel.scrollTop = 0; },
    openAt(k, t) { section = k; if (t) sub[k] = t; store.set('factsph-el-section', k); if (typeof showView === 'function') showView('elections'); else this.open(); render(); panel.scrollTop = 0; },
    close() { panel.style.display = 'none'; if (location.hash === '#2028') history.replaceState(null, '', location.pathname); },
    go(k) { cur = k; section = 'president'; store.set('factsph-el-section', 'president'); render(); panel.scrollTop = 0; },
    toggle(k) { hidden.has(k) ? hidden.delete(k) : hidden.add(k); render(); },
  };
  if (location.hash === '#2028' && typeof showView === 'function') showView('elections');
})();
