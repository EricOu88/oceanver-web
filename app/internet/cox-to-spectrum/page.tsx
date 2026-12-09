import type { Metadata } from 'next'
import Link from 'next/link'

const title = 'Cox 转 Spectrum：取消流量限制、降低宽带月费'
const description = 'Cox 老客户的流量上限不会因合并自动取消。了解 Spectrum 新套餐无限流量优势、超额收费及账单降费机会，美国鸿达电讯提供中文咨询。'

export const metadata: Metadata = {
  title: { absolute: title + '｜美国鸿达电讯' },
  description,
  alternates: { canonical: 'https://oceanver.com/internet/cox-to-spectrum' },
}

const sections = [
  { id: 'cox-account-support', title: 'Cox 老客户查账单、报修或退设备，怎么找中文协助？', body: '通过 Cox 官网的 Contact Us 页面拨打电话或转接在线人工客服。需要普通话或粤语口译时，可以先问客服能否安排。账单问题先记下争议金额和收费日期，报修先记下断网时间与设备状态，退设备先确认期限、退还地点及收费，并保留退还收据。鸿达电讯可用中文协助梳理账单和准备要问的问题，退款、报修派单和设备退还登记由运营商处理。' },
  { id: 'notice', title: '收到转换通知，第一步做什么？', body: '先核对通知是否来自运营商，并确认自己地址和账户的具体转换日期、原有服务是否继续、是否需要主动操作。不要仅凭新闻报道取消原账户，也不要通过陌生短信链接输入密码或付款资料。' },
  { id: 'bill', title: '转换后账单涨价怎么办？', body: '准备转换前后两期完整账单，逐项比较基础月费、促销折扣、设备费、附加服务和一次性费用。询问运营商原优惠是否继续、调整何时生效、未来正常月费是多少。若出现重复收费，要求核对两个账户的计费周期和付款记录。' },
  { id: 'account', title: '原 Cox 账户、自动付款和余额怎么处理？', body: '根据正式账户通知确认是否需要注册新的账户、更新付款方式或重新设置 AutoPay。先查清旧账户余额及最后一期账单，保留付款凭证。不要在未核实扣款安排前重复付款或关闭原账户。' },
  { id: 'plan', title: '原来的套餐、流量限制和捆绑优惠会变吗？', body: '逐项询问原有网速、流量限制、超额收费、电视及手机捆绑折扣是否发生变化。以适用于本人账户的书面条款为准，不能把新客户广告价格直接视为老客户转换后的价格。Spectrum 在原 Cox 地区推出的新宽带方案不设流量上限，但原 Cox 旧套餐是否仍有限制，需要按账户核实。比较调整前后的长期总费用，再决定是否换套餐。' },
  { id: 'equipment', title: '旧 Cox 路由器和 modem 要不要更换或退还？', body: '先确认设备属于租赁还是自购，以及是否收到换机、激活或退还通知。向运营商核实退还地点、期限、运费及未退设备收费，保留序列号、设备照片和退还收据。Cox 官方取消服务指南目前列出的退还渠道包括 Spectrum 门店和 UPS Store。先确认本人账户的退还要求及期限，并索取收据。没有明确指示前不要自行丢弃或退还正在使用的设备。' },
  { id: 'network', title: '转换后断网、网速慢或 Wi-Fi 不稳定怎么办？', body: '先查询账户服务状态和区域故障通知，再检查电源、网线、modem 状态灯和有线测速结果。若收到新设备激活要求，按账户指引操作。无法恢复时，记录故障时间和设备状态，联系运营商核实线路或激活问题。' },
]

