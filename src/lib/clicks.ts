import { getMongoClient } from "@/lib/mongodb";

interface ClickDoc {
  _id: string;
  count: number;
}

const DB_NAME = process.env.MONGODB_DB ?? "linknamu";
const COLLECTION = "clicks";

// MONGODB_URI가 없을 때(로컬 개발) 쓰는 메모리 저장소. 서버를 재시작하면 초기화된다.
const globalForClicks = globalThis as unknown as {
  _memoryClicks?: Map<string, number>;
};
const memoryClicks = (globalForClicks._memoryClicks ??= new Map());

async function getCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client.db(DB_NAME).collection<ClickDoc>(COLLECTION);
}

export async function getClickCounts(
  ids: string[],
): Promise<Record<string, number>> {
  const counts: Record<string, number> = Object.fromEntries(
    ids.map((id) => [id, 0]),
  );

  const collection = await getCollection();
  if (!collection) {
    for (const id of ids) counts[id] = memoryClicks.get(id) ?? 0;
    return counts;
  }

  const docs = await collection.find({ _id: { $in: ids } }).toArray();
  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}

export async function incrementClick(id: string): Promise<number> {
  const collection = await getCollection();
  if (!collection) {
    const next = (memoryClicks.get(id) ?? 0) + 1;
    memoryClicks.set(id, next);
    return next;
  }

  const doc = await collection.findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 1;
}
