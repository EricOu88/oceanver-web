import type { Metadata } from 'next';
import PriceHikeClient from './PriceHikeClient';

const pageUrl = 'https://oceanver.com/internet/price-hike';

export const metadata: Metadata = {
  title: { absolute: '美国宽带涨价怎么办？Xfinity、Spectrum 等降费方法｜Oceanver' },
  description:
    '美国宽带第二年涨价怎么办？了解 Xfinity、Spectrum、AT&T Fiber、Frontier 涨价原因、老客户谈价、设备费优化与换网方法，提供中文账单咨询。',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: '美国宽带涨价怎么办？Xfinity、Spectrum 等降费方法｜Oceanver',
    description:
      '对比最近两期宽带账单，检查优惠、基础月费、AutoPay、设备及附加收费，确认增加的是持续费用还是一次性项目。',
    url: pageUrl,
    siteName: 'Oceanver',
    locale: 'zh_CN',
    type: 'website',
  },
};

export default function PriceHikePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: '美国宽带涨价怎么办？涨价原因与降费方法',
    description:
      '帮助已在使用美国宽带的用户核对优惠到期、基础月费、AutoPay 折扣、设备及附加收费，区分持续月费与一次性费用，并整理需要运营商确认的账单变化。',
    inLanguage: 'zh-CN',
    dateModified: '2026-11-29',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PriceHikeClient />
    </>
  );
}
