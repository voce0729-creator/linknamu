import { MongoClient, type Db } from "mongodb";

// 개발 중 HMR이나 서버리스 재사용 시 연결이 중복 생성되지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 설정되지 않았으면 null을 반환합니다. */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // 실패한 연결을 캐시하지 않아 다음 요청에서 재시도합니다.
        globalForMongo.mongoClientPromise = undefined;
        throw error;
      });
  }

  const client = await globalForMongo.mongoClientPromise;
  return client.db(process.env.MONGODB_DB || "linknamu");
}
