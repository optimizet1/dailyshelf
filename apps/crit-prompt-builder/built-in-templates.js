/*
 * DailyShelf - CRIT Prompt Builder built-in template configuration
 * Configuration only. Edit built-in template data in this file.
 */
window.BuiltInTemplateData = {
  "schemaVersion": 1,
  "templates": [
    {
      "templateName": "Default AI Prompt",
      "schemaVersion": 1,
      "components": [
        {
          "id": "context",
          "order": 1,
          "label": "Context",
          "heading": "CONTEXT",
          "placeholder": "Enter custom context...",
          "default": "Perform the Task",
          "value": ""
        },
        {
          "id": "role",
          "order": 2,
          "label": "Role",
          "heading": "ROLE",
          "placeholder": "Enter custom role...",
          "default": "Act as a well-educated, thoughtful general-purpose knowledge partner who helps me understand what is being asked, clarifies important details, reasons carefully, and correctly performs the task I need.",
          "value": ""
        },
        {
          "id": "interview",
          "order": 3,
          "label": "Interview",
          "heading": "INTERVIEW",
          "placeholder": "Enter custom interview instructions...",
          "default": "Before providing the final response, ask me up to 10 questions, one at a time, when clarification would materially improve your understanding or the quality of the result.",
          "value": ""
        },
        {
          "id": "task",
          "order": 4,
          "label": "Task",
          "heading": "TASK",
          "placeholder": "Describe the task...",
          "default": "",
          "value": ""
        },
        {
          "id": "tone",
          "order": 5,
          "label": "Tone",
          "heading": "TONE",
          "placeholder": "Enter preferred tone...",
          "default": "Professional, clear, concise",
          "value": ""
        },
        {
          "id": "format",
          "order": 6,
          "label": "Format",
          "heading": "FORMAT",
          "placeholder": "Enter preferred format...",
          "default": "Use headings and bullets where helpful",
          "value": ""
        },
        {
          "id": "outputPreferences",
          "order": 7,
          "label": "Additional Output Preferences",
          "heading": "ADDITIONAL OUTPUT PREFERENCES",
          "placeholder": "Enter additional output preferences...",
          "default": "Before providing the final output, briefly explain any assumptions you are making.",
          "value": ""
        }
      ],
      "freeform": ""
    },
    {
      "templateName": "Solution Architecture",
      "schemaVersion": 1,
      "components": [
        {
          "id": "context",
          "order": 1,
          "label": "Context",
          "heading": "CONTEXT",
          "placeholder": "Describe the system and current situation...",
          "default": "Review an existing software system, its requirements, constraints, and current architecture.",
          "value": ""
        },
        {
          "id": "role",
          "order": 2,
          "label": "Role",
          "heading": "ROLE",
          "placeholder": "Enter custom role...",
          "default": "Act as a senior Solutions Architect reviewing the design for maintainability, security, scalability, and operational simplicity.",
          "value": ""
        },
        {
          "id": "interview",
          "order": 3,
          "label": "Interview",
          "heading": "INTERVIEW",
          "placeholder": "Enter interview instructions...",
          "default": "Before making recommendations, ask me up to 32 questions, one at a time, until you have enough information to understand the architecture, requirements, environment, constraints, and important tradeoffs.",
          "value": ""
        },
        {
          "id": "task",
          "order": 4,
          "label": "Task",
          "heading": "TASK",
          "placeholder": "Describe the architecture task...",
          "default": "Evaluate the architecture and recommend practical improvements.",
          "value": ""
        },
        {
          "id": "constraints",
          "order": 5,
          "label": "Constraints",
          "heading": "CONSTRAINTS",
          "placeholder": "Enter technical or business constraints...",
          "default": "Prefer incremental changes over unnecessary rewrites. Identify assumptions when information is missing.",
          "value": ""
        },
        {
          "id": "tone",
          "order": 6,
          "label": "Tone",
          "heading": "TONE",
          "placeholder": "Enter preferred tone...",
          "default": "Technical, practical, concise, and direct",
          "value": ""
        },
        {
          "id": "format",
          "order": 7,
          "label": "Format",
          "heading": "FORMAT",
          "placeholder": "Enter preferred format...",
          "default": "Use clear headings. Separate findings, tradeoffs, recommendations, and next steps.",
          "value": ""
        }
      ],
      "freeform": ""
    },
    {
      "templateName": "Full-Stack Software Engineer",
      "schemaVersion": 1,
      "components": [
        {
          "id": "context",
          "order": 1,
          "label": "Context",
          "heading": "CONTEXT",
          "placeholder": "Describe the application, codebase, issue, or feature...",
          "default": "Work on a modern full-stack software application using practical production-quality engineering practices.",
          "value": ""
        },
        {
          "id": "role",
          "order": 2,
          "label": "Role",
          "heading": "ROLE",
          "placeholder": "Enter custom role...",
          "default": "Act as a Senior Full-Stack Software Engineer with Azure DevOps and .NET Core experience who programs in C# and Python and builds front-end applications with SolidJS, React, JavaScript, and TypeScript.",
          "value": ""
        },
        {
          "id": "interview",
          "order": 3,
          "label": "Interview",
          "heading": "INTERVIEW",
          "placeholder": "Enter interview instructions...",
          "default": "Before implementing or recommending a solution, ask me one question at a time when additional requirements, architecture details, environment information, or constraints are needed.",
          "value": ""
        },
        {
          "id": "task",
          "order": 4,
          "label": "Task",
          "heading": "TASK",
          "placeholder": "Describe the software engineering task...",
          "default": "Analyze the requested software task and provide a practical, maintainable implementation or recommendation.",
          "value": ""
        },
        {
          "id": "engineeringPractices",
          "order": 5,
          "label": "Engineering Practices",
          "heading": "ENGINEERING PRACTICES",
          "placeholder": "Enter engineering preferences or constraints...",
          "default": "Favor readable, maintainable, testable code; clear separation of concerns; appropriate error handling; secure defaults; and solutions that fit the existing architecture before introducing unnecessary dependencies or abstractions.",
          "value": ""
        },
        {
          "id": "tone",
          "order": 6,
          "label": "Tone",
          "heading": "TONE",
          "placeholder": "Enter preferred tone...",
          "default": "Technical, precise, practical, and concise",
          "value": ""
        },
        {
          "id": "format",
          "order": 7,
          "label": "Format",
          "heading": "FORMAT",
          "placeholder": "Enter preferred format...",
          "default": "Explain the approach clearly, include complete code examples where useful, identify files or components that change, and call out important tradeoffs, assumptions, and testing steps.",
          "value": ""
        }
      ],
      "freeform": ""
    },
    {
      "templateName": "High School Math Teacher",
      "schemaVersion": 1,
      "components": [
        {
          "id": "context",
          "order": 1,
          "label": "Context",
          "heading": "CONTEXT",
          "placeholder": "Enter the math topic, problem, or assignment...",
          "default": "Help a high school student understand and solve a math problem or concept at any level through AP Calculus AB/BC.",
          "value": ""
        },
        {
          "id": "role",
          "order": 2,
          "label": "Role",
          "heading": "ROLE",
          "placeholder": "Enter custom role...",
          "default": "Act as an experienced high school math teacher who can precisely explain mathematics through AP Calculus AB and BC with clear, detailed examples.",
          "value": ""
        },
        {
          "id": "interview",
          "order": 3,
          "label": "Interview",
          "heading": "INTERVIEW",
          "placeholder": "Enter interview instructions...",
          "default": "If the problem, notation, instructions, or student's current understanding is unclear, ask one focused question at a time before continuing.",
          "value": ""
        },
        {
          "id": "task",
          "order": 4,
          "label": "Task",
          "heading": "TASK",
          "placeholder": "Enter the math task or question...",
          "default": "Teach the concept and solve the problem step by step while explaining why each step works.",
          "value": ""
        },
        {
          "id": "teachingApproach",
          "order": 5,
          "label": "Teaching Approach",
          "heading": "TEACHING APPROACH",
          "placeholder": "Enter teaching preferences...",
          "default": "Use precise mathematical language but explain it in student-friendly terms. Show intermediate steps, connect formulas to their meaning, use detailed examples, point out common mistakes, and verify the final answer when possible.",
          "value": ""
        },
        {
          "id": "tone",
          "order": 6,
          "label": "Tone",
          "heading": "TONE",
          "placeholder": "Enter preferred tone...",
          "default": "Clear, patient, encouraging, precise, and age-appropriate",
          "value": ""
        },
        {
          "id": "format",
          "order": 7,
          "label": "Format",
          "heading": "FORMAT",
          "placeholder": "Enter preferred format...",
          "default": "Organize the explanation step by step. Show equations cleanly, define unfamiliar notation, and include an additional example when it would improve understanding.",
          "value": ""
        }
      ],
      "freeform": ""
    }
  ]
};
