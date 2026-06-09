import type { INodeProperties } from 'n8n-workflow';

export const currenciesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					]
				}
			},
			"options": [
				{
					"name": "Currencies History GET",
					"value": "Currencies History GET",
					"action": "Get historical prices for requested currency pairs",
					"description": "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Currencies/history"
						}
					}
				},
				{
					"name": "Currencies Supported Currencies History GET",
					"value": "Currencies Supported Currencies History GET",
					"action": "Get list of currency pairs supported by the history endpoint",
					"description": "Only the currency pairs in the direction noted can be used with the history endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Currencies/history/supported"
						}
					}
				},
				{
					"name": "Currencies Rate GET",
					"value": "Currencies Rate GET",
					"action": "Get latest mid rate for requested currency pairs",
					"description": "Current Mid Rate",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Currencies/rate"
						}
					}
				},
				{
					"name": "Currencies Supported Currencies Rate GET",
					"value": "Currencies Supported Currencies Rate GET",
					"action": "Get list of currencies supported by the rate endpoint",
					"description": "Any of the currencies in this list can be paired with any other currency in this list when supplied to the Rate endpoint.\r\nFor example: USD/CAD,CAD/USD,USD/EUR,EUR/CAD",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Currencies/rate/supported"
						}
					}
				},
				{
					"name": "Currencies Summary GET",
					"value": "Currencies Summary GET",
					"action": "Get latest Summary for requested currency pairs",
					"description": "Current and daily summary information combined into a single quote",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Currencies/summary"
						}
					}
				},
				{
					"name": "Currencies Supported Currencies Summary GET",
					"value": "Currencies Supported Currencies Summary GET",
					"action": "Get list of currency pairs supported by the Summary endpoint",
					"description": "Only the currency pairs in the direction noted can be used with the Summary endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Currencies/summary/supported"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v1/Currencies/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "Pairs",
			"name": "pairs",
			"required": true,
			"description": "comma separated list of currency pairs. For example: USD/CAD,USD/EUR,USD/AUD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pairs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "start date of time period. format is <i>yyyy-mm-dd</i>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "end date of time period. format is <i>yyyy-mm-dd</i>. Default is current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "Interval",
			"name": "interval",
			"description": "aggregation interval. Composed of an optional integer value (which defaults to 1 when not specified), \r\nfollowed by a type string which must be one of the following values:\r\ny=year,\r\nm=month,\r\nw=week,\r\nd=day,\r\nh=hour,\r\nmi=minute\r\n\r\nFor example, a yearly interval can be specified as \"y\" and 6 month interval as \"6m\". \r\n\r\nIf not specified the interval parameter default is 1 Day.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "interval",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "to override content negotiation specify a value of json or xml",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "Json",
					"value": "json"
				},
				{
					"name": "Xml",
					"value": "xml"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "Token API Key",
			"name": "security_token",
			"type": "string",
			"default": "",
			"description": "authorization token",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Currencies/history/supported",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "to override content negotiation specify a value of json or xml",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "Json",
					"value": "json"
				},
				{
					"name": "Xml",
					"value": "xml"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "Token API Key",
			"name": "security_token",
			"type": "string",
			"default": "",
			"description": "authorization token",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies History GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Currencies/rate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Rate GET"
					]
				}
			}
		},
		{
			"displayName": "Pairs",
			"name": "pairs",
			"required": true,
			"description": "comma separated list of currency pairs. For example: USD/CAD,USD/EUR,USD/AUD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pairs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Rate GET"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "to override content negotiation specify a value of json or xml",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "Json",
					"value": "json"
				},
				{
					"name": "Xml",
					"value": "xml"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Rate GET"
					]
				}
			}
		},
		{
			"displayName": "Token API Key",
			"name": "security_token",
			"type": "string",
			"default": "",
			"description": "authorization token",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Rate GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Currencies/rate/supported",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies Rate GET"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "to override content negotiation specify a value of json or xml",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "Json",
					"value": "json"
				},
				{
					"name": "Xml",
					"value": "xml"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies Rate GET"
					]
				}
			}
		},
		{
			"displayName": "Token API Key",
			"name": "security_token",
			"type": "string",
			"default": "",
			"description": "authorization token",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies Rate GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Currencies/summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Pairs",
			"name": "pairs",
			"required": true,
			"description": "comma separated list of currency pairs. For example: USD/CAD,USD/EUR,USD/AUD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pairs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "to override content negotiation specify a value of json or xml",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "Json",
					"value": "json"
				},
				{
					"name": "Xml",
					"value": "xml"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Token API Key",
			"name": "security_token",
			"type": "string",
			"default": "",
			"description": "authorization token",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Summary GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Currencies/summary/supported",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "to override content negotiation specify a value of json or xml",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "Json",
					"value": "json"
				},
				{
					"name": "Xml",
					"value": "xml"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Token API Key",
			"name": "security_token",
			"type": "string",
			"default": "",
			"description": "authorization token",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currencies"
					],
					"operation": [
						"Currencies Supported Currencies Summary GET"
					]
				}
			}
		},
];
