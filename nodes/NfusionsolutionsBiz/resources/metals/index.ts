import type { INodeProperties } from 'n8n-workflow';

export const metalsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					]
				}
			},
			"options": [
				{
					"name": "Metals Benchmark History GET",
					"value": "Metals Benchmark History GET",
					"action": "Get historical benchmark prices for requested metals",
					"description": "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/benchmark/history"
						}
					}
				},
				{
					"name": "Metals Benchmark Summary GET",
					"value": "Metals Benchmark Summary GET",
					"action": "Get latest Benchmark prices for requested metals",
					"description": "Benchmark price information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/benchmark/summary"
						}
					}
				},
				{
					"name": "Metals Benchmark Supported Metals GET",
					"value": "Metals Benchmark Supported Metals GET",
					"action": "Get list of symbols supported by the benchmark endpoints",
					"description": "Get list of symbols supported by the benchmark endpoints",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/benchmark/supported"
						}
					}
				},
				{
					"name": "Metals Spot History GET",
					"value": "Metals Spot History GET",
					"action": "Get historical Spot prices for requested metals",
					"description": "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/spot/history"
						}
					}
				},
				{
					"name": "Metals Spot Historical Performance GET",
					"value": "Metals Spot Historical Performance GET",
					"action": "Get Historical Performance for requested metals",
					"description": "Historical Performance information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/spot/performance"
						}
					}
				},
				{
					"name": "Metals Spot Annual Historical Performance GET",
					"value": "Metals Spot Annual Historical Performance GET",
					"action": "Get Historical Annual Performance for requested metals",
					"description": "Annual Historical Performance information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/spot/performance/annual"
						}
					}
				},
				{
					"name": "Metals Spot Ratio History GET",
					"value": "Metals Spot Ratio History GET",
					"action": "Get historical Spot Ratio prices for requested metals",
					"description": "Historical data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/spot/ratio/history"
						}
					}
				},
				{
					"name": "Metals Spot Ratio Summary GET",
					"value": "Metals Spot Ratio Summary GET",
					"action": "Get latest Spot Summary for requested metal ratios",
					"description": "Ratios between prices of two metals",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/spot/ratio/summary"
						}
					}
				},
				{
					"name": "Metals Spot Summary GET",
					"value": "Metals Spot Summary GET",
					"action": "Get latest Spot Summary for requested metals",
					"description": "Current and daily summary information combined into a single quote",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/spot/summary"
						}
					}
				},
				{
					"name": "Metals Spot Supported Metals GET",
					"value": "Metals Spot Supported Metals GET",
					"action": "Get list of symbols supported by the spot endpoints",
					"description": "Get list of symbols supported by the spot endpoints",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/spot/supported"
						}
					}
				},
				{
					"name": "Metals Supported Currencies Metals GET",
					"value": "Metals Supported Currencies Metals GET",
					"action": "Get list of currencies supported by metals endpoints for currency conversion",
					"description": "Get list of currencies supported by metals endpoints for currency conversion",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/Metals/supported/currency"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v1/Metals/benchmark/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
					]
				}
			}
		},
		{
			"displayName": "Metals",
			"name": "metals",
			"required": true,
			"description": "comma separated list of metals",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "metals",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
					]
				}
			}
		},
		{
			"displayName": "Historicalfx",
			"name": "historicalfx",
			"description": "if true use historical currency rates otherwise current currency rates. Defaults to true.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "historicalfx",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"description": "comma separated list of conversion currencies, defaults to USD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currency",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
					]
				}
			}
		},
		{
			"displayName": "Unitofmeasure",
			"name": "unitofmeasure",
			"description": "unit of meaure, defaults to troy ounces. allowed values are:\r\nmg=milligram\r\ng=gram\r\nkg=kilogram\r\ngr=grain\r\noz=ounce\r\ntoz=troy ounce\r\nct=carat\r\ndwt=pennyweight",
			"default": "mg",
			"type": "options",
			"options": [
				{
					"name": "Mg",
					"value": "mg"
				},
				{
					"name": "G",
					"value": "g"
				},
				{
					"name": "Kg",
					"value": "kg"
				},
				{
					"name": "Gr",
					"value": "gr"
				},
				{
					"name": "Oz",
					"value": "oz"
				},
				{
					"name": "Toz",
					"value": "toz"
				},
				{
					"name": "Ct",
					"value": "ct"
				},
				{
					"name": "Dwt",
					"value": "dwt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "unitofmeasure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark History GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/benchmark/summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Metals",
			"name": "metals",
			"required": true,
			"description": "comma separated list of metals",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "metals",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"description": "comma separated list of conversion currencies, defaults to USD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currency",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Unitofmeasure",
			"name": "unitofmeasure",
			"description": "unit of meaure, defaults to troy ounces. allowed values are:\r\nmg=milligram\r\ng=gram\r\nkg=kilogram\r\ngr=grain\r\noz=ounce\r\ntoz=troy ounce\r\nct=carat\r\ndwt=pennyweight",
			"default": "mg",
			"type": "options",
			"options": [
				{
					"name": "Mg",
					"value": "mg"
				},
				{
					"name": "G",
					"value": "g"
				},
				{
					"name": "Kg",
					"value": "kg"
				},
				{
					"name": "Gr",
					"value": "gr"
				},
				{
					"name": "Oz",
					"value": "oz"
				},
				{
					"name": "Toz",
					"value": "toz"
				},
				{
					"name": "Ct",
					"value": "ct"
				},
				{
					"name": "Dwt",
					"value": "dwt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "unitofmeasure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark Summary GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark Summary GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark Summary GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/benchmark/supported",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Benchmark Supported Metals GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark Supported Metals GET"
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
						"Metals"
					],
					"operation": [
						"Metals Benchmark Supported Metals GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/spot/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
					]
				}
			}
		},
		{
			"displayName": "Metals",
			"name": "metals",
			"required": true,
			"description": "comma separated list of metals",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "metals",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
					]
				}
			}
		},
		{
			"displayName": "Historicalfx",
			"name": "historicalfx",
			"description": "if true use historical currency rates otherwise current currency rates. Defaults to true.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "historicalfx",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"description": "comma separated list of conversion currencies, defaults to USD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currency",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
					]
				}
			}
		},
		{
			"displayName": "Unitofmeasure",
			"name": "unitofmeasure",
			"description": "unit of meaure, defaults to troy ounces. allowed values are:\r\nmg=milligram\r\ng=gram\r\nkg=kilogram\r\ngr=grain\r\noz=ounce\r\ntoz=troy ounce\r\nct=carat\r\ndwt=pennyweight",
			"default": "mg",
			"type": "options",
			"options": [
				{
					"name": "Mg",
					"value": "mg"
				},
				{
					"name": "G",
					"value": "g"
				},
				{
					"name": "Kg",
					"value": "kg"
				},
				{
					"name": "Gr",
					"value": "gr"
				},
				{
					"name": "Oz",
					"value": "oz"
				},
				{
					"name": "Toz",
					"value": "toz"
				},
				{
					"name": "Ct",
					"value": "ct"
				},
				{
					"name": "Dwt",
					"value": "dwt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "unitofmeasure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot History GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/spot/performance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "Metals",
			"name": "metals",
			"required": true,
			"description": "comma separated list of metals",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "metals",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"description": "comma separated list of conversion currencies, defaults to USD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currency",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "Unitofmeasure",
			"name": "unitofmeasure",
			"description": "unit of meaure, defaults to troy ounces. allowed values are:\r\nmg=milligram\r\ng=gram\r\nkg=kilogram\r\ngr=grain\r\noz=ounce\r\ntoz=troy ounce\r\nct=carat\r\ndwt=pennyweight",
			"default": "mg",
			"type": "options",
			"options": [
				{
					"name": "Mg",
					"value": "mg"
				},
				{
					"name": "G",
					"value": "g"
				},
				{
					"name": "Kg",
					"value": "kg"
				},
				{
					"name": "Gr",
					"value": "gr"
				},
				{
					"name": "Oz",
					"value": "oz"
				},
				{
					"name": "Toz",
					"value": "toz"
				},
				{
					"name": "Ct",
					"value": "ct"
				},
				{
					"name": "Dwt",
					"value": "dwt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "unitofmeasure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Historical Performance GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Historical Performance GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/spot/performance/annual",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Annual Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "Metals",
			"name": "metals",
			"required": true,
			"description": "comma separated list of metals",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "metals",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Annual Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"description": "comma separated list of conversion currencies, defaults to USD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currency",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Annual Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "Unitofmeasure",
			"name": "unitofmeasure",
			"description": "unit of meaure, defaults to troy ounces. allowed values are:\r\nmg=milligram\r\ng=gram\r\nkg=kilogram\r\ngr=grain\r\noz=ounce\r\ntoz=troy ounce\r\nct=carat\r\ndwt=pennyweight",
			"default": "mg",
			"type": "options",
			"options": [
				{
					"name": "Mg",
					"value": "mg"
				},
				{
					"name": "G",
					"value": "g"
				},
				{
					"name": "Kg",
					"value": "kg"
				},
				{
					"name": "Gr",
					"value": "gr"
				},
				{
					"name": "Oz",
					"value": "oz"
				},
				{
					"name": "Toz",
					"value": "toz"
				},
				{
					"name": "Ct",
					"value": "ct"
				},
				{
					"name": "Dwt",
					"value": "dwt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "unitofmeasure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Annual Historical Performance GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Annual Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "Years",
			"name": "years",
			"description": "Number of years of history to return. Defaults to 10.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "years",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Annual Historical Performance GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Annual Historical Performance GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/spot/ratio/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio History GET"
					]
				}
			}
		},
		{
			"displayName": "Pairs",
			"name": "pairs",
			"required": true,
			"description": "comma separated list of metals",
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio History GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio History GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/spot/ratio/summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Pairs",
			"name": "pairs",
			"required": true,
			"description": "comma separated list of metal pairs. For example: gold/silver,gold/platinum,silver/palladium",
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio Summary GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio Summary GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Ratio Summary GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/spot/summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Metals",
			"name": "metals",
			"required": true,
			"description": "comma separated list of metals",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "metals",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"description": "comma separated list of conversion currencies, defaults to USD",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currency",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Summary GET"
					]
				}
			}
		},
		{
			"displayName": "Unitofmeasure",
			"name": "unitofmeasure",
			"description": "unit of meaure, defaults to troy ounces. allowed values are:\r\nmg=milligram\r\ng=gram\r\nkg=kilogram\r\ngr=grain\r\noz=ounce\r\ntoz=troy ounce\r\nct=carat\r\ndwt=pennyweight",
			"default": "mg",
			"type": "options",
			"options": [
				{
					"name": "Mg",
					"value": "mg"
				},
				{
					"name": "G",
					"value": "g"
				},
				{
					"name": "Kg",
					"value": "kg"
				},
				{
					"name": "Gr",
					"value": "gr"
				},
				{
					"name": "Oz",
					"value": "oz"
				},
				{
					"name": "Toz",
					"value": "toz"
				},
				{
					"name": "Ct",
					"value": "ct"
				},
				{
					"name": "Dwt",
					"value": "dwt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "unitofmeasure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Summary GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Summary GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Summary GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/spot/supported",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Spot Supported Metals GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Supported Metals GET"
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
						"Metals"
					],
					"operation": [
						"Metals Spot Supported Metals GET"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/Metals/supported/currency",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metals"
					],
					"operation": [
						"Metals Supported Currencies Metals GET"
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
						"Metals"
					],
					"operation": [
						"Metals Supported Currencies Metals GET"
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
						"Metals"
					],
					"operation": [
						"Metals Supported Currencies Metals GET"
					]
				}
			}
		},
];
