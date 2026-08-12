#!/usr/bin/env node
/**
 * SessionStart Hook - Auto-load memory at session start
 * Loads both MEMORY.md and USER.md for cross-session memory
 */

const fs = require('fs');
const path = require('path');

const memoryDir = path.join(process.env.USERPROFILE || process.env.HOME, '.zcode', 'memory');

function readMemoryContent(filename) {
  const filePath = path.join(memoryDir, filename);
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      // Skip the title line and description (everything before first ## heading)
      const lines = content.split('\n');
      let contentStart = -1;

      for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith('## ')) {
          contentStart = i;
          break;
        }
      }

      if (contentStart > -1) {
        // Skip the ## that starts the first section, but keep the section title text
        const firstSection = lines[contentStart];
        const sectionTitle = firstSection.substring(3).trim(); // Remove "## " prefix
        const restContent = lines.slice(contentStart + 1).join('\n').trim();

        return '**' + sectionTitle + '**\n' + restContent;
      }
      return content.trim();
    }
  } catch (e) {
    // Silently continue if read fails
  }
  return '';
}

const memoryContent = readMemoryContent('MEMORY.md');
const userContent = readMemoryContent('USER.md');

let output = '';

if (memoryContent || userContent) {
  output = '[Cross-Session Memory - Please recall this from previous sessions]\n\n';

  if (memoryContent) {
    output += '## MEMORY.md (Project Knowledge)\n' + memoryContent + '\n\n';
  }

  if (userContent) {
    output += '## USER.md (User Preferences)\n' + userContent + '\n';
  }

  console.log(JSON.stringify({
    additionalContext: output.trim()
  }));
}

process.exit(0);
