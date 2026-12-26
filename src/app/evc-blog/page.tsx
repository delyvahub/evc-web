import { ArticleCard } from '@/components/editorial/ArticleCard';
import { EditorialFrame } from '@/components/editorial/EditorialFrame';
import { ARTICLES } from '@/data/articles';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/evc-blog',
  title: 'The EVC land journal: guides for buyers in Nigeria',
  description: 'Plain guides to land titles, site inspections, buying from abroad and paying for land.'
});

export default function EvcBlogPage() {
  const [lead, ...rest] = ARTICLES;
  return (
    <EditorialFrame>
      <div className="ed">
        <header className="ed-hero">
          <h1>
            The land journal: <em>know before you buy.</em>
          </h1>
          <p>Plain guides to titles, inspections, places and payments, written for people about to spend serious money.</p>
        </header>
        <ArticleCard article={lead!} lead />
        <section className="ed-section">
          <h2>More guides</h2>
          <div className="ed-grid ed-grid-two">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      </div>
    </EditorialFrame>
  );
}
