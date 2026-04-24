// Imports from: all files in Questions and Thursday Pratice
// Used by: project entry point for the full run
console.log("=== BRIDGE WEEK 1 PROJECT RUNNER ===");

const scripts = [
  { path: "./Questions/practice", run: "runBasicPracticeDemo" },
  { path: "./Questions/Q1/Q1", run: "runQ1Demo" },
  { path: "./Questions/Q2/Q2", run: "runQ2Demo" },
  { path: "./Questions/Q3/Q3", run: "runQ3Demo" },
  { path: "./Questions/Q4/Q4", run: "runQ4Demo" },
  { path: "./Questions/Q5/Q5", run: "runQ5Demo" },
  { path: "./Thursday Pratice/practice" },
  { path: "./Thursday Pratice/thursday" },
  { path: "./Thursday Pratice/warmup" }
];

scripts.forEach((script) => {
  console.log(`\n--- Running ${script.path} ---`);
  const loadedModule = require(script.path);

  if (script.run && typeof loadedModule[script.run] === "function") {
    loadedModule[script.run]();
  }
});
