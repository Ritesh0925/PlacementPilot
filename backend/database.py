
import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Get MongoDB connection URL
MONGO_DB_URL = os.getenv("MONGO_DB_URL")

if not MONGO_DB_URL:
    raise ValueError("MONGO_DB_URL not found in .env file")

# Connect to MongoDB
client = MongoClient(
    MONGO_DB_URL,
    serverSelectionTimeoutMS=5000
)

# Select database and collection
db = client["PlacementPilot"]
students_collection = db["students"]


# Test database connection
def test_connection():
    try:
        client.admin.command("ping")
        print("MongoDB connected successfully!")

    except Exception as e:
        print("MongoDB connection failed:", e)


if __name__ == "__main__":
    test_connection()
