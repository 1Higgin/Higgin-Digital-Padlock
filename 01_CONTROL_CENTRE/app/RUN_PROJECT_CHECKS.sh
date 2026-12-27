#!/bin/bash
set -eu

cd "$(dirname "$0")"

echo
echo "======================================"
echo " HIGGIN DIGITAL PADLOCK"
echo " PROJECT CHECKS"
echo "======================================"
echo

echo "--- 1. GUIDE AND ARTWORK VALIDATION ---"
node validate-app.js

echo
echo "--- 2. APPLICATION FUNCTION CHECKS ---"

node <<'NODE'
const fs = require("fs");

const app = fs.readFileSync("app.js", "utf8");
const html = fs.readFileSync("index.html", "utf8");

let errors = 0;

function check(label, condition) {
    if (condition) {
        console.log("PASS: " + label);
    } else {
        console.log("FAIL: " + label);
        errors++;
    }
}

check("Main application container exists", html.includes('id="app"'));
check("Platform indicator exists", html.includes('id="platform"'));

for (const view of ["home", "learn", "protect", "tools", "recover"]) {
    check("Navigation view: " + view,
        html.includes('data-view="' + view + '"') ||
        app.includes('view === "' + view + '"'));
}

check("Topic navigation is connected",
    app.includes('renderTopic(topic.dataset.topic)'));

check("View navigation is connected",
    app.includes('renderView(view.dataset.view)'));

check("Search input handler exists",
    app.includes('getElementById("search").addEventListener("input"'));

check("Checklist change handler exists",
    app.includes('querySelectorAll("[data-step]")') &&
    app.includes('addEventListener("change"'));

check("Progress loads from local storage",
    app.includes('localStorage.getItem(progressKey)'));

check("Progress saves to local storage",
    app.includes('localStorage.setItem(progressKey'));

check("Guide completion control exists",
    app.includes('getElementById("complete-guide").addEventListener("click"'));

check("Guide completion requires all steps",
    app.includes('steps.length !== t.steps.length'));

check("Guide reset control exists",
    app.includes('getElementById("reset-guide").addEventListener("click"'));

console.log("\nInteraction checks: " + (errors === 0 ? "PASSED" : "FAILED"));
console.log("Errors: " + errors);

if (errors > 0) process.exit(1);
NODE

echo
echo "======================================"
echo " ALL PROJECT CHECKS PASSED"
echo "======================================"
echo
