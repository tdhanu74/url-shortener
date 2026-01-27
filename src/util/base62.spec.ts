import { encode, decode } from "./base62";

describe("Base62 Module Encoding", () => {
  test("Encode 100000000 to 6LAze", () => {
    expect(encode(100000000n)).toBe("6LAze");
  });
  test("Encode 26920193 to 1OXaF", () => {
    expect(encode(26920193n)).toBe("1OXaF");
  });
  test("Encode 9000000000 to 9P558k", () => {
    expect(encode(9000000000n)).toBe("9P558k");
  });
  test("Encode 8573290572 to 9mcEwc", () => {
    expect(encode(8573290572n)).toBe("9mcEwc");
  });
});

describe("Base62 Module Decoding", () => {
  test("Decode 6LAze to 100000000", () => {
    expect(decode("6LAze")).toBe(100000000n);
  });
  test("Decode zTTuBz to 32890573289", () => {
    expect(decode("zTTuBz")).toBe(32890573289n);
  });
  test("Decode a9FQBW to 9304289032", () => {
    expect(decode("a9FQBW")).toBe(9304289032n);
  });
  test("Decode Ausu4 to 539207432", () => {
    expect(decode("Ausu4")).toBe(539207432n);
  });
});
