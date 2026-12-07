export async function load() {
  const modules = import.meta.glob('/src/posts/*.md', { eager: true });
  const posts = Object.entries(modules)
    .map(([path, mod]) => ({
      slug: path.split('/').pop().replace(/\.md$/, ''),
      title: mod.metadata.title,
      date: mod.metadata.date,
      tags: mod.metadata.tags ?? [],
      description: mod.metadata.description ?? ''
    }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return { posts };
}
