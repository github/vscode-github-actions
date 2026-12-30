import manifest from "../../package.json";
import {WorkflowSelector} from "./documentSelector";

describe("workflow file associations", () => {
  const language = "github-actions-workflow";

  it("activates on the contributed language without a .github/workflows directory", () => {
    expect(manifest.contributes.languages.map(({id}) => id)).toContain(language);
    expect(manifest.activationEvents).toContain(`onLanguage:${language}`);
  });

  it("includes associated local YAML files alongside the default workflow path", () => {
    expect(WorkflowSelector).toEqual(
      expect.arrayContaining([
        {pattern: "**/.github/workflows/*.{yaml,yml}"},
        {scheme: "file", language, pattern: "**/*.{yaml,yml}"}
      ])
    );
  });
});
