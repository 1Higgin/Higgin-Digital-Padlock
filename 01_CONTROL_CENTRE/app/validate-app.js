const fs = require("fs");
const vm = require("vm");
const path = require("path");

const appFile = "app.js";
const source = fs.readFileSync(appFile, "utf8");
let errors = 0;
let warnings = 0;

function pass(message) {
  console.log("PASS: " + message);
}

function fail(message) {
  console.log("FAIL: " + message);
  errors++;
}

function warn(message) {
  console.log("WARNING: " + message);
  warnings++;
}

// Extract a JavaScript array or object safely.
function extractValue(marker, opening, closing) {
  const markerPosition = source.indexOf(marker);
  if (markerPosition < 0) throw new Error("Cannot find " + marker);

  const start = source.indexOf(opening, markerPosition);
  if (start < 0) throw new Error("Cannot find opening delimiter");

  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let i = start; i < source.length; i++) {
    const c = source[i];

    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === quote) quote = null;
      continue;
    }

    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      continue;
    }

    if (c === opening) depth++;
    if (c === closing) {
      depth--;
      if (depth === 0) {
        return source.slice(start, i + 1);
      }
    }
  }

  throw new Error("Unclosed data structure: " + marker);
}

let topics;
let artwork;

try {
  const topicCode = extractValue("const topics =", "[", "]");
  topics = vm.runInNewContext(topicCode, {}, { timeout: 1000 });
  pass("Topic definitions can be read.");
} catch (e) {
  fail("Cannot read topic definitions: " + e.message);
  process.exit(1);
}

try {
  const artworkCode = extractValue("const artwork =", "{", "}");
  artwork = vm.runInNewContext("(" + artworkCode + ")", {}, { timeout: 1000 });
  pass("Artwork mapping can be read.");
} catch (e) {
  fail("Cannot read artwork mapping: " + e.message);
  process.exit(1);
}

// Check topic IDs and required fields.
const ids = new Set();

for (const topic of topics) {
  if (!topic.id || typeof topic.id !== "string") {
    fail("Topic has a missing or invalid ID.");
    continue;
  }

  if (ids.has(topic.id)) fail("Duplicate topic ID: " + topic.id);
  else ids.add(topic.id);

  for (const field of ["name", "group", "summary"]) {
    if (typeof topic[field] !== "string" || !topic[field].trim()) {
      fail(topic.id + ": missing or empty " + field);
    }
  }

  if (typeof topic.ready !== "boolean") {
    fail(topic.id + ": ready must be true or false.");
  }

  if (topic.ready) {
    for (const field of ["intro", "why", "verify", "caution"]) {
      if (typeof topic[field] !== "string" || !topic[field].trim()) {
        fail(topic.id + ": ready guide missing " + field);
      }
    }

    if (!Array.isArray(topic.steps) || topic.steps.length === 0) {
      fail(topic.id + ": ready guide has no checklist steps.");
    } else {
      topic.steps.forEach((step, index) => {
        if (
          !Array.isArray(step) ||
          step.length < 2 ||
          step.length > 2 ||
          step.some(value => typeof value !== "string" || !value.trim())
        ) {
          fail(topic.id + ": invalid checklist entry at step " + (index + 1));
        }
      });
    }
  }
}


// Validate the separate expandable lesson catalogue.
try {
  const lessonCode = extractValue("const stepLessons =", "{", "}");
  const stepLessons = vm.runInNewContext("(" + lessonCode + ")", {}, {timeout: 1000});

  if (!stepLessons || typeof stepLessons !== "object" || Array.isArray(stepLessons)) {
    fail("Step lesson catalogue must be an object.");
  } else {
    pass("Step lesson catalogue can be read.");

    for (const [topicId, entries] of Object.entries(stepLessons)) {
      const topic = topics.find(item => item.id === topicId);

      if (!topic) {
        fail("Lessons reference unknown topic: " + topicId);
        continue;
      }

      if (!Array.isArray(entries)) {
        fail(topicId + ": lesson entries must be an array.");
        continue;
      }

      if (entries.length !== topic.steps.length) {
        fail(topicId + ": lesson count does not match checklist step count.");
      }

      entries.forEach((lesson, index) => {
        if (!lesson || typeof lesson !== "object" || Array.isArray(lesson)) {
          fail(topicId + ": invalid lesson at step " + (index + 1));
          return;
        }

        for (const field of ["what", "why", "check", "caution"]) {
          if (typeof lesson[field] !== "string" || !lesson[field].trim()) {
            fail(topicId + ": lesson " + (index + 1) + " missing " + field);
          }
        }

        if (!Array.isArray(lesson.how) || lesson.how.length < 2 ||
            lesson.how.some(item => typeof item !== "string" || !item.trim())) {
          fail(topicId + ": lesson " + (index + 1) + " has incomplete practical instructions.");
        }
      });

      pass(topicId + ": " + entries.length + " structured lessons checked.");
    }
  }
} catch (error) {
  fail("Cannot validate step lesson catalogue: " + error.message);
}

pass("Checked " + topics.length + " topic definitions.");

// Check artwork mappings.
for (const [id, filename] of Object.entries(artwork)) {
  if (!ids.has(id)) {
    fail("Artwork mapping references unknown topic: " + id);
    continue;
  }

  if (typeof filename !== "string" || !filename.trim()) {
    fail(id + ": invalid artwork filename.");
    continue;
  }

  const imagePath = path.join("assets", "artwork", filename);

  if (!fs.existsSync(imagePath)) {
    fail(id + ": artwork file missing: " + imagePath);
  } else {
    pass(id + ": artwork file exists.");
  }
}

// Check JavaScript syntax.
const { spawnSync } = require("child_process");
const syntax = spawnSync("node", ["--check", appFile], { encoding: "utf8" });

if (syntax.status === 0) {
  pass("app.js syntax check.");
} else {
  fail("app.js syntax check failed.");
  console.log(syntax.stderr);
}

console.log("\n--- VALIDATION SUMMARY ---");
console.log("Topics checked: " + topics.length);
console.log("Errors: " + errors);
console.log("Warnings: " + warnings);

if (errors > 0) {
  console.log("RESULT: FAILED — corrections required.");
  process.exit(1);
} else {
  console.log("RESULT: PASSED — no validation errors found.");
}
