// Path to a file in /public, correct under the GitHub Pages subpath too.
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");
