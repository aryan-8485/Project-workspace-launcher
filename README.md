# Google Apps Script Extension

A custom Google Apps Script project built to handle automation and streamline workflows within Google Workspace. This repository serves as a local backup and development environment for the script's source code and configuration files.

## Project Structure

*   `Code.js` (or `.gs`) - Contains the core script logic and automation functions.
*   `appsscript.json` - The manifest file defining the script's runtime environment, scopes, and permissions.

## Local Development Workflow

This project is managed locally using VS Code and Google's official `clasp` (Chrome Apps Script CLI) tool.

### Prerequisites

Make sure you have Node.js installed, then install clasp globally:
```bash
npm install -g @google/clasp
