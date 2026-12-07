<script>
  let { data } = $props();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmt(d) {
    const [y, m, day] = String(d).split('-').map(Number);
    return `${months[(m || 1) - 1]} ${day}, ${y}`;
  }
</script>

<svelte:head>
  <title>AUTOSAND — Blog</title>
</svelte:head>

<div class="page wrap">
  <h1 style="text-align:center">Blog</h1>
  <div class="rule"></div>
  <p class="lede">Notes on building AUTOSAND — product, engineering, and lessons learned.</p>

  <div class="post-list">
    {#each data.posts as post}
      <article class="post-card">
        <h2><a href="/blog/{post.slug}/">{post.title}</a></h2>
        <div class="post-meta">{fmt(post.date)}</div>
        <p>{post.description}</p>
        {#if post.tags.length}
          <div class="tags">
            {#each post.tags as tag}
              <span class="tag">{tag}</span>
            {/each}
          </div>
        {/if}
      </article>
    {/each}
  </div>
</div>
