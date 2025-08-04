#!/usr/bin/env node

const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function main() {
  console.log('🚀 Remote App Generator');
  console.log('========================');
  
  const name = await askQuestion('Enter the name of the remote app: ');
  if (!name) {
    console.error('❌ Name is required');
    process.exit(1);
  }
  
  const portInput = await askQuestion('Enter the port number (default: 4203): ');
  const port = portInput ? parseInt(portInput) : 4203;
  
  if (isNaN(port) || port < 1000 || port > 65535) {
    console.error('❌ Invalid port number');
    process.exit(1);
  }
  
  rl.close();
  
  console.log(`\n🔧 Generating remote app "${name}" on port ${port}...`);
  
  try {
    execSync(`node scripts/create-remote-app.js ${name} ${port}`, {
      stdio: 'inherit',
      cwd: process.cwd()
    });
    
  } catch (error) {
    console.error('❌ Error generating remote app:', error.message);
    process.exit(1);
  }
}

main().catch(console.error); 