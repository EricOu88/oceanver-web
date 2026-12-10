import type { Metadata } from 'next';
import PriceHikeClient from './PriceHikeClient';

const pageUrl = 'https://oceanver.com/internet/price-hike';

export const metadata: Metadata = {
  title: { absolute: '美国宽带账单为什么涨价？优惠到期、AutoPay 与设备费排查｜美国鸿达电讯' },
  description: '美国宽带涨价了？鸿达电讯一对一中文客服免费评估账单，帮您匹配续约或转网优惠。',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: '美国宽带账单为什么涨价？优惠到期、AutoPay 与设备费排查｜美国鸿达电讯',
    description: '美国宽带涨价了？鸿达电讯一对一中文客服免费评估账单，帮您匹配续约或转网优惠。',
    url: pageUrl,
    siteName: '美国鸿达电讯',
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
    name: '美国宽带账单涨价原因与核实步骤',
    description: '美国宽带涨价了？鸿达电讯一对一中文客服免费评估账单，帮您匹配续约或转网优惠。',
    inLanguage: 'zh-CN',
    dateModified: '2026-10-16',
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
