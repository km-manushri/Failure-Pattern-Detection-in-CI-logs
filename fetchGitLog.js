// fetchGitLog.js
// Fetches git log and runs failure pattern detection

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const DETECTOR = path.join(__dirname, 'failurePatternDetector.js');
const LOG_FILE = path.join(__dirname, 'git_log.txt');

function isGitRepo() {
  return fs.existsSync(path.join(__dirname, '.git'));
}

function fetchGitLog() {
  if (!isGitRepo()) {
    console.error('Error: This folder is not a git repository. Please run this script in a folder with a .git directory.');
    process.exit(1);
  }
  try {
    execSync(`git log --oneline --decorate --all > ${LOG_FILE}`, { stdio: 'inherit' });
    console.log(`Git log saved to ${LOG_FILE}`);
  } catch (err) {
    console.error('Error running git log:', err.message);
    process.exit(1);
  }
}

function runDetector() {
  try {
    execSync(`node ${DETECTOR} git_log.txt`, { stdio: 'inherit' });
  } catch (err) {
    console.error('Error running failure pattern detector:', err.message);
    process.exit(1);
  }
}

function main() {
  fetchGitLog();
  runDetector();
}

main();
