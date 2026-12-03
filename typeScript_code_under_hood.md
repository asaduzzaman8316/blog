# Title: What Happens to TypeScript Code Under the Hood During Compilation (tsc), and What Role Does tsconfig.json Play?

Introduction:
TypeScript is a superset of JavaScript, which means every JavaScript code is also valid TypeScript code. But browsers and Node.js cannot run TypeScript code directly. That is why we need to compile the TypeScript code into JavaScript code. To compile the code, we need to use the TypeScript compiler (tsc, in turn our .ts file into plain .js file.

Detailed Explanation with Code Examples:
When you write code into a .ts file, the TypeScript Language Server (LSP) watches your code and gives you feedback in your editor, like errors and suggestions, while you type. Then, when you run tsc, the compiler first checks your types, then removes all the type annotations, interfaces, and other TypeScript-only code, and finally produces clean JavaScript Code.

Example:
```TypeScript
const name: string = "Asaduzzman Asad";

console.log(name);
```
after compiled,

```Javascript
const name = "Asaduzzaman Asad";
```

You can compile one file with tsc filename.ts, or use tsc --watch to recompile automatically whenever a file changes. The tsconfig.json file controls this whole process. It's created with tsc --init, and it tells tsc which files to include, which JavaScript version to target, and where the output should go.

Example:
```json

{
    "compilerOptions":{
        "rootDir", "./src",
        "outDir", "./dist"
    }
}
```

With this setup, your .ts file stays in src, and the compiled .js file goes to dist.

Conclusion:

tsc checks your types and turns TypeScript into JavaScript that browsers and Node.js can run, while tsconfig.json tells the compiler how to do that job. They keep your code safe while writing and simple when running.