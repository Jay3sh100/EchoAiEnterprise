const { Project, SyntaxKind } = require('ts-morph');

const project = new Project();
project.addSourceFilesAtPaths("src/api/**/*.ts");

for (const sourceFile of project.getSourceFiles()) {
    console.log(`Processing ${sourceFile.getBaseName()}...`);

    // 1. Clear array initializers for variables that look like mock data or stores
    const variables = sourceFile.getVariableDeclarations();
    for (const v of variables) {
        const name = v.getName();
        // Clear if it's a store, mock, or a big static config that represents data
        if (name.includes('Store') || name.startsWith('MOCK_') || name.startsWith('mock')) {
            const init = v.getInitializer();
            if (init && init.getKind() === SyntaxKind.ArrayLiteralExpression) {
                v.setInitializer('[]');
                console.log(`  Cleared array: ${name}`);
            }
        }
    }

    // 2. Simplify functions that have AiRuntime.execute checks for 'not_configured'
    const functions = sourceFile.getFunctions();
    for (const f of functions) {
        const ifStmts = f.getDescendantsOfKind(SyntaxKind.IfStatement);
        let simplified = false;
        for (const ifStmt of ifStmts) {
            const condition = ifStmt.getExpression().getText();
            if (condition.includes('not_configured')) {
                const thenStatement = ifStmt.getThenStatement();
                let returnCode = '';
                if (thenStatement.getKind() === SyntaxKind.Block) {
                    // Extract statements inside the block
                    returnCode = thenStatement.getChildSyntaxList().getText();
                } else {
                    returnCode = thenStatement.getText();
                }
                
                // Replace the function body
                f.setBodyText(`await new Promise(r => setTimeout(r, 200));\n${returnCode}`);
                console.log(`  Simplified function via AiRuntime check: ${f.getName()}`);
                simplified = true;
                break;
            }
        }
        
        // 3. For functions that don't have AiRuntime checks, let's see if they just return a hardcoded ArrayLiteral
        if (!simplified) {
            const returnStmts = f.getDescendantsOfKind(SyntaxKind.ReturnStatement);
            for (const ret of returnStmts) {
                const expr = ret.getExpression();
                if (expr && expr.getKind() === SyntaxKind.ArrayLiteralExpression) {
                    if (expr.getElements().length > 0) {
                        expr.replaceWithText('[]');
                        console.log(`  Cleared returned array in function: ${f.getName()}`);
                    }
                }
            }
        }
    }
}

project.saveSync();
console.log("Done!");
