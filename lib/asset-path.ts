export function assetPath(path: string) {
  return `${process.env.PORTFOLIO_BASE_PATH ?? ""}${path}`;
}
