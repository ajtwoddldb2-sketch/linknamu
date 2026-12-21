import { MongoClient } from "mongodb";

// 개발 모드의 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 없으면 null을 돌려줍니다 (클릭 수 집계만 건너뜁니다). */
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = new MongoClient(uri).connect();
    // 연결에 실패하면 다음 요청에서 다시 시도하도록 캐시를 비웁니다.
    globalForMongo.mongoClientPromise.catch(() => {
      globalForMongo.mongoClientPromise = undefined;
    });
  }
  return globalForMongo.mongoClientPromise;
}
