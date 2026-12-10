import { isOriginAllowed } from "../src/utils/cors.util";

describe("isOriginAllowed", () => {
  const list = ["https://skribblex.sfalter.de", "https://*.discordsays.com"];

  it("allows requests without Origin", () => {
    expect(isOriginAllowed(undefined, list)).toBe(true);
  });
  it("allows exact matches", () => {
    expect(isOriginAllowed("https://skribblex.sfalter.de", list)).toBe(true);
  });
  it("allows wildcard subdomains", () => {
    expect(
      isOriginAllowed("https://1446876048519331862.discordsays.com", list),
    ).toBe(true);
  });
  it("rejects the bare wildcard domain and look-alikes", () => {
    expect(isOriginAllowed("https://discordsays.com", list)).toBe(false);
    expect(isOriginAllowed("https://evildiscordsays.com", list)).toBe(false);
    expect(isOriginAllowed("http://x.discordsays.com", list)).toBe(false);
  });
  it("allows everything with *", () => {
    expect(isOriginAllowed("https://anything.example", ["*"])).toBe(true);
  });
  it("trims whitespace around entries", () => {
    expect(
      isOriginAllowed("https://skribblex.sfalter.de", [
        " https://skribblex.sfalter.de ",
      ]),
    ).toBe(true);
  });
});
