// AgentForge Academy — content graph
// Built from AI Training Modules 1-3. Optimized for ADHD-friendly micro-learning.
// Lesson types: 'micro' | 'quiz' | 'flip' | 'prompt' | 'checklist' | 'note'

window.ACADEMY = {
  meta: {
    title: "AgentForge Academy",
    tagline: "Level up your AI operator skills, mission by mission.",
    version: "1.0.0",
    xpPerLevel: 250,
  },

  modules: [
    // ============================================================
    //  MODULE 1 — THE FOUNDATION
    // ============================================================
    {
      id: "m1",
      title: "The Foundation",
      subtitle: "Frameworks for professional AI use",
      color: "arcane",
      icon: "⚡",
      unlockedByDefault: true,
      quests: [
        {
          id: "m1-q1",
          title: "AI in the Workplace",
          icon: "🌐",
          xp: 30,
          intro: "AI is now infrastructure. 86% of businesses use it. 39% of key skills must change by 2030. Your edge = judgment + oversight.",
          lessons: [
            { type: "micro", title: "The shift", body: "34% of workplace tasks are now automated. Only 33% remain human-only. The rest are hybrid — you + AI in a loop." },
            { type: "micro", title: "New productivity mindset", body: "Smart delegation. Editor's mindset. AI does the first draft; you own the strategy, ethics, and final call." },
            { type: "quiz",
              question: "What best captures the modern productivity mindset with AI?",
              options: [
                "Do more tasks per hour than you did before",
                "Delegate routine work to AI; spend saved time on judgment",
                "Trust the AI output and move on",
                "Replace juniors with AI to cut costs",
              ],
              answer: 1,
              feedback: {
                correct: "Exactly. Speed matters, but oversight matters more.",
                wrong: "The point isn't more output — it's higher-order thinking on the work only you can do."
              }
            },
            { type: "flip", title: "AI limits you must remember", front: "Two hidden risks in every model.", back: "1) Learned biases (from training data). 2) Hallucinations (confident but wrong)." },
            { type: "micro", title: "Automation vs Augmentation vs Elimination", body: "Automate: routine, mechanical work. Augment: multi-step workflows sped up by AI. Eliminate: work that adds no value." },
            { type: "quiz",
              question: "You use AI to draft emails, then edit them yourself. This is:",
              options: ["Automation", "Augmentation", "Elimination", "Delegation"],
              answer: 1,
              feedback: {
                correct: "Right — you stay in the loop; AI accelerates a step.",
                wrong: "Augmentation. Automation removes humans entirely; augmentation keeps you at the wheel."
              }
            },
          ],
        },

        {
          id: "m1-q2",
          title: "The 6-Step Framework",
          icon: "🧭",
          xp: 40,
          intro: "Without structure, prompting is trial and error. This framework is your operating system for every AI task.",
          lessons: [
            { type: "micro", title: "Why a framework?", body: "You'll plan strategically, communicate clearly, and evaluate responsibly. Without it: wasted time, inconsistent results, hidden risk." },
            { type: "note", title: "The 6 Steps", body: "1. Clarify the task\n2. Assess & choose the right tool\n3. Communicate with AI (prompt)\n4. Ensure responsible & ethical use\n5. Assess the results\n6. Refine output, reuse input" },
            { type: "quiz",
              question: "Alex used a phone chatbot for event brainstorming without checking if it was the right tool. Which step did he skip?",
              options: ["Clarify the task", "Assess & choose the right tool", "Communicate with AI", "Refine the output"],
              answer: 1,
              feedback: {
                correct: "Yes — he assumed the default tool was best.",
                wrong: "He clarified the goal fine. The gap: he never evaluated whether that tool was fit for purpose."
              }
            },
            { type: "flip", title: "Delegating vs Owning", front: "What can you never delegate to AI?", back: "Responsibility. Strategy. Ethics. Final approval. AI proposes; you approve." },
          ],
        },

        {
          id: "m1-q3",
          title: "Clarify the Task (TFRC)",
          icon: "🎯",
          xp: 50,
          intro: "Most bad AI outputs are unclear-thinking problems, not AI problems. Think first, prompt second.",
          lessons: [
            { type: "note", title: "TFRC framework", body: "T — Task: what needs doing?\nF — Format: what should the output look like?\nR — Restrictions: what can't AI do?\nC — Criteria: how do you know it's ready?" },
            { type: "micro", title: "The 4 questions", body: "Who's the audience? What format? What's the goal? What constraints apply? If you can't answer these in a sentence, you're not ready to prompt." },
            { type: "quiz",
              question: "Which prompt shows better task clarity?",
              options: [
                "\"Summarize this.\"",
                "\"5-bullet exec summary of the attached report, focusing on strategic risks, for senior leadership who won't read past bullet 3.\"",
              ],
              answer: 1,
              feedback: {
                correct: "Right. Audience, format, focus, and end-use all named.",
                wrong: "The second prompt gives AI context it can actually act on."
              }
            },
            { type: "prompt", title: "Try it", body: "Copy this template into any AI tool and adapt it:",
              template: "Task: [what you need]\nAudience: [who reads it]\nFormat: [structure, length]\nRestrictions: [what to avoid]\nCriteria: [what makes it 'done']"
            },
            { type: "build", title: "Build practice: TFRC prompt",
              brief: "Pick a real recurring task from YOUR work this week. Write a TFRC prompt for it. Every letter must be present with real content.",
              buildType: "prompt",
              rubric: [
                "T — Task is specific (not 'help me with X')",
                "F — Format is described (bullets, table, doc length)",
                "R — Restrictions name what to avoid or keep off-limits",
                "C — Criteria defines 'done' (what makes output ready to ship)",
                "Uses real details from your actual work — no placeholders",
              ],
              minLength: 200,
              placeholder: "TASK: [your real recurring task]\nFORMAT: ...\nRESTRICTIONS: ...\nCRITERIA: ..."
            },
            { type: "flip", title: "Stuck?", front: "You don't know how to define the task.", back: "Ask the AI: \"I need to do [X]. Before I start, ask me 3 questions to help me define this task better.\"" },
          ],
        },

        {
          id: "m1-q4",
          title: "Choose the Right Tool",
          icon: "🛠️",
          xp: 35,
          intro: "Not every tool fits every job. Choosing wrong wastes time and creates risk.",
          lessons: [
            { type: "micro", title: "The 4 evaluation dimensions", body: "1) Compliance & ethics. 2) Task complexity. 3) Ability to deliver. 4) Cost, volume, scalability." },
            { type: "flip", title: "3 ways pros discover tools", front: "How do professionals stay current?", back: "1) Ask AI to recommend AI. 2) Follow trusted newsletters (The Batch, MIT Tech Review). 3) Explore directories (FutureTools, Product Hunt)." },
            { type: "quiz",
              question: "You need to draft code. Which is generally strongest?",
              options: ["Claude", "ChatGPT", "Perplexity", "Canva"],
              answer: 0,
              feedback: {
                correct: "At the time of writing, Claude was noted as a top coding model.",
                wrong: "Rule of thumb from the module: Claude leads on coding; ChatGPT strong on general text; Perplexity for research."
              }
            },
            { type: "checklist", title: "Tool evaluation checklist", items: [
              "Ownership of outputs is clear (Terms of Service)",
              "Data control: can I delete, export, restrict use?",
              "Bias/fairness in typical outputs",
              "Output type matches what I need",
              "Responsiveness is acceptable",
              "Ease of use — no constant troubleshooting",
              "Cost justified by time saved",
              "Fits my team's collaboration workflow",
              "Approved by company policy",
            ]},
          ],
        },

        {
          id: "m1-q5",
          title: "Prompting: TRACI & CIO",
          icon: "💬",
          xp: 40,
          intro: "Step 1 clarifies for you. Step 3 transfers that clarity to AI in the tool's language.",
          lessons: [
            { type: "note", title: "TRACI", body: "T — Task (what to do)\nR — Role (who AI should be)\nA — Audience (who it's for)\nC — Create (format of output)\nI — Intent (why we're doing it)" },
            { type: "note", title: "CIO", body: "C — Context (background, purpose)\nI — Input (data, files, notes to work from)\nO — Output (exact shape of the final result)" },
            { type: "quiz",
              question: "Which prompt would produce a decision-ready result?",
              options: [
                "\"Write an email on a one-day delay.\"",
                "\"Write a short professional email to a client explaining a 1-day project delay. Tone: calm, solution-focused. 120 words max.\"",
              ],
              answer: 1,
              feedback: {
                correct: "Right — tone, length, audience, purpose all set.",
                wrong: "The second gives constraints AI needs to nail it first try."
              }
            },
            { type: "prompt", title: "Reusable TRACI template",
              body: "Save this for prompt engineering:",
              template: "TASK: [action]\nROLE: You are a [role] with [years] of experience in [domain].\nAUDIENCE: [readers, their expertise]\nCREATE: [format, length, structure]\nINTENT: This will be used to [outcome]."
            },
          ],
        },

        {
          id: "m1-q6",
          title: "Ethics & Responsibility",
          icon: "🛡️",
          xp: 35,
          intro: "Delegating the task does not delegate responsibility. Every prompt carries legal and reputational weight.",
          lessons: [
            { type: "micro", title: "5 key risks", body: "Data exposure. Intellectual property. Bias & unfairness. Misinformation (hallucinations). Company policy violations." },
            { type: "flip", title: "Regional AI laws to know", front: "3 major AI regulatory regions", back: "EU: AI Act + GDPR. US: Executive Order on Safe/Trustworthy AI. China: Generative AI Regulations." },
            { type: "quiz",
              question: "You paste confidential client financials into a public chatbot to summarize. What's the biggest risk?",
              options: [
                "Output might be too long",
                "Data may be stored and used to train the model, exposing it to others",
                "Chatbot will get confused",
                "You'll waste a few minutes",
              ],
              answer: 1,
              feedback: {
                correct: "Yes — public tools often store inputs; that's a real GDPR / confidentiality breach.",
                wrong: "The real risk is data leakage. Public tools may retain and reuse inputs."
              }
            },
            { type: "checklist", title: "Before you paste sensitive data", items: [
              "Is any PII, financials, or IP in the prompt?",
              "Is the tool approved by my org's AI policy?",
              "Have I anonymized what I can?",
              "Does the tool allow me to disable training-data usage?",
              "Would I be comfortable if this input became public?",
            ]},
          ],
        },

        {
          id: "m1-q7",
          title: "3 Lens Review & Refine",
          icon: "🔍",
          xp: 40,
          intro: "AI can sound confident even when wrong. Never ship the first draft. Review through 3 lenses.",
          lessons: [
            { type: "note", title: "The 3 Lens Review", body: "🧱 BLUEPRINT — Structure: does it look like what I asked for?\n🔬 MICROSCOPE — Accuracy: are the facts, data, references correct?\n🪞 MIRROR — Values: does this reflect our tone, ethics, inclusivity?" },
            { type: "quiz",
              question: "An AI-generated meeting summary sounds polished but is full of vague statements like 'Team made great progress.' Which lens flags this?",
              options: ["Blueprint (structure)", "Microscope (accuracy)", "Mirror (values)"],
              answer: 1,
              feedback: {
                correct: "Right — no verifiable specifics. The microscope catches missing accuracy.",
                wrong: "Structure looks fine (it's a bulleted list). But the microscope reveals it says nothing concrete."
              }
            },
            { type: "micro", title: "Refine + Reuse", body: "First output is rarely the last. Save winning prompts into a personal library. You'll build templates over time = compounding leverage." },
            { type: "flip", title: "System-building mindset", front: "One-off prompt vs system prompt", back: "One-off: solves today's task. System: becomes a reusable template, agent, or workflow you compound forever." },
          ],
        },

        {
          id: "m1-boss",
          title: "BOSS: The 6-Step Trial",
          icon: "👑",
          xp: 100,
          isBoss: true,
          intro: "Prove your mastery of the Foundation. 6 questions. Score 5+ to unlock Module 2.",
          lessons: [
            { type: "quiz",
              question: "Which is NOT one of the 6 steps of the framework?",
              options: ["Clarify the task", "Ensure ethical use", "Ship immediately", "Assess results"],
              answer: 2,
              feedback: { correct: "Right — you always review before shipping.", wrong: "You never skip the review step. That's why 'Ship immediately' is wrong." }
            },
            { type: "quiz",
              question: "TFRC stands for:",
              options: ["Task, Format, Restrictions, Criteria", "Task, Framework, Result, Confirm", "Tone, Focus, Rules, Content", "Time, File, Range, Cost"],
              answer: 0,
              feedback: { correct: "Correct.", wrong: "TFRC = Task, Format, Restrictions, Criteria." }
            },
            { type: "quiz",
              question: "In the 3 Lens Review, which lens checks for bias, inclusion, and privacy?",
              options: ["Blueprint", "Microscope", "Mirror", "Telescope"],
              answer: 2,
              feedback: { correct: "The Mirror reflects your values back.", wrong: "The Mirror lens is for values, bias, inclusion, and privacy." }
            },
            { type: "quiz",
              question: "AI predicts text based on ____, not understanding.",
              options: ["logic", "probability patterns", "truth verification", "user intent"],
              answer: 1,
              feedback: { correct: "That's why hallucinations happen.", wrong: "Probability patterns. That's why hallucinations happen — no ground-truth check." }
            },
            { type: "quiz",
              question: "What's the fastest way to make a difficult prompt clearer?",
              options: [
                "Try 10 variations and pick the best",
                "Ask AI to ask you 3 clarifying questions first",
                "Use a longer prompt",
                "Switch to a different tool",
              ],
              answer: 1,
              feedback: { correct: "Meta-prompting — powerful move.", wrong: "Ask AI to interview you first. It surfaces the questions you didn't know to answer." }
            },
            { type: "quiz",
              question: "Who is responsible if AI output causes harm?",
              options: ["The AI company", "The AI model", "The person who used and shipped it", "No one — AI is neutral"],
              answer: 2,
              feedback: { correct: "Always the human operator. That's you.", wrong: "You are. Responsibility never transfers to the tool." }
            },
          ],
        },
      ],
    },

    // ============================================================
    //  MODULE 2 — THE MISSIONS
    // ============================================================
    {
      id: "m2",
      title: "The Missions",
      subtitle: "8 hands-on ways to deploy AI at work",
      color: "plasma",
      icon: "🎯",
      quests: [
        {
          id: "m2-mission1",
          title: "Mission: Meeting Agendas",
          icon: "📋",
          xp: 35,
          intro: "A good agenda 3x meeting effectiveness. AI drafts; you own the priorities.",
          lessons: [
            { type: "micro", title: "4 ways AI helps", body: "1) Clarify the meeting's purpose. 2) Prioritize topics. 3) Structure with time blocks + owners. 4) Build reusable templates for recurring meetings." },
            { type: "prompt", title: "Reusable agenda prompt",
              body: "Adapt for any meeting:",
              template: "Create an agenda for a [X]-minute [meeting type] with [attendees].\nGoal: [outcome we need].\nInputs: [key context / email thread].\nInclude: time blocks, owners, decision points, and clear next steps.\nEnd with a 5-min action-item review."
            },
            { type: "quiz",
              question: "Best way to prompt when you know the outcome you want but not the topics?",
              options: [
                "Ask for a generic template",
                "Work backwards: give AI the outcome, ask what discussions get you there",
                "Copy last week's agenda",
                "List every topic you can think of",
              ],
              answer: 1,
              feedback: { correct: "Reverse-engineering the outcome — powerful.", wrong: "Give AI the destination and ask it to reverse-engineer the route." }
            },
          ],
        },

        {
          id: "m2-mission2",
          title: "Mission: Professional Emails",
          icon: "📧",
          xp: 35,
          intro: "3 modes: draft from scratch, refine a draft, or build a reusable template.",
          lessons: [
            { type: "micro", title: "5 things any email prompt needs", body: "1) Goal. 2) Audience. 3) Tone. 4) Length. 5) Action you want the reader to take." },
            { type: "prompt", title: "Refine-mode prompt",
              body: "When you already have a rough draft:",
              template: "Refine this email for [audience]. Make the tone [tone], keep it under [X] words, and strengthen the call to action. Preserve any specific data or names.\n\n---\n[paste your draft]"
            },
            { type: "quiz",
              question: "You need to send a delicate email about missed deadlines. Which is safest?",
              options: [
                "Let AI send it directly",
                "Draft with AI, then human review before sending",
                "Skip AI and hand-write it",
                "Ask AI to also send follow-ups automatically",
              ],
              answer: 1,
              feedback: { correct: "AI drafts, human reviews, human sends.", wrong: "Sensitive communication = human review always." }
            },
          ],
        },

        {
          id: "m2-mission3",
          title: "Mission: Generate Ideas",
          icon: "💡",
          xp: 35,
          intro: "AI is a brainstorming multiplier. But you filter — quantity from AI, quality from you.",
          lessons: [
            { type: "micro", title: "Diverge then converge", body: "Ask for 20 ideas across 4 categories. Then narrow: rate each 1-5 on feasibility × impact. You pick the top 3." },
            { type: "prompt", title: "Brainstorm prompt",
              body: "Great for any idea challenge:",
              template: "I need to solve [problem]. Give me 20 ideas grouped by [angle: cost, speed, novelty, risk].\nFor each, add a 1-line 'why this could work' and a 1-line 'risk to watch.'\nAt the end, rank the top 3 by feasibility × impact."
            },
            { type: "flip", title: "Trap to avoid", front: "First idea trap", back: "Never take AI's first response as the final list. Ask for a second batch — the second is often more original." },
          ],
        },

        {
          id: "m2-mission4",
          title: "Mission: Hard Conversations",
          icon: "🗣️",
          xp: 40,
          intro: "AI as a rehearsal partner — role-play difficult conversations before the real one.",
          lessons: [
            { type: "note", title: "The 4-step conversation protocol", body: "1. Understand the situation (best practices)\n2. Structure the conversation (context)\n3. Role-play with AI (rehearse objections)\n4. Debrief with AI after the real conversation" },
            { type: "prompt", title: "Role-play prompt",
              body: "Ultra-useful before a hard 1:1:",
              template: "Role-play with me. You are [role, personality, likely emotional state].\nI'm going to have a conversation about [topic].\nMy goal: [outcome].\nRaise realistic objections. After each of my replies, briefly rate my response and suggest a stronger version."
            },
            { type: "quiz",
              question: "After the real conversation, what should you ask AI to do?",
              options: [
                "Forget it happened",
                "Debrief: what worked, what didn't, what to try differently next time",
                "Send a follow-up email automatically",
                "Judge the other person",
              ],
              answer: 1,
              feedback: { correct: "Debriefs compound learning.", wrong: "Debriefs turn one conversation into a repeatable playbook." }
            },
          ],
        },

        {
          id: "m2-mission5",
          title: "Mission: Generate Images",
          icon: "🎨",
          xp: 30,
          intro: "Image prompts have their own grammar: subject + style + composition + mood + technical.",
          lessons: [
            { type: "note", title: "Image prompt anatomy", body: "SUBJECT: what's in the frame\nSTYLE: photorealistic / watercolor / cinematic\nCOMPOSITION: wide shot / close-up / rule of thirds\nMOOD: colors, lighting, tone\nTECHNICAL: aspect ratio, resolution, negatives" },
            { type: "prompt", title: "Reusable image template",
              body: "Copy and fill in:",
              template: "[subject], [style], [composition], lit by [lighting], [color palette], [mood/atmosphere], [aspect ratio], --no [things to exclude]"
            },
            { type: "flip", title: "Iteration secret", front: "How pros nail images", back: "Generate 4 variants, note what worked in each, then re-prompt combining the winning elements. Iterate 3x for near-perfect." },
          ],
        },

        {
          id: "m2-mission6",
          title: "Mission: Social Media Copy",
          icon: "📱",
          xp: 30,
          intro: "Platform-native. Voice-consistent. Hook-first. AI is a first draft; your voice is the final layer.",
          lessons: [
            { type: "micro", title: "The hook is 80% of the game", body: "Ask AI for 10 hook variations. Pick 1-2. Rewrite the rest in your own voice. Never publish AI's default voice." },
            { type: "prompt", title: "Social post prompt",
              body: "For any platform:",
              template: "Write a [platform] post about [topic].\nAudience: [persona].\nGoal: [engagement / click / save].\nGive me 5 hook options, then the body, then a CTA.\nTone: [my voice — describe it, or paste 2 examples]."
            },
          ],
        },

        {
          id: "m2-mission7",
          title: "Mission: Translate Materials",
          icon: "🌍",
          xp: 30,
          intro: "AI is the first pass. A human native speaker is the final pass. Translation is cultural, not just linguistic.",
          lessons: [
            { type: "micro", title: "Evaluate a translation on 4 axes", body: "Accuracy · Tone · Cultural fit · Legal/regulatory alignment. All 4 must pass before publishing." },
            { type: "prompt", title: "Translation prompt",
              body: "Better than plain 'translate this':",
              template: "Translate this document from [source language] to [target language].\nAudience: [who reads it, formal/informal].\nContext: [purpose of the doc].\nPreserve: [names, numbers, legal terms].\nFlag any phrase where a literal translation would sound unnatural, and suggest a native alternative."
            },
          ],
        },

        {
          id: "m2-mission8",
          title: "Mission: Deep Research (MAPS)",
          icon: "🔬",
          xp: 45,
          intro: "MAPS = Mission, Approach, Parameters, Sources. A researcher's mindset for AI-native investigation.",
          lessons: [
            { type: "note", title: "MAPS framework", body: "M — MISSION: what's the specific question / decision?\nA — APPROACH: how deep, what angle?\nP — PARAMETERS: geography, time range, exclusions\nS — SOURCES: what qualifies as good evidence?" },
            { type: "prompt", title: "Deep research prompt",
              body: "Copy for market/industry research:",
              template: "Act as an industry researcher. \nMISSION: [specific question to answer]\nAPPROACH: Structured, evidence-based, no speculation\nPARAMETERS: [region, time range, industries in/out]\nSOURCES: Prefer [type of sources: peer-reviewed, industry reports, primary data]\nDeliver: (1) executive summary, (2) 5 key findings with citations, (3) contrarian view, (4) 3 next questions."
            },
            { type: "quiz",
              question: "Best way to reduce hallucinations in a deep-research task?",
              options: [
                "Use a longer prompt",
                "Explicitly require citations and mark any claim without one as 'unverified'",
                "Trust the model more",
                "Use only free tools",
              ],
              answer: 1,
              feedback: { correct: "Force-cite mode is your best defense.", wrong: "Require citations. Any uncited claim = 'unverified'. That single instruction cuts hallucinations dramatically." }
            },
          ],
        },

        {
          id: "m2-boss",
          title: "BOSS: The Missions Trial",
          icon: "👑",
          xp: 100,
          isBoss: true,
          intro: "Prove you can pick the right playbook for the right job.",
          lessons: [
            { type: "quiz",
              question: "You need to write a delicate client email about a delay. Which mission playbook fits best?",
              options: ["Meeting Agendas", "Professional Emails", "Deep Research", "Image Generation"],
              answer: 1,
              feedback: { correct: "Emails mission — includes tone, refinement, human-review checkpoints.", wrong: "Emails mission — with human review before sending." }
            },
            { type: "quiz",
              question: "A senior leader needs a market intelligence briefing. Best mission?",
              options: ["Ideas mission", "Meeting agenda", "Deep Research (MAPS)", "Social media copy"],
              answer: 2,
              feedback: { correct: "MAPS is designed exactly for this.", wrong: "MAPS: Mission, Approach, Parameters, Sources — the deep-research protocol." }
            },
            { type: "quiz",
              question: "In the Ideas mission, why ask for 20 ideas across 4 categories?",
              options: [
                "AI works better in threes",
                "Diverge before you converge — quantity from AI, quality from you",
                "It's faster than 10",
                "It sounds more impressive",
              ],
              answer: 1,
              feedback: { correct: "Diverge → converge. Cast wide, then filter.", wrong: "Diverge, then converge. Volume from AI = raw material for your judgment." }
            },
            { type: "quiz",
              question: "You're translating a contract to Spanish for a Spain-based team. What must you always do?",
              options: [
                "Trust the AI output",
                "Have a native-speaker human review before publishing",
                "Use two AIs and pick the better one",
                "Add a disclaimer that it's AI-translated",
              ],
              answer: 1,
              feedback: { correct: "Always. Especially for legal or regulated content.", wrong: "Native review is non-negotiable. Cultural + legal nuance is beyond AI." }
            },
            { type: "quiz",
              question: "For a hard conversation, what's the highest-leverage move?",
              options: [
                "Draft what you'll say",
                "Role-play the objections in advance",
                "Send the message via email instead",
                "Skip it",
              ],
              answer: 1,
              feedback: { correct: "Rehearsing objections is where real prep happens.", wrong: "Role-playing objections in advance. You'll respond calmly because you've heard the words before." }
            },
          ],
        },
      ],
    },

    // ============================================================
    //  MODULE 3 — THE AGENT FORGE
    // ============================================================
    {
      id: "m3",
      title: "The Agent Forge",
      subtitle: "Build your own assistants and workflows",
      color: "arcane",
      icon: "🔨",
      quests: [
        {
          id: "m3-q1",
          title: "Boost Your Work Routine",
          icon: "🚀",
          xp: 35,
          intro: "Move from one-off prompts to systems. Systems compound. One-off tasks don't.",
          lessons: [
            { type: "micro", title: "3 levels of AI use", body: "Level 1: One-off prompts (fast, but throwaway).\nLevel 2: Reusable prompts / templates.\nLevel 3: Assistants + automated workflows that run in the background." },
            { type: "quiz",
              question: "Which task is best for AUTOMATION (fully hands-off) vs AUGMENTATION (with your review)?",
              options: [
                "Auto-summarizing daily standup transcripts → automate",
                "Approving a legal contract → automate",
                "Sending a delicate client email → automate",
                "Making a hiring decision → automate",
              ],
              answer: 0,
              feedback: { correct: "Right. Low-stakes, repetitive, easily verifiable = automate. Everything else = augment.", wrong: "Only the first is safe to automate. High-stakes decisions stay human." }
            },
            { type: "flip", title: "The delegation test", front: "Should I automate or augment?", back: "AUTOMATE if: repeatable, low stakes, easy to verify. AUGMENT if: high stakes, judgment required, novel context. When in doubt: augment first, automate later." },
          ],
        },

        {
          id: "m3-q2",
          title: "Build Your Own AI Assistant",
          icon: "🤖",
          xp: 80,
          intro: "Building an assistant = onboarding a new team member. Vague guidance = variable results. Clear guidance = reliable performance.",
          lessons: [
            { type: "note", title: "The 5-step assistant build", body: "1. Define purpose (what it does, what it does NOT)\n2. Write instructions (role, tone, boundaries)\n3. Upload knowledge (guides, examples, past work)\n4. Test & refine (real prompts, tighten instructions)\n5. Set access & pick model" },
            { type: "micro", title: "The most-skipped step", body: "Defining what your assistant DOES NOT do. This is where scope creep and hallucinations sneak in. Explicit boundaries = predictable behavior." },
            { type: "prompt", title: "Assistant instructions template",
              body: "Use this for any GPT, Gem, Project, or custom agent:",
              template: "ROLE: You are a [role] with expertise in [domain].\n\nWHAT YOU DO: [2-3 specific outputs you produce, in what format]\n\nWHAT YOU DON'T DO: [2+ hard boundaries — never do X; if asked, respond with Y]\n\nCONTEXT YOU NEED: [background about my org, my role, recurring constraints]\n\nTONE: [voice — e.g., warm and direct, 3 short paragraphs]\n\nWHEN UNCERTAIN: Ask me a clarifying question before generating. Never guess when stakes are high.\n\nOUTPUT FORMAT: [structure, length, mandatory sections]"
            },
            { type: "build", title: "Build practice: mini-assistant spec",
              brief: "Warm-up for the capstone. Draft the ROLE + WHAT YOU DO + WHAT YOU DON'T DO for an assistant you'd actually use in your work.",
              buildType: "assistant spec",
              rubric: [
                "ROLE is specific with expertise domain named",
                "WHAT YOU DO lists 2-3 concrete outputs (not vague)",
                "WHAT YOU DON'T DO names at least 2 explicit boundaries with 'never' or 'do not'",
                "Uncertainty behavior described (ask, flag, escalate, clarify)",
                "Real task from your actual work — no placeholders",
              ],
              minLength: 250,
              placeholder: "ROLE: You are a...\n\nWHAT YOU DO:\n1. ...\n2. ...\n\nWHAT YOU DON'T DO:\n- Never...\n- Do not...\n\nWHEN UNCERTAIN: ...",
            },
            { type: "checklist", title: "Pre-launch checklist", items: [
              "Task definition is specific enough for a stranger to match",
              "Role is clearly defined",
              "Context is complete but contains no confidential data",
              "Tone & format specified with enough detail to be reproducible",
              "At least 2 explicit boundaries named",
              "No client names, colleague details, or confidential docs in the prompt",
              "Uploaded documents are current, approved, and safe to share",
              "Visibility (private/link/public) matches company policy",
            ]},
            { type: "quiz",
              question: "You built an assistant, but it keeps producing wildly different outputs on similar prompts. Most likely cause?",
              options: [
                "The model is broken",
                "Instructions are too vague — no tone, boundaries, or format specified",
                "You need a bigger model",
                "AI is inherently random",
              ],
              answer: 1,
              feedback: { correct: "Vague instructions = variable output. Tighten them.", wrong: "Almost always instructions. Specify tone, format, and boundaries. Consistency will jump." }
            },
          ],
        },

        {
          id: "m3-q3",
          title: "Automated Workflows",
          icon: "⚙️",
          xp: 45,
          intro: "Workflows chain triggers → actions → conditions → human checkpoints. No-code tools (Zapier, Make) do the heavy lifting.",
          lessons: [
            { type: "note", title: "4 workflow components", body: "TRIGGER — what starts it (email received, form filled, time-based)\nACTION — what happens (draft reply, save to sheet, notify)\nCONDITION — logic (if X, then Y, else Z)\nHUMAN CHECKPOINT — where you approve before it continues" },
            { type: "micro", title: "The killer feature: human checkpoints", body: "Automation goes wrong when there's no human veto. Insert a review step before any external action (send, publish, spend money). Reversibility matters." },
            { type: "prompt", title: "Workflow design prompt",
              body: "Have AI help design your workflow before you build:",
              template: "I want to automate [task]. Currently I do it [X] times per [week/day].\nWalk me through: what triggers it, what actions happen, what conditions need to be handled, and WHERE I should insert human approval checkpoints for safety. Assume I'll build this in [Zapier / Make / n8n].\nHighlight the 2-3 riskiest steps and how to make them safer."
            },
            { type: "build", title: "Build practice: workflow blueprint",
              brief: "Design an automation for ONE recurring task in your work. Map each component. The tutor can review it.",
              buildType: "workflow plan",
              rubric: [
                "TRIGGER is clearly named (event, time, or manual)",
                "ACTIONS are listed as concrete steps in order",
                "CONDITION for branching or error is described",
                "HUMAN CHECKPOINT placed at an irreversible or external-facing step",
                "The task is a real one from your work — no placeholders",
              ],
              minLength: 220,
              placeholder: "TASK: [what to automate]\n\nTRIGGER: When [X] happens...\n\nACTIONS:\n1. ...\n2. ...\n3. ...\n\nCONDITIONS: If [X] then [Y]; else [Z]\n\nHUMAN CHECKPOINT: Before [action], require my approval because...",
            },
            { type: "quiz",
              question: "You're automating client-invoice generation. Where MUST there be a human checkpoint?",
              options: [
                "Before sending the invoice to the client",
                "Before storing the draft internally",
                "Before calculating totals",
                "No checkpoint needed",
              ],
              answer: 0,
              feedback: { correct: "External-facing + money = always require human approval.", wrong: "Rule: any external, irreversible, or financial action gets a human gate." }
            },
          ],
        },

        {
          id: "m3-q4",
          title: "Design Your AI-Enhanced Day",
          icon: "📅",
          xp: 40,
          intro: "You now know the pieces. Time to wire them into your actual daily routine.",
          lessons: [
            { type: "micro", title: "The 3-lens task audit", body: "For every recurring task ask: (1) Can it be eliminated? (2) Can it be automated? (3) Can it be augmented? Only what's left is your unique human work." },
            { type: "checklist", title: "Design your day", items: [
              "List every recurring task you do this week (be specific)",
              "For each: mark E (eliminate), A (automate), U (augment), or H (human-only)",
              "Pick 1 task to build an assistant for THIS week",
              "Pick 1 task to fully automate with a workflow THIS month",
              "Block 30 min daily for high-judgment, human-only work",
              "Schedule a 15-min weekly review: what worked, what to improve",
            ]},
            { type: "flip", title: "The compounding effect", front: "Why systems win", back: "1 hour building an assistant that saves 15 min/day = 90 hours saved per year. Ship the system." },
          ],
        },

        {
          id: "m3-capstone",
          title: "CAPSTONE: Forge Your Agent",
          icon: "⚔️",
          xp: 200,
          isBoss: true,
          isCapstone: true,
          intro: "Use everything you've learned. Design a real agent for your real work. Get an exportable spec.",
          lessons: [
            { type: "note", title: "How this works", body: "You'll answer the 5-step assistant build questions. The Forge will generate a paste-ready agent spec you can drop into Claude, ChatGPT, Gemini, or any custom agent framework." },
            { type: "micro", title: "Pick your task first", body: "Before you open the Forge: think of ONE recurring task in your actual work that eats time. That's your first agent." },
            { type: "note", title: "Ready?", body: "The Forge opens next — you'll enter the details, and it exports a full agent config. Save the export; that's your first real agent." },
          ],
        },
      ],
    },
  ],
};
