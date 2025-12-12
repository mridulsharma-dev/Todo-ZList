import { MongoClient } from "mongodb";
const url = "mongodb://localhost:27017";
const dbName = "node-project";
export const collectionName = "todo";
const client = new MongoClient(url);
// Connection function
export const connection = async () => {
    const connect = await client.connect();
    console.log("Connected to Local MongoDB");
    return connect.db(dbName);
};
