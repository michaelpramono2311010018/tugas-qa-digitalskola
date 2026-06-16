const getUserSchema = {
    "title": "Get Single Data Schema",
    "type": "object",
    "required": ["userId", "id", "title", "body"],
    "properties": {
        "userId": { "type": "number" },
        "id": { "type": "number" },
        "title": { "type": "string" },
        "body": { "type": "string" }
    }
};

module.exports = getUserSchema;