import ApprovedSupportSections from '@/app/components/ApprovedSupportSections';
import { approvedSupportContent } from '@/app/components/approved-support-content';
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  FileCheck2,
  SearchCheck,
} from 'lucide-react'
import {
  xfinityFAQContent,
  type XfinityFAQContent,
} from '@/app/internet-wifi/xfinity/faq/faq-content'
import { xfinityFAQIndex } from '../faq-index'
import FAQPageSchema from '@/app/components/seo/FAQPageSchema'

interface XfinityFAQPageProps {
  params: Promise<{ slug: string }>
}

const isPublishedXfinityFAQ = (slug: string) =>
  xfinityFAQIndex.some((item) => item.slug === slug)

const relatedSlugs: Record<string, string[]> = {
  'xfinity-bill-sudden-increase': ['xfinity-billing-error-appeal', 'xfinity-overcharge-refund', 'xfinity-router-fee'],
  'xfinity-billing-error-appeal': ['xfinity-bill-sudden-increase', 'xfinity-overcharge-refund', 'xfinity-router-fee'],
  'xfinity-overcharge-refund': ['xfinity-bill-sudden-increase', 'xfinity-billing-error-appeal', 'xfinity-router-fee'],
  'xfinity-router-fee': ['xfinity-equipment-not-returned', 'xfinity-technician-visit-fee', 'xfinity-bill-sudden-increase'],
  'xfinity-equipment-not-returned': ['xfinity-router-fee', 'xfinity-moving-transfer', 'xfinity-move-reinstallation-fee'],
  'xfinity-outage': ['xfinity-restart-not-working', 'xfinity-judge-line-issue', 'xfinity-night-slow'],
  'xfinity-night-slow': ['xfinity-judge-line-issue', 'xfinity-outage', 'xfinity-restart-not-working'],
  'xfinity-restart-not-working': ['xfinity-outage', 'xfinity-judge-line-issue', 'xfinity-night-slow'],
  'xfinity-technician-visit-fee': ['xfinity-router-fee', 'xfinity-equipment-not-returned', 'xfinity-judge-line-issue'],
  'xfinity-judge-line-issue': ['xfinity-outage', 'xfinity-night-slow', 'xfinity-restart-not-working'],
  'xfinity-over-data-fee': ['xfinity-check-data-usage', 'xfinity-bill-sudden-increase', 'xfinity-router-fee'],
  'xfinity-check-data-usage': ['xfinity-over-data-fee', 'xfinity-bill-sudden-increase'],
  'xfinity-cancel-before-contract': ['xfinity-mid-month-cancel-refund', 'xfinity-pause-service', 'xfinity-moving-transfer'],
  'xfinity-mid-month-cancel-refund': ['xfinity-cancel-before-contract', 'xfinity-pause-service', 'xfinity-bill-sudden-increase'],
  'xfinity-moving-transfer': ['xfinity-new-address-no-coverage', 'xfinity-move-reinstallation-fee', 'xfinity-equipment-not-returned'],
  'xfinity-new-address-no-coverage': ['xfinity-moving-transfer', 'xfinity-move-reinstallation-fee', 'xfinity-equipment-not-returned'],
  'xfinity-move-reinstallation-fee': ['xfinity-moving-transfer', 'xfinity-new-address-no-coverage', 'xfinity-equipment-not-returned'],
  'xfinity-pause-service': ['xfinity-cancel-before-contract', 'xfinity-mid-month-cancel-refund', 'xfinity-moving-transfer'],
  'xfinity-unpaid-affect-credit': ['xfinity-cancel-before-contract', 'xfinity-billing-error-appeal', 'xfinity-mid-month-cancel-refund'],
  'xfinity-network-issue-compensation': ['xfinity-outage', 'xfinity-judge-line-issue', 'xfinity-technician-visit-fee'],
}

export async function generateStaticParams() {
  return xfinityFAQIndex.map((item) => ({
    slug: item.slug,
  }))
}

