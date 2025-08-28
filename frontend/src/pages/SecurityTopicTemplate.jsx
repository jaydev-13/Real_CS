import React, { useState } from "react";

// Minimal syntax highlighter inspired by Array.jsx
const highlightSyntax = (code, language) => {
  const keywords = {
    c: ['int','char','void','return','if','else','for','while','include','printf','main'],
    cpp: ['int','char','void','return','if','else','for','while','include','cout','cin','std','using','main','string'],
    java: ['public','private','class','static','void','int','String','return','if','else','for','while','System','out','println','main'],
    python: ['def','return','if','else','elif','for','while','import','from','class','print','True','False','None'],
    javascript: ['function','const','let','var','return','if','else','for','while','class','this','console','log','true','false','null','undefined'],
    bash: ['sudo','iptables','ufw','nmap','echo','cat','chmod','chown','grep','awk','sed'],
    json: ['true','false','null'],
    nginx: ['server','listen','ssl','location','proxy_pass','return','add_header','include'],
    yaml: ['version','services','image','ports','volumes','environment']
  };

  const strings = /"[^"]*"|'[^']*'|`[^`]*`/g;
  const comments = language === 'python' ? /#.*$/gm : /\/\/.*$|\/\*[\s\S]*?\*\//gm;
  const numbers = /\b\d+\b/g;

  let highlighted = code;
  highlighted = highlighted.replace(strings, m => `<span style="color:#22c55e;">${m}</span>`);
  highlighted = highlighted.replace(comments, m => `<span style="color:#9ca3af;">${m}</span>`);
  highlighted = highlighted.replace(numbers, m => `<span style="color:#f97316;">${m}</span>`);
  if (keywords[language]) {
    keywords[language].forEach(kw => {
      const re = new RegExp(`\\b${kw}\\b`, 'g');
      highlighted = highlighted.replace(re, match => `<span style="color:#3b82f6;">${match}</span>`);
    });
  }
  return highlighted;
};

export default function SecurityTopicTemplate({ data }) {
  const [activeCodeLang, setActiveCodeLang] = useState(null);
  const topic = data.topic;
  const category = data.category || "Cybersecurity";
  const sections = data.sections || {};
  const codeExamples = data.code_examples || {};

  const codeLangs = Object.keys(codeExamples);
  const currentLang = activeCodeLang || codeLangs[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/20 text-gray-900 dark:text-white">
      {/* Header */}
      <header className="py-16 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-4">{topic}</h1>
          <p className="text-xl">{category}</p>
          {sections.badges && (
            <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
              {sections.badges.map((b, i) => (
                <span key={i} className="px-3 py-1 bg-white/20 rounded-full">{b}</span>
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Hook */}
        {sections.student_hook && (
          <section className="transform hover:scale-[1.01] transition-transform duration-300">
            <h2 className="text-4xl font-bold mb-6 text-center">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Why This Topic Matters</span>
            </h2>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl border-l-8 border-blue-500">
              <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-200 italic">{sections.student_hook}</p>
            </div>
          </section>
        )}

        {/* Overview */}
        {sections.overview && (
          <section>
            <h2 className="text-3xl font-bold mb-4">Overview</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow border border-gray-200 dark:border-gray-700">
              <p className="text-lg text-gray-700 dark:text-gray-200">{sections.overview}</p>
            </div>
          </section>
        )}

        {/* Core Concepts */}
        {sections.core_concepts && sections.core_concepts.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center">Core Concepts</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sections.core_concepts.map((point, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 shadow-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-xs font-bold text-white">{idx + 1}</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{point}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tools */}
        {sections.tools && sections.tools.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center">Common Tools</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sections.tools.map((tool, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{tool.name}</span>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{tool.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Best Practices */}
        {sections.best_practices && sections.best_practices.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center">Best Practices</h2>
            <ul className="space-y-3">
              {sections.best_practices.map((bp, i) => (
                <li key={i} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  {bp}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Code Examples */}
        {codeLangs.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center">Code Examples</h2>
            {codeLangs.length > 1 && (
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {codeLangs.map(lang => (
                  <button key={lang} onClick={() => setActiveCodeLang(lang)} className={`px-3 py-1 rounded-full text-sm border ${currentLang === lang ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200'}`}>
                    {lang}
                  </button>
                ))}
              </div>
            )}
            <div className="bg-gray-900 text-white rounded-lg p-4 overflow-x-auto text-sm">
              <pre dangerouslySetInnerHTML={{ __html: highlightSyntax(codeExamples[currentLang]?.code || codeExamples[currentLang] || '', codeExamples[currentLang]?.language || currentLang) }} />
            </div>
          </section>
        )}

        {/* Interview Questions */}
        {data.interview_questions && data.interview_questions.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center">Interview Questions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {data.interview_questions.map((q, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="font-semibold mb-1">{q.question}</div>
                  <div className="text-sm text-gray-700 dark:text-gray-300">{q.answer}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Project Ideas */}
        {data.project_ideas && data.project_ideas.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center">Project Ideas</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.project_ideas.map((p, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
                  <div className="font-bold text-blue-600 dark:text-blue-400">{p.title}</div>
                  <div className="text-sm mt-2 text-gray-700 dark:text-gray-300">{p.description}</div>
                  <div className="mt-2 text-xs text-gray-500">Difficulty: {p.difficulty}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

