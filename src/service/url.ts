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
      const shorten = encode(exists.id);
      logger
        .child({ url: url })
        .info(`Resolving ${url} to already existing string -> ${shorten}`);
      return shorten;
    } else {
      const created = await prisma.url.create({
        data: {
          url: url,
        },
      });
      const shorten = encode(created.id);
      logger
        .child({ url: url })
        .info(`Shortening ${url} to string -> ${shorten}`);
      return shorten;
    }
  } catch (e) {
    logger.child({ url: url }).error(e);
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
