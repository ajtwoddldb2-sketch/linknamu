import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MONGODB_URI가 설정되어 있으면 MongoClient를 재사용해서 반환하고,
 * 없으면 null을 반환한다. (개발 중 hot reload 시 연결이 늘어나지 않도록 전역에 캐시)
 */
export function getMongoClient(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}
