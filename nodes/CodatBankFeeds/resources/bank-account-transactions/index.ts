import type { INodeProperties } from 'n8n-workflow';

export const bankAccountTransactionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					]
				}
			},
			"options": [
				{
					"name": "List Bank Account Transactions",
					"value": "List Bank Account Transactions",
					"action": "List bank transactions for bank account",
					"description": "Gets bank transactions for a given bank account ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/bankAccounts/{{$parameter[\"accountId\"]}}/bankTransactions"
						}
					}
				},
				{
					"name": "Get Create Bank Account Model",
					"value": "Get Create Bank Account Model",
					"action": "List push options for bank account bank transactions",
					"description": "Gets the options of pushing bank account transactions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/options/bankAccounts/{{$parameter[\"accountId\"]}}/bankTransactions"
						}
					}
				},
				{
					"name": "Create Bank Transactions",
					"value": "Create Bank Transactions",
					"action": "Create bank transactions",
					"description": "Posts bank transactions to the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankTransactions) for integrations that support POST methods.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/bankAccounts/{{$parameter[\"accountId\"]}}/bankTransactions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/bankAccounts/{accountId}/bankTransactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Company ID",
			"name": "companyId",
			"required": true,
			"default": "8a210b68-6988-11ed-a1eb-0242ac120002",
			"type": "string",
			"description": "Unique identifier for your SMB in Codat.",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionId",
			"required": true,
			"default": "2e9d2c44-f675-40ba-8049-353bfcb5e171",
			"type": "string",
			"description": "Unique identifier for a company's data connection.",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "Unique identifier for an account",
			"default": "8a210b68-6988-11ed-a1eb-0242ac120002",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"required": true,
			"description": "Page number. [Read more](https://docs.codat.io/using-the-api/paging).",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of records to return in a page. [Read more](https://docs.codat.io/using-the-api/paging).",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Codat query string. [Read more](https://docs.codat.io/using-the-api/querying).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Field to order results by. [Read more](https://docs.codat.io/using-the-api/ordering-results).",
			"default": "-modifiedDate",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"List Bank Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/options/bankAccounts/{accountId}/bankTransactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Get Create Bank Account Model"
					]
				}
			}
		},
		{
			"displayName": "Company ID",
			"name": "companyId",
			"required": true,
			"default": "8a210b68-6988-11ed-a1eb-0242ac120002",
			"type": "string",
			"description": "Unique identifier for your SMB in Codat.",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Get Create Bank Account Model"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionId",
			"required": true,
			"default": "2e9d2c44-f675-40ba-8049-353bfcb5e171",
			"type": "string",
			"description": "Unique identifier for a company's data connection.",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Get Create Bank Account Model"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "Unique identifier for an account",
			"default": "8a210b68-6988-11ed-a1eb-0242ac120002",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Get Create Bank Account Model"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Get Create Bank Account Model"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/bankAccounts/{accountId}/bankTransactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Company ID",
			"name": "companyId",
			"required": true,
			"default": "8a210b68-6988-11ed-a1eb-0242ac120002",
			"type": "string",
			"description": "Unique identifier for your SMB in Codat.",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionId",
			"required": true,
			"default": "2e9d2c44-f675-40ba-8049-353bfcb5e171",
			"type": "string",
			"description": "Unique identifier for a company's data connection.",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "Unique identifier for an account",
			"default": "8a210b68-6988-11ed-a1eb-0242ac120002",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Allow Sync On Push Complete",
			"name": "allowSyncOnPushComplete",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "allowSyncOnPushComplete",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Timeout In Minutes",
			"name": "timeoutInMinutes",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeoutInMinutes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "accountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Transactions",
			"name": "transactions",
			"type": "json",
			"default": "[\n  {\n    \"clearedOnDate\": \"2022-10-23T00:00:00Z\"\n  }\n]",
			"routing": {
				"send": {
					"property": "transactions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account Transactions"
					],
					"operation": [
						"Create Bank Transactions"
					]
				}
			}
		},
];
