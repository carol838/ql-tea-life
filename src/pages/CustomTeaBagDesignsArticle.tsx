import type { ReactNode } from 'react';
import article from './customTeaBagDesigns.json';
import './CustomTeaBagDesignsArticle.css';

const siteUrl = 'https://www.qltealife.com';
const imageDirectory = '/images/tea-knowledge/custom-tea-bag-designs';

function DesignFigure({ src, alt, width, height, lead = false }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  lead?: boolean;
}) {
  return (
    <figure className={lead ? 'custom-tea-figure custom-tea-figure--lead' : 'custom-tea-figure'}>
      <img src={src} alt={alt} width={width} height={height} decoding="async"
        loading={lead ? 'eager' : 'lazy'} fetchPriority={lead ? 'high' : undefined} />
      <figcaption>Illustrative image for design reference.</figcaption>
    </figure>
  );
}

function DesignSection({ title, file, alt, width, height, children }: {
  title: string;
  file: string;
  alt: string;
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <section className="custom-tea-design-split">
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <DesignFigure src={`${imageDirectory}/${file}.webp`} alt={alt} width={width} height={height} />
    </section>
  );
}

export default function CustomTeaBagDesignsArticle() {
  const canonical = `${siteUrl}${article.url}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: `${siteUrl}${article.image}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    publisher: { '@type': 'Organization', name: 'QL Tea Life', url: siteUrl },
  };

  return (
    <main className="article-page">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <header className="article-hero">
        <nav className="article-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/tea-knowledge">Tea Knowledge</a><span aria-hidden="true">/</span>
          <span aria-current="page">Custom Tea Bag Designs</span>
        </nav>
        <p className="page-eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <p>What if a tea bag could be more than just a convenient way to brew tea?</p>
      </header>

      <article className="article-body custom-tea-design-body">
        <DesignFigure src={article.image} alt={article.imageAlt} width={1536} height={1024} lead />
        <section className="custom-tea-design-prose" aria-label="Introduction">
          <p>In a competitive tea market, flavor and quality are essential, but product design can also play an important role in attracting consumers and building brand recognition.</p>
          <p>From playful cup-hanging characters to personalized tea bag tags and illustrated packaging, creative tea bag designs offer tea brands new opportunities to stand out.</p>
        </section>

        <DesignSection title="1. Cup-Hanging Tea Bags: Make Every Cup More Enjoyable"
          file="custom-character-cup-hanging-tea-bag" width={1199} height={1312}
          alt="A custom cartoon tag showing a woman with a laptop and teacup, hanging a tea bag over a glass cup">
          <p>Imagine a little character sitting on the edge of your cup while your favorite tea is brewing.</p>
          <p>Cup-hanging tea bags combine everyday tea drinking with an interactive visual experience. Instead of using an ordinary tea bag tag, a specially designed character rests on the rim of the cup.</p>
          <p>These designs can be developed around different themes, such as:</p>
          <ul>
            <li>Brand mascots</li><li>Cute animal characters</li><li>Original cartoon illustrations</li>
            <li>Traditional cultural characters</li><li>Seasonal and festive themes</li>
          </ul>
          <p>This format is particularly appealing for lifestyle tea brands, specialty tea shops, cafés and creative gift collections.</p>
        </DesignSection>

        <DesignSection title="2. Turn Your Brand Mascot into a Tea Bag"
          file="custom-elephant-cup-hanging-tea-bag" width={1448} height={1086}
          alt="A blue elephant mascot tag holding a tea bag over the rim of a glass cup">
          <p>A recognizable brand character does not have to appear only on the packaging.</p>
          <p>With customized tea bag tags, your brand identity can become part of the actual tea-drinking experience.</p>
          <p>Whether it is an original cartoon character, a playful animal or a culturally inspired illustration, a distinctive tea bag design can help create a stronger connection between your product and your customers.</p>
          <p>It also gives consumers something interesting to photograph and share on social media.</p>
        </DesignSection>

        <DesignSection title="3. Create a Tea Collection with Its Own Personality"
          file="custom-illustrated-tea-bag-packaging" width={1312} height={1199}
          alt="Colorful tea sachets with coordinated cartoon illustrations for different fruit and floral flavors">
          <p>Creative packaging can turn individual tea flavors into a coordinated product collection.</p>
          <p>Different colors, characters and illustrations can represent different tea varieties and flavor profiles.</p>
          <p>For example:</p>
          <ul>
            <li>Jasmine green tea with botanical illustrations</li>
            <li>Rose black tea with romantic floral designs</li>
            <li>Fruit-flavored tea with colorful fruit characters</li>
            <li>Oolong tea with traditional Chinese cultural elements</li>
            <li>Seasonal tea blends with festive illustrations</li>
          </ul>
          <p>Rather than simply offering different flavors, tea brands can create an entire collection with a recognizable visual identity.</p>
        </DesignSection>

        <section className="custom-tea-design-prose">
          <h2>4. Creative Tea Bags for Different Business Applications</h2>
          <p>Customized tea bags offer interesting product development opportunities for:</p>
          <h3>Specialty Tea Brands</h3>
          <p>Develop distinctive collections that stand apart from conventional tea products.</p>
          <h3>Gift and Lifestyle Retailers</h3>
          <p>Create visually appealing tea products for birthdays, holidays and special occasions.</p>
          <h3>Cafés and Hospitality Businesses</h3>
          <p>Offer a more memorable tea-serving experience with branded tea bag designs.</p>
          <h3>Museums and Cultural Gift Shops</h3>
          <p>Combine tea with cultural storytelling, original illustrations and regional themes.</p>
          <h3>Corporate Gifts and Promotional Products</h3>
          <p>Explore personalized tea products featuring company mascots, logos or campaign themes.</p>
        </section>

        <section className="custom-tea-design-prose">
          <h2>5. Great Design Starts with Great Tea</h2>
          <p>A creative tea bag may attract attention, but the tea inside is what encourages customers to purchase again.</p>
          <p>At QL Tea Life, we combine Chinese tea sourcing with customized tea bag and packaging solutions.</p>
          <p>Our tea selection includes:</p>
          <ul>
            <li>Chinese green tea</li><li>Black tea</li><li>Oolong tea</li>
            <li>Jasmine tea</li><li>Floral tea blends</li><li>Fruit-flavored tea</li>
          </ul>
          <p>Tea selection, bag dimensions, filling weight, tag design and packaging should be considered together to achieve the desired product experience.</p>
          <p>Explore our <a className="article-inline-link" href="/pyramid-tea-bags">Pyramid Tea Bags</a> when comparing bag formats for your collection.</p>
        </section>

        <DesignSection title="6. Develop Your Own Custom Tea Bag Collection with QL Tea Life"
          file="custom-tea-bags-bulk-supply" width={1254} height={1254}
          alt="A carton holding filled tea bags with custom cutout character tags">
          <p>Have an original character, brand mascot or creative packaging concept?</p>
          <p>QL Tea Life can work with you to explore suitable tea ingredients, customized tea bag tags, cup-hanging designs and <a className="article-inline-link" href="/private-label">private label packaging</a>.</p>
          <p>Whether you are developing a new tea brand, launching a seasonal collection or looking for a distinctive addition to your existing product range, we welcome your ideas.</p>
          <p><strong>Your Tea. Your Design. Your Brand.</strong></p>
          <p><a className="article-inline-link" href="/contact">Contact us</a> to discuss your custom tea bag project.</p>
          <p>Website: <a className="article-inline-link" href="/">www.qltealife.com</a><br />
            Email: <a className="article-inline-link" href="mailto:carol@nbqltrading.com">carol@nbqltrading.com</a></p>
        </DesignSection>
      </article>

      <section className="article-cta">
        <div>
          <p className="page-eyebrow">Custom Tea Bags</p>
          <h2>Bring your tea bag design to life</h2>
        </div>
        <a className="page-button" href="/contact">Discuss Your Custom Tea Bag Project</a>
      </section>
    </main>
  );
}
