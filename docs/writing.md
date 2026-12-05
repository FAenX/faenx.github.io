How to Guide Agents to Write Without the AI Sound
Research brief and working guide. Prepared December 5, 2026, from online sources listed at the end.
Summary
Agents sound like AI because they write the most probable version of whatever they were asked for. The result is fluent, balanced, and interchangeable with a thousand other pieces. Readers notice that sameness before they notice any single word. The approach that holds up best is to give the agent a specific reader, specific material, and a concrete picture of the voice you want, then check the draft against a short list of structural habits. Banning words alone does not last, because the vocabulary of AI writing shifts between model generations while the structural habits stay put.
Four things to take away:
• Specifics matter more than style rules. Most generic prose is a symptom of missing facts, a missing reader, or a missing point of view.
• Describe the target voice first and keep the blacklist short and structural.
• Show examples of both good and bad output, with a line on why each works or fails.
• Run a separate revision pass, and keep a human checking substance, not just surface.
What is going on
Language models learn from very large amounts of human text and generate likely continuations. Journalistic and academic prose is overrepresented in that text, which helps explain why features like em dashes and certain formal words show up at higher rates in AI output than in everyday writing. Statista, summarizing a Pew analysis, reported that Oxford comma use rose 63 percent, AI-typical words more than doubled, and contrast constructions of the “not just this, but that” kind nearly tripled between early 2023 and the time of the analysis.
The larger effect is homogenization. In a controlled study, people who co-wrote essays with an instruction-tuned model produced essays that were more alike across authors. Another analysis found that LLM-rewritten text drops pronouns and conversational markers such as “yeah” and “oh,” and shows less variety within word categories. Some commentators also argue that newer models trained partly on AI-written text could deepen the effect, though that is less well established.
Two cautions apply before you build anything on this.
First, none of these signs prove AI authorship. Wikipedia’s volunteer editors, who maintain the most detailed public catalog, say their list is not a ban on words or punctuation and that the signs point to a possible problem without being the problem. They recommend looking for several signs together. Detection tools are unreliable and produce false positives, and the University of Calgary advises against relying on them.
Second, the goal is writing that serves the reader. Writing that merely dodges a detector can still be empty. Wikipedia’s editors note that the hardest cases are polished texts that hide surface signs while deeper problems, such as unsupported claims or invented sources, remain.
The patterns readers notice
The table groups the patterns that recur across the Wikipedia guide, Grammarly, journalism on stylometry, and practitioner style guides. Treat single items as weak evidence and clusters as strong evidence.
Pattern
What it looks like
What to ask for instead
Contrast framing
“It’s not just X, it’s Y” and close relatives
State the claim directly
Inflated significance
“stands as a testament,” “plays a vital role,” “a pivotal moment,” and trailing clauses about highlighting or underscoring importance
One concrete fact about what happened and who was affected
Promotional adjectives
vibrant, rich, breathtaking, modern, clean; Wikipedia editors compare it to a TV commercial transcript
A specific detail, or cut the adjective
Abstract nouns and verbs
leverage, unlock, navigate, ecosystem, framework, dynamic
Name the actual thing and the actual action
Stock transitions and signposts
moreover, furthermore, “it’s important to note,” “let’s dive in”
Cut them and let the order of points carry the logic
Tidy summaries
“In conclusion,” “Overall,” a closing paragraph that recaps
End on the last useful point
Uniform rhythm and balance
Even sentence lengths, groups of three, every point matched by a counterpoint
Vary length, commit to a view where the evidence supports one
Stacked hedging
tends to, typically, may, often, in many cases
Hedge only where uncertainty is real and say what is uncertain
Customer-service warmth
Praise for the question, “It’s understandable that…”
Open with the answer
Formatting habits
Heavy bold, title case headings, bullets for connected reasoning, emoji, stray markdown symbols
Paragraphs for reasoning; formatting only where a reader will scan
Em dashes in sales-style rhythm
Dashes used where a comma, colon, or period would do
Plain punctuation; a dash when it is clearly the best choice
Assistant leftovers
Knowledge-cutoff disclaimers, “as an AI language model,” placeholder text
Remove in review
Vocabulary drifts. Journalists tracking this noted that “delve” faded as a tell and other words took its place, which is why structural patterns are the safer thing to target.
Principles for instructing agents
1. Start with the reader and the purpose. Tell the agent who will read the piece, what they already know, and what they will do afterward. Without a reader, the agent writes for nobody, and the output reads that way.
2. Supply the specifics. An agent cannot make up real details without lying, so give it names, numbers, dates, quotes, source files, and examples. Instruct it to ask for or flag any missing specific instead of filling the gap with generalities. State plainly that it must never invent anecdotes, personal experiences, sources, or quotes. This protects honesty as well as style.
3. Say what to do, not only what to avoid. Anthropic’s prompting guidance recommends positive instructions, for example asking for flowing prose paragraphs instead of saying not to use markdown. A bare ban forces the model to hold a constraint while guessing at a substitute. Pair each avoid with a prefer.
4. Give the reason. Anthropic’s guidance also recommends explaining why an instruction matters, because the model can then generalize to cases your rule did not name. “Skip the closing recap because readers of these memos stop at the last line they need” teaches more than “no summaries.”
5. Show examples of both kinds. Every’s guide on AI style guides argues that a rule paired with an example is almost always more useful than a rule alone, and that negative examples with a short explanation clarify as much as positive ones. Use two or three real samples of the voice you want and a few lines that sound machine-made, each with a one-sentence note.
6. Write the instructions in the voice you want back. Anthropic notes that the formatting of a prompt influences the formatting of the response. A style guide packed with bullets, bold, and capital letters tends to produce output with the same look.
7. Keep the blacklist short, structural, and alive. Every suggests starting with five to ten patterns you dislike and adding one whenever a specific failure repeats. Prefer patterns to single words, since replacements appear as soon as a word is banned.
8. Leave room for judgment. Rigid rules flatten prose in a different way. Build in permission to choose the approach that serves the piece.
9. Scope the guidance to the task. Emails, reports, and social posts want different things. A guide written for the work you actually do beats one written to cover everything.
A drop-in style block
Paste this into a system prompt, project instructions, or a skill file, and fill in the brackets. It is written in plain prose on purpose.
Write for [reader], who [what they know and what they need to decide or do]. Put what they need first, because they will act on it right after reading.
Use the specifics in the material provided: names, numbers, dates, quotes, and examples. If the piece needs a detail you were not given, say so and ask for it. Never invent anecdotes, experiences, sources, or quotes, because readers will rely on them.
Write the way a knowledgeable colleague would explain this out loud. Vary sentence length. Take a position where the evidence supports one, and hedge only where you are actually unsure, naming what is uncertain. Open with the answer or the main point. Stop after the last useful point instead of recapping, since a recap tells the reader you ran out of things to say.
Name things directly. Use the specific noun and verb in place of abstractions such as framework, ecosystem, leverage, or navigate, and say what happened instead of how significant it was.
Use paragraphs for connected reasoning. Use headings, lists, or bold only where a reader will scan or look something up, and write headings in sentence case. Punctuate mostly with commas, periods, and colons, and use dashes sparingly.
Before you finish, reread the draft and rewrite any sentence that could appear unchanged in a piece about a different subject.
The revision pass
Drafting and editing pull in different directions, so give the agent a second instruction for the edit. A prompt along these lines works well:
Reread the draft as an editor who has seen thousands of machine-written pieces. Pick the five sentences most likely to read as machine-written, say which habit each one shows, and rewrite them with specific content. Then run the checklist below and fix what fails.
Checklist:
• Does the opening state the point or the stakes within the first two or three sentences?
• Could any sentence move unchanged into an article on another topic? If yes, replace it with a detail or cut it.
• Does every claim of importance carry a fact?
• Are contrast constructions, groups of three, and signpost phrases rare and deliberate?
• Is the sentence rhythm varied, and does at least one paragraph commit to a view?
• Does the ending add something, or does it repeat?
• Does the formatting serve a reader who scans, or is it decoration?
• Can every fact, number, and quote be traced to the supplied material?
• Would the intended reader say it this way?
Reading the draft aloud catches a surprising share of these problems. A human reviewer should also check substance, because polish can hide errors.
Pitfalls
Whack-a-mole with word lists. Lists of 100 or more banned words circulate widely. They help a little, then the model reaches for the next most likely word. Use them as a secondary check.
Overcorrecting. Forced slang, deliberate typos, and made-up personal stories make the writing worse and mislead the reader. Plain and specific is the target.
Mechanical compliance. An agent that follows every rule to the letter can still sound flat. Keep the guide short enough to leave room for judgment.
Trusting detectors. They disagree with each other and flag human writing. Judge by whether the piece is specific and useful.
Penalizing human conventions. People use the same conventions that models learned from them. The rule of three, for example, is a legitimate technique in marketing, comedy, and literature. The question is whether a device serves the reader or fills space.
Skipping disclosure. Some venues restrict AI-written text and some require disclosure. Style tuning does not change those obligations.
Rollout plan
Week one. Write a starter guide in about twenty minutes: three to five concrete voice bullets, a sentence on how pieces should open and how fast they reach the point, five to ten patterns to avoid, and two or three samples you admire with a line on why. Test it on five real tasks and compare each draft with a draft produced without the guide. Keep a log of every correction you make by hand.
Week two. Turn repeated corrections into rules with before-and-after examples. Add the revision pass and the checklist. Split the guide by writing type if the tasks differ a lot.
After that. Move the guide where it will be read every time: system prompt, project instructions, a CLAUDE.md file, or a skill. If you do not know how to describe your voice, let the agent interview you one question at a time and react to sample lines, then have it draft the guide from your answers. Review the guide monthly and delete rules that no longer earn their place.
A note on the evidence
The vocabulary lists and prevalence figures here come mostly from journalism, university writing centers, and practitioner blogs, and some numbers were reported second-hand. The homogenization findings come from academic studies, mainly on older models. Treat the numbers as directional and test the guidance on your own tasks.
Sources
• Wikipedia WikiProject AI Cleanup, “Signs of AI writing,” as summarized by TechCrunch (Nov. 20, 2025): https://techcrunch.com/2025/11/20/the-best-guide-to-spotting-ai-writing-comes-from-wikipedia/
• The Decoder, “Here’s how to spot AI writing, according to Wikipedia editors”: https://the-decoder.com/heres-how-to-spot-ai-writing-according-to-wikipedia-editors/
• FlowingData, “Signs of AI writing on Wikipedia” (Oct. 20, 2025): https://flowingdata.com/2025/10/20/signs-of-ai-writing-on-wikipedia/
• NPR, interview with a Wikipedia AI Cleanup editor: https://www.npr.org/transcripts/nx-s1-5519267
• Statista, chart on AI writing tells based on a Pew analysis: https://www.statista.com/chart/36578/
• Decrypt, “5 biggest tells something was written by AI”: https://decrypt.co/348923/5-biggest-tells-something-written-ai
• Grammarly, common words and phrases in AI-generated content: https://www.grammarly.com/blog/ai-writing/common-ai-words/
• University of Calgary, “Why does my writing sound like AI?” (Nov. 7, 2025): https://ucalgary.ca/news/why-does-my-writing-sound-ai
• CPA Australia, “Why human editing still matters for AI-generated content”: https://intheblack.cpaaustralia.com.au/technical-skills/why-human-editing-still-matters-ai-generated-content
• Every, “AI Style Guides: How to Help AI Write Like You”: https://every.to/guides/ai-style-guide
• Anthropic, Prompting best practices: https://platform.claude.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices
• MindStudio, “How to Prompt Claude the Right Way in 2026”: https://www.mindstudio.ai/blog/claude-prompting-best-practices-2026/
• Homogenization research: https://arxiv.org/pdf/2502.11266 (lexical diversity in LLM-rewritten text), https://arxiv.org/pdf/2609.23090 (writing at CHI before and after LLMs), https://arxiv.org/pdf/2602.17340 (homogenization in AI-assisted email writing)