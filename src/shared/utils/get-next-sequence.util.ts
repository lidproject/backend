// import { COUNTER_TYPE, Prisma } from "@infra/prisma/generated/client";

// export async function getNextSequence(
// 	tx: Prisma.TransactionClient,
// 	companyId: string,
// 	type: COUNTER_TYPE
// ): Promise<number> {
// 	const counter = await t.companyCounter.upsert({
// 		where: { companyId_type: { companyId, type } },
// 		create: { companyId, type, value: 1 },
// 		update: { value: { increment: 1 } }
// 	});
// 	return counter.value;
// }
