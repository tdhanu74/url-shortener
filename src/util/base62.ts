const base62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const encode = (num: number) => {
  let result = "";
  while (num != 0) {
    result = base62[num % 62] + result;
    num = Math.floor(num / 62);
  }
  return result;
};

export const decode = (str: string) => {
  let result = 0;
  while (str != "") {
    result = result * 62;
    result += base62.indexOf(str.charAt(0));
    str = str.substring(1);
  }
  return result;
};
