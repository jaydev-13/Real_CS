import React from 'react';
import SecurityTopicTemplate from './SecurityTopicTemplate';

const data = {
	topic: "Cryptography",
	category: "Cybersecurity",
	sections: {
		badges: ["AES", "RSA/ECC", "TLS", "Hashing"],
		student_hook:
			"Crypto is the language computers use to whisper secrets safely—even when the world is listening.",
		overview:
			"Cryptography provides confidentiality, integrity, authentication, and non-repudiation using encryption, hashing, signatures, and key exchange.",
		core_concepts: [
			"Symmetric vs Asymmetric encryption (AES vs RSA/ECC).",
			"Hashing and MACs (SHA-256, HMAC) for integrity.",
			"Digital Signatures for authenticity and non-repudiation.",
			"Key Management: generation, storage, rotation, KMS/HSM.",
			"Protocol correctness (TLS handshakes, certificate validation).",
		],
		tools: [
			{ name: 'OpenSSL', desc: 'TLS certs, key generation, crypto utilities' },
			{ name: 'age', desc: 'Simple, modern file encryption tool' },
			{ name: 'HashiCorp Vault', desc: 'Secrets and key management with policy control' }
		],
		best_practices: [
			"Use well-vetted algorithms and libraries; avoid homegrown crypto.",
			"Rotate keys and secrets; enforce least privilege to key material.",
			"Verify certificates and pin when appropriate; validate TLS.",
			"Prefer AEAD modes (GCM, ChaCha20-Poly1305) for encryption.",
			"Store secrets outside code; use KMS/HSM or Vault.",
		],
	},
	code_examples: {
		bash: {
			language: 'bash',
			code: `# Generate an RSA key and self-signed certificate (dev only)
openssl req -x509 -newkey rsa:2048 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=example.test"`},
		javascript: {
			language: 'javascript',
			code: `// Node.js: verify HMAC (illustrative)
import crypto from 'crypto';
const mac = crypto.createHmac('sha256', process.env.SECRET).update('message').digest('hex');
console.log(mac);`}
	},
	interview_questions: [
		{ question: 'Why prefer AEAD modes?', answer: 'They provide confidentiality and integrity in a single construction, reducing misuse risk.' },
		{ question: 'What is forward secrecy?', answer: 'Compromise of long-term keys does not reveal past session keys (e.g., ECDHE).' }
	],
	project_ideas: [
		{ title: 'Secret Scanner', description: 'Detect hardcoded secrets in repos and rotate them.', difficulty: 'Intermediate' },
		{ title: 'TLS Health Checker', description: 'Audit internal services for TLS config and expiry.', difficulty: 'Beginner' }
	]
};

export default function Cryptography() {
	return <SecurityTopicTemplate data={data} />;
}

