# Failure Pattern Detector (Jenkins & Git Logs)

This Node.js project detects failure patterns in CI logs, including Jenkins and Git logs. It supports local log files and Jenkins API integration.

## Features
- Configurable failure patterns (regex)
- Console and JSON report output
- Jenkins API integration (fetch logs directly)
- Easy to extend for more patterns

## Usage
1. Place your CI log file (Jenkins, Git, or any text log) in the project directory.
2. Run:
   ```powershell
   node failurePatternDetector.js <your_log_file>
   ```
3. To generate a JSON report:
   ```powershell
   node failurePatternDetector.js <your_log_file> --json
   ```

## Jenkins API Integration
1. Install axios:
   ```powershell
   npm install axios
   ```
2. Run:
   ```powershell
   node failurePatternDetector.js <jenkins_log_url> --jenkins <username> <token>
   ```

## Exporting Logs
- Jenkins: Save "Console Output" as text file.
- Git: `git log --oneline --decorate --all > git_log.txt`
- GitHub Actions: Download workflow log as text file.

## Customizing Patterns
Edit `patterns.json` to add or modify failure patterns.
