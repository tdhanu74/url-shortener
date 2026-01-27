import NotBase62Error from "../error/not-base62";
import logger from "./logger";
import assert from "assert";

const base62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const base62Regex = /[a-z0-9]+$/i;

export const encode = (num: bigint) => {
  let result = "";
  while (num != 0n) {
    result = base62[num % 62n] + result;
    num = num / 62n;
  }
  return result;
};

export const decode = (str: string) => {
  let result = 0n;
  if (!base62Regex.test(str)) {
    logger.error(new NotBase62Error(`Input ${str} is not a base62 string`));
    assert(base62Regex.test(str));
  }
  while (str != "") {
    result = result * 62n;
    result += BigInt(base62.indexOf(str.charAt(0)));
    str = str.substring(1);
  }

  return result;
};
