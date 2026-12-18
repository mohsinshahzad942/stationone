/** Prefixes a /public path with the deployment base path (empty on the main site). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
