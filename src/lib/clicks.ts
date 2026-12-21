import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

async function clicksCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB ?? "linknamu").collection<ClickDoc>("clicks");
}

/** 링크 하나의 클릭 수를 1 올립니다. DB가 없거나 실패해도 예외를 던지지 않습니다. */
export async function recordClick(linkId: string): Promise<void> {
  try {
    const collection = await clicksCollection();
    if (!collection) return;
    await collection.updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
  } catch (error) {
    console.error("[clicks] 클릭 수 저장 실패:", error);
  }
}

/** 링크 ID별 클릭 수. DB를 쓸 수 없으면 null을 돌려줍니다. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  const collection = await clicksCollection();
  if (!collection) return null;
  const docs = await collection.find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}
