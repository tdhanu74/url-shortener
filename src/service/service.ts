import { prisma } from "../util/client";
import { encode } from "../util/base62";
import NotFoundError from "../error/not-found";

export const shorten = async (url: string) => {
  const exists = await prisma.url.findUnique({
    where: {
      url: url,
    },
  });
  if (exists) {
    console.log(exists);
    return exists.shorten;
  } else {
    const shorten = encode(global.counter);
    const created = await prisma.url.create({
      data: {
        id: global.counter++,
        url: url,
        shorten: shorten,
      },
    });
    console.log(created);
    return created.shorten;
  }
};

export const resolve = async (url: string) => {
  const decoded = await prisma.url.findUnique({
    where: {
      shorten: url,
    },
  });
  if (decoded) {
    return decoded.url;
  } else {
    throw new NotFoundError("Url not Found");
  }
};
