(function () {
  const DATA = window.AI_CHAIN_DATA;
  if (!DATA || !DATA.DETAIL_GRAPHS || !DATA.DETAIL_ALIASES) return;

  const { DETAIL_GRAPHS, DETAIL_ALIASES, layerColors } = DATA;
  const l2Color = layerColors && layerColors[2] ? layerColors[2] : '#ff9f1c';

  function node(base) {
    return Object.assign({
      tech: [],
      upstream: [],
      downstream: [],
      drivers: [],
      market: [],
      companies: [],
      risks: []
    }, base);
  }

  DETAIL_GRAPHS['l2-factory'] = {
    title: 'L2 数据中心基础设施深度产业链图谱',
    subtitle: '从AI Factory选址、土建EPC、液冷/冷站、机柜供电到DCIM运维与GPU Burn-in交付的工程级拆解',
    scope: '研究范围：AIDC园区、超大规模数据中心、智算中心、AI GPU集群机房、预制化模块与高密度液冷机房。',
    thesis: 'AI Factory不是传统IDC的线性扩容，而是把电力、水、建筑、机电、冷却、网络、服务器和运维软件耦合成一个连续生产算力的工业系统。产业链机会集中在“GPU能否按期、稳定、低PUE地上电运行”的瓶颈环节：液冷冷板/CDU/快接头、冷站与free cooling、母线/PDU/PSU、模块化EPC、消防安防、DCIM/BMS/AIOps以及上架验收和Burn-in。',
    color: l2Color,
    width: 3000,
    height: 1800,
    lanes: ['资源与规划', '土建机电', '热管理与供电', '交付运维与需求'],
    nodes: [
      node({
        id: 'power-water-land',
        label: '电力 / 水 / 土地指标',
        kind: 'resource',
        x: 80,
        y: 120,
        summary: 'AI Factory的第一性约束，决定项目能否从PPT进入可建设状态。',
        flow: { title: '园区前置约束', steps: ['电网容量核查', '取水/排水许可', '土地与环评', '能评与碳约束', '分期容量锁定'] },
        article: [
          { title: '产业定位', body: '这一环节不直接生产算力，却决定所有后续设备采购的可信度。大型AIDC通常先锁定变电站接入、双路市电、备用电源、冷却水源和建设指标，随后才进入EPC和服务器排产。' },
          { title: '暴涨逻辑', body: 'GPU交付周期缩短后，真正稀缺的是可立即承载几十到数百MW负载的园区条件。谁能提供“电力指标+机电交付+运维托管”的一体化能力，谁就更容易获得溢价。' }
        ],
        tech: ['电网接入容量、短路容量、N+1/2N冗余、用水强度WUE、PUE、碳排因子共同决定园区可用性。', 'AI训练负载接近连续满载，选址要同时评估电价、气候湿球温度、自然冷却小时数和网络时延。'],
        upstream: ['L1电网接入', '变压器与开关站', '市政供水', '土地指标', '环评/能评'],
        downstream: ['AI Factory总包', '冷站容量设计', '机房分期建设', 'GPU集群排产'],
        drivers: ['AI资本开支从“买卡”转向“卡能否上电”。', '云厂商和模型公司倾向提前锁定多年电力和园区容量。'],
        market: ['可建设AIDC地块、并网服务、园区能源管理、低碳PPA和水处理工程价值重估。'],
        companies: ['Equinix', 'Digital Realty', 'GDS万国数据', '秦淮数据', '世纪互联', '数据港'],
        risks: ['电网排队', '能耗指标收紧', '水资源限制', '地方政策变化']
      }),
      node({
        id: 'factory-core',
        label: 'AI Factory / 智算园区',
        kind: 'core',
        x: 650,
        y: 160,
        summary: '把能源和工程资产转化为可销售GPU小时、模型训练吞吐和推理SLA的算力工厂。',
        drillKey: 'l2-factory',
        flow: { title: '算力工厂转化链', steps: ['MW容量', '机房白区', '机柜kW密度', 'GPU上架', '集群调度', 'GPU小时收入'] },
        article: [
          { title: '定义', body: 'AI Factory是面向大规模训练和高吞吐推理的工业化数据中心，其产品不是机柜面积，而是稳定、可调度、可计量的GPU算力。它要求建筑、供电、制冷、网络、服务器和软件平台按同一个交付节奏协同。' },
          { title: '工程原则', body: '传统IDC关注机柜数量和PUE，AI Factory更关注单柜功率、液冷覆盖率、GPU利用率、故障隔离半径、上架节奏、网络拓扑一致性和SRE闭环。一个冷却或供电小瓶颈都可能让昂贵GPU变成闲置资产。' }
        ],
        table: {
          title: 'AI Factory与传统IDC差异',
          headers: ['维度', '传统IDC', 'AI Factory'],
          rows: [
            ['负载', '企业IT、云主机、存储', '训练集群、推理集群、GPU云'],
            ['机柜功率', '5-15kW常见', '30-120kW并继续上行'],
            ['制冷', '风冷为主', '冷板液冷、冷站优化、局部浸没式'],
            ['交付指标', '面积、机柜、PUE', 'MW转GPU小时、MFU、SLA、Burn-in通过率'],
            ['运维', '设备告警与巡检', 'DCIM+BMS+AIOps+集群Telemetry联动']
          ]
        },
        tech: ['高密度供电、液冷环路、低延迟网络、并行文件系统和调度平台必须在设计阶段一体化。', '容量规划从IT负载倒推：GPU TDP、PSU效率、网络功耗、冷却冗余、UPS自治时间和柴油/燃气备电策略。'],
        upstream: ['电力/水/土地', 'EPC总包', '液冷系统', '母线/PDU', '服务器与网络'],
        downstream: ['GPU云', '模型训练', '推理服务', '企业私有化智算'],
        drivers: ['大模型训练继续扩大集群规模。', '推理调用量增长使高密度、低成本算力成为长期需求。', 'GPU价格高，使基础设施故障的机会成本放大。'],
        market: ['整园区交付、液冷机房改造、AIDC托管、算力租赁和运维软件均受益于资本开支迁移。'],
        companies: ['CoreWeave', 'Crusoe', 'Oracle Cloud', 'AWS', 'Microsoft Azure', '阿里云', '腾讯云'],
        risks: ['算力供过于求', '客户集中', '电价波动', 'GPU代际切换导致设计失配']
      }),
      node({
        id: 'epc',
        label: '土建 / EPC / 模块化',
        kind: 'engineering',
        x: 650,
        y: 520,
        summary: '把园区容量变成可交付机房的工程组织能力，是AI项目能否按季落地的关键。',
        drillKey: 'l2-construction',
        flow: { title: '工程交付链', steps: ['概念设计', '施工图深化', '土建结构', '机电安装', '联调测试', '分期交付'] },
        article: [
          { title: '系统构成', body: 'EPC覆盖建筑结构、机房白区、变配电、暖通、给排水、消防、弱电、综合布线和调试验收。模块化把配电间、冷站、泵组、管廊、预制机房等尽量前置到工厂制造，以缩短现场工期。' },
          { title: '技术路线差异', body: '自建园区强调长期总拥有成本和可扩展性，租赁/改造项目强调快速上线；传统现场施工灵活但周期长，预制化模块一致性好但对前期标准化设计要求更高。' }
        ],
        tech: ['BIM协同、DfMA预制、模块化电力房、预制管廊、集装箱式冷站、热通道封闭和抗震支吊架。', 'AI机房要预留液冷管路坡度、泄漏检测、地板承重、吊装路径和整柜服务器进出通道。'],
        upstream: ['建筑设计院', '总包/机电分包', '钢结构/混凝土', '电气成套', '暖通设备'],
        downstream: ['机房白区', '冷站与液冷', '母线槽安装', 'GPU服务器上架'],
        drivers: ['GPU到货窗口倒逼项目工期。', '高密度机房改造需求增加。', '海外AI园区建设潮带动模块化工程出口。'],
        market: ['具备AIDC经验的EPC、模块化机电、预制电力模块、BIM调试服务可能出现订单弹性。'],
        companies: ['Jacobs', 'DPR Construction', 'AECOM', 'Vertiv', '施耐德电气', '中建三局', '中国电建'],
        risks: ['工期延误', '设计变更多', '分包协同失败', '液冷/供电接口标准不统一']
      }),
      node({
        id: 'liquid',
        label: '液冷冷板 / CDU / 快接头 / 浸没式',
        kind: 'technology',
        x: 1260,
        y: 130,
        summary: '高功率GPU从风冷迈向液冷的核心增量市场，直接决定单柜功率上限。',
        drillKey: 'l2-liquid',
        flow: { title: '液冷热量路径', steps: ['GPU/CPU冷板', '歧管与快接头', '机柜CDU', '二次侧水路', '板换/冷站', '室外散热'] },
        article: [
          { title: '工程原理', body: '冷板液冷利用水或乙二醇溶液的高比热，把GPU、CPU、VRM等热源通过金属冷板导出。CDU负责一次侧和二次侧的换热、泵送、过滤、补液、排气、漏液监测和控制。' },
          { title: '路线差异', body: '冷板液冷兼容现有服务器形态，是主流路线；单相浸没式把整机放入介电液，散热均匀但维护和材料兼容更复杂；两相浸没式换热效率高，但工质、密封和监管不确定性更强。' }
        ],
        table: {
          title: '液冷关键部件机会',
          headers: ['部件', '技术要点', '价值弹性'],
          rows: [
            ['冷板', '微通道、均温、低压降、耐腐蚀', '随GPU TDP和国产替代提升'],
            ['CDU', '泵、板换、控制器、冗余、过滤', '从机房级向机柜级扩张'],
            ['快接头', '低泄漏、低插拔力、盲插、寿命', '高频维护场景单价上行'],
            ['浸没液', '介电、材料兼容、阻燃、环保', '试点到规模化仍有验证窗口']
          ]
        },
        tech: ['冷板材料常用铜/铝及复合结构，关键指标是热阻、压降、流量均衡和长期腐蚀控制。', '快接头要满足滴漏等级、盲插容差、插拔寿命和不同冷却液兼容性。', 'CDU控制逻辑需要与BMS/DCIM联动，避免冷凝、气蚀、过滤堵塞和泵故障扩散。'],
        upstream: ['铜/铝材料', '泵阀', '板式换热器', '密封材料', '传感器', '冷却液'],
        downstream: ['GPU服务器', '高密度机柜', '冷站/HVAC', 'AIDC改造'],
        drivers: ['GPU TDP上升和整柜设计普及。', '风冷在高海拔、高温和高密度场景边际成本快速上升。', '云厂商希望降低PUE并提升机柜容量。'],
        market: ['冷板、CDU、快接头、歧管、浸没液、漏液检测和液冷运维服务是L2最强弹性细分。'],
        companies: ['Vertiv', 'CoolIT Systems', 'Asetek', 'Boyd', 'Danfoss', '英维克', '申菱环境', '高澜股份', '飞荣达'],
        risks: ['漏液责任界定', '接口标准碎片化', '冷却液污染', '维护人员能力不足']
      }),
      node({
        id: 'thermal',
        label: '冷站 / HVAC / Free Cooling',
        kind: 'equipment',
        x: 1260,
        y: 520,
        summary: '把芯片热量稳定排到室外的园区级系统，决定PUE和可用性。',
        drillKey: 'l2-thermal',
        flow: { title: '热管理链路', steps: ['IT热源', '液冷/风冷末端', '冷冻水/冷却水', '冷机/板换', '冷却塔/干冷器', '环境排热'] },
        article: [
          { title: '系统构成', body: '冷站通常包括冷水机组、冷却塔或干冷器、板式换热器、水泵、蓄冷罐、水处理、阀门和自控系统。AI机房中，冷站还要同时服务风冷末端和液冷二次侧。' },
          { title: 'free cooling逻辑', body: '当室外湿球或干球温度足够低时，系统可绕开压缩机，利用冷却塔、干冷器或板换直接散热。自然冷却小时数越高，电费和PUE优势越明显。' }
        ],
        tech: ['水冷冷机适合大规模高效率，风冷冷机节水但能效受环境影响；间接蒸发冷却适合干燥地区。', '液冷提高供水温度后可扩大自然冷却窗口，降低压缩机运行时间。'],
        upstream: ['压缩机', '换热器', '风机', '水泵', '控制阀', '水处理药剂'],
        downstream: ['液冷CDU', 'CRAH/CRAC', '园区能源管理', '余热回收'],
        drivers: ['高密度机房散热负荷集中。', '电价和碳约束提高PUE敏感度。', '水资源约束推动干冷、闭式冷却和水处理升级。'],
        market: ['大型冷机、干冷器、冷却塔、泵阀、楼宇自控、余热回收和节能改造受益。'],
        companies: ['Trane', 'Carrier', 'Johnson Controls', 'Daikin', 'Stulz', '美的楼宇科技', '海尔', '依米康'],
        risks: ['极端天气', '水耗审查', '冷站冗余不足', '冷凝与水质问题']
      }),
      node({
        id: 'rackpower',
        label: '机柜供电 / 母线 / PDU / PSU',
        kind: 'power',
        x: 1260,
        y: 920,
        summary: '高密度机柜的电力毛细血管，负责把MW级容量安全送到每台GPU服务器。',
        drillKey: 'l2-rackpower',
        flow: { title: '供电路径', steps: ['中压接入', '变压器', 'UPS/STS', '低压柜', '母线槽', 'Rack PDU', 'PSU/GPU板卡'] },
        article: [
          { title: '工程原理', body: 'AI机柜功率上升后，电流、铜耗、插接温升和短路保护难度同步提高。母线槽比传统电缆更适合可扩展高电流配电，智能PDU负责分路计量、远程控制和负载均衡。' },
          { title: '技术路线', body: '交流架构成熟可靠，HVDC/380VDC/800VDC可降低变换级数和铜耗，但生态兼容、保护器件和运维标准仍需成熟。整柜供电正在推动PSU、铜排、连接器和机柜级电源模块升级。' }
        ],
        tech: ['关键指标包括额定电流、温升、短路耐受、谐波、功率因数、冗余拓扑、插接箱热插拔和分路计量精度。', 'PSU从钛金效率走向更高功率密度，GaN/SiC和48V/54V架构提升电源转换效率。'],
        upstream: ['铜排/铝排', '断路器', '电力电子', '连接器', '电容磁材', 'PSU控制芯片'],
        downstream: ['高功率机柜', 'GPU服务器', '整柜系统', 'DCIM能耗分析'],
        drivers: ['单柜功率从几十kW走向百kW级。', 'GPU利用率要求供电波动更低。', '可计量计费推动智能PDU渗透。'],
        market: ['母线槽、智能PDU、高功率PSU、STS、低压成套和电源模块具备订单放大逻辑。'],
        companies: ['Schneider Electric', 'Eaton', 'Legrand', 'ABB', 'Vertiv', '台达电子', '麦格米特', '欧陆通'],
        risks: ['铜价波动', '认证周期', '过热与电弧风险', '客户自研整柜方案挤压通用供应商']
      }),
      node({
        id: 'fire-security',
        label: '消防 / 安防 / 合规',
        kind: 'support',
        x: 1260,
        y: 1300,
        summary: '高密度液冷机房的底线系统，决定项目是否能验收、投保和持续运营。',
        article: [
          { title: '产业定位', body: '消防安防不决定算力性能，却决定数据中心能否合法上线和持续运营。液冷、锂电UPS、柴油储油、氢气/燃气备电、浸没液等新要素使传统规范边界更复杂。' },
          { title: '系统构成', body: '包括极早期烟雾探测、气体灭火或细水雾、喷淋、泄漏检测、门禁视频、周界安防、资产定位、SOC联动、应急预案和保险评估。' }
        ],
        tech: ['液冷机房需要漏液检测、集液托盘、隔离阀、冷却液兼容性和电气安全联动。', '电池室、油机房、浸没式区域和白区的消防策略不同，必须与当地规范和保险要求对齐。'],
        upstream: ['探测器', '灭火剂', '阀组', '摄像头', '门禁', '安防平台'],
        downstream: ['机房验收', '保险承保', '运维SOP', '客户审计'],
        drivers: ['AIDC资产密度提升后单次事故损失极高。', '液冷和高压直流带来新的合规评估需求。'],
        market: ['极早期探测、液冷泄漏监测、智能安防、消防改造和保险风控服务需求提升。'],
        companies: ['Honeywell', 'Johnson Controls', 'Siemens', '海康威视', '大华股份', '青鸟消防'],
        risks: ['规范滞后', '误喷/漏报', '跨区域验收差异', '责任边界复杂']
      }),
      node({
        id: 'ops',
        label: 'DCIM / BMS / AIOps',
        kind: 'software',
        x: 1880,
        y: 360,
        summary: '把机电、环境、IT和集群指标接成闭环的运维大脑。',
        drillKey: 'l2-ops',
        flow: { title: '运维数据闭环', steps: ['传感器采集', 'BMS/SCADA', 'DCIM资产与容量', 'AIOps异常检测', '工单/自动控制'] },
        article: [
          { title: '定义', body: 'BMS关注楼宇机电设备控制，DCIM关注数据中心资产、容量、能耗和工单，AIOps把告警、日志、时间序列和拓扑关系用于预测故障与优化策略。AI Factory需要三者穿透到GPU集群Telemetry。' },
          { title: '价值来源', body: '当机柜功率和液冷复杂度上升后，人工巡检无法及时识别微小流量异常、温升漂移、PDU过载或网络侧GPU掉速。软件价值来自把故障前兆转化为可执行的控制和维护动作。' }
        ],
        tech: ['Modbus、BACnet、SNMP、Redfish、IPMI、OpenTelemetry和厂商API需要统一建模。', '数字孪生可用于容量模拟、热仿真、能耗优化和变更影响分析。'],
        upstream: ['传感器', 'PLC/DDC', '智能PDU', 'CDU控制器', '服务器Telemetry'],
        downstream: ['SRE团队', '容量规划', '能耗优化', 'SLA管理'],
        drivers: ['机电复杂度提高。', 'GPU闲置成本高。', '多园区运维需要标准化和远程化。'],
        market: ['DCIM替换升级、液冷监控、能源优化、预测性维护和AIDC运维托管软件具备增长空间。'],
        companies: ['Schneider Electric', 'Vertiv', 'Siemens', 'Johnson Controls', '华为', '阿里云', '腾讯云'],
        risks: ['数据孤岛', '误告警过多', '自动控制权限受限', '网络安全风险']
      }),
      node({
        id: 'commissioning',
        label: 'GPU上架验收 / Burn-in',
        kind: 'integration',
        x: 1880,
        y: 820,
        summary: '从“机房建好”到“GPU可计费”的最后一公里，也是AIDC现金流确认节点。',
        drillKey: 'l2-commissioning',
        flow: { title: '交付验收流程', steps: ['到货验收', '上架布线', '供液供电', '固件基线', '压力测试', 'Burn-in报告', '客户移交'] },
        article: [
          { title: '工程定义', body: 'GPU上架验收不是简单点亮服务器，而是验证供电、冷却、网络、存储、固件、驱动、调度和监控是否在目标负载下稳定运行。Burn-in通过率直接影响项目收入确认和客户SLA。' },
          { title: '关键测试', body: '典型测试包括绝缘和接地、PDU负载、液冷流量/压差/温升、GPU压力、ECC错误、NVLink/IB/RoCE带宽、NCCL AllReduce、存储吞吐和长时间故障注入。' }
        ],
        tech: ['需要建立黄金镜像、固件版本矩阵、GPU健康基线、网络拓扑校验和自动化测试报告。', '整柜交付时代，上架验收从单服务器测试升级为机柜级、Pod级和集群级联调。'],
        upstream: ['GPU服务器', '网络交换机', '液冷/CDU', 'PDU/PSU', '调度平台'],
        downstream: ['GPU云上线', '训练任务迁入', '客户SLA', '运维接管'],
        drivers: ['GPU资产昂贵，早一天通过验收就早一天形成收入。', '训练集群规模扩大后，少量坏卡或慢链路会拖低整体MFU。'],
        market: ['自动化验收工具、集群测试服务、现场集成、固件管理和Burn-in外包需求增长。'],
        companies: ['NVIDIA生态伙伴', 'Supermicro', 'Dell', 'HPE', '浪潮信息', '工业富联', '新华三'],
        risks: ['固件版本不一致', '隐性慢卡', '网络布线错误', '液冷接口渗漏', '客户验收标准变化']
      }),
      node({
        id: 'server-network',
        label: 'GPU服务器 / 网络 / 存储接入',
        kind: 'compute',
        x: 1880,
        y: 1240,
        summary: 'L2与L3/L4/L5的交界面，决定机房工程是否转化为真实集群性能。',
        article: [
          { title: '接口定位', body: '数据中心基础设施最终服务于GPU服务器、交换网络和并行存储。机房侧需要提前冻结机柜布局、端口密度、光纤路径、液冷接口、供电插头和维护通道，否则现场变更会放大交付风险。' }
        ],
        tech: ['整柜服务器要求供电、液冷和网络布线标准化；IB/RoCE网络要求光纤极性、线缆长度和拓扑标签高度一致。', '并行存储和对象存储会增加冷却、供电和网络端口预算。'],
        upstream: ['AI GPU', '交换机', '光模块', 'NVMe存储', '机柜集成'],
        downstream: ['训练集群', '推理集群', 'GPU云实例', '模型公司'],
        drivers: ['服务器形态从单机采购转向整柜/整Pod交付。', '模型训练对网络和存储抖动极敏感。'],
        market: ['整柜集成、线缆预制、标签系统、机房级网络联调和存储部署服务受益。'],
        companies: ['NVIDIA', 'Supermicro', 'Dell', 'HPE', '浪潮信息', '工业富联', 'Arista'],
        risks: ['服务器路线快速迭代', '光模块短缺', '拓扑返工', '跨团队接口不清']
      }),
      node({
        id: 'demand',
        label: '云厂商 / 模型公司 / 企业智算',
        kind: 'demand',
        x: 2440,
        y: 650,
        summary: 'AIDC基础设施的最终付费方，需求从训练峰值扩展到持续推理和企业私有化部署。',
        article: [
          { title: '下游需求', body: '云厂商采购大规模GPU集群用于自用和出租，模型公司关注训练效率与迭代速度，企业客户关注私有化、安全合规和成本可控。三类需求共同推动高密度、快速交付、可运维的数据中心基础设施。' },
          { title: '细分市场暴涨逻辑', body: '当GPU供给从极度短缺进入相对可采购阶段，需求焦点会转向谁能最快把GPU转成稳定算力。因此基础设施订单往往滞后于芯片订单确认，却在建设期形成更长、更本地化、更工程化的景气链。' }
        ],
        tech: ['训练客户看MFU、网络稳定性和大规模作业恢复能力；推理客户看吞吐、延迟、能耗和多租户隔离。', '企业智算更强调数据安全、运维托管、审计和灾备。'],
        upstream: ['AI Factory', 'GPU服务器', '网络存储', 'DCIM/AIOps'],
        downstream: ['模型API', 'Agent应用', '行业SaaS', '科研与政府智算'],
        drivers: ['多模态、长上下文、Agent和企业RAG扩大推理需求。', '主权AI和本地化部署带来区域数据中心建设。'],
        market: ['GPU托管、算力租赁、企业智算中心、私有云和托管运维共同拉动L2链条。'],
        companies: ['OpenAI', 'Anthropic', 'Meta', 'xAI', 'CoreWeave', '字节跳动', '阿里云', '腾讯云'],
        risks: ['模型训练资本开支波动', '推理价格下降', '客户自建替代', '监管与数据跨境限制']
      })
    ],
    edges: [
      ['power-water-land', 'factory-core'],
      ['factory-core', 'epc'],
      ['epc', 'liquid'],
      ['epc', 'thermal'],
      ['epc', 'rackpower'],
      ['epc', 'fire-security'],
      ['liquid', 'ops'],
      ['thermal', 'ops'],
      ['rackpower', 'ops'],
      ['fire-security', 'ops'],
      ['liquid', 'commissioning'],
      ['rackpower', 'commissioning'],
      ['server-network', 'commissioning'],
      ['ops', 'commissioning'],
      ['commissioning', 'demand'],
      ['server-network', 'demand'],
      ['factory-core', 'demand']
    ]
  };

  DETAIL_GRAPHS['l2-liquid'] = {
    title: 'L2 液冷系统深挖图谱',
    subtitle: '冷板、CDU、快接头、歧管、冷却液与浸没式路线的部件级拆解',
    scope: '研究范围：直接到芯片冷板液冷、机柜/列级CDU、二次侧环路、浸没式冷却和液冷运维。',
    thesis: '液冷的投资机会来自高功率GPU把散热从“空调工程”推向“精密流体系统”。冷板决定热阻，CDU决定流量与控制，快接头决定维护可靠性，冷却液和密封材料决定长期风险，浸没式则代表更激进但验证周期更长的路线。',
    color: l2Color,
    width: 2300,
    height: 1300,
    lanes: ['热源部件', '液冷回路', '设施换热', '市场与运维'],
    nodes: [
      node({
        id: 'chip-heat',
        label: 'GPU/CPU/VRM热源',
        kind: 'compute',
        x: 80,
        y: 240,
        summary: 'TDP上升和热流密度集中是液冷渗透率提升的根因。',
        tech: ['GPU封装、HBM和供电模块形成高热流密度区域，风冷需要更高风量和更大压差。', '高温会触发降频、ECC错误、寿命衰减和集群稳定性问题。'],
        upstream: ['AI芯片', 'HBM', '先进封装', '服务器主板'],
        downstream: ['冷板设计', '机柜热预算', 'Burn-in温升测试'],
        drivers: ['新一代GPU整机功耗上升。', '整柜服务器把热量集中在更小空间。'],
        market: ['热仿真、TIM材料、冷板定制和服务器液冷适配需求上行。'],
        companies: ['NVIDIA', 'AMD', 'Intel', '台达电子', '工业富联'],
        risks: ['芯片路线变化', '热设计窗口不足', '服务器保修责任复杂']
      }),
      node({
        id: 'cold-plate',
        label: '冷板 / 歧管',
        kind: 'component',
        x: 520,
        y: 150,
        summary: '液冷系统最贴近芯片的核心部件，考验微通道、焊接、密封和流量均衡。',
        table: {
          title: '冷板评价指标',
          headers: ['指标', '含义', '产业影响'],
          rows: [
            ['热阻', '芯片到冷却液的温差', '决定GPU是否降频'],
            ['压降', '流体通过阻力', '影响泵功耗和流量'],
            ['均流', '多芯片流量一致性', '影响整机热点'],
            ['可靠性', '腐蚀、疲劳、密封', '影响质保和客户准入']
          ]
        },
        tech: ['微通道、针翅、摩擦搅拌焊、真空钎焊、镍镀层和密封圈材料是关键。', '歧管负责把流量分配到多个冷板，要求低压损、可维护和防误插。'],
        upstream: ['铜材', '铝材', 'CNC/钎焊', '密封圈', '表面处理'],
        downstream: ['GPU服务器', '机柜CDU', '液冷整柜'],
        drivers: ['GPU热流密度提升。', '服务器ODM导入液冷标准件。'],
        market: ['冷板单机价值量随GPU数和功耗提升，国产供应商在定制响应上有机会。'],
        companies: ['CoolIT Systems', 'Asetek', 'Boyd', '飞荣达', '高澜股份'],
        risks: ['良率爬坡', '漏液赔付', '客户认证周期长']
      }),
      node({
        id: 'qdc-cdu',
        label: '快接头 / CDU',
        kind: 'equipment',
        x: 980,
        y: 230,
        summary: '决定液冷系统可维护性的阀门与控制中心。',
        flow: { title: 'CDU控制闭环', steps: ['温度/压力采集', '泵速控制', '板换换热', '过滤排气', '漏液告警', 'BMS联动'] },
        tech: ['快接头要求低滴漏、低插拔力、盲插容差、耐腐蚀和高寿命。', 'CDU包含泵、板换、过滤器、补液罐、传感器、控制器和冗余电源。'],
        upstream: ['泵阀', '板式换热器', '传感器', '控制器', '精密加工'],
        downstream: ['机柜液冷环路', '冷站二次侧', 'DCIM/AIOps'],
        drivers: ['运维频次提高使快接头从小部件变成关键可靠性件。', '机柜级CDU随整柜服务器出货放量。'],
        market: ['高可靠快接头、机柜CDU、列级CDU、过滤耗材和运维备件价值量提升。'],
        companies: ['Danfoss', 'Parker Hannifin', 'Staubli', 'Vertiv', '英维克', '申菱环境'],
        risks: ['标准不统一', '泵故障', '气蚀', '过滤堵塞']
      }),
      node({
        id: 'facility-loop',
        label: '二次侧水路 / 板换 / 冷站接口',
        kind: 'equipment',
        x: 1440,
        y: 240,
        summary: '连接IT液冷和园区冷站的工程边界，影响PUE、冷凝和冗余。',
        tech: ['二次侧需控制供回水温度、压差、流量、水质、电导率和防冻策略。', '板换把IT侧和设施侧隔离，降低污染和压力冲击传播。'],
        upstream: ['水泵', '板换', '管道', '阀门', '水处理'],
        downstream: ['冷站/HVAC', 'free cooling', '余热回收'],
        drivers: ['液冷供水温度提高后，自然冷却小时数增加。', '园区需要统一管理风冷和液冷负荷。'],
        market: ['液冷管路改造、板换、泵组、阀门、水处理和热回收工程受益。'],
        companies: ['Alfa Laval', 'Danfoss', 'Grundfos', 'Wilo', '双良节能'],
        risks: ['冷凝', '水质腐蚀', '施工返工', '冗余不足']
      }),
      node({
        id: 'immersion',
        label: '单相 / 两相浸没式',
        kind: 'technology',
        x: 980,
        y: 760,
        summary: '高效率但产业化约束更多的液冷路线。',
        article: [
          { title: '路线差异', body: '单相浸没式依赖液体显热带走热量，系统相对简单；两相浸没式利用沸腾潜热，换热能力更强，但对工质、密封、压力、环保和维护提出更高要求。' }
        ],
        tech: ['介电液必须兼顾绝缘、材料兼容、低挥发、阻燃、环保和可回收。', '浸没式对硬盘、光模块、风扇、胶黏剂、线缆和保修条款有额外验证要求。'],
        upstream: ['氟化液/合成油', '槽体', '冷凝器', '密封材料'],
        downstream: ['边缘高密度机房', '特种算力', '节能试点'],
        drivers: ['极端高热流密度和节能诉求。', '传统机房空间受限。'],
        market: ['浸没液、槽体、冷凝模块和改造服务存在试点订单，但放量节奏慢于冷板。'],
        companies: ['Submer', 'GRC', 'LiquidStack', '3M替代材料供应商'],
        risks: ['环保监管', '材料兼容', '维护流程重构', '服务器保修限制']
      })
    ],
    edges: [['chip-heat', 'cold-plate'], ['cold-plate', 'qdc-cdu'], ['qdc-cdu', 'facility-loop'], ['facility-loop', 'immersion']]
  };

  DETAIL_GRAPHS['l2-thermal'] = {
    title: 'L2 冷站/HVAC/Free Cooling深挖图谱',
    subtitle: '冷水机组、冷却塔、干冷器、泵阀、水处理与自然冷却的园区级热管理',
    scope: '研究范围：AIDC暖通系统、液冷二次侧换热、风冷末端、自然冷却、余热回收与WUE/PUE优化。',
    thesis: 'AI数据中心热管理的核心从“买空调”转向“按气候、负载和液冷温度设计全年能效曲线”。冷站设备、控制系统和水资源约束共同决定园区运营成本。',
    color: l2Color,
    width: 2200,
    height: 1200,
    lanes: ['热负荷', '冷源设备', '自然冷却', '能效运营'],
    nodes: [
      node({ id: 'it-load', label: 'AI热负荷曲线', kind: 'compute', x: 80, y: 260, summary: '训练负载接近满载，推理负载峰谷明显，二者共同决定冷站调度。', tech: ['GPU训练长时间高负荷，推理业务随流量波动。', '冷站要处理快速爬坡、局部热点和冗余切换。'], upstream: ['GPU服务器', '作业调度', '机柜布局'], downstream: ['冷机容量', '泵阀控制', '蓄冷策略'], drivers: ['训练和推理并存。', '客户SLA提高。'], market: ['热仿真、容量规划和动态控制软件需求提升。'], companies: ['云厂商基础设施团队', 'Schneider Electric', 'Vertiv'], risks: ['负载预测错误', '局部热点'] }),
      node({ id: 'chiller', label: '冷水机组 / 冷却塔', kind: 'equipment', x: 560, y: 160, summary: '大规模数据中心的主力冷源。', tech: ['离心机、磁悬浮、螺杆机和模块化冷机对应不同容量和部分负荷效率。', '冷却塔效率高但耗水，需关注飘水、菌藻、水质和补水。'], upstream: ['压缩机', '换热器', '制冷剂', '风机', '水泵'], downstream: ['CRAH', '液冷板换', '蓄冷罐'], drivers: ['AIDC MW级扩容。', '高温地区冗余需求。'], market: ['大型高效冷机、冷却塔、泵组和水处理订单增长。'], companies: ['Trane', 'Carrier', 'Johnson Controls', 'Daikin', '美的楼宇科技'], risks: ['制冷剂法规', '水资源限制', '设备交期'] }),
      node({ id: 'free-cooling', label: 'Free Cooling / 干冷器', kind: 'technology', x: 1040, y: 260, summary: '利用外部低温环境减少压缩机制冷。', table: { title: '自然冷却路线', headers: ['路线', '优势', '约束'], rows: [['水侧自然冷却', '效率高', '依赖湿球温度和水资源'], ['风侧自然冷却', '系统直观', '过滤和湿度控制复杂'], ['干冷器', '节水', '高温天气效率下降'], ['间接蒸发冷却', '适合干燥地区', '水耗和维护要求高']] }, tech: ['液冷供水温度提高可扩大自然冷却窗口。', '控制系统需在机械制冷、部分自然冷却和全自然冷却间平滑切换。'], upstream: ['干冷器', '板换', '阀组', '控制系统'], downstream: ['PUE降低', '电费优化', '低碳认证'], drivers: ['电价上涨。', '碳披露压力。', '液冷高温供水普及。'], market: ['干冷器、板换、自控改造和能效优化服务受益。'], companies: ['Vertiv', 'Stulz', 'Danfoss', '双良节能', '申菱环境'], risks: ['极端高温', '控制策略失误'] }),
      node({ id: 'water-treatment', label: '水处理 / WUE', kind: 'support', x: 1040, y: 720, summary: '水资源从辅助项变成选址和审批关键变量。', tech: ['循环水浓缩倍数、腐蚀控制、杀菌、过滤和排污决定水耗与设备寿命。', '缺水地区会转向干冷、闭式冷却或再生水。'], upstream: ['水源', '药剂', '过滤设备', '在线水质仪表'], downstream: ['冷却塔', '板换', '合规审计'], drivers: ['地方水资源审查。', 'ESG披露。'], market: ['水处理药剂、在线监测、再生水系统和闭式冷却改造需求增加。'], companies: ['Ecolab', 'Veolia', 'SUEZ', '景津装备'], risks: ['结垢腐蚀', '排污限制', '微生物风险'] }),
      node({ id: 'energy-ops', label: '冷站自控 / 余热回收', kind: 'software', x: 1560, y: 380, summary: '通过控制算法把设备效率转化为全年运营成本优势。', tech: ['基于负载、天气、电价和设备效率曲线优化冷机、泵、塔和阀门组合。', '液冷高回水温度提高余热回收品位，可用于供暖、农业或工业低温热。'], upstream: ['BMS', '传感器', '天气数据', '电价数据'], downstream: ['PUE优化', '碳管理', '余热商业化'], drivers: ['运营期电费占比高。', '园区能源管理精细化。'], market: ['冷站AI控制、数字孪生、余热回收EPC和碳资产服务增长。'], companies: ['Siemens', 'Johnson Controls', 'Schneider Electric', '华为数字能源'], risks: ['节能效果验证难', '跨系统权限不足'] })
    ],
    edges: [['it-load', 'chiller'], ['chiller', 'free-cooling'], ['free-cooling', 'energy-ops'], ['chiller', 'water-treatment'], ['water-treatment', 'energy-ops']]
  };

  DETAIL_GRAPHS['l2-rackpower'] = {
    title: 'L2 机柜供电/母线/PDU/PSU深挖图谱',
    subtitle: '从中压接入到整柜GPU的高密度配电链路与电力电子机会',
    scope: '研究范围：变配电、UPS/STS、母线槽、智能PDU、高功率PSU、48V/HVDC与整柜供电。',
    thesis: 'AI机柜功率快速上升，使数据中心配电从低频工程件变成高价值瓶颈。母线、PDU、PSU和电力电子既决定可靠性，也决定铜耗、能效和上架速度。',
    color: l2Color,
    width: 2200,
    height: 1200,
    lanes: ['园区配电', '机房配电', '服务器电源', '运营计量'],
    nodes: [
      node({ id: 'mv-lv', label: '中压/低压成套', kind: 'power', x: 80, y: 220, summary: '园区电力进入白区前的保护和变换系统。', tech: ['中压柜、变压器、低压柜、继保和电能质量治理决定供电上限。', 'AI负载对谐波、瞬态和冗余切换更敏感。'], upstream: ['变压器', '开关柜', '继电保护', '电缆铜材'], downstream: ['UPS', '母线槽', '机房配电'], drivers: ['AIDC MW级容量扩张。'], market: ['高可靠成套、继保、电能质量治理需求提升。'], companies: ['ABB', '施耐德电气', 'Eaton', '西门子', '特变电工'], risks: ['交期长', '认证和并网周期'] }),
      node({ id: 'ups-sts', label: 'UPS / STS / 备电', kind: 'equipment', x: 520, y: 220, summary: '保障电力连续性的关键系统。', tech: ['UPS提供短时支撑，STS实现电源快速切换，柴发或燃机承担长时备电。', '高功率密度推动锂电UPS、飞轮和模块化UPS应用。'], upstream: ['IGBT/SiC', '电池', '电容', '控制器'], downstream: ['低压母线', '关键IT负载', 'SLA'], drivers: ['客户对可用性要求高。', '电网波动和极端天气增加。'], market: ['模块化UPS、锂电池柜、STS和备电运维增长。'], companies: ['Vertiv', 'Eaton', 'Schneider Electric', '科华数据', '科士达'], risks: ['电池消防', '维护不当', '效率损失'] }),
      node({ id: 'busway-pdu', label: '母线槽 / 智能PDU', kind: 'component', x: 980, y: 220, summary: '把高电流送入机柜并实现分路计量。', table: { title: '母线与PDU关键指标', headers: ['指标', '意义', 'AI场景变化'], rows: [['额定电流', '承载能力', '随单柜功率上行'], ['温升', '安全裕度', '高密度更敏感'], ['计量精度', '计费与容量管理', 'GPU云需要细粒度'], ['远程控制', '运维效率', '故障隔离更重要']] }, tech: ['母线槽支持灵活插接和快速扩容。', '智能PDU采集电流、电压、功率、温度并支持远程开关。'], upstream: ['铜排', '绝缘材料', '断路器', '计量芯片', '连接器'], downstream: ['GPU机柜', 'DCIM', '容量规划'], drivers: ['单柜功率上升。', '按租户/任务计量需求增加。'], market: ['高电流母线、智能PDU、插接箱、热监测和容量管理软件受益。'], companies: ['Legrand', 'Eaton', 'Schneider Electric', 'Vertiv', '公牛集团'], risks: ['铜价', '过热', '安装质量'] }),
      node({ id: 'psu-48v', label: 'PSU / 48V / HVDC', kind: 'technology', x: 1440, y: 240, summary: '服务器内部供电效率和功率密度的核心。', tech: ['高功率PSU追求更高效率、更高功率密度和更低维护成本。', '48V架构降低大电流损耗，HVDC减少变换级数但需要保护和生态成熟。'], upstream: ['GaN/SiC', '磁性元件', '电容', '控制芯片', '连接器'], downstream: ['GPU服务器', '整柜电源', '热设计'], drivers: ['GPU功耗和服务器功率密度提升。', '整柜设计推动电源模块化。'], market: ['高端PSU、电源模块、连接器、磁材和功率半导体具备增量。'], companies: ['台达电子', '光宝科技', '欧陆通', '麦格米特', 'Vicor'], risks: ['客户自研', '认证周期', '高压安全'] }),
      node({ id: 'metering', label: '能耗计量 / 容量运营', kind: 'software', x: 1440, y: 720, summary: '把配电数据用于成本分摊、容量预测和故障预警。', tech: ['PDU、UPS和母线温度数据进入DCIM后，可用于容量预留、过载预警和租户计费。', 'AI任务调度可结合电价、功率封顶和热容量做动态优化。'], upstream: ['智能PDU', '电表', 'DCIM', '调度平台'], downstream: ['GPU云计费', 'SRE', '能耗优化'], drivers: ['GPU云商业模式需要可计量。', '电费成为运营核心成本。'], market: ['能源管理软件、精细化计量和调度联动服务增长。'], companies: ['Schneider Electric', 'Vertiv', '华为数字能源', '阿里云'], risks: ['数据准确性', '跨系统集成难'] })
    ],
    edges: [['mv-lv', 'ups-sts'], ['ups-sts', 'busway-pdu'], ['busway-pdu', 'psu-48v'], ['busway-pdu', 'metering'], ['psu-48v', 'metering']]
  };

  DETAIL_GRAPHS['l2-commissioning'] = {
    title: 'L2 GPU上架验收/Burn-in深挖图谱',
    subtitle: '从到货、上架、液冷供电、网络拓扑到集群压力测试和客户移交',
    scope: '研究范围：GPU服务器现场集成、整柜交付、集群联调、自动化验收、Burn-in报告和运维交接。',
    thesis: 'AI数据中心的收入确认往往卡在最后一公里：不是服务器到了就能卖算力，而是GPU、网络、存储、供电、液冷和软件栈在目标负载下持续稳定。Burn-in能力越强，闲置GPU越少，项目现金流越快。',
    color: l2Color,
    width: 2200,
    height: 1200,
    lanes: ['到货上架', '系统联调', '压力测试', '移交运营'],
    nodes: [
      node({ id: 'receiving', label: '到货验收 / 资产建档', kind: 'support', x: 80, y: 250, summary: '确认服务器、GPU、网卡、光模块、序列号和质保状态。', tech: ['扫码建档、外观检查、防震记录、序列号绑定和资产标签是后续追溯基础。', '整柜到货还要检查运输固定、冷板接口和电源模块。'], upstream: ['服务器ODM', '物流', '资产系统'], downstream: ['上架布线', '质保追溯'], drivers: ['GPU价值高，丢失或损坏成本极大。'], market: ['资产管理、现场集成和物流保险服务增长。'], companies: ['Dell', 'HPE', 'Supermicro', '浪潮信息', '新华三'], risks: ['运输损伤', '序列号错配'] }),
      node({ id: 'rack-cable-fluid', label: '上架 / 布线 / 供液供电', kind: 'integration', x: 520, y: 250, summary: '把服务器接入正确的电、液、网和管理平面。', tech: ['需要核对机柜U位、PDU端口、液冷快接头、光纤极性、线缆长度和管理网口。', '错误布线会导致拓扑不一致、链路降速和维护困难。'], upstream: ['机柜', 'PDU', '液冷歧管', '光纤跳线'], downstream: ['固件配置', '网络联调'], drivers: ['整柜/整Pod交付提高一次性上架量。'], market: ['预制线缆、标签系统、现场实施和液冷运维工具需求提升。'], companies: ['工业富联', '浪潮信息', 'Vertiv', '康普'], risks: ['插错端口', '快接头渗漏', '线缆返工'] }),
      node({ id: 'firmware-baseline', label: '固件/驱动/镜像基线', kind: 'software', x: 960, y: 250, summary: '保证集群中每台机器处于可复现的软件状态。', tech: ['BIOS、BMC、GPU固件、NIC固件、驱动、CUDA/ROCm、OFED和OS镜像需形成版本矩阵。', '基线漂移会导致性能差异、训练报错和故障难复现。'], upstream: ['GPU厂商', '服务器ODM', '镜像仓库'], downstream: ['压力测试', '调度平台'], drivers: ['大规模集群要求一致性。'], market: ['裸金属自动化、固件管理和配置合规工具增长。'], companies: ['NVIDIA', 'AMD', 'Canonical', 'Red Hat', '云厂商平台团队'], risks: ['版本冲突', '回滚困难'] }),
      node({ id: 'cluster-test', label: 'GPU/网络/存储压力测试', kind: 'technology', x: 1400, y: 250, summary: '验证集群是否达到可训练、可推理的性能基线。', table: { title: '常用验收测试', headers: ['对象', '测试', '发现问题'], rows: [['GPU', '长时间矩阵计算/ECC监控', '坏卡、过热、降频'], ['网络', 'ib_write_bw、NCCL AllReduce', '慢链路、误布线、PFC问题'], ['存储', 'fio、IOR、元数据压测', '吞吐不足、抖动'], ['液冷', '流量/压差/温升', '堵塞、气泡、漏液']] }, tech: ['Burn-in要覆盖满载功耗、热稳定、网络集合通信和故障恢复。', '测试结果应生成可审计报告，用于客户验收和运维基线。'], upstream: ['测试脚本', 'Telemetry', '调度系统', 'DCIM'], downstream: ['客户验收', 'SLA上线'], drivers: ['慢卡和慢链路会拖低整集群MFU。'], market: ['自动化压测平台、集群验收服务和GPU健康诊断工具增长。'], companies: ['NVIDIA', '云厂商SRE团队', '第三方集成服务商'], risks: ['测试覆盖不足', '间歇故障'] }),
      node({ id: 'handover', label: '客户移交 / 运维接管', kind: 'demand', x: 1840, y: 250, summary: '把工程项目转换为可运营、可计费、可维护的算力服务。', tech: ['移交内容包括资产清单、拓扑图、配置基线、测试报告、故障SOP、备件清单和监控阈值。', '运维接管后需持续追踪GPU健康、功耗、温度、任务失败率和网络错误。'], upstream: ['Burn-in报告', 'DCIM', '监控平台', '工单系统'], downstream: ['GPU云计费', '训练任务迁入', 'SLA考核'], drivers: ['收入确认和客户SLA绑定验收结果。'], market: ['托管运维、SRE外包、备件管理和故障预测服务提升。'], companies: ['CoreWeave', 'Crusoe', 'AWS', 'Azure', '阿里云', '腾讯云'], risks: ['验收争议', 'SLA罚款', '运维知识断层'] })
    ],
    edges: [['receiving', 'rack-cable-fluid'], ['rack-cable-fluid', 'firmware-baseline'], ['firmware-baseline', 'cluster-test'], ['cluster-test', 'handover']]
  };

  DETAIL_GRAPHS['l2-construction'] = {
    title: 'L2 土建/EPC/模块化深挖图谱',
    subtitle: '从设计、预制、机电安装到联调交付的AIDC工程产业链',
    scope: '研究范围：数据中心土建、MEP机电、BIM、预制化模块、改造项目和EPC总包。',
    thesis: 'AI数据中心建设节奏由GPU到货窗口倒逼，EPC能力从单纯施工转向标准化、预制化、跨专业联调和分期交付。模块化机电是缩短工期、降低现场不确定性的核心方向。',
    color: l2Color,
    width: 2200,
    height: 1200,
    lanes: ['规划设计', '预制制造', '现场安装', '交付验收'],
    nodes: [
      node({ id: 'design-bim', label: '设计院 / BIM深化', kind: 'engineering', x: 80, y: 260, summary: '把IT负载转化为建筑、机电和运维可执行模型。', tech: ['BIM用于碰撞检查、管综、吊装路径、维护空间和工程量统计。', 'AI机房需要提前冻结机柜功率、液冷管径、母线容量和网络路径。'], upstream: ['业主需求', 'IT规划', '规范标准'], downstream: ['施工图', '采购清单', '预制模型'], drivers: ['设计变更成本随项目进度快速放大。'], market: ['AIDC设计、BIM深化和数字孪生咨询需求增长。'], companies: ['AECOM', 'Jacobs', '中国电子工程设计院', '华信咨询设计'], risks: ['输入条件变化', '接口漏项'] }),
      node({ id: 'prefab-mep', label: '预制机电模块', kind: 'equipment', x: 560, y: 260, summary: '把配电、冷站、管廊和泵组前移到工厂制造。', tech: ['预制电力模块、泵房模块、管廊模块和集装箱冷站可以减少现场焊接和调试时间。', '模块化要求接口、运输尺寸、吊装和认证提前标准化。'], upstream: ['电气成套', '泵阀', '钢结构', '控制柜'], downstream: ['现场快速安装', '分期扩容'], drivers: ['工期压缩。', '海外园区建设。'], market: ['模块化电力房、预制冷站和预制管廊订单弹性高。'], companies: ['Vertiv', 'Schneider Electric', 'Eaton', '中建科工', '中国电建'], risks: ['运输限制', '接口变更', '标准不统一'] }),
      node({ id: 'site-civil', label: '土建结构 / 白区工程', kind: 'engineering', x: 1040, y: 260, summary: '承载高密度机柜、冷却管路和运维通道。', tech: ['地板承重、层高、抗震、洁净度、防水分区、吊装通道和电池/油机房防火分区是重点。', '改造项目常受限于层高、荷载、管线路由和市电容量。'], upstream: ['钢材', '混凝土', '防火材料', '施工队伍'], downstream: ['机电安装', '机柜上架', '消防验收'], drivers: ['旧IDC改造为AI机房。', '新建园区分期交付。'], market: ['白区改造、加固工程、防水防火和专业机房施工增长。'], companies: ['DPR Construction', '中建三局', '中国建筑', '中国电建'], risks: ['工期延误', '质量缺陷', '改造不可行'] }),
      node({ id: 'mep-install', label: '机电安装 / 联调', kind: 'integration', x: 1480, y: 260, summary: '让供电、制冷、消防、弱电和监控系统按设计协同运行。', tech: ['联调覆盖低压送电、UPS切换、冷站工况、CDU流量、消防联动和BMS点表。', '高密度液冷机房联调必须同时考虑电、热、水和控制策略。'], upstream: ['EPC总包', '设备供应商', 'BMS/DCIM'], downstream: ['综合验收', 'GPU上架'], drivers: ['多系统耦合度提高。'], market: ['机电调试、第三方CxA调试顾问和运维培训需求提升。'], companies: ['Jacobs', 'DPR Construction', 'Vertiv', '施耐德电气'], risks: ['点表错误', '责任边界不清', '调试时间被压缩'] }),
      node({ id: 'cx-handover', label: 'Cx调试 / 交付文档', kind: 'support', x: 1840, y: 260, summary: '从工程完工到可运营的制度化移交。', tech: ['Cx包括工厂测试、现场测试、综合性能测试、应急演练和文档归档。', '交付文档需覆盖竣工图、设备台账、维护SOP、备件和培训记录。'], upstream: ['调试顾问', '设备厂家', '监理'], downstream: ['运维团队', '客户验收', '保险审计'], drivers: ['客户审计和SLA要求提高。'], market: ['第三方调试、验收咨询和运维接管服务增长。'], companies: ['Syska Hennessy', 'Jacobs', '国内数据中心调试服务商'], risks: ['资料不完整', '隐蔽工程问题'] })
    ],
    edges: [['design-bim', 'prefab-mep'], ['prefab-mep', 'site-civil'], ['site-civil', 'mep-install'], ['mep-install', 'cx-handover']]
  };

  DETAIL_GRAPHS['l2-ops'] = {
    title: 'L2 DCIM/BMS/AIOps深挖图谱',
    subtitle: '从机电控制、资产容量、Telemetry到预测性维护和自动化运维',
    scope: '研究范围：BMS、SCADA、DCIM、资产管理、能源管理、AIOps、GPU集群Telemetry和工单闭环。',
    thesis: 'AI Factory的运维价值来自跨层数据打通：只有把机电指标、液冷流量、PDU功耗、服务器健康、网络错误和作业性能放在同一拓扑里，才能提前发现慢性故障并保护GPU利用率。',
    color: l2Color,
    width: 2200,
    height: 1200,
    lanes: ['采集控制', '资产容量', '智能分析', '运维闭环'],
    nodes: [
      node({ id: 'bms-scada', label: 'BMS / SCADA', kind: 'software', x: 80, y: 260, summary: '楼宇机电设备的控制与监控底座。', tech: ['采集冷机、泵、阀、UPS、配电柜、消防和环境传感器。', '协议包括Modbus、BACnet、OPC UA和厂商私有接口。'], upstream: ['PLC/DDC', '传感器', '执行器'], downstream: ['DCIM', '告警平台'], drivers: ['机电复杂度提升。'], market: ['BMS升级、点表治理和协议网关增长。'], companies: ['Siemens', 'Johnson Controls', 'Honeywell', '施耐德电气'], risks: ['点表混乱', '控制权限敏感'] }),
      node({ id: 'dcim-capacity', label: 'DCIM资产 / 容量管理', kind: 'software', x: 560, y: 260, summary: '管理机柜、U位、电力、冷却、网络和客户资源。', tech: ['DCIM需要维护资产台账、容量预留、变更工单、能耗计量和拓扑关系。', 'AI场景要把液冷端口、PDU端口、GPU序列号和网络端口统一建模。'], upstream: ['BMS', 'PDU', '资产系统', 'CMDB'], downstream: ['SRE', '计费', '容量规划'], drivers: ['高价值GPU资产需要精细管理。'], market: ['老旧DCIM替换、液冷资产扩展和容量模拟软件受益。'], companies: ['Schneider Electric', 'Vertiv', 'Sunbird', '华为'], risks: ['数据维护成本高', '系统孤岛'] }),
      node({ id: 'telemetry-aiops', label: 'Telemetry / AIOps', kind: 'technology', x: 1040, y: 260, summary: '用时间序列、日志和拓扑推断故障前兆。', tech: ['整合温度、流量、压差、功率、链路错误、GPU Xid、ECC和作业失败率。', '模型可用于异常检测、根因定位、预测性维护和能耗优化。'], upstream: ['OpenTelemetry', 'Redfish', 'SNMP', 'GPU exporter'], downstream: ['告警收敛', '自动工单', '调度策略'], drivers: ['人工排障跟不上万卡集群复杂度。'], market: ['AIOps平台、日志时序数据库和根因分析服务增长。'], companies: ['Datadog', 'Splunk', 'Grafana Labs', '云厂商SRE平台'], risks: ['误报漏报', '黑盒决策'] }),
      node({ id: 'automation', label: '工单 / 自动控制 / SOP', kind: 'integration', x: 1480, y: 260, summary: '把分析结果转化为可审计的运维动作。', tech: ['自动化动作包括限功率、迁移任务、隔离机柜、切换泵组、生成工单和通知备件。', '高风险动作需要人审、回滚和审计。'], upstream: ['AIOps', 'DCIM', '调度平台'], downstream: ['SRE团队', '客户SLA', '备件管理'], drivers: ['多园区运营和无人值守趋势。'], market: ['运维自动化、ITSM集成和托管SRE服务增长。'], companies: ['ServiceNow', 'PagerDuty', '云厂商运维团队'], risks: ['误操作', '权限边界', '安全攻击'] }),
      node({ id: 'energy-sla', label: '能耗优化 / SLA运营', kind: 'demand', x: 1840, y: 260, summary: '把运维数据转化为成本优势和客户承诺。', tech: ['按任务、租户和机柜分析能耗，结合电价和冷却效率优化调度。', 'SLA指标覆盖可用性、GPU健康、网络性能和交付时间。'], upstream: ['计量数据', '调度系统', '客户合同'], downstream: ['GPU云收入', '续约', '审计报告'], drivers: ['电费和SLA罚款影响利润。'], market: ['能源管理、SLA报告、碳披露和客户门户需求提升。'], companies: ['AWS', 'Azure', 'CoreWeave', '阿里云'], risks: ['指标口径争议', '客户审计压力'] })
    ],
    edges: [['bms-scada', 'dcim-capacity'], ['dcim-capacity', 'telemetry-aiops'], ['telemetry-aiops', 'automation'], ['automation', 'energy-sla']]
  };

  [
    'l2-factory',
    'l2-construction',
    'l2-liquid',
    'l2-thermal',
    'l2-rackpower',
    'l2-ops',
    'l2-commissioning'
  ].forEach(function (key) {
    DETAIL_ALIASES[key] = 'l2-factory';
  });
})();
