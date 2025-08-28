import React from 'react';
import SecurityTopicTemplate from './SecurityTopicTemplate';

const data = {
	topic: "Network Security",
	category: "Cybersecurity",
	sections: {
		badges: ["Firewalls", "IDS/IPS", "VPN", "TLS"],
		student_hook:
			"Imagine your app is a bank vault. Network security are the guards, cameras, and gates that stop attackers before they even reach the door.",
		overview:
			"Network security protects data-in-transit and networked systems through segmentation, traffic filtering, encryption, and continuous monitoring.",
		core_concepts: [
			"Defense-in-Depth: Layered controls from perimeter to endpoint.",
			"Firewall Policies: Allow only required ports and protocols; default deny.",
			"IDS/IPS: Detect and block malicious traffic patterns and anomalies.",
			"Zero Trust Networking: Verify explicitly, use least privilege, assume breach.",
			"Secure Protocols: Prefer TLS, SSH, IPsec over plaintext alternatives.",
		],
		tools: [
			{ name: 'Wireshark', desc: 'Packet capture and deep protocol analysis' },
			{ name: 'Suricata/Snort', desc: 'Open-source IDS/IPS engines' },
			{ name: 'pfSense', desc: 'Firewall/router platform with rich policy control' },
			{ name: 'Zeek', desc: 'Network security monitoring and metadata' }
		],
		best_practices: [
			"Default deny at the perimeter; explicitly allow minimal traffic.",
			"Encrypt in transit using modern TLS configurations and ciphers.",
			"Segment networks (VLANs, subnets) to contain lateral movement.",
			"Log and monitor north-south and east-west traffic for anomalies.",
			"Regularly patch edge devices and rotate device credentials.",
		],
	},
	code_examples: {
		bash: {
			language: 'bash',
			code: `# UFW example: default deny inbound, allow SSH and HTTPS
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp
sudo ufw allow 443/tcp
sudo ufw enable`},
		nginx: {
			language: 'nginx',
			code: `# Nginx TLS hardening snippet
server {
    listen 443 ssl http2;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    location / {
        proxy_pass http://app;
    }
}`}
	},
	interview_questions: [
		{ question: 'What is the difference between IDS and IPS?', answer: 'IDS detects and alerts on suspicious traffic; IPS can actively block or modify traffic inline.' },
		{ question: 'Explain Zero Trust.', answer: 'Assume breach, verify every request strongly, enforce least privilege and segment by identity and context.' }
	],
	project_ideas: [
		{ title: 'Home Lab IDS', description: 'Deploy Suricata with Zeek for metadata, visualize in a dashboard.', difficulty: 'Intermediate' },
		{ title: 'TLS Audit Bot', description: 'Scan internal services for weak ciphers/protocols and alert.', difficulty: 'Beginner' }
	]
};

export default function NetworkSecurity() {
	return <SecurityTopicTemplate data={data} />;
}

