import { PrismaClient } from "../generated/prisma/client";
import { encode } from "../src/util/base62";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
async function main() {
  const google = await prisma.url.upsert({
    where: { url: "www.google.com" },
    update: {},
    create: {
      id: 100000000,
      url: "www.google.com",
      shorten: encode(100000000),
    },
  });
  console.log({ google });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
