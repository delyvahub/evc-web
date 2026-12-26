import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/editorial/ArticleCard';
import { EditorialFrame } from '@/components/editorial/EditorialFrame';
import { Img } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { ARTICLES, getArticle } from '@/data/articles';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({ path: `/evc-blog/${article.slug}`, title: `${article.title} | EVC`, description: article.summary });
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const next = ARTICLES.filter((other) => other.slug !== article.slug).slice(0, 2);

  return (
    <EditorialFrame>
      <article className="ed">
        <header className="ed-article-head">
          <SiteLink className="ed-more" href="/evc-blog">
            ← All guides
          </SiteLink>
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
          <small>
            {article.topic} · {article.minutes} min read · December 2026
          </small>
        </header>
        <div className="ed-article-image">
          <Img src={article.image} width={1800} height={900} sizes="(max-width: 1120px) 100vw, 1120px" alt="" lazy={false} />
        </div>
        <div className="ed-prose">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="ed-disclaimer">General information, not legal or financial advice. Confirm your own case with a qualified professional.</p>
        </div>
        <section className="ed-section">
          <h2>Read next</h2>
          <div className="ed-grid ed-grid-two">
            {next.map((other) => (
              <ArticleCard key={other.slug} article={other} />
            ))}
          </div>
        </section>
      </article>
    </EditorialFrame>
  );
}
