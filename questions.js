const QUESTIONS = [
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "An 82-year-old woman with osteoarthritis and normal cognition denies pain when asked, but her son reports she stopped walking to church and winces when rising. Her creatinine clearance is mildly reduced. She lives with her son, takes lisinopril and vitamin D, and says she is simply slowing down with the years. What is the most appropriate next step?",
    "options": {
      "A": "Record that she has no pain and repeat the same screening question in 12 months",
      "B": "Prescribe a daily oral anti-inflammatory drug based on the son's description of wincing",
      "C": "Ask about aching, stiffness, and soreness, then observe her rising and walking",
      "D": "Order spine and knee magnetic resonance imaging before discussing symptoms any further"
    },
    "answer": "C",
    "explanation": "Many older adults reject the word pain but accept aching or stiffness, and watching movement reveals limitation that questions miss. Recording no pain and waiting a year leaves a real functional loss unaddressed. Prescribing an anti-inflammatory drug from a relative's description skips assessment and adds bleeding and kidney risk. Ordering imaging first is premature because age-related changes are nearly universal and correlate poorly with symptoms.",
    "id": 1
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 76-year-old man with diabetes and knee pain for 8 months says pain is normal at his age and he does not want to bother anyone. He has stopped golfing and sleeps poorly. His glucose control is stable, he takes metformin and lisinopril, kidney function is mildly reduced, and examination shows no swelling or warmth. What is the best response?",
    "options": {
      "A": "Explain that pain is common but has treatable causes, and ask what he wants back",
      "B": "Agree that some pain is expected with age and offer to review it if it worsens",
      "C": "Order knee radiographs and defer discussion of goals until the results are back",
      "D": "Start a daily oral anti-inflammatory drug for the knee and review him in 6 months"
    },
    "answer": "A",
    "explanation": "Correcting the belief that pain is normal aging while anchoring care to the patient's own goals is the best opening. Agreeing that pain is expected reinforces the barrier to care. Waiting for radiographs before discussing goals delays care, since images rarely show how pain limits his life. A daily oral anti-inflammatory drug with review in 6 months skips assessment and risks kidney injury and bleeding, especially with reduced kidney function and lisinopril.",
    "id": 2
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 90-year-old nursing home resident with moderate dementia, heart failure, and chronic kidney disease has begun striking out during morning bathing. She has no fever, and yesterday's urinalysis was unremarkable. She takes furosemide and as-needed acetaminophen, which she has not received this month, and staff say she was calm at bathing until last week. What should the clinician do first?",
    "options": {
      "A": "Start a low dose antipsychotic at night to reduce aggressive behavior during care",
      "B": "Change bathing to twice weekly and record the behavior as part of her dementia",
      "C": "Request a psychiatry consultation before any physical examination is performed by the team",
      "D": "Examine her for painful causes and observe her with a validated behavioral pain scale"
    },
    "answer": "D",
    "explanation": "New aggression during movement or care often signals pain, so a focused examination and an observational scale come first. An antipsychotic increases stroke and death risk in dementia and treats the behavior without finding the cause. Reducing bathing may avoid the trigger but leaves possible fracture, pressure injury, or arthritis undiscovered. Psychiatry referral before examination delays recognition of a medical problem.",
    "id": 3
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 71-year-old man with chronic low back pain asks why his physician keeps asking about mood, sleep, and money. His imaging shows degenerative changes similar to those of many people his age. He takes amlodipine and atorvastatin, kidney function is mildly reduced, he lives alone on a fixed income, and examination shows no weakness or numbness. Which explanation is most accurate?",
    "options": {
      "A": "The imaging identifies the pain source, so these questions matter mainly when surgery is being planned",
      "B": "Mood, sleep, and social conditions change how pain is felt and can be treated",
      "C": "Pain with common degenerative imaging is mainly psychological, so physical treatment helps little",
      "D": "These questions mainly screen for medicine misuse before any prescription is written"
    },
    "answer": "B",
    "explanation": "The biopsychosocial model holds that tissue changes, psychological factors, and social conditions all shape pain and offer treatment targets. Degenerative imaging does not establish the source, and these questions matter whether or not surgery is considered. Calling such pain psychological dismisses real physical contributors and discourages useful therapy. Misuse screening has its own tools, and it is not the main reason to ask about mood, sleep, and money.",
    "id": 4
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "An 84-year-old woman with osteoporosis develops sudden midline back pain after lifting a laundry basket. She takes a calcium supplement and amlodipine, has normal strength and continence, and rates the pain 8 of 10. She lives independently, has moderately reduced kidney function, and has had no fever, weight loss, cancer history, or trauma beyond this lifting episode. What is the most likely cause?",
    "options": {
      "A": "Vertebral compression fracture from low bone density and a modest mechanical load",
      "B": "Simple muscle strain that will resolve within a few days of complete bed rest",
      "C": "Lumbar spinal stenosis with sudden progression of neurogenic claudication in both legs",
      "D": "Medication related myalgia from amlodipine appearing after several years of stable therapy"
    },
    "answer": "A",
    "explanation": "Sudden back pain after minor loading in an older person with osteoporosis strongly suggests a vertebral compression fracture, which warrants imaging. Muscle strain cannot be assumed here, and complete bed rest causes rapid deconditioning. Spinal stenosis typically produces gradual leg symptoms with standing or walking that ease with sitting. Amlodipine causes ankle edema far more often than abrupt focal back pain.",
    "id": 5
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 79-year-old man with knee osteoarthritis has a creatinine clearance of 40 mL/min, prior gastric ulcer bleeding, and takes apixaban. He wants to walk to the corner store. His examination shows bony knee enlargement without effusion, his blood pressure is controlled, and he lives alone on the second floor of an apartment building. Which initial plan is most appropriate?",
    "options": {
      "A": "Oral ibuprofen three times daily with food and a follow-up visit in 6 months",
      "B": "Scheduled oxycodone twice daily with a walker, deferring all exercise until the knee pain resolves",
      "C": "Meperidine as needed for flares, combined with bed rest on the days when pain occurs",
      "D": "Topical diclofenac, physical therapy, and limited acetaminophen with review in several weeks"
    },
    "answer": "D",
    "explanation": "A topical agent, exercise therapy, and measured acetaminophen with an early functional review fit his kidney disease, bleeding history, and anticoagulant. Oral ibuprofen combined with apixaban and prior ulcer bleeding carries a high hazard. Scheduled oxycodone while deferring exercise invites falls and deconditioning. Meperidine has a neurotoxic metabolite that accumulates in kidney disease, and bed rest worsens weakness.",
    "id": 6
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 73-year-old woman started a new pain medicine 6 weeks ago for hip osteoarthritis. Her pain score fell from 7 to 6, she walks no farther than before, and she now feels dizzy on standing. She has mild cognitive impairment, takes a thiazide diuretic for hypertension, has moderately reduced kidney function, and hoped to walk to her neighborhood library again. What is the best next step?",
    "options": {
      "A": "Continue the same dose for another year because her pain score has improved slightly",
      "B": "Stop or taper the drug and revise the plan around her walking goal",
      "C": "Increase the dose modestly and recheck the pain score in 4 weeks",
      "D": "Continue the drug and add a second analgesic from another class"
    },
    "answer": "B",
    "explanation": "A trial that has not improved function and is causing harm should be ended or changed, with attention to the agreed goal. Continuing for a year on a trivial change in score ignores both the lack of function and the fall risk. A modest dose increase would likely worsen dizziness, which is an adverse effect and not a sign of benefit. Adding a second analgesic on top of an unhelpful, poorly tolerated drug compounds the risk of falls and confusion.",
    "id": 7
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "An 86-year-old man with chronic pain and recent widowhood says he sleeps 3 hours a night and feels life is no longer worth living. He keeps opioid tablets at home. He has moderately reduced kidney function, takes lisinopril and tamsulosin, lives alone since the funeral, and has stopped attending his usual weekly lunch group. What should the clinician do now?",
    "options": {
      "A": "Ask directly about suicidal thoughts and plan, and arrange safety measures at once",
      "B": "Offer a stronger sleep medicine and schedule a routine visit in 3 months",
      "C": "Reassure him that grief is normal and avoid mentioning suicide to prevent distress",
      "D": "Increase the opioid dose so that pain no longer interferes with his sleep"
    },
    "answer": "A",
    "explanation": "A statement that life is not worth living in an older bereaved man with pain and access to opioids requires direct suicide risk assessment and means safety. A sleep medicine with distant follow-up adds lethal means and leaves the risk unassessed. Avoiding the subject out of concern for distress is mistaken, since asking does not create suicidal intent. Raising the opioid dose increases overdose danger.",
    "id": 8
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A health system reports that residents with dementia in its nursing homes receive far fewer analgesic doses than cognitively intact residents with similar diagnoses. A review shows that orders are mostly written as needed, assessments are recorded at rest, and nursing assistants have no standard way to report grimacing during care. Which change is most likely to address this gap?",
    "options": {
      "A": "Keep as-needed orders and remind residents at each medicine round to ask",
      "B": "Schedule the same acetaminophen dose for every resident with dementia",
      "C": "Require routine observational pain assessment during movement and a route for staff reports",
      "D": "Add a numeric pain score at rest to the daily vital signs for each resident with dementia"
    },
    "answer": "C",
    "explanation": "Residents who cannot report reliably need structured observation during activity and a way for front-line staff to escalate what they see. Reminding residents with dementia to ask still depends on a verbal request, which is the practice that produces the gap. The same acetaminophen dose for every resident with dementia ignores whether pain exists and how each person differs. A daily numeric score at rest relies on self-report and misses pain that appears with movement.",
    "id": 9
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 68-year-old woman with fibromyalgia and a 93-year-old man with frailty both ask for the same regimen her neighbor takes. Both have normal serum creatinine. The woman takes duloxetine and exercises daily, while the man weighs 50 kg, uses a walker, has fallen twice, and forgets afternoon medicines. Which principle should most guide prescribing?",
    "options": {
      "A": "Their normal serum creatinine values show that both can safely receive standard adult doses of medicines",
      "B": "Adults older than 65 form a uniform group and should receive half of any adult dose",
      "C": "Base both regimens on the primary diagnosis using the standard disease guideline",
      "D": "Individual function, kidney clearance, cognition, and goals should shape each plan separately"
    },
    "answer": "D",
    "explanation": "Variation between older people grows with age, so each plan rests on that person's function, organ reserve, cognition, comorbidity, and goals. Serum creatinine can look normal despite low clearance when muscle mass is small. A blanket half dose may be too much for one person and too little for another. A diagnosis based guideline alone does not account for differences in falls, frailty, memory, or current medicines.",
    "id": 10
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 74-year-old man with long-standing diabetes describes burning in both feet, and the bedsheet hurts at night. Sensation to pinprick is reduced to mid-shin. Creatinine clearance is moderately reduced. He takes metformin and insulin, has no back pain or weakness, and foot pulses are present with no ulcers or joint swelling. Which pain mechanism best explains his symptoms?",
    "options": {
      "A": "Somatic nociceptive pain from inflammation of the small joints in both of his feet",
      "B": "Visceral pain referred from the abdomen to the lower limbs through shared nerve pathways",
      "C": "Nociplastic pain with no lesion of the sensory system that could explain these findings",
      "D": "Neuropathic pain from a lesion of the somatosensory system in a length dependent pattern"
    },
    "answer": "D",
    "explanation": "Burning, allodynia, and symmetric stocking sensory loss in diabetes point to neuropathic pain from nerve damage. Joint inflammation would cause aching with swelling and tenderness, not sensory loss. Visceral pain is deep and poorly localized and does not produce a stocking pattern. Nociplastic pain by definition lacks a demonstrable sensory lesion, which this patient clearly has.",
    "id": 11
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "An 81-year-old woman asks why her physician insists on treating her hip fracture pain promptly and fully. She has osteoporosis and mild kidney impairment and prefers to tough it out. She takes lisinopril, lives alone, has no memory problems, and worries that pain medicine will leave her too drowsy to manage at home. Which explanation is most accurate?",
    "options": {
      "A": "Strong, prolonged pain signals can sensitize the nervous system and favor persistent pain",
      "B": "Pain sensation declines with age, so treatment is mainly to permit nursing care",
      "C": "Untreated pain directly prevents bone union, so analgesia is needed until radiographic healing",
      "D": "Pain treatment given early removes any future possibility of developing persistent pain afterward"
    },
    "answer": "A",
    "explanation": "Sustained nociceptive input can produce central sensitization, and good acute control lowers this burden while allowing earlier movement and less delirium. Older adults still transmit and feel pain, and treatment serves far more than nursing care. Untreated pain slows mobility but does not directly prevent bone union. Early treatment lowers risk but cannot remove the chance of persistent pain altogether.",
    "id": 12
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "An 86-year-old man with diabetes and atrial fibrillation reports vague abdominal discomfort that seems mild, yet he looks gray and has vomited twice. His abdomen is soft. He takes apixaban, metoprolol, and metformin, kidney function is moderately reduced, temperature is normal, and he says the discomfort started 4 hours ago. What is the best interpretation?",
    "options": {
      "A": "Mild discomfort with a soft abdomen excludes a surgical cause in a person of his age",
      "B": "The symptoms are most likely nociplastic and should be managed with graded exercise and sleep advice",
      "C": "Serious abdominal disease may present quietly, so urgent evaluation for bowel ischemia is needed",
      "D": "Vomiting suggests medication intolerance, so he should return if the discomfort becomes severe"
    },
    "answer": "C",
    "explanation": "Very old age, diabetes, and atrial fibrillation make a muted presentation of mesenteric ischemia plausible, especially when the patient appears ill. A soft abdomen does not exclude it, since tenderness often lags behind injury. Acute vomiting and an ill appearance are not features of nociplastic pain. Sending him home to await severe pain risks fatal delay.",
    "id": 13
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 77-year-old woman with painful knee osteoarthritis and depression is started on a medicine that increases serotonin and norepinephrine in descending pathways. Her kidney function is near normal. She also has poor sleep and low mood, takes no other serotonergic drugs, has normal liver tests, and wants a single daily medicine. Which drug matches this description?",
    "options": {
      "A": "Sertraline, which raises serotonin and has strong independent analgesic effects in arthritis",
      "B": "Duloxetine, which inhibits reuptake of both transmitters and can reduce chronic pain",
      "C": "Pregabalin, which binds calcium channel subunits and blocks reuptake of both transmitters",
      "D": "Lidocaine, which blocks sodium channels in the skin and raises brain norepinephrine levels"
    },
    "answer": "B",
    "explanation": "Duloxetine is a serotonin and norepinephrine reuptake inhibitor with evidence in osteoarthritis and several chronic pain states. Sertraline is a selective serotonin reuptake inhibitor with little independent analgesia. Pregabalin acts on the alpha 2 delta calcium channel subunit and does not block reuptake. Topical lidocaine works on peripheral sodium channels and does not change brain norepinephrine.",
    "id": 14
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 69-year-old man has persistent pain spreading well beyond a healed forearm incision, with pain from light stroking of the skin. Imaging and wound examination are normal. Surgery to remove a plate was 8 months ago, he sleeps poorly, takes no regular medicines, kidney function is normal, and strength is full. Which process best explains the spread and touch sensitivity?",
    "options": {
      "A": "Peripheral sensitization from continuing prostaglandin release inside the margins of the original forearm wound",
      "B": "Loss of all nociceptor fibers in the arm, leaving touch fibers unable to signal",
      "C": "Central sensitization in the spinal cord, with widened receptive fields and amplified touch input",
      "D": "Referred visceral pain from an abdominal organ sharing segments with the healed forearm"
    },
    "answer": "C",
    "explanation": "Pain that extends beyond the injury with allodynia after healing indicates central amplification, in which dorsal horn neurons enlarge their receptive fields and process touch as pain. Peripheral sensitization mainly affects the injured tissue and settles with inflammation. Complete loss of nociceptors would cause numbness, not spreading pain. Abdominal organs do not typically refer pain to a forearm incision.",
    "id": 15
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "An 84-year-old woman with moderate Alzheimer disease has a new wrist fracture. A trainee suggests she probably feels less pain than others and can have analgesics only if she asks. She grimaces when the arm is moved, cannot use the call button, takes donepezil, and has mildly reduced kidney function with normal liver tests. What is the best reply?",
    "options": {
      "A": "Sensory pathways are largely preserved, so she likely hurts and needs scheduled analgesia",
      "B": "Dementia destroys pain perception early, so analgesic treatment adds risk without real benefit",
      "C": "She will remember the pain poorly, so treatment can safely wait until she requests it",
      "D": "Behavioral changes in dementia reflect the disease itself and rarely indicate any pain"
    },
    "answer": "A",
    "explanation": "Alzheimer disease largely spares the pathways for detecting pain while impairing interpretation and report, so a fracture should be treated on a schedule. Perception is not destroyed early. Poor memory does not reduce present suffering and prevents her from requesting relief reliably. Behavior such as resistance or calling out is often the main sign of pain.",
    "id": 16
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 72-year-old man with widespread aching for 2 months, morning stiffness of shoulders and hips, and fatigue is told by a friend that he has nociplastic pain. He takes no statin. He takes lisinopril and hydrochlorothiazide, has mildly reduced kidney function, reports no injury, and examination shows tender, stiff shoulders without weakness or rash. What should the clinician do first?",
    "options": {
      "A": "Accept the label and begin an exercise program without any further laboratory evaluation",
      "B": "Start a long-acting opioid because widespread pain usually responds well to this class",
      "C": "Order whole body imaging first, deferring history, examination, and blood tests until results return",
      "D": "Evaluate for polymyalgia rheumatica and other organic causes before assigning that mechanism"
    },
    "answer": "D",
    "explanation": "New shoulder and hip girdle pain with stiffness in an older man suggests polymyalgia rheumatica, which needs inflammatory markers and assessment for giant cell arteritis. Accepting a nociplastic label would miss a treatable disease. Opioids help nociplastic pain little and do not treat inflammation. Indiscriminate imaging before history and examination is poor practice.",
    "id": 17
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "An 88-year-old man with peripheral neuropathy uses an electric heating pad for low back and calf aching while he dozes. His daughter asks whether this is safe. He takes gabapentin and lisinopril, has mild memory loss and moderately reduced kidney function, and examination shows absent sensation to light touch below the knees. Which concern is most relevant?",
    "options": {
      "A": "Heat increases nerve fiber density and can cause a sudden surge of severe neuropathic pain",
      "B": "Reduced sensation may delay warning, so burns can occur before he notices any discomfort",
      "C": "Heat therapy interferes with kidney clearance of most analgesics and causes drug accumulation",
      "D": "Nightly warmth produces lasting spinal sensitization in people older than 80 who have neuropathy"
    },
    "answer": "B",
    "explanation": "Loss of small fibers and dozing on a heat source make thermal burns a real danger, so the pad should be avoided or tightly limited. Heat does not regrow nerve fibers or cause such a surge. A heating pad does not meaningfully alter renal drug clearance. No evidence indicates permanent spinal sensitization from ordinary warmth in this age group.",
    "id": 18
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 75-year-old woman with painful neuropathy and a creatinine clearance of 45 mL/min also has chronic obstructive pulmonary disease and takes oxycodone at night. A colleague proposes adding pregabalin. She takes inhaled bronchodilators, sleeps in a recliner, weighs 52 kg, and describes burning foot pain that has not responded to acetaminophen. Which statement is most accurate?",
    "options": {
      "A": "Pregabalin is cleared by the liver, so her kidney function has no bearing on dosing",
      "B": "The combination is safe because pregabalin acts on calcium channels and not opioid receptors",
      "C": "The combination raises respiratory depression risk, requiring a low renal dose and close review",
      "D": "Lung disease alone is a reason to give pregabalin at a higher dose to improve sleep"
    },
    "answer": "C",
    "explanation": "Gabapentinoids carry a warning for serious breathing difficulty with opioids, lung disease, and older age, and her reduced clearance calls for lower dosing. Pregabalin is eliminated by the kidneys, not the liver. Acting on a different receptor does not prevent additive central depression. Higher doses in lung disease would increase the hazard.",
    "id": 19
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 70-year-old man with chronic back pain sleeps 4 hours nightly and expects the worst from every twinge. Examination shows no red flags. He takes amlodipine, has normal kidney function, has stopped his morning walks, and imaging 6 months ago showed age-related degenerative changes without nerve compression. From a neurobiologic view, why should sleep and fear be treated?",
    "options": {
      "A": "Poor sleep and catastrophizing can weaken descending inhibition and amplify pain signals",
      "B": "Sleep loss changes the radiographic findings in the spine that are responsible for the pain",
      "C": "Fear raises the threshold of nociceptors, which explains why anxious people report less pain",
      "D": "Treating them should be completed before any physical activity is resumed"
    },
    "answer": "A",
    "explanation": "Insufficient sleep and catastrophic thinking are linked with weaker endogenous pain inhibition and more facilitation, making them legitimate analgesic targets. Sleep does not alter radiographic degeneration over such a time frame. Fear tends to increase reported pain rather than raise nociceptor thresholds. Delaying activity until sleep and fear are treated is unnecessary, because these treatments work alongside physical activity.",
    "id": 20
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A 90-year-old woman weighing 45 kg has a serum creatinine of 0.9 mg/dL. She needs gabapentin for postherpetic pain, and the team wants her creatinine clearance by Cockcroft-Gault. She takes lisinopril and atorvastatin, eats little, uses a walker, and recently recovered from herpes zoster affecting the left chest wall. Which value is closest?",
    "options": {
      "A": "29 mL/min, which indicates substantially reduced clearance despite her normal looking creatinine",
      "B": "45 mL/min, which indicates that the moderate renal dose range on the gabapentin label applies to her",
      "C": "60 mL/min, which indicates that usual adult dosing can be used without adjustment",
      "D": "20 mL/min, which indicates that gabapentin cannot be used at any dose"
    },
    "answer": "A",
    "explanation": "Fifty years times 45 kg divided by 64.8 is about 35, and multiplying by 0.85 gives roughly 29 mL/min. A result of 45 omits part of the calculation and overstates function. A value of 60 assumes normal creatinine means normal clearance. A value of 20 is too low, and gabapentin can still be given in small renally adjusted doses at that level.",
    "id": 21
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An 83-year-old man with prostate cancer pain, creatinine clearance of 24 mL/min, and new myoclonus and confusion has taken oral morphine for 1 week. His daughter notes he sleeps most of the day. He lives with his daughter, also takes amlodipine, has no fever or new focal weakness, and his serum calcium and glucose are normal. What is the most likely cause?",
    "options": {
      "A": "Rapid opioid tolerance that has removed the analgesic effect and produced withdrawal jerks and daytime sleeping",
      "B": "Alzheimer disease that began suddenly during the week that morphine therapy was started",
      "C": "Accumulation of morphine glucuronide metabolites because his kidneys cannot clear them adequately",
      "D": "Serotonin toxicity caused by morphine alone in a person who takes no serotonergic drugs"
    },
    "answer": "C",
    "explanation": "Morphine-6-glucuronide and morphine-3-glucuronide accumulate in kidney failure and cause sedation, myoclonus, and confusion. Tolerance would reduce effects, not produce somnolence. A neurodegenerative dementia does not appear abruptly over a week. Morphine by itself is not a meaningful cause of serotonin toxicity, and no interacting drug is described.",
    "id": 22
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A 78-year-old woman with osteoarthritis takes lisinopril and furosemide for heart failure. She develops vomiting and begins naproxen from a neighbor for aching. Her creatinine later doubles. She has moderately reduced kidney function at baseline, ate and drank very little for 3 days, and takes no other new medicines or contrast dye. What explains the kidney injury best?",
    "options": {
      "A": "Lisinopril alone usually causes sudden kidney failure in older women after several years",
      "B": "Loss of prostaglandin support for kidney blood flow during dehydration with these drugs",
      "C": "Naproxen accumulates in body fat and directly blocks the tubular secretion of creatinine",
      "D": "Furosemide protects the kidney against this injury, so fluid lost with vomiting explains it alone"
    },
    "answer": "B",
    "explanation": "NSAIDs remove prostaglandin-dependent afferent blood flow just when a diuretic, an angiotensin converting enzyme inhibitor, and vomiting have reduced filtration pressure. Stable lisinopril therapy does not alone explain abrupt failure. Naproxen is not a fat-stored drug that simply blocks creatinine secretion. Furosemide adds volume depletion rather than protecting the kidney.",
    "id": 23
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A 76-year-old man on methadone for cancer pain had his dose increased on day 3 because pain persisted. On day 8 he is very drowsy with slow breathing. He weighs 60 kg, has moderately reduced kidney function and mild liver disease, and takes a sleeping tablet on most nights for insomnia. Which principle was most likely overlooked?",
    "options": {
      "A": "Methadone has a very short half-life, so levels fall rapidly between each scheduled dose",
      "B": "Older adults clear methadone faster than younger adults because of increased liver blood flow",
      "C": "Tolerance to respiratory depression develops faster than tolerance to the analgesic effect of methadone",
      "D": "Long and variable half-life delays steady state, so levels keep rising after dose changes"
    },
    "answer": "D",
    "explanation": "Methadone may take a week or longer to reach steady state in an older person, so early increases stack and produce delayed toxicity. Its half-life is long, not short. Liver blood flow falls with age and does not speed clearance. Tolerance to respiratory depression does not protect in this way and is incomplete and slower than the delayed rise.",
    "id": 24
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A 72-year-old woman taking paroxetine for depression receives codeine for a shoulder injury and reports no relief at all. Her kidney function is normal and she takes her tablets correctly. She has taken paroxetine for 4 years, takes no other medicines apart from calcium, and examination shows tenderness over the lateral shoulder without weakness. What is the best explanation?",
    "options": {
      "A": "Paroxetine induces glucuronidation and removes codeine before it can reach the brain",
      "B": "Age eliminates opioid receptors, so no opioid can produce analgesia after the age of 70",
      "C": "Paroxetine inhibits CYP2D6, limiting conversion of codeine to its active metabolite morphine",
      "D": "Normal kidney function causes codeine to be excreted unchanged before it can act"
    },
    "answer": "C",
    "explanation": "Codeine is a prodrug that depends on CYP2D6 for conversion to morphine, and paroxetine is a potent inhibitor of that enzyme. Paroxetine does not act by inducing glucuronidation. Older people keep opioid receptors and often respond more strongly to opioids. Healthy kidneys do not remove codeine before it has a chance to be activated.",
    "id": 25
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An 80-year-old man with a fentanyl patch for stable cancer pain develops influenza with fever of 39.4 degrees Celsius and sleeps on an electric blanket. He becomes difficult to wake. His patch dose has been unchanged for 2 months, he takes no new tablets, kidney function is mildly reduced, and his wife finds him breathing slowly. What should be done first?",
    "options": {
      "A": "Remove the patch and heat source, call emergency services, and give naloxone",
      "B": "Apply a second patch because fever lowers the amount of fentanyl absorbed through skin",
      "C": "Leave the patch in place and recheck his alertness after the next scheduled change",
      "D": "Give an oral benzodiazepine to calm the agitation that usually follows fentanyl withdrawal"
    },
    "answer": "A",
    "explanation": "Heat and fever increase transdermal fentanyl absorption and can cause overdose, so the patch and heat are removed, help is summoned, and naloxone is given with observation because drug continues to enter from the skin depot. Fever raises rather than lowers absorption. Waiting risks death. A benzodiazepine would deepen respiratory depression and he is sedated, not withdrawing.",
    "id": 26
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A 79-year-old man takes immediate-release aspirin 81 mg daily after a stroke and asks about ibuprofen for hand arthritis. Kidney function is mildly reduced. He has well controlled hypertension, takes lisinopril and atorvastatin, has no history of ulcer or bleeding, and pain is mainly at the thumb base. Which advice about timing and choice is most accurate?",
    "options": {
      "A": "Ibuprofen may be taken 5 minutes before aspirin to strengthen the antiplatelet effect of both",
      "B": "Ibuprofen can block aspirin antiplatelet action, and topical treatment is a safer first choice",
      "C": "Ibuprofen has no effect on aspirin, so the two may be taken together at breakfast",
      "D": "Aspirin should be discontinued so that he can take regular oral ibuprofen for hand arthritis"
    },
    "answer": "B",
    "explanation": "Ibuprofen competes for the platelet cyclooxygenase site and can blunt aspirin's protection, while topical diclofenac treats hand arthritis with little systemic exposure. Taking ibuprofen just before aspirin causes exactly this interference. Claiming no effect is false, and both together add bleeding risk. Stopping secondary stroke prevention for arthritis pain is unsafe.",
    "id": 27
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An 87-year-old woman who weighs 40 kg, eats little, and drinks wine nightly takes acetaminophen plus a cold remedy that also contains it. Total daily intake is 4.5 g. Her liver tests have not been checked this year, she has mildly reduced kidney function, lives alone, and says each product helps her sleep. What is the best recommendation?",
    "options": {
      "A": "Keep the current total because amounts below 6 g daily are safe for most older adults",
      "B": "Replace acetaminophen with oral naproxen twice daily to protect her liver from further injury",
      "C": "Continue the amount but add a herbal liver supplement to replace her depleted protective stores",
      "D": "Stop duplicate products and limit the total to 3 g daily or less, then check liver tests"
    },
    "answer": "D",
    "explanation": "Low weight, poor nutrition, and alcohol increase toxicity risk, and 4.5 g exceeds even the usual adult maximum, so duplicates are removed, the ceiling lowered, and the liver checked. There is no safe 6 g threshold. Oral naproxen introduces bleeding and kidney hazards in a frail woman. A herbal supplement does not restore glutathione reliably or make excess dosing safe.",
    "id": 28
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An 81-year-old man with painful spasticity and an eGFR of 45 mL/min is offered oral baclofen by a covering clinician. He lives alone and has had one recent fall. He takes apixaban, tamsulosin, and lisinopril, walks with a cane, has mild memory loss, and reports stiffness in one leg after a stroke. What is the best response?",
    "options": {
      "A": "Start baclofen at full adult dose because it is cleared mainly by the liver",
      "B": "Give baclofen with a benzodiazepine at bedtime to improve relaxation and sleep quality",
      "C": "Avoid it, since kidney impairment at this level raises the risk of serious encephalopathy",
      "D": "Use standard baclofen doses because toxicity is mainly a concern when eGFR is below 15"
    },
    "answer": "C",
    "explanation": "The 2023 Beers Criteria advise avoiding baclofen when eGFR is below 60 because of encephalopathy, and his fall and living alone add concern. Baclofen is cleared mainly by the kidneys, not the liver. Adding a benzodiazepine compounds sedation and falls. Toxicity occurs well above an eGFR of 5.",
    "id": 29
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A frail 85-year-old woman with a painful rib fracture needs an opioid after scheduled acetaminophen proves insufficient. She has never taken opioids and her kidney function is moderately reduced. She lives with her son, takes lisinopril and a stool softener, has mild memory loss, and pain prevents deep breathing and getting out of bed. Which order is most appropriate?",
    "options": {
      "A": "Extended-release oxycodone 20 mg every 12 hours with a review in 1 month",
      "B": "Immediate-release oxycodone 2.5 mg as needed, with a daily maximum, laxative, and monitoring",
      "C": "Fentanyl patch 25 micrograms per hour applied to the upper back every 72 hours",
      "D": "Meperidine 50 mg by intramuscular injection every 4 hours until the fracture has healed"
    },
    "answer": "B",
    "explanation": "A small dose of a short-acting opioid with a ceiling, bowel plan, and close observation suits an opioid-naive frail patient. Extended-release oxycodone is inappropriate for a person without opioid tolerance. A fentanyl patch is contraindicated in the opioid naive and cannot be titrated quickly. Meperidine produces a neurotoxic metabolite and intramuscular injections are painful and erratic.",
    "id": 30
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "A 79-year-old man with hearing loss and mild cognitive impairment cannot assign a number to his knee pain. His hearing aids are in and he reads large print. Kidney function is mildly reduced. He takes metformin and lisinopril, lives with his wife, and wants to describe how the pain has changed since a fall last winter. Which tool should be tried next?",
    "options": {
      "A": "A visual analog line requiring him to estimate distances without any written words",
      "B": "A verbal descriptor scale with choices such as none, mild, moderate, and severe",
      "C": "Heart rate and blood pressure readings taken as a substitute for his own report",
      "D": "A psychiatric interview before any further attempt to measure the intensity of pain"
    },
    "answer": "B",
    "explanation": "Word descriptors are often the easiest format for older adults with mild cognitive impairment. An abstract line without words is harder to use than numbers for many people. Vital signs do not measure persistent pain and cannot replace self-report. A psychiatric interview is not a pain intensity tool and delays care.",
    "id": 31
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "A 73-year-old woman with lumbar degeneration has buttock and calf pain that begins after standing 5 minutes and eases when she sits or leans on a shopping cart. Foot pulses are normal. She takes lisinopril and atorvastatin, kidney function is mildly reduced, strength is normal, and she has stopped shopping because of the symptoms. What is the most likely cause?",
    "options": {
      "A": "Vascular claudication from arterial disease in the pelvis and both of her legs",
      "B": "Peripheral neuropathy from diabetes producing burning in a stocking pattern at night",
      "C": "Hip osteoarthritis that characteristically improves with walking and worsens with sitting down",
      "D": "Neurogenic claudication from lumbar spinal stenosis that eases with forward flexion"
    },
    "answer": "D",
    "explanation": "Symptoms with standing that improve with sitting or flexion are typical of spinal stenosis. Vascular claudication follows exertion and resolves with standing still, and pulses are often reduced. Diabetic neuropathy causes distal symmetric symptoms that are not posture dependent. Hip osteoarthritis usually worsens with weight bearing and improves with rest.",
    "id": 32
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "An 81-year-old woman taking metoprolol reports severe hip pain for months but appears calm, with a heart rate of 62 and normal blood pressure. Her creatinine clearance is moderately reduced. She also takes lisinopril, walks with a cane, has stopped attending her card group, and examination shows painful, limited rotation of the right hip. What is the best interpretation?",
    "options": {
      "A": "Persistent pain often leaves vital signs normal, so her report should guide assessment",
      "B": "Normal vital signs indicate that her pain is mild, whatever severity she describes to the team",
      "C": "A calm face indicates that she is seeking medication for reasons other than pain",
      "D": "The heart rate proves adequate relief, so no further history or examination is needed"
    },
    "answer": "A",
    "explanation": "Vital signs usually adapt in persistent pain and beta blockers blunt tachycardia, so self-report remains central. Treating normal readings as proof of mild pain is a common error. A composed manner may reflect stoicism rather than drug seeking. Heart rate on a beta blocker says nothing about pain relief.",
    "id": 33
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "A 76-year-old man reports pain 6 of 10 for a month. His PEG items are average pain 6, enjoyment interference 7, and activity interference 8. He returns after treatment with a PEG average of 4.5. He takes acetaminophen and duloxetine, has moderately reduced kidney function, completed 6 weeks of physical therapy, and says he can now walk to the store. What is the best interpretation?",
    "options": {
      "A": "No meaningful change, since any reduction smaller than 5 points is considered trivial",
      "B": "Complete response, since a PEG average below 5 indicates that pain has resolved",
      "C": "About a 36 percent improvement, which is commonly regarded as clinically meaningful",
      "D": "Worsening, since a lower PEG average indicates greater interference with daily life"
    },
    "answer": "C",
    "explanation": "The baseline average is 7, and a fall to 4.5 is about 36%, above the usual 30% mark. Demanding a 5 point drop sets an unrealistic standard. A score of 4.5 still reflects moderate interference and not resolution. Lower scores mean less interference, so this is not worsening.",
    "id": 34
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "An 84-year-old woman with new back pain mentions difficulty passing urine since yesterday and numbness where she sits. She has a history of breast cancer and takes anastrozole. She takes lisinopril, has moderately reduced kidney function, is afebrile, and the pain has been waking her at night for the past 3 weeks. What should the clinician do next?",
    "options": {
      "A": "Start scheduled acetaminophen and arrange physical therapy with review in 6 weeks",
      "B": "Arrange emergency magnetic resonance imaging and specialist evaluation for neural compression",
      "C": "Attribute the symptoms to aromatase inhibitor arthralgia and ask her oncologist to switch to another agent",
      "D": "Obtain a urine culture and treat presumed infection before considering any spinal cause"
    },
    "answer": "B",
    "explanation": "Saddle numbness, urinary retention, and prior cancer with back pain signal possible cord or cauda equina compression, which is an emergency. Outpatient analgesia and therapy would allow permanent paralysis. Aromatase inhibitor aching does not cause saddle anesthesia. Treating presumed urinary infection first delays decompression.",
    "id": 35
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "A 70-year-old man with chronic neck pain says nothing gives him joy, and his PHQ-2 score is 4. He lives alone and has a firearm. His kidney function is normal. He takes amlodipine, sleeps 4 hours nightly, has stopped seeing friends since his wife died, and examination shows no neurologic deficit or fever. What is the best next step?",
    "options": {
      "A": "Complete a fuller depression assessment and ask directly about suicidal thoughts now",
      "B": "Recheck the PHQ-2 at his next annual visit and focus today's appointment on the neck",
      "C": "Prescribe tramadol because it treats pain and low mood together without further questions",
      "D": "Refer him to psychiatry and leave questions about firearm storage for that visit"
    },
    "answer": "A",
    "explanation": "A positive screen with pain, isolation, and a firearm requires fuller assessment and a direct suicide question, with discussion of means safety. Waiting a year ignores immediate risk. Tramadol adds seizure, serotonin, and overdose hazards and does not replace evaluation. Referring to psychiatry while postponing firearm storage leaves a lethal means unaddressed in the interval.",
    "id": 36
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "An 88-year-old woman admitted with a pelvic fracture is inattentive, drifts off mid-sentence, and was lucid yesterday. Her daughter says this is new. She takes furosemide and was started on oxycodone overnight, has moderately reduced kidney function, and her temperature and oxygen saturation are recorded as normal. Which assessment should be done first?",
    "options": {
      "A": "A detailed neuropsychological battery for dementia lasting several hours on the ward",
      "B": "A Geriatric Depression Scale followed by starting an antidepressant for withdrawal",
      "C": "A delirium assessment followed by a search for causes including pain and medicines",
      "D": "A faces scale alone, with higher opioid doses if she cannot answer clearly"
    },
    "answer": "C",
    "explanation": "Acute change with inattention suggests delirium, which needs prompt confirmation and a search for pain, drugs, infection, retention, and metabolic causes. Long dementia testing is uninterpretable during delirium. Depression does not explain sudden fluctuating consciousness. Raising opioids because she cannot answer may worsen the confusion without finding its cause.",
    "id": 37
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "A 75-year-old woman asks for an opioid for knee pain. She drinks 3 glasses of wine most nights and takes lorazepam for sleep. Her creatinine clearance is moderately reduced. She has fallen once this year, takes lisinopril, lives alone, has no history of substance use disorder, and has tried acetaminophen and therapy. Which assessment finding most changes the safety of opioid therapy?",
    "options": {
      "A": "Her knee radiograph showing moderate narrowing of the medial joint compartment with small osteophytes",
      "B": "Her incomplete response to her earlier trial of acetaminophen and therapy",
      "C": "Her report that the knee hurts more on stairs than on level ground",
      "D": "Concurrent alcohol and benzodiazepine use, which sharply raise overdose and fall risk"
    },
    "answer": "D",
    "explanation": "Alcohol and lorazepam add to opioid respiratory depression and sedation, a boxed warning concern, and make falls likely. Radiographic narrowing describes the joint but not opioid safety. An incomplete response to acetaminophen and therapy bears on whether more treatment is needed, not on how safe an opioid would be. Pain on stairs is useful for diagnosis and goals but does not alter overdose risk.",
    "id": 38
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "A 92-year-old man speaks Vietnamese and limited English. His grandson, aged 14, offers to translate questions about pain, alcohol, and mood. He has a history of stroke and mild kidney disease. He takes lisinopril and aspirin, lives with his daughter's family, has new knee and back pain, and appears withdrawn according to the household. What is most appropriate?",
    "options": {
      "A": "Use a trained medical interpreter and give him time to speak privately",
      "B": "Let the grandson translate so that the visit can finish within its scheduled time",
      "C": "Skip the questions about mood and alcohol because of the language barrier",
      "D": "Rely on gestures and vital signs to estimate pain without any spoken questions"
    },
    "answer": "A",
    "explanation": "A trained interpreter gives accurate, confidential communication and permits sensitive topics. A 14-year-old may omit or distort answers and should not carry this burden. Skipping mood and alcohol leaves major safety risks unknown. Gestures and vital signs cannot capture history or meaning.",
    "id": 39
  },
  {
    "domain": "assessment",
    "chapter": 4,
    "question": "A 78-year-old man with chronic hip pain reports 7 of 10 and asks for a stronger drug. He has no red flags, walks to the market daily, sleeps well, and calls his life satisfactory. He has mildly reduced kidney function, takes acetaminophen on most mornings, has no new weakness or weight loss, and his hip radiograph shows osteoarthritis. What is the best approach?",
    "options": {
      "A": "Increase analgesic strength until the score is below 4 on every visit",
      "B": "Keep the current plan and arrange review if his walking later declines",
      "C": "Explore what activity the pain limits and weigh any change against added harm",
      "D": "Add a second non-opioid analgesic for the hip and reassess the pain score in 4 weeks"
    },
    "answer": "C",
    "explanation": "Function, sleep, satisfaction, and his specific concerns should guide the decision more than a single number, and any change must justify its risks. Titrating to a fixed score encourages harmful escalation. Waiting for walking to decline ignores his request and may miss a real limitation. Adding a second analgesic to lower a score, before learning what the pain limits, adds risk without a defined goal.",
    "id": 40
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "An 86-year-old nursing home resident with advanced dementia cries out during transfers but lies quietly afterward. An assistant records pain as absent after watching her at rest. Kidney function is moderately reduced. She has severe osteoarthritis and osteoporosis, takes acetaminophen only as needed, cannot speak in sentences, and has no fever or obvious swelling. What is the best next step?",
    "options": {
      "A": "Accept the resting observation, because pain of clinical importance would also be visible at rest",
      "B": "Observe her during movement with a validated behavioral scale and examine for painful causes",
      "C": "Ask her to mark worst pain on a 0 to 100 visual analog line each night",
      "D": "Keep acetaminophen as needed and ask staff to give it if she cries out"
    },
    "answer": "B",
    "explanation": "Pain in frail people is often evoked by movement, so observation during activity and an examination for causes are needed. A quiet resting period does not exclude it. An abstract visual analog line is unusable in advanced dementia. As-needed dosing triggered by crying out leaves predictable transfer pain untreated and finds no cause.",
    "id": 41
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "A 90-year-old man with moderate dementia has occasional labored breathing, intermittent moaning, grimacing, clenched fists with pushing away, and settles partly with soothing talk during wound care. He has moderately reduced kidney function, a stage 3 pressure injury on the heel, and was last given acetaminophen more than 8 hours ago. What is his PAINAD total?",
    "options": {
      "A": "3, which suggests mild distress that needs no change in the care plan",
      "B": "5, which suggests moderate distress and calls for comfort measures alone before the next dressing change",
      "C": "7, which suggests severe distress and calls for better analgesia before dressing changes",
      "D": "10, which is the maximum and indicates that all items reached the highest level"
    },
    "answer": "C",
    "explanation": "Breathing scores 1, vocalization 1, face 2, body language 2, and consolability 1, for a total of 7, in the severe band. A total of 3 omits several findings. A total of 5 ignores breathing and consolability points. A total of 10 would require noisy labored breathing, loud crying, and inability to console.",
    "id": 42
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "An 83-year-old woman with mild to moderate Alzheimer disease is asked about shoulder pain. Her daughter says she cannot possibly answer. Her hearing aid is in place. She takes donepezil, has mildly reduced kidney function, rubs her upper arm during the interview, and speaks in short but relevant sentences. Which approach is most appropriate?",
    "options": {
      "A": "Ask her directly in simple present-tense words, offering time and yes or no choices",
      "B": "Rely on the daughter's account and record that the patient is unable to report pain herself",
      "C": "Ask her to recall the average pain of the past month on a numeric scale",
      "D": "Assume pain is absent unless she spontaneously mentions it during the visit"
    },
    "answer": "A",
    "explanation": "Many people at this stage can report current pain when asked simply, so self-report should be attempted first. Relying only on a proxy discards available information. Recalling a month's average demands memory she likely lacks. Waiting for spontaneous complaints leads to missed pain.",
    "id": 43
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "A 79-year-old man with vascular dementia newly refuses to stand. There is no recalled fall, and the right leg is not shortened. Hip radiographs are reported as normal, but he grimaces on rotation. He takes aspirin and lisinopril, has mildly reduced kidney function, is afebrile, and was walking to the dining room independently until 2 days ago. What is the best next step?",
    "options": {
      "A": "Conclude that the dementia has progressed and order a wheelchair for long-term use",
      "B": "Start a low dose antipsychotic to reduce his resistance during staff attempts to help him stand",
      "C": "Start scheduled acetaminophen and repeat plain radiographs in 2 weeks",
      "D": "Obtain cross-sectional imaging of the hip and pelvis to look for an occult fracture"
    },
    "answer": "D",
    "explanation": "New refusal to bear weight with painful rotation suggests an occult hip or pelvic fracture, which radiographs can miss, so computed tomography or magnetic resonance imaging is indicated. Attributing it to dementia progression abandons a treatable injury. An antipsychotic masks distress and increases mortality. Acetaminophen with repeat plain films in 2 weeks delays diagnosis while a fracture may displace.",
    "id": 44
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "A resident with advanced dementia and knee arthritis resists morning care. She has as-needed acetaminophen ordered but none given in 2 weeks. Her liver tests and creatinine clearance are acceptable. She takes donepezil and a laxative, weighs 58 kg, has no recent fall, and staff describe frowning and pushing hands away during dressing. What change is most appropriate?",
    "options": {
      "A": "Continue as-needed dosing and instruct her to request medicine when she hurts",
      "B": "Schedule acetaminophen with one dose timed before care, and recheck behavior scores",
      "C": "Start a fentanyl patch because she has not taken any analgesic for 2 weeks",
      "D": "Add a nightly benzodiazepine so that she is calmer during morning care"
    },
    "answer": "B",
    "explanation": "Scheduled dosing timed to the painful activity suits a person who cannot request medicine, and rescoring tests the effect. As-needed orders that depend on a request will fail again. A fentanyl patch is unsafe in someone who is not opioid tolerant. A benzodiazepine increases falls and confusion and does nothing for knee pain.",
    "id": 45
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "A 77-year-old man with global aphasia after stroke nods yes to every question, including whether he has pain and whether he has none. He has a painful-looking hemiplegic shoulder. He takes aspirin, atorvastatin, and lisinopril, has moderately reduced kidney function, follows some gestures, and resists when staff move the affected arm. What is the best strategy?",
    "options": {
      "A": "Record his nod as confirmation and start strong opioids for shoulder pain immediately",
      "B": "Rely on a close family member's daily rating of his shoulder pain and treat him on that basis",
      "C": "Combine pictures or gestures, behavior observation during movement, and shoulder examination",
      "D": "Use a written numeric scale with printed instructions at each assessment"
    },
    "answer": "C",
    "explanation": "Unreliable yes and no responses call for alternative communication aids, observation during movement, and direct examination. Treating a single nod as proof leads to wrong therapy. A relative's rating can add information but cannot replace assessment of the patient himself. A written numeric scale depends on language that aphasia commonly impairs, including reading.",
    "id": 46
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "An 88-year-old woman's analgesic trial uses oxycodone 2.5 mg twice daily. She now scores 0 on the behavior scale but sleeps through meals and is hard to rouse. She has advanced dementia, moderately reduced kidney function, and a healing pelvic fracture, and the drug was started 3 days ago for transfer pain. What is the best interpretation?",
    "options": {
      "A": "The score reflects oversedation, so reduce or hold the drug and reassess her",
      "B": "The score of 0 proves excellent relief, so the current dose should be continued",
      "C": "The sleepiness is expected from dementia and has no relation to the new medicine",
      "D": "The dose should be increased because the trial has clearly shown a good response"
    },
    "answer": "A",
    "explanation": "Sedation can abolish expressive behaviors and imitate comfort while causing harm, so dose reduction and monitoring of breathing are needed. A score of 0 in a barely arousable person is not success. Sudden excessive sleepiness after starting an opioid is drug related until shown otherwise. Increasing the dose risks respiratory depression.",
    "id": 47
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "A 91-year-old man with Parkinson disease and dementia has a masked face and soft voice. His PAINAD score is low, yet he has a new sacral pressure injury and winces faintly on turning. He takes carbidopa and levodopa, has moderately reduced kidney function, cannot describe symptoms, and his wife says turning used to cause no reaction. What is the best approach?",
    "options": {
      "A": "Accept the low score and provide analgesics if he begins to moan or cry out loudly",
      "B": "Treat the pressure injury with dressings and repositioning, since his face shows little sign of distress",
      "C": "Replace the behavior assessment with daily blood pressure readings as the pain measure",
      "D": "Treat presumed pain from the injury and interpret facial scoring cautiously here"
    },
    "answer": "D",
    "explanation": "Parkinson disease blunts facial and vocal expression, so a condition that would hurt anyone should be treated and the low score read with caution. Waiting for loud crying guarantees undertreatment. Dressings without analgesia ignore a painful wound. Blood pressure does not reliably measure pain.",
    "id": 48
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "A facility physician is asked to prescribe an antipsychotic for a resident with dementia who has begun striking staff during bathing. She has osteoarthritis and constipation. She has moderately reduced kidney function, takes no regular analgesic, has had no bowel movement for 4 days, and vital signs are normal. Which response is most appropriate?",
    "options": {
      "A": "Prescribe the antipsychotic first and assess for pain if the behavior continues afterward",
      "B": "Assess for pain and constipation, adjust care, and trial scheduled analgesia first",
      "C": "Use wrist restraints during bathing so that staff are protected from further injury",
      "D": "Change bathing to a different time and staff member and reassess behavior in 1 month"
    },
    "answer": "B",
    "explanation": "Striking during care often signals pain or another unmet need, which should be addressed before any psychotropic drug. Antipsychotics raise mortality in dementia and may mask the cause. Restraints increase injury, agitation, and pressure damage. Changing the bathing time and staff may help, but waiting 1 month without checking pain or constipation leaves likely causes untreated.",
    "id": 49
  },
  {
    "domain": "assessment",
    "chapter": 5,
    "question": "A daughter states that her mother with end-stage dementia cannot speak, but hums and rubs her left hip when she hurts. The team has no record of this. Her kidney function is moderately reduced, she takes as-needed acetaminophen, had an unwitnessed slide from a chair last week, and new staff work nights. What is the most useful action?",
    "options": {
      "A": "Disregard the account because family observations are less valid than staff scales",
      "B": "Wait for the daughter to visit each time before any pain assessment is performed",
      "C": "Record these personal pain signs in the care plan and examine the left hip",
      "D": "Start a scheduled analgesic and defer hip examination unless the humming continues"
    },
    "answer": "C",
    "explanation": "Those who know the patient can identify idiosyncratic pain signs, which should be recorded for all staff and followed by examination. Family knowledge complements scales rather than ranking below them. Assessment cannot depend on visits. Giving analgesia while deferring examination risks missing a fracture or other injury after her recent slide.",
    "id": 50
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "An 81-year-old woman seen for knee pain has lost 12 pounds without trying over the past year and says everything feels like an effort. Her 4-meter gait speed is 0.6 meters per second, grip strength is well below the expected range, and she still attends a weekly lunch group. How is her physical status best classified?",
    "options": {
      "A": "Prefrail, because exhaustion and weight loss count as a single combined criterion",
      "B": "Disabled but not frail, because frailty requires dependence in basic daily activities",
      "C": "Frail, since she meets 3 or more phenotype criteria",
      "D": "Robust for age, since slow walking is expected with painful knee osteoarthritis"
    },
    "answer": "C",
    "explanation": "Weight loss, exhaustion, slow walking and weak grip give 4 of the 5 phenotype features, which exceeds the threshold of 3. Counting exhaustion and weight loss as 1 criterion is incorrect because each is scored separately. Dependence in basic activities defines disability and is not required for frailty. A gait speed of 0.6 meters per second is well below 0.8 and should not be dismissed as normal aging.",
    "id": 51
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "A 79-year-old man with chronic back pain, heart failure and a creatinine clearance of 42 milliliters per minute says his main wish is to return to his weekly card game. He stopped going because sitting becomes painful after about 15 minutes. He walks independently and has intact cognition. What is the best way to frame his treatment goal?",
    "options": {
      "A": "Sit for a 60-minute card game with 1 position change within 6 weeks",
      "B": "Reduce his average pain rating to 0 out of 10 before resuming social activities",
      "C": "Take the scheduled analgesic correctly on at least 90 percent of days",
      "D": "Improve his overall comfort and quality of life over the coming months"
    },
    "answer": "A",
    "explanation": "A goal of sitting 60 minutes with a position change by a set date is specific, measurable and tied to what he values. Waiting for a pain score of 0 is usually unrealistic and invites escalating doses. Adherence to an analgesic measures a process, not his function. A wish for better comfort and quality of life over some months has no measurable target or date.",
    "id": 52
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "An 86-year-old woman with vertebral pain and reduced appetite weighs 45 kilograms. Her serum creatinine is 0.9 milligrams per deciliter, which the laboratory reports as normal. Before choosing an analgesic dose, her clinician wants to estimate kidney function. What is her Cockcroft-Gault creatinine clearance in milliliters per minute, to the nearest whole number?",
    "options": {
      "A": "About 52",
      "B": "About 38",
      "C": "About 75",
      "D": "About 32"
    },
    "answer": "D",
    "explanation": "The calculation is (140 minus 86) times 45, divided by (72 times 0.9), which is 37.5, then times 0.85, giving about 32. The figure near 38 omits the female correction. The values of 52 and 75 assume that a normal looking creatinine means normal clearance, which fails in older people with low muscle mass.",
    "id": 53
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "A 77-year-old man with hip pain, type 2 diabetes, hypertension and mildly reduced kidney function began taking over-the-counter ibuprofen 3 times daily 3 weeks ago. Today his blood pressure is 164/92, he has new ankle swelling and his weight is up 5 pounds. A colleague suggests adding a diuretic. What is the best next step?",
    "options": {
      "A": "Add the diuretic and recheck blood pressure and electrolytes in 4 weeks",
      "B": "Stop the ibuprofen, choose a safer analgesic and recheck pressure and kidneys",
      "C": "Increase the current antihypertensive dose while continuing the ibuprofen for pain",
      "D": "Obtain a sleep study, since new hypertension with edema suggests sleep apnea"
    },
    "answer": "B",
    "explanation": "The NSAID is the likely cause of the pressure rise and fluid retention, so stopping it and checking kidney function treats the source. Adding a diuretic continues a prescribing cascade and combines 2 drugs that can injure the kidney. Raising the antihypertensive leaves the offending agent in place. A sleep study may have a role later but does not explain an abrupt change 3 weeks after a new drug.",
    "id": 54
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "A 90-year-old nursing home resident with advanced dementia and severe frailty grimaces, clenches her fists and pushes staff away during morning washing and dressing. She appears calm and sleeps comfortably at rest. Examination finds stiff knees but no new injury, infection, retention or impaction. Her kidney function is moderately reduced. What is the best initial approach?",
    "options": {
      "A": "Give a low dose antipsychotic before washing to reduce resistive behavior",
      "B": "Record that she is comfortable, since her observed pain score at rest is 0",
      "C": "Give scheduled acetaminophen 30 to 60 minutes before care and reassess during movement",
      "D": "Start a fentanyl patch at the lowest strength and review after 1 week"
    },
    "answer": "C",
    "explanation": "Grimacing and resistance with movement suggest pain, so a timed, low risk scheduled analgesic with observation during care is appropriate. An antipsychotic treats the behavior rather than the cause and carries serious risks in dementia. A score taken only at rest misses movement related pain. A fentanyl patch is unsafe in a person who is not already opioid tolerant.",
    "id": 55
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "A 74-year-old woman with hand and knee osteoarthritis and normal kidney function records a mean PEG score of 6 before treatment. After 4 weeks on a new centrally acting analgesic her mean is 5.7, she has not resumed gardening, and she reports daytime dizziness with 1 near fall. What is the most appropriate action?",
    "options": {
      "A": "Increase the dose, because 4 weeks is too early to judge any analgesic",
      "B": "Continue unchanged, because any downward change in the PEG mean shows benefit",
      "C": "Add a second analgesic with a different mechanism and keep the first one",
      "D": "Taper the drug, since benefit is not meaningful and an adverse effect has appeared"
    },
    "answer": "D",
    "explanation": "The change of 0.3 points is a 5 percent reduction, far below the roughly 30 percent usually considered meaningful, and dizziness adds fall risk. Increasing the dose would likely worsen dizziness without good reason to expect benefit. A trivial change in score is within ordinary variation. Stacking a second drug on a failed first one adds burden and interaction risk.",
    "id": 56
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "An 83-year-old man with lumbar pain, peripheral neuropathy and mild cognitive impairment completes a Timed Up and Go test in 18 seconds while using his usual cane. He takes a sleeping pill nightly and gabapentin twice daily for foot pain. His creatinine clearance is 45 milliliters per minute. Which interpretation of the test is most accurate?",
    "options": {
      "A": "Raised fall risk, warranting review of medicines and other causes",
      "B": "Normal mobility for his age, since times below 30 seconds need no action",
      "C": "A result explained by back pain that should improve with stronger analgesics",
      "D": "An invalid result, because the test cannot be performed with a walking aid"
    },
    "answer": "A",
    "explanation": "A time of 12 seconds or more suggests increased fall risk, and several contributors including the sedative and neuropathy should be addressed. A 30 second threshold is far too lenient. Attributing the result to pain alone ignores the sleeping pill and sensory loss, and stronger analgesics could worsen falls. The test is performed with the person's usual walking aid, noted for comparison.",
    "id": 57
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "An 85-year-old woman with severe knee osteoarthritis, moderate frailty and stable mild coronary disease has not improved with therapy, a cane, topical agents and 2 injections. She wants to keep living alone and asks whether knee replacement is possible. Her cognition is normal and her kidney function is mildly reduced. What should guide the decision?",
    "options": {
      "A": "Decline referral, because surgery is inappropriate for patients older than 80 years",
      "B": "Weigh goals, reserve and likely benefit, then refer for assessment",
      "C": "Proceed directly to surgery, because radiographic severity determines the need for replacement",
      "D": "Delay surgical referral until she completes a further year of injections and therapy"
    },
    "answer": "B",
    "explanation": "An individualized decision that considers her priorities, reserve, expected gain and ability to rehabilitate is appropriate, with surgical and medical assessment. An age cutoff is arbitrary and excludes people who could benefit. Radiographic severity alone does not determine indication. Another year of injections and therapy before referral repeats measures that have not worked and allows further decline, although prehabilitation can help.",
    "id": 58
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "A 76-year-old man with mild dementia and shoulder pain says clearly, on 2 separate visits, that he would rather try physical therapy than a corticosteroid injection. He can explain both options and what might happen with each. His daughter, who manages his finances, insists on the injection today. What is the best course?",
    "options": {
      "A": "Follow the daughter's preference, because a dementia diagnosis removes his decision capacity",
      "B": "Ask the daughter to sign as surrogate before starting either treatment",
      "C": "Perform the injection now and offer therapy afterward if the pain persists",
      "D": "Respect his informed choice, since capacity is judged for the specific decision"
    },
    "answer": "D",
    "explanation": "He understands the options and consequences and expresses a consistent choice, so he has capacity for this decision. A diagnosis of dementia does not by itself remove capacity. A surrogate signature is not needed while he can decide for himself, and managing his finances does not give his daughter that role. Performing the injection against his stated choice violates consent, even with therapy offered later.",
    "id": 59
  },
  {
    "domain": "assessment",
    "chapter": 6,
    "question": "A frail 88-year-old woman with a creatinine clearance of 26 milliliters per minute, heart failure and persistent back and knee pain tells her clinician she needs something stronger. Review shows she takes no scheduled analgesic, only an occasional tablet when pain is severe, and walks only short distances indoors. Which plan is the most appropriate first step?",
    "options": {
      "A": "Start naproxen twice daily with a proton pump inhibitor for stomach protection",
      "B": "Begin extended release morphine every 12 hours and titrate at weekly intervals",
      "C": "Schedule acetaminophen, add topical diclofenac to the knee and begin graded activity",
      "D": "Start amitriptyline at bedtime to treat both pain and disturbed sleep together"
    },
    "answer": "C",
    "explanation": "Scheduled acetaminophen with a local agent and activity offers relief with the least risk to her heart and kidneys. Naproxen is unsafe with heart failure and a clearance below 30, and a proton pump inhibitor does not protect those organs. Morphine metabolites accumulate with poor clearance and long acting forms are not a starting choice. Amitriptyline carries anticholinergic, cardiac and fall risks.",
    "id": 60
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "An 83-year-old woman weighing 47 kilograms has knee and back pain. She takes acetaminophen 1,000 mg 4 times daily and a nighttime cold remedy she bought herself. She eats little and has lost weight. Her liver enzymes are mildly raised and kidney function is moderately reduced. What is the most appropriate immediate step?",
    "options": {
      "A": "Continue the current dose and repeat liver enzymes in 3 months if symptoms appear",
      "B": "Switch to naproxen twice daily so that no further acetaminophen is needed",
      "C": "Stop duplicate products, lower the daily total and recheck liver tests promptly",
      "D": "Give the same daily total as extended release tablets to reduce peak levels"
    },
    "answer": "C",
    "explanation": "She is at or above 4,000 mg daily from combined sources with low weight and poor intake, so removing duplicates, cutting the total and rechecking the liver is needed now. Waiting 3 months risks serious injury. Naproxen adds kidney and bleeding risk in her. Changing to extended release at the same total does not reduce the amount reaching the liver.",
    "id": 61
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "A 79-year-old man takes warfarin for a mechanical heart valve and has had a stable INR for a year. He has hip and knee osteoarthritis, normal liver tests and mild kidney disease, and he drinks no alcohol. Acetaminophen used only occasionally has not helped, so his clinician starts 1,000 mg 3 times daily. Which monitoring step is most appropriate during the first weeks?",
    "options": {
      "A": "Check the INR within about 1 week, because regular dosing can raise it",
      "B": "Reduce the warfarin dose by half on the day acetaminophen is started",
      "C": "Skip extra INR testing, since acetaminophen has no effect on anticoagulation",
      "D": "Check a factor Xa activity level, because it best reflects this interaction"
    },
    "answer": "A",
    "explanation": "Regular acetaminophen at 2,000 mg daily or more for several days can raise the INR, so an early check is sensible. An empirical halving of warfarin would risk valve thrombosis. The idea that there is no effect is incorrect for sustained dosing. Factor Xa activity is used for other anticoagulants and is not how warfarin is monitored.",
    "id": 62
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "An 80-year-old woman with painful osteoarthritis of both knees, stage 4 chronic kidney disease and a past bleeding ulcer wants more relief than scheduled acetaminophen provides. Her skin over both knees is intact, she takes no anticoagulant, and her daughter can help with treatment each morning and evening. Which treatment is the most appropriate addition to her plan?",
    "options": {
      "A": "Oral celecoxib 200 mg daily with a proton pump inhibitor for protection",
      "B": "Topical diclofenac 1 percent gel, measured with the dosing card, to both knees",
      "C": "Oral ibuprofen 400 mg 3 times daily, limited to the worst days of pain",
      "D": "A lidocaine 5 percent patch on each knee left in place continuously"
    },
    "answer": "B",
    "explanation": "Topical diclofenac gives local benefit with much lower systemic exposure, suiting her kidneys and ulcer history, with monitoring. Celecoxib still threatens kidney function even with gastric protection. Intermittent ibuprofen carries the same kidney and bleeding risks. Lidocaine patches are limited to 12 hours in 24 and have weak support in knee osteoarthritis.",
    "id": 63
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "A 72-year-old man with postherpetic neuralgia of the right chest wall has dizziness and unsteadiness on gabapentin, which he wishes to stop. His rash has healed completely, he lives alone, manages daily tasks well and has normal liver function. He asks for a treatment that will not make him drowsy. Which order is correct for him?",
    "options": {
      "A": "Lidocaine 5 percent patch, up to 6 patches, worn for 24 hours each day",
      "B": "Lidocaine 5 percent patch with a heating pad applied over it at night",
      "C": "Capsaicin 8 percent system applied by the patient at home every evening",
      "D": "Lidocaine 5 percent patch, up to 3, for 12 hours on and 12 hours off"
    },
    "answer": "D",
    "explanation": "The labeled regimen of up to 3 patches for 12 of every 24 hours treats this pain without sedation. Six patches worn around the clock exceeds labeled use and raises blood levels. Heat over the patch increases absorption and risks burns. The 8 percent capsaicin system is applied by trained professionals in a clinic, not nightly at home.",
    "id": 64
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "A 77-year-old woman is brought in after her son discovered she has been taking about 6,000 mg of acetaminophen daily for the past 5 days for a painful shoulder. She has mild nausea but looks otherwise well, and her vital signs are normal. Her last dose was 6 hours ago. What is the best approach?",
    "options": {
      "A": "Obtain drug level and liver tests, contact poison control and consider N-acetylcysteine",
      "B": "Plot a single level on the Rumack-Matthew nomogram and discharge if below the line",
      "C": "Reassure the family, since the absence of jaundice excludes significant liver injury",
      "D": "Give activated charcoal now and repeat liver tests at a visit next month"
    },
    "answer": "A",
    "explanation": "Repeated supratherapeutic ingestion is assessed with history, drug level, liver enzymes and early expert advice, with antidote treatment when indicated. The nomogram applies only to a single acute ingestion. Early toxicity is often silent, so lack of jaundice reassures falsely. Charcoal is not useful 6 hours after repeated dosing, and a month is far too late.",
    "id": 65
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "An 86-year-old nursing home resident with advanced dementia and hand osteoarthritis frequently rubs her eyes and face. Staff report that she grimaces and pulls her hands away during dressing. Her creatinine clearance is 28 milliliters per minute and her skin is intact. The family asks about creams for her hands. Which topical option should be avoided in particular?",
    "options": {
      "A": "Diclofenac 1 percent gel applied in measured amounts to the painful hands",
      "B": "Scheduled oral acetaminophen timed 30 to 60 minutes before morning dressing",
      "C": "Capsaicin 0.075 percent cream applied to her hands 4 times daily",
      "D": "Warm, not hot, water soaks for her hands before dressing each morning"
    },
    "answer": "C",
    "explanation": "Capsaicin on the hands of a person who rubs her eyes and face risks severe burning she cannot explain, and guidance advises against it for hand osteoarthritis. A measured topical NSAID on the hands is acceptable with observation. Timed acetaminophen is a sensible first step. Comfortably warm soaks with temperature checks can ease stiffness.",
    "id": 66
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "A 75-year-old man with knee osteoarthritis says diclofenac gel does not work and asks for tablets. On questioning, he applies a fingertip amount once daily when the pain is bad and has never seen the dosing card. He has hypertension, mild kidney disease and healthy skin. What is the best next step before changing therapy?",
    "options": {
      "A": "Switch to oral naproxen, since topical therapy has clearly failed for him",
      "B": "Teach 4 g 4 times daily to the knee and reassess in 2 to 4 weeks",
      "C": "Add a compounded cream containing several agents to the current gel application",
      "D": "Change to diclofenac 2 percent solution today and reassess in 2 to 4 weeks"
    },
    "answer": "B",
    "explanation": "He has not had a correct trial, so measured regular dosing followed by review is appropriate. Oral naproxen adds kidney and blood pressure risk without first testing the safer option. Compounded creams have not beaten placebo in good trials. Changing to a 2 percent solution without correcting how and how often he applies it is likely to repeat the same failure.",
    "id": 67
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "A 70-year-old woman with painful diabetic neuropathy of both feet could not tolerate duloxetine or pregabalin because of nausea and dizziness. Her feet have no ulcers, sensation is reduced and blood pressure is 134/78. She prefers a treatment given in the clinic only a few times a year. Which statement about the 8 percent capsaicin system is accurate?",
    "options": {
      "A": "The 8 percent capsaicin system is applied for 12 hours every night at home",
      "B": "The 8 percent system is used for shingles pain but not for diabetes",
      "C": "Low strength capsaicin cream applied once weekly gives the same effect as the system",
      "D": "A 30-minute clinic application may be repeated no sooner than every 3 months"
    },
    "answer": "D",
    "explanation": "The 8 percent system is approved for diabetic neuropathy of the feet, applied by a professional for 30 minutes and not repeated more often than every 3 months. It is not a nightly home patch. Its approval includes both shingles neuralgia and diabetic foot neuropathy. A weekly low strength cream cannot reproduce the effect and needs several daily applications.",
    "id": 68
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "A 68-year-old man with cirrhosis from past heavy drinking, abstinent for 3 years, has moderate back and knee pain that limits walking. He previously had ascites, now controlled with diuretics, and his kidney function is near normal today. He asks which pain medicine is safest for regular use. What is the most appropriate recommendation?",
    "options": {
      "A": "Acetaminophen up to about 2,000 mg daily, with monitoring and avoidance of NSAIDs",
      "B": "Ibuprofen 600 mg 3 times daily, since the liver does not metabolize it much",
      "C": "Acetaminophen 4,000 mg daily, because abstinence restores full liver drug handling",
      "D": "Avoid acetaminophen and start a long acting opioid at bedtime instead"
    },
    "answer": "A",
    "explanation": "A modest acetaminophen total is generally the safest systemic choice in cirrhosis. NSAIDs can cause kidney failure, worsen ascites and provoke bleeding. A full 4,000 mg ceiling ignores persisting structural liver disease despite abstinence. Avoiding acetaminophen in favor of a long acting opioid risks encephalopathy and respiratory depression.",
    "id": 69
  },
  {
    "domain": "pharmacology",
    "chapter": 7,
    "question": "A home health nurse visits an 84-year-old man with dementia and finds 4 lidocaine patches on his back, 2 of them dated 2 days ago. His daughter says he has been a little more confused and sleepy. The family keeps a small dog that sometimes chews discarded items. Which action is most appropriate now?",
    "options": {
      "A": "Remove the 2 patches dated 2 days ago and keep the same daily routine",
      "B": "Change to 1.8 percent lidocaine systems, leaving the number of patches on his back unchanged",
      "C": "Remove them all, evaluate the confusion and set a dated application and removal routine",
      "D": "Remove all patches and start low dose gabapentin the same day for his back"
    },
    "answer": "C",
    "explanation": "Accumulated patches exceed labeled use and may contribute to toxicity, so removal, assessment for other causes of confusion, documentation and safe disposal away from the dog are needed. Removing just the older patches without evaluating him or changing the routine invites a repeat. A lower strength system in the same number does not fix the application error or explain the confusion. Starting gabapentin adds sedation to a person who is already confused and sleepy.",
    "id": 70
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "An 80-year-old man with knee osteoarthritis takes apixaban for atrial fibrillation and has a history of a duodenal ulcer that bled 4 years ago. His creatinine clearance is 48 milliliters per minute. Scheduled acetaminophen gives partial relief, and he asks to start ibuprofen, which a friend recommends. What is the most appropriate recommendation?",
    "options": {
      "A": "Ibuprofen 400 mg 3 times daily with meals, together with omeprazole 20 mg each morning",
      "B": "Celecoxib 200 mg daily, since it does not affect his platelets",
      "C": "Naproxen 250 mg twice daily with food to protect his stomach lining",
      "D": "Avoid oral NSAIDs and add a topical NSAID plus knee therapy"
    },
    "answer": "D",
    "explanation": "A prior bleeding ulcer plus an anticoagulant makes oral anti-inflammatory therapy unacceptably dangerous, while a topical agent gives local relief with little systemic exposure. Gastric protection lowers but does not remove the risk with ibuprofen. Celecoxib spares platelets yet can still cause bleeding in an anticoagulated person and affects the kidneys. Taking naproxen with food does not prevent systemic mucosal injury.",
    "id": 71
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "A 76-year-old woman with hypertension takes lisinopril and hydrochlorothiazide. She began naproxen 10 days ago for back pain and then had 3 days of vomiting and poor intake. Today her creatinine has risen from 1.0 to 2.1 milligrams per deciliter and potassium is 5.6. What is the most likely explanation?",
    "options": {
      "A": "Progression of chronic kidney disease from long standing high blood pressure",
      "B": "Acute kidney injury from NSAID, ACE inhibitor, diuretic and volume loss together",
      "C": "Urinary obstruction from spinal disease, since back pain preceded the rise",
      "D": "Acute interstitial nephritis caused by her long term daily use of lisinopril"
    },
    "answer": "B",
    "explanation": "The combination of an NSAID, an ACE inhibitor and a diuretic during vomiting sharply reduces filtration and raises potassium. Gradual chronic progression would not double creatinine within days. Obstruction is possible but back pain alone does not establish it, and the drug history is compelling. Interstitial nephritis is not a typical effect of long term lisinopril and does not fit this timing as well.",
    "id": 72
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "A 71-year-old man takes aspirin 81 mg daily after a coronary stent placed 2 years ago. He occasionally needs ibuprofen for a painful ankle. His blood pressure and kidney function are normal, he takes no anticoagulant, and his cardiologist agrees that short use is acceptable. What advice about timing protects aspirin's antiplatelet effect?",
    "options": {
      "A": "Take immediate release aspirin at least 30 minutes before ibuprofen",
      "B": "Take ibuprofen 30 minutes before the aspirin so it is absorbed first",
      "C": "Swallow both tablets together with a full meal so that the two absorb evenly over time",
      "D": "Skip aspirin on the days he takes ibuprofen to limit stomach bleeding"
    },
    "answer": "A",
    "explanation": "Aspirin taken first can acetylate platelet cyclooxygenase before ibuprofen occupies the site. Ibuprofen taken shortly before aspirin blocks access and weakens protection. Taking both together allows the same interference. Stopping aspirin after a stent risks thrombosis and does not address the interaction in a safe way.",
    "id": 73
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "An 83-year-old woman with symptomatic heart failure, stage 4 chronic kidney disease and type 2 diabetes has a painful flare of gout in the left midfoot that stops her from walking. Infection has been excluded by aspiration. She takes furosemide and no anticoagulant. Which treatment is most appropriate for this flare?",
    "options": {
      "A": "Indomethacin 50 mg 3 times daily with meals for 5 days, then stop the course",
      "B": "Naproxen 500 mg twice daily with a proton pump inhibitor",
      "C": "A short corticosteroid course with daily glucose monitoring",
      "D": "Celecoxib 200 mg twice daily until the swelling fully resolves"
    },
    "answer": "C",
    "explanation": "A brief corticosteroid course avoids the kidney and fluid effects that make NSAIDs dangerous here, provided glucose is watched. Indomethacin has marked central and kidney toxicity. Naproxen with gastric protection still harms her kidneys and heart. Celecoxib is also a nephrotoxic, sodium retaining drug and offers no safety in heart failure.",
    "id": 74
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "A 74-year-old man with bipolar disorder has been stable on lithium for years. He took ibuprofen 600 mg 3 times daily for 6 days for shoulder pain, and now his wife reports a new coarse tremor, unsteady gait and confusion. His creatinine is mildly raised. What is the best next step?",
    "options": {
      "A": "Add a benzodiazepine for the tremor and continue both of the medicines",
      "B": "Stop ibuprofen, hold lithium, obtain a level urgently and assess him now",
      "C": "Change ibuprofen to naproxen, since it does not alter lithium handling",
      "D": "Arrange routine lithium level testing at his psychiatry visit next month"
    },
    "answer": "B",
    "explanation": "NSAIDs lower lithium clearance, and these features suggest toxicity that needs immediate assessment and a level. A benzodiazepine would mask signs and add fall and delirium risk. Naproxen also raises lithium levels. Waiting a month for routine testing risks severe neurologic and kidney injury.",
    "id": 75
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "A 69-year-old robust woman with no heart, kidney or ulcer disease and normal blood pressure has severe pain from an acute flare of knee osteoarthritis that keeps her from work in her garden. She takes no other medicines. Topical therapy and acetaminophen were inadequate. Which prescription best reflects good practice for her?",
    "options": {
      "A": "Ketorolac 10 mg 4 times daily by mouth for 4 weeks, then review",
      "B": "Ibuprofen 800 mg 3 times daily with food for 6 weeks, then review",
      "C": "Piroxicam 20 mg daily with food for 6 months, since once daily dosing aids adherence",
      "D": "Naproxen 250 mg twice daily with a proton pump inhibitor for 10 days, then review"
    },
    "answer": "D",
    "explanation": "A short, low dose, clearly ended course with gastric protection for age suits this acute flare. Ketorolac is limited to 5 days and is best avoided in older adults. High dose ibuprofen for 6 weeks without gastric protection invites harm, and food does not provide that protection. Piroxicam has a very long half-life and is a poor choice for long use in late life.",
    "id": 76
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "An 87-year-old nursing home resident with dementia and hypertension has been increasingly breathless for the past week, has gained 3 kilograms and has new leg edema. The medication record shows an as needed ibuprofen order given 3 times daily for 9 days for hip pain. What should be done first?",
    "options": {
      "A": "Increase her evening fluid intake to protect her kidneys from the drug",
      "B": "Add a second diuretic and continue the ibuprofen until pain resolves",
      "C": "Stop ibuprofen, assess for heart failure and check kidney function and potassium",
      "D": "Start an antibiotic for presumed aspiration pneumonia without further testing"
    },
    "answer": "C",
    "explanation": "Weight gain, edema and breathlessness after repeated NSAID doses suggest drug related fluid overload and possible kidney injury, which need prompt assessment and removal of the drug. More fluid would worsen overload. Adding a diuretic while continuing the cause sustains the harm and risks kidney injury. Antibiotics without assessment ignore the likely explanation.",
    "id": 77
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "A 78-year-old woman with a past uncomplicated ulcer and low cardiovascular risk has inflammatory hand pain that has not responded to other options. Her rheumatologist believes an oral NSAID is justified. Her creatinine clearance is 62 milliliters per minute and she takes no anticoagulant. Which regimen offers the most gastrointestinal protection?",
    "options": {
      "A": "Celecoxib at a low dose plus a daily proton pump inhibitor",
      "B": "Naproxen at a low dose combined with a standard dose of famotidine",
      "C": "Ibuprofen at a low dose taken with milk and meals each time",
      "D": "Enteric coated diclofenac taken alone to avoid contact with the stomach"
    },
    "answer": "A",
    "explanation": "A COX-2 selective drug plus a proton pump inhibitor gives the greatest reduction in ulcer complications when an NSAID cannot be avoided. Standard dose famotidine is weaker protection against gastric ulcers. Food and milk ease symptoms but do not stop systemic injury. Enteric coating does not prevent the systemic prostaglandin loss that causes ulcers.",
    "id": 78
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "A 67-year-old man with asthma and nasal polyps reports that aspirin once caused severe wheezing and nasal congestion requiring emergency care. He now has acute low back pain, normal kidney function and no heart disease. His daughter suggests he take over-the-counter ibuprofen from her cabinet. What is the best advice?",
    "options": {
      "A": "Ibuprofen is safe, because it is a different chemical from aspirin",
      "B": "A half dose of ibuprofen is safe if taken after a full meal",
      "C": "Naproxen is a safe substitute because the reaction was specific to aspirin",
      "D": "Avoid COX-1 inhibiting NSAIDs and use acetaminophen with active care"
    },
    "answer": "D",
    "explanation": "His history suggests aspirin exacerbated respiratory disease, in which other COX-1 inhibitors can provoke similar bronchospasm. Chemical difference from aspirin does not protect, since the mechanism is shared. A smaller dose with food can still trigger a severe reaction. Naproxen is also a COX-1 inhibitor with the same risk.",
    "id": 79
  },
  {
    "domain": "pharmacology",
    "chapter": 8,
    "question": "A 72-year-old man had a hip replacement and was discharged on celecoxib 200 mg twice daily with no stop date. At a 6-week visit his pain is mild, his blood pressure is higher than before surgery and he still takes it. He also has stable coronary disease. What should the clinician do?",
    "options": {
      "A": "Continue at the same dose and add a second blood pressure drug",
      "B": "Stop it, offer acetaminophen and recheck blood pressure and kidneys",
      "C": "Switch to diclofenac by mouth, which carries lower cardiovascular risk",
      "D": "Halve the aspirin dose so that celecoxib can safely be continued longer"
    },
    "answer": "B",
    "explanation": "Pain is now mild, blood pressure has risen and coronary disease raises his risk, so the drug should stop with a simple alternative and follow up. Adding a blood pressure drug treats the side effect while leaving an unnecessary NSAID in place. Diclofenac carries a higher cardiovascular signal. Changing aspirin to accommodate an unnecessary NSAID removes proven protection.",
    "id": 80
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "An 86-year-old woman with a painful new vertebral compression fracture cannot sit up despite scheduled acetaminophen. She has never taken opioids, has normal cognition, no lung disease and a creatinine clearance of 40 milliliters per minute. Her daughter can stay with her this week and help record doses. Which initial opioid order is most appropriate?",
    "options": {
      "A": "Extended release oxycodone 10 mg every 12 hours on a fixed schedule until the fracture heals",
      "B": "Immediate release oxycodone 2.5 mg every 4 to 6 hours as needed, plus laxative",
      "C": "Fentanyl transdermal system 25 mcg per hour changed every 72 hours",
      "D": "Codeine 60 mg every 4 hours on a fixed schedule for one full month"
    },
    "answer": "B",
    "explanation": "A small immediate release dose with bowel prophylaxis, time limited use and observation fits an opioid naive older adult with acute severe pain. Extended release products are not for starting therapy in this situation. A fentanyl patch is only for opioid tolerant patients and is dangerous here. Codeine is unpredictable through CYP2D6, and a month of high fixed dosing is excessive.",
    "id": 81
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "An 81-year-old man takes immediate release morphine 15 mg every 4 hours for metastatic bone pain. Over the past 4 days he has developed jerking movements, agitation and visual hallucinations. He has been drinking little, and his creatinine clearance has fallen from 60 to 22 milliliters per minute. What is the best next step?",
    "options": {
      "A": "Increase the morphine dose, since agitation suggests his pain is undertreated",
      "B": "Add haloperidol and a benzodiazepine while keeping the same morphine schedule",
      "C": "Change to codeine on a schedule, because it is milder than morphine",
      "D": "Rotate to a safer opioid with a reduced dose and address hydration and causes"
    },
    "answer": "D",
    "explanation": "Accumulating morphine metabolites with falling clearance explain myoclonus and hallucinations, so rotating to an agent such as fentanyl or a cautious hydromorphone at a reduced dose and correcting contributors is appropriate. More morphine worsens toxicity. Sedatives hide signs and add risk while the cause continues. Codeine converts to morphine and is a poor substitute in kidney impairment.",
    "id": 82
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "A 77-year-old woman with spinal and knee pain takes oxycodone 5 mg 4 times daily. Another clinician recently added tramadol 50 mg 3 times daily for breakthrough discomfort, and she has taken sertraline for years. Using the CDC conversion factors, what is her total daily morphine milligram equivalent, and what concern follows?",
    "options": {
      "A": "About 60, with added serotonin and seizure risk from tramadol",
      "B": "About 20, because tramadol does not count toward opioid exposure",
      "C": "About 30, since oxycodone and morphine are equal milligram for milligram",
      "D": "About 120, because tramadol and oxycodone both convert at a factor of 1.5"
    },
    "answer": "A",
    "explanation": "Oxycodone 20 mg times 1.5 is 30, and tramadol 150 mg times 0.2 is 30, for 60 MME, and tramadol with sertraline raises serotonin toxicity and seizure risk. Tramadol does count. Oxycodone is 1.5 times morphine, not equal, so 30 ignores tramadol and misstates the factor logic. Tramadol uses 0.2, so 120 overstates the total greatly.",
    "id": 83
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "A 79-year-old man with chronic low back pain takes oxycodone 10 mg every 6 hours with good adherence but now has confusion and 2 falls. No new cause of pain or delirium is found, and his creatinine clearance is 45 milliliters per minute. The team rotates to oral hydromorphone. Which starting total daily dose is most appropriate?",
    "options": {
      "A": "40 mg daily, matching the oxycodone milligram for milligram dose",
      "B": "12 mg daily, the calculated equivalent without any dose reduction at all",
      "C": "6 to 9 mg daily, after reducing the calculated equivalent for safety",
      "D": "2 mg daily, a tenth of the equivalent, to eliminate any sedation risk"
    },
    "answer": "C",
    "explanation": "Oxycodone 40 mg is 60 MME, which equals 12 mg of hydromorphone, then reduced by 25 to 50 percent for incomplete cross-tolerance and frailty, giving 6 to 9 mg. Milligram matching would be a massive overdose. The unreduced equivalent ignores incomplete cross-tolerance. A tenth of the equivalent risks withdrawal and severe pain.",
    "id": 84
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "A 73-year-old woman with severe osteoarthritis and stage 4 chronic kidney disease is not a surgical candidate. After careful evaluation and discussion she will begin long-term opioid therapy, having never used one regularly. Her pain is stable and her skin is healthy. Which option is generally most suitable to start?",
    "options": {
      "A": "Buprenorphine transdermal 5 mcg per hour, changed every 7 days",
      "B": "Morphine extended release 15 mg taken every 12 hours each day",
      "C": "Methadone 5 mg every 8 hours, with the dose titrated upward at weekly intervals",
      "D": "Transdermal fentanyl 12 mcg per hour changed every 3 days"
    },
    "answer": "A",
    "explanation": "Low dose buprenorphine patch is well suited to stable pain with kidney impairment and has a ceiling on respiratory depression. Morphine metabolites accumulate and extended release is a poor start. Methadone needs specialist handling with accumulation and QT risk. Fentanyl patches require prior opioid tolerance even at low strength.",
    "id": 85
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "A 68-year-old man with painful bone metastases takes long acting morphine 60 mg every 12 hours with good baseline control. He needs an immediate release dose for breakthrough pain before washing and dressing each morning. His kidney function is normal and he is alert. Which breakthrough dose is most appropriate?",
    "options": {
      "A": "Morphine immediate release 60 mg, which equals half his daily total",
      "B": "Morphine immediate release 2.5 mg, regardless of his regular opioid dose",
      "C": "Morphine immediate release 15 mg, about one eighth of his daily total",
      "D": "Extended release morphine 30 mg taken as needed before morning care"
    },
    "answer": "C",
    "explanation": "His total is 120 mg daily, and breakthrough doses are often about 10 to 15 percent, so roughly 12 to 18 mg. A 60 mg dose is excessive and risks overdose. A tiny fixed dose unrelated to his tolerance would be ineffective. Extended release products act too slowly for breakthrough pain.",
    "id": 86
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "An 84-year-old woman has taken oxycodone for hip pain for 5 days and has not had a bowel movement since it started. She has no abdominal pain, vomiting or distension, is passing gas, and has been taking docusate each day as prescribed. What is the most appropriate change to her regimen?",
    "options": {
      "A": "Add psyllium powder with minimal fluid to bulk the stool gently",
      "B": "Add a stimulant laxative such as senna and an osmotic agent if needed",
      "C": "Stop all laxatives, since tolerance to constipation develops within a week",
      "D": "Give methylnaltrexone at once before trying any conventional laxative"
    },
    "answer": "B",
    "explanation": "Stimulant and osmotic laxatives are first line for opioid induced constipation. Bulk fiber with little fluid can worsen impaction. Tolerance to opioid constipation does not develop. Peripheral antagonists are considered when laxatives fail and obstruction has been excluded.",
    "id": 87
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "An 88-year-old nursing home resident with dementia has used a transdermal fentanyl patch for longstanding pain. Today she has a temperature of 38.9 degrees Celsius from pneumonia, is very drowsy and is breathing only 8 times per minute. A heating pad is found covering the patch. What should be done first?",
    "options": {
      "A": "Give an antipyretic, continue the current patch and recheck the resident in 4 hours",
      "B": "Remove the heating pad and replace the patch with one of the same strength",
      "C": "Give one dose of naloxone, leave the patch in place and recheck in 4 hours",
      "D": "Remove heat and patch, support breathing, give naloxone as needed and monitor"
    },
    "answer": "D",
    "explanation": "Fever and external heat increase fentanyl delivery, causing toxicity, so removing heat and the patch, supporting breathing, naloxone and extended monitoring are needed, since drug persists. An antipyretic with the patch left on lets overdose continue. A new patch of the same strength keeps delivering fentanyl to a person already toxic. One dose of naloxone wears off while the patch keeps releasing drug.",
    "id": 88
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "A 70-year-old man with chronic neuropathic and joint pain began an opioid 3 weeks ago after other measures failed. His PEG score is unchanged, he still cannot walk to the corner store and he feels foggy during the day. He now asks for a higher dose. What is the best response?",
    "options": {
      "A": "Double the dose, since 3 weeks is long enough to prove tolerance",
      "B": "Add a benzodiazepine to help him cope with the persistent pain",
      "C": "Reassess diagnosis and plan, taper the opioid and use other treatments",
      "D": "Continue the same dose, encourage more activity and reassess in 6 months"
    },
    "answer": "C",
    "explanation": "No functional benefit plus cognitive harm after a fair trial argues for tapering and revisiting the diagnosis and nonopioid options. Escalation is unlikely to help and raises risk. A benzodiazepine with an opioid increases overdose and fall risk. Continuing the same dose for 6 more months exposes him to harm without benefit, even with advice to be more active.",
    "id": 89
  },
  {
    "domain": "pharmacology",
    "chapter": 9,
    "question": "A 75-year-old woman with moderate cirrhosis and a past episode of hepatic encephalopathy fractures her wrist and needs stronger analgesia than acetaminophen for several days. She takes lactulose, is currently alert and lives with her son, who is able to watch her closely. Which approach to opioid treatment is most appropriate?",
    "options": {
      "A": "Small spaced immediate release opioid doses with close mental checks",
      "B": "Regular extended release opioid at standard adult doses for steady relief",
      "C": "High dose tramadol every 6 hours, because it spares the liver",
      "D": "A combination tablet taken up to 4,000 mg of acetaminophen each day"
    },
    "answer": "A",
    "explanation": "Cautious small doses at longer intervals with splinting, elevation and monitoring for asterixis and constipation limit encephalopathy risk. Extended release at full dose accumulates. Tramadol is liver metabolized, lowers seizure threshold and is not liver sparing. A combination totaling 4,000 mg of acetaminophen exceeds safe limits for cirrhosis.",
    "id": 90
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A 79-year-old woman with chronic obstructive pulmonary disease takes oxycodone 30 mg daily for spinal pain and lorazepam at night. Her creatinine clearance is 45 milliliters per minute. She is stable today, but her husband, who shares the home, worries about her breathing during sleep. Which action best improves her safety now?",
    "options": {
      "A": "Prescribe nasal naloxone, teach her husband and plan sedative reduction with her",
      "B": "Change lorazepam to zolpidem at bedtime and review her sleep and breathing in 4 weeks",
      "C": "Increase her home oxygen at night to protect against slow breathing",
      "D": "Stop the oxycodone today, since breathing risk outweighs any pain benefit"
    },
    "answer": "A",
    "explanation": "Naloxone with teaching and a gradual reduction of the benzodiazepine address the main dangers without abandoning pain care. Changing lorazepam to zolpidem keeps a sedative that adds to respiratory depression with the opioid. Oxygen can mask hypoventilation and does not restore breathing drive. Abrupt opioid discontinuation risks withdrawal, severe pain and distress, and a planned approach is safer.",
    "id": 91
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A 76-year-old man has taken oxycodone 40 mg daily for 4 years for hip and knee osteoarthritis. His walking and daily activities have not improved and he has fallen twice. He agrees to reduce the dose but fears withdrawal. He has coronary disease and lives alone. What tapering plan is most appropriate?",
    "options": {
      "A": "Cut the dose in half this week and stop it within 2 weeks",
      "B": "Stop the oxycodone now and provide clonidine for any withdrawal symptoms",
      "C": "Reduce by about 10 percent monthly, with pauses allowed and close follow up",
      "D": "Switch to a fentanyl patch, then remove it after 1 week"
    },
    "answer": "C",
    "explanation": "After years of use, slow reductions of roughly 10 percent per month or less, with flexibility and monitoring, are better tolerated and safer. Halving and stopping quickly risks withdrawal, pain crisis and suicide. Clonidine after abrupt stopping can cause hypotension and falls and does not prevent harm. A short fentanyl bridge is unsafe and adds no benefit.",
    "id": 92
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A 72-year-old man on long term oxycodone for back pain takes more than prescribed, has tried and failed to cut down, describes strong craving and has stopped seeing his friends. He has no diversion or other drug use, and his liver tests are normal. Which assessment best fits this pattern?",
    "options": {
      "A": "Physical dependence without disorder, since withdrawal is an expected effect of treatment",
      "B": "Opioid use disorder, because several DSM criteria beyond tolerance and withdrawal are met",
      "C": "Expected social withdrawal of aging with loneliness, which needs no specific diagnosis or addiction treatment",
      "D": "Opioid use disorder cannot be diagnosed in a person with a legitimate prescription"
    },
    "answer": "B",
    "explanation": "Using more than intended, failed cutting down, craving and giving up social activity meet at least 4 criteria, indicating moderate disorder. Physical dependence alone does not include these behaviors. Attributing them to aging misses a treatable condition. A valid prescription does not exclude the diagnosis; only tolerance and withdrawal are discounted under proper supervision.",
    "id": 93
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A 74-year-old woman with opioid use disorder last used a short acting opioid 18 hours ago. She now has yawning, sweating, aching and restlessness, with a COWS score of 13. Her kidney function is moderately reduced and she takes no sedatives. She wants treatment today. What is the best initial therapy?",
    "options": {
      "A": "Buprenorphine with naloxone, starting at a small dose and titrating to symptoms",
      "B": "Extended release naltrexone injection today to block further opioid use",
      "C": "A high dose benzodiazepine to settle her withdrawal symptoms before any other treatment",
      "D": "Methadone prescribed from the office and filled at a retail pharmacy"
    },
    "answer": "A",
    "explanation": "She is in moderate withdrawal, so buprenorphine with careful titration is appropriate and safe in kidney impairment. Naltrexone needs about 7 to 10 opioid free days and would precipitate severe withdrawal. Benzodiazepines add respiratory depression and do not treat the disorder. Methadone for opioid use disorder is dispensed only through certified treatment programs.",
    "id": 94
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "An 83-year-old man who uses a fentanyl patch for cancer pain is found at home hard to rouse, breathing only 7 times per minute. His daughter has a 4 mg naloxone nasal spray and has just called emergency services. What should she do next while waiting for help to arrive?",
    "options": {
      "A": "Remove the patch and watch him closely until the ambulance arrives",
      "B": "Give 1 spray and let him sleep, since the effect lasts longer than fentanyl",
      "C": "Give 1 spray and leave the patch in place so his cancer pain stays controlled",
      "D": "Remove the patch, give naloxone, repeat if unresponsive and await emergency transport"
    },
    "answer": "D",
    "explanation": "Removing the source, giving naloxone, repeating every 2 to 3 minutes if unresponsive and arranging emergency observation are correct. Removing the patch and waiting delays reversal, and fentanyl already in the skin keeps being absorbed. Naloxone wears off before fentanyl, so sleeping it off is dangerous. Leaving the patch on to control cancer pain continues the source of the overdose.",
    "id": 95
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A 70-year-old woman who takes buprenorphine with naloxone 12 mg daily for opioid use disorder is admitted with a hip fracture after falling at home. She has moderate to severe pain despite scheduled acetaminophen, her kidney function is normal and surgery is planned for tomorrow. Which pain plan is most appropriate?",
    "options": {
      "A": "Stop buprenorphine for a week so that other opioids can work fully",
      "B": "Continue buprenorphine in divided doses, add a nerve block and titrated full agonists",
      "C": "Continue buprenorphine once daily and manage the fracture pain with nonopioid analgesia",
      "D": "Switch to extended release naltrexone before surgery to protect recovery"
    },
    "answer": "B",
    "explanation": "Continuing buprenorphine, splitting the dose, using regional anesthesia and adding monitored full agonists controls pain and protects recovery from opioid use disorder. Stopping it invites withdrawal and relapse. Once daily dosing with nonopioid drugs alone leaves a fracture undertreated, since the analgesic effect of buprenorphine is shorter than a day. Naltrexone blocks analgesia and is wrong before surgery.",
    "id": 96
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A 68-year-old man takes tramadol and oxycodone for knee and back pain, and a routine urine opiate immunoassay comes back negative. He says he takes both as prescribed, pill counts are correct and he has no other concerns. His measured kidney function is also normal. What is the best interpretation?",
    "options": {
      "A": "He is not taking his medicines and the prescriptions should be stopped",
      "B": "He is very likely diverting both drugs to another person who lives in his household",
      "C": "The screen often misses oxycodone and tramadol, so order specific confirmation",
      "D": "His kidneys excrete these drugs too slowly for them to appear in urine"
    },
    "answer": "C",
    "explanation": "A standard opiate immunoassay targets morphine and codeine and frequently misses oxycodone and tramadol, so confirmatory testing is required. Concluding nonadherence or diversion from a screen that cannot detect them risks serious error. Normal kidney function does not prevent appearance in urine, and the explanation lies in test design.",
    "id": 97
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "An 85-year-old woman receiving oxycodone after a wrist fracture is frequently drowsy and drifts off during conversation. She rouses easily to voice, breathes 12 times per minute and has stable blood pressure and normal oxygen saturation. Her nurse asks you what should be done. What is the most appropriate response?",
    "options": {
      "A": "Continue the same dose, since easy rousing to voice and stable vital signs mean she is safe",
      "B": "Lower the opioid dose, add nonopioid therapy and monitor her sedation closely",
      "C": "Give full dose intranasal naloxone and stop all analgesia for 2 days",
      "D": "Add modafinil so that she can stay awake for physical therapy sessions"
    },
    "answer": "B",
    "explanation": "Frequent drowsiness with drifting off corresponds to an unacceptable sedation level, so dose reduction, multimodal care and close monitoring are needed. Arousal alone does not make continuing safe. A full naloxone dose with no analgesia is excessive for a breathing, rousable patient and causes severe pain. A stimulant masks toxicity and adds cardiac risk.",
    "id": 98
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A 77-year-old man who is tapering long term opioids says at a routine visit that his life is not worth living and that he has been saving tablets. He is tearful, has no signs of overdose today and his family is present. What is the single most urgent priority now?",
    "options": {
      "A": "Speed up the taper so that fewer tablets are available to him quickly",
      "B": "Pause the taper, hold his present opioid dose and recheck his mood and sleep in 2 weeks",
      "C": "Prescribe an antidepressant and send him home with the saved tablets",
      "D": "Assess suicide risk now, secure the saved tablets and arrange urgent mental health care"
    },
    "answer": "D",
    "explanation": "Suicidal thoughts with stockpiled drugs need immediate assessment, removal of means, support and urgent care, and the taper should be paused and reviewed. Accelerating the taper raises distress and risk. Pausing the taper with a mood check in 2 weeks leaves an immediate danger unassessed. An antidepressant takes weeks and leaving tablets in the home leaves the means in place.",
    "id": 99
  },
  {
    "domain": "pharmacology",
    "chapter": 10,
    "question": "A home care nurse finds that oxycodone tablets for an 87-year-old woman with dementia disappear faster than ordered, yet she still cries out during transfers. Her grandson, who manages all of her medicines, becomes angry when the nurse asks him about the tablet count. What is the best next step?",
    "options": {
      "A": "Secure the medicines, assess her safety and involve adult protective services",
      "B": "Change to a fentanyl patch for steadier relief and keep the grandson as her medicine manager",
      "C": "Stop all opioids immediately, because someone in the home may be diverting",
      "D": "Count tablets again in 1 month before taking any action"
    },
    "answer": "A",
    "explanation": "Missing tablets with unrelieved pain raise concern for diversion and neglect, which require securing the supply, ensuring her comfort and safety and reporting to protective services. A fentanyl patch with the same manager does not protect her and can be diverted or misused. Abrupt stopping punishes the victim and risks withdrawal. Waiting a month to recount leaves a vulnerable person at harm and may breach reporting duties.",
    "id": 100
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "An 81-year-old woman with painful diabetic neuropathy takes hydrochlorothiazide. Her creatinine clearance is 48 mL/min and liver tests are normal. She started duloxetine 30 mg daily 3 weeks ago. Her son reports that she is now confused and unsteady, although her burning foot pain has eased somewhat. Which of the following is the best next step?",
    "options": {
      "A": "Increase duloxetine to 60 mg daily to complete an adequate analgesic trial",
      "B": "Order brain imaging first and continue duloxetine at the current dose meanwhile",
      "C": "Check serum sodium promptly and hold duloxetine while the result is pending",
      "D": "Add low-dose trazodone at night to improve sleep and reduce daytime confusion"
    },
    "answer": "C",
    "explanation": "New confusion and unsteadiness a few weeks after starting an SNRI in a very old woman on a thiazide point to hyponatremia from inappropriate antidiuretic hormone secretion, so sodium must be checked and the drug held. Raising duloxetine to 60 mg would deepen the likely problem. Brain imaging may be needed if findings are focal or unexplained, but continuing the suspect drug while waiting misses a reversible cause. Adding trazodone brings another CNS-active and serotonergic drug that can worsen both confusion and hyponatremia.",
    "id": 101
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "An 84-year-old woman weighing 52 kg has postherpetic neuralgia that persists despite a lidocaine patch. Her serum creatinine is 1.2 mg/dL, giving an estimated creatinine clearance near 29 mL/min. She lives alone, walks with a cane and takes amlodipine for hypertension. Which gabapentin prescription is the most appropriate starting plan?",
    "options": {
      "A": "100 mg at bedtime, increasing slowly to no more than 700 mg daily",
      "B": "300 mg 3 times daily, increasing weekly toward 3600 mg daily as tolerated",
      "C": "600 mg at bedtime, then adding a 600 mg morning dose after 3 days",
      "D": "300 mg twice daily, increasing every few days to 1400 mg daily"
    },
    "answer": "A",
    "explanation": "Gabapentin is excreted unchanged in urine, and at a clearance of 15 to 29 mL/min the labeled total is 200 to 700 mg daily, so a small bedtime dose with slow titration is right. The plan of 300 mg 3 times daily toward 3600 mg applies to preserved kidney function. Beginning with 600 mg at night and doubling within days invites sedation and falls. The regimen reaching 1400 mg daily fits a clearance of 30 to 59 mL/min, which is above hers.",
    "id": 102
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "A 76-year-old man with painful neuropathy from prior chemotherapy also has first-degree heart block, benign prostatic enlargement with a previous episode of retention, and mild memory loss. Creatinine clearance is 62 mL/min. A colleague suggests amitriptyline 25 mg at bedtime to help both pain and sleep. Which response is most appropriate?",
    "options": {
      "A": "Accept the plan, because bedtime dosing confines anticholinergic effects to sleeping hours",
      "B": "Substitute cyclobenzaprine at night, which offers similar sleep benefit with less cardiac risk",
      "C": "Accept the plan at 10 mg and obtain an electrocardiogram after 3 months of therapy",
      "D": "Decline the TCA and consider duloxetine with monitoring of sodium and tolerance"
    },
    "answer": "D",
    "explanation": "Heart block, urinary retention and memory loss each argue strongly against a tricyclic, and duloxetine is a reasonable alternative with adequate kidney function, while recognizing that evidence in chemotherapy neuropathy is modest and monitoring is required. Bedtime dosing of amitriptyline does not confine its effects, since the drug has a long half-life. Cyclobenzaprine is closely related to the tricyclics and is on the Beers avoid list. A lower dose with a delayed electrocardiogram still exposes him to conduction and bladder harm without baseline screening.",
    "id": 103
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "A 79-year-old woman takes oxycodone 5 mg 3 times daily for spinal compression fractures and has moderate COPD. A new burning radicular pain has appeared over the past month. Creatinine clearance is 50 mL/min. A consultant proposes adding pregabalin to her current opioid dose indefinitely. Which consideration should most strongly guide the decision?",
    "options": {
      "A": "Pregabalin is hepatically cleared, so her kidney function does not affect the dose",
      "B": "The combination raises risk of fatal respiratory depression and is generally avoided",
      "C": "Use is acceptable if the first dose is given at bedtime and oximetry is normal once",
      "D": "Naloxone reverses pregabalin sedation, so co-prescribing it makes the combination acceptable"
    },
    "answer": "B",
    "explanation": "The Beers Criteria and the 2019 FDA warning both flag opioid plus gabapentinoid use, particularly with lung disease and old age, and exceptions are mainly for switching off opioids or lowering the opioid dose. Pregabalin is renally eliminated, not cleared by the liver. One normal oximetry reading after a bedtime dose does not predict later nights, when sedation can accumulate and breathing in COPD can fail. Naloxone reverses the opioid component but has no action on pregabalin, so carrying it does not remove the risk.",
    "id": 104
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "A 70-year-old man of Han Chinese ancestry has 2 months of electric, stabbing pains in the right cheek triggered by shaving and chewing. Neurologic examination is normal and magnetic resonance imaging shows vascular contact with the trigeminal nerve. Creatinine clearance is 75 mL/min. Carbamazepine is planned. What should be done before the first dose?",
    "options": {
      "A": "Obtain a 24-hour urine collection to measure drug clearance and set the starting dose",
      "B": "Test for the HLA-B*1502 allele and check blood counts, sodium and liver tests",
      "C": "Perform spirometry to exclude respiratory depression risk associated with sodium channel blockers",
      "D": "Obtain an ECG and start at the full 400 mg twice daily if it is normal"
    },
    "answer": "B",
    "explanation": "People with Asian ancestry should be screened for HLA-B*1502 before carbamazepine because the allele predicts Stevens-Johnson syndrome and toxic epidermal necrolysis, and baseline counts, sodium and liver tests address its other main harms. Carbamazepine is mainly metabolized by the liver, so a 24-hour urine collection does not set the dose. Respiratory depression is not a typical hazard that calls for spirometry. An ECG does not replace allele testing and blood work, and starting at full dose invites dizziness, ataxia and hyponatremia.",
    "id": 105
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "An 83-year-old man with stage 4 chronic kidney disease, eGFR 24 mL/min, is admitted with 2 days of drowsiness and jerking movements. A week earlier an urgent care clinician prescribed baclofen 10 mg 3 times daily for back spasm. Glucose and sodium are normal and there are no focal signs. Which is the most likely cause?",
    "options": {
      "A": "Serotonin syndrome from an interaction between baclofen and his antihypertensive medicines",
      "B": "Baclofen withdrawal caused by irregular dosing during a period of poor oral intake",
      "C": "An anticholinergic crisis from baclofen blocking muscarinic receptors in the brain",
      "D": "Baclofen accumulation causing encephalopathy because the kidneys cannot clear the drug"
    },
    "answer": "D",
    "explanation": "Baclofen is renally excreted and causes drowsiness, confusion and myoclonus when it accumulates, which is why it should be avoided with reduced kidney function. Serotonin syndrome requires serotonergic drugs and baclofen is a GABA-B agonist, with no such interaction with ordinary antihypertensives. Withdrawal typically follows abrupt cessation of long-term therapy and produces agitation, hallucinations and seizures more than sleepiness. Baclofen toxicity is not a muscarinic blockade syndrome.",
    "id": 106
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "A 73-year-old woman with fibromyalgia, obesity and heart failure with preserved ejection fraction began pregabalin 6 weeks ago and now takes 150 mg daily. Her pain is slightly better, but she has new ankle edema and 3 kg of weight gain. Creatinine clearance is 58 mL/min. Which action is most appropriate?",
    "options": {
      "A": "Recognize pregabalin edema, taper it and reassess volume status and alternatives",
      "B": "Add furosemide 20 mg daily for the edema and continue the pregabalin unchanged",
      "C": "Increase pregabalin to 300 mg daily so that the analgesic trial reaches target",
      "D": "Switch directly to gabapentin, which belongs to a class free of fluid retention"
    },
    "answer": "A",
    "explanation": "Peripheral edema and weight gain are well known gabapentinoid effects that matter in heart failure, so tapering the drug, checking for heart failure worsening and choosing another approach is best. Adding furosemide to treat a drug effect creates a prescribing cascade with risks of kidney injury and falls. Doubling the dose would likely worsen fluid retention for limited added relief. Gabapentin shares the same mechanism and also causes peripheral edema, so it is not free of this problem.",
    "id": 107
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "An 88-year-old nursing home resident with advanced dementia and documented postherpetic neuralgia over a small area of the left chest winces and pulls away during bathing. The skin is now intact. He takes 2 antidepressants and an antipsychotic, and fell twice last month without injury. Which analgesic addition is most appropriate?",
    "options": {
      "A": "Gabapentin 300 mg 3 times daily with a behavior chart to record response",
      "B": "Nortriptyline 25 mg at bedtime, which also helps sleep and nighttime agitation",
      "C": "A lidocaine 5% patch over the painful area for up to 12 hours daily",
      "D": "Carisoprodol before bathing to relax him and reduce guarding during personal care"
    },
    "answer": "C",
    "explanation": "A small focal area of intact skin suits a lidocaine patch, which adds almost no CNS burden in a frail resident who already takes 3 CNS-active drugs and has fallen. Gabapentin at 900 mg daily is a large starting load that would add sedation and fall risk. Nortriptyline brings anticholinergic and cardiac effects and a fourth CNS-active drug. Carisoprodol is a sedating muscle relaxant on the Beers avoid list and does not treat neuralgia.",
    "id": 108
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "A 75-year-old man takes duloxetine 60 mg daily with good relief of diabetic neuropathy. He is now prescribed ciprofloxacin for a urinary infection and tizanidine for night-time leg cramps by a clinician at another practice. Blood pressure is 118/70 mm Hg and creatinine clearance is 55 mL/min. Which change is most urgent?",
    "options": {
      "A": "Stop duloxetine for the antibiotic course, then restart at 60 mg the following week",
      "B": "Reduce tizanidine to 1 mg 3 times daily while both other drugs continue unchanged",
      "C": "Continue all three drugs and have him check his blood pressure at home daily",
      "D": "Cancel tizanidine, which is contraindicated with ciprofloxacin, and reconsider the antibiotic"
    },
    "answer": "D",
    "explanation": "Ciprofloxacin strongly inhibits CYP1A2 and can raise tizanidine levels many fold, causing profound hypotension and sedation, so the pair is contraindicated; the same inhibition also raises duloxetine levels, making another antibiotic worth considering. Stopping duloxetine abruptly invites withdrawal and leaves the dangerous tizanidine interaction in place. A smaller tizanidine dose does not make a contraindicated combination safe. Home blood pressure checks while all three drugs continue would detect the harm after it starts instead of preventing it.",
    "id": 109
  },
  {
    "domain": "pharmacology",
    "chapter": 11,
    "question": "A 69-year-old woman has taken gabapentin 900 mg daily for 4 months for nonspecific low back pain without leg symptoms. Her sensory examination is normal, she reports no change in pain or activity, and she feels foggy in the mornings. Creatinine clearance is 66 mL/min. What is the best plan?",
    "options": {
      "A": "Raise gabapentin to 2400 mg daily because the current dose is below target",
      "B": "Taper gabapentin gradually and begin exercise-based therapy with agreed functional goals",
      "C": "Stop gabapentin today and begin cyclobenzaprine at night to cover the transition",
      "D": "Add pregabalin 75 mg twice daily to strengthen the effect on the same channel"
    },
    "answer": "B",
    "explanation": "Gabapentin lacks benefit for nonneuropathic low back pain and is causing harm, so a gradual taper with active therapy is appropriate. Raising the dose pursues a drug that has no mechanism target and would likely worsen cognition. Stopping abruptly risks withdrawal symptoms, and cyclobenzaprine is a Beers drug to avoid. Adding pregabalin duplicates the same mechanism, doubling sedation without a reason to expect relief.",
    "id": 110
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "An 80-year-old man with chronic knee pain takes lisinopril, furosemide and low-dose aspirin. He started naproxen from a store 10 days ago. After 2 days of diarrhea with poor oral intake, his creatinine has risen from 1.1 to 2.4 mg/dL and potassium is 5.8 mEq/L. Which explanation best accounts for these findings?",
    "options": {
      "A": "Aspirin nephrotoxicity, which explains the potassium rise through direct tubular injury at low dose",
      "B": "Acute kidney injury from an NSAID combined with a diuretic and ACE inhibitor during volume loss",
      "C": "Progression of underlying chronic kidney disease that happened to coincide with a new analgesic",
      "D": "Acute interstitial nephritis from furosemide, unrelated to the recent diarrhea, the naproxen or his volume status"
    },
    "answer": "B",
    "explanation": "The NSAID, diuretic and ACE inhibitor together remove the kidney's main defenses of blood flow and filtration pressure, and diarrhea adds volume loss, which explains both the creatinine and potassium rise. Low-dose aspirin is not a usual cause of this picture. Chronic kidney disease does not double creatinine in 10 days. Interstitial nephritis from furosemide is uncommon and fits poorly when a new NSAID and volume loss explain the timing.",
    "id": 111
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "A 77-year-old woman has used a fentanyl patch 25 mcg per hour for 6 months for cancer pain with good effect. She was given clarithromycin 3 days ago for a chest infection. Her daughter finds her very sleepy with slow breathing and small pupils. Creatinine clearance is 52 mL/min. What best explains this?",
    "options": {
      "A": "Clarithromycin induces CYP3A4 and speeds conversion of fentanyl to a toxic active metabolite",
      "B": "Fever has lowered skin absorption from the patch and caused withdrawal with paradoxical sedation",
      "C": "Clarithromycin blocks CYP2D6, which prevents fentanyl from leaving the body through the kidneys",
      "D": "Clarithromycin inhibits CYP3A4, so fentanyl levels have risen and caused opioid toxicity"
    },
    "answer": "D",
    "explanation": "Fentanyl is cleared by CYP3A4, and clarithromycin is a strong inhibitor, so levels climb over days and produce sedation, miosis and hypoventilation; naloxone and patch removal with close monitoring are needed. Induction would lower levels, not raise them. Fever increases patch absorption and does not cause sedation through withdrawal. CYP2D6 is not the fentanyl pathway, and that enzyme has no role in renal excretion of the drug.",
    "id": 112
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "An 83-year-old man takes warfarin for a mechanical heart valve, with a stable INR of 2.8. His physician starts scheduled acetaminophen 1 g 3 times daily for hip osteoarthritis. He drinks no alcohol, eats regularly, liver tests are normal and creatinine clearance is 45 mL/min. Which monitoring plan is most appropriate?",
    "options": {
      "A": "Check the INR within about a week, because regular acetaminophen at this dose can raise it",
      "B": "Keep the usual monthly INR schedule, because acetaminophen has no effect on warfarin",
      "C": "Replace acetaminophen with celecoxib, which avoids any interaction with warfarin therapy",
      "D": "Reduce the warfarin dose by half on the day the scheduled acetaminophen is started"
    },
    "answer": "A",
    "explanation": "Regular acetaminophen above about 2 g daily for several days can raise the INR, so an early check allows a measured adjustment while keeping the safest analgesic. The claim that there is no interaction is mistaken. Celecoxib is an NSAID that adds bleeding risk with warfarin and can also raise the INR through metabolic effects. Halving warfarin in advance risks valve thrombosis, since the size of any change cannot be predicted.",
    "id": 113
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "A 79-year-old woman with long-standing depression takes paroxetine 30 mg daily. A dentist prescribes codeine with acetaminophen after an extraction. She reports that it does nothing for the pain even at the maximum prescribed frequency. Creatinine clearance is 55 mL/min and liver tests are normal. What is the best interpretation?",
    "options": {
      "A": "Paroxetine induces CYP3A4, so codeine is destroyed before it can reach opioid receptors",
      "B": "She has developed opioid tolerance from her antidepressant and needs a higher codeine dose",
      "C": "Paroxetine blocks CYP2D6, so little codeine is converted to morphine, its active form",
      "D": "Her kidneys are excreting codeine unchanged too quickly for adequate analgesic effect"
    },
    "answer": "C",
    "explanation": "Codeine depends on CYP2D6 conversion to morphine, and paroxetine is a potent inhibitor of that enzyme, so analgesia fails while other adverse effects persist; a different analgesic plan is needed. Paroxetine is not an inducer of CYP3A4. Antidepressants do not create opioid tolerance, and a higher codeine dose adds constipation and acetaminophen exposure without solving the block. Her clearance is reduced, not increased, so rapid renal loss is not plausible.",
    "id": 114
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "An 85-year-old woman with mild dementia takes oxybutynin for urgency, diphenhydramine for sleep, amitriptyline 25 mg for leg pain and paroxetine for mood. Her family reports worsening confusion, constipation and 2 falls over the past month. Vital signs and basic laboratory tests are unremarkable. Which is the most appropriate approach?",
    "options": {
      "A": "Plan stepwise withdrawal of anticholinergic drugs, one at a time, with safer substitutes",
      "B": "Stop all 4 medicines today and recheck her cognition at a clinic visit in 3 months",
      "C": "Add a cholinesterase inhibitor to counter the confusion and continue the present medicines",
      "D": "Add low-dose quetiapine at night for confusion and reassess sleep in 2 weeks"
    },
    "answer": "A",
    "explanation": "Her regimen carries a very high anticholinergic burden that explains confusion, constipation and falls, so planned, sequential reduction with substitutes is correct. Stopping everything at once risks cholinergic rebound and paroxetine discontinuation, and a 3-month gap leaves no safety check. A cholinesterase inhibitor would oppose the drugs rather than remove them, a prescribing cascade. Quetiapine adds sedation, falls and anticholinergic effect in a person with dementia.",
    "id": 115
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "A 74-year-old man takes sertraline and was started on tramadol 50 mg 4 times daily for sciatica 2 days ago. Tonight he is agitated, sweating and shivering, with brisk reflexes and ankle clonus. Temperature is 38.3 degrees Celsius and creatinine clearance is 60 mL/min. What is the most likely diagnosis?",
    "options": {
      "A": "Opioid withdrawal resulting from irregular tramadol dosing during the first days of treatment",
      "B": "Anticholinergic toxicity from sertraline, shown by his agitation and raised temperature",
      "C": "Neuroleptic malignant syndrome caused by the dopamine-blocking action of tramadol",
      "D": "Serotonin syndrome from combined serotonergic effects of tramadol and sertraline"
    },
    "answer": "D",
    "explanation": "Rapid onset of agitation, sweating, hyperreflexia and clonus after adding tramadol to sertraline defines serotonin syndrome, which calls for stopping both drugs and supportive care. Opioid withdrawal after 2 days of therapy is unlikely and would not produce clonus. Anticholinergic toxicity causes dry skin and reduced bowel sounds, and sertraline has little such effect. Neuroleptic malignant syndrome follows dopamine blockade with lead-pipe rigidity and slower onset, and tramadol is not a neuroleptic.",
    "id": 116
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "An 87-year-old nursing home resident returns from hospital after surgery for a wrist fracture with orders for oxycodone, gabapentin, lorazepam at night and two acetaminophen-containing products. No stop dates or indications are written. She is sleepy and has eaten little. Creatinine clearance is 33 mL/min. Which action should come first?",
    "options": {
      "A": "Continue the current hospital orders for 2 weeks and then reassess at the routine monthly review",
      "B": "Reconcile the list, total acetaminophen and reduce overlapping sedatives with close monitoring",
      "C": "Stop both acetaminophen products and continue the sedatives as written on the hospital orders",
      "D": "Stop lorazepam and gabapentin today and keep the oxycodone as ordered"
    },
    "answer": "B",
    "explanation": "A transition with duplicate acetaminophen, 3 sedating drug classes and reduced clearance requires immediate reconciliation, a clear indication and stop date for each drug and careful tapering of depressants. Waiting for the monthly review leaves her exposed to oversedation and aspiration. Removing the acetaminophen while keeping the sedatives takes away a useful analgesic and leaves the cause of her sleepiness in place. Stopping lorazepam and gabapentin abruptly risks withdrawal if she used them before admission, and it leaves the oxycodone and duplicate acetaminophen unreviewed.",
    "id": 117
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "A 76-year-old man takes low-dose aspirin after a coronary stent. He has been using ibuprofen 400 mg from a store 3 times daily for shoulder pain for several weeks. He has no bleeding, blood pressure is 134/78 mm Hg and creatinine clearance is 64 mL/min. He asks whether this is safe. Which advice is best?",
    "options": {
      "A": "Continue ibuprofen as before and add a second daily aspirin dose to restore platelet effect",
      "B": "Replace aspirin with ibuprofen, since both block cyclooxygenase and protect the coronary arteries",
      "C": "Stop regular ibuprofen and use acetaminophen, topical therapy and shoulder rehabilitation instead",
      "D": "Keep both drugs but take ibuprofen 1 hour before the aspirin each morning"
    },
    "answer": "C",
    "explanation": "Regular ibuprofen can blunt aspirin's antiplatelet action and adds cardiovascular, bleeding and kidney risk in a man with coronary disease, so non-NSAID therapy is preferred. Doubling aspirin raises bleeding without reliably overcoming the block. Ibuprofen's reversible effect does not provide the sustained platelet inhibition that protects a stent. Taking ibuprofen shortly before aspirin is the timing that causes the interference, since it should be at least 8 hours before or 30 minutes after.",
    "id": 118
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "An 82-year-old woman has taken lorazepam 1 mg nightly for 12 years and now also takes oxycodone for vertebral pain. She has fallen twice in the past 3 months at night. She agrees to reduce the lorazepam but fears sleepless nights. Creatinine clearance is 48 mL/min. Which plan is most appropriate?",
    "options": {
      "A": "Stop lorazepam tonight and offer zolpidem tablets as needed until her sleep pattern settles",
      "B": "Halve the nightly dose tonight and then stop at the end of one week",
      "C": "Switch to diazepam 10 mg nightly, since its long half-life covers withdrawal symptoms",
      "D": "Reduce by about 25% every few weeks, pausing as needed, adding sleep therapy"
    },
    "answer": "D",
    "explanation": "After 12 years, a slow taper with pauses and behavioral sleep therapy is safest and most likely to succeed while removing the dangerous opioid and benzodiazepine pairing. Abrupt stopping risks withdrawal and seizures, and zolpidem swaps one sedative hazard for another. A 1-week schedule is far too fast for this duration of use. Diazepam accumulates for days in older adults and worsens falls and sedation.",
    "id": 119
  },
  {
    "domain": "pharmacology",
    "chapter": 12,
    "question": "A 90-year-old man in hospice with advanced heart failure and painful pressure injuries struggles to swallow 12 daily tablets. Goals are comfort and time with family. His list includes a statin, a calcium supplement, a multivitamin, oral morphine and a laxative. Creatinine clearance is 28 mL/min. What is the best step?",
    "options": {
      "A": "Stop preventive drugs, keep symptom relief and reconsider morphine given his low clearance",
      "B": "Stop morphine first to reduce pill burden and rely on acetaminophen for wound pain",
      "C": "Continue every medicine but crush all tablets, including extended-release forms, into food",
      "D": "Switch oral morphine to a transdermal fentanyl patch at 50 mcg per hour"
    },
    "answer": "A",
    "explanation": "Statins and supplements offer no benefit within his time frame, while analgesia and bowel care serve comfort, and morphine's metabolites accumulate at this clearance, so an alternative such as hydromorphone or oxycodone at careful doses deserves review. Stopping opioid analgesia abandons the main goal. Crushing extended-release products can release a dangerous dose at once. A fentanyl patch at 50 mcg per hour is a large fixed dose for a frail man, is slow to titrate and risks severe oversedation.",
    "id": 120
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "A 78-year-old woman with right hip osteoarthritis and creatinine clearance of 52 mL/min has a new limp. She bought a cane and holds it in her right hand, set so that her elbow is nearly straight. She reports shoulder pain and no relief at the hip. Which correction is most appropriate?",
    "options": {
      "A": "Move the cane to her left hand and set the handle at wrist crease height",
      "B": "Keep the cane in her right hand and raise the handle to the level of her elbow",
      "C": "Replace the cane with underarm crutches to remove all load from the painful hip",
      "D": "Move the cane to her left hand and advance it together with the left leg"
    },
    "answer": "A",
    "explanation": "For hip pain the cane belongs in the opposite hand with the handle at the wrist crease, giving about 20 to 30 degrees of elbow bend, and it moves with the painful leg. Keeping it on the painful side does not unload the joint well, and a high handle strains the shoulder. Underarm crutches demand strength and balance that raise fall risk at her age. Advancing the cane with the left leg reverses the gait pattern and loses the unloading effect.",
    "id": 121
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "An 84-year-old man with knee osteoarthritis takes 14 seconds on the Timed Up and Go test and cannot hold a tandem stance for 10 seconds. He fell once this year without injury and wants to keep walking. Vital signs are normal and creatinine clearance is 46 mL/min. Which plan is the best next step?",
    "options": {
      "A": "Advise resting the knee at home for 4 weeks and then repeating all of the functional tests",
      "B": "Fit a four-wheeled walker and defer exercise until after any further fall",
      "C": "Give a printed home walking plan and reassess his progress in 6 months",
      "D": "Begin a supervised strength and balance program with a multifactorial fall evaluation"
    },
    "answer": "D",
    "explanation": "A Timed Up and Go of 12 seconds or more, failed tandem stance and a recent fall indicate high risk, so supervised strength and balance training with review of vision, medicines, blood pressure, feet and home is indicated. Rest accelerates muscle loss and raises the fall risk. A walker with exercise deferred until another fall leaves his weakness and fall causes untreated. A printed walking plan reviewed after 6 months gives no supervised balance training and skips assessment of his fall.",
    "id": 122
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "A 72-year-old woman with knee osteoarthritis and obesity begins strengthening exercises. She calls after week 2 because her knee ached to 4 out of 10 during sessions but returned to baseline by the next morning. There is no swelling or giving way. Creatinine clearance is 68 mL/min. What is the best advice?",
    "options": {
      "A": "Pause all strengthening until the knee is pain free during ordinary daily activities",
      "B": "Continue the program and progress gradually, since this pattern of soreness is acceptable",
      "C": "Order magnetic resonance imaging of the knee before she does any further strengthening of the leg",
      "D": "Double the repetitions immediately to build tolerance while discomfort remains moderate"
    },
    "answer": "B",
    "explanation": "Discomfort up to about 4 or 5 out of 10 that settles within 24 hours without swelling is expected and safe, so she should continue and progress in small steps. Waiting for a pain free knee would end the program and leave her weaker. Imaging adds nothing when there is no red flag, swelling or instability. Doubling the dose at once risks a flare that would undermine her confidence and adherence.",
    "id": 123
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "An 81-year-old man with lumbar spinal stenosis has leg heaviness after 3 minutes of walking that eases when he leans on a shopping cart. Neurologic examination is unchanged and there are no bladder symptoms. Creatinine clearance is 50 mL/min. He wants to stay active. Which exercise recommendation is most appropriate?",
    "options": {
      "A": "Prolonged upright walking through the pain to build tolerance to spinal extension",
      "B": "Repeated prone back extension exercises performed several times daily at home",
      "C": "Stationary cycling and flexion-based exercise, with a rollator for community walking",
      "D": "Bed rest during symptomatic periods, followed by walking once the legs feel normal"
    },
    "answer": "C",
    "explanation": "Flexion opens the spinal canal, so cycling, flexion-based work and a seated rollator let him build endurance comfortably. Pushing upright walking through neurogenic symptoms narrows the canal further and discourages activity. Repeated extension exercises tend to reproduce stenotic symptoms. Bed rest leads to rapid deconditioning and offers no change in the anatomy that causes his symptoms.",
    "id": 124
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "A 76-year-old woman with painful vertebral compression fracture from 5 weeks ago, now improving, asks about exercise. She has osteoporosis, mild kyphosis, normal strength and sensation and creatinine clearance of 41 mL/min. She enjoys a weekly yoga class that includes deep forward folds and twists. Which advice is most appropriate?",
    "options": {
      "A": "Continue the forward folds and twists, since flexibility will protect her vertebrae",
      "B": "Avoid all exercise for 6 months until radiographs show complete vertebral healing",
      "C": "Begin high-velocity spinal manipulation to restore alignment before starting exercise",
      "D": "Teach back extensor and posture work, avoiding loaded flexion and forceful twisting"
    },
    "answer": "D",
    "explanation": "Extensor strengthening, posture and hip-hinge lifting support the spine while avoiding the loaded flexion and twisting that increase anterior vertebral compression. Forward folds and twists under load add stress to weakened bone. Six months without exercise worsens bone and muscle loss. Spinal manipulation is inappropriate in osteoporosis with a recent fracture because of the risk of further injury.",
    "id": 125
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "A 79-year-old woman with type 2 diabetes, severe neuropathy with numb feet and knee pain asks to use a heating pad on her feet and knees at night. She sometimes dozes while using it. Creatinine clearance is 39 mL/min and pedal pulses are weak on both sides. What is the best advice?",
    "options": {
      "A": "Use the heating pad at its highest setting for short periods so that warmth penetrates",
      "B": "Avoid heat to her feet and use brief supervised knee warmth with a barrier and timer",
      "C": "Apply ice directly to the feet and knees for 45 minutes each night instead of heat",
      "D": "Use the pad on low over her feet and knees if she wears socks"
    },
    "answer": "B",
    "explanation": "Numb and poorly perfused feet burn easily and she may sleep on the pad, so heat should be kept off the feet, with limited knee warmth under a barrier and timer and skin checks. The highest setting raises burn risk. Direct ice for 45 minutes can cause cold injury, especially with weak pulses. A low setting and socks do not protect numb, poorly perfused feet from a slow burn during sleep.",
    "id": 126
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "An 88-year-old nursing home resident with moderate dementia walks with a walker in therapy but is pushed in a wheelchair to every meal by busy staff. His leg strength is declining and he grimaces when standing. Creatinine clearance is 36 mL/min. Which change is most likely to preserve his mobility?",
    "options": {
      "A": "Add a restorative plan for walking to meals with help, plus pain treatment before activity",
      "B": "Extend weekly therapy sessions and keep wheelchair transport to avoid falls between them",
      "C": "Discontinue therapy because dementia prevents him from learning or keeping up new movements",
      "D": "Give scheduled lorazepam before transfers so that standing causes him less distress"
    },
    "answer": "A",
    "explanation": "Daily purposeful walking built into routines, with treatment of pain before activity, preserves strength and transfers, and people with dementia can benefit with cueing and repetition. More weekly therapy cannot offset sitting for the rest of each day. Dementia does not remove the capacity to maintain movement. Lorazepam increases sedation and falls and does not treat the cause of his grimace.",
    "id": 127
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "A 74-year-old man with a cardiac pacemaker has chronic mechanical neck pain, hypertension and creatinine clearance of 61 mL/min. His friend lent him a TENS unit, and he plans to place the electrodes on the front and side of his neck. There are no neurologic deficits. What should you advise?",
    "options": {
      "A": "Use it on the front of the neck at low intensity, since current stays superficial",
      "B": "Use it as desired, because TENS does not interact with modern implanted cardiac devices",
      "C": "Avoid it unless the cardiology team approves, and keep electrodes off the anterior neck",
      "D": "Use it at the back of the neck after a home pulse check, without calling cardiology"
    },
    "answer": "C",
    "explanation": "Electrical stimulation can interfere with pacemaker sensing, so cardiology approval is needed, and electrodes over the front of the neck can affect the carotid sinus and airway muscles. Low intensity does not remove those risks. Modern devices are not immune to interference. Moving the electrodes to the back of the neck and checking a pulse at home cannot show whether the device is sensing correctly, so cardiology still needs to be asked.",
    "id": 128
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "A 70-year-old woman returns home after a posterior approach total hip replacement. Her surgeon ordered standard posterior precautions. Creatinine clearance is 72 mL/min and pain is well controlled. She lives with her husband and asks which activity she should avoid for now. She wants to protect the new joint. Which answer is correct?",
    "options": {
      "A": "Lying flat on her back with a pillow between her legs and her toes pointing upward",
      "B": "Sitting in a low soft chair and bending far forward to tie her shoes",
      "C": "Walking with a front-wheeled walker and bearing weight as her surgeon has permitted",
      "D": "Standing hip abduction with the leg moving outward while holding a sturdy counter"
    },
    "answer": "B",
    "explanation": "Deep bending from a low seat flexes the hip beyond 90 degrees, often with inward rotation, which risks posterior dislocation. Lying supine with a pillow between the legs keeps a safe position. Walking with the permitted weight and device is encouraged. Standing abduction moves the hip away from the midline and strengthens muscles that protect the joint.",
    "id": 129
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 13,
    "question": "An 86-year-old woman with Parkinson disease and chronic knee pain is homebound after hospitalization. Her therapist says she has plateaued but will lose transfer ability without skilled maintenance exercise. Creatinine clearance is 34 mL/min. Her family now believes that Medicare will stop paying because she is not improving. What is accurate?",
    "options": {
      "A": "Medicare pays for home therapy while measurable improvement continues from week to week",
      "B": "Maintenance care is covered when delivered in an inpatient rehabilitation facility setting",
      "C": "Home therapy is excluded for anyone with a progressive neurologic disease diagnosis",
      "D": "Skilled maintenance therapy can be covered when it is needed to prevent or slow her decline"
    },
    "answer": "D",
    "explanation": "Under the Jimmo v. Sebelius settlement, coverage depends on the need for skilled care, including maintenance to prevent or slow decline, not on expected improvement, provided other requirements such as homebound status are met. A weekly improvement test is the outdated belief. Maintenance coverage is not limited to inpatient rehabilitation. Progressive neurologic disease does not exclude her from home health therapy.",
    "id": 130
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "A 79-year-old widower with knee osteoarthritis and creatinine clearance of 55 mL/min scores 16 on the PHQ-9. He says some mornings he would rather not wake up. He keeps a handgun at home and lives alone. He is calm, speaks openly and has no psychotic features. What should the clinician do first?",
    "options": {
      "A": "Start an antidepressant today and arrange to revisit the comment at the 8-week follow-up",
      "B": "Avoid further discussion of suicide so that the idea is not reinforced in his mind",
      "C": "Ask directly about intent, plan and means, and secure safety including firearms",
      "D": "Refer to outpatient psychotherapy and review his mood and comment in 4 weeks"
    },
    "answer": "C",
    "explanation": "Passive death wishes with severe depression, isolation and a firearm call for direct questions about intent, plan and means, a safety plan, means restriction and urgency matched to the answers. Delaying the discussion for 8 weeks leaves a high-risk man unprotected. Asking about suicide does not plant the idea, so avoiding it is unsafe. A psychotherapy referral with review in 4 weeks may help later but does not assess or reduce his immediate risk.",
    "id": 131
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "An 82-year-old woman with chronic low back pain has slept poorly for 8 months. She spends 10 hours in bed but sleeps about 6, naps in the afternoon and takes diphenhydramine nightly. Creatinine clearance is 47 mL/min and she has no sleep apnea features. She asks for a stronger sleeping pill. Which treatment is most appropriate?",
    "options": {
      "A": "Begin CBT for insomnia and plan to stop diphenhydramine",
      "B": "Switch diphenhydramine to zolpidem 10 mg nightly for more dependable sleep",
      "C": "Advise her to go to bed earlier so that she has more opportunity to sleep",
      "D": "Give a sleep hygiene handout and continue diphenhydramine at the present dose"
    },
    "answer": "A",
    "explanation": "CBT-I is first-line for chronic insomnia and her sleep efficiency is about 60%, while diphenhydramine is strongly anticholinergic and should be withdrawn. Zolpidem, especially at 10 mg, raises falls and delirium risk. Going to bed earlier lengthens time awake in bed and worsens the problem. A hygiene handout alone is weak treatment and keeping an anticholinergic sleep aid continues the harm.",
    "id": 132
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "A 75-year-old woman with fibromyalgia and hypertension does vigorous housework on good days, then spends 2 days in bed. She says she cannot predict her pain and is losing hope. Creatinine clearance is 63 mL/min and examination is unchanged. She takes amlodipine and acetaminophen. Which strategy would most directly address this pattern?",
    "options": {
      "A": "Schedule all chores for days with little pain so that effort is used efficiently",
      "B": "Rest until pain is absent before beginning any new activity or household task",
      "C": "Add an opioid before chores so that she can complete them in one long session",
      "D": "Teach time-based activity pacing with planned rest and gradual increases"
    },
    "answer": "D",
    "explanation": "Her boom and bust cycle responds to pacing by time, with breaks before pain escalates and slow expansion of tolerance. Saving chores for good days feeds the same cycle. Waiting for no pain produces deconditioning and withdrawal. An opioid to push through long sessions adds harm and encourages the overexertion that triggers the flares.",
    "id": 133
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "An 86-year-old man with moderate dementia and hip osteoarthritis now shouts and hits when staff help him dress each morning. He is otherwise at baseline, afebrile and voiding normally. His creatinine clearance is 38 mL/min. He has no analgesic orders and cannot describe pain reliably. What is the best first intervention?",
    "options": {
      "A": "Start a low-dose antipsychotic before morning care to reduce aggressive behavior",
      "B": "Assess pain during care, give scheduled analgesia beforehand and adjust the routine",
      "C": "Refer him for weekly cognitive behavioral therapy focused on anger management",
      "D": "Give lorazepam before dressing to reduce anxiety and protect the nursing staff"
    },
    "answer": "B",
    "explanation": "Behavior during movement in a man with a painful hip suggests pain, so structured observation, a scheduled analgesic trial before care and a gentler routine come first. Antipsychotics increase mortality in dementia and treat the signal rather than the cause. Weekly talk therapy exceeds his capacity to learn and apply new skills. Lorazepam raises falls and delirium risk and leaves pain untreated.",
    "id": 134
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "A 73-year-old man with chronic back pain says any bending will destroy his spine. Imaging shows age-related degeneration without instability, and neurologic examination is normal. He has stopped gardening, which he loved, and no longer lifts anything. He has no leg weakness or bladder symptoms. Creatinine clearance is 70 mL/min. Which approach is best?",
    "options": {
      "A": "Explain the findings, challenge the belief gently and plan graded return to bending",
      "B": "Advise permanent avoidance of bending to protect the degenerated discs from damage",
      "C": "Order repeat imaging every 3 months until the patient feels reassured about his spine",
      "D": "Prescribe a rigid lumbar brace to be worn during all waking hours indefinitely"
    },
    "answer": "A",
    "explanation": "Catastrophic and fear avoidance beliefs improve with accurate explanation, cognitive techniques and graded exposure to valued tasks, which is safe without instability or neurologic deficit. Permanent avoidance worsens deconditioning and fear. Repeated imaging reinforces the idea that something dangerous is being watched. A continuous rigid brace weakens trunk muscles and signals fragility.",
    "id": 135
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "An 80-year-old woman with depression and painful diabetic neuropathy has QT prolongation on an earlier electrocardiogram and creatinine clearance of 24 mL/min. She now reports worse mood and burning feet at night. She lives alone. A colleague suggests citalopram 40 mg daily with duloxetine 60 mg. Which response is most appropriate?",
    "options": {
      "A": "Accept both drugs, since treating mood and pain together justifies the higher doses",
      "B": "Choose citalopram 40 mg alone, which has strong analgesic effect in neuropathy",
      "C": "Reject both and use a safer mood plan, with pain treatment suited to her kidneys",
      "D": "Start duloxetine 30 mg alone for both problems and recheck her serum sodium in 2 weeks"
    },
    "answer": "C",
    "explanation": "Citalopram above 20 mg after age 60 worsens QT risk, duloxetine should be avoided with clearance below 30 mL/min, and the combination adds serotonergic load, so an alternative mood treatment with psychotherapy and a renally appropriate pain plan is needed. Higher doses do not become safe because 2 problems exist. Citalopram has little analgesic effect. Even duloxetine 30 mg with a sodium check is inappropriate at this clearance.",
    "id": 136
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "A 77-year-old man with painful spinal stenosis reports loud snoring, witnessed pauses in breathing and morning headaches. He takes oxycodone 5 mg twice daily for back pain, has a body mass index of 34 and asks for something to help him sleep. Creatinine clearance is 53 mL/min. What is the best next step?",
    "options": {
      "A": "Prescribe temazepam, which improves sleep continuity without affecting his breathing",
      "B": "Raise the evening oxycodone dose so that pain does not wake him during the night",
      "C": "Add trazodone and recheck his symptoms after 3 months of nightly treatment",
      "D": "Evaluate for sleep apnea and avoid adding sedatives while reviewing the opioid"
    },
    "answer": "D",
    "explanation": "Snoring, witnessed apneas and morning headache suggest obstructive sleep apnea, which opioids and sedatives can dangerously worsen, so testing and careful review come first. Temazepam depresses breathing and increases falls. A higher evening opioid dose raises the risk of nocturnal hypoventilation. Adding trazodone without evaluation leaves apnea untreated and adds sedation and orthostatic drops.",
    "id": 137
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "A 71-year-old woman with rheumatoid arthritis and chronic pain has a PHQ-9 of 12 with no suicidal thoughts. She prefers no new medicine and already takes 9 daily drugs. Creatinine clearance is 66 mL/min and her rheumatologist says disease activity is low. Which option best matches her preference and evidence?",
    "options": {
      "A": "Postpone depression care until her pain score falls below 3 out of 10",
      "B": "Offer cognitive behavioral therapy or behavioral activation with measured follow-up",
      "C": "Start long-term nightly alprazolam to reduce tension that worsens her pain",
      "D": "Intensify rheumatoid arthritis therapy and recheck the PHQ-9 in 6 months"
    },
    "answer": "B",
    "explanation": "Moderate depression with a preference against drugs is well suited to psychotherapy such as cognitive behavioral therapy or behavioral activation, tracked with the PHQ-9 and reconsidered if she does not improve. Waiting for pain to fall ignores a treatable driver of pain. Long-term alprazolam brings dependence and falls without treating depression. Stronger rheumatoid therapy is not indicated with low disease activity, and waiting 6 months leaves her depression untreated.",
    "id": 138
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "An 84-year-old woman with vertebral fractures says her daughter does everything for her at the first sign of pain, and she now rarely walks or dresses herself, although she once did both well. Creatinine clearance is 44 mL/min, pain is controlled at rest and no new fracture is suspected. Which intervention is most appropriate?",
    "options": {
      "A": "Coach the daughter to encourage paced activity and praise gains",
      "B": "Arrange a home aide to take over dressing so the daughter can rest",
      "C": "Advise continued rest so that the vertebrae are protected until pain has resolved",
      "D": "Increase analgesic doses until her mother reports no discomfort with any movement"
    },
    "answer": "A",
    "explanation": "Well-meant overprotection reinforces disability, and coaching the family to support graded, safe activity restores confidence and strength. A home aide who takes over dressing may relieve the daughter but moves the same dependence to another helper. Continued rest accelerates muscle and bone loss. Escalating analgesics to reach zero pain adds sedation and falls without changing the pattern of avoidance.",
    "id": 139
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 14,
    "question": "An 81-year-old man in a nursing home with chronic pain wakes repeatedly at night. Staff check vital signs at 2 a.m. and 4 a.m. with overhead lights, and he dozes most of the day. Creatinine clearance is 41 mL/min and he has no fever or new neurologic findings. Which plan should come first?",
    "options": {
      "A": "Start a nightly Z-drug so that routine checks no longer wake him from sleep",
      "B": "Add a long-acting benzodiazepine to produce a longer period of continuous sleep",
      "C": "Encourage daytime naps in bed to make up for the sleep lost overnight",
      "D": "Reduce unneeded night disruptions, increase daytime light and activity, treat pain"
    },
    "answer": "D",
    "explanation": "Environmental disruption and daytime sleeping are correctable causes, so changing night routines where clinically safe, adding light and activity and timing analgesia come first. Z-drugs and benzodiazepines raise falls and delirium risk in residents. More daytime napping in bed further weakens the sleep drive and worsens night waking.",
    "id": 140
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "A 78-year-old man on warfarin with a stable INR for 2 years now has an INR of 4.6 and gum bleeding. He has not changed diet or prescriptions. He recently started several products for knee pain bought at a market. Creatinine clearance is 55 mL/min. Which step is most informative?",
    "options": {
      "A": "Order a knee radiograph to document whether osteoarthritis has progressed since last year",
      "B": "Review every supplement and store product with dose and start date for interactions",
      "C": "Lower the warfarin dose and let him continue all of the new products",
      "D": "Stop the newest product and recheck the INR at the next routine visit"
    },
    "answer": "B",
    "explanation": "A new unexplained INR rise after starting several products calls for a careful inventory, since devil's claw, some joint supplements and other products may interact, while the bleeding and INR are managed. A knee radiograph does not explain the coagulation change. Lowering warfarin while every new product continues leaves the likely cause in place and the INR unpredictable. Stopping just the newest product and waiting for a routine visit may miss the culprit and leaves a bleeding patient unmonitored.",
    "id": 141
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "An 81-year-old woman with chronic nonspecific low back pain for 2 years asks whether Medicare will pay for acupuncture, which a close friend has recommended. She has no cancer, infection, recent surgery or progressive weakness. Creatinine clearance is 48 mL/min and she wants to be able to walk to church. Which statement is correct?",
    "options": {
      "A": "Medicare covers 20 visits in the first 90 days when a physician has ordered them in writing",
      "B": "Medicare covers acupuncture for any chronic joint pain that has lasted more than 6 weeks",
      "C": "Up to 12 visits in 90 days are covered, with 8 more if she is improving",
      "D": "Medicare covers no acupuncture for adults aged 80 and older because of safety concerns"
    },
    "answer": "C",
    "explanation": "Coverage applies to chronic nonspecific low back pain of 12 weeks or more, with up to 12 visits in 90 days and up to 8 additional visits if improving, to a yearly maximum of 20. A physician order does not allow all 20 visits within the first 90 days. Coverage does not extend to any joint pain after 6 weeks. There is no upper age exclusion for this benefit.",
    "id": 142
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "A 74-year-old woman with rheumatoid arthritis took an imported herbal capsule for 4 months and felt remarkably better. She now has a round face, new high glucose, thin skin and ankle swelling. She has bruises on her arms. Blood pressure is 156/88 mm Hg and creatinine clearance is 57 mL/min. Which concern is most urgent?",
    "options": {
      "A": "The capsule likely contains a hidden corticosteroid, so assess adrenal function before stopping",
      "B": "The capsule likely contains harmless herbs, so stop it today and recheck in 6 months",
      "C": "Her rheumatoid arthritis has entered remission, so the capsule can be continued indefinitely",
      "D": "The findings reflect NSAID content in the capsule, so stop it today and recheck pressure"
    },
    "answer": "A",
    "explanation": "Rapid dramatic relief with cushingoid features suggests an adulterated product containing a steroid, and abrupt stopping could precipitate adrenal crisis, so evaluation and a planned taper are needed. Assuming it is herbal and stopping abruptly is hazardous. Calling this remission ignores the steroid effects. Hidden NSAIDs can raise pressure and cause swelling, but they do not explain the round face, high glucose and thin skin, and stopping today risks adrenal crisis.",
    "id": 143
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "An 80-year-old man with hip osteoarthritis and 2 falls this year asks which class to join for pain and balance. He wants to stay independent at home. He walks with a cane and has stable hypertension. Creatinine clearance is 50 mL/min. There are no red flags. Which recommendation has the best support?",
    "options": {
      "A": "An unsupervised walking group on uneven park trails, attended at least twice each week",
      "B": "Cervical spinal manipulation each week to realign posture and improve balance",
      "C": "Weekly passive massage as the single intervention for preventing further falls",
      "D": "A supervised tai chi class adapted to his mobility, with daily home practice"
    },
    "answer": "D",
    "explanation": "Tai chi has evidence for falls reduction and is conditionally recommended for hip and knee osteoarthritis, with adaptation for cane users. Unsupervised walking on uneven trails gives little targeted balance training and raises the chance of another fall. Cervical manipulation does not improve balance and carries a rare risk of artery dissection. Massage may comfort but does not build the balance needed to prevent falls.",
    "id": 144
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "A 76-year-old man with mild cognitive impairment and orthostatic hypotension asks about cannabis edibles for painful diabetic neuropathy that often wakes him at night. He lives alone on the second floor, drinks about 2 beers most nights and has fallen once. Creatinine clearance is 62 mL/min. Which advice is best?",
    "options": {
      "A": "Start with 10 mg of THC in an edible and repeat in 30 minutes if needed",
      "B": "Start 5 mg of THC at bedtime if a family member phones each week",
      "C": "Advise against THC, explain fall and cognition risks and review other pain options",
      "D": "Approve any product sold legally in his state, since legal sale ensures accurate dosing"
    },
    "answer": "C",
    "explanation": "Cognitive impairment, orthostatic hypotension, falls, alcohol use and living alone make THC hazardous, so counsel against it and improve proven neuropathic treatment. A 10 mg edible with early redosing is a common route to prolonged intoxication. A weekly phone call cannot protect a man who may fall at night after a 5 mg dose taken with beer. Legal retail sale does not guarantee that labels are accurate or that a product is safe for him.",
    "id": 145
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "A 72-year-old woman taking apixaban for atrial fibrillation has chronic neck pain and osteoporosis. A friend suggests she see a chiropractor for high-velocity manipulation of her neck. She has no weakness, numbness or recent injury and asks whether this is safe. Creatinine clearance is 58 mL/min. Which counsel is most appropriate?",
    "options": {
      "A": "Proceed if cervical spine radiographs show no fracture or instability beforehand",
      "B": "Avoid thrust manipulation and use exercise and low-force approaches instead",
      "C": "Proceed if the practitioner agrees to use a single thrust at each visit",
      "D": "Stop apixaban for 1 week so that the manipulation can be performed safely"
    },
    "answer": "B",
    "explanation": "Osteoporosis, anticoagulation and age make high-velocity cervical thrust unwise given fracture, bleeding and the rare risk of artery dissection, so exercise and gentle mobilization are preferred. Normal radiographs cannot exclude fragile bone or predict artery injury or bleeding. Limiting treatment to a single thrust still applies the same high-velocity force to her neck. Stopping apixaban to permit an optional procedure exposes her to stroke.",
    "id": 146
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "A 79-year-old man with knee osteoarthritis spends 90 dollars monthly on glucosamine and chondroitin and reports no change in pain or walking after 9 months of regular use. He takes lisinopril for hypertension and has a creatinine clearance of 60 mL/min. He worries about money. What is the best advice?",
    "options": {
      "A": "Double the dose of both products, since higher doses often succeed after failure",
      "B": "Add fish oil to the current products so that the combined effect becomes noticeable",
      "C": "Continue indefinitely, because structural protection appears even without symptom relief",
      "D": "Stop the products and redirect effort to exercise, weight and proven analgesics"
    },
    "answer": "D",
    "explanation": "Guidelines strongly recommend against glucosamine and chondroitin, and his own 9 month trial shows no benefit while the cost burdens him. Doubling doses lacks support. Adding fish oil is also conditionally recommended against for osteoarthritis pain. Claims of structural protection without symptom benefit are not established enough to justify ongoing spending.",
    "id": 147
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "An 83-year-old woman with moderate dementia in a nursing home grows restless during evening care. Staff propose aromatherapy and music, and a family member asks for an herbal sleep tea containing St. John's wort. She takes apixaban and tramadol, and she cannot describe pain reliably. Creatinine clearance is 37 mL/min. Which response is best?",
    "options": {
      "A": "Offer preferred music after checking for pain, and decline the St. John's wort",
      "B": "Give the tea nightly, since herbal products are safer than prescription sedatives",
      "C": "Give the herbal tea on alternate nights and monitor her for sedation",
      "D": "Replace pain assessment with aromatherapy, because drug-free care removes the need for it"
    },
    "answer": "A",
    "explanation": "Familiar music is low risk after a pain and medical check, while St. John's wort lowers apixaban levels and adds serotonin syndrome risk with tramadol. Herbal origin does not ensure safety. Alternate-night dosing still allows St. John's wort to lower apixaban levels, and watching for sedation does not detect that effect. Aromatherapy cannot replace assessment, since restlessness may signal untreated pain.",
    "id": 148
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "A 70-year-old man with chronic back pain takes kratom powder daily after stopping his prescribed opioids on his own about a year ago. He has tried to quit but develops aches, sweating and irritability. Liver tests are mildly raised and creatinine clearance is 69 mL/min. Which is the best approach?",
    "options": {
      "A": "Advise a self-directed kratom taper and recheck liver tests in 6 months",
      "B": "Treat it as a substance use disorder, with experienced care including buprenorphine",
      "C": "Tell him to stop abruptly and offer no follow-up, as symptoms will soon pass",
      "D": "Switch him to a concentrated 7-hydroxymitragynine extract to use a smaller amount"
    },
    "answer": "B",
    "explanation": "Failed attempts to stop with withdrawal and liver test changes indicate dependence, which warrants assessment and supported treatment, with buprenorphine under experienced care. A self-directed taper has already proved hard for him, and waiting 6 months leaves liver injury unwatched. Abrupt stopping without support invites relapse and missed complications. Concentrated 7-hydroxymitragynine is more potent and more hazardous.",
    "id": 149
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 15,
    "question": "A 75-year-old woman with fibromyalgia is offered a prepaid package of 40 cash infusions at a wellness clinic. The clinic cannot name a trial in people with her diagnosis, and payment in full is due today. She asks your opinion. Her creatinine clearance is 54 mL/min and she lives on a pension. What is the best response?",
    "options": {
      "A": "Support purchase of the full package so that she receives the maximum possible dose",
      "B": "Advise against it and end the discussion without reviewing other options",
      "C": "Explain the unknowns and risks, respect her choice and offer proven alternatives",
      "D": "Tell her the infusions are proven, so that expectation can strengthen their effect"
    },
    "answer": "C",
    "explanation": "Honest information about lack of evidence, cost and possible harm, with respect for her decision and concrete alternatives, protects autonomy and welfare. Encouraging a large prepaid package ignores uncertainty and her finances. Advising against it and ending the discussion damages trust and leaves her without alternatives. Claiming proof that does not exist is deception.",
    "id": 150
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "A 78-year-old man with atrial fibrillation takes apixaban 5 mg twice daily and has creatinine clearance of 55 mL/min. He is scheduled for a lumbar interlaminar epidural injection for radicular pain that has limited his walking. He has no history of stroke, takes no other antithrombotic drug, and his examination is stable. What is the most appropriate anticoagulation plan?",
    "options": {
      "A": "Continue apixaban through the procedure and apply firm pressure to the injection site.",
      "B": "Stop apixaban on the morning of the procedure and resume it that same evening.",
      "C": "Stop apixaban 3 days beforehand in coordination with the prescriber, then resume about 24 hours afterward.",
      "D": "Replace apixaban with therapeutic enoxaparin for 10 days before and after the injection."
    },
    "answer": "C",
    "explanation": "An epidural injection carries at least intermediate bleeding risk, so a 3-day hold of this direct anticoagulant with shared planning and restart at about 24 hours is appropriate. Continuing the drug and relying on skin pressure does nothing to prevent bleeding within the spinal canal. A same-day hold leaves substantial anticoagulant activity. Heparin bridging is not routine for atrial fibrillation and adds bleeding risk without a matching benefit.",
    "id": 151
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "An 82-year-old woman with diabetes treated with insulin receives triamcinolone 40 mg into an arthritic knee. Her kidney function is mildly reduced, and she lives alone with daily visits from her son. Her usual fasting readings run near 140 mg/dL, and she has no fever or skin infection. What is the most important counseling point?",
    "options": {
      "A": "Check glucose more often for several days and follow a plan for high readings.",
      "B": "Glucose may fall sharply for a week, so reduce all insulin doses by half today.",
      "C": "Check glucose if she develops new thirst or begins urinating more often than usual.",
      "D": "Add an extra fixed insulin dose each evening for a week without added testing."
    },
    "answer": "A",
    "explanation": "Joint glucocorticoids are partly absorbed and often raise glucose for a few days, so closer monitoring with a clear plan for high values is correct. Expecting a fall and halving insulin reverses the true effect and risks severe hyperglycemia. Waiting for thirst or frequent urination detects high glucose late, especially in someone who lives alone. A fixed extra evening dose without testing invites unnoticed hypoglycemia.",
    "id": 152
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "A 74-year-old man has neck pain, hand clumsiness, a broad-based gait, and brisk reflexes that have progressed over 3 months. Magnetic resonance imaging shows severe cervical stenosis with cord signal change. He asks for an injection because a friend's neck pain improved after one. His kidney function is mildly reduced. What is the best next step?",
    "options": {
      "A": "Schedule a cervical transforaminal injection with a particulate steroid at the narrowest level.",
      "B": "Arrange two diagnostic cervical medial branch blocks followed by radiofrequency ablation.",
      "C": "Begin a home cervical traction program and review his walking again in 6 months.",
      "D": "Refer promptly to a spine surgeon for evaluation of compressive cervical myelopathy."
    },
    "answer": "D",
    "explanation": "Progressive hand and gait dysfunction with brisk reflexes and cord signal change indicates myelopathy, which needs prompt surgical evaluation. A particulate transforaminal injection in the neck risks cord or brain infarction and does not decompress the cord. Facet blocks and ablation treat axial joint pain, not cord compression. Traction with delayed review allows irreversible neurological loss.",
    "id": 153
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "An 86-year-old nursing home resident has a newly hot, swollen right knee, temperature of 37.9 degrees Celsius, and increased confusion. Her kidney function is moderately reduced, and she takes warfarin with an international normalized ratio of 2.3. Yesterday she walked with her frame; today she refuses to stand. What is the best next step?",
    "options": {
      "A": "Inject glucocorticoid into the knee now, and obtain joint fluid if symptoms persist.",
      "B": "Stop warfarin for 5 days and schedule aspiration once the ratio is normal.",
      "C": "Order radiography and begin scheduled ibuprofen while observing the joint for a week.",
      "D": "Aspirate the knee and send fluid for cell count, culture, and crystals."
    },
    "answer": "D",
    "explanation": "A hot joint with fever and confusion requires prompt aspiration to distinguish infection from crystal disease, and this low-risk procedure can proceed with a therapeutic ratio. Injecting steroid before excluding infection can worsen septic arthritis. Waiting 5 days for reversal delays a possible emergency diagnosis. Imaging with an anti-inflammatory drug and observation misses infection and adds bleeding and kidney risk.",
    "id": 154
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "A 71-year-old woman has 9 months of axial low back pain worse with extension. Examination is neurologically normal, red flags are absent, and exercise therapy has given partial benefit. Imaging shows multilevel facet arthritis, kidney function is normal, and acetaminophen helps little. She is considering radiofrequency ablation. Which step should usually come first?",
    "options": {
      "A": "A lumbar interlaminar epidural injection to predict the response to nerve ablation.",
      "B": "Comparative diagnostic medial branch blocks with a pain and activity diary.",
      "C": "An intrathecal morphine trial to confirm that the pain is opioid responsive.",
      "D": "A provocative discogram at every lumbar level showing degeneration on imaging."
    },
    "answer": "B",
    "explanation": "Medial branch blocks test the specific nerves that radiofrequency would treat, and two blocks reduce false-positive selection. An epidural injection targets nerve root inflammation and does not predict facet denervation. An intrathecal opioid trial relates to pump therapy. Discography evaluates the disc, carries its own harms, and gives no information about facet joint pain.",
    "id": 155
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "A 76-year-old man with severe shoulder pain from a massive irreparable rotator cuff tear has heart failure and is not a surgical candidate. His kidney function is severely reduced. Two subacromial injections gave brief relief. Night pain disturbs his sleep, he cannot dress without help, and oral anti-inflammatory drugs are unsafe for him. Which procedure is most reasonable to consider next?",
    "options": {
      "A": "Ultrasound-guided suprascapular nerve block, combined with gentle shoulder exercise.",
      "B": "Cervical interlaminar epidural injection to interrupt the shoulder pain pathway.",
      "C": "Monthly subacromial glucocorticoid injections, with kidney function checked, continued for one year.",
      "D": "Spinal cord stimulator trial as the first advanced treatment for shoulder pain."
    },
    "answer": "A",
    "explanation": "The suprascapular nerve supplies much of the shoulder joint sensation, and blocking it is a low-burden option for a frail patient who cannot have surgery. A cervical epidural does not address joint pain and carries higher risk. Monthly steroid injections add tendon, infection, bone, and fluid harms. Spinal cord stimulation is not a standard treatment for this joint problem.",
    "id": 156
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "A 69-year-old woman taking clopidogrel after a drug-eluting stent placed 6 weeks ago requests an elective lumbar epidural injection for stable radicular pain. Her neurological examination is unchanged and kidney function is normal. She also takes low-dose aspirin, walks daily, and describes the pain as bothersome but tolerable. What is the best recommendation?",
    "options": {
      "A": "Stop clopidogrel for 7 days and perform the injection early next week.",
      "B": "Perform the injection while she continues clopidogrel, using the smallest needle available.",
      "C": "Postpone the injection and use other pain measures while antiplatelet therapy continues.",
      "D": "Stop clopidogrel for 2 days and give an extra aspirin dose for protection."
    },
    "answer": "C",
    "explanation": "Interrupting therapy soon after a drug-eluting stent risks fatal stent thrombosis, so an elective procedure should wait. A 7-day interruption is the usual hold interval but is unsafe at this stage. Injecting while the antiplatelet drug continues risks epidural hematoma despite a small needle. A short hold with added aspirin neither restores platelet function adequately nor protects the stent.",
    "id": 157
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "An 80-year-old man returns 6 hours after a lumbar epidural injection with worsening back pain, new leg weakness, and numbness of the buttocks. He had resumed an anticoagulant early. Kidney function is moderately reduced. Before the injection he walked independently with a cane and had no bladder symptoms. What is the most appropriate action?",
    "options": {
      "A": "Reassure him that local anesthetic effects may continue for up to 48 hours.",
      "B": "Arrange emergency magnetic resonance imaging and spine surgery consultation.",
      "C": "Prescribe a short course of oral steroid and arrange a clinic visit for tomorrow morning.",
      "D": "Obtain electromyography next week to define which nerve roots are affected."
    },
    "answer": "B",
    "explanation": "New weakness and saddle numbness after a neuraxial procedure with anticoagulation suggest epidural hematoma, where recovery depends on decompression within hours. Attributing late worsening to local anesthetic is dangerous, particularly when symptoms are new and progressing. Oral steroids with next-day review waste critical time. Electromyography changes take weeks to appear and cannot exclude cord or cauda equina compression.",
    "id": 158
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "A 73-year-old man with pancreatic cancer has severe boring upper abdominal pain and increasing opioid sedation. Life expectancy is about 3 months, platelets and coagulation are normal, and he values alertness with his family. Kidney function is mildly reduced, and his dose has been raised twice this month. Which intervention is most appropriate to discuss?",
    "options": {
      "A": "Superior hypogastric plexus neurolysis for pain arising from upper abdominal organs.",
      "B": "Lumbar medial branch radiofrequency ablation to reduce his overall opioid requirement.",
      "C": "Sacroiliac joint injection with glucocorticoid to relieve referred abdominal discomfort.",
      "D": "Celiac plexus neurolysis, with counseling about diarrhea and low standing blood pressure."
    },
    "answer": "D",
    "explanation": "The celiac plexus carries visceral pain from the pancreas, and neurolysis can reduce pain and opioid need, with expected diarrhea and orthostatic hypotension. The superior hypogastric plexus serves pelvic organs. Medial branch ablation treats facet joint pain. A sacroiliac injection addresses buttock pain from that joint and has no effect on pancreatic pain.",
    "id": 159
  },
  {
    "domain": "nonpharmacologic",
    "chapter": 16,
    "question": "A 79-year-old woman with lumbar stenosis had an epidural injection 5 weeks ago with no change in pain or walking distance. Contrast spread was adequate, her strength is normal, and kidney function is mildly reduced. She has had no fever or new symptoms. She asks for the second of a planned series of 3 injections. What is best?",
    "options": {
      "A": "Give the second injection now because three injections are needed for any effect.",
      "B": "Skip routine repetition, reassess the diagnosis, and intensify exercise-based treatment.",
      "C": "Double the glucocorticoid dose and repeat the injection at the same spinal level.",
      "D": "Repeat the injection by the caudal route after the same planned interval."
    },
    "answer": "B",
    "explanation": "A technically adequate injection without benefit does not justify repetition, so reassessment and functional treatment are appropriate. No fixed three-injection series is required. Doubling the steroid adds glucose, bone, and fluid harms with no expected gain. Switching to the caudal route still repeats a treatment that gave no benefit despite adequate spread.",
    "id": 160
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "An 81-year-old woman with bilateral knee osteoarthritis takes warfarin for atrial fibrillation and has creatinine clearance of 34 mL/min. Acetaminophen 1 gram 3 times daily gives partial relief. Pain limits her walking to the kitchen. She has no effusion or fever, and her recent clotting tests have been stable. What is the most appropriate medication to add?",
    "options": {
      "A": "Naproxen 500 mg twice daily with a daily proton pump inhibitor",
      "B": "Tramadol 50 mg every 6 hours, scheduled throughout the day and night",
      "C": "Glucosamine with chondroitin taken daily for at least 6 months",
      "D": "Topical diclofenac 1 percent gel applied to both painful knees"
    },
    "answer": "D",
    "explanation": "Topical diclofenac gives local relief with little systemic exposure, which suits her anticoagulation and reduced kidney function. Naproxen with a proton pump inhibitor still raises bleeding risk with warfarin and can injure the kidneys. Scheduled tramadol adds falls, confusion, hyponatremia, and interaction risk. Glucosamine with chondroitin is strongly recommended against because it lacks benefit and may affect warfarin control.",
    "id": 161
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "A 76-year-old man reports 2 years of right knee pain. Examination shows full, painless knee motion without effusion or tenderness. Internal rotation of the right hip is limited and reproduces his pain. He has hypertension and normal kidney function, and no recent fall. He limps after sitting and struggles to put on socks. What is the best next step?",
    "options": {
      "A": "Order magnetic resonance imaging of the right knee to look for meniscal tear.",
      "B": "Obtain radiographs of the pelvis and right hip to evaluate hip disease.",
      "C": "Inject triamcinolone into the right knee and review him in 6 weeks.",
      "D": "Check rheumatoid factor and antinuclear antibody before any further treatment."
    },
    "answer": "B",
    "explanation": "Hip disease often refers pain to the knee, and painful limited internal rotation points to the hip, so hip imaging is appropriate. Knee magnetic resonance imaging is likely to find incidental degenerative tears and miss the true source. A knee injection treats a joint that examines normally. Autoimmune serology without inflammatory features produces false positives at his age.",
    "id": 162
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "An 84-year-old man with moderate dementia has begun refusing to walk to meals over the past week. His daughter says he grimaces and holds his left thigh when turned. He has known knee osteoarthritis and takes acetaminophen as needed. Temperature is normal and kidney function is mildly reduced. What is best?",
    "options": {
      "A": "Examine him carefully and promptly image the left hip and femur to exclude a fracture.",
      "B": "Schedule acetaminophen and order daily physical therapy to overcome his reluctance.",
      "C": "Start low-dose quetiapine to reduce resistance during transfers and morning care.",
      "D": "Inject both knees with glucocorticoid because his arthritis has probably flared."
    },
    "answer": "A",
    "explanation": "A new refusal to walk with guarding of the thigh demands a search for fracture or another acute cause before blaming old arthritis. Scheduled analgesia with therapy could force weight on a broken hip. An antipsychotic treats behavior while ignoring pain and adds serious risk in dementia. Knee injections assume a diagnosis that the guarded thigh does not support.",
    "id": 163
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "A 73-year-old woman with knee osteoarthritis has a body mass index of 35, diabetes, and normal kidney function. Her pain limits gardening, and she has never had structured therapy. She asks which single approach will help her joint and overall health most over the long term. What should you recommend?",
    "options": {
      "A": "A regular course of hyaluronic acid injections given into both knees every 6 months",
      "B": "Relative rest of the knees with activity limited until the pain settles",
      "C": "A supervised strengthening and walking program combined with gradual weight loss",
      "D": "Arthroscopic debridement of both knees to smooth and wash out the damaged cartilage surfaces"
    },
    "answer": "C",
    "explanation": "Exercise and weight loss are strongly recommended core treatments that reduce pain, improve function, and benefit diabetes. Hyaluronic acid injections show little meaningful benefit and are conditionally recommended against. Resting the joints weakens the quadriceps and worsens function and glucose control. Arthroscopic debridement does not help knee osteoarthritis and exposes her to surgical risk.",
    "id": 164
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "A 79-year-old man with left hip osteoarthritis walks with a cane that he borrowed from a neighbor. He holds it in his left hand, stoops forward, and reports ongoing pain. Strength and balance are otherwise adequate, and kidney function is normal. He wants to walk to the shop again. What instruction about the cane is most appropriate?",
    "options": {
      "A": "Keep it in the left hand but lengthen it until the elbow is straight.",
      "B": "Hold it in the right hand, with the handle level with the waistline.",
      "C": "Hold it in the right hand, with the handle at wrist crease height.",
      "D": "Keep it in the left hand and advance it with the right leg."
    },
    "answer": "C",
    "explanation": "A cane is held opposite the painful hip and fitted so the handle meets the wrist crease, which reduces joint load. A straight elbow on the painful side gives poor support. A waist-level handle is usually too high and strains the shoulder. Keeping it on the painful side does little to unload that hip.",
    "id": 165
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "An 87-year-old woman with painful hand osteoarthritis at the thumb base cannot open jars or her pill bottles. She has creatinine clearance of 26 mL/min and a prior gastric ulcer. Examination shows squaring of the thumb base without warmth or swelling elsewhere. She lives alone and wants to keep cooking. Which plan is most appropriate?",
    "options": {
      "A": "Ibuprofen 600 mg 3 times daily until her grip strength improves",
      "B": "Duloxetine 60 mg daily, with repeat review of her hands in 3 months",
      "C": "Hydroxychloroquine 200 mg daily, with a baseline retinal examination by an ophthalmologist beforehand",
      "D": "Thumb orthosis, occupational therapy with adaptive tools, and topical diclofenac gel"
    },
    "answer": "D",
    "explanation": "An orthosis, adaptive equipment, and topical therapy target function and pain with little systemic risk. Oral ibuprofen is unsafe with very low kidney function and prior ulcer. Duloxetine should be avoided at this creatinine clearance and a full dose invites falls. Hydroxychloroquine is strongly recommended against for hand osteoarthritis.",
    "id": 166
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "A 70-year-old man with knee osteoarthritis and insulin-treated diabetes has had 4 glucocorticoid injections into the same knee in 11 months. The most recent gave only 10 days of relief. Radiographs show severe disease, and he wants to keep walking his dog. Kidney function is mildly reduced. What is the best next step?",
    "options": {
      "A": "Discuss knee replacement referral and intensify strengthening while reviewing other options.",
      "B": "Give a fifth injection now using twice the previous glucocorticoid dose.",
      "C": "Begin monthly injections that alternate a glucocorticoid with a hyaluronic acid product for one year.",
      "D": "Start long-acting oxycodone and advise him to limit walking to indoors."
    },
    "answer": "A",
    "explanation": "Shrinking benefit with severe disease and an active goal makes this the time to discuss replacement and optimize other care. A higher dose repeats a failing strategy and worsens glucose. Alternating injections adds frequency and an ineffective product. Long-acting opioid therapy with restricted walking accelerates decline and adds falls and dependence.",
    "id": 167
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "A 68-year-old woman with osteoarthritis says exercise makes her knee ache during the session, about 3 out of 10, with soreness gone by the next morning. She has no swelling, and her kidney function is normal. She fears she is grinding away cartilage and asks whether to quit the class. What is the best advice?",
    "options": {
      "A": "Stop the program until a repeat radiograph shows the joint is unchanged.",
      "B": "Continue the program, since mild pain that settles within a day is acceptable.",
      "C": "Exercise on days when her knee is free of pain before class starts.",
      "D": "Switch to complete rest on any day the knee aches during class."
    },
    "answer": "B",
    "explanation": "Mild discomfort that resolves within about 24 hours does not signal damage, and continuing builds protective strength. Radiographs cannot measure harm from a single program and stopping causes deconditioning. Waiting for pain-free days would leave her rarely active. Complete rest whenever the knee aches treats acceptable discomfort as damage and erodes strength.",
    "id": 168
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "An 83-year-old woman with osteoporosis develops sudden severe medial knee pain while stepping off a curb and can barely bear weight. Radiographs show only mild osteoarthritis. She is afebrile, the knee is not hot, and kidney function is moderately reduced. She takes a diuretic and has had no prior knee surgery. What is the best next step?",
    "options": {
      "A": "Reassure her that this is an arthritis flare and start a walking program.",
      "B": "Inject the knee with glucocorticoid and encourage full weight bearing that day.",
      "C": "Repeat the plain radiographs in 6 months if her symptoms have not resolved.",
      "D": "Order magnetic resonance imaging to evaluate for subchondral insufficiency fracture."
    },
    "answer": "D",
    "explanation": "Sudden pain with inability to bear weight and unimpressive films in a woman with osteoporosis suggests insufficiency fracture, which magnetic resonance imaging detects. Calling it a flare and pushing walking can cause collapse of the joint surface. Steroid with full loading risks the same harm. A 6-month delay allows irreversible damage.",
    "id": 169
  },
  {
    "domain": "musculoskeletal",
    "chapter": 17,
    "question": "An 85-year-old nursing home resident with advanced dementia and knee osteoarthritis winces and pushes staff away during morning transfers. Acetaminophen is ordered only as needed and is rarely given. Liver tests are normal and creatinine clearance is 40 mL/min. Her skin is intact and she has no fever or new swelling. What order change is most appropriate?",
    "options": {
      "A": "Schedule acetaminophen before morning care and monitor pain during movement.",
      "B": "Keep the as-needed order and have staff give it when she calls out.",
      "C": "Add scheduled lorazepam before care to lessen distress during the transfer.",
      "D": "Delay morning transfers until late afternoon and keep the order unchanged."
    },
    "answer": "A",
    "explanation": "Scheduled, timed acetaminophen with observation during movement treats predictable pain in a person who cannot request medicine. An as-needed order that waits for her to call out fails in advanced dementia. Lorazepam sedates without relieving pain and increases falls and delirium. Delaying transfers until afternoon changes the clock but leaves movement pain untreated.",
    "id": 170
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "A 77-year-old man develops buttock and leg heaviness after walking 2 blocks. It eases within minutes of sitting but not when standing still, and he walks farther when pushing a shopping cart. Pedal pulses are full, and strength and reflexes are symmetric. Kidney function is normal. What is the most likely cause?",
    "options": {
      "A": "Lumbar spinal stenosis causing neurogenic claudication with walking",
      "B": "Peripheral artery disease causing calf muscle ischemia during exertion",
      "C": "Trochanteric pain syndrome from gluteal tendon degeneration on both sides",
      "D": "Statin-associated muscle symptoms appearing during sustained physical activity"
    },
    "answer": "A",
    "explanation": "Symptoms brought on by walking and relieved by sitting or flexion, with good pulses, are typical of neurogenic claudication. Arterial ischemia eases with standing still and usually involves the calves. Gluteal tendon pain causes lateral hip tenderness, worse when lying on that side. Statin muscle symptoms do not change with trunk posture or a shopping cart.",
    "id": 171
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "A 69-year-old man who has smoked for 45 years has calf pain after walking a fixed distance, relieved within 3 minutes of standing still. He also has known lumbar stenosis on imaging. His feet are cool and pulses are hard to feel. Kidney function is mildly reduced. What is the best next test?",
    "options": {
      "A": "Repeat lumbar magnetic resonance imaging performed with the spine in extension",
      "B": "Nerve conduction studies and electromyography of both lower limbs and paraspinals",
      "C": "Plain radiographs of the lumbar spine with flexion and extension views",
      "D": "Resting ankle-brachial index, measured and calculated for both legs"
    },
    "answer": "D",
    "explanation": "Calf pain relieved by standing with weak pulses and heavy smoking points to arterial disease, which the ankle-brachial index screens for, even when stenosis is known. Repeat spinal imaging would confirm narrowing without explaining vascular symptoms. Electrodiagnostic testing assesses nerve injury. Flexion and extension films look for instability and say nothing about blood flow.",
    "id": 172
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "A 74-year-old man reports 2 days of worsening low back pain, numbness of the perineum, and difficulty passing urine. He has a history of benign prostatic enlargement. Both ankle reflexes are absent and plantar flexion is weak. Bladder scan shows 600 mL after voiding. What is the best next step?",
    "options": {
      "A": "Start tamsulosin for his prostate and review urine symptoms in 2 weeks.",
      "B": "Prescribe a short course of prednisone and refer for physical therapy.",
      "C": "Arrange emergency lumbar magnetic resonance imaging and spine surgery consultation.",
      "D": "Order outpatient electromyography to localize the affected nerve roots precisely."
    },
    "answer": "C",
    "explanation": "Saddle numbness, retention, and bilateral weakness indicate cauda equina syndrome, which needs immediate imaging and decompression. Treating the prostate alone attributes new retention to an old problem. Oral steroid and therapy delay the only effective treatment. Electromyography changes lag by weeks and cannot show the compressing lesion in time.",
    "id": 173
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "An 82-year-old woman with 5 days of new low back pain after lifting a laundry basket takes prednisone 7.5 mg daily for lung disease. She has focal midline tenderness at the upper lumbar spine, normal strength, and no bladder symptoms. Kidney function is moderately reduced. What is the most appropriate next step?",
    "options": {
      "A": "Advise 2 weeks of bed rest and reassess if pain persists beyond that.",
      "B": "Defer all imaging for 6 weeks because acute back pain usually resolves.",
      "C": "Obtain thoracolumbar radiographs to look for a vertebral fracture.",
      "D": "Refer for high-velocity spinal manipulation to relieve the focal muscle spasm."
    },
    "answer": "C",
    "explanation": "Age, long-term glucocorticoid use, minor strain, and focal tenderness make vertebral fracture likely, so early radiographs are indicated. Two weeks in bed causes rapid loss of strength and other complications. Waiting 6 weeks applies to pain without warning features. Forceful manipulation is hazardous with a possible osteoporotic fracture.",
    "id": 174
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "A 71-year-old woman with chronic axial low back pain for 2 years has no red flags and a normal neurological examination. She has mild depression, hypertension, and creatinine clearance of 62 mL/min. She fears bending and has stopped gardening. She takes acetaminophen occasionally. What is the most appropriate first-line approach?",
    "options": {
      "A": "Lumbar magnetic resonance imaging followed by injection at the most degenerated level",
      "B": "Graded exercise with cognitive behavioral strategies for fear of movement",
      "C": "A lumbar corset worn all day with avoidance of bending and lifting",
      "D": "Gabapentin titrated to 600 mg 3 times daily over several weeks"
    },
    "answer": "B",
    "explanation": "Exercise combined with attention to fear and mood is the foundation of chronic back pain care. Imaging-directed injection targets a finding that may be unrelated to her pain. An all-day corset with avoidance reinforces fear and weakens trunk muscles. Gabapentin lacks meaningful benefit for nonspecific back pain and adds dizziness and falls.",
    "id": 175
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "An 80-year-old man with chronic back pain takes cyclobenzaprine nightly and has had 2 falls and morning confusion. He also takes tamsulosin and has glaucoma. Creatinine clearance is 45 mL/min, and examination shows no weakness or new features. His wife says he naps most of the day. What is the best medication change?",
    "options": {
      "A": "Replace cyclobenzaprine with diazepam 5 mg taken at bedtime.",
      "B": "Increase cyclobenzaprine to 3 times daily to prevent the overnight muscle spasm.",
      "C": "Add diphenhydramine at night so that he sleeps through the pain.",
      "D": "Taper off cyclobenzaprine and use safer nonsedating measures."
    },
    "answer": "D",
    "explanation": "Cyclobenzaprine is anticholinergic and sedating and is listed to avoid in older adults, so withdrawal with safer measures is best. Diazepam is long acting and raises fall and delirium risk. A higher dose worsens the present harms. Diphenhydramine adds further anticholinergic burden, retention risk, and confusion.",
    "id": 176
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "A 75-year-old man with lumbar stenosis has had 9 months of leg symptoms limiting him to 50 meters despite therapy and a walker. Imaging shows central narrowing at 1 level without instability. He is fit, cognitively intact, and wants to travel. His pulses are normal and kidney function is mildly reduced. What is the most appropriate recommendation?",
    "options": {
      "A": "Discuss referral for decompressive laminectomy as a reasonable option.",
      "B": "Recommend instrumented fusion of the whole lumbar spine to prevent recurrence.",
      "C": "Advise another series of epidural injections before any surgical opinion.",
      "D": "Add gabapentin and reassess walking distance in 6 months."
    },
    "answer": "A",
    "explanation": "Persistent disabling leg symptoms in a fit person with matching anatomy make decompression a sound option to discuss. Long fusion for single-level stable stenosis adds harm without clear benefit. More epidural injections offer little lasting gain in walking and need not precede a surgical opinion. Adding gabapentin with a 6 month wait has weak support in stenosis, adds fall risk and delays his goals.",
    "id": 177
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "An 87-year-old woman with breast cancer treated 6 years ago has 3 weeks of thoracic and lumbar pain that is worse at night. Today her legs feel weak and she needs help standing. She had been walking independently last week. Kidney function is mildly reduced. What is the most appropriate immediate action?",
    "options": {
      "A": "Order a bone scan as an outpatient within the next 2 to 4 weeks.",
      "B": "Give dexamethasone and obtain urgent magnetic resonance imaging of the whole spine.",
      "C": "Start scheduled opioid therapy and arrange home physical therapy to restore strength.",
      "D": "Obtain plain lumbar radiographs and reassure her if no fracture is visible."
    },
    "answer": "B",
    "explanation": "Cancer history, night pain, and new weakness suggest metastatic cord compression, which needs corticosteroid, urgent full-spine imaging, and immediate oncology and surgical input. An outpatient bone scan takes too long and does not show the cord. Opioids with therapy ignore the cause. Plain films miss epidural disease and cannot reassure.",
    "id": 178
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "A 70-year-old woman has 3 weeks of right leg pain radiating to the top of the foot from a disc protrusion. Great toe extension is mildly weak but stable. She takes apixaban for atrial fibrillation and has normal kidney function. She has no bladder symptoms and is anxious to avoid an operation. Which statement best guides her care?",
    "options": {
      "A": "Many herniations improve, so conservative care with strength checks is reasonable.",
      "B": "Immediate surgery is required, because any degree of weakness predicts permanent nerve damage.",
      "C": "Gabapentin is proven to hasten recovery of the weak muscle in sciatica.",
      "D": "Lumbar traction and limited sitting until the pain resolves."
    },
    "answer": "A",
    "explanation": "Sciatica from disc herniation often improves over weeks to months, and stable mild weakness can be followed closely with clear triggers for referral. Urgent surgery is for progressive or severe deficit or cauda equina features. Gabapentin has not been shown to speed motor recovery. Traction has not been shown to help, and limiting activity until pain resolves worsens function.",
    "id": 179
  },
  {
    "domain": "musculoskeletal",
    "chapter": 18,
    "question": "An 85-year-old nursing home resident with vascular dementia has begun calling out when moved and refuses to sit in her wheelchair. She had a urinary infection treated last month. Temperature is 37.4 degrees Celsius, the lower spine is tender, and creatinine clearance is 35 mL/min. Hips move without distress and there is no rash. What is best?",
    "options": {
      "A": "Attribute the behavior to dementia progression and start a low-dose antipsychotic.",
      "B": "Repeat a urine dipstick and begin antibiotics again if leukocytes are present.",
      "C": "Check inflammatory markers and blood cultures, then arrange spinal imaging for infection.",
      "D": "Order scheduled ibuprofen and keep her in bed until the behavior settles."
    },
    "answer": "C",
    "explanation": "Focal spinal tenderness and new pain behavior after a urinary infection raise concern for vertebral osteomyelitis, even with little fever, so blood tests, cultures, and imaging are needed. An antipsychotic ignores the pain and adds harm. Treating a dipstick result often mistakes bacteriuria for disease. Ibuprofen and bed rest risk kidney injury and delay diagnosis.",
    "id": 180
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "An 83-year-old woman tripped on a rug yesterday and struck her forehead. She walked into clinic holding her neck and reports pain with rotation. Strength and sensation are normal. She takes aspirin daily and has osteoporosis, with mildly reduced kidney function. She is alert and recalls the fall. What is the best next step?",
    "options": {
      "A": "Start scheduled acetaminophen and begin gentle range of motion exercises for the neck at home.",
      "B": "Immobilize the neck gently and obtain computed tomography of the cervical spine.",
      "C": "Obtain lateral flexion and extension radiographs with full active movement.",
      "D": "Provide a soft collar and arrange a physical therapy visit next week."
    },
    "answer": "B",
    "explanation": "Age over 65 with neck pain after head impact is high risk for cervical fracture, including the odontoid, even when she walks in, so protection and computed tomography come first. Exercise before imaging could displace a fracture. Flexion and extension films with active movement are unsafe and insensitive here. A soft collar with delayed follow-up misses an unstable injury.",
    "id": 181
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "A 79-year-old man has 6 months of clumsy hands, trouble buttoning, and 2 recent falls. He has diabetes with absent ankle reflexes, brisk knee and arm reflexes, and thumb flexion when the middle fingernail is flicked. Neck pain is mild, and his wife reports that his handwriting has deteriorated. What is the most likely diagnosis?",
    "options": {
      "A": "Length-dependent diabetic polyneuropathy affecting the hands and the feet",
      "B": "Bilateral carpal tunnel syndrome with thenar muscle weakness",
      "C": "Early Parkinson disease with slowing of repetitive hand movements",
      "D": "Degenerative cervical myelopathy from compression of the spinal cord"
    },
    "answer": "D",
    "explanation": "Hand clumsiness, falls, hyperreflexia, and a Hoffmann sign indicate cervical cord compression, even though neuropathy hides the ankle reflexes. Diabetic neuropathy reduces reflexes and does not cause brisk arm reflexes. Carpal tunnel syndrome is confined to the median nerve distribution and spares gait. Parkinson disease causes rigidity and slowness without these upper motor neuron signs.",
    "id": 182
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "A 72-year-old woman with type 2 diabetes has 3 months of shoulder pain and stiffness. Active and passive external rotation are both half that of the other side. Radiographs are normal, kidney function is normal, and she cannot fasten clothing behind her back. What is the most appropriate treatment now?",
    "options": {
      "A": "Image-guided intraarticular glucocorticoid with a gentle home motion program",
      "B": "Progressive end-range stretching and resisted rotator cuff strengthening starting now",
      "C": "A sling worn continuously for 6 weeks to rest the inflamed capsule",
      "D": "Arthroscopic rotator cuff repair with early postoperative strengthening"
    },
    "answer": "A",
    "explanation": "Equal loss of active and passive motion with normal films indicates frozen shoulder, and an early injection with gentle movement relieves pain. End-range stretching and resisted strengthening in the painful phase aggravate inflammation. A continuous sling accelerates stiffness. Cuff repair addresses a torn tendon, which would typically preserve passive motion. She should be warned that glucose may rise.",
    "id": 183
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "An 86-year-old man with a large longstanding rotator cuff tear cannot lift his right arm above waist level, though passive motion is full. He has glenohumeral arthritis, good deltoid function, stable heart disease, and clear cognition. Physical therapy for 4 months has failed to restore the arm. He wants to dress himself. What should be discussed?",
    "options": {
      "A": "Arthroscopic repair of the retracted tendon despite fatty replacement of its muscle, followed by therapy",
      "B": "Repeated subacromial glucocorticoid injections every month for one year",
      "C": "Referral to consider reverse total shoulder arthroplasty after medical optimization",
      "D": "Long-term oxycodone with a sling to stop painful shoulder movement"
    },
    "answer": "C",
    "explanation": "Pseudoparalysis with arthritis, an intact deltoid, and failed therapy is a typical indication for reverse arthroplasty, and age alone does not exclude it. A retracted fatty tendon repairs poorly. Monthly injections damage tissue and raise infection risk before surgery. Opioids with a sling promote falls, stiffness, and dependence without restoring function.",
    "id": 184
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "A 68-year-old woman reports 2 months of pain over the outer hip that wakes her when lying on that side. Hip rotation is full and painless, straight leg raising is normal, and she is tender over the greater trochanter. Kidney function is normal. She recently began walking hills for exercise. What is the best initial approach?",
    "options": {
      "A": "Hip radiography followed by referral for total hip replacement",
      "B": "Lumbar magnetic resonance imaging followed by a transforaminal epidural injection on the painful side",
      "C": "Progressive hip abductor strengthening with changes to sleeping and standing habits",
      "D": "Strict rest with a wheelchair for long distances until pain resolves"
    },
    "answer": "C",
    "explanation": "Lateral tenderness with a normal joint and nerve examination indicates gluteal tendinopathy, best treated with graded loading and avoidance of compression. Hip replacement treats joint arthritis, which her examination does not suggest. Lumbar imaging and injection target radicular pain she does not have. Prolonged rest weakens the abductors and worsens the tendon problem.",
    "id": 185
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "A 77-year-old man taking prednisone 10 mg daily started levofloxacin for pneumonia 5 days ago. He now has pain above the heel. He can still rise on his toes with discomfort, and no gap is felt. Creatinine clearance is 40 mL/min. His pneumonia symptoms are improving steadily. What is the best action?",
    "options": {
      "A": "Inject a glucocorticoid into the Achilles tendon to settle the inflammation before the course ends.",
      "B": "Stop levofloxacin, switch to a suitable alternative antibiotic, and protect the tendon.",
      "C": "Continue levofloxacin and begin vigorous calf stretching and hill walking daily.",
      "D": "Add high-dose ibuprofen and complete the planned antibiotic course unchanged."
    },
    "answer": "B",
    "explanation": "Fluoroquinolone tendinopathy risk is high with older age and glucocorticoids, so the drug should be stopped, another antibiotic chosen, and load reduced. Steroid injected into the tendon promotes rupture. Vigorous stretching and walking while continuing the drug also invite rupture. Ibuprofen adds kidney and bleeding risk and leaves the cause in place.",
    "id": 186
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "An 81-year-old woman has nightly tingling in the thumb, index, and middle fingers of both hands. Over 3 months she has begun dropping cups, and the muscle at the base of each thumb is visibly wasted. Thyroid tests are normal and kidney function is mildly reduced. She lives alone and cooks for herself. What is best?",
    "options": {
      "A": "Refer for electrodiagnostic confirmation and surgical carpal tunnel release.",
      "B": "Continue neutral night splints for another year and repeat the examination before considering other options.",
      "C": "Start gabapentin 300 mg 3 times daily for the nightly paresthesias.",
      "D": "Inject both carpal tunnels with glucocorticoid and reassess in 6 months."
    },
    "answer": "A",
    "explanation": "Thenar wasting and weakness show significant median nerve damage, so confirmation and release are needed to protect function, and age is no barrier. Longer splinting alone risks permanent loss. Gabapentin may dull symptoms while the nerve deteriorates and adds falls at that dose. Injection may ease symptoms briefly, but waiting 6 months with wasted muscle risks permanent weakness.",
    "id": 187
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "An 88-year-old nursing home resident with advanced dementia cries out during hair washing and keeps her head tilted. She is afebrile, has no recent fall on record, and moves all limbs normally. She sits for hours in a reclining chair. Creatinine clearance is 30 mL/min. Staff report that she also resists turning. What is best first?",
    "options": {
      "A": "Start oral naproxen twice daily and continue the current seating arrangement.",
      "B": "Schedule cyclobenzaprine at bedtime to relax her neck muscles overnight.",
      "C": "Apply a rigid cervical collar throughout the day to limit painful motion.",
      "D": "Examine the neck, review positioning, and give scheduled acetaminophen before care."
    },
    "answer": "D",
    "explanation": "A careful examination for warning signs, correction of head support, and timed acetaminophen address likely mechanical pain safely. Naproxen is risky at this kidney function. Cyclobenzaprine is anticholinergic and sedating and should be avoided. A rigid collar without an indication causes pressure injury, weakness, and difficulty swallowing. New findings on examination would prompt imaging.",
    "id": 188
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "A 76-year-old man who smoked for 50 years has 2 months of right shoulder and inner arm pain that does not change with shoulder movement. His right hand grip is weak, the right eyelid droops slightly, and that pupil is smaller. Kidney function is normal. He also reports losing 5 kilograms without trying. What should be done?",
    "options": {
      "A": "Inject the subacromial space and reassess his shoulder in 6 weeks.",
      "B": "Order shoulder ultrasound to identify a tear of the rotator cuff tendons.",
      "C": "Begin physical therapy for cervical posture and scapular muscle strengthening.",
      "D": "Obtain chest imaging with computed tomography to look for an apical lung tumor."
    },
    "answer": "D",
    "explanation": "Pain unaffected by shoulder movement with hand weakness, drooping eyelid, and small pupil in a smoker suggests a Pancoast tumor, which chest imaging can show. A subacromial injection treats a structure that is not the source. Shoulder ultrasound may find an incidental tear and falsely reassure. Posture therapy delays cancer diagnosis.",
    "id": 189
  },
  {
    "domain": "musculoskeletal",
    "chapter": 19,
    "question": "A 70-year-old woman reports 3 weeks of new neck and shoulder aching with over an hour of morning stiffness and, since yesterday, pain on chewing and a brief episode of blurred vision. Inflammatory markers are pending. She has diabetes controlled with diet. Kidney function is normal. What is the most appropriate action?",
    "options": {
      "A": "Begin high-dose glucocorticoid now and arrange urgent diagnostic evaluation.",
      "B": "Await the inflammatory markers and temporal artery biopsy before any treatment.",
      "C": "Prescribe prednisone 15 mg daily and review her response in 2 weeks.",
      "D": "Refer to physical therapy for cervical spondylosis with jaw muscle exercises."
    },
    "answer": "A",
    "explanation": "Jaw claudication and transient visual loss with these symptoms suggest giant cell arteritis, where immediate high-dose glucocorticoid protects sight while biopsy or imaging is arranged. Waiting for results risks permanent blindness. A 15 mg dose suits uncomplicated polymyalgia rheumatica and is too low here. Therapy for spondylosis misses a vascular emergency.",
    "id": 190
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "An 80-year-old woman has 3 days of sudden midback pain after lifting a flowerpot. She has focal tenderness, normal leg strength, and no bladder symptoms. Radiographs show a new wedge fracture at the twelfth thoracic vertebra. Creatinine clearance is 52 mL/min. She lives with her husband and takes no sedating medicines. Which initial plan is most appropriate?",
    "options": {
      "A": "Strict bed rest for 3 weeks, with a rigid thoracolumbar brace worn throughout every day and night",
      "B": "Immediate kyphoplasty at the fractured level before any medical treatment is tried",
      "C": "Scheduled acetaminophen, early mobilization, bone assessment, and short opioid rescue if needed",
      "D": "Scheduled cyclobenzaprine and lorazepam to relax the paraspinal muscles"
    },
    "answer": "C",
    "explanation": "Early mobilization with safe analgesia and attention to the underlying osteoporosis is the initial approach for an uncomplicated fracture. Prolonged bed rest causes muscle and bone loss, thrombosis, and pneumonia. Augmentation is considered when disabling pain persists despite medical care. Muscle relaxants with benzodiazepines cause sedation and falls in older adults.",
    "id": 191
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "A 77-year-old man with prostate cancer on androgen deprivation falls from standing and fractures his hip. It is repaired. His vitamin D is replaced, calcium is normal, and creatinine clearance is 28 mL/min. He is walking with a frame and wants to return home. Which statement about further bone care is most accurate?",
    "options": {
      "A": "He has osteoporosis; specialist-guided therapy with careful calcium monitoring is appropriate.",
      "B": "Bone density testing is required before osteoporosis can be diagnosed in him.",
      "C": "Yearly zoledronic acid infusion is the preferred agent for him at his present level of kidney function.",
      "D": "Weekly alendronate at full dose is preferred because clearance is below 30 mL/min."
    },
    "answer": "A",
    "explanation": "A low-trauma hip fracture establishes osteoporosis, and reduced kidney function with androgen deprivation calls for specialist-guided selection and calcium monitoring. Waiting for bone density testing to make the diagnosis is unnecessary and delays protection. Zoledronic acid is contraindicated below a clearance of 35 mL/min. Alendronate is not recommended below that level either, so a lower clearance does not favor it.",
    "id": 192
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "A 74-year-old woman has received denosumab every 6 months for 4 years. Her dentist is concerned about jaw problems, and she wants to stop. Her last injection was 5 months ago. Kidney function is mildly reduced and calcium is normal. She has had no fracture since starting treatment. What is the best advice?",
    "options": {
      "A": "Stop the injections now and repeat bone density in 3 years, treating the interval as a drug holiday.",
      "B": "Plan a follow-on bisphosphonate, since stopping denosumab alone risks rebound spine fractures.",
      "C": "Delay the next dose by about 6 months to lower the risk of jaw damage during dental care.",
      "D": "Switch to calcium and vitamin D alone, which will preserve the gains."
    },
    "answer": "B",
    "explanation": "Denosumab discontinuation causes rapid rebound bone turnover and multiple vertebral fractures unless a potent antiresorptive follows, so a planned transition is essential. Denosumab has no safe drug holiday. A 6-month delay produces the same rebound. Calcium with vitamin D supports treatment but cannot prevent loss after withdrawal.",
    "id": 193
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "A 79-year-old woman had 2 vertebral fractures in the past 8 months, and her hip T score is -3.2. She had a myocardial infarction 4 months ago. Creatinine clearance is 50 mL/min and calcium is normal. She lives independently and can manage daily injections. Which initial bone therapy is most appropriate to consider?",
    "options": {
      "A": "Romosozumab monthly for 12 months followed by an antiresorptive drug",
      "B": "Raloxifene daily as the sole long-term therapy to protect her spine and hip from further fracture",
      "C": "Calcitonin nasal spray as the main long-term fracture prevention agent",
      "D": "Teriparatide daily, followed later by an antiresorptive drug"
    },
    "answer": "D",
    "explanation": "Recent multiple fractures with very low density mark very high risk, where a bone-building drug is favored, and teriparatide avoids the cardiac warning. Romosozumab should not be used within a year of myocardial infarction. Raloxifene does not reduce hip fracture and raises thrombosis risk. Calcitonin is not an effective long-term choice.",
    "id": 194
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "An 82-year-old man takes alendronate weekly for 4 years and reports 2 months of dull aching in his right thigh when walking. He has had no fall. Hip rotation is painless, pulses are normal, and creatinine clearance is 48 mL/min. He has taken the tablet correctly each week. What is the best next step?",
    "options": {
      "A": "Reassure him that thigh muscle ache is expected and continue alendronate.",
      "B": "Start gabapentin for presumed radiculopathy and review in 3 months.",
      "C": "Double the alendronate dose because thigh pain indicates active bone loss.",
      "D": "Obtain radiographs of both femurs to look for an atypical stress fracture."
    },
    "answer": "D",
    "explanation": "Prodromal thigh or groin pain during bisphosphonate therapy suggests an atypical femoral fracture, which radiographs can show, often on both sides. Reassurance allows completion of the fracture. Gabapentin assumes a nerve cause without evidence and adds falls. Doubling the dose may worsen the underlying suppression of bone repair.",
    "id": 195
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "A 75-year-old woman with a vertebral fracture 10 weeks ago still cannot stand for more than 5 minutes despite acetaminophen, low-dose oxycodone, and therapy. MRI shows persistent marrow edema at the tender level without canal compromise. Coagulation and kidney function are normal. She is losing strength and sleeping in a chair. What is reasonable?",
    "options": {
      "A": "Change to a long-acting opioid and increase the dose weekly until standing improves.",
      "B": "Discuss vertebral augmentation, including uncertain evidence, expected benefits, and risks.",
      "C": "Perform long instrumented spinal fusion across the entire thoracic spine.",
      "D": "Fit a rigid brace to wear full time and reassess in 3 months."
    },
    "answer": "B",
    "explanation": "Persistent disabling pain with imaging evidence of an unhealed fracture and matching tenderness is a setting where augmentation may be considered through shared decision making. Weekly increases of a long-acting opioid invite falls and delirium. Extensive fusion is disproportionate without instability or compression. A full-time rigid brace is poorly tolerated, weakens trunk muscles and postpones a decision while she loses strength.",
    "id": 196
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "A 70-year-old man starting prednisone 15 mg daily for polymyalgia, expected for at least a year, has no prior fracture. His T score is -1.8, he smokes, and creatinine clearance is 70 mL/min. He has no swallowing problems and his teeth are healthy. What is the most appropriate approach to his bones?",
    "options": {
      "A": "Wait for a fracture before adding any bone-protective medication.",
      "B": "Repeat bone density after 5 years and give no supplements meanwhile.",
      "C": "Optimize calcium and vitamin D, advise stopping smoking, and offer a bisphosphonate.",
      "D": "Prescribe calcitonin spray for as long as he takes the glucocorticoid."
    },
    "answer": "C",
    "explanation": "Prolonged glucocorticoid therapy raises fracture risk within months, so early supplements, lifestyle change, and drug protection are indicated in an older smoker with low bone mass. Waiting for fracture allows preventable harm. A 5-year interval misses the period of rapid loss. Calcitonin is a weak agent and not the recommended protection.",
    "id": 197
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "An 86-year-old nursing home resident with advanced dementia and a recent hip fracture cannot stay upright or follow instructions. She is comfortable after repair, walks short distances with help, and has creatinine clearance of 45 mL/min. Vitamin D is low. Her family wishes to prevent another fracture and avoid distress. What is best?",
    "options": {
      "A": "Consider yearly intravenous zoledronic acid after vitamin D repletion, with fall precautions.",
      "B": "Crush weekly alendronate into her breakfast while she reclines in bed.",
      "C": "Give calcium and vitamin D supplements without drug therapy or a fall review.",
      "D": "Give monthly romosozumab indefinitely without any follow-on treatment plan."
    },
    "answer": "A",
    "explanation": "A yearly infusion suits a mobile resident who cannot take tablets safely, provided kidney function and vitamin D are adequate and falls are addressed. Crushed alendronate with reclining causes esophageal injury and poor absorption. Calcium and vitamin D without drug therapy or a fall review leave her high fracture risk largely untreated. Romosozumab is limited to 12 months and needs a follow-on drug.",
    "id": 198
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "A 73-year-old woman has new severe upper thoracic pain, worse at night, and has lost 7 kilograms. Radiographs show collapse of the third thoracic vertebra. Blood tests show anemia, raised total protein, and newly reduced kidney function. She has no leg weakness at present. What is the best next step?",
    "options": {
      "A": "Evaluate urgently for myeloma or metastasis with protein studies and MRI.",
      "B": "Diagnose osteoporotic fracture and begin weekly risedronate therapy today.",
      "C": "Arrange kyphoplasty without further testing to relieve the night pain.",
      "D": "Prescribe ibuprofen and physical therapy and review her in 6 weeks."
    },
    "answer": "A",
    "explanation": "An upper thoracic collapse with night pain, weight loss, anemia, high protein, and kidney impairment suggests myeloma or metastatic disease and requires urgent workup. Assuming osteoporosis delays cancer treatment. Cement placed without diagnosis may miss cord involvement. Ibuprofen can worsen her kidneys, and delayed review risks paralysis.",
    "id": 199
  },
  {
    "domain": "musculoskeletal",
    "chapter": 20,
    "question": "An 81-year-old man 4 weeks after a vertebral fracture takes oxycodone 5 mg 4 times daily and temazepam at night. He fell twice this week. Pain has eased to 3 out of 10, and creatinine clearance is 40 mL/min. His wife says he is drowsy at breakfast. What is the most appropriate change?",
    "options": {
      "A": "Keep the doses unchanged until the fracture is fully healed on radiographs.",
      "B": "Taper the oxycodone and temazepam gradually and assess him for falls.",
      "C": "Add gabapentin at night to improve sleep and reduce the oxycodone need.",
      "D": "Replace oxycodone with scheduled morphine for longer overnight pain control."
    },
    "answer": "B",
    "explanation": "Pain has improved while falls have appeared, so gradual withdrawal of the sedating drugs with a full falls assessment is needed. Waiting for radiographic healing ignores current harm. Gabapentin adds further sedation and needs kidney adjustment. Morphine metabolites accumulate with reduced clearance and would deepen sedation and fall risk.",
    "id": 200
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "An 82-year-old man with diabetes, stage 3 chronic kidney disease, and known gout has a hot, swollen right knee for 2 days. Temperature is normal and blood white cell count is only slightly raised. He asks for the prednisone that helped last time. He lives alone and has had no recent injury or joint injection. Which is the best next step?",
    "options": {
      "A": "Start prednisone 40 mg daily and review the knee again in one week",
      "B": "Check serum urate and treat as gout if the level is above goal",
      "C": "Aspirate the knee for cell count, Gram stain, culture, and crystals",
      "D": "Obtain a radiograph today and inject triamcinolone if only chondrocalcinosis appears on the films"
    },
    "answer": "C",
    "explanation": "Joint aspiration before treatment is needed because septic arthritis in older adults, particularly with diabetes, may lack fever and can coexist with crystals. Starting prednisone empirically could mask and worsen infection. A serum urate level may be normal or high during a flare and cannot exclude infection. A radiograph showing chondrocalcinosis does not prove the cause of pain, and injecting a possibly infected joint is hazardous.",
    "id": 201
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "A 76-year-old woman has 3 weeks of new shoulder and hip girdle aching with 90 minutes of morning stiffness. CRP is high, creatine kinase and thyroid tests are normal, and she has no headache, jaw pain, or visual symptoms. She has osteoporosis. She is finding it hard to dress and to turn over in bed. Which is the most appropriate treatment?",
    "options": {
      "A": "Prednisone 15 mg each morning with bone protection and a planned taper",
      "B": "Prednisone 60 mg each morning, continued until the inflammatory markers have returned fully to normal",
      "C": "Naproxen 500 mg twice daily with reassessment of stiffness in 6 weeks",
      "D": "Methylprednisolone 1,000 mg intravenously for 3 days followed by oral therapy"
    },
    "answer": "A",
    "explanation": "Polymyalgia rheumatica responds to prednisone 15 to 25 mg daily, and osteoporosis favors the lower end with active bone protection. A dose of 60 mg is in the range used for giant cell arteritis and adds harm without cause here. Naproxen does not control the disease and risks kidney injury and bleeding. Intravenous pulse methylprednisolone is reserved for threatened vision in giant cell arteritis.",
    "id": 202
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "An 84-year-old man with 1 week of new headache and pain when chewing reports that his left vision went dark for several minutes this morning. CRP is markedly raised. A temporal artery biopsy can be scheduled in 4 days. He has hypertension, takes amlodipine, and has had no similar episode before. What should be done now?",
    "options": {
      "A": "Arrange the biopsy first and start prednisone once the histology is reported",
      "B": "Start prednisone 15 mg daily and refer to ophthalmology within 2 weeks",
      "C": "Give low-dose aspirin and order urgent carotid ultrasound before considering any glucocorticoid treatment",
      "D": "Give high-dose intravenous methylprednisolone now and obtain urgent ophthalmology assessment"
    },
    "answer": "D",
    "explanation": "Transient visual loss with jaw claudication signals giant cell arteritis with threatened sight, so immediate high-dose glucocorticoid is required and the biopsy can follow. Waiting for histology risks permanent blindness. A 15 mg dose is a polymyalgia rheumatica dose and is far too low. Aspirin with carotid ultrasound delays the treatment that protects the optic nerve.",
    "id": 203
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "A 79-year-old woman with heart failure, creatinine clearance of 28 mL per minute, and apixaban therapy has an acute gout flare in her ankle and midfoot. She is also completing clarithromycin for pneumonia. Infection of the joint is judged very unlikely. She weighs 58 kg and lives with her daughter, who manages her medicines. Which treatment is most appropriate?",
    "options": {
      "A": "Colchicine 1.2 mg followed by 0.6 mg after 1 hour, then twice daily",
      "B": "Prednisone 30 mg daily for about 5 days with glucose monitoring",
      "C": "Naproxen 500 mg twice daily for 5 days together with a proton pump inhibitor",
      "D": "Start allopurinol 300 mg daily now, with a urate level checked again in one week"
    },
    "answer": "B",
    "explanation": "A short glucocorticoid course is the safest flare treatment given her kidney function, heart failure, anticoagulant, and interacting antibiotic. Colchicine with clarithromycin in kidney impairment can cause fatal toxicity. Naproxen endangers the kidneys, worsens heart failure, and raises bleeding risk with apixaban even with gastric protection. Allopurinol does not treat a flare, and a 300 mg start is unsafe at this clearance.",
    "id": 204
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "A 73-year-old man with tophaceous gout and creatinine clearance of 40 mL per minute has had 4 flares this year. His serum urate is 9.4 mg/dL. He is White, takes losartan, and has no prior urate-lowering therapy. He has no skin reactions on record and wants to stop needing repeated steroid courses. Which regimen is best?",
    "options": {
      "A": "Allopurinol 50 mg daily, titrated to urate below 6 mg/dL, with flare prophylaxis",
      "B": "Allopurinol 100 mg daily held at that dose because kidney function is reduced",
      "C": "Febuxostat 80 mg daily without prophylaxis, aiming for urate below 8 mg/dL",
      "D": "Probenecid 500 mg twice daily with increased fluids and no prophylaxis"
    },
    "answer": "A",
    "explanation": "Low-dose allopurinol with stepwise titration to a urate target below 6 mg/dL and concurrent prophylaxis is the preferred approach in kidney disease. Freezing the dose at 100 mg because of kidney function usually leaves urate above target. Febuxostat is not preferred given its cardiovascular warning, and the target of 8 is too high. Probenecid works poorly at this clearance and promotes stones.",
    "id": 205
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "An 87-year-old woman develops a painful, swollen wrist on the second day after hip fracture repair. A radiograph shows a calcified line in the triangular cartilage. Aspirate shows rhomboid, weakly positively birefringent crystals, and cultures are negative. She takes a loop diuretic, has mild kidney impairment, and was walking with therapy yesterday. Which is the best interpretation?",
    "options": {
      "A": "Acute gout triggered by surgery, so allopurinol should be started before discharge",
      "B": "Septic arthritis remains proven, so empirical antibiotics should continue for 6 weeks",
      "C": "Rheumatoid arthritis of late onset, so methotrexate should be started this week",
      "D": "Acute calcium pyrophosphate arthritis, so treat the inflammation and resume mobility"
    },
    "answer": "D",
    "explanation": "Chondrocalcinosis with weakly positive rhomboid crystals and negative cultures after surgery indicates acute calcium pyrophosphate arthritis, treated with injection or a short glucocorticoid course and early movement. Gout crystals are needle shaped and strongly negative, so allopurinol has no role. Negative cultures and a clear alternative do not support prolonged antibiotics. A single acute wrist does not justify methotrexate.",
    "id": 206
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "A 75-year-old man takes methotrexate 15 mg weekly for rheumatoid arthritis. An urgent care visit led to trimethoprim-sulfamethoxazole for a urinary infection. One week later he has mouth ulcers, fever, and bruising. His creatinine has risen. He also takes folic acid and a daily blood pressure drug, and lives in his own home. What is the most likely cause?",
    "options": {
      "A": "A rheumatoid arthritis flare with vasculitis affecting the skin and mucosa",
      "B": "Methotrexate toxicity with marrow suppression worsened by the antibiotic and kidney injury",
      "C": "Stevens-Johnson syndrome from folic acid given with a weekly antirheumatic drug",
      "D": "An adverse reaction to the blood pressure drug, unmasked by the new kidney injury"
    },
    "answer": "B",
    "explanation": "Trimethoprim-sulfamethoxazole adds antifolate effect and reduces methotrexate clearance, and rising creatinine compounds this, producing mucositis and cytopenias that need urgent counts and leucovorin. A rheumatoid flare would cause joint inflammation rather than this pattern. Folic acid does not cause Stevens-Johnson syndrome and protects against toxicity. A long-standing blood pressure drug is unlikely to produce new mouth ulcers, fever and bruising together.",
    "id": 207
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "A 71-year-old woman with polymyalgia rheumatica felt well on prednisone 15 mg. While tapering from 9 mg to 7.5 mg her shoulder stiffness returned and CRP rose. She has no headache or visual symptoms. She has steroid-related diabetes. She uses metformin, checks her glucose at home, and walks her dog every day. What is the best next step?",
    "options": {
      "A": "Increase prednisone to 60 mg daily for one month and then taper again",
      "B": "Stop the prednisone now and switch to a scheduled nonsteroidal anti-inflammatory drug with a proton pump inhibitor",
      "C": "Return to the last effective dose, taper more slowly, and discuss steroid-sparing therapy",
      "D": "Continue 7.5 mg unchanged and repeat inflammatory markers after 3 months"
    },
    "answer": "C",
    "explanation": "A relapse is managed by returning to the dose that controlled symptoms, slowing the taper, and considering methotrexate or sarilumab when steroid harm such as diabetes is present. A 60 mg dose is meant for arteritis and would worsen glucose. Stopping prednisone risks adrenal crisis and uncontrolled disease, and an NSAID does not treat it. Leaving symptoms untreated for 3 months loses function.",
    "id": 208
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "An 80-year-old man with rheumatoid arthritis has active synovitis despite methotrexate. He smokes, has had a myocardial infarction, and has a history of deep vein thrombosis. His rheumatologist is choosing the next agent. He has heart disease treated with aspirin and a statin, and his kidney function is normal. Which consideration is most important?",
    "options": {
      "A": "Janus kinase inhibitors carry boxed warnings for cardiovascular events, thrombosis, and cancer",
      "B": "His past myocardial infarction excludes treatment with any tumor necrosis factor inhibitor",
      "C": "Hydroxychloroquine alone will control erosive disease with fewer risks than other agents",
      "D": "Long-term prednisone 20 mg daily is safer than adding another disease-modifying drug"
    },
    "answer": "A",
    "explanation": "His smoking, prior infarction, and thrombosis make the Janus kinase boxed warnings highly relevant, favoring another class. A prior infarction by itself does not bar a tumor necrosis factor inhibitor, although heart failure calls for caution. Hydroxychloroquine alone is too weak for persistent erosive disease despite methotrexate. Sustained prednisone at 20 mg causes fracture, infection, diabetes, and delirium and is more harmful than a well-chosen disease-modifying drug.",
    "id": 209
  },
  {
    "domain": "musculoskeletal",
    "chapter": 21,
    "question": "A 92-year-old nursing home resident with advanced dementia has had monthly crying and guarding of her hands. Draining chalky nodules are seen over several finger joints. Kidney function is moderately reduced. Her daughter wants comfort and few pills. She weighs 46 kg, eats poorly, and takes crushed medicines in applesauce. Which plan is most appropriate?",
    "options": {
      "A": "Treat each attack with prednisone and avoid urate lowering because titration needs blood tests",
      "B": "Give colchicine 0.6 mg every hour during each attack until the pain stops or diarrhea begins",
      "C": "Schedule ibuprofen three times daily for life to prevent further hand flares",
      "D": "Offer low-dose allopurinol as comfort care with a simple titration and prophylaxis plan"
    },
    "answer": "D",
    "explanation": "Frequent painful flares and draining tophi make low-dose urate lowering a comfort measure worth its small burden, agreed with the daughter. Repeated prednisone courses leave the tophi and monthly attacks in place, and the few blood tests needed are a small burden. Hourly colchicine is an obsolete and toxic regimen. Lifelong scheduled ibuprofen threatens her kidneys and stomach and does nothing to dissolve urate deposits.",
    "id": 210
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "A 79-year-old man with type 2 diabetes for 15 years reports burning feet that keep him awake. His creatinine clearance is 25 mL per minute. He takes hydrocodone for knee pain and has COPD. His wife worries about his breathing at night. Which approach to his foot pain is safest to try first?",
    "options": {
      "A": "Pregabalin 150 mg twice daily with weekly increases until the burning stops",
      "B": "Gabapentin 300 mg three times daily added to the current hydrocodone schedule",
      "C": "Lidocaine patches to the painful areas with skin checks and foot protection",
      "D": "Amitriptyline 50 mg at bedtime because it needs no renal dose adjustment"
    },
    "answer": "C",
    "explanation": "With severe kidney impairment, an opioid, and COPD, a local lidocaine patch adds little systemic risk. Pregabalin at 300 mg daily far exceeds the renal range and invites respiratory depression. Gabapentin added to hydrocodone at 900 mg daily is both above the renal limit and a flagged combination. Amitriptyline is strongly anticholinergic and sedating, and it is a poor choice whatever the kidney dose rule.",
    "id": 211
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "An 83-year-old woman with painful diabetic neuropathy has a history of two falls, hyponatremia on sertraline last year, and ankle edema. She now takes no antidepressant. Her creatinine clearance is 48 mL per minute. She agrees to one low-dose oral drug. She lives alone with a daytime aide. Which choice and monitoring plan is most reasonable?",
    "options": {
      "A": "Gabapentin 100 mg at bedtime, titrated slowly with checks of gait, sleepiness, and edema",
      "B": "Duloxetine 60 mg daily from the first day with sodium checked after six months",
      "C": "Amitriptyline 25 mg at bedtime with no electrocardiogram because the dose is low",
      "D": "Tramadol 50 mg every six hours with a sodium level only if confusion appears"
    },
    "answer": "A",
    "explanation": "A very low bedtime dose of gabapentin suits her kidney function and avoids the sodium hazard, provided edema and falls are watched closely. Starting duloxetine at 60 mg with a late sodium check ignores her prior hyponatremia. Amitriptyline is strongly anticholinergic, adds fall risk, and calls for an electrocardiogram. Tramadol causes hyponatremia, seizures, and falls and is not a first-line agent.",
    "id": 212
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "A 74-year-old man with diabetes treated with metformin for 12 years reports numb feet and new unsteadiness over 6 months. Ankle reflexes are absent and vibration sense is reduced. He also takes omeprazole daily. His hemoglobin A1c is 7.2 percent. He walks with a cane and has had no falls. What is the best next step?",
    "options": {
      "A": "Intensify insulin to reach a hemoglobin A1c below 6.0 percent within three months",
      "B": "Measure vitamin B12, with methylmalonic acid if borderline, and check other causes",
      "C": "Start pregabalin now and defer laboratory testing unless pain becomes severe",
      "D": "Attribute the findings to diabetic neuropathy and repeat the foot examination yearly"
    },
    "answer": "B",
    "explanation": "Long-term metformin and acid suppression make B12 deficiency likely, and it is reversible if found early, so testing with other causes is the priority. Intensive insulin to below 6.0 percent risks hypoglycemia and does not reverse neuropathy. Pregabalin treats no cause and adds unsteadiness. Assuming diabetes alone and waiting a year would miss a correctable and progressing deficiency.",
    "id": 213
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "A 77-year-old man with type 2 diabetes develops severe right thigh pain, then weakness rising from a chair and marked weight loss over 8 weeks. The right knee reflex is absent. Sensation in both feet is mildly reduced. Spine imaging shows no compressive lesion. His hemoglobin A1c is 7.8 percent and he has no fever. Which diagnosis best explains this?",
    "options": {
      "A": "Meralgia paresthetica from compression of a sensory nerve near the inguinal ligament",
      "B": "Length-dependent diabetic polyneuropathy that has advanced to the level of the thigh",
      "C": "Peripheral artery disease causing claudication of the right thigh and buttock",
      "D": "Diabetic lumbosacral radiculoplexus neuropathy, which tends to improve slowly over months"
    },
    "answer": "D",
    "explanation": "Asymmetric painful proximal weakness, lost knee reflex, and weight loss in an older person with type 2 diabetes are typical of radiculoplexus neuropathy. Meralgia paresthetica is purely sensory and causes no weakness. Length-dependent polyneuropathy is symmetric and reaches the hands before proximal muscles fail. Claudication is brought on by walking, relieved by rest, and does not abolish a reflex.",
    "id": 214
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "An 86-year-old woman taking duloxetine 60 mg for neuropathy is brought in after 3 days of nausea, unsteadiness, and new confusion. She also takes hydrochlorothiazide. Blood pressure is normal and she is afebrile. Her glucose is 140 mg/dL. Her dose had been unchanged for a year. Which test is most likely to explain her change?",
    "options": {
      "A": "Hemoglobin A1c, to identify worsening glucose control as the cause of confusion",
      "B": "Vitamin B12 level, since deficiency commonly produces abrupt delirium within days",
      "C": "Serum sodium, because the duloxetine and thiazide combination can cause hyponatremia",
      "D": "Thyroid function, because duloxetine frequently produces sudden hypothyroidism in elders"
    },
    "answer": "C",
    "explanation": "Older women on an SNRI with a thiazide are at high risk of hyponatremia, which presents with nausea, falls, and confusion, so sodium is urgent. A hemoglobin A1c reflects months of glucose and cannot explain a 3 day change. B12 deficiency develops gradually. Duloxetine is not a recognized cause of sudden thyroid failure.",
    "id": 215
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "A 72-year-old woman has painful diabetic neuropathy of both feet despite duloxetine and has stopped gabapentin because of dizziness. Her feet are intact with good pulses, and she asks about a patch applied at the clinic. Her kidney function is mildly reduced and she lives with her son. Which statement about the 8 percent capsaicin patch is correct?",
    "options": {
      "A": "It is worn at home for 12 hours each day and can be reused the next morning",
      "B": "It is applied to the feet for 30 minutes and may be repeated after at least 3 months",
      "C": "It may be safely applied over a healing blister on the foot if the area is covered afterward",
      "D": "It works within minutes by numbing sodium channels without any burning during use"
    },
    "answer": "B",
    "explanation": "The high-concentration patch is a clinician-applied treatment, 30 minutes on the feet, repeatable no sooner than every 3 months. Daily 12 hour wear and reuse describes a lidocaine style routine, not this product. Capsaicin must not be placed over blisters, ulcers, or other broken skin, even under a cover. It acts on pain fibers through a heat receptor and often burns during application.",
    "id": 216
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "An 81-year-old man with a large-fiber neuropathy and moderate dementia cannot report pain reliably. Since his gabapentin was increased from 300 to 900 mg daily, he sleeps through meals and has fallen twice. His creatinine clearance has dropped to 35 mL per minute. His family asks what should change. What should be done?",
    "options": {
      "A": "Keep the daily total and move all of it to bedtime",
      "B": "Stop gabapentin abruptly today and start amitriptyline at bedtime instead",
      "C": "Add modafinil in the morning so that he can stay awake for meals",
      "D": "Reduce the dose by stages, reassess behaviors, and treat any pain found"
    },
    "answer": "D",
    "explanation": "Sedation and falls after a dose rise with falling clearance indicate excess exposure, so a stepwise reduction with structured observation is right. Moving the same daily total to bedtime leaves the excess exposure in place. Abrupt withdrawal risks agitation and seizures, and amitriptyline is harmful in dementia. Adding a stimulant to counter a drug effect is a prescribing cascade.",
    "id": 217
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "A 70-year-old woman who finished paclitaxel for breast cancer 8 months ago still has burning and numbness in her hands and feet that limit buttoning and walking. Kidney and liver tests are normal. She takes no serotonergic drugs. She hopes to return to knitting and gardening this spring. Which drug has the best support for this symptom?",
    "options": {
      "A": "Duloxetine, starting at a low dose and increasing to 60 mg daily if tolerated",
      "B": "Acetyl-L-carnitine supplements taken daily to repair the injured sensory axons",
      "C": "Long-acting oxycodone titrated until buttoning becomes comfortable again",
      "D": "Carbamazepine, the drug of choice for any neuropathy caused by chemotherapy"
    },
    "answer": "A",
    "explanation": "Duloxetine has the best, though modest, evidence for established painful chemotherapy neuropathy. Acetyl-L-carnitine is not recommended and may worsen neuropathy when used for prevention. Long-term opioid titration is not a routine treatment for neuropathic pain. Carbamazepine is the usual first drug for trigeminal neuralgia and has no special role after chemotherapy.",
    "id": 218
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "A 68-year-old man has numbness in both hands for years from carpal tunnel releases, new burning feet, orthostatic dizziness, and heart failure with a thick left ventricle on echocardiogram. Glucose and B12 are normal. He has lumbar stenosis. He is being evaluated for worsening balance. Which condition should be investigated?",
    "options": {
      "A": "Vitamin B6 toxicity from a daily multivitamin taken at the standard strength",
      "B": "Cervical spondylotic myelopathy producing autonomic failure and cardiac thickening",
      "C": "Transthyretin amyloidosis, for which disease-modifying treatments are now available",
      "D": "Idiopathic small fiber neuropathy, which explains the cardiac and autonomic findings"
    },
    "answer": "C",
    "explanation": "Bilateral carpal tunnel, stenosis, autonomic neuropathy, and a thick ventricle form the typical pattern of transthyretin amyloidosis, which now has specific therapy. Standard multivitamin doses of B6 do not cause toxicity or a thick heart. Cervical myelopathy causes upper motor neuron signs, not cardiac change. An idiopathic neuropathy cannot account for the ventricular finding.",
    "id": 219
  },
  {
    "domain": "neuropathic",
    "chapter": 22,
    "question": "A 76-year-old woman with painful neuropathy takes pregabalin 75 mg twice daily, which lowered pain from 8 to 5 and restored sleep, with no side effects. She can now cook again. Her creatinine clearance is 45 mL per minute. She asks if the dose should go higher. What is the best advice?",
    "options": {
      "A": "Raise to 150 mg twice daily because pain is still 5 out of 10",
      "B": "Keep the current dose, continue monitoring, and consider a topical for residual areas",
      "C": "Stop pregabalin now since sleep is restored and further treatment is unnecessary",
      "D": "Add oxycodone at bedtime to bring the remaining pain score below three"
    },
    "answer": "B",
    "explanation": "A meaningful reduction with restored function and no harm is success, and she is at her renal ceiling for this indication, so a local add-on is the gentlest next step. Raising to 300 mg daily exceeds her renal limit for this indication, and a remaining score of 5 is not failure when function is restored. Stopping abruptly risks withdrawal and return of pain. Adding an opioid to a gabapentinoid raises respiratory risk for little gain.",
    "id": 220
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "An 80-year-old woman with creatinine clearance of 35 mL per minute has a painful vesicular rash in a left thoracic dermatome that began 40 hours ago. She is otherwise well, lives alone, and manages her own medicines. She has no allergies. Her rash has not yet crusted. Which antiviral prescription is most appropriate?",
    "options": {
      "A": "Valacyclovir 1,000 mg three times daily for seven days without any adjustment",
      "B": "Valacyclovir 1,000 mg every 12 hours for seven days with adequate fluids",
      "C": "Acyclovir cream applied to the vesicles five times daily for ten days",
      "D": "Valacyclovir 500 mg once daily for three days, starting after PCR confirms zoster"
    },
    "answer": "B",
    "explanation": "At a clearance of 30 to 49 mL per minute, valacyclovir is given 1,000 mg every 12 hours, starting promptly on clinical grounds. The unadjusted three times daily schedule risks neurotoxicity and kidney injury. Topical acyclovir does not treat zoster. A 500 mg daily course for 3 days that waits for PCR underdoses and delays therapy.",
    "id": 221
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "A 76-year-old man has 2 days of burning forehead pain and now has vesicles on the right forehead and the tip of the nose. His vision seems normal and the eye is slightly red. He has hypertension. He takes lisinopril and lives with his wife. Which is the best next step?",
    "options": {
      "A": "Start an antiviral and arrange ophthalmology review on the same day",
      "B": "Start an antiviral and arrange routine eye review if vision later changes",
      "C": "Apply topical antibiotic ointment and reassess the forehead rash in one week",
      "D": "Start oral prednisone alone to prevent scarring of the cornea and eyelid"
    },
    "answer": "A",
    "explanation": "Nasal tip vesicles with a red eye signal ophthalmic zoster with likely ocular involvement, so systemic antiviral and same-day eye assessment are needed. Waiting for visual change allows keratitis or uveitis to cause damage. A topical antibiotic neither treats the virus nor protects the eye. Prednisone without antiviral cover can promote viral spread.",
    "id": 222
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "An 85-year-old man with creatinine clearance of 25 mL per minute started acyclovir 800 mg five times daily for zoster 3 days ago. He is now hallucinating and has a tremor. He is afebrile with no neck stiffness, and the rash is healing. His daughter says he was clear-minded last week. What is the most likely cause?",
    "options": {
      "A": "Varicella encephalitis, so continue the same dose and add intravenous therapy",
      "B": "Delirium from uncontrolled zoster pain, so add an opioid",
      "C": "Drug accumulation causing acyclovir neurotoxicity because the dose was not reduced",
      "D": "Postherpetic neuralgia presenting early with agitation instead of pain in older men"
    },
    "answer": "C",
    "explanation": "A full dose at this clearance accumulates and produces hallucinations and tremor, so the drug should be held or reduced, with kidney function checked and encephalitis considered if it does not resolve. Encephalitis is less likely with a healing rash and no fever, and continuing the same dose worsens accumulation. Blaming pain and adding an opioid would deepen delirium and miss the drug cause. Postherpetic neuralgia is defined after 90 days and does not cause tremor.",
    "id": 223
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "A 79-year-old woman has burning pain and touch sensitivity on the right chest 5 months after shingles. The skin is healed. She takes several medicines, has had two falls, and has creatinine clearance of 40 mL per minute. She asks for something that will not make her dizzy. Which treatment should be tried first?",
    "options": {
      "A": "Amitriptyline 50 mg nightly, increased weekly until the allodynia disappears",
      "B": "Gabapentin 600 mg three times daily, beginning at the full dose today",
      "C": "Long-acting morphine 30 mg twice daily with a scheduled bowel regimen",
      "D": "Lidocaine 5 percent patches over the painful intact skin for up to 12 hours"
    },
    "answer": "D",
    "explanation": "Localized postherpetic pain in a frail patient with falls is well suited to a lidocaine patch with minimal systemic exposure. Amitriptyline is strongly anticholinergic and increases falls. Gabapentin at 1,800 mg from day one exceeds her renal range and would sedate. Long-acting morphine as initial therapy adds falls, sedation, and metabolite accumulation.",
    "id": 224
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "A 72-year-old man asks about shingles vaccination. He had shingles 2 years ago and received the live zoster vaccine 8 years ago. He takes no immunosuppressive drugs and is well today. His daughter wants to know what he should do now. He takes a statin. What should he be told?",
    "options": {
      "A": "No vaccine is needed because natural shingles gives lifelong protection from recurrence",
      "B": "He should receive two doses of recombinant zoster vaccine, two to six months apart",
      "C": "One booster dose of the live vaccine is preferred because he had it before",
      "D": "He needs varicella antibody testing first and vaccination only if it is negative"
    },
    "answer": "B",
    "explanation": "Recombinant zoster vaccine in a two dose series is recommended regardless of prior zoster or prior live vaccine. Recurrence occurs, so natural disease does not give lifelong protection. The live vaccine is no longer available in the United States. Serology is not needed before vaccinating an older adult.",
    "id": 225
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "An 83-year-old woman has weeks of brief electric jolts in the left cheek and jaw, triggered by brushing her teeth and by wind. Examination, including facial sensation, is normal. She has had one tooth extracted without relief. She lives at home, takes amlodipine, and has no fever or headache. What is the best next step in evaluation?",
    "options": {
      "A": "Refer for further dental extractions of the teeth near the trigger zone",
      "B": "Obtain brain MRI with attention to the trigeminal nerve and start treatment",
      "C": "Order a temporal artery biopsy before any other test or medicine",
      "D": "Obtain skull radiographs and reassure her that neuralgia resolves without treatment"
    },
    "answer": "B",
    "explanation": "Triggered electric attacks in the second and third divisions fit trigeminal neuralgia, and MRI looks for vascular compression or a secondary cause while treatment begins. More extractions will not help nerve pain. Arteritis causes jaw pain that builds with chewing and headache, not touch-triggered jolts. Skull films show neither nerve nor vessel, and reassurance abandons a disabling disorder.",
    "id": 226
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "A 74-year-old man of Chinese ancestry needs drug treatment for newly diagnosed trigeminal neuralgia. He takes no other medicines, and his sodium and blood count are normal. The neurologist favors carbamazepine. His attacks are stopping him from eating full meals at home. What should be done before the first dose?",
    "options": {
      "A": "Test for the HLA-B*15:02 allele and choose another drug if it is positive",
      "B": "Obtain a baseline electrocardiogram and skip genotyping, since that test applies to other ancestries",
      "C": "Obtain pulmonary function tests because the drug commonly causes lung fibrosis",
      "D": "Start a glucocorticoid for one week to prevent any later skin reaction"
    },
    "answer": "A",
    "explanation": "People of Asian ancestry should be screened for HLA-B*15:02, which predicts Stevens-Johnson syndrome and toxic epidermal necrolysis with carbamazepine. An electrocardiogram does not predict severe skin reactions, and Chinese ancestry is a main reason to genotype. Pulmonary fibrosis is not a characteristic toxicity. Prophylactic glucocorticoid does not prevent these reactions and adds harm.",
    "id": 227
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "A 78-year-old woman on hydrochlorothiazide began oxcarbazepine for trigeminal neuralgia 2 weeks ago. Attacks have stopped, but her family reports nausea, unsteadiness, and new confusion. She is afebrile and has no focal weakness. She lives alone and her kidney function was mildly reduced at baseline. Which test result is most likely to explain this?",
    "options": {
      "A": "A raised serum calcium from a parathyroid effect of the anticonvulsant",
      "B": "A low platelet count with bruising from immediate immune destruction",
      "C": "A raised ammonia level from liver failure caused by the first two weeks",
      "D": "A low serum sodium from the combined effect of oxcarbazepine and thiazide"
    },
    "answer": "D",
    "explanation": "Oxcarbazepine causes hyponatremia, strongly so with a thiazide, and it presents with nausea, imbalance, and confusion. Hypercalcemia is not a recognized effect of this drug. Immune thrombocytopenia would cause bleeding rather than this picture. Fulminant liver failure is not the expected early toxicity and nothing here suggests it.",
    "id": 228
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "An 81-year-old man with atrial fibrillation takes apixaban. His jaw shocks are diagnosed as trigeminal neuralgia. His MRI shows no tumor. Liver function is normal and creatinine clearance is 55 mL per minute. He lives independently and has had no bleeding or falls this year. Which drug concern most affects the choice of treatment?",
    "options": {
      "A": "Carbamazepine strongly induces drug metabolism and can make apixaban ineffective",
      "B": "Oxcarbazepine does not affect drug metabolism, so his anticoagulant needs no review",
      "C": "Carbamazepine blocks apixaban clearance and doubles its anticoagulant effect",
      "D": "Gabapentin raises apixaban levels by inhibiting the liver enzymes that clear it"
    },
    "answer": "A",
    "explanation": "Carbamazepine induces CYP3A4 and P-glycoprotein, lowering apixaban levels and exposing him to stroke, so another option or a changed anticoagulant plan is needed. Oxcarbazepine is a weaker but real enzyme inducer, so the anticoagulant still needs review. The carbamazepine interaction runs toward loss of effect, not doubling. Gabapentin does not inhibit liver enzymes or raise apixaban levels.",
    "id": 229
  },
  {
    "domain": "neuropathic",
    "chapter": 23,
    "question": "A nursing home resident aged 90 with dementia develops a band of crusting and fresh vesicles across three adjacent thoracic dermatomes, plus scattered lesions over the back and legs. She is on prednisone for lung disease. She shares a room and eats in the common dining area. What is the most appropriate action?",
    "options": {
      "A": "Cover the main band and continue shared dining while it crusts over",
      "B": "Apply calamine and arrange a routine clinic visit for the following week",
      "C": "Arrange admission, intravenous acyclovir, and airborne with contact precautions",
      "D": "Give the first dose of recombinant zoster vaccine to treat the current episode"
    },
    "answer": "C",
    "explanation": "Widespread lesions in a steroid-treated patient indicate disseminated zoster, which needs intravenous antiviral therapy and isolation. Covering one band and dining with others exposes susceptible residents. Calamine with delayed review ignores a dangerous infection. The vaccine prevents future episodes and has no role in treating an active one.",
    "id": 230
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "A 77-year-old man had a right thalamic stroke 4 months ago. He now has constant burning and cold-triggered pain of the left arm and leg. Examination shows reduced pinprick and painful response to cold on the left, without new weakness. His creatinine clearance is 50 mL per minute. What is the most likely diagnosis?",
    "options": {
      "A": "Deep vein thrombosis of the left arm and leg after immobility",
      "B": "Central post-stroke pain arising from injury to the sensory pathway",
      "C": "Carpal tunnel syndrome from leaning on a walker since rehabilitation",
      "D": "A new right hemisphere stroke that requires thrombolysis immediately"
    },
    "answer": "B",
    "explanation": "Delayed burning pain with abnormal cold and pinprick sensation in the body half matching a thalamic lesion is central post-stroke pain. Thrombosis causes a swollen tender limb rather than sensory change across half the body. Carpal tunnel affects the thumb side of one hand. No new deficit suggests a fresh stroke, and symptoms evolving over weeks would fall outside thrombolysis.",
    "id": 231
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "A 74-year-old woman with flaccid left arm weakness 3 weeks after stroke reports shoulder pain during transfers. A gap is felt below the acromion. Staff have been lifting her under both arms, and therapy proposed overhead pulley exercises. She takes apixaban for atrial fibrillation. She has mild memory loss. Which plan is best?",
    "options": {
      "A": "Begin daily overhead pulley exercises to prevent the shoulder from freezing",
      "B": "Immobilize the arm in a sling day and night until the pain has resolved",
      "C": "Start baclofen at 10 mg three times daily to relax the painful shoulder",
      "D": "Support and position the arm, stop lifting by it, and avoid overhead pulleys"
    },
    "answer": "D",
    "explanation": "A subluxed flaccid shoulder needs support, correct positioning, and safe transfer technique, and overhead pulleys can injure it. Pulleys are therefore harmful here. Constant sling use promotes contracture and stiffness. Baclofen treats spasticity, which is absent in a flaccid limb, and at that dose it sedates and risks encephalopathy.",
    "id": 232
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "An 80-year-old man with Parkinson disease wakes at 5 each morning with painful cramping of the right foot and curled toes. It eases about 40 minutes after his first levodopa dose. His last dose is taken at 4 in the afternoon. His daytime movement is good. What is the best approach?",
    "options": {
      "A": "Adjust dopaminergic coverage overnight in coordination with his neurologist",
      "B": "Prescribe oxycodone at bedtime and increase the dose weekly until the foot cramp stops",
      "C": "Start quinine at night for leg cramps and check the response in a month",
      "D": "Stop levodopa for two days to determine whether it causes the cramp"
    },
    "answer": "A",
    "explanation": "Early morning off-period dystonia calls for better overnight dopaminergic coverage, for example a later or longer-acting dose. An opioid does not treat the cause and worsens constipation and falls. Quinine carries serious toxicity and is not recommended for cramps. Stopping levodopa abruptly can cause severe immobility and a neuroleptic malignant-like syndrome.",
    "id": 233
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "A 75-year-old woman with Parkinson disease takes rasagiline and levodopa. After a wrist fracture, an urgent care clinician considers an analgesic. She has creatinine clearance of 55 mL per minute and no liver disease. Her wrist pain is moderate and she lives with her husband. Which prescription is contraindicated with her current therapy?",
    "options": {
      "A": "Acetaminophen 650 mg every six hours while awake for one week",
      "B": "Topical diclofenac gel applied to the painful unbroken skin nearby",
      "C": "Tramadol 50 mg every six hours as needed for wrist pain",
      "D": "Ice and a fitted wrist splint with elevation and follow-up"
    },
    "answer": "C",
    "explanation": "Tramadol with a monoamine oxidase inhibitor such as rasagiline is contraindicated because of serotonin toxicity and related risk. Acetaminophen at this dose is safe for her. Topical diclofenac has little systemic exposure and no such interaction. Splinting, ice, and elevation are appropriate fracture care without drug risk.",
    "id": 234
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "A 70-year-old man with a complete injury at the fourth thoracic level suddenly has pounding headache, facial flushing, and nasal stuffiness. His blood pressure is 180/100 mm Hg; his usual systolic is 100. His heart rate is 48. His indwelling catheter was changed last week. What should be done first?",
    "options": {
      "A": "Lay him flat, give intravenous fluids, and repeat the pressure in an hour",
      "B": "Sit him upright, loosen clothing, and check the catheter and bladder",
      "C": "Give a dose of oxycodone for headache and dim the room lights",
      "D": "Give oral metoprolol to control the pressure before examining him"
    },
    "answer": "B",
    "explanation": "This is autonomic dysreflexia, so sitting him up, loosening clothing, and relieving a blocked bladder come first, followed by bowel and skin checks. Lying flat and giving fluids raises pressure further. Treating the headache with an opioid ignores a dangerous surge. A beta blocker worsens the slow heart rate and leaves the trigger in place.",
    "id": 235
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "An 82-year-old woman 1 year after stroke takes duloxetine, pregabalin, baclofen, and trazodone. She is now sleepy, has fallen twice, and choked at lunch. Her estimated glomerular filtration rate is 42. She rates her arm pain unchanged. Her daughter wants her able to join therapy again. What is the best next step?",
    "options": {
      "A": "Add modafinil in the morning and continue all four drugs at current doses",
      "B": "Increase pregabalin because unchanged pain shows the dose is too low",
      "C": "Stop all four drugs at once today and restart them one week later",
      "D": "Taper baclofen first, then reduce other sedatives while reassessing pain"
    },
    "answer": "D",
    "explanation": "She has too many central nervous system active drugs, and baclofen should be avoided at this kidney function, but it needs tapering to prevent withdrawal. A stimulant adds a drug to treat a drug effect. More pregabalin would worsen sedation and aspiration. Abrupt withdrawal of all agents risks seizures and discontinuation symptoms.",
    "id": 236
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "A 73-year-old man with a cervical spinal cord injury has burning pain in both legs far below the injury level, disturbing sleep. Skin and bladder checks are normal. He takes no sedatives and his creatinine clearance is 65 mL per minute. Which drug has specific FDA approval for this pain?",
    "options": {
      "A": "Pregabalin, started at a low dose and titrated by response and tolerance",
      "B": "Cyclobenzaprine, started at bedtime and increased every three days",
      "C": "Oxycodone, titrated until the burning no longer disturbs sleep",
      "D": "Lorazepam, taken nightly to reduce both pain and nighttime spasms"
    },
    "answer": "A",
    "explanation": "Pregabalin is approved for neuropathic pain associated with spinal cord injury and should begin low in an older man. Cyclobenzaprine is a muscle relaxant with anticholinergic effects and no approval for cord pain. Opioid titration to abolish neuropathic pain is not supported. Benzodiazepines cause falls, delirium, and dependence in older adults and have no approval here.",
    "id": 237
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "A 68-year-old man injured 30 years ago at the tenth thoracic level uses a manual wheelchair. He reports new pain in both shoulders that is worse with transfers. Neurological examination is unchanged and radiographs show no fracture. He lives alone and does his own shopping. Which intervention best protects long-term independence?",
    "options": {
      "A": "Strict bed rest for four weeks with scheduled ibuprofen three times daily",
      "B": "Overhead strengthening with heavy weights to build the painful shoulders",
      "C": "Change transfer and propulsion demands and begin rotator cuff exercise",
      "D": "Start long-acting morphine so that current transfers can continue unchanged"
    },
    "answer": "C",
    "explanation": "Reducing shoulder load through transfer technique, equipment, and chair changes, plus targeted cuff and scapular exercise, preserves function. Bed rest causes deconditioning and pressure injury, and regular ibuprofen harms kidneys. Heavy overhead lifting aggravates impingement. Long-acting morphine masks injury while the damaging loads continue.",
    "id": 238
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "A 79-year-old man with stroke-related aphasia and a flexed, stiff right elbow grimaces when washed. The hand is tightly clenched and the palm skin is macerated. He takes apixaban. His son asks for something to make bathing easier. He lives in a nursing home. Which treatment best targets the focal problem?",
    "options": {
      "A": "Oral diazepam three times daily to relax all muscles for easier washing",
      "B": "Botulinum toxin injections to the involved muscles with splinting and hygiene",
      "C": "Oral baclofen three times daily with daily range of motion exercises",
      "D": "Surgical tendon release this week before any other treatment is tried"
    },
    "answer": "B",
    "explanation": "Focal spasticity causing pain and skin damage is treated with targeted botulinum toxin, positioning, and skin care, with bleeding risk weighed for each muscle. Diazepam sedates and causes falls and aspiration. Oral baclofen causes sedation and weakness and does little for focal elbow and hand spasticity. Surgery is a later step for fixed contracture that does not respond to other measures.",
    "id": 239
  },
  {
    "domain": "neuropathic",
    "chapter": 24,
    "question": "An 84-year-old man with advanced Parkinson disease is admitted with pneumonia. Overnight he becomes rigid, febrile, and cries out with leg pain. The chart shows levodopa held since noon because he was coughing on swallowing. Haloperidol was ordered for agitation. He has been stable at home for years. What should be done?",
    "options": {
      "A": "Give the haloperidol now and recheck for rigidity at the morning round",
      "B": "Treat the leg pain with intravenous morphine and leave the levodopa on hold",
      "C": "Restart levodopa only after the pneumonia course has been fully completed",
      "D": "Restore dopaminergic therapy promptly by a safe route and cancel haloperidol"
    },
    "answer": "D",
    "explanation": "Abrupt levodopa withdrawal can cause rigidity, fever, and pain, so therapy must be restored through a feeding tube or other route and dopamine blockers removed. Haloperidol can worsen the crisis. Morphine leaves the cause untreated and depresses breathing with pneumonia. Waiting for the infection course to end is dangerous.",
    "id": 240
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "An 86-year-old man taking warfarin for atrial fibrillation has 2 weeks of dull headache. His daughter says he is slower, naps more, and shuffles. He recalls no fall. His international normalized ratio (INR) is 2.8 and he has no fever. He lives with his daughter. He has mild hypertension. What is the best next step?",
    "options": {
      "A": "Obtain noncontrast head CT promptly to look for a subdural hematoma",
      "B": "Start an antidepressant for apathy and review his headache next month",
      "C": "Prescribe ibuprofen for the headache and repeat the INR in one week",
      "D": "Refer for outpatient memory testing before any imaging is considered"
    },
    "answer": "A",
    "explanation": "Progressive headache, slowing, and gait change on an anticoagulant point to chronic subdural hematoma, which CT detects quickly. An antidepressant would delay diagnosis. Ibuprofen with warfarin raises bleeding and could enlarge a collection. Memory testing cannot exclude a surgical lesion and postpones care.",
    "id": 241
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "A 78-year-old woman reports severe right brow pain, blurred vision with halos, and vomiting 2 hours after starting a bladder medicine with anticholinergic effects. The right eye is red with a hazy cornea and a sluggish mid-dilated pupil. She has osteoarthritis and early cataracts. What is the most likely cause?",
    "options": {
      "A": "Migraine with visual aura provoked by a change in her morning medicine",
      "B": "Giant cell arteritis with ischemia of the right optic nerve head",
      "C": "Acute angle-closure glaucoma precipitated by the anticholinergic drug",
      "D": "Cluster headache with autonomic features beginning unusually late in life"
    },
    "answer": "C",
    "explanation": "A painful red eye, hazy cornea, fixed mid pupil, and nausea after an anticholinergic indicate acute angle closure, which needs emergency ophthalmology. Migraine aura does not cloud the cornea. Arteritis causes visual loss with a quiet, white eye. Cluster gives tearing and a small pupil with drooping lid, not a hazy cornea.",
    "id": 242
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "A 72-year-old man with prior myocardial infarction has had migraine for 40 years. Attacks occur twice a month, and acetaminophen is not enough. His kidney function is mildly reduced and he takes no interacting drugs. He wants an effective acute treatment. He walks daily and lives alone. Which choice is most appropriate?",
    "options": {
      "A": "Sumatriptan injection, because it acts faster than any oral migraine drug",
      "B": "A gepant such as ubrogepant, which does not constrict blood vessels",
      "C": "Dihydroergotamine nasal spray taken at the first sign of an attack",
      "D": "Butalbital with caffeine and acetaminophen used whenever pain begins"
    },
    "answer": "B",
    "explanation": "A gepant gives migraine-specific relief without vasoconstriction, fitting his coronary disease. Triptans are contraindicated after myocardial infarction. Ergot derivatives are also vasoconstrictors and contraindicated. Butalbital causes dependence, falls, and overuse headache, and barbiturates are to be avoided in older adults.",
    "id": 243
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "A 69-year-old woman wakes at about 2 in the morning several nights a week with dull headache on both sides, lasting an hour. There is no tearing or nasal blockage. Sleep study, blood pressure monitoring, and MRI are normal. She is otherwise well and takes no sedatives. Which treatment is best to try first?",
    "options": {
      "A": "Indomethacin 25 mg with each evening meal, together with a drug for gastric protection",
      "B": "Lithium at bedtime, with regular checks of drug level, kidney function, and thyroid function",
      "C": "A benzodiazepine at bedtime to prevent the awakenings from occurring",
      "D": "A small dose of caffeine at bedtime, with a diary to follow response"
    },
    "answer": "D",
    "explanation": "Hypnic headache often responds to bedtime caffeine, the safest option. Long-term indomethacin harms kidneys and cognition even with gastric protection. Lithium can help, but its narrow safety margin and monitoring burden make it a later choice. A benzodiazepine does not treat the headache and adds falls and confusion in an older adult.",
    "id": 244
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "An 80-year-old woman with knee osteoarthritis has headache 22 days a month for 6 months. She takes a combination of acetaminophen, aspirin, and caffeine on about 20 days each month. Examination and MRI are normal. She wants to stay active in her garden. She has hypertension. Which plan is most appropriate?",
    "options": {
      "A": "Add oxycodone on headache days and continue the current combination product",
      "B": "Explain overuse, withdraw the product, give an arthritis plan, and follow closely",
      "C": "Increase the combination to twice daily so that the pain is prevented",
      "D": "Start a triptan daily while continuing the combination as before"
    },
    "answer": "B",
    "explanation": "Frequent use of a combination analgesic with daily headache is medication-overuse headache, treated by withdrawal, a replacement plan for arthritis, and support. Adding opioids extends overuse. Doubling the product deepens the problem and harms kidneys. Daily triptans also cause overuse and carry vascular risk at her age.",
    "id": 245
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "A 77-year-old man has new pain in both temples and aching in his jaw that builds while he chews and settles when he stops. He feels tired and has lost weight. Vision is normal today. ESR and CRP are raised. He wears dentures and takes a statin. What should be done now?",
    "options": {
      "A": "Refer to a dentist for adjustment of dentures and recheck in two months",
      "B": "Start a muscle relaxant and soft diet for a temporomandibular disorder",
      "C": "Order an outpatient MRI and begin treatment only after it is reported",
      "D": "Start prednisone promptly and arrange temporal artery biopsy or ultrasound"
    },
    "answer": "D",
    "explanation": "Jaw claudication, new headache, weight loss, and raised markers suggest giant cell arteritis, so glucocorticoid begins before confirmation to protect sight. A denture adjustment with delay risks blindness. A muscle relaxant for joint disease ignores systemic signs. MRI is not the test that should delay therapy here.",
    "id": 246
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "A 74-year-old woman with no past headaches has a first episode of shimmering zigzag lines and then, over a few minutes, right hand tingling, lasting 25 minutes, without headache. She has hypertension and diabetes. She now feels normal. Her neurological examination is normal and she lives alone. What is the best approach?",
    "options": {
      "A": "Evaluate urgently for transient ischemic attack before accepting migraine aura",
      "B": "Diagnose late-life migraine aura and reassure her that no testing is needed",
      "C": "Prescribe sumatriptan for her to take at the very start of the next visual episode",
      "D": "Start topiramate for prevention and arrange follow-up in six months"
    },
    "answer": "A",
    "explanation": "A first transient neurological episode after age 50 with vascular risk factors needs urgent cerebrovascular assessment, even when features resemble aura. Reassurance without tests could miss a warning stroke. A triptan is unsafe with possible cerebrovascular disease. Topiramate treats nothing established and can cause confusion.",
    "id": 247
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "An 83-year-old man with dementia has stopped eating and holds his left jaw. He cannot describe the problem. He takes an antiresorptive injection for osteoporosis. He is afebrile and facial skin is normal. His aide reports the change began this week. He takes several medicines. What should be done first?",
    "options": {
      "A": "Start carbamazepine for presumed trigeminal neuralgia and observe his eating",
      "B": "Order a feeding tube discussion because refusal to eat reflects dementia progression",
      "C": "Inspect the mouth with dentures removed and arrange prompt dental assessment",
      "D": "Give lorazepam before meals so that he accepts food without distress"
    },
    "answer": "C",
    "explanation": "Jaw holding and food refusal call for direct mouth examination for abscess, ulcer, denture injury, or osteonecrosis related to antiresorptive therapy. Starting an anticonvulsant without looking treats a guess. Attributing it to dementia misses a treatable cause. A sedative hides pain and raises aspiration risk.",
    "id": 248
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "A 71-year-old woman has had burning of the tongue for 6 months. The mucosa looks normal. She takes oxybutynin and metformin and complains of dry mouth. She has no weight loss or neck mass. She lives independently and sleeps well. She has type 2 diabetes. What is the best initial step?",
    "options": {
      "A": "Perform a tongue biopsy of the burning area before reviewing anything else",
      "B": "Check for deficiencies and diabetes control and review drying medicines",
      "C": "Start oral clonazepam twice daily and swallow each tablet for best effect",
      "D": "Prescribe a long course of antibiotics for a presumed hidden infection"
    },
    "answer": "B",
    "explanation": "Burning mouth with normal mucosa first calls for searching secondary causes: B12 and other deficiencies with metformin, glucose, candida, and anticholinergic dry mouth. Biopsy of normal tissue is rarely informative at the start. Swallowed benzodiazepine adds fall risk. Antibiotics have no basis and promote candidiasis.",
    "id": 249
  },
  {
    "domain": "neuropathic",
    "chapter": 25,
    "question": "A 79-year-old man has one-sided pain from the skull base over the back of his scalp, with tenderness over the greater occipital nerve. Neurological examination is normal. He takes clopidogrel and has fallen with sedatives before. He lives with his wife. He has mild memory loss. Which treatment is most suitable?",
    "options": {
      "A": "Amitriptyline nightly at a full adult dose with review in three months",
      "B": "Hold clopidogrel for 7 days, then perform the nerve block",
      "C": "Daily high-dose naproxen until the tenderness over the nerve has gone",
      "D": "Greater occipital nerve block with local anesthetic and pressure afterward"
    },
    "answer": "D",
    "explanation": "A superficial occipital nerve block relieves occipital neuralgia with little systemic effect, and antiplatelet therapy usually continues with pressure applied. Full-dose amitriptyline brings sedation and falls. Holding clopidogrel for a week risks a vascular event for a low-bleeding procedure. Daily high-dose naproxen with clopidogrel risks bleeding and kidney injury.",
    "id": 250
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "An 88-year-old woman with diabetes is brought from assisted living for new confusion, nausea, and breathlessness. She denies chest pain. Blood pressure is 104/64 mm Hg; her usual value is 150 systolic. Her kidney function is moderately reduced. Her staff say she was well yesterday. What is the best next step?",
    "options": {
      "A": "Treat presumed urinary infection with antibiotics and recheck her tomorrow",
      "B": "Obtain an ECG within 10 minutes and serial high-sensitivity troponin",
      "C": "Give an antiemetic and observe, since chest pain is absent in this case",
      "D": "Order an outpatient stress test once her confusion has fully cleared"
    },
    "answer": "B",
    "explanation": "Older people with diabetes often have acute coronary syndrome without chest pain, and confusion, nausea, and a relative fall in pressure demand an immediate ECG and serial troponin. Assuming urinary infection risks missing an infarction. Symptom treatment with observation alone delays reperfusion decisions. An outpatient stress test is inappropriate in an unstable patient.",
    "id": 251
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "An 81-year-old man with atrial fibrillation who stopped his anticoagulant has sudden severe mid-abdominal pain and vomiting. His abdomen is soft with mild tenderness. Lactate is normal and kidney function is mildly reduced. He lives alone and takes amlodipine. He arrived within 2 hours. His family is present. What should be done next?",
    "options": {
      "A": "Obtain CT angiography of the abdomen urgently and call vascular surgery",
      "B": "Reassure him because a normal lactate excludes a problem with bowel blood flow",
      "C": "Give a laxative and enema for constipation and review him the next morning",
      "D": "Arrange outpatient upper endoscopy for suspected peptic ulcer disease"
    },
    "answer": "A",
    "explanation": "Pain out of proportion to examination in a person with unprotected atrial fibrillation suggests acute mesenteric ischemia, and CT angiography is needed now. A normal early lactate does not exclude it. Treating constipation wastes critical hours and risks perforation. Outpatient endoscopy is far too slow and aimed at the wrong organ.",
    "id": 252
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "A 76-year-old male smoker comes with sudden left flank pain and dizziness. He has never had a kidney stone. Blood pressure is 92/58 mm Hg and heart rate 112. Urinalysis shows a few red cells. He takes lisinopril, amlodipine, and a statin. He lives alone. Which action is most important?",
    "options": {
      "A": "Treat as renal colic with ketorolac, fluids, and a urine strainer at home",
      "B": "Order a lumbar spine radiograph and begin treatment for muscular back strain",
      "C": "Assess the aorta with bedside ultrasound and involve vascular surgery",
      "D": "Start antibiotics for pyelonephritis and admit to a general medical bed"
    },
    "answer": "C",
    "explanation": "A first flank pain with hypotension in an older smoker is a ruptured aneurysm until proven otherwise, so immediate aortic imaging and surgical help are needed. Discharge with ketorolac for colic can be fatal. A spine film cannot show the bleeding source. Pyelonephritis does not explain sudden onset with collapse.",
    "id": 253
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "A 79-year-old woman falls and fractures three left ribs. She has COPD and creatinine clearance of 38 mL per minute. Deep breathing is painful and her oxygen saturation is 92 percent. She takes aspirin only. She lives alone on the second floor. Which plan best prevents complications?",
    "options": {
      "A": "Apply a tight rib binder and send her home with ibuprofen three times daily",
      "B": "Give long-acting morphine twice daily and advise her to rest in bed",
      "C": "Prescribe a muscle relaxant at bedtime and repeat the radiograph in a week",
      "D": "Admit for scheduled acetaminophen, local or regional block, and spirometry"
    },
    "answer": "D",
    "explanation": "Multiple fractured ribs with lung disease need admission, multimodal analgesia including a lidocaine patch or ultrasound-guided block, and lung expansion. A rib binder restricts breathing and ibuprofen harms the kidneys. Long-acting morphine and bed rest depress breathing and invite pneumonia. A muscle relaxant adds sedation without treating fracture pain.",
    "id": 254
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "An 85-year-old man on oxycodone for cancer pain has had no bowel movement for 6 days despite polyethylene glycol and senna. His abdomen is soft, imaging shows no obstruction, and rectal examination is empty. Creatinine clearance is 45. He eats little and has mild nausea. He feels bloated. Which addition is appropriate?",
    "options": {
      "A": "Naloxegol 12.5 mg daily, with monitoring for abdominal pain and diarrhea",
      "B": "Sodium phosphate enemas repeated daily until the bowels move regularly",
      "C": "Psyllium in a large dose with little fluid to add bulk to the stool",
      "D": "Rotate to oral morphine at the full equivalent dose to restore bowel function"
    },
    "answer": "A",
    "explanation": "Laxative-refractory opioid-induced constipation without obstruction responds to a peripheral opioid antagonist, at the reduced dose for this clearance. Repeated phosphate enemas risk kidney and electrolyte injury. Bulk fiber with little fluid can cause impaction. Morphine at a full equivalent dose does not spare the bowel, ignores cross-tolerance, and adds metabolite load with reduced kidney function.",
    "id": 255
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "A 74-year-old woman with vascular disease has cramping epigastric pain 45 minutes after meals for 3 months and has lost 7 kg from avoiding food. Endoscopy and gallbladder ultrasound are normal. She takes aspirin and a statin. She smoked for years. Her weight was 62 kg. Which diagnosis should be pursued next?",
    "options": {
      "A": "Irritable bowel syndrome, to be managed with diet change and an antispasmodic",
      "B": "Functional dyspepsia, to be treated with a long course of dicyclomine",
      "C": "Chronic mesenteric ischemia, assessed with CT angiography of the vessels",
      "D": "Anxiety disorder, treated with a benzodiazepine taken before each meal"
    },
    "answer": "C",
    "explanation": "Pain after meals, food fear, weight loss, and vascular disease point to chronic mesenteric ischemia, which can be treated with revascularization. New irritable bowel syndrome is unlikely at this age and weight loss is an alarm feature. Dicyclomine is strongly anticholinergic. A benzodiazepine causes falls and leaves ischemia undiagnosed.",
    "id": 256
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "A 72-year-old woman reports 6 months of vaginal dryness, burning, painful intercourse, and urinary urgency. She has had no bleeding and has no cancer history. Urine culture is negative and examination shows thin pale mucosa. She takes metformin and asks about safety. She prefers few pills. Which treatment is most appropriate?",
    "options": {
      "A": "A long course of daily nitrofurantoin to suppress suspected bladder infection",
      "B": "Low-dose vaginal estrogen with moisturizers and follow-up of symptoms",
      "C": "High-dose oral estrogen alone without any progestogen for her symptoms",
      "D": "Oral amitriptyline at bedtime to relieve burning and urgency together"
    },
    "answer": "B",
    "explanation": "Genitourinary syndrome of menopause responds to low-dose vaginal estrogen with little systemic absorption. Long nitrofurantoin courses for a negative culture add lung and liver harm. High-dose oral estrogen without progestogen raises endometrial cancer and vascular risk. Amitriptyline is anticholinergic and does nothing for atrophic mucosa.",
    "id": 257
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "A 90-year-old nursing home resident with dementia is agitated and moans when turned. Her last recorded bowel movement was 5 days ago, and she started oxybutynin last week. She is afebrile with a soft, distended lower abdomen. Her daughter asks for a calming medicine. She cannot describe pain. What should be done first?",
    "options": {
      "A": "Give haloperidol for agitation and recheck the abdomen the following day",
      "B": "Send a urine culture and start antibiotics for any bacteria that grow",
      "C": "Start fentanyl patch at a standard adult dose for presumed abdominal pain",
      "D": "Check bladder volume and rectum, relieve retention or impaction, review drugs"
    },
    "answer": "D",
    "explanation": "Retention from an anticholinergic and fecal impaction are likely and quickly reversible, so bladder scan, rectal examination, and drug review come first. Haloperidol masks distress without treating it. Antibiotics for bacteria alone treat colonization. A fentanyl patch in an opioid-naive frail woman is dangerous and worsens constipation.",
    "id": 258
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "An 83-year-old man with pancreatic cancer has severe upper abdominal pain boring to the back despite rising opioid doses with sedation. He is not anticoagulated, and his expected survival is several months. He wants more time awake with family. His liver function is normal. He takes senna. Which option should be discussed?",
    "options": {
      "A": "Celiac plexus neurolysis performed under image or endoscopic guidance",
      "B": "Ganglion impar block, which targets pain arising from the pancreas",
      "C": "Daily high-dose ibuprofen until the pain and sedation both improve",
      "D": "Stopping all opioids and relying on acetaminophen at bedtime alone"
    },
    "answer": "A",
    "explanation": "Celiac plexus neurolysis treats upper abdominal visceral pain from pancreatic cancer and can lower opioid needs. The ganglion impar supplies the perineum, not the pancreas. High-dose ibuprofen risks bleeding and kidney injury and will not control this pain. Stopping opioids would leave severe cancer pain untreated and cause withdrawal.",
    "id": 259
  },
  {
    "domain": "visceral_cancer",
    "chapter": 26,
    "question": "A 70-year-old woman with sharp chest pain eased by sitting forward has a friction rub and widespread ST elevation. Troponin is normal. Weight is 54 kg and creatinine clearance is 50 mL per minute. Infarction and dissection have been excluded. She takes no other medicines. What is the best approach?",
    "options": {
      "A": "Give full-dose colchicine hourly until diarrhea signals an adequate effect",
      "B": "Arrange immediate cardiac catheterization for the widespread ST elevation",
      "C": "Treat pericarditis with reduced colchicine and a carefully chosen anti-inflammatory",
      "D": "Start long-acting oxycodone and arrange review in three months time"
    },
    "answer": "C",
    "explanation": "The picture is acute pericarditis, treated with an anti-inflammatory chosen for kidney and stomach safety plus weight and kidney adjusted colchicine. Hourly colchicine is toxic. Widespread ST elevation with normal troponin and a rub does not by itself call for catheterization once infarction is excluded. An opioid alone leaves inflammation untreated.",
    "id": 260
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A 78-year-old woman with breast cancer metastatic to bone takes extended-release morphine 30 mg every 12 hours at home. Pain flares when she dresses or walks to the kitchen. Her kidney function is normal, she is fully alert, and her daughter manages the medicines. Which immediate-release oral morphine breakthrough order is most appropriate?",
    "options": {
      "A": "2.5 mg every 4 hours as needed for pain",
      "B": "20 mg every hour as needed for any pain",
      "C": "6 mg every hour as needed, with sedation checks",
      "D": "30 mg every 4 hours as needed for severe pain"
    },
    "answer": "C",
    "explanation": "The usual rescue dose is 10% to 20% of the 24-hour total of 60 mg, or 6 to 12 mg, and the low end suits an older adult. The 2.5 mg dose is well under 10% and likely to fail. The 20 mg dose is about a third of the daily total and risks oversedation when repeated hourly. The 30 mg dose duplicates half of the whole daily requirement and is unsafe.",
    "id": 261
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "An 81-year-old man with metastatic prostate cancer reports 3 days of worsening thoracic back pain that is worse when lying flat. Today he has new difficulty climbing his porch stairs. He takes oxycodone 5 mg as needed, and his kidney function is unchanged from last month. Which next step is most appropriate?",
    "options": {
      "A": "Order urgent MRI of the whole spine and begin dexamethasone today",
      "B": "Start extended-release oxycodone and recheck his pain at clinic in 1 week",
      "C": "Obtain a routine outpatient bone scan and refer him to physical therapy",
      "D": "Order plain thoracic films and add gabapentin if they appear unremarkable"
    },
    "answer": "A",
    "explanation": "Back pain worse when supine with new leg weakness suggests metastatic spinal cord compression, where neurologic function at treatment predicts outcome, so urgent MRI and corticosteroids are needed. Long-acting oxycodone masks symptoms while weakness progresses. A routine bone scan does not show the cord and delays care. Plain films can look normal despite epidural tumor, so reassurance from them is false.",
    "id": 262
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "An 86-year-old woman with painful rib and pelvic metastases from breast cancer lives 1 hour from the cancer center and tires with any travel. Scheduled analgesics give partial relief, and films show no impending fracture or cord involvement. Which radiation approach is most appropriate to discuss with the radiation oncologist?",
    "options": {
      "A": "Ten daily fractions totaling 30 Gy, because relief is far greater",
      "B": "Deferring radiation until high-dose opioids and several adjuvant drugs have clearly failed",
      "C": "Whole-body radiopharmaceutical therapy with radium-223 as first treatment",
      "D": "A single 8 Gy fraction to the painful sites, accepting possible retreatment"
    },
    "answer": "D",
    "explanation": "A single 8 Gy fraction gives pain relief comparable to longer courses and spares a frail patient repeated travel, at the cost of a somewhat higher retreatment rate. Ten fractions totaling 30 Gy do not give far greater relief. Deferring radiation until high-dose opioids fail exposes her to avoidable toxicity. Radium-223 is used for selected men with prostate cancer, not for this patient.",
    "id": 263
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A 74-year-old man with lung cancer has taken oral morphine 90 mg daily for 2 months with good relief. After several days of poor intake he develops myoclonus and daytime drowsiness. His serum creatinine has doubled, and calcium is normal. Besides careful rehydration, which change to his analgesic plan is most appropriate?",
    "options": {
      "A": "Continue morphine at the same dose and add lorazepam for the jerking",
      "B": "Rotate to hydromorphone at a dose reduced from the calculated equivalent",
      "C": "Switch to tramadol 100 mg every 6 hours to avoid further toxicity",
      "D": "Change directly to the full equianalgesic dose of oral methadone tonight"
    },
    "answer": "B",
    "explanation": "Morphine metabolites accumulate in kidney injury and cause myoclonus and sedation, so rotation to hydromorphone with a reduced equivalent dose and close monitoring is appropriate. Adding lorazepam deepens sedation and leaves the cause in place. Tramadol at 400 mg daily risks seizures and serotonin toxicity and also accumulates. Methadone conversion at full equivalence is hazardous and needs specialist titration.",
    "id": 264
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A 69-year-old woman with locally advanced pancreatic cancer has boring epigastric pain that goes through to her back and eases when she leans forward. Rising opioid doses have now begun to cause sedation that keeps her from family meals. Platelet count and coagulation tests are normal. Which additional intervention is most appropriate?",
    "options": {
      "A": "Lumbar epidural corticosteroid injection at the L4-L5 interspace",
      "B": "Stellate ganglion block performed under ultrasound guidance in clinic",
      "C": "Referral for celiac plexus neurolysis to reduce pain and opioid dose",
      "D": "Bilateral medial branch radiofrequency ablation of lumbar facet joints"
    },
    "answer": "C",
    "explanation": "Upper abdominal visceral pain from pancreatic cancer travels through the celiac plexus, so neurolysis can lessen pain and opioid requirement. A lumbar epidural steroid targets radicular leg pain. A stellate ganglion block acts on the sympathetic supply of the head and arm. Lumbar facet ablation treats axial low back pain from arthritic joints, not tumor pain arising in the pancreas.",
    "id": 265
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A 77-year-old man with colon cancer is about to start scheduled oxycodone for liver capsule pain. He has normal bowel sounds, no sign of obstruction, and eats modestly. His daughter, who will manage his care at home, asks how to prevent constipation. Which bowel plan should be ordered with the first opioid dose?",
    "options": {
      "A": "Docusate capsules daily, adding other agents after 5 days without stool",
      "B": "Psyllium fiber twice daily with encouragement to drink when thirsty",
      "C": "Methylnaltrexone injections every other day, starting along with the first oxycodone dose",
      "D": "Senna daily, adding polyethylene glycol if needed to keep stools regular"
    },
    "answer": "D",
    "explanation": "Opioid constipation does not improve with tolerance, so a stimulant such as senna, with an osmotic agent as needed, should start with the opioid. Docusate alone adds little and waiting 5 days invites impaction. Psyllium without ample fluid can worsen impaction. Methylnaltrexone is reserved for constipation that has not responded to standard laxatives, not for routine prevention.",
    "id": 266
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A nursing home nurse calls about an 84-year-old man with advanced dementia and bone metastases. He grimaces and cries out during every transfer but settles at rest. His only analgesic order is acetaminophen on request, and he never requests it. Kidney function is mildly reduced. Which order change is most appropriate?",
    "options": {
      "A": "Keep acetaminophen on request and ask staff to offer it more often",
      "B": "Schedule acetaminophen and add a small opioid dose before transfers, then reassess",
      "C": "Start a 25 mcg/h fentanyl patch and recheck him in 1 week",
      "D": "Give scheduled lorazepam before transfers to calm the crying and resistance"
    },
    "answer": "B",
    "explanation": "A patient who cannot ask needs scheduled analgesia, and predictable incident pain is best met with a short-acting opioid beforehand, followed by observational reassessment. Offering on-request acetaminophen leaves the problem to chance. A 25 mcg/h fentanyl patch is unsafe without opioid tolerance. Lorazepam sedates without relieving pain and adds delirium and fall risk.",
    "id": 267
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A 72-year-old woman with ovarian cancer in remission completed paclitaxel 6 months ago. She has burning, numb feet, has fallen twice this month, and describes persistent low mood. Her estimated creatinine clearance is 65 mL/min, and she takes no serotonergic medicines. Which drug has the best evidence for this pain?",
    "options": {
      "A": "Duloxetine, started at a low dose with fall and sodium monitoring",
      "B": "Amitriptyline 75 mg at bedtime to treat pain and improve sleep",
      "C": "Oxycodone extended-release every 12 hours as long-term first-line therapy",
      "D": "Dexamethasone 8 mg each morning continued until the numbness resolves"
    },
    "answer": "A",
    "explanation": "Duloxetine has the strongest, though modest, evidence for painful chemotherapy-induced neuropathy and may help mood. Amitriptyline at 75 mg brings anticholinergic effects and orthostasis in a woman already falling. Long-term oxycodone is not first-line for this neuropathy in a survivor. Prolonged dexamethasone does not reverse nerve injury and causes myopathy, hyperglycemia, and infection.",
    "id": 268
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A 79-year-old man with multiple myeloma and painful lytic lesions of the spine and pelvis has an estimated creatinine clearance of 24 mL/min. A dentist has cleared him for treatment, and he already takes calcium and vitamin D. The oncology team wants a bone-modifying agent. Which choice is most appropriate?",
    "options": {
      "A": "Zoledronic acid 4 mg infused over 15 minutes, repeated at the standard 4-week interval",
      "B": "Oral alendronate 70 mg weekly in place of an oncology-dose agent",
      "C": "Denosumab with close serum calcium monitoring and continued supplementation",
      "D": "Calcitonin nasal spray daily to protect the skeleton from new fractures"
    },
    "answer": "C",
    "explanation": "Denosumab does not depend on renal clearance, though kidney disease raises the risk of hypocalcemia, so calcium must be watched closely. Zoledronic acid should be avoided when clearance is below 30 mL/min. Weekly alendronate is an osteoporosis regimen, also not advised at this clearance, and does not treat myeloma bone disease. Calcitonin spray does not prevent skeletal events in myeloma.",
    "id": 269
  },
  {
    "domain": "visceral_cancer",
    "chapter": 27,
    "question": "A 76-year-old woman with metastatic lung cancer takes long-acting oxycodone 20 mg every 12 hours. For the past week pain at rest has returned daily, and she takes 5 rescue doses of 5 mg each day. She is alert, moving her bowels, and has no side effects. What is the best adjustment?",
    "options": {
      "A": "Keep the schedule and limit rescue doses to 2 daily for safety",
      "B": "Shorten the rescue interval while leaving the long-acting dose unchanged for a month",
      "C": "Add a fentanyl patch at 75 mcg/h on top of the current regimen",
      "D": "Raise the long-acting oxycodone to 30 mg every 12 hours and reassess"
    },
    "answer": "D",
    "explanation": "Her daily total is 65 mg with frequent rescue use for background pain, so raising the scheduled dose to 60 mg daily incorporates the rescue requirement. Capping rescue doses leaves pain untreated. Changing the rescue interval alone ignores an inadequate baseline. Adding a 75 mcg/h fentanyl patch would more than double her exposure and risks respiratory depression.",
    "id": 270
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "An 89-year-old woman with advanced heart failure lives at home under hospice care. She now has breathlessness at rest and mild knee pain. Oxygen saturation is 95% on room air, she takes no opioids, and her creatinine clearance is about 40 mL/min. She can swallow and wants to stay home. Which treatment should be started for dyspnea?",
    "options": {
      "A": "High-flow oxygen by face mask at 10 L/min, titrated upward to her reported comfort",
      "B": "Lorazepam 2 mg every 4 hours as the primary treatment of breathlessness",
      "C": "Transfer for intravenous furosemide in the emergency department before any comfort drug",
      "D": "Low-dose oral morphine, a fan to the face, upright positioning, and prompt reassessment"
    },
    "answer": "D",
    "explanation": "Low-dose opioid with nondrug measures is the standard relief for refractory dyspnea and also helps knee pain. High-flow oxygen adds little with a normal saturation. Lorazepam 2 mg repeatedly would oversedate a frail woman, and benzodiazepines are adjuncts for anxiety. An emergency transfer for intravenous furosemide conflicts with her stated wish to remain home.",
    "id": 271
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "A 91-year-old man with end-stage kidney disease has stopped dialysis and chosen comfort care. He has leg pain and can no longer swallow tablets. He is opioid naive and has no subcutaneous pump yet, though injections are available at his nursing home. His family wants him awake if possible. Which opioid order is most appropriate?",
    "options": {
      "A": "Morphine 10 mg subcutaneously every 4 hours around the clock, holding if he sleeps",
      "B": "Hydromorphone 0.2 mg subcutaneously, repeated as needed with close reassessment",
      "C": "Fentanyl transdermal patch 50 mcg/h applied now and renewed every 72 hours",
      "D": "Meperidine 50 mg intramuscularly every 4 hours as needed for pain"
    },
    "answer": "B",
    "explanation": "A very small dose of hydromorphone limits metabolite accumulation and can be titrated to comfort and alertness. Morphine 10 mg on a schedule is a large dose whose metabolites accumulate without kidney function. A 50 mcg/h patch is unsafe in an opioid-naive man and acts too slowly. Meperidine produces a neurotoxic metabolite and is avoided in older adults.",
    "id": 272
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "A daughter caring for her 84-year-old mother with metastatic cancer has stopped giving breakthrough morphine. Her mother now sleeps more, eats little, and moans when turned. The daughter says she fears that the next dose will be the one that kills her. Doses have been modest and unchanged for a week. What is the best response?",
    "options": {
      "A": "Agree that holding opioids while her mother sleeps most of the day is the safer course",
      "B": "Reassure her that hospice doses are too small to need watching for side effects",
      "C": "Explain that sleep and low intake reflect dying and that titrated opioids relieve pain",
      "D": "Replace morphine with acetaminophen suppositories to remove the family's concern"
    },
    "answer": "C",
    "explanation": "Appropriately titrated opioids are not shown to hasten death, and the changes she sees are expected near the end of life while moaning on turns shows unrelieved pain. Holding opioids during sleep leaves pain untreated. Saying that hospice doses need no watching is false and damages trust. Acetaminophen alone is unlikely to control pain already requiring morphine.",
    "id": 273
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "An 82-year-old man with Lewy body dementia is dying at home. He has visual hallucinations that frighten him and repeatedly tries to climb out of bed. His bladder is empty, his bowels have moved, and pain behaviors settled after analgesia. The home kit contains several drugs. Which is the most appropriate choice now?",
    "options": {
      "A": "A small dose of lorazepam, with calm familiar presence and close observation of its effect",
      "B": "Haloperidol 2 mg subcutaneously, repeated every hour until he is fully settled and asleep",
      "C": "Give the breakthrough morphine dose again, since new agitation near death usually reflects hidden pain",
      "D": "Start low-dose olanzapine at bedtime and give a repeat dose overnight if hallucinations continue"
    },
    "answer": "A",
    "explanation": "Antipsychotics, including olanzapine, can cause severe rigidity and sudden decline in Lewy body dementia, so a small benzodiazepine dose with nondrug calming is safer. Repeated haloperidol is especially hazardous here. Repeating morphine when pain behaviors have already settled misreads delirium as pain and invites neurotoxicity.",
    "id": 274
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "A 79-year-old woman with advanced lung cancer is unresponsive and has loud, wet breathing from pooled secretions. Her family is distressed. She appears comfortable, with no grimacing and a regular respiratory rate of 14 breaths per minute. She has an indwelling subcutaneous port for comfort medicines. Which management is most appropriate?",
    "options": {
      "A": "Deep nasotracheal suction every hour until the sound disappears and the family is reassured",
      "B": "A bolus of intravenous fluid to thin secretions and aid clearance",
      "C": "Naloxone to lighten sedation so that she can cough the secretions up",
      "D": "Side positioning, family explanation, and subcutaneous glycopyrrolate if needed"
    },
    "answer": "D",
    "explanation": "Positioning, explanation, and an anticholinergic with little brain penetration address the noise without causing distress. Deep suctioning is painful and gives brief relief at best. Extra fluid tends to increase secretions and breathlessness. Naloxone would return pain and withdrawal and would not restore an effective cough in a dying patient.",
    "id": 275
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "A 76-year-old man takes extended-release oxycodone for spine metastases. He can no longer swallow and is expected to die within days. His daily oral morphine equivalent is 90 mg, pain is controlled, and his kidney function is normal. The hospice plans a continuous subcutaneous morphine infusion. Which 24-hour dose is the best starting point?",
    "options": {
      "A": "About 90 mg over 24 hours, matching the oral morphine equivalent",
      "B": "About 30 mg over 24 hours, with breakthrough doses and close reassessment",
      "C": "About 270 mg over 24 hours to account for poorer absorption from subcutaneous tissue",
      "D": "About 3 mg over 24 hours, increasing when he shows distress"
    },
    "answer": "B",
    "explanation": "Parenteral morphine is about 3 times as potent as oral, so 90 mg oral corresponds to about 30 mg over 24 hours, adjusted by response and possibly reduced further for rotation. Giving 90 mg parenterally triples exposure. A 270 mg dose multiplies in the wrong direction. A 3 mg daily dose would precipitate severe pain and withdrawal.",
    "id": 276
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "An 87-year-old woman with advanced dementia has lost the ability to speak. During morning turning she frowns, calls out, pulls away, and breathes faster, then settles after a few minutes of rest. Aides describe this as her usual behavior now. She has a sacral pressure injury and takes no scheduled analgesic. What is the best next step?",
    "options": {
      "A": "Turn her less often to avoid provoking the behavior and reassess in 1 week",
      "B": "Start a low-dose antipsychotic before morning care to reduce calling out and resistance during turning",
      "C": "Score her with an observational tool and begin an analgesic trial before care",
      "D": "Wait for a self-reported pain score before ordering any analgesic drug"
    },
    "answer": "C",
    "explanation": "Behaviors during movement with a painful wound suggest pain, so an observational score and a premedication trial with reassessment are appropriate. Turning her less often worsens the pressure injury and leaves pain untreated. An antipsychotic sedates without analgesia and raises mortality risk in dementia. Self-report is no longer possible, so waiting for a number guarantees inaction.",
    "id": 277
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "A 73-year-old man with advanced amyotrophic lateral sclerosis has refractory dyspnea and terror despite expert titration of opioids and benzodiazepines. He is expected to die within days, remains able to decide, and asks to be kept asleep. The palliative team has documented failed alternatives. Which statement about palliative sedation is most accurate?",
    "options": {
      "A": "It is proportionate lowering of consciousness for refractory suffering, with informed consent and monitoring",
      "B": "It is legally and ethically identical to euthanasia and therefore cannot be offered to him",
      "C": "It is best produced by rapidly doubling the opioid infusion rate",
      "D": "It requires a legislative medical aid in dying request before starting"
    },
    "answer": "A",
    "explanation": "Palliative sedation aims at relief of refractory symptoms near death, with consent, documentation, and titration, usually with midazolam. It differs from euthanasia in intent and method. Doubling opioids to cause sleep leads to neurotoxicity and is not the accepted method. Aid-in-dying statutes govern self-administered lethal prescriptions and are not required for sedation.",
    "id": 278
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "A 90-year-old man enrolled in hospice for COPD has an implanted cardioverter-defibrillator. He has chosen comfort care and has a portable do-not-resuscitate order. His wife reports that the device shocked him twice yesterday, which left him frightened and in pain. He understands the situation and asks for it to stop. What should the team do?",
    "options": {
      "A": "Leave shock therapy active because turning it off would legally and ethically constitute euthanasia",
      "B": "Increase the sedative so that he will not feel further shocks",
      "C": "Ask cardiology to lower the shock energy and review at the next device clinic",
      "D": "Arrange deactivation of shock therapy, using a magnet while awaiting reprogramming"
    },
    "answer": "D",
    "explanation": "A capable patient may refuse a treatment, and deactivating shocks is withdrawal of therapy rather than euthanasia; a magnet suspends shocks in most devices until reprogramming. Leaving shocks on causes suffering against his wishes. Sedating through shocks does not respect his request. Lowering the shock energy keeps a therapy he has refused, and waiting for the next clinic prolongs his suffering.",
    "id": 279
  },
  {
    "domain": "visceral_cancer",
    "chapter": 28,
    "question": "An 85-year-old woman with metastatic breast cancer and a prognosis of weeks has been on hospice for 2 weeks. Her hydromorphone infusion was doubled twice in 2 days for worsening pain. She now has jerking limbs and cries when lightly touched, with calm breathing and no new injury. Which interpretation is most accurate?",
    "options": {
      "A": "Undertreated cancer pain that calls for another doubling of the infusion rate with hourly rescue doses",
      "B": "Opioid neurotoxicity, best managed by dose reduction or rotation and review",
      "C": "Expected terminal restlessness that needs no change in her medicines",
      "D": "Acute spinal cord compression that requires urgent surgical decompression"
    },
    "answer": "B",
    "explanation": "Myoclonus with pain on light touch after rapid escalation suggests opioid-induced neurotoxicity and hyperalgesia, which improve with reduction or rotation and attention to kidney function and hydration. Another doubling would worsen it. Terminal restlessness does not explain the timing with escalation. Cord compression causes back pain with weakness and sensory loss rather than generalized jerks.",
    "id": 280
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "An 84-year-old woman arrives after a fall with a displaced femoral neck fracture. She has mild dementia, estimated creatinine clearance of 38 mL/min, and takes aspirin. She cries out with any movement and surgery is planned tomorrow. Acetaminophen has been given. Which addition will best control pain while limiting delirium risk?",
    "options": {
      "A": "Scheduled intravenous meperidine every 4 hours until she reaches the operating room",
      "B": "Ketorolac 30 mg intravenously every 6 hours, continued until the hip operation takes place",
      "C": "An ultrasound-guided fascia iliaca block with very small opioid doses if needed",
      "D": "Oral lorazepam every 6 hours to relax the muscles around the fracture"
    },
    "answer": "C",
    "explanation": "A fascia iliaca block reduces pain on movement and opioid exposure, and aspirin does not prevent it. Meperidine produces a neurotoxic metabolite that causes delirium and accumulates with reduced clearance. Ketorolac 30 mg exceeds the dose limit for her age and threatens the kidneys. Lorazepam provides no analgesia and increases delirium and aspiration risk.",
    "id": 281
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "A 79-year-old man, previously independent, is 2 days after colon resection for cancer. Since last night he sleeps most of the time, loses track during conversation, and cannot recite the months backwards, although this morning he had seemed briefly clear. Respiratory rate is 14 and saturation is normal. Which interpretation is most appropriate?",
    "options": {
      "A": "Good analgesia with normal postoperative fatigue that needs no evaluation",
      "B": "Probable hypoactive delirium that calls for a search for causes today",
      "C": "New Alzheimer disease that should be referred for outpatient memory testing",
      "D": "Depression brought on by hospitalization that should be treated with a daily antidepressant"
    },
    "answer": "B",
    "explanation": "Acute, fluctuating inattention with altered consciousness is hypoactive delirium and needs a prompt review of drugs, infection, hypoxia, retention, and metabolic causes. Calling it fatigue misses a dangerous condition. Alzheimer disease develops over months to years, not overnight. Depression does not explain the fluctuating level of consciousness over hours.",
    "id": 282
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "An 81-year-old woman takes sublingual buprenorphine-naloxone 8 mg daily for opioid use disorder and has been stable for 4 years. She is scheduled for elective knee replacement next week. Kidney and liver function are adequate, and she fears relapse. The surgeon asks what to do with the buprenorphine. What is the best advice?",
    "options": {
      "A": "Continue it, consider divided doses, and add multimodal analgesia with full agonists",
      "B": "Stop it 1 week before surgery so that other opioids can work properly at usual operative doses",
      "C": "Replace it with extended-release naltrexone injection before the operation",
      "D": "Stop it on the day of surgery and restart after pain has resolved"
    },
    "answer": "A",
    "explanation": "Continuing buprenorphine, often split into several daily doses, maintains stability, and added nonopioids, blocks, and full agonists treat surgical pain. Stopping it a week ahead invites relapse and withdrawal. Naltrexone blocks opioid analgesia and is the opposite of what surgery needs. Stopping on the day of surgery leaves a gap in treatment with relapse risk.",
    "id": 283
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "A 72-year-old man on a therapeutic-dose apixaban regimen for atrial fibrillation fell and needs urgent hip surgery. His last dose was 10 hours ago, his kidney function is normal, and he has no other bleeding risk. The anesthesiologist wants to plan analgesia and anesthesia. Which statement best guides the plan?",
    "options": {
      "A": "Delay surgery for 7 days so that spinal anesthesia can be performed safely",
      "B": "Proceed with spinal anesthesia now, since 10 hours is enough with normal kidney function",
      "C": "Avoid neuraxial puncture now; general anesthesia and a compartment block are options",
      "D": "Give vitamin K to reverse apixaban and then perform spinal anesthesia immediately"
    },
    "answer": "C",
    "explanation": "Neuraxial puncture within about 72 hours of therapeutic apixaban risks spinal hematoma, but surgery should not wait long; general anesthesia and a lower-risk compartment block allow timely repair. A week of delay raises complications and death. Ten hours is far too short an interval even with normal kidney function. Vitamin K reverses warfarin, not a factor Xa inhibitor.",
    "id": 284
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "A 76-year-old opioid-naive woman is in the recovery unit after abdominal hysterectomy. She has obstructive sleep apnea, moderately reduced kidney function, and pain of 7 out of 10 with coughing. She is awake and breathing 16 times per minute. Acetaminophen was given 1 hour ago. Which order is most appropriate?",
    "options": {
      "A": "Morphine 8 mg intravenously now and repeated every 2 hours on schedule",
      "B": "Hydromorphone 0.2 mg intravenously, reassessing sedation and breathing before repeating",
      "C": "A fentanyl patch 25 mcg/h applied now for steady postoperative relief",
      "D": "Patient-controlled analgesia with a continuous basal morphine infusion running through the first night"
    },
    "answer": "B",
    "explanation": "A small dose of hydromorphone with reassessment of sedation and breathing suits an older opioid-naive patient with sleep apnea and reduced clearance. Morphine 8 mg on a schedule is large and its metabolites accumulate. A fentanyl patch is contraindicated for acute pain and in opioid-naive patients. A basal infusion raises the risk of respiratory depression.",
    "id": 285
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "An 88-year-old man with advanced dementia had hip fixation yesterday. His orders read oxycodone 2.5 mg as needed, and none has been given since surgery. He grimaces, resists turning, and will not stand with the therapist. He is not sedated, and vital signs are stable. Which change is most appropriate?",
    "options": {
      "A": "Keep the as-needed order and wait for him to request pain medicine",
      "B": "Schedule a dose of haloperidol before each therapy session so that he will cooperate with standing",
      "C": "Keep the as-needed order and ask the therapist to request a dose if he grimaces",
      "D": "Schedule analgesics, score behavior with movement, and dose before therapy"
    },
    "answer": "D",
    "explanation": "Patients with advanced dementia rarely request medicine, so scheduled analgesia, observational scoring during movement, and premedication are needed. Waiting for a request guarantees undertreatment. Haloperidol does not relieve pain and carries serious risks in dementia. Relying on the therapist to request a dose is reactive, so pain is treated only after movement has begun.",
    "id": 286
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "An 80-year-old man has 4 left-sided rib fractures after a fall at home. He has chronic obstructive pulmonary disease and takes shallow breaths because coughing hurts so much. Scheduled acetaminophen and small oxycodone doses have been tried, and he is now becoming drowsy. Which next step is most likely to help?",
    "options": {
      "A": "A regional block such as erector spinae with incentive spirometry",
      "B": "A tight chest binder worn day and night to splint the fractured ribs",
      "C": "Higher oxycodone doses until coughing no longer produces any discomfort",
      "D": "Scheduled diazepam to reduce chest wall spasm and anxiety with breathing"
    },
    "answer": "A",
    "explanation": "A regional block improves breathing and cough while sparing sedating drugs, and spirometry helps prevent pneumonia. A chest binder restricts ventilation and promotes atelectasis. Escalating oxycodone in a drowsy man with lung disease risks respiratory failure. Diazepam depresses breathing and adds delirium without treating fracture pain.",
    "id": 287
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "A 77-year-old woman becomes confused on the third postoperative day with coarse tremor, sweating, and a heart rate of 118. Her family now mentions that she drinks several glasses of wine every evening. Pain scores are moderate, and temperature and oxygen saturation are normal. What is the most likely explanation?",
    "options": {
      "A": "Opioid toxicity from the small doses of oxycodone she has received",
      "B": "Alcohol withdrawal that needs monitoring, thiamine, and cautious treatment",
      "C": "Adverse reaction to the scheduled acetaminophen given since surgery",
      "D": "Uncontrolled incisional pain that requires doubling the oxycodone dose"
    },
    "answer": "B",
    "explanation": "Tremor, sweating, tachycardia, and confusion starting 2 to 3 days after stopping regular alcohol point to withdrawal, which needs monitoring, thiamine, and careful benzodiazepine-based or protocol treatment. Small oxycodone doses would cause sedation rather than tremor. Acetaminophen does not produce this picture. Doubling opioids would not treat withdrawal.",
    "id": 288
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "An 86-year-old woman weighing 45 kg receives a fascia iliaca block with ropivacaine for a hip fracture in the emergency department. Minutes after the injection begins she reports numbness around her mouth and ringing in her ears, then becomes agitated. The monitor shows new ectopic beats. Which immediate management is most appropriate?",
    "options": {
      "A": "Reassure her that this is the normal onset of the block and examine her again in 30 minutes",
      "B": "Give intravenous naloxone to reverse the effects of the injected drug",
      "C": "Stop injection, support airway and circulation, and give lipid emulsion",
      "D": "Treat the agitation with haloperidol and complete the remaining injection"
    },
    "answer": "C",
    "explanation": "Perioral numbness, tinnitus, agitation, and arrhythmia are local anesthetic systemic toxicity, treated by stopping injection, airway and circulatory support, seizure control, and 20% lipid emulsion. Treating it as normal onset risks cardiac arrest. Naloxone reverses opioids, not local anesthetics. Haloperidol and further injection worsen the danger.",
    "id": 289
  },
  {
    "domain": "care_settings",
    "chapter": 29,
    "question": "A 75-year-old man is being discharged home 3 days after shoulder replacement. In the last 24 hours he used oxycodone 2.5 mg twice. He lives alone, takes no other sedatives, has normal kidney function, and already has a clinic visit scheduled in 1 week. Which discharge plan is most appropriate?",
    "options": {
      "A": "Thirty oxycodone 5 mg tablets to be taken every 4 hours for the first week",
      "B": "No analgesic prescription, with advice to return if pain becomes severe",
      "C": "Long-acting oxycodone every 12 hours for 1 month to keep pain steady",
      "D": "Scheduled acetaminophen, a small oxycodone supply, a taper, and follow-up"
    },
    "answer": "D",
    "explanation": "His low recent use supports a small quantity with scheduled nonopioid therapy, a written taper, a bowel plan, and planned review. Scheduled oxycodone 5 mg every 4 hours far exceeds his recent use and invites sedation, falls, and leftover tablets. Sending him home with nothing risks severe pain and poor rehabilitation. Long-acting opioids are not appropriate for acute pain in a man with minimal use.",
    "id": 290
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "An 83-year-old woman arrives in the emergency department after a fall at home. She has severe groin pain and cannot bear weight, although plain films of the hip and pelvis show no fracture. She has mild cognitive impairment, lives alone with stairs, and normally walks without aid. Which next step is most appropriate?",
    "options": {
      "A": "Discharge her with a walker and oxycodone and ask her to return if worse",
      "B": "Obtain cross-sectional imaging of the hip and pelvis while treating pain",
      "C": "Order outpatient physical therapy and pain medicine, then repeat the plain films in 6 weeks",
      "D": "Give a muscle relaxant for a probable groin strain and discharge her"
    },
    "answer": "B",
    "explanation": "Inability to bear weight with normal films suggests an occult fracture, so CT or MRI is needed while analgesia continues. Sending her home with oxycodone and a walker risks displacement and another fall. Waiting 6 weeks to repeat films misses a surgical injury. A muscle relaxant for presumed strain adds sedation and treats a diagnosis that has not been established.",
    "id": 291
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "A 79-year-old man with chronic kidney disease and a creatinine clearance of 25 mL/min has severe pain from a displaced humerus fracture after a fall on his porch. He takes apixaban. Acetaminophen was given 30 minutes ago, and he is alert with normal breathing. Which intravenous medication order is most appropriate?",
    "options": {
      "A": "Ketorolac 30 mg now and every 6 hours until orthopedic review",
      "B": "Morphine 4 mg now, repeated every 2 hours while the score is above 4",
      "C": "Meperidine 25 mg now, repeated every 3 hours while he remains in pain",
      "D": "Hydromorphone 0.2 mg now, with reassessment before any further dose"
    },
    "answer": "D",
    "explanation": "A small hydromorphone dose with reassessment limits metabolite load and allows safe titration. Ketorolac is contraindicated with this clearance and anticoagulation. Morphine 4 mg repeated every 2 hours by score alone is a high dose here and lets active metabolites accumulate. Meperidine produces a neurotoxic metabolite that accumulates in kidney disease and should be avoided.",
    "id": 292
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "An 86-year-old woman on the medical ward received intravenous hydromorphone 1 hour ago. She now drifts off in the middle of sentences but wakes when spoken to. Respiratory rate is 12 and saturation is 94% on 2 L oxygen. Her chart shows another dose is due for a pain score of 7. What should the nurse do?",
    "options": {
      "A": "Hold the dose, monitor her closely, and ask to lower the opioid order",
      "B": "Give the dose as ordered because her reported pain score remains high",
      "C": "Give a full 0.4 mg naloxone bolus immediately and repeat every minute",
      "D": "Increase oxygen flow and then give the scheduled dose of hydromorphone"
    },
    "answer": "A",
    "explanation": "Drifting off during conversation is excessive sedation that precedes respiratory depression, so the dose is held, monitoring increased, and the order reduced. Giving more because of the score ignores sedation. A full naloxone bolus is unnecessary while she is rousable and breathing and would provoke pain and withdrawal. More oxygen masks hypoventilation and does not make another dose safe.",
    "id": 293
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "A 76-year-old man presents with sudden severe abdominal and back pain. He has atrial fibrillation and reports that he has missed his anticoagulant for 2 weeks. His abdomen is soft and only mildly tender, but he writhes in obvious pain and has passed a loose bloody stool. Which action is most appropriate?",
    "options": {
      "A": "Withhold analgesia until a surgeon can examine him without any masking",
      "B": "Treat for gastroenteritis with fluids and antiemetics and observe overnight",
      "C": "Give analgesia and obtain urgent CT angiography for mesenteric ischemia",
      "D": "Obtain plain abdominal films and discharge if they show no free air"
    },
    "answer": "C",
    "explanation": "Pain far out of proportion to findings, atrial fibrillation without anticoagulation, and bloody stool point to acute mesenteric ischemia, which needs CT angiography and prompt surgical and vascular input, with analgesia meanwhile. Withholding pain relief is outdated practice. Treating as gastroenteritis delays a lethal diagnosis. Normal plain films do not exclude ischemia.",
    "id": 294
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "An 80-year-old woman is ready to leave the emergency department with a wrist fracture from a ground-level fall. She takes zolpidem and gabapentin at night, has sleep apnea, and will take a few doses of oxycodone. Her son will stay with her tonight. Which discharge measure is most important to add?",
    "options": {
      "A": "An extended-release opioid so that she sleeps through without extra doses",
      "B": "Naloxone with teaching, a sedative review, and osteoporosis follow-up",
      "C": "A benzodiazepine prescription to reduce anxiety and muscle spasm at night",
      "D": "A 30-day opioid supply so that she avoids returning to the emergency department"
    },
    "answer": "B",
    "explanation": "Sedatives and sleep apnea raise overdose risk, so naloxone, review of zolpidem and gabapentin, and a bone health referral for a fragility fracture are needed. Extended-release opioids are unsuitable for new acute pain. A benzodiazepine compounds respiratory depression and falls. A 30-day opioid supply greatly exceeds need and invites harm.",
    "id": 295
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "A 74-year-old man with opioid use disorder has taken buprenorphine-naloxone 16 mg daily for 3 years. He is now admitted to the ward with a painful tibial fracture and is awaiting surgery tomorrow. He is alert, frightened of relapse, and in severe pain. Liver function is normal. Which plan is most appropriate?",
    "options": {
      "A": "Stop buprenorphine and give no opioids because of his substance use history",
      "B": "Replace buprenorphine with naltrexone to protect him from relapse in hospital",
      "C": "Hold buprenorphine the day before surgery and use full agonists until discharge",
      "D": "Continue buprenorphine, split the dose, and add multimodal therapy and full agonists"
    },
    "answer": "D",
    "explanation": "Continuing and dividing buprenorphine keeps his recovery stable and adds analgesia, with regional techniques, nonopioids, and full agonists for breakthrough pain under monitoring. Withholding all opioids leaves severe pain and raises relapse risk. Naltrexone would block needed analgesia. Holding buprenorphine before surgery risks withdrawal, relapse, and a difficult restart, and is no longer routinely advised.",
    "id": 296
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "An 85-year-old nursing home resident with dementia is brought in for new aggression during care. She cannot describe her symptoms. Temperature is normal, she guards her lower abdomen, and she started an anticholinergic drug for overactive bladder last week. She has not voided since morning. Which step should come first?",
    "options": {
      "A": "Perform a bladder scan and relieve retention if the volume is large",
      "B": "Give intramuscular haloperidol so that the examination can be completed",
      "C": "Prescribe an antibiotic for presumed urinary infection without a test",
      "D": "Give a scheduled opioid dose for abdominal pain and reassess in 4 hours"
    },
    "answer": "A",
    "explanation": "Lower abdominal guarding, no voiding, and a new anticholinergic suggest urinary retention, which a bladder scan confirms and catheterization relieves quickly. Haloperidol sedates without treating the cause. Antibiotics without evidence of infection miss the problem and cause harm. An opioid can worsen urinary retention and delays finding the physical trigger.",
    "id": 297
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "A 77-year-old man with 2 days of burning pain across the right side of his chest has no rash. His electrocardiogram and serial troponins are normal, and the skin in one dermatome is very sensitive to light touch. He has not had the zoster vaccine. Which advice is most appropriate?",
    "options": {
      "A": "Reassure him that the pain is muscular and needs no further attention",
      "B": "Start long-term oxycodone and arrange pain clinic referral for chest pain",
      "C": "Watch for blisters and return promptly, since antivirals work best early",
      "D": "Give recombinant zoster vaccine today to stop the current episode"
    },
    "answer": "C",
    "explanation": "Dermatomal burning with allodynia may be zoster before the rash, and antiviral therapy is most effective within 72 hours of rash onset, so he needs clear return advice and follow-up. Calling it muscular risks delay. Long-term opioids are not indicated. The vaccine prevents future episodes and does not treat an active one.",
    "id": 298
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "An 82-year-old woman was admitted 2 days ago with pneumonia. Her home medicines include oxycodone 10 mg twice daily for spinal stenosis and baclofen 10 mg three times daily; neither was ordered. She is now agitated, sweating, and in pain, and kidney function has returned to baseline. Which is the best action?",
    "options": {
      "A": "Start haloperidol for hospital delirium and repeat until she is calm",
      "B": "Verify the home doses and resume them with monitoring, adjusting as needed",
      "C": "Start a fentanyl patch 50 mcg/h to replace the missed oral opioid quickly",
      "D": "Restart both drugs at double the usual dose to make up missed amounts"
    },
    "answer": "B",
    "explanation": "Omitted long-term opioid and baclofen can cause withdrawal with agitation, sweating, and pain, so verified doses should resume with sedation checks. Haloperidol misses the cause and lowers safety. A 50 mcg/h patch far exceeds her exposure and acts slowly. Doubling doses to replace missed amounts invites respiratory depression and sedation.",
    "id": 299
  },
  {
    "domain": "care_settings",
    "chapter": 30,
    "question": "A 78-year-old man with diabetes has fever and 1 week of worsening low back pain, and he had a lumbar spinal injection 2 weeks ago. Strength, sensation, and bladder function are normal, but inflammatory markers are high. Two sets of blood cultures have already been drawn. Which next step is most appropriate?",
    "options": {
      "A": "Discharge with NSAIDs and physical therapy because the examination is normal",
      "B": "Order plain lumbar films and follow up with primary care in 2 weeks",
      "C": "Give a glucocorticoid burst for a presumed inflammatory flare of the spine",
      "D": "Obtain urgent MRI of the spine and consult spine and infectious disease services"
    },
    "answer": "D",
    "explanation": "Fever, new back pain, recent spinal injection, diabetes, and raised markers suggest epidural abscess or osteomyelitis, which needs urgent MRI before weakness appears. A normal neurologic examination does not exclude it. Plain films miss early infection. Glucocorticoids without a diagnosis can worsen infection and mask fever.",
    "id": 300
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "A daughter tells a nursing home nurse that her 84-year-old father with moderate dementia has refused to walk since yesterday. He used a walker without difficulty last week. No fall is recorded, temperature is normal, and he winces when his right leg is moved. He takes apixaban. Which action is most appropriate?",
    "options": {
      "A": "Record the therapy refusal in his chart and ask physical therapy to try again early next week",
      "B": "Start a low-dose antipsychotic to manage his new resistance to walking with staff each morning",
      "C": "Examine him promptly today, give analgesia, and obtain imaging of the right hip and pelvis",
      "D": "Give an oral NSAID for presumed arthritis flare and recheck in 3 days"
    },
    "answer": "C",
    "explanation": "Sudden refusal to walk with pain on leg movement suggests fracture or another acute problem, even without a witnessed fall, so prompt examination, pain relief, and imaging are needed. Recording refusal delays diagnosis. An antipsychotic treats a supposed behavior and misses an injury. An oral NSAID with apixaban raises bleeding risk and leaves the cause unknown.",
    "id": 301
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "An 88-year-old long-stay resident with severe dementia grimaces and calls out during morning care but rests quietly afterward. Her order reads acetaminophen 650 mg every 6 hours as needed, and none has been given in a month. Liver function is normal and she weighs 52 kg. Which change is most appropriate?",
    "options": {
      "A": "Schedule acetaminophen, time a dose before care, and score pain during care",
      "B": "Keep the order as needed and give a dose whenever she calls out at rest",
      "C": "Start a fentanyl patch 25 mcg/h for constant pain control through the day",
      "D": "Add scheduled lorazepam before morning care to reduce her calling out"
    },
    "answer": "A",
    "explanation": "A resident who cannot request medicine needs scheduled analgesia timed to painful activity, with observational reassessment. Waiting for her to call out at rest misses pain that appears during care. A 25 mcg/h fentanyl patch is unsafe without opioid tolerance. Lorazepam sedates her, raises fall and aspiration risk, and does not treat pain.",
    "id": 302
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "A 79-year-old woman arrives at a rehabilitation facility on Friday evening after hip fixation. Her discharge list includes oxycodone 2.5 mg every 6 hours as needed, but no signed prescription came with her, and the facility pharmacy cannot fill the order. Her last dose was 5 hours ago. What should happen now?",
    "options": {
      "A": "Wait until the attending physician visits on Monday and give scheduled acetaminophen alone until that time",
      "B": "Ask the nurse to write the prescription from the hospital discharge list",
      "C": "Give tramadol from the emergency stock on the attending's verbal order until Monday",
      "D": "Contact a prescriber to send a valid prescription and use emergency supply rules"
    },
    "answer": "D",
    "explanation": "A prescriber can transmit a valid prescription, which may be faxed for a long-term care resident, or give an emergency oral prescription to the pharmacist, keeping her therapy uninterrupted. Waiting until Monday leaves postoperative pain undertreated. A nurse cannot create a Schedule II prescription from a list. Tramadol is also a controlled drug needing a valid order, carries interaction and seizure risks, and replaces her planned therapy without cause.",
    "id": 303
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "An 81-year-old man receives home health care after a lumbar compression fracture. His wife, age 80, manages medicines. The nurse finds two oxycodone bottles from different prescribers, an old hydrocodone bottle, scheduled acetaminophen, and a cold product that also contains acetaminophen. He is now unusually sleepy. What is the best next step?",
    "options": {
      "A": "Tell his wife to use the newest bottle and keep the others safely as a backup",
      "B": "Reconcile all products, remove duplicates, notify prescribers, and check the PDMP",
      "C": "Hold the oxycodone and recheck him at the next weekly visit",
      "D": "Add a stimulant in the morning to counteract daytime sleepiness from opioids"
    },
    "answer": "B",
    "explanation": "Duplicate opioids and hidden acetaminophen create overdose and liver risks, so the products should be reconciled and removed, prescribers informed, and the prescription drug monitoring program reviewed, with a written schedule. Keeping spare bottles leaves the hazard. Holding oxycodone until next week leaves the duplicate products in place, risks uncontrolled pain, and delays action on new sleepiness. A stimulant masks toxicity without removing its cause.",
    "id": 304
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "A 76-year-old long-stay resident whose creatinine clearance has fallen to 25 mL/min takes gabapentin 600 mg 3 times daily for neuropathy, a dose started a year ago. Over 2 weeks she has become drowsy and has fallen twice. Her vital signs are stable, and there is no sign of infection. Which intervention is most appropriate?",
    "options": {
      "A": "Continue the current gabapentin dose and add a fall alarm, floor mats, and low bed",
      "B": "Add modafinil each morning so that she can take part in activities",
      "C": "Reduce gabapentin to a dose suited to her kidney function and reassess sedation, falls, and pain closely",
      "D": "Replace gabapentin with pregabalin 150 mg twice daily and review her response at the next monthly visit"
    },
    "answer": "C",
    "explanation": "Gabapentin is renally cleared, and 1,800 mg daily far exceeds what her clearance supports, explaining drowsiness and falls; reduce gradually to an appropriate dose and reassess. Alarms do not remove the cause. A wake-promoting drug adds a prescribing cascade. Pregabalin is also renally cleared, and 300 mg daily exceeds her range, so sedation and falls would continue.",
    "id": 305
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "An 83-year-old woman with dementia on a fentanyl 12 mcg/h patch for stable cancer pain is found with the patch missing from her shoulder. Staff recall that she often picks at her skin. She now seems drowsier than usual and appears to be chewing something. What should the nurse do first?",
    "options": {
      "A": "Check her mouth, remove any patch, monitor breathing, and give naloxone if needed",
      "B": "Apply a new patch immediately where she cannot reach it so her pain does not return",
      "C": "Check vital signs, notify the prescriber at morning rounds, and apply a new patch then",
      "D": "Offer food and fluids and recheck her level of alertness in the morning"
    },
    "answer": "A",
    "explanation": "A patch in the mouth can release a dangerous dose through the lining, so it must be removed at once, breathing monitored, naloxone used for respiratory depression, and the prescriber called. Applying another patch adds drug during possible overdose. Waiting for morning rounds leaves a possible overdose untreated. Offering food risks swallowing the patch and delays care until harm occurs.",
    "id": 306
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "A 74-year-old man stable for 3 years on buprenorphine for opioid use disorder is referred for skilled nursing after knee surgery. The admissions coordinator says the facility does not accept residents who take this medicine. He needs daily physical therapy and has no other medical barrier. What is the most appropriate response?",
    "options": {
      "A": "Agree to taper his buprenorphine over a week before transfer so that the facility will accept him",
      "B": "Substitute a short course of full agonist opioids in place of buprenorphine",
      "C": "Redirect the referral to a facility attached to an opioid treatment program",
      "D": "Explain that disability protections apply and help the facility plan his care"
    },
    "answer": "D",
    "explanation": "Refusing admission because of medication for opioid use disorder generally conflicts with federal disability protections, and the facility can be supported with prescriber arrangements and a pain plan. Tapering to gain admission invites relapse and overdose. Replacing buprenorphine destabilizes recovery. Redirecting him to a program-linked facility accepts the refusal, narrows his options, and delays rehabilitation without need.",
    "id": 307
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "A nursing home quality team reviews 40 charts and finds that many residents, most aged over 85, have pain scores of 7 or higher recorded with no documented response or reassessment. Evening and night staff also report that they cannot reliably reach prescribers after hours. Which intervention is most likely to improve care?",
    "options": {
      "A": "Provide an annual lecture on pain assessment for all licensed nurses",
      "B": "Adopt a protocol linking high scores to actions, timed reassessment, and reliable after-hours prescriber access",
      "C": "Remove numerical pain scoring from the chart and rely on the experienced impressions of staff instead",
      "D": "Order an extended-release opioid for every resident with a high pain score"
    },
    "answer": "B",
    "explanation": "The gap is between measurement and action, so a protocol linking scores to responses, reassessment times, and reliable prescriber access addresses it. A yearly lecture rarely changes practice by itself and does nothing about after-hours access. Dropping scoring hides the problem. Blanket extended-release opioids ignore mechanism, opioid tolerance, and safety, and they would harm frail residents.",
    "id": 308
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "An 85-year-old man is going home after hospitalization for heart failure with a new acute kidney injury. His admission list included naproxen twice daily for knee pain, which was stopped on the ward. His daughter says that he keeps many old bottles at home. Which discharge instruction best protects him?",
    "options": {
      "A": "List the new medicines and doses so that the written instructions stay short and clear",
      "B": "Advise him to resume naproxen at half the dose once he feels better",
      "C": "State that naproxen is stopped, explain why, and give a topical alternative",
      "D": "Tell him to ask his pharmacist about pain medicines if the knee hurts"
    },
    "answer": "C",
    "explanation": "Naming the stopped drug, the reason, and a safer option such as topical diclofenac or scheduled acetaminophen prevents him restarting it from his cabinet. Listing only new drugs leaves naproxen in use. Restarting at half dose still threatens kidneys and worsens heart failure. Vague advice to ask later does not stop the hazard.",
    "id": 309
  },
  {
    "domain": "care_settings",
    "chapter": 31,
    "question": "A 78-year-old homebound woman with advanced arthritis and breast cancer lives at home with her adult grandson. The nurse finds her opioid tablet count is 30 short, and she says she has been in pain all week. She looks away when asked who gives her medicines. What is the most appropriate step?",
    "options": {
      "A": "Speak with her privately, secure the medicines, and report suspected mistreatment",
      "B": "Refill early without question so that her pain can be treated right away",
      "C": "Stop her opioid therapy because tablets have gone missing and home safety is uncertain",
      "D": "Confront the grandson in her presence and demand that he return the pills"
    },
    "answer": "A",
    "explanation": "Missing tablets, untreated pain, and hesitancy suggest diversion and possible elder mistreatment, so a private conversation, secure dispensing, continued pain care, and reporting to adult protective services are appropriate. Refilling without inquiry feeds diversion. Stopping opioids punishes the patient. A public confrontation may endanger her and destroy trust.",
    "id": 310
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "An 82-year-old man with mild Alzheimer disease has painful knee osteoarthritis and declines a joint injection his son wants him to have. He can explain the procedure, its risks, the alternative of continued exercise, and why he prefers to wait. He is consistent over 2 visits. What is the most appropriate action?",
    "options": {
      "A": "Proceed with the injection because his son holds the health care proxy and favors it",
      "B": "Respect his refusal, offer other pain measures, and revisit the decision at a later visit",
      "C": "Ask a court to appoint a guardian since he has a dementia diagnosis",
      "D": "Ask the son to decide, since mild dementia limits complex medical choices"
    },
    "answer": "B",
    "explanation": "He shows understanding, appreciation, reasoning, and a consistent choice, so he has capacity for this decision and his refusal stands while other care continues. A proxy does not act while the patient has capacity. A dementia diagnosis alone does not justify guardianship. Deferring to the son assumes that mild dementia removes capacity, which his clear reasoning shows is not so.",
    "id": 311
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "A 90-year-old woman with advanced dementia has a painful pressure injury. She has no advance directive, and her daughter, the lawful surrogate, says her mother always told family she wanted comfort even if she slept more. The team proposes a low scheduled opioid dose. Which standard is the daughter applying?",
    "options": {
      "A": "Substituted judgment, based on the values the patient had expressed",
      "B": "Best interest, based on an outside observer's view of what benefits the average patient",
      "C": "Therapeutic privilege, allowing information to be withheld from family",
      "D": "Implied consent, which applies to emergencies without any surrogate"
    },
    "answer": "A",
    "explanation": "Deciding as the patient would, using her earlier statements, is substituted judgment. The best-interest standard applies when the patient's wishes are unknown, and hers were voiced. Therapeutic privilege concerns withholding information from a patient and is not a surrogate standard. Implied consent covers emergencies when no one can be reached, which is not the case here.",
    "id": 312
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "A 74-year-old woman with limited English proficiency comes to clinic for severe back pain after a recent fall at home. Her 15-year-old grandson offers to interpret the discussion about starting an opioid, its risks, and her past medicines. She nods often but seems unsure. What is the most appropriate approach?",
    "options": {
      "A": "Let the grandson interpret because she trusts him, he knows her habits, and it saves time",
      "B": "Give her an English consent form to sign after a brief demonstration",
      "C": "Arrange a qualified medical interpreter by video or telephone and confirm her understanding with teach-back",
      "D": "Postpone all pain treatment until an adult relative can attend a visit"
    },
    "answer": "C",
    "explanation": "Federal civil rights rules call for qualified interpreters at no cost, and teach-back confirms understanding of risk. A minor relative may omit or distort sensitive information. A form in a language she cannot read gives no real consent. Delaying all treatment leaves severe pain untreated when an interpreter is readily obtainable by telephone or video.",
    "id": 313
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "A 77-year-old man has taken oxycodone for 8 years for spinal pain. He is now at a dose of 120 morphine milligram equivalents daily, has fallen twice this year, and reports little functional benefit. He is frightened of any change and has no signs of addiction. Which plan is most appropriate?",
    "options": {
      "A": "Stop the oxycodone today because his dose now exceeds the recommended threshold for older adults",
      "B": "Cut the dose in half this week and refer him if withdrawal occurs",
      "C": "Discharge him from the practice and give a list of pain clinics",
      "D": "Discuss risks and goals, add other therapies, and begin a slow shared taper"
    },
    "answer": "D",
    "explanation": "A gradual, collaborative taper with added nonopioid and rehabilitative care reduces fall risk without provoking crisis. Stopping abruptly risks withdrawal, uncontrolled pain, and suicide, and guideline thresholds are not mandates to stop. Halving the dose in a week is far too fast. Discharging him is abandonment and leaves him unsafe.",
    "id": 314
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "A yearly quality review in a busy urban emergency department shows that patients over 75 who speak limited English wait nearly twice as long for a first analgesic after hip fracture as English speakers do. Staff believe they treat everyone equally. Which response is most likely to close the gap?",
    "options": {
      "A": "Standardize triage pain protocols with interpreter access and track times by group",
      "B": "Remind all staff at a department meeting that they should avoid being biased toward any patient",
      "C": "Ask families of those patients to request medication when they are worried",
      "D": "Give translated pain information sheets to patients at discharge"
    },
    "answer": "A",
    "explanation": "Structured protocols, ready interpreters, and measurement by group change the process that produces the delay. A reminder alone rarely changes outcomes. Relying on families shifts responsibility and fails patients who come alone. Translated discharge sheets help later care but arrive long after the delay in the first analgesic.",
    "id": 315
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "An 80-year-old man's daughter calls asking the clinic nurse to crush his analgesic into applesauce without telling him, because he refuses to take it. He has mild cognitive impairment, can discuss his reasons, and says the pills upset his stomach. What should the clinician do first in response to this request?",
    "options": {
      "A": "Hide the medicine in his food, since his daughter is involved in his care and requests it",
      "B": "Explore his concern, assess capacity, and offer a tolerable alternative",
      "C": "Switch to a patch applied while he sleeps so that he need not swallow pills",
      "D": "Document refusal and remove all analgesic options from the care plan"
    },
    "answer": "B",
    "explanation": "He gives a reason and may well have capacity, so the clinician should address stomach upset, assess the decision, and offer another drug or form. Covert medication of a person who can decide violates consent. A patch placed while he sleeps is still covert medication. Removing all options abandons him without solving the problem he described.",
    "id": 316
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "A family physician plans to continue oxycodone for a 72-year-old woman with severe osteoarthritis who is not a surgical candidate. Function has improved, and risk screening is low. She asks why the clinic now checks the state monitoring database and asks her to sign an agreement. Which explanation is best?",
    "options": {
      "A": "These steps are required because the clinic has some concern that she may be misusing her medicine",
      "B": "The agreement removes the clinic's duty to monitor or reassess her therapy",
      "C": "The database replaces the need to ask about other drugs she takes at home",
      "D": "They are routine safety steps that protect her and support the shared plan"
    },
    "answer": "D",
    "explanation": "Routine database review and a plain treatment agreement applied to all patients support safety, shared goals, and lawful prescribing without accusing anyone. Framing them as suspicion damages trust and is inaccurate. An agreement never removes the duty to reassess. The database does not capture over-the-counter drugs, supplements, alcohol, or all sources.",
    "id": 317
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "An 85-year-old man with metastatic cancer says, \"I wish you would give me something to end this.\" He is in severe pain, sleeps poorly, and feels he is a burden to his wife. He has capacity, and his state does not authorize medical aid in dying. Which response is most appropriate?",
    "options": {
      "A": "Explain that the law does not permit such requests and move on to other concerns",
      "B": "Document the statement and ask him to raise it at the next month's visit",
      "C": "Increase his opioid sharply so that he sleeps and stops asking",
      "D": "Explore his suffering, assess suicide risk and access to means, and promptly intensify symptom care"
    },
    "answer": "D",
    "explanation": "Such a statement calls for a calm exploration of pain, mood, and burden, a direct suicide risk assessment including access to means, and prompt palliative treatment. Shutting down the topic isolates him. Giving opioids to cause sleep without assessment is unsafe and outside accepted intent. Deferring a month ignores an urgent risk.",
    "id": 318
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "A home care nurse finds that an 89-year-old woman's opioid tablets are disappearing faster than prescribed while she remains in pain. Her son, who manages the medicines, becomes angry when asked about them. She now appears frightened and has new bruises on her forearms. What is the nurse's most appropriate action?",
    "options": {
      "A": "Wait for clear proof of theft before telling anyone about the concerns",
      "B": "Ask the son to sign a written agreement promising to give every dose correctly and keep a log",
      "C": "Secure her safety, involve the clinician, and report suspicion to protective services",
      "D": "Stop delivering opioids to the home until the family resolves its dispute"
    },
    "answer": "C",
    "explanation": "Missing tablets, untreated pain, fear, and bruises create reasonable suspicion of mistreatment, which is enough to report and to protect her while care continues. Waiting for proof leaves her in danger. An agreement with a possible perpetrator offers no protection. Withholding opioids punishes the patient and leaves her suffering.",
    "id": 319
  },
  {
    "domain": "care_settings",
    "chapter": 32,
    "question": "A 79-year-old woman with chronic pain has been stable and functioning well on low-dose hydrocodone for years. Her physician is retiring, and a new clinician at the practice says that he does not prescribe opioids. She has 3 days of medicine left. What is the most appropriate step for the practice?",
    "options": {
      "A": "Tell her to visit the emergency department for further prescriptions when her tablets run out",
      "B": "Provide a safe bridge prescription and arrange continuity with a willing prescriber",
      "C": "Refill nothing until she completes a new pain clinic evaluation in 3 months",
      "D": "Refill a half dose once and advise her to taper off over 3 days"
    },
    "answer": "B",
    "explanation": "The practice has a duty not to abandon her, so it should bridge therapy safely and transfer care to a willing clinician with reassessment. Sending her to emergency care is not continuity. A 3-month wait causes withdrawal and crisis. A single half-dose refill with a rapid taper forces her off a helpful therapy and risks withdrawal and lost function.",
    "id": 320
  }
];
