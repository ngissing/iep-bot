/* Showcase capture scenario — a FICTIONAL Year 9 student, used only to take screenshots
   of the real app for the presentation. No real student data.

   Load this into the running app (see showcase/README.md). It replaces the network call to
   the Worker with scripted replies written to follow the app's own rules, so the real
   interface can be captured without the access password or any AI cost. */
(function(){
  const LIT = 'VC2E6LA03', NUM = 'VC2M5N03', WB = 'VC2CP8S02';

  const ASSESS_1 = `ENTRY-LEVEL SKILLS (by area)
Literacy: working at Level 6 (teacher estimate).
Numeracy: working at Level 5 (teacher estimate).
Wellbeing: to be confirmed in the wellbeing pass.

CHALLENGES AND BARRIERS
Dyslexia (stated by teacher) — functional impact to be described in the literacy pass.`;

  const ASSESS_FULL = `STRENGTHS AND INTERESTS
Passionate about AFL; explains match tactics clearly and with detail when talking. Confident calculator user. Works well with the wellbeing leader.

ENTRY-LEVEL SKILLS (by area)
Literacy (Level 6): PAT Reading scale score 127. Writes 3–4 sentence paragraphs; no topic sentence, so ideas drift from the point.
Numeracy (Level 5): PAT Maths scale score 124. Compares unit fractions with the same denominator; guesses when denominators are related (e.g. 1/3 vs 2/6).
Wellbeing (Levels 7–8 P&SC): leaves class about 3 times a week when frustrated, mostly during writing tasks. Rarely asks for help in class.

CHALLENGES AND BARRIERS
Dyslexia (stated by teacher): getting ideas onto the page is slow and effortful, which means writing tasks trigger frustration; a planner reduces the load so that drafting can start.
Speed comparisons with peers in maths lower participation, so tasks are set with private checkpoints.

STUDENT VOICE
"I know what I want to say, I just can't get it down."
"Maths makes me feel dumb when everyone's faster."
"I just need a minute."`;

  const literacy = {
    ltg: `By the end of Term 3, the student will plan and write structured paragraphs that open with a clear topic sentence and keep supporting ideas on point, in informative and persuasive texts.
Curriculum link: ${LIT} | English | Level 6 | Language — Text structure and organisation`,
    goals: [{ n:'1', action:'will write a topic sentence that states the main idea of each paragraph',
      conditions:'using an AFL match-report paragraph planner, with a visual checklist and no verbal prompts after week 4',
      success:'in 4 of 5 extended writing tasks, judged against the class paragraph rubric',
      by_when:'by the end of Term 3' }],
    strategies: [{ goal:'1', responsible:'English teacher; Learning Support Officer; parent/carer',
      strategies:`TEACH: Explicitly model topic sentences using AFL match reports, thinking aloud about "what is this paragraph about?" (Tier 1 — universal).
PRACTISE: Weekly short paragraph tasks on match analysis and class topics, using the planner; speech-to-text available for first drafts (Tier 2 — targeted).
REINFORCE: Specific praise naming the topic sentence; student ticks the checklist item before submitting.
SSG: Parent/carer asks the student to explain the weekend's game in a "topic sentence first" format once a week.
Fade: direct verbal prompts weeks 1–2 → indirect verbal weeks 3–4 → visual checklist only from week 5, aiming at independent.` }],
    evaluate: 'Review at week 5 and at the end of Term 3 SSG. Evidence: work samples tallied against the 4 of 5 measure, plus the paragraph rubric. Decision rule: if 3 of 5 or fewer at week 5, keep indirect verbal prompts for two more weeks.'
  };
  const numeracy = {
    ltg: `By the end of Term 3, the student will compare and order unit fractions with the same and related denominators, explaining their reasoning with a model.
Curriculum link: ${NUM} | Mathematics | Level 5 | Number`,
    goals: [{ n:'1', action:'will compare pairs of fractions with related denominators and say which is larger and why',
      conditions:'using fraction strips or a number line, in a one-to-one check-in rather than in front of the class',
      success:'8 of 10 pairs correct on two consecutive weekly checks',
      by_when:'by the end of Term 3' }],
    strategies: [{ goal:'1', responsible:'Maths teacher; parent/carer',
      strategies:`TEACH: Model equivalence with fraction strips, linking to AFL quarters and game time (Tier 1 — universal).
PRACTISE: Short, private warm-up sets of 5 pairs, three times a week; calculator used to check, not to answer.
REINFORCE: Student records each weekly score on their own progress chart.
SSG: Parent/carer uses fractions when talking about game time and scores at home.` }],
    evaluate: 'Weekly 10-pair check recorded by the maths teacher; reviewed at the Term 3 SSG.'
  };
  const wellbeing = {
    ltg: `By the end of Term 3, the student will recognise rising frustration and use a productive help-seeking or coping strategy before leaving class.
Curriculum link: ${WB} | Personal and Social Capability | Levels 7 and 8 | Self-awareness and Management`,
    goals: [{ n:'1', action:'will use a "need a minute" card to take a planned 3-minute break inside the room, then return to the task',
      conditions:'during writing tasks, with the card agreed with the student and the wellbeing leader',
      success:'leaves class no more than once a week, across 4 consecutive weeks (baseline about 3 a week)',
      by_when:'by the end of Term 3' }],
    strategies: [{ goal:'1', responsible:'Wellbeing leader; classroom teachers; student',
      strategies:`TEACH: Wellbeing leader teaches the "notice — name — choose" routine using the student's own words: "I just need a minute" (Tier 2 — targeted).
PRACTISE: Card available in every writing lesson; quiet spot agreed in each room.
REINFORCE: Teacher acknowledges each return to task with a quiet thumbs-up; weekly tally shared with the student.
SSG: Wellbeing leader checks in each Monday; parent/carer is told about good weeks, not only hard ones.` }],
    evaluate: 'Weekly exit tally kept by teachers on Compass; reviewed fortnightly by the wellbeing leader and at the Term 3 SSG.'
  };

  const replies = [
    { reply: `Got it — Year 9, Literacy around Level 6, Numeracy around Level 5, Wellbeing not sure yet, dyslexia, goals to the end of Term 3.

One quick check: is [Student] in any funded or priority cohort? If not, just say no.

**Literacy (Level 6).** To make the goal measurable I need:
- One recent result or work sample (PAT, On Demand, a marked piece of writing)
- One strength I can build the strategies on
- What [Student] says about writing — their own words are best`,
      phase: 1, patch: { year_level: '9', assess: ASSESS_1 } },
    { reply: `That's a strong baseline. Literacy is drafted on the right, anchored to **${LIT}** (text structure).

I've used the AFL interest in the planner and the strategies, and quoted [Student]'s words in Stage 1.

**Numeracy (Level 5).** What does [Student] do with fractions now — one result or a typical mistake? And what do they say about maths?`,
      phase: 2, patch: { assess: ASSESS_FULL, areas: { literacy } } },
    { reply: `Numeracy is drafted, anchored to **${NUM}**. The check-in is private, given what [Student] said about speed.

**Wellbeing.** How often do they leave class or shut down, and what helps?`,
      phase: 3, patch: { areas: { numeracy } } },
    { reply: `All three areas are drafted. Have a look at the checks and rubric, edit anything that isn't right, then fill the DET template.

It stays a draft until the SSG agrees it — the student and their family should see these goals before the meeting.`,
      phase: 4, patch: { areas: { wellbeing } } },
  ];

  const teacher = [
    `No cohort. PAT Reading scale score 127. Writes 3–4 sentence paragraphs but no topic sentence, so ideas drift. Loves AFL and explains match tactics brilliantly out loud. Says "I know what I want to say, I just can't get it down."`,
    `PAT Maths 124. Compares unit fractions with the same denominator but guesses with related ones, like 1/3 vs 2/6. Confident with a calculator. Says "maths makes me feel dumb when everyone's faster."`,
    `Leaves class about 3 times a week when frustrated, mostly in writing. Rarely asks for help. Works really well with our wellbeing leader. Says "I just need a minute."`,
  ];

  let turn = 0;
  const realFetch = window.fetch.bind(window);
  window.fetch = async (url, opts) => {
    if (String(url).startsWith(PROXY_URL)) {
      const body = opts && opts.body ? String(opts.body) : '';
      if (body === '{}') return new Response('{"error":{"message":"Model not allowed"}}', { status: 400 }); // password check
      await new Promise(r => setTimeout(r, window.SHOWCASE_DELAY || 300));
      const r = replies[Math.min(turn++, replies.length - 1)];
      return new Response(JSON.stringify({ content: [{ type: 'text', text: JSON.stringify(r) }], stop_reason: 'end_turn' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return realFetch(url, opts);
  };

  window.SHOWCASE = {
    teacher,
    unlock(){ accessKey = 'showcase'; hideGate(); },
    fillForm(){
      const set = (id, v) => { document.getElementById(id).value = v; };
      set('sf_year', 'Year 9'); set('sf_lit', 'Level 6'); set('sf_num', 'Level 5');
      set('sf_when', 'End of Term 3'); set('sf_dx', 'Dyslexia');
    },
    submitForm(){ document.querySelector('.sf-go').click(); },
    async say(i){ await ask(teacher[i]); },
  };
})();
