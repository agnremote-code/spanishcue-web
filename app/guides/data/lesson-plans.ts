import type { TeachingGuide } from "./types";

/**
 * Fase 7 (Ale, 2026-12-01): five English pages for teacher searches, one keyword each. Every page
 * links to its class (relatedHref + relatedLessonIds) and to the 24-hour pass (passCta).
 */
const common = {
  pillar: "teach-spanish" as const,
  publishedAt: "2026-12-01",
  passCta: true,
};

export const lessonPlanGuides: TeachingGuide[] = [
  {
    ...common,
    cluster: "methodology",
    slug: "ready-to-use-spanish-lesson-plans",
    title: "Ready-to-Use Spanish Lesson Plans: What a Complete Class Should Include",
    description:
      "What makes a Spanish lesson plan truly ready to use: one clear outcome, a short warm-up, grammar with examples, audio, graded practice and a speaking task you can run without extra prep.",
    eyebrow: "LESSON PLANS",
    readingTime: "7 min",
    keywords: ["ready-to-use Spanish lesson plans", "Spanish lesson plans", "complete Spanish lessons for teachers"],
    relatedHref: "/gramatica/indefinido-e-imperfecto",
    relatedLabel: "Open the preterite vs imperfect class",
    relatedLessonIds: [350],
    relatedGuideSlugs: ["how-to-teach-spanish-online"],
    sections: [
      {
        heading: "Ready to use means you can teach it in the next ten minutes",
        paragraphs: [
          "Many downloads called lesson plans are really worksheets: a page of gap-fill sentences with no beginning, no explanation and no way to get students talking. A ready-to-use plan is different. You can open it a few minutes before class, skim the sequence and teach it from start to finish without building slides, recording audio or inventing a final task.",
          "The test is simple. If you still need to prepare something before the class works, the plan is not finished yet.",
        ],
      },
      {
        heading: "The six parts of a complete Spanish class",
        bullets: [
          "One communicative outcome stated in plain words, such as telling a story about something that went wrong.",
          "A short warm-up that activates what students already know and makes the topic personal.",
          "A clear grammar explanation with model sentences, not a wall of rules.",
          "Native audio so students hear the structure in context before they produce it.",
          "Practice that moves from controlled to freer, with answers for the teacher.",
          "A closing speaking task where students use the language for something that matters to them.",
        ],
      },
      {
        heading: "Sequence matters more than quantity",
        paragraphs: [
          "A good plan does not try to cover everything about a structure. The preterite and imperfect, for example, become manageable when the class focuses on one decision: background versus events. Students first describe the scene, then narrate what happened, then tell their own story.",
          "That progression gives the teacher a natural rhythm for a 45 to 60 minute lesson and gives students a reason to use each form.",
        ],
      },
      {
        heading: "How to adapt a ready-made plan without rebuilding it",
        paragraphs: [
          "Keep the structure and change the examples. Swap the story in the warm-up for one from your own life, choose the practice items that fit your group and shorten or extend the final speaking task. The sequence stays intact, so the lesson still works.",
          "If your students are online, share the screen with the explanation and keep the practice visible while they speak. If they are in a classroom, project the same material and use pairs for the final task.",
        ],
      },
      {
        heading: "Try one complete class before you decide",
        paragraphs: [
          "The best way to judge a lesson library is to teach one class from it. The preterite vs imperfect class linked below follows the full sequence described here: scene, events, practice and a final story. If it saves you preparation time, the rest of the library follows the same format.",
        ],
      },
    ],
  },
  {
    ...common,
    cluster: "conversation",
    slug: "spanish-conversation-activities-for-adults",
    title: "Spanish Conversation Activities for Adults That Go Beyond Small Talk",
    description:
      "Conversation activities that work with adult Spanish learners: roleplays with real stakes, problem-solving tasks, workplace scenarios and debates, with level-appropriate support.",
    eyebrow: "CONVERSATION · ADULTS",
    readingTime: "7 min",
    keywords: ["Spanish conversation activities for adults", "adult Spanish speaking activities", "Spanish roleplays for adults"],
    relatedHref: "/hr-crisis",
    relatedLabel: "Open the HR Crisis conversation class",
    relatedLessonIds: [258, 247],
    relatedGuideSlugs: ["how-to-teach-spanish-online"],
    sections: [
      {
        heading: "Adults need a reason to talk, not a list of questions",
        paragraphs: [
          "Adult learners are often polite, careful and quick to notice when an activity feels childish. A list of personal questions can work for ten minutes, but conversation becomes sustained when there is a problem to solve, a decision to make or a role to defend.",
          "The most reliable adult activities give students a situation with some tension and a clear outcome: agree on a plan, solve a complaint, choose a candidate or rescue a project.",
        ],
      },
      {
        heading: "Activity types that work with adult groups and one-to-one",
        bullets: [
          "Workplace roleplays: a team meeting, a difficult client, a schedule that does not work.",
          "Problem-solving scenarios: a cancelled flight, a restaurant that gets every order wrong, a lost suitcase.",
          "Decision tasks: rank options, defend your choice, reach a compromise.",
          "Opinion debates with sentence starters for agreeing, disagreeing and conceding.",
          "Story-building: each person adds an event and the group explains what went wrong.",
        ],
      },
      {
        heading: "Support the language without killing the conversation",
        paragraphs: [
          "Give students the expressions they need before the task, not during it. A short box of useful phrases, two model exchanges and a clear role card let a B1 student speak for fifteen minutes instead of stopping every sentence to ask for a word.",
          "Correct after the task. Note recurring errors while students talk, then spend a few minutes on the three that matter most.",
        ],
      },
      {
        heading: "Adjust the same scenario for different levels",
        paragraphs: [
          "One scenario can serve several levels. Beginners follow a scripted exchange with choices; intermediate students improvise with a role card; advanced students negotiate, persuade and handle unexpected complications. The situation stays the same, the demands change.",
        ],
      },
      {
        heading: "A ready-made adult conversation class",
        paragraphs: [
          "The HR Crisis class linked below puts students inside a company in chaos, in six missions in a 3D office: job interviews, complaints, payroll errors, a restructuring, meetings with management and a final crisis. It runs as a complete class, so you can use it tomorrow without preparation.",
        ],
      },
    ],
  },
  {
    ...common,
    cluster: "methodology",
    slug: "no-prep-spanish-lessons",
    title: "No-Prep Spanish Lessons: How to Teach a Strong Class With Zero Preparation",
    description:
      "How to run Spanish lessons with no preparation time: what a no-prep class needs, routines that make it work, and how to keep quality high when you have back-to-back students.",
    eyebrow: "NO PREP",
    readingTime: "6 min",
    keywords: ["no prep Spanish lessons", "no prep Spanish activities", "Spanish lessons without preparation"],
    relatedHref: "/gramatica/presente-con-cambio-vocalico",
    relatedLabel: "Open the stem-changing present class",
    relatedLessonIds: [320],
    relatedGuideSlugs: ["how-to-teach-spanish-online"],
    sections: [
      {
        heading: "No prep does not mean no plan",
        paragraphs: [
          "Teachers with back-to-back classes rarely have time to prepare each one from scratch. A no-prep lesson is not improvisation: it is a class where someone else already did the preparation, so you can focus on the students in front of you.",
          "The material must be complete enough that you only need to open it, read the objective and start.",
        ],
      },
      {
        heading: "What a no-prep Spanish lesson has to include",
        bullets: [
          "A single, clear objective you can explain in one sentence.",
          "Explanation and examples ready to show on screen.",
          "Audio already recorded, so you do not have to model every sentence yourself.",
          "Exercises with answers, so you can correct on the spot.",
          "A final speaking task with instructions students understand on their own.",
        ],
      },
      {
        heading: "Routines that make no-prep classes run smoothly",
        paragraphs: [
          "Start every class the same way: two minutes of personal warm-up, then the objective. Students learn the rhythm and you lose less time on transitions.",
          "Keep a short note per student with the last topic and two recurring errors. That note, not extra preparation, is what makes a ready-made class feel personal.",
        ],
      },
      {
        heading: "Keep quality high when you reuse material",
        paragraphs: [
          "Reusing a class with different students is not a shortcut, it is how experienced teachers work. Change the warm-up questions, choose a different set of practice items and adapt the final task to each learner's interests. The core sequence stays the same and keeps working.",
        ],
      },
      {
        heading: "Try a no-prep class today",
        paragraphs: [
          "The stem-changing present class linked below (querer, poder, pedir) includes explanation, audio, practice and a final task. Open it, read the objective and teach it, with no preparation.",
        ],
      },
    ],
  },
  {
    ...common,
    cluster: "methodology",
    slug: "spanish-substitute-teacher-plans",
    title: "Spanish Substitute Teacher Plans That Work Even If the Sub Doesn't Speak Spanish",
    description:
      "How to leave Spanish substitute plans that run on their own: self-explanatory tasks, clear instructions, answer keys and a complete class students can follow with any substitute.",
    eyebrow: "SUB PLANS",
    readingTime: "6 min",
    keywords: ["Spanish substitute teacher plans", "Spanish sub plans", "emergency Spanish lesson plans"],
    relatedHref: "/vuelo-cancelado",
    relatedLabel: "Open the Cancelled Flight conversation class",
    relatedLessonIds: [244],
    relatedGuideSlugs: ["how-to-teach-spanish-online"],
    sections: [
      {
        heading: "Write the plan for someone who may not know Spanish",
        paragraphs: [
          "The person covering your class may be a substitute who has never taught Spanish. The plan has to work anyway. That means every instruction is written for the substitute in plain language, every task can be checked with an answer key and nothing depends on the teacher's own explanation.",
        ],
      },
      {
        heading: "What a good Spanish sub plan contains",
        bullets: [
          "A one-paragraph overview: topic, level, timing and what students should finish.",
          "A class that students can follow on screen, with its own explanations and audio.",
          "Tasks with clear outputs that can be collected, such as a written dialogue or a completed worksheet.",
          "Answer keys or examples of good answers.",
          "A backup activity for students who finish early.",
        ],
      },
      {
        heading: "Choose activities that run themselves",
        paragraphs: [
          "Scenario-based classes work well for substitutes because the situation carries the lesson. Students read the problem, listen to the characters, complete the tasks and produce a final dialogue. The substitute only has to manage time and collect the work.",
          "Avoid plans that introduce a new grammar point from zero. Use the day for practice, review or a conversation task built on what students already know.",
        ],
      },
      {
        heading: "Keep one emergency plan ready at all times",
        paragraphs: [
          "Absences are rarely planned. Keep one complete class saved where your school or a colleague can find it, with the instructions on top. When you need it, you send one link instead of writing a plan while sick.",
        ],
      },
      {
        heading: "A complete class you can leave for a substitute",
        paragraphs: [
          "The Cancelled Flight class linked below spends a whole night in a 3D airport: students check in, complain, negotiate and help other passengers, with native audio and tasks at every level. The substitute projects it, keeps time and collects the final dialogues.",
        ],
      },
    ],
  },
  {
    ...common,
    cluster: "methodology",
    slug: "spanish-teaching-materials-for-online-tutors",
    title: "Spanish Teaching Materials for Online Tutors: What to Use in One-to-One Classes",
    description:
      "Which Spanish teaching materials work best for online one-to-one tutoring: a placement class, screen-friendly lessons, audio, interactive practice and conversation tasks you can reuse.",
    eyebrow: "ONLINE TUTORS",
    readingTime: "7 min",
    keywords: ["Spanish teaching materials for online tutors", "online Spanish tutor materials", "materials for Spanish tutors"],
    relatedHref: "/clase-de-nivelacion",
    relatedLabel: "Open the placement class",
    relatedLessonIds: [262],
    relatedGuideSlugs: ["how-to-teach-spanish-online"],
    sections: [
      {
        heading: "Online tutoring needs different materials than a classroom",
        paragraphs: [
          "Printed textbooks and PDF worksheets were designed for paper. In a one-to-one video class they force you to scroll, zoom and switch windows while the student waits. Materials for online tutors should be built for the screen: readable at a glance, with audio inside the lesson and practice the student can answer while you watch.",
        ],
      },
      {
        heading: "Start every new student with a placement class",
        paragraphs: [
          "The first lesson decides whether a trial student books again. A structured placement class lets you hear the student speak at several levels, spot the gaps that matter and propose a plan at the end of the session. It turns a trial lesson into a clear diagnosis instead of a friendly chat.",
        ],
      },
      {
        heading: "The core kit for an online Spanish tutor",
        bullets: [
          "A placement class for trial lessons.",
          "Grammar lessons organized by level, each with explanation, audio and practice.",
          "Conversation scenarios that work one-to-one, where you can play the other role.",
          "Homework the student can do between classes, with automatic correction if possible.",
          "A simple record of what each student studied and where they struggle.",
        ],
      },
      {
        heading: "Reuse materials across students without repeating yourself",
        paragraphs: [
          "Most tutors teach the same twenty topics again and again. The efficient approach is a library of complete lessons you reuse, personalizing the warm-up, examples and final task for each student. You spend your time on the student, not on rebuilding the same explanation of ser and estar every week.",
        ],
      },
      {
        heading: "Use the placement class in your next trial lesson",
        paragraphs: [
          "The placement class linked below is built for a first online lesson: you get to know the student, check pronunciation with native audio, talk about the Spanish-speaking world with guided phrases and close with a plan and a lesson frequency, all saved in the student's record.",
        ],
      },
    ],
  },
];
