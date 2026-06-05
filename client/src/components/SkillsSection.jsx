import React, { useState } from "react";
import { Terminal, RefreshCw, Play, CheckCircle2 } from "lucide-react";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Web Basics",
      emoji: "🌐",
      skills: [
        {
          name: "HTML5",
          level: 90,
          desc: "Markup structure, semantic tags, forms, accessibility, and responsive layouts.",
          codeSnippet: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Portfolio</title>
  </head>
  <body>
    <header><h1>Portfolio</h1></header>
  </body>
</html>`,
          terminalSequence: [
            "Parsing HTML document structure...",
            "Building semantic sections and headings...",
            "Rendering markup to browser DOM...",
            "HTML skeleton ready for styling"
          ]
        },
        {
          name: "CSS3",
          level: 88,
          desc: "Selectors, flexbox, grid, responsive design, animations, and custom properties.",
          codeSnippet: `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #0f172a;
  color: #e2e8f0;
}
.header {
  display: flex;
  justify-content: center;
  padding: 2rem;
}`,
          terminalSequence: [
            "Applying layout rules and responsive breakpoints...",
            "Attaching custom colors and typography...",
            "Animating transitions and hover states...",
            "CSS styles applied across page components"
          ]
        },
        {
          name: "JavaScript",
          level: 92,
          desc: "DOM interaction, event handling, fetch, promises, and basic app logic.",
          codeSnippet: `const button = document.querySelector("button");
button.addEventListener("click", () => {
  alert("Hello world!");
});`,
          terminalSequence: [
            "Binding DOM elements and event listeners...",
            "Executing client-side behavior flows...",
            "Updating page state without reload...",
            "JavaScript logic executed successfully"
          ]
        }
      ]
    },
    {
      title: "MERN Stack",
      emoji: "🧩",
      skills: [
        {
          name: "React.js",
          level: 92,
          desc: "Component-driven UI, hooks, state, props, and reactive rendering.",
          codeSnippet: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}`,
          terminalSequence: [
            "Initializing React component and hook state...",
            "Rendering virtual DOM tree...",
            "Handling user interaction through events...",
            "UI updated successfully without page reload"
          ]
        },
        {
          name: "Node + Express",
          level: 88,
          desc: "REST API creation, JSON handling, middleware, and server routing.",
          codeSnippet: `import express from "express";
const app = express();
app.use(express.json());
app.get("/api/status", (req, res) => {
  res.json({ status: "ok" });
});
app.listen(3000);`,
          terminalSequence: [
            "Starting Express server...",
            "Registering API routes and JSON middleware...",
            "Handling HTTP GET request...",
            "Response sent to client successfully"
          ]
        },
        {
          name: "MongoDB",
          level: 85,
          desc: "Schema modeling, document operations, indexes, and connection handling.",
          codeSnippet: `import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});
const User = mongoose.model("User", userSchema);`,
          terminalSequence: [
            "Opening MongoDB connection...",
            "Defining schema and model layer...",
            "Performing document insert and query...",
            "NoSQL data saved successfully"
          ]
        }
      ]
    },
    {
      title: "Git & Workflow",
      emoji: "🔧",
      skills: [
        {
          name: "Git Basics",
          level: 86,
          desc: "Repository init, staging, commits, history, and snapshots.",
          codeSnippet: `git init
git add .
git commit -m "Initial commit"`,
          terminalSequence: [
            "Initializing Git repository...",
            "Staging files for commit...",
            "Creating initial commit snapshot...",
            "Repository history started successfully"
          ]
        },
        {
          name: "Branching & PRs",
          level: 82,
          desc: "Branch creation, merges, pull request workflow, and conflict resolution.",
          codeSnippet: `git checkout -b feature/login
git add .
git commit -m "Add login feature"
git push origin feature/login`,
          terminalSequence: [
            "Creating feature branch...",
            "Committing changes to branch...",
            "Pushing branch to remote...",
            "Ready to open pull request"
          ]
        }
      ]
    },
    {
      title: "DBMS Basics",
      emoji: "🗄️",
      skills: [
        {
          name: "DBMS Basics",
          level: 84,
          desc: "Core relational database concepts, SQL querying, normalization, and schema design.",
          codeSnippet: `CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150)
);

SELECT name, email
FROM users
WHERE id = 1;`,
          terminalSequence: [
            "Analyzing relational model and table structure...",
            "Creating tables and defining primary keys...",
            "Executing basic SELECT queries and filters...",
            "DBMS fundamentals reviewed successfully"
          ]
        }
      ]
    },
    {
      title: "Language Basics",
      emoji: "💻",
      skills: [
        {
          name: "Python",
          level: 86,
          desc: "Scripting, data types, functions, file I/O, and simple automation.",
          codeSnippet: `def greet(name):
    return f"Hello, {name}!"

print(greet("Portfolio"))`,
          terminalSequence: [
            "Initializing Python interpreter...",
            "Defining functions and formatting strings...",
            "Reading and writing files if needed...",
            "Python script completed without errors"
          ]
        },
        {
          name: "Java (Basics)",
          level: 80,
          desc: "Object-oriented structure, classes, methods, and JVM execution.",
          codeSnippet: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello Portfolio");
  }
}`,
          terminalSequence: [
            "Compiling Java class files...",
            "Resolving classpath and JVM startup...",
            "Executing main method...",
            "Java output printed successfully"
          ]
        },
        {
          name: "PHP (Basics)",
          level: 78,
          desc: "Server-side scripting, embedded tags, variables, and simple form handling.",
          codeSnippet: `<?php
$name = "Visitor";
echo "Hello, $name!";
?>`,
          terminalSequence: [
            "Launching PHP interpreter...",
            "Executing embedded server-side script...",
            "Generating dynamic HTML output...",
            "PHP response rendered successfully"
          ]
        }
      ]
    }
  ];

  const [selectedSkill, setSelectedSkill] = useState(skillCategories[0].skills[0]);
  const [terminalLines, setTerminalLines] = useState([
    "Terminal ready.",
    "Click any of Navin's skill cards to compile code & run the logic console."
  ]);
  const [isPlayingCode, setIsPlayingCode] = useState(false);

  const handleRunSkill = (skill) => {
    setSelectedSkill(skill);
    setIsPlayingCode(true);
    setTerminalLines([`sh run_module "${skill.name.toLowerCase().replace(/\s+/g, "_")}"`]);

    let step = 0;
    const interval = setInterval(() => {
      if (step < skill.terminalSequence.length) {
        setTerminalLines((prev) => [...prev, `• ${skill.terminalSequence[step]}`]);
        step++;
      } else {
        clearInterval(interval);
        setTerminalLines((prev) => [...prev, "Command terminated with zero-error.", ""]);
        setIsPlayingCode(false);
      }
    }, 450);
  };

  return (
    <div className="skills" id="skills-catalog-container">
      {/* Overview Headings */}
      <div className="skills__header">
        <h2 className="skills__title">
          <Terminal style={{ width: '2rem', height: '2rem', color: 'var(--blue-500)' }} />
          <span>Interactive Skills Directory</span>
        </h2>
        <p className="skills__subtitle">
          An overview of Navin's technics. Click any skill card to execute a simulated compiler pass inside the visual console layout.
        </p>
      </div>

      <div className="skills__grid">
        {/* Left Side: Accordion/Categories list of skills */}
        <div className="skills__list" id="skills-list-grid">
          {skillCategories.map((cat, catIdx) => (
            <div key={catIdx} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} id={`category-card-${catIdx}`}>
              <div className="skill-category__title">
                <span>{cat.emoji}</span>
                <span>{cat.title}</span>
              </div>
              <div className="skill-category__items">
                {cat.skills.map((skill, skillIdx) => {
                  const isActive = selectedSkill.name === skill.name;
                  return (
                    <div
                      key={skillIdx}
                      onClick={() => handleRunSkill(skill)}
                      className={`skill-card ${isActive ? "skill-card--active" : ""}`}
                    >
                      {/* Tiny decorative level bar at the top */}
                      <div 
                        className="skill-card__level-bar"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                      
                      <div className="skill-card__body">
                        <div>
                          <h4 className="skill-card__name">
                            {skill.name}
                          </h4>
                          <p className="skill-card__desc">{skill.desc}</p>
                        </div>
                        <div className="skill-card__play-btn">
                          <Play 
                            style={{ 
                              width: '0.75rem', 
                              height: '0.75rem', 
                              color: isActive ? 'var(--blue-400)' : 'var(--slate-500)'
                            }} 
                            className={isActive ? "animate-pulse" : ""}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Web Code Console Sandbox */}
        <div className="terminal-sandbox" id="skills-terminal-sandbox">
          <div className="terminal">
            {/* Terminal bar */}
            <div className="terminal__bar">
              <div className="terminal__dots">
                <span className="terminal__dot terminal__dot--red"></span>
                <span className="terminal__dot terminal__dot--yellow"></span>
                <span className="terminal__dot terminal__dot--green"></span>
                <span className="terminal__label">navin@compiler-terminal: ~</span>
              </div>
              <div className="terminal__status">
                {isPlayingCode && <RefreshCw className="animate-spin" style={{ width: '0.875rem', height: '0.875rem', color: 'var(--blue-400)' }} />}
                <span className="terminal__badge">Interactive</span>
              </div>
            </div>

            {/* Terminal Console Stream output */}
            <div className="terminal__output">
              {terminalLines.map((line, idx) => (
                <div 
                  key={idx} 
                  className={
                    line.startsWith("sh") 
                      ? "terminal__line--cmd" 
                      : line.startsWith("•") 
                        ? "terminal__line--step" 
                        : "terminal__line--done"
                  }
                >
                  {line.startsWith("sh") ? `$ ${line}` : line}
                </div>
              ))}
            </div>

            {/* Selected Code view pane */}
            <div className="terminal__code-pane">
              <div className="terminal__code-header">
                <span className="terminal__code-label">Boilerplate Snippet • {selectedSkill.name}</span>
                <span className="terminal__code-lang">HTML / CSS / JS / React / Node / Express / MongoDB / Python / Java / PHP / SQL</span>
              </div>
              <pre className="terminal__code-block">
                <code>{selectedSkill.codeSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Prompt banner detailing portfolio skill context */}
          <div className="terminal__info" id="terminal-persists-info">
            <CheckCircle2 style={{ width: '1.25rem', height: '1.25rem', color: 'var(--indigo-400)', flexShrink: 0 }} />
            <div>
              <p className="terminal__info-title">This sandbox mirrors practical development workflows:</p>
              <p className="terminal__info-text">
                Each skill snippet reflects full-stack development fundamentals: HTML/CSS/JS, MERN concepts, Git workflow, backend APIs, and SQL/DBMS basics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
