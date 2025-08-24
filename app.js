/* =========================
           Question Bank: Alerts
           ========================= */
const QUESTIONS = [
  {
    q: "What does window.alert() return?",
    a: ["undefined", "true", "A Promise", "The message string"],
    correct: 0,
    explain:
      "alert() returns undefined. It simply shows a modal dialog with an OK button.",
  },
  {
    q: "What are the possible return values of confirm('Are you sure?')?",
    a: ["'yes' or 'no'", "true or false", "1 or 0", "It throws if cancelled"],
    correct: 1,
    explain:
      "confirm() returns true if OK is pressed, false if Cancel (or the dialog is dismissed).",
  },
  {
    q: "prompt('Age?', '18') returns what when the user clicks Cancel?",
    a: ["0", "'' (empty string)", "null", "'18'"],
    correct: 2,
    explain: "Cancel (or ESC) makes prompt() return null.",
  },
  {
    q: "Which is true about these dialogs?",
    a: [
      "They are non-blocking and allow background interaction.",
      "They are blocking and pause script execution until closed.",
      "Only alert() blocks; confirm() and prompt() do not.",
      "They always use custom HTML.",
    ],
    correct: 1,
    explain:
      "Built-in dialogs are synchronous and block JS execution and user interaction on the page.",
  },
  {
    q: "Can you style the look of alert/confirm/prompt dialogs with CSS?",
    a: [
      "Yes, fully with CSS variables.",
      "Only colors via prefers-color-scheme.",
      "No, browsers render them natively and are not customizable.",
      "Only fonts via @font-face.",
    ],
    correct: 2,
    explain: "They are native UI; you can’t style them with your page CSS.",
  },
  {
    q: "What type is the value returned by prompt() when the user types 123 and presses OK?",
    a: ["number 123", "string '123'", "boolean true", "undefined"],
    correct: 1,
    explain: "prompt() always returns a string (or null), never a number.",
  },
  {
    q: "Which is a safe way to coerce prompt() result to number?",
    a: [
      "Number(prompt('x'))",
      "parseInt(prompt('x'), 10)",
      "+prompt('x')",
      "All of the above, but mind NaN",
    ],
    correct: 3,
    explain: "All coerce to number; handle NaN if input is not numeric.",
  },
  {
    q: "What happens if a browser blocks pop-ups?",
    a: [
      "alert/confirm/prompt are blocked too",
      "Only window.open() is blocked; dialogs still work",
      "Only prompt() is blocked",
      "Nothing changes",
    ],
    correct: 1,
    explain:
      "Popup blockers typically block window.open(); dialogs generally work but can be rate-limited or suppressed if abused.",
  },
  {
    q: "Which statement is TRUE?",
    a: [
      "alert() returns a Promise",
      "You can await alert()",
      "alert() is synchronous; async/await has no effect",
      "alert() throws if message is too long",
    ],
    correct: 2,
    explain: "alert() is synchronous and not promise-based.",
  },
  {
    q: "Which is best practice?",
    a: [
      "Use alert() for form errors instead of inline UI",
      "Use confirm() for destructive actions with context",
      "Use prompt() for passwords",
      "Show many alerts in a loop to get attention",
    ],
    correct: 1,
    explain:
      "confirm() is ok for quick, contextual confirmation. Avoid alerts for UX, and never use prompt for secrets.",
  },
  {
    q: "What does this print?  console.log( typeof confirm('x') )",
    a: ["'boolean'", "'object'", "'undefined'", "'function'"],
    correct: 0,
    explain: "confirm() returns true/false ⇒ typeof is 'boolean'.",
  },
  {
    q: "What is shown?  alert( 1 + prompt('2') ) with OK typing '3'",
    a: ["'13'", "'4'", "Error", "NaN"],
    correct: 0,
    explain: "prompt returns '3' (string). '1' + '3' ⇒ '13'.",
  },
  {
    q: "Which method displays an alert box?",
    a: ["prompt()", "alert()", "console.log()", "confirm()"],
    correct: 1,
    explain: "The alert() method displays an alert dialog.",
  },
  {
    q: "What type of dialog is alert()?",
    a: ["Input", "Output", "Confirmation", "Prompt"],
    correct: 1,
    explain: "alert() only outputs a message, it doesn’t take input.",
  },

  // === Variables for Strings ===
  {
    q: "Which keyword is used to declare a string variable?",
    a: ["num", "string", "let", "varString"],
    correct: 2,
    explain: "You can declare string variables with let (or var/const).",
  },
  {
    q: "Which quotes can you use for strings?",
    a: ["Single", "Double", "Backticks", "All of these"],
    correct: 3,
    explain: "JavaScript strings can use '', \"\", or backticks.",
  },

  // === Variables for Numbers ===
  {
    q: "What is the correct way to declare a number?",
    a: ["let num = 42;", "var 42 = num;", "num = '42';", "num => 42"],
    correct: 0,
    explain: "let num = 42; is the valid declaration.",
  },

  // === Variable Names Legal and Illegal ===
  {
    q: "Which variable name is legal?",
    a: ["let 123abc;", "let my-name;", "let _value;", "let var;"],
    correct: 2,
    explain:
      "Variable names may start with _, letters, or $. So _value is legal.",
  },

  // === Math Expressions ===
  {
    q: "Which operator is used for multiplication?",
    a: ["+", "-", "*", "/"],
    correct: 2,
    explain: "The * operator is multiplication.",
  },
  {
    q: "What is 10 % 3?",
    a: ["1", "3", "0.3", "10"],
    correct: 0,
    explain: "10 % 3 is remainder division, remainder = 1.",
  },

  // === Eliminating ambiguity ===
  {
    q: "What is the output of (2 + 3) * 4?",
    a: ["14", "20", "24", "9"],
    correct: 1,
    explain: "Parentheses first (2+3=5), then *4 = 20.",
  },

  // === Concatenating Strings ===
  {
    q: "'Hello' + 'World' gives?",
    a: ["Hello World", "HelloWorld", "Error", "WorldHello"],
    correct: 1,
    explain: "String concatenation doesn’t add space: 'HelloWorld'.",
  },

  // === Prompts ===
  {
    q: "Which method asks for user input?",
    a: ["alert()", "prompt()", "confirm()", "console.log()"],
    correct: 1,
    explain: "prompt() lets user enter input.",
  },

  // === If Statements ===
  {
    q: "Which keyword starts a conditional block?",
    a: ["if", "else", "switch", "case"],
    correct: 0,
    explain: "Conditional blocks start with if.",
  },

  // === Comparison Operators ===
  {
    q: "What does == compare?",
    a: ["Value only", "Type only", "Value & Type", "Nothing"],
    correct: 0,
    explain: "== compares value only, not type.",
  },

  // === If Else ===
  {
    q: "Which is valid syntax?",
    a: ["if () else", "if {} else {}", "if then else", "if:else"],
    correct: 1,
    explain: "The correct syntax is if(condition){...} else {...}",
  },

  // === Testing sets ===
  {
    q: "&& means?",
    a: ["OR", "AND", "NOT", "EQUAL"],
    correct: 1,
    explain: "&& is the logical AND operator.",
  },

  // === Nested if ===
  {
    q: "Can if statements be nested?",
    a: ["Yes", "No"],
    correct: 0,
    explain: "Yes, if statements can be nested.",
  },

  // === Arrays ===
  {
    q: "Which symbol is used for arrays?",
    a: ["()", "{}", "[]", "<>"],
    correct: 2,
    explain: "Arrays are declared with square brackets [].",
  },

  // === Adding removing ===
  {
    q: "Which method adds element to end?",
    a: ["shift()", "push()", "unshift()", "pop()"],
    correct: 1,
    explain: "push() appends to the end of an array.",
  },

  // === Removing, inserting ===
  {
    q: "Which method removes first element?",
    a: ["shift()", "pop()", "splice()", "slice()"],
    correct: 0,
    explain: "shift() removes the first element.",
  },

  // === For loops ===
  {
    q: "Which loop runs a block repeatedly?",
    a: ["if", "for", "switch", "case"],
    correct: 1,
    explain: "for loop runs repeatedly until condition fails.",
  },

  // === Nested for ===
  {
    q: "Can loops be nested?",
    a: ["Yes", "No"],
    correct: 0,
    explain: "Yes, you can nest for loops.",
  },

  // === Changing case ===
  {
    q: "'abc'.toUpperCase() => ?",
    a: ["ABC", "abc", "error", "Abc"],
    correct: 0,
    explain: "toUpperCase() converts all to uppercase.",
  },

  // === Strings length ===
  {
    q: "'hello'.length = ?",
    a: ["5", "4", "6", "error"],
    correct: 0,
    explain: "'hello' has 5 characters.",
  },

  // === Finding segments ===
  {
    q: "'JavaScript'.includes('Script')?",
    a: ["true", "false"],
    correct: 0,
    explain: "The string contains 'Script', so true.",
  },

  // === Char at location ===
  {
    q: "'World'.charAt(0) => ?",
    a: ["W", "o", "d", "r"],
    correct: 0,
    explain: "charAt(0) returns first char 'W'.",
  },

  // === Replacing characters ===
  {
    q: "'hi hi'.replace('hi','hello') => ?",
    a: ["hello hi", "hi hello", "hello hello", "hi hi"],
    correct: 0,
    explain: "replace() changes only first match: 'hello hi'.",
  },

  // === Example with prompt ===
  {
    q: "What is shown?  alert( 1 + prompt('2') ) with OK typing '3'",
    a: ["'13'", "'4'", "Error", "NaN"],
    correct: 0,
    explain: "prompt returns '3' (string). '1' + '3' = '13'.",
  },
];


