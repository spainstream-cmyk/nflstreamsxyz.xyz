/* =========================================================================
   CENTRAL CONFIGURATION, ARTICLE, HERO & ADS CONTROL FILE (ads.js)
   ========================================================================= */

window.SITE_CONFIG = {
  siteName: "NFLStreams",
  siteAccent: "Live",
  siteTagline: "NFLstreams, NFLbite & RedditNFL Live HD Streams",
  discordUrl: "https://discord.gg/your-invite-code",
  discordLabel: "Join Discord",

  apiUrl: "https://fmsports.universaltokenforall.st/api/schedule",
  autoRefreshSeconds: 30,

  heroHeadingBefore: "NFLstreams, NFLbite, RedditNFL & NFLwebcast — ",
  heroHeadingHighlight: "Redditnflstreams & NFLbites",
  heroHeadingAfter: " Live Schedule",
  heroDescription: "Watch free HD NFL streams online on NFLstreams, NFLbite, RedditNFL, NFLwebcast, Redditnflstreams, and NFLbites. Live kickoff times adjusted automatically to your timezone with multi-server backup links and zero sign-up required.",

  articleHtml: `
    <h2>NFLstreams &amp; NFLbite — Watch Free Live NFL Streams in HD (RedditNFL, NFLwebcast, Redditnflstreams &amp; NFLbites)</h2>
    <p>
      <strong>NFLstreams</strong> and <strong>NFLbite</strong> have become the #1 destination for football fans looking for instant, reliable, and free live NFL broadcasts online. Inspired by the classic <strong>RedditNFL</strong> and <strong>Redditnflstreams</strong> communities, our platform brings together every Thursday Night Football, Sunday afternoon RedZone slate, Sunday Night Football, Monday Night Football, NFL Playoffs, and Super Bowl matchup in crisp 1080p HD. Whether you normally search for <strong>NFLwebcast</strong> or <strong>NFLbites</strong>, our live schedule puts every kickoff and stream mirror in one clean, fast-loading dashboard.
    </p>
    <p>
      Unlike outdated link directories filled with dead mirrors and forced registrations, this live sports hub is built for zero-friction access across desktop, mobile, and smart TV browsers. Every game time automatically syncs to your local device timezone alongside official US Eastern Time (EST), ensuring you never miss the opening kickoff.
    </p>

    <h3>Why Football Fans Choose NFLstreams, NFLbite, RedditNFL &amp; NFLwebcast</h3>
    <p>
      Since the days of the original <strong>RedditNFL</strong> and <strong>Redditnflstreams</strong> fan communities, cord-cutters have relied on dedicated football aggregators like <strong>NFLbite, NFLbites, NFLstreams, and NFLwebcast</strong> to follow out-of-market games without expensive cable or satellite packages. Here is why millions of viewers bookmark this schedule every week:
    </p>
    <ul>
      <li><strong>100% Free Access with Zero Sign-Up:</strong> No account creation, no credit card trials, and no browser extensions needed—simply click your matchup on the schedule and open the dedicated HD player.</li>
      <li><strong>Multi-Server Backup Streams:</strong> Marquee games on <strong>NFLbite</strong> and <strong>NFLstreams</strong> attract huge Sunday traffic. Each watch page includes multiple backup server buttons so you can switch feeds immediately if one source slows down.</li>
      <li><strong>Full HD 1080p &amp; 60FPS Adaptive Streaming:</strong> Video quality adjusts automatically to match your internet bandwidth, keeping every touchdown pass, punt return, and red-zone drive smooth and sharp.</li>
      <li><strong>Works on Every Device:</strong> Stream seamlessly on Windows, Mac, iPhone, iPad, Android smartphones, and smart TV browsers with no app downloads required.</li>
    </ul>

    <h3>Complete NFL &amp; Live Sports Coverage</h3>
    <ul>
      <li><strong>NFL Regular Season &amp; RedZone:</strong> Stream every AFC and NFC matchup, out-of-market Sunday afternoon games, Thursday Night Football, Sunday Night Football, and Monday Night Football on <strong>NFLstreams</strong> and <strong>NFLwebcast</strong>.</li>
      <li><strong>NFL Playoffs &amp; Super Bowl Live:</strong> Follow Wild Card Weekend, the Divisional Round, AFC &amp; NFC Championship Games, and the Super Bowl with dedicated backup mirrors from <strong>NFLbite</strong> and <strong>NFLbites</strong>.</li>
      <li><strong>NCAAF College Football:</strong> Watch top-25 college football rivalries, conference championships, bowl games, and the College Football Playoff live in HD.</li>
      <li><strong>NBA, UFC, MMA, NHL &amp; Global Soccer:</strong> Beyond football, our multi-sport schedule also features live NBA basketball, UFC PPV fight nights, NHL hockey, MLB baseball, Formula 1, and Premier League soccer.</li>
    </ul>

    <h3>RedditNFL &amp; NFLbite Not Working? Best Working Mirrors &amp; Alternatives</h3>
    <p>
      Because live streaming domains frequently rotate mirrors during peak Sunday kickoff traffic, having a reliable hub saves you from searching endlessly for working links. Whenever fans look for <strong>Redditnflstreams, NFLbite, NFLbites, NFLwebcast, StreamEast, MethStreams, or CrackStreams</strong>, our real-time schedule automatically updates active servers 15 to 30 minutes before kickoff. You can also join our official <strong>Discord server</strong> at the top of the page for instant domain alerts and backup links posted before every game.
    </p>

    <h3>How to Fix Buffering or Lag During Live NFL Games</h3>
    <p>
      If a stream pauses or buffers during peak fourth-quarter action, it is usually due to local Wi-Fi congestion or a busy CDN server. Follow these quick steps for smooth playback:
    </p>
    <ol>
      <li><strong>Switch to a Backup Server:</strong> Click the <em>Server 1 / Server 2 / Server 3</em> tabs above the video player to switch to a faster mirror.</li>
      <li><strong>Hard-Refresh the Player:</strong> Press <code>Ctrl + F5</code> (or reload your mobile browser tab) to pull fresh stream segments.</li>
      <li><strong>Pause Background Downloads:</strong> Close bandwidth-heavy downloads, cloud syncs, or 4K streams on other devices sharing your network.</li>
      <li><strong>Use an Updated Browser with Hardware Acceleration:</strong> Chrome, Brave, Edge, and Safari deliver the smoothest 60FPS playback when hardware acceleration is turned on.</li>
    </ol>

    <h3>Frequently Asked Questions (FAQ)</h3>
    <p>
      <strong>Are NFLstreams, NFLbite, and NFLwebcast free to watch?</strong><br>
      Yes. Every game listed on our schedule is 100% free to watch with no registration, subscription, or payment required.
    </p>
    <p>
      <strong>When do live NFL stream links appear before kickoff?</strong><br>
      Live broadcast servers typically go online 15 to 30 minutes before scheduled kickoff. Check the local and EST kickoff times on the schedule and open the watch page shortly before game time.
    </p>
    <p>
      <strong>Can I watch Redditnflstreams and NFLbites on my phone?</strong><br>
      Yes. Both the schedule page and the HD video player are fully mobile-responsive and work smoothly on iOS Safari and Android Chrome.
    </p>
  `,

  ads: {
    top728x90: `
      <script>
        atOptions = {
          'key' : '514a72ba0d938323cd1ddee51d858730',
          'format' : 'iframe',
          'height' : 90,
          'width' : 728,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://bicea.org/22/514a72ba0d938323cd1ddee51d858730"><\/script>
    `,

    bottom728x90: `
      <script>
        atOptions = {
          'key' : 'ac7dd06a9baa4a3673e9e69a5405a925',
          'format' : 'iframe',
          'height' : 90,
          'width' : 728,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/ac7dd06a9baa4a3673e9e69a5405a925"><\/script>
    `,

    footerSticky468x60: `
      <script>
        atOptions = {
          'key' : '29089fda9de00cc4d728c1dc1375a1c7',
          'format' : 'iframe',
          'height' : 60,
          'width' : 468,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/29089fda9de00cc4d728c1dc1375a1c7"><\/script>
    `,

    left160x600: `
      <script>
        atOptions = {
          'key' : '3717ca1ef291f3506c0b18dfd746ac92',
          'format' : 'iframe',
          'height' : 600,
          'width' : 160,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/3717ca1ef291f3506c0b18dfd746ac92"><\/script>
    `,

    right160x600: `
      <script>
        atOptions = {
          'key' : '3717ca1ef291f3506c0b18dfd746ac92',
          'format' : 'iframe',
          'height' : 600,
          'width' : 160,
          'params' : {}
        };
      <\/script>
      <script data-cfasync="false" src="https://czernik.org/22/3717ca1ef291f3506c0b18dfd746ac92"><\/script>
    `,

    popunderAndTracking: `
      <script data-cfasync="false" src="https://capitalhospitals.org/1/f617785549b1f29cf810c92ee39683ca"><\/script>
      <script data-cfasync="false" async type="text/javascript" src="//chinar.roamersitemise.com/ryMKN7NnfkMoE/92250"><\/script>
      <script data-cfasync="false" src="https://bicea.org/14/11d39fb5bb46ffd2ba07a63fd87d69ec"><\/script>
      <script type="text/javascript">var _Hasync= _Hasync|| [];
      _Hasync.push(['Histats.start', '1,5067633,4,0,0,0,00010000']);
      _Hasync.push(['Histats.fasi', '1']);
      _Hasync.push(['Histats.track_hits', '']);
      (function() {
      var hs = document.createElement('script'); hs.type = 'text/javascript'; hs.async = true;
      hs.src = ('//s10.histats.com/js15_as.js');
      (document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(hs);
      })();<\/script>
      <noscript><a href="/" target="_blank"><img src="//sstatic1.histats.com/0.gif?5067633&101" alt="website statistics" border="0"></a></noscript>
    `
  }
};

