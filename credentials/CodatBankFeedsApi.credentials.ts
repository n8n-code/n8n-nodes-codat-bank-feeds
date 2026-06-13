import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CodatBankFeedsApi implements ICredentialType {
        name = 'N8nDevCodatBankFeedsApi';

        displayName = 'Codat Bank Feeds API';

        icon: Icon = { light: 'file:../nodes/CodatBankFeeds/codat-bank-feeds.svg', dark: 'file:../nodes/CodatBankFeeds/codat-bank-feeds.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.codat.io',
                        required: true,
                        placeholder: 'https://api.codat.io',
                        description: 'The base URL of your Codat Bank Feeds API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
