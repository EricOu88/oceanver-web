import type { Metadata } from 'next'
import BillOptimizationClient from './BillOptimizationClient'

const title = '手机与宽带账单核对指南｜优惠、设备费与异常收费｜美国鸿达电讯'
const description = '美国手机或宽带涨价了？鸿达电讯一对一中文客服免费评估账单，帮您比较可用优惠。'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: 'https://oceanver.com/bill-optimization',
  },
  openGraph: {
    title,
    description,
    url: 'https://oceanver.com/bill-optimization',
    siteName: '美国鸿达电讯',
    locale: 'zh_CN',
    type: 'website',
  },
}

export default function BillOptimizationPage() {
  return <BillOptimizationClient />
}