export async function generateMetadata({
  params,
}: XfinityFAQPageProps): Promise<Metadata> {
  const { slug } = await params
  const approved = approvedSupportContent[slug]
  const faq = isPublishedXfinityFAQ(slug)
    ? xfinityFAQContent[slug]
    : undefined

  if (!faq) {
    return {
      title: '问题未找到｜Oceanver',
    }
  }

  return {
    title: approved?.title ?? faq.seo.title,
    description: approved?.description ?? faq.seo.description,
    alternates: {
      canonical: `https://oceanver.com/internet/xfinity/faq/${slug}`,
    },
    openGraph: {
      title: approved?.title ?? faq.seo.title,
      description: approved?.description ?? faq.seo.description,
      url: `https://oceanver.com/internet/xfinity/faq/${slug}`,
      siteName: 'Oceanver',
      locale: 'zh_CN',
      type: 'article',
    },
  }
}

const getFullAnswer = (faq: XfinityFAQContent): string => {
  const parts = [
    faq.summary,
    faq.content?.whyCommon,
    faq.content?.officialRules,
    faq.content?.realUsage,
    faq.content?.suitableFor,
  ].filter((part): part is string => Boolean(part))

  return parts.join(' ')
}

export default async function XfinityFAQDetailPage({
  params,
}: XfinityFAQPageProps) {
  const { slug } = await params
  const approved = approvedSupportContent[slug]

  const faq = isPublishedXfinityFAQ(slug)
    ? xfinityFAQContent[slug]
    : undefined

  if (!faq) {
    notFound()
  }

  const relatedFAQs = (relatedSlugs[slug] ?? [])
    .map((relatedSlug) => xfinityFAQIndex.find((item) => item.slug === relatedSlug))
    .filter((item): item is (typeof xfinityFAQIndex)[number] => item !== undefined)
    .map((item) => xfinityFAQContent[item.slug])
    .filter((item): item is XfinityFAQContent => item !== undefined)

  const fullAnswer = getFullAnswer(faq)

  return (
    <>
      <FAQPageSchema
        question={approved?.title ?? faq.question}
        answer={approved?.answer ?? fullAnswer}
      />

      <div className="min-h-screen bg-[#FCFDFE]">
        {/* 顶部导航 */}
        <div className="sticky top-0 z-40 border-b border-[#D5E5EC] bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-6">
            <nav aria-label="页面返回导航" className="page-nav-row">
<Link href="/" className="page-nav-button">← 返回首页</Link>
<Link
              href="/internet/xfinity/faq"
              className="page-nav-button"
            >
              <ArrowLeft size={16} />
              返回 Xfinity FAQ
            </Link>
</nav>

            <Link
              href="/internet/diagnosis"
              className="text-sm font-semibold text-[#164B78] transition hover:text-[#103B60]"
            >
              宽带问题诊断
            </Link>
          </div>
        </div>

        <article className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
          {/* Hero */}
          <header className="border-b border-[#D5E5EC] pb-9">
            <p className="text-sm font-bold tracking-wide text-[#2786A5]">
              Xfinity 问题判断
            </p>

            <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#202D3A] md:text-5xl">
              {approved?.title ?? faq.question}
            </h1>

            {faq.summary && (
              <div className="mt-6 rounded-2xl border border-[#D5E5EC] bg-[#F4F8FA] p-5 md:p-6">
                <p className="text-xs font-bold tracking-wide text-[#2786A5]">
                  先说结论
                </p>
                <p className="mt-2 text-base font-semibold leading-8 text-[#202D3A] md:text-lg">
                  {approved?.answer ?? faq.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
                  <Link href="/internet/diagnosis" className="page-nav-button">下一步：按问题自查</Link>
                  <Link href="/contact" className="page-nav-button">账户费用需核实</Link>
                </div>
              </div>
            )}

            <p className="mt-5 text-xs leading-5 text-[#526170]">
              最后更新：2026年10月｜价格、资格、优惠及账户结果可能随运营商政策变化，请以当前账户与官方规则为准。
            </p>
          </header>

          {approved && <ApprovedSupportSections topic={approved} />}

          {/* 为什么会遇到 */}
          <ContentSection
            icon={<CircleHelp size={20} />}
            eyebrow="原因范围"
            title="先看可能原因"
          >
            {faq.content.whyCommon}
          </ContentSection>

          {/* 当前规则 */}
          <ContentSection
            icon={<FileCheck2 size={20} />}
            eyebrow="判断方法"
            title="怎么判断"
          >
            {faq.content.officialRules}
          </ContentSection>

          {/* 实际判断 */}
          <ContentSection
            icon={<SearchCheck size={20} />}
            eyebrow="核对顺序"
            title="下一步查什么"
          >
            {faq.content.realUsage}
          </ContentSection>

          {/* 适合 / 不适合 */}
          <section className="mt-4 rounded-3xl border border-[#D5E5EC] bg-[#F4F8FA] p-6 md:p-8">
            <h2 className="text-xl font-black text-[#202D3A] md:text-2xl">
              哪些情况网页不能直接确定
            </h2>

            <p className="mt-4 whitespace-pre-line text-base leading-8 text-[#526170]">
              {faq.content.suitableFor}
            </p>
          </section>

          {/* 决策提示 */}
          <section className="mt-4 rounded-3xl border border-[#D5E5EC] bg-white p-6 md:p-8">
            <p className="text-sm font-bold text-[#2786A5]">
              一个重要原则
            </p>

            <h2 className="mt-2 text-xl font-black text-[#202D3A] md:text-2xl">
              不要只凭一个现象马上决定换网
            </h2>

            <p className="mt-4 leading-8 text-[#526170]">
              账单变贵、Wi-Fi
              慢、断网、设备收费和安装问题，背后的原因并不一样。
              先把问题来源确认清楚，再判断是继续使用、调整当前服务，
              还是比较其他运营商。
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/internet/diagnosis"
                className="page-nav-button"
              >
                继续做宽带问题诊断
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/internet/price-hike"
                className="page-nav-button"
              >
                如果主要问题是涨价
                <ArrowRight size={17} />
              </Link>
            </div>
          </section>

          {/* 相关问题 */}
          {relatedFAQs.length > 0 && (
            <section className="mt-4">
              <p className="text-sm font-bold text-[#2786A5]">
                继续了解
              </p>

              <h2 className="mt-2 text-2xl font-black text-[#202D3A]">
                相关 Xfinity 问题
              </h2>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {relatedFAQs.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/internet/xfinity/faq/${related.slug}`}
                    className="group rounded-2xl border border-[#D5E5EC] bg-white p-5 transition hover:border-[#2786A5]"
                  >
                    <h3 className="font-black leading-6 text-[#202D3A] transition group-hover:text-[#164B78]">
                      {related.question}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#526170]">
                      {related.summary}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#164B78]">
                      查看判断方法
                      <ArrowRight
                        size={14}
                        className="transition group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 人工边界 */}
          <section className="mt-4 rounded-3xl border border-[#D5E5EC] bg-[#F4F8FA] p-6 text-center md:p-8">
            <CircleHelp
              size={28}
              className="mx-auto text-[#2786A5]"
            />

            <h2 className="mt-4 text-xl font-black text-[#202D3A] md:text-2xl">
              什么时候需要人工核实
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#526170]">
              如果问题涉及 Promotion、Credit、设备序列号、
              具体地址覆盖、合同、订单状态或账户历史，
              最终仍需要结合实际账户核实。
            </p>

            <Link
              href="/contact"
              className="page-nav-button"
            >
              需要时进入人工核实
              <ArrowRight size={16} />
            </Link>
          </section>

          {/* 底部导航 */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm">
            <nav aria-label="页面返回导航" className="page-nav-row">
<Link href="/" className="page-nav-button">← 返回首页</Link>
<Link
              href="/internet/xfinity/faq"
              className="page-nav-button"
            >
              <ArrowLeft size={16} />
              返回 FAQ 总览
            </Link>
</nav>

            <span className="text-[#D5E5EC]">|</span>

            <Link
              href="/internet/xfinity"
              className="font-semibold text-[#526170] transition hover:text-[#164B78]"
            >
              Xfinity 判断页
            </Link>

            <span className="text-[#D5E5EC]">|</span>

            <Link
              href="/internet/diagnosis"
              className="font-semibold text-[#526170] transition hover:text-[#164B78]"
            >
              宽带问题诊断
            </Link>
          </div>
        </article>
      </div>
    </>
  )
}

function ContentSection({
  icon,
  eyebrow,
  title,
  children,
}: {
  icon: ReactNode
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="mt-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FA] text-[#164B78]">
          {icon}
        </div>

        <div>
          <p className="text-xs font-bold tracking-wide text-[#2786A5]">
            {eyebrow}
          </p>

          <h2 className="mt-1 text-xl font-black text-[#202D3A] md:text-2xl">
            {title}
          </h2>
        </div>
      </div>

      <p className="mt-4 whitespace-pre-line text-base leading-8 text-[#526170]">
        {children}
      </p>
    </section>
  )
}