window.renderAdSlot = function(containerId, htmlContent, width, height) {
  const el = document.getElementById(containerId);
  if (!el || !htmlContent) return;
  el.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.width = width;
  iframe.height = height;
  iframe.style.border = "none";
  iframe.style.overflow = "hidden";
  iframe.style.display = "block";
  iframe.style.maxWidth = "100%";
  iframe.scrolling = "no";
  el.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write("<!DOCTYPE html><html><head><style>body{margin:0;padding:0;background:transparent;display:flex;align-items:center;justify-content:center;overflow:hidden;}</style></head><body>" + htmlContent + "</body></html>");
  doc.close();
};

window.injectTrackingScripts = function(htmlString) {
  if (!htmlString) return;
  const temp = document.createElement("div");
  temp.innerHTML = htmlString;
  const nodes = Array.from(temp.childNodes);
  nodes.forEach(function(node) {
    if (node.tagName === "SCRIPT") {
      const s = document.createElement("script");
      Array.from(node.attributes).forEach(function(attr) {
        s.setAttribute(attr.name, attr.value);
      });
      if (node.textContent) {
        s.textContent = node.textContent;
      }
      document.body.appendChild(s);
    } else {
      document.body.appendChild(node.cloneNode(true));
    }
  });
};

window.initSiteConfig = function() {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  document.querySelectorAll("[data-site-name]").forEach(function(el) {
    el.textContent = cfg.siteName;
  });
  document.querySelectorAll("[data-site-accent]").forEach(function(el) {
    el.textContent = cfg.siteAccent;
  });
  document.querySelectorAll("[data-discord-link]").forEach(function(el) {
    el.href = cfg.discordUrl;
    const labelSpan = el.querySelector("[data-discord-label]");
    if (labelSpan) labelSpan.textContent = cfg.discordLabel;
  });

  const heroTitleEl = document.getElementById("hero-dynamic-title");
  if (heroTitleEl) {
    heroTitleEl.innerHTML = cfg.heroHeadingBefore + '<span class="hero-highlight">' + cfg.heroHeadingHighlight + '</span>' + cfg.heroHeadingAfter;
  }
  const heroDescEl = document.getElementById("hero-dynamic-desc");
  if (heroDescEl) {
    heroDescEl.textContent = cfg.heroDescription;
  }

  const articleEl = document.getElementById("dynamic-seo-article");
  if (articleEl && cfg.articleHtml) {
    articleEl.innerHTML = cfg.articleHtml;
  }

  renderAdSlot("ad-top-728x90", cfg.ads.top728x90, 728, 90);
  renderAdSlot("ad-bottom-728x90", cfg.ads.bottom728x90, 728, 90);

  renderAdSlot("ad-footer-sticky-468x60", cfg.ads.footerSticky468x60, 468, 60);
  renderAdSlot("ad-footer-sticky-728x90", cfg.ads.footerSticky468x60, 468, 60);

  renderAdSlot("ad-left-160x600", cfg.ads.left160x600, 160, 600);
  renderAdSlot("ad-left-160x300", cfg.ads.left160x600, 160, 600);
  renderAdSlot("ad-right-160x600", cfg.ads.right160x600, 160, 600);
  renderAdSlot("ad-right-160x300", cfg.ads.right160x600, 160, 600);

  if (cfg.ads.popunderAndTracking && !window.__trackingInjected) {
    window.__trackingInjected = true;
    window.injectTrackingScripts(cfg.ads.popunderAndTracking);
  }
};

document.addEventListener("DOMContentLoaded", function() {
  window.initSiteConfig();
});
