const fs = require('fs');
const path = require('path');

function getFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  const fileList = fs.readdirSync(dir);
  for (const file of fileList) {
    const name = path.join(dir, file);
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, files);
    } else if (name.endsWith('.tsx')) {
      files.push(name);
    }
  }
  return files;
}

const targetDirs = [
  path.join(__dirname, '../src/pages/dashboard'),
  path.join(__dirname, '../src/pages/organization/components/dashboard')
];

let allFiles = [];
targetDirs.forEach(dir => getFiles(dir, allFiles));

for (const file of allFiles) {
  let content = fs.readFileSync(file, 'utf-8');
  
  if (content.includes('MOCK_') && content.includes('import { MOCK_')) {
    // 1. Calculate relative path to DashboardDataContext
    const contextPath = path.resolve(__dirname, '../src/context/DashboardDataContext');
    const fileDir = path.dirname(file);
    let relativePath = path.relative(fileDir, contextPath).replace(/\\/g, '/');
    if (!relativePath.startsWith('.')) relativePath = './' + relativePath;

    // 2. Replace the import
    content = content.replace(
      /import\s+\{\s*MOCK_[A-Z_]+\s*\}\s+from\s+['"][^'"]+['"];?/g,
      `import { useDashboardData } from '${relativePath}';`
    );

    // 3. Replace the destructured constant
    content = content.replace(
      /const\s+\{([^}]+)\}\s*=\s*MOCK_[A-Z_]+\s*;/g,
      `const { data, loading } = useDashboardData();\n  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;\n  const { $1 } = data;`
    );

    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Refactored: ${path.basename(file)}`);
  }
}
console.log('Done refactoring widgets.');
