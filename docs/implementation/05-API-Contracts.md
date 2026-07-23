# BUSINESSAI OS — MASTER API CONTRACTS
**Document ID:** `05-API-Contracts.md`  
**Classification:** OpenAPI 3.1 REST Schemas & WebSockets Streaming Protocol Frames  
**Author:** BusinessAI OS API Architecture Board  
**Date:** July 2026  

---

## 1. OpenAPI 3.1 REST Endpoints & WebSockets Contract

### 1. Execute Chat Message (`POST /v1/ai/chat/message`)

```json
{
  "request_schema": {
    "type": "object",
    "required": ["conversation_id", "channel", "message"],
    "properties": {
      "conversation_id": { "type": "string", "format": "uuid" },
      "channel": { "type": "string", "enum": ["web_chat", "whatsapp", "email", "voice"] },
      "message": { "type": "string", "minLength": 1, "maxLength": 10000 },
      "stream": { "type": "boolean", "default": true }
    }
  },
  "response_schema": {
    "type": "object",
    "properties": {
      "message_id": { "type": "string" },
      "sender_type": { "type": "string" },
      "content": { "type": "string" },
      "generative_ui": { "type": "object" },
      "confidence_score": { "type": "number" },
      "resolution_billed": { "type": "boolean" },
      "tokens_used": { "type": "integer" }
    }
  }
}
```

---

*End of Document 05-API-Contracts.md*
