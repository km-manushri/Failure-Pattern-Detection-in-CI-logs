// fetchJenkinsLog.js
// Standalone script to fetch Jenkins console log and run failure pattern detection

const fs = require('fs');
const path = require('path');
const axios = require('axios');

const PATTERN_FILE = path.join(__dirname, 'patterns.json');
const DETECTOR = path.join(__dirname, 'failurePatternDetector.js');

async function fetchJenkinsLog(url, username, token, outFile) {
  const response = await axios.get(url, {
    auth: { username, password: token }
  });
  fs.writeFileSync(outFile, response.data);
  console.log(`Jenkins log saved to ${outFile}`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.log('Usage: node fetchJenkinsLog.js <jenkins_console_url> <username> <token>');
    process.exit(1);
  }
  const [url, username, token] = args;
  const outFile = path.join(__dirname, 'jenkins_log.txt');
  await fetchJenkinsLog(url, username, token, outFile);
  // Run the detector script on the downloaded log
  const { execSync } = require('child_process');
  execSync(`node ${DETECTOR} jenkins_log.txt`, { stdio: 'inherit' });
}

if (require.main === module) {
  main();
}
