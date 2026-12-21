/* Blog post index — shared by the homepage "From the blog" section and blog/index.html.
   To publish a post: add its HTML page to blog/ (copy an existing one) and add an
   entry at the TOP of this list (newest first). Use a category tag first —
   changelog, news, or pro-tip — then any extra topic tags. The new page must keep the
   /assets/analytics.js script tag, its first <h1> is what GA records as post_title,
   and `slug` must match the HTML filename. An entry can instead point at a page outside blog/
   with `url` (relative to /ClaudeUsage/), like the What's New page. Then run `node blog/bake.js` (from ClaudeUsage/): it
   writes the cards into the pages as plain HTML too, so search engines see them without the script.
   Posts waiting for their week live in blog/_queue/ (Jekyll doesn't publish _ folders); a GitHub
   Action (.github/workflows/claudeusage-weekly-post.yml) runs blog/publish-next.js every Monday,
   which moves the next one here. */
const BLOG_POSTS = [
    {
        slug: 'claude-opus-5-6-sonnet-5-6',
        title: "Claude Opus 5.6 and Sonnet 5.6: what's new, and what they cost your limit",
        date: '2026-12-21',
        tags: ['news', 'models', 'limits'],
        excerpt: 'Anthropic released Opus 5.6 and Sonnet 5.6 on December 21 on every paid plan, with Sonnet 5.6 as the new Free default. Sonnet 5.6 costs about 10% more in Claude Code, Opus 5.6 about the same as 5.5.',
    },
    {
        slug: 'claude-holiday-usage-promotion',
        title: 'Claude holiday usage promotion: 2x usage until January 3',
        date: '2026-12-21',
        tags: ['news', 'limits', 'offers'],
        excerpt: 'Until January 3, Claude usage counts half toward your 5-hour and weekly limits on Pro, Max, Ultra and Team. Who gets it, what it leaves out, and the free reset that expires December 24.',
    },
    {
        // not a blog page: the entry links to the What's New page (url is relative to /ClaudeUsage/)
        slug: 'whats-new',
        url: 'whats-new.html',
        title: "What's new in Usage for Claude, GPT & Gemini 4.5",
        date: '2026-12-17',
        tags: ['changelog'],
        excerpt: 'Gemini and Antigravity accounts, both in beta, right beside Claude and ChatGPT. Sign in once for all your devices, accounts that stay in sync, and a Local API that reads every account.',
    },
    {
        slug: 'claude-widgets',
        title: 'Claude widgets: how to make them, and what they cost your limit',
        date: '2026-12-14',
        tags: ['news', 'limits', 'widgets'],
        excerpt: 'Claude can now build Home Screen widgets on iPhone, iPad and Android (beta on Pro, Max and Ultra). How to add one, the 30-a-day cap per widget, and how widgets count toward your usage limit and credits.',
    },
    {
        slug: 'gpt-6-3-astra-reviews',
        title: 'GPT-6.3 Astra is out: what reviewers say, and what it means for your Codex limit',
        date: '2026-12-13',
        tags: ['news', 'models', 'codex', 'limits'],
        excerpt: 'OpenAI released GPT-6.3 Astra on December 11 with 3x the usage of GPT-6.2 Astra on Plus, Pro and Business. What popular YouTube reviewers found, and what it does to your Codex limit.',
    },
    {
        slug: 'claude-duet-out-of-preview',
        title: 'Claude Duet is out of preview: what it means for your limits',
        date: '2026-12-12',
        tags: ['news', 'limits', 'offers'],
        excerpt: 'Claude Duet is now on every Pro, Max, Ultra and Team plan in 153 countries. Its background work counts toward your weekly limit, preview resets expire December 15, and the $500-a-week credit goes only to select US accounts.',
    },
    {
        slug: 'claude-usage-credits-expire',
        title: 'Claude usage credits now expire after 12 months',
        date: '2026-12-10',
        tags: ['news', 'limits', 'credits'],
        excerpt: 'Usage credits bought on or after December 7, 2026 expire 12 months after purchase; credits bought earlier don\'t. Who it covers, the country exceptions, and where to see your dates.',
    },
    {
        slug: 'free-full-reset-expires-dec-10',
        title: 'Your free full Claude reset expires December 10',
        date: '2026-11-26',
        tags: ['news', 'limits'],
        excerpt: 'Anthropic gave Pro, Max, Ultra and Team users one free reset of all their limits, across all models. Use it in Settings → Usage before December 10 at 2:00 PM PT.',
    },
    {
        slug: 'claude-peak-hours',
        title: 'Does Claude use up your limit faster during peak hours?',
        date: '2026-11-24',
        tags: ['pro-tip', 'limits'],
        excerpt: 'Anthropic removed the peak-hours limit reduction for Claude Code on Pro and Max in May. What\'s known about peak hours for claude.ai chat, your weekly limit and Ultra.',
    },
    {
        slug: 'chatgpt-pro-100-vs-200-vs-500',
        title: 'ChatGPT Pro 100 vs 200 vs 500: how much Codex usage each tier gets',
        date: '2026-11-23',
        tags: ['pro-tip', 'limits', 'plans', 'codex'],
        excerpt: 'What OpenAI says about the Codex and Work allowance on the $100, $200 and $500 Pro tiers, the recent doubling, the missing 5-hour limit, Ultrafast and which tier to pick.',
    },
    {
        slug: 'codex-usage-limits',
        title: 'Codex usage limits on ChatGPT plans, explained',
        date: '2026-11-16',
        tags: ['pro-tip', 'limits', 'codex'],
        excerpt: 'The 5-hour and weekly Codex windows on ChatGPT Plus, Pro and Business, how to check your Codex usage, and what to do when you run out.',
    },
    {
        slug: 'claude-fable-5-2-launch',
        title: 'Claude Fable 5.2 is here, with extra Fable usage this week',
        date: '2026-11-10',
        tags: ['news', 'models', 'offers', 'limits'],
        excerpt: 'Anthropic released Fable 5.2 on November 9: until November 16, Pro and standard Team seats can use Fable inside their limits, and most paid plans get one to three free Fable resets.',
    },
    {
        slug: 'claude-pro-vs-max-usage',
        title: 'Claude Pro vs Max vs Team: how much usage each plan gets',
        date: '2026-11-09',
        tags: ['pro-tip', 'limits', 'plans'],
        excerpt: 'Free, Pro, Max 5x, Max 20x, Team and Enterprise side by side: what each plan\'s usage multiplier means and how to tell whether you need to upgrade.',
    },
    {
        slug: 'claude-usage-limit-reached',
        title: 'Hit your Claude usage limit? What happens and what you can do',
        date: '2026-11-02',
        tags: ['pro-tip', 'limits'],
        excerpt: 'What happens at your Claude session or weekly limit, the options you have right now (a limit reset, usage credits, upgrading), and how to make your usage last longer.',
    },
    {
        slug: 'claude-ultra-no-5-hour-limit',
        title: 'Max 20x is now Ultra, with no 5-hour limit',
        date: '2026-11-01',
        tags: ['news', 'limits', 'plans'],
        excerpt: 'Anthropic renamed Max 20x to Ultra and Max 5x to Max. Verified Ultra accounts lose the 5-hour session limit, but the weekly limit stays. Who gets it, how to check, and the catch.',
    },
    {
        slug: 'claude-usage-limits-reset',
        title: 'When do Claude\'s usage limits reset?',
        date: '2026-10-26',
        tags: ['pro-tip', 'limits'],
        excerpt: 'Claude\'s 5-hour session window and its weekly limit reset on very different clocks. How each one works, where to see your reset times, and what a limit reset is.',
    },
    {
        slug: 'free-limit-reset-expires-oct-22',
        title: 'Your free Claude limit reset expires October 22',
        date: '2026-10-21',
        tags: ['news', 'limits', 'offers'],
        excerpt: 'Pro, Max and Team subscribers got one free limit reset with Opus 5.5. Where to find it, how to use it, and when it is worth spending before it expires.',
    },
    {
        slug: 'how-to-check-claude-usage',
        title: 'How to check your Claude usage',
        date: '2026-10-19',
        tags: ['pro-tip', 'limits'],
        excerpt: 'The Usage page on claude.ai, the /usage command in Claude Code, and how to keep your session and weekly limits in the menu bar or on your iPhone.',
    },
    {
        slug: 'limit-reset-command',
        title: 'Hit your session limit? Try /limit-reset',
        date: '2026-09-14',
        tags: ['pro-tip', 'claude-code'],
        excerpt: "Claude Code's new command clears your 5-hour session limit on the spot. How to use it, why it might not work for you yet, and why it still counts toward your weekly limit.",
    },
    {
        slug: 'usage-for-claude-3-1',
        title: 'Usage for Claude 3.1: multiple accounts, made solid',
        date: '2026-08-13',
        tags: ['changelog'],
        excerpt: 'Accounts that never blend together, sign-in that pairs correctly, named accounts, synced notification rules, and a weekly line on the chart.',
    },
];

/* Filter chips on the blog index, in display order. */
const BLOG_CATEGORIES = ['changelog', 'news', 'pro-tip'];

function formatPostDate(iso) {
    return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

/* base: path from the current page to the blog/ folder ('' on blog pages, 'blog/' on the homepage) */
function renderPostCard(post, base) {
    const tags = post.tags.map((t) => `<span class="tag">#${t}</span>`).join('');
    return `
        <a class="post-card" href="${post.url ? (base.endsWith('blog/') ? base.slice(0, -5) + post.url : '../' + post.url) : base + post.slug + '.html'}">
            <div class="tag-list">${tags}</div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <time datetime="${post.date}">${formatPostDate(post.date)}</time>
        </a>`;
}
