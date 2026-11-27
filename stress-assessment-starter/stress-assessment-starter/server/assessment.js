// Demo content only. Replace this data later; the app reads it dynamically.
const standardOptions = [
  { value: "A", label: "Almost always true" },
  { value: "B", label: "Often true" },
  { value: "C", label: "Seldom true" },
  { value: "D", label: "Almost never true" }
];

const questions = {
  2: [
    "When I can't do something my way, I simply adjust to do it the easiest way.",
    "I get upset when someone in front of me drives fast.",
    "It bothers me when my plans depend on the actions of others.",
    "Whenever possible, I tend to avoid large crowds.",
    "I am comfortable having to stand in long lines.",
    "Arguments upset my spouse.",
    "When my plans don't flow smoothly, I become okay.",
    "I require a lot of rooms to live and work in.",
    "When I am busy at some task, ...",
    "I believe that all good things are worth waiting for."
  ],
  3: [
    "Find yourself with insufficient time to complete your work?",
    "Become confused and unable to think clearly because too many things are happening at once?",
    "Wish you had help to get everything done?",
    "Feel that people around you expect too much from you?",
    "Feel overwhelmed by the demands placed upon you?",
    "Find your work infringing upon your leisure hours?",
    "Feel depressed when you consider all the tasks needing your attention?",
    "See no end to the excessive demands placed upon you?",
    "Have to skip a meal so that you can get work completed?",
    "Feel that you have too much responsibility?"
  ],
  4: [
    "I have trouble paying attention during lectures that last over 20 minutes.",
    "When I know I will have to wait for someone, I usually bring something to keep me busy.",
    "I dislike repetitive tasks; I would rather work on something different every time.",
    "I get anxious when I don't have anything to keep me busy.",
    "I relax best by keeping busy.",
    "Moving away from family and friends is very undesirable for me.",
    "I find it difficult to throw away old clothes, furniture and other mementos.",
    "I get homesick when I'm in a new place for even a short time.",
    "I hate to be alone.",
    "I make it a point to belong to some social group."
  ],
  5: [
    "When I face a difficult task, I try my best and will usually succeed.",
    "I am at ease when I am around members of the opposite sex.",
    "I feel that I have a lot of things going in my favour.",
    "I have a very high degree of confidence in my own abilities.",
    "I prefer to be in control of my own life rather than have someone else make decisions for me.",
    "I am comfortable and at ease around my superiors.",
    "I am often overly self-conscious or shy when among strangers.",
    "Whenever something goes wrong, I tend to blame myself.",
    "When I don't succeed, I tend to let it depress me more than I should.",
    "I often feel that I cannot help others."
  ],
  6: [
    "I hate to wait in lines.",
    "I often find myself racing against the clock to save time.",
    "I become upset if I think something is taking too long.",
    "When under pressure I tend to lose my temper.",
    "My friends tell me that I tend to get irritated easily.",
    "I seldom like to do anything unless I can make it competitive.",
    "When something needs to be done, I'm the first to begin even though details may need work.",
    "When I make a mistake, it is usually because I rushed without enough thought and planning.",
    "Whenever possible I try to do two things at once.",
    "I feel guilty when I am not actively working on something."
  ],
  7: [
    "I imagine the worst possible things happening as a result of a crisis that made me anxious.",
    "I try to resolve a problem immediately because otherwise I will worry about it later.",
    "I relive a crisis in my mind even after it is over and resolved.",
    "I can picture a crisis clearly in my mind as long as a week after it is over.",
    "I can feel my heart pounding in my chest.",
    "I feel my stomach sinking and my mouth getting dry.",
    "I notice that I sweat profusely.",
    "I notice my hands and fingers trembling.",
    "I have difficulty speaking.",
    "I can feel my muscles tensing up."
  ]
};

const scoreKeys = {
  2: { default: { A:1, B:3, C:2, D:1 }, overrides: { 1:{A:1,B:2,C:3,D:1}, 10:{A:1,B:2,C:3,D:1} } },
  3: { default: { A:1, B:3, C:2, D:1 } },
  4: { default: { A:1, B:3, C:2, D:1 } },
  5: { default: { A:2, B:2, C:2, D:1 }, overrides: Object.fromEntries([1,2,3,4,5,6].map(n => [n,{A:1,B:2,C:3,D:1}])) },
  6: { default: { A:2, B:3, C:2, D:1 } },
  7: { default: { A:2, B:3, C:2, D:1 } }
};

const lifeEvents = [
  { id:"relative-death", label:"Death of any relative", points:100 },
  { id:"divorce", label:"Divorce", points:73 },
  { id:"separation", label:"Marital separation", points:65 },
  { id:"close-family-death", label:"Death of a close family member", points:63 },
  { id:"injury", label:"Personal injury or illness", points:53 },
  { id:"marriage", label:"Marriage", points:50 },
  { id:"family-health", label:"Change in a family member's health", points:44 },
  { id:"financial-change", label:"Change in financial status", points:38 },
  { id:"work-change", label:"Change in work responsibilities", points:29 },
  { id:"school", label:"Starting or finishing school", points:26 },
  { id:"living-change", label:"Change in living conditions", points:25 },
  { id:"work-hours", label:"Change in work hours or conditions", points:20 },
  { id:"residence", label:"Change in residence", points:20 },
  { id:"sleep", label:"Change in sleeping habits", points:16 },
  { id:"eating", label:"Change in eating habits due to health", points:15 }
];

export const assessment = {
  title: "Stress Management Self-Assessment",
  intro: "Answer each item based on the time period or instructions shown. Your responses are used to calculate a score and provide general wellness guidance.",
  disclaimer: "This is a wellness self-assessment, not a medical diagnosis. You can skip the assessment and should seek qualified support if you need personal help.",
  exercises: [
    {
      id:1, name:"Exercise 1 — Life Events", type:"life-events",
      instructions:"Select Yes for each event that occurred during the past 12 months. Selected point values are added together.",
      events: lifeEvents,
      norm: [{min:0,max:150,label:"Low vulnerability"},{min:151,max:299,label:"Moderate vulnerability"},{min:300,max:null,label:"High vulnerability"}],
      interpretation:"This score summarizes the life-event points you selected. It does not predict illness or diagnose a condition."
    },
    ...[2,3,4,5,6,7].map(id => ({
      id, name:`Exercise ${id}`, type:"questions",
      instructions:"Choose the response that best describes how you usually feel or behave.",
      options: standardOptions,
      questions: questions[id].map((text,index)=>({id:index+1,text})),
      scoring: scoreKeys[id],
      norm: [{min:0,max:19,label:"Low vulnerability"},{min:20,max:25,label:"Moderate vulnerability"},{min:26,max:null,label:"High vulnerability"}],
      interpretation:"This is a general interpretation based on the configured sample norm. Replace it with the approved interpretation for your final assessment."
    }))
  ]
};

export function publicAssessment() {
  // Do not send scoring keys to the browser.
  return {
    title: assessment.title,
    intro: assessment.intro,
    disclaimer: assessment.disclaimer,
    exercises: assessment.exercises.map(({ scoring, ...exercise }) => exercise)
  };
}
