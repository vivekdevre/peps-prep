export type DeepDiveSection = { title: string; paragraphs: string[] }
export type DeepDive = { introduction: string; sections: DeepDiveSection[] }

// Study notes paraphrased from the user's supplied Chapter 1. Each topic uses
// its chapter locator and official-source links from chapter01.ts in the UI.
export const deepDives: Record<string, DeepDive> = {
  format: {
    introduction: 'PEPS is an in-person, performance-based examination built around standardized patients. The chapter describes a change from the retired Clinical Skills Examination: the current format retains hands-on procedures and adds patient encounters that assess clinical reasoning, documentation, and communication.',
    sections: [
      { title: 'How the twelve stations work', paragraphs: [
        'The exam contains ten patient encounter stations and two performance skills stations: one anterior segment station and one posterior segment station. In an encounter, the candidate takes a history, reviews the clinical data supplied for the case, orders ancillary tests when indicated, educates the patient, and completes an assessment and plan on an NBEO-provided laptop. At a skills station, the candidate performs procedures on the standardized patient while examiners score the work.',
        'One of the ten encounters is unscored and used for data collection. Candidates are not told which encounter it is, so the chapter advises approaching every station as scored. Each station is captured on video and audio. Candidates rotate through all twelve stations in an assigned order and may begin with either station type.'
      ] },
      { title: 'Time, transitions, and practice', paragraphs: [
        'The chapter gives about 4.5 hours of testing and recommends planning for about seven hours at the center to include check-in, orientation, and check-out. Each station begins with three minutes of observation time, followed by a fifteen-minute exam cycle. There is a four-minute break between stations and a twenty-four-minute extended break after the eighth cycle.',
        'Candidates keep their own time. Watches are not allowed in exam rooms, and staff do not provide a time warning; the official countdown appears on the laptop. The preparation advice is to rehearse full mock cycles with a timer until the three, fifteen, four rhythm is familiar, and to plan a snack for the extended break because there is no refrigerator.'
      ] },
      { title: 'A useful mental model', paragraphs: [
        'Treat each station as a short, complete clinical task with a defined observation period, work period, and transition. The encounter stations ask candidates to combine patient interaction and clinical work; the skills stations ask them to demonstrate procedures. The chapter’s practical emphasis is to know the format before exam day so that attention can stay on the patient and the task.'
      ] }
    ]
  },
  blueprint: {
    introduction: 'Chapter 1 recommends using the NBEO Blueprint and Content Outline as a syllabus. It distinguishes competency domains, which describe kinds of work assessed, from clinical presentation categories, which describe the case areas represented.',
    sections: [
      { title: 'Competency domains', paragraphs: [
        'The listed domain weights are clinical assessment and interpretation, 29%; management and documentation, 25%; skills, 22%; patient education, 13%; and communication and professionalism, 11%. Clinical assessment plus management and documentation therefore account for 54% of the exam in the chapter’s summary.',
        'The chapter connects management and documentation to the electronic SOAP-style note completed in encounters. It says the Skills domain includes the five procedures at the skills stations and the case histories taken during encounters. These categories help explain why preparation should include more than memorizing procedures: candidates also need to interpret information, plan care, document it, and communicate with patients.'
      ] },
      { title: 'Clinical presentation categories', paragraphs: [
        'The chapter lists anterior segment disease at 17%, posterior segment disease at 16%, and glaucoma at 14%. Systemic disease and refraction each account for 11%; neuro-ophthalmic disease is 9%; contact lenses and binocular vision are each 8%; and pediatrics is 6%. The chapter says NBEO describes the weights as reflecting how often problems occur in practice and how serious they are, with added emphasis on conditions that can threaten sight or life if missed.',
        'The suggested study method is to organize case review around these nine categories in proportion to their weights. For each condition, rehearse the full sequence described in the chapter: history questions, tests and their indications, diagnosis and laterality, treatment or referral with a timeframe, follow-up interval, and an explanation in plain language.'
      ] },
      { title: 'Turn the outline into a study routine', paragraphs: [
        'Use the domain weights to balance practice across clinical reasoning, management, skills, education, and communication. Use the presentation weights to decide how much case-review time to assign to each category. The chapter also advises knowing which urgent presentations need same-day or next-day referral and to whom; it does not replace the current official blueprint or the clinical judgment taught by the candidate’s program.'
      ] }
    ]
  },
  encounters: {
    introduction: 'Patient encounters combine an oral history, review of case information, optional indicated testing, patient education, and an electronic assessment and plan. Chapter 1 describes a fifteen-minute cycle after three minutes of observation and emphasizes that both clinical decisions and communication are assessed.',
    sections: [
      { title: 'Observe, then take a focused history', paragraphs: [
        'During the three-minute observation period, the laptop displays demographics, chief complaint, review of systems, and current medication list. The chapter says candidates may assume the review of systems reflects current symptoms. The note board is available for notes but is not scored. For pediatric cases, the standardized patient may portray a parent or guardian.',
        'The history is spoken aloud rather than typed and covers five areas: history of present illness; past ocular history; medical history; family history; and social history. The chapter gives examples of details in each area, including symptom location, onset, duration, severity, frequency, triggers or relief; previous eye problems, treatment, surgery, exam, correction, and prescription age; health conditions, treatment, medications, allergies and reactions; family medical and ocular history; and lifestyle factors relevant to the case. Candidates should respond to the patient portrayed in the script.'
      ] },
      { title: 'Review data and order tests deliberately', paragraphs: [
        'When the cycle begins, relevant pretest, refractive, anterior segment, and posterior segment findings appear on the laptop. The candidate may work in any order. Ancillary tests are entered with an indication, specifically enough to reflect clinical reasoning. Commonly grouped tests may be ordered as a group, while tests normally ordered individually should be listed separately.',
        'The chapter says to assume full scope of practice and that the patient can obtain any test. Submitting ancillary tests is final, so no additional tests can be ordered after submission. Some cases need no tests; unnecessary tests should not be ordered. Results may not match exactly what was requested, and an unordered result appearing does not by itself mean points were lost.'
      ] },
      { title: 'Educate and document a usable plan', paragraphs: [
        'Patient education should explain the diagnosis, its cause, treatment, and follow-up in patient-centered language, avoiding jargon apart from the diagnosis name. The chapter recommends keeping the standardized patient in the room until time is called so there is an opportunity to ask for more information or clarify the plan.',
        'In the note, select the diagnosis most directly related to the chief complaint and add the appropriate location: OD, OS, OU, or N/A for problems outside the eye. A referral should state who the patient should see, why, and a specific timeframe. Return-to-clinic documentation uses one interval, not a range or calendar date. The note should be concise and chart-like; it saves as the candidate types and is submitted automatically when time expires.'
      ] }
    ]
  },
  skills: {
    introduction: 'The two performance skills stations cover five procedures in one fifteen-minute cycle per station. Chapter 1 recommends treating the official evaluation forms as checklists and practicing the movements, descriptions, and timing as a consistent sequence.',
    sections: [
      { title: 'Shared expectations', paragraphs: [
        'At the start of each skill, ask the standardized patient which eye. Talk while looking: name structures and state findings as they would be recorded. The chapter says to avoid vague terms such as “OK,” “fine,” “WNL,” or “not bad.” The score depends on what the camera captures; a brief glimpse is not enough, and a view should be held steadily with the required structure fully visible.',
        'Candidates may ask the examiner whether a view is visible. A yes means something is visible, not that it is sufficiently clear or on the correct structure. The chapter says not to look at the examiner’s monitor. Before beginning, say aloud that instruments would be disinfected. Maintain hygiene throughout.'
      ] },
      { title: 'Anterior segment station', paragraphs: [
        'The anterior segment station has 59 scored items and covers biomicroscopy, four-mirror gonioscopy, and Goldmann applanation tonometry. Biomicroscopy follows a logical front-of-eye sequence: lids, lashes and margins; inner lid surfaces; conjunctiva and sclera; the full cornea with a wide beam and thin optic section; a temporal Van Herick angle estimate; anterior chamber cells and flare; and iris including transillumination. Smooth movement and patient guidance are also assessed.',
        'For gonioscopy, explain the purpose and drop, anesthetize the eye being examined, place a cushioning solution on the lens, and examine the four quadrants with a steady view. State the quadrant and deepest visible angle structure and describe inferior iris configuration. Remove the lens carefully and check for corneal staining. For tonometry, explain the purpose and drop, set up illumination, comment on staining and tear film, align the probe, adjust until the fluorescein semicircles are even, and report pressure with the measurement time. Recheck the cornea and explain the reading.'
      ] },
      { title: 'Posterior segment station', paragraphs: [
        'The posterior segment station has 44 scored items and covers binocular indirect ophthalmoscopy (BIO) and dilated biomicroscopy with a non-contact fundus lens. In BIO, examine the periphery in eight positions—the four main directions and four diagonals—then examine the posterior pole. Name each location and describe the view; the chapter gives a working distance of roughly 18 to 25 inches and says the peripheral view includes retina between the equator and ora serrata, including at least part of a vortex vein ampulla.',
        'For dilated biomicroscopy, first assess the crystalline lens layer by layer, use retroillumination, and view the anterior vitreous. Then assess posterior vitreous, optic nerve, all four arcades, macula, and fovea with the non-contact lens. The chapter advises a fixed route, steady views, correct descriptions, and avoiding prolonged light on one area.'
      ] }
    ]
  },
  safety: {
    introduction: 'Chapter 1 groups infection control, patient safety, and respectful interaction as practical requirements across stations. It also explains when staff intervention or a repeat changes what happens next in a skill.',
    sections: [
      { title: 'Hygiene and injury response', paragraphs: [
        'Hand hygiene follows CDC guidelines. Touching the face or hair after washing breaks protocol and may mean washing again. Cover hand wounds. If an injury occurs, tell staff immediately; bloodborne-pathogen precautions apply, and the candidate cannot continue until bleeding is controlled. The chapter says no extra time is provided for an injury the candidate caused.',
        'If the standardized patient, proctor, or examiner intervenes, correct the issue before continuing. These instructions are operational: the chapter advises candidates to keep hands away from their face after washing and to address an intervention promptly.'
      ] },
      { title: 'Safety and boundaries with the patient', paragraphs: [
        'A candidate is stopped immediately if they endanger the standardized patient. Respect includes minding personal space, not touching below the shoulder, and not shaking hands. The chapter says not to discuss NBEO, the exam, the standardized patient’s job, the candidate’s performance, or the candidate’s school. Candidates identify themselves by OE TRACKER number.',
        'When staff say they cannot answer a question or that a decision is up to the candidate, the chapter describes this as staff following a script rather than hinting at performance. The candidate should make the clinical decision using the case information and their training.'
      ] },
      { title: 'Attempts, stops, and repeats', paragraphs: [
        'Candidates get four attempts at an item. After a fourth unsuccessful attempt, they are stopped and moved to the next skill. A stopped skill receives no credit for its remaining items and cannot be repeated. If a single item is repeated, the examiner scores the final deliberate attempt.',
        'Restarting an entire skill requires saying so first; previous work on that skill is wiped and scoring starts fresh. The chapter warns that restarting to fix one item often backfires because time can run out or other items can be missed. Its practical advice is to use a repeat deliberately and understand the consequence before asking to restart a full skill.'
      ] }
    ]
  },
  scoring: {
    introduction: 'Chapter 1 describes PEPS as pass/fail against an overall cutoff. The result is not a set of reported scale scores, and the chapter distinguishes that overall outcome from the Skills section considerations it notes for some state requirements.',
    sections: [
      { title: 'How performance is reported', paragraphs: [
        'The chapter says scale scores are not reported and candidates who fail are told how close they came. NBEO does not grade on a curve; equating is used to account for differences between exam forms. Work not completed before time runs out earns no credit.',
        'The Patient Encounters Evaluation Form divides an encounter into sixteen scored elements. Chapter 1 summarizes these as including history thoroughness, test choice and rationale, diagnosis and correct eye, management and follow-up, patient education, chart quality, and communication and professionalism. The elements are not weighted equally, and credit is available across the encounter rather than only for the final diagnosis.'
      ] },
      { title: 'Communication and encounter credit', paragraphs: [
        'The Communication and Professionalism Scoring Matrix uses a four-level scale. The chapter describes stronger performance as a logical, conversational interview with sensible follow-up questions, explanations without unexplained jargon, and a patient who feels respected and heard. Choppy or repetitive questioning, interruptions, and focusing more on the laptop than the patient can lower the rating.',
        'For education, the chapter says the top rating involves explaining the diagnosis, its cause, and treatment so clearly that the patient understands. This aligns with its advice to rehearse plain-language explanations aloud and simplify if a listener cannot repeat the explanation back.'
      ] },
      { title: 'Score timing and licensing checks', paragraphs: [
        'Scores are described as posting in the first full week of the month about two months after testing, with NBEO email notification and online viewing. Residency applicants are advised by NBEO to test before January because January scores release in early March and may arrive after Match Day.',
        'The chapter notes the NBEO FAQ discusses candidates who pass overall but fail the Skills section and says some states also require passing that section. It advises checking every state where the candidate plans to seek licensure. It also says score reviews and superscoring sub-scores across attempts are not allowed.'
      ] }
    ]
  },
  eligibility: {
    introduction: 'Chapter 1’s logistics section covers eligibility, registration, accommodations, arrival, identification, conduct, and the exam center. These details are tied to the August 2026 through May 2027 administration stated in the chapter and should be checked against the latest NBEO materials.',
    sections: [
      { title: 'Eligibility, registration, and access needs', paragraphs: [
        'Students may take PEPS during their academic year of graduation from a program with ACOE status of Accredited, Accredited with Conditions, or Preliminary Approval. NBEO must receive confirmation of the candidate’s year from the school; the school liaison handles eligibility questions.',
        'For the administration described, testing runs August 2026 through May 2027 at the National Center of Clinical Testing in Optometry in Charlotte, North Carolina. Registration opened March 24, 2026. Candidates choose a specific date and time, and slots may book months ahead. Registrations cannot transfer to another administration. The chapter says ISE may be possible the same day and LSPE on an adjacent day. ADA accommodation requests should be submitted at least 60 days before the intended test date.'
      ] },
      { title: 'Arrival, identification, and conduct', paragraphs: [
        'Arrive no earlier than fifteen minutes before the registered time. Arriving late or on the wrong day can cost the session and fee. Bring two valid, signed, unexpired IDs, including at least one government photo ID, matching the registration name, along with the OE TRACKER number and NBEO password.',
        'The chapter calls for professional dress and a white lab coat worn throughout. It lists jeans, scrubs, T-shirts, and sneakers as not allowed. Luggage is not allowed; phones, watches, notes, and bags go in small lockers, and check-in includes a security scan. Once in the exam hallway, candidates may not communicate with other candidates, including with gestures.'
      ] },
      { title: 'Use orientation and report problems', paragraphs: [
        'Orientation provides time with the same laptop, BIO, and slit lamp used for the exam. The chapter recommends using it. Incident reports can be filed on the laptop during each break. If an equipment or administrative problem affected a skills station, staff may offer a same-day redo; redos are not offered for encounters.',
        'Because dates, site instructions, registration windows, and requirements can change, Chapter 1 repeatedly advises confirming current details with the NBEO website and the current administration documents before registration and travel.'
      ] }
    ]
  },
  'fees-prep': {
    introduction: 'The final chapter topic combines the cost and retake rules with a preparation sequence. Fee details are explicitly tied to administrations beginning August 2026, so candidates should verify current NBEO information before making plans.',
    sections: [
      { title: 'Fees, withdrawals, and retakes', paragraphs: [
        'Chapter 1 lists a $1,490 Part III PEPS fee for administrations beginning August 2026 and a $400 late-registration fee that is non-refundable. It says NBEO offers no fee waivers and advises budgeting separately for travel to Charlotte.',
        'For withdrawals, written notice at least thirty days before the exam earns a full refund. By the deadline of fourteen days before the exam, the refund is reduced by a 20% service fee; after that, the fee is forfeited. Changing the date within thirty days counts as a withdrawal. Candidates cannot register for a retake until receiving a failing score, and a retake is the entire exam.',
        'The chapter gives a six-attempt limit counting attempts on the older CSE and PEPS together. Beyond six attempts requires a sponsor, remediation plan, committee approval, and a $300 non-refundable request fee. After passing, a candidate generally cannot retake Part III unless a state board requests it or NBEO grants an exception following a notarized affidavit for licensure purposes.'
      ] },
      { title: 'Prepare with official materials', paragraphs: [
        'The preparation sequence begins with downloading every official PEPS document for the administration year, watching orientation videos, and completing NBEO’s interactive tutorial; the chapter says NBEO recommends Chrome for the tutorial. Turn the evaluation forms into checklists and practice skills with classmates under timed, scored conditions.',
        'For encounters, practice aloud with a partner using the exam rhythm: three minutes to prepare, then fifteen minutes to take a history, order and justify tests, educate, and write a complete plan. Review cases by blueprint category, emphasizing urgent conditions and specific referral timelines.'
      ] },
      { title: 'Handle logistics early', paragraphs: [
        'The chapter’s logistics list includes registration, travel, two valid IDs, professional attire and a white lab coat, plus OE TRACKER login information. Candidates should confirm eligibility with the school liaison and check licensure requirements in every state where they plan to practice. The final reminder is to reread the current Candidate Guide the week before the exam.'
      ] }
    ]
  }
}
