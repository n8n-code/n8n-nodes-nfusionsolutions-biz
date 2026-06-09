import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { currenciesDescription } from './resources/currencies';
import { metalsDescription } from './resources/metals';

export class NfusionsolutionsBiz implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'nfusionsolutions-biz',
		name: 'N8nDevNfusionsolutionsBiz',
		icon: { light: 'file:./nfusionsolutions-biz.png', dark: 'file:./nfusionsolutions-biz.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'NFusion Solutions provides REST APIs that deliver enterprise-grade financial data. Data sets include real-time and histor..',
		defaults: { name: 'nfusionsolutions-biz' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevNfusionsolutionsBizApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Currencies",
					"value": "Currencies",
					"description": ""
				},
				{
					"name": "Metals",
					"value": "Metals",
					"description": ""
				}
			],
			"default": ""
		},
		...currenciesDescription,
		...metalsDescription
		],
	};
}