// === Shuffle and pick 40 questions ===
const shuffled = QUESTIONS.sort(() => 0.5 - Math.random());
const selected = shuffled.slice(0, 40);

/* =========================
           State
           ========================= */
let idx = 0;
let answers = new Array(QUESTIONS.length).fill(null);
let startTime = 0,
  endTime = 0;

/* =========================
           Elements
           ========================= */
const $ = (sel) => document.querySelector(sel);
const screenStart = $("#screen-start");
const screenQuiz = $("#screen-quiz");
const screenReview = $("#screen-review");
const qNum = $("#qNum");
const qTotal = $("#qTotal");
const qText = $("#qText");
const opts = $("#opts");
const explain = $("#explain");
const bar = $("#bar");
const pillTimer = $("#pill-timer");
const pillTime = $("#pill-time");
const btnStart = $("#btn-start");
const btnPreview = $("#btn-review-questions");
const btnPrev = $("#btn-prev");
const btnNext = $("#btn-next");
const btnCheck = $("#btn-check");
const btnRestart = $("#btn-restart");
const kpiScore = $("#kpi-score");
const kpiCorrect = $("#kpi-correct");
const kpiWrong = $("#kpi-wrong");
const reviewList = $("#review-list");

qTotal.textContent = QUESTIONS.length;

