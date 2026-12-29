export type Source = { title: string; url: string }
export type Subtopic = {
  title: string
  summary: string
  details: string[]
  visualValue: string
  visualLabel: string
  visualFacts: { value: string; label: string }[]
}
export type Topic = {
  id: string
  number: number
  title: string
  locator: string
  sourceIds: string[]
  subtopics: [Subtopic, Subtopic]
}

export const sources: Record<string, Source> = {
  part3: { title: 'Part III PEPS exam page', url: 'https://optometry.org/exams/part-iii-peps/' },
  guide: { title: 'Candidate Guide (Aug 2026 to May 2027)', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May_2027_Part_III_PEPS_Candidate_Guide.pdf' },
  blueprint: { title: 'Blueprint and Content Outline', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May_2027_Part_III_PEPS_Blueprint-__Content_Outline.pdf' },
  anterior: { title: 'Anterior Segment Skills Evaluation Form', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May_2027_Part_III_PEPS_Anterior_Evaluation_Form.pdf' },
  posterior: { title: 'Posterior Segment Skills Evaluation Form', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May_2027_Part_III_PEPS_Part_III_PEPS_Posterior_Evaluation_Form_2027.pdf' },
  encounters: { title: 'Patient Encounters Evaluation Form', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May_2027_Part_III_PEPS_Patient_Encounters_Evaluation_Form.pdf' },
  communication: { title: 'Communication and Professionalism Scoring Matrix', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May_2027_Part_III_PEPS_Communication_and_Professionalism_Scoring_Matrix.pdf' },
  samples: { title: 'Sample Encounter Notes', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May_2027_Part_III_PEPS_Sample_Encounter_Notes.pdf' },
  site: { title: 'Site Information and Equipment List', url: 'https://optometry.org/wp-content/uploads/2026/05/August_2026_May-2027_Part_III_PEPS_Candidate_Site_Information_and_Equipment_Guide.pdf' },
  fees: { title: 'Exam Fees', url: 'https://optometry.org/exams/exam-fees/' },
  policies: { title: 'Exam Policies and Eligibility', url: 'https://optometry.org/exams/exam-policies-eligibility/' },
  scoring: { title: 'Scoring and Reporting', url: 'https://optometry.org/exams/scoring-reporting/' },
  faqs: { title: 'FAQs', url: 'https://optometry.org/support/faqs/' },
}

export const topics: Topic[] = [
  {
    id: 'format', number: 1, title: 'Format and structure', locator: '1. Format and Structure', sourceIds: ['guide'],
    subtopics: [
      { title: 'Twelve stations, two formats', summary: 'PEPS has 10 patient encounter stations and 2 performance skills stations: one anterior segment and one posterior segment.', details: ['Patient encounters include history, clinical data review, ancillary tests, patient education, and an assessment and plan.', 'One of the 10 encounters is unscored for data collection. Candidates do not know which one.', 'Each station is captured on video and audio.'], visualValue: '10 + 2', visualLabel: 'patient encounters + skills stations', visualFacts: [{ value: '1', label: 'encounter unscored' }, { value: '2', label: 'skills stations' }] },
      { title: 'The station-day rhythm', summary: 'Plan for roughly seven hours at the center, even though testing runs about 4.5 hours.', details: ['Observation: 3 minutes. Exam cycle: 15 minutes. Break between stations: 4 minutes.', 'The extended break is 24 minutes after the eighth cycle.', 'Candidates rotate through all 12 stations and may start with either station type.'], visualValue: '3 · 15 · 4', visualLabel: 'minutes: observe · perform · reset', visualFacts: [{ value: '24 min', label: 'break after cycle 8' }, { value: '~7 h', label: 'planned on site' }] },
    ],
  },
  {
    id: 'blueprint', number: 2, title: 'What the exam measures', locator: '2. What the Exam Measures: The Blueprint', sourceIds: ['blueprint'],
    subtopics: [
      { title: 'Competency-domain weights', summary: 'Clinical assessment and interpretation (29%) and management and documentation (25%) together make up 54%.', details: ['Skills: 22%.', 'Patient education: 13%.', 'Communication and professionalism: 11%.'], visualValue: '54%', visualLabel: 'assessment + management and documentation', visualFacts: [{ value: '29%', label: 'clinical assessment' }, { value: '25%', label: 'management + documentation' }] },
      { title: 'Clinical-presentation weights', summary: 'Anterior segment disease (17%), posterior segment disease (16%), and glaucoma (14%) are the three highest-weight categories.', details: ['Systemic disease: 11%; refraction: 11%.', 'Neuro-ophthalmic disease: 9%.', 'Contact lenses: 8%; binocular vision: 8%; pediatrics: 6%.'], visualValue: '9', visualLabel: 'clinical presentation categories', visualFacts: [{ value: '17%', label: 'anterior segment disease' }, { value: '16%', label: 'posterior segment disease' }] },
    ],
  },
  {
    id: 'encounters', number: 3, title: 'Patient encounter stations', locator: '3. The Patient Encounter Stations', sourceIds: ['guide', 'encounters', 'communication', 'samples'],
    subtopics: [
      { title: 'History and clinical data', summary: 'The case history is spoken aloud and covers five areas; the laptop supplies relevant clinical data during the cycle.', details: ['History areas: HPI; past ocular; medical; family; and social history.', 'Clinical data may include pretest, refractive, anterior segment, and posterior segment findings.', 'Ancillary tests are entered with an indication. Submitting them is final; do not order unnecessary tests.'], visualValue: '5', visualLabel: 'history areas to cover', visualFacts: [{ value: '3 min', label: 'observation before encounter' }, { value: '15 min', label: 'encounter cycle' }] },
      { title: 'Education and assessment plan', summary: 'Explain the diagnosis, cause, treatment, and follow-up in patient-centered language, then document a concise plan.', details: ['Select the diagnosis that most directly relates to the chief complaint and add location when appropriate.', 'A referral names who the patient should see, why, and a specific timeframe.', 'Return-to-clinic documentation uses one interval, not a range or calendar date.'], visualValue: 'Who · Why · When', visualLabel: 'the referral details to document', visualFacts: [{ value: '1', label: 'return interval' }, { value: 'plain', label: 'patient-centered language' }] },
    ],
  },
  {
    id: 'skills', number: 4, title: 'Performance skills stations', locator: '4. The Performance Skills Stations', sourceIds: ['guide', 'anterior', 'posterior'],
    subtopics: [
      { title: 'Anterior segment station', summary: 'The anterior station covers biomicroscopy, 4-mirror gonioscopy, and Goldmann applanation tonometry.', details: ['Biomicroscopy follows a logical front-of-eye sequence and describes structures while viewing.', 'Gonioscopy checks four quadrants and iris configuration in the inferior angle.', 'Tonometry includes pre- and post-measurement corneal checks; report IOP with the time taken.'], visualValue: '3', visualLabel: 'anterior-segment procedures', visualFacts: [{ value: '59', label: 'scored items in station' }, { value: '15 min', label: 'station cycle' }] },
      { title: 'Posterior segment station', summary: 'The posterior station covers binocular indirect ophthalmoscopy and dilated biomicroscopy with a non-contact fundus lens.', details: ['BIO: examine the periphery in eight positions, then the posterior pole.', 'Dilated biomicroscopy: evaluate the crystalline lens, anterior vitreous, posterior vitreous, optic nerve, arcades, macula, and fovea.', 'Hold each view steadily and describe the structures and findings.'], visualValue: '2', visualLabel: 'posterior-segment procedures', visualFacts: [{ value: '8', label: 'BIO peripheral positions' }, { value: '44', label: 'scored items in station' }] },
    ],
  },
  {
    id: 'safety', number: 5, title: 'Safety and patient interaction', locator: '5. Infection Control, Safety, and Patient Interaction', sourceIds: ['guide', 'anterior', 'posterior', 'communication'],
    subtopics: [
      { title: 'Infection control and respect', summary: 'Follow hand-hygiene and bloodborne-pathogen precautions, and keep interactions within the stated patient boundaries.', details: ['Touching your face or hair after handwashing breaks protocol; you may be asked to wash again.', 'Cover hand wounds. Report an injury immediately and stop until bleeding is controlled.', 'Mind personal space, do not touch below the shoulder, and do not shake hands.'], visualValue: 'CARE', visualLabel: 'hygiene · safety · respect', visualFacts: [{ value: 'before', label: 'entering: hand hygiene' }, { value: 'immediately', label: 'report an injury' }] },
      { title: 'Interventions, stops, and repeats', summary: 'Correct an issue if staff intervene. A skill is stopped if you endanger the standardized patient or make four unsuccessful attempts at an item.', details: ['A stopped skill earns no credit for its remaining items and cannot be repeated.', 'For a single-item repeat, the examiner scores the final deliberate attempt.', 'To restart a whole skill, say so first; the previous work on that skill is wiped.'], visualValue: '4', visualLabel: 'unsuccessful attempts before moving on', visualFacts: [{ value: 'last', label: 'deliberate attempt is scored' }, { value: 'say so', label: 'before restarting a skill' }] },
    ],
  },
  {
    id: 'scoring', number: 6, title: 'Scoring and results', locator: '6. Scoring and Results', sourceIds: ['guide', 'scoring', 'faqs'],
    subtopics: [
      { title: 'Pass/fail and credit', summary: 'PEPS is pass/fail against an overall cutoff. Scale scores are not reported.', details: ['NBEO does not grade on a curve; equating accounts for differences between exam forms.', 'Anything not completed before time runs out earns no credit.', 'There are no score reviews or superscoring of subscores across attempts.'], visualValue: 'PASS / FAIL', visualLabel: 'overall exam result', visualFacts: [{ value: 'no curve', label: 'equating used across forms' }, { value: 'no credit', label: 'for unfinished work' }] },
      { title: 'Release and state requirements', summary: 'The chapter says scores are posted in the first full week of the month about two months after testing.', details: ['NBEO emails candidates when scores are available online.', 'Some states require passing the Skills section even if the overall exam is passed.', 'Check the requirements for every state where you plan to be licensed.'], visualValue: '~2 mo', visualLabel: 'approximate score-release timing in this chapter', visualFacts: [{ value: 'online', label: 'score viewing' }, { value: 'state by state', label: 'licensure requirements' }] },
    ],
  },
  {
    id: 'eligibility', number: 7, title: 'Eligibility and exam day', locator: '7. Eligibility, Registration, and Exam Day', sourceIds: ['guide', 'site', 'policies'],
    subtopics: [
      { title: 'Eligibility and registration', summary: 'Eligibility applies during the academic year of graduation from a program with one of the listed ACOE statuses.', details: ['The listed statuses are Accredited, Accredited with Conditions, or Preliminary Approval.', 'The school confirms the candidate’s year; the school liaison handles eligibility questions.', 'For the chapter’s Aug 2026–May 2027 administration, registration opened March 24, 2026. ADA accommodation requests are due at least 60 days before the intended date.'], visualValue: '60 days', visualLabel: 'minimum lead time for ADA requests', visualFacts: [{ value: 'ACOE', label: 'program status applies' }, { value: 'school', label: 'confirms academic year' }] },
      { title: 'Arrival, ID, and equipment', summary: 'Arrive no earlier than 15 minutes before the registered time and bring the required IDs and exam-day items.', details: ['Bring two valid, signed, unexpired IDs; at least one must be a government photo ID matching the registration name.', 'Bring your OE TRACKER number and NBEO password.', 'Professional dress and a white lab coat are required. The chapter says phones, watches, notes, and bags go in lockers.'], visualValue: '2 IDs', visualLabel: 'at least one government photo ID', visualFacts: [{ value: '15 min', label: 'earliest arrival before time' }, { value: 'white coat', label: 'bring and wear' }] },
    ],
  },
  {
    id: 'fees-prep', number: 8, title: 'Fees, retakes, and preparation', locator: '8. Fees, Withdrawals, and Retakes; 9. How to Prepare', sourceIds: ['fees', 'policies', 'guide', 'part3'],
    subtopics: [
      { title: 'Costs and retake rules', summary: 'The chapter lists a $1,490 exam fee for administrations beginning August 2026 and a $400 late-registration fee.', details: ['At least 30 days before the exam: full refund. By the 14-day deadline: refund less a 20% service fee. After that: fee forfeited.', 'A date change within 30 days counts as a withdrawal.', 'Candidates must wait for a failing score before re-registering, then retake the whole exam. The chapter states a six-attempt limit.'], visualValue: '$1,490', visualLabel: 'exam fee listed in this chapter', visualFacts: [{ value: '$400', label: 'late registration fee' }, { value: '6', label: 'attempt limit stated in chapter' }] },
      { title: 'A source-based preparation plan', summary: 'Use current official materials, practice with the station timing, and organize case review by the blueprint categories.', details: ['Use official evaluation forms as checklists and run timed, scored skills practice.', 'Rehearse complete encounters with a partner: 3 minutes to prepare and 15 minutes for the station.', 'Review urgent conditions and specific referral timelines; handle registration, travel, IDs, lab coat, and OE TRACKER login early.'], visualValue: '3 + 15', visualLabel: 'minutes: prepare + practice the encounter', visualFacts: [{ value: 'official forms', label: 'turn into checklists' }, { value: 'timed practice', label: 'rehearse full cycles' }] },
    ],
  },
]

export type QuizQuestion = { id: string; topicId: string; stem: string; options: string[]; correctIndex: number; explanation: string; sourceIds: string[] }
export const questions: QuizQuestion[] = [
  { id: 'format-1', topicId: 'format', stem: 'Which combination describes the PEPS station count?', options: ['10 encounters and 2 skills stations', '12 encounters and 2 skills stations', '10 encounters and 1 skills station', '8 encounters and 4 skills stations'], correctIndex: 0, explanation: 'The chapter describes 10 patient encounter stations and 2 performance skills stations.', sourceIds: ['guide'] },
  { id: 'format-2', topicId: 'format', stem: 'How long is observation time before a station?', options: ['2 minutes', '3 minutes', '4 minutes', '15 minutes'], correctIndex: 1, explanation: 'The timing table lists 3 minutes for observation, 15 minutes for the exam cycle, and 4 minutes between stations.', sourceIds: ['guide'] },
  { id: 'blueprint-1', topicId: 'blueprint', stem: 'What is the combined weight of clinical assessment and management/documentation?', options: ['44%', '50%', '54%', '62%'], correctIndex: 2, explanation: 'Clinical assessment and interpretation is 29%; management and documentation is 25%. Together they make 54%.', sourceIds: ['blueprint'] },
  { id: 'blueprint-2', topicId: 'blueprint', stem: 'Which clinical-presentation category has the highest listed weight?', options: ['Glaucoma', 'Posterior segment disease', 'Anterior segment disease', 'Systemic disease'], correctIndex: 2, explanation: 'The chapter lists anterior segment disease at 17%, the largest category weight.', sourceIds: ['blueprint'] },
  { id: 'encounters-1', topicId: 'encounters', stem: 'Which five areas does the chapter list for the patient history?', options: ['HPI, ocular, medical, family, social', 'HPI, imaging, medications, surgery, billing', 'Ocular, imaging, family, refraction, social', 'Medical, refraction, family, billing, social'], correctIndex: 0, explanation: 'The five areas are HPI, past ocular history, medical history, family history, and social history.', sourceIds: ['guide', 'encounters'] },
  { id: 'encounters-2', topicId: 'encounters', stem: 'What three details should a referral include in the encounter note?', options: ['Diagnosis, medication, and dosage', 'Who, why, and a specific timeframe', 'Clinic address, date, and phone', 'Two specialists and a range of dates'], correctIndex: 1, explanation: 'The chapter says referrals must name who, why, and when, with a specific timeframe.', sourceIds: ['guide', 'encounters', 'samples'] },
  { id: 'skills-1', topicId: 'skills', stem: 'Which procedures are listed for the anterior segment skills station?', options: ['BIO, gonioscopy, and tonometry', 'Biomicroscopy, 4-mirror gonioscopy, and Goldmann applanation tonometry', 'Refraction, BIO, and slit lamp photography', 'Biomicroscopy and two posterior fundus procedures'], correctIndex: 1, explanation: 'The anterior station covers biomicroscopy, 4-mirror gonioscopy, and Goldmann applanation tonometry.', sourceIds: ['guide', 'anterior'] },
  { id: 'skills-2', topicId: 'skills', stem: 'How many peripheral positions are examined during the BIO procedure described?', options: ['4', '6', '8', '10'], correctIndex: 2, explanation: 'The chapter says to examine the periphery in eight positions, then examine the posterior pole.', sourceIds: ['guide', 'posterior'] },
  { id: 'safety-1', topicId: 'safety', stem: 'After handwashing, what action does the chapter say breaks hand-hygiene protocol?', options: ['Asking where supplies are', 'Touching your face or hair', 'Checking the posted repeat rules', 'Wiping down the slit lamp'], correctIndex: 1, explanation: 'The chapter says touching your face or hair after washing breaks protocol and you may be asked to wash again.', sourceIds: ['guide'] },
  { id: 'safety-2', topicId: 'safety', stem: 'What happens after the fourth unsuccessful attempt at an item?', options: ['The candidate gets extra time', 'The whole exam ends', 'The candidate is stopped and moved to the next skill', 'The skill restarts automatically'], correctIndex: 2, explanation: 'The chapter says that after four unsuccessful attempts, the candidate is stopped and moved to the next skill; remaining items on that stopped skill score no.', sourceIds: ['guide', 'anterior', 'posterior'] },
  { id: 'scoring-1', topicId: 'scoring', stem: 'How does the chapter describe PEPS scoring?', options: ['Pass/fail against an overall cutoff', 'A curve with reported domain scores', 'A numerical scale with a score review', 'Separate subscores combined across attempts'], correctIndex: 0, explanation: 'PEPS is pass/fail against an overall cutoff; scale scores are not reported.', sourceIds: ['guide', 'scoring'] },
  { id: 'scoring-2', topicId: 'scoring', stem: 'According to the chapter, about when are scores posted?', options: ['The same day', 'One week later', 'The first full week of the month about two months after testing', 'At the end of the calendar year'], correctIndex: 2, explanation: 'The chapter gives the first full week of the month about two months after testing as the score-release timing.', sourceIds: ['guide', 'scoring'] },
  { id: 'eligibility-1', topicId: 'eligibility', stem: 'How many IDs does the chapter say candidates need to bring?', options: ['One', 'Two, with at least one government photo ID', 'Three government photo IDs', 'One photo ID and a student card only'], correctIndex: 1, explanation: 'It says to bring two valid, signed, unexpired IDs, with at least one government photo ID matching the registration name.', sourceIds: ['guide', 'site'] },
  { id: 'eligibility-2', topicId: 'eligibility', stem: 'How early does the chapter say candidates may arrive before their registered time?', options: ['No earlier than 15 minutes', 'No earlier than 30 minutes', 'One hour early', 'Any time that day'], correctIndex: 0, explanation: 'The chapter says candidates should arrive no earlier than 15 minutes before their registered time.', sourceIds: ['guide', 'site'] },
  { id: 'fees-prep-1', topicId: 'fees-prep', stem: 'What exam fee does Chapter 1 list for administrations beginning August 2026?', options: ['$1,190', '$1,490', '$1,590', '$1,900'], correctIndex: 1, explanation: 'The chapter lists $1,490, plus a $400 late-registration fee, for administrations beginning August 2026.', sourceIds: ['guide', 'fees'] },
  { id: 'fees-prep-2', topicId: 'fees-prep', stem: 'What timed encounter practice does the chapter recommend?', options: ['3 minutes to prepare, 15 minutes for the station', '5 minutes to prepare, 10 minutes for the station', '15 minutes to prepare, 3 minutes for the station', 'One untimed practice conversation'], correctIndex: 0, explanation: 'The chapter recommends full encounters with a partner: 3 minutes to prepare and 15 minutes for the encounter cycle.', sourceIds: ['guide'] },
]

export const audioAsset = 'assets/chapter-01-audio.mp3'
