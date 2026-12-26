import article from './hotelBulkTeaArticle.json';

const siteUrl = 'https://www.qltealife.com';
const imageDirectory = '/images/tea-knowledge/bulk-tea-for-hotels';

export default function HotelBulkTeaArticle() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: siteUrl + article.image,
    mainEntityOfPage: { '@type': 'WebPage', '@id': siteUrl + article.url },
    publisher: { '@type': 'Organization', name: 'QL Tea Life', url: siteUrl },
  };

  return (
    <main className="article-page">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <header className="article-hero">
        <nav className="article-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/tea-knowledge">Tea Knowledge</a><span aria-hidden="true">/</span>
          <span aria-current="page">Bulk Tea for Hotels</span>
        </nav>
        <p className="page-eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <p>Compare tea formats, brewing results and supply terms for guest rooms, breakfast service and events.</p>
      </header>

      <article className="article-body">
        <img className="article-body__lead-image" src={article.image} alt={article.imageAlt}
          width={1600} height={900} fetchPriority="high" decoding="async" />
        <section aria-label="Introduction">
          <p>
            Buying bulk tea for hotels starts with the way guests and staff will use it. A tea that works well on a guest-room
            tray may need different packaging and brewing instructions from one served by the pot at breakfast. Use these seven
            checks to compare suppliers on the cost and quality of the cup you’ll actually serve.
          </p>
        </section>

        <section>
          <h2>1. Start with where the tea will be served</h2>
          <ul>
            <li><strong>Guest rooms and welcome trays.</strong> Choose portions guests can brew with a kettle and mug. Check that the tea name and preparation instructions are easy to read and that housekeeping can replenish trays quickly.</li>
            <li><strong>Breakfast and restaurant service.</strong> Offer familiar choices at busy buffets. For table service, consider loose leaf tea if staff have suitable pots and infusers and can follow a consistent recipe across shifts.</li>
            <li><strong>Meetings and lounges.</strong> For self-service stations, set out clearly identified portions that staff can count and restock during short breaks. For hosted events, check whether brewing by the pot fits the service schedule.</li>
          </ul>
          <img className="article-body__lead-image" src={`${imageDirectory}/boutique-hotel-tea-station.webp`}
            alt="Tea options prepared for a boutique hotel guest service"
            width={1448} height={1086} loading="lazy" decoding="async" />
        </section>

        <section>
          <h2>2. Choose the right tea format</h2>
          <h3>Loose leaf tea</h3>
          <p>Loose leaf tea works well for restaurant and afternoon tea service when staff can weigh portions, control steeping and remove the leaves before serving. Include preparation and cleanup time when comparing cost per cup.</p>
          <h3>Individually wrapped pyramid tea bags</h3>
          <p>
            A pre-portioned bag helps standardize the amount of tea in each cup. An individual wrapper keeps each portion
            enclosed until use and simplifies clean handling and distribution across rooms and meeting stations. The shape of a{' '}
            <a className="article-inline-link" href="/pyramid-tea-bags">pyramid tea bag</a> can give larger leaves more space
            to unfurl as they steep. Flat bags often use smaller leaf particles and can also make a good cup. The result
            depends on the grade and material selected by the supplier, the fill and how the tea is brewed.
          </p>
        </section>

        <section>
          <h2>3. Evaluate the tea by brewing samples</h2>
          <p>
            Compare similar hotel tea samples side by side using the same water, temperature, tea-to-water ratio and steeping
            time. Record aroma, liquor color, flavor, strength and how the tea holds up over another infusion if your service
            uses repeat steeps. Ask whether samples represent the intended production lot and, where available, compare the
            same specification across lots.
          </p>
          <p>
            Run a second trial with your actual guest-room mugs, breakfast pots or meeting urns. Check how long the tea will
            sit before it’s served and whether staff get similar results across shifts. The dry leaf is useful to inspect,
            but the brewed cup should drive the decision.
          </p>
          <img className="article-body__lead-image" src={`${imageDirectory}/hotel-tea-sample-brewing.webp`}
            alt="Hotel tea samples being compared and brewed at a beverage preparation counter"
            width={1448} height={1086} loading="lazy" decoding="async" />
        </section>

        <section>
          <h2>4. Check packaging and the guest experience</h2>
          <p>
            Ask to see the retail or service pack as well as the tea itself. Check whether the tea name, ingredient
            information and suggested brewing instructions are easy to find. Review carton counts, shelf space and the
            supplier’s storage guidance with the team that receives and distributes the tea.
          </p>
          <p>
            Guest rooms benefit from a wrapper guests can identify and open easily. Breakfast stations need packs that help
            staff replenish each variety. For meetings, check whether carton and inner-pack counts make it easy to prepare
            the right number of portions. Compare the amount of packaging your team handles or discards in each setting.
          </p>
        </section>

        <section>
          <h2>5. Build an assortment that fits your hotel</h2>
          <p>
            Start with a few dependable choices at your target cost per serving. A classic
            <a className="article-inline-link" href="/black-tea"> black tea</a> and a
            <a className="article-inline-link" href="/green-tea"> green tea</a> can anchor breakfast service, while
            <a className="article-inline-link" href="/jasmine-tea"> jasmine tea</a>,
            <a className="article-inline-link" href="/oolong-tea"> oolong</a> or a
            <a className="article-inline-link" href="/flavoured-tea"> flavoured tea</a> can add variety where guests have time
            to browse the menu. Decide which teas belong in the room and which are better suited to loose leaf service.
          </p>
        </section>

        <section>
          <h2>6. Confirm order minimums and repeat supply</h2>
          <p>
            Ask your hotel tea supplier which specifications can be reordered, how lot changes are communicated and what
            quantities and lead times apply to your destination. Compare quotes on the same basis, including tea grade,
            portion weight, packaging, freight and any separate charges. Estimate consumption across departments before
            choosing a reorder quantity.
          </p>
          <p>
            QL Tea Life serves B2B wholesale and <a className="article-inline-link" href="/private-label">private label</a>
            {' '}buyers. Bulk loose leaf tea orders generally start at 10 kg. Confirm the minimum for the exact tea, bag
            format and packaging you’re considering. If you need branded packaging, share your requirements so the options
            can be discussed and quoted separately.
          </p>
        </section>

        <section>
          <h2>7. Use a practical supplier checklist</h2>
          <ul>
            <li><strong>Samples.</strong> Purchasing and food-and-beverage staff have approved the brewed tea using hotel equipment.</li>
            <li><strong>Specifications.</strong> The quote identifies the tea, grade, format, portion weight, wrapper and carton count.</li>
            <li><strong>Consistency.</strong> The supplier explains how lots are identified and how changes are communicated.</li>
            <li><strong>Order fit.</strong> Minimums, reorder process and expected lead times are clear for each format.</li>
            <li><strong>Cost.</strong> Tea, packaging, freight and separate charges are itemized so you can compare cost per serving.</li>
            <li><strong>Communication.</strong> You know who will answer sample, order and quality questions.</li>
          </ul>
        </section>
      </article>

      <section className="article-cta">
        <div>
          <h2>Discuss wholesale tea for your hotel</h2>
          <p>Share your service setting, preferred teas, destination and estimated usage. Ask QL Tea Life about samples of loose leaf tea or individually wrapped pyramid tea bags for your team to brew and compare.</p>
        </div>
        <a className="page-button" href="/contact">Discuss Options &amp; Request Samples</a>
      </section>
    </main>
  );
}
