/* components/footer.js — Lotus & Fairways shared footer */

(function() {

  const footerHTML = `
    <footer role="contentinfo">
      <div class="footer-inner">
        <div class="footer-top">
          <div>
            <div class="footer-logo">
              <span class="lotus">Lotus</span>
              <span class="amp">&</span>
              <span class="fair">Fairways</span>
            </div>
            <p class="footer-desc">UK-based luxury travel specialists in Southeast Asia and Scotland. Bespoke holidays to Thailand, Vietnam and Cambodia. Championship golf — Asia and beyond. Norfolk and Cheshire offices.</p>
            <div class="footer-atol">ATOL Protected</div>
          </div>
          <div class="footer-col">
            <h4>Destinations</h4>
            <ul>
              <li><a href="/destinations/thailand/">Thailand</a></li>
              <li><a href="/destinations/vietnam/">Vietnam</a></li>
              <li><a href="/destinations/cambodia/">Cambodia</a></li>
              <li><a href="/destinations/philippines/">Philippines</a></li>
              <li><a href="/destinations/">All Destinations</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Signature Experiences</h4>
            <ul>
              <li><a href="/whisky-and-fairways.html">Whisky & Fairways — Scotland</a></li>
              <li><a href="/the-cham-tour.html">The Cham Tour — Vietnam</a></li>
              <li><a href="/golf-in-asia/">Golf in Asia</a></li>
              <li><a href="/beyond/">Beyond Asia</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+441625802142">01625 802142 · Cheshire</a></li>
              <li><a href="mailto:hello@lotusfairways.com">hello@lotusfairways.com</a></li>
              <li><a href="/contact/">Enquire Online</a></li>
              <li><a href="/about/">About Us</a></li>
            </ul>
            <p style="font-size:0.72rem;color:#7a6e65;margin-top:12px;line-height:1.5;">UK office hours (GMT/BST).<br>We respond within one working day.</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} Lotus &amp; Fairways. ATOL Protected. Registered in England &amp; Wales.</p>
          <p>Norfolk · Cheshire · Southeast Asia · Scotland</p>
        </div>
      </div>
    </footer>`;

  document.body.insertAdjacentHTML('beforeend', footerHTML);


  // ── Crisp live chat on every page (Dec 2026) ───────────────────
  // Some pages carry the Crisp snippet in their <head>; this loads it on the rest.
  if (!window.CRISP_WEBSITE_ID) {
    window.$crisp = [];
    window.CRISP_WEBSITE_ID = "46bc36a3-c147-4baa-9228-b066166829d2";
    var crispScript = document.createElement("script");
    crispScript.src = "https://client.crisp.chat/l.js";
    crispScript.async = 1;
    document.getElementsByTagName("head")[0].appendChild(crispScript);
  }

  // ── Page enquiry block (Dec 2026) ──────────────────────────────
  // Adds a short enquiry form to every page that has no form of its own.
  // Submissions go to the Netlify form "page-enquiry" (registered by the
  // hidden static copy in thank-you.html) and carry the page they came from.
  (function () {
    var path = location.pathname.replace(/index\.html$/, '');
    if (document.querySelector('form')) return;
    if (/^\/(contact|thank-you|404)(\.html|\/)?$/.test(path)) return;

    var PLACES = {
      'thailand':'Thailand','vietnam':'Vietnam','cambodia':'Cambodia','indonesia':'Indonesia and Bali',
      'philippines':'the Philippines','bangkok':'Bangkok','chiang-mai':'Chiang Mai','hua-hin':'Hua Hin',
      'krabi':'Krabi','phuket':'Phuket','da-nang':'Da Nang','hanoi':'Hanoi','saigon':'Saigon',
      'ho-chi-minh':'Ho Chi Minh City','siem-reap':'Siem Reap','phnom-penh':'Phnom Penh'
    };
    var GOLF_ARTICLES = {
      'vietnam-golf-hoi-an':'Da Nang and Hoi An','hoiana-shores-or-ba-na-hills':'Da Nang and Hoi An',
      'black-mountain-or-pineapple-valley':'Hua Hin','thailand-golf-planning':'Thailand',
      'thailand-golf-experience':'Thailand','bangkok-golf':'Bangkok','winter-golf':'Asia'
    };
    var seg = path.split('/').filter(Boolean);
    var slug = (seg[seg.length - 1] || '').replace(/\.html$/, '');
    var h1 = document.querySelector('h1');
    var h1Text = h1 ? h1.textContent.trim() : '';
    var tourName = document.title.split('|')[0].split(/\s[—–-]\s|\s&mdash;\s/)[0].trim();

    var DEF = {
      topic: 'general',
      eyebrow: 'Begin the conversation',
      h2: 'Start planning your journey',
      p: 'Tell us roughly when and who is travelling, and we will start shaping a journey around it. A personal reply, not a brochure.',
      party: 'How many travelling',
      msg: 'Where you are thinking of, what you would love to do, anything we should plan around...'
    };
    var GOLF = {
      topic: 'golf', eyebrow: 'Plan your golf',
      h2: 'Planning a golf trip?',
      p: 'Tell us when you would like to go and who is playing. We will come back with the courses, tee times and hotels that suit your group.',
      party: 'How many golfers',
      msg: 'Handicaps, courses you would love to play, how many rounds, non-golfers coming along...'
    };
    function v(base, extra) { var o = {}, k; for (k in base) o[k] = base[k]; for (k in extra) o[k] = extra[k]; return o; }

    var c = DEF;
    if (seg[0] === 'golf-in-asia') {
      var pl = PLACES[seg[seg.length - 1]];
      c = v(GOLF, { topic: 'golf: ' + (pl || 'Asia'), h2: pl ? 'Thinking about golf in ' + pl + '?' : GOLF.h2 });
    } else if (seg[0] === 'fairway-tours' || seg[0] === 'fairway-weekends') {
      c = v(GOLF, { topic: 'golf tour: ' + (seg[1] ? tourName : 'Fairway Tours'),
                    h2: seg[1] ? 'Interested in ' + tourName + '?' : GOLF.h2 });
    } else if (seg[0] === 'hotels' && seg[1] && h1Text) {
      c = v(DEF, { topic: 'hotel: ' + h1Text, eyebrow: 'Stay here',
        h2: 'Thinking of staying at ' + h1Text + '?',
        p: 'Tell us your dates and who is coming. We will check availability, and tell you honestly whether this is the right place for you and where else to look if it is not.',
        msg: 'Which nights, how many rooms, what else the trip includes...' });
    } else if (seg[0] === 'destinations' && seg.length > 1) {
      var d = PLACES[slug] || PLACES[seg[1].replace(/\.html$/, '')];
      if (d) c = v(DEF, { topic: 'destination: ' + d, eyebrow: 'Plan your trip',
        h2: 'Planning a trip to ' + d + '?',
        p: 'Tell us roughly when and who is travelling. We will suggest a route, the hotels we would choose and what it would cost.' });
    } else if (seg[0] === 'journal' && slug) {
      if (GOLF_ARTICLES[slug]) {
        c = v(GOLF, { topic: 'golf article: ' + slug, h2: 'Planning golf in ' + GOLF_ARTICLES[slug] + '?' });
      } else if (slug === 'vietnam-by-train-sjourney' || slug === 'vietnam-trains-guide') {
        c = v(DEF, { topic: 'SJourney: ' + slug, eyebrow: 'Vietnam by rail',
          h2: 'Thinking about SJourney?',
          p: 'Tell us roughly when and who is travelling. We will come back with departure dates and cabin availability, which route suits you, and the hotels either side.',
          msg: 'Which direction, the full journey or a shorter one, cabin or suite...' });
      } else if (slug === 'china-by-train-silk-road-express') {
        c = v(DEF, { topic: 'China rail: ' + slug, eyebrow: 'China by rail',
          h2: 'Thinking about China by train?',
          p: 'Tell us roughly when and who is travelling. We will come back with departure dates, availability and how to build the journey around it.' });
      } else if (slug === 'champa-vietnams-lost-kingdom') {
        c = v(DEF, { topic: 'Champa: ' + slug, eyebrow: 'The Cham Tour',
          h2: 'Want to see Champa for yourself?',
          p: 'Tell us when you are thinking of travelling. We will show you how the Cham towers and the central coast fit into a Vietnam journey.' });
      } else if (slug === 'reading-a-bensley-hotel') {
        c = v(DEF, { topic: 'Bensley: ' + slug, eyebrow: 'Bensley hotels',
          h2: 'Want to stay in a Bensley hotel?',
          p: 'Tell us where and when. We will suggest the Bensley hotels that suit your trip, or show you The Architect&rsquo;s Asia, our journey through his finest work.',
          msg: 'Which countries, which hotels caught your eye, how long you have...' });
      } else if (slug !== 'index') {
        c = v(DEF, { topic: 'article: ' + slug, h2: 'Has this set you thinking?' });
      }
    }

    var css = '<style>' +
      '.lf-enq{background:var(--parchment-dark,#ede8df);padding:64px 24px;border-top:1px solid var(--rule,#d4c9b8)}' +
      '.lf-enq-inner{max-width:720px;margin:0 auto}' +
      '.lf-enq-eyebrow{font-family:var(--font-sans);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--rose,#9b3a5a);margin:0 0 10px}' +
      '.lf-enq h2{font-family:var(--font-serif);font-size:clamp(1.7rem,3.2vw,2.3rem);font-weight:500;color:var(--deep,#1a1208);margin:0 0 12px;line-height:1.2}' +
      '.lf-enq-intro{color:var(--slate,#3d3530);line-height:1.75;margin:0 0 28px}' +
      '.lf-enq-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px 20px}' +
      '.lf-enq-full{grid-column:1/-1}' +
      '.lf-enq label{display:block;font-family:var(--font-sans);font-size:.74rem;letter-spacing:.06em;text-transform:uppercase;color:var(--warm-grey,#7a6e65);margin-bottom:6px}' +
      '.lf-enq input,.lf-enq select,.lf-enq textarea{width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid var(--rule,#d4c9b8);border-radius:4px;background:#fff;font:inherit;font-size:.95rem;color:var(--deep,#1a1208)}' +
      '.lf-enq input:focus,.lf-enq select:focus,.lf-enq textarea:focus{outline:none;border-color:var(--rose,#9b3a5a)}' +
      '.lf-enq .btn-submit{margin-top:8px}' +
      '.lf-enq .form-note{margin-top:12px;color:var(--warm-grey,#7a6e65);text-align:center}' +
      '@media(max-width:640px){.lf-enq{padding:48px 20px}.lf-enq-grid{grid-template-columns:1fr}}' +
      '</style>';

    var html = css +
      '<section class="lf-enq" id="enquire" aria-labelledby="lf-enq-title"><div class="lf-enq-inner">' +
      '<p class="lf-enq-eyebrow">' + c.eyebrow + '</p>' +
      '<h2 id="lf-enq-title">' + c.h2 + '</h2>' +
      '<p class="lf-enq-intro">' + c.p + '</p>' +
      '<form name="page-enquiry" method="POST" action="/thank-you.html" data-netlify="true" netlify-honeypot="bot-field">' +
      '<input type="hidden" name="form-name" value="page-enquiry">' +
      '<input type="hidden" name="source-page" value="">' +
      '<input type="hidden" name="enquiry-topic" value="">' +
      '<input type="hidden" name="page-title" value="">' +
      '<p style="display:none"><label>Leave this empty <input name="bot-field"></label></p>' +
      '<div class="lf-enq-grid">' +
      '<div><label for="lf-enq-name">Name *</label><input id="lf-enq-name" name="name" required autocomplete="name" placeholder="Your name"></div>' +
      '<div><label for="lf-enq-email">Email *</label><input id="lf-enq-email" type="email" name="email" required autocomplete="email" placeholder="your@email.com"></div>' +
      '<div><label for="lf-enq-phone">Phone / WhatsApp</label><input id="lf-enq-phone" type="tel" name="phone" autocomplete="tel" placeholder="Optional"></div>' +
      '<div><label for="lf-enq-when">When are you thinking?</label><input id="lf-enq-when" name="travel-dates" placeholder="e.g. February 2027, flexible"></div>' +
      '<div class="lf-enq-full"><label for="lf-enq-party">' + c.party + '</label><select id="lf-enq-party" name="party-size">' +
      '<option value="">Select</option><option>Just me</option><option>Two of us</option><option>Three or four</option><option>A larger group</option><option>Not sure yet</option></select></div>' +
      '<div class="lf-enq-full"><label for="lf-enq-msg">Anything we should know</label><textarea id="lf-enq-msg" name="message" rows="3" placeholder="' + c.msg + '"></textarea></div>' +
      '</div>' +
      '<button type="submit" class="btn-submit">Begin the Conversation &rarr;</button>' +
      '<p class="form-note">No obligation &middot; A personal reply within one working day</p>' +
      '</form></div></section>';

    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    var band = document.querySelector('.cta-band');
    var article = document.querySelector('.journal-footer') && document.querySelector('.journal-footer').closest('article');
    var footerEl = document.querySelector('footer[role="contentinfo"]');
    var parent = document.body, ref = null;
    if (band) { parent = band.parentNode; ref = band; }
    else if (article) { parent = article.parentNode; ref = article.nextSibling; }
    else if (footerEl) { parent = footerEl.parentNode; ref = footerEl; }
    Array.prototype.slice.call(wrap.childNodes).forEach(function (n) { parent.insertBefore(n, ref); });
    if (band) band.parentNode.removeChild(band);

    var f = document.querySelector('.lf-enq form');
    f.querySelector('[name="source-page"]').value = location.pathname;
    f.querySelector('[name="enquiry-topic"]').value = c.topic;
    f.querySelector('[name="page-title"]').value = document.title;
  })();


  // Ask a Specialist sidebar tab
  const sidebarHTML = `
    <a href="/contact.html" id="ask-specialist-tab" aria-label="Ask a Specialist" style="
      position:fixed;
      right:0;
      top:50%;
      transform:translateY(-50%);
      background:#9b3a5a;
      color:#fff;
      writing-mode:vertical-rl;
      text-orientation:mixed;
      transform:rotate(180deg) translateY(50%);
      padding:20px 12px;
      font-family:'DM Sans',sans-serif;
      font-size:0.68rem;
      font-weight:500;
      letter-spacing:0.1em;
      text-transform:uppercase;
      text-decoration:none;
      border-radius:6px 0 0 6px;
      box-shadow:-2px 0 12px rgba(0,0,0,0.15);
      z-index:999;
      transition:background 0.2s;
    ">Ask a Specialist</a>`;

  document.body.insertAdjacentHTML('beforeend', sidebarHTML);

  document.getElementById('ask-specialist-tab').addEventListener('mouseenter', function() {
    this.style.background = '#7a2a45';
  });
  document.getElementById('ask-specialist-tab').addEventListener('mouseleave', function() {
    this.style.background = '#9b3a5a';
  });

})();