/* =========================
           Render
           ========================= */
function renderQuestion() {
  const item = QUESTIONS[idx];
  qNum.textContent = idx + 1;
  qText.textContent = item.q;
  explain.classList.remove("show");
  explain.textContent = "";

  opts.innerHTML = "";
  item.a.forEach((text, i) => {
    const div = document.createElement("button");
    div.className = "opt";
    div.type = "button";
    div.textContent = text;
    if (answers[idx] === i) div.classList.add("selected");
    div.addEventListener("click", () => {
      answers[idx] = i;
      [...opts.children].forEach((el) => el.classList.remove("selected"));
      div.classList.add("selected");
    });
    opts.appendChild(div);
  });

  // progress
  bar.style.width = `${(idx / QUESTIONS.length) * 100}%`;

  // nav buttons
  btnPrev.disabled = idx === 0;
  btnNext.textContent = idx === QUESTIONS.length - 1 ? "Finish" : "Next";
}

/* =========================
           Interactions
           ========================= */
btnStart.addEventListener("click", () => {
  startTime = Date.now();
  screenStart.style.display = "none";
  screenReview.style.display = "none";
  screenQuiz.style.display = "block";
  renderQuestion();
});

btnPreview.addEventListener("click", () => {
  alert(
    `This quiz has ${QUESTIONS.length} questions, and all the questions are taken up to Chapter 25 of the book.\nPress Start when ready!`
  );
});

