import type { INodeProperties } from 'n8n-workflow';

export const bankFeedAccountsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					]
				}
			},
			"options": [
				{
					"name": "Get Bank Feeds",
					"value": "Get Bank Feeds",
					"action": "List bank feed bank accounts",
					"description": "Get BankFeed BankAccounts for a single data source connected to a single company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/connectionInfo/bankFeedAccounts"
						}
					}
				},
				{
					"name": "Create Bank Feed",
					"value": "Create Bank Feed",
					"action": "Create bank feed bank accounts",
					"description": "Put BankFeed BankAccounts for a single data source connected to a single company.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/connectionInfo/bankFeedAccounts"
						}
					}
				},
				{
					"name": "Update Bank Feed",
					"value": "Update Bank Feed",
					"action": "Update bank feed bank account",
					"description": "Update a single BankFeed BankAccount for a single data source connected to a single company.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/connectionInfo/bankFeedAccounts/{{$parameter[\"accountId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/connectionInfo/bankFeedAccounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Get Bank Feeds"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Get Bank Feeds"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Get Bank Feeds"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Get Bank Feeds"
					]
				}
			}
		},
		{
			"displayName": "PUT /companies/{companyId}/connections/{connectionId}/connectionInfo/bankFeedAccounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Create Bank Feed"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Create Bank Feed"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Create Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"feedStartDate\": \"2022-10-23T00:00:00Z\",\n  \"modifiedDate\": {}\n}",
			"description": "The target bank account in a supported accounting package for ingestion into a bank feed.",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Create Bank Feed"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Create Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "PATCH /companies/{companyId}/connections/{connectionId}/connectionInfo/bankFeedAccounts/{accountId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Account Name",
			"name": "accountName",
			"type": "string",
			"default": "",
			"description": "The bank account name",
			"routing": {
				"send": {
					"property": "accountName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Account Number",
			"name": "accountNumber",
			"type": "string",
			"default": "",
			"description": "The account number",
			"routing": {
				"send": {
					"property": "accountNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Account Type",
			"name": "accountType",
			"type": "string",
			"default": "",
			"description": "The type of bank account e.g. Credit",
			"routing": {
				"send": {
					"property": "accountType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Balance",
			"name": "balance",
			"type": "number",
			"default": 0,
			"description": "The latest balance for the bank account",
			"routing": {
				"send": {
					"property": "balance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"type": "string",
			"default": "",
			"description": "The currency e.g. USD",
			"routing": {
				"send": {
					"property": "currency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Feed Start Date",
			"name": "feedStartDate",
			"type": "string",
			"default": "2022-10-23T00:00:00Z",
			"description": "In Codat's data model, dates and times are represented using the <a class=\"external\" href=\"https://en.wikipedia.org/wiki/ISO_8601\" target=\"_blank\">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.",
			"routing": {
				"send": {
					"property": "feedStartDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "Unique ID for the bank feed account",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Modified Date",
			"name": "modifiedDate",
			"type": "string",
			"default": "2022-10-23T00:00:00Z",
			"description": "In Codat's data model, dates and times are represented using the <a class=\"external\" href=\"https://en.wikipedia.org/wiki/ISO_8601\" target=\"_blank\">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.",
			"routing": {
				"send": {
					"property": "modifiedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Sort Code",
			"name": "sortCode",
			"type": "string",
			"default": "",
			"description": "The sort code",
			"routing": {
				"send": {
					"property": "sortCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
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
						"Bank Feed Accounts"
					],
					"operation": [
						"Update Bank Feed"
					]
				}
			}
		},
];
