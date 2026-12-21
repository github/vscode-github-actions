import {getEnterpriseApiUri} from "./enterpriseUri";

describe("getEnterpriseApiUri", () => {
  it("uses github-enterprise.uris when only the plural setting is configured", () => {
    expect(getEnterpriseApiUri(["https://myorg.ghe.com"], undefined)).toBe("https://api.myorg.ghe.com");
  });

  it("prefers github-enterprise.uris over github-enterprise.uri", () => {
    expect(getEnterpriseApiUri(["https://myorg.ghe.com/"], "https://old.example.com")).toBe(
      "https://api.myorg.ghe.com"
    );
  });

  it("falls back to github-enterprise.uri when uris is unset or empty", () => {
    expect(getEnterpriseApiUri(undefined, "https://github.mycompany.com")).toBe("https://github.mycompany.com/api/v3");
    expect(getEnterpriseApiUri([], "https://github.mycompany.com/")).toBe("https://github.mycompany.com/api/v3");
  });

  it("falls back to api.github.com when neither setting has a value", () => {
    expect(getEnterpriseApiUri(undefined, undefined)).toBe("https://api.github.com");
    expect(getEnterpriseApiUri([""], "")).toBe("https://api.github.com");
  });
});