export default function CoxToSpectrumPage() {
  return (
    <main className="min-h-screen bg-[#FCFDFE] px-4 py-8 text-[#202D3A] sm:px-6">
      <article className="mx-auto max-w-4xl">
        <nav aria-label="返回导航" className="mb-6 flex flex-wrap gap-3 text-sm">
          <Link href="/bill-optimization" className="font-semibold text-[#164B78] underline">宽带账单优化</Link>
          <Link href="/internet/spectrum/price-increase" className="font-semibold text-[#164B78] underline">Spectrum 涨价指南</Link>
        </nav>
        <h1 className="text-3xl font-black leading-tight md:text-4xl">{title}</h1>
        <p className="mt-5 text-lg leading-8">还在使用 Cox 旧套餐，每月担心流量超额、账单涨价？Spectrum 新宽带套餐没有流量上限，但合并不会自动取消 Cox 旧套餐原有的流量限制。鸿达电讯帮您核对旧账单，比较无限流量新方案和实际月费。</p>
        <section className="mt-6 rounded-2xl border border-[#D8E2EA] bg-[#EDF5F9] p-5">
          <h2 className="text-2xl font-black">Cox 老客户转 Spectrum 的重要优势：无限流量</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-4">
              <h3 className="font-bold">Cox 旧限量套餐</h3>
              <p className="mt-2 text-2xl font-black">1.25 TB/月</p>
              <p className="mt-2 leading-7">适用限量套餐超额每 50 GB 加收 $10，超额费每月最高 $100。已含无限流量或其他豁免的账户除外。</p>
            </div>
            <div className="rounded-xl border border-[#07A650] bg-white p-4">
              <h3 className="font-bold text-[#08783C]">Spectrum 新套餐</h3>
              <p className="mt-2 text-2xl font-black text-[#08783C]">无限流量</p>
              <p className="mt-2 leading-7">没有每月宽带流量上限，不收取超额流量费。</p>
            </div>
          </div>
          <p className="mt-4 leading-7"><strong>每月多付 $30 超额流量费，一年就是 $360。</strong> 如果您经常看高清电视、远程办公、玩游戏或有多个家庭成员同时上网，值得重新比较套餐。实际节省金额还要结合新旧套餐总价。</p>
          <p className="mt-3 leading-7">Cox 老客户不会自动获得新套餐的无限流量权益。请先核对账户是否仍有限额，再确认转换资格、完整月费及设备费用。</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href="tel:+15108496191" className="rounded-xl bg-[#164B78] p-3 text-center font-bold text-white">电话咨询</a>
            <Link href="/contact#wechat-qr" className="rounded-xl bg-[#07A650] p-3 text-center font-bold text-white">微信在线咨询</Link>
          </div>
          <p className="mt-3 text-sm leading-7">依据：Cox 官方 Data Usage 指南及 Charter 2026 年 9 月 16 日 Spectrum 产品发布公告（2026 年 12 月 7 日核查）。</p>
        </section>
        <section className="mt-6 rounded-2xl border border-[#D8E2EA] bg-[#EDF5F9] p-5">
          <h2 className="text-xl font-black">Cox 老客户现在需要转 Spectrum 吗？</h2>
          <p className="mt-3 leading-8"><strong>不强制转换，但有流量限制或账单涨价的客户值得主动比较新套餐。</strong> Charter 于 2026 年 8 月 20 日宣布完成 Cox 交易，并于 9 月 16 日在原 Cox 服务区域推出 Spectrum 产品；新产品推出不等于所有旧账户自动换套餐。</p>
          <p className="mt-3 leading-7">根据 Cox 住宅客户官方指南（2026 年 12 月 7 日核查），当前套餐、价格、账户、设备、账单和自动付款可继续使用，现有优惠按原协议执行。未来若有调整，运营商将提前通知。正常优惠到期等原协议约定的价格变化仍需核对。</p>
          <p className="mt-3 leading-7">可继续通过原 Cox App 或网站管理账户。若账单已经上涨，先确认是原优惠到期、附加费用变化还是账户变更，不要直接认定是合并造成的涨价。</p>
          <p className="mt-3 text-sm leading-7">核查依据：Cox 官方住宅客户转换指南（cox.com/residential/cox-is-now-spectrum.html）；Charter 2026 年 8 月 20 日交易公告及 2026 年第三季度业绩公告。</p>
        </section>
        <section className="mt-6 rounded-2xl border border-[#D8E2EA] bg-white p-5">
          <h2 className="text-xl font-black">账单变贵了，或者不知道怎样转换？</h2>
          <p className="mt-3 leading-7">美国鸿达电讯提供一对一中文咨询，协助梳理账单、准备需要向运营商核实的问题，并比较适合现有客户的调整方案。</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href="tel:+15108496191" className="rounded-xl bg-[#164B78] p-3 text-center font-bold text-white">电话咨询</a>
            <Link href="/contact#wechat-qr" className="rounded-xl bg-[#07A650] p-3 text-center font-bold text-white">微信在线咨询</Link>
          </div>
        </section>
        <nav aria-label="本文目录" className="my-7 rounded-2xl bg-[#EDF5F9] p-5">
          <h2 className="text-lg font-bold">常见问题</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6">
            {sections.map(s => <li key={s.id}><a href={'#' + s.id} className="text-[#164B78] underline">{s.title}</a></li>)}
          </ol>
        </nav>
        {sections.map(s => (
          <section id={s.id} key={s.id} className="mt-8 scroll-mt-24 rounded-2xl border border-[#D8E2EA] bg-white p-5">
            <h2 className="text-xl font-black sm:text-2xl">{s.title}</h2>
            <p className="mt-3 leading-8">{s.body}</p>
            {s.id === 'bill' && <Link href="/internet/spectrum/price-increase" className="mt-3 inline-block font-semibold text-[#164B78] underline">查看 Spectrum 涨价详细处理方法</Link>}
            {s.id === 'network' && <Link href="/internet/diagnosis" className="mt-3 inline-block font-semibold text-[#164B78] underline">宽带故障诊断与设备退还指南</Link>}
          </section>
        ))}
        <section className="mt-8 rounded-2xl bg-[#EDF5F9] p-5">
          <h2 className="text-xl font-black">联系中文客服前，准备这四项资料</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
            <li>最近两期账单的费用明细。</li>
            <li>运营商发出的转换通知及生效日期。</li>
            <li>当前网速、设备租赁情况及附加服务。</li>
            <li>希望解决的问题：涨价、转换、设备或网络故障。</li>
          </ul>
          <p className="mt-3 leading-7">分享账单前请遮盖账户号码、详细地址及付款资料，不要提供密码或一次性验证码。</p>
          <p className="mt-4 font-bold">中文咨询：<a href="tel:+15108496191" className="text-[#164B78] underline">510-849-6191</a></p>
          <Link href="/contact#wechat-qr" className="mt-4 inline-block rounded-xl bg-[#07A650] px-4 py-3 font-bold text-white">微信在线咨询</Link>
        </section>
      </article>
    </main>
  )
}
