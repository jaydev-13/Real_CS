import React from 'react';
import SecurityTopicTemplate from './SecurityTopicTemplate';

const data = {
	topic: "Incident Response & Digital Forensics",
	category: "Cybersecurity",
	sections: {
		badges: ["Detect", "Contain", "Eradicate", "Recover", "Lessons Learned"],
		student_hook:
			"When things go wrong, IR is the emergency room for your systems—stabilize first, diagnose, then treat.",
		overview:
			"Incident Response coordinates detection, containment, eradication, recovery, and lessons learned. Forensics collects and analyzes evidence while preserving chain of custody.",
		core_concepts: [
			"Playbooks: predefined steps for phishing, ransomware, data exfiltration.",
			"Containment strategies: isolate hosts, disable accounts, block indicators.",
			"Forensic imaging and volatile data capture (RAM, network).",
			"Root cause analysis and post-incident reviews.",
		],
		tools: [
			{ name: 'Sysmon/ELK/Splunk', desc: 'Endpoint and log visibility with queries and dashboards' },
			{ name: 'Velociraptor', desc: 'DFIR artifact collection and hunts at scale' },
			{ name: 'KAPE/Autopsy', desc: 'Acquire and analyze evidence from disks' },
			{ name: 'YARA', desc: 'Pattern matching for malware hunting' }
		],
		best_practices: [
			"Establish severity levels and communication channels in advance.",
			"Preserve evidence, document timelines, and maintain chain of custody.",
			"Practice tabletop exercises; automate repetitive steps.",
			"Share IOCs, update detections, and track metrics to improve MTTR.",
		],
	},
	code_examples: {
		bash: { language: 'bash', code: `# Block known malicious IPs quickly (example)
sudo iptables -A INPUT -s 203.0.113.10 -j DROP` },
		json: { language: 'json', code: `{
  "alert": "failed_login_spike",
  "threshold": 50,
  "window": "5m",
  "action": "disable_account_and_notify"
}` }
	},
	interview_questions: [
		{ question: 'What is the difference between containment and eradication?', answer: 'Containment limits impact and spread; eradication removes the root cause and artifacts.' },
		{ question: 'Explain chain of custody.', answer: 'Documentation and procedures that preserve integrity and admissibility of evidence.' }
	],
	project_ideas: [
		{ title: 'IR Runbook', description: 'Create a runbook for ransomware covering decisions and artifacts to collect.', difficulty: 'Beginner' },
		{ title: 'Hunt Pack', description: 'Write Velociraptor/YARA hunts for persistence and exfil patterns.', difficulty: 'Intermediate' }
	]
};

export default function IncidentResponse() {
	return <SecurityTopicTemplate data={data} />;
}

