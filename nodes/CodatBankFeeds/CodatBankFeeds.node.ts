import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { bankFeedAccountsDescription } from './resources/bank-feed-accounts';
import { bankAccountTransactionsDescription } from './resources/bank-account-transactions';

export class CodatBankFeeds implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Codat Bank Feeds',
                name: 'N8nDevCodatBankFeeds',
                icon: { light: 'file:./codat-bank-feeds.svg', dark: 'file:./codat-bank-feeds.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Bank Feeds API connects SMB users\' accounts to accounting platforms.',
                defaults: { name: 'Codat Bank Feeds' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCodatBankFeedsApi',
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
					"name": "Bank Feed Accounts",
					"value": "Bank Feed Accounts",
					"description": "Bank feed bank accounts"
				},
				{
					"name": "Bank Account Transactions",
					"value": "Bank Account Transactions",
					"description": "Bank feed bank accounts"
				}
			],
			"default": ""
		},
		...bankFeedAccountsDescription,
		...bankAccountTransactionsDescription
                ],
        };
}