btnPrev.addEventListener("click", () => {
  if (idx > 0) {
    idx--;
    renderQuestion();
  }
});

btnNext.addEventListener("click", () => {
  if (idx < QUESTIONS.length - 1) {
    idx++;
    renderQuestion();
  } else {
    // finish
    endTime = Date.now();
    showResults();
  }
});

btnCheck.addEventListener("click", () => {
  const chosen = answers[idx];
  if (chosen == null) {
    alert("Pick an option first 😊");
    return;
  }
  const item = QUESTIONS[idx];
  [...opts.children].forEach((btn, i) => {
    btn.classList.remove("selected");
    btn.classList.add(
      i === item.correct ? "correct" : i === chosen ? "wrong" : ""
    );
  });
  explain.textContent = item.explain;
  explain.classList.add("show");
});

btnRestart.addEventListener("click", () => {
  idx = 0;
  answers = new Array(QUESTIONS.length).fill(null);
  screenReview.style.display = "none";
  screenStart.style.display = "block";
});

/* =========================
           Results
           ========================= */
function showResults() {
  const correct = answers.reduce(
    (n, v, i) => n + (v === QUESTIONS[i].correct),
    0
  );
  const wrong = QUESTIONS.length - correct;
  kpiScore.textContent = `${correct} / ${QUESTIONS.length}`;
  kpiCorrect.textContent = correct;
  kpiWrong.textContent = wrong;

  // time
  const ms = Math.max(0, (endTime || Date.now()) - startTime);
  const sec = Math.round(ms / 1000);
  pillTime.textContent = `Time: ${sec}s`;
  pillTimer.textContent = "Only for JavaScript practice.";

  // build review list
  reviewList.innerHTML = "";
  QUESTIONS.forEach((item, i) => {
    const wrap = document.createElement("div");
    wrap.className = "card";
    wrap.style.marginTop = "10px";
    wrap.innerHTML = `
      <div class="content">
        <div class="muted small">Q${i + 1}</div>
        <div class="q" style="margin:4px 0 6px">${item.q}</div>
        ${item.a
          .map((opt, j) => {
            const isUser = answers[i] === j;
            const isCorrect = j === item.correct;
            const cls = isCorrect ? "badge ok" : isUser ? "badge no" : "pill";
            const label = isCorrect
              ? "Correct"
              : isUser
              ? "Your Answer"
              : "Option";
            return `<div style="margin:4px 0">
            <span class="${cls}" style="margin-right:8px">${label}</span>
            <span>${opt}</span>
          </div>`;
          })
          .join("")}
        <div class="muted" style="margin-top:8px">${item.explain}</div>
      </div>`;
    reviewList.appendChild(wrap);
  });

  screenQuiz.style.display = "none";
  screenReview.style.display = "block";
}

/* =========================
           Tiny Tests (manual)
           ========================= */
window.__quizTests = {
  run() {
    const t = [];
    t.push(["Question count", QUESTIONS.length >= 10]);
    t.push([
      "Returns are numbers",
      QUESTIONS.every((q) => Number.isInteger(q.correct)),
    ]);
    t.push(["Answers length match", QUESTIONS.every((q) => q.a.length >= 2)]);
    console.table(t.map(([name, pass]) => ({ name, pass })));
    alert("Ran " + t.length + " tests.\nCheck console for results.");
  },
};

