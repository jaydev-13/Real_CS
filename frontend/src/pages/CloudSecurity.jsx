import React from 'react';
import SecurityTopicTemplate from './SecurityTopicTemplate';

const data = {
	topic: "Cloud Security",
	category: "Cybersecurity",
	sections: {
		badges: ["AWS", "Azure", "GCP", "CSPM"],
		student_hook:
			"The cloud is someone else’s computer—and securing it means configuring identity, networks, and data correctly every single time.",
		overview:
			"Cloud security covers identity, network, storage, workload hardening, and posture management within shared responsibility models.",
		core_concepts: [
			"Shared Responsibility: provider secures infra, you secure config and data.",
			"IAM & Least Privilege: roles, policies, service principals, workload identity.",
			"Network Controls: security groups, private subnets, peering, WAFs.",
			"Data Protection: KMS, envelope encryption, backups, immutable storage.",
			"Posture & Detection: CSPM, CWPP, logging, and SIEM integration.",
		],
		tools: [
			{ name: 'CloudTrail/Azure Activity Log', desc: 'Audit control plane actions' },
			{ name: 'GuardDuty/Security Center', desc: 'Managed threat detection services' },
			{ name: 'Terraform', desc: 'IaC with security modules and policy as code' },
			{ name: 'Prowler/ScoutSuite', desc: 'CSPM auditing and benchmarking' }
		],
		best_practices: [
			"Use separate accounts/projects per environment; enable org policies.",
			"Centralize identity and enforce MFA; avoid long-lived keys.",
			"Private networking by default; restrict egress and inbound.",
			"Encrypt at rest and in transit with managed keys; rotate secrets.",
			"Continuously audit with CIS/NIST benchmarks and remediate drift.",
		],
	},
	code_examples: {
		yaml: { language: 'yaml', code: `# Terraform-like pseudo security group (illustrative)
resource "security_group" "web" {
  ingress = [{ port = 443, cidr = "0.0.0.0/0" }]
  egress  = [{ port = 0,   cidr = "0.0.0.0/0" }]
}` },
		bash: { language: 'bash', code: `# AWS CLI: list users without MFA (illustrative)
aws iam list-virtual-mfa-devices --assignment-status Unassigned` }
	},
	interview_questions: [
		{ question: 'What is the shared responsibility model?', answer: 'Cloud provider secures underlying infra; customers secure configurations, data, identity, and workloads.' },
		{ question: 'How to reduce S3 data exposure risk?', answer: 'Block public access, use least-privilege IAM, bucket policies, and VPC endpoints.' }
	],
	project_ideas: [
		{ title: 'CSPM Dashboard', description: 'Automate CIS checks and report drift across accounts.', difficulty: 'Intermediate' },
		{ title: 'IAM Linter', description: 'Static analysis for over-permissive cloud IAM policies.', difficulty: 'Beginner' }
	]
};

export default function CloudSecurity() {
	return <SecurityTopicTemplate data={data} />;
}

