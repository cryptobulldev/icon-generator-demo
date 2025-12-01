const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Icon Generator project...\n');

// Install root dependencies
console.log('📦 Installing root dependencies...');
execSync('npm install', { stdio: 'inherit' });

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
process.chdir('backend');
execSync('npm install', { stdio: 'inherit' });

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
process.chdir('../frontend');
execSync('npm install', { stdio: 'inherit'});

// Setup Husky
console.log('\n🐕 Setting up Husky...');
process.chdir('..');
if (!fs.existsSync('.husky')) {
  execSync('npx husky install', { stdio: 'inherit' });
}

console.log('\n✅ Setup complete!');
console.log('\n📝 Next steps:');
console.log('1. Create backend/.env with REPLICATE_API_TOKEN');
console.log('2. Create frontend/.env with REACT_APP_API_URL');
console.log('3. Run "npm run dev:backend" in one terminal');
console.log('4. Run "npm run dev:frontend" in another terminal');

