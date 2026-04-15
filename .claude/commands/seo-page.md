Audit SEO for a specific page in a Laravel + Inertia.js + React project. Checks meta tags, Open Graph, JSON-LD schema, canonical URLs, robots directives, and Core Web Vitals signals.

## Usage
```
/seo-page $ARGUMENTS
```

`$ARGUMENTS` can be:
- A page component: `resources/js/Pages/Blog/Show.jsx`
- A route name: `blog.show`, `home`, `about`
- A URL path: `/blog/my-post-slug`
- Nothing — audits the home page and all pages that have a `<Head>` component

---

## Audit areas

### Area 1: Title tag

- [ ] `<title>` is present and set via Inertia's `<Head>` — not hardcoded in `app.blade.php`
- [ ] Title is 50–60 characters
- [ ] Title is unique per page — not the same across all pages
- [ ] Title includes primary keyword near the beginning
- [ ] Format: `{Page Title} | {Site Name}` or `{Primary Keyword} — {Brand}`

```jsx
// Pattern — every page component must have this
import { Head } from '@inertiajs/react';

export default function BlogShow({ post }) {
    return (
        <>
            <Head>
                <title>{post.title} | MySite</title>
                <meta name="description" content={post.excerpt} />
            </Head>
            {/* page content */}
        </>
    );
}
```

### Area 2: Meta description

- [ ] `<meta name="description">` present on every page
- [ ] 120–160 characters
- [ ] Unique per page — not duplicated from another page
- [ ] Includes a call to action or clear value proposition
- [ ] Does not duplicate the title

### Area 3: Open Graph (social sharing)

- [ ] `og:title` — same as or close to `<title>`
- [ ] `og:description` — same as or close to meta description
- [ ] `og:image` — 1200×630px recommended, absolute URL
- [ ] `og:url` — canonical URL of the page
- [ ] `og:type` — `website` for static pages, `article` for blog posts
- [ ] `og:site_name` — consistent across all pages

```jsx
<Head>
    <title>{post.title} | MySite</title>
    <meta name="description" content={post.excerpt} />

    {/* Open Graph */}
    <meta property="og:title" content={post.title} />
    <meta property="og:description" content={post.excerpt} />
    <meta property="og:image" content={post.cover_image_url} />
    <meta property="og:url" content={`${import.meta.env.VITE_APP_URL}/blog/${post.slug}`} />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="MySite" />

    {/* Twitter Card */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={post.title} />
    <meta name="twitter:description" content={post.excerpt} />
    <meta name="twitter:image" content={post.cover_image_url} />
</Head>
```

### Area 4: Canonical URL

- [ ] `<link rel="canonical">` present on every page
- [ ] Canonical matches the preferred URL (with or without trailing slash — be consistent)
- [ ] Paginated pages: canonical points to page 1 OR each paginated page has its own canonical

```jsx
<Head>
    <link rel="canonical" href={`${import.meta.env.VITE_APP_URL}/blog/${post.slug}`} />
</Head>
```

Set `VITE_APP_URL` in `.env`:
```
VITE_APP_URL=https://mysite.com
```

### Area 5: JSON-LD structured data

Add schema markup for rich results in Google Search:

**Blog post / Article:**
```jsx
const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.cover_image_url,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: {
        '@type': 'Person',
        name: post.author.name,
    },
    publisher: {
        '@type': 'Organization',
        name: 'MySite',
        logo: { '@type': 'ImageObject', url: `${import.meta.env.VITE_APP_URL}/logo.png` },
    },
    url: `${import.meta.env.VITE_APP_URL}/blog/${post.slug}`,
};

<Head>
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
</Head>
```

**Organization / Homepage:**
```jsx
const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MySite',
    url: import.meta.env.VITE_APP_URL,
    logo: `${import.meta.env.VITE_APP_URL}/logo.png`,
    sameAs: [
        'https://twitter.com/mysite',
        'https://linkedin.com/company/mysite',
    ],
};
```

**Breadcrumbs:**
```jsx
const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: import.meta.env.VITE_APP_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${import.meta.env.VITE_APP_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title },
    ],
};
```

### Area 6: Heading hierarchy

- [ ] Page has exactly one `<h1>` — matches or is close to the `<title>`
- [ ] Headings descend logically: `h1` → `h2` → `h3`
- [ ] No heading levels skipped (no `h1` → `h3` without `h2`)
- [ ] Headings contain keywords, not just decorative text

### Area 7: Images for SEO

- [ ] All `<img>` have descriptive `alt` text with relevant keywords (not keyword-stuffed)
- [ ] Decorative images have `alt=""`
- [ ] File names are descriptive: `laravel-deployment-guide.webp`, not `IMG_2045.webp`
- [ ] Hero/cover image is WebP format

### Area 8: Performance signals (affect rankings)

- [ ] LCP < 2.5s — hero image has `fetchpriority="high"` and `loading="eager"`
- [ ] CLS < 0.1 — all images have `width` and `height`
- [ ] INP < 200ms — no blocking JS on main thread during interaction
- [ ] Page is SSR-ready (Inertia SSR enabled) so Googlebot gets pre-rendered HTML

Check SSR status:
```bash
grep -r "ssr" vite.config.js package.json 2>/dev/null
```

### Area 9: Robots and indexability

- [ ] No `<meta name="robots" content="noindex">` on pages that should be indexed
- [ ] `/robots.txt` exists and allows Googlebot
- [ ] `/sitemap.xml` exists and is referenced in `robots.txt`

Check robots.txt (should be in `public/`):
```bash
cat public/robots.txt
```

Minimal robots.txt:
```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /dashboard/

Sitemap: https://mysite.com/sitemap.xml
```

---

## Severity levels

- **[CRITICAL]** — Page is not indexable or has no title/description
- **[FAIL]** — Missing required SEO element. Must fix.
- **[WARN]** — Present but suboptimal. Should fix.
- **[OK]** — Passes check.

---

## Output format

```
## SEO Audit: [page / route]

### Meta
[OK]    Title: "My Post Title | MySite" (42 chars)
[FAIL]  Description: missing
[WARN]  og:image: missing — social shares will show no image

### Structured data
[OK]    JSON-LD Article schema present
[WARN]  No BreadcrumbList schema

### Performance signals
[OK]    LCP image: fetchpriority="high" ✓
[FAIL]  CLS: 3 images missing width/height attributes

### Indexability
[OK]    robots.txt: Googlebot allowed
[WARN]  sitemap.xml not found at /sitemap.xml

### Priority fixes
1. [FAIL] Add <meta name="description"> to BlogShow.jsx
2. [FAIL] Add og:image meta tag pointing to post.cover_image_url
3. [WARN] Add width/height to post thumbnail images
4. [WARN] Generate sitemap.xml (use spatie/laravel-sitemap)
```
