import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

function getClient() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is not defined.");
  }

  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(process.env.MONGODB_URI);
  }

  return globalForMongo._mongoClient;
}

export function getMongoClient() {
  return getClient();
}

export async function getDb() {
  const client = getClient();
  return client.db("event-plan");
}

export async function ensureConsultationIndexes(db) {
  if (!globalForMongo._consultationIndexPromise) {
    globalForMongo._consultationIndexPromise = db
      .collection("consultations")
      .createIndex(
        { consultationTeam: 1, date: 1, time: 1 },
        {
          unique: true,
          partialFilterExpression: {
            status: { $in: ["pending", "accepted"] },
          },
          name: "unique_active_team_slot",
        },
      )
      .catch((error) => {
        globalForMongo._consultationIndexPromise = null;
        throw error;
      });
  }

  return globalForMongo._consultationIndexPromise;
}
