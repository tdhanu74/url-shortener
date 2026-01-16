import { prisma } from "./client";

export const getCounter = async () => {
  try {
    const latestId = await prisma.url.findMany({
      orderBy: {
        id: "desc",
      },
      take: 1,
    });
    global.counter = ++latestId[0].id;
  } catch (e) {
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
};
