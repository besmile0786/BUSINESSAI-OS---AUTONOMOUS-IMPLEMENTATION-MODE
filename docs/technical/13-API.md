# BUSINESSAI OS — API SPECIFICATION & INTEGRATION PROTOCOLS
**Document ID:** `13-API.md`  
**Classification:** Production API Contract & Integration Specification  
**Author:** BusinessAI OS Integration Architecture Team  
**Date:** July 2026  

---

## 1. REST API Specification (OpenAPI 3.0 Summary)

### Endpoint 1: Ingest Chat Turn & Execute Agent
- **HTTP Method:** `POST`
- **Path:** `/v1/chat/message`
- **Authentication:** `Bearer <Workspace_API_Key>`

#### Request Payload (JSON)
```json
{
  "conversation_id": "c7f9d8a1-3b4e-4f2a-8d1e-9a0b1c2d3e4f",
  "channel": "web_chat",
  "user_id": "usr_99841",
  "message": "I need to update the shipping address for order #10492",
  "metadata": {
    "url": "https://brand.com/orders/10492",
    "device": "desktop"
  }
}
```

#### Response Payload (JSON)
```json
{
  "message_id": "msg_001928374",
  "sender": "ai_agent",
  "text": "I can help update the shipping address for Order #10492. Please confirm your new address below:",
  "generative_ui": {
    "type": "AddressFormWidget",
    "props": {
      "order_id": "10492",
      "current_address": "123 Main St, Austin TX",
      "submit_action": "/v1/orders/10492/update-address"
    }
  },
  "confidence_score": 96.5,
  "tokens_used": 342
}
```

---

## 2. WebSockets Real-Time Streaming Protocol

### Connection Handshake
- **URL:** `wss://api.businessaios.com/v1/stream?token=<JWT_TOKEN>`

#### Incoming Client Frame (Send Message)
```json
{
  "event": "client_message",
  "payload": {
    "conversation_id": "c7f9d8a1",
    "content": "Where is my package?"
  }
}
```

#### Outgoing Agent Frame (Streaming Tokens & Thinking UI)
```json
{
  "event": "agent_thinking",
  "payload": {
    "step": "Checking Shopify API for tracking number...",
    "status": "in_progress"
  }
}
```

---

## 3. Model Context Protocol (MCP) Integration Specification

BusinessAI OS agents natively consume Anthropic's **Model Context Protocol (MCP)** for standardized tool discovery:

```json
{
  "mcp_version": "1.0",
  "server_info": {
    "name": "Shopify-MCP-Server",
    "version": "2.1.0"
  },
  "capabilities": {
    "tools": [
      {
        "name": "get_order_details",
        "description": "Fetches order status, tracking number, and line items from Shopify",
        "input_schema": {
          "type": "object",
          "properties": {
            "order_number": { "type": "string" }
          },
          "required": ["order_number"]
        }
      }
    ]
  }
}
```

---

## 4. Webhook Security & HMAC Verification

Outbound webhooks emitted by BusinessAI OS are signed using **HMAC-SHA256**:
- **Header:** `X-BusinessAI-Signature: t=1721735400,v1=9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c`

```python
import hmac, hashlib

def verify_webhook(payload_bytes, secret, signature_header):
    timestamp, sig = signature_header.split(',')
    t_val = timestamp.split('=')[1]
    expected_sig = hmac.new(secret.encode(), f"{t_val}.{payload_bytes.decode()}".encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(sig.split('=')[1], expected_sig)
```

---

*End of Document 13-API.md*
