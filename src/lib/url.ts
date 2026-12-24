/** Site GitHub Pages'te alt klasörde yayınlanabildiği için bütün iç adresler buradan geçer. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
