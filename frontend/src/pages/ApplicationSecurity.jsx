import React from 'react';
import SecurityTopicTemplate from './SecurityTopicTemplate';

const data = {
	topic: "Application Security",
	category: "Cybersecurity",
	sections: {
		badges: ["OWASP Top 10", "Secure SDLC", "SAST/DAST"],
		student_hook:
			"If your code is a castle, AppSec is the moat, drawbridge, and guards that ensure nothing malicious gets inside.",
		overview:
			"Application Security ensures software is designed, built, and run securely across the SDLC, defending against common vulnerabilities and business logic abuses.",
		core_concepts: [
			"Threat Modeling (STRIDE, LINDDUN) early in design.",
			"OWASP Top 10: Injection, XSS, IDOR, SSRF, auth issues.",
			"Secure Coding Guidelines and code reviews.",
			"SAST/DAST/IAST tooling integrated into CI/CD.",
			"RASP, WAF, and rate limits to protect at runtime.",
		],
		tools: [
			{ name: 'OWASP ZAP', desc: 'DAST scanner for web apps and APIs' },
			{ name: 'Burp Suite', desc: 'Intercept, fuzz, and analyze web traffic' },
			{ name: 'Semgrep', desc: 'Lightweight SAST with custom rules' },
			{ name: 'Dependency-Check', desc: 'Find vulnerable third-party libraries (SBOM/CVE)' }
		],
		best_practices: [
			"Validate and encode user inputs; prefer allow-lists.",
			"Use parameterized queries; never build SQL with string concatenation.",
			"Enforce strong auth (MFA) and session management.",
			"Implement secure headers (CSP, HSTS, X-Frame-Options).",
			"Scan dependencies and pin versions; least privilege for app secrets.",
		],
	},
	code_examples: {
		javascript: {
			language: 'javascript',
			code: `// Express: parameterized query with prepared statements (pseudo)
app.post('/user', async (req, res) => {
  const { email } = req.body;
  const row = await db.query('SELECT * FROM users WHERE email = $1', [email]);
  res.json(row);
});`},
		node: {
			language: 'javascript',
			code: `// Helmet & rate limit
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
app.use(helmet());
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));`}
	},
	interview_questions: [
		{ question: 'What is the difference between input validation and output encoding?', answer: 'Validation ensures inputs meet expectations; encoding safely renders data in the target context (HTML, JS, URL).' },
		{ question: 'Explain CSRF and a common mitigation.', answer: 'CSRF forces a victim to submit unwanted requests; use anti-CSRF tokens and SameSite cookies.' }
	],
	project_ideas: [
		{ title: 'CI SAST Gate', description: 'Add Semgrep to CI with custom rules for your codebase.', difficulty: 'Beginner' },
		{ title: 'Active Content Security Policy', description: 'Iteratively harden CSP using report-only mode then enforce.', difficulty: 'Intermediate' }
	]
};

export default function ApplicationSecurity() {
	return <SecurityTopicTemplate data={data} />;
}

