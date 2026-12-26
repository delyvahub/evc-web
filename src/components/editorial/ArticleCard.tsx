import type { Article } from '@/data/articles';
import { Img } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function ArticleCard({ article, lead }: { article: Article; lead?: boolean }) {
  return (
    <SiteLink className={lead ? 'ed-card ed-card-lead' : 'ed-card'} href={`/evc-blog/${article.slug}`}>
      <span className="ed-card-image">
        <Img src={article.image} width={1200} height={800} sizes={lead ? '(max-width: 767px) 100vw, 680px' : '(max-width: 767px) 100vw, 360px'} alt="" lazy={!lead} />
      </span>
      <span className="ed-card-text">
        <small>
          {article.topic} · {article.minutes} min read
        </small>
        <strong>{article.title}</strong>
        <span>{article.summary}</span>
      </span>
    </SiteLink>
  );
}
