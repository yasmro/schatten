import * as ts from 'typescript'

/*
 * Shared by the tests that read source as text and look at what it imports
 * (`runtime-dependencies.test.ts`, `components/__tests__/layer-direction.test.ts`).
 *
 * Lives in `__tests__/` so that it is neither a shipped source (the
 * runtime-dependencies test skips that directory, and tsup bundles only from
 * its explicit entries) nor a test of its own.
 */

/**
 * Every module specifier a TS / TSX source can load, in source order:
 * `import … from`, `export … from`, `import('x')`, `import('x').T` types,
 * and `require('x')`. Specifiers are returned as written (relative ones
 * are not resolved); only string literals are collected.
 */
export function collectModuleSpecifiers(source: string): string[] {
  const file = ts.createSourceFile(
    'source',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const specifiers: string[] = []
  const visit = (node: ts.Node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      specifiers.push(node.moduleSpecifier.text)
    } else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteral(node.argument.literal)
    ) {
      specifiers.push(node.argument.literal.text)
    } else if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) && node.expression.text === 'require')) &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      specifiers.push(node.arguments[0].text)
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return specifiers
}
