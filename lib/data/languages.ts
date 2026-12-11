// export type Language = {
//   icon: string;
//   name: string;
//   runtime: string;
//   glow: string; // brand color — drives card glow + icon hover glow
//   src : string
// };

// export const languages: Language[] = [
//   { icon: "Py", name: "Python",     runtime: "python-3.14",                  glow: "#FFD43B", src : "/assets/languages/python.svg" },
//   { icon: "C",  name: "C",          runtime: "gcc-15",                glow: "#A8B9CC", src : "/assets/languages/c.svg" },
//   { icon: "C+", name: "C++",        runtime: "g++-15",                glow: "#F34B7D", src : "/assets/languages/c-plusplus.svg" },
//   { icon: "Ja", name: "Java",       runtime: "openjdk-25",            glow: "#ED8B00", src : "/assets/languages/java.svg" },
//   { icon: "C#", name: "C#",         runtime: "dotnet-csharp-9",                glow: "#9B4F96", src : "/assets/languages/csharp.svg" },
//   { icon: "F#", name: "F#",         runtime: "dotnet-fsharp-9",                glow: "#378BBA", src : "/assets/languages/fsharp.svg" },
//   { icon: "Go", name: "Go",         runtime: "go-1.26",                  glow: "#00ADD8", src : "/assets/languages/golang.svg" },
//   { icon: "Ru", name: "Rust",       runtime: "rust-1.93",                  glow: "#E8622C", src : "/assets/languages/rust.svg" },
//   { icon: "PH", name: "PHP",        runtime: "php-8.5",                   glow: "#777BB4", src : "/assets/languages/php.svg" },
//   { icon: "Rb", name: "Ruby",       runtime: "ruby-4.0",                   glow: "#CC342D", src : "/assets/languages/ruby.svg" },
//   { icon: "Ha", name: "Haskell",    runtime: "haskell-9.12",                  glow: "#8674B8", src : "/assets/languages/haskell.svg" },
//   { icon: "Ty", name: "TypeScript", runtime: "typescript-deno", glow: "#3178C6", src : "/assets/languages/typescript.svg" },
// ];

export interface Language {
  icon: string;
  name: string;
  runtime: string;
  glow: string;
  src: string;
  snippet: string;
}

export const languages: Language[] = [
  {
    icon: "HT",
    name: "HTML",
    runtime: "html5",
    glow: "#E34F26",
    src: "/assets/languages/html5.svg",
    snippet: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CodePad HTML5 Sandbox</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #101118;
      color: #c0caf5;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 24px;
      text-align: center;
    }
    .card {
      background: #16161e;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 32px;
      max-width: 440px;
      width: 100%;
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4);
    }
    h1 {
      font-size: 24px;
      margin-bottom: 8px;
      color: #ffffff;
      font-weight: 500;
    }
    h1 span {
      color: #7aa2f7;
    }
    p {
      font-size: 14px;
      color: #a9b1d6;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    button {
      background: #7aa2f7;
      color: #101118;
      border: none;
      padding: 10px 22px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    button:hover {
      background: #89b4fa;
      transform: translateY(-1px);
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello from <span>HTML5</span></h1>
    <p>Live sandbox with real-time compilation, CSS styles & JavaScript execution.</p>
    <button id="counterBtn" onclick="increment()">Clicks: 0</button>
  </div>

  <script>
    let count = 0;
    function increment() {
      count++;
      document.getElementById('counterBtn').innerText = 'Clicks: ' + count;
      console.log('Button clicked! Current count:', count);
    }
  </script>
</body>
</html>
`,
  },
  {
    icon: "Py",
    name: "Python",
    runtime: "python-3.14",
    glow: "#FFD43B",
    src: "/assets/languages/python.svg",
    snippet: `# Python 3.14 Starter
def main():
    name = "World"
    print(f"Hello, {name}!")

if __name__ == "__main__":
    main()
`,
  },
  {
    icon: "C",
    name: "C",
    runtime: "gcc-15",
    glow: "#A8B9CC",
    src: "/assets/languages/c.svg",
    snippet: `// C (GCC 15) Starter
#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");
    return 0;
}
`,
  },
  {
    icon: "C+",
    name: "C++",
    runtime: "g++-15",
    glow: "#F34B7D",
    src: "/assets/languages/c-plusplus.svg",
    snippet: `// C++ (G++ 15) Starter
#include <iostream>
#include <string>

int main() {
    std::string target = "World";
    std::cout << "Hello, " << target << "!" << std::endl;
    return 0;
}
`,
  },
  {
    icon: "Ja",
    name: "Java",
    runtime: "openjdk-25",
    glow: "#ED8B00",
    src: "/assets/languages/java.svg",
    snippet: `// Java (OpenJDK 25) Starter
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
`,
  },
  {
    icon: "C#",
    name: "C#",
    runtime: "dotnet-csharp-9",
    glow: "#9B4F96",
    src: "/assets/languages/csharp.svg",
    snippet: `// C# (.NET 9) Starter
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
    }
}
`,
  },
  {
    icon: "F#",
    name: "F#",
    runtime: "dotnet-fsharp-9",
    glow: "#378BBA",
    src: "/assets/languages/fsharp.svg",
    snippet: `// F# (.NET 9) Starter
open System

printfn "Hello, World!"
`,
  },
  {
    icon: "Go",
    name: "Go",
    runtime: "go-1.26",
    glow: "#00ADD8",
    src: "/assets/languages/golang.svg",
    snippet: `// Go Starter
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
`,
  },
  {
    icon: "Ru",
    name: "Rust",
    runtime: "rust-1.93",
    glow: "#E8622C",
    src: "/assets/languages/rust.svg",
    snippet: `// Rust Starter
fn main() {
    let target = "World";
    println!("Hello, {}!", target);
}
`,
  },
  {
    icon: "PH",
    name: "PHP",
    runtime: "php-8.5",
    glow: "#777BB4",
    src: "/assets/languages/php.svg",
    snippet: `<?php
// PHP 8.5 Starter
$greeting = "Hello, World!";
echo $greeting . PHP_EOL;
`,
  },
  {
    icon: "Rb",
    name: "Ruby",
    runtime: "ruby-4.0",
    glow: "#CC342D",
    src: "/assets/languages/ruby.svg",
    snippet: `# Ruby Starter
def greet(name = "World")
  puts "Hello, #{name}!"
end

greet
`,
  },
  {
    icon: "Ha",
    name: "Haskell",
    runtime: "haskell-9.12",
    glow: "#8674B8",
    src: "/assets/languages/haskell.svg",
    snippet: `-- Haskell Starter
main :: IO ()
main = putStrLn "Hello, World!"
`,
  },
  {
    icon: "Ty",
    name: "TypeScript",
    runtime: "typescript-deno",
    glow: "#3178C6",
    src: "/assets/languages/typescript.svg",
    snippet: `// TypeScript (Deno) Starter
interface Greeting {
  target: string;
}

const greet = (config: Greeting): void => {
  console.log(\`Hello, \${config.target}!\`);
};

greet({ target: "World" });
`,
  },
];