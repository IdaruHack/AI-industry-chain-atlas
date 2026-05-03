(function () {
  const layerColors = {
    1: '#ff6b35',
    2: '#ff9f1c',
    3: '#00d4ff',
    4: '#9d4edd',
    5: '#ff3355',
    6: '#00ff88',
    7: '#ffd700'
  };

  const LAYERS = [
    {
      id: 1,
      color: layerColors[1],
      title: '能源与电力基础设施',
      en: 'ENERGY & POWER INFRASTRUCTURE',
      tags: ['电力硬约束', 'HVDC', '绿电PPA'],
      overview: 'AI算力的第一性约束是电力。训练和推理集群把数据中心推向工业级连续负载，选址、并网、变压器、储能、冷却水和绿电匹配共同决定GPU能否形成可计费算力。',
      nodes: [
        { key: 'l1-power', icon: '⚡', name: '电网接入 / 变压器', sub: 'Grid Interconnect · Transformer', badge: 'red' },
        { key: 'l1-nuclear', icon: '⚛️', name: '核电 / SMR', sub: 'Nuclear · Small Modular Reactor', badge: 'green' },
        { key: 'l1-renewables', icon: '☀️', name: '风光绿电 / PPA', sub: 'Solar · Wind · 24/7 CFE', badge: 'green' },
        { key: 'l1-gas', icon: '🔥', name: '燃气调峰', sub: 'Gas Turbine · Peaker', badge: 'yellow' },
        { key: 'l1-hvdc', icon: '🔌', name: 'HVDC / 800V直流', sub: 'High Voltage DC', badge: 'yellow' },
        { key: 'l1-storage', icon: '🔋', name: '储能 / UPS / BESS', sub: 'Battery · Backup Power', badge: 'yellow' },
        { key: 'l1-water', icon: '🧊', name: '水资源 / 余热回收', sub: 'Water · Heat Reuse', badge: 'green' }
      ],
      upstream: ['铀/天然气/多晶硅/稀土/铜铝', '电力设备制造', '地方审批', '碳市场与绿证'],
      downstream: ['AIDC园区选址', '中压/高压接入', '机架供电', '液冷系统', '云算力交付'],
      bottleneck: '大型变压器、并网排队、输电走廊、取水许可和调峰容量会把GPU到货变成闲置资产。AI数据中心先锁电，再建楼，再上柜。'
    },
    {
      id: 2,
      color: layerColors[2],
      title: '数据中心基础设施',
      en: 'DATA CENTER INFRASTRUCTURE',
      tags: ['AI Factory', '液冷主流化', '机架密度'],
      overview: '数据中心把电力、土地、水和设备转化为可部署GPU的物理工厂。AI Factory的核心不是机柜数量，而是机架功率、冷却环路、交付节奏、网络拓扑和运维闭环。',
      nodes: [
        { key: 'l2-factory', icon: '🏭', name: 'AI Factory / 园区', sub: 'Hyperscale DC', badge: 'red' },
        { key: 'l2-construction', icon: '🧱', name: '土建 / EPC / 模块化', sub: 'Shell · MEP · Prefab', badge: 'yellow' },
        { key: 'l2-liquid', icon: '💧', name: '液冷系统', sub: 'Cold Plate · CDU · Immersion', badge: 'red' },
        { key: 'l2-thermal', icon: '🧊', name: '冷站 / HVAC', sub: 'Chiller · Free Cooling', badge: 'green' },
        { key: 'l2-rackpower', icon: '🔌', name: '机柜供电 / PDU', sub: 'Busway · Rack PDU · PSU', badge: 'yellow' },
        { key: 'l2-ops', icon: '🖥️', name: 'DCIM / BMS / AIOps', sub: 'Operations Telemetry', badge: 'green' },
        { key: 'l2-commissioning', icon: '✅', name: '上架验收 / 集群交付', sub: 'Commissioning · Burn-in', badge: 'yellow' }
      ],
      upstream: ['L1电力/水/土地', '机电设备', '冷却设备', '网络接入', 'GPU服务器'],
      downstream: ['GPU集群部署', '云GPU实例', '模型训练/推理', '托管算力'],
      bottleneck: '液冷管路、机电长周期设备、母线容量、冷站冗余、消防规范和运维系统任何一环没准备好，GPU都无法形成稳定算力。'
    },
    {
      id: 3,
      color: layerColors[3],
      title: '网络通信（光通信/光纤/交换）',
      en: 'NETWORKING · OPTICAL COMM · SWITCHING',
      tags: ['800G/1.6T', 'RDMA', 'CPO/LPO'],
      overview: '网络把多卡、多机、多数据中心组成一台巨型计算机。训练侧看低延迟、低丢包、集合通信效率；推理侧看吞吐、东西向流量隔离、KV Cache和RAG存储访问。',
      nodes: [
        { key: 'l3-optics', icon: '🔆', name: '800G/1.6T 光模块', sub: 'Optical Transceiver', badge: 'red' },
        { key: 'l3-laser', icon: '🔬', name: '光芯片 / EML / 硅光', sub: 'InP · Silicon Photonics · TFLN', badge: 'red' },
        { key: 'l3-fiber', icon: '🌐', name: '光纤光缆 / 连接器', sub: 'Fiber · MPO · DCI', badge: 'green' },
        { key: 'l3-switch', icon: '🧠', name: '交换芯片 / SerDes', sub: 'Switch ASIC · PAM4', badge: 'red' },
        { key: 'l3-fabric', icon: '🔀', name: 'IB / RoCE / NVLink', sub: 'GPU Fabric · RDMA', badge: 'red' },
        { key: 'l3-dpu', icon: '🧩', name: 'NIC / DPU / SmartNIC', sub: 'Offload · Isolation', badge: 'yellow' },
        { key: 'l3-dci', icon: '🔄', name: 'ROADM / OXC / DCI', sub: 'Coherent Optical', badge: 'yellow' }
      ],
      upstream: ['III-V激光器', '硅光/DSP', '交换ASIC', '光纤预制棒', 'NIC/DPU'],
      downstream: ['GPU Scale-out', '云骨干网', '分布式训练', '推理流量', 'RAG存储访问'],
      bottleneck: '光模块短缺只是表象，真正难点是交换芯片、NIC、光链路、拓扑、NCCL/RDMA协议栈和调度系统一起调优。'
    },
    {
      id: 4,
      color: layerColors[4],
      title: '存储与内存',
      en: 'MEMORY & STORAGE',
      tags: ['HBM4', 'CoWoS', 'NVMe'],
      overview: 'HBM、先进封装和高速存储决定GPU能否喂满数据。HBM带宽、CoWoS产能、NVMe并行读写和向量数据库共同约束训练与推理成本。',
      nodes: [
        { key: 'l4-hbm', icon: '🧠', name: 'HBM3E/HBM4', sub: 'High Bandwidth Memory', badge: 'red' },
        { key: 'l4-cowos', icon: '📦', name: 'CoWoS先进封装', sub: '2.5D Packaging', badge: 'red' },
        { key: 'l4-nand', icon: '💾', name: '3D NAND / NVMe SSD', sub: 'PCIe 5.0 Storage', badge: 'green' },
        { key: 'l4-filesystem', icon: '🗄️', name: '并行文件系统', sub: 'Lustre · GPFS · DAOS', badge: 'yellow' }
      ],
      upstream: ['DRAM/NAND晶圆', 'TSV/ABF载板', '控制器芯片', '存储软件'],
      downstream: ['AI GPU', '训练数据湖', 'RAG向量库', '推理KV Cache'],
      bottleneck: 'HBM和CoWoS是AI芯片出货的双重瓶颈，存储侧则由吞吐、元数据性能和数据治理决定训练效率。'
    },
    {
      id: 5,
      color: layerColors[5],
      title: '半导体与AI芯片',
      en: 'SEMICONDUCTORS & AI CHIPS',
      tags: ['GPU', 'ASIC', 'EDA'],
      overview: 'AI芯片层包含GPU、ASIC、互联、EDA、代工、设备和材料。它把算法需求转化为硅片、封装和系统级算力。',
      nodes: [
        { key: 'l5-gpu', icon: '🟢', name: 'NVIDIA/AMD GPU', sub: 'Training & Inference GPU', badge: 'red' },
        { key: 'l5-asic', icon: '🔵', name: 'TPU/Trainium/ASIC', sub: 'Custom AI Silicon', badge: 'green' },
        { key: 'l5-ascend', icon: '🏠', name: '国产AI芯片', sub: 'Ascend · Cambricon', badge: 'yellow' },
        { key: 'l5-foundry', icon: '🏭', name: '晶圆代工', sub: 'TSMC · Samsung · SMIC', badge: 'red' },
        { key: 'l5-eda', icon: '⚙️', name: 'EDA / IP核', sub: 'Design Tools', badge: 'yellow' }
      ],
      upstream: ['EDA/IP', 'EUV/设备', '先进制程', 'HBM/封装'],
      downstream: ['云算力', '边缘推理', '模型训练', '机器人/汽车'],
      bottleneck: '先进制程、HBM、CoWoS和出口管制共同定义AI芯片供给上限。'
    },
    {
      id: 6,
      color: layerColors[6],
      title: '云计算与AI基础平台',
      en: 'CLOUD & AI PLATFORM',
      tags: ['GPU Cloud', 'MaaS', 'Inference'],
      overview: '云平台把底层算力包装成可购买、可调度、可计费的训练和推理能力，核心是GPU实例、推理引擎、MLOps、向量数据库和安全隔离。',
      nodes: [
        { key: 'l6-cloud', icon: '☁️', name: 'AWS/Azure/GCP', sub: 'Hyperscaler Cloud', badge: 'red' },
        { key: 'l6-gpucloud', icon: '🚀', name: 'AI-native GPU Cloud', sub: 'CoreWeave · Lambda', badge: 'green' },
        { key: 'l6-serving', icon: '⚡', name: '推理引擎', sub: 'vLLM · SGLang · TRT-LLM', badge: 'green' },
        { key: 'l6-framework', icon: '🧩', name: '训练框架', sub: 'PyTorch · JAX · DeepSpeed', badge: 'green' },
        { key: 'l6-rag', icon: '🗄️', name: '向量数据库 / RAG', sub: 'Milvus · Pinecone', badge: 'yellow' }
      ],
      upstream: ['GPU/网络/存储', '数据中心', '调度系统', '安全合规'],
      downstream: ['模型API', '企业应用', 'Agent平台', '开发者生态'],
      bottleneck: 'GPU租赁向token定价迁移，推理成本下降会重塑云平台利润结构。'
    },
    {
      id: 7,
      color: layerColors[7],
      title: 'AI大模型与应用',
      en: 'FOUNDATION MODELS & APPLICATIONS',
      tags: ['Foundation Model', 'Agent', 'Multimodal'],
      overview: '模型和应用层把算力转化为产品价值。核心变量是模型能力、推理成本、工具调用、行业数据、交付方式和合规边界。',
      nodes: [
        { key: 'l7-frontier', icon: '🤖', name: '前沿闭源模型', sub: 'OpenAI · Anthropic · Google', badge: 'red' },
        { key: 'l7-opensource', icon: '🌍', name: '开源模型', sub: 'DeepSeek · Qwen · Llama', badge: 'green' },
        { key: 'l7-agent', icon: '🤝', name: 'Agent框架 / 工具调用', sub: 'MCP · LangGraph · AutoGen', badge: 'red' },
        { key: 'l7-multimodal', icon: '🎬', name: '多模态生成', sub: 'Video · Image · Voice', badge: 'yellow' },
        { key: 'l7-enterprise', icon: '🏢', name: '行业应用', sub: 'Finance · Coding · Medicine', badge: 'green' }
      ],
      upstream: ['云算力', '训练数据', '对齐工程', '工具生态'],
      downstream: ['C端订阅', 'B端API', '行业SaaS', '自动化工作流'],
      bottleneck: '应用层的爆发由模型能力、单位token成本、企业数据接入和可控Agent执行共同触发。'
    }
  ];

  const detailGraphs = {
    'l1-power': {
      title: 'L1 电力基础设施全景图',
      subtitle: '从一次能源、电网设备、园区供配电到AI机架负载的完整链路',
      thesis: 'AI算力扩张正在把电力设备从传统周期品推向供给紧张的成长瓶颈。最容易暴涨的不是单一发电资产，而是变压器、开关柜、HVDC、电力电子、储能、PPA和可调度容量。',
      color: layerColors[1],
      width: 2400,
      height: 1500,
      lanes: ['资源与电源', '电网与设备', '园区供配电', 'AI负载与市场'],
      nodes: [
        {
          id: 'uranium',
          label: '铀矿 / 核燃料',
          kind: 'resource',
          x: 80,
          y: 150,
          summary: '核电上游资源，决定长期基荷电力的燃料安全。',
          tech: ['天然铀开采后经转化、浓缩、燃料组件制造进入反应堆。', '燃料组件需要锆合金包壳、芯块烧结、核级质保和长期追溯。', '核电燃料成本占发电总成本低，优势是价格波动对度电影响小。'],
          upstream: ['铀矿权益', '转化/浓缩能力', '锆合金材料'],
          downstream: ['大型核电', 'SMR', '长期PPA'],
          drivers: ['AI数据中心需要高容量因子低碳基荷。', '云厂商碳中和目标要求24/7无碳电力。'],
          market: ['铀资源、燃料服务和核级设备受益于核电重启预期。', '爆发条件是核电许可加速、SMR首堆验证和PPA签约落地。'],
          companies: ['Cameco', 'Orano', '中核集团', '中国广核'],
          risks: ['核许可周期长', '燃料供应地缘政治', '公众接受度']
        },
        {
          id: 'gas',
          label: '天然气 / LNG',
          kind: 'resource',
          x: 80,
          y: 470,
          summary: '短中期最现实的可调度增量电源燃料。',
          tech: ['天然气 / LNG（Liquefied Natural Gas，液化天然气）：通过冷却至-162°C将天然气液化为便于运输和储存的低温液体，LNG接收站再气化后送入管网。', '联合循环燃机通过燃气轮机和蒸汽轮机两级发电提升效率。', '调峰价值来自快速爬坡、黑启动和风光波动补偿。', '燃气供应要看管网容量、LNG接收站、长协价格和环保许可。'],
          upstream: ['气田/LNG长协', '管网输配', 'LNG接收站'],
          downstream: ['燃气电站', '园区自备电', '电网调峰'],
          drivers: ['数据中心建设周期快于核电，燃气可作为过渡电源。', '风光比例提高后需要可调度容量兜底。'],
          market: ['重型燃机、余热锅炉、燃机运维和气电EPC存在需求上行。', '触发条件是电网接入不足、数据中心园区自备电政策放开。'],
          companies: ['GE Vernova', 'Siemens Energy', 'Mitsubishi Power', '新奥能源'],
          risks: ['天然气价格波动', '碳排约束', '燃机核心热端供应集中']
        },
        {
          id: 'silicon',
          label: '多晶硅 / 稀土 / 铜铝',
          kind: 'resource',
          x: 80,
          y: 790,
          summary: '风光、电网、HVDC和母线系统共同依赖的大宗材料。',
          tech: ['光伏依赖工业硅、多晶硅、银浆、玻璃和逆变器。', '风电依赖稀土永磁、叶片材料、轴承和海缆。', '高压供配电和母线槽对铜铝需求大，HVDC高电压可降低铜耗。'],
          upstream: ['矿产资源', '冶炼加工', '高纯材料'],
          downstream: ['光伏组件', '风机', '变压器', '母线槽'],
          drivers: ['绿电PPA、数据中心用电增长、电网扩容三重需求叠加。'],
          market: ['高端电磁线、铜母排、海缆、稀土永磁可能出现结构性增长。', '暴涨条件是数据中心集群集中并网和海上风电交付高峰叠加。'],
          companies: ['隆基绿能', '通威股份', '金风科技', '中天科技', '洛阳钼业'],
          risks: ['大宗价格周期', '出口管制', '产能过剩与短缺并存']
        },
        {
          id: 'nuclear',
          label: '核电 / SMR',
          kind: 'power',
          x: 430,
          y: 140,
          summary: '高容量因子、低碳、适合AI长期负载的基荷电源。',
          tech: ['SMR（Small Modular Reactor，小型模块化反应堆）：单堆容量通常<300MWe，工厂预制模块后现场组装，建设周期短于大型核电，适合数据中心就近布置。', '大型核电依赖核岛（反应堆压力容器RPV、蒸汽发生器SG、主泵RCP）和常规岛（汽轮机、发电机、冷凝器），核级设备需ASME NQA-1或RCC-M质保认证，供应商准入门槛极高。', 'SMR通过模块化反应堆缩短现场建设，但首堆许可和安全验证复杂。SMR需解决学习曲线问题：首堆成本通常比常规核电更高，只有批量生产（~10+台同一设计）才可能通过工厂规模效应降本至$3000-4000/kW。', 'AI园区可通过物理PPA、虚拟PPA或同区域电网消纳锁定核电属性。物理PPA要求园区与核电站有直接输电线路；虚拟PPA不要求物理连接但碳属性归买方。', '第四代反应堆路线多样性：熔盐堆（MSR）燃料溶于氟化盐中常压运行~700°C安全性高；铅冷快堆（LFR）铅铋冷却沸点1740°C，俄罗斯BREST-OD-300在建。'],
          upstream: ['核燃料', '反应堆设备', '核级仪控', '核岛EPC'],
          downstream: ['Hyperscaler长期PPA', '低碳电力审计', '园区基荷'],
          drivers: ['24/7无碳电力目标', 'GPU集群稳定满负载运行', '电力成为AI扩张硬约束'],
          market: ['2025年全球核电装机~370GWe，SMR市场预估2030年$60亿、2035年$250-400亿（IEA/IEEE综合）。核级泵阀、压力容器、蒸汽发生器、DCS和SMR开发商关注度在AI资本推动下急剧上升。', '2030年前后若SMR首批商业项目落地，配套供应链可能重估。核心关注：NRC认证进度、首堆成本数据、Google/Microsoft/Amazon SMR PPA执行结果。', '2024-2025年已有超过20个AI+核电合作意向宣布，但实际签署PPA并推进许可的<5个。从宣布到发电通常需要8-12年（大型）或4-6年（SMR），存在巨大承诺-交付时间差。'],
          companies: ['Constellation', 'Kairos Power', 'X-energy', '中国核电', '国家电投'],
          article: [
            {
              title: '全球核电视角：AI数据中心正在改变核电行业的客户结构和商业模式',
              body: '传统核电客户以公用事业公司为主，签长期售电协议。2024-2026年，Microsoft与Constellation签署20年协议重启Three Mile Island Unit 1（~835MWe），Google与Kairos Power签约7座SMR（~500MWe总计），Amazon收购Talen Energy核电数据中心园区（~960MWe）。这些交易标志着Hyperscaler成为核电的新增需求方。与传统PPA不同，AI客户愿意为24/7无碳电力支付溢价（约$60-80/MWh vs风光PPA的$20-40/MWh），并可接受与核电绑定选址园区，从根本上改变了核电项目的融资模型。'
            },
            {
              title: '中国市场：华龙一号批量化与SMR进展',
              body: '中国是全球核电建设速度最快的国家，2025年在建机组约28台，占全球在建的~45%，单台华龙一号建设周期已压缩至56-60个月（相较法国EPR的~150个月）。中核集团"玲龙一号"（ACP100，~125MWe）是全球首个陆上商用SMR，2026年投入运行。但中国市场核电主要用于电网基荷，AI数据中心专属核电PPA在国内尚未出现——主要因为电网调度体制和电力市场化程度限制。'
            },
            {
              title: '技术路线图：从Gen III到SMR和Gen IV快堆',
              body: '当前全球主力是Gen III/III+压水堆（AP1000、EPR、华龙一号、VVER-1200），单堆功率1000-1700MWe，设计寿命60年。SMR路线分三类：（1）轻水SMR（NuScale VOYGR-6、GE Hitachi BWRX-300），技术继承性最强，NRC认证最接近完成；（2）高温气冷堆（X-energy Xe-100），出口温度~750°C可提供工业热；（3）钠冷快堆（Natrium/TerraPower），燃料增殖可提高铀利用率。对AI数据中心而言，轻水SMR是中期最现实的选择。'
            }
          ],
          table: {
            title: '核电路线对比：大型核电 vs SMR vs 钠冷快堆',
            headers: ['参数', '大型核电（Gen III+）', '轻水SMR', '钠冷快堆（Gen IV）'],
            rows: [
              ['单堆功率', '1000-1700MWe', '50-300MWe', '300-800MWe'],
              ['建设周期', '7-12年（中国56个月）', '4-5年（预估）', '>10年（商品化2035+）'],
              ['燃料', '低浓缩铀（3-5%）', '低浓缩铀（<20%）', '贫铀/钚循环'],
              ['AI适用', '联合园区较难（电网级）', '适合就近部署', '长期可行2035+'],
              ['许可状态', '成熟（全球多国）', 'NRC/CNSC审核中', '实验堆阶段'],
              ['投资门槛', '$80-150亿/台', '$10-30亿/台', '极高']
            ]
          },
          risks: ['审批周期10年以上：即使AI客户愿意支付溢价，NRC许可+SMR设计认证+厂址许可+建造许可+运营许可全流程通常需要8-12年，与数据中心1-2年的投建节奏严重不匹配。', '首堆成本不确定：NuScale VOYGR当年宣称$58/MWh LCOE，2023年上调至$89/MWh后客户退出项目终止。SMR出厂价在未批量生产前可能比大型核电贵2-3倍，AI客户PPA价格可能远高于风光+BESS方案。', '安全监管严格：核电站需要军用级网络安全防护（NRC RG 5.71）、抗震设计（SSE）、严重事故管理指南和疏散规划区（EPZ一般10英里），AI园区选址受限。']
        },
        {
          id: 'renewables',
          label: '风光绿电 / PPA',
          kind: 'power',
          x: 430,
          y: 410,
          summary: '低碳电力主力来源，但必须配储能和调峰。',
          tech: ['PPA（Power Purchase Agreement，电力购买协议）：数据中心与发电商签订的长期购电合同（通常10-20年），物理PPA直接交付电力，虚拟PPA（VPPA）以金融结算锁定绿电属性，两种都需配套绿证系统完成碳属性归属。', 'CFE（Carbon-Free Energy，无碳能源）：24/7 CFE要求每小时级别的绿电匹配而非年度总量抵消，需要小时级绿证+储能+调度协同。Google在2024年实现全球~67% CFE。', 'PPA定价结构：固定价格PPA（fixed-price适用于银行融资项目）vs市场对冲PPA（merchant hedge适用于成熟市场）vs混合（固定+通胀调整常见于美国）。AI数据中心通常偏好长期固定价格PPA以稳定电力成本。', '24/7 CFE技术实现：需要高精度风光预测（时间分辨率15分钟-1小时）+BESS充放电调度+区域市场绿证小时级匹配+备用容量（燃气或水电）填补缺口。典型方案中风光~70%、储能~20%、调峰~10%可实现~90% CFE覆盖。', '构网型逆变器（grid-forming inverter）可在弱电网条件下自主建立电压和频率，比传统的跟网型逆变器更适合AI园区微电网场景。'],
          upstream: ['光伏组件', '风机', '逆变器', '储能'],
          downstream: ['数据中心绿电采购', '碳披露', '电力交易'],
          drivers: ['云厂商ESG目标', 'AI客户要求低碳算力', '可再生能源度电成本下降'],
          market: ['2025年全球绿电PPA签约量预计突破80GW（BNEF），其中AI数据中心占比~20%。绿电运营商、逆变器、储能系统和绿证交易平台持续受益。', '24/7 CFE产品化是爆发点：小时级绿证交易平台、园区源网荷储一体化方案商和碳数据SaaS供应商将随政策推动高增。预计2028年全球绿电交易市场总量超$500亿。', '组件和风机供给宽裕，PPA/PCS/储能/EMS环节价值更高。逆变器环节随构网型需求升级，单台价值量提升约30%。'],
          companies: ['NextEra', 'Ørsted', '隆基绿能', '阳光电源', '金风科技'],
          article: [
            {
              title: '全球风光格局与AI数据中心的绿电采购浪潮',
              body: '2025年全球可再生能源装机突破~6000GW（IRENA统计），其中风光占比~45%。美国IRA法案和中国沙戈荒大基地推动大型风光项目经济性持续提升。AI数据中心成为绿电需求的新增量——2024年全球Hyperscaler绿电采购约70GW（BNEF数据创年度纪录），其中Google/Microsoft/Amazon三家占比>50%。Microsoft承诺2025年100%使用绿电，Google目标2030年24/7 CFE。C&I（商业与工业）PPA约占总PPA签约量的40%并持续上升，AI数据中心在其中占比增长最快。'
            },
            {
              title: '中国风光产业链优势与AI数据中心绿电匹配',
              body: '中国拥有全球最完整的光伏产业链（多晶硅>80%全球产能、组件>75%全球出货），风电整机国产化率>95%，2025年风光LCOE已降至$0.015-0.030/kWh，是全球最低水平。但AI数据中心取得绿电面临三大挑战：（1）电网调度权不在用户——绿电交易市场仍在建设，省间交易壁垒高；（2）园区配储成本——24/7绿电需要4-8小时储能配套，增加$0.02-0.04/kWh成本；（3）绿证认可标准——I-REC和GEC之间的国际互认仍未完全打通，云厂商跨国碳披露难统一。'
            },
            {
              title: '供给-需求周期分析：风光产能过剩但优质PPA依然竞争激烈',
              body: '全球光伏组件产能已超1000GW（2025年末），行业产能利用率仅~60%，组件价格从2023年$0.20/W降至2025年$0.08-0.10/W。这看似对买方有利，但优质PPA（高容量因子厂址+已并网+绿证清晰）仍然抢手。原因：（1）并网排队——美国风光项目平均并网等待3-5年，ERCOT/PJM等市场积压申请超1000GW；（2）PPA溢价——AI数据中心愿意为可调度+24/7属性支付溢价，推动PPA价格从$20-30/MWh回升至$35-55/MWh（2024-2025年）；（3）NIMBY效应——风光项目选址许可难度持续加大。廉价组件不等于廉价绿电PPA，通道和时域匹配才是稀缺资源。'
            }
          ],
          table: {
            title: 'AI数据中心绿电获取方式对比',
            headers: ['方式', '机制', '24/7匹配', '成本溢价', '适用场景'],
            rows: [
              ['物理PPA', '直接购电+输电', '高（需配储能）', '$35-55/MWh', '园区附近大型风光项目'],
              ['虚拟PPA', '金融结算锁定绿电', '中（需小时级REC）', '$10-25/MWh溢价', '跨区域多项目组合'],
              ['绿证REC/EAC', '单独购买证书', '低（年度抵消）', '$5-15/MWh', '合规披露最低成本'],
              ['园区源网荷储', '自建风光+储能微网', '很高', '$55-80/MWh', '政策许可+电力紧张区域']
            ]
          },
          risks: ['出力波动：风光出力与AI负载存在时域不匹配——光伏中午峰值但AI训练全天满载，需BESS+调峰填补。若储能配置不足CFE覆盖率可能仅40-60%。', '弃风弃光：中国三北地区弃风率5-10%，若数据中心选址远离负荷中心绿电送出受限。云厂商签物理PPA需同步关注输电通道可用性。', '并网消纳限制：美国风光项目并网排队平均3-5年，SPP/MISO等市场挤塞严重，推迟AI园区绿电PPA实际交付时间。']
        },
        {
          id: 'gt',
          label: '燃气轮机电站',
          kind: 'power',
          x: 430,
          y: 680,
          summary: 'AI数据中心最快可部署的调峰和过渡电源之一。',
          tech: ['重型燃机核心是压气机、燃烧室、透平叶片和热障涂层。', '联合循环加入余热锅炉和蒸汽轮机，效率可超过60%。', '可与BESS组成微电网，承担黑启动、备用和峰值负载。'],
          upstream: ['天然气', '燃机热端部件', '余热锅炉', '脱硝系统'],
          downstream: ['园区自备电', '调峰服务', '备用电源'],
          drivers: ['AI园区建设快，电网扩容慢。', '风光并网后对可调度容量需求上升。'],
          market: ['燃机订单、HRSG、燃机维保、园区综合能源项目有弹性。', '暴涨触发条件是电力审批慢于数据中心投建，云厂商转向自建电源。'],
          companies: ['GE Vernova', 'Siemens Energy', 'Mitsubishi Power', '华电集团'],
          risks: ['碳排放', '燃气供应', '设备交期']
        },
        {
          id: 'transformer',
          label: '大型变压器',
          kind: 'equipment',
          x: 810,
          y: 180,
          summary: '电网扩容和数据中心接入的长周期瓶颈设备。',
          tech: ['核心部件包括硅钢片铁芯、铜/铝绕组、绝缘油、套管、分接开关和冷却系统。', '高压大型变压器需要定制设计、型式试验、运输路线和现场安装。', 'AI园区通常需要高压站和多级变压，任何一级交期延误都会影响上柜。', '变压器类型：干式变压器（树脂浇注，适合楼内配电，防火但容量受限）vs 油浸式变压器（绝缘油冷却，适合户外变电站，单台容量可达1000MVA+）。升压变压器将发电机电压升至220kV/500kV外送；降压变压器从高压降至中压（10-35kV）再降至低压（400V/480V）供机柜使用。', '铁芯材料：取向硅钢（晶粒定向轧制，磁导率高、铁损低，占全球变压器铁芯95%以上）vs 非晶合金（铁损仅为取向硅钢的1/3~1/5，节能显著但磁饱和密度低、制造尺寸受限、噪声略大），AI数据中心负荷率高，非晶合金变压器的节能优势可更快回收成本。', '冷却方式ONAN（油浸自冷）→ ONAF（油浸风冷）→ OFAF（强迫油循环风冷）→ ODFW（强迫导向油水冷），功率越大冷却越复杂。AI机架连续高负载下绕组热点温度控制直接影响变压器寿命和绝缘老化速度。', '交叉参考：变压器下游接入开关柜/GIS设备（见本图"开关柜/GIS/保护"节点），中压经HVDC整流后为机柜供电（见本图"800V HVDC/直流母线"节点）。变压器选型直接影响园区供配电架构和工程交期。'],
          upstream: ['取向硅钢', '电磁线', '绝缘材料', '套管/分接开关'],
          downstream: ['高压接入', '园区变电站', '数据中心配电'],
          drivers: ['美国和全球电网老化叠加数据中心新增负载。', '新能源并网和AI园区同时抢占变压器产能。'],
          article: [
            {
              title: '大型变压器：AI和电网的双重供给瓶颈',
              body: '全球大型变压器（>=100MVA）自2022年起进入严重供不应求。驱动因素：电网老化替换+新能源并网+AI数据中心新增负载。供给端约束：（1）取向硅钢全球产能仅~300万吨/年，扩产周期2-3年；（2）Hitachi Energy/Siemens Energy/特变电工交期已从8-12个月延至24-36个月。AI园区从签约到通电的时间被变压器严重制约。'
            },
            {
              title: '中国变压器产业链与贸易壁垒',
              body: '中国占全球变压器产量~40%，特变电工/中国西电/许继电气具备完整制造能力。但进入海外市场受限：美国25%关税+DOE认证周期长，欧盟IEC认证+运输成本高。结果：美国市场严重依赖Hitachi/Siemens，交期和价格居高不下。中国厂商在东南亚和中东市场份额快速提升。'
            },
            {
              title: '非晶合金变压器和模块化变电站',
              body: '非晶合金变压器铁损降70-80%，AI数据中心高负载率下1-2年可回收溢价。但非晶带材宽度限制（<220mm）制约大型变压器制造。模块化预制变电站（E-House）将主变+GIS+中压柜集成在集装箱内预装测试，现场仅需吊装+接电，缩短施工3-6个月。'
            }
          ],
          table: {
            title: '大型变压器供给紧张关键指标',
            headers: ['参数', '2021年（正常）', '2024-2025年', '2026-2027年'],
            rows: [
              ['交期（大型变压器）', '8-12个月', '24-36个月', '20-30个月'],
              ['取向硅钢价格（$/吨）', '~$3,000', '~$5,000-6,000', '~$4,500-5,500'],
              ['AI DC变压器排队占比', '可忽略', '~20%', '~30-40%']
            ]
          },
          market: ['全球大型变压器市场2026年$450亿（含配电$250亿+电力$200亿），AI数据中心贡献增量$30亿+。取向硅钢价格从$3,000涨至$5,000+/吨，推升变压器成本30-40%。', '订单已排至2027-2028年。扩产受限于取向硅钢供应链+重型产能+合格技工稀缺（变压器制造是劳动力密集型）。', '非晶合金变压器在中小容量(<100MVA)渗透率从~5%升至~15%，AI数据中心增速~35%/年。'],
          companies: ['Hitachi Energy', 'Siemens Energy', '特变电工', '许继电气', '中国西电'],
          risks: ['交期2-3年：AI园区从订变压器到通电需24-36个月，远长于GPU采购周期(6-9个月)。先锁变压器再锁GPU，否则GPU到货闲置等电。', '原材料涨价：取向硅钢（成本~30%）+铜（~20%）+变压器油价格波动剧烈。AI客户签变压器采购合同需原材料浮动条款。', '海外认证和运输限制：美国DOE认证周期长且不确定；超大型变压器(>300MVA)需专用运输，运费从$50万涨至$150万+/台。']
        },
        {
          id: 'switchgear',
          label: '开关柜 / GIS / 保护',
          kind: 'equipment',
          x: 810,
          y: 420,
          summary: '电力系统安全切换、隔离、保护和故障清除设备。',
          tech: ['GIS（Gas Insulated Switchgear，气体绝缘开关设备）：将断路器、隔离开关、母线等封闭在SF₆或环保气体中，相比敞开式空气绝缘（AIS）占地面积缩小70-90%，适合城市变电站和数据中心高压入户。', 'SF₆（Sulfur Hexafluoride，六氟化硫）：强温室气体（GWP约23,900倍CO₂），绝缘和灭弧性能极佳，环保法规正在推动向C₄F₇N/CO₂混合气体替代。', 'GIS用SF6或环保气体绝缘，适合高压紧凑场站。', '继电保护负责差动、过流、接地、短路选择性保护。', '数据中心要求保护动作既快又避免误跳，A/B路供电和分区故障隔离设计复杂。'],
          upstream: ['断路器', '互感器', '保护继电器', '绝缘气体'],
          downstream: ['变电站', 'UPS/HVDC', '机房母线'],
          drivers: ['高密度负载使短路电流、谐波和电能质量更难管理。'],
          market: ['中高压开关柜、继保、在线监测和电能质量治理受益。'],
          companies: ['ABB', 'Schneider Electric', 'Eaton', '平高电气', '许继电气'],
          risks: ['误动作影响SLA', '环保气体替代', '本地电气规范差异']
        },
        {
          id: 'hvdc',
          label: '800V HVDC / 直流母线',
          kind: 'equipment',
          x: 810,
          y: 660,
          summary: '高密度AI机架供电架构升级方向。',
          tech: ['中压交流经整流后以高压直流送到机架，再由DC/DC给服务器供电。', '关键器件包括SiC MOSFET、IGBT、LLC/移相全桥、绝缘监测、电弧检测和热插拔保护。', '高电压降低电流，减少铜耗和配电损耗，但安全规范和运维体系需要升级。', 'SiC MOSFET vs IGBT对比：SiC（碳化硅）MOSFET开关频率高（>100kHz）、耐压高（1200V-1700V）、开关损耗极低、高温性能好（可工作在200°C结温），适合高效率DC/DC变换器；IGBT耐压更高（3300V-6500V）、浪涌电流能力强、单位成本低，但在高频下开关损耗远大于SiC。800V母线前级整流通常用IGBT（耐压裕度大），后级DC/DC逐步从Si IGBT转向SiC MOSFET以提升效率。', '800V HVDC架构详解：10kV中压交流经整流变压器降至~1000V交流，经12脉波整流或PWM整流器输出±375V/800V直流母线。母线通过DC/DC变换器（LLC谐振或移相全桥拓扑）降至48V或直接12V/48V供给GPU服务器。相比传统240V/415V交流UPS方案，800V HVDC减少2-3级AC→DC→AC→DC变换，效率从~92%提升至~96-98%，铜耗降低约40%。关键挑战是直流电弧灭弧难度远大于交流（无自然过零点），需要专用直流断路器和电弧检测。', '配电架构演进：传统2N UPS交流方案（AC→整流→电池→逆变→AC→PSU→DC）中间5级变换 → 240V/336V高压直流（AC→整流→DC→DC/DC，减少UPS逆变器级）→ 800V HVDC+机架DC/DC（进一步减少配电损耗，适合50-100kW+高密度机架）。NVIDIA GB200 NVL72整柜功率~120kW，传统AC方案配电损耗约8-12kW，800V HVDC可将损耗降至3-5kW。', '交叉参考：HVDC直流母线接入机柜PDU/母线槽为GPU服务器供电（见本图"母线槽/机柜PDU"节点）。800V HVDC的推广取决于服务器PSU是否支持高压直流输入——详见L2工厂图"母线槽/机柜PDU"和"AI机架负载"节点。'],
          upstream: ['SiC/IGBT', '数字电源控制', '母线槽', '熔断器/断路器'],
          downstream: ['机架PDU', '服务器PSU', 'CDU泵组', '高密度AI机房'],
          drivers: ['机架从10kW走向50-100kW+，传统AC链路损耗和铜耗上升。'],
          article: [
            {
              title: 'HVDC路线之争：中国240V/336V vs 北美800V',
              body: '中国通信和数据中心行业长期采用240V/336V高压直流标准（YD/T 2375），技术成熟产业链完整。但AI高密度机架（50-150kW/柜）需要更高母线电压——800V HVDC将母线提升至±375V（总800V），电流减半铜材节省~40%。北美Open Rack V3标准已采纳800V HVDC。Google/Microsoft/NVIDIA都在推动800V生态，但中国240V存量改造阻力大。中长期趋势是800V在新建AI工厂优先采用，传统DC维持240V。'
            },
            {
              title: 'SiC/GaN电力电子：800V HVDC的使能技术',
              body: '800V架构高效工作的前提是宽禁带半导体渗透。（1）SiC MOSFET（1200V/1700V）开关损耗仅为同规格Si IGBT的~20%，可工作在>100kHz，使DC/DC体积缩小~50%、效率提升2-4%。SiC衬底由Wolfspeed、ST、天岳先进主导，8寸线已投产但良率爬坡中。（2）GaN HEMT（650V）开关频率可达MHz级适合中间总线变换器。全SiC方案当前cost premium约+30% vs Si方案，预计2027-2028年成本打平。'
            },
            {
              title: '中国HVDC供应链与全球竞争',
              body: '中国厂商（中恒电气、科华数据、维谛技术、麦格米特）在240V/336V方案有深厚积累，但在800V生态尚未完全跟进。国际厂商（Vertiv Geist系列、Schneider Galaxy VX）已布局800V。SiC MOSFET国际领先（Wolfspeed、ST、Infineon、ROHM），中国SiC差距约2-3年但扩产更快。800V直流专用断路器全球仅~3-4家批量供货（ABB SACE、Schneider NSX DC），交期12-18个月，是被忽视的供应链瓶颈。'
            }
          ],
          table: {
            title: '数据中心供电架构对比',
            headers: ['参数', '传统2N UPS（AC）', '240V/336V高压直流', '800V HVDC'],
            rows: [
              ['变换级数', 'AC→DC→AC→DC（5级）', 'AC→DC→DC（3级）', 'AC→DC→DC（3级）'],
              ['典型效率', '~92%', '~95%', '~96-98%'],
              ['铜耗', '高（低压大电流）', '中', '低（高压小电流）'],
              ['适用机架功率', '<30kW/柜', '<50kW/柜', '50-150kW+/柜'],
              ['设备成本', '基准', '+10-20%', '+30-50%（当前）'],
              ['运维要求', '传统电工即可', '需直流培训', '需高压直流+专用工具']
            ]
          },
          market: ['全球HVDC数据中心供电市场2024年约$25亿，预计2028年$55亿（CAGR~17%）。HVDC整流柜、智能母线、SiC电力电子器件是核心受益环节。', '爆发条件：NVIDIA/云厂商统一800V生态+OCP规范发布+SiC成本打平AC方案。预计2027-2028年为关键转折点。', '中国240V HVDC存量市场约$8-10亿/年，800V新建市场启动中。直流断路器全球仅3-4家批量供货，交期12-18个月。'],
          companies: ['ABB', 'Schneider Electric', 'Eaton', 'Vertiv', 'Delta', '麦格米特'],
          risks: ['标准碎片化：OCP 800V规范、IEC标准和240V国标三者不统一。若不同云厂选择不同电压等级（±375V vs 400V），供应链规模效应难以释放。', '高压直流安全：DC电弧无自然过零点，能量是同电流AC的~5倍。需要专用直流断路器+电弧检测传感器+运维高压直流培训。2025年已有多起数据中心高压直流施工安全事故。', '生态兼容：服务器PSU需支持800V直流输入，当前支持240V输入的PSU较成熟，800V输入PSU仅Vicor/Flex等少数厂商量产，若PSU生态不完善方案无法落地。']
        },
        {
          id: 'bess',
          label: 'BESS / UPS / STS',
          kind: 'equipment',
          x: 810,
          y: 900,
          summary: '训练和推理服务不断电的最后防线。',
          tech: ['UPS（Uninterruptible Power Supply，不间断电源）：电池+逆变器提供毫秒级切换，保障GPU在电网波动时不掉电。', 'BESS（Battery Energy Storage System，电池储能系统）：大容量电池阵列提供分钟到小时级备用和调峰，核心组件包括电芯+PCS+BMS+EMS+消防。', 'PCS（Power Conversion System，储能变流器）：连接电池和电网/母线，完成AC↔DC双向变换。', 'BMS（Battery Management System，电池管理系统）：监测每节电芯电压/温度/SOC/SOH，保障安全均衡。', 'EMS（Energy Management System，能量管理系统）：根据电价/负载/备用策略优化充放电时序。', 'STS（Static Transfer Switch，静态转换开关）：两路电源之间的毫秒级无间断切换，确保A/B路故障时负载不降级。', 'UPS提供毫秒级切换，BESS提供分钟到小时级备用和调峰。', '关键系统包括电芯、BMS、PCS、EMS、STS、消防和热失控监测。', 'AI训练需要保护checkpoint，推理服务需要满足SLA。'],
          upstream: ['LFP电芯', 'PCS', 'BMS', '消防系统'],
          downstream: ['A/B路供电', '需求响应', '峰谷套利', '灾备电源'],
          drivers: ['电网波动和高价值GPU负载要求更强备用能力。', '储能可同时参与电力市场和园区安全。'],
          article: [
            {
              title: 'UPS vs BESS：AI数据中心备用电源架构的范式转变',
              body: '传统数据中心采用2N UPS + 铅酸电池（或锂电）提供~5-15分钟备用+柴油发电机（~24-48小时）。AI数据中心正在推动范式转变：（1）机架功率从10kW走向50-150kW，UPS需要对应扩容，铅酸电池体积和重量无法满足——锂电（LFP）渗透率从2020年<10%升至2025年~60%+。（2）BESS作为MW级储能系统不仅能提供备用（>30分钟），还能参与电力市场（峰谷套利、需求响应、频率调节），部分抵消建设成本。典型方案演变：纯UPS→UPS+电池柜→锂电UPS+BESS混合系统→810kV HVDC+BESS集成。关键区别：UPS聚焦毫秒级切换和秒级备用（保护checkpoint写入），BESS聚焦分钟到小时级备用和交易优化。'
            },
            {
              title: '全球BESS供应链：中国主导与AI数据中心增量需求',
              body: '中国是全球BESS供应链中心——CATL/比亚迪/亿纬锂能/国轩高科占全球储能电芯出货~80%+。LFP电芯价格从2023年$130/kWh降至2025年$70-80/kWh（BNEF数据），推动BESS系统成本从$350/kWh降到$200-250/kWh。AI数据中心BESS需要高倍率（>1C）电芯支持快速响应——传统电力储能普遍0.5C，数据中心要求2C-4C倍率，电芯成本和温控要求更高。Tesla Megapack（~3.9MWh/单元）在北美AI数据中心渗透率高，但在中国受到本地品牌（CATL EnerX、比亚迪MC Cube）竞争。全球BESS集成环节毛利约15-20%，PCS环节毛利25-35%，BMS/EMS约40-55%。AI数据中心BESS的附加要求包括：并网认证（UL 9540/IEC 62933）、本地消防规范（NFPA 855/GB 51048）和UL 9540A热失控测试。'
            },
            {
              title: 'STS和ATS：容易被忽视的供电切换设备',
              body: 'STS（Static Transfer Switch，静态转换开关）和ATS（Automatic Transfer Switch，自动转换开关）保证AB两路电源之间的不间断切换。STS基于晶闸管（SCR）实现半周波（~4-8ms）切换，是双路UPS供电的关键设备；ATS基于继电器机械切换，切换时间~50-200ms，只允许非关键负载。AI数据中心的挑战：（1）GPU PSU的保持时间（hold-up time）通常在10-20ms，STS切换必须在此时间内完成，否则GPU复位；（2）整柜功率120kW+场景，STS额定电流从~600A向1600A以上升级，选择性和散热设计复杂；（3）STS旁路维护和冗余设计容易被忽视——bimetal热疲劳和晶闸管浪涌能力是STS长时间满负载下的失效模式。'
            }
          ],
          table: {
            title: '数据中心备用电源方案对比',
            headers: ['方案', '切换时间', '备用时长', '电网互动', '成本（$/kW）', '适用场景'],
            rows: [
              ['双变换UPS+铅酸', '0ms（在线式）', '5-15分钟', '无', '$500-800', '传统小中型DC'],
              ['双变换UPS+锂电', '0ms', '5-30分钟', '有限', '$600-1000', 'AI单柜/排级'],
              ['锂电UPS+BESS混合', '0ms（UPS）+秒级（BESS）', '30分钟-4小时', '可参与电力市场', '$800-1500', 'AI Factory园区级'],
              ['HVDC+集中式BESS', '0ms（DC/DC）', '1-8小时', '强（VPP+需求响应）', '$1000-2000', '超大规模AI园区（>100MW）']
            ]
          },
          market: ['AI数据中心BESS市场2025年预估$30-50亿，年增速30%+（GTM Research）。高倍率UPS电池、PCS、STS、消防系统和EMS是核心受益环节。AI数据中心BESS的毛利率显著高于电力储能（数据中心25-35% vs 电力15-20%）。', '备用容量被交易透支是最大运营风险：AI数据中心BESS参与电力市场（峰谷套利或需求响应）可获得年收入$50-100/kW，但可能在实际电网故障时BESS SOC不足、无法提供承诺备用。行业正在形成"保底容量"策略——固定20-30% SOC不参与交易。', 'STS和自动切换开关市场受益于双路供电要求，全球数据中心STS市场约$5-8亿（2025年），AI占比快速提升至30%+。核心壁垒在于大电流晶闸管模块和浪涌保护设计。'],
          companies: ['CATL', '比亚迪', 'Tesla Megapack', 'Eaton', 'Vertiv', '科华数据'],
          risks: ['热失控：高倍率(2-4C)充放电下LFP电芯温升加快，若BMS散热设计不足或环境温度超标（>45°C），热失控概率上升。NFPA 855要求每50kWh储能增加防火间距或自动灭火系统，增加数据中心用地成本。', '备用容量被交易透支：BESS参与峰谷套利可获年收入$50-100/kW，但电网故障时若SOC不足，GPU训练中断损失~$10万+/小时（万卡集群）。行业约束策略正从简单SOC阈值向日前调度+实时风险优化+动态容量预留演进。', '消防认证复杂：液冷+锂电BESS需要NFPA 855（美）、GB 51048（中）双重合规。气体灭火（Novec 1230/FM200 vs IG541）选择影响运维安全。热失控排气中CO/CO₂/H₂浓度监测标准仍在演进中。']
        },
        {
          id: 'microgrid',
          label: '园区微电网 / EMS',
          kind: 'integration',
          x: 1200,
          y: 300,
          summary: '把电源、电网、储能、负载和交易策略统一调度。',
          tech: ['EMS根据电价、负载、储能SOC、备用容量和碳强度优化运行。', '源网荷储一体化需要预测风光出力、GPU负载和故障备用。', '与DCIM打通后可做功率封顶、作业迁移和需求响应。'],
          upstream: ['电源资产', '储能', '电表/传感器', '电力市场接口'],
          downstream: ['数据中心负载', '电力交易', '碳管理'],
          drivers: ['AI负载高价值且可在一定程度上调度。', '电力市场波动提高优化收益。'],
          market: ['园区EMS、虚拟电厂、需求响应聚合商和碳管理软件增长。'],
          companies: ['AutoGrid', 'Schneider', 'Tesla', '华为数字能源', '远景智能'],
          risks: ['策略错误影响SLA', '市场规则变化', 'OT网络安全']
        },
        {
          id: 'ppa',
          label: 'PPA / 绿证 / 碳披露',
          kind: 'market',
          x: 1200,
          y: 620,
          summary: '云厂商把电力采购、碳目标和客户需求连接起来的合同层。',
          tech: ['ESG（Environmental, Social and Governance，环境、社会和治理）：企业可持续性评估框架，云厂商需要通过绿电采购和碳披露满足客户ESG审计要求。', 'Scope 2（范围二排放）：企业外购电力产生的间接碳排放。Scope 3（范围三排放）：供应链上下游的其他间接排放，包括云客户使用AI服务的碳足迹。', '虚拟PPA用金融结算锁定绿电属性，物理PPA直接交付电力。', '24/7 CFE要求小时级匹配，需要电力数据、证书和审计系统。', '客户购买低碳算力时需要Scope 2/3披露证据。'],
          upstream: ['绿电项目', '电力交易所', '证书系统', '碳核算'],
          downstream: ['云客户', '企业ESG', 'AI低碳服务'],
          drivers: ['企业客户要求AI服务低碳化。', '监管和投资人推动碳披露精细化。'],
          article: [
            {
              title: 'PPA市场结构：供方格局与Hyperscaler买方力量',
              body: '全球PPA市场2024年签约量~70GW（BNEF），北美占~45%、欧洲~30%、亚太~20%。卖方构成：独立发电商（IPP如NextEra/Ørsted）~50%、公用事业~30%、金融投资者~20%。买方结构：Hyperscaler（Google/Microsoft/Amazon）占~40%、C&I企业~35%、公用事业~25%。AI数据中心作为新增C&I需求正在改变格局：（1）AI客户合同期限偏向10-15年（传统C&I为5-10年），更接近公用事业级；（2）AI客户更关注CFE质量（24/7小时级匹配）而非单纯绿证；（3）AI客户接受PPA价格溢价（$35-55/MWh vs $20-40/MWh市场平均），推动优质风光项目向AI园区倾斜。'
            },
            {
              title: '绿证与碳披露：从年度抵消到小时级匹配的技术演进',
              body: '传统绿证（REC/GO/I-REC）采用年度匹配原则——全年绿电采购量≥全年用电量即可。但年度匹配无法避免AI数据中心在夜间使用火电，Scope 2的market-based方法允许如此宣称"100%绿电"但实际碳排并未减少。行业正在向小时级匹配演进：Google已启动24/7 CFE hour-matching、M-RETS推出小时级REC、欧盟CBAM要求每小时维度的数据透明度。这需要（1）智能电表按小时/15分钟粒度采集用电数据；（2）绿证发行系统支持小时化核销；（3）碳审计平台（如WattTime、Singularity）提供实时碳强度数据。AI数据中心是小时级碳披露的首批大规模测试场景。'
            },
            {
              title: '低碳算力溢价：ESG驱动的商业模型创新',
              body: 'AI云服务正在将"低碳"从品牌诉求转化为新产品线——Microsoft Azure CarbonOptimized SKU（使用低碳区域调度推理负载）、Google Cloud Carbon Footprint按项目显示碳排放、AWS宣称2025年全球基础设施100%使用绿电。客户侧的ESG压力来自：（1）企业Scope 3中数据/AI服务碳足迹正在成为供应商评估指标；（2）欧盟CSRD（企业可持续性报告指令）要求价值链碳披露，AI服务商必须提供经审计的碳数据；（3）低碳AI溢价通常为5-15%价格上浮，但在算力紧缺市场客户仍愿意接受。核心挑战：碳核算方法尚未统一——GHG Protocol Scope 3计算标准在云服务场景下分歧大（基于时长 vs 基于实例 vs 基于收入），标准统一前碳数据可比性差。'
            }
          ],
          table: {
            title: 'PPA与碳披露综合对比',
            headers: ['维度', '传统年度绿证', '24/7 CFE', '低碳算力SaaS'],
            rows: [
              ['匹配粒度', '年度', '小时级', '实时'],
              ['技术门槛', '低（简单采购+对数）', '高（预测+储能+调度）', '中（碳引擎+API计量）'],
              ['客户感知', '无差别', '可对比真实清洁度', '可做低碳路由调度'],
              ['溢价水平', '$5-15/MWh', '$15-40/MWh', '5-15%算力溢价'],
              ['适用市场', '全球（REC/I-REC/GEC）', '北美+欧洲部分地区', '全球Hyperscaler'],
              ['监管推动', '自愿', 'EU CBAM/CSRD', 'Scope 3审计要求']
            ]
          },
          market: ['全球绿电PPA市场2024年约$250亿（含衍生品），预计2028年$500亿+。绿证交易、碳数据SaaS、小时级计量和低碳算力产品是新增市场。AI数据中心PPA增速最快——2025年AI相关PPA预计占比从~10%升至~25%。', '碳数据SaaS是最大增量：企业Scope 3披露合规需求推动碳管理软件市场从2024年$15亿向2028年$50亿增长（Verdantix预测）。AI数据中心是碳SaaS的核心客户群。', 'Low-carbon SKU算力溢价5-15%（取决于区域电网碳强度和PPA组合），可使云厂商GPU实例毛利提升2-5%。竞争核心在于PPA组合的CFE小时覆盖率差异。'],
          companies: ['Google', 'Microsoft', 'LevelTen Energy', '远景智能', '金风科技'],
          risks: ['证书可信度风险：绿证市场存在重复计算风险（同一MWh绿电被两个买方声称），I-REC和GEC互认不足。若Audit发现碳数据不实，云厂商面临greenwashing诉讼风险。', '跨区交易限制：中国绿证GEC主要覆盖国内，I-REC中国项目已暂停，跨境碳披露依赖于经认可的电网残差因子（residual mix），数据可获得性和时效性差。', '绿色溢价波动：PPA价格受电力市场供需、利率和天然气价格影响——2024年欧洲PPA价格因气价下跌回调15-20%。AI客户签长期PPA需利率对冲和履约信用增级。']
        },
        {
          id: 'rackload',
          label: 'AI机架负载',
          kind: 'demand',
          x: 1610,
          y: 260,
          summary: '电力最终转化为GPU、网络、存储和液冷泵的连续负载。',
          tech: ['TDP（Thermal Design Power，热设计功耗）：芯片在最大负载下的设计散热需求，单位瓦特。GPU TDP从A100的400W到B200的700W再到Rubin的~1000W+，直接驱动液冷渗透。', 'PSU（Power Supply Unit，电源模块）：将机架母线电压（AC 200-480V或DC 240-800V）转换为GPU/CPU/内存所需的低电压（0.8V-12V），效率通常在94-97%（80 PLUS钛金级），高密度机架需要3-6个冗余PSU并行供电。', 'AI机架功率由GPU TDP、CPU、NIC、NVSwitch、风扇/泵和PSU效率共同决定。', '训练负载接近长期满载，推理负载存在峰谷但总量快速增长。', '机架级遥测可支持功率封顶和热管理联动。'],
          upstream: ['HVDC/PDU', '液冷CDU', '网络交换', '服务器PSU'],
          downstream: ['训练作业', '推理API', '云GPU租赁'],
          drivers: ['模型参数、上下文长度、Agent调用和视频生成提高算力需求。'],
          article: [
            {
              title: 'AI机架功率密度演进：从A100到Rubin',
              body: 'GPU TDP迭代：A100(400W)→H100(700W)→B200(1000W)→Rubin(~1200W+)。加NVSwitch/CPU/NIC/冷却泵，单机柜功率从~15kW(A100)→~120kW(B200 NVL72)→~150kW(Rubin)。万卡集群(2.5万GPU)总功率从~10MW→~30MW→~50MW+。8年5倍增长，风冷在>20kW/柜后经济性急剧下降，液冷从可选变必选。'
            },
            {
              title: 'PSU演进与HVDC输入',
              body: 'PSU从1kW→3kW+/单元(OCP ORv3)。80 PLUS从金牌(87%)→钛金+(96%+)，每1%效率提升在百MW级AI工厂年省$50-100万。GaN HEMT取代Si MOSFET使效率+~1.5%、功率密度+~2倍，但GaN PSU当前成本+~50%。800V DC输入PSU仅Vicor/Flex等少数量产。'
            },
            {
              title: '训练vs推理：负载特征差异',
              body: '训练：近乎恒功率(TDP 85-95%)稳态运行，供电/冷却设计相对友好但连续性要求极高(checkpoint保护)。推理：请求驱动的高动态负载(秒级功率波动50-100%)，要求供电暂态响应快+冷却热惯性小。AI Factory需差异化设计两类机柜。'
            }
          ],
          table: {
            title: 'GPU代际与机架功率演进',
            headers: ['GPU', 'TDP', '单柜功率', '冷却方式'],
            rows: [
              ['A100(2020)', '400W', '~15kW', '风冷'],
              ['H100(2022)', '700W', '~25kW', '风冷(上限)'],
              ['B200 NVL72(2024)', '1000W', '~120kW', '液冷强制'],
              ['Rubin(2026)', '1200W', '~150kW', '液冷强制'],
              ['Rubin Ultra(2027-28)', '1500W+', '>200kW', '先进液冷']
            ]
          },
          market: ['AI机架功率8年5倍增长推动服务器PSU市场从$30亿(2024)向$60亿+(2028)扩大。高密度PDU、PSU(80 PLUS钛金+级~$0.08-0.12/W)、VRM和液冷泵持续放量。', 'GaN PSU占比从~5%(2024)升至~30%(2028)，单台PSU价值量提升~50%。', '机架遥测系统从选配变为标配——AI工厂每柜遥测价值~$500-2000。'],
          companies: ['NVIDIA', 'Dell', 'Supermicro', '浪潮信息', '工业富联'],
          risks: ['功率尖峰：训练Job启动时GPU从idle(~200W)瞬时满载(~1000W)，若PSU保持时间和UPS切换时间不匹配，可能导致机柜掉电。需20ms hold-up time+分级启动。', '热点：高密度机柜内流量分配不均致局部过热。单GPU冷板流量低于设计值10%即可使结温升5-8°C触发热降频。需精确歧管控制+CDU联动+温度监测。', '单柜故障：150kW/柜(~72 GPU)故障导致整训练Job暂停。万卡集群跨~140柜，单柜故障浪费数千GPU-hours。需弹性训练+节点级fault tolerance。']
        },
        {
          id: 'water',
          label: '水资源 / 余热回收',
          kind: 'support',
          x: 1610,
          y: 610,
          summary: '电力之外，冷却水和热利用决定园区长期可持续运营。',
          tech: ['PUE（Power Usage Effectiveness，电能使用效率）= 数据中心总能耗 / IT设备能耗，数值越接近1.0越好。AI液冷数据中心PUE目标<1.15，传统风冷约1.3-1.6。', 'WUE（Water Usage Effectiveness，水资源使用效率）= 数据中心总用水量 / IT设备能耗，单位L/kWh。缺水地区要求WUE<1.0 L/kWh，液冷方案WUE优于蒸发冷却。', 'WUE衡量水使用效率，PUE衡量能效。', '液冷回水温度更高，适合热泵、供暖、温室和工业低温热。', '缺水地区需干冷、闭式冷却和中水回用。'],
          upstream: ['取水许可', '中水处理', '冷却塔/干冷器', '热泵'],
          downstream: ['液冷系统', '余热商业化', 'ESG披露'],
          drivers: ['AI园区集中用水用电，地方审批更看重综合资源效率。'],
          market: ['水处理、干冷器、板换、热泵和余热回收项目可能增长。'],
          companies: ['Veolia', 'Xylem', '英维克', '高澜股份', '同飞股份'],
          risks: ['取水限制', '余热客户不足', '水质导致冷板堵塞']
        },
        {
          id: 'cloud',
          label: '云厂商 / 算力买家',
          kind: 'customer',
          x: 2010,
          y: 410,
          summary: '最终把电力变成训练、推理和AI产品收入的需求端。',
          tech: ['云厂商以长期电力合同、数据中心资本开支和GPU采购绑定未来算力供给。', '调度系统可根据电价、碳强度和可用性调整训练/推理负载。'],
          upstream: ['AIDC园区', '电力合同', 'GPU集群', '网络和存储'],
          downstream: ['模型公司', '企业客户', 'C端应用'],
          drivers: ['AI需求持续增长，单位推理成本下降带来更多调用。'],
          market: ['拥有电力和数据中心资源的云厂商获得稀缺算力议价权。'],
          companies: ['AWS', 'Microsoft Azure', 'Google Cloud', 'CoreWeave', '阿里云'],
          risks: ['资本开支过热', '电力承诺无法兑现', '模型需求不及预期']
        }
      ],
      edges: [
        ['uranium', 'nuclear'], ['gas', 'gt'], ['silicon', 'renewables'], ['nuclear', 'transformer'], ['renewables', 'transformer'], ['gt', 'transformer'],
        ['transformer', 'switchgear'], ['switchgear', 'hvdc'], ['switchgear', 'bess'], ['hvdc', 'microgrid'], ['bess', 'microgrid'], ['renewables', 'ppa'],
        ['microgrid', 'rackload'], ['ppa', 'cloud'], ['rackload', 'cloud'], ['water', 'cloud'], ['hvdc', 'rackload']
      ]
    },
    'l2-factory': {
      title: 'L2 数据中心基础设施全景图',
      subtitle: '从土地电力、土建机电、液冷供电到GPU集群交付的AI Factory链路',
      thesis: 'AI数据中心的核心机会从服务器采购转向工程交付瓶颈：液冷、冷站、母线、模块化机电、DCIM、调试验收和运维自动化会随着机架密度提升而放大。',
      color: layerColors[2],
      width: 2500,
      height: 1550,
      lanes: ['资源许可', '工程与设备', '机房系统', '算力交付'],
      nodes: [
        {
          id: 'site',
          label: '选址 / 土地 / 电力容量',
          kind: 'resource',
          x: 80,
          y: 160,
          summary: 'AI数据中心项目最早期的约束集合。',
          tech: ['EPC（Engineering Procurement Construction，工程总承包）：设计+采购+施工一体化交付模式，AI数据中心工期紧通常采用EPC总包，减少多方协调接口。', '选址要同时评估电网容量、变电站距离、输电走廊、地质、洪水、地震、税收和网络接入。', 'AI园区更看重电力可获得性，土地便宜但电力弱没有意义。'],
          upstream: ['地方政府', '电网公司', '土地指标', '水资源许可'],
          downstream: ['EPC设计', '园区分期建设', 'PPA谈判'],
          drivers: ['GPU供给稀缺使“可立即供电的土地”变成战略资源。'],
          article: [
            {
              title: 'AI数据中心选址的"电力优先"范式转变',
              body: '传统数据中心选址看网络和土地成本；AI数据中心选址逻辑是"电力优先"——可获得的电网容量定义了园区上限。关键评估指标：（1）变电站距离——>5km的高压线路建设周期12-24个月且成本$2-5M/km；（2）输电走廊可用性——北美PJM/ERCOT等市场的并网排队已超过3年；（3）电网可靠性——SELDI（System Average Interruption Duration Index）和电压闪变水平影响GPU寿命和训练连续性；（4）电价——每MWh差$10在百MW级AI园区相当于年$8-16M差异。CoreWeave的成功部分归结于其在电力充裕区域（如美国中西部、北欧）的选址策略。'
            },
            {
              title: '全球AI数据中心选址热点与瓶颈',
              body: '热门区域：美国北弗吉尼亚(全球最大DC集中地，电力容量~3GW+但新并网排队已超5年)、俄亥俄/印第安纳(电力充裕+地价低+激励政策)、北欧(水电+风电丰富+自然冷却优势)、马来西亚柔佛/印尼巴淡(新加坡周边电力+土地+税收优势)。瓶颈：（1）电力容量——美国ERCOT区域2025年数据中心排队超40GW，远超电网承载能力；（2）用水——亚利桑那/内华达等缺水地区。WUE约束使直接蒸发冷却受限；（3）环评——大型AI园区EPC环评通常需要12-18个月。'
            },
            {
              title: '中国AI数据中心选址格局',
              body: '中国AI数据中心受"东数西算"政策引导形成三大集群：东部枢纽（北上广深周边）——网络延迟低但电力成本高($0.10-0.15/kWh)、用地紧张；西部枢纽（内蒙/甘肃/宁夏）——绿电丰富且电价低($0.03-0.05/kWh)但网络延迟高、水源有限，适合训练集群；中部枢纽（贵州/重庆/安徽）——电价和气候折中，适合混合部署。挑战：西部"绿电直供"政策仍在试点，跨省电力交易机制不完善导致绿电PPA落地困难。'
            }
          ],
          table: {
            title: '全球AI数据中心选址热点对比',
            headers: ['区域', '电力容量', '电价', '并网等待', 'PUE潜力和优势'],
            rows: [
              ['美国北弗吉尼亚', '~3GW+已饱和', '$0.05-0.07/kWh', '>5年', '1.2-1.4(网络最优)'],
              ['美国中西部(OH/IN)', '充裕(核电+风电)', '$0.03-0.05/kWh', '2-4年', '1.1-1.3(电力+激励)'],
              ['北欧(瑞典/挪威)', '水电+风电', '$0.03-0.06/kWh', '1-2年', '1.05-1.15(自然冷却)'],
              ['马来西亚柔佛', '天然气+电网扩展', '$0.05-0.08/kWh', '2-3年', '1.2-1.4(新加坡DC溢出)'],
              ['中国西部枢纽', '风光大基地', '$0.03-0.05/kWh', '1-2年', '1.1-1.3(训练集群)']
            ]
          },
          market: ['可立即供电的土地成为AI时代最稀缺的资产类型之一。CoreWeave/Digital Realty/Equinix等REITs中"带电力容量的地块"估值溢价从2020年的~10%升至2025年的~50-100%。', '中国"东数西算"政策下西部枢纽IDC资产价值上升，但网络延迟和跨省交易限制制约商用化速度。预计2027年西部AI训练集群占比提升至~35%。', '北美电网扩容带动电力设备需求（变压器/GIS/开关柜）的同时，推高了早期锁电的Pre-REITs投资模式价值——锁电-建园-转售-反租模式成熟。'],
          companies: ['CoreWeave', 'Digital Realty', 'Equinix', '万国数据', '秦淮数据'],
          risks: ['并网排队：美国PJM/ERCOT区域新DC并网排队已超过3-5年且仍在延长。AI园区若未提前3年锁定电力容量+签署变电站扩建协议，可能面临GPU到货后无电可用的极端情景。', '环评和水许可：大型AI园区(>100MW)的EIA环评通常需12-18个月。缺水地区(WUE>2.0 L/kWh)的水许可可能被拒或附加限水条件。需提前启动环评并预留替代冷却方案(干冷器/闭式塔)。', '区域电网拥塞：ERCOT 2025年DC排队申请>40GW，区域电网联络线容量严重不足。AI园区若选址在电网拥塞点下游，可能面临"发电容量宽裕但输电容量不够送进来"的矛盾。']
        },
        {
          id: 'fiberaccess',
          label: '骨干光纤接入',
          kind: 'resource',
          x: 80,
          y: 470,
          summary: '数据中心成为云网络节点的前提。',
          tech: ['DCI（Data Center Interconnect，数据中心互联）：跨园区/跨区域数据中心之间的高速光纤连接，常用DWDM相干光技术，速率400G/800G每波长。', 'Meet-Me-Room连接运营商、云骨干和跨园区DCI。', 'AI集群需要高东西向流量，园区出口和跨Region同步也需要冗余光纤路由。'],
          upstream: ['运营商', '暗纤资源', '海缆/城域网'],
          downstream: ['网络机房', '云骨干', 'DCI'],
          drivers: ['训练数据、模型权重和推理流量跨区域分发增长。'],
          market: ['暗纤、IDC互联、DCI传输和网络托管需求增长。'],
          companies: ['Zayo', 'Lumen', '中国电信', '中国移动', '中天科技'],
          risks: ['路由单点', '跨境数据合规', '光纤施工周期']
        },
        {
          id: 'waterpermit',
          label: '取水 / 中水 / 环评',
          kind: 'resource',
          x: 80,
          y: 780,
          summary: '冷却方式和园区审批的重要约束。',
          tech: ['蒸发冷却消耗水，液冷可提高回水温度但仍需要冷站散热。', '缺水地区需要干冷、闭式冷却和中水回用。'],
          upstream: ['水权', '市政中水', '环评指标'],
          downstream: ['冷站设计', 'WUE披露', '余热回收'],
          drivers: ['高密度机架推高热负荷，地方更关注水和热影响。'],
          market: ['水处理、干冷器、闭式冷却塔和中水回用项目增长。'],
          companies: ['Veolia', 'Xylem', 'SPX Cooling', '英维克'],
          risks: ['取水限制', '极端天气', '地方审批不确定']
        },
        {
          id: 'shell',
          label: '土建 Shell / 结构荷载',
          kind: 'engineering',
          x: 470,
          y: 150,
          summary: '为高密度机柜、管路和电力设备提供物理承载。',
          tech: ['AI机柜重量高，需要楼板承载、层高、吊装路径和防震设计。', '冷热通道、管廊、电缆桥架和维护动线要在土建设计阶段预留。'],
          upstream: ['结构设计', '钢结构/混凝土', '消防分区'],
          downstream: ['白空间机房', '机电安装', '机柜部署'],
          drivers: ['预制化和标准Pod可以缩短交付周期。'],
          market: ['模块化土建、预制管廊和高承载机房设计需求增长。'],
          companies: ['DPR Construction', 'Jacobs', 'AECOM', '数据港'],
          risks: ['改造项目承载不足', '施工和设备到货不同步']
        },
        {
          id: 'mep',
          label: 'MEP机电总包',
          kind: 'engineering',
          x: 470,
          y: 430,
          summary: '数据中心投资中最关键的工程集成环节。',
          tech: ['MEP（Mechanical Electrical Plumbing，机电总包工程）：数据中心建设中覆盖电气、暖通空调（HVAC）、给排水、消防、弱电和自控系统的集成工程，占总投资的30-45%。', 'MEP覆盖电气、暖通、给排水、消防、弱电和自控。', 'AI项目要把电力、液冷、网络和监控系统作为一个工程整体设计。'],
          upstream: ['设计院', '电气设备', '冷却设备', '消防系统'],
          downstream: ['机电安装', '系统联调', '容量交付'],
          drivers: ['AIDC建设速度快，可靠MEP交付能力稀缺。'],
          market: ['机电总包、预制电力模块、预制冷站和快速部署服务扩张。'],
          companies: ['Vertiv', 'Schneider', 'Eaton', '华为数字能源', '维谛技术'],
          article: [
            {
              title: 'MEP是AI Factory最难复制的工程能力',
              body: '与传统DC区别：（1）液冷占比飙升——传统DC暖通~20%，AI DC液冷+冷站~35-45%；（2）配电密度跃升——10-20kW/柜→50-150kW/柜需高压站+HVDC+智能母线+CDU；（3）万卡集群需5-8万根光纤。全球有能力交付AI级MEP的工程商不到20家(DPR/Turner/Fortis/数据港/秦淮)。'
            },
            {
              title: 'MEP长周期设备与GPU解耦难题',
              body: '交期排序：变压器(24-36月)→GIS(12-18月)→CDU(8-12月)→冷机(8-14月)→UPS(6-10月)。GPU型号在MEP开工后确定导致"设计-选型-下单"死锁。成熟MEP通过开放标准接口预留液冷/电力/网络余量解耦。'
            },
            {
              title: '多专业接口冲突管理',
              body: '电力/液冷/暖通/弱电/消防/土建6大专业冲突是延时第一原因。BIM管线综合发现>2000处冲突。需BIM协同+预留15%空间裕度+设计Review+接口矩阵。'
            }
          ],
          table: {
            title: 'AI Factory MEP设备交期瓶颈',
            headers: ['设备', '交期(2025-26)', '瓶颈', '关键性'],
            rows: [
              ['大型变压器', '24-36月', '取向硅钢产能', '最高(无电则停)'],
              ['GIS/开关柜', '12-18月', 'SF6替代', '高'],
              ['CDU', '8-16周', '泵+控制芯片', '中'],
              ['冷水机组', '8-14月', '压缩机', '中'],
              ['UPS/BESS', '6-10月', '电芯', '中']
            ]
          },
          tech: ['MEP（Mechanical Electrical Plumbing，机电总包工程）：覆盖电气(变压器/GIS/HVDC/UPS/PDU)、暖通(冷站/CDU/液冷管路)、给排水、消防、弱电和自控6大专业，占总投资30-45%。', 'AI项目MEP比传统DC多液冷环路+高密度配电+精密管线综合三大新增维度，需BIM设计(Revit)进行管线综合发现>2000处冲突。', '预制电力模块(E-House)将变压器/GIS/中压柜集成集装箱预装测试，减少现场安装~3-6月。预制冷站将冷机/泵组/控制系统集成发货。'],
          upstream: ['设计院', '电气设备', '冷却设备', '消防系统'],
          downstream: ['机电安装', '系统联调', '容量交付'],
          drivers: ['AIDC建设速度快，可靠MEP交付能力稀缺。'],
          market: ['AI DC MEP市场2024年约$120亿(全球)，中国~$40亿。MEP单位成本$800-1500/kW(传统DC $400-600/kW)。MEP总包毛利率8-12%，AI项目12-18%。', '预制电力模块增速~30%/年。全球有能力交付AI级MEP的工程商<20家。', '华为数字能源+维谛技术+数据港在中国AI MEP份额领先。'],
          companies: ['Vertiv', 'Schneider', 'Eaton', '华为数字能源', '维谛技术'],
          risks: ['长周期设备延误：变压器(24-36月)、GIS(12-18月)、冷机(8-14月)延期导致MEP滞后。需提前12-18月下单+Liquidated Damages条款+备用供应商。', '多专业接口冲突：6大专业管线综合>2000处冲突。需BIM协同+设计Review+接口矩阵+15%空间裕度。', '成本超支：AI MEP常超预算20-40%(铜/硅钢涨价+液冷变更+劳动力稀缺)。需固定价格合同+材料浮动条款+设计冻结deadline。']
        },
        {
          id: 'prefab',
          label: '预制模块 / 集装箱单元',
          kind: 'engineering',
          x: 470,
          y: 710,
          summary: '缩短AI算力交付周期的工程产品化路径。',
          tech: ['把电力模块、冷却模块、机柜Pod和控制系统在工厂预装测试。', '现场只做吊装、接电、接水和联调，减少施工不确定性。'],
          upstream: ['标准化设计', '工厂集成', '模块运输'],
          downstream: ['分期扩容', '边缘算力', '快速交付GPU Pod'],
          drivers: ['GPU交付窗口宝贵，数据中心建设必须追上芯片节奏。'],
          market: ['预制电力模块、预制冷站、集装箱GPU机房会在供电充足地区放量。'],
          companies: ['Vertiv', 'Huawei', 'Delta', 'Schneider', '浪潮信息'],
          risks: ['标准化和客户定制冲突', '运输尺寸限制', '维护空间不足']
        },
        {
          id: 'coldplate',
          label: '冷板 / 歧管 / 快接头',
          kind: 'equipment',
          x: 870,
          y: 130,
          summary: '液冷服务器中最靠近GPU的散热核心。',
          tech: ['冷板通过微通道、均温板和导热界面材料把GPU/HBM热量传给冷却液。', '歧管分配流量，快接头决定可维护性和泄漏风险。', '压降、流量均匀性、腐蚀和颗粒堵塞是关键指标。', '微通道设计：冷板内部通常加工数十至数百条平行微通道（宽0.2-0.5mm，深1-3mm），通过高密度的翅片结构增大换热面积。通道几何（矩形/梯形/三角形）、水力直径、翅片厚度和间距决定换热系数和压降的平衡。优化的歧管入口结构（如渐缩/渐扩型歧管或树杈状分配器）可保证各通道流量均匀，防止局部干烧。先进冷板开始引入针翅（pin-fin）或蛇形通道以增强扰流和换热。', '热阻链分析：总热阻 R_ja = R_jc（芯片结到外壳，由芯片Die和TIM1决定）+ R_tim（导热界面材料，常见导热硅脂~0.01-0.05°C·cm²/W或相变材料PCM~0.02-0.08°C·cm²/W或热界面焊料~0.005-0.02°C·cm²/W）+ R_ca（冷板到冷却液，由流道设计和对流换热系数决定）。GPU HBM总热耗~700-1500W/颗，降低R_tim是关键——导热硅脂性能衰减后热阻上升是导致GPU降频的常见原因。液冷相比风冷可将结温降低15-25°C，直接释放GPU TDP上限。', '冷却液类型对比：去离子水（比热容~4.18kJ/kg·K，导热系数~0.6W/m·K，成本极低，但需防腐蚀、防微生物、防冻）vs 乙二醇/丙二醇水溶液（防冻但比热容降低10-20%，粘度增大）vs 介电液（如3M Novec/氟化液，用于浸没式，不导电但成本高、比热容差、环保监管收紧PFAS）。液冷系统首选去离子水+缓蚀剂方案，温度40-60°C进水，温升5-15°C。冷却液电导率需维持在<1μS/cm，否则电化学腐蚀加速。', '交叉参考：冷板出口热水流入CDU进行换热（见本图"CDU冷却分配单元"节点），CDU再将热量传递到冷站（见本图"冷站/干冷器/自然冷却"节点）。冷板的热阻设计和冷却液选型直接影响CDU换热效率和冷站能耗。'],
          upstream: ['铜/铝材料', 'CNC/钎焊', '密封件', '冷却液'],
          downstream: ['GPU服务器', 'CDU', '液冷机柜'],
          drivers: ['B200/Rubin机架功率使风冷无法覆盖。'],
          article: [
            {
              title: '冷板液冷产业链格局与竞争分析',
              body: '冷板市场分三个梯队：（1）全球龙头CoolIT Systems（被Vertiv收购）、Aavid/Boyd、Motivair，占数据中心液冷市场~60%份额；（2）中国液冷厂商——英维克、高澜股份、同飞股份、飞荣达，在国产AI服务器液冷中占主要份额，微通道设计与国际龙头有~2年差距；（3）ODM自研——富士康、广达、英业达等自研冷板方案。GB300单机柜需要~50-80块冷板，每个漏液风险点就是一块冷板。'
            },
            {
              title: '冷板技术与材料路线演变',
              body: '冷板材料从铜（~400W/m·K）向铝（~240W/m·K）+复合镀层演进，减重30-50%但需解决电化学腐蚀。微通道加工从CNC向化学蚀刻、激光加工和3D打印过渡——3D打印仿生树杈流道散热效率比平行直通道提升20-30%，成本高3-5倍。TIM路线：导热硅脂（热循环后泵出效应热阻上升~30%）→PCM相变材料（3-8W/m·K可逆性好）→铟焊料（50-80W/m·K永久键合返修困难）。NVIDIA GB300推荐PCM或焊料方案（热阻<0.01°C·cm²/W）。'
            },
            {
              title: '快接头与歧管：被低估的可靠性和成本环节',
              body: '快接头每次插拔都有密封磨损和颗粒产生风险。数据中心液冷要求：（1）dry-break无泄漏插拔（泄漏量<0.1ml）；（2）低插拔力<50N；（3）循环寿命>500次；（4）快接头压降占CDU到冷板总压降20-30%。全球主要供应商Stäubli（行业标杆）、Parker、Swagelok、CPC。国产替代（浙江万马、宁波华液）在性能和一致性上仍有差距。歧管流量均匀性依赖通道尺寸渐变设计和节流孔板匹配。'
            }
          ],
          table: {
            title: '液冷方案对比：冷板 vs 浸没式 vs 风冷',
            headers: ['参数', '风冷', '冷板液冷', '单相浸没式', '两相浸没式'],
            rows: [
              ['散热能力', '<1000W/芯片', '700-2000W/芯片', '500-1500W/芯片', '1000-3000W/芯片'],
              ['PUE', '1.3-1.6', '1.05-1.15', '1.02-1.08', '1.01-1.05'],
              ['改造难度', '基准', '中（需CDU+管路）', '高（需换机柜）', '最高'],
              ['单柜成本', '基准', '+$5-15k/柜', '+$20-40k/柜', '+$30-60k/柜'],
              ['维护便利性', '好', '中（快接头插拔）', '差（吊出设备）', '差'],
              ['GPU兼容性', '全兼容', '需专用冷板', '需密封防护', '需密封防护']
            ]
          },
          market: ['全球冷板液冷市场2024年约$12亿，预计2028年$60亿+（CAGR~45%）。GB300整机柜液冷方案价值量约$8-15k/柜（含冷板+CDU+管路）。', '中国液冷增速更快——三大运营商液冷白皮书目标2025年50%新建项目用液冷，AI服务器液冷渗透率从2023年~15%升至2025年~45%。', '快接头和歧管是"小市场规模瓶颈"——数据中心快接头市场<$3亿，但任何泄漏都可能导致集群停机数天。旗舰供应商Stäubli交期从6周延至16-20周。'],
          companies: ['CoolIT', 'Aavid/Boyd', '英维克', '高澜股份', '同飞股份'],
          risks: ['泄漏风险：万卡集群需~2.5万块冷板与~5万个快接头。密封圈老化或插拔不当导致泄漏概率不可忽略。一次泄漏到GPU板卡可能导致$3-5万服务器损坏。', '水质堵塞：冷却液电导率需<1μS/cm（去离子标准），微通道（0.2-0.5mm）堵塞后温度上升触发降频。需要CDU在线过滤+定期换液+电导率在线监测。', '服务器保修边界：NVIDIA/Supermicro对液冷服务器保修政策仍在演变。AI客户需与OEM/ODM/液冷厂商三方明确责任边界。']
        },
        {
          id: 'cdu',
          label: 'CDU冷却分配单元',
          kind: 'equipment',
          x: 870,
          y: 390,
          summary: '连接服务器二次侧液冷环路和机房一次侧冷源。',
          tech: ['CDU包含泵、板换、过滤、补液、传感器和控制器。', '关键指标是换热能力、流量、压差、冗余、泄漏检测和水质监控。', '泵组冗余设计：N+1或2N泵组配置，每台泵带变频控制（VFD），根据负载率自动调节转速。正常工况冗余泵待机或低速运行，主泵故障时自动切换（切换时间<2秒）。泵选型关键参数包括扬程（通常10-30mH₂O，克服冷板+管路+阀件总压降）、流量（每kW热负载约0.04-0.08L/s，100kW机柜组需~5-8L/s）、NPSH（净正吸头，防止气蚀）和电机效率（ECM永磁同步电机比感应电机效率高5-10%）。', '换热器选型：钎焊板式换热器（BPHE，不锈钢+铜钎焊，结构紧凑/效率最高/成本适中，适合CDU内二次侧-一次侧隔离，但通道窄易堵塞）vs 可拆板式换热器（维护方便/可清洗，但密封垫老化泄漏风险）vs 壳管式换热器（耐高压/耐脏，但效率较低/体积大，常用于冷站级大温差场景）。CDU板换端差（approach temperature）通常设计在1-3°C——越小则冷源温度需求越低，越有利于自然冷却。', '控制策略：CDU控制器根据机柜进出水温差和GPU负载变化，实时调节泵转速调节流量→三通调节阀旁通比例控制供液温度→变频冷机配合调节冷源出力。PID级联控制为主：外环控制回液温度（设定点45-55°C），内环控制流量/压差。冗余CDU之间需做均流控制和故障切换逻辑。与DCIM联动时可根据训练作业调度预冷冷板——大作业启动前5-10分钟预冷环路，避免热冲击。', '交叉参考：CDU二次侧连接冷板（见本图"冷板/歧管/快接头"节点），一次侧连接冷站（见本图"冷站/干冷器/自然冷却"节点）。CDU运行数据接入DCIM平台进行集中监控（见本图"DCIM/BMS/Telemetry"节点）。'],
          upstream: ['泵阀', '板式换热器', '传感器', '控制系统'],
          downstream: ['液冷机柜', '冷站', 'DCIM'],
          drivers: ['机架液冷标准化后CDU成为每排/每柜高价值设备。'],
          market: ['CDU、泵阀、板换、传感器、控制器需求与AI机架数量高度相关。'],
          companies: ['Vertiv', 'Schneider', 'Motivair', '英维克', '高澜股份'],
          article: [
            {
              title: 'CDU产业格局：从辅助设备到AI工厂关键环节',
              body: 'CDU是液冷系统的心脏——GPU散热最终取决于CDU的换热能力和可靠性。全球CDU市场2024年约$8亿，预计2028年$35亿+。主要厂商：Vertiv（收购CoolIT后液冷整体方案能力最强）、Schneider（Uniflair/APC品牌）、Motivair（液冷专业公司）、英维克（CDU出货量国产第一）、高澜股份。CDU单台价值量：100kW约$30-50k，1MW约$200-300k。'
            },
            {
              title: 'CDU技术演进：从机柜内到集群级',
              body: 'CDU分三类：（1）机柜内CDU（In-Rack，30-60kW）——集成在机柜内，适合小规模部署；（2）行级CDU（Row，100-500kW）——安装在机柜排端头，当前AI工厂主流方案，支持N+1冗余；（3）集群级CDU（Cluster，500kW-2MW）——独立房间安装，适合万卡集群。技术趋势包括数字孪生实时模拟、AI预测控制（RL取代PID减少温控过冲~30%）、板换+泵+阀组一体化预装。'
            },
            {
              title: 'CDU全生命周期成本',
              body: 'CDU的TCO构成：（1）初始采购占40-50%；（2）泵组电耗占20-30%，ECM永磁同步电机比感应电机节能15-25%；（3）维护费约年采购成本的3-5%；（4）故障损失——CDU泵故障导致单排停摆，万卡集群每小时损失$10-20万。'
            }
          ],
          table: {
            title: 'CDU部署方案对比',
            headers: ['参数', '机柜内CDU', '行级CDU', '集群级CDU'],
            rows: [
              ['容量', '30-60kW', '100-500kW', '500kW-2MW'],
              ['适用规模', '单柜/小规模', '整排（8-20柜）', '多排/整个机房'],
              ['冗余', '1+1', 'N+1', 'N+1或2N'],
              ['单价', '$400-600/kW', '$300-500/kW', '$200-400/kW'],
              ['适合场景', '测试集群', 'GB200/GB300主流方案', '万卡超大规模集群']
            ]
          },
          market: ['全球CDU+液冷分配市场2024年约$8亿，2028年$35亿+（CAGR~35%）。CDU毛利率约30-40%——高于PDU的20-25%。行级CDU占比~60%，是AI工厂主流。', '带AI预测控制的CDU可溢价15-25%。英维克2024年液冷业务增速~80%。', 'CDU技术壁垒在控制算法和系统集成能力——纯硬件组装毛利低。'],
          companies: ['Vertiv', 'Schneider', 'Motivair', '英维克', '高澜股份'],
          risks: ['泵故障：CDU泵是液冷系统失效率最高部件（MTBF~5-10万小时）。泵轴承磨损或气蚀导致流量中断后整排GPU在30-60秒内升温至降频阈值。需N+1冗余+在线热插拔+振动监测。', '水质不稳定：电导率>1μS/cm导致电化学腐蚀加速，微通道和板换堵塞。水质恶化源于去离子树脂饱和、补液带氧、微生物滋生。需电导率在线监测+自动补液+定期水质化验。', '控制策略不匹配：AI负载波动大（Job启停功率变化~50%），PID慢响应导致供液温度过冲5-10°C。需前馈控制（从Slurm获取计划提前调节）或AI预测控制。']
        },
        {
          id: 'chiller',
          label: '冷站 / 干冷器 / 自然冷却',
          kind: 'equipment',
          x: 870,
          y: 650,
          summary: '把液冷和风冷负载最终排到环境中的热管理系统。',
          article: [
            {
              title: '冷站技术路线：磁悬浮离心机 vs 变频螺杆机 vs 自然冷却',
              body: '冷站核心设备是冷水机组（chiller）。AI液冷因回水温度高（40-55°C）允许冷机在更高蒸发温度下运行，COP（能效比）可达7-12（传统数据中心5-7）。主流冷机类型：（1）磁悬浮离心式——Danfoss Turbocor/格力/海尔，采用磁悬浮轴承无油设计，IPLV>12，部分负载效率极高，但单台容量通常<500冷吨，适合AI工厂多台并联；（2）变频螺杆式——容量500-1500冷吨，可靠耐用，适合大型冷站但满/部分负载效率低于磁悬浮；（3）离心式——大容量（>1500冷吨），效率与磁悬浮接近但需要油路系统维护。磁悬浮离心机因免维护+高部分负载效率正在AI数据中心快速渗透，但压缩机轴承控制器可靠性是长期验证关键。'
            },
            {
              title: '自然冷却与干冷器：冷站PUE最优解',
              body: '自然冷却（free cooling）：当室外温度低于冷站回水温度时，通过干冷器或冷却塔直接散热，不启动冷机压缩机。AI液冷回水温度~45°C意味着在大部分气候区（除热带外）可实现全年>80%自然冷却小时数。北京/上海/首尔等温带城市年自然冷却小时数可达6000-8000小时，北欧/加拿大可>8500小时。干冷器（dry cooler）采用空气强制对流散热，无蒸发水耗适合缺水地区；闭式冷却塔（closed-circuit cooling tower）结合蒸发+空气冷却散热效率更高但有水耗和军团菌风险。'
            },
            {
              title: '冷站冗余架构与AI工厂TCO',
              body: 'AI工厂冷站冗余设计直接决定PUE和可用性。常用架构：（1）N+1冷机——最基础，故障时容量降级但IT负载不中断；（2）2N冷站——两套独立冷机+塔+管路，可靠性最高但成本翻倍，PUE因泵塔功耗占比较高而差；（3）N+1冷机+N共享备用——用~15%额外容量覆盖最坏月份极端高温，成本/可靠性折中。AI工厂的TCO优化方向是"高回水温度（45-55°C）+自然冷却优先+冷机只在极端天气运行"。冷站侧优化后AI工厂PUE可降至1.05-1.10，年省电费数百万到千万美元级。'
            }
          ],
          table: {
            title: '冷站冷水机组技术路线对比',
            headers: ['类型', '容量范围', 'IPLV', '维护', 'AI适用性'],
            rows: [
              ['磁悬浮离心式', '100-500冷吨', '>12', '低（无油设计）', '最适合（部分负载效率高）'],
              ['变频螺杆式', '200-1500冷吨', '>8', '中（油路维护）', '适合大型冷站'],
              ['定频离心式', '>1500冷吨', '>6', '中', '适合超大规模园区'],
              ['吸收式（余热驱动）', '100-2000冷吨', '~1.2（热COP）', '中', '适合有余热的园区']
            ]
          },
          tech: ['完整链路：GPU冷板→CDU二次侧水环→板式换热器→一次侧冷冻水→冷水机组/冷却塔→室外环境。AI液冷回水温度45-55°C允许冷机在更高蒸发温度下运行（~15°C+比传统DC高），COP提升30-50%。', '自然冷却（Free Cooling）原理：当室外干球/湿球温度低于冷冻水回水温度时，通过板换或干冷器旁路冷机直接排热。AI液冷的45-55°C回水温度显著增加自然冷却可用小时数——温带地区全年可>80%时间不开冷机。', '冷却塔方案选择：开式冷却塔（散热效率高但水耗大+军团菌风险+水质管理复杂）vs闭式冷却塔（蒸发+空气冷却，水耗低30-50%）vs干冷器（零水耗、维护低但散热效率受气温限制）。AI工厂倾向闭式塔+干冷器混合方案以平衡WUE和冷却能力。', '磁悬浮冷水机组核心原理：压缩机转子由主动磁力轴承（AMB，Active Magnetic Bearing）悬浮，无物理接触、无润滑油系统、无机械摩擦损失，部分负载效率比同容量变频螺杆机高20-35%。但磁悬浮轴承控制器需处理转子跌落保护（电网波动或控制器故障时高速转子坠落可能导致轴承和叶轮灾难性损坏）。', '交叉参考：冷站一次侧冷冻水为CDU提供冷源（见本图"CDU冷却分配单元"节点），二次侧回水温度受冷板热负载影响（见本图"冷板/歧管/快接头"节点）。冷站能耗数据接入DCIM用于PUE计算和AIOps优化（见本图"DCIM/BMS/Telemetry"节点）。'],
          upstream: ['冷水机组', '冷却塔/干冷器', '泵阀管路', '水处理'],
          downstream: ['液冷环路', '余热回收', 'PUE优化'],
          drivers: ['液冷提高回水温度，有利于free cooling和余热利用。'],
          market: ['全球数据中心冷站市场2024年约$60亿（其中冷水机组~$25亿），AI占比从~15%升至~35%。磁悬浮离心机是增速最快的子类（CAGR~25%），因其高部分负载效率非常适合AI集群的负载波动特性。干冷器需求受益于缺水地区AI园区。', '冷站侧是PUE优化的最后战场：冷机能效+自然冷却时长+泵塔效率共同决定PUE的~0.10-0.15差距。AI工厂PUE目标<1.10时冷站需采用冷却塔+干冷器+磁悬浮冷机+AI优化控制组合。', '余热回收尚未形成成熟商业模式：AI冷站排热温度~45°C可用于区域供暖、温室或低温工业热，但热源就近匹配和热泵投入是成本障碍。北欧已有AI数据中心余热供暖社区试点。'],
          companies: ['Johnson Controls', 'Trane', 'Carrier', '申菱环境', '佳力图'],
          risks: ['极端高温：2024年全球多个地区创纪录热浪导致冷却塔散热能力下降15-30%，冷机冷凝压力升高COP降低。AI工厂若冷站设计未考虑极端气温（如采用ASHRAE 0.4%设计温度+5°C安全裕度），极端天气下可能GPU被迫降频。', '水质腐蚀：冷却塔循环水pH、TDS、硬度和细菌控制不当导致管路腐蚀（点蚀、电偶腐蚀、缝隙腐蚀）、板换堵塞（碳酸钙/硅酸盐垢、生物膜）和设备寿命缩短（从20年降至5-8年）。需要在线水处理+定期清洗+材质升级（不锈钢取代碳钢、钛板换取代不锈钢板换）。', '冷站容量不足：AI工厂分期建设时冷站常按一期容量设计，但后续GPU升级（从H100的700W到B200的1000W+到Rubin的1200W+）导致单机柜热耗远超原设计。冷站扩容涉及冷却塔占地面积、管路预留和冷机替换，改造成本高、时间窗口长。']
        },
        {
          id: 'busway',
          label: '母线槽 / 机柜PDU',
          kind: 'equipment',
          x: 870,
          y: 910,
          summary: '把高功率电力安全送到每个AI机柜。',
          tech: ['PDU（Power Distribution Unit，配电单元）：从母线槽取电后分配给各台服务器，提供机架级计量、远程开关控制、电流/功率/电压监测和环境温湿度传感。', '母线槽和插接箱承载大电流，智能PDU提供机架级计量和远程控制。', '高密度机柜要关注温升、短路保护、A/B路冗余和谐波。'],
          upstream: ['铜铝母排', '断路器', '计量芯片', '连接器'],
          downstream: ['AI服务器PSU', 'CDU泵', '机架遥测'],
          drivers: ['机架功率从10kW级跃升到50-100kW+。'],
          market: ['智能PDU、母线槽、插接箱、PSU和机架电力遥测增长。'],
          companies: ['Legrand', 'Eaton', 'Schneider', 'Vertiv', '麦格米特'],
          article: [
            {
              title: '母线槽/PDU产业格局：从配电附件到AI工厂关键链路',
              body: '母线槽和PDU是容易被忽视的AI工厂配电瓶颈。母线槽全球市场约$80亿（2024年），数据中心占比~25%且快速上升。主要厂商：Schneider（I-Line母线，全球~20%）、Legrand、Eaton、ABB、Vertiv。智能PDU毛利率~25-35%，基础PDU~15-20%。中国厂商麦格米特、中恒电气在AI PDU市场快速渗透，但母线槽母排加工和插接箱保护技术差距约3-5年。AI工厂母线槽价值量约$200-400/kW。'
            },
            {
              title: '100kW+机柜对配电系统的五大挑战',
              body: '（1）母排温升——100kW+通过~500A/800V母线，温升需<65K（IEC 61439标准），需增大铜排截面或强制冷却；（2）短路耐受——短路电流峰值可达100kA+，母排支架和外壳必须承受电动力而不断裂；（3）谐波治理——GPU PSU非线性负载引入大量谐波，需有源滤波器（AHF）或12脉波整流；（4）插接箱触点——大电流插拔触点故障高发，接触电阻→发热→弹性退化正反馈循环；（5）A/B路隔离——两路母线间须严格物理隔离。'
            },
            {
              title: '智能PDU+DCIM：从被动监测到主动配电管理',
              body: '智能PDU从简单计量向主动配电管理演进：outlet级精度0.1A、远程PoE+API控制、环境传感、热插拔计量模块。与DCIM联动实现功率封顶（训练Job启动时限制非关键负载）、容量预警（预测机柜达到额定功率上限时间）、碳感知调度（根据电网碳强度调整作业优先级）。AI工厂智能PDU渗透率已从~30%升至~70%。'
            }
          ],
          table: {
            title: 'AI工厂配电方案对比',
            headers: ['参数', '传统电缆', '密集型母线槽', '轨道式智能母线'],
            rows: [
              ['载流量', '受限于截面', '高达6300A', '100-800A/路'],
              ['灵活性', '差（需重新布线）', '中（插接箱移位）', '高（不停电移相）'],
              ['温升', '差（电缆集束发热）', '好（铜排散热好）', '中'],
              ['空间', '高（桥架大）', '低（紧贴机柜顶）', '低'],
              ['成本', '基准', '+20-40%', '+50-80%'],
              ['AI适用', '低（扩容困难）', '高（AI工厂标准）', '很高（频繁调整）']
            ]
          },
          tech: ['PDU（Power Distribution Unit，配电单元）：从母线槽取电后分配给各台服务器，提供机架级计量、远程开关控制、电流/功率/电压监测和环境温湿度传感。', '母线槽和插接箱承载大电流，AI工厂采用密集型设计（铜排紧密排列散热好），额定电流1600A-6300A。', '高密度机柜配电核心指标：温升<65K、短路耐受>50kA/1s、A/B路冗余、谐波THD<8%。', '插接箱（Tap-off Box）额定电流从传统63A升至160-250A，触点温升和电弧安全是可靠性瓶颈。', '800V HVDC对母线系统的挑战：直流电弧灭弧难（无自然过零点），IEC 61439-1正在更新直流章节。HVDC母线槽交期从8-12周延至20-30周。'],
          upstream: ['铜铝母排', '断路器', '计量芯片', '连接器'],
          downstream: ['AI服务器PSU', 'CDU泵', '机架遥测'],
          drivers: ['机架功率从10kW级跃升到50-100kW+。'],
          market: ['全球数据中心母线槽+PDU市场2024年约$50亿，AI占比~30%且高速增长。智能PDU渗透率~70%。插接箱和PDU环节毛利率最高（25-35%），核心壁垒在计量精度+热插拔安全架构+DCIM集成。', 'HVDC母线槽因认证慢于需求增速，交期延至20-30周，是AI工厂配电交期的潜在瓶颈。', 'AI机柜母线槽价值量约$200-400/kW。中国厂商在中低端PDU份额快速提升但高端母线槽和插接箱依赖Schneider/Legrand。'],
          companies: ['Legrand', 'Eaton', 'Schneider', 'Vertiv', '麦格米特'],
          risks: ['接插件过热：大电流持续负载下插接箱触点接触电阻随时间增大（微动磨损+氧化+弹簧松弛），若未及时发现可能发展为过热熔融。需Outlet级温度传感器或红外热成像巡检。', '短路选择性保护：AI工厂配电层级多，各级断路器选择性保护配合复杂。GPU PSU大电容充电电流可能触发下级断路器误动作。需级联选择性分析和智能脱扣器配置。', '标准从AC向HVDC迁移：OCP 800V标准未固化，已部署的AC母线槽在转向HVDC时面临全部替换。客户面临"上AC未来废弃"vs"等标准成熟再采购"的两难。']
        },
        {
          id: 'fire',
          label: '消防 / 安防 / 合规',
          kind: 'support',
          x: 1250,
          y: 190,
          summary: '高价值GPU资产和液冷系统的安全底座。',
          tech: ['消防要覆盖电池热失控、液冷泄漏、电气短路和高价值机房火灾。', '安防包括分区门禁、视频、访客审计和供应链设备准入。'],
          upstream: ['气体灭火/水喷淋', '泄漏检测', '门禁视频', '合规审计'],
          downstream: ['机房安全', '保险', '客户合规'],
          drivers: ['AI机房资产密度极高，事故损失大。'],
          market: ['液冷消防标准、泄漏检测、热失控监控和安防系统增长。'],
          companies: ['Johnson Controls', 'Honeywell', '海康威视', '霍尼韦尔'],
          risks: ['液冷消防规范未完全成熟', '误报/漏报', '保险成本']
        },
        {
          id: 'dcim',
          label: 'DCIM / BMS / Telemetry',
          kind: 'software',
          x: 1250,
          y: 480,
          summary: '连接楼宇侧和IT侧的运营数据平台。',
          tech: ['采集变压器、UPS、PDU、CDU、冷站、BMC、网络Telemetry和CMDB。', '与Slurm/Kubernetes联动后可做功率封顶、作业迁移和预测性维护。', '协议栈分层：物理层传感器/电表/温度/湿度/流量/压力/振动 → 采集层（Modbus RTU/TCP、BACnet、SNMP、MQTT）→ 设备抽象层（Redfish REST API管理服务器/BMC固件、IPMI 2.0带外管理、PMBus监控电源模块）→ 数据汇聚层（InfluxDB/TimescaleDB时序数据库、Kafka消息总线、Prometheus指标抓取）→ 上层应用（容量规划/PUE计算/告警关联/能耗优化/Cooling Map热力图/资产追踪）。典型AI数据中心每秒产生数万到数十万条遥测指标。', 'Redfish/DMTF标准深度解析：Redfish是DMTF组织推出的下一代带外管理标准，基于HTTPS RESTful API + JSON + OData，替代传统IPMI的CLI和RMCP协议。支持机架级服务器管理（固件更新/传感器读取/日志/功率封顶/引导设置）、CDU/PDU/冷站等设施设备的标准化模型。GPU服务器通过BMC的Redfish接口暴露GPU温度、功耗、显存ECC计数和NVLink带宽利用率，为AIOps提供数据基础。IPMI（Intelligent Platform Management Interface，智能平台管理接口）仍广泛用于传感器读取和电源控制，但RESTful和安全性不如Redfish，业界正在逐步迁移。', 'AIOps/ML用例：①功耗预测——基于历史GPU负载、作业调度计划和天气预报预测PUE，提前调整冷站出力。②异常检测——CDU泵振动频谱分析预测轴承磨损，UPS电池内阻趋势预测提前更换。③冷却优化——RL强化学习控制冷机启停和冷冻水温设定点，相比PID策略节能5-15%。④容量规划——基于GPU利用率、网络吞吐和存储IOPS趋势预测何时需要扩容机柜/升级网络/增加冷却。⑤故障根因定位——多指标时序关联分析（GPU功率飙升→冷板出口水温上升→CDU泵变频突增→冷机负载率上升→触发告警），自动缩小故障域并推荐处置。'],
          upstream: ['传感器', '电表', 'BMS', 'Redfish/IPMI', '网络遥测'],
          downstream: ['容量规划', 'PUE/WUE', '事故响应', '调度优化'],
          drivers: ['AI集群高价值且复杂，人工运维无法覆盖秒级变化。'],
          article: [
            {
              title: 'DCIM产业格局：从设施管理到AI工厂数字孪生',
              body: '全球DCIM市场2024年约$25亿，2028年$50亿+（CAGR~15%）。传统厂商Schneider（EcoStruxure IT）、Vertiv（Trellis）、Nlyte、Sunbird占据中大型DC市场。AI工厂正推动DCIM升级为AIOps平台：需打通IT层（GPU利用率/网络吞吐）与设施层的因果关联、要求亚秒级采样率（传统分钟级）、集成ML预测引擎。华为数字能源和维谛技术在中国AI-DCIM市场增长最快。'
            },
            {
              title: 'OT安全：AI工厂最薄弱的数字化环节',
              body: '传统上DCIM/BMS运行在封闭OT网络靠物理隔离保证安全。AI工厂将OT设备接入IP网络+DCIM云平台后攻击面急剧扩大。2024年已有勒索软件通过HVAC系统漏洞攻击数据中心BMS的案例。关键防护：OT/IT VLAN隔离+单向数据网关+Modbus/BACnet通信加密+固件签名验证。'
            },
            {
              title: '从DCIM到AIOps：算法用例与ROI',
              body: '核心算法用例：（1）PUE预测——LSTM模型提前30分钟调冷站，节能5-15%，年省$50-200万（百MW园区）；（2）CDU泵预测性维护——振动频谱FFT分析提前2-4周预警更换；（3）GPU慢节点检测——NVLink带宽/ECC温度时序分析自动发现慢卡；（4）容量规划——自动推荐扩容机柜位置。AIOps的ROI通常为6-18个月回收期。'
            }
          ],
          table: {
            title: 'DCIM功能层级与AI需求对比',
            headers: ['功能层级', '传统DCIM', 'AI-DCIM（AI Factory）', 'AI技术'],
            rows: [
              ['数据频率', '1-5分钟', '1秒-1分钟', '时序数据库+流处理'],
              ['告警', '固定阈值', 'ML动态基线+因果关联', '异常检测算法'],
              ['冷却控制', 'PID/BMS预设', 'RL优化+预测调度', 'DQN/PPO强化学习'],
              ['容量规划', 'Excel/手工', 'ML预测+自动推荐', 'XGBoost时序预测'],
              ['IT集成', '单向BMS→DCIM', '双向DCIM↔Slurm/K8s', 'RESTful API+Webhook']
            ]
          },
          market: ['全球DCIM+AIOps市场2024年约$25亿，2028年$50亿+。AI工厂DCIM升级平均$500k-2M/园区。AIOps+数字孪生方案溢价30-50%。', 'OT安全产品正在成为AI工厂必需投入——2024年数据中心OT攻击同比增长~200%。OT安全市场2024年约$5亿，2028年$20亿。', '华为数字能源在中国AI-DCIM市场份额快速增长，依托电力电子+DCIM+云平台三层闭环。'],
          companies: ['Nlyte', 'Sunbird', 'Schneider EcoStruxure', '华为数字能源'],
          risks: ['协议碎片化：AI工厂涉及Modbus/BACnet/SNMP/Redfish/IPMI/PMBus等数种协议。建议统一采用Redfish+OPC UA减少集成成本。', 'OT安全：BMS/冷机/CDU暴露在IP网络后的攻击面扩大。需VLAN隔离+单向网关+通信加密+固件签名。', '数据质量差：传感器偏移、网络丢包、位置不当导致AI误判。需建立传感器校准+数据质量评分+异常值清洗的DataOps流程。']
        },
        {
          id: 'rack',
          label: 'AI机柜 / GPU服务器上架',
          kind: 'integration',
          x: 1250,
          y: 770,
          summary: '把服务器、供电、液冷和网络实际装进白空间。',
          tech: ['上架要验证重量、功率、冷却流量、网络端口、固件版本和线缆标签。', 'GB200/Rubin等平台需要整柜/整排级交付和厂商联合验收。'],
          upstream: ['GPU服务器', 'PDU', 'CDU', '交换机', '线缆'],
          downstream: ['集群Burn-in', '训练作业', '云实例上线'],
          drivers: ['GPU到货节奏快，现场上架和联调能力成为交付瓶颈。'],
          market: ['机柜集成、线缆管理、现场服务和整柜交付供应链增长。'],
          companies: ['NVIDIA', 'Dell', 'Supermicro', '工业富联', '浪潮信息'],
          risks: ['线缆错误', '固件不一致', '冷却流量不足']
        },
        {
          id: 'burnin',
          label: '调试验收 / Burn-in',
          kind: 'integration',
          x: 1640,
          y: 250,
          summary: '算力从设备库存变成可售资源的最后门槛。',
          tech: ['ECC（Error Correction Code，纠错码）：内存/显存中自动检测和纠正单bit错误的编码机制，HBM显存ECC错误率是GPU健康监控的关键指标，频繁ECC报错可能预示HBM颗粒老化或工艺缺陷。', 'RDMA（Remote Direct Memory Access，远程直接内存访问）：绕过CPU内核协议栈直接在GPU间/服务器间搬运数据，是AI分布式训练的通信基础——详见L3网络层RDMA节点。', '验收包括功率拉载、热平衡、网络吞吐、RDMA、GPU健康、ECC错误和长时间压力测试。', '需要记录基线性能，为后续故障定位和SLA提供依据。'],
          upstream: ['GPU服务器', '网络Fabric', 'DCIM', '测试脚本'],
          downstream: ['云GPU实例', '训练集群', 'SLA承诺'],
          drivers: ['大规模训练对单点慢卡、慢链路极敏感。'],
          article: [
            {
              title: 'Burn-in是AI Factory交付的最后瓶颈',
              body: 'GPU集群Burn-in流程：物理安装检查→上电POST→固件/驱动升级→GPU健康检测(NVML)→内存ECC压力测试(MemTest+HBM专项)→网络吞吐测试(NCCL AllReduce/RDMA带宽)→存储I/O性能→温度稳态验证(满载运行2-8小时)→基线数据记录。万卡集群完整Burn-in周期通常需要2-4周（取决于自动化程度和缺陷率）。CoreWeave公开其标配为48小时满载Burn-in，发现~3-5%的GPU存在某种硬件缺陷（主要是HBM ECC错误率偏高）。NVIDIA GB300整柜出厂前做整机Burn-in可减少现场发现问题的概率，但客户仍需在园区级做集成验证。'
            },
            {
              title: '慢卡检测：万卡集群的"木桶短板"',
              body: '分布式训练中一个"慢卡"（性能比平均值低5-10%）可拉低整Job吞吐~5-10%。慢卡成因：（1）HBM ECC频繁重试→显存带宽下降；（2）NVLink链路信号质量差→链路降速（从400Gbps降至200Gbps）；（3）GPU硅片工艺偏差→漏电流大→相同功耗下频率较低的芯片；（4）冷板流量不足→GPU温度高→热降频自动降低TDP。Burn-in阶段必须通过NCCL AllReduce profiling+GPU温度扫描+HBM带宽测试来识别慢卡，并标记/替换/降级处理。'
            },
            {
              title: '自动化验收与可观测性基线',
              body: 'Burn-in的核心产出不是"通过/失败"而是一份集群数字孪生基线——每张GPU的ECC历史、热分布、功耗特征、NVLink带宽和NIC吞吐。基线数据存入DCIM作为后续运维的参考点——如果上线后某GPU ECC错误率比基线高5倍，自动触发告警和替换流程。工具链：NVIDIA DCGM（数据中心GPU管理器）提供GPU健康check+NVML/NVVS（NVIDIA验证套件）+etcd存储基线+Grafana可视化。'
            }
          ],
          table: {
            title: 'AI集群Burn-in缺陷分布',
            headers: ['缺陷类型', '占比', '检测方法', '影响'],
            rows: [
              ['HBM ECC错误率偏高', '~2-3%', 'MemTest+HBM压力测试', '训练不稳定/精度下降'],
              ['GPU热性能异常(Silicon Lottery)', '~1-2%', '满载温度+频率扫描', '持续热降频/利用率低'],
              ['NVLink链路信号质量差', '~0.5-1%', 'NCCL AllReduce吞吐测试', '跨卡通信带宽降50%'],
              ['NIC/RoCE丢包率偏高', '~0.5-1%', 'RDMA带宽+丢包率测试', '跨节点通信瓶颈'],
              ['PSU电源噪声/纹波超标', '~0.3-0.5%', '示波器+ATE测试', 'GPU不稳定复位'],
              ['冷却流量不足(冷板堵塞)', '~0.5-1%', 'CDU流量+温差综合检测', 'GPU温度超限降频']
            ]
          },
          market: ['AI工厂Burn-in服务市场2024年约$5-8亿(含工具+服务+工时)，预计2028年$20亿+。自动化Burn-in工具(NVIDIA DCGM/DCGMI)可节省~50%人力工时。', '慢卡检测和替换是最大价值点——万卡集群中~3-5% GPU有硬件缺陷，发现时间每推迟1天损失~$50-100万(算力空闲+训练中断)。Burn-in自动化ROI极高。', 'NVIDIA DCGM/NVVS验证套件+第三方Burn-in服务商(如CoreWeave/Lambda的SRE团队)需求增长。大型云厂商自建Burn-in自动化工具。'],
          companies: ['NVIDIA', 'CoreWeave', 'Lambda', '云厂商SRE团队'],
          risks: ['隐藏硬件缺陷：Burn-in测试时长与覆盖率成反比。4小时Burn-in可发现~70%缺陷，48小时可发现~95%但严重影响交付速度。上线后3-6个月内仍有~2-5%的GPU会出现早期故障(Infant Mortality)。需权衡Burn-in时长与交付速度。', '测试覆盖不足：仅做单卡测试不做NCCL跨卡通信测试，会遗漏NVLink/NIC/交换机瓶颈。万卡集群中网络拓扑验证(NCCL AllReduce+Ring Tree测试)应作为Burn-in必选项。', '上线后故障域扩大：Burn-in通过但上线后数周出现的"慢卡"或"间歇性故障"最难定位。需建立持续的可观测性基线对比(上线前Burn-in基线 vs 上线后实时数据)，实现Early Detection。']
        },
        {
          id: 'cluster',
          label: 'GPU Cluster / Slurm-K8s',
          kind: 'compute',
          x: 1640,
          y: 590,
          summary: 'AI Factory真正售卖的算力单元。',
          tech: ['Slurm（Simple Linux Utility for Resource Management）：HPC/AI训练最广泛使用的作业调度器，管理GPU分配、作业队列、优先级和拓扑感知调度。', 'K8s（Kubernetes，容器编排平台）：云原生调度系统，适合推理服务部署、弹性扩缩容和多租户QoS管理。', '训练常用Slurm、Kubernetes或混合调度，管理GPU、网络、存储、镜像和配额。', '拓扑感知调度可减少跨机架通信，提高训练效率。'],
          upstream: ['机柜', '网络', '存储', '调度系统'],
          downstream: ['模型训练', '推理服务', 'MLOps'],
          drivers: ['模型训练、微调、推理和Agent工作负载共享底层GPU资源池。'],
          article: [
            {
              title: 'Slurm vs Kubernetes：AI Factory调度之争',
              body: 'Slurm是训练的事实标准——支持GPU分配、作业队列和拓扑感知调度（将同训练Job的GPU分配到同一NVSwitch域减少跨域延迟）。Kubernetes适合推理服务——自动扩缩容+多租户QoS+MLOps流水线。趋势是混合调度：Slurm管训练（多节点并行调度成熟）、K8s管推理（弹性伸缩），中间通过抢占式GPU分区和MIG实现资源共享。NVIDIA Base Command和Run:ai试图统一两种调度范式。'
            },
            {
              title: 'GPU利用率优化：万卡集群的核心挑战',
              body: '实测大型集群GPU平均利用率仅~50-70%。优化方向：（1）拓扑感知——同Job GPU分配在同一NVLink域内（72卡域 vs 跨域带宽降~50%），提升训练吞吐10-30%；（2）弹性训练——NeMo Megatron支持Job中途进出GPU，利用率提升10-15%；（3）Burst Buffer——高速NVMe SSD缓存减少数据加载等待，I/O密集型模型提升5-15%；（4）Gang Scheduling保证所有GPU同时可用但增加等待时间。'
            },
            {
              title: '可观测性与故障根因定位',
              body: '万卡集群每天数十到数百异常事件。可观测性要求：（1）GPU级遥测——Redfish/NVML获取每卡温度/功耗/ECC错误/NVLink带宽，1s采样；（2）集合通信追踪——NCCL profiling数据（AllReduce耗时/NVLink利用率）；（3）Fabric级监控——交换机丢包率/重传率/光纤质量。因果分析引擎（Microsoft Confai/Meta RFD）自动关联多源信号定位根因，MTTR从小时级降至分钟级。'
            }
          ],
          table: {
            title: 'AI集群调度对比',
            headers: ['维度', 'Slurm（训练）', 'Kubernetes（推理）', '混合调度'],
            rows: [
              ['调度粒度', '整节点/GPU卡', '容器/Pod', 'Job+Pod混合'],
              ['多租户', '较弱（分区隔离）', '强（namespace）', '强（quota+抢占）'],
              ['拓扑感知', '原生支持', '需NodeLabel+Plugin', 'Slurm+K8s协同'],
              ['弹性伸缩', '不支持', '原生HPA/VPA', '训练Slurm+推理K8s'],
              ['GPU利用率', '50-70%', '60-80%', '优化后75-85%']
            ]
          },
          tech: ['Slurm（Simple Linux Utility for Resource Management）：HPC/AI训练最广泛使用的作业调度器，管理GPU分配、作业队列、优先级和拓扑感知调度（通过--gres标志位选择特定GPU类型和NVLink域）。', 'K8s（Kubernetes，容器编排平台）：云原生调度系统，适合推理服务部署、弹性扩缩容和多租户QoS管理。NVIDIA GPU Operator提供K8s的GPU调度和设备管理插件。', 'GPU MIG（Multi-Instance GPU）：将单张GPU物理分割为最多7个独立实例，每个实例拥有独立显存/缓存/计算单元，适合推理多租户隔离场景。', '拓扑感知调度：将同训练Job的GPU分配到同一NVSwitch域内，减少跨域通信延迟。跨域NCCL AllReduce带宽仅为域内的~50%。', '弹性训练框架：NeMo Megatron/DeepSpeed支持训练Job中途加入/退出GPU，实现弹性容错（节点故障自动恢复）+资源共享（Job之间抢占空闲GPU），利用率可提升10-15%。'],
          upstream: ['机柜', '网络', '存储', '调度系统'],
          downstream: ['模型训练', '推理服务', 'MLOps'],
          drivers: ['模型训练、微调、推理和Agent工作负载共享底层GPU资源池。'],
          market: ['全球AI集群调度+可观测性软件市场2024年约$15亿（含Slurm/K8s企业版+监控+MLOps），2028年$50亿+（CAGR~30%）。', 'GPU利用率优化：从50%提升到80%等效增加~60%可用算力，年价值量数亿美元级。弹性训练+拓扑感知是最有效优化手段。', '可观测性SaaS（Weights & Biases、Arize AI、WhyLabs）渗透率快速增长，年订阅费约$1-5M/万卡集群。'],
          companies: ['CoreWeave', 'AWS', 'Azure', 'Google Cloud', 'NVIDIA Base Command'],
          risks: ['GPU利用率低：实际仅50-70%，意味着~$1-5亿/年的GPU资产浪费。需弹性训练+拓扑感知+可观测系统综合治理。', '租户隔离：多租户共用集群时若K8s QoS和namespace隔离不足，推理突发负载可能抢占训练GPU。需GPU MIG+namespace quota+网络策略（NetworkPolicy）。', '故障定位困难：万卡集群每天数十到数百异常，缺少可观测性时MTTR达数小时到数天。需GPU遥测+NCCL追踪+Fabric监控+因果分析引擎。']
        },
        {
          id: 'sla',
          label: 'SLA / 计费 / 客户交付',
          kind: 'market',
          x: 2030,
          y: 430,
          summary: '最终把物理基础设施变成收入。',
          tech: ['SLA（Service Level Agreement，服务水平协议）：约定算力可用性、延迟、故障响应时间和赔偿机制，AI训练SLA通常要求99.9%+可用性，推理服务SLA关注P99延迟。', 'MaaS（Model as a Service，模型即服务）：通过API提供模型推理能力的商业形态，按token计费，客户无需自管GPU和模型部署。', 'GPU小时、节点预留、裸金属、推理token和托管服务是主要商业形态。', 'SLA依赖电力、冷却、网络、存储和调度全链路。'],
          upstream: ['GPU Cluster', '计量系统', '客户合同'],
          downstream: ['模型公司', '企业客户', '开发者'],
          drivers: ['AI需求强劲且算力稀缺，客户愿意签长期容量合同。'],
          market: ['GPU云、托管训练、推理MaaS和企业私有化部署增长。'],
          companies: ['AWS', 'Azure', 'GCP', 'CoreWeave', 'Lambda'],
          risks: ['资本开支过热', '客户集中度', '推理降价压缩利润']
        }
      ],
      edges: [
        ['site', 'shell'], ['fiberaccess', 'rack'], ['waterpermit', 'chiller'], ['shell', 'mep'], ['mep', 'coldplate'], ['mep', 'busway'],
        ['prefab', 'rack'], ['coldplate', 'cdu'], ['cdu', 'chiller'], ['busway', 'rack'], ['fire', 'rack'], ['dcim', 'cluster'],
        ['rack', 'burnin'], ['burnin', 'cluster'], ['cluster', 'sla'], ['chiller', 'dcim'], ['busway', 'dcim']
      ]
    },
    'l3-laser': {
      title: '光芯片路线深度拆解',
      subtitle: '从光源、调制器、探测器、片上光路到InP、EML、硅光与薄膜铌酸锂的完整关系图',
      scope: '产业定位：光通信产业链 → 光模块 → 光芯片/激光器/调制器/探测器，是光模块BOM中技术壁垒最高的上游核心器件之一；要与系统级光互连方案如可插拔、LPO、CPO和电互连分开理解。',
      thesis: '光芯片的核心不是“一个统一器件”，而是一组并行功能块：光源、调制器、探测器、无源光路、热调控和电接口。EML代表InP有源集成路线，硅光代表高密度PIC路线，薄膜铌酸锂代表高性能调制平台；三者既竞争又互补，而InP常常仍是硅光和部分新路线所依赖的外置光源基础。',
      color: layerColors[3],
      width: 2700,
      height: 1700,
      lanes: ['系统定义', '硅光构成', '关键器件', '路线与市场'],
      nodes: [
        {
          id: 'opticalchip',
          label: '什么是光芯片',
          kind: 'core',
          x: 110,
          y: 210,
          summary: '光芯片是光模块中完成电光/光电转换的核心器件，主要包括激光器芯片、调制器、探测器和硅光集成芯片。',
          flow: {
            title: '图1：光通信系统中的物理流与信息流',
            steps: ['电信号输入', '激光器/光源产生光', '调制器把信息写入光', '光纤传输', '探测器光电转换', '电信号输出']
          },
          article: [
            {
              title: '定义',
              body: '在光通信系统中，电信号不适合长距离、高带宽、低损耗传输，因此发射端先通过激光器或外置光源产生光，再用调制器把电信号承载的信息加载到光上；光信号经过光纤传输后，接收端由探测器把光重新转成电流，再经TIA和DSP恢复为数字信号。光芯片正是这个链路里负责”电和光互相转换”的底层器件。'
            },
            {
              title: '为什么它是高壁垒环节',
              body: '光芯片同时跨越半导体工艺、光学设计、高速模拟电路、封装耦合和热控制。它不像普通数字芯片只看晶体管密度，还要看出光功率、插入损耗、耦合损耗、调制带宽、消光比、响应度、暗电流、温漂、可靠性和批量良率。AI数据中心进入800G/1.6T后，每个指标都会被放大。'
            },
            {
              title: '光芯片的六大子系统',
              body: '一颗完整的光芯片（尤其是硅光PIC）可拆解为六大功能子系统：（1）光源系统——由外置InP CW激光器通过光纤或透镜耦合进芯片提供持续光源，硅本身不能发光（详见CW激光器节点）。（2）无源波导与光分配系统——包括直波导、弯曲波导、Y分支、MMI多模干涉耦合器和偏振分束旋转器PSR，负责把光分配到各通道（详见波导/分束器/耦合器节点）。（3）高速调制系统——将电信号加载到光载波上，主流结构有MZM马赫-曾德尔调制器（带宽大、成熟）和微环调制器（面积小、适合WDM）（详见MZM/微环节点）。（4）光探测系统——接收端用Ge锗材料将1310/1550nm光信号转换为光电流，后端接TIA放大（详见Ge探测器节点）。（5）热控与相移系统——利用硅热光效应通过微加热电阻调节折射率，补偿制造偏差和环境温度漂移，维持MZM偏置点和微环谐振锁定（详见热光相移器节点）。（6）高速电接口系统——通过BEOL金属互连、倒装焊微凸点或TSV连接调制器/探测器与外部Driver/TIA，是高速信号完整性的瓶颈（详见金属互连/倒装焊节点）。这六个子系统分别对应本图其余14个节点，覆盖从光源入口到电信号出口的全链路。'
            }
          ],
          table: {
            title: '光芯片核心指标',
            headers: ['指标', '含义', '为什么影响AI网络'],
            rows: [
              ['带宽', '调制器/探测器可处理的高速信号频率', '决定单lane能否从100G走向200G/400G'],
              ['插入损耗', '光经过器件后损失的功率', '损耗越大，需要更高激光功率，模块功耗和热压力上升'],
              ['耦合损耗', '光纤、激光器和硅波导之间的光功率损失', '硅光封装良率和成本核心变量'],
              ['温漂', '温度变化导致波长、折射率或谐振点漂移', '微环、MZM偏置和WDM稳定性都依赖热控制']
            ]
          },
          tech: ['发射端完成电光转换，接收端完成光电转换。', '传统光芯片偏离散器件封装，硅光芯片把波导、调制器、探测器等集成到SOI平台。', 'AI网络要求更高lane速率、更低功耗和更高端口密度。', 'PIC（Photonic Integrated Circuit，光子集成电路）：在单一芯片上集成多个光功能器件的光路系统。', 'TIA（Trans-impedance Amplifier，跨阻放大器）：把探测器微弱光电流放大为电压信号。', 'DSP（Digital Signal Processor，数字信号处理器）：在光模块中完成PAM4均衡、FEC纠错、时钟恢复。', 'SOI（Silicon-On-Insulator，绝缘体上硅）：硅光主流衬底，硅芯层+埋氧层+硅衬底三层结构。', 'InP（Indium Phosphide，磷化铟）/GaAs（Gallium Arsenide，砷化镓）：III-V族化合物半导体，用于制作激光器。'],
          upstream: ['InP/GaAs衬底', 'SOI硅光晶圆', '外延/刻蚀/光刻工艺', '高速驱动与TIA', '光纤耦合封装'],
          downstream: ['800G/1.6T光模块', '交换机', 'NIC/DPU', 'AI训练集群'],
          drivers: ['GPU集群规模扩大带来端口数量暴增。', '单端口速率提升使传统可插拔模块功耗承压。', '硅光与CPO有望降低高速电互连距离和系统功耗。'],
          market: ['外置CW光源、硅光PIC、FAU耦合、Driver/TIA、测试设备和CPO光引擎最可能受益。', '爆发窗口在800G放量、1.6T导入和CPO进入核心交换机之后。'],
          companies: ['Coherent', 'Lumentum', 'Broadcom', 'Marvell', 'Intel Silicon Photonics', '中际旭创', '新易盛', '天孚通信', '源杰科技'],
          risks: ['硅光封装耦合良率', 'CW光源供应短缺', 'CPO可维护性', '路线切换导致库存风险']
        },
        {
          id: 'cwlaser',
          label: '光源：CW激光器',
          kind: 'component',
          x: 610,
          y: 120,
          summary: '硅本身不能高效发光，所以硅光芯片通常依赖外置InP连续波激光器供光。',
          article: [
            {
              title: '外置光源为什么紧缺',
              body: '硅是间接带隙半导体，片上发光效率很低。当前主流硅光方案是用InP DFB激光器作为外置CW连续波光源，通过光纤、透镜或直接贴片方式把光耦合进硅光芯片波导。硅光模块越多，对外置CW激光器需求就越多，这就是硅光放量反而带动CW光源紧缺的根本原因。'
            },
            {
              title: '片上集成光源难在哪里',
              body: '片上集成需要把III-V族材料通过晶圆键合或外延生长集成到硅片上。难点包括晶格失配、热膨胀系数差异、缺陷密度、耦合效率、可靠性和CMOS工艺兼容性。英特尔等少数平台有较深积累，但行业大规模主流仍是外置光源。'
            }
          ],
          tech: ['DFB激光器提供窄线宽连续波光源。', 'CW光不直接携带信息，信息由后级调制器写入。', '关键指标是输出功率、RIN噪声、波长稳定性、寿命和耦合效率。', 'CW（Continuous Wave，连续波）：恒定功率、不携带信息的光载波，作为光源供后级调制器写入信号。', 'DFB（Distributed Feedback Laser，分布式反馈激光器）：通过内置布拉格光栅选择单一波长，输出窄线宽激光。', 'InP（Indium Phosphide，磷化铟）：III-V族化合物半导体，用于制作高性能激光器和调制器。'],
          upstream: ['InP外延片', 'DFB光栅', '气密封装', '温控TEC'],
          downstream: ['硅光PIC', 'CPO外置激光源', '800G/1.6T光引擎'],
          drivers: ['硅光渗透率提升', 'CPO需要外置激光源池', '1.6T端口功率预算收紧'],
          market: ['CW光源可能成为硅光放量初期最紧的环节，具备供给短缺和单价支撑逻辑。'],
          companies: ['Lumentum', 'Coherent', '源杰科技', '仕佳光子'],
          risks: ['客户认证周期长', '可靠性要求高', '片上激光长期替代']
        },
        {
          id: 'waveguide',
          label: '无源波导：硅光骨架',
          kind: 'component',
          x: 610,
          y: 360,
          summary: '波导是光在芯片上传播的通道，类似电路中的金属走线。',
          article: [
            {
              title: '波导如何约束光',
              body: 'SOI平台中常见硅芯层高度约220nm、宽度约400-500nm。硅折射率约3.45，二氧化硅约1.45，高折射率差使光在硅芯层和氧化层界面发生全内反射，从而被限制在纳米级波导中传播。这让硅光器件可以做得很小，但也带来偏振敏感和耦合难题。'
            }
          ],
          tech: ['包括直波导、弯曲波导、Y分支、MMI、多模干涉耦合器。', '插入损耗和弯曲半径决定芯片面积和链路预算。', '波导粗糙度会引入散射损耗。', 'MMI（Multi-Mode Interference，多模干涉耦合器）：利用多模波导中模式干涉实现分束/合束。', 'SOI（Silicon-On-Insulator，绝缘体上硅）：硅光主流衬底平台，硅芯层（~220nm）+ 埋氧层 + 硅衬底。', 'DUV（Deep Ultraviolet，深紫外光刻）：波长193nm的光刻技术，用于硅光波导图形化。'],
          upstream: ['SOI晶圆', 'DUV光刻', '刻蚀工艺', '氧化层包覆'],
          downstream: ['分束器', 'MZM', '微环', '探测器'],
          drivers: ['器件集成度提升需要更低损耗、更高一致性的无源波导平台。'],
          market: ['硅光代工平台和PDK能力会成为模块厂商差异化基础。'],
          companies: ['TSMC', 'GlobalFoundries', 'Tower', 'Intel', '华虹/中芯相关硅光平台'],
          risks: ['工艺偏差', '偏振敏感', '良率爬坡慢']
        },
        {
          id: 'splitter',
          label: '分束器 / 合束器 / PSR',
          kind: 'component',
          x: 610,
          y: 600,
          summary: '负责把光分配到不同路径，并处理光纤输入的偏振不确定性。',
          article: [
            {
              title: '为什么需要PSR',
              body: '光纤中传播的偏振态可能随机变化，而硅光波导通常只对特定偏振模式工作。PSR会把任意偏振分离并旋转成芯片可处理的偏振态，是光纤到硅光接口的重要组件。如果PSR损耗和串扰过大，整个模块链路预算会被吃掉。'
            }
          ],
          table: {
            title: '分束器/耦合器技术路线对比',
            headers: ['类型', 'Y分支', 'MMI (2×2/1×2)', '定向耦合器', 'PSR'],
            rows: [
              ['原理', '波导逐渐分离成两臂', '多模干涉自映像效应', '相邻波导倏逝波耦合', '非对称锥形+模式转换'],
              ['损耗', '低 (理论~3dB分束)', '低 (理论~3dB + 额外)', '低', '中等 (转换损耗)'],
              ['带宽', '宽 (C+L波段)', '中等 (~40-60nm)', '设计相关', '中等'],
              ['工艺敏感度', '高 (分叉点易受CD影响)', '中等 (对宽度偏差较容忍)', '高 (间距极敏感)', '高 (锥形尺寸精确)'],
              ['尺寸', '小', '中等 (~10-50μm)', '中等', '中等 (~100μm)'],
              ['分束比', '固定 50:50', '可设计 (如50:50/90:10)', '可调谐', 'N/A (偏振功能)'],
              ['应用', 'MZM双臂分束', '分束/合束、光开关', '功率监控、滤波', '光纤到芯片偏振管理']
            ]
          },
          tech: ['Y分支结构简单但对工艺敏感。', 'MMI利用多模干涉实现分束/合束，制造容差较好。', 'PSR关注偏振消光比、插入损耗和带宽。', 'PSR（Polarization Splitter-Rotator，偏振分束旋转器）：把光纤入射的任意偏振态分离并旋转至芯片支持的TE模式。', 'WDM（Wavelength Division Multiplexing，波分复用）：在一根光纤中间时传输多个不同波长的光信号。'],
          upstream: ['波导工艺', '光学仿真', '版图PDK'],
          downstream: ['MZM双臂结构', 'WDM复用', '光纤接口'],
          drivers: ['高集成硅光芯片需要把大量功能块通过无源器件连接起来。'],
          market: ['低损耗无源器件库提高硅光平台复用价值。'],
          companies: ['Intel', 'Broadcom', 'Ayar Labs', '代工PDK生态'],
          risks: ['损耗累积', '偏振串扰', '工艺容差']
        },
        {
          id: 'coupler',
          label: '光栅/端面耦合器',
          kind: 'component',
          x: 610,
          y: 840,
          summary: '解决9μm光纤模场和0.5μm硅波导之间的尺寸不匹配。',
          article: [
            {
              title: '两类耦合方案',
              body: '光栅耦合器从芯片表面垂直耦合，方便晶圆级测试和自动对准，但插入损耗通常更高、带宽和偏振受限。端面耦合器从芯片侧面水平耦合，损耗更低、更适合高性能模块，但需要极高精度的切割、抛光和贴装对准。'
            }
          ],
          table: {
            title: '光栅耦合 vs 端面耦合对比',
            headers: ['维度', '光栅耦合器 (Grating Coupler)', '端面耦合器 (Edge Coupler)'],
            rows: [
              ['耦合方向', '垂直 (芯片表面)', '水平 (芯片端面)'],
              ['插入损耗', '较高 (~2-5dB)', '较低 (~0.5-2dB)'],
              ['带宽', '窄 (几十nm)', '宽 (可覆盖O+C+L波段)'],
              ['偏振敏感', '高', '低'],
              ['对准自由度', '1个 (垂直方向容差大)', '3个 (X/Y/Z需精密控制)'],
              ['晶圆级测试', '适合 (可从表面直接测试)', '不适合 (需先切割芯片)'],
              ['封装复杂度', '低', '高 (需高精度切割/抛光/贴装)'],
              ['FAU贴装', '可做阵列垂直耦合', '需端面研磨和主动对准'],
              ['量产良率', '较高', '取决于端面抛光质量和贴装精度'],
              ['适用场景', '晶圆级测试、中等速率模块', '高性能/低损耗模块、CPO']
            ]
          },
          tech: ['光栅耦合器适合晶圆测试，端面耦合器适合量产高性能封装。', 'FAU光纤阵列和主动对准设备决定封装成本。', '耦合损耗每下降1dB都会改善功耗预算。', 'FAU（Fiber Array Unit，光纤阵列单元）：把多根光纤以固定间距精密排布，一次性对准硅光波导输入/输出端口。'],
          upstream: ['FAU', '透镜阵列', '主动对准设备', '胶水/封装材料'],
          downstream: ['硅光模块', 'CPO光引擎', '晶圆级测试'],
          drivers: ['1.6T/CPO需要更高通道数，耦合效率和自动化封装成为核心。'],
          market: ['天孚通信等精密光器件、FAU、耦合设备和测试厂商受益。'],
          companies: ['天孚通信', 'US Conec', 'Coherent', 'FiconTEC'],
          risks: ['封装良率', '主动对准节拍慢', '热循环可靠性']
        },
        {
          id: 'mzm',
          label: 'MZM马赫-曾德尔调制器',
          kind: 'technology',
          x: 1110,
          y: 160,
          summary: '硅光平台最主流的高速调制器结构，通过双臂相位差产生干涉调制。',
          article: [
            {
              title: '工作原理',
              body: 'MZM先用分束器把一路光分成两臂，在两臂上施加电压改变折射率，从而改变光相位，最后合束产生相长或相消干涉。硅光平台通常利用PN结反偏下的载流子色散效应实现相位调制。它尺寸较大、驱动电压较高，但带宽、线性度和工艺成熟度较好。'
            }
          ],
          tech: ['MZM（马赫-曾德尔调制器）通过分束-移相-合束干涉原理实现调制：PN结反偏下载流子耗尽效应改变折射率（等离子体色散效应），VπL（半波电压×长度）是核心效率指标，硅光MZM典型VπL约1-2V·cm。', 'MZM需闭环偏置控制（Bias Control）维持正交工作点，避免偏置漂移导致消光比下降和信号失真，通过片上光功率监测+数字PID算法实现。', '硅光MZM带宽可超过100GHz，消光比>20dB，适合200G/lane PAM4和DP-QPSK相干调制，但尺寸较大（mm级），推挽驱动需要3-5Vpp电压摆幅。', 'MZM（Mach-Zehnder Modulator，马赫-曾德尔调制器）：通过分束-移相-合束干涉原理，把电信号调制到光载波上，适合高速PAM4信号。'],
          upstream: ['PN结掺杂', '高速电极', '分束/合束器', 'Driver'],
          downstream: ['硅光发射端', '800G/1.6T模块', 'CPO光引擎'],
          drivers: ['高速调制需要比微环更稳定的宽带方案。'],
          market: ['高带宽MZM设计和低损耗硅光平台是硅光模块竞争核心。'],
          companies: ['Intel', 'Broadcom', 'Marvell', 'Ayar Labs'],
          risks: ['尺寸大', '驱动功耗', '偏置控制复杂']
        },
        {
          id: 'microring',
          label: '微环调制器',
          kind: 'technology',
          x: 1110,
          y: 400,
          summary: '利用环形谐振腔调制特定波长，尺寸小、功耗低但温度敏感。',
          article: [
            {
              title: '适合WDM但难伺候',
              body: '微环直径只有几十微米，远小于毫米级MZM。它通过改变环的谐振频率来调制某一波长，特别适合WDM多波长复用。但硅的热光系数较大，温度变化会让谐振峰漂移，因此需要精密温控和闭环校准。'
            }
          ],
          tech: ['优势是面积小、低电容、低功耗。', '难点是热漂移、制造偏差和谐振锁定。', '适合片上WDM和高密度光互联。', 'WDM（Wavelength Division Multiplexing，波分复用）：利用不同波长在同一光纤中并行传输多路光信号，微环天然适合做片上WDM。'],
          upstream: ['低损耗波导', '热调电阻', '控制算法'],
          downstream: ['WDM硅光', '片上光互联', 'CPO'],
          drivers: ['端口密度提升要求更小调制器和更高波长复用。'],
          market: ['温控IC、闭环控制、微环阵列设计可能随CPO演进受益。'],
          companies: ['Ayar Labs', 'Intel', '学术/初创硅光公司'],
          risks: ['温度漂移', '控制电路复杂', '量产一致性']
        },
        {
          id: 'eam',
          label: 'EAM电吸收调制器',
          kind: 'technology',
          x: 1110,
          y: 640,
          summary: '通过电场改变材料吸收系数实现调制，传统EML中常与DFB集成。',
          article: [
            {
              title: 'EAM与EML',
              body: '传统EML芯片把DFB激光器和EAM调制器集成在InP平台上，不需要外置CW光源，光源和调制在同一芯片完成。EAM尺寸小、驱动电压低，但在带宽、消光比、啁啾和温度稳定性之间需要折中。硅光平台也可引入Ge等材料探索电吸收调制。'
            }
          ],
          table: {
            title: '三类高速调制器技术对比',
            headers: ['维度', 'EAM (电吸收)', 'MZM (马赫-曾德尔)', '微环 (Ring)'],
            rows: [
              ['平台', 'InP (EML), Ge (硅光)', 'SOI硅光, LiNbO₃, InP', 'SOI硅光'],
              ['尺寸', '小 (~100μm)', '大 (mm级)', '极小 (~10μm)'],
              ['带宽', '中-高', '高 (>100GHz)', '中 (受RC常数限制)'],
              ['驱动电压', '低 (<2V)', '高 (需3-5V推挽)', '低 (<2V)'],
              ['消光比', '中', '高', '中-高'],
              ['温敏性', '中', '低 (偏置需控制)', '极高 (谐振漂移)'],
              ['WDM适用', '单波长 (需阵列)', '单波长 (宽带)', '天然支持多波长'],
              ['AI场景', '800G EML成熟方案', '1.6T/CPO硅光主力', '高密度CPO/片上WDM']
            ]
          },
          tech: ['基于量子限制斯塔克效应或Franz-Keldysh效应改变吸收。', '传统EML适合中长距高速模块。', '与硅光路线相比集成扩展性较弱。', 'EAM（Electro-absorption Modulator，电吸收调制器）：通过电场改变材料吸收系数来调制光强度。', 'EML（Electro-absorption Modulated Laser，电吸收调制激光器）：把DFB激光器和EAM调制器集成在同一InP芯片上，无需外置光源。', 'DFB（Distributed Feedback Laser，分布式反馈激光器）：通过内置布拉格光栅选择单一波长输出。'],
          upstream: ['InP DFB', 'EAM外延', '高速电极'],
          downstream: ['EML芯片', '800G光模块', '传统可插拔模块'],
          drivers: ['传统模块成熟、可靠、无需额外光源。'],
          market: ['800G放量仍会支撑EML需求，但长期受硅光/CPO竞争。'],
          companies: ['Lumentum', 'Coherent', '住友电工', '光迅科技'],
          risks: ['功耗和尺寸扩展', '硅光替代', 'InP产能']
        },
        {
          id: 'gepd',
          label: 'Ge锗光探测器',
          kind: 'component',
          x: 1110,
          y: 880,
          summary: '硅光接收端把1310/1550nm光信号转成电流的核心器件。',
          article: [
            {
              title: '为什么要用锗',
              body: '硅对1310nm和1550nm通信波长几乎透明，不能高效吸收，因此硅光芯片上通常外延生长锗作为吸收材料。锗带隙约0.66eV，可吸收1100-1600nm光子并产生电子-空穴对。锗和硅晶格失配约4%，外延缺陷控制是工艺难点。'
            }
          ],
          tech: ['Ge锗光探测器的关键指标包括：响应度（>0.8A/W at 1310nm）、暗电流（<100nA）、3dB带宽（>60GHz for 200G/lane）、饱和光功率（>5dBm）和工作可靠性。', '高速探测器需同时优化RC延迟（低电容<20fF）和载流子渡越时间（薄吸收层<500nm），两者在带宽和响应度之间形成trade-off。', '探测器后端需紧邻TIA跨阻放大器（倒装焊或片上集成），缩短互联寄生，将μA级光电流放大为mV级电压信号供DSP恢复。', 'TIA（Trans-impedance Amplifier，跨阻放大器）：将探测器输出的微弱光电流转换为电压信号供DSP恢复，是接收端模拟前端的核心。'],
          upstream: ['Ge外延', '低缺陷工艺', 'TIA', '金属互连'],
          downstream: ['接收端光电转换', 'DSP恢复', '光模块Rx'],
          drivers: ['单lane速率上升要求更高带宽和低噪声探测器。'],
          market: ['高质量Ge外延和高速TIA随硅光接收端放量增长。'],
          companies: ['Intel', 'Broadcom', 'GlobalFoundries生态', 'Marvell'],
          risks: ['暗电流高', '外延缺陷', '高功率饱和']
        },
        {
          id: 'thermal',
          label: '热光相移器 / 温控',
          kind: 'support',
          x: 1110,
          y: 1120,
          summary: '用温度调节硅折射率，补偿制造偏差和环境变化。',
          article: [
            {
              title: '热调为什么不可少',
              body: '硅折射率随温度变化，利用这个效应可在波导上方集成微加热电阻，调节相位或谐振波长。MZM偏置点、微环谐振点、WDM波长对齐都需要热调。问题是热调有静态功耗，大规模阵列会让模块功耗显著上升。'
            }
          ],
          tech: ['硅热光系数约1.86×10⁻⁴/°C，比LN（铌酸锂）高一个数量级，因此热调效率高但功耗大：单个加热器约1-20mW，百通道阵列总热调功耗可达数百mW到数W。', '闭环控制通过片上集成光电二极管监测光功率，经数字PID算法反馈给加热器电流源，维持MZM正交偏置点或微环谐振波长对准，锁定时间<1ms。', '相邻加热器的热串扰（Thermal Crosstalk）导致通道间折射率交叉耦合，解决方式包括加设隔热槽、优化加热器间距和改进波导材料体系。'],
          upstream: ['加热电阻', '温度传感器', '控制IC'],
          downstream: ['MZM偏置', '微环锁定', 'WDM稳定'],
          drivers: ['高通道数硅光芯片需要自动校准和长期稳定运行。'],
          market: ['低功耗热调、控制算法和监测光电二极管需求增加。'],
          companies: ['硅光平台厂商', '模拟控制IC厂商'],
          risks: ['静态功耗', '热串扰', '控制复杂']
        },
        {
          id: 'electrical',
          label: '金属互连 / 倒装焊接口',
          kind: 'component',
          x: 1110,
          y: 1360,
          summary: '连接调制器、探测器、Driver、TIA和外部封装的高速电接口。',
          article: [
            {
              title: '高速电接口为什么越来越重要',
              body: '200G/lane以上信号对寄生电感、电容、走线损耗和反射极其敏感。高端硅光芯片会把Driver/TIA通过倒装焊贴近PIC，甚至与交换ASIC共封装，以缩短电通道。TSV、微凸点、低损耗基板和SI/PI仿真会成为封装核心能力。'
            }
          ],
          tech: ['硅光芯片BEOL（后段工艺）包含多层金属互连（通常Cu达4-8层），用于连接MZM高速电极、微加热电阻、Ge探测器输出和芯片Pad，金属走线在高频下的趋肤效应和寄生效应限制信号完整性。', '倒装焊（Flip-Chip Bumping）通过Cu pillar微凸点（间距40-55μm）将Driver/TIA芯片倒扣在硅光PIC上，互连长度从mm级（金线键合）降至<100μm，大幅降低寄生电感和信号反射。', '高速电封装需同时解决SI（信号完整性——阻抗匹配、串扰、回损）、PI（电源完整性——IR drop、去耦电容配置）和散热——热通孔和TIM材料，三者相互关联。', 'TSV（Through-Silicon Via，硅通孔）：垂直贯穿硅片的导电通道，实现堆叠芯片之间的电气连接。', 'BEOL（Back End of Line，后段工艺）：晶体管制造完成后金属互连层的制备工艺，硅光芯片的射频性能受BEOL的介质损耗和金属电阻率约束。'],
          upstream: ['BEOL金属', '微凸点', 'ABF/玻璃基板', 'Driver/TIA'],
          downstream: ['硅光模块', 'CPO', '交换机ASIC互联'],
          drivers: ['SerDes速率提升让电互连距离成为瓶颈。'],
          market: ['先进封装、低损耗基板、倒装焊和测试设备增长。'],
          companies: ['ASE', 'Amkor', 'TSMC', 'Broadcom', 'Marvell'],
          risks: ['封装良率', '热应力', '高速测试成本']
        },
        {
          id: 'emlroute',
          label: '传统EML路线',
          kind: 'route',
          x: 1660,
          y: 280,
          summary: 'InP DFB激光器和EAM调制器集成，成熟可靠，不需要外置光源。',
          table: {
            title: 'EML路线特点',
            headers: ['维度', '特点'],
            rows: [
              ['优势', '成熟、可靠、链路预算清晰，不需要外置CW光源'],
              ['短板', '多通道集成和成本扩展较难，功耗/尺寸随速率提升承压'],
              ['适用', '传统可插拔光模块、中长距高速互联'],
              ['市场逻辑', '800G放量仍受益，但长期看1.6T/CPO会推动硅光渗透']
            ]
          },
          tech: ['EML把DFB激光器和EAM电吸收调制器单片集成在同一InP芯片上，激光器负责发出连续光，调制器利用量子限制斯塔克效应改变吸收系数将电信号加载到光载波上。', 'InP EML的集成方案不需要外置CW光源和光纤耦合光源，系统链路更简化——光源和调制在同一芯片内部完成，耦合损耗更低、可靠性更高。', 'EML封装相对传统（TO-CAN或BOX气密封装），系统架构简单，客户认证流程成熟。但多通道扩展困难（每个通道需要独立EML芯片），成本和尺寸随速率上升呈线性增长。', 'EML（Electro-absorption Modulated Laser，电吸收调制激光器）：在InP衬底上单片集成DFB激光器和EAM调制器，是800G可插拔模块的主流光源方案。', 'DBR（Distributed Bragg Reflector，分布式布拉格反射镜）：由多层交替折射率材料构成的反射镜，DFB激光器的光栅结构实现单一波长选择输出。'],
          upstream: ['InP DFB', 'EAM外延', '气密封装'],
          downstream: ['800G EML模块', '交换机光口'],
          drivers: ['成熟供应链和客户认证支撑短期放量。'],
          market: ['EML在800G阶段仍有强需求，InP产能和良率决定供给。'],
          companies: ['Lumentum', 'Coherent', '住友电工', '光迅科技'],
          risks: ['硅光路线替代', '高通道集成不足', '价格竞争']
        },
        {
          id: 'siliconroute',
          label: '硅光路线',
          kind: 'route',
          x: 1660,
          y: 650,
          summary: '在硅平台集成波导、调制、探测和部分无源器件，长期适合高密度低功耗光互联。',
          article: [
            {
              title: '为什么硅光有潜力',
              body: '硅光把大量光学功能做进CMOS兼容平台，理论上可以像芯片一样规模化制造，并且更容易和Driver、TIA、交换ASIC、CPO封装结合。它能解决传统离散光器件在1.6T/3.2T时代面临的尺寸、通道数、功耗和装配复杂度问题。真正难点不在“能不能做”，而在外置光源、耦合封装、热控制、良率和测试成本能否被量产体系消化。'
            }
          ],
          table: {
            title: '硅光 vs 传统EML路线',
            headers: ['维度', '传统EML', '硅光'],
            rows: [
              ['光源', 'DFB和EAM同芯片集成，不额外需要CW光源', '硅不能发光，通常需要外置InP CW光源'],
              ['集成度', '多通道扩展较难', '波导、调制、探测、WDM可高密度集成'],
              ['功耗潜力', '速率上升后功耗压力增加', '低损耗短互连和CPO结合后有系统级降功耗潜力'],
              ['制造', 'III-V光芯片工艺，产能扩展慢', 'CMOS兼容平台，长期有规模制造潜力'],
              ['瓶颈', 'InP良率、调制带宽、封装成本', 'CW光源、耦合封装、热调功耗、测试复杂']
            ]
          },
          tech: ['SOI平台集成波导、分束、MZM/微环、Ge探测器。', '外置CW激光器提供光源。', '适合CPO、WDM和高通道密度。', 'CMOS（Complementary Metal-Oxide-Semiconductor，互补金属氧化物半导体）：标准逻辑芯片制造工艺，硅光利用CMOS代工厂规模化制造光芯片。', 'CPO（Co-packaged Optics，共封装光学）：把光引擎和交换ASIC封装在同一基板上，缩短高速电信号传输距离。', 'PIC（Photonic Integrated Circuit，光子集成电路）：在单一芯片上集成多个光功能器件。'],
          upstream: ['SOI晶圆', 'CW光源', 'FAU耦合', 'Driver/TIA', '硅光PDK'],
          downstream: ['1.6T/3.2T模块', 'CPO交换机', 'AI数据中心'],
          drivers: ['端口速率提高', '模块功耗限制', 'CPO需要更短电互连'],
          market: ['CW光源、硅光PIC、耦合封装、CPO光引擎、测试设备是弹性最大环节。'],
          companies: ['Intel', 'Broadcom', 'Marvell', 'Ayar Labs', '中际旭创', '新易盛'],
          risks: ['封装良率', '热调功耗', '客户导入节奏']
        },
        {
          id: 'module',
          label: '光模块封装',
          kind: 'product',
          x: 2140,
          y: 390,
          summary: '把光芯片、DSP、Driver/TIA、PCB、光纤接口和散热封成可插拔模块或光引擎。',
          article: [
            {
              title: '可插拔 vs CPO：两种封装路线',
              body: '当前主流是可插拔模块（QSFP-DD/OSFP），光芯片和DSP封装在独立模块壳体中，通过前面板电连接器插到交换机端口。优点是标准化、可互换、运维方便、供应链成熟。CPO（Co-packaged Optics）把光引擎和交换ASIC直接封装在同一基板上，缩短高速SerDes电信号从交换芯片到光引擎的距离（从几厘米降到几毫米），大幅降低信号损耗和功耗。但CPO的代价是光引擎不再可插拔——交换机坏了光引擎跟着报废，维修和升级复杂度显著上升。1.6T时代可插拔仍为主流，3.2T/102.4T时代CPO可能逐渐渗透核心交换机。'
            },
            {
              title: '模块封装：从手动对准到自动化量产',
              body: '800G/1.6T光模块的封装已从劳动密集型向高精度自动化转变。核心工序包括：FAU光纤阵列与硅光波导端面的主动对准（精度需求<0.1μm，是关键良率瓶颈）、激光焊接或胶粘固定（热循环可靠性要求-40°C到85°C）、DSP和Driver/TIA芯片的SMT贴片或倒装焊、整机金丝键合和信号完整性测试。800G模块的封装良率从量产初期的60-70%已提升到85-90%，但1.6T模块因更高的通道数和更严的射频要求，良率预计初期仅50-60%。封装代工是中际旭创、Coherent（Ciena）、Fabrinet等核心模块厂商的制造环节壁垒。Fabrinet作为独立光模块代工厂，2026年营收预计超过$40亿，占全球高速光模块代工约30%份额。'
            }
          ],
          table: {
            title: '可插拔模块 vs CPO光引擎对比',
            headers: ['维度', '可插拔模块 (Pluggable)', 'CPO光引擎'],
            rows: [
              ['封装位置', '前面板独立模块', '与交换ASIC同一基板'],
              ['SerDes距离', '几厘米 (面板到ASIC)', '几毫米 (片上/基板内)'],
              ['信号损耗', '较高 (长PCB走线)', '极低 (短互连)'],
              ['功耗', '较高 (每个模块独立DSP+散热)', '较低 (缩短互连可降SerDes功率)'],
              ['可维护性', '好 (可热插拔替换)', '差 (光引擎故障需换整板)'],
              ['标准化', '成熟 (QSFP-DD/OSFP/CFP)', '不统一 (各厂商私有)'],
              ['供应链', '成熟、多厂商竞争', '早期、依赖单一代工'],
              ['良率', '模块级测试替换成本低', '封装级报废成本高'],
              ['适用代际', '800G/1.6T主流', '3.2T/102.4T可能导入'],
              ['AI场景', '当前所有AI集群', '未来超大规模核心交换']
            ]
          },
          tech: ['可插拔模块采用OSFP/QSFP-DD标准化形态，需满足MSA功耗、散热和EMI兼容性要求，800G模块功耗12-15W。', 'CPO光引擎关注与交换ASIC共封装方案（CoWoS/硅桥），需解决外置CW激光源可靠性、FAU耦合良率和可维护性问题。', '光模块测试包括眼图（Eye Mask Margin）、BER（误码率）、TDECQ（发射色散眼图闭合）、温循（-40°C到85°C）、老化和互操作验证，1.6T测试时间比800G增加2-3倍。', 'BER（Bit Error Rate，误码率）：数字信号传输中错误比特数与总比特数的比值，是光模块链路质量的核心指标。', 'OSFP（Octal Small Form-factor Pluggable，八通道小型可插拔）/ QSFP-DD（Quad SFP Double Density，四通道双密度）：800G光模块两种主流封装形态。', 'TDECQ（Transmitter and Dispersion Eye Closure for PAM4，发射色散眼图闭合四电平）：PAM4信号发射质量的核心测试指标。'],
          upstream: ['光芯片', 'DSP', 'PCB', 'FAU', '散热材料'],
          downstream: ['交换机', 'NIC', 'AI训练网络'],
          drivers: ['AI集群每个端口都需要高速光互联，模块是最直接放量环节。'],
          market: ['800G量产和1.6T导入带来光模块厂商收入增长；CPO成熟后光引擎价值链重分配。'],
          companies: ['中际旭创', '新易盛', 'Coherent', 'Fabrinet', '天孚通信'],
          risks: ['客户压价', '库存周期', '技术路线切换']
        },
        {
          id: 'ai',
          label: 'AI集群需求',
          kind: 'demand',
          x: 2140,
          y: 790,
          summary: 'GPU训练和推理集群是光芯片需求暴涨的最终来源。',
          tech: ['Scale-out网络需要大量800G/1.6T端口。', 'MoE训练、长上下文推理和RAG访问提高东西向流量。', 'GPU越贵，网络越不能成为利用率瓶颈。', 'NCCL（NVIDIA Collective Communications Library，NVIDIA集合通信库）：GPU间通信的底层软件库，负责AllReduce等集合操作。', 'RDMA（Remote Direct Memory Access，远程直接内存访问）：网卡直接读写远端内存，绕过CPU内核。', 'RAG（Retrieval-Augmented Generation，检索增强生成）：从外部知识库检索相关文档作为模型推理输入。'],
          upstream: ['光模块', '交换机', 'NIC/DPU', 'NCCL/RDMA'],
          downstream: ['大模型训练', '推理API', 'Agent应用'],
          drivers: ['GPU集群规模扩大、单GPU通信量提升、推理调用量增长。'],
          market: ['光芯片、光模块、交换芯片和网络调优会持续受益于AI资本开支。'],
          companies: ['AWS', 'Azure', 'Google', 'Meta', 'CoreWeave', 'OpenAI'],
          risks: ['AI资本开支放缓', '客户自研压价', '技术路线不确定']
        }
      ],
      edges: [
        ['opticalchip', 'cwlaser'], ['opticalchip', 'waveguide'], ['opticalchip', 'mzm'], ['cwlaser', 'waveguide'], ['waveguide', 'splitter'],
        ['splitter', 'mzm'], ['splitter', 'microring'], ['splitter', 'coupler'], ['coupler', 'module'], ['mzm', 'siliconroute'],
        ['microring', 'siliconroute'], ['gepd', 'siliconroute'], ['thermal', 'siliconroute'], ['electrical', 'siliconroute'],
        ['eam', 'emlroute'], ['emlroute', 'module'], ['siliconroute', 'module'], ['module', 'ai']
      ]
    },
    'l3-optics': {
      title: '光模块产业链深度拆解',
      subtitle: '光通信产业链中的收发器分支：从光芯片、DSP、Driver/TIA、PCB、封装测试到AI交换机端口',
      scope: '产业定位：光通信产业链 → 光传输设备/数据中心互联 → 光模块。光模块不是整个光通信，只是负责在交换机、服务器、路由器等设备端口完成光电转换的收发器部件；光芯片又是光模块上游BOM中的一部分。',
      thesis: '光模块的本质是“光电转换+高速信号处理+光纤接口”的可插拔或共封装单元。AI数据中心带来两条增长线：一是GPU集群端口数量暴涨，推动800G光模块出货；二是交换容量继续上升，推动1.6T、LPO、硅光和CPO路线。真正要看清光模块，必须拆到光芯片、DSP、Driver/TIA、FAU、PCB、散热、测试和下游交换机架构。',
      color: layerColors[3],
      width: 2700,
      height: 1700,
      lanes: ['光通信定位', '光模块BOM', '封装测试/路线', '下游需求'],
      nodes: [
        {
          id: 'opticalcomm',
          label: '光通信产业链',
          kind: 'industry',
          x: 80,
          y: 190,
          summary: '用光信号承载信息的通信产业，覆盖接入网、城域网、骨干网、海缆、数据中心互联和AI集群互联。',
          flow: {
            title: '图：光通信中的位置关系',
            steps: ['信息/数据流', '电信号', '光模块完成电光转换', '光纤传输', '光模块完成光电转换', '交换机/服务器处理']
          },
          article: [
            {
              title: '光通信不是光模块',
              body: '光通信是大产业，核心是用光信号进行信息传输，优势是带宽高、损耗低、抗电磁干扰强。它包括光纤光缆、光器件、光模块、光传输设备、交换路由设备、运营商网络、数据中心互联和海底光缆等多个层级。光模块只是其中的“端口收发器”，负责设备电信号和光纤光信号之间的转换。'
            }
          ],
          tech: ['物理层由光源、调制、光纤传输、探测和电信号恢复组成。', '系统层包含交换机、路由器、传输设备、光放大、波分复用和网络控制。', 'DCI（Data Center Interconnect，数据中心互联）：连接多个数据中心园区的高速光传输链路。'],
          upstream: ['光纤预制棒', '光芯片', '电子芯片', '精密封装'],
          downstream: ['运营商网络', '数据中心', 'AI训练集群', '云骨干网'],
          drivers: ['AI数据中心东西向流量增长', '云服务区域互联', '运营商骨干升级'],
          market: ['光通信大周期里，AI最先拉动的是数据中心短距高速光模块，然后外溢到DCI、相干和骨干扩容。'],
          companies: ['中际旭创', '新易盛', 'Coherent', 'Ciena', '华为', 'Arista'],
          risks: ['不同分支需求周期不同，不能把光模块景气直接等同整个光通信景气']
        },
        {
          id: 'moduledef',
          label: '什么是光模块',
          kind: 'core',
          x: 520,
          y: 180,
          summary: '光模块是插在交换机、服务器网卡、路由器等设备端口上的光收发器，完成电信号和光信号互转。',
          flow: {
            title: '图：光模块内部信号链',
            steps: ['Host ASIC/SerDes', 'DSP或Retimer', 'Driver驱动', '激光器/调制器发光', '光纤', '探测器接收', 'TIA放大', 'DSP恢复信号']
          },
          article: [
            {
              title: '光模块的功能',
              body: '发送端从交换芯片或网卡拿到高速电信号，经DSP均衡/FEC/编码后，由Driver驱动激光器或调制器，把信息加载到光上；接收端由探测器把光转成微弱电流，TIA放大后再交给DSP恢复为电信号。它是设备端口和光纤链路之间的标准化接口。'
            },
            {
              title: '为什么AI让光模块变重要',
              body: 'AI训练集群不是少量南北向流量，而是大量GPU服务器之间的东西向通信。每台服务器、每台交换机都需要高速端口，端口数量乘以速率代际，直接变成光模块需求。400G到800G再到1.6T，本质是AI集群把端口带宽、功耗和密度逼到新代际。'
            }
          ],
          tech: ['可插拔形态包括QSFP-DD、OSFP等。', '核心指标包括速率、距离、功耗、误码率、温度范围、FEC、链路预算和互操作性。', '800G常见8x100G或4x200G，1.6T走向8x200G或4x400G。', 'SerDes（Serializer/Deserializer，串行器/解串器）：把并行数据转为高速串行信号，交换芯片和光模块之间的电接口。', 'FEC（Forward Error Correction，前向纠错）：在发送端添加冗余校验位，接收端可纠正传输错误，改善链路误码率。', 'PAM4（Pulse Amplitude Modulation 4-level，四电平脉冲幅度调制）：每个符号承载2bit信息（00/01/10/11），是800G光模块的主流调制格式。'],
          upstream: ['光芯片', 'DSP', 'Driver/TIA', 'PCB', 'FAU/连接器', '散热件'],
          downstream: ['交换机端口', 'NIC/DPU', 'DCI设备', 'AI集群网络'],
          drivers: ['GPU集群端口数量增长', '交换机容量升级', '训练通信和推理流量增长'],
          market: ['800G放量带来收入弹性，1.6T导入带来单价和技术壁垒提升。'],
          companies: ['中际旭创', '新易盛', 'Coherent', 'Fabrinet', 'Finisar/II-VI'],
          risks: ['客户集中', '价格年降', '新技术路线切换']
        },
        {
          id: 'opticalchip',
          label: '光芯片 / 硅光PIC',
          kind: 'component',
          x: 950,
          y: 100,
          summary: '光模块BOM里完成发光、调制、探测或片上光路集成的核心上游。',
          drillKey: 'l3-laser',
          article: [
            {
              title: '它只是光模块的一部分',
              body: '光芯片不是光模块本身，而是光模块中负责光电转换的底层器件。传统路线包括DFB、EML、VCSEL、PIN/APD探测器；硅光路线则把波导、调制器、探测器、分束器等集成到硅光PIC上，但通常仍需要外置InP CW光源。'
            },
            {
              title: '光芯片BOM占比与价值分布',
              body: '在800G光模块总BOM中，光芯片占比约30-40%（传统EML路线），硅光方案中光芯片（PIC+CW光源）占比略高约35-45%。具体拆分：EML激光器芯片占模块BOM约15-20%，硅光PIC约20-25%，CW光源约8-12%，Ge探测器约5-8%，硅光调制器约8-10%。不同规格差异显著——SR短距用VCSEL芯片单价仅$1-3，而FR长距EML芯片单价$15-30，是模块成本差异的核心来源。随着1.6T导入和硅光渗透提升，光芯片在BOM中的价值占比还在上升——因为DSP/Retimer在LPO方案中被简化或去除，光芯片的相对价值更加突出。'
            }
          ],
          tech: ['传统分立光芯片路线：DFB/EML激光器芯片负责发光+数据写入，PIN/APD探测器负责光转电流，各器件独立封装后通过TOSA/ROSA组装。', '硅光PIC路线：把波导、分束器、MZM调制器、Ge探测器等集成到SOI晶圆上，利用CMOS工艺规模化制造，但需外置InP CW激光器供光。', '光芯片价值占800G模块BOM 30-45%，且随LPO去DSP化占比进一步上升。', 'PIC（Photonic Integrated Circuit，光子集成电路）：在单一芯片上集成多个光功能器件的光路系统（详见L3激光器层：光芯片节点）。'],
          upstream: ['InP/GaAs/SOI晶圆', '外延', '光刻刻蚀', '耦合封装'],
          downstream: ['TOSA/ROSA', '硅光模块', 'CPO光引擎'],
          drivers: ['800G/1.6T提高单lane带宽，光芯片良率和性能成为模块瓶颈。'],
          market: ['CW光源、EML、硅光PIC、Ge探测器、耦合封装会随硅光渗透率提升增长。'],
          companies: ['Lumentum', 'Coherent', '源杰科技', '光迅科技', 'Intel Silicon Photonics'],
          risks: ['良率', '可靠性认证', '硅光路线替代传统路线']
        },
        {
          id: 'dsp',
          label: 'DSP / Retimer',
          kind: 'component',
          x: 950,
          y: 350,
          summary: '高速电信号处理芯片，负责PAM4均衡、FEC、时钟恢复和链路训练。',
          article: [
            {
              title: '为什么DSP重要',
              body: '高速PAM4信号经过PCB、连接器、光电器件后会出现损耗、噪声和码间串扰。DSP通过均衡、FEC、CDR等算法把信号恢复到可判决状态。速率越高，DSP越复杂、功耗越高。LPO路线试图减少DSP，但会把链路稳定性压力转移给交换芯片SerDes和系统调试。'
            },
            {
              title: 'DSP市场格局与竞争',
              body: '光模块DSP市场由Marvell和Broadcom双寡头主导，2026年合计份额约85%。Marvell的Nova系列（5nm工艺）是800G DSP的主力产品，功耗约10-12W/模块；Broadcom的BCM88000系列覆盖800G和1.6T。两者也在向LPO路线演进——Marvell的线性DSP（Triton系列可在LPO和DSP模式间切换）和Broadcom的线性直驱方案代表了中间路线。Credo是LPO线性Driver/TIA芯片的领先者，2026年LPO模拟芯片市场约$3-5亿。DSP代际演进与光模块速率同频：400G DSP用16nm，800G用7nm/5nm，1.6T需3nm——每代功耗本应下降但因复杂度上升实际持平在10-15W。'
            }
          ],
          table: {
            title: 'DSP与LPO的权衡',
            headers: ['方案', '优点', '代价'],
            rows: [
              ['传统DSP模块', '链路鲁棒、互操作性强、适合较长距离', '功耗高、成本高、延迟略高'],
              ['LPO线性直驱', '低功耗、低成本、低延迟', '距离短、调试难、依赖交换机SerDes质量']
            ]
          },
          tech: ['PAM4均衡器利用FFE（前馈均衡）和DFE（判决反馈均衡）消除码间串扰，是DSP中的核心算法模块，占用DSP总功耗约30%。', 'FEC（前向纠错）通过添加冗余校验位让接收端纠正传输错误，OFEC和C-FEC是800G/1.6T的常用编码方案。', 'CDR（时钟数据恢复）从含噪声的信号中提取时钟并重定时数据比特，保证发端和收端时钟同步。', 'SerDes链路训练通过握手协议协商均衡参数（CTLE增益、DFE tap系数等），优化互连链路的信号质量。', 'DSP（Digital Signal Processor，数字信号处理器）：在光模块中完成PAM4均衡、FEC纠错和时钟恢复，是决定模块功耗和技术壁垒的核心芯片。', 'LPO（Linear-drive Pluggable Optics，线性驱动可插拔光学）：去掉或简化DSP以降低功耗，让交换机SerDes直接驱动光引擎。'],
          upstream: ['先进制程', '高速ADC/DAC', 'SerDes IP'],
          downstream: ['800G/1.6T模块', '交换机兼容', '链路稳定性'],
          drivers: ['速率提升带来信号完整性压力。'],
          market: ['Marvell/Broadcom等DSP、Credo线性方案和测试设备受益。'],
          companies: ['Marvell', 'Broadcom', 'Credo', 'MaxLinear'],
          risks: ['功耗过高', 'LPO替代部分DSP', '先进制程成本']
        },
        {
          id: 'drivertia',
          label: 'Driver / TIA',
          kind: 'component',
          x: 950,
          y: 590,
          summary: '发射端驱动调制器/激光器，接收端放大探测器微弱电流。',
          article: [
            {
              title: 'Driver：发射端的功率放大器',
              body: 'Driver芯片接收DSP输出的高速电压信号，将其放大到足够的电压摆幅来驱动调制器（MZM或EAM）或直接调制激光器。800G模块Driver带宽要求超过40GHz，输出摆幅需2-5Vpp驱动MZM。200G/lane时Driver功耗从约0.5W上升到约1.5W，散热成为设计难点。Driver的关键参数包括带宽（决定信号上升时间）、输出摆幅（决定调制效率）、线性度（影响PAM4眼图质量）和功耗。高速Driver通常使用SiGe BiCMOS或InP工艺，先进制程可降低功耗但耐压受限。MACOM和Semtech是800G线性Driver的主要供应商，2026年市场份额合计超过60%。'
            },
            {
              title: 'TIA：接收端的第一道放大器',
              body: 'TIA（Trans-impedance Amplifier）连接在光电探测器之后，负责把探测器输出的nA级到μA级光电流转换成mV级到V级的电压信号。TIA的噪声决定了光模块接收灵敏度的下限——噪声越低，可检测的光信号越弱，链路预算越大。单lane从100Gbps到200Gbps，TIA带宽需从约30GHz提升到60GHz以上，噪声控制难度倍增。TIA通常与探测器集成在同一封装（ROSA内），通过倒装焊缩短互连寄生。高端TIA产品由MACOM、Semtech和Broadcom主导，单颗价格在$5-15之间，占800G模块BOM约5-8%。2026年200G/lane TIA需求随1.6T模块导入放量，市场空间预计从$8亿增至$15亿。'
            }
          ],
          tech: ['Driver芯片提供高速电压/电流摆幅驱动EAM、MZM或VCSEL，800G场景带宽需超过40GHz，输出摆幅2-5Vpp。', 'TIA跨阻放大器把探测器nA级到mA级光电流转为电压信号，噪声系数直接决定模块接收灵敏度下限。', '关键指标包括带宽、噪声、线性度、功耗和输入输出匹配——200G/lane时这些指标的折中难度显著上升。', 'TIA（Trans-impedance Amplifier，跨阻放大器）：将探测器输出的微弱光电流转换为电压信号，是光模块接收端模拟前端的核心。', 'VCSEL（Vertical-Cavity Surface-Emitting Laser，垂直腔面发射激光器）：从芯片表面垂直出光的激光器，适合短距多模光纤传输。', 'SiGe BiCMOS（硅锗双极互补金属氧化物半导体）：高速模拟IC的主流工艺平台，兼顾速度和集成度。'],
          upstream: ['高速模拟IC', '封装走线', '电源完整性'],
          downstream: ['TOSA/ROSA', '硅光PIC', 'DSP'],
          drivers: ['单lane速率从100G到200G，模拟前端难度上升。'],
          market: ['高带宽Driver/TIA、线性TIA和共封装短互连方案需求增长。'],
          companies: ['MACOM', 'Semtech', 'Marvell', 'Broadcom'],
          risks: ['噪声和功耗折中', '高速测试困难', '被集成进DSP或光引擎']
        },
        {
          id: 'opticalsub',
          label: 'TOSA / ROSA / 光引擎',
          kind: 'assembly',
          x: 950,
          y: 830,
          summary: '把光芯片、透镜、隔离器、探测器、FAU等封成发射/接收光组件。',
          tech: ['TOSA（Transmitter Optical Sub-Assembly）把EML激光器、透镜、隔离器和FAU光纤阵列封装成发射光组件，800G模块TOSA中包含4-8个光通道，尺寸仅约10×5×3mm。', 'ROSA（Receiver Optical Sub-Assembly）把Ge探测器和TIA集成封装，接收光信号并转换为电流，通道数匹配TOSA的4-8通道。', '硅光模块趋向更集成的PIC光引擎（把TOSA/ROSA功能合并到单一PIC芯片），CPO进一步把光引擎贴近交换ASIC缩短电通道。', '主动对准（Active Alignment）通过实时监测耦合功率驱动微调台实现光纤-PIC精确对准（精度<0.1μm），精度高但节拍慢（每通道30-60秒），是大规模量产的瓶颈工序。', 'TOSA（Transmitter Optical Sub-Assembly，发射光组件）/ ROSA（Receiver Optical Sub-Assembly，接收光组件）：分别把激光器/调制器和探测器/透镜等封成标准化光学子组件。'],
          upstream: ['光芯片', '透镜/隔离器', 'FAU', '陶瓷/金属管壳'],
          downstream: ['光模块整机', 'CPO光引擎'],
          drivers: ['高速多通道提高封装复杂度和单件价值。'],
          market: ['精密光器件、FAU、主动对准设备和光引擎封装受益。'],
          companies: ['天孚通信', 'Coherent', 'Fabrinet', '中际旭创'],
          risks: ['封装节拍慢', '耦合良率', '温循可靠性']
        },
        {
          id: 'pcbthermal',
          label: 'PCB / 电源 / 散热',
          kind: 'component',
          x: 950,
          y: 1070,
          summary: '高速电通道、供电完整性和模块散热的基础。',
          tech: ['高速PCB要控制阻抗、损耗、串扰和回流路径。', '800G/1.6T模块功耗高，OSFP/QSFP-DD散热结构影响可靠性。', '电源噪声会影响激光器、Driver和DSP。'],
          upstream: ['低损耗板材', '电源管理IC', '导热材料', '结构件'],
          downstream: ['模块良率', '温度范围', '交换机端口密度'],
          drivers: ['速率和功耗同时提升，模块热设计从配角变成关键。'],
          market: ['低损耗PCB、散热片、导热材料、PMIC和热仿真服务增长。'],
          companies: ['生益科技', '沪电股份', 'Shengyi', 'Delta', 'Laird'],
          risks: ['热失效', '信号完整性不达标', '材料成本']
        },
        {
          id: 'connector',
          label: 'FAU / MPO / LC连接器',
          kind: 'component',
          x: 950,
          y: 1310,
          summary: '光从模块进入光纤的机械光学接口。',
          tech: ['FAU（Fiber Array Unit）光纤阵列把12-48根光纤以<125μm间距精密排布到V形槽中，一次性对准硅光波导输入端口，是硅光模块封装的关键光学接口组件。', 'MPO/MTP高密度多芯连接器支持12/24/48芯一次插拔连接，适合AI数据中心leaf-spine高密度光纤布线场景（单台交换机需数百个MPO端口）。', '端面清洁度和插损（IL<0.3dB）/回损（RL>55dB）是光纤连接的核心质量指标，端面污染是数据中心网络故障的第一大原因。', 'FAU（Fiber Array Unit，光纤阵列单元）：把多根光纤以固定间距精密排布，一次性对准硅光波导输入/输出端口。', 'MPO（Multi-fiber Push On，多芯光纤推入式连接器）：高密度多芯光纤连接器，单次插接可连接12/24/48芯光纤。', '自动光纤端面检测（Automated Fiber Inspection）结合AI视觉识别污染和划痕，在AI数据中心运维中快速普及。'],
          upstream: ['陶瓷插芯', '光纤阵列', '研磨设备', '检测设备'],
          downstream: ['光模块', '机房布线', '交换机端口'],
          drivers: ['高密度端口和多通道硅光提高精密连接器价值量。'],
          market: ['精密FAU、MPO连接器、清洁检测和自动化耦合设备增长。'],
          companies: ['天孚通信', 'US Conec', 'Senko', '长飞光纤'],
          risks: ['端面污染', '对准良率', '价格竞争']
        },
        {
          id: 'standard',
          label: '规格路线：SR/DR/FR/LR',
          kind: 'route',
          x: 1410,
          y: 200,
          summary: '光模块按距离和光纤类型分化，不同路线对应不同光芯片和封装。',
          table: {
            title: '常见数据中心光模块规格',
            headers: ['规格', '典型距离/场景', '技术关注点'],
            rows: [
              ['SR/VR', '机房内短距，多模或超短距', 'VCSEL/多模、成本和功耗'],
              ['DR', '500m左右单模，AI机房常见', 'EML/硅光、并行单模、耦合成本'],
              ['FR', '2km级数据中心互联', 'WDM、链路预算、温控'],
              ['LR/ZR', '10km到80km+ DCI/城域', '相干DSP、光放大、色散补偿']
            ]
          },
          tech: ['距离越长，光源、调制、接收灵敏度和DSP复杂度越高。', 'AI训练集群大量需求集中在数据中心内部和园区互联。', 'SR（Short Reach，短距）/ DR（Data Rate，单模500m）/ FR（2km）/ LR（Long Reach，10km+）：光模块按传输距离分类的IEEE规格代号。', 'WDM（Wavelength Division Multiplexing，波分复用）：在一根光纤中同时传输多个不同波长的光信号以提升总带宽。'],
          upstream: ['光芯片', 'DSP', '光纤类型', '连接器'],
          downstream: ['交换机', 'DCI设备', '云骨干'],
          drivers: ['不同距离场景同时升级到更高速率。'],
          market: ['AI短距DR需求最强，DCI扩容会带动相干模块。'],
          companies: ['中际旭创', '新易盛', 'Coherent', 'Cisco'],
          risks: ['规格切换', '客户定制化', '库存错配']
        },
        {
          id: 'siliconroute',
          label: '硅光 / LPO / CPO路线',
          kind: 'route',
          x: 1410,
          y: 520,
          summary: '为解决1.6T以上功耗、尺寸和电互连问题出现的路线组合。',
          table: {
            title: '技术路线差异',
            headers: ['路线', '解决什么问题', '新瓶颈'],
            rows: [
              ['硅光', '提高集成度，适合多通道和CPO', 'CW光源、耦合封装、热调功耗'],
              ['LPO', '降低DSP功耗和成本', '链路稳定性、互操作、距离受限'],
              ['CPO', '缩短交换ASIC到光引擎电距离', '可维护性、外置激光源、封装良率']
            ]
          },
          tech: ['硅光路线在SOI平台上把波导、分束器、MZM/微环调制器、Ge探测器等集成到单一PIC上，利用CMOS代工厂规模化制造优势降低光器件成本。', 'LPO（线性直驱）去除或简化光模块内的DSP芯片，让交换芯片SerDes通过模拟链路直接驱动光引擎，800G模块功耗从12-15W降至5-8W，功耗降低40-50%。', 'CPO（共封装光学）把光引擎封装在交换ASIC同一基板上，高速SerDes电通道从5-10英寸（面板走线）缩短至毫米级（CoWoS基板内），功耗降30-50%，是实现102.4T交换机端口密度的必经路线。', 'CPO（Co-packaged Optics，共封装光学）：把光引擎和交换ASIC封装在同一基板上，缩短高速电信号到光引擎的距离。', 'LPO（Linear-drive Pluggable Optics，线性驱动可插拔光学）：去掉DSP，用线性模拟链路直接驱动光引擎，降低功耗和成本。', '硅光+CPO+LPO是1.6T/3.2T时代的路线组合，各自解决集成度、功耗和信号完整性三个维度的问题。'],
          upstream: ['硅光PIC', 'CW光源', '线性Driver/TIA', '先进封装'],
          downstream: ['1.6T/3.2T', '高容量交换机', 'AI核心网络'],
          drivers: ['交换芯片容量提升到51.2T/102.4T后，端口功耗和面板密度成为瓶颈。'],
          market: ['CW光源、CPO光引擎、硅光代工、线性模拟芯片和封装测试可能暴涨。'],
          companies: ['Broadcom', 'NVIDIA', 'Ayar Labs', 'Marvell', 'Intel'],
          risks: ['路线导入节奏', '标准不统一', '可维护性争议']
        },
        {
          id: 'testing',
          label: '封装 / 测试 / 可靠性',
          kind: 'manufacturing',
          x: 1410,
          y: 840,
          summary: '光模块量产不是组装，而是高速光电混合系统的测试和校准。',
          tech: ['测试包括眼图、BER、OMA、TDECQ、灵敏度、消光比、温循、老化和互操作。', '硅光还需要晶圆级光测试、耦合测试和热调校准。', '1.6T测试时间和设备成本显著提升。'],
          upstream: ['高速示波器', '误码仪', '光谱仪', '温箱', '自动化夹具'],
          downstream: ['良率', '客户认证', '批量交付'],
          drivers: ['高速代际切换让测试成为产能瓶颈。'],
          market: ['高速测试设备、自动化校准、老化测试和代工制造服务受益。'],
          companies: ['Keysight', 'Anritsu', 'Fabrinet', '中际旭创', '新易盛'],
          risks: ['测试节拍慢', '设备投资高', '认证失败']
        },
        {
          id: 'switchport',
          label: '交换机 / NIC端口',
          kind: 'downstream',
          x: 1880,
          y: 260,
          summary: '光模块插入交换机或服务器网卡端口，成为AI网络的物理收发接口。',
          tech: ['交换机ASIC通过SerDes连接前面板光模块。', 'NIC/DPU通过PCIe接入服务器，再通过光模块进入网络。', '端口功耗影响交换机整机散热和端口密度。', 'NIC（Network Interface Card）/ DPU（Data Processing Unit）：GPU服务器通过NIC/DPU接入高速网络（详见L3网络层：NIC/DPU节点）。', 'PCIe（Peripheral Component Interconnect Express）：GPU、NIC和NVMe SSD通过PCIe总线连接（详见L4存储层：GPU内存子系统节点）。'],
          upstream: ['光模块', '交换ASIC', 'NIC/DPU', '散热系统'],
          downstream: ['Leaf-Spine网络', 'RDMA', 'NCCL训练'],
          drivers: ['GPU服务器数量和交换机radix提升。'],
          market: ['800G交换机端口、NIC、光模块同步放量。'],
          companies: ['Arista', 'NVIDIA', 'Cisco', 'Broadcom', '华为'],
          risks: ['端口功耗过高', '互操作问题', '交换机供给不足']
        },
        {
          id: 'aicluster',
          label: 'AI训练/推理集群',
          kind: 'demand',
          x: 2240,
          y: 500,
          summary: '光模块需求暴涨的最终来源。',
          article: [
            {
              title: '量价逻辑',
              body: '量来自GPU服务器和交换机端口数量，价来自速率代际、良率难度和新技术BOM提升。800G阶段是出货量放大，1.6T阶段是规格升级和技术壁垒提升，CPO阶段可能重构价值分配。'
            }
          ],
          tech: ['训练需要低延迟高带宽，推理需要高并发和稳定服务网络。', 'MoE、长上下文、RAG和Agent会增加东西向流量。'],
          upstream: ['交换机端口', '光模块', '光纤布线', 'RDMA协议栈'],
          downstream: ['基础模型', '推理API', '企业AI应用'],
          drivers: ['AI资本开支', 'GPU集群规模', '模型通信模式', '推理调用量'],
          market: ['最可能暴涨的细分市场：800G/1.6T光模块、硅光/CW光源、FAU、测试设备、CPO光引擎。'],
          companies: ['AWS', 'Azure', 'Google', 'Meta', 'CoreWeave', 'OpenAI'],
          risks: ['AI Capex放缓', '价格压降', '客户自研和供应商切换']
        }
      ],
      edges: [
        ['opticalcomm', 'moduledef'], ['moduledef', 'opticalchip'], ['moduledef', 'dsp'], ['moduledef', 'drivertia'], ['moduledef', 'opticalsub'],
        ['moduledef', 'pcbthermal'], ['moduledef', 'connector'], ['opticalchip', 'opticalsub'], ['drivertia', 'opticalsub'], ['connector', 'opticalsub'],
        ['dsp', 'testing'], ['opticalsub', 'testing'], ['pcbthermal', 'testing'], ['standard', 'testing'], ['siliconroute', 'testing'],
        ['testing', 'switchport'], ['switchport', 'aicluster']
      ]
    },
    'l3-network': {
      title: 'L3 网络通信全景图',
      subtitle: '从激光器、硅光、光纤、交换芯片到RDMA集合通信的AI网络链路',
      thesis: 'AI网络的市场爆发来自GPU集群规模扩大和每GPU通信量上升。800G/1.6T光模块、224G SerDes、交换芯片、DPU、CPO/LPO和网络调优软件会成为持续瓶颈。',
      color: layerColors[3],
      width: 2550,
      height: 1600,
      lanes: ['光电器件', '交换与接入', '协议与拓扑', '训练/推理需求'],
      nodes: [
        {
          id: 'inp',
          label: 'InP EML / DFB激光器',
          kind: 'component',
          x: 80,
          y: 140,
          summary: '800G/1.6T中长距光模块的关键光源。',
          article: [
            {
              title: 'InP EML的技术优势与市场格局',
              body: 'EML（Electro-absorption Modulated Laser）把DFB激光器和EAM电吸收调制器单片集成在InP衬底上，不需要外置CW光源，光源和调制在同一芯片内完成。800G DR和FR规格中，EML是最主流的发射方案，全球InP EML市场2026年预计约$25亿，Lumentum和Coherent两家合计占约60%份额。EML的主要优势是成熟可靠、链路预算清晰、温控要求低于硅光方案。在1.6T时代，EML面临单lane 200G带宽极限的挑战——当前量产EML带宽约50-60GHz，下一代需提升到80-100GHz。'
            },
            {
              title: 'InP产能：光模块交付的隐藏瓶颈',
              body: 'InP衬底加工难度远高于硅——InP材料脆、易裂、加工效率低，6英寸晶圆是当前主流，向8英寸转换进展缓慢。全球InP外延片产能集中在Lumentum、Coherent、住友电工和IQE等少数厂商，2025-2026年持续满产。AI集群对800G光模块的需求爆发使InP EML供应紧张，模块厂商的交期从8-12周延长至20-26周。源杰科技、光迅科技等国产厂商正在突破InP EML量产，但良率和可靠性认证仍需1-2年。2027年后硅光渗透率提升可能部分缓解对InP EML的依赖，但中长距市场EML仍将是主流。'
            }
          ],
          tech: ['InP EML把DFB激光器和EAM电吸收调制器单片集成在同一芯片上，800G DR/FR场景最主流的发射光源方案。', '核心指标包括出光功率（+4至+8dBm）、线宽（<100kHz）、消光比（>5dB）、温漂灵敏度和工作寿命。', 'InP从4英寸向6英寸过渡缓慢，全球有效产能有限，2026年供给紧张程度决定800G模块交付节奏。', 'EML（Electro-absorption Modulated Laser，电吸收调制激光器）：把DFB激光器和EAM调制器集成在同一InP芯片上。', 'DFB（Distributed Feedback Laser，分布式反馈激光器）：通过内置布拉格光栅选择单一波长输出。', 'InP（Indium Phosphide，磷化铟）：III-V族化合物半导体，用于高性能激光器和调制器。', 'PAM4（Pulse Amplitude Modulation 4-level，四电平脉冲幅度调制）：每个符号承载2bit信息。'],
          upstream: ['InP衬底', '外延生长', '光刻/刻蚀', '气密封装'],
          downstream: ['800G DR/FR', '1.6T光模块', '相干光引擎'],
          drivers: ['AI集群端口数量爆发，光源是模块BOM高价值环节。'],
          market: ['EML供给紧张时，光模块交付和毛利受直接影响。', '暴涨条件是1.6T加速放量且硅光不能完全替代。'],
          companies: ['Lumentum', 'Coherent', '住友电工', '源杰科技', '光迅科技'],
          risks: ['良率低', '产能集中', '硅光替代部分场景']
        },
        {
          id: 'sipho',
          label: '硅光 PIC / 调制器',
          kind: 'component',
          x: 80,
          y: 420,
          summary: '把光器件集成到硅工艺平台，支撑CPO和高密度光引擎。',
          article: [
            {
              title: '硅光：从研发到规模量产的转折点',
              body: '硅光（Silicon Photonics）利用CMOS兼容的SOI平台制造光学器件——波导、分束器、调制器、探测器等——光刻在硅晶圆上完成，理论上可像逻辑芯片一样规模制造。2024-2026年是硅光从早期部署向规模量产的关键拐点：Broadcom的51.2T交换机CPO样品、Intel的硅光模块出货超1000万只（以CWDM4为主）、Marvell的硅光PIC集成方案进入1.6T评估。然而硅不能发光，必须外置InP CW激光器供光——因此硅光不会消灭激光器，反而会带动CW光源需求增长。2026年硅光在800G模块中渗透率约15-20%，1.6T预计提升至30-40%。'
            },
            {
              title: '硅光的技术瓶颈与经济账',
              body: '硅光核心瓶颈不是"能不能做"而是"经济和良率能否行"。耦合封装是最大的成本项——光纤和硅波导模场直径相差10倍以上（9μm vs 0.5μm），需要精密光栅或端面耦合器实现低损耗过渡，耦合损耗每1dB直接影响模块功耗预算。当前硅光模块的封装成本占总BOM 35-50%，远高于传统EML模块的20-30%。良率方面，硅光PIC面积大（几十平方毫米），缺陷密度控制难度高，整体良率约60-75%，低于逻辑芯片的>90%。热光相移器的静态功耗也是一大问题——大规模阵列中数千个加热器的总功耗可达数瓦到十余瓦。经济账的核心在于：硅光的制造规模和良率能否在1.6T时代达到比传统EML更优的成本结构。'
            }
          ],
          tech: ['硅光利用CMOS兼容的SOI平台制造波导、调制器、耦合器和探测器，支持高密度集成和规模制造成本下降。', '核心优势是集成度高于分立器件、可利用CMOS代工规模降本；核心难点是硅不能发光需外置CW光源、耦合封装成本高、热调功耗大。', 'PIC（Photonic Integrated Circuit，光子集成电路）：单一芯片上集成多个光功能器件。', 'CPO（Co-packaged Optics，共封装光学）：光引擎和交换ASIC封装在同一基板上。', 'CMOS（Complementary Metal-Oxide-Semiconductor，互补金属氧化物半导体）：标准逻辑芯片制造工艺。', 'SOI（Silicon-On-Insulator，绝缘体上硅）：硅光主流衬底平台。', 'CW Laser（Continuous Wave Laser，连续波激光器）：InP激光器提供持续光源供硅光调制器写入信号。'],
          upstream: ['SOI晶圆', 'CMOS工艺', '激光器', '封装耦合'],
          downstream: ['LPO/CPO', '相干模块', '交换机光引擎'],
          drivers: ['交换容量提升后，板上电通道损耗成为CPO推动力。'],
          market: ['硅光代工、光引擎封装、FAU和高精度耦合设备增长。'],
          companies: ['Intel', 'Broadcom', 'Cisco', 'Marvell', 'Ayar Labs', '联特科技'],
          risks: ['热稳定性', '激光集成', '封装测试成本']
        },
        {
          id: 'dsp',
          label: 'DSP / TIA / Driver',
          kind: 'component',
          x: 80,
          y: 700,
          summary: '高速光模块的电信号处理和模拟前端。',
          tech: ['DSP完成PAM4均衡、FEC、时钟恢复和链路训练。', 'TIA把探测器微弱电流转为电压，Driver驱动调制器。', 'LPO试图去DSP以降功耗，但会把压力转移到交换SerDes和链路预算。', 'DSP（Digital Signal Processor，数字信号处理器）：在光模块中完成PAM4均衡、FEC纠错、时钟恢复。', 'FEC（Forward Error Correction，前向纠错）：发送端添加冗余校验位，接收端可纠正传输错误。', 'TIA（Trans-impedance Amplifier，跨阻放大器）：把微弱光电流放大为电压信号。', 'LPO（Linear-drive Pluggable Optics，线性驱动可插拔光学）：去掉DSP以降低功耗。'],
          upstream: ['先进制程', '高速ADC/DAC', '模拟前端IP'],
          downstream: ['800G/1.6T模块', 'LPO方案', '相干DSP'],
          drivers: ['端口速率提升带来更复杂的信号完整性补偿。'],
          market: ['DSP、Retimer、线性Driver和测试设备存在持续升级需求。'],
          companies: ['Marvell', 'Broadcom', 'Credo', 'MACOM', 'Semtech'],
          risks: ['功耗过高', '先进制程成本', 'LPO替代部分DSP']
        },
        {
          id: 'fiber',
          label: '光纤 / MPO连接器',
          kind: 'component',
          x: 80,
          y: 980,
          summary: '高密度AI网络的物理链路和运维基础。',
          tech: ['数据中心内部使用MPO/MTP高密度连接，DCI使用单模长距传输。', '端面清洁、插损、回损和弯曲半径直接影响误码率。', 'MPO（Multi-fiber Push On，多芯光纤推入式连接器）：单次插接可连接12/24/48芯光纤的高密度连接器。', 'DCI（Data Center Interconnect，数据中心互联）：连接多个数据中心园区的高速光传输链路。'],
          upstream: ['预制棒', '拉丝', '陶瓷插芯', '端面研磨'],
          downstream: ['Leaf-Spine布线', 'DCI', '骨干网络'],
          drivers: ['GPU集群端口数量和机房布线密度快速上升。'],
          market: ['高密度连接器、光纤管理、OTDR测试和智能布线系统增长。'],
          companies: ['长飞光纤', '中天科技', 'Corning', 'Prysmian', '天孚通信'],
          risks: ['端面污染', '布线错误', '海缆路由风险']
        },
        {
          id: 'module',
          label: '800G / 1.6T光模块',
          kind: 'product',
          x: 480,
          y: 250,
          summary: 'AI网络中最直接受益的硬件耗材。',
          tech: ['800G常见形态包括OSFP/QSFP-DD，通道从8x100G向4x200G演进。', '1.6T提升到8x200G或4x400G，散热、测试和良率压力更大。', 'OSFP（Octal Small Form-factor Pluggable，八通道小型可插拔）/ QSFP-DD（Quad SFP Double Density，四通道双密度）：800G光模块的两种主流封装形态。'],
          upstream: ['EML/硅光', 'DSP/TIA/Driver', 'FAU', 'PCB/散热'],
          downstream: ['交换机端口', 'GPU服务器网卡', 'DCI'],
          drivers: ['每台GPU服务器需要多端口高速网络，集群规模越大光模块乘数越高。'],
          market: ['800G放量和1.6T导入带来量价齐升，头部模块厂商收入弹性大。'],
          companies: ['中际旭创', '新易盛', '天孚通信', 'Coherent', 'Innolight'],
          risks: ['客户集中', '价格下滑', '1.6T良率']
        },
        {
          id: 'lpo',
          label: 'LPO线性直驱',
          kind: 'technology',
          x: 480,
          y: 520,
          summary: '通过减少或去除DSP降低光模块功耗和成本的路线，800G/1.6T关键降功耗方案。',
          article: [
            {
              title: 'LPO为什么被大厂押注',
              body: 'LPO（Linear-drive Pluggable Optics，线性驱动可插拔光学）的核心思路是去掉或简化光模块内的DSP芯片，让交换机ASIC的SerDes通过模拟链路直接驱动光引擎。传统800G模块包含DSP，功耗约12-15W/模块，交换机64端口模块功耗累计~800-1000W。LPO模块功耗降至5-8W/模块，整机降幅40-50%。Meta和微软是LPO最积极推手：Meta已在2024-2025年小批量部署LPO 800G模块在AI集群短距互联场景。AWS和Google也在评估LPO方案。LPO对1.6T更重要——传统DSP模块功耗预计25-30W/模块，64端口即1.6-2kW，超过单交换机散热能力上限。'
            },
            {
              title: 'LPO的工程挑战',
              body: 'LPO并非简单"去掉DSP"，而是把信号完整性压力转移给交换芯片SerDes和系统级链路设计。三大工程挑战：第一，链路预算——传统DSP模块有独立的CDR（Clock Data Recovery）和均衡器，可以补偿PCB+连接器+光纤的损耗。去掉DSP后，交换芯片SerDes需要提供更强大的FFE（Feed-Forward Equalizer）和DFE（Decision Feedback Equalizer）能力，且SerDes的接收灵敏度必须极高。第二，互操作性——不同厂商的交换芯片SerDes（Broadcom vs NVIDIA vs Cisco）的线性度和均衡能力不同，LPO模块必须针对每个SerDes平台单独调优，增加了供应链复杂度。第三，链路诊断——传统DSP模块有丰富的诊断能力（BER、眼图、SNR），LPO链路需要依赖交换芯片SerDes的诊断功能，这一功能在不同厂商芯片上差异巨大。Meta和微软各自发布了LPO MSA（Multi-Source Agreement）规范来推动标准化。'
            }
          ],
          table: {
            title: '传统DSP模块 vs LPO模块对比',
            headers: ['维度', '传统DSP模块', 'LPO模块（线性直驱）'],
            rows: [
              ['DSP', '集成DSP (7nm/5nm)', '无DSP或简化线性Driver'],
              ['800G功耗', '12-15W/模块', '5-8W/模块'],
              ['1.6T预计功耗', '25-30W/模块', '12-18W/模块'],
              ['链路预算', 'DSP均衡+FEC', '依赖交换SerDes能力'],
              ['互操作性', '标准化（IEEE 802.3）', '需针对SerDes平台调优'],
              ['链路诊断', '内置眼图/BER/CDR', '依赖交换芯片SerDes诊断'],
              ['距离', 'SR/DR/FR/LR通用', '主要面向SR/DR（<500m）'],
              ['延迟', '~100ns (DSP)', '~10ns (模拟直驱)'],
              ['模块成本', '$800-1200 (800G)', '$500-800 (800G)']
            ]
          },
          tech: ['LPO去掉光模块内DSP，让交换ASIC SerDes通过模拟链路直接驱动光引擎，800G模块功耗从12-15W降至5-8W。', 'LPO需要交换芯片SerDes具备更强的FFE/DFE均衡能力和高接收灵敏度，Nonlinearity（非线性失真）是LPO模拟链路最大挑战。', 'LPO链路诊断依赖交换芯片SerDes内置功能（如Broadcom SerDes的Eye Monitor和Link Training），不同厂商诊断能力差异大影响运维。', 'LPO的实用距离通常限制在数据中心内部短距（<500m DR场景），FR/LR长距仍需DSP补偿色散和非线性。', 'LPO（Linear-drive Pluggable Optics，线性驱动可插拔光学）：去掉DSP以降低功耗，让交换芯片SerDes直接驱动光引擎。', 'SerDes（Serializer/Deserializer，串行器/解串器）：把并行数据转为高速串行信号（详见L3网络层：交换ASIC/224G SerDes节点）。', 'FFE（Feed-Forward Equalizer，前馈均衡器）/ DFE（Decision Feedback Equalizer，判决反馈均衡器）：SerDes接收端的信号均衡技术。', 'MSA（Multi-Source Agreement，多源协议）：多个供应商共同制定的光模块规范。'],
          upstream: ['线性Driver/TIA（MACOM/Semtech/Credo）', '交换芯片高质量SerDes（Broadcom/NVIDIA/Cisco）', '低损耗PCB板材（Megtron 7）', '短距光模块（DR规格，<500m）'],
          downstream: ['AI机房短距互联（GPU→Leaf交换机）', '低功耗AI交换机（Meta微软定制LPO方案）', '1.6T LPO演进路径'],
          drivers: ['800G模块功耗12-15W/模块，64端口交换机模块功耗近1kW，LPO可降至5-8W/模块降幅40-50%。', 'Meta/微软/AWS等超大规模云厂商2025-2026年力推LPO标准化和批量部署。', '1.6T传统DSP模块功耗预计25-30W，LPO是保持交换机端口密度的关键方案。'],
          market: ['LPO模块2026年预计占800G出货量的15-20%（主要来自Meta/微软），2027年有望提升至30-40%。', '线性Driver/TIA芯片（Credo/MACOM/Semtech）直接受益，2026年LPO模拟芯片市场~$3-5亿。', 'LPO模块单价传统DSP模块低30-40%，虽压缩模块厂商毛利但扩大总体可寻址市场。'],
          companies: ['Meta（LPO最大推手，发布LPO MSA规范，2024-2025年小批量部署）', 'Microsoft（同样积极推动LPO标准化，Azure AI集群试点）', 'Broadcom（交换芯片SerDes Leader + LPO光引擎方案联合开发）', 'Credo（线性Driver/TIA芯片龙头，LPO模拟芯片核心供应商）', 'MACOM/Semtech（线性Driver/TIA，LPO收发芯片备选供应商）'],
          risks: ['LPO标准化进度慢：Meta MSA和IEEE 802.3 LPO task force尚未完全统一', 'LPO链路互操作性不佳：Broadcom SerDes vs NVIDIA SerDes线性度差异大', 'DSP模块降价可能削弱LPO成本优势', 'LPO在1.6T上的必要性更强但技术挑战也更大']
        },
        {
          id: 'cpo',
          label: 'CPO共封装光学',
          kind: 'technology',
          x: 480,
          y: 790,
          summary: '把光引擎贴近交换ASIC封装，降低高速电通道损耗，3.2T/102.4T时代的关键路线。',
          article: [
            {
              title: 'CPO解决的根本问题：电互连距离',
              body: 'CPO（Co-packaged Optics）的本质是缩短高速电信号从交换ASIC到光引擎的传输距离。在传统可插拔光模块方案中，交换ASIC发出的高速信号要经过：芯片内金属走线→封装基板→PCB走线→面板连接器→模块金手指→模块内PCB→Driver→调制器。这条路径上的PCB走线长度通常5-10英寸，在112G PAM4时信号衰减已很严重（需Retimer/DSP恢复），在224G PAM4时几乎不可行。CPO方案把光引擎（Optical Engine，含调制器、探测器和波导）封装在交换ASIC的同一基板（CoWoS或硅桥interposer）上，信号距离缩短到毫米级——从ASIC SerDes PHY直接连接到光引擎Driver，不经过PCB和连接器。效果：功耗降低30-50%（去掉Retimer和长通道均衡），信号完整性大幅改善，端口密度提升（前面板不再需要光模块笼子）。'
            },
            {
              title: 'CPO三大阵营的技术路线',
              body: '2026年CPO形成三大技术阵营：Broadcom路线——基于硅光PIC（Coherent合作）与Tomahawk交换芯片共封装在CoWoS基板上，外置CW激光源（通过光纤阵列耦合），2025年发布51.2T CPO样品，2026-2027年量产。NVIDIA路线——基于Mellanox硅光和NVSwitch共封装，专为NVL144/CPX超级节点设计，光引擎不可插拔但换板级可维护。Cisco/Ayar Labs路线——Ayar Labs的TeraPHY硅光引擎（基于光学I/O小芯片）通过UCIe/D2D接口与交换芯片封装，2026年将TeraPHY集成到Cisco Silicon One平台。三路线的共同挑战：外置CW光源池的可靠性（当激光源故障时所有光口下线？用户设备上换激光源？），封装良率和测试成本，以及CPO交换机在数据中心的可维护性流程改革。'
            },
            {
              title: 'CPO的部署场景和Timeline',
              body: 'CPO不会立刻取代可插拔光模块——它更适合超高密度核心交换机场景。场景一：超大规模AI集群核心——102.4T/204.8T交换机需要1024个800G端口，可插拔模块功耗+面板密度不可能做到。CPO核心交换机+可插拔Leaf交换机是2027-2028年的典型架构。场景二：GPU超级计算节点——NVIDIA NVL144/CPX内置光互联，CPO光引擎连接多台交换机背板。场景三：DCI长距——CPO光引擎与相干DSP封装实现低功耗400G/800G可插拔光模块替代。Timeline：2025-2026年Broadcom/NVIDIA CPO样品/小批量部署；2027-2028年第一批CPO量产交换机（51.2T/102.4T）；2029-2030年CPO成为核心交换主流。影响：CPO将重构光模块产业链——光模块厂商从独立模块供应商变为光引擎组件供应商+封装代工角色，价值链向交换芯片厂和封装厂倾斜。'
            }
          ],
          table: {
            title: 'CPO三大技术路线对比',
            headers: ['维度', 'Broadcom + Coherent', 'NVIDIA Mellanox', 'Cisco + Ayar Labs'],
            rows: [
              ['光引擎方案', '硅光PIC (CMOS 45nm)', '硅光PIC (自研)', 'Ayar TeraPHY 硅光+SiN'],
              ['封装集成', 'CoWoS基板', 'NVSwitch封装基板', 'UCIe/D2D 小芯片接口'],
              ['激光源', '外置CW Laser Pool', '外置CW Laser Pool', '外置CW Laser Pool'],
              ['SerDes速率', '112G/224G', '112G/224G', '112G/224G'],
              ['交换芯片', 'Tomahawk 5/6', 'Spectrum-5/NVSwitch', 'Silicon One G300+'],
              ['量产时间', '2026-2027', '2027-2028', '2027+'],
              ['可维护性', '光引擎不可插拔，整板替换', '同左', '同左'],
              ['优势', 'Broadcom生态最广', 'NVIDIA网络全栈优化', 'UCIe标准 + Cisco运维'],
              ['短板', 'CW激光源可靠性未验证', '封闭生态', 'Ayar Labs产能有限']
            ]
          },
          tech: ['CPO把硅光PIC光引擎封装在交换ASIC同一基板（CoWoS/LSI）上，高速信号互连距离从5-10英寸缩短至毫米级。', '外置CW激光器通过光纤阵列给多颗光引擎同时供光，激光源故障时对应的所有光口下线（可靠性挑战核心）。', 'CPO功耗比可插拔方案降低30-50%（去掉Retimer和SerDes长通道均衡），1.6T端口功耗可从~25W降至~12W。', 'CPO的可维护性方案是整机替换光引擎或激光器——数据中心运营流程需要从"换模块"变成"换交换机板卡"。', 'CPO（Co-packaged Optics，共封装光学）：把光引擎和交换ASIC封装在同一基板上，以缩短高速电信号传输距离并降低功耗（详见L3激光器层：硅光路线/光模块封装节点）。', 'PIC（Photonic Integrated Circuit，光子集成电路）：硅光光引擎核心，含调制器、探测器和波导（详见L3激光器层：硅光PIC节点）。', 'CW Laser（Continuous Wave Laser，连续波激光器）：为光引擎提供持续光源的InP激光器，不携带信息（详见L3激光器层：CW激光器节点）。', 'UCIe（Universal Chiplet Interconnect Express，通用芯粒互联标准）：开放die-to-die互联标准。'],
          upstream: ['硅光PIC光引擎（Broadcom/Coherent/Ayar Labs）', 'CW Laser Pool（Lumentum/Coherent/源杰科技）', '先进封装（CoWoS/EMIB/台积电/Intel）', 'FAU光纤阵列（天孚通信/US Conec）'],
          downstream: ['102.4T AI核心交换机', 'NVL144/CPX超级计算节点', '下一代数据中心DCI互联'],
          drivers: ['102.4T交换容量意味着需要128个800G端口，前面板无法容纳可插拔模块笼子，CPO是必经之路。', '224G PAM4信号在传统PCB上传输距离<5英寸，不可能从ASIC到面板，CPO缩短到毫米级。', '超大规模AI集群（10万+GPU）的核心交换层带宽需求推动CPO发展。'],
          market: ['CPO市场2025年几乎为0，2026-2027年~$2-5亿（小批量/样品阶段），2028年有望爆发至~$30-50亿。', 'CW激光源供给可能是CPO放量初期最大瓶颈——Lumentum/Coherent/源杰科技的InP产能无法快速匹配。', 'CPO封装和测试设备（自动耦合/光测试）随CPO量产出货增长。'],
          companies: ['Broadcom（CPO联盟核心，Tomahawk+Coherent硅光方案领先）', 'NVIDIA/Mellanox（NVSwitch CPO，封闭垂直整合路线）', 'Cisco（Silicon One+Ayar Labs TeraPHY，UCIe开放路线）', 'Ayar Labs（TeraPHY硅光+SiN光子引擎，Intel投资）', 'Coherent（硅光PIC和CW激光器供应）', 'Lumentum（CW激光器供应）', '源杰科技/仕佳光子（CW激光器和FAU国产CPO供应链）', '天孚通信（FAU光纤阵列+CPO精密封装）'],
          risks: ['CW激光器可靠性：激光器MTBF~50万小时但单台CPO交换机需要8-32颗，系统MTBF大幅下降', '可维护性悖论：光引擎故障要换整机板卡，数据中心运营流程尚未适应', 'CPO标准化缺失：Broadcom/NVIDIA/Cisco三个标准互不兼容', 'CPO量产良率：封装成本可能是可插拔方案的2-3倍']
        },
        {
          id: 'switchasic',
          label: '交换ASIC / 224G SerDes',
          kind: 'product',
          x: 880,
          y: 260,
          summary: '决定端口速率、交换容量、缓冲和拥塞控制能力。',
          article: [
            {
              title: '交换芯片三巨头格局',
              body: 'AI数据中心交换芯片市场由Broadcom、NVIDIA和Cisco三强主导。Broadcom Tomahawk 5（51.2Tbps，2023年量产）和Tomahawk 6（102.4Tbps，2025-2026年）是白盒交换机的首选芯片，拥有最广泛的OEM生态（Arista、Juniper、Dell、Edgecore等均使用Broadcom SDK）。NVIDIA Spectrum-4（51.2Tbps）绑定自家Quantum InfiniBand和Spectrum以太网交换机，深度优化NCCL/RoCE性能，但生态封闭——只能搭配NVIDIA交换机。Cisco Silicon One G200/G300系列采用统一架构覆盖路由和交换，Cisco在运营商和大型企业市场根基深厚。2026年格局：Broadcom占交换芯片份额~60%，NVIDIA ~20%，Cisco ~15%，Marvell等占据余下5%。'
            },
            {
              title: '224G SerDes：AI网络速率的心脏',
              body: 'SerDes（Serializer/Deserializer）是交换芯片连接光模块的高速电接口。从112G PAM4（Tomahawk 4）→224G PAM4（Tomahawk 6），每通道速率翻倍，但信号完整性挑战指数级上升。224G SerDes的工程难点：PCB走线损耗——在56G时FR4板材尚可，112G需超低损耗板材（Megtron 6/M7），224G几乎必须PCB+Retimer组合且走线长度限制在5-10英寸以内；封装复杂度——交换芯片通常用2.5D封装（CoWoS或EMIB）连接HBM和SerDes PHY，SerDes高速信号通过BGA焊球到PCB；功耗——224G SerDes每lane功耗从112G的~200mW上升到~350mW，51.2T芯片SerDes部分功耗超过100W；Retimer需求——224G信号经PCB衰减后几乎必须在光模块前加Retimer芯片恢复信号质量，Retimer市场随224G放量大增。'
            },
            {
              title: '交换芯片技术路线竞争',
              body: 'Broadcom、NVIDIA和Cisco三条技术路线差异化明显。Broadcom路线：开放SDK（OpenBCM/SAI）+白盒生态，客户可自选交换机硬件和NOS，灵活度最高。Tomahawk系列专为AI叶脊网络优化大buffer（~64-128MB）和拥塞管理。NVIDIA路线：Spectrum + Quantum双产品线，Spectrum-4深度集成RoCE拥塞控制（NVIDIA自研ECN/DCQCN算法），Quantum-4 InfiniBand原⽣支持NCCL集合通信优化。Cisco路线：Silicon One统一架构覆盖IP路由和以太网交换，通过Cisco IOS XR长期验证的可靠性吸引大型云厂商。新兴变量是Marvell Teralynx系列（2025-2026年）以51.2T低功耗方案竞争。'
            }
          ],
          table: {
            title: '51.2T交换芯片三强对比',
            headers: ['维度', 'Broadcom Tomahawk 5', 'NVIDIA Spectrum-4', 'Cisco Silicon One G200'],
            rows: [
              ['交换容量', '51.2Tbps', '51.2Tbps', '51.2Tbps'],
              ['SerDes速率', '112G PAM4 (TH5)', '112G PAM4', '112G PAM4'],
              ['端口配置', '64×800G / 128×400G', '64×800G / 128×400G', '64×800G'],
              ['片上Buffer', '~128MB', '~64MB (NVSwitch优化)', '~128MB'],
              ['制程', '5nm (N5)', '5nm (自研)', '5nm (N5)'],
              ['功耗典型值', '~350-400W', '~350-400W', '~400-450W'],
              ['Retimer需求', '长距需外置', '优化后部分可免', '需外置'],
              ['RoCE优化', '通用SAI/OpenBCM', '自研ECN/DCQCN深度优化', 'IOS XR拥塞管理'],
              ['生态', '最广(Arista/Juniper/Dell等)', '封闭(NVIDIA交换机)', 'Cisco独占'],
              ['AI市场份额(2026E)', '~60%', '~20%', '~15%'],
              ['下一代', 'TH6 (102.4T 2025H2)', 'Spectrum-5 (102.4T)', 'G300 (102.4T)']
            ]
          },
          tech: ['交换容量指芯片在单位时间内能处理的总数据量，51.2Tbps意味着128个400G端口或64个800G端口全双工线速转发。', '224G PAM4 SerDes对PCB走线损耗、封装BGA焊球高频特性和Retimer匹配要求极高，通常使用Megtron 6/7超低损耗板材和CoWoS/EMIB先进封装。', 'P4/SAI可编程流水线允许定制数据平面处理逻辑，如INT带内遥测收集每跳延迟、ECN标记队列深度和ACL过滤策略。', '大片上Buffer（~128MB）在AIIncast拥塞场景下吸收流量突发，降低丢包率和PFC暂停帧触发频次。', 'SerDes（Serializer/Deserializer，串行器/解串器）：把并行数据转为高速串行信号，用于交换芯片和光模块之间的电接口，速率从112G走向224G PAM4。', 'INT（In-band Network Telemetry，带内网络遥测）：让数据包在转发路径上收集每跳延迟、队列深度等信息，帮助数据中心运维定位网络瓶颈。', 'PFC（Priority Flow Control，优先级流控）：以太网无损传输的关键机制，防止RoCE流量丢包但也可能引发死锁和PFC风暴。', 'Retimer（时钟重整器）：重新定时和均衡高速信号的芯片，补偿PCB走线损耗，在224G速率下成为基本必需品。'],
          upstream: ['台积电N5/N3制程', 'SerDes IP (Broadcom自研/Avago)', 'CoWoS/EMIB 2.5D封装', 'Megtron 6/7超低损耗PCB板材', '村田/TDK高频MLCC与电感'],
          downstream: ['Leaf-Spine/AI集群交换机', 'RoCEv2无损网络', 'CPO共封装光引擎', '800G/1.6T光模块端口'],
          drivers: ['AI集群从千卡向万卡/十万卡扩展，网络二分带宽每代提升2-4倍。', 'NVIDIA Rubin/AMD MI350等下一代GPU需要更高带宽Scale-out互联。', '224G SerDes推动交换芯片代际升级，Tomahawk 6 (102.4T) 2025-2026进入批量。'],
          market: ['全球数据中心交换芯片市场2026年预计~$80亿，其中AI相关占比从2024年35%提升至55%+。', 'Tomahawk 6 (102.4T) 2025H2开始sample，2026年贡献Broadcom交换营收~$30亿。', 'Retimer芯片（Astera Labs/Parade/澜起）受益于224G SerDes放量，2026年Retimer市场~$15亿。'],
          companies: ['Broadcom（Tomahawk/Trident系列，交换芯片龙头，市占~60%）', 'NVIDIA/Mellanox（Spectrum-4以太网+Quantum-4 InfiniBand，AI优化生态封闭）', 'Cisco（Silicon One G200/G300，路由交换统一架构）', 'Marvell（Teralynx 10，低功耗竞争方案）', 'Astera Labs（PCIe/CXL Retimer龙头，CXL内存互联详见L4存储层）', '澜起科技（国产Retimer芯片供应商）'],
          risks: ['Broadcom一家独大导致议价权集中', 'Tomahawk 6 102.4T功耗>500W，液冷需求', '224G SerDes测试和SI仿真难度极高', 'NVIDIA自研交换芯片可能逐步替代Broadcom份额']
        },
        {
          id: 'switch',
          label: 'Leaf-Spine交换机',
          kind: 'product',
          x: 880,
          y: 540,
          summary: 'GPU服务器Scale-out通信的主骨架。',
          tech: ['AI集群常用Clos/Leaf-Spine或Dragonfly+拓扑。', '需要支持RoCE、PFC、ECN、遥测、故障隔离和自动化配置。', 'RoCE（RDMA over Converged Ethernet，融合以太网上的RDMA）：在标准以太网上实现RDMA，需要PFC/ECN保证无损传输。', 'PFC（Priority Flow Control，优先级流控）：以太网按优先级暂停机制，防止RoCE流量因拥塞丢包。', 'ECN（Explicit Congestion Notification，显式拥塞通知）：交换机在拥塞时标记数据包，发送端据此降速。'],
          upstream: ['交换ASIC', '光模块', 'NOS', '电源散热'],
          downstream: ['训练网络', '推理服务网络', '存储网络'],
          drivers: ['分布式训练集合通信对网络带宽和尾延迟极敏感。'],
          market: ['AI交换机、网络操作系统、遥测和自动化运维工具增长。'],
          companies: ['Arista', 'NVIDIA', 'Cisco', '华为', '新华三'],
          risks: ['PFC风暴', '配置复杂', '故障域扩大']
        },
        {
          id: 'nic',
          label: 'NIC / DPU / SmartNIC',
          kind: 'product',
          x: 880,
          y: 820,
          summary: 'GPU服务器接入高速网络和云多租户隔离的入口。',
          article: [
            {
              title: 'NIC：AI服务器的网络入口',
              body: 'NIC（Network Interface Card）是GPU服务器接入AI训练网络的核心硬件。一台8-GPU训练服务器需要至少8个800G NIC端口来满足Scale-out通信带宽需求，每端口功耗约20-30W，整机NIC子系统功耗高达160-240W。NVIDIA ConnectX-8（800G）是当前AI服务器NIC的首选方案，2026年出货单价约$2000-3000/端口，支持InfiniBand NDR400和RoCEv2双模。NIC的关键能力包括RDMA引擎、GPUDirect RDMA（网卡绕过CPU直接读写GPU显存）和PCIe 5.0/6.0接口。2026年全球800G NIC市场预计约$50亿，其中NVIDIA Mellanox ConnectX系列占约80%份额。'
            },
            {
              title: 'DPU：从网卡到数据中心基础设施处理器',
              body: 'DPU（Data Processing Unit）是NIC的进化形态——在RDMA网络功能之上增加了虚拟交换、存储协议加速、加密卸载和安全隔离等能力。NVIDIA BlueField-4 DPU是2026年最先进的DPU产品，集成Arm CPU集群、可编程P4流水线、NVMe-oF硬件加速和KV Cache卸载引擎。BlueField-4的关键价值是在多租户AI云中实现性能和安全隔离——每个租户的GPU流量在DPU硬件层面独立加密和路由，互不干扰。DPU市场2026年预计约$30-40亿，NVIDIA BlueField系列占约70%，Broadcom Stingray和Marvell OCTEON各占约10-15%。Intel IPU（基于FPGA和ASIC的路线）正在追赶但份额仍小。'
            }
          ],
          tech: ['NIC负责RDMA引擎、GPUDirect RDMA、SR-IOV虚拟化和PCIe 5.0/6.0接口，800G端口功耗约20-30W，是GPU服务器网络流量的第一道入口。', 'DPU在NIC基础上集成虚拟交换（vSwitch offload）、NVMe-oF存储加速、加密TLS/IPsec卸载和硬件安全隔离，是实现AI云多租户性能隔离的关键。', 'BlueField-4 DPU集成KV Cache压缩和转移硬件加速，直接服务于长上下文推理场景的显存分层卸载。', 'NIC（Network Interface Card，网络接口卡）：服务器接入网络的硬件设备（详见L3网络层：NIC/DPU节点）。', 'DPU（Data Processing Unit，数据处理单元）：可编程网络处理器，卸载虚拟化、存储和安全功能。', 'RDMA（Remote Direct Memory Access，远程直接内存访问）：网卡直接读写远端内存，绕过CPU。', 'PCIe（Peripheral Component Interconnect Express，外设组件互连快速通道）：连接GPU、NIC和CPU的高速总线。'],
          upstream: ['网卡ASIC', 'PCIe 5/6', '固件驱动', '安全模块'],
          downstream: ['GPU服务器', '分布式存储', '云裸金属'],
          drivers: ['多租户AI云需要性能和安全隔离同时成立。'],
          market: ['800G NIC、DPU、NVMe-oF和安全卸载需求提升。'],
          companies: ['NVIDIA ConnectX/BlueField', 'Broadcom', 'Marvell', 'Intel IPU', 'Pensando'],
          risks: ['驱动不稳定', 'DPU可观测性不足', 'PCIe瓶颈']
        },
        {
          id: 'rdma',
          label: 'RDMA / RoCEv2 / InfiniBand',
          kind: 'protocol',
          x: 1290,
          y: 250,
          summary: '让跨服务器GPU像访问本地内存一样低开销通信，是分布式训练的通信基座。',
          article: [
            {
              title: 'RDMA核心原理：绕过CPU，直通内存',
              body: 'RDMA（Remote Direct Memory Access）的核心思想是让网卡直接读写远端服务器的内存缓冲区，完全绕过远端CPU内核和协议栈。传统TCP通信路径：应用→内核TCP栈→驱动→NIC→网络→远端NIC→驱动→内核TCP栈→应用，路径上CPU中断、内存拷贝、上下文切换消耗大量算力和延迟（~50-100μs）。RDMA路径：应用→注册内存区域（MR, Memory Region）→RDMA网卡直接DMA→网络→远端RDMA网卡直接写入远端MR→对端应用直接读取，延迟可低至1-2μs，CPU占用近乎为零。RDMA支持两种操作语义：Send/Recv（类似TCP的发送/接收）和Read/Write（直接读写远端内存，单边操作，性能更高）。分布式训练中ReduceScatter和AllGather等集合操作最适合用RDMA Write/Read实现。'
            },
            {
              title: 'InfiniBand vs RoCEv2：网络选型的十字路口',
              body: 'IB和RoCE是AI训练网络的两大RDMA传输方案。InfiniBand是NVIDIA/Mellanox私有协议栈：原生支持RDMA（非侵入式，不需要PFC/ECN等额外无损机制）、端到端流控（credit-based flow control，不会丢包）、自适应路由（DAR, Dynamic Adaptive Routing，避免hot-spot）、55+厂商互操作但Mellanox份额>90%。RoCEv2（RDMA over Converged Ethernet v2）在标准以太网上封装RDMA：需要PFC（优先级流控）保证无损——收端发出PFC暂停帧让发端停止发送，防止交换机buffer溢出丢包。PFC的问题是：可能引发PFC死锁（当多个端口的暂停帧互相等待）、PFC风暴（广播风暴放大暂停帧）和公平性问题（一个流触发PFC影响同优先级所有流）。2026年格局：InfiniBand在万卡训练集群（特别是NVIDIA自有集群）中占主导（~65%份额），RoCE在大规模推理集群和云多租户场景中快速增长（~35%份额并持续提升）。NVIDIA的策略是：Quantum InfiniBand + Spectrum以太网双线发展，两者通过NVIDIA DPU/BlueField互联。'
            },
            {
              title: 'GPUDirect RDMA：GPU内存直接访问',
              body: '标准RDMA只能访问系统CPU内存（DDR），不能直接访问GPU显存（HBM）。GPUDirect RDMA（NVIDIA技术）允许RDMA网卡绕过CPU直接读写GPU显存，对AI训练至关重要。原理：GPU显存通过PCIe BAR（Base Address Register）映射到系统物理地址空间→RDMA网卡通过PCIe DMA向该物理地址发送数据→GPU显存中的数据直接被更新→GPU kernel无需CPU中转即可使用新数据。效果：通信延迟从~20μs（TCP中转）→~3μs（GPUDirect RDMA），CPU占用几乎为零。GPUDirect RDMA需要NVIDIA网卡（Mellanox ConnectX系列）和NVIDIA GPU配合使用，是NVIDIA生态锁定的关键一环。AMD的类似方案叫ROCm RDMA（基于RCCL），但成熟度和性能落后NVIDIA约1-2年。GPUDirect RDMA也是NVMe-oF GPU Direct Storage的基础（详见L4存储：NVMe-oF节点）。'
            }
          ],
          table: {
            title: 'InfiniBand vs RoCEv2 vs NVLink对比',
            headers: ['维度', 'InfiniBand NDR400', 'RoCEv2 (800G)', 'NVLink 5/6'],
            rows: [
              ['延迟(端到端)', '~1-2μs', '~3-5μs (含PFC)', '<1μs (GPU间)'],
              ['带宽/端口', '400/800 Gbps (NDR)', '400/800 Gbps', '900 GB/s (NVLink 6)'],
              ['协议开销', '原生RDMA, credit流控', '需PFC/ECN/DCQCN无损', '私有协议, 芯片内集成'],
              ['丢包处理', '无丢包 (credit)', 'PFC防止丢包但可能风暴', '私有重传机制'],
              ['拥塞控制', 'DAR自适应路由', 'DCQCN/TIMELY/HPCC', 'NVIDIA私有算法'],
              ['CPU卸载', '完全卸载', '完全卸载', 'N/A (GPU直接互联)'],
              ['互操作性', 'Mellanox >90%', '多厂商 (Broadcom/Arista/NVIDIA)', '仅NVIDIA GPU'],
              ['生态开放', '关 (Mellanox) + 开 (OFA)', '标准以太网, 最开放', '完全封闭'],
              ['适用距离', '机架/整栋', '机架/园区', '机柜内/背板'],
              ['AI场景份额', '训练~65%', '训练~35%, 推理~70%', 'GPU Scale-up 100%'],
              ['每端口成本(800G)', '~$5000-8000 (含交换机)', '~$2000-3500', 'N/A (封装内)']
            ]
          },
          tech: ['RDMA绕过CPU内核协议栈，网卡直接DMA读写远端内存，延迟从TCP的~50μs降至~1-2μs，CPU占用率从~30%降至~1%。', 'InfiniBand采用credit-based流控（发端持有credit才能发送，交换机buffer不溢出则永不丢包），天然无损无需额外机制。', 'RoCEv2需要PFC（Priority Flow Control）按优先级暂停、ECN（Explicit Congestion Notification）交换机标记拥塞和DCQCN（Data Center Quantized Congestion Notification）端侧降速三层配合才能接近IB的丢包率。', 'GPUDirect RDMA让网卡直接读写GPU HBM显存，绕过CPU和系统内存，延迟从~20μs降至~3μs，对AllReduce通信效率提升显著。', 'RDMA（Remote Direct Memory Access，远程直接内存访问）：网卡直接读写远端内存，绕过CPU内核，是跨服务器GPU通信的基石。', 'RoCE（RDMA over Converged Ethernet，融合以太网上的RDMA）：在标准以太网上封装RDMA，需要PFC/ECN/DCQCN无损保护。', 'InfiniBand：HPC/AI专用互联网络技术，原生支持RDMA，延迟低于RoCE但成本更高（详见L3网络层：NIC/DPU节点）。', 'NVLink：NVIDIA私有GPU间高速互联（详见L3网络层：NVLink/NVSwitch节点）。', 'PFC（Priority Flow Control，优先级流控）：以太网按优先级暂停机制，RoCE无损传输的依赖但也可能是PFC风暴的根源。', 'ECN（Explicit Congestion Notification，显式拥塞通知）：交换机在拥塞时标记数据包，发送端据此降速（详见L3网络层：拓扑/拥塞控制节点）。', '（NVMe-oF也依赖RDMA传输层，详见L4存储层：NVMe over Fabrics节点）'],
          upstream: ['Mellanox ConnectX-8 (800G) 网卡', 'Broadcom/NVIDIA Spectrum 交换机', 'BlueField-4 DPU (RDMA加速)', 'PCIe 5.0/6.0 总线', 'RDMA驱动栈 (mlx5/irdma)'],
          downstream: ['NCCL/RCCL集合通信库', '分布式训练 (PyTorch DDP/FSDP)', 'NVMe-oF存储远程访问', 'GPUDirect Storage数据加载'],
          drivers: ['模型参数每代增长5-10x，AllReduce通信量同步增长。', 'MoE训练中All-to-All通信对RDMA延迟和带宽更敏感。', '万卡集群中通信效率决定MFU上限，丢包导致训练中断或效率暴跌。'],
          market: ['全球RDMA网卡市场2026年~$50亿，其中Mellanox ConnectX系列占比~80%，Broadcom/Intel IPU各~10%。', 'IB vs RoCE选型博弈：NVIDIA Quantum IB交换机营收~$40亿，RoCE交换（Broadcom/Arista方案）~$30亿。', 'BlueField DPU持续集成RDMA+存储+安全卸载功能，DPU市场2026E~$30亿。'],
          companies: ['NVIDIA/Mellanox（ConnectX-8网卡+Quantum IB交换机，RDMA市场绝对龙头）', 'Broadcom（Tomahawk/Trident RoCE交换芯片，提供RoCEv2交换机核心）', 'Arista（AI以太网交换机龙头，7280R/7800R系列深度优化RoCE）', '华为（CloudEngine系列RoCE交换机+自研iLossless算法）', '锐捷网络（AI-Fabric RoCE交换机方案，性价比路线）'],
          risks: ['IB和RoCE生态分裂增加客户选择成本和厂商锁定风险', 'PFC配置错误在大规模RoCE网络中可能导致全局PFC风暴（2022-2025年多起事故）', 'NVIDIA通过ConnectX+IB+GPU绑定策略将RDMA市场封闭化', '800G RDMA网卡功耗高（ConnectX-8 ~30W/端口），机架散热压力']
        },
        {
          id: 'nccl',
          label: 'NCCL / 集合通信',
          kind: 'software',
          x: 1290,
          y: 540,
          summary: '训练效率的关键软件层，负责GPU间梯度/参数同步，直接影响MFU。',
          article: [
            {
              title: 'NCCL基本通信模式',
              body: 'NCCL（NVIDIA Collective Communications Library）是GPU间的集合通信库，负责在多GPU训练中高效完成AllReduce、AllGather、ReduceScatter、All-to-All等操作。数据并行中每次反向传播结束需要AllReduce同步梯度——每个GPU各自计算梯度后求平均再更新。张量并行（Tensor Parallelism）使用AllGather和ReduceScatter完成跨GPU的矩阵乘法拆分。流水线并行（Pipeline Parallelism）使用P2P（Point-to-Point）发送激活和梯度。MoE训练使用All-to-All将token路由到对应的expert所在GPU。NCCL自动选择最优通信算法：Ring AllReduce（带宽最优，适用于同构网络）→Tree AllReduce（延迟最优，适用于小消息）→NVLS（NVLink SHARP，利用NVSwitch in-network reduction）。NCCL的拓扑检测通过NCCL_TOPO_FILE或运行时自动检测GPU拓扑（NVLink域、PCIe层级、NUMA节点），为每个通信操作选择最短路径。'
            },
            {
              title: 'NCCL性能瓶颈与调优实践',
              body: 'NCCL性能直接影响训练MFU。常见瓶颈：第一，慢链路（Straggler）——异构NVLink拓扑中两个GPU间只有1条NVLink连接（理想是18条），造成通信带宽不均。第二，跨节点通信带宽不足——节点内NVLink带宽是TB/s级，节点间通过IB/RoCE只有400-800Gbps（~50-100GB/s），差距10-20x。第三，NIC和GPU的PCIe拓扑——如果NIC挂在CPU出站PCIe上而非GPU直连PCIe Switch，GPUDirect RDMA路径更长、延迟更高。调优手段包括：NCCL_ALGO选择算法（Ring vs Tree vs NVLS）；NCCL_PROTO选择协议（Simple vs LL vs LL128）；NCCL_MIN_NCHANNELS和NCCL_NCHANNELS控制通道数；NCCL_IB_DISABLE=1强制使用NVLink；NCCL_DEBUG=TRACE打印通信拓扑是否正确。'
            },
            {
              title: 'NCCL VS RCCL VS HCCL：三大厂商通信库竞品分析',
              body: 'NVIDIA NCCL、AMD RCCL和华为HCCL是三大AI芯片厂商的集合通信库。NCCL（最成熟，400万+GPU部署验证）：支持AllReduce/AllGather/ReduceScatter/All-to-All + NVLink SHARP In-Network Reduction + 自动拓扑检测 + 多NIC bonding。RCCL（AMD ROCm生态的集合通信库）：API与NCCL兼容（ROCm HIP层自动转换），功能子集（无NVLS替代、拓扑优化较浅），性能约为NCCL的80-90%，关键差距在NVLink/NVSwitch替代方案缺失——AMD MI300X使用Infinity Fabric（带宽900GB/s，略低于NVLink 5的1.8TB/s）。HCCL（华为CANN集合通信库）：专为昇腾Ascend设计，支持HCCS（华为私有GPU互联）和RoCE，在华为集群中表现优秀但不兼容其他GPU。生态壁垒：PyTorch+DDP/FSDP默认调用NCCL后端，切换到RCCL需要重新编译。业界期待UCC（Universal Collective Communication）统一通信库出现，但2026年底仍未落地。'
            }
          ],
          table: {
            title: 'NCCL常用集合操作与复杂度',
            headers: ['操作', '通信模式', '数据并行使用', 'Tensor并行使用', 'MoE使用', '带宽复杂度'],
            rows: [
              ['AllReduce', '所有GPU汇总再分发', '梯度同步（反向传播后）', '—', '—', '2(N-1)/N * M'],
              ['AllGather', '每个GPU收集全部副本', '—', 'MLP中间激活收集', '—', '(N-1)/N * M'],
              ['ReduceScatter', '分散规约到各GPU', '—', 'MLP分片计算前规约', '—', '(N-1)/N * M'],
              ['All-to-All', '每个GPU发给所有GPU', '—', '—', 'Token路由到对应Expert', '(N-1)/N * M'],
              ['P2P Send/Recv', '一对一通信', '—', 'PP激活传递', '—', 'M']
            ]
          },
          tech: ['AllReduce集合操作是数据并行训练的通信核心，NCCL自动选择Ring（同构带宽优）或Tree（小消息延迟优）算法执行。', 'NVLink SHARP (NVLS) 在NVSwitch内部完成梯度聚合计算，通信量从AllReduce的2×(N-1)/N倍数据降为AllGather的(N-1)/N倍，减少跨NVLink流量约50%。', 'NCCL拓扑检测通过NCCL_TOPO_FILE或运行时NUMA+PCIe拓扑发现，自动匹配最优通信路径（NVLink直连>PCIe Peer>CPU中转>网络）。', 'MoE训练中All-to-All通信占比从5%增至20-30%（视expert粒度），NCCL在800G网络上All-to-All性能直接影响MoE训练效率。', 'NCCL（NVIDIA Collective Communications Library，NVIDIA集合通信库）：GPU间AllReduce等集合操作的低层通信库，PyTorch DDP/FSDP默认后端。', 'NVLink SHARP (NVLS)：NVSwitch内部做梯度聚合（in-network reduction），减少片上通信量。', 'AllReduce（全规约）/ AllGather（全收集）/ ReduceScatter（分散规约）/ All-to-All（全到全）：四种关键集合通信操作。', 'MFU（Model FLOPS Utilization，模型算力利用率）：衡量训练系统整体效率，被通信、存储和调度瓶颈共同约束。', 'Ring AllReduce：将N个GPU排成环，在2×(N-1)步内完成AllReduce，带宽利用率接近100%。'],
          upstream: ['RDMA/RoCEv2/InfiniBand网络栈', 'NVLink/NVSwitch硬件路径', 'GPU驱动和CUDA运行时', 'PCIe拓扑和NUMA配置'],
          downstream: ['PyTorch DDP/FSDP/HSDP', 'Megatron-LM张量+流水线并行', 'DeepSpeed ZeRO/3D Parallel', 'MoE Expert并行和Token路由'],
          drivers: ['模型参数每代增长5-10倍，AllReduce通信量（2×模型大小×GPU数）同步暴增。', 'MoE训练从DeepSeek V3/Qwen2.5-MoE推广至主流，All-to-All成为新通信瓶颈。', '万卡集群通信效率决定MFU（8K GPU MFU从60%降至40%+是常见问题），NCCL调优直接影响GPU有效利用率。'],
          market: ['NCCL是NVIDIA CUDA生态核心锁定层之一——任何替代GPU必须兼容NCCL API或构建等效集合通信库（RCCL/HCCL）。', 'NCCL调优服务（NVIDIA DGX专家+第三方如Weights & Biases）在万卡集群中价值极高，单集群年调优服务费~$50-200万。'],
          companies: ['NVIDIA（NCCL，CUDA生态核心锁定利器）', 'AMD（RCCL，ROCm集合通信库，兼容NCCL API但性能落后~10-20%）', '华为（HCCL，昇腾CANN集合通信库，生态封闭）', '字节跳动/阿里/Meta（内部NCCL调优和通信拓扑优化团队）'],
          risks: ['NCCL版本快速迭代（2024年2.x→2026年4.x），升级需重新验证整个训练栈', 'NCCL故障诊断困难：慢链路需逐个检查NVLink+PCIe+NIC+RDMA', 'RCCL/HCCL与NCCL的性能差距维持1-2年，CUDA生态锁定效果持续']
        },
        {
          id: 'topology',
          label: '拓扑 / 拥塞控制 / Telemetry',
          kind: 'software',
          x: 1290,
          y: 830,
          summary: '把硬件带宽转化为稳定训练效率的系统工程。',
          tech: ['关键技术包括PFC、ECN、DCQCN/HPCC、INT遥测、流量工程和故障重路由。', '拓扑感知调度把同一训练任务放到通信距离更近的GPU集合。', 'PFC（Priority Flow Control，优先级流控）：以太网按优先级暂停机制，防止RoCE流量丢包。', 'ECN（Explicit Congestion Notification，显式拥塞通知）：交换机标记拥塞，发送端据此降速。', 'INT（In-band Network Telemetry，带内网络遥测）：数据包在转发路径上收集每跳延迟和队列信息。', 'MFU（Model FLOPS Utilization，模型算力利用率）：实际训练算力与GPU理论峰值算力之比。'],
          upstream: ['交换机Telemetry', '调度系统', 'RDMA counters'],
          downstream: ['训练平台', 'SRE排障', '容量规划'],
          drivers: ['万卡集群中少量热点、慢链路或丢包就能降低整体MFU。'],
          market: ['网络AIOps、拥塞控制软件、可观测性和集群调优服务增长。'],
          companies: ['Arista', 'NVIDIA', 'Broadcom', '云厂商网络团队'],
          risks: ['黑盒调优', '指标过多', '自动化误操作']
        },
        {
          id: 'nvlink',
          label: 'NVLink / NVSwitch',
          kind: 'fabric',
          x: 1290,
          y: 1110,
          summary: '节点或机架内GPU Scale-up互联。',
          tech: ['NVLink提供GPU间高带宽低延迟互联，NVSwitch构成多GPU交换矩阵。', 'GB200/Rubin整柜设计把多GPU组织成更大的统一计算域。', 'NVLink：NVIDIA私有GPU间高带宽低延迟直连接口，用于Scale-up GPU互联。', 'NVSwitch：NVIDIA NVLink交换机芯片，构建全连接GPU互联矩阵。'],
          upstream: ['NVLink芯片', '高速铜缆/背板', '拓扑固件'],
          downstream: ['NVL72', '模型并行', '大上下文推理'],
          drivers: ['参数规模、上下文长度和视频生成提高单任务内存与通信需求。'],
          market: ['整柜服务器、背板连接、铜缆和NVIDIA生态绑定增强。'],
          companies: ['NVIDIA', 'Mellanox', '服务器ODM'],
          risks: ['生态封闭', '成本高', '替代方案兼容差']
        },
        {
          id: 'training',
          label: '万卡训练集群',
          kind: 'demand',
          x: 1700,
          y: 350,
          summary: '网络需求最强的下游场景。',
          tech: ['训练集群追求高MFU，通信、存储和调度任何瓶颈都会降低GPU有效利用率。', 'MoE训练增加All-to-All通信，对网络拓扑更敏感。', 'MFU（Model FLOPS Utilization，模型算力利用率）：衡量训练系统整体效率的关键指标。', 'NCCL（NVIDIA Collective Communications Library）：GPU间集合通信的底层库（详见L3网络层：集合通信节点）。'],
          upstream: ['NCCL', 'RDMA', '交换机', '光模块'],
          downstream: ['基础模型', '多模态模型', '企业训练服务'],
          drivers: ['更大模型、更长上下文、更复杂Agent工具数据带来训练需求。'],
          market: ['高端网络设备和集群调优服务随万卡集群建设放量。'],
          companies: ['OpenAI', 'Anthropic', 'Meta', 'xAI', 'DeepSeek'],
          risks: ['训练需求周期波动', '算力过剩', '网络故障成本极高']
        },
        {
          id: 'inference',
          label: '推理 / KV Cache / RAG',
          kind: 'demand',
          x: 1700,
          y: 690,
          summary: '推理时代网络需求从训练同步转向高并发东西向流量。',
          tech: ['长上下文推理需要KV Cache调度，RAG需要访问向量库和对象存储。', 'Agent会产生多轮工具调用，增加服务间网络流量。', 'KV Cache（Key-Value Cache）：Transformer推理中缓存每层Attention的Key和Value向量，避免重复计算。', 'RAG（Retrieval-Augmented Generation，检索增强生成）：从外部知识库检索相关文档作为模型推理输入。'],
          upstream: ['NIC/DPU', '存储网络', '服务网格', '负载均衡'],
          downstream: ['MaaS API', '企业RAG', 'Agent应用'],
          drivers: ['推理成本下降带来调用量暴涨，网络从训练配套变成在线服务核心。'],
          market: ['DPU、东西向网络、安全隔离、负载均衡和推理调度平台增长。'],
          companies: ['OpenAI', 'AWS', 'Azure', 'Pinecone', 'Milvus/Zilliz'],
          risks: ['峰值流量', '多租户隔离', '数据安全']
        },
        {
          id: 'dci',
          label: 'DCI / ROADM / 相干光',
          kind: 'network',
          x: 1700,
          y: 1030,
          summary: '跨园区、跨城市和跨区域的数据中心互联。',
          article: [
            {
              title: 'DCI在AI时代的角色升级',
              body: 'DCI（Data Center Interconnect）原本服务于数据复制、容灾和云区域互联，AI时代为其增加了三个新场景：多Region训练——部分大模型公司把训练分布到多个数据中心园区，DCI带宽和延迟决定分布式效率；推理联合部署——推理请求根据用户地理位置路由到最近园区，但模型推理结果可能需要跨Region聚合；模型权重分发——新模型训练完成后需分发到全球推理集群，TB级权重文件传输时间和带宽是受限因素。400G-ZR相干模块使DCI链路成本大幅下降（单端口从$5万降至$2-3万），800G相干产品2026年开始导入。'
            },
            {
              title: '光层设备：ROADM/OXC与WSS',
              body: 'DCI市场正从O-E-O（光-电-光转换）向全光交换演进。ROADM（可重构光分插复用器）在光层直接上下路波长，不必把光信号转成电信号再处理。WSS（波长选择开关）是ROADM的核心光学元件——向液晶或MEMS阵列施加电压控制每个波长通道的反射方向。Ciena的WaveLogic相干DSP每代提升2倍调制效率（6维/8维调制星座）。华为在WSS和OXC领域拥有技术优势。DCI相干设备市场2026年预计约$180亿，年增长约12%，其中AI流量贡献增速中的约40%。'
            }
          ],
          tech: ['DWDM利用相干DSP将数十到上百个波长复用到单根光纤，400G-ZR/ZR+相干模块使DCI链路成本从$5万/端口降至$2-3万。', 'ROADM/OXC在光层动态调度波长信号，避免O-E-O转换的功耗和延迟，是大型DCI网络的核心光层设备。', 'AI带来的DCI新需求包括多Region训练互联、推理联合部署和模型权重分发（TB级文件跨园传输）。', 'DCI（Data Center Interconnect，数据中心互联）：连接多个数据中心园区的高速光传输。', 'DWDM（Dense Wavelength Division Multiplexing，密集波分复用）：在一根光纤中复用数十到上百个波长通道。', 'ROADM（Reconfigurable Optical Add-Drop Multiplexer，可重构光分插复用器）：在光层动态上下路波长信号。', 'OXC（Optical Cross-Connect，光交叉连接）：全光交换节点。', 'WSS（Wavelength Selective Switch，波长选择开关）：ROADM核心器件，选择性地将指定波长路由到不同端口。', 'EDFA（Erbium-Doped Fiber Amplifier，掺铒光纤放大器）：在线光放大，补偿光纤传输损耗。', '相干DSP（Digital Signal Processor for Coherent）：Ciena WaveLogic 6/华为OptiXtreme等，实现高阶调制和解调。'],
          upstream: ['相干DSP', 'WSS', 'EDFA/Raman', '光纤资源'],
          downstream: ['模型权重分发', '数据复制', '容灾', '跨Region推理'],
          drivers: ['AI数据、模型和推理服务跨区域分布。'],
          market: ['400G-ZR/ZR+、800G相干、ROADM和海缆容量增长。'],
          companies: ['Ciena', 'Nokia', 'Infinera', '烽火通信', '华为光网络'],
          risks: ['长距延迟', '跨境合规', '海缆地缘风险']
        },
        {
          id: 'cloudbuyer',
          label: '云厂商 / 模型公司',
          kind: 'customer',
          x: 2110,
          y: 560,
          summary: '网络设备需求的最终采购和使用方。',
          tech: ['云厂商根据GPU集群拓扑统一采购交换机、光模块、NIC和布线。', '模型公司关注的是训练吞吐、推理延迟和稳定性，而不只是端口规格。'],
          upstream: ['光模块', '交换机', 'RDMA', 'DPU', 'DCI'],
          downstream: ['AI API', '企业云', '消费应用'],
          drivers: ['GPU越贵，网络越不能成为闲置GPU的原因。'],
          market: ['具备系统级交付能力的网络厂商议价能力上升。'],
          companies: ['AWS', 'Azure', 'Google Cloud', 'Meta', 'CoreWeave'],
          risks: ['客户集中', '自研网络替代', '价格压降']
        }
      ],
      edges: [
        ['inp', 'module'], ['sipho', 'module'], ['dsp', 'module'], ['fiber', 'module'], ['sipho', 'cpo'], ['dsp', 'lpo'],
        ['module', 'switch'], ['lpo', 'switch'], ['cpo', 'switchasic'], ['switchasic', 'switch'], ['switch', 'rdma'], ['nic', 'rdma'],
        ['rdma', 'nccl'], ['topology', 'training'], ['nccl', 'training'], ['nvlink', 'training'], ['nic', 'inference'], ['dci', 'cloudbuyer'],
        ['training', 'cloudbuyer'], ['inference', 'cloudbuyer'], ['module', 'dci'], ['fiber', 'dci']
      ]
    },
    'l4-memory': {
      title: 'L4 存储与内存全景图',
      subtitle: '从DRAM基础单元、HBM堆叠、TSV互连、CoWoS封装、3D NAND到并行文件系统与CXL内存池化的完整链路',
      thesis: 'AI存储的核心矛盾是带宽而非容量。HBM是GPU喂饱数据的第一层缓存——带宽不够，GPU就空转；CoWoS是把HBM和GPU拼在一起的系统级封装——产能不够，芯片就出不了货；3D NAND是训练数据湖的物理底座——吞吐不够，数据就喂不进来；并行文件系统和CXL决定存储流水线能否匹配万卡算力。',
      color: layerColors[4],
      width: 2700,
      height: 1800,
      lanes: ['DRAM与HBM颗粒', '先进封装与互联', 'NAND与SSD存储', '存储系统与数据架构'],
      nodes: [
        {
          id: 'dram-cell',
          label: 'DRAM单元与制程缩放',
          kind: 'component',
          x: 90,
          y: 110,
          summary: 'DRAM的基本存储单元是1T1C，晶体管做开关、电容存电荷，是所有内存的物理基础。',
          article: [
            {
              title: '1T1C：一个晶体管，一个电容',
              body: 'DRAM每个bit由一个NMOS晶体管和一个深槽或堆叠电容组成。写入时字线打开晶体管，位线对电容充放电；读出时晶体管导通，电荷共享到位线，灵敏放大器检测微小电压变化并放大；读操作会破坏电容电荷，因此读后必须自动写回（refresh）。这个1T1C结构已经用了50年，但每代制程都要重新解决电容够不够大、漏电够不够低、速度和密度如何权衡的三角难题。'
            },
            {
              title: '缩放瓶颈：电容不能无限变小',
              body: '电容值要维持25-30fF以上才能可靠存储，但制程微缩让电容面积越来越小。业界通过三种方式应对：一是把电容做高（深槽或柱状堆叠），增加高宽比；二是换高k介质——从ONO叠层过渡到Al₂O₃/HfO₂等high-k材料；三是引入EUV光刻缩小存储单元间距。即便如此，到了10nm级（1a/1b/1c）制程，电容漏电、行锤效应（Row Hammer）和refresh功耗压力已经非常突出。'
            },
            {
              title: 'HKMG与RCAT：晶体管侧的演进',
              body: 'DRAM外围逻辑需要高性能晶体管，传统多晶硅栅极已不够用。三星、SK海力士、美光陆续在DRAM中引入HKMG（高k金属栅），降低栅漏电并提升驱动电流。存储单元本身则从平面晶体管演进到埋入式沟道（BCAT/RCAT），把沟道埋入硅中以增加有效沟道长度、抑制短沟道效应和漏电。1c制程后，3D DRAM（类似3D NAND的思路）被提上讨论日程。'
            }
          ],
          table: {
            title: '三大DRAM厂商制程路线',
            headers: ['厂商', '当前量产', '下一代', 'EUV应用', '特点'],
            rows: [
              ['三星', '1b (12nm级)', '1c (2025-2026)', '最早在DRAM用EUV', '1a开始引入EUV，1b/1c EUV层数持续增加'],
              ['SK海力士', '1b', '1c (2025-2026)', '1a开始使用EUV', 'HBM绝对龙头，1b工艺首先用于HBM3E'],
              ['美光', '1β (1b)', '1γ (1c, 2025)', '1γ导入EUV', '跳过1a的EUV，1γ直接用EUV，日本广岛厂为核心']
            ]
          },
          tech: ['1T1C结构：一个存取晶体管 + 一个存储电容，电容值需 >25fF。', '深槽电容高宽比>60:1，材料从ONO向high-k演进。', '字线/位线交叉阵列，灵敏放大器检测差分信号再写回。', 'Refresh周期通常64ms，温度升高时需缩短到32ms或16ms。', '行锤效应：频繁访问相邻行可导致电容漏电翻转，需要刷新管理和地址随机化。', 'DRAM（Dynamic Random Access Memory，动态随机存取存储器）：每个bit由1T1C组成，需周期性刷新。', 'HKMG（High-K Metal Gate，高k金属栅）：用高介电常数材料替代传统SiO₂栅氧，降低漏电。', 'EUV（Extreme Ultraviolet，极紫外光刻）：波长13.5nm的光刻技术。', 'DUV（Deep Ultraviolet，深紫外光刻）：波长193nm的光刻技术。'],
          upstream: ['300mm硅晶圆', 'EUV光刻/DUV浸没式', 'high-k介质材料', '金属栅/HKMG工艺', '深槽刻蚀设备'],
          downstream: ['HBM3E/HBM4堆叠', 'DDR5/LPDDR5X颗粒', 'GDDR7显存', 'CXL内存模组'],
          drivers: ['AI GPU对HBM带宽需求年增50%+。', '服务器DDR5渗透率提升。', 'CXL推动内存池化，需要大量DRAM。'],
          market: ['DRAM是半导体第二大品类（~$1000亿/年），HBM是其中增速最快子类。', '2026年HBM占DRAM总营收比例将从10%升至25%+。'],
          companies: ['三星电子', 'SK海力士', '美光Micron', '南亚科技', '长鑫存储CXMT'],
          risks: ['1c之后2D缩放极限逼近', 'EUV层数增加成本上升', '中国长鑫存储技术追赶', '3D DRAM路线尚未收敛']
        },
        {
          id: 'hbm3e-die',
          label: 'HBM3E 12-Hi堆叠',
          kind: 'product',
          x: 90,
          y: 400,
          summary: '当前AI GPU的主力内存方案，8颗HBM3E环绕GPU，每颗12层DRAM die通过TSV垂直互联。',
          article: [
            {
              title: 'HBM3E的架构',
              body: '一颗HBM3E由12片DRAM die垂直堆叠而成，底部有一层逻辑基底die（buffer die），负责PHY、测试逻辑和与外部GPU的接口。每片die有2个128-bit通道（pseudo channel），12层共1024个数据I/O。单颗HBM3E带宽约1.2TB/s，8颗合计约9.6TB/s。这是H200/B200等当前主力GPU的内存方案。中间通过TSV（硅通孔）实现各层之间的数据和控制信号互联，每层之间的TSV数量超过5000个。'
            },
            {
              title: '为什么HBM比DDR5贵10倍',
              body: 'HBM贵不是贵在DRAM颗粒本身，而是贵在三个环节：一是堆叠工艺——12层die要对准、减薄到<40μm、每层之间用微凸点或键合连接，良率随层数指数下降；二是TSV——每个通孔都要刻蚀、钝化、填充铜、化学机械抛光，穿过多层die；三是测试——堆叠前每片die都要Known Good Die测试，堆叠后还要做功能测试，坏一颗等于整个stack报废。DDR5是一颗芯片封装一次，HBM是12颗堆叠后再封装，复杂度不在一个量级。'
            }
          ],
          table: {
            title: 'HBM代际演进',
            headers: ['参数', 'HBM2E', 'HBM3', 'HBM3E', 'HBM4'],
            rows: [
              ['JEDEC标准', '2018', '2022', '2023 (扩展)', '2025-2026'],
              ['单颗容量', '16GB', '24GB', '24-36GB', '36-48GB'],
              ['堆叠层数', '8-Hi', '12-Hi', '12-Hi', '16-Hi'],
              ['数据I/O数', '1024-bit', '1024-bit', '1024-bit', '2048-bit'],
              ['单颗带宽', '460GB/s', '819GB/s', '~1.2TB/s', '>1.65TB/s'],
              ['单模块价格', '$15-20', '$30-45', '$60-100', '待定 (预计更高)'],
              ['代表GPU', 'A100', 'H100', 'H200/B200', 'Rubin/VR200']
            ]
          },
          tech: ['12层DRAM die + 1层逻辑基底die垂直堆叠。', '1024-bit宽I/O接口，pseudo channel架构。', '>5000个TSV贯穿各层。', '每层die减薄至~30-40μm。', 'MR-MUF底部填充保护微凸点。', 'HBM3E（High Bandwidth Memory 3E，第三代增强型高带宽内存）：当前AI GPU主力内存方案，单颗带宽约1.2TB/s。', 'TSV（Through-Silicon Via，硅通孔）：贯穿硅片的垂直导电通道，HBM层间互联基础。', 'MR-MUF（Mass Reflow-Molded Underfill，批量回流模塑底部填充）：一次性回流所有微凸点再用环氧整体填充。'],
          upstream: ['1b/1c DRAM晶圆', 'TSV刻蚀与铜填充', '微凸点Cu pillar', '晶圆减薄与临时键合', '逻辑基底die (buffer die)'],
          downstream: ['B200/H200 GPU', 'AMD MI300X/MI325X', 'Intel Gaudi 3', 'AI训练服务器'],
          drivers: ['GPU算力增长要求更大内存带宽。', '大模型参数和上下文长度推高显存需求。', '2026年HBM3E仍占HBM总出货约66%。'],
          market: ['2026年HBM市场约$330亿中HBM3E占大头。', 'SK海力士占据超60%份额，产能全部锁定到2026年底。'],
          companies: ['SK海力士（62%市占）', '三星（17%）', '美光（21%）'],
          risks: ['12-Hi堆叠良率仍是挑战', '三星良率落后SK海力士一年+', 'HBM4导入后HBM3E需求可能快速下滑', '价格2026年继续上涨挤压GPU毛利']
        },
        {
          id: 'hbm4-die',
          label: 'HBM4 16-Hi堆叠',
          kind: 'product',
          x: 90,
          y: 700,
          summary: '下一代HBM标准，2048-bit接口、16层堆叠、逻辑基底升级为N3P制程，单颗带宽突破1.65TB/s。',
          article: [
            {
              title: 'HBM4的四大架构升级',
              body: '第一，数据I/O从1024-bit翻倍到2048-bit，等效频率更高，每pin速率从~6.4Gbps提升到>7.5Gbps，单颗带宽超过1.65TB/s。第二，堆叠层数从12-Hi提升到16-Hi，单颗容量从36GB扩至48GB。第三，逻辑基底die从传统DRAM工艺升级为台积电N3P逻辑工艺——这是根本性变化，意味着基底die可以做更复杂的PHY、ECC、缓存甚至片上调度。第四，8颗HBM4给Rubin GPU提供288GB总显存、约13.2TB/s总带宽。'
            },
            {
              title: '16层堆叠的极限挑战',
              body: '从12层到16层，每层die必须减薄到30μm以下，翘曲控制和堆叠对准精度要求指数上升。TSV数量翻倍意味着通孔密度更高、热机械应力更大。三星宣称用混合键合（Cu-Cu direct bonding）替代MR-MUF解决16层良率问题，SK海力士则坚持MR-MUF路线。混合键合可以实现更细间距和更薄堆叠，但对表面平整度和洁净度要求极高。2026年两大路线同台竞技，谁先稳定量产16-Hi谁决定格局。'
            }
          ],
          table: {
            title: 'SK海力士 vs 三星 HBM4路线差异',
            headers: ['维度', 'SK海力士', '三星'],
            rows: [
              ['键合技术', 'MR-MUF（改良版）', '混合键合（Cu-Cu）'],
              ['逻辑基底制程', '台积电N3P', '三星4nm/3nm'],
              ['16-Hi量产时间', '2026Q3量产', '2026年已通过Rubin测试'],
              ['优势', 'MR-MUF成熟，良率领先，已有12-Hi经验', '混合键合理论上更薄、更密，适合16-Hi+'],
              ['短板', '16-Hi MR-MUF散热和翘曲待验证', '混合键合良率低、成本高、工艺尚未大规模验证']
            ]
          },
          tech: ['2048-bit I/O接口，8通道 × 256-bit。', '16层DRAM die + N3P逻辑基底die。', '单颗带宽>1.65TB/s，8颗合计>13.2TB/s。', '单颗容量36-48GB，总显存288-384GB。', '混合键合（三星）或改良MR-MUF（SK海力士）封装。', 'HBM4（High Bandwidth Memory 4，第四代高带宽内存）：I/O从1024-bit翻倍到2048-bit，逻辑基底升级为台积电N3P制程。', 'MR-MUF（Mass Reflow-Molded Underfill，批量回流模塑底部填充）/ 混合键合（Hybrid Bonding，Cu-Cu直接键合）：两种HBM堆叠键合技术路线。', 'ECC（Error Correction Code，纠错码）：内存中检测和纠正数据位错误的机制。', '（详见L3激光器层：硅光路线节点——HBM通过CoWoS封装与GPU集成，GPU再通过硅光/CPO接入AI网络）', '（详见L3网络层：NVLink/NVSwitch节点——NVLink将多GPU HBM聚合为统一显存域）'],
          upstream: ['1c DRAM晶圆（30μm以下减薄）', '台积电N3P逻辑基底die', 'TSV + 混合键合/Cu pillar', '先进MR-MUF材料', '热管理方案'],
          downstream: ['NVIDIA Vera Rubin GPU (288GB HBM4)', 'AMD MI400系列', '下一代AI训练集群'],
          drivers: ['Rubin GPU算力50 PFLOPS需要匹配13TB/s+带宽。', '百万token上下文推理需要更大显存。', 'MoE万亿参数模型训练。'],
          market: ['HBM4 2027年市场预计占HBM总量40%+。', '逻辑基底代工从DRAM厂转向逻辑代工厂，台积电直接受益。'],
          companies: ['SK海力士（HBM4 16-Hi MR-MUF路线，量产时间2026Q3）', '三星（HBM4 16-Hi混合键合路线，2026已通Rubin测试）', '美光（HBM4计划2027年推出，产能聚焦HBM3E）', '台积电（N3P逻辑基底代工，HBM供应链新玩家）'],
          risks: ['16-Hi堆叠良率可能极低 (<50%)', '混合键合量产验证不足', 'N3P逻辑基底产能紧张', 'HBM3E库存积压风险']
        },
        {
          id: 'standard-dram',
          label: 'DDR5 / LPDDR5X 标准内存',
          kind: 'product',
          x: 90,
          y: 1000,
          summary: 'CPU侧主内存，DDR5用于服务器DIMM，LPDDR5X用于移动/AI PC/边缘推理。',
          article: [
            {
              title: 'DDR5的AI服务器角色',
              body: 'AI服务器中GPU有HBM做近存缓存，但CPU仍需大容量DDR5管理训练数据的预处理、数据增强、索引构建、日志和checkpoint管理。单台AI服务器通常配1-2TB DDR5 (8-16条RDIMM)。DDR5相比DDR4带宽翻倍（4800→6400MT/s），电压降低（1.2→1.1V），片内ECC和双通道DIMM架构提升可靠性。但DDR5 DIMM与HBM的距离越来越远——HBM的带宽是DDR5的~100倍。'
            },
            {
              title: 'LPDDR5X与边缘推理',
              body: 'LPDDR5X专为低功耗设计，常见于手机、平板和AI PC。苹果M系列芯片、高通骁龙X Elite、英伟达Jetson Orin都使用LPDDR5X作为统一内存。优势是待机功耗极低、封装薄，但带宽受限（~50-100GB/s）。CXL有望打破DDR和HBM之间的鸿沟——用CXL连接的外部内存池可以提供比DDR5 DIMM更高带宽、比HBM更低成本的中间方案。'
            }
          ],
          table: {
            title: '三大标准DRAM对比',
            headers: ['参数', 'DDR5 RDIMM', 'LPDDR5X', 'GDDR7'],
            rows: [
              ['典型速率', '4800-8000 MT/s', '6400-9600 MT/s', '28-40 Gbps/pin'],
              ['总线宽度', '64-bit × 双通道', '64-bit', '32-bit × 多通道'],
              ['容量', '16-256GB/DIMM', '4-24GB/封装', '2-4GB/芯片'],
              ['功耗', '中', '极低 (待机<1mW)', '高 (专为满负载优化)'],
              ['目标场景', '服务器CPU主存', '移动/AI PC/边缘推理', '游戏显卡/图形渲染'],
              ['与AI的关系', '训练数据预处理、CPU推理', '边缘端侧推理', '图形/AI工作站']
            ]
          },
          tech: ['DDR5双通道DIMM架构，同一条DIMM内两个独立子通道。', '片内ECC（ODECC）纠正单bit错误。', 'LPDDR5X非封装堆叠（PoP）适合薄型设备。', 'DDR5引入决策反馈均衡DFE改善信号完整性。', 'ECC（Error Correction Code，纠错码）：DDR5片内ODECC可纠正单bit错误，提高可靠性。', 'CXL（Compute Express Link，计算快速链路）：基于PCIe的开放互联协议，支持内存池化和加速器一致性（详见L4存储层：CXL内存池化节点）。', 'PCIe（Peripheral Component Interconnect Express，外设组件互连快速通道）：CPU和GPU/NIC/存储之间的高速总线。'],
          upstream: ['1b/1c DRAM晶圆', '内存控制器IP (DDR PHY)', 'DIMM PCB', 'PMIC电源管理', 'SPD/温度传感器'],
          downstream: ['AI服务器CPU子系统', 'AI PC/笔记本', '边缘推理设备', 'CXL内存扩展卡'],
          drivers: ['AI服务器DDR5容量持续提升。', 'AI PC推动LPDDR5X需求。', 'CXL内存扩展创造新DDR5需求场景。'],
          market: ['DDR5全球渗透率2026年超70%。', 'LPDDR5X随AI PC放量增长。'],
          companies: ['三星', 'SK海力士', '美光', '长鑫存储', '南亚科技'],
          risks: ['DDR5价格周期波动', 'HBM占比提升挤压标准DRAM产能', '中国国产替代加速']
        },
        {
          id: 'tsv-tech',
          label: 'TSV硅通孔工艺',
          kind: 'technology',
          x: 570,
          y: 120,
          summary: '贯穿硅片厚度的垂直导孔，是HBM堆叠、CoWoS中介层、3D IC的互联基础技术。',
          article: [
            {
              title: 'TSV怎么做',
              body: 'TSV工艺核心流程：先在硅片上用深反应离子刻蚀（DRIE/Bosch工艺）钻出直径约5-10μm、深度约50-100μm的通孔；然后在孔壁上用CVD沉积SiO₂或SiN绝缘层做侧壁钝化，防止铜扩散到硅中；接着用PVD沉积Ta/TaN阻挡层和铜种子层；再用电化学镀（ECD）把铜填满通孔，不能有空隙（void）；最后用CMP把多余铜磨平，硅片背面减薄到通孔露出铜柱。HBM中每层die需同时加工数千个TSV。'
            },
            {
              title: 'TSV的关键挑战',
              body: '一是铜填充无void——高深宽比通孔（>10:1）铜电镀容易颈部夹断形成空洞，空洞在热循环中会膨胀破裂。二是热机械应力——铜热膨胀系数（~17ppm/°C）远大于硅（~2.6ppm/°C），温度变化时铜柱和硅之间的应力可能导致界面开裂或晶体管性能漂移（keep-out zone效应）。三是晶圆减薄——50μm以下的薄硅片极度脆弱，需要临时键合到载体晶圆上才能加工。'
            }
          ],
          table: {
            title: 'TSV三种类型对比',
            headers: ['类型', 'Via-First', 'Via-Middle', 'Via-Last'],
            rows: [
              ['加工时机', 'FEOL晶体管前', 'FEOL后BEOL前', 'BEOL金属互连后'],
              ['填充材料', '多晶硅', '铜', '铜或钨'],
              ['深宽比', '5:1-10:1', '10:1-20:1', '1:1-5:1'],
              ['适用场景', 'MEMS/传感器', 'HBM/3D IC', '背面供电/封装'],
              ['HBM中使用', '不适用', '主流方案 (Via-Middle)', '部分封装场景']
            ]
          },
          tech: ['DRIE Bosch刻蚀：SF₆刻蚀 + C₄F₈侧壁钝化交替循环。', '侧壁SiO₂/SiN绝缘层需覆盖完整，防止铜扩散。', 'Ta/TaN阻挡层 + Cu种子层PVD。', '铜ECD填充需添加剂控制bottom-up growth。', 'CMP平坦化 + 背面减薄至通孔露出。', 'TSV（Through-Silicon Via，硅通孔）：贯穿硅片的垂直导电通道，是HBM堆叠和3D IC的互联基础。', 'DRIE（Deep Reactive Ion Etching，深反应离子刻蚀）：用Bosch工艺刻蚀高深宽比硅通孔。', 'CVD（Chemical Vapor Deposition，化学气相沉积）/ PVD（Physical Vapor Deposition，物理气相沉积）：薄膜沉积工艺。', 'CMP（Chemical Mechanical Polishing，化学机械抛光）：全局平坦化工艺。'],
          upstream: ['深硅刻蚀设备', 'CVD/PVD沉积设备', '铜电镀化学品与添加剂', 'CMP抛光液与垫', '临时键合与解键合设备'],
          downstream: ['HBM3E/4堆叠', 'CoWoS中介层互连', '3D-SoC (如AMD 3D V-Cache)', '背面供电网络'],
          drivers: ['HBM从8-Hi到16-Hi，TSV需求翻倍。', '3D IC趋势推动更高密度TSV。', '背面供电需要纳米级TSV。'],
          market: ['TSV设备和化学品随HBM扩产放量。', '铜电镀添加剂是高壁垒、高毛利的耗材环节。'],
          companies: ['应用材料AMAT', '泛林Lam Research', 'TEL', 'EV Group (临时键合)', 'Disco (减薄/划片)'],
          risks: ['高深宽比无void填充仍是难题', '铜-硅热失配可靠性', '晶圆减薄碎片率', 'keep-out zone限制电路密度']
        },
        {
          id: 'mrmuf-bond',
          label: 'MR-MUF / 混合键合',
          kind: 'technology',
          x: 570,
          y: 380,
          summary: '把多层DRAM die电气和机械连接在一起的堆叠键合技术，是HBM良率和成本的核心战场。',
          article: [
            {
              title: 'MR-MUF：SK海力士的秘密武器',
              body: 'MR-MUF（Mass Reflow-Molded Underfill）是SK海力士HBM堆叠的核心技术。工艺流程：先在各层die的Cu pillar微凸点上涂助焊剂，把12层die对准堆叠，一次性回流焊让所有微凸点同时熔化并形成金属键合；然后用环氧树脂模塑底部填充（molded underfill）整体注入，填充所有层间间隙，一次性保护所有微凸点。相比传统逐层NCF（非导电膜热压），MR-MUF生产效率高得多，且整体填充避免了逐层热压的累积翘曲。这是SK海力士HBM良率领先三星的关键。'
            },
            {
              title: '混合键合：三星的弯道超车路线',
              body: '混合键合（Hybrid Bonding / Cu-Cu Direct Bonding）放弃了微凸点和回流焊，直接在室温下把两片die抛到亚纳米平整度的铜表面压在一起，铜原子在界面处扩散形成金属键，同时周围的SiO₂介质也形成共价键。优势是间距可以做到<5μm甚至<1μm（微凸点通常40-55μm），堆叠更薄、热阻更低、信号完整性更好。难点是表面必须原子级平整和洁净（一粒灰尘就废一整层），CMP精度和洁净室等级要求极高，目前良率远低于MR-MUF。AMD的3D V-Cache已用混合键合，索尼的CMOS图像传感器也是先行者，但HBM是更大面积、更多层的极端场景。'
            }
          ],
          table: {
            title: '三种堆叠键合技术对比',
            headers: ['维度', 'MR-MUF (SK海力士)', 'TC-NCF (三星传统)', '混合键合 (三星HBM4)'],
            rows: [
              ['间距', '~40-55μm', '~40-55μm', '<5-10μm (目标)'],
              ['工艺', '一次性回流 + 整体填充', '逐层NCF热压', '室温Cu-Cu + SiO₂键合'],
              ['生产效率', '高 (批量回流)', '低 (逐层)', '中 (批量但需极高洁净)'],
              ['良率', '高 (已成熟)', '中', '低 (仍在验证)'],
              ['散热', '好', '一般', '更好 (无underfill热阻)'],
              ['适用层数', '12-Hi量产，16-Hi在推进', '8-12-Hi', '理论可支持16-Hi+']
            ]
          },
          tech: ['MR-MUF：Cu pillar微凸点 + 一次性回流焊 + 环氧整体填充。', 'TC-NCF：逐层非导电膜 + 热压键合。', '混合键合：CMP超平坦化 + 室温Cu-Cu扩散 + 介质共价键合。', '核心指标包括键合强度、间距、热循环可靠性、void率和良率。', 'MR-MUF（Mass Reflow-Molded Underfill，批量回流模塑底部填充）：SK海力士HBM堆叠核心技术，良率和效率领先。', 'TC-NCF（Thermal Compression Non-Conductive Film，热压非导电膜）：逐层热压键合，三星传统HBM堆叠工艺。', 'CMP（Chemical Mechanical Polishing，化学机械抛光）：混合键合需CMP实现原子级表面平整度。'],
          upstream: ['Cu pillar电镀', 'CMP超高精度抛光', '助焊剂/环氧/NCF材料', '晶圆键合设备', '洁净室环境控制'],
          downstream: ['HBM3E/HBM4堆叠制造', '3D V-Cache', 'CIS图像传感器', '3D-SoC'],
          drivers: ['HBM层数增加要求更小间距和更高良率。', '混合键合是16-Hi+的潜在must-have。'],
          market: ['键合设备（BESI/EVG/应用材料等）直接受益于HBM扩产。', 'CMP和洁净室设备需求同步增长。'],
          companies: ['BESI', 'EV Group', '应用材料', 'TEL', 'Hanmi Semiconductor (SK海力士MR-MUF设备供应商)'],
          risks: ['混合键合良率爬坡慢', '颗粒污染导致大面积废片', '路线选择错误导致竞争落后']
        },
        {
          id: 'cowos-pkg',
          label: 'CoWoS 2.5D封装',
          kind: 'technology',
          x: 570,
          y: 660,
          summary: '台积电的2.5D硅中介层封装：把HBM和GPU并排放在一片硅interposer上，通过微凸点和interposer内的金属层实现超高密度互联。',
          article: [
            {
              title: 'CoWoS拆开看：CoW + oS两步走',
              body: 'CoW（Chip-on-Wafer）：先把GPU die和HBM stack通过微凸点（micro-bump）倒装焊到一个硅中介层（silicon interposer）上，interposer内有2-4层RDL金属走线。HBM的1024-bit数据线通过interposer内的微米级细线连到GPU。然后把这个interposer模块整体贴到ABF有机载板上。oS（on-Substrate）：把载板焊球阵列（BGA）连接到PCB主板。整个CoWoS本质是”用一片硅把多个芯片连成一个大芯片”。'
            },
            {
              title: '为什么CoWoS是AI芯片出货的终极瓶颈',
              body: '台积电CoWoS产能从2024年底3.5万片/月→2025年底8万片/月→2026年底目标13万片/月，但NVIDIA一家就锁定了超过60%产能。AMD、Google、Amazon、Intel都在排队。CoWoS的瓶颈不在于”有硅中介层就能用”，而在于：一是大面积interposer（2-3倍reticle size）的良率挑战——一片interposer上有任何缺陷，整个封装报废；二是微凸点贴装精度要求<1μm；三是interposer的TSV和金属层制造需要先进制程能力；四是测试——封装后的整体测试比单芯片测试复杂得多。本质上，GPU die可以从台积电N3P产线出来，但没有CoWoS把HBM贴上去，就是一颗裸die。'
            },
            {
              title: 'CoWoS vs EMIB vs I-Cube：先进封装路线之争',
              body: '先进封装是AI GPU的”物理底座”，三大代工厂各自主推不同路线。台积电CoWoS最成熟，采用大面积硅中介层（silicon interposer），互连密度最高（<2μm L/S），但成本也最高、受限于reticle尺寸，大面积良率是核心瓶颈。Intel EMIB（嵌入式多芯片互连桥）不在芯片下方铺满硅，只在需要高密度互连的区域嵌入小块硅桥，其余用有机基板布线。优点是成本低于CoWoS、不受reticle限制，但互连通道数和密度不如CoWoS。三星I-Cube（类似CoWoS）和X-Cube（3D堆叠）还在追赶，受益于三星与Google TPU的合作。目前格局是：CoWoS占据AI GPU绝对主导（NVIDIA/AMD/Amazon），EMIB在Intel Gaudi和FPGA领域有生态位，I-Cube在Google TPU v5p小范围使用。长期看，三种路线不会互相替代，而是根据客户芯片面积、互连密度和成本约束分化。'
            }
          ],
          table: {
            title: 'CoWoS各代演进',
            headers: ['版本', 'CoWoS-S', 'CoWoS-R', 'CoWoS-L', '下一代'],
            rows: [
              ['中介层', '硅interposer + TSV', 'RDL有机中介层', 'LSI局部硅桥 + RDL', '更大面积硅interposer'],
              ['面积上限', '~2-3x reticle', '更大', '灵活', '~4-5x reticle'],
              ['互连密度', '最高 (<2μm L/S)', '中等', '中高 (硅桥区域高)', '最高'],
              ['成本', '最高', '较低', '中等', '最高'],
              ['应用', 'AI GPU (B200/H100)', '网络/消费', 'HPC混合场景', 'Rubin/下一代GPU']
            ]
          },
          tech: ['硅interposer含2-4层RDL金属走线，L/S <2μm，总面积可达~2500mm²（3倍reticle）。', '微凸点间距~40-55μm，连接GPU/HBM到interposer，单颗B200上微凸点数量>25000个。', 'Interposer内TSV穿透连接到ABF载板，TSV密度直接决定信号和供电完整性。', 'GPU+HBM共8-9颗die集成在一片interposer上，Rubin可能增加到12颗（8×HBM4 + GPU + 更多cache）。', '台积电NVIDIA占CoWoS产能>60%，AMD/Google/Amazon争夺剩余产能，2026年每月13万片晶圆仍不够分配。', 'CoWoS（Chip-on-Wafer-on-Substrate）：台积电2.5D封装技术，把GPU和HBM通过硅中介层集成在同一基板上（详见L4存储层：TSV硅通孔节点和MR-MUF/混合键合节点）。', 'TSV（Through-Silicon Via，硅通孔）：中介层内垂直导电通道（详见L4存储层：TSV硅通孔工艺节点）。', 'RDL（Redistribution Layer，重分布层）：中介层内的金属布线层，线宽线距<2μm。', 'ABF（Ajinomoto Build-up Film，味之素增层膜）：用作FC-BGA载板的绝缘介质材料（详见L4存储层：ABF载板节点）。', '（详见L3激光器层：光芯片节点——GPU通过CoWoS集成HBM后，通过光芯片/光模块接入AI网络）', '（详见L5半导体层：先进封装与Chiplet节点——CoWoS/EMIB/I-Cube三种路线竞争格局）'],
          upstream: ['大尺寸硅interposer晶圆（台积电12英寸）', 'Interposer TSV与RDL（Cu/Ni/Au电镀）', '微凸点 (Cu pillar + SnAg solder cap, 间距40-55μm)', 'ABF载板（Ibiden/Shinko/Unimicron, 详见ABF载板节点）', 'underfill与热界面材料（TIM1铟焊）'],
          downstream: ['NVIDIA B200/GB200/Rubin (N3P+CoWoS-L)', 'AMD MI300X/MI350 (CoWoS-R)', 'Google TPU v6 (CoWoS)', 'Amazon Trainium 3 (CoWoS)'],
          drivers: ['每颗AI GPU都需要CoWoS封装——没有CoWoS就没有HBM+GPU集成，芯片就是废片。', 'GPU die面积越来越大（Rubin ~1600mm²），HBM从8颗可能增加到12-16颗，interposer面积接近4倍reticle。', '摩尔定律放缓后先进封装是芯片性能提升的最直接路径，CoWoS及其升级版是台积电未来5年最大增长引擎之一。'],
          market: ['台积电CoWoS 2026年营收预计超过$200亿（2024年~$50亿），毛利率>60%，是台积电HPC业务最大增量。', 'CoWoS产能从2024年3.5万片/月→2025年底8万片/月→2026年底13万片/月，但NVIDIA一家已锁定>60%产能。', 'CoWoS设备链受益：键合机（BESI/ASMPT）、TSV刻蚀（Lam/AMAT）、CMP（AMAT/Disco）和测试（Advantest）等。'],
          companies: ['台积电（CoWoS-S/R/L三条路线，全球~100% AI GPU先进封装供应商）', 'ASE日月光（CoWoS oS环节辅助封装+测试服务）', 'Amkor（产能备选，2026年在美国新建先进封装厂）', 'Samsung I-Cube（三星2.5D封装竞品，市场份额<5%，主要用于自家Exynos和Google TPU早期版本）', 'Intel EMIB（Intel 2.5D封装，用在Gaudi 3和FPGA，性能接近CoWoS-L但生态劣势）'],
          risks: ['CoWoS产能集中在台湾，地缘政治风险（虽然台积电在Arizona/日本建厂但CoWoS封测仍在台湾）', '大面积interposer（>3倍reticle）缺陷率指数上升，影响整体良率', 'NVIDIA一家占>60%客户集中度过高，AMD/Google/Amazon排队加剧产能紧张', '客户自研封装替代尝试（如NVLink-C2C、Google TPU v6自研互联）可能长期削弱CoWoS粘性']
        },
        {
          id: 'substrate-abf',
          label: 'ABF载板与硅中介层',
          kind: 'component',
          x: 570,
          y: 940,
          summary: 'CoWoS等先进封装底层的有机载板和硅interposer，是封装基板中壁垒最高的环节。',
          article: [
            {
              title: 'ABF vs BT：两种载板路线',
              body: 'ABF（Ajinomoto Build-up Film）是味之素开发的增层膜材料，用作FC-BGA载板的绝缘介质层。它的优势是低热膨胀系数（接近硅）、低介电常数、可以做极细线路（<10μm L/S）和10+层叠层。AI GPU的CoWoS封装底部通常用大尺寸（100×100mm+）、高层数（14-20层）ABF载板，面积是普通CPU载板的4-6倍。BT（Bismaleimide Triazine）载板成本较低，但线路精细度和层数不如ABF，常用于存储芯片和部分网络芯片。'
            },
            {
              title: '玻璃基板：下一代的可能方向',
              body: 'ABF载板的极限在于大面积下翘曲控制困难（有机材料在热循环中会弯曲）和线路精细度接近物理极限。玻璃基板（glass core substrate）是Intel、三星、Absolics（SK集团子公司）在推进的方向：玻璃的平整度远好于有机树脂，热膨胀系数更接近硅，理论上可支持>20层、更细线路、更大面积。但玻璃脆、钻孔难、金属附着力弱，量产还早。2026年仍是ABF的天下，但玻璃基板是3-5年的技术储备。'
            },
            {
              title: 'ABF载板产能为什么是AI芯片的隐性瓶颈',
              body: 'CoWoS产能扩得快但ABF载板产能追不上，两者的供需错配是AI芯片出货的隐性瓶颈。大尺寸ABF载板（100×100mm+）的良率受翘曲、层间对准和铜镀均匀性三重制约。全球能稳定量产超大面积ABF载板的厂商只有Ibiden、Shinko和Unimicron三家，产能扩张需新建工厂和认证ABF膜新供应商。2026年ABF载板缺口预计在10-15%，AI GPU封装需优先排产标准具，会进一步挤压非AI芯片的载板供给。'
            }
          ],
          table: {
            title: '载板与中介层材料对比',
            headers: ['材料', 'ABF', 'BT', '硅中介层', '玻璃基板（研发中）'],
            rows: [
              ['核心材料', '味之素ABF膜 + 铜', 'BT树脂 + 玻璃纤维', '硅晶圆 + RDL', '玻璃 + 铜'],
              ['L/S精度', '8/8-5/5μm', '15/15-12/12μm', '<2/2μm', '目标5/5-2/2μm'],
              ['层数', '10-20层', '4-8层', '2-4层RDL', '目标10-20层+'],
              ['翘曲', '大面积下严重', '较好', '极小', '极小'],
              ['成本', '高', '中', '最高', '待定'],
              ['代表应用', 'GPU/CPU/FPGA', 'NAND/DRAM封装', 'CoWoS中介层', '下一代HPC封装']
            ]
          },
          tech: ['ABF增层法通过激光钻孔+化学镀铜+电镀逐层构建。', '大面积载板翘曲控制是良率核心。', '硅interposer通过TSV实现上下层互连。', 'ABF原材料（味之素ABF膜）全球仅味之素大规模供应。', 'ABF（Ajinomoto Build-up Film，味之素增层膜）：由味之素开发的绝缘介质膜，用于FC-BGA高密度载板。', 'BT（Bismaleimide Triazine，双马来酰亚胺三嗪）：另一种载板树脂材料，成本较低但线路精细度不如ABF。', 'BGA（Ball Grid Array，球栅阵列）：封装底部焊球阵列连接方式。'],
          upstream: ['味之素ABF膜', '铜箔/化学镀铜液', '激光钻孔设备', 'CMP/PTH/电镀', '阻焊油墨'],
          downstream: ['CoWoS/BGA封装', 'GPU/CPU/FPGA', '交换机ASIC', 'AI服务器主板'],
          drivers: ['AI芯片封装面积越来越大。', 'CoWoS扩产需要同等节奏的ABF载板配套。'],
          market: ['ABF载板2026年预计供不应求，日本Ibiden、Shinko、Unimicron持续扩产。', 'ABF膜味之素垄断，扩产节奏决定行业供给上限。'],
          companies: ['Ibiden', 'Shinko Electric', 'Unimicron欣兴', 'AT&S', '三星电机', '味之素 (ABF膜)', 'Absolics (玻璃基板)'],
          risks: ['ABF膜单源供应风险', '大面积载板良率', '玻璃基板颠覆路线']
        },
        {
          id: 'nand3d-flash',
          label: '3D NAND Flash 300+层',
          kind: 'component',
          x: 1080,
          y: 130,
          summary: '非易失存储的主力，通过垂直堆叠存储单元突破2D NAND的平面缩放极限。',
          article: [
            {
              title: '从Floating Gate到Charge Trap：换材料换出层数',
              body: '2D NAND时代用Floating Gate（浮栅）结构——一层多晶硅夹在两层氧化层之间存储电荷。但平面微缩到15nm以下时，相邻单元之间的电容耦合干扰变得不可接受。3D NAND转向Charge Trap Flash（CTF）——用SiN氮化硅电荷陷阱层替代多晶硅浮栅，电荷被局限在氮化物中的深能级缺陷处，不易横向迁移。CTF还有一个关键优势：打垂直孔（channel hole）后统一沉积ONO（ Oxide-Nitride-Oxide）叠层，不需要像浮栅那样每个单元单独隔离，这让垂直堆叠成为可能。'
            },
            {
              title: '300层怎么堆出来',
              body: '第一步是沉积——在晶圆上先交替沉积几十到上百对SiO₂/SiN或SiO₂/poly-Si叠层（类似千层蛋糕的饼皮），总厚度可达数微米。第二步是打孔——用极高深宽比（>100:1）的干法刻蚀一次性穿透所有叠层，形成直径约100nm的垂直沟道孔，侧壁必须近乎完美垂直。第三步是填充——在孔道内依次沉积ONO阻挡层、电荷陷阱SiN、隧穿氧化层和沟道多晶硅。第四步是打楼梯（staircase）——在边缘逐层蚀刻露出每层金属字线接触。整个过程涉及原子级精度的薄膜沉积、极高深宽比刻蚀和超薄介质控制。'
            },
            {
              title: 'String Stacking与CuA架构',
              body: '当叠层高到单次刻蚀难以穿透时，业界采用String Stacking（串堆叠）——先堆128-150层做一套完整的沟道孔、字线和接触；再在上面堆第二套128-150层，两套通过共用位线连接。这本质上是用两次工作量做一个芯片，成本会翻倍。CuA（CMOS under Array）把外围CMOS逻辑电路（page buffer、电荷泵、译码器）放到存储阵列下面而非旁边，节省芯片面积。铠侠/WD和三星已导入CuA，SK海力士和美光在跟进。'
            }
          ],
          table: {
            title: '五大NAND厂商2026年层数路线',
            headers: ['厂商', '当前量产', '2026年', 'String Stacking?', 'CuA?'],
            rows: [
              ['三星', 'V8 (236L)', 'V9 (290L+), V10 (400L+)', 'V10开始', '已采用'],
              ['SK海力士', 'V7 (238L)', 'V8 (321L), V9 (400L+)', '321L采用', '推进中'],
              ['铠侠/WD', 'BiCS8 (218L)', 'BiCS9 (300L+)', '是', '已采用'],
              ['美光', 'G8 (232L)', 'G9 (276L), G10 (300L+)', 'G10开始', '研发中'],
              ['长江存储', 'Xtacking 3.0 (232L)', 'Xtacking 4.0 (300L+)', 'Xtacking架构天然支持', 'Xtacking架构自带']
            ]
          },
          tech: ['Charge Trap Flash (CTF) 替代 Floating Gate。', 'ONO叠层交替沉积，上百对SiO₂/SiN。', '高深宽比沟道孔刻蚀 >100:1。', 'Staircase蚀刻暴露每层字线接触。', 'String Stacking与CuA架构提升密度。', 'NAND（Not AND，与非门闪存）：以NAND逻辑门命名的非易失存储技术，3D NAND通过垂直堆叠突破平面缩放极限。', 'CTF（Charge Trap Flash，电荷陷阱闪存）：用SiN氮化硅层捕获电子替代传统浮栅，适合3D堆叠。', 'CuA（CMOS under Array，阵列下CMOS）：把外围电路放在存储阵列下方，节省芯片面积。', 'SLC（Single-Level Cell，单层单元）/ MLC（Multi-Level Cell，双层单元）/ TLC（Triple-Level Cell，三层单元）/ QLC（Quad-Level Cell，四层单元）：NAND每个cell分别存储1/2/3/4bit，容量递增但耐久度和性能递减。'],
          upstream: ['300mm硅晶圆', '极高深宽比干法刻蚀设备', 'ALD/CVD薄膜沉积', '字线金属 (W/TiN)', '光刻对准 (层间套刻精度)'],
          downstream: ['企业级NVMe SSD', 'AI训练数据集存储', 'QLC高密度归档', '手机/PC UFS/eMMC'],
          drivers: ['AI训练数据量指数增长。', 'QLC每cell 4bit提升单盘容量。', '全闪存数据中心替代HDD趋势。'],
          market: ['NAND行业~$600亿/年，AI推动企业级SSD增速最快。', '300层+技术门槛高，头部集中度继续提升。'],
          companies: ['三星', 'SK海力士 (含Solidigm)', '铠侠+西部数据', '美光', '长江存储'],
          risks: ['层数堆叠成本非线性上升', '每cell bit数增多降低耐久度 (QLC<1000 P/E)', '写入放大和GC效率下降', '长江存储制裁影响扩产']
        },
        {
          id: 'ssd-ctrl',
          label: 'SSD主控与FTL',
          kind: 'technology',
          x: 1080,
          y: 430,
          summary: 'SSD主控芯片负责把主机读写命令翻译成NAND编程/擦除操作，FTL闪存转换层是核心软件。',
          article: [
            {
              title: 'FTL的三个核心任务',
              body: 'FTL（Flash Translation Layer）是SSD的大脑，运行在主控芯片上。第一，地址映射——主机看到的是逻辑块地址（LBA），NAND实际写入的是物理页，FTL维护一张映射表把LBA翻成物理地址。第二，垃圾回收（GC）——NAND不能原地覆写，必须先擦除整个block才能写新数据；当可用空间不够时，FTL把有效页搬到新block、擦除旧block释放空间，这个过程叫GC，会放大实际写入量（写放大WAF）。第三，磨损均衡（Wear Leveling）——每个NAND block有有限擦写寿命（SLC ~100K, MLC ~10K, TLC ~3K, QLC <1K P/E cycles），FTL动态或静态地让所有block均匀老化，避免热点block提前报废致整个盘降级。'
            },
            {
              title: 'ZNS与FDP：让主机帮SSD做GC',
              body: '传统SSD对主机是完全不透明的黑盒——主机只管写，SSD在内部默默做GC。这在多租户云环境中导致tail latency不可控：一个租户的写操作可能触发SSD内部GC，影响另一个租户的QoS。ZNS（Zoned Namespace，NVMe 2.0规范）和FDP（Flexible Data Placement）让主机可以告诉SSD”哪些数据是一起的、什么时候可以删”，让主机参与数据布局决策，减少SSD内部GC的不可预测性。这对训练checkpoint写入和多租户推理QoS很重要。'
            },
            {
              title: 'LDPC纠错：QLC SSD的命门',
              body: 'NAND随着层数增加和每cell bit数提升（TLC→QLC→PLC），原始误码率（RBER）从10⁻⁶级恶化到10⁻³甚至10⁻²级。这意味着主控必须用更强的纠错码才能保证数据完整性。LDPC（Low-Density Parity-Check，低密度奇偶校验）是目前企业级SSD的标配纠错方案——它通过软判决（soft-decision）读取NAND存储单元的多级电压区间，用迭代译码逼近香农极限，纠错能力远超传统BCH码。但LDPC的代价是读延迟增加（多次电压读取+迭代译码）、功耗更高、且需要更复杂的译码器硬件。QLC SSD的P/E cycle低于1000次，随着磨损增加RBER进一步上升，LDPC译码失败的概率也会累积。企业级SSD厂商通过三种方式应对：一是保留部分MLC/TLC模式的SLC cache做热数据缓冲；二是更精细的电压阈值校准和retry read机制；三是在主控内集成更强算力的LDPC译码引擎（硬判决→软判决→多轮迭代）。对于AI训练场景，QLC SSD虽然成本低但write endurance太低，不适合高频checkpoint写入；更适合推理场景的冷数据存储和RAG索引库。'
            }
          ],
          table: {
            title: '企业级SSD主控芯片对比',
            headers: ['厂商', 'Microchip/PMC', 'Marvell', '三星', '长江存储/联芸'],
            rows: [
              ['制程', '16nm/12nm', '5nm/7nm', '自研 (5nm+)', '12nm'],
              ['PCIe支持', 'Gen5', 'Gen5/Gen6', 'Gen5', 'Gen5'],
              ['通道数', '16-32通道', '16通道', '8-16通道', '8-16通道'],
              ['DRAM', '有 (DRAM-base)', '有/无 (DRAM-less Gen5)', '有', '有/无'],
              ['特点', '企业级老牌，可靠性高', '性能领先，Broadcom竞品', '垂直整合，自用为主', '国产替代，性价比'],
              ['定位', '数据中心/企业存储', '超大规模/云', '自家SSD产品线', '国产企业/消费SSD']
            ]
          },
          tech: ['FTL三要素：地址映射 (L2P table)、垃圾回收 (GC)、磨损均衡 (Wear Leveling)。', '写放大因子WAF = NAND实际写入量 / 主机请求写入量，理想值接近1。', 'Over-provisioning (OP) 预留空间减缓GC。', 'DRAM-base主控用外挂DRAM缓存L2P表，DRAM-less用HMB (Host Memory Buffer)借用主机内存。', 'ZNS/FDP让主机参与数据布局减少写放大。', 'FTL（Flash Translation Layer，闪存转换层）：SSD主控核心软件，负责地址映射、GC和磨损均衡。', 'L2P（Logical to Physical，逻辑到物理地址映射）：FTL维护的地址映射表，把主机LBA翻译成NAND物理地址。', 'GC（Garbage Collection，垃圾回收）：NAND不能原地覆写，需擦除整block后回收空间。', 'WAF（Write Amplification Factor，写放大因子）：NAND实际写入量/主机请求写入量，理想值接近1。', 'ZNS（Zoned Namespace，分区命名空间）/ FDP（Flexible Data Placement，灵活数据放置）：NVMe 2.0新特性，让主机参与SSD数据布局优化。', 'LDPC（Low-Density Parity-Check，低密度奇偶校验）：高效纠错码，SSD中用算法校正NAND读数据错误。'],
          upstream: ['ARM/RISC-V处理器核', 'PCIe 5.0/6.0 PHY IP', 'NAND闪存接口 (ONFI/Toggle)', 'DRAM (外挂缓存)', 'LDPC ECC纠错引擎'],
          downstream: ['企业级U.2/E3.S/E1.L SSD', 'AI训练存储节点', '超大规模云存储', 'QLC高密度全闪存阵列'],
          drivers: ['AI训练对存储带宽需求巨大。', 'QLC普及需要更强ECC和更智能FTL。', 'NVMe 2.0/ZNS/FDP新协议推动主控升级。'],
          market: ['PCIe 5.0主控2026年成为主流。', '国产主控 (联芸/得一微/大普微) 受益国产替代。'],
          companies: ['Microchip/PMC', 'Marvell', 'Silicon Motion慧荣', 'Phison群联', '联芸科技', '大普微DapuStor', '得一微'],
          risks: ['PCIe 6.0快速迭代', 'QLC耐久度制约AI训练写入', '国产NAND制裁影响配套主控']
        },
        {
          id: 'nvme-of',
          label: 'NVMe over Fabrics',
          kind: 'protocol',
          x: 1080,
          y: 730,
          summary: '把NVMe协议从PCIe本地总线扩展到网络，让远端SSD像本地盘一样低延迟访问。',
          article: [
            {
              title: '三种传输层：RDMA vs TCP vs FC',
              body: 'NVMe-oF把NVMe命令封装在网络传输层中，让服务器能通过网络访问远处的NVMe SSD。主流传输有三种：NVMe-oF/RDMA（RoCE或InfiniBand）——延迟最低（<10μs额外延迟），但需要RDMA网卡和无损网络；NVMe-oF/TCP——用标准TCP协议，不需要特殊网卡和交换机，普适性最好但延迟略高；NVMe-oF/FC——用光纤通道，适合有FC-SAN存量的企业。AI训练场景首选RDMA因为延迟敏感；推理和RAG场景TCP可能够用。'
            },
            {
              title: '存储解耦与GPU Direct Storage',
              body: '传统AI服务器是GPU+本地NVMe SSD，数据从SSD→CPU内存→GPU显存要走PCIe和CPU拷贝。GPU Direct Storage（GDS，NVIDIA的Magnum IO组件）让SSD数据通过RDMA直接DMA到GPU显存，绕过CPU和系统内存，大幅降低数据加载延迟和CPU占用。配合NVMe-oF，可以把存储池放在独立存储节点，GPU计算节点通过网络直接拉取数据——这叫”存算分离”。这对多租户AI云的价值巨大：GPU节点可以按需挂载不同数据集，存储利用率远高于每台服务器独立SSD。'
            },
            {
              title: 'NVMe-oF vs 本地NVMe SSD：AI训练的取舍',
              body: 'AI训练到底用本地NVMe SSD还是NVMe-oF远端存储？这取决于训练规模和基础架构策略。本地NVMe SSD的优势是延迟极低（直连PCIe，~10μs级）、带宽高（单盘~14GB/s PCIe 5.0）、不依赖网络——小型训练集群（几十GPU）用本地盘数据加载效率最高。但扩展到千卡万卡时，本地盘的问题暴露：每台服务器配4-8块NVMe SSD成本高、存储利用率低（一台服务器训练一个job时其他服务器的盘可能闲置）、checkpoint需要大量跨节点拷贝和协调。NVMe-oF存算分离让所有GPU共享统一存储池，利用率从30-50%提升到90%+，且任意节点故障不影响数据。折中方案是分层存储：热数据集缓存到本地NVMe（通过NVMe-oF预热），冷数据从远端存储按需加载。NVIDIA Magnum IO和GPUDirect Storage正是这个分层策略的关键——GPU通过GDS直接访问本地NVMe cache命中则走PCIe直通，miss则走NVMe-oF/RDMA从存储池补充，对上层训练框架完全透明。2026年主流趋势是：训练数据湖存在并行文件系统（Lustre/GPFS/DAOS）+ NVMe-oF后端，每个计算节点配置1-2块本地NVMe SSD做read cache，checkpoint直接写入远端存储池以降低故障风险。'
            }
          ],
          table: {
            title: 'NVMe-oF三种传输对比',
            headers: ['维度', 'NVMe-oF/RDMA', 'NVMe-oF/TCP', 'GPU Direct Storage'],
            rows: [
              ['额外延迟', '<10μs', '<50μs', '<5μs (DMA直通)'],
              ['网卡要求', 'RDMA (ConnectX等)', '标准TCP/IP网卡', 'NVIDIA GPUDirect RDMA'],
              ['交换机', '无损 (DCB/PFC)', '标准以太网', 'RDMA无损网络'],
              ['部署难度', '高 (需全网RoCE配置)', '低 (即插即用)', '高 (全套NVIDIA生态)'],
              ['AI场景', '训练数据高速加载', '推理RAG数据访问', '百万token KV Cache加载'],
              ['成本', '网卡+交换机成本高', '最低', '最高 (NVIDIA锁定)']
            ]
          },
          tech: ['NVMe命令通过RDMA Send/Write或TCP传输。', 'NVMe-oF Target可以是专用存储阵列或软件定义存储。', 'GDS绕过CPU直接DMA到GPU显存。', '多路径（ANA）保证failover和负载均衡。', 'NVMe（Non-Volatile Memory Express，非易失性内存高速协议）：基于PCIe的SSD高速接口协议，原生支持并行队列。', 'NVMe-oF（NVMe over Fabrics）：把NVMe协议从PCIe扩展到网络（RDMA/TCP/FC），实现远程SSD低延迟访问。', 'RDMA（Remote Direct Memory Access，远程直接内存访问）：网卡直接读写远端内存（详见L3网络层：RDMA/RoCE节点）。', 'GDS（GPU Direct Storage）：NVIDIA技术，让SSD数据通过RDMA直接DMA到GPU显存，绕过CPU。'],
          upstream: ['RDMA网卡/DPU', 'NVMe SSD阵列', '高速以太网交换机', '存储网络操作系统'],
          downstream: ['存算分离AI集群', '训练数据集高速挂载', '推理RAG向量库访问', '多租户GPU云存储'],
          drivers: ['GPU集群规模扩大后本地SSD利用率低。', '存算分离提高GPU利用率。', 'Agent推理需要海量外部数据和工具调用。'],
          market: ['NVMe-oF存储阵列市场快速增长。', 'DPU/SmartNIC因存储卸载需求受益。'],
          companies: ['NVIDIA (GPUDirect/Magnum IO)', 'Pure Storage', 'NetApp', 'VAST Data', 'Lightbits', '华为OceanStor'],
          risks: ['RDMA网络配置复杂', 'TCP方案延迟不如RDMA', 'GDS绑定NVIDIA生态']
        },
        {
          id: 'pfs-lustre',
          label: '并行文件系统',
          kind: 'software',
          x: 1590,
          y: 120,
          summary: 'Lustre、GPFS、DAOS等并行FS是AI训练数据湖的入口，把数百块SSD聚合为统一的GB/s级带宽文件系统。',
          article: [
            {
              title: 'Lustre为什么是AI训练的标配',
              body: 'Lustre采用元数据/数据分离的分布式架构：MDS管理文件元数据（目录结构、权限、stripe布局），OSS/OST管理实际数据存储。文件被分成多个stripe分布在不同OST上，训练任务可以从多个OSS节点并行读数据，聚合带宽接近所有存储节点的总和。对于一个200GPU的训练集群，如果一个job需要500GB/s读取带宽，Lustre可以用50个OSS节点（每个提供10GB/s）轻松满足。Lustre在HPC领域已经用了20+年，现在几乎所有AI超算都用它。'
            },
            {
              title: 'Checkpoint：训练安全网，也是存储压力测试',
              body: '大规模训练中每隔几小时就要存一次checkpoint（模型权重+优化器状态+数据迭代位置），单次checkpoint可能几百GB到数TB。而且所有GPU要同时写——这不是读取，是数千个进程并发写入。Lustre需要为checkpoint专门优化stripe配置（stripe数=写进程数/OST数），否则瓶颈在单个OST。DAOS（Intel的下一代对象存储）针对checkpoint做了优化，支持NVMe-oF和持久内存，延迟比Lustre更低但生态成熟度不如Lustre。'
            }
          ],
          table: {
            title: 'AI训练主流并行文件系统对比',
            headers: ['系统', 'Lustre', 'GPFS/Spectrum Scale', 'DAOS', 'WekaFS'],
            rows: [
              ['架构', '元数据/数据分离, OSS/OST', '分布式元数据+多副本', '全用户态, 对象存储, 无元数据服务器', '全闪存分布式, 云原生'],
              ['最大聚合带宽', 'TB/s级', 'TB/s级', 'TB/s级', 'TB/s级'],
              ['checkpoint优化', '需手工调stripe', '有AFM异步复制', '原生NVMe-oF低延迟', '快照/克隆即服务'],
              ['元数据性能', '中 (单MDS瓶颈)', '高 (分布式元数据)', '极高 (无元数据服务器)', '高'],
              ['部署', '复杂 (DDN/Whamcloud)', 'IBM商业产品', '复杂 (较新)', '简单 (SaaS化部署)'],
              ['AI落地', '最多 (95%+超算)', '企业AI', '下一代HPC/AI', '云上AI/GPU集群']
            ]
          },
          tech: ['Lustre MDS管理元数据，OSS/OST管理数据，stripe分布并行读写。', 'GPFS支持AFM异步复制和分层存储。', 'DAOS全用户态I/O绕过内核。', 'checkpoint需要所有GPU并发写入，I/O特性与训练读取完全不同。', 'MDS（Metadata Server，元数据服务器）/ OSS（Object Storage Server，对象存储服务器）/ OST（Object Storage Target，对象存储目标）：Lustre分布式架构的核心组件，MDS管理文件元数据，OSS/OST管理实际数据。', 'NVMe-oF（NVMe over Fabrics）：把NVMe协议扩展到网络的远端存储访问协议（详见L4存储层：NVMe-oF节点）。'],
          upstream: ['NVMe SSD阵列', '高速网络 (IB/RoCE)', '存储服务器 (OSS节点)', 'Lustre DDN/Whamcloud', 'Linux内核VFS'],
          downstream: ['万卡训练数据加载', 'checkpoint保存/恢复', '多用户数据隔离', 'RAG数据集存储'],
          drivers: ['模型和数据量增长推动存储带宽需求。', '训练中断恢复需要更快checkpoint。', 'MoE训练增加数据并行度。'],
          market: ['DDN (Lustre主要商业发行版) 在AI超算存储份额极高。', 'Weka、VAST Data等新玩家靠云原生和易用性抢占市场。'],
          companies: ['DDN', 'Whamcloud (DDN子公司)', 'IBM (GPFS)', 'Intel (DAOS)', 'Weka', 'VAST Data', 'Pure Storage'],
          risks: ['Lustre运维复杂', 'MDS单点瓶颈', 'DAOS生态不成熟', '云上原生文件系统 (Amazon FSx) 替代']
        },
        {
          id: 'cxl-pooling',
          label: 'CXL内存池化与解耦',
          kind: 'technology',
          x: 1590,
          y: 400,
          summary: 'Compute Express Link基于PCIe物理层，让CPU/GPU访问远端内存、加速器和持久内存，实现资源解耦和池化。',
          article: [
            {
              title: 'CXL的三个子协议',
              body: 'CXL.io基于PCIe做设备枚举、配置和寄存器访问。CXL.cache让加速器可以一致性地缓存主机内存（用于GPU/NIC/DPU等高带宽设备）。CXL.mem让主机可以通过load/store指令直接访问远端设备内存，就像访问本地DDR一样——这是Type 3内存扩展设备的核心能力。CXL 3.0（2022发布，2024-2025年产品化）支持多级交换（CXL switch）和多主机共享内存池（multi-headed device），让多台服务器可以同时访问同一个CXL内存池，实现真正的内存解耦。'
            },
            {
              title: 'CXL对AI的三种场景',
              body: '场景一：内存容量扩展（Type 3 CXL内存卡）。单台GPU服务器配1-2TB DDR5不够，插上CXL内存卡扩展到4-8TB，带宽虽然不如本地DDR但远高于SSD。适合数据预处理、RAG索引、推理缓存驻留。场景二：GPU显存扩展。CXL 3.0理论上允许GPU通过CXL.mem访问外部内存池，把KV Cache卸载到CXL设备而非本地SSD，带宽可以高一两个数量级。场景三：内存池化共享。多台推理服务器共享一个CXL内存池存放模型权重和KV Cache，减少每台服务器的独立HBM需求。'
            },
            {
              title: 'CXL vs NVLink vs PCIe：三者的角色边界',
              body: 'CXL、NVLink和PCIe虽然物理层都基于高速SerDes，但定位完全不同。PCIe是通用外设总线，连接GPU、NIC、NVMe SSD等——它的核心价值是标准化和互操作，但延迟和一致性语义不够好。NVLink是NVIDIA私有的GPU间互联，带宽远高于PCIe（NVLink 6可达数TB/s），延迟更低（<1μs），专为GPU Scale-up设计——但它绑定NVIDIA生态，不能用于非GPU设备。CXL定位在PCIe和NVLink之间：比PCIe多了缓存一致性和内存语义，比NVLink更开放、更适合池化和异构互联。三者不是替代关系而是互补关系——一台AI服务器内PCIe做通用连接、NVLink做GPU间互联、CXL做内存池化扩展。'
            }
          ],
          table: {
            title: 'CXL协议代际演进',
            headers: ['版本', 'CXL 1.1', 'CXL 2.0', 'CXL 3.0', 'CXL 3.1 (2024)'],
            rows: [
              ['速率', 'PCIe 5.0 (32GT/s)', 'PCIe 5.0', 'PCIe 6.0 (64GT/s)', 'PCIe 6.0'],
              ['内存池化', '无', '支持 (单主机切换)', '支持 (多主机共享)', '增强安全与QoS'],
              ['交换', '直连', 'CXL Switch', '多级CXL Switch', '全网状拓扑'],
              ['关键能力', 'Type 3内存扩展', '内存池化 + 热插拔', '多主机共享 + P2P DMA', '可信执行环境TSP'],
              ['商用进度', '2022年 (Sapphire Rapids)', '2023-2024年', '2025-2026年 (产品化)', '2026年+']
            ]
          },
          tech: ['CXL.io：设备发现与配置 (基于PCIe)。', 'CXL.cache：缓存一致性协议 (加速器缓存主机内存)。', 'CXL.mem：load/store直接访问远端内存 (Type 3设备)。', 'CXL 3.0支持多级交换和多主机共享。', '物理层基于PCIe 5.0/6.0，x16带宽64-128GB/s。', 'CXL（Compute Express Link，计算快速链路）：基于PCIe物理层的开放互联协议，支持内存池化、缓存一致性和加速器互联。', 'PCIe（Peripheral Component Interconnect Express，外设组件互连快速通道）：高速串行总线标准，CXL物理层基于PCIe。'],
          upstream: ['PCIe 5.0/6.0 PHY', 'CXL控制器IP (Synopsys/Cadence)', 'CXL Switch芯片', 'DDR5/LPDDR内存颗粒', 'CXL内存卡/背板'],
          downstream: ['AI服务器内存容量扩展', '推理KV Cache池化', 'GPU显存解耦扩展', '多租户内存共享'],
          drivers: ['推理KV Cache吃掉大量显存。', '服务器内存利用率低 (Stranded memory)。', 'CXL 3.0多主机共享对云服务极具吸引力。'],
          market: ['CXL内存扩展卡、CXL Switch芯片和控制IP最先受益。', '三星、SK海力士、美光已推出CXL内存模组。'],
          companies: ['三星 (CXL Memory Module)', 'SK海力士', '美光', 'Intel (Sapphire Rapids/Granite Rapids)', 'AMD (Genoa CXL 1.1+)'],
          risks: ['CXL延迟比本地DDR高 (~150-300ns vs ~80ns)', 'CXL 3.0生态产品化缓慢', '带宽仍远低于HBM', 'PCIe 6.0 SerDes设计复杂']
        },
        {
          id: 'kv-cache-store',
          label: 'KV Cache与向量存储底层',
          kind: 'system',
          x: 1590,
          y: 690,
          summary: '长上下文推理时代，KV Cache已吃掉高达80%的HBM容量，把它分层卸载到SSD/CXL/本地内存是推理降本的核心。',
          article: [
            {
              title: 'KV Cache为什么越来越占显存',
              body: 'Transformer推理时，每个token要attend到前面所有token，每次都重新计算attention矩阵的话代价O(n²)。KV Cache是把每层attention的Key和Value向量缓存起来，下一个token只需计算新query与已有K/V的点积。问题是KV Cache大小正比于：层数 × 隐层维度 × 上下文长度 × batch size × 2 (K+V)。1M token上下文的模型，单请求KV Cache轻松超过10-50GB，batch 32时就是数百GB。而HBM总共才288GB（Rubin），KV Cache和模型权重抢空间。'
            },
            {
              title: '分层卸载：HBM → CXL → SSD → 对象存储',
              body: 'PagedAttention（vLLM首创）把KV Cache像虚拟内存一样分页管理，不用的页可以换出到SSD或CXL内存池，用到的页再换回HBM。这是分层存储(hierarchical caching)思想：热KV在HBM，温KV在CXL，冷KV在NVMe SSD，归档KV在对象存储。关键指标是prefill延迟（首次计算KV的延迟）、换页带宽、命中率和内存碎片。NVIDIA Rubin平台的BlueField-4 DPU专门加速KV Cache的压缩、转移和寻址。'
            }
          ],
          table: {
            title: 'KV Cache卸载方案对比',
            headers: ['方案', 'HBM全体驻留', '卸载到本地NVMe SSD', '卸载到CXL内存', '卸载到远端存储 (NVMe-oF)'],
            rows: [
              ['带宽', '>13TB/s (HBM4)', '~14GB/s (PCIe 5.0 x4)', '~64-128GB/s (CXL x16)', '~25-50GB/s (RDMA)'],
              ['延迟', '<1μs', '~80μs', '~150-300ns', '<10μs (RDMA)'],
              ['成本', '极高 (HBM $100/GB+)', '低 (QLC SSD $0.05/GB)', '中 (DDR5 $3-5/GB)', '中'],
              ['适用', '短上下文高频请求', '长上下文低频请求', '中长上下文中频请求', 'RAG多租户共享Cache'],
              ['瓶颈', '容量受HBM总量限制', '带宽太低，prefill慢', 'CXL生态尚未成熟', '网络延迟和吞吐']
            ]
          },
          tech: ['PagedAttention将KV Cache分页，按需换入换出。', 'KV Cache分层：HBM→CXL→NVMe SSD→对象存储。', 'BlueField-4 DPU加速压缩、转移和寻址。', '向量数据库底层存储高维embedding向量。', 'KV Cache（Key-Value Cache）：Transformer推理中缓存每层Attention的Key和Value，避免重复计算，是显存占用的主要来源。', 'CXL（Compute Express Link，计算快速链路）：连接内存扩展设备，KV Cache分层中的"温层"（详见L4存储层：CXL内存池化节点）。', 'DPU（Data Processing Unit，数据处理单元）：NVIDIA BlueField-4 DPU专门加速KV Cache压缩转移。'],
          upstream: ['HBM (热层)', 'CXL内存设备 (温层)', 'NVMe SSD (冷层)', 'NVMe-oF存储网络', 'DPU/BlueField (加速)'],
          downstream: ['长上下文推理 (1M+ token)', 'Agent多轮对话', '视频生成推理', '多模态理解'],
          drivers: ['上下文长度从128K→1M→10M token增长。', 'Agent多轮调用需要保留长对话历史。', '推理成本下降推动更多推理调用。'],
          market: ['PagedAttention/vLLM生态扩张。', 'BlueField DPU随Rubin放量。', 'CXL内存设备新品类。'],
          companies: ['vLLM (UC Berkeley)', 'Anyscale', 'NVIDIA (BlueField)', 'Pinecone', 'Milvus/Zilliz', '三星 (CXL内存)'],
          risks: ['换页延迟影响推理SLA', 'CXL生态产品滞后', 'KV Cache压缩损失精度', '长上下文推理需求增速不确定']
        },
        {
          id: 'ai-data-pipe',
          label: 'AI数据流水线',
          kind: 'system',
          x: 1590,
          y: 980,
          summary: '从原始数据到GPU显存的完整数据工程链路：存储→预处理→shuffle→加载→checkpoint→推理数据路径。',
          article: [
            {
              title: '训练侧数据流水线',
              body: '大规模训练的数据流水线是一个精密的I/O工程问题。步骤包括：原始数据存放在对象存储或并行文件系统中；预处理阶段离线完成tokenization、过滤、去重、质量打分（通常用Spark/Flink/MapReduce集群）；训练时DataLoader从文件系统批量读取预处理好的数据，在CPU内存中做shuffle、batching、随机增强；然后异步拷贝到GPU显存。如果GPU每秒能消耗100GB数据但存储只能提供50GB/s，GPU就空转——这叫数据饥饿（data starvation）。解决方法包括：预取（prefetch）、数据缓存到本地NVMe、用GPUDirect Storage绕过CPU、增加DataLoader进程数。'
            },
            {
              title: '推理侧数据路径',
              body: '推理场景的数据路径更复杂。一个用户请求可能触发多次工具调用（网页搜索、数据库查询、代码执行），每次工具调用都要访问外部数据源。RAG（检索增强生成）需要先从向量数据库检索相关文档，再把文档拼入prompt。Agent多步推理每一步都要做KV Cache管理、工具调用I/O和中间结果存储。推理引擎（vLLM/SGLang/TRT-LLM）要把请求调度、KV Cache、外部数据获取和token生成编排在一个延迟敏感的管道中。'
            }
          ],
          tech: ['训练DataLoader异步加载：prefetch、shuffle、数据增强、batching。', 'GPUDirect Storage绕过CPU直接DMA到GPU。', 'RAG管道：embedding→向量检索→文档重排→prompt拼接→模型推理。', 'MoE训练All-to-All通信与数据并行交错调度。', 'RAG（Retrieval-Augmented Generation，检索增强生成）：从外部知识库检索相关内容辅助模型生成（详见L3网络层：推理/KV Cache节点）。', 'NVMe-oF（NVMe over Fabrics）：把NVMe协议扩展到网络的远端存储访问（详见L4存储层：NVMe-oF节点）。'],
          upstream: ['并行文件系统 (Lustre/GPFS)', '对象存储 (S3/MinIO/Ceph)', '向量数据库', 'Spark/Flink预处理集群', 'RDMA/NVMe-oF网络'],
          downstream: ['大模型训练 (数据加载+checkpoint)', 'RAG问答', 'Agent工具调用数据流', '多模态训练数据流 (视频/图像)'],
          drivers: ['模型参数和数据量持续增长。', '多模态训练数据量远超纯文本。', 'Agent调用需要多样化外部数据。'],
          market: ['AI数据工程平台 (Databricks/Scale AI)。', 'GPUDirect Storage生态。', '向量数据库快速增长。'],
          companies: ['NVIDIA (GPUDirect/Magnum IO)', 'Databricks', 'Scale AI', 'VAST Data', 'Pure Storage', 'MinIO'],
          risks: ['数据饥饿降低GPU利用率', 'checkpoint I/O影响训练稳定', '数据隐私与合规', '多模态数据版权']
        },
        {
          id: 'gpu-mem-hub',
          label: 'GPU内存子系统',
          kind: 'demand',
          x: 2100,
          y: 520,
          summary: 'HBM + L2 Cache + NVLink + CXL共同构成GPU完整内存层次，决定大模型能否跑起来、跑多快。',
          article: [
            {
              title: 'GPU内存层次全景',
              body: 'GPU内存层次从离计算最近到最远：寄存器/共享内存（SRAM，每SM几十KB到几百KB，TB/s级带宽）→ L2 Cache（几十MB，数十TB/s）→ HBM显存（数百GB，TB/s级）→ 通过NVLink访问其他GPU的HBM（数百GB/s）→ 通过CXL访问外部内存池（数十GB/s）→ 通过PCIe/NVMe访问本地SSD（几到十几GB/s）→ 通过网络访问远端存储。训练时最关心HBM带宽够不够，推理时最关心KV Cache能不能放下长上下文。每个层次之间的带宽差距约10-100倍，数据搬运是AI计算隐身的最大的成本。'
            },
            {
              title: 'Rubin GPU的内存架构展望',
              body: 'Vera Rubin GPU 288GB HBM4（8颗×36GB），总带宽约13.2TB/s。NVLink 6连接NVL72机架的72颗GPU，跨GPU内存访问带宽比上一代再提升。CXL 3.0可能为Rubin提供外部内存扩展路径。NVIDIA CPX（Custom Pod Accelerator）概念更是把8颗NVLink连接的GPU加上100TB快速内存做成一整个pod，面向百万token推理和视频生成。内存层次越来越像分布式系统——有local有remote有caching有coherence。'
            }
          ],
          table: {
            title: 'AI GPU内存层次 (以Rubin VR200为中心)',
            headers: ['层次', '容量', '带宽', '延迟', '技术'],
            rows: [
              ['SRAM/Register', '几十MB (SM内)', '>100TB/s', '<1ns', '片上SRAM'],
              ['L2 Cache', '96MB+', '~50TB/s', '<10ns', '片上SRAM'],
              ['HBM4显存', '288GB', '~13.2TB/s', '<1μs', 'HBM4 2048-bit ×8'],
              ['NVLink GPU间', '>2TB (NVL72聚合)', '数百GB/s-数TB/s', '<10μs', 'NVLink 6 + NVSwitch'],
              ['CXL扩展内存', '数TB', '64-128GB/s', '150-300ns', 'CXL 3.0 Type 3'],
              ['本地NVMe SSD', '数十TB', '~14GB/s', '~80μs', 'PCIe 5.0 ×4'],
              ['远端存储 (NVMe-oF)', 'PB级', '25-50GB/s', '<100μs (含网络)', 'NVMe-oF/RDMA']
            ]
          },
          tech: ['HBM是GPU的计算近存，带宽决定GPU利用率。', 'NVLink让GPU间共享显存，形成NUMA内存域。', 'CXL 3.0内存池化扩展GPU可寻址内存。', '内存层次设计决定大模型训练和推理的成本效率。', 'HBM（High Bandwidth Memory，高带宽内存）：GPU显存方案，提供TB/s级带宽（详见L4存储层：HBM3E/HBM4节点）。', 'NVLink：NVIDIA私有GPU间高速互联，允许GPU直接访问其他GPU的HBM。', 'CXL（Compute Express Link，计算快速链路）：基于PCIe，支持内存池化和缓存一致性（详见L4存储层：CXL内存池化节点）。', 'PCIe（Peripheral Component Interconnect Express，外设组件互连快速通道）：CPU和GPU/NIC之间的高速总线。', 'NUMA（Non-Uniform Memory Access，非统一内存访问）：多处理器系统中访问本地和远端内存延迟不同。'],
          upstream: ['HBM4 (SK海力士/三星)', 'CoWoS封装 (台积电)', 'NVLink/NVSwitch (NVIDIA)', 'CXL控制器与交换机'],
          downstream: ['大模型训练/微调', '长上下文推理', 'MoE万亿参数模型', '视频/多模态生成'],
          drivers: ['模型参数每代增长5-10×。', '上下文长度从128K到1M+。', 'Agent推理需要维护长对话历史。'],
          market: ['GPU+HBM+CoWoS是AI算力的三位一体。', 'NVLink生态继续强化NVIDIA护城河。'],
          companies: ['NVIDIA', 'AMD', '台积电', 'SK海力士', '三星', '美光'],
          risks: ['HBM供给持续紧张到2028年', 'CoWoS产能决定了有效GPU出货', '内存层次越复杂排障越困难']
        }
      ],
      edges: [
        ['dram-cell', 'hbm3e-die'], ['dram-cell', 'standard-dram'], ['hbm3e-die', 'hbm4-die'],
        ['dram-cell', 'tsv-tech'], ['tsv-tech', 'mrmuf-bond'], ['mrmuf-bond', 'cowos-pkg'],
        ['cowos-pkg', 'hbm4-die'], ['cowos-pkg', 'substrate-abf'], ['cowos-pkg', 'gpu-mem-hub'],
        ['hbm4-die', 'gpu-mem-hub'], ['standard-dram', 'cxl-pooling'], ['cxl-pooling', 'kv-cache-store'],
        ['cxl-pooling', 'gpu-mem-hub'],
        ['nand3d-flash', 'ssd-ctrl'], ['ssd-ctrl', 'nvme-of'], ['nvme-of', 'pfs-lustre'],
        ['nvme-of', 'kv-cache-store'], ['pfs-lustre', 'ai-data-pipe'], ['kv-cache-store', 'ai-data-pipe'],
        ['kv-cache-store', 'gpu-mem-hub'], ['ai-data-pipe', 'gpu-mem-hub'],
        ['pfs-lustre', 'kv-cache-store']
      ]
    },
    'l5-semi': {
      title: 'L5 半导体与AI芯片全景图',
      subtitle: '从硅晶圆、EUV光刻、先进制程、GPU/ASIC架构到先进封装与CUDA生态的完整芯片链路',
      thesis: 'AI芯片的三重共振：先进制程决定晶体管密度和能效天花板，HBM+CoWoS决定数据喂饱能力，CUDA生态决定软件可用性。台积电N3P/N2独占先进制程，NVIDIA Rubin以50PFLOPS FP4定义算力新高度，ASML EUV是卡住所有芯片的核心设备，国产芯片在制裁下以算法创新弥补硬件差距。',
      color: layerColors[5], width: 2400, height: 1600,
      lanes: ['晶圆与设备', 'AI芯片', '封装与生态', '地缘与市场'],
      nodes: [
        { id: 'silicon-wafer', label: '硅晶圆与衬底', kind: 'component', x: 100, y: 120, summary: '300mm硅晶圆是芯片物理起点，纯度11N(99.999999999%)，CZ法拉制单晶硅棒切割而成。AI芯片对缺陷密度要求极严(<0.01/cm²)。',
          article: [{ title: '从沙子到晶圆', body: '多晶硅原料通过西门子法提纯至9N以上→CZ法(Czochralski，直拉法)拉制单晶硅棒(300mm直径/2m长)→线切割成0.775mm薄片→双面研磨→CMP(Chemical Mechanical Polishing，化学机械抛光)达到镜面级平整度(Ra<0.1nm)→外延层生长。3nm/2nm制程要求晶圆表面缺陷密度<0.01/cm²。全球300mm晶圆月产能约700万片，信越化学和SUMCO合计占55%+份额。SOI(Silicon-On-Insulator，绝缘体上硅)用于硅光芯片，由Soitec的Smart Cut技术主导。SiC(碳化硅)/GaN(氮化镓)衬底用于功率器件。' }],
          tech: ['CZ法(Czochralski，直拉法)：熔化多晶硅后拉制单晶硅棒。', 'CMP(Chemical Mechanical Polishing，化学机械抛光)：纳米级平整度。', 'SOI(Silicon-On-Insulator)：埋氧层隔离，用于硅光芯片。', 'SiC/GaN：宽禁带半导体，用于AI数据中心HVDC功率器件。'],
          upstream: ['多晶硅原料', 'CZ法拉晶炉', '线切割/CMP设备'], downstream: ['台积电/三星/Intel代工', '硅光芯片(SOI)'], drivers: ['AI芯片面积越来越大。', '3nm/2nm对缺陷密度要求<0.01/cm²。'], market: ['全球硅晶圆市场~$150亿/年。'],
          companies: ['信越化学(Shin-Etsu)', 'SUMCO', '环球晶圆', 'Siltronic', 'Soitec(SOI)', '沪硅产业'], risks: ['产能集中在日本/台湾', '18英寸搁置限制规模效应'] },
        { id: 'euv-litho', label: 'EUV光刻与设备', kind: 'technology', x: 100, y: 410, summary: 'ASML独家供应EUV光刻机。13.5nm极紫外通过CO₂激光轰击锡滴产生等离子体。High-NA EUV(NA 0.55)支持2nm及以下。中国被瓦森纳协议完全禁运。',
          article: [{ title: 'EUV光刻原理', body: 'CO₂激光以50kHz轰击30μm锡液滴→锡原子电离产生等离子体→发射13.5nm EUV→多层Mo/Si布拉格反射镜(40+层交替，每层反射率~70%)→4x缩小投影到晶圆。整个过程在真空中进行(空气吸收EUV)。光源效率极低——输入>30kW，到达晶圆仅约200-350W。High-NA EUV(NA=Numerical Aperture=0.55，比标准0.33)分辨率从13nm→8nm，单台€4亿。Intel 2024年首台交付。中国大陆被瓦森纳协议完全禁运EUV。' }, { title: 'EUV的供给链与产能瓶颈', body: 'ASML 2026年EUV光刻机计划出货50-60台，每台约$1.7亿（标准EUV），High-NA EUV约€4亿/台年出货5-10台。台积电是EUV最大用户（全球约55%的EUV装机量），三星约25%，Intel约15%。EUV供应链中最关键的环节是Zeiss的反射镜系统——每套反射镜需要Mo/Si 40+层交替沉积，原子层平整度<0.1nm，Zeiss年产能限制ASML出货上限。光源系统由Cymer和TRUMPF供应，CO₂激光器和锡滴发生器也是高技术壁垒组件。EUV光刻胶由JSR、TOK和信越化学主导。中国无法获取任何EUV设备，因此先进制程（7nm以下）完全被排除。' }],
          table: { title: '光刻技术代际对比', headers: ['参数', 'ArF DUV', 'ArF浸没式', 'EUV', 'High-NA EUV'], rows: [['波长', '193nm', '193nm(水中等效134nm)', '13.5nm', '13.5nm'], ['NA', '0.93', '1.35', '0.33', '0.55'], ['分辨率', '65nm', '38nm', '13nm', '8nm'], ['单价', '~$60M', '~$80M', '~$170M', '~$400M']] },
          tech: ['EUV波长13.5nm，通过CO₂激光轰击锡滴产生等离子体光源，输入功率>30kW输出仅200-350W，效率<1%。', 'Mo/Si多层布拉格反射镜（40+层交替沉积，原子级平整度<0.1nm）是EUV光刻系统的光学核心，由Zeiss独家供应。', 'High-NA EUV（NA 0.55）使用变形光学系统（4x/8x非对称缩小），分辨率从13nm提升至8nm，支持2nm以下制程，单台成本€4亿。', 'EUV光刻胶（JSR/TOK/信越）需同时满足高灵敏度（<20mJ/cm²）、低线边缘粗糙度（<1.5nm）和高耐刻蚀性三角约束。'],
          upstream: ['Zeiss反射镜', 'Cymer/TRUMPF激光源', '真空腔体'], downstream: ['台积电N3P/N2', '三星3nm GAA', 'Intel 18A/14A'], drivers: ['AI芯片晶体管密度每代增1.5-1.8x。', '2nm以下必需High-NA。'], market: ['ASML EUV年出货50-60台(2026E)。', 'High-NA $400M/台，年出货5-10台。'],
          companies: ['ASML', 'Zeiss', 'TRUMPF', 'Cymer', '应用材料', 'Lam Research', 'TEL'], risks: ['中国大陆被完全禁运', 'High-NA成本过高', 'Zeiss反射镜产能有限'] },
        { id: 'tsmc-fab', label: '台积电先进制程', kind: 'technology', x: 100, y: 730, summary: '台积电垄断全球90%+先进制程(<7nm)。N3P用于NVIDIA Rubin(336B晶体管)。N2(2025HVM)从FinFET转向GAA纳米片晶体管。',
          article: [{ title: '先进制程演进', body: 'N7(2018)→N5(2020)→N3(2022)→N3E(2023)→N3P(2024/Rubin)→N2(2025 GAA)。每代密度提升1.5-1.8x，功耗降25-30%，性能提升15-20%。N3P是Rubin采用的制程。N2引入GAA(Gate-All-Around，全环绕栅极)纳米片晶体管——栅极从FinFET的三面包围变为四面包围沟道，静电控制更好。三星3nm(2022)首发GAA但良率不佳(<50%)。Intel 20A(2024)引入RibbonFET(Intel对GAA命名)。中芯国际因无法获取EUV，N+2工艺等效7nm(DUV多重曝光)。' }, { title: '台积电产能分配与AI芯片供给', body: '台积电2026年N3/N5系列月产能超过80万片（12英寸等效），其中AI芯片消耗约25-30%。NVIDIA是台积电N3P和CoWoS的最大客户，占CoWoS产能约60-65%。AI芯片对台积电营收贡献从2023年约6%（~$40亿）快速上升至2026年约25%（~$250亿+）。供给端最大瓶颈不是制程本身（N3P良率已>85%），而是CoWoS先进封装、ABF载板和HBM配套。台积电位于美国亚利桑那、日本熊本和德国德累斯顿的海外工厂正逐步投产（2024-2028），但先进制程（N3/N2）仍限于台湾本土Fab18。' }],
          table: { title: '台积电先进制程代际', headers: ['制程', '年份', '密度(MTr/mm²)', '工艺', '代表AI芯片'], rows: [['N7', '2018', '~91', 'FinFET/DUV', 'A100'], ['N5', '2020', '~138', 'FinFET/EUV', 'H100'], ['N4P', '2022', '~150', 'FinFET/EUV+', 'B200/GB200'], ['N3P', '2024', '~190', 'FinFET/EUV多层', 'Rubin VR200'], ['N2', '2025', '~230', 'GAA纳米片', 'Rubin Ultra']] },
          tech: ['N3P是N5的第三代演进，在N3E基础上提升5-10%性能/功耗，EUV层数从N5的14层增至N3P的20+层，Rubin VR200 336B晶体管使用该制程。', 'N2是台积电首个GAA纳米片制程，栅极四面包围沟道通道，相比N3E密度提升~20%，功耗降低~20-25%，2025下半年HVM量产。', 'GAA(Gate-All-Around)：全环绕栅极，比FinFET更好的静电控制，是3nm以下的关键晶体管架构。', 'N+2：中芯国际等效7nm（通过DUV多重曝光实现，无EUV）。', '台积电AI芯片代工营收2026E约$250亿，占台积电总营收约25%。'],
          upstream: ['ASML EUV', 'EUV光刻胶(JSR/TOK)', '电子特气'], downstream: ['NVIDIA Rubin/Blackwell', 'AMD MI350', 'Apple/Intel'], drivers: ['AI芯片对晶体管密度无止境需求。'], market: ['台积电2026E营收$1000亿+。', 'AI贡献约$250亿+。'],
          companies: ['台积电(TSMC)', '三星Foundry', 'Intel IFS', '中芯国际(SMIC)'], risks: ['台湾地缘政治风险', 'Arizona工厂成本高', 'N2 GAA良率不确定性'] },
        { id: 'nvidia-arch', label: 'NVIDIA GPU架构', kind: 'product', x: 580, y: 120, summary: 'NVIDIA垄断AI训练95%+。Vera Rubin(2026H2):336B晶体管/288GB HBM4/50PFLOPS FP4, TSMC N3P。CUDA 400万+开发者构成最深护城河。',
          article: [{ title: '从Blackwell到Rubin', body: 'H100(2022)80B晶体管/80GB HBM3/FP8 4PFLOPS→B200(2024)208B/192GB HBM3e/FP4 20PFLOPS→VR200(Rubin 2026H2)336B/288GB HBM4/FP4 50PFLOPS。GB200 NVL72 72卡一体机架(约$3-5M)。Rubin NVL144 CPX 144卡+100TB快速存储，8 ExaFLOPS。FP4(Float Point 4-bit)4位浮点数，在Transformer注意力中精度损失仅0.5-2%但吞吐2x。Tensor Core专用于矩阵乘加(MAC)，Transformer Engine逐层自动选择FP8/FP4精度。' }, { title: 'CUDA护城河', body: 'CUDA(Compute Unified Device Architecture，统一计算设备架构)2006年随GeForce 8800发布。20年积累：400万+注册开发者，150+专用库(cuBLAS/cuDNN/NCCL/TensorRT等)，与PyTorch/JAX深度集成。任何竞品(AMD ROCm、Intel oneAPI、华为CANN)都需跨过CUDA软件生态壁垒。详见CUDA生态节点。' }],
          table: { title: 'NVIDIA AI GPU代际', headers: ['GPU', '年份', '晶体管', '显存', 'FP8/FP4', '制程'], rows: [['A100', '2020', '54B', '80GB HBM2e', '312 TF(FP16)', 'N7'], ['H100', '2022', '80B', '80GB HBM3', '4 PFLOPS(FP8)', 'N4'], ['B200', '2024', '208B', '192GB HBM3e', '20 PFLOPS(FP4)', 'N4P'], ['Rubin', '2026', '336B', '288GB HBM4', '50 PFLOPS(FP4)', 'N3P']] },
          tech: ['FP4:4位浮点数，吞吐2x，精度损失0.5-2%。', 'Tensor Core:硬件矩阵乘加单元。', 'NVLink 5/6:GPU间TB/s级互联。', 'CUDA:20年软件生态，400万+开发者。'],
          upstream: ['台积电N3P（详见L5半导体层：台积电先进制程节点）', 'SK海力士HBM4（详见L4存储层：HBM4 16-Hi堆叠节点）', 'CoWoS封装（详见L4存储层：CoWoS 2.5D封装节点）'], downstream: ['AI训练集群', '推理API', '云GPU实例'], drivers: ['模型参数每代5-10x增长。', '推理成本每代降10x。', 'NVIDIA每代GPU提供2x算力+1.5x显存+更低精度。'], market: ['NVIDIA数据中心2026E营收$2200-2500亿。', 'AI训练GPU份额~95%，推理~80%。', 'GPU交付缺口~15-20%（CoWoS/HBM产能限制）。'],
          companies: ['NVIDIA(NVDA，AI芯片霸主，训练GPU市占95%，DC收入$2200亿+)', '台积电(TSMC，N3P+CoWoS独家供应商)', 'SK海力士(HBM4核心供应商，NVIDIA GPU标配)', '富士康/工业富联(Rubin/GB200整机ODM)'],
          risks: ['ASIC蚕食：Google/Amazon/Meta自研从10%→20%替代', 'AMD追赶：MI350性价比+ROCm生态逐步成熟', '出口管制：SAFE CHIPS Act损失~$150亿中国市场', 'CoWoS产能不足制约有效GPU出货'] },
        { id: 'amd-asic-cn', label: 'AMD/ASIC/国产芯片', kind: 'product', x: 580, y: 470, summary: 'AMD MI300X(192GB HBM3)微软Azure/Meta大量采购。Google TPU Trillium/AWS Trainium 2自研芯片占比升至30%+。华为昇腾910B/C是国产最强。',
          article: [{ title: 'AMD Instinct', body: 'MI300X(2023, 192GB HBM3, 153B晶体管)→MI325X(2025, 256GB HBM3)→MI350(2026, CDNA4/3nm/HBM4, 对标Blackwell)。优势：性价比(低30-40%)+开源ROCm。微软Azure全球最大客户。ROCm(HIP兼容层可将CUDA代码自动转换)2024年获PyTorch正式支持，是生态转折点。但与CUDA的150+库vs ROCm~10库的差距仍然巨大。' }, { title: 'Hyperscaler自研', body: 'Google TPU Trillium(v6)用Systolic Array脉动阵列，4096颗通过ICI互联成Pod，仅GCP提供。AWS Trainium 2(训练)+Inferentia 3(推理)通过NeuronLink连接10万颗。Meta MTIA v2推理专用。自研动力：降成本(NVIDIA GPU占CAPEX 40-60%)+定制化+供应多元化。2026年自研芯片占比约15-20%，中期目标30-50%。' }, { title: '国产AI芯片', body: '华为昇腾910B/C(中芯N+2 7nm等效工艺，BF16 256TFLOPS，约H100的60-70%)，CANN+MindSpore自研框架。最大短板：无法获取HBM和EUV。寒武纪MLU590(7nm/推理)、海光DCU(兼容ROCm)。SAFE CHIPS Act全面禁止Blackwell级对华出口。国产AI芯片被迫从头构建芯片+框架+生态。' }],
          table: { title: '非NVIDIA AI芯片对比', headers: ['芯片', '算力', '显存', '生态', '优势'], rows: [['AMD MI350', '~30PFLOPS(FP4)', '256GB HBM4', 'ROCm', '性价比+开源'], ['Google TPU v6', '~25PFLOPS', 'HBM3e', 'JAX', '自用优化'], ['华为昇腾910C', '~300TF(BF16)', 'HBM2e(有限)', 'CANN', '国产唯一'], ['AWS Trainium 2', '~15PFLOPS', 'HBM3', 'Neuron', 'AWS集成']] },
          tech: ['ROCm(Radeon Open Compute)：AMD开源GPU计算平台。', 'HIP：CUDA兼容语法层，自动转换CUDA代码。', 'TPU(Tensor Processing Unit)：Google自研AI ASIC。', 'Systolic Array：脉动阵列，固定数据流矩阵乘法。', 'CANN：华为昇腾计算框架，MindSpore深度学习框架。'],
          upstream: ['台积电代工', 'HBM', 'CoWoS(部分)'], downstream: ['云服务(Azure/GCP/AWS)', '中国AI产业', '企业推理'], drivers: ['降低NVIDIA依赖', '自研降本30-50%', '制裁驱动国产替代'], market: ['AMD DC GPU 2026E >$120亿。', '自研芯片市场~$200亿。', '中国国产芯片~$150亿。'],
          companies: ['AMD', 'Google(TPU)', 'Amazon(Trainium)', '华为(昇腾)', '寒武纪', '海光信息'], risks: ['CUDA生态壁垒', '国产缺HBM和EUV', '自研芯片软件栈从零构建'] },
        { id: 'advanced-pkg', label: '先进封装与Chiplet', kind: 'technology', x: 580, y: 850, summary: 'CoWoS(台积电)/EMIB(Intel)/I-Cube(三星)三种2.5D封装。Chiplet拆大芯片为小颗粒分别制造，UCIe是开放互联标准。详见L4存储层。',
          article: [{ title: 'Chiplet与先进封装', body: 'Chiplet(小芯片)把大芯片拆成多颗粒用最合适制程分别制造再拼合，可降成本40-50%。AMD是最早大规模采用Chiplet的厂商(EPYC)。UCIe(Universal Chiplet Interconnect Express，通用芯粒互联标准，2022年发布)定义die-to-die PHY和封装标准。CoWoS-S(硅中介层/互联密度最高)、CoWoS-R(有机RDL/成本低)、CoWoS-L(局部硅桥/折中)。Intel EMIB类似CoWoS-L。详细工艺和对比见L4存储层：CoWoS节点。' }],
          tech: ['详见L4存储层：CoWoS节点、TSV节点和混合键合节点。', 'UCIe(Universal Chiplet Interconnect Express)：开放芯粒互联标准。', 'Chiplet：拆大芯片为小颗粒，降成本40-50%。'],
          upstream: ['硅interposer', 'ABF载板', '微凸点/混合键合'], downstream: ['AI GPU', 'CPU', 'FPGA'], drivers: ['大芯片良率指数下降', '摩尔定律放缓后的性能提升路径'], market: ['先进封装市场2026E ~$500亿+。'],
          companies: ['台积电(CoWoS/InFO/SoIC)', 'Intel(EMIB/Foveros)', '三星(I-Cube)', 'ASE'], risks: ['CoWoS产能单点风险', '混合键合良率'] },
        { id: 'power-thermal', label: '芯片散热与供电', kind: 'support', x: 580, y: 1150, summary: 'GPU从700W(H100)→1500W+(Rubin)，液冷从可选变必需。VRM/DrMOS是核心供电芯片，多相并联(16-24相)提供千安级电流。',
          article: [{ title: 'GPU供电与散热', body: 'GPU核心电压约0.8-1.2V，电流可达1000A+。VRM(Voltage Regulator Module，电压调节模块)通过多相并联(16-24相)将12V降至Vcore。DrMOS(Driver+MOSFET集成芯片)每相一颗，是供电核心元件——MPS(Monolithic Power)在NVIDIA GPU VRM市占>70%。散热链:GPU die→TIM1(铟焊~80W/mK)→IHS→TIM2→冷板→CDU→冷站。液冷从1000W+B200起成为必需。详见L2数据中心层：液冷/CDU/冷站节点。' }],
          tech: ['VRM(Voltage Regulator Module)：电压调节模块。', 'DrMOS(Driver+MOSFET)：集成驱动和功率管的单芯片。', '多相供电：16-24相并联，每相40-60A。', 'TIM(Thermal Interface Material)：导热界面材料。'],
          upstream: ['DrMOS(MPS/Infineon)', '高频电感/MLCC', '散热冷板/CDU(详见L2)'], downstream: ['NVIDIA/AMD GPU', 'AI服务器'], drivers: ['GPU功耗每代增50%+', '液冷从可选变必需'], market: ['GPU供电芯片~$50亿/年。'],
          companies: ['MPS', 'Infineon', 'Renesas', 'onsemi', 'Delta台达'], risks: ['单颗DrMOS故障可烧毁GPU', '1500W+接近物理极限'] },
        { id: 'eda-ip', label: 'EDA工具与IP核', kind: 'technology', x: 1060, y: 200, summary: 'Synopsys/Cadence/Siemens EDA三家垄断90%+市场。ARM和RISC-V是两大指令集IP阵营。SerDes IP(224G PAM4)是AI芯片高速互联核心。',
          article: [{ title: 'EDA与IP生态', body: 'EDA(Electronic Design Automation)覆盖芯片设计全流程：RTL综合→布局布线→时序收敛→DRC/LVS物理验证→功耗分析→DFT。三家寡头：Synopsys(综合/验证/时序/DFT)、Cadence(模拟/PCB/SI/PI)、Siemens EDA(后端/DFM/Calibre)。2026年AI辅助EDA：Synopsys.ai用AI自动优化布局，Cadence Cerebrus用强化学习做floorplan。IP核(可复用设计模块)：ARM Neoverse V3用于NVIDIA Vera CPU 88核Olympus。RISC-V(开放指令集，加州大学伯克利分校)在中国发展最快。SerDes IP(224G PAM4)是高速互联PHY，仅少数厂商能提供。' }, { title: 'AI芯片设计对EDA的挑战', body: 'NVIDIA Rubin GPU包含336B晶体管、芯片面积约1600mm²、时钟频率超过3GHz，其设计需要同步综合+时序收敛团队数千人，使用Synopsys Fusion Compiler和Cadence Innovus进行物理设计。AI芯片设计面临的三个独特EDA挑战：第一，功耗分析——1500W+芯片的IR drop分析需要全芯片GDS级EM/IR仿真，传统逐block分析方法已不足以发现热点。第二，异构集成设计——GPU+HBM通过CoWoS集成后需要进行多芯片物理验证和热-机械应力仿真，Chiplet的die-to-die接口（UCIe/BoW）需要联合时序和SI分析。第三，DFT（可测试性设计）——336B晶体管的芯片中任何一个缺陷都可能导致报废，需要引入更复杂的扫描链和BIST（内建自测试）。AI芯片的EDA工具许可费占NVIDIA研发费用的约5-8%，2026年NVIDIA对Synopsys和Cadence的年度支出合计超过$5亿。' }],
          table: { title: 'EDA三巨头', headers: ['厂商', '强项', '代表产品', '特点'], rows: [['Synopsys', '逻辑综合/验证/DFT', 'Design Compiler/PrimeTime', '数字前端最强'], ['Cadence', '模拟/PCB/封装', 'Spectre/Allegro', '模拟和PCB最强'], ['Siemens EDA', '物理验证/DFM', 'Calibre', '后端验证行业标准']] },
          tech: ['EDA覆盖芯片设计全流程：RTL综合（Synopsys Design Compiler）、布局布线（Cadence Innovus）、时序分析（Synopsys PrimeTime）、物理验证（Siemens Calibre）、功耗分析（Ansys RedHawk）。', 'RTL(Register Transfer Level)：Verilog/VHDL硬件描述语言编写的寄存器传输级代码，是芯片设计的起点。', 'ARM Neoverse V3：NVIDIA Vera CPU的ARM核心IP，88核Olympus处理器基于ARMv9架构。', 'RISC-V：开放指令集架构(ISA)，在中国发展最快，华为/阿里平头哥/赛昉科技均有RISC-V CPU产品。'],
          upstream: ['芯片架构/算法需求', '台积电/三星工艺PDK'], downstream: ['NVIDIA/AMD/Google设计', '所有Fabless芯片公司'], drivers: ['AI芯片复杂度指数增长。', '中国EDA国产替代(华大九天/概伦)。'], market: ['EDA市场~$150亿/年。', 'IP核市场~$70亿/年。'],
          companies: ['Synopsys', 'Cadence', 'Siemens EDA', 'ARM', '华大九天', '概伦电子', '芯原股份'], risks: ['EDA出口管制对美国有利', '中国国产替代需10-15年'] },
        { id: 'chip-geopolitics', label: '芯片地缘政治', kind: 'market', x: 1060, y: 600, summary: '美国对华芯片出口管制从2022.10 BIS规则升级至2025 SAFE CHIPS Act。EUV完全禁运+算力密度限制+FDPR(外国直接产品规则)构成三重锁链。',
          article: [{ title: '管制升级与影响', body: '2022.10 BIS规则限制A100/H100出口中国→2023.10扩展至H800等→2025 SAFE CHIPS Act全面禁止Blackwell级出口+云服务KYC。FDPR(Foreign Direct Product Rule，外国直接产品规则)：任何使用美国技术/设备制造的产品都受美国管制。荷兰(ASML EUV/DUV)和日本(TEL/TOK)配合设备材料限制。中国应对：大基金三期(3000亿+RMB)、华为昇腾转向中芯N+2量产、国产HBM研发(长鑫)、算法创新(DeepSeek以远低算力达近等性能)、RISC-V自主指令集。全球芯片供应链正分裂为中美两个体系。' }, { title: '管制对全球AI芯片供应链的量化影响', body: '美国对华芯片出口管制对AI产业产生三重影响：第一，中国市场流失——NVIDIA 2025年对华AI芯片收入从2023年约$150亿降至接近零，损失约公司总收入15-20%。第二，中国被迫加速替代——华为昇腾910B/C 2026年产能提升到年产约300万颗，虽性能约H100的60-70%，但已可支撑中国大部分推理需求和部分训练需求。第三，全球供应链重构——台积电和三星划出"中国客户禁入"的生产线，中国芯片设计公司被限制在DUV+成熟制程。中长期后果是中国在AI算力硬件的自主化率从2023年约10%提升至2027年目标70%，但制程代差仍维持5-7年。' }],
          tech: ['TPP(Total Processing Performance，总算力性能)：美国BIS定义的计算密度指标，用于划定AI芯片出口管制阈值。', 'FDPR(Foreign Direct Product Rule，外国直接产品规则)：任何使用美国技术/设备制造的产品均受美国出口管制。', 'KYC(Know Your Customer，了解你的客户)：云服务提供商需验证AI客户的最终用途，防止中国实体通过云间接使用禁运GPU。', '瓦森纳协议(Wassenaar Arrangement)：42国参与的多边出口管制机制，EUV光刻机被列入管制清单。', 'SAFE CHIPS Act 2025：美国《保障美国未来芯片法案》，将芯片出口管制从BIS行政规则升级为国会立法。', '大基金三期：中国国家集成电路产业投资基金第三期，注资约3440亿人民币，重点投向HBM、EDA和先进制程设备。'],
          upstream: ['美国政府/BIS', '荷兰/日本政府', 'ASML/TEL/TOK'], downstream: ['华为/中国AI芯片', '中国大模型公司', '全球芯片供应链'], drivers: ['技术竞争与国家安全', '地缘政治博弈'], market: ['中国AI芯片国产化率目标2027年70%+。', '华为昇腾国产份额>60%。'],
          companies: ['(政策/政府层面)'], risks: ['加速中国技术自给', '美国芯片企业失去中国市场', '全球供应链分裂'] }
      ],
      edges: [
        ['silicon-wafer', 'euv-litho'], ['euv-litho', 'tsmc-fab'], ['tsmc-fab', 'nvidia-arch'], ['tsmc-fab', 'amd-asic-cn'],
        ['nvidia-arch', 'advanced-pkg'], ['amd-asic-cn', 'advanced-pkg'], ['advanced-pkg', 'power-thermal'],
        ['nvidia-arch', 'eda-ip'], ['amd-asic-cn', 'chip-geopolitics'], ['euv-litho', 'chip-geopolitics'],
        ['tsmc-fab', 'chip-geopolitics'], ['power-thermal', 'nvidia-arch']
      ]
    },
    'l6-cloud': {
      title: 'L6 云计算与AI基础平台全景图',
      subtitle: '从Hyperscaler GPU实例、AI原生云、推理引擎、训练框架到MLOps和向量数据库的完整平台链路',
      thesis: '云平台是AI算力的商业化出口。核心变量从"卖GPU小时"转向"卖推理token(MaaS)":推理成本每代降10x，token定价重塑利润结构。GPU原生云(CoreWeave/Lambda)挑战Hyperscaler，vLLM/SGLang等开源推理引擎推动标准化，向量数据库和RAG成为Agent推理标配基础设施。',
      color: layerColors[6],
      width: 2350,
      height: 1600,
      lanes: ['云基础设施', '推理与调度引擎', 'ML平台与框架', '数据与安全'],
      nodes: [
        {
          id: 'hyperscaler',
          label: 'Hyperscaler GPU云',
          kind: 'product',
          x: 100,
          y: 120,
          summary: 'AWS/GCP/Azure三大Hyperscaler提供GPU实例（p5e/P100/H100/NVL72），2026年AI云收入超$2000亿。',
          article: [
            {
              title: '三大云厂商GPU实例对比',
              body: 'AWS提供p5e（H100 NVL）和p5（H100 PCIe），2026年新增Trainium2/3实例。GCP有A3 Mega（H100）和A4（B200），深度整合TPU v5p。Azure有ND H100 v5和ND B200，通过ND系列和OpenAI独占优势吸引大模型客户。三大厂商的核心竞争不再是GPU数量，而是互联带宽（NVLink+EFA+GPUDirect-TCPX）、存储延迟（FSx/NFS/Parallelstore）和调度能力。AWS用EFA（Elastic Fabric Adapter）实现低延迟节点间通信，GCP用GPUDirect-TCPX绕过CPU直达虚拟机，Azure用Quantum-2 InfiniBand提供400Gbps互联。'
            },
            {
              title: 'GPU云定价与利润结构',
              body: 'Hyperscaler GPU云定价通常分为按需（On-Demand）、预留（1年/3年 Reserved）和Spot实例。H100按需约$30-40/GPU-hour，B200约$45-60/GPU-hour。预留实例折扣30-60%。Spot实例可到$10-15/GPU-hour，但可能被抢占。利润结构：GPU成本约占总价的30-40%（NVIDIA GPU摊销+机架成本），电力约10-15%，网络和存储约10%，剩余30-50%为Hyperscaler毛利率。相比CoreWeave等GPU原生云，Hyperscaler的毛利率更高（自有数据中心折旧完毕），但灵活性较低（锁定制式实例类型和区域）。2026年关键变化是MaaS（Model-as-a-Service）收入占比从5%提升到20%+，推理token收入毛利率高达60-70%。'
            },
            {
              title: 'GPU配额与供应瓶颈',
              body: 'Hyperscaler最大的限制不是GPU总量，而是GPU配额管理。每个region的H100/B200集群有固定容量，大客户需要申请配额（quota increase），且不同region的GPU型号和数量不同。2026年B200大规模部署，H100逐步转向推理专用。NVIDIA的GPU供应分配依然关键——AWS/GCP/Azure各拿多少H100/B200/GB200由NVIDIA决定。同时，AMD MI300X/MI350在Hyperscaler的部署也在增加，但CUDA生态锁定使AMD份额仍<10%。'
            }
          ],
          table: {
            title: '2026年三大Hyperscaler GPU实例对比',
            headers: ['厂商', '旗舰AI实例', 'GPU型号', '节点互联', '最大集群规模', '特色服务'],
            rows: [
              ['AWS', 'p5e/p5', 'H100 NVL/H100/B200', 'EFA 1600Gbps', '50,000+ GPU', 'Trainium2/3, SageMaker'],
              ['GCP', 'A3 Mega/A4', 'H100/B200/TPU v5p', 'GPUDirect-TCPX', '30,000+ GPU', 'GKE+Vertex AI'],
              ['Azure', 'ND H100 v5/ND B200', 'H100/B200/GB200', 'Quantum-2 IB 400G', '40,000+ GPU', 'OpenAI独占, Copilot']
            ]
          },
          tech: ['EFA（Elastic Fabric Adapter，弹性结构适配器）：AWS自研网络适配器，提供低延迟节点间通信（详见L3网络：RDMA/RoCE节点）。', 'GPUDirect-TCPX：GCP技术，让GPU通信绕过虚拟化层直接访问物理网卡。', 'NVLink域：GPU间高速互联域，H100为8卡域，B200为72卡域（NVL72）。', 'Region可用区：GPU实例受限于特定可用区的物理容量。', 'MaaS（Model-as-a-Service）：AI模型以API形式提供推理服务，按token计费。'],
          companies: ['AWS', 'Google Cloud', 'Microsoft Azure', 'NVIDIA', 'AMD']
        },
        {
          id: 'gpu-native-cloud',
          label: 'AI原生GPU云',
          kind: 'product',
          x: 100,
          y: 410,
          summary: 'CoreWeave、Lambda、Together AI等GPU原生云以更低成本和更高弹性挑战Hyperscaler。',
          article: [
            {
              title: '什么是GPU原生云？',
              body: 'GPU原生云（GPU-Native Cloud）是专门为AI工作负载设计的基础设施服务商，不同于通用Hyperscaler。代表公司包括CoreWeave、Lambda Labs、Together AI、RunPod、Vast.ai和Paperspace。它们的核心差异化：第一，100% GPU工作负载——没有CPU通用实例的包袱，基础设施从网络拓扑到散热全部为GPU优化。第二，灵活的GPU规模——从1卡到1000卡+集群按需创建，不像Hyperscaler需要提前申请配额。第三，更低价格——CoreWeave H100约$23/GPU-hour vs AWS ~$35。第四，前沿GPU优先——CoreWeave往往在NVIDIA新GPU发布初期就拿到供应，比AWS早3-6个月。'
            },
            {
              title: 'CoreWeave：GPU原生云的标杆',
              body: 'CoreWeave 2025年IPO，估值超过$300亿。其核心竞争力在于：基础设施密度——数据中心功率密度高达70kW/rack（传统云~10-15kW/rack），液冷直接到GPU；网络——自有光纤覆盖全美主要数据中心（NJ/NV/IL等），NVLink域+IB 800G互联；GPU供应——与NVIDIA有直接DP（Design Partner）关系，优先获得B200和GB200供应；软件——基于Kubernetes深度定制调度，支持spot/preemptible实例自动迁移。CoreWeave的客户从AI Labs扩展到企业（如微软、IBM）。2026年CoreWeave推出推理专用实例（基于vLLM优化），目标MaaS市场。'
            },
            {
              title: 'GPU原生云 vs Hyperscaler：AI工作负载的抉择',
              body: '训练大模型（1000+ GPU）：GPU原生云在成本（-30%）、GPU供应（-3个月wait）、集群设计（NVLink域定制）上胜出。但Hyperscaler的优势在于：全球region覆盖（GPU原生云仅美国主要region）、企业合规（SOC2/HIPAA/SOX）、生态集成（S3/BigQuery/Redshift/OpenAI API）和SLA保障。典型的分层策略：训练在GPU原生云（低成本+灵活），推理在Hyperscaler（全球低延迟+企业合规），MaaS推理走OpenAI/Anthopic等API提供商。2026年趋势是GPU原生云和Hyperscaler不再对立——CoreWeave开始部署region到欧洲亚洲，AWS/GCP也推出类似GPU原生云的弹性集群产品（AWS P5e弹性集群、GCP A3 Mega动态集群）。'
            }
          ],
          table: {
            title: 'GPU原生云厂商对比',
            headers: ['厂商', '旗舰GPU', '定价($/GPU-hr)', '数据中心', '特点', '主要客户'],
            rows: [
              ['CoreWeave', 'H100/B200/GB200', '$23-35', 'NJ/NV/IL (美国)', '早期GPU供应，70kW/rack', '微软/IBM/AI Labs'],
              ['Lambda Labs', 'H100/B200', '$19-28', 'CA/TX (美国)', '开发者友好，低门槛', 'Startups/研究院'],
              ['Together AI', 'H100/B200', '$20-30', 'US/EU', '推理API+vLLM优化', 'Open-source社区'],
              ['RunPod', 'H100/A100', '$15-25', 'US/EU/Asia', 'Serverless GPU', '个人开发者'],
              ['Vast.ai', 'Various', '$8-20', '全球（P2P）', '共享经济模式GPU', '研究者/学生']
            ]
          },
          tech: ['GPU原生云的核心是Kubernetes+GPU Operator调度。', '高密度液冷（70kW/rack+）是基础设施门槛。', 'NVLink域大小决定跨卡通信效率（8卡→72卡→288卡）。', 'InfiniBand vs RoCE v2的互联网络选择。', 'Spot/preemptible实例节省50-70%成本但需要workload checkpoint。', 'vLLM推理加速栈在GPU原生云上广泛部署。'],
          companies: ['CoreWeave', 'Lambda Labs', 'Together AI', 'RunPod', 'Vast.ai', 'Paperspace']
        },
        {
          id: 'vllm-engine',
          label: '推理引擎',
          kind: 'software',
          x: 100,
          y: 700,
          summary: 'vLLM/SGLang/OpenAI Triton等推理引擎优化LLM推理吞吐和延迟，是MaaS的软件基础。',
          article: [
            {
              title: '推理引擎生态全景',
              body: '推理引擎是LLM推理的软件运行时，负责将模型权重加载到GPU显存并高效执行推理计算。2026年主流推理引擎包括：vLLM（最广泛使用的开源推理引擎，支持PagedAttention和Continuous Batching）；SGLang（由伯克利/斯坦福开发，结构化生成和控制流新范式）；TensorRT-LLM（NVIDIA官方推理引擎，深度优化H100/B200硬件特性）；OpenAI Triton推理服务（配合OpenAI API生态）；以及DeepSpeed Inference/TGI（Hugging Face生态）。推理引擎的核心竞争维度是：推理吞吐（tokens/sec/GPU）、TTFT（Time-to-First-Token，首token延迟）、显存效率（max context length per GPU）和模型覆盖率（支持哪些模型架构和精度格式）。2026年推理引擎市场进入开源主导时代——vLLM+SGLang合计市场份额超60%，而TensorRT-LLM在NVIDIA硬件上仍有性能优势。'
            },
            {
              title: 'vLLM和PagedAttention技术解析',
              body: 'vLLM的核心创新是PagedAttention——借鉴操作系统虚拟内存的分页思想来管理KV Cache。传统推理引擎为每个请求预分配固定大小的显存块（预留最大context length），导致显存浪费（碎片化）和batch size受限。PagedAttention把KV Cache分成固定大小的page（~16或32 tokens），按需分配，按需释放。效果：显存利用率从~40%提升到95%+；batch size增大2-4x；推理吞吐提升5-10x。vLLM还实现了Continuous Batching（持续批处理）——不需要等待整个batch完成再开始新请求，单个序列完成立即加入新序列。加上Prefix Caching（前缀缓存相同prompt前缀的KV Cache）和speculative decoding（投机解码），vLLM在2026年的推理引擎基准测试中领先。'
            },
            {
              title: 'SGLang：新一代结构化推理框架',
              body: 'SGLang（Structured Generation Language）由UC伯克利Haas实验室开发，是对vLLM范式的升级。其核心创新：第一，Structured Generation Control——允许开发者用Python语法控制生成结构（包括JSON schema约束、正则约束、多轮对话模板），避免传统推理引擎的post-processing开销。第二，RadixAttention——比PagedAttention更高效的前缀匹配和缓存复用算法，在multi-turn对话和Agent推理场景下性能提升显著（APEX benchmark显示2-5x加速）。第三，Multi-modal原生支持——把图像、音频等token与文本token统一管理，不需要额外的模态适配层。SGLang在2026年初已兼容Llama 4、Gemma 3、Claude Opus 4等主流开源模型，社区活跃度月增长50%。vLLM和SGLang的竞争格局类似Spark vs. Flink——vLLM通用性强、生态宽；SGLang在特定场景（结构化生成、Agent、多模态）有显著性能优势。'
            }
          ],
          table: {
            title: '2026年主流推理引擎对比',
            headers: ['维度', 'vLLM', 'SGLang', 'TensorRT-LLM', 'Triton Inference Server'],
            rows: [
              ['开发者', 'UC Berkeley', 'Stanford/Berkeley', 'NVIDIA', 'NVIDIA'],
              ['核心创新', 'PagedAttention', 'RadixAttention/结构化', '硬件深度优化', '多框架/多后端'],
              ['吞吐(int8)', '~5000 tok/s (H100)', '~6500 tok/s (H100)', '~7000 tok/s (H100)', '~4500 tok/s (H100)'],
              ['TTFT', '<200ms (2K prompt)', '<150ms (2K prompt)', '<100ms (2K prompt)', '<200ms (2K prompt)'],
              ['模型覆盖', '200+ 开源模型', '50+ 开源模型', 'Llama/DeepSeek/Qwen', '任何TensorRT/ONNX'],
              ['开源', 'Apache 2.0', 'Apache 2.0', '参考实现', 'BSD-3'],
              ['关键场景', '通用推理', 'Agent/结构化/多模态', 'NVIDIA硬件的极致性能', '企业生产部署']
            ]
          },
          tech: ['PagedAttention分页管理KV Cache，显存利用率>95%。', 'Continuous Batching持续批处理，无等待推理。', 'Speculative Decoding投机解码，小模型先预测大模型验证提升延迟。', 'Prefix Caching前缀KV Cache复用，降低首token延迟。', 'FP8/INT4/INT8量化推理，精度微降但吞吐翻倍。', 'FlashAttention-3加速注意力计算。', 'KV Cache（Key-Value高速缓存）：Transformer推理中存储注意力键值对的内存结构，随序列长度线性增长。', 'TTFT（Time-to-First-Token，首token延迟）：从请求到达到输出第一个token的延迟，衡量推理响应速度。', 'MHA（Multi-Head Attention，多头注意力）/ GQA（Grouped Query Attention，分组查询注意力）/ MLA（Multi-head Latent Attention，多头潜在注意力）：Transformer注意力变体，影响推理显存和计算。'],
          companies: ['vLLM (UC Berkeley)', 'SGLang', 'NVIDIA', 'Hugging Face (TGI)', 'DeepSpeed (Microsoft)', 'OpenAI']
        },
        {
          id: 'scheduling-orch',
          label: '调度与编排',
          kind: 'software',
          x: 100,
          y: 990,
          summary: 'GPU集群调度系统（Kubernetes+Volcano/Run:ai/Univa）管理GPU分配、队列和优先级。',
          article: [
            {
              title: 'AI工作负载调度的独特挑战',
              body: 'AI训练/推理对调度器的需求不同于传统微服务。第一，GPU资源是异构的——H100 vs B200 vs A100显存和算力不同，调度器需要感知GPU拓扑（NVLink域）来优化跨卡通信。第二，训练job是长时间的（数小时到数周），不能频繁preempt——需要Gang Scheduling（同时调度所有GPU才能开始训练）。第三，推理需要低延迟QoS保证，不能和训练混部竞争GPU显存。第四，多租户场景需要配额、优先级和抢占策略。相比传统Kubernetes调度器（Scheduler），AI调度需要感知GPU拓扑、显存容量、NVLink域、节点间互联带宽等异构资源。'
            },
            {
              title: '主流AI调度平台对比',
              body: 'Run:ai（被NVIDIA收购）是最成熟的AI专用调度器——支持GPU分区（GPU Partitioning）、动态资源分配、多租户配额管理。其核心价值是把Kubernetes的Pod抽象扩展到分布式训练job（PyTorch DDP/DeepSpeed Megatron），自动处理节点选择、网络拓扑亲和性和容错。Volcano（华为开源CNCF项目）在亚洲市场（特别是中国）广泛使用，支持Gang Scheduling、队列管理、作业优先级等AI负载特性。Univa Grid Engine（Altair）是传统HPC调度器在AI领域的延伸，适合Slurm迁移场景。Rainbow（蚂蚁开源）和YuniKorn（Apache）在超大规模集群调度上有优势。2026年趋势是AI调度和Kubernetes深度融合——Kubernetes 1.30+的JobSet、Kueue和LWS（LeaderWorkerSet）简化了AI工作负载的编排。'
            },
            {
              title: 'GPU共享与碎片化治理',
              body: 'GPU碎片化是AI云运营最大的效率损失来源。一个H100 80GB GPU，如果被推理请求只用了20GB显存，剩余60GB就浪费了——因为Kubernetes默认只能分配整个GPU。解决方案包括：MIG（Multi-Instance GPU，NVIDIA A100/H100支持）——把物理GPU切割成最多7个独立实例，每个实例有独立的显存和计算单元，硬件隔离。vGPU/时延共享——通过软件方式让多个容器共享同一GPU（类似NVIDIA vGPU或Run:ai GPU Sharing），但无硬件隔离。GPU Partitioning（Run:ai）——在调度层做显存和计算资源划分，类似于Kubernetes的ResourceQuota但针对GPU显存。GPU碎片治理的最佳实践：在线推理用MIG（硬件隔离保障延迟SLA），离线推理/批处理用vGPU共享（提高利用率），训练用整GPU（避免性能干扰）。2026年GB200的"superchip"设计（Grace CPU+H100 GPU通过NVLink-C2C互联）使GPU显存可以被CPU直接访问，进一步模糊了GPU和系统内存的界限。'
            }
          ],
          table: {
            title: 'AI调度平台对比',
            headers: ['平台', '类型', '特点', 'GPU感知', '调度能力', '开源/商业'],
            rows: [
              ['Run:ai (NVIDIA)', 'AI专用调度', 'GPU分区/共享/配额', '深度（拓扑/显存/NVLink）', 'Gang调度+抢占', '商业'],
              ['Volcano (华为)', 'AI+Batch', 'Gang/Queue/优先级', '中等（显存/型号）', '作业依赖+公平调度', '开源 (CNCF)'],
              ['Kubernetes+Kueue', '通用调度', 'JobSet/配额/多租户', '基础（GPU型号感知）', '队列+优先级+抢占', '开源 (CNCF)'],
              ['SLURM', 'HPC调度', '分区/节点/作业', '基础（GPU数量）', '高级HPC调度', '开源'],
              ['Univa Grid Engine', 'HPC+AI', '混合负载调度', '基础', 'QoS+资源预留', '商业 (Altair)']
            ]
          },
          tech: ['Gang Scheduling：同时分配所有GPU资源才能启动训练，避免部分资源死锁。', 'GPU Topology感知调度：优先将同一NVLink域的GPU分配给同一训练job。', 'Preemption与优先级：高优job可抢占低优job的GPU资源。', 'Backfill：用低优job填充高优job的资源空洞。', 'MIG（Multi-Instance GPU，多实例GPU）：A100/H100支持切割GPU为独立实例。', 'Kueue：Kubernetes的队列管理和资源配额系统。', 'JobSet：Kubernetes 1.30+用于管理分布式训练job的API。', 'NVLink域（NVLink Domain）：NVLink互联的一组GPU，通常8或72卡一组。', 'MFU（Model FLOPs Utilization，模型算力利用率）：实际训练吞吐除以GPU理论峰值算力的比率，衡量训练效率的核心指标。'],
          companies: ['Run:ai (NVIDIA)', 'Volcano (华为)', 'Kubernetes (CNCF)', 'Altair (Univa)', 'SLURM', 'YuniKorn (Apache)']
        },
        {
          id: 'inference-economics',
          label: '推理经济学',
          kind: 'market',
          x: 560,
          y: 120,
          summary: '推理成本结构和定价策略：从GPU-hour转向token计费，推理优化使成本每代降10x。',
          article: [
            {
              title: '推理成本结构拆解',
              body: '推理一个LLM请求的成本由四部分组成：GPU计算（~40-50%）、显存占用（KV Cache，~20-30%）、互联网络（~10%）和电力/散热（~10-15%）。具体而言，处理一个1000 token输入+1000 token输出的Llama 4 70B请求，在H100上约需0.05 GPU-seconds计算和~2GB KV Cache（INT8精度）。成本约$0.001-0.002（以H100 $30/GPU-hour计算）。推理优化的目标就是降低"每token成本"。连续批处理（Continuous Batching）使GPU利用率从~10%提升到~60%，PagedAttention和KV Cache复用降低显存成本，FP8/INT4量化降低计算量2-4x。综合来看，2024到2026年每token推理成本下降了约20倍——从$0.01/1K tokens（GPT-4 2024）到$0.0005/1K tokens（2026年开源模型）。'
            },
            {
              title: 'MaaS定价范式：从GPU-hour到token',
              body: 'AI云正在经历从卖GPU-hour到卖推理token的商业模式转变。传统模式：租GPU实例按小时付费（如AWS p5e $30/GPU-hour），客户自己部署模型做推理。MaaS模式：按输入+输出token数计费（如Together AI $0.1/1M input tokens + $0.3/1M output tokens），云厂商负责推理基础设施和模型部署。两种定价的优劣：GPU-hour对懂AI infra的团队更透明（成本可控），但对普通开发者门槛高（需要自己部署和优化推理）。Token计费的毛利率（60-70%）远高于GPU-hour（30-40%），因为推理优化的效率提升直接转化为MaaS利润。2026年的趋势是MaaS收入增速是GPU-hour的3-5倍。'
            },
            {
              title: '推理成本悬崖与市场影响',
              body: '推理成本每代降低10x，正在引发AI应用的大爆炸。当推理1M tokens的成本从$10（GPT-4 2024）降到$0.1（开源模型2026），AI Agent的运营成本变得几乎可以忽略——一个Agent每天执行1000次推理的成本从$10降到$0.1。这使Agent可以"免费"地多轮探索、自我纠错和工具调用。推理成本下降的飞轮：更低成本→更多使用→更多优化投入→更低成本。但这也带来MaaS的市场规模悖论——token价格每年降10x，但token用量每年涨20x，所以市场总规模仍在增长。核心预测：2026年全球AI推理token总量~10^16 tokens（~10 quadrillion），对应~$200亿推理市场（MaaS+GPU-hour推理）。到2028年，推理token总量可能达到10^18+ tokens，但价格下降使市场规模扩张有限。'
            }
          ],
          table: {
            title: '模型推理成本演变（每1M输出tokens）',
            headers: ['模型', '2024', '2025', '2026', '降幅(24→26)'],
            rows: [
              ['GPT-4/4o', '$10-30', '$2-5', '$0.5-1', '20-30x'],
              ['Claude 3.5 Opus', '$10-15', '$2-3', '$0.3-0.5', '30x'],
              ['Llama 4 70B (开源)', '$1-2', '$0.3-0.5', '$0.1-0.2', '10x'],
              ['DeepSeek V3', '$0.5-1', '$0.1-0.3', '$0.05-0.1', '10x'],
              ['小型专用模型 (7B)', '$0.05-0.1', '$0.01-0.05', '$0.003-0.01', '10-15x']
            ]
          },
          tech: ['推理成本 = GPU计算 + KV Cache显存 + 网络传输 + 电力散热。', 'Continuous Batching提升GPU利用率2-6x。', 'PagedAttention减少KV Cache碎片化（显存节省2-4x）。', 'Speculative Decoding降低延迟30-50%。', 'FP8/INT4量化降低计算量2-4x、显存用量2-4x。', 'KV Cache复用（Prefix/Chat Prefix）减少重复计算。', '推理成本每代降10x：模型优化+硬件升级+工程创新。', 'token经济学：AI SaaS的API成本趋近于零，推动Agent应用爆炸。'],
          companies: ['OpenAI', 'Anthropic', 'Together AI', 'Groq', 'Fireworks AI', 'DeepSeek', 'NVIDIA']
        },
        {
          id: 'pytorch-jax',
          label: '训练框架',
          kind: 'software',
          x: 560,
          y: 410,
          summary: 'PyTorch与JAX双雄争霸，DeepSpeed/Megatron/MosaicML等分布式训练框架解决千卡级并行训练。',
          article: [
            {
              title: 'PyTorch vs JAX：训练框架生态之争',
              body: 'PyTorch仍然是AI研究界和工业界最广泛使用的训练框架（~70%市场份额），其核心优势是eager execution调试友好、TorchScript/TorchDynamo/Inductor持续优化性能、Hugging Face生态深度绑定、以及PyTorch/XLA支持TPU。JAX在超大规模训练场景加速崛起（~20%份额），核心优势是函数式编程（jit编译、vmap自动向量化、pmap分布式）、XLA编译器深度优化、和更好的自动微分（grad+value_and_grad）。Google自家模型（Gemma、PaLM）和部分前沿Lab选择了JAX。PyTorch 3.0引入torch.compile默认模式，性能接近JAX XLA编译。2026年的格局：PyTorch主导一般训练和生态兼容，JAX在Google TPU生态和超大规模（8192+ chip）训练中领先。'
            },
            {
              title: '分布式训练：千卡级并行的核心技术',
              body: '训练100B+参数模型需要数千GPU并行，关键技术栈包括：FSDP（Fully Sharded Data Parallel，全分片数据并行，PyTorch原生）——把模型参数、梯度和优化器状态分片到所有GPU，每卡只存一部分。DeepSpeed ZeRO（Zero Redundancy Optimizer，微软，ZeRO-1/2/3级）——类似FSDP但是更早成熟，支持Offload到CPU/NVMe。Megatron-LM（NVIDIA，张量并行+流水线并行）——张量并行把一层计算切到多个GPU，流水线并行把不同层分配到不同GPU。结合3D Parallelism（数据并行+张量并行+流水线并行）和序列并行（Sequence Parallelism，Ring Attention），可以训练到万亿参数。分布式训练的主要瓶颈是通信带宽：全Reduce操作（梯度同步）在千卡集群中需要AllReduce算法优化和高速互联支撑。'
            },
            {
              title: '2026年训练框架新趋势',
              body: 'MoE（Mixture-of-Experts）训练成为主流范式（DeepSeek V3/Mixtral/Qwen2.5-MoE），训练框架需要支持Expert Parallelism（专家并行）——把不同expert分配到不同GPU，通过All-to-All通信实现token路由。NVIDIA NeMo（基于Megatron）在MoE训练上做了深度优化，PyTorch也通过TorchTitan和xFormers支持MoE。另一个趋势是Distributed RLHF（分布式强化学习从人类反馈）——PPO/DPO/GRPO训练需要同时运行模型推理+训练+奖励模型，对训练框架的灵活性要求极高。DeepSpeed Chat和NVIDIA NeMo-Aligner是代表性方案。2026年的训练框架竞争点：分布式调试和可观测性、MoE训练效率、长上下文训练（Ring Attention+Context Parallelism）、以及推理微调一体化（Verifier+RL训练）。'
            }
          ],
          table: {
            title: '2026年训练框架对比',
            headers: ['框架', '开发者', '核心创新', '并行策略', 'MoE支持', '生态'],
            rows: [
              ['PyTorch 3.0', 'Meta', 'torch.compile/FSDP2', 'DDP/FSDP/TP/SP', 'TorchTitan', '最广泛（HF/LLM）'],
              ['JAX/XLA', 'Google', 'jit/vmap/pmap', 'pmap/FSDP/TP', 'JAX MoE', 'Google TPU生态'],
              ['DeepSpeed', 'Microsoft', 'ZeRO-3/Offload/MoE', 'ZeRO+TP+PP', 'DeepSpeed-MoE', 'PyTorch插件'],
              ['Megatron/NVIDIA', 'NVIDIA', '3D Parallel/SP/FP8', 'DP+TP+PP+SP', 'NeMo MoE', 'NeMo/Aligner'],
              ['Triton (OpenAI)', 'OpenAI', '自定义CUDA Kernel', '框架无关', '需手动实现', 'PyTorch/JAX集成']
            ]
          },
          tech: ['FSDP（Fully Sharded Data Parallel，全分片数据并行）：PyTorch分布式训练核心，分片参数/梯度/优化器状态。', 'ZeRO（Zero Redundancy Optimizer，零冗余优化器，DeepSpeed）：优化器状态、梯度、参数分片三步卸载。', 'Megatron-LM张量并行+流水线并行+序列并行。', '3D Parallelism：数据并行+张量并行+流水线并行同时使用。', 'MoE训练需要Expert Parallelism和All-to-All通信。', 'FP8训练：H100/B200支持FP8精度训练，计算量减半。', 'Gradient Checkpointing：用时间换显存，重复前向计算减少激活存储。', 'Ring Attention：序列维度分片做注意力计算，支持超长上下文。'],
          companies: ['Meta (PyTorch)', 'Google (JAX)', 'Microsoft (DeepSpeed)', 'NVIDIA (Megatron/NeMo)', 'OpenAI (Triton)'],
          upstream: ['CUDA/CuDNN/NCCL', 'PyTorch/JAX框架', '分布式通信库（NCCL/RCCL）', 'GPU集群和高速互联'],
          downstream: ['大模型预训练', '模型微调/RLHF', 'MoE模型训练', '长上下文训练'],
          drivers: ['模型参数每代增长5-10x，需要更大规模并行。', 'MoE架构成为主流，训练框架需要深度适配。', '长上下文（128K→1M+）需要序列并行和Ring Attention。'],
          market: ['PyTorch主导研究生态，JAX在Google TPU生态领先。', '分布式训练框架公司（如MosaicML/Databricks）商业模-式验证中。'],
          risks: ['分布式训练复杂度极高，框架调试和故障恢复仍是痛点。', 'NVIDIA独占优化（CUDA/NCCL）锁定GPU生态。', 'TPU（JAX）和GPU（PyTorch）的生态分裂增加迁移成本。']
        },
        {
          id: 'mlops',
          label: 'MLOps与实验管理',
          kind: 'software',
          x: 560,
          y: 700,
          summary: 'MLflow/Weights & Biases/MLRun等平台管理实验追踪、模型注册、Pipeline和模型部署。',
          article: [
            {
              title: 'MLOps核心功能栈',
              body: 'MLOps（Machine Learning Operations）是AI模型从开发到生产的全生命周期管理平台。核心功能包括：实验追踪（Experiment Tracking）——记录每次训练的超参数、模型权重、指标（loss/accuracy）和artifacts；模型注册（Model Registry）——版本的模型存储、元数据管理和stage管理（staging/production）；Pipeline编排——从数据预处理→训练→评估→部署的自动化DAG；特征工程平台（Feature Store）——离线/在线特征统一管理和低延迟serving；模型监控——生产模型的数据漂移（Data Drift）、概念漂移（Concept Drift）和性能退化检测。2026年MLOps市场已经整合：Weights & Biases主导实验追踪，MLflow（Databricks）主导模型注册和Pipeline，Kubeflow在Kubernetes原生场景领先。'
            },
            {
              title: 'ML平台厂商对比',
              body: 'Weights & Biases（W&B）是MLOps的实验追踪龙头（~70%市场份额），提供SaaS和self-hosted两种模式，深度集成PyTorch和JAX，2026年收入超$5亿。MLflow是Databricks开源的ML平台核心组件，以Model Registry和MLflow Pipelines为特色，与Unity Catalog深度集成。MLRun（Iguazio/Data Science Stack）面向生产ML Pipeline，强调实时特征工程和模型监控。Kubeflow是Google开源的Kubernetes原生ML平台，适合已经有Kubernetes基础设施的团队。Neptune.ai在实验追踪领域是W&B的竞争对手，提供更强的团队协作和仪表盘功能。Valohai和DVC在Pipeline管理和数据版本控制上各有优势。2026年趋势是MLOps平台与云原生基础设施深度绑定（W&B+CoreWeave、MLflow+Databricks、Vertex AI+GCP）。'
            },
            {
              title: '评估与基准测试：从LM Eval到开源评估',
              body: '模型评估是MLOps的关键组成部分。传统基准测试（MMLU/GSM8K/HumanEval）已经无法充分区分前沿模型能力，新一代评估体系包括：LiveBench——持续更新的动态基准，防止benchmark contamination；Arena Elo——基于人类偏好的对战式评测（Chatbot Arena）；AgentBench——AI Agent的多轮交互和工具使用能力评估；SafetyEval——红队测试（red teaming）、jailbreak attack检测和内容安全评估。评估自动化工具也在兴起：LM Eval Harness（EleutherAI开源）是最广泛使用的标准化评估框架；DeepEval提供CI/CD集成评估流程；MLflow Evaluation在MLflow 3.0中引入自动评估pipeline。评估即服务（Evaluation-as-a-Service）成为MLOps新赛道，代表公司包括Patronus AI和Gretel。'
            }
          ],
          table: {
            title: '2026年MLOps平台对比',
            headers: ['平台', '核心能力', '部署模式', '开源/商业', '主要客户群', '特点'],
            rows: [
              ['Weights & Biases', '实验追踪+Artifacts', 'SaaS/自托管', '商业（有免费层）', '研究者/ML团队', '最广泛集成，Sweep超参优化'],
              ['MLflow (Databricks)', '模型注册+Pipeline', 'OSS+Databricks', '开源+商业', 'Databricks客户', 'Unity Catalog深度集成'],
              ['MLRun (Iguazio)', '实时Pipeline+监控', 'SaaS/自托管', '开源+商业', '企业ML团队', '实时特征工程'],
              ['Kubeflow', 'K8s原生Pipeline', '自托管', '开源', 'K8s用户', 'Kubernetes原生'],
              ['Vertex AI (GCP)', '端到端ML平台', 'SaaS', '商业', 'GCP客户', 'GCP全托管+TPU集成'],
              ['SageMaker (AWS)', '端到端ML平台', 'SaaS', '商业', 'AWS客户', 'AWS全托管+Trainium']
            ]
          },
          tech: ['实验追踪：超参数+指标+artifacts+模型权重的版本管理。', '模型注册：版本化的模型存储+stage管理（staging/production）。', 'ML Pipeline：DAG编排从数据到部署的自动化流程。', 'Feature Store：离线/在线特征统一管理+低延迟serving。', '模型监控：数据漂移+概念漂移+性能退化检测+自动回滚。', '评估自动化：标准化评估框架（LM Eval/DeepEval）+CI/CD集成。', 'Data Drift（数据漂移）：生产输入数据分布与训练时不一致，导致模型性能下降。', 'Concept Drift（概念漂移）：输入输出关系变化，相同输入对应不同正确输出。'],
          companies: ['Weights & Biases', 'Databricks (MLflow)', 'Iguazio (MLRun)', 'Google (Vertex AI)', 'AWS (SageMaker)', 'Neptune.ai']
        },
        {
          id: 'vectordb-rag',
          label: '向量数据库与RAG平台',
          kind: 'software',
          x: 560,
          y: 990,
          summary: 'Pinecone/Weaviate/Milvus/Chroma等向量数据库和RAG（检索增强生成）成为AI推理的标配基础设施。',
          article: [
            {
              title: '向量数据库：AI时代的搜索引擎',
              body: '向量数据库专门存储和检索高维向量（embedding），是RAG（Retrieval-Augmented Generation，检索增强生成）的核心组件。2026年主流向量数据库包括：Pinecone（SaaS向量数据库龙头，GPT-4 embedding原生支持）；Weaviate（开源+Cloud，GraphQL原生接口，与OpenAI/Cohere/Hugging Face深度集成）；Milvus/Zilliz（开源向量数据库性能标杆，支持GPU加速索引，适合超大规模场景）；Chroma（轻量级开源嵌入数据库，Python原生API，开发者体验最佳）；Qdrant（Rust实现，性能优异的开源向量数据库）；Elasticsearch 9.x（2026版已原生集成向量搜索和dense-sparse hybrid search）。向量数据库的关键指标是：召回率（Accuracy of nearest neighbor search）、延迟（p99 latency for search）、吞量（queries/sec）、和索引构建速度（index build time for billion-scale datasets）。'
            },
            {
              title: 'RAG：让LLM拥有实时知识',
              body: 'RAG（检索增强生成）是解决LLM幻觉和知识陈旧问题的核心架构。工作流程：用户query→embedding模型（如OpenAI text-embedding-3-large或Cohere Embed v3）→向量搜索top-K→检索文档+query构造prompt→LLM生成回答。RAG范式在过去两年快速演进：Naive RAG（简单检索+生成）→Advanced RAG（检索前重写、检索后rerank、HyDE假设文档嵌入）→Modular RAG（可插拔的检索/生成/评估模块）→Agentic RAG（AI Agent自主决定何时检索、检索什么、怎么用）。2026年RAG架构的趋势是Agentic RAG成为主流——Agent不只是一个单调的retrieve-then-generate循环，而是能自主规划多步检索策略、融合多源信息（文本+图像+结构化数据）、并在检索质量不足时自主发起web search。代表平台包括LlamaIndex（最广泛使用的RAG框架）和LangChain/LangGraph（Agent编排框架+RAG集成）。'
            },
            {
              title: 'RAG评估：Retrieval质量与生成质量',
              body: 'RAG系统的评估分两个维度：检索质量（Retrieval Quality）和生成质量（Generation Quality）。检索质量指标包括：Recall@K——top-K检索结果中包含相关文档的比例；MRR（Mean Reciprocal Rank）——第一个相关结果的排名倒数平均；NDCG（Normalized Discounted Cumulative Gain）——排序质量加权评估。生成质量指标包括：Answer Relevance——回答是否与query相关；Faithfulness/Hallucination——回答是否基于检索到的上下文；Context Precision——检索结果中实际用于生成的比例。RAG评估工具：RAGAS（最广泛使用的RAG评估框架）；TruLens（可解释的RAG评估+监控）；DeepEval（CI/CD集成RAG评估）。好的RAG评估需要高质量的标注数据集——人工标注的query-document-relevance三元组仍然是gold standard。2026年趋势是用LLM-as-a-Judge自动评估RAG质量（如GPT-4/Claude给检索和生成的多个维度打分），但需要小心LLM bias。'
            }
          ],
          table: {
            title: '2026年向量数据库对比',
            headers: ['数据库', '类型', '索引算法', '部署模式', '最大规模', '特点'],
            rows: [
              ['Pinecone', '托管SaaS', 'HNSW+PQ', '全托管', '10B+向量', '无缝集成OpenAI/Claude'],
              ['Weaviate', '开源+Cloud', 'HNSW+多模态', '自托管/云', '1B+向量', 'GraphQL+多模态'],
              ['Milvus (Zilliz)', '开源', 'IVF_FLAT/HNSW/GPU', '自托管/云', '100B+向量', 'GPU加速索引'],
              ['Chroma', '开源轻量', 'HNSW', '嵌入式/自托管', '10M+向量', 'Python原生，开发者体验佳'],
              ['Qdrant', '开源(Rust)', 'HNSW', '自托管/云', '1B+向量', '性能优先，Rust实现'],
              ['Elasticsearch 9', '开源+Cloud', 'HNSW+hybrid', '自托管/云', '数B向量', '全文检索与向量混合搜索'],
              ['pgvector', 'PostgreSQL扩展', 'IVFFlat/HNSW', '自托管/云', '1B+向量', 'PostgreSQL原生集成，SQL查询支持']
            ]
          },
          tech: ['向量数据库核心：高维向量最近邻搜索（ANN）。', 'HNSW（Hierarchical Navigable Small World，分层可导航小世界图）：最广泛使用的ANN索引算法。', 'IVF（Inverted File Index，倒排文件索引）+ PQ（Product Quantization，乘积量化）：空间换时间的索引方案。', 'Hybrid Search：向量相似度+关键词BM25融合搜索。', 'RAG（Retrieval-Augmented Generation，检索增强生成）：检索+生成的AI知识库架构。', 'Agentic RAG：AI Agent自主决策检索策略。', 'Embedding（嵌入）：将文本/图像映射到高维向量的神经网络模型。', 'ANN（Approximate Nearest Neighbor，近似最近邻搜索）：通过近似算法快速找到最相似向量。', 'ZNS（Zoned Namespaces，分区命名空间）：NVMe SSD技术，将存储空间划分为顺序写入区域，提升AI训练数据加载吞吐和SSD寿命。', 'FDP（Flexible Data Placement，灵活数据放置）：NVMe SSD技术，允许主机控制数据在NAND闪存中的物理放置，降低写放大提升性能。'],
          companies: ['Pinecone', 'Weaviate', 'Zilliz (Milvus)', 'Chroma', 'Qdrant', 'Elastic', 'LlamaIndex', 'LangChain'],
          upstream: ['Embedding模型（OpenAI/Cohere）', 'GPU/CPU计算资源', '对象存储', '文档解析（Unstructured/LlamaParse）'],
          downstream: ['RAG推理应用', 'AI Agent知识库', '企业搜索', '智能客服/文档QA'],
          drivers: ['RAG成为Agent推理的标配知识获取方式。', '企业知识库从关键词搜索向语义搜索转型。', '多模态RAG（文本+图像+PDF+视频）需求增长。'],
          market: ['向量数据库2026年市场~$20亿，年增长>60%。', 'Pinecone估值~$10B，是AI基础设施最值钱的公司之一。', '开源向量数据库占比>50%（Milvus/Chroma/Qdrant/Weaviate）。', 'RAG框架（LlamaIndex/LangChain）是开源生态核心入口。'],
          risks: ['向量数据库市场碎片化严重，客户迁移成本高。', 'LLM上下文窗口扩展（1M+ tokens）可能降低RAG必要性。', 'Embedding模型质量参差不齐，检索失败直接影响生成质量。']
        },
        {
          id: 'model-serving',
          label: '模型部署与服务',
          kind: 'technology',
          x: 1020,
          y: 120,
          summary: 'NVIDIA Triton/BentoML/Bearly等模型服务框架解决模型部署、弹性伸缩和多模型管理。',
          article: [
            {
              title: '模型服务架构演进',
              body: '模型部署与服务（Model Serving）是把训练好的模型转化为可用在线API的核心基础设施。2026年的模型服务架构从单一模型API演进到多模型混合部署架构。核心技术栈包括：NVIDIA Triton Inference Server——支持多框架（PyTorch/TensorRT/ONNX/JAX）、动态批处理（Dynamic Batching）、模型并发（Model Concurrent Execution）和GPU显存管理；BentoML——Python-native模型服务框架，支持从prototype到production的一体化部署体验，深度集成MLflow和Ray Serve；KServe（Kubernetes原生模型服务）——基于Knative的Serverless模型推理，自动缩放和零成本空闲。2026年趋势是多模型混合部署：在同一个GPU上同时部署多个小模型（推理引擎通过模型并行和显存隔离实现），最大化GPU利用率。'
            },
            {
              title: '弹性伸缩与成本优化',
              body: '推理服务的最小瓶颈不是算力而是显存。一个H100 80GB GPU同时部署几个模型取决于模型显存占用（INT4量化后Llama 4 70B约18GB显存，一个小模型如BERT约500MB）。弹性伸缩策略：按吞吐缩放（HPA/VPA）——基于QPS/token吞吐指标自动扩缩实例；按请求延迟缩放——当p99延迟超过SLA时扩容，低于时缩容；按显存利用率缩放——当GPU显存利用率>80%时扩容。成本优化策略：GPU共享——同GPU部署多个模型减少碎片；Spot实例——推理服务利用Spot/preemptible实例降50-70%成本（需要自动迁移和checkpoint）；Batching优化——Dynamic batching合并多个请求到一次推理。Model Serving平台（尤其是BentoML和KServe）正在将弹性伸缩和成本优化内置为自动化策略。'
            },
            {
              title: '多模型管理与路由',
              body: '大型AI平台通常管理数十到数千个模型版本，需要高效的模型管理、路由和版本控制。Model Registry（模型注册表）是元数据中心——记录每个模型版本的权重文件位置、评估指标、输入输出schema、部署config和部署stage。模型路由策略包括：Content-based routing——根据请求内容（如模型名称）路由到对应模型；Version routing（金丝雀部署）——新模型版本逐步放量，A/B测试；Model Ensemble——多个模型结果投票或加权融合。2026年的模型管理趋势：GitOps式模型部署——模型版本存储在Git仓库，CI/CD自动部署和回滚；Model Mesh——KServe的ModelMesh技术在一个推理服务pod中管理多个模型，减少pod数量和提高资源利用率。'
            }
          ],
          table: {
            title: '2026年模型服务框架对比',
            headers: ['平台', '多框架支持', '弹性伸缩', 'GPU显存管理', '多模型路由', '社区/商业'],
            rows: [
              ['NVIDIA Triton', 'PyTorch/TensorRT/ONNX', '次（需K8s配合）', '最佳（动态批处理+并发）', '次', 'NVIDIA商业'],
              ['BentoML', 'PyTorch/TensorFlow/JAX', '好（Ray+K8s）', '中', '好（模型路由+版本）', '开源+商业'],
              ['KServe', '任意（K8s）', '最佳（Knative Serverless）', '中', '好（ModelMesh）', '开源（K8s生态）'],
              ['Ray Serve', '任意（Python）', '好（Ray原生）', '中', '好（部署+路由）', '开源（Anyscale）'],
              ['SageMaker', 'SageMaker原生', '最佳（AWB托管）', '差（黑盒）', '好（端点配置）', 'AWS商业']
            ]
          },
          tech: ['Dynamic Batching：合并多个推理请求到一次GPU推理，提升吞吐。', 'Model Concurrent Execution：一个GPU同时执行不同模型的推理。', 'GPU显存管理：模型卸载/加载、显存池化和分层存储。', 'KServe/ModelMesh：Kubernetes原生的多模型推理管理框架。', '金丝雀部署：新模型版本逐步放量，A/B测试和自动回滚。', 'Serverless推理：零成本空闲、按调用计费的模型服务。', 'HPA（Horizontal Pod Autoscaler，横向pod自动伸缩）：Kubernetes基于CPU/内存/自定义指标的自动扩缩。', 'VPA（Vertical Pod Autoscaler，纵向pod自动伸缩）：Kubernetes自动调整pod的CPU/内存request。', 'BentoML（Bento Machine Learning）：Python-native模型服务框架，BTM-部署格式。'],
          companies: ['NVIDIA (Triton)', 'BentoML', 'KServe (K8s)', 'Ray (Anyscale)', 'AWS (SageMaker)'],
          upstream: ['模型权重（PyTorch/TensorRT格式）', '推理引擎（vLLM/SGLang）', 'GPU集群', '模型注册表'],
          downstream: ['推理API服务', 'MaaS平台', '企业AI应用', 'AI Agent运行时'],
          drivers: ['模型数量指数增长，多模型管理成为刚需。', '推理服务成本优化驱动GPU共享和多模型部署。', 'Serverless推理降低AI应用部署门槛。'],
          market: ['模型服务市场是AI基础设施的核心赛道。', 'NVIDIA Triton占据高端市场，BentoML和KServe在开源生态领先。'],
          risks: ['GPU显存管理复杂，多模型混部可能引入QoS干扰。', '模型服务框架快速迭代，早期可观测性和调试工具不成熟。']
        },
        {
          id: 'caching-cdn',
          label: '推理缓存与CDN',
          kind: 'technology',
          x: 1020,
          y: 410,
          summary: 'AI推理CDN和KV Cache提前分发：GPU-to-GPU的推理缓存网络降低延迟和GPU算力消耗。',
          article: [
            {
              title: 'AI推理缓存的三种模式',
              body: '推理缓存在2026年成为AI基础设施的热门赛道。三种缓存模式并存：第一，KV Cache缓存（Prefix Cache）——缓存prompt前缀的KV Cache，避免重复计算相同prompt的前缀。这对System Prompt固定的Agent和大量复用prompt前缀的场景效果显著，缓存命中可减少50-80%的TTFT（首token延迟）和~30%的总算力成本。第二，推理结果缓存——缓存完整的LLM输出，对常见问题（如RAG的top-K文档、FAQ）直接返回缓存结果，零算力消耗。结果缓存的挑战是语义缓存（Semantic Cache）——不仅精确匹配query，还识别语义相似的query返回缓存结果。第三，模型权重CDN——把模型权重分发到靠近用户的边缘节点，减少模型加载时间和网络传输延迟。2026年Hugging Face和各大云厂商都推出了模型的边缘CDN分发服务。'
            },
            {
              title: 'GPU-to-GPU缓存网络架构',
              body: '传统CDN（CloudFront/Cloudflare/Fastly）缓存的是静态文件（HTML/JSON/图片）。AI推理缓存的核心区别是：KV Cache是GPU显存中的数据结构，不是文件系统中的文件。这意味着"推理CDN"需要GPU节点做缓存存储和转发。架构上分为两层：第一层是全局KV Cache Store——独立GPU集群专门存储KV Cache，通过RDMA（NVMe-oF/GPUDirect）提供低延迟KV Cache读写。第二层是边缘GPU缓存节点——靠近推理用户的分布GPU（不是CPU CDN节点），缓存常用prompt的KV Cache。当一个推理请求到达时：检查边缘GPU node是否有对应prefix的KV Cache→有则直接进入decode阶段（跳过prefill）；没有则从全局KV Cache Store拉取（需要RDMA<5ms延迟）或重新计算prefix。GPU-to-GPU缓存网络的代表公司包括Together AI（KV Cache caching）、Groq（LPU架构的推理缓存）、和一些startup（如Sakana AI的推理缓存网络项目）。'
            },
            {
              title: '2026年推理CDN创业生态',
              body: '推理CDN是AI基础设施领域2026年最活跃的创业赛道之一。CoreWeave推出"AI CDN"服务，在边缘GPU节点预加载热门开源模型权重和KV Cache，承诺首token延迟<50ms。Cloudflare和Fastly也分别推出AI推理缓存（Workers AI和Compute@Edge），但瓶颈是边缘CPU节点无法存储GPU KV Cache。Together AI的"推理缓存网络"把KV Cache缓存在其30+全球节点的GPU上。新创公司Jina AI推出推理CDN中间件层，支持多云（Hyperscaler+GPU原生云+边缘）之间的KV Cache分发和同步。NVIDIA NGC在2026年新增"模型缓存"功能，把NVIDIA GPU Cloud上的模型权重缓存到Local Container Registry，加速Kubernetes模型部署。'
            }
          ],
          table: {
            title: '推理缓存类型对比',
            headers: ['缓存类型', '缓存对象', '存储位置', '命中优势', '典型场景', '代表方案'],
            rows: [
              ['KV Cache/Prefix', 'prompt前缀键值对', 'GPU显存', '减少prefill计算，降低TTFT', '固定system prompt的Agent', 'Together AI KV Cache'],
              ['结果缓存', 'LLM输出内容', 'CPU内存/SSD', '零推理算力消耗', 'RAG常见问答', 'Redis+结果缓存'],
              ['语义缓存', '语义相似query', '向量+结果', '处理语义相同但表述不同query', '客服FAQ', 'GPTCache (Zilliz)'],
              ['模型权重CDN', '模型权重文件', '边缘SSD/内存', '减少模型加载时间', '模型快速部署', 'HF CDN/Cloudflare AI']
            ]
          },
          tech: ['Prefix Caching（前缀缓存）：缓存prompt前缀的KV Cache，复用相同前缀降低计算。', 'Semantic Cache（语义缓存）：基于语义相似度匹配缓存，识别同义不同形的query。', 'KV Cache是GPU显存中的键值对，不是文件系统对象，需要GPU节点做缓存。', 'GPU-to-GPU缓存网络需要RDMA通信（<5ms延迟）。', '推理CDN架构：边缘GPU节点+全局KV Cache Store。', 'TTFT（Time-to-First-Token）：首token延迟，缓存命中可降低50-80%。', 'CDN（Content Delivery Network，内容分发网络）：把内容分发到靠近用户的节点。', 'RDMA（Remote Direct Memory Access，远程直接内存访问）：GPU间高速数据传输。'],
          companies: ['Together AI', 'Groq', 'CoreWeave', 'Cloudflare', 'Fastly', 'Jina AI', 'NVIDIA (NGC)'],
          upstream: ['推理引擎（vLLM/SGLang KV Cache）', 'GPU集群', 'RDMA互联网络', '模型权重'],
          downstream: ['推理API服务', 'Agent推理', 'MaaS平台', '边缘AI应用'],
          drivers: ['推理成本优化倒逼缓存基础设施。', 'Agent推理中system prompt固定，KV Cache缓存命中率>60%。', '全球推理部署需要边缘低延迟。'],
          market: ['推理缓存是新的AI基础设施赛道，2026年市场~$5亿。', 'Together AI和CoreWeave在推理CDN领域领先。'],
          risks: ['KV Cache缓存是GPU显存中的临时状态，跨节点、跨GPU型号兼容性差。', '语义缓存的质量高度依赖Embedding模型的准确率。', '推理CDN需要部署大量GPU边缘节点，capex投入巨大。']
        },
        {
          id: 'multi-tenant',
          label: '多租户隔离与安全',
          kind: 'technology',
          x: 1020,
          y: 700,
          summary: '多租户GPU云隔离：模型安全、训练数据隔离、推理QoS和side-channel攻击防范。',
          article: [
            {
              title: 'GPU多租户隔离：痛点与方案',
              body: '多租户GPU云面临的核心挑战是"共享GPU但不共享数据"。2026年主流GPU多租户隔离方案分三个层面：第一，硬件隔离——MIG（Multi-Instance GPU，A100/H100支持）提供物理级别的GPU隔离，每个实例有独立显存和计算单元，可以保证一个租户的计算不会影响另一个租户的QoS。但MIG最多只能切割7个实例，且不支持B200的FP8矩阵计算优化。第二，软件隔离——通过GPU虚拟化（NVIDIA vGPU/SR-IOV）和调度层隔离（Kubernetes device plugin + GPU sharing）实现，但软件隔离无法完全防止GPU侧信道攻击。第三，工作负载隔离——训练和推理使用不同的GPU节点，用网络策略（NetworkPolicy）和服务网格（Istio/Linkerd）做租户网络隔离。2026年最佳实践：关键敏感训练用MIG或整GPU隔离，低敏感推理用软件共享提高利用率。'
            },
            {
              title: 'GPU侧信道攻击与防御',
              body: 'GPU侧信道攻击（Side-channel attack）是多租户GPU共享环境下最严重的安全威胁。研究已证明（如2024年USENIX Security的LeftoverLocals、2025年的GPU.zip攻击），一个GPU kernel可以通过分析共享显存的时序模式推断另一个租户的数据。攻击向量包括：GPU显存时序分析（Memory timing analysis）——通过测量显存读写延迟推断邻居租户模型结构和中间层输出；GPU计算单元竞争分析（Compute unit contention）——通过观察计算单元使用模式识别模型大小和网络结构。防御措施：MIG硬件隔离是最有效的方案（物理分隔显存和计算单元）；GPU时间片隔离（Time-slicing）——通过时间分片防止计算竞争；数据加密——全内存加密（TEE，Trusted Execution Environment，CPU/GPU的可信执行环境，如NVIDIA Confidential Computing）允许在加密内存中推理，但性能损失~5-10%。2026年趋势是Confidential GPU（机密GPU计算）成为多租户GPU云的标配。'
            },
            {
              title: 'QoS保证与SLA治理',
              body: '在共享GPU环境下保证每个租户的推理QoS（Quality of Service）是多租户GPU运营的核心挑战。QoS指标包括：延迟（TTFT+TPOT，Token Per Output Token，每输出token延迟）、吞吐（tokens/sec）、并发量（max concurrent requests）和错误率（error rate / timeout rate）。QoS保证策略：预留资源（GPU实例独占或MIG分区保证资源隔离）；突发能力（Burst capability with capacity reservation）——租户可以突发超过预留的GPU资源，但超过部分无QoS保证；自适应限流（Adaptive rate limiting）——根据GPU利用率和租户优先级动态调整请求速率；排队策略（Global vs. per-tenant queue）——全局队列效率高但可能有租户公平性问题，per-tenant队列公平性好但效率略低。2026年的SLA治理趋势是eBPF/Cilium网络策略+APISIX/Kong网关层QoS限流+Kubernetes ResourceQuota三层联动。'
            }
          ],
          table: {
            title: 'GPU多租户隔离方案对比',
            headers: ['隔离方案', '隔离级别', '最大分区', 'QoS保证', '安全强度', '成本开销'],
            rows: [
              ['MIG (硬件)', '物理隔离', '7分区/H100', '最好（独立计算单元）', '高（侧信道防御）', '无（但分区有限）'],
              ['vGPU/SR-IOV', '半虚拟化', '32+分区', '好（时间片+显存限制）', '中（计算可隔离）', '低（无MIG时可用）'],
              ['时间片共享', '软件', '无限（取决于负载）', '次（竞争CPU调度）', '低（侧信道风险）', '无（纯软件）'],
              ['整GPU独占', '物理独占', '1 GPU/租户', '最好（独享）', '最高', '高（利用率低）'],
              ['Confidential GPU', '加密隔离', '同MIG', '好（同MIG）', '最高（加密+隔离）', '5-10%性能损失']
            ]
          },
          tech: ['MIG（Multi-Instance GPU）：硬件级GPU分区，每个实例独立显存和计算引擎。', 'vGPU（虚拟GPU）：基于SR-IOV的GPU虚拟化，支持时间片调度。', 'Confidential Computing（机密计算）：GPU内存加密+远程认证的信任执行环境。', 'GPU侧信道攻击：通过共享内存/缓存/计算单元的时序信息推断邻居租户秘密。', 'QoS保障：延迟/吞吐/并发的多维度SLA管理。', 'eBPF（Extended Berkeley Packet Filter）：Linux内核的可编程数据平面。', 'SR-IOV（Single Root I/O Virtualization，单根I/O虚拟化）：将物理设备虚拟化为多个独立功能。', 'TEE（Trusted Execution Environment，可信执行环境）：基于硬件隔离的安全区域，CPU/GPU内存加密。'],
          companies: ['NVIDIA (MIG/Confidential)', 'AMD (GPU TEE)', 'Intel (GPU虚拟化)', 'CoreWeave', 'Run:ai (NVIDIA)', 'AWS Nitro'],
          upstream: ['GPU虚拟化技术', 'Kubernetes网络策略', 'Confidential Computing', 'QoS监控'],
          downstream: ['多租户AI云', '企业GPU合规', '金融/医疗AI', '政府AI部署'],
          drivers: ['多租户GPU共享是降低成本的关键手段。', 'AI安全和合规要求越来越高（AI Act/SOC2/HIPAA）。', '企业敏感数据上云需要Confidential Computing保障。'],
          market: ['GPU安全（隔离+加密）2026年市场~$10亿。', 'Confidential GPU是NVIDIA和AMD的新增长点。'],
          risks: ['GPU硬件隔离方案有限（MIG仅7分区），大规模多租户仍需软件隔离。', '侧信道攻击是多租户GPU长期威胁，但实际利用难度高。', 'Confidential GPU增加5-10%开销，客户接受度待验证。']
        },
        {
          id: 'openai-api',
          label: '模型API经济',
          kind: 'market',
          x: 1480,
          y: 120,
          summary: 'OpenAI/Anthropic/Google模型API的定价、规模和生态：MaaS（模型即服务）重塑AI价值链。',
          article: [
            {
              title: 'MaaS市场格局：从模型API到AI平台',
              body: 'MaaS（Model-as-a-Service，模型即服务）是2026年AI云增长最快的商业模式。MaaS厂商提供通过API调用模型的推理服务，客户无须管理GPU基础设施和模型部署。主要MaaS提供商：OpenAI API（GPT-4o/4.5，2026年~$100亿年化收入）；Anthropic API（Claude Opus 4，~$40亿年化）；Google API（Gemma/Gemini API，~$30亿年化）；Together AI（开源模型API，~$10亿年化）；Groq（超低延迟推理API）；Fireworks AI（开源模型优化API）；DeepSeek（中国市场MaaS龙头）。MaaS的商业模式本质上是"推理token套利"——以GPU-hour成本买到算力，通过推理引擎优化降低每token成本，再以更高毛利率出售token。推理引擎优化（PagedAttention/Continuous Batching）让MaaS的毛利率从30%提升到70%+。'
            },
            {
              title: 'MaaS定价模型与利润率',
              body: '2026年MaaS定价已标准化为：按输入token和输出token分别计费，通常输出token价格是输入的3-4倍。高端模型（Claude Opus 4 / GPT-4.5）定价~$5-10/1M input tokens + $15-30/1M output tokens。开源模型API（Together AI/Fireworks）定价~$0.1-0.5/1M input + $0.3-1.5/1M output。MaaS厂商的利润来源：推理优化——Continuous Batching提升GPU利用率（10%→60%+）；KV Cache复用和Prefix Caching降低prefill算力消耗；模型量化（FP8/INT4）降低计算量2-4x；Spot GPU实例降低基础设施成本。MaaS的典型毛利率：高端闭源模型API~60-70%，开源模型API~40-50%。2026年关键趋势：MaaS市场份额超越传统GPU-hour推理；模型厂商（OpenAI/Anthropic）垂直整合——自研训练框架（Triton）+自研芯片（Trainium/TPU）+自家API，形成完整价值链。'
            },
            {
              title: 'MaaS生态：模型Hub与第三方推理',
              body: 'MaaS生态的核心是模型Hub（Model Hub）——模型发布、版本管理和API分发的统一平台。Hugging Face是最大的开源模型Hub（~500K模型，~5M月活用户），2026年推出HF Inference API（免费层+Pro层）和HF Dedicated（私有模型部署）。其他模型Hub：Replicate（面向创作者的模型部署平台，~100K模型）；GitHub Models（2025年GitHub推出的模型发现和测试平台）。第三方推理API（非模型厂商自营API）的差异化竞争点：模型选择广度（支持100+开源模型）；推理性能优化（专有推理引擎）；全球部署延迟（边缘节点70+ region）；企业级特性（审计日志/VPC部署/SOC2合规）。MaaS生态的另一个重要组成部分是API Gateway（API网关）——统一管理多个MaaS厂商的API keys、用量监控、成本控制和fallback策略。代表项目：Portkey（AI API Gateway）、MLflow AI Gateway、LiteLLM（开源MaaS API代理）。'
            }
          ],
          table: {
            title: '2026年MaaS厂商对比',
            headers: ['厂商', '旗舰模型', '定价(1M in/out)', '推理引擎', '特点', '主要客户群'],
            rows: [
              ['OpenAI', 'GPT-4.5/GPT-4o', '$5/$20', '自研Triton', '生态最大，API最稳定', '企业+开发者'],
              ['Anthropic', 'Claude Opus 4', '$8/$25', '自研', '长上下文(200K)，安全优先', '企业+Agent'],
              ['Google', 'Gemini 2.0/Gemma 3', '$3/$10', '自研+JAX', 'TPU集成，Vertex AI', 'GCP客户'],
              ['Together AI', 'Llama 4/DeepSeek V3', '$0.2/$0.5', 'vLLM/自研', '开源模型最全，边缘GPU', '开源社区+企业'],
              ['Groq', 'Llama 4/Mixtral', '$0.3/$1.0', 'LPU自研', '最快推理(<50ms TTFT)', '低延迟场景'],
              ['Fireworks AI', 'Llama 4/Qwen 2.5', '$0.15/$0.4', 'vLLM优化', '开源模型优化极好', '价格敏感客户'],
              ['DeepSeek', 'DeepSeek V3/R1', '¥0.5/¥2.0', '自研', '中国市场最佳', '中国客户']
            ]
          },
          tech: ['MaaS（Model-as-a-Service）：通过API提供模型推理，按token计费。', 'MaaS毛利率：高端模型~60-70%，开源模型~40-50%。', '推理token套利：GPU-hour成本买入，推理优化后token出售。', 'API Gateway：统一管理多MaaS厂商的API调用和成本。', 'Model Hub：模型发布、版本管理和API分发平台。', '垂直整合：模型厂商自研芯片+训练框架+API平台。', 'token经济学：API价格年降10x但用量涨20x，市场总规模持续增长。', 'TTFT（Time-to-First-Token，首token延迟）：衡量推理API响应速度的关键指标。'],
          companies: ['OpenAI', 'Anthropic', 'Google DeepMind', 'Together AI', 'Groq', 'Fireworks AI', 'DeepSeek', 'Hugging Face', 'Replicate'],
          upstream: ['GPU算力（H100/B200/TPU）', '推理引擎（vLLM/SGLang/TensorRT）', '模型权重', 'MaaS API Gateway'],
          downstream: ['AI应用开发者', 'AI Agent', '企业AI集成', '第三方AI平台'],
          drivers: ['MaaS收入增速是GPU-hour的3-5倍。', '开源模型API价格快速下降，推动AI应用需求爆发。', '模型厂商垂直整合强化竞争优势。'],
          market: ['2026年MaaS市场~$250-300亿，GPT-4系列占~40%。', '开源模型API市场份额从20%增长到35%（Together AI/Fireworks/Groq）。', '中国市场MaaS（DeepSeek/百度/阿里）快速追赶。'],
          risks: ['MaaS厂商依赖NVIDIA GPU供应，GPU缺口制约市场规模。', '开源模型API价格战压缩利润率。', '模型切换成本低，客户忠诚度依赖生态绑定。', 'AI安全和监管（欧盟AI Act）增加合规成本。']
        },
        {
          id: 'edge-inference',
          label: '边缘推理',
          kind: 'technology',
          x: 1480,
          y: 410,
          summary: '把AI推理推到靠近用户的边缘节点（移动设备/IoT/客户端），降低延迟和云成本。',
          article: [
            {
              title: '边缘推理的驱动力',
              body: '边缘推理（Edge Inference）是把AI推理从云端移到数据产生位置的架构范式。三大驱动力：延迟——实时应用（自动驾驶<10ms、AR/VR<20ms、语音交互<50ms）的延迟要求无法通过云端推理满足（即使是最快的云推理也有网络延迟~30-100ms）。隐私——数据不出设备（医疗影像、个人助理、摄像头视频流）避免传输敏感数据到云端。成本——推理成本从云端卸载到端侧，降低GPU-hour消耗。2026年边缘推理的设备生态：手机SoC（Apple A19/M系列、高通Snapdragon 8 Gen 4、联发科天玑9400都有NPU（Neural Processing Unit，神经网络处理器）单元，可运行~7B参数模型端侧）；PC（Intel Lunar Lake / AMD Strix Point的NPU+GPU可用于本地AI应用）；IoT和嵌入式（NVIDIA Jetson Orin/AGX、Google Coral、树莓派+AI加速）；车载芯片（NVIDIA Drive Thor、Qualcomm Snapdragon Ride Flex——tier1自动驾驶AI推理）。'
            },
            {
              title: '端侧模型部署技术',
              body: '在边缘设备上运行LLM需要极端的模型压缩和硬件适配技术。关键方法：量化（Quantization）——从FP16到INT4/INT2精度，模型大小降低4-8x。AWQ（Activation-aware Weight Quantization）和GPTQ（Post-Training Quantization）是主流量化算法，2026年INT2量化使7B模型仅需~3.5GB存储，可以在手机NPU上运行。蒸馏（Distillation）——大模型（teacher）训练小模型（student）模仿其行为，如Microsoft Phi-3/4系列（~3.8B参数但性能接近7B模型）和Google Gemma 2 2B。剪枝（Pruning）——移除不重要的神经元和attention head，减少模型计算量。知识蒸馏的edge专用模型家族：Apple OpenELM、Microsoft Phi-4-mini、Qualcomm AI Hub提供的端侧优化模型。部署工具：ONNX Runtime（微软，将模型转换为ONNX格式在边缘设备高效推理）；TensorFlow Lite / ML Kit（Google，Android边缘AI）；Core ML（Apple，iOS/macOS边缘AI）；ExecuTorch（Meta，PyTorch的边缘推理扩展，2025-2026年发布）。2026年边缘推理的软件栈趋于标准化：模型→量化→ONNX/TFLite/Core ML→NPU/GPU硬件执行。'
            },
            {
              title: '边缘-云协同推理架构',
              body: '纯边缘推理和纯云端推理都是极端方案，2026年的主流是边缘-云协同推理（Edge-Cloud Collaborative Inference）。架构策略：第一层分载（Layer-wise offloading）——模型前几层在设备推理，后几层在云端（利用带宽节省和传输压缩）。第二，token级分流（Token-level routing）——简单query在端侧小模型推理，复杂query路由到云端大模型（类似Apple Intelligence的做法——~3B端侧+~70B云端）。第三，Speculative Decoding in edge——端侧小模型做draft model（草稿模型），云端大模型做verification model（验证模型），端侧draft tokens以低带宽传云端验证（Groq + Apple合作项目）。第四，KV Cache共享——边缘设备把用戶私有KV Cache加密回传到云端，在multi-turn对话中避免重复计算。Apple Intelligence（2024年发布）是边缘-云协同推理的标杆产品——端侧运行~3B模型处理简单请求，复杂query（需要联网/知识/创造力）自动切换到云端私有推理（Apple自家服务器或ChatGPT集成）。'
            }
          ],
          table: {
            title: '2026年边缘推理设备对比',
            headers: ['设备类型', '代表芯片', 'NPU算力(TOPS)', '可运行模型', '典型应用'],
            rows: [
              ['旗舰手机', 'A19 Pro / Snapdragon 8 Gen 4', '45-60 TOPS', '~7B INT4', '语音助手/实时翻译/照片编辑'],
              ['PC/AI PC', 'Lunar Lake / Strix Point', '40-80 TOPS', '~7-13B INT4', '本地Copilot/代码辅助/文档摘要'],
              ['边缘服务器', 'Jetson Orin AGX', '200-275 TOPS', '~70B INT4', '零售/工厂/医疗边缘AI'],
              ['汽车', 'Drive Thor / Ride Flex', '1000+ TOPS', '多模型级联', '自动驾驶/座舱AI/语音'],
              ['IoT', 'NPU加速MCU', '1-10 TOPS', '<1B TFLite', '传感器过滤/关键词唤醒']
            ]
          },
          tech: ['量化（Quantization）：FP16→INT4/INT2降低模型大小4-8x。', 'AWQ（Activation-aware Weight Quantization，激活感知权重量化）：基于激活值分布的自适应量化。', 'GPTQ（Post-Training Quantization，训练后量化）：基于Hessian矩阵的量化方法。', '知识蒸馏（Distillation）：大模型指导小模型训练。', 'ONNX Runtime（Open Neural Network Exchange Runtime，开放神经网络交换运行时）：跨平台模型推理引擎。', 'ExecuTorch：PyTorch的边缘推理运行时，支持手机/IoT。', 'NPU（Neural Processing Unit，神经网络处理器）：专门加速神经网络计算的芯片。', 'Edge-Cloud协同推理：端侧小模型（快速+隐私）+云端大模型（复杂+知识）。'],
          companies: ['Apple', 'Qualcomm', 'NVIDIA (Jetson)', 'Microsoft (Phi)', 'Meta (ExecuTorch)', 'Google (Gemma)', 'Intel (Lunar Lake)', 'AMD (Ryzen AI)'],
          upstream: ['模型量化工具（AWQ/GPTQ）', '边缘推理引擎（ONNX/ExecuTorch）', 'NPU/GPU芯片', '模型蒸馏框架'],
          downstream: ['手机AI应用', 'AI PC', '智能汽车', 'IoT/AIoT设备'],
          drivers: ['AI应用场景从云端下沉到设备端。', 'Apple Intelligence和Microsoft Copilot推动AI PC/手机换机潮。', '隐私法规（GDPR/AI Act）要求数据不离开设备。'],
          market: ['边缘AI芯片2026年~$150亿，NPU成为手机/PC标配。', '端侧LLM（手机/PC）预计~5亿设备出货（含AI功能）。', '自动驾驶AI推理芯片~$50亿（NVIDIA Drive+Qualcomm Ride）。'],
          risks: ['端侧模型性能远达不到云端大模型，边缘-云协同增加架构复杂度。', 'NPU碎片化（Apple/高通/MTK/Intel/AMD各自为战），模型迁移成本高。', '端侧AI功能可能导致用户对手机/PC AI功能的期望管理不当。']
        },
        {
          id: 'observability',
          label: 'AI可观测性',
          kind: 'software',
          x: 1480,
          y: 700,
          summary: 'AI系统可观测性：GPU指标、推理质量监控、成本分析和root cause定位。',
          article: [
            {
              title: 'AI可观测性的四个维度',
              body: 'AI可观测性（AI Observability）是监控和诊断AI系统健康状态的体系化方法。与传统IT可观测性不同，AI系统需要监测GPU计算、模型行为和业务成本。四个核心维度：第一，GPU基础设施指标——GPU利用率（sm_utilization）、显存占用（memory_used/memory_total）、GPU温度/功耗、NVLink带宽利用率、NVLink错误计数。第二，推理服务质量——TTFT（Time-to-First-Token）、TPOT（Time-Per-Output-Token）、请求吞吐（tokens/sec/GPU）、请求排队长度、token限制（context长度溢出rate）。第三，模型质量指标——推理响应语义质量（通过LLM-as-a-Judge打分）、hallucination率（事实性错误比例）、toxicity（有害内容）和安全违规。第四，成本指标——每token成本（cost/token）、GPU-hour消耗、MaaS API支出、推理引擎缓存命中率。2026年AI可观测性工具已经分化为专门厂商：WhyLabs（AI数据监控）、Arize AI（ML可观测性）、Datadog/New Relic（AI基础设施监控，2025-2026年扩展AI监控）。'
            },
            {
              title: 'GPU推理的可观测性工具栈',
              body: 'GPU推理的可观测性需要从GPU硬件指标到推理引擎内部指标的全栈可观测。底层硬件指标：NVIDIA DCGM（Data Center GPU Manager，数据中心GPU管理器）——提供GPU利用率、显存、温度、功耗等基础指标，通过与Prometheus + Grafana集成暴露。推理引擎内部指标：vLLM/SGLang内置Prometheus metrics端点，暴露TTFT/TPOT/请求数/缓存命中率/批处理大小等推理特定指标。请求追踪（Tracing）：OpenTelemetry（CNCF开源可观测性框架）的AI扩展支持跨推理请求的分布式追踪——从用户请求→API Gateway→推理引擎→模型执行→响应返回的全链路追踪。2026年趋势是eBPF在GPU可观测性的应用——通过eBPF程序在内核层捕获GPU context切换和显存分配事件，提供比DCGM更细粒度的GPU可观测性（如per-process/per-container GPU利用率）。代表项目：NVIDIA DCGM Exporter + GPU Operator集成Prometheus监控；Arize AI的LLM Tracing集成OpenTelemetry；Datadog GPU Monitoring（基于DCGM+Agent扩展）。'
            },
            {
              title: 'AI推理成本观测与优化',
              body: '推理成本可观测性是AI平台运营效率的关键。成本归因（Cost Attribution）——把GPU-hour/token成本映射到具体客户/模型/API endpoint/query类型。成本归因的技术挑战：GPU共享（一个GPU服务多个模型和客户）时如何准确分摊成本——按显存使用比例分摊（fair-share）、按token处理量比例分摊（proportional-to-tokens）、按GPU时间片比例分摊（proportional-to-time）。成本分析工具：Vantage/FinOps（云成本管理平台，2026年扩展AI推理成本分析）；AWS Cost Explorer / GCP Billing的GPU实例成本分析定制；CloudZero（按unit economics的云成本分析）。成本优化建议：通过缓存策略减少recomputation（KV Cache/Semantic Cache命中率）、推理引擎优化（batching/量化）、GPU实例选择（按需vs预留/spot）和region选择（GPU价格不同region差异30-50%）。可观测性驱动成本优化的闭环：监控成本指标→分析成本异常→根因定位→执行优化策略→验证成本改善。'
            }
          ],
          table: {
            title: 'AI可观测性工具对比',
            headers: ['工具', '类型', '核心能力', 'GPU监控', '推理质量', '成本分析', '部署方式'],
            rows: [
              ['Datadog AI', '全栈监控', 'GPU+APM+Logs', 'DCGM集成', 'LLM Tracking (新)', 'FinOps集成', 'SaaS'],
              ['New Relic AI', '全栈监控', 'GPU+APM+Tracing', 'DCGM Exporter', 'AI监控(2026新)', '成本报告', 'SaaS'],
              ['Arize AI', 'ML可观测', '数据漂移+质量', 'GPU集成（次）', 'LLM Tracing (最佳)', '基础', 'SaaS'],
              ['WhyLabs', 'AI监控', '数据+模型监控', '无GPU', 'LLM质量监控', '无', 'SaaS'],
              ['Prometheus+Grafana', '开源监控', 'DCGM+自定义指标', '最佳（DCGM Exporter）', '需自行配置', '需自行配置', '自托管'],
              ['Helicone', 'LLM可观测', 'LLM成本+延迟', '无', 'LLM API监控', '最佳（MaaS成本）', 'SaaS/开源']
            ]
          },
          tech: ['DCGM（Data Center GPU Manager）：NVIDIA GPU基础监控框架。', 'TTFT（Time-to-First-Token）：首token延迟，衡量推理响应速度的核心指标。', 'TPOT（Time-Per-Output-Token）：每输出token延迟，衡量推理流畅度。', 'LLM-as-a-Judge：用大模型评估大模型输出质量。', 'OpenTelemetry（CNCF开源可观测框架）：分布式追踪、指标、日志统一标准。', 'eBPF（Extended Berkeley Packet Filter）：Linux内核的可编程观测能力扩展。', 'FinOps（云财务运营）：云成本管理和优化实践，扩展到AI推理成本。', 'Cost Attribution：GPU推理成本映射到具体客户/模型/query。'],
          companies: ['Datadog', 'New Relic', 'Arize AI', 'WhyLabs', 'Helicone', 'Grafana Labs', 'NVIDIA (DCGM)'],
          upstream: ['GPU DCGM指标', '推理引擎metrics（vLLM/SGLang）', 'OpenTelemetry SDK', 'Kubernetes/Prometheus'],
          downstream: ['AI平台运营团队', 'AI成本优化', 'SLA治理', 'AI系统可靠性'],
          drivers: ['AI推理大规模生产部署后，可观测性需求井喷。', 'GPU成本占比高，成本归因和优化是刚需。', 'AI安全合规要求模型行为可审计和监控。'],
          market: ['AI可观测性2026年市场~$15亿，年增长>60%。', 'Datadog和New Relic的平台优势+AI原生监控初创公司差异化竞争。', '开源方案（Prometheus+Grafana+OpenTelemetry）在技术驱动团队中占优。'],
          risks: ['AI可观测性标准尚未统一（相比传统APM的成熟度）。', 'LLM输出质量评估（LLM-as-a-Judge）可能引入bias。', 'GPU指标（DCGM）和推理引擎指标（vLLM）的集成和维护成本高。']
        },
        {
          id: 'ai-cloud-future',
          label: 'AI云未来展望',
          kind: 'demand',
          x: 1940,
          y: 410,
          summary: '从GPU云到AI云：模型路由、Agent原生云和算力市场化的未来趋势。',
          article: [
            {
              title: '从GPU云到AI云的范式转型',
              body: '2026-2028年AI基础设施正在经历从"GPU云"到"AI云"的范式转型。GPU云是卖GPU实例（IaaS），客户自建模型。AI云是卖AI能力（PaaS/SaaS），客户只需定义AI应用的目标。AI云的核心能力包括：模型路由（Model Router）——自动选择最合适的模型（成本/质量/延迟tradeoff）处理每个请求。2026年已有初创公司（如OpenRouter、Portkey）提供模型路由层，让客户一个API接入100+模型。Agent原生云——不是简单的模型API，而是托管AI Agent的完整运行时：包含工具调用、多step推理、记忆管理、知识库、安全护栏和可观测性。Agent云的代表公司：LangGraph Cloud（LangChain商业产品）、Fixie AI、AutoGPT Cloud。算力市场化——GPU不是稀缺资源而是商品化的"推理水龙头"，用户关心的是每token成本，而不是用了多少GPU。'
            },
            {
              title: 'Model Router：智能模型选择层',
              body: 'Model Router（模型路由器）是AI云的核心控制平面——在用户请求到达时自动选择最合适的模型执行。路由策略基于多维度决策：请求复杂度（简单总结用小型开源模型，复杂推理用Claude Opus 4或GPT-4.5）；成本预算（用户设置每query成本上限）；延迟SLA（实时场景路由到Groq或低延迟模型，离线批处理路由到成本最优模型）；内容策略（敏感内容路由到安全经过特调的模型）。Model Router的工程实现：基于query embedding的语义分类（快速判断query类型），结合request meta信息（用户历史偏好、当前负载、可用模型列表）做强化学习驱动的路由决策。2026年主流Model Router方案：OpenRouter（开源+Cloud模型路由+统一API）；Portkey（AI API Gateway + 模型路由+fallback策略）；LangChain LangServe（Agent框架+模型路由内置）。Model Router的商业价值：通过降级模型（从Claude Opus 4到Llama 4 70B）降低50-80% API成本，同时保持用户满意度。'
            },
            {
              title: 'Agent原生云：下一代AI平台',
              body: 'Agent原生云（Agent-Native Cloud）是AI云的终极形态——不是租GPU或调用模型API，而是托管和运行AI Agent的完整平台。Agent云的核心组件：Agent Runtime——AI Agent执行引擎，管理多step推理、工具调用（function calling）、内存（short-term + long-term context）和错误恢复。Agent Hub——发现、部署和版本管理Agent的注册中心。Agent Security——Agent行为安全监控、权限管理（最小权限原则）、审计日志和沙箱执行。Agent Economy——Agent间协作、任务外包和代币激励机制。2026年Agent云处于早期阶段：OpenAI推出Agent API（Assistants API升级版）；LangGraph Cloud是最成熟的第三方Agent托管平台（支持LangGraph/LangChain Agent的云部署）；Fixie AI（Cisco孵化）专注于企业Agent的合规和安全；AutoGPT Cloud把自主Agent（AutoGPT）作为托管服务提供。Agent云的挑战：可靠性——复杂多步Agent的失败率（multi-step reliability）仍在10-30%；安全性——Agent tool misuse的后门；成本——Agent推理通常需要10-100x更多token（因为多步推理和平行探索）。'
            }
          ],
          table: {
            title: 'AI云发展的三个阶段',
            headers: ['阶段', '模式', '代表', '客户购买', '毛利率', '成熟度'],
            rows: [
              ['1. GPU云 (2022-2025)', 'IaaS - GPU实例', 'AWS/CoreWeave/Lambda', 'GPU-hour', '30-40%', '成熟'],
              ['2. MaaS (2024-2027)', 'PaaS - 模型API', 'OpenAI/Together AI/Anthropic', 'token（输入+输出）', '50-70%', '快速成长'],
              ['3. AI云 (2026-2029)', 'SaaS - AI Agent', 'LangGraph Cloud/OpenAI Agent', '每次Agent执行/任务', '60-80%', '早期'],
              ['', 'AI云子层: Model Router', 'OpenRouter/Portkey', '每次路由/query', '40-50%', '早期'],
              ['', 'AI云子层: Agent Security', 'Fixie AI/Guardrails AI', '每月订阅+任务', '70-80%', '种子期']
            ]
          },
          tech: ['Model Router：基于query语义和cost/latency/quality约束的智能模型选择。', 'Agent Runtime：AI Agent执行引擎，管理多步推理和工具调用。', 'Agent原生云：托管Agent的完整平台，包含安全、监控和经济层。', '算力市场化：GPU商品化，用户关心tok/s/$而非GPU规格。', 'GPU云→MaaS→AI云：AI基础设施的三大范式。', 'Multi-step reliability：多步推理Agent的端到端成功率。', 'Agent-to-Agent协作：Agent之间自动发现、委派和协作的协议。', 'MaaS（Model-as-a-Service，模型即服务）：用模型API按token计费的推理服务。', 'IaaS（Infrastructure-as-a-Service，基础设施即服务）：以GPU实例形式提供算力的云服务。'],
          companies: ['OpenAI', 'Anthropic', 'LangChain (LangGraph Cloud)', 'Fixie AI', 'OpenRouter', 'Portkey', 'CoreWeave', 'NVIDIA'],
          upstream: ['MaaS模型API', 'GPU算力', 'Agent框架（LangChain/LangGraph）', '模型路由器'],
          downstream: ['AI Agent应用', '企业AI自动化', 'AI SaaS产品', '个人AI助理'],
          drivers: ['从API经济到Agent经济的价值转移。', '推理成本下降使Agent经济性可行。', '模型路由和Agent编排技术成熟。'],
          market: ['AI云2026年市场~$300亿，到2028年预计~$1000亿。', 'Agent云市场2026年~$20亿（早期），2028年预计~$200亿。', 'Model Router赛道2026年~$3亿，年增长>100%。'],
          risks: ['AI云高度依赖底层模型厂商，模型API定价/可用性变化影响整个栈。', 'Agent可靠性（~80-90%）还需要提升到99%+才能替代关键业务流程。', 'Agent安全性——恶意tool use和prompt injection攻击的高风险。', 'AI云赛道拥挤、差异化难，可能陷入价格战。']
        }
      ],
      edges: [
        ['hyperscaler', 'gpu-native-cloud'],
        ['gpu-native-cloud', 'vllm-engine'],
        ['vllm-engine', 'scheduling-orch'],
        ['scheduling-orch', 'inference-economics'],
        ['inference-economics', 'pytorch-jax'],
        ['pytorch-jax', 'mlops'],
        ['mlops', 'vectordb-rag'],
        ['vectordb-rag', 'model-serving'],
        ['model-serving', 'caching-cdn'],
        ['caching-cdn', 'multi-tenant'],
        ['multi-tenant', 'openai-api'],
        ['openai-api', 'edge-inference'],
        ['edge-inference', 'observability'],
        ['observability', 'ai-cloud-future']
      ]
    },
    'l7-model': {
      title: 'L7 AI大模型与应用全景图',
      subtitle: '从闭源前沿模型、开源生态、Agent框架、多模态生成到行业应用、安全对齐和评估基准的完整价值链',
      thesis: '2026年是Agent时代的元年。GPT-5.5(Terminal-Bench 82.7%)和Claude Opus 4.7(LMSYS包揽前四)的自主规划+工具调用能力标志AI从对话工具进化为任务执行体。开源生态(DeepSeek V4/Kimi K2.6/Qwen3.6)将中美差距压缩至3-6个月。多模态(视频/图像/语音)和行业应用(编程/金融/医疗)正在重塑软件和知识工作。',
      color: '#ffd700',
      width: 2350,
      height: 2100,
      lanes: ['前沿闭源模型', '开源模型生态', 'Agent与多模态', '应用与治理'],
      nodes: [
        {
          id: 'gpt55',
          label: 'GPT-5.5',
          kind: 'product',
          x: 100,
          y: 120,
          summary: 'OpenAI最新旗舰大模型，在Terminal-Bench上达到82.7%的顶级Agent能力评分，支持超长上下文窗口与复杂多步骤推理。',
          article: [
            {
              title: 'Agent能力突破',
              body: 'GPT-5.5在Terminal-Bench上取得82.7%，远超GPT-4的34.1%和GPT-4.5的62.3%。核心突破在于自主规划、工具调用和错误恢复——模型能自主分解复杂任务、同时调用多种工具(文件操作、代码执行、网络搜索、数据库查询)，失败时自动重试并调整策略。Agentic-RL(自主代理强化学习)让模型在模拟环境中进行数百万次自主任务尝试，学会有效规划和故障恢复。支持同时定义1000+工具，基于语义自动选择最合适的工具完成每个子任务。'
            },
            {
              title: '推理与上下文能力',
              body: 'GPT-5.5支持200万token(约150万英文单词)上下文窗口，能处理超长文本、百万行代码库和全年企业文档。推理在数学、编程和科学领域达专家级：GPQA(研究生级物理问答)92.3%，MATH(数学竞赛)95.1%，HumanEval(Python编程)93.7%。CoT-SC(思维链自一致性)生成多条推理路径后投票选最一致答案，复杂推理正确率提升5-10%。Structured Outputs(结构化输出)强制模型输出符合JSON Schema的数据。FP8量化+FlashAttention-3使推理速度较GPT-4提升约4倍。'
            },
            {
              title: 'API生态与定价策略',
              body: 'GPT-5.5通过OpenAI API以MaaS(Model-as-a-Service)形式提供，定价每百万输入token $5、每百万输出token $20(较GPT-4的$30/$60降80-90%)。OpenAI 2026年API年化收入超$100亿，GPT-5.5贡献约40%。API支持Prompt Caching(前缀自动缓存降50%输入费)、Batch API(24小时完成享50%折扣)、模型自动路由。生态覆盖LangChain、LlamaIndex、Vercel AI SDK等主流框架。GPT-5.5的API毛利率65-75%，推理引擎优化使每token成本较GPT-4降低约85%。'
            }
          ],
          table: {
            title: 'GPT系列关键指标演变',
            headers: ['指标', 'GPT-4 (2023)', 'GPT-4.5 (2025)', 'GPT-5.5 (2026)', '提升'],
            rows: [
              ['Terminal-Bench (Agent)', '34.1%', '62.3%', '82.7%', '+48.6pp'],
              ['GPQA (研究生科学)', '68.5%', '81.2%', '92.3%', '+23.8pp'],
              ['MATH (数学竞赛)', '72.3%', '88.7%', '95.1%', '+22.8pp'],
              ['HumanEval (编程)', '81.0%', '90.5%', '93.7%', '+12.7pp'],
              ['上下文窗口', '32K tokens', '128K tokens', '2M tokens', '62.5x'],
              ['API输出定价(/1M tok)', '$60', '$25', '$20', '-67%']
            ]
          },
          tech: ['Transformer(变换器架构)：GPT-5.5基于Decoder-only Transformer，通过Self-Attention(自注意力机制)处理序列依赖关系，是GPT系列的架构基础。', 'MoE(Mixture-of-Experts，混合专家模型)：分解为多个"专家"子网络，每次推理只激活部分专家(总计约5T参数，激活约500B)，保持大容量同时降低计算成本约10x。', 'RLHF(Reinforcement Learning from Human Feedback，基于人类反馈的强化学习)：通过人类偏好训练奖励模型，再用PPO(近端策略优化)微调语言模型，使输出更符合人类价值观。', 'Agentic-RL(自主代理强化学习)：让模型在模拟环境中通过百万次试错学习工具调用和任务规划，是GPT-5.5 Agent能力跨越的核心技术。', 'Tool-Use/Function Calling(工具调用/函数调用)：模型可调用外部API执行操作(代码执行、网络搜索、数据库查询)，支持并行多工具调用。', 'Structured Outputs(结构化输出/JSON Schema约束)：强制模型输出匹配预定义JSON Schema的数据格式，保证类型安全和解析可靠性。', 'Prompt Caching(提示缓存)：自动缓存相同system prompt前缀的KV Cache，降低50%输入token费用和减少TTFT 50-80%。', 'CoT-SC(思维链自一致性)：生成多条推理路径后投票选最一致答案，提升复杂推理准确率5-10%。', 'MaaS(Model-as-a-Service，模型即服务)：以API形式按token计费的模型推理商业模式，毛利率60-75%，是AI云PaaS层核心收入引擎。'],
          companies: ['OpenAI (GPT-5.5开发者，最新估值$8520亿，微软累计投资$130亿+，全球AI龙头)', 'Microsoft (OpenAI最大投资方，独家云平台Azure提供者，全线Copilot产品集成GPT-5.5)']
        },
        {
          id: 'claude47',
          label: 'Claude Opus 4.7',
          kind: 'product',
          x: 100,
          y: 410,
          summary: 'Anthropic最新旗舰大模型，在LMSYS Chatbot Arena排行榜包揽前四名，以卓越的代码生成和长文档理解能力著称。',
          article: [
            {
              title: 'LMSYS Arena统治力与安全优势',
              body: 'Claude Opus 4.7在LMSYS Chatbot Arena中包揽Elo评分前四名，是首个实现此成就的模型系列。其领先地位来自代码生成(在SWE-bench Verified上67.3%)、数学推理(MATH 96.2%)和多轮对话的综合优势。Constitutional AI(宪法式AI，Anthropic自研对齐方法)使其在保持高性能的同时维持严格的安全标准——通过一组预先定义的"宪法原则"(如有益、诚实、无害)指导模型行为，而非仅依赖RLHF人工反馈。Claude Opus 4.7在安全性评估中拒绝有害请求的比例达98.5%，同时保持高帮助性。'
            },
            {
              title: '代码与软件工程能力',
              body: 'Claude Opus 4.7在SWE-bench(软件工程基准)上取得67.3%，在HumanEval(Python编程)上96.8%，在CodeContests(竞赛编程)上58.2%。模型支持100万token上下文窗口，能处理完整的代码库分析和重构——包括跨文件的依赖分析、API接口匹配、类型推导和测试生成。MCP(Model Context Protocol，模型上下文协议)让Claude可以直接连接开发环境(GitHub、Git、文件系统)，实现"终端即编辑器"的深度代码交互。Claude Code(Anthropic推出的AI编程Agent)基于此模型，支持自主完成PR创建、代码审查和Bug修复。'
            },
            {
              title: 'Agent能力与工程化部署',
              body: 'Claude Opus 4.7在Agent能力上与GPT-5.5形成双雄格局。Tool-Use(工具调用)支持同时调用200+工具，每次推理可生成多个并行函数调用。Claude API定价每百万输入token $8、每百万输出token $25，略高于GPT-5.5但安全性和可解释性更优。Anthropic推出Claude Enterprise Plan(企业版，$100/用户/月)和Claude Max(个人版，$100/月)，后者的推理配额是Pro版的10x。2026年Anthropic年化收入约$40亿，API收入占60%，企业订阅占30%。Anthropic与AWS深度合作(AWS Bedrock独家托管)，同时与Google达成$30亿投资协议使用TPU训练下一代模型。'
            }
          ],
          table: {
            title: 'Claude系列关键指标演变',
            headers: ['指标', 'Claude 3.5 Opus (2024)', 'Claude Opus 4 (2025)', 'Claude Opus 4.7 (2026)', '提升'],
            rows: [
              ['LMSYS Arena Elo', '1350', '1450', '1520(包揽前4)', '+170'],
              ['SWE-bench Verified', '38.2%', '52.6%', '67.3%', '+29.1pp'],
              ['MATH (数学竞赛)', '78.5%', '91.3%', '96.2%', '+17.7pp'],
              ['HumanEval (编程)', '84.2%', '93.8%', '96.8%', '+12.6pp'],
              ['上下文窗口', '200K tokens', '500K tokens', '1M tokens', '5x'],
              ['API输出定价(/1M tok)', '$30', '$25', '$25', '-17%']
            ]
          },
          tech: ['Constitutional AI(宪法式AI)：Anthropic自研对齐方法，通过一组预先定义的宪法原则指导模型行为，减少对大量人工标注的依赖，使模型既安全又有帮助。', 'RLHF(Reinforcement Learning from Human Feedback，基于人类反馈的强化学习)：通过人类偏好训练奖励模型，再用PPO微调，使Claude的输出更符合人类预期。', 'Tool-Use/Function Calling(工具调用)：Claude可调用外部API和函数，支持200+工具同时定义和并行调用，是Agent能力的核心。', 'MCP(Model Context Protocol，模型上下文协议)：Anthropic开源的AI模型与外部工具/数据源的标准化连接协议，使模型可访问文件系统、GitHub、数据库等。', 'Long-Context(长上下文)：Claude Opus 4.7支持1M token上下文窗口(约75万英文单词)，能处理超长文档和大型代码库。', 'Interpretability(可解释性)：Anthropic在神经元级可解释性研究上领先，已发布多项关于模型内部机制的研究成果。', 'SWE-bench(Software Engineering Benchmark，软件工程基准)：评估模型在真实GitHub Issue修复上的端到端能力，是目前最重要的AI编程基准。', 'LMSYS Chatbot Arena：基于人类偏好的模型对战式评测平台，通过Elo评分系统排名模型对话质量。'],
          companies: ['Anthropic (Claude Opus 4.7开发者，成立$60亿估值，注重AI安全与可解释性，Google投资$30亿+)', 'AWS (Anthropic的战略云伙伴，Amazon Bedrock独家托管Claude，提供Trainium芯片用于训练)']
        },
        {
          id: 'gemini31',
          label: 'Gemini 3.1 Pro',
          kind: 'product',
          x: 100,
          y: 700,
          summary: 'Google DeepMind最新旗舰大模型，深度融合Google搜索与多模态能力，在长上下文和多语言任务上表现突出。',
          article: [
            {
              title: '多模态原生能力',
              body: 'Gemini 3.1 Pro原生支持文本、图像、音频、视频和代码的统一理解与生成，无需独立的分量模型。在MMMU上达91.5%，Video-MME上达87.3%，均领先于GPT-5.5的多模态能力。Gemini的独特优势在于端到端训练在所有模态上，模型可以直接从视频流理解时序动态、从音频提取说话人情感、从PDF解析图表数据。'
            },
            {
              title: '搜索集成与长上下文',
              body: 'Gemini 3.1 Pro深度集成Google搜索(Search Grounding)，在实时问答和事实核查上有独特优势。支持200万token上下文窗口。在MMLU-Pro上达93.8%，BIG-Bench Hard上达87.1%。Gemini完全在Google TPU v5p集群(8192芯片)上训练，是唯一完全自研芯片训练的前沿模型。'
            },
            {
              title: 'Vertex AI生态与企业部署',
              body: 'Gemini 3.1 Pro通过Google Vertex AI平台提供企业级部署，定价每百万输入token $3、每百万输出token $10。Vertex AI提供模型监控、数据治理、VPC-SC和CMEK等企业特性。Gemini原生集成Gmail、Google Docs和Sheets。Google的战略是"AI + Search + Cloud"三位一体。'
            }
          ],
          table: {
            title: 'Gemini系列关键指标',
            headers: ['指标', 'Gemini 1.5 Pro', 'Gemini 2.0 Pro', 'Gemini 3.1 Pro', '提升'],
            rows: [
              ['MMMU (多模态)', '62.3%', '78.5%', '91.5%', '+29.2pp'],
              ['MMLU-Pro (语言)', '78.4%', '87.6%', '93.8%', '+15.4pp'],
              ['BIG-Bench Hard', '72.1%', '81.2%', '87.1%', '+15.0pp'],
              ['上下文窗口', '128K tokens', '500K tokens', '2M tokens', '15.6x'],
              ['视频理解', '30分钟视频', '60分钟视频', '120分钟视频', '4x'],
              ['API输出定价(/1M tok)', '$15', '$10', '$10', '-33%']
            ]
          },
          tech: ['MultiModal(多模态)：Gemini原生支持文本+图像+音频+视频的统一理解，是唯一完全端到端训练的多模态模型，不需要独立视觉编码器。', 'Search Grounding(搜索接地)：模型自动调用Google搜索获取最新信息并引用来源，降低hallucination率约40%。', 'TPU v5p(张量处理单元第5代)：Google自研AI训练芯片，Gemini 3.1 Pro在8192芯片TPU集群上训练。', 'MoE(Mixture-of-Experts，混合专家模型)：Gemini 3.1 Pro采用MoE架构，总计约3T参数，每次推理激活约400B。', 'Long-Context(长上下文)：2M token上下文窗口，可一次性处理整本英文书籍(约1500页)。', 'Vertex AI(Google AI开发平台)：Gemini模型的企业级部署、监控、安全全托管平台。', 'MMLU-Pro(Massive Multitask Language Understanding，大规模多任务语言理解)：衡量模型在57个学科上的知识推理能力。', 'VPC-SC(Virtual Private Cloud Service Controls，虚拟私有云服务控制)：Google Cloud的企业数据安全边界控制。'],
          companies: ['Google DeepMind (Gemini 3.1开发者，DeepMind与Google Brain合并后的统一AI团队，全球AI研究顶尖力量)', 'Google (母公司，搜索/Workspace/Cloud全产品线集成Gemini，AI驱动商业化)']
        },
        {
          id: 'dsv4',
          label: 'DeepSeek V4',
          kind: 'product',
          x: 560,
          y: 120,
          summary: 'DeepSeek最新一代开源大模型，在多项基准测试中与闭源模型竞争，以超低训练成本和开源策略引发行业震动。',
          article: [
            {
              title: '开源突破与成本效率',
              body: 'DeepSeek V4训练成本仅约$500万美金(约为GPT-5.5的5%)，用2048块H100训练30天完成，震撼AI行业。MMLU上89.2%，HumanEval上92.1%，MATH上94.5%——在关键基准上达到或接近GPT-5.5和Claude Opus 4.7的水平。DeepSeek V4证明算法创新(MoE+Multi-Token Prediction)比算力堆叠更具经济价值。'
            },
            {
              title: '技术架构创新',
              body: 'DeepSeek V4采用MoE(Mixture-of-Experts)架构，总计约1.5T参数，每次推理激活约150B。核心创新：Multi-Token Prediction(多token预测)——同时预测未来N个而非仅下一个token，提升训练效率3x；DeepSeekMoE——细粒度专家分配；Auxiliary-Loss-Free Load Balancing(无辅助损失负载均衡)。模型支持128K上下文窗口，使用FP8混合精度训练。'
            },
            {
              title: '开源策略与市场影响',
              body: 'DeepSeek V4采用Apache 2.0协议开源，Hugging Face下载超500万次。蒸馏版(8B/67B)可在消费级GPU上运行。API定价每百万输入token ¥0.5、每百万输出token ¥2.0(约$0.07/$0.28)，仅为GPT-5.5的1/70。'
            }
          ],
          table: {
            title: 'DeepSeek系列对标闭源模型',
            headers: ['基准', 'DeepSeek V2', 'DeepSeek V3', 'DeepSeek V4', 'GPT-5.5(对照)'],
            rows: [
              ['MMLU (知识)', '72.3%', '84.6%', '89.2%', '91.5%'],
              ['HumanEval (编程)', '73.5%', '85.2%', '92.1%', '93.7%'],
              ['MATH (数学)', '68.1%', '82.5%', '94.5%', '95.1%'],
              ['训练成本($M)', '$2M', '$5M', '$5M', '$100M+'],
              ['参数总量(激活)', '1T(120B)', '1.2T(130B)', '1.5T(150B)', '5T(500B)'],
              ['开源协议', 'Apache 2.0', 'Apache 2.0', 'Apache 2.0', '闭源']
            ]
          },
          tech: ['MoE(Mixture-of-Experts，混合专家模型)：DeepSeek V4采用MoE架构，总计1.5T参数每次推理激活150B，通过细粒度专家分配提高参数效率。', 'Multi-Token Prediction(多token预测)：同时预测未来多个而非仅下一个token，提升训练效率约3倍，是DeepSeek V4的核心创新。', 'FP8混合精度训练：使用FP8(8位浮点)精度进行前向和反向传播，计算量较FP16减半，显存占用降低约40%。', 'Auxiliary-Loss-Free Load Balancing(无辅助损失负载均衡)：避免MoE训练中部分专家过载的负载均衡算法，提高训练稳定性。', 'Apache 2.0协议：宽松开源许可，允许商业使用和修改，是开源生态中最受欢迎的许可证之一。', 'Open-Weight(开放权重)：模型权重公开可下载，用户可自建基础设施部署，无需依赖API。', 'Distillation(蒸馏)：将大模型知识压缩到小模型(8B/67B参数)，在消费级GPU和手机上运行。'],
          companies: ['DeepSeek (深度求索，中国AI startup，以低成本高效训练引发全球关注，中美AI博弈关键力量)', 'High-Flyer (幻方量化，DeepSeek母公司，中国顶级量化对冲基金，提供算力和资金支持)']
        },
        {
          id: 'k26',
          label: 'Kimi K2.6',
          kind: 'product',
          x: 560,
          y: 410,
          summary: 'Moonshot AI最新大模型，以超长上下文处理能力著称，在中文场景和对话体验上具有独特优势。',
          article: [
            {
              title: '超长上下文创新',
              body: 'Kimi K2.6支持高达1000万token的超长上下文窗口，是业内上下文能力最强的模型之一。在Needle-in-a-Haystack(大海捞针测试)中，从1000万token中检索特定信息准确率达99.2%。在完整的大型代码库(如Linux内核源码)、长篇学术著作和多数据源业务分析中保持一致的推理质量，有效缓解"lost in the middle"(中间丢失)问题。采用MoE架构总计约1T参数，每次推理激活约200B。'
            },
            {
              title: '中文优化与文化理解',
              body: 'Kimi K2.6在C-Eval(中文全面评估)上达91.5%，CMMLU(中文多任务语言理解)上达89.7%，领先于所有非中国模型。模型能理解中文古诗词意象和文言文语法，生成符合中文习惯的自然文本。Moonshot AI的DAU超2000万，Kimi是中国MAU最大的AI原生应用之一(约5000万)。'
            },
            {
              title: '产品策略与商业模式',
              body: 'Kimi采用"免费+会员"模式：免费用户每日100万token限额(行业最高)，会员$15/月支持500万token。API定价每百万输入token ¥1、每百万输出token ¥4(约$0.14/$0.55)。Moonshot AI 2026年估值超$50亿，投资方包括阿里、红杉和腾讯。Kimi支持"文件即对话"——用户可直接上传整个文件夹(最多50个文件同时分析)。'
            }
          ],
          table: {
            title: 'Kimi K2.6 vs 其他长上下文模型',
            headers: ['能力', 'Kimi K2.6', 'GPT-5.5', 'Claude 4.7', 'Gemini 3.1'],
            rows: [
              ['最大上下文', '1000万token', '200万token', '100万token', '200万token'],
              ['Needle-in-Haystack', '99.2%', '97.8%', '98.1%', '97.5%'],
              ['C-Eval (中文)', '91.5%', '79.3%', '78.6%', '83.2%'],
              ['CMMLU (中文)', '89.7%', '76.8%', '75.9%', '81.5%'],
              ['API定价(1M出)', '¥4($0.55)', '$20', '$25', '$10']
            ]
          },
          tech: ['Long-Context(长上下文)：Kimi K2.6支持1000万token上下文窗口，通过Ring Attention(环注意力)和Context Parallelism(上下文并行)实现线性扩展。', 'Needle-in-a-Haystack(大海捞针测试)：在超长上下文中精确检索特定信息的评估方法，Kimi K2.6达99.2%准确率。', 'Lost-in-the-Middle(中间丢失现象)：长上下文模型中注意力退化问题——模型倾向记忆开头和结尾而忽略中间内容，Kimi通过Ring Attention缓解。', 'C-Eval(Chinese Comprehensive Evaluation，中文全面评估)：涵盖52个学科的中文AI能力评估基准。', 'CMMLU(Chinese MMLU，中文多任务语言理解)：中文版大规模多任务语言理解评估。', 'MoE(Mixture-of-Experts)：Kimi K2.6采用MoE架构，总计约1T参数每次推理激活200B。', 'RLHF(基于人类反馈的强化学习)：Kimi通过大量中文偏好数据进行RLHF训练，使对话更符合中文用户期望。'],
          companies: ['Moonshot AI (月之暗面，Kimi开发者，估值$50亿+，阿里/红杉/腾讯投资，中国AI应用DAU第一梯队)']
        },
        {
          id: 'opensource-eco',
          label: '开源模型生态',
          kind: 'ecosystem',
          x: 560,
          y: 700,
          summary: '以Qwen3.6、Llama 5、Mistral Large等为代表的全球开源模型生态，通过社区协作推动AI民主化，将中美差距压缩至3-6个月。',
          article: [
            {
              title: '全球开源模型生态格局',
              body: '2026年开源模型生态蓬勃发展。阿里Qwen3.6(700B参数)在MMLU上达89.8%和MATH上93.1%，接近闭源模型。Meta Llama 5(800B参数)衍生微调版本超10000个。Mistral Large(600B参数)在欧洲领先。开源将中美AI差距压缩至3-6个月。'
            },
            {
              title: '开源模型经济与商业模式',
              body: '开源模型商业生态：模型厂商开源获取影响力，再通过云API(MaaS)商业化。Together AI和Fireworks AI提供开源模型推理API。LoRA/QLoRA使企业低成本微调。2026年开源模型API市场约$80亿(占MaaS总市场35%)。Hugging Face托管超100万模型和30万数据集。'
            },
            {
              title: '开源生态关键组件链',
              body: '完整链条：权重发布(Hugging Face)→量化(AWQ/GPTQ/GGUF)→推理部署(vLLM/SGLang/llama.cpp)→微调(LoRA/QLoRA/Unsloth)→Agent集成(LangChain/LlamaIndex)。llama.cpp使CPU和边缘运行成为可能。QLoRA使7B模型微调仅需16GB显存(RTX 4060)。2026年开源MoE占比超30%。'
            }
          ],
          table: {
            title: '2026年主要开源模型对比',
            headers: ['模型', '开发者', '参数(激活)', 'MMLU', 'MATH', '上下文', '特色'],
            rows: [
              ['Qwen3.6', '阿里', '700B(200B)', '89.8%', '93.1%', '256K', '多语言最强'],
              ['Llama 5', 'Meta', '800B(250B)', '90.2%', '92.5%', '128K', '生态最丰富'],
              ['Mistral Large', 'Mistral AI', '600B(180B)', '88.5%', '90.8%', '256K', '欧洲数据主权'],
              ['DeepSeek V4', 'DeepSeek', '1.5T(150B)', '89.2%', '94.5%', '128K', '成本效率最高'],
              ['Gemma 3', 'Google', '500B(150B)', '87.6%', '89.2%', '128K', 'TPU生态']
            ]
          },
          tech: ['Open-Weight(开放权重)：模型权重公开可下载和商用，是开源AI的核心形态。', 'Hugging Face Model Hub：全球最大开源模型托管平台，超100万模型，是开源AI核心基础设施。', 'LoRA(Low-Rank Adaptation，低秩适配)：冻结原始权重插入小型适配矩阵，显存需求减少95%。', 'QLoRA(Quantized Low-Rank Adaptation，量化低秩适配)：LoRA+4bit量化，7B模型微调仅需16GB显存。', 'AWQ(Activation-aware Weight Quantization，激活感知权重量化)：基于激活值分布的自适应量化方法。', 'GGUF(GPT-Generated Unified Format)：llama.cpp使用的CPU推理模型格式，支持边缘设备部署。', 'llama.cpp：C/C++实现的轻量级LLM推理引擎，支持CPU和GPU混合推理，边缘部署核心方案。'],
          companies: ['Alibaba (Qwen3.6开发者，中国云计算龙头，通义千问开源系列全球影响力最大)', 'Meta (Llama 5开发者，开源AI最大推动者，衍生模型超10万)', 'Mistral AI (法国AI龙头，估值$60亿，欧洲AI自主化旗帜)', 'Hugging Face (全球最大AI模型托管平台，估值$45亿，开源AI核心枢纽)']
        },
        {
          id: 'agent-framework',
          label: 'Agent框架',
          kind: 'technology',
          x: 1020,
          y: 120,
          summary: '2026年Agent框架生态爆发式增长，LangChain、AutoGPT、Claude Agent SDK等框架使AI从对话工具进化为自主任务执行体。',
          article: [
            {
              title: 'Agent框架生态全景',
              body: 'Agent框架在2026年进入爆发期。LangChain/LangGraph以200+工具集成成为最广泛选择(GitHub星标超20万)。Anthropic的Claude Agent SDK和MCP协议以简洁API和工具调用快速崛起。OpenAI Agents SDK为GPT-5.5提供原生Agent能力。AutoGPT在复杂任务自动化持续演进。Google ADK整合Gemini搜索和工具能力。'
            },
            {
              title: 'Agent核心能力与ReAct模式',
              body: 'Agent核心能力：ReAct(推理+行动循环)——模型思考→行动→观察→再思考的迭代模式；Multi-Step Planning(多步规划)——将复杂任务分解为子任务DAG；Tool-Use(工具调用)——支持并行和结构化参数；Memory Management(记忆管理)——短期+长期记忆整合；Human-in-the-Loop(人机协作)。2026年Agent在代码开发(30%)、数据分析(25%)、客服(20%)和营销(15%)大规模部署。'
            },
            {
              title: 'Agent评估与核心挑战',
              body: 'Agent评估标准：GAIA(通用AI助手基准)——日常任务成功率；AgentBench——多轮交互和工具使用；ToolACE——工具调用准确性。核心挑战：Multi-Step Reliability(多步可靠性)——5步以上端到端成功率仅~70%；Agent Safety——prompt injection和tool misuse防范；Token成本——Agent token消耗是单次对话的10-100x。'
            }
          ],
          table: {
            title: '2026年主流Agent框架对比',
            headers: ['框架', '开发者', '核心技术', '工具集成', '特色', 'GitHub星标'],
            rows: [
              ['LangChain', 'LangChain Inc', 'ReAct+Graph', '200+工具', '通用+自定义Agent', '~200K'],
              ['Claude Agent SDK', 'Anthropic', 'MCP+Tool-Use', 'MCP生态', '企业Agent安全优先', '~50K'],
              ['OpenAI Agents SDK', 'OpenAI', 'Agentic-RL', 'GPTs+Assistants', 'GPT-5.5原生Agent', '~80K'],
              ['AutoGPT', '社区', '自主规划', '通用工具', '完全自主Agent', '~180K'],
              ['Google ADK', 'Google', 'Gemini+Search', 'Google生态', '搜索和云集成', '~30K']
            ]
          },
          tech: ['Agent Framework(代理框架)：构建AI Agent的SDK，管理模型调用、工具执行、记忆和流程编排。', 'ReAct(Reasoning + Acting，推理+行动)：Agent的核心设计模式，模型在思考和行动之间循环迭代。', 'MCP(Model Context Protocol，模型上下文协议)：Anthropic开源的AI与外部工具标准化连接协议，类比"AI的USB-C接口"。', 'Tool-Use/Function Calling(工具调用)：Agent调用外部API的能力，支持并行多工具调用和结构化参数。', 'Multi-Step Planning(多步规划)：Agent将复杂任务自动分解为子任务序列或DAG执行。', 'GAIA(General AI Assistants，通用AI助手基准)：评估AI助手日常任务完成率，Agent能力重要衡量标准。', 'Prompt Injection(提示注入)：攻击者通过恶意输入覆盖系统指令的安全攻击，Agent主要安全威胁。', 'Human-in-the-Loop(人机协作)：Agent在关键决策点暂停请求人工确认，平衡效率和安全性。'],
          companies: ['LangChain (LangChain/LangGraph开发者，估值$5亿+，Agent框架生态核心，GitHub社区最大)', 'Anthropic (Claude Agent SDK开发者，MCP协议发起者，以安全和可解释性为核心差异化)', 'OpenAI (OpenAI Agents SDK + Assistants API，GPT-5.5 Agent框架的官方入口)', 'Microsoft (AutoGen/Semantic Kernel开发者，Azure AI Agent生态核心推动者)', 'Google (ADK，整合Gemini搜索和工具能力，Google Cloud Agent生态核心)']
        },
        {
          id: 'code-agent',
          label: 'AI编程',
          kind: 'application',
          x: 1020,
          y: 410,
          summary: 'AI编程助手从代码补全进化为全栈开发Agent，Claude Code、GitHub Copilot、Cursor等正在重塑软件开发范式。',
          article: [
            {
              title: 'AI编程：从补全到全栈Agent',
              body: 'AI编程已从简单代码补全进化为全栈开发Agent。Claude Code(Anthropic)基于MCP理解整个代码库，自主完成需求分析、架构设计、代码生成和测试。GitHub Copilot(微软/OpenAI)深度集成VS Code，月活用户超400万，2026年新增Copilot Workspace——从Issue到PR的全自动Agent。Cursor(Anysphere)以AI-native编辑器重新定义开发体验，支持多文件编辑，估值超$10亿。'
            },
            {
              title: '生产力提升与SWE-bench表现',
              body: 'AI编程可使开发效率提升2-5倍(微软GitHub研究数据)，代码审查时间减少60%，Bug率降低40%。SWE-bench上Claude 4.7达67.3%、GPT-5.5达62.1%、DeepSeek V4达58.5%。AI编程Agent能自主完成从数据库schema到前端组件的全链路任务。Cursor Composer支持一次修改50+文件。Replit Agent让非专业者以自然语言构建完整应用。'
            },
            {
              title: '商业模式与竞争格局',
              body: 'GitHub Copilot定价$19/用户/月(企业$39)，2026年ARR超$30亿。Cursor Pro $20/月，用户超200万。Claude Code按API用量+Max订阅($100/月)。AI编程市场核心竞争维度：上下文理解深度、编辑准确性、Agent自主度。2026年市场规模约$80亿，年增长>150%。'
            }
          ],
          table: {
            title: '2026年AI编程工具对比',
            headers: ['工具', '开发者', '核心能力', 'SWE-bench', '月活', '特色'],
            rows: [
              ['Claude Code', 'Anthropic', '全栈Agent+MCP', '67.3%', '~100万', '深度代码理解，安全优先'],
              ['GitHub Copilot', 'Microsoft', 'IDE+Workspace', '62.1%', '~400万', 'VS Code生态，市场最大'],
              ['Cursor', 'Anysphere', 'AI-native编辑器', '64.5%', '~200万', '多文件编辑Agent模式'],
              ['Replit Agent', 'Replit', '全栈应用生成', 'N/A', '~150万', '自然语言→完整应用'],
              ['Sourcegraph Cody', 'Sourcegraph', '企业代码+AI', 'N/A', '~50万', '大型代码库图谱']
            ]
          },
          tech: ['Code-LLM(代码大模型)：专门为代码理解和生成训练的语言模型，如StarCoder2、CodeGemma和DeepSeek-Coder。', 'SWE-bench(Software Engineering Benchmark，软件工程基准)：评估模型修复真实GitHub Issue的端到端能力，是AI编程最重要的Benchmark。', 'MCP(Model Context Protocol，模型上下文协议)：让AI编程工具连接代码仓库、文件系统和GitHub的标准化协议。', 'Full-Stack Agent(全栈Agent)：能自主完成前端+后端+数据库+部署的完整开发链路的AI编程Agent。', 'Autonomous-Coding(自主编程)：AI Agent从需求分析到代码实现的端到端自动开发过程。', 'Copilot Workspace：Microsoft/GitHub从Issue自动生成PR的AI编程Agent，2026年正式版。', 'Composer(Cursor多文件编辑模式)：同时修改多个文件并保持跨文件一致性的AI编辑能力。', 'IDE(Integrated Development Environment，集成开发环境)：代码开发和调试的桌面工具。'],
          companies: ['Anthropic (Claude Code开发者，MCP协议发起者，以安全和代码理解深度差异化)', 'GitHub/Microsoft (Copilot开发者，全球最大AI编程平台，月活400万+，ARR $30亿+)', 'Cursor/Anysphere (AI-native编辑器，估值$10亿+，多文件编辑和Agent模式创新)', 'Replit (Replit Agent开发者，浏览器IDE+AI应用生成，面向非专业开发者)', 'Sourcegraph (Cody开发者，企业代码搜索+AI辅助，面向大型工程团队)']
        },
        {
          id: 'multimodal-gen',
          label: '多模态生成',
          kind: 'technology',
          x: 1020,
          y: 700,
          summary: '多模态生成技术实现文本、图像、视频、音频和3D内容的统一生成，Sora 2、Veo 3、DALL-E 4等引领创作革命。',
          article: [
            {
              title: '视频生成：Sora 2与Veo 3的突破',
              body: 'OpenAI Sora 2和Google Veo 3在视频生成质量上取得重大突破。Sora 2能生成5分钟1080p视频，支持多镜头叙事和摄像机运动控制。Veo 3生成4K分辨率视频，在物理模拟方面更强——能理解重力、碰撞和流体动力学。Runway Gen-4面向创意专业人士，支持视频到视频风格迁移。2026年视频生成在电影预可视化、广告制作和游戏CGI中广泛应用。'
            },
            {
              title: '图像生成：DALL-E 4与Stable Diffusion 4',
              body: 'DALL-E 4(OpenAI)在图像生成精度和艺术风格控制上达到新高度，支持精准文本渲染和复杂构图。Stable Diffusion 4(Stability AI)以开源方式引领社区创新，支持LoRA微调和ControlNet精确控制。Midjourney 7以艺术美学著称。Ideogram 3在文本渲染上表现突出。2026年图像生成API市场约$30亿，年增长>80%。'
            },
            {
              title: '多模态统一架构与3D/音频生成',
              body: '2026年多模态走向统一：DiT(Diffusion Transformer)替代传统U-Net，使文本/图像/视频/音频/3D用同一架构生成。3D生成：OpenAI Shap-E、Meshy和Luma AI支持文生3D和图像生3D。音频生成：ElevenLabs在语音合成上领先，Suno在音乐生成上表现突出。核心趋势是统一模型+多层次控制能力。'
            }
          ],
          table: {
            title: '2026年多模态生成产品对比',
            headers: ['产品', '类型', '最高分辨率', '核心创新', '定价'],
            rows: [
              ['Sora 2 (OpenAI)', '视频', '1080p/5分钟', '多镜头叙事/物理理解', '按秒计费'],
              ['Veo 3 (Google)', '视频', '4K/2分钟', '物理模拟/风格控制', 'Vertex AI按量'],
              ['DALL-E 4 (OpenAI)', '图像', '4K', '精准文本渲染', '$0.05/张'],
              ['Stable Diffusion 4', '图像(开源)', '4K', 'LoRA微调/ControlNet', '开源免费'],
              ['Midjourney 7', '图像', '2K', '艺术美学/风格一致', '$30/月'],
              ['Meshy/Luma AI', '3D', '高精细', '文生3D/图生3D', '按资产计费']
            ]
          },
          tech: ['Diffusion Model(扩散模型)：通过逐步去噪生成数据的生成模型框架，是多模态生成的核心技术。', 'DiT(Diffusion Transformer，扩散Transformer)：用Transformer替代U-Net作为扩散模型backbone，支持多模态统一生成。', 'Sora(OpenAI视频生成模型)：基于DiT，理解物理世界规则，支持多镜头叙事和动态摄像机。', 'Veo(Google视频生成模型)：支持4K分辨率，精准物理模拟(重力/碰撞/流体)。', 'LoRA(低秩适配)：Stable Diffusion中广泛使用的微调方法，用于定制化风格和角色。', 'ControlNet：精确控制图像生成中物体姿态、边缘和深度图的扩展工具。', 'Text-to-3D(文生3D)：从文本描述直接生成3D模型资产，应用于游戏和VR/AR。', 'Stable Diffusion(稳定扩散)：Stability AI开源图像生成模型，全球最广泛使用的图像生成框架。'],
          companies: ['OpenAI (Sora 2 + DALL-E 4开发者，多模态生成领域领先者，视频+图像双线布局)', 'Google DeepMind (Veo 3开发者，视频生成质量领先，整合YouTube和Google生态)', 'Stability AI (Stable Diffusion 4开发者，开源图像生成标杆，社区生态最丰富)', 'Midjourney (以艺术美学著称的设计师首选工具，订阅制商业模式)', 'Runway (Gen-4面向创意专业人士的视频生成工具，企业级视频制作)', 'ElevenLabs (AI语音合成领导者，多语言语音生成，估值$30亿)']
        },
        {
          id: 'enterprise-ai',
          label: '行业应用',
          kind: 'application',
          x: 1480,
          y: 120,
          summary: 'AI在金融、医疗、法律、教育、制造等行业全面落地，大模型正从技术工具演变为行业核心基础设施。',
          article: [
            {
              title: '金融行业AI应用',
              body: '金融AI涵盖智能投顾、风险评估、量化交易和客服。摩根大通LLM Suite覆盖1000+投行分析师。高盛GS AI平台支持交易策略生成。BlackRock Aladdin整合AI进行投资组合分析。AI量化策略管理约$5000亿资产。智能客服处理超70%银行咨询，首次解决率85%+。金融AI市场2026年约$250亿。'
            },
            {
              title: '医疗与生命科学AI',
              body: 'AI辅助诊断在放射科和病理科达到专家级水平，FDA批准AI医疗设备超1000个。AlphaFold 3预测2亿+蛋白质结构。Isomorphic Labs将AI药物推进临床。个性化医疗基于多组学数据推荐治疗方案。医疗AI市场约$200亿，核心挑战是HIPAA合规和FDA审批周期。'
            },
            {
              title: '法律、教育与制造业AI',
              body: '法律AI Harvey AI获$1亿融资，合同审查准确率达95%+。教育AI Khanmigo实现1对1辅导，学生成绩提升20%+。制造业AI在质检(缺陷检测99.5%+)和预测性维护(减少停机30%)中广泛应用。'
            }
          ],
          table: {
            title: '2026年行业AI应用市场',
            headers: ['行业', '主要应用', '市场2026', '增长CAGR', '代表公司'],
            rows: [
              ['金融', '投顾/风控/交易/客服', '~$250亿', '35%', '摩根大通/高盛/BlackRock'],
              ['医疗', '诊断/药物发现/个性化', '~$200亿', '40%', 'UnitedHealth/J&J/Isomorphic'],
              ['法律', '合同审查/案例检索', '~$50亿', '50%', 'Harvey AI/汤森路透'],
              ['教育', '1对1辅导/个性化学习', '~$80亿', '45%', 'Khan Academy'],
              ['制造', '质检/预测维护/优化', '~$150亿', '30%', 'BYD/特斯拉/Siemens']
            ]
          },
          tech: ['Fine-Tuning(微调)：在基础模型上使用领域数据进一步训练，使其适应特定行业任务(如金融报告分析)。', 'RAG(Retrieval-Augmented Generation，检索增强生成)：结合检索外部知识库和生成回答的技术，行业AI的核心架构。', 'Domain Adaptation(领域适配)：将通用模型迁移到特定行业的技术，包括领域语料预训练和术语增强。', 'On-Premise(私有化部署)：模型在企业内部服务器部署，满足金融/医疗的数据合规要求。', 'HIPAA(健康保险可携性和责任法案)：美国医疗数据隐私法规，AI医疗产品必须符合的合规标准。', 'AlphaFold 3：DeepMind的蛋白质结构预测模型，预测2亿+结构，推动AI药物发现。', 'Harvey AI：面向律所的AI助手平台，合同审查和法律文书的AI自动化工具。'],
          companies: ['JPMorgan (金融AI应用领先者，LLM Suite覆盖1000+分析师，AI+量化交易)', 'Goldman Sachs (GS AI平台，AI交易策略和风险管理)', 'UnitedHealth (医疗AI应用，AI辅助诊断和保险理赔自动化)', 'Johnson & Johnson (AI药物发现和医疗设备AI)', 'BYD (智能制造AI质检，中国制造业AI标杆)', 'Harvey AI (法律AI助手，估值$5亿+，面向律所AI平台)', 'Khan Academy (Khanmigo AI辅导，非营利性AI教育先驱)']
        },
        {
          id: 'alignment-safety',
          label: '对齐与安全',
          kind: 'technology',
          x: 1480,
          y: 410,
          summary: '随着AI能力快速增长，AI对齐、红队测试和安全防护技术成为确保AI系统可信可靠的关键保障。',
          article: [
            {
              title: '对齐研究前沿',
              body: '对齐技术持续演进。Constitutional AI(Anthropic)通过规则指导模型行为。RLHF仍为主流，但PRM(Process Reward Model，过程奖励模型)逐步替代结果奖励模型——逐步骤奖励提升推理质量。OpenAI超级对齐探索自动化对齐验证(Weak-to-Strong泛化)。Anthropic可解释性研究深入神经元级别。'
            },
            {
              title: '红队测试与安全评估',
              body: '红队测试从手动演变为自动化+人机协作。自动红队(PyRIT/Garak)用LLM生成对抗测试用例。安全防护分层：输入过滤(prompt injection和jailbreak检测)、输出审查(PII脱敏)、权限控制(最小权限)、异常检测。厂商建立Safety Evaluation Suite和Bug Bounty。第三方审计(METR/ARC)开始提供安全认证。'
            },
            {
              title: 'AI安全商业化与监管',
              body: 'AI安全市场2026年约$50亿。Guardrails AI(输出护栏)估值$5亿+。欧盟AI法案将高风险AI纳入强制合规。Anthropic Responsbile Scaling Policy(ASL-1到ASL-4)成为行业参考框架。'
            }
          ],
          table: {
            title: 'AI对齐技术与安全方案对比',
            headers: ['技术', '类型', '核心思路', '代表组织', '成熟度'],
            rows: [
              ['Constitutional AI', '对齐方法', '规则指导模型行为', 'Anthropic', '已部署'],
              ['RLHF', '对齐方法', '人类偏好训练奖励模型', 'OpenAI/Anthropic', '最成熟'],
              ['PRM(过程奖励)', '对齐方法', '逐步骤奖励而非结果', 'OpenAI', '研究阶段'],
              ['自动红队(PyRIT)', '安全测试', 'LLM生成对抗测试', 'Microsoft', '实用阶段'],
              ['安全护栏', '安全防护', '输入/输出过滤审查', 'Guardrails AI', '实用阶段']
            ]
          },
          tech: ['Constitutional AI(宪法式AI)：Anthropic自研对齐方法，通过一组预先定义的宪法原则指导模型行为。', 'RLHF(Reinforcement Learning from Human Feedback，基于人类反馈的强化学习)：用人类偏好训练奖励模型，再用PPO微调模型。', 'DPO(Direct Preference Optimization，直接偏好优化)：无需训练奖励模型，直接使用偏好数据优化策略模型，比RLHF更简单稳定。', 'RLAIF(Reinforcement Learning from AI Feedback，基于AI反馈的强化学习)：用AI模型替代人类提供偏好反馈，降低成本并规模化对齐训练。', 'PRM(Process Reward Model，过程奖励模型)：对模型推理的每个中间步骤而不是最终结果给予奖励。', 'Red Teaming(红队测试)：模拟攻击者行为测试AI系统的安全漏洞和越狱风险。', 'Prompt Injection(提示注入)：通过恶意输入覆盖系统指令的安全攻击，是AI主要安全威胁。', 'Jailbreak(越狱攻击)：绕过AI安全限制的特殊prompt技术。', 'PII(Personally Identifiable Information，个人身份信息)：姓名、身份证号等敏感数据，AI输出需脱敏。', 'ASL(AI Safety Level，AI安全等级)：Anthropic提出的模型能力等级(1-4级)。'],
          companies: ['Anthropic (Constitutional AI和可解释性研究领先者，Responsible Scaling Policy发起者，AI安全标杆)', 'OpenAI (超级对齐项目，自动化对齐验证探索，Safety Evaluation Suite)', 'DeepMind (对齐研究，AI安全理论基础)', 'METR (Model Evaluation and Threat Research，第三方AI安全评估)', 'Guardrails AI (AI输出安全护栏产品，估值$5亿+)']
        },
        {
          id: 'benchmarks',
          label: '评估基准',
          kind: 'technology',
          x: 1480,
          y: 700,
          summary: 'AI评估基准从静态测评演进为动态评估体系，Terminal-Bench、SWE-bench、LMSYS Arena等全面衡量模型能力。',
          article: [
            {
              title: '新一代评估基准体系',
              body: 'Terminal-Bench评估模型在真实终端环境中自主完成任务的能力(GPT-5.5以82.7%领先)。SWE-bench聚焦软件工程——从真实GitHub Issue修复评估端到端编程能力(Claude 4.7以67.3%领先)。LMSYS Chatbot Arena通过人类偏好对战评估对话质量(Claude 4.7包揽前四)。MMMU评估多模态大学级理解。GPQA评估研究生级科学推理。这些基准从Agent、编程、对话、多模态和推理五个维度全面衡量模型能力。'
            },
            {
              title: '评估体系面临的挑战',
              body: '传统基准面临饱和问题——GPT-5.5在MMLU上达91.5%、MATH上95.1%，benchmark天花板效应明显。2026年评估向三方向演进：动态化(LiveBench自动更新题目防污染)、对抗性(Adversarial NLI和Red-Teaming评测)、实用性(Agent真实任务成功率)。自动评估器(LLM-as-a-Judge)成为主流——用GPT-4/Claude评估其他模型输出，但需要谨慎控制LLM bias。Benchmark Contamination(基准污染)——模型训练数据可能包含测试题目，导致分数虚高，已成为评估体系最具争议性的问题。'
            },
            {
              title: '关键benchmark详细数据',
              body: '2026年主要benchmark最佳成绩及趋势：Terminal-Bench(Agent能力)从GPT-4的34.1%上升到GPT-5.5的82.7%，年提升25pp。SWE-bench(编程)从Claude 3.5 Opus的38.2%上升到67.3%。LMSYS Arena Elo从GPT-4的1200分上升到Claude 4.7的1520分。GPQA(研究生科学推理)从GPT-4的68.5%上升到GPT-5.5的92.3%。MMMU(多模态)从Gemini 1.5的62.3%上升到Gemini 3.1的91.5%。Chatbot Arena的Elo评分体系已扩展到多模态、编程Agent和长上下文等细分排行榜。'
            }
          ],
          table: {
            title: '2026年关键评估基准与最佳成绩',
            headers: ['基准名称', '评估维度', '2024最佳', '2025最佳', '2026最佳', '天花板问题'],
            rows: [
              ['Terminal-Bench', 'Agent能力', 'GPT-4 34.1%', 'GPT-4.5 62.3%', 'GPT-5.5 82.7%', '任务多样性'],
              ['SWE-bench', '编程能力', 'Claude 3.5 38.2%', 'Claude 4 52.6%', 'Claude 4.7 67.3%', '真实场景'],
              ['LMSYS Arena Elo', '对话质量', 'GPT-4 1200', 'Claude 4 1450', 'Claude 4.7 1520', '主观偏差'],
              ['GPQA', '科学推理', 'GPT-4 68.5%', 'GPT-4.5 81.2%', 'GPT-5.5 92.3%', '接近饱和'],
              ['MMMU', '多模态', 'Gemini 1.5 62.3%', 'Gemini 2.0 78.5%', 'Gemini 3.1 91.5%', '接近饱和']
            ]
          },
          tech: ['Benchmark(基准测试)：标准化评估AI模型能力的数据集和方法论，是衡量模型进步的核心工具。', 'Terminal-Bench：评估模型在真实终端环境中自主完成任务能力的基准，是Agent能力的重要衡量。', 'SWE-bench(Software Engineering Benchmark，软件工程基准)：评估模型修复真实GitHub Issue的端到端能力。', 'LMSYS Chatbot Arena：基于人类偏好的模型对战式评测平台，使用Elo评分系统排名。', 'MMLU(Massive Multitask Language Understanding，大规模多任务语言理解)：涵盖57个学科的知识推理基准，是衡量模型通用知识能力的核心指标。', 'HumanEval(人类评估)：OpenAI发布的Python编程功能正确性评估基准，包含164个手写编程问题。', 'LLM-as-a-Judge(大模型作为评判者)：用GPT-4/Claude等模型自动评估其他模型输出质量的方法。', 'Benchmark Contamination(基准污染)：模型训练数据中包含测试集，导致评估分数虚高的问题。', 'LiveBench(动态基准)：定期自动更新的评估基准，防止过拟合和contamination问题。', 'Elo评分(Elo rating system)：基于对战胜负计算相对排名的评分系统，由国际象棋领域引入。'],
          companies: ['OpenAI (GPT-5.5在Terminal-Bench/GPQA/MATH领先，同时发布评估工具和Safety Evaluation Suite)', 'Anthropic (Claude 4.7在SWE-bench/LMSYS Arena领先，推动Agent评估标准)', 'Google DeepMind (Gemini 3.1在MMMU等多模态benchmark领先)', 'LMSYS (Chatbot Arena运营者，UC Berkeley的AI评估研究组织，最权威的模型对战平台)', 'Scale AI (AI数据标注和评估服务商，提供定制化benchmark测试和RLHF数据)']
        },
        {
          id: 'distillation-quant',
          label: '蒸馏与量化',
          kind: 'technology',
          x: 1480,
          y: 990,
          summary: '模型蒸馏和量化技术使大模型在边缘设备、移动端和企业私有化部署中实现高效推理，大幅降低AI落地成本。',
          article: [
            {
              title: '知识蒸馏：大模型压缩核心',
              body: '知识蒸馏(Knowledge Distillation)将teacher大模型知识迁移到student小模型，保留90%+性能，体积缩小5-10x。DeepSeek V4蒸馏版(8B)手机端40 tok/s。方法：Logit蒸馏和Feature蒸馏。Phi-4(3.8B/14B)是蒸馏最强小模型。'
            },
            {
              title: '量化：INT4/INT2/FP8',
              body: 'INT8模型减半速度2x几乎无损。INT4(AWQ/GPTQ)减小4x速度3-4x略损精度。INT2减小8x可在手机NPU运行7B。FP8训练H100/B200原生支持。工具：AutoGPTQ、AutoAWQ、llama.cpp(GGUF)、TensorRT-LLM。'
            },
            {
              title: '剪枝、稀疏化与编译',
              body: '剪枝(Pruning)移除不重要的权重或attention head，参数减少20-50%。2:4稀疏(NVIDIA)每4权重仅2非零，2x加速。编译优化(XLA/Triton)自动优化计算图和融合算子。综合使用95%性能下部署成本降低10-20x。'
            }
          ],
          table: {
            title: '模型压缩技术对比',
            headers: ['技术', '压缩率', '精度损失', '推理加速', '代表工具'],
            rows: [
              ['INT8量化', '2x', '极微', '1.5-2x', 'TensorRT-LLM'],
              ['INT4(AWQ)', '4x', '微', '3-4x', 'AutoAWQ/llama.cpp'],
              ['INT2量化', '8x', '中', '5-6x', 'BitDelta'],
              ['FP8训练', '2x', '微', '2x训练', 'TransformerEngine'],
              ['知识蒸馏', '5-10x', '小(1-5%)', '3-5x', 'DeepSeek Distill'],
              ['2:4稀疏', '2x计算', '微', '2x', 'NVIDIA Ampere']
            ]
          },
          tech: ['Knowledge Distillation(知识蒸馏)：将大型teacher模型知识迁移到小型student模型，保留90%+性能且缩小5-10x。', 'Quantization(量化)：将FP16权重转为INT8/INT4/INT2等低精度格式，减少模型大小和加速推理。', 'AWQ(Activation-aware Weight Quantization，激活感知权重量化)：基于激活值分布的自适应量化方法。', 'GPTQ(Post-Training Quantization，训练后量化)：基于Hessian矩阵的量化方法，不需要重新训练。', 'GGUF：llama.cpp使用的模型格式，支持CPU推理和int4/int8量化。', 'Pruning(剪枝)：移除模型不重要的权重或注意力头，减少参数20-50%。', '2:4结构化稀疏：NVIDIA Ampere原生支持的稀疏模式，2x计算加速。', 'Phi-4(Microsoft)：3.8B/14B参数的小型语言模型，通过蒸馏接近大模型性能。'],
          companies: ['DeepSeek (蒸馏技术领先者，V4蒸馏版8B/67B移动端可用)', 'Hugging Face (开源模型和量化工具，AutoGPTQ/AutoAWQ生态核心)', 'Apple (端侧AI模型优化，Core ML部署)', 'Qualcomm (移动端AI推理，AI Engine面向Android)', 'NVIDIA (TensorRT-LLM，FP8/INT4量化，GPU推理优化核心)', 'Microsoft (Phi-4系列，小模型蒸馏领导者)']
        },
        {
          id: 'ai-governance',
          label: 'AI治理',
          kind: 'market',
          x: 1480,
          y: 1280,
          summary: '全球AI治理框架加速构建，欧盟AI法案落地实施，中美欧三方在AI监管与安全治理上形成差异化路径。',
          article: [
            {
              title: '全球AI监管格局：欧盟AI法案全面实施',
              body: '欧盟AI法案（EU AI Act）于2026年全面实施，成为全球首个综合性AI监管框架。该法案基于风险分级方法——将AI应用分为不可接受风险（禁止）、高风险（严格合规要求）、有限风险和极低风险四个等级。高风险AI系统（如医疗诊断、信贷评分、关键基础设施）需要满足严格的要求：风险管理、数据治理、技术文档、透明度、人为监督和准确性，违规罚款最高达全球年营收的7%或€3500万。美国通过行政令和行业自律推进AI治理，NIST AI风险管理框架（AI RMF）成为企业参考标准。中国以《生成式人工智能服务管理暂行办法》为基础构建监管体系，2026年更新了更严格的算法备案和内容审核要求。三方的监管路径反映各自的价值取向——欧盟以人权保护为中心，美国以创新促进为主导，中国以安全可控为核心。'
            },
            {
              title: '企业AI合规实践框架',
              body: 'AI治理从政策层面深入到企业实践，2026年全球头部AI公司均建立了完善的AI合规体系。核心合规要素包括：模型审计（Model Audit）——对模型训练数据、推理行为和输出进行独立审计以验证是否符合伦理和安全标准；偏见检测（Bias Detection）——系统性检测模型在性别、种族、地域等维度上的偏见，使用公平性指标如demographic parity和equal opportunity量化评估；透明度报告（Transparency Report）——模型能力、局限性和训练数据来源的公开披露。国际合作方面，全球AI治理倡议（GPAI）和联合国AI咨询机构推动建立跨国AI治理协调机制，OECD AI原则已被60多个国家采纳为监管参考。AI治理市场规模2026年约$80亿，合规咨询、审计服务和治理软件是增长最快的细分领域。'
            },
            {
              title: 'AI安全评估与红队测试商业化',
              body: '随着AI能力快速提升，独立的AI安全评估机构在2026年扮演关键角色。METR（Model Evaluation and Threat Research，模型评估与威胁研究）和ARC（Alignment Research Center，对齐研究中心）为前沿模型提供第三方安全评估。Anthropic的Responsible Scaling Policy（RSP，负责任扩展政策）成为行业参考框架——将模型能力从ASL-1到ASL-4分为四个等级，每个等级对应不同的安全措施。OpenAI的Preparedness Framework从网络安全、CBRN（化学/生物/放射/核武器）、说服力和自主复制四个维度评估模型风险。红队测试（Red Teaming）从手动演变为自动化加人机协作——PyRIT和Garak等自动红队工具用LLM自动生成对抗测试用例，覆盖prompt injection（提示注入）、jailbreak（越狱攻击）、data poisoning（数据投毒）和model inversion（模型逆向）等攻击向量。2026年AI安全评估商业化加速，第三方安全认证成为企业采购AI产品的必备条件。'
            }
          ],
          table: {
            title: '中美欧AI监管框架对比',
            headers: ['维度', '欧盟', '美国', '中国'],
            rows: [
              ['核心法规', 'EU AI Act（2026全面实施）', 'AI行政令+NIST AI RMF', '生成式AI管理办法'],
              ['监管方式', '风险分级立法', '行业自律+行政引导', '安全可控+审批备案'],
              ['高风险应用', '严格合规要求', '自我认证+行业标准', '算法备案+内容审核'],
              ['违规处罚', '全球营收7%/€3500万', 'FTC/FDA等机构执法', '罚款+暂停服务+整改'],
              ['核心原则', '人权保护', '创新促进', '安全可控'],
              ['国际影响力', '布鲁塞尔效应（全球参照）', '技术标准输出', '一带一路沿线推广']
            ]
          },
          tech: ['EU AI Act（欧盟AI法案）：2026年全面实施的全球首部综合性AI监管法规，基于风险分级管理AI应用。', 'AI Governance（AI治理）：确保AI系统开发和应用符合法律、伦理和社会责任的框架体系。', 'Model Audit（模型审计）：对AI模型进行独立审查和验证，确保其符合安全和伦理标准的机制。', 'Transparency Report（透明度报告）：AI公司定期公开模型能力、局限性和安全评估结果的报告机制。', 'Bias Detection（偏见检测）：系统性识别和量化AI模型在性别、种族、地域等维度上偏见的方法。', 'Responsible Scaling Policy（RSP，负责任扩展政策）：Anthropic提出的按模型能力等级采取相应安全措施的政策框架。', 'Preparedness Framework（准备框架）：OpenAI从网络安全、CBRN、说服力和自主复制维度评估模型风险的框架。', 'Red Teaming（红队测试）：模拟攻击者行为测试AI系统安全漏洞的系统化方法。', 'Prompt Injection（提示注入）：通过特殊构造的输入覆盖或绕过AI系统指令的安全攻击。', 'GPAI（Global Partnership on AI，全球AI伙伴关系）：推动负责任的AI开发和治理的国际合作倡议。', 'CBRN（Chemical/Biological/Radiological/Nuclear，化学/生物/放射/核武器）：AI可能被滥用于制造的大规模杀伤性武器类别。'],
          companies: ['EU Commission (欧盟AI法案制定者，全球AI监管引领者)', 'White House (美国AI政策制定者，NIST AI RMF推动者)', 'CAC (中国网信办，中国AI监管执行者，算法备案和内容审核)', 'METR (Model Evaluation and Threat Research，第三方AI安全评估权威机构)', 'ARC (Alignment Research Center，AI对齐研究中心，侧重前沿模型安全)', 'OECD (经济合作与发展组织，AI原则制定者，全球AI治理协调者)', 'Anthropic (RSP发起者，Constitutional AI，AI安全政策制定领先)', 'OpenAI (Preparedness Framework，AI风险评估和安全评估)']
        },
        {
          id: 'ai-economics',
          label: 'AI经济学',
          kind: 'market',
          x: 1480,
          y: 1570,
          summary: 'AI经济学从Scaling Law的规模竞赛转向效率革命和商业价值实现，推理成本指数级下降推动应用爆发。',
          article: [
            {
              title: '新Scaling Law：从规模竞赛到效率革命',
              body: '2026年AI行业经历了从Scaling Law（规模定律）到Efficiency Law（效率定律）的范式转变。Scaling Law——模型性能随训练计算量、数据和参数规模的增加而可预测提升——在过去五年驱动了AI发展。但2025-2026年的核心发现是：算法创新的投资回报率已经超过算力堆叠。DeepSeek V4以$500万训练成本（仅为GPT-5.5的5%）达到接近GPT-5.5的性能，Multi-Token Prediction提升了3倍训练效率。Microsoft Phi-4系列证明小模型通过蒸馏和高质量数据也可以接近大模型性能。2026年AI行业共识：未来的AI进步将来自算法创新（训练效率提升100倍）、数据效率（更少数据达到更好性能）和硬件协同设计，而非单纯扩大算力投入。'
            },
            {
              title: 'AI市场规模与商业格局',
              body: '全球AI市场规模预计2026年突破$5000亿，其中核心AI基础设施（GPU/MaaS/模型API）约$2000亿，AI应用和服务约$3000亿。推理计算占比首次超过训练计算——推理占AI计算总量的约55%，标志着AI从研发阶段进入大规模部署阶段。AI编程、AI客服和AI内容生成是商业化最成熟的领域，年复合增长率超过100%。AI市场主要参与者的收入分布：MaaS厂商$300亿+（OpenAI $100亿+、Anthropic $40亿+、Google $30亿+）；AI应用层$800亿+（Microsoft Copilot/Adobe Firefly/Salesforce Einstein等）；AI基础设施（GPU服务器/网络/存储）约$1200亿。企业AI采用率从2023年的约30%上升到2026年的约65%，AI在营销、客服、代码开发和数据分析中已成为标配。'
            },
            {
              title: 'AI投资回报率与unit economics',
              body: 'AI项目的投资回报率（ROI）在2026年成为企业决策的核心指标。典型AI项目ROI分析：客服AI——投入$50万（集成+定制+运营），年节省$150万人力成本，ROI 3x/年；AI编程助手——$19-39/用户/月的订阅成本，开发者效率提升30-50%，ROI 5-10x/年；AI内容生成——内容生产成本降低80%，速度提升10x，但需要人工审核保证质量。AI unit economics的四个核心指标：每token成本（cost/token）——决定模型推理的总成本，2024-2026年降约20x；每用户获取成本（CAC）——AI SaaS产品的获客成本；每用户平均收入（ARPU）——AI产品通过增值功能（更长context、更多工具调用）差异化定价；客户生命周期价值（LTV）——AI产品的用户粘性通常高于传统SaaS。2026年趋势是AI ROI的可衡量性显著提高，企业开始要求AI投入与业务KPI直接挂钩，而非仅仅关注模型基准分数。'
            }
          ],
          table: {
            title: '2026年AI市场投资回报分析',
            headers: ['应用场景', '初始投入', '年度运营成本', '年度收益', 'ROI', '回本周期'],
            rows: [
              ['AI客服', '$30-80万', '$15-30万/年', '$100-250万/年', '3-5x', '4-8个月'],
              ['AI编程助手', '$10-30万', '$5-15万/用户/年', '效率提升30-50%', '5-10x', '2-4个月'],
              ['AI内容生成', '$5-15万', '$3-8万/年', '成本降低60-80%', '3-6x', '3-6个月'],
              ['AI营销个性化', '$20-50万', '$10-20万/年', '转化率提升20-40%', '4-8x', '3-5个月'],
              ['AI文档处理', '$10-30万', '$5-10万/年', '人工节省70-90%', '6-12x', '2-3个月']
            ]
          },
          tech: ['Scaling Law（规模定律）：模型性能随训练计算量、数据和参数规模可预测提升的规律，由OpenAI在2020年提出。', 'Efficiency Law（效率定律）：2026年新范式——算法创新和效率提升比单纯扩大的算力投入更具经济价值。', 'Inference Cost（推理成本）：AI模型处理每个token的计算和资源消耗，2024-2026年下降约20倍。', 'ROI（Return on Investment，投资回报率）：衡量AI项目投入产出比的核心经济指标。', 'Unit Economics（单位经济模型）：衡量AI产品每单位（token/用户/任务）收入和成本的分析框架。', 'CAC（Customer Acquisition Cost，客户获取成本）：获取一个新付费用户所需的营销和销售成本。', 'ARPU（Average Revenue Per User，每用户平均收入）：AI SaaS产品每个付费用户的平均月度收入。', 'LTV（Lifetime Value，客户生命周期价值）：一个客户在整个使用周期内为产品贡献的总收入。', 'Token经济学：AI SaaS的API成本趋近于零，推理成本下降10x推动用量上涨20x，市场总规模持续增长。'],
          companies: ['OpenAI (GPT-5.5 MaaS收入$100亿+，AI经济学核心参与者)', 'Anthropic (Claude API收入$40亿+，企业AI商业化标杆)', 'DeepSeek (以$500万训练成本证明效率定律，颠覆AI经济学认知)', 'Microsoft (Copilot年化收入$150亿+，AI SaaS商业化最成功)', 'Google (AI+Search+Cloud三位一体，AI广告和云收入高速增长)', 'Sequoia Capital (AI投资的领先风投，AI unit economics深度分析者)']
        },
        {
          id: 'agi-timeline',
          label: 'AGI路线图',
          kind: 'market',
          x: 1480,
          y: 1860,
          summary: 'AGI路线图在2026年更加清晰，GPT-5.5和Claude Opus 4.7展现出接近AGI雏形的能力，产业界对AGI到达时间的预测显著提前。',
          article: [
            {
              title: '2026年AGI进展评估：能力里程碑',
              body: '2026年AI在多项关键指标上达到或超越人类专家水平。代码生成：Claude Opus 4.7在SWE-bench上达67.3%，已能解决大部分真实GitHub Issue修复任务，接近初级软件工程师水平。数学推理：DeepSeek V4在MATH上达94.5%，在AIME（美国数学邀请赛）上接近金牌选手水平。科学研究：GPT-5.5在GPQA（研究生级科学推理）上达92.3%，在分子模拟、文献综述和实验设计方面展现接近人类研究助理的能力。多模态理解：Gemini 3.1在MMMU上达91.5%，在医学影像诊断、卫星图像分析等领域达到专家水平。Agent能力：GPT-5.5在Terminal-Bench上达82.7%，能自主完成复杂多步任务。这些进展超出了2023-2024年的预期——当时业界普遍认为2026年AI在推理和Agent能力上会落后当前水平2-3年。'
            },
            {
              title: 'AGI时间线预测：产业界共识演变',
              body: '2026年多家AI研究机构和产业领袖更新了AGI到达时间预测。中位预期从2023年的2040-2050年提前到2028-2035年。OpenAI CEO Sam Altman预测2028-2030年出现"能够完成大多数有经济价值工作的AI"；Anthropic CEO Dario Amodei预测2027-2029年出现"在几乎所有任务上超越顶级人类专家的AI"；DeepMind创始人Demis Hassabis预测2030-2035年。关键分歧在于AGI的定义——如果AGI定义为"能完成所有人类认知工作"，多数专家认为2035年之后；如果定义为"能在30%以上的经济任务中替代人类"，则2028-2030年是主流预测。通向AGI的关键里程碑：自主科研能力（预计2027年）——AI独立提出假说、设计实验并验证；通用机器人操作（预计2028年）——AI在非结构化环境中完成复杂物理任务；AI驱动科学发现（预计2030年）——AI在新药/新材料/新能源领域做出重大科学发现。'
            },
            {
              title: 'AGI安全：能力增长与风险防范的竞赛',
              body: '随着AGI能力加速接近，AI安全研究成为2026年最紧迫的领域之一。能力增长的指数性质使AI对齐研究面临"防守跟不上进攻"的困境。AI安全社区的核心研究方向：可解释性（Interpretability）——理解模型内部机制，已能追踪到神经元级别的概念表示，但远不足以完全理解千亿参数模型；对齐验证（Alignment Verification）——确保模型行为和价值观与人类意图一致，核心技术包括Constitutional AI、process reward model（PRM，过程奖励模型）和RLHF；鲁棒性（Robustness）——模型在对抗性输入、分布外场景和新任务上的稳定表现。2026年AI安全的最大挑战是超级对齐：如何确保比人类更聪明的模型仍然服从人类控制？OpenAI超级对齐团队提出的weak-to-strong generalization（弱到强泛化）框架是重要探索方向。Anthropic的ASL-3安全标准预计在2027年前触发，届时需要可验证的AI安全保证才能继续训练更强大的模型。'
            }
          ],
          table: {
            title: 'AGI时间线预测演变（2023-2026）',
            headers: ['预测者', '2023年预测', '2025年预测', '2026年预测', '预测依据'],
            rows: [
              ['OpenAI (Sam Altman)', '2035-2045', '2030-2035', '2028-2030', 'GPT系列能力曲线+训练效率提升'],
              ['Anthropic (Dario Amodei)', '2035-2045', '2028-2032', '2027-2029', 'Claude Agent能力指数级成长'],
              ['DeepMind (Demis Hassabis)', '2035-2050', '2032-2040', '2030-2035', 'AI在科学发现上的加速突破'],
              ['Median AI Researcher Survey', '2040-2050', '2035-2045', '2028-2035', 'AI能力加速超出预期'],
              ['MIRI (安全研究)', '谨慎（安全风险高）', '提前（能力增长快）', '加速（安全缺口扩大）', 'AI安全研究滞后于能力增长']
            ]
          },
          tech: ['AGI（Artificial General Intelligence，通用人工智能）：在几乎所有认知任务上达到或超越人类水平的AI，是AI领域的终极目标。', 'ASI（Artificial Super Intelligence，超级人工智能）：在所有领域远超人类智能水平的AI，AGI之后的下一阶段。', 'Emergent Abilities（涌现能力）：大模型在规模扩展到某个阈值时突现的新能力，无法从小模型预测。', 'Interpretability（可解释性）：理解AI模型内部工作机制的技术，Anthropic在神经元级别可解释性上领先。', 'Superalignment（超级对齐）：确保比人类更聪明的AI系统安全可控的研究领域，由OpenAI提出。', 'Weak-to-Strong Generalization（弱到强泛化）：用较弱的模型监督较强模型的对齐验证方法。', 'AI Safety（AI安全）：确保AI系统按人类意图行事、不造成意外危害的研究领域。', 'ASL（AI Safety Level，AI安全等级）：Anthropic提出的模型能力安全等级标准（ASL-1到ASL-4）。', 'PRM（Process Reward Model，过程奖励模型）：对推理的中间步骤而非最终结果给予奖励，提升推理过程可控性。', 'Takeoff Speed（起飞速度）：AGI出现后能力增长的速度——快速起飞（月级）vs 慢速起飞（年级）。'],
          companies: ['OpenAI (GPT-5.5和AGI路线图最激进的推动者，Superalignment项目探索超级对齐)', 'Anthropic (AI安全和可解释性领先者，RSP框架和ASL标准制定者，AGI安全路径探索)', 'DeepMind (AGI研究先驱，AlphaFold/AlphaGo系列成就，AI科学发现方向领先)', 'MIRI (Machine Intelligence Research Institute，机器智能研究所，AI安全风险长期研究)', 'Future of Life Institute (生命未来研究所，AI安全研究和倡导，Pause AI签名发起者)']
        }
      ],
      edges: [
        ['gpt55','claude47'], ['claude47','gemini31'], ['gemini31','dsv4'], ['dsv4','k26'], ['k26','opensource-eco'], ['opensource-eco','agent-framework'], ['agent-framework','code-agent'], ['code-agent','multimodal-gen'], ['multimodal-gen','enterprise-ai'], ['enterprise-ai','alignment-safety'], ['alignment-safety','benchmarks'], ['benchmarks','distillation-quant'], ['distillation-quant','ai-governance'], ['ai-governance','ai-economics'], ['ai-economics','agi-timeline']
      ]
    },
  };

  const aliases = {
    'l1-nuclear': 'l1-power',
    'l1-renewables': 'l1-power',
    'l1-gas': 'l1-power',
    'l1-hvdc': 'l1-power',
    'l1-storage': 'l1-power',
    'l1-water': 'l1-power',
    'l2-construction': 'l2-factory',
    'l2-liquid': 'l2-factory',
    'l2-thermal': 'l2-factory',
    'l2-rackpower': 'l2-factory',
    'l2-ops': 'l2-factory',
    'l2-commissioning': 'l2-factory',
    'l3-fiber': 'l3-network',
    'l3-switch': 'l3-network',
    'l3-fabric': 'l3-network',
    'l3-dpu': 'l3-network',
    'l3-dci': 'l3-network',
    'l4-hbm': 'l4-memory',
    'l4-cowos': 'l4-memory',
    'l4-nand': 'l4-memory',
    'l4-filesystem': 'l4-memory',
    'l6-cloud': 'l6-cloud',
    'l6-gpucloud': 'l6-cloud',
    'l6-serving': 'l6-cloud',
    'l6-framework': 'l6-cloud',
    'l6-rag': 'l6-cloud',
    'l5-gpu': 'l5-semi',
    'l5-asic': 'l5-semi',
    'l5-ascend': 'l5-semi',
    'l5-foundry': 'l5-semi',
    'l5-eda': 'l5-semi',
    'l7-frontier': 'l7-model',
    'l7-opensource': 'l7-model',
    'l7-agent': 'l7-model',
    'l7-multimodal': 'l7-model',
    'l7-enterprise': 'l7-model'
  };

  window.AI_CHAIN_DATA = {
    LAYERS,
    DETAIL_GRAPHS: detailGraphs,
    DETAIL_ALIASES: aliases,
    layerColors
  };
})();
