import { prisma } from "../util/client";
import { encode, decode } from "../util/base62";
import NotFoundError from "../error/not-found";
import logger from "../util/logger";

export const shorten = async (url: string) => {
  try {
    const exists = await prisma.url.findUnique({
      where: {
        url: url,
      },
    });
    if (exists) {
      logger
        .child({ shorten: url })
        .info(
          `Resolving ${url} to already existing string -> ${exists.shorten}`,
        );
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
      logger
        .child({ shorten: url })
        .info(`Shortening ${url} to string -> ${created.shorten}`);
      return created.shorten;
    }
  } catch (e) {
    logger.child({ url: url, counter: global.counter }).error(e);
  }
};

export const resolve = async (url: string) => {
  try {
    const id = decode(url);
    const decoded = await prisma.url.findUnique({
      where: {
        id: id,
      },
    });
    if (decoded) {
      logger
        .child({ shorten: url })
        .info(`Resolving ${url} to url -> ${decoded.url}`);
      return decoded.url;
    } else {
      logger.child({ shorten: url }).error(new NotFoundError("Url not Found"));
    }
  } catch (e) {
    logger.child({ shorten: url }).error(e);
  }
};
