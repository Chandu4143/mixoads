Campaigns
Campaign management endpoints




/campaigns
Get all campaigns
Retrieve a list of all advertising campaigns

Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
List of campaigns

Media type

application/json
Controls Accept header.
Example Value
Schema
{
  "campaigns": [
    {
      "id": "camp_001",
      "name": "Summer Sale - Meta",
      "brand_id": "brand_001",
      "status": "active",
      "budget": 10000,
      "daily_budget": 500,
      "platforms": [
        "meta"
      ],
      "created_at": "2025-11-01T10:00:00Z"
    }
  ],
  "total": 14
}
No links
400	
Bad Request

Media type

application/json
Example Value
Schema
{
  "error": "Bad Request",
  "message": "Invalid request parameters",
  "status": 400,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}
No links
429	
Too Many Requests

Media type

application/json
Example Value
Schema
{
  "error": "Too Many Requests",
  "message": "Rate limit exceeded. Max 10 requests per minute.",
  "status": 429,
  "retry_after": 60,
  "timestamp": "2025-11-22T14:00:00Z"
}
No links
500	
Internal Server Error

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}
No links
502	
Bad Gateway

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}
No links
503	
Service Unavailable

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}
No links
504	
Gateway Timeout

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}



/campaigns/{id}
Retrieve details of a specific campaign by ID

Parameters
Try it out
Name	Description
id *
string
(path)
Campaign ID (e.g., camp_001)

Example : camp_001

camp_001
Responses
Code	Description	Links
200	
Campaign details

Media type

application/json
Controls Accept header.
Example Value
Schema
{
  "campaign": {
    "id": "camp_001",
    "name": "Summer Sale - Meta",
    "brand_id": "brand_001",
    "status": "active",
    "budget": 10000,
    "daily_budget": 500,
    "platforms": [
      "meta"
    ],
    "created_at": "2025-11-01T10:00:00Z"
  }
}
No links
400	
Bad Request

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}
No links
404	
Campaign not found

Media type

application/json
Example Value
Schema
{
  "error": "Campaign not found",
  "campaign_id": "camp_999"
}
No links
429	
Too Many Requests

Media type

application/json
Example Value
Schema
{
  "error": "Too Many Requests",
  "message": "Rate limit exceeded. Max 10 requests per minute.",
  "status": 429,
  "retry_after": 60,
  "timestamp": "2025-11-22T14:00:00Z"
}
No links
500	
Internal Server Error

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}

/campaigns/insights
Returns aggregated performance metrics for all campaigns

Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
Aggregate metrics

Media type

application/json
Controls Accept header.
Example Value
Schema
{
  "insights": {
    "timestamp": "2025-11-22T14:00:00Z",
    "total_campaigns": 14,
    "active_campaigns": 8,
    "paused_campaigns": 4,
    "completed_campaigns": 2,
    "total_impressions": 350000,
    "total_clicks": 15000,
    "total_conversions": 750,
    "total_spend": 28500.5,
    "avg_ctr": 4.29,
    "avg_cpc": 1.9,
    "avg_conversion_rate": 5
  }
}
No links
400	
Bad Request

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}
No links
429	
Too Many Requests

Media type

application/json
Example Value
Schema
{
  "error": "Too Many Requests",
  "message": "Rate limit exceeded. Max 10 requests per minute.",
  "status": 429,
  "retry_after": 60,
  "timestamp": "2025-11-22T14:00:00Z"
}
No links
500	
Internal Server Error

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}

GET
/campaigns/{id}/insights
Get metrics for specific campaign
Retrieve performance metrics for a specific campaign

Parameters
Try it out
Name	Description
id *
string
(path)
Campaign ID (e.g., camp_001)

Example : camp_001

camp_001
Responses
Code	Description	Links
200	
Campaign metrics

Media type

application/json
Controls Accept header.
Example Value
Schema
{
  "insights": {
    "campaign_id": "camp_001",
    "timestamp": "2025-11-22T14:00:00Z",
    "impressions": 45230,
    "clicks": 1245,
    "conversions": 67,
    "spend": 3421.5,
    "ctr": 2.75,
    "cpc": 2.75,
    "conversion_rate": 5.38
  }
}
No links
400	
Bad Request

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}
No links
404	
Campaign not found

Media type

application/json
Example Value
Schema
{
  "error": "Campaign not found",
  "campaign_id": "camp_999"
}
No links
429	
Too Many Requests

Media type

application/json
Example Value
Schema
{
  "error": "Too Many Requests",
  "message": "Rate limit exceeded. Max 10 requests per minute.",
  "status": 429,
  "retry_after": 60,
  "timestamp": "2025-11-22T14:00:00Z"
}
No links
500	
Internal Server Error

Media type

application/json
Example Value
Schema
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "status": 500,
  "timestamp": "2025-11-22T14:00:00Z",
  "path": "/campaigns"
}

GET
/campaigns/{id}/insights/stream
Stream real-time metrics via SSE
Server-Sent Events stream of real-time campaign metrics

Parameters
Try it out
Name	Description
id *
string
(path)
Campaign ID (e.g., camp_001)

Example : camp_001

camp_001
Responses
Code	Description	Links
200	
SSE stream of metrics

Media type

text/event-stream
Controls Accept header.
Example Value
Schema
data: {"campaign_id":"camp_001","timestamp":"2025-11-22T14:00:00Z","impressions":45230,"clicks":1245,"conversions":67,"spend":3421.50,"ctr":2.75,"cpc":2.75,"conversion_rate":5.38}
No links
404	
Campaign not found

Media type

application/json
Example Value
Schema
{
  "error": "Campaign not found"
}

Schemas
Error{
error	[...]
message	[...]
status	[...]
timestamp	[...]
path	[...]
}
example: OrderedMap { "error": "Internal Server Error", "message": "An unexpected error occurred", "status": 500, "timestamp": "2025-11-22T14:00:00Z", "path": "/campaigns" }

RateLimitError{
error	[...]
message	[...]
status	[...]
retry_after	[...]
timestamp	[...]
}
example: OrderedMap { "error": "Too Many Requests", "message": "Rate limit exceeded. Max 10 requests per minute.", "status": 429, "retry_after": 60, "timestamp": "2025-11-22T14:00:00Z" }