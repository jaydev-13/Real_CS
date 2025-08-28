import React from 'react';
import SecurityTopicTemplate from './SecurityTopicTemplate';

const data = {
	topic: "Ethical Hacking & Penetration Testing",
	category: "Cybersecurity",
	sections: {
		badges: ["Recon", "Exploitation", "Post-Exploitation", "Reporting"],
		student_hook:
			"Think like an attacker to defend like a champion—ethical hacking finds the holes before criminals do.",
		overview:
			"Penetration testing simulates real-world attacks to identify exploitable weaknesses across apps, networks, and people, then provides remediation guidance.",
		core_concepts: [
			"Kill Chain: Recon → Weaponize → Deliver → Exploit → Install → C2 → Actions.",
			"Methodologies: PTES, OWASP Testing Guide.",
			"Scopes and Rules of Engagement (ROE).",
			"Reporting with clear risk ratings and reproducible steps.",
		],
		tools: [
			{ name: 'Nmap', desc: 'Port scanning, service detection, scripts (NSE)' },
			{ name: 'Burp Suite', desc: 'Web app testing proxy, scanners, intruder' },
			{ name: 'Metasploit', desc: 'Exploit development and post-exploitation' },
			{ name: 'Responder/Impacket', desc: 'Network auth relays, lateral movement' }
		],
		best_practices: [
			"Always operate within legal scope and written permission.",
			"Prioritize impact: focus on auth, data exposure, and remote code execution.",
			"Practice safe handling of data and credentials; minimize impact.",
			"Provide actionable remediation with validated evidence.",
		],
	},
	code_examples: {
		bash: {
			language: 'bash',
			code: `# Nmap quick TCP scan with service/version detection
nmap -sS -sV -T4 -p- target.example.com`},
		javascript: {
			language: 'javascript',
			code: `// Simple payload encoding example (context matters)
const user = '<img src=x onerror=alert(1)>'; // do not use directly
const safe = user.replace(/&/g,'&amp;').replace(/</g,'&lt;');
console.log(safe);`}
	},
	interview_questions: [
		{ question: 'Black-box vs white-box vs gray-box testing?', answer: 'Black-box: no internals; white-box: full knowledge; gray-box: partial access.' },
		{ question: 'What is a proof-of-concept (PoC)?', answer: 'A minimal, reproducible demonstration of the vulnerability impact.' }
	],
	project_ideas: [
		{ title: 'Home Web Pentest Lab', description: 'Deploy DVWA, Juice Shop; practice Burp workflows and write reports.', difficulty: 'Beginner' },
		{ title: 'Network Attack Simulation', description: 'Use Caldera/Atomic Red Team to emulate adversary techniques and validate detections.', difficulty: 'Intermediate' }
	]
};

export default function EthicalHacking() {
	return <SecurityTopicTemplate data={data} />;
}

