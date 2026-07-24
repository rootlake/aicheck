/**
 * Content.js — the editable checklist.
 *
 * This is the ONE file teachers/administrators will most often edit. It defines
 * the categories of AI use and the exact wording that gets written into the
 * document for each choice. Change the text here, run `npm run push`, and the
 * add-on updates. No other file needs to change to adjust the policy language.
 *
 * Each category has:
 *   id                 - short, unique, lowercase key (do not reuse)
 *   label              - what the teacher sees in the sidebar
 *   allowedStatement   - written into the doc when this use is ALLOWED
 *   notAllowedStatement- written into the doc when this use is NOT allowed
 *
 * The allowed statements intentionally include a short best-practice reminder
 * (cite it, verify it, make it your own) — that nudge is the whole point of the
 * tool: it turns "you may use AI" into a teachable expectation.
 */

var CHECKLIST = {
  version: '0.1.0',

  // Shown at the top of the generated agreement. {assignment} is replaced with
  // the assignment name the teacher types (or dropped if left blank).
  intro:
    'For {assignment}, here is how you may and may not use generative AI ' +
    '(tools like ChatGPT, Gemini, Claude, and Copilot). When you use AI in a ' +
    'way that is allowed, say so — note what tool you used and what you used it for.',

  introNoAssignment:
    'For this assignment, here is how you may and may not use generative AI ' +
    '(tools like ChatGPT, Gemini, Claude, and Copilot). When you use AI in a ' +
    'way that is allowed, say so — note what tool you used and what you used it for.',

  allowedHeading: 'You MAY use AI to:',
  notAllowedHeading: 'You may NOT use AI to:',

  // Appended at the very end as a student-facing pre-submission check.
  pledge:
    'Before I submit, I confirm that my AI use matches what is allowed above, ' +
    'and I have noted where and how I used AI.',

  categories: [
    {
      id: 'brainstorm',
      label: 'Brainstorm and generate ideas',
      allowedStatement:
        'Brainstorm ideas, angles, or topics — but the direction you choose and develop should end up being your own thinking.',
      notAllowedStatement:
        'Generate the ideas or topic for you. The thinking behind this work should start with you.'
    },
    {
      id: 'research',
      label: 'Research and find information',
      allowedStatement:
        'Find background information and explanations — but AI can be confidently wrong, so confirm anything important with at least one reliable source and cite that source, not the AI.',
      notAllowedStatement:
        'Research or gather the facts for you. Use approved sources and your own searching for this assignment.'
    },
    {
      id: 'outline',
      label: 'Outline and organize',
      allowedStatement:
        'Suggest an outline or a way to organize your work — but the structure you turn in should reflect choices you understand and can explain.',
      notAllowedStatement:
        'Outline or structure the work for you. Planning the organization is part of what you are practicing here.'
    },
    {
      id: 'draft',
      label: 'Draft or write text',
      allowedStatement:
        'Draft passages you then revise substantially — but the words you submit should be mostly your own, and you should be able to explain any sentence in the work.',
      notAllowedStatement:
        'Write the draft or produce the text you submit. The writing itself must be yours.'
    },
    {
      id: 'revise',
      label: 'Revise and get feedback',
      allowedStatement:
        'Get feedback on clarity, organization, or argument — but you decide which suggestions to take, and the revisions should be your own edits.',
      notAllowedStatement:
        'Revise or rewrite your work for you. Reworking your own draft is part of the assignment.'
    },
    {
      id: 'grammar',
      label: 'Check grammar, spelling, and mechanics',
      allowedStatement:
        'Catch grammar, spelling, and punctuation issues — but read each suggested change and accept only the ones you understand.',
      notAllowedStatement:
        'Correct your grammar and mechanics for you. Proofread your own work for this assignment.'
    },
    {
      id: 'translate',
      label: 'Translate',
      allowedStatement:
        'Translate words or phrases to support your understanding — but the work you submit should be in the language and in the words the assignment asks for.',
      notAllowedStatement:
        'Translate your work into or out of another language. Produce the work directly in the required language.'
    },
    {
      id: 'images',
      label: 'Create images',
      allowedStatement:
        'Generate images or visuals — but label AI-generated images as AI-made and make sure they actually fit and support your work.',
      notAllowedStatement:
        'Generate images or visuals. Any images should be your own or from an approved, credited source.'
    },
    {
      id: 'media',
      label: 'Create audio, music, or video',
      allowedStatement:
        'Generate audio, music, or video — but label anything AI-generated and make sure you have the right to use it.',
      notAllowedStatement:
        'Generate audio, music, or video. Media in this work should be your own or from an approved, credited source.'
    },
    {
      id: 'slides',
      label: 'Create slides or presentations',
      allowedStatement:
        'Draft slide layouts or presentation text you then make your own — but you should understand and be able to present every slide.',
      notAllowedStatement:
        'Build the slides or presentation for you. Designing and writing it is part of the work.'
    },
    {
      id: 'code',
      label: 'Write or debug code',
      allowedStatement:
        'Explain concepts or help you debug — but you should understand any code you submit and be able to walk through how it works.',
      notAllowedStatement:
        'Write the code for you. The solution you submit should be one you wrote and understand.'
    },
    {
      id: 'data',
      label: 'Analyze data or solve math',
      allowedStatement:
        'Explain a method or check your reasoning — but show your own work, and verify any answer AI gives you.',
      notAllowedStatement:
        'Do the calculations or analysis for you. Working through it yourself is the point.'
    }
  ]
};
