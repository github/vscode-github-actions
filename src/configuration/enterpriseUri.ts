export const DEFAULT_GITHUB_API = "https://api.github.com";

/**
 * Derives the REST API URI from the GitHub Enterprise settings. Like VS Code's GitHub
 * Enterprise auth provider, `github-enterprise.uris` wins and `github-enterprise.uri` is
 * read only when the plural setting is not configured.
 *
 *   https://myorg.ghe.com     → https://api.myorg.ghe.com  (GHE Cloud)
 *   https://myserver.com      → https://myserver.com/api/v3  (GHE Server)
 */
export function getEnterpriseApiUri(uris: readonly string[] | undefined, uri: string | undefined): string {
  // shortcut: with several entries in `uris` the first one is used; match the remote's host if multi-host is needed.
  const base = (uris?.find(u => u) || uri || DEFAULT_GITHUB_API).replace(/\/$/, "");
  if (base === DEFAULT_GITHUB_API) {
    return base;
  }

  if (base.endsWith(".ghe.com")) {
    return base.replace(/^(https?):\/\//, "$1://api.");
  } else {
    return `${base}/api/v3`;
  }
}
