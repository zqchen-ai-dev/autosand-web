<script>
  import '../app.css';
  let { children } = $props();
</script>

<header class="site">
  <div class="wrap">
    <a class="logo" href="/">AUTOSAND</a>
    <nav class="main">
      <a href="/about/">About</a>
      <a href="/services/">Services</a>
      <a href="/solutions/">Solutions</a>
      <a href="/platform/">Platform</a>
      <a href="/pricing/">Pricing</a>
      <a href="/contact/">Contact</a>
    </nav>
  </div>
</header>

<main>
  {@render children()}
</main>

<footer class="site">
  <div class="wrap">
    <div>© 2026 AUTOSAND · www.autosand.com</div>
    <div>
      <a href="/features/">Features</a>
      <a href="/support/">Support</a>
      <a href="/terms/">Terms</a>
      <a href="/privacy/">Privacy</a>
    </div>
  </div>
</footer>
