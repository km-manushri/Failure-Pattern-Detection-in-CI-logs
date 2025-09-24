// failurePatternDetector.js
// Detects failure patterns in CI logs and generates a report
// Supports Jenkins API integration

const fs = require('fs');
const path = require('path');
const axios = require('axios');

function loadPatterns(patternFile) {
  const raw = fs.readFileSync(patternFile, 'utf-8');
  const patternList = JSON.parse(raw);
  return patternList.map(p => new RegExp(p, 'i'));
}

function detectPatterns(logText, patterns) {
  const lines = logText.split('\n');
  const matches = [];
  lines.forEach((line, idx) => {
    patterns.forEach((pattern) => {
      if (pattern.test(line)) {
        matches.push({
          line: idx + 1,
          text: line.trim(),
          pattern: pattern.toString()
        });
      }
    });
  });
  return matches;
}

function printReport(results) {
  if (results.length === 0) {
    console.log('No failure patterns detected.');
  } else {
    console.log('Detected failure patterns:');
    results.forEach((match) => {
      console.log(`Line ${match.line}: ${match.text} [Pattern: ${match.pattern}]`);
    });
  }
}

function saveJsonReport(results, outFile) {
  fs.writeFileSync(outFile, JSON.stringify(results, null, 2));
  console.log(`JSON report saved to ${outFile}`);
}

async function fetchJenkinsLog(url, username, token) {
  const response = await axios.get(url, {
    auth: { username, password: token }
  });
  return response.data;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log('Usage: node failurePatternDetector.js <logfile|jenkins_url> [--json] [--jenkins <username> <token>]');
    process.exit(1);
  }
  const input = args[0];
  const jsonOut = args.includes('--json');
  const jenkinsIdx = args.indexOf('--jenkins');
  const patternFile = path.join(__dirname, 'patterns.json');

  let logText = '';
  if (jenkinsIdx !== -1 && args.length > jenkinsIdx + 2) {
    // Fetch Jenkins log
    const username = args[jenkinsIdx + 1];
    const token = args[jenkinsIdx + 2];
    logText = await fetchJenkinsLog(input, username, token);
  } else {
    if (!fs.existsSync(input)) {
      console.error('Log file not found:', input);
      process.exit(1);
    }
    logText = fs.readFileSync(input, 'utf-8');
  }
  if (!fs.existsSync(patternFile)) {
    console.error('Pattern file not found:', patternFile);
    process.exit(1);
  }

  const patterns = loadPatterns(patternFile);
  const results = detectPatterns(logText, patterns);

  printReport(results);
  if (jsonOut) {
    saveJsonReport(results, 'failure_report.json');
  }
}

if (require.main === module) {
  main();
}
