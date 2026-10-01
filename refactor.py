import os
import re

def get_relative_path(from_file, to_file):
    from_dir = os.path.dirname(from_file)
    rel = os.path.relpath(to_file, from_dir)
    rel = rel.replace('\\', '/')
    if not rel.startswith('.'):
        rel = './' + rel
    if rel.endswith('.ts') or rel.endswith('.tsx'):
        rel = rel[:rel.rfind('.')]
    return rel

def refactor_file(filepath, hook_path):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the mockDashboard import
    import_pattern = re.compile(r"import\s+\{([^}]+)\}\s+from\s+['\"](?:\.\./)+data/mockDashboard['\"];?\n")
    match = import_pattern.search(content)
    if not match:
        return False
        
    imported_vars = [v.strip() for v in match.group(1).split(',')]
    mock_vars = [v for v in imported_vars if v.startswith('MOCK_')]
    other_vars = [v for v in imported_vars if not v.startswith('MOCK_')]
    
    if not mock_vars:
        return False

    # Compute new import string
    new_import = ""
    if other_vars:
        new_import += f"import {{ {', '.join(other_vars)} }} from '{match.group(0).split('from')[1].strip().strip(';')}';\n"
    
    rel_hook_path = get_relative_path(filepath, hook_path)
    new_import += f"import {{ useAppData }} from '{rel_hook_path}';\n"

    content = content[:match.start()] + new_import + content[match.end():]

    # Find component body to insert the hook call
    # Matches `export default function Name(...) {` or `export function Name(...) {`
    func_pattern = re.compile(r"(export\s+(?:default\s+)?function\s+[a-zA-Z0-9_]+\s*\([^)]*\)\s*\{)")
    
    # We will alias the hook variables to match the mock constants
    # org: MOCK_ORG, stats: MOCK_STATS, etc.
    alias_map = {
        'MOCK_ORG': 'org',
        'MOCK_STATS': 'stats',
        'MOCK_QUICK_ACTIONS': 'quickActions',
        'MOCK_MEETINGS': 'meetings',
        'MOCK_DOCUMENTS': 'documents',
        'MOCK_PROJECTS': 'projects',
        'MOCK_MEMBERS': 'members'
    }
    
    destructures = []
    for mv in mock_vars:
        if mv in alias_map:
            destructures.append(f"{alias_map[mv]}: {mv}")
        else:
            destructures.append(mv)
            
    hook_call = f"\n  const {{ {', '.join(destructures)} }} = useAppData();\n"
    
    func_match = func_pattern.search(content)
    if func_match:
        content = content[:func_match.end()] + hook_call + content[func_match.end():]
    else:
        # Try arrow function `const Name = (...) => {`
        arrow_pattern = re.compile(r"(const\s+[a-zA-Z0-9_]+\s*=\s*\([^)]*\)\s*(?::\s*[^=]+)?=>\s*\{)")
        arrow_match = arrow_pattern.search(content)
        if arrow_match:
            content = content[:arrow_match.end()] + hook_call + content[arrow_match.end():]
        else:
            print(f"Could not find component body in {filepath}")
            return False

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
    return True

def main():
    root_dir = r"e:\ttt\EchoAiEnterprise\src"
    hook_path = r"e:\ttt\EchoAiEnterprise\src\hooks\useAppData.ts"
    count = 0
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts'):
                filepath = os.path.join(subdir, file)
                if filepath != hook_path:
                    if refactor_file(filepath, hook_path):
                        count += 1
                        print(f"Refactored: {filepath}")
    
    print(f"Total refactored: {count}")

if __name__ == "__main__":
    main()
