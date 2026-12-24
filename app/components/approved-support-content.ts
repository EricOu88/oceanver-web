export interface ApprovedSupportTopic {
  title: string;
  description: string;
  answer: string;
  steps: string[];
  faqs: { question: string; answer: string }[];
  sources: { url: string; label: string }[];
}

export const approvedSupportContent: Partial<Record<string, ApprovedSupportTopic>> = {
  "family-plan-exit-account-holder": {
    "title": "想退出美国家庭手机套餐，户主联系不上，原号码还能留吗？",
    "description": "先保住现有线路，再核对户主授权、转移账单责任和号码可携转条件。",
    "answer": "先别取消旧线路。能不能保号，取决于原号码是否仍有效、谁有权管理账户，以及原运营商能否验证授权。能联系户主时，请户主配合；联系不到时，先问原运营商可接受哪些身份和授权材料。",
    "steps": [
      "核对这条号码能否正常使用，不要先取消、报停或放弃号码。",
      "决定是同运营商内转移账单责任，还是需要携号；两条流程所需授权不同。",
      "联系得到户主时，由户主或运营商认可的管理人发起；联系不上时，请运营商说明可接受的授权及特殊情形流程。",
      "转移完成后测试通话、短信，并分别核对旧账户买机分期、促销和新账户账单。"
    ],
    "faqs": [
      {
        "question": "能联系户主吗？",
        "answer": "请户主核实该线路是否可转移、是否有分期或优惠，并通过运营商正式渠道确认下一步。"
      },
      {
        "question": "户主失联，我一直付话费有用吗？",
        "answer": "付款记录可帮助说明情况，但不等于账户所有权，也不能代替运营商的身份核验。"
      },
      {
        "question": "什么时候能停旧线？",
        "answer": "请等运营商确认号码转移成功，并在新账户测试通话及短信后，再处理旧账户相关服务。"
      },
      {
        "question": "同运营商换户主和携号是一回事吗？",
        "answer": "不是。Verizon 的 Transfer Your Service 是在 Verizon 账户之间移交线路和账单责任，不是发起跨运营商携号。"
      },
      {
        "question": "只是副号，可以自行发起吗？",
        "answer": "Verizon 的普通转移流程要求账户所有人或账户经理发起。其他运营商应按各自账户权限核实，不要把支付过话费视作拥有账户权限。"
      }
    ],
    "sources": [
      {
        "url": "https://www.verizon.com/support/transfer-your-service/",
        "label": "Verizon：线路与账单责任转移"
      }
    ]
  },
  "promo-credit-not-received": {
    "title": "手机以旧换新抵扣没到账？先查旧机、账单还是返现",
    "description": "按促销类型查状态，整理提交编号、签收凭证和第一张应出现抵扣的账单。",
    "answer": "先从订单确认答应的是哪一种优惠。旧机折抵查收件及验收，月度抵扣查账单项目和适用条件，转网返现查是否需要另行提交。没有书面承诺或资格依据时，不要把广告金额当作应到账金额。",
    "steps": [
      "找下单时的促销编号或订单邮件，确定是旧机估值、分月账单抵扣，还是另外申请的返现。",
      "旧机路线先查提交编号、运单签收与验收结果；返现路线先查申领是否提交、收件邮箱和申请截止日期。",
      "分月抵扣路线逐期查设备所在号码的账单明细，观察设备分期与促销抵扣是否分列。",
      "发现缺项后提供订单号、签收及对应账期，请客服说明卡在哪一步和后续复查日期。"
    ],
    "faqs": [
      {
        "question": "旧机寄出就算完成了吗？",
        "answer": "保留运单、交付证明和设备资料，核对账上是否有旧机验收状态。"
      },
      {
        "question": "为什么账单里找不到全额？",
        "answer": "如果订单写的是分月抵扣，就逐期核对是否出现相应项目；不要用一次性返现的方式对账。"
      },
      {
        "question": "联系客服前准备什么？",
        "answer": "准备订单、促销条款、收件证明和相关账期；提交后留工单号及预计回复时间。"
      },
      {
        "question": "Verizon 第一张账单没抵扣就是漏了吗？",
        "answer": "不一定。Verizon 说明不少月度优惠通常要等一至两个账期才显示。其他运营商或促销不能套用这个时限。"
      },
      {
        "question": "还在等优惠，可以先改套餐或还清手机吗？",
        "answer": "先看订单条款。Verizon 提醒，换成不合资格的方案或提前付清某些设备可能让剩余抵扣停止。"
      }
    ],
    "sources": [
      {
        "url": "https://www.verizon.com/support/device-deals-faqs/",
        "label": "Verizon：设备优惠与账单抵扣"
      }
    ]
  },
  "att-fiber-buried-wire-installation": {
    "title": "AT&T 光纤装好了，院子里的线一直没埋怎么办？",
    "description": "确认是否已有埋线工单；网断、线缆危险和正常使用中的未埋线要分别报告。",
    "answer": "先别自行拉扯、剪断或掩埋光纤。服务能用但线还露在地面，先向 AT&T 核实有无埋线工单及当前状态；如果线路横跨通道或存在安全隐患，优先说明位置和危险情况。",
    "steps": [
      "先判断线缆是否标明 AT&T，并记下地址、安装日期及露线位置；不要自行拉扯、掩埋或剪断。",
      "服务正常时，按 AT&T 官方暴露线缆入口联系 Buried Wire Center，询问现有工单是否已派出。",
      "若同时断网，另向互联网技术支持报告故障，说明何时发生、哪些设备受影响。",
      "保留工单详情与约定的下一次更新；若影响通行，联系时务必明确说明。"
    ],
    "faqs": [
      {
        "question": "网能用，还要报修吗？",
        "answer": "请先按施工后续事项查询埋线工单，不必把未埋线描述成断网。"
      },
      {
        "question": "断网怎么办？",
        "answer": "单独报告服务中断，说明是否在割草、施工或线路移动后发生，附上指示灯与时间。"
      },
      {
        "question": "多久能埋？",
        "answer": "以书面工单或当地施工安排为准，不承诺固定日期；记录工单号、联系日期及回复。"
      },
      {
        "question": "线不归 AT&T 怎么办？",
        "answer": "AT&T 提醒，看标识辨认所有方；明确不是 AT&T 时，向标示的公司报告。"
      },
      {
        "question": "存在触电风险，还能靠近拍照吗？",
        "answer": "不要接近或接触疑似电力线，也不要为取证进入危险区域；有紧急危险请从安全处求助。"
      }
    ],
    "sources": [
      {
        "url": "https://lsreg.att.com/support/article/home-phone/KM1000559",
        "label": "AT&T：报告未埋、暴露或掉落线路"
      }
    ]
  },
  "att-fiber-frequent-disconnections": {
    "title": "AT&T Fiber 老是断网，是 Wi-Fi 还是线路有问题？",
    "description": "用多设备、有线测试和地址停网状态区分室内 Wi-Fi、网关和上游问题。",
    "answer": "先用两台设备比较，再用一台有线设备直连网关测试。只有远处 Wi-Fi 设备断线，先排查无线覆盖；有线和无线同时断，则检查网关指示灯和地址停网状态。",
    "steps": [
      "先联网查询 AT&T 地址停网状态，断网时可用移动数据查询。",
      "比较同一时刻的两台设备，再从远端房间移到网关附近测试；能接网线时，把测试设备直连网关。",
      "查看 Smart Home Manager 是否提示网关或覆盖问题；先记录指示灯与故障时段，再按型号做一次普通重启。",
      "若有线也反复中断，把发生时间、网关型号、指示灯和停网查询结果一起交给客服。"
    ],
    "faqs": [
      {
        "question": "只有一个房间掉线？",
        "answer": "同设备移动到网关附近测试，记录是否只在远距离或特定位置复现。"
      },
      {
        "question": "全部设备同时掉线？",
        "answer": "记录开始和恢复时间、网关指示灯、地址停网查询结果；有线也失败时，把这一点告诉客服。"
      },
      {
        "question": "重启以后还反复发生？",
        "answer": "不要只说“网络慢”。提供两到三次复现时间和有线对照结果，便于区分设备、线路与区域故障。"
      },
      {
        "question": "重启等于恢复出厂吗？",
        "answer": "不等于。应先按官方步骤重启；恢复出厂可能清除自定义设置，不作为第一步。"
      },
      {
        "question": "App 没显示区域停网，就能排除线路故障吗？",
        "answer": "不能。单户或间歇性问题仍可能存在；以有线对照、设备记录及运营商诊断为准。"
      }
    ],
    "sources": [
      {
        "url": "https://www.att.com/support/article/internet/KM1207739/",
        "label": "AT&T：Smart Home Manager"
      },
      {
        "url": "https://www.att.com/support/article/internet/KM1010361/",
        "label": "AT&T：重启或重置网关"
      },
      {
        "url": "https://www.att.com/outages/",
        "label": "AT&T：地址停网查询"
      }
    ]
  },
  "after-cancel-final-bill": {
    "title": "宽带取消了，为什么还收到一张账单？",
    "description": "对照取消生效日、最后一期覆盖日期、租用设备和自动扣款，不把出账日等同于继续收费。",
    "answer": "先对照取消生效日和账单覆盖日期。取消后收到一张账单不一定是错扣；若账单继续计入停用后的服务，或出现与归还凭证不符的设备费用，再针对具体项目申诉。",
    "steps": [
      "找到取消确认，记录停用生效日及涉及的地址和服务，不只看联系客服的日期。",
      "对照最后账单的计费期间，标出保留服务、按比例调整、设备费、旧欠款或退款。",
      "如退过设备，核对账单涉及的设备序列号、收据或寄件追踪。",
      "发现停用后仍计费时，请客服解释具体行项并保存工单，复查下一期是否更新。"
    ],
    "faqs": [
      {
        "question": "最后一笔款是什么？",
        "answer": "把未结余额、服务费用、设备费用及退款或抵扣分开看；不要把出账日当作服务结束日。"
      },
      {
        "question": "设备已还但仍收费？",
        "answer": "拿归还收据和设备序列号逐项核对，保留确认号。"
      },
      {
        "question": "可以只关自动付款吗？",
        "answer": "关自动付款不等于取消服务。先拿到取消确认，再核对未结金额、付款方式和后续账单。"
      },
      {
        "question": "账单上有取消日之后的付款日，就意味着没取消吗？",
        "answer": "不一定。付款日是这张账单的到期日，不等于服务覆盖期间，应读账单行项。"
      },
      {
        "question": "Xfinity 最后一张账单可能有哪些新项目？",
        "answer": "官方说明可能有按比例调整或设备费，具体依账户与合同而定；这不是所有宽带公司的统一退款政策。"
      }
    ],
    "sources": [
      {
        "url": "https://www.xfinity.com/support/articles/important-information-when-canceling-services",
        "label": "Xfinity：取消服务及最后账单"
      }
    ]
  },
  "xfinity-billing-error-appeal": {
    "title": "Xfinity 账单多扣了一笔，怎么申诉？",
    "description": "查清收费项目、账期、差额和授权记录，再通过 Xfinity 官方渠道要求逐项复核。",
    "answer": "先找出哪一行、哪一期、相差多少钱。把上期账单、当期账单和订单或收据放在一起核对，再请 Xfinity 逐项解释或复核。",
    "steps": [
      "以主账户或有权限的管理身份查看 Bill Details，记下项目名称、金额和账期。",
      "对照上期账单及订单确认，判断是未订购服务、重复收费、优惠到期还是设备账目。",
      "从官方争议入口联系 Xfinity，说明哪一笔不符、为什么、希望如何复核。",
      "留工单号，核对后续书面答复和下期账单；避免在公开论坛发完整账单。"
    ],
    "faqs": [
      {
        "question": "是优惠到期，还是账单错误？",
        "answer": "查订单的优惠期限和对应项目。明确的优惠到期与重复扣款、服务取消后继续计费，要走不同的核查路径。"
      },
      {
        "question": "申诉要带什么？",
        "answer": "列账期、收费项目、争议差额及凭证，说明希望复核、调整或解释哪一项。不要把整张含敏感资料的账单发到公开渠道。"
      },
      {
        "question": "工单建好后怎么办？",
        "answer": "保存工单号和书面回复，查看下期是否实际更正；不承诺自动退款。"
      },
      {
        "question": "家人是授权用户，订了服务我不知道，算未授权吗？",
        "answer": "不一定。官方按账户授权及可查的批准记录判断；请客服核对订单是由谁、通过什么渠道确认。"
      },
      {
        "question": "下一期预估账单已经改了，算处理完成吗？",
        "answer": "预估可用作提示，但仍要核对正式账单和书面结论。"
      }
    ],
    "sources": [
      {
        "url": "https://www.xfinity.com/support/articles/dispute-bill",
        "label": "Xfinity：对账单收费提出争议"
      },
      {
        "url": "https://www.xfinity.com/support/articles/viewing-your-bill-online-ecobill",
        "label": "Xfinity：查询账单明细"
      }
    ]
  },
  "xfinity-equipment-not-returned": {
    "title": "Xfinity 路由器已经还了，为什么还收设备费？",
    "description": "比对账单、设备序列号和收据，区分未归还费、归还前租金和另一台设备的费用。",
    "answer": "先拿归还凭证核对被收费设备的序列号。设备已收件但记录尚未关联、收据上的设备编号不一致，或者费用其实是另一笔设备租赁，都需要分别处理。",
    "steps": [
      "从账单确认是哪一笔扣款，并记下对应号码、地址或设备编号。",
      "门店归还找收据；邮寄归还找确认邮件与物流记录。将凭证上的序列号与账户设备对照。",
      "把序列号、归还日期、渠道和账单项目交给客服，请其核对设备是否已关联至正确账户。",
      "记录工单号和更正结果，再查下一张正式账单。"
    ],
    "faqs": [
      {
        "question": "在哪找序列号？",
        "answer": "优先查原归还收据、运单或可靠的设备记录，再与 Xfinity 账户中的设备资料核对。"
      },
      {
        "question": "没有收据怎么办？",
        "answer": "查预约记录、快递投递和退还日期，向官方客服询问可用于定位此次归还记录的材料。"
      },
      {
        "question": "费用何时撤掉？",
        "answer": "要求客服确认是否已关联正确设备并保存工单；在下一张账单核查是否调整，不承诺固定时效。"
      },
      {
        "question": "同时还了网关和电视盒，只有一笔凭证怎么办？",
        "answer": "请逐台核对序列号，不以包裹签收自动推定每台设备已入账。"
      },
      {
        "question": "租赁费和未归还费是同一项吗？",
        "answer": "不是；按账期查租金对应日期，并要求说明一次性未归还费对应的设备。"
      }
    ],
    "sources": [
      {
        "url": "https://www.xfinity.com/support/articles/returning-your-equipment",
        "label": "Xfinity：退设备、序列号及门店收据"
      },
      {
        "url": "https://www.xfinity.com/support/articles/important-information-when-canceling-services",
        "label": "Xfinity：取消服务时的设备账目"
      }
    ]
  },
  "xfinity-judge-line-issue": {
    "title": "Xfinity 连上 Wi-Fi 却没网，怎么判断是不是线路坏了？",
    "description": "用不同设备、靠近网关和有线直连逐步排查，再核对地址停网状态。",
    "answer": "先看是单台设备、单个房间，还是连有线设备都上不了网。只在某台设备或某处失败，先查设备和 Wi-Fi；有线与无线同时失败，再查网关和地址停网状态。",
    "steps": [
      "先确认故障不是单一 App 或网站，再用另一台设备打开不同网站。",
      "确认连接的是家用 Wi-Fi，而非公共热点；把同一台设备移到网关旁再测。",
      "可行时用网线接网关比较；记录是 Wi-Fi 失败、有线也失败，还是其中一台设备单独失败。",
      "用 Xfinity App 或停网查询核对地址状态；若无已知停网而多设备持续离线，向客服提供测试结果和故障时间。"
    ],
    "faqs": [
      {
        "question": "网关旁边正常、远处失联？",
        "answer": "同一设备换位置测试；如果有线也正常，优先排查家中无线覆盖。"
      },
      {
        "question": "有线也不能上网？",
        "answer": "确认连接正确后，记录网关指示灯和故障时间，查询地址停网状态；不能仅据一次测试断定线路坏了。"
      },
      {
        "question": "报修时怎么说明？",
        "answer": "提供是否多设备受影响、有线是否失败、地址是否有停网提示和首次发生时间。"
      },
      {
        "question": "手机显示 Wi-Fi 满格，就说明宽带正常吗？",
        "answer": "不说明。信号格反映设备和无线接入点的连接，不能证明网关已连通运营商网络。"
      },
      {
        "question": "地址显示停网，还要反复重启吗？",
        "answer": "先按地址状态跟踪恢复；若官方显示恢复后多台设备仍掉线，再按官方诊断处理。"
      }
    ],
    "sources": [
      {
        "url": "https://www.xfinity.com/support/articles/internet-connectivity-troubleshooting",
        "label": "Xfinity：互联网和 Wi-Fi 排查"
      },
      {
        "url": "https://www.xfinity.com/support/articles/check-service-outage",
        "label": "Xfinity：查询地址是否停网"
      }
    ]
  }
};
