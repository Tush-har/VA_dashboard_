from bson import ObjectId

def serialize_doc(doc: dict) -> dict:
    """Convert MongoDB document to JSON-serializable dict."""
    if doc and "_id" in doc:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
    if doc and "camera_id" in doc:
        doc["camera_id"] = str(doc["camera_id"])
    return doc
