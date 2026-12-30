export const WorkflowPathSelector = {
  pattern: "**/.github/workflows/*.{yaml,yml}"
};

export const WorkflowSelector = [
  WorkflowPathSelector,
  // Honor files.associations and language mode changes for local workflow YAML.
  {scheme: "file", language: "github-actions-workflow", pattern: "**/*.{yaml,yml}"}
];

export const ActionSelector = {
  pattern: "**/action.{yml,yaml}"
};
