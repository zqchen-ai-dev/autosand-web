<script>
  import { page } from '$app/state';
  const modules = import.meta.glob('/src/posts/*.md', { eager: true });
  const mod = modules[`/src/posts/${page.params.slug}.md`];
  const meta = mod?.metadata;
  const Content = mod?.default;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmt(d) {
    const [y, m, day] = String(d).split('-').map(Number);
    return `${months[(m || 1) - 1]} ${day}, ${y}`;
  }
</script>

<svelte:head>
  <title>{meta ? `${meta.title} — AUTOSAND Blog` : 'Post not found — AUTOSAND'}</title>
</svelte:head>

<article class="post">
  <a class="back" href="/blog/">← All posts</a>
  {#if mod}
    <h1>{meta.title}</h1>
    <div class="post-meta">{fmt(meta.date)}</div>
    {#if meta.tags?.length}
      <div class="tags" style="margin-bottom:1.5rem">
        {#each meta.tags as tag}
          <span class="tag">{tag}</span>
        {/each}
      </div>
    {/if}
    <div class="post-body">
      <Content />
    </div>
  {:else}
    <h1>Post not found</h1>
    <p>This post doesn't exist. <a href="/blog/">Back to the blog →</a></p>
  {/if}
</article>
