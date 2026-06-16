const postUserSchema = {
    "title": "Create Data Schema",
    "type": "object",
    "required": ["title", "body", "userId", "id"],
    "properties": {
        "title": { "type": "string" },
        "body": { "type": "string" },
        "userId": { "type": "number" },
        "id": { "type": "number" }
    }
};

module.exports = postUserSchema;