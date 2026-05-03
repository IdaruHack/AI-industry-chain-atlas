(function () {
  const data = window.AI_CHAIN_DATA;
  if (!data) return;

  const graphs = data.DETAIL_GRAPHS || (data.DETAIL_GRAPHS = {});
  const aliases = data.DETAIL_ALIASES || (data.DETAIL_ALIASES = {});
  const color = (data.layerColors && data.layerColors[3]) || '#00d4ff';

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

  graphs['l3-optics'] = {
    title: 'L3 光模块产业链深度拆解',
    subtitle: '光通信产业链中的高速收发器分支：从光芯片、DSP、Driver/TIA、光引擎、连接器、封装测试到AI交换机端口',
    scope: '产业定位：光通信产业链 → 数据中心光互联/光传输设备 → 光模块。光模块不是整个光通信产业，只是插在交换机、网卡、路由器等设备端口上的光收发器；光芯片又只是光模块上游BOM里的核心高壁垒部件之一。',
    thesis: 'AI推动光模块暴涨的逻辑不是“光通信整体变好”这么粗，而是GPU集群让短距高速端口数量暴增，并把端口速率从400G推向800G、1.6T甚至3.2T。光模块需要拆成光芯片、DSP/Retimer、Driver/TIA、TOSA/ROSA或硅光光引擎、FAU/MPO连接器、PCB/电源/散热、封装测试和下游交换机端口。越往1.6T/CPO走，越容易暴涨的是CW光源、硅光PIC、FAU耦合、线性Driver/TIA、测试设备和具备系统交付能力的头部模块厂。',
    color,
    width: 3100,
    height: 1900,
    lanes: ['光通信定位', '光模块BOM', '制造/路线/测试', '下游需求与市场'],
    nodes: [
      node({
        id: 'position',
        label: '光通信中的位置',
        kind: 'industry',
        x: 80,
        y: 120,
        summary: '光通信是大产业，光模块只是设备端口上的光电转换收发器分支。',
        flow: { title: '光通信层级关系', steps: ['光通信产业', '光纤/光器件/传输设备', '光模块', '光芯片/DSP/连接器等BOM', 'AI交换机/NIC端口'] },
        article: [
          { title: '先把层级放正', body: '光通信是用光信号承载信息传输的大产业，覆盖光纤光缆、光器件、光模块、光传输设备、交换路由设备、运营商网络、海底光缆和数据中心互联。光模块只是其中的一个设备端口部件，负责把设备内部的高速电信号转换成适合光纤传输的光信号，并在接收端再把光信号还原成电信号。' },
          { title: 'AI拉动的是哪一段', body: 'AI数据中心最先拉动的是数据中心内部和园区互联的高速短距光模块，尤其是800G DR/FR、未来1.6T以及与高容量交换机绑定的LPO/CPO路线。运营商骨干和海缆也会受益，但传导链条更长，不能把AI光模块景气直接等同整个光通信景气。' }
        ],
        table: {
          title: '光通信主要分支',
          headers: ['分支', '核心产品', '和AI的关系'],
          rows: [
            ['光纤光缆', '预制棒、单模/多模光纤、海缆', '提供物理传输介质，AI园区布线和DCI扩容受益'],
            ['光模块', '400G/800G/1.6T收发模块', 'AI最直接拉动，端口数量和速率双升'],
            ['光传输设备', 'OTN、ROADM、OXC、相干系统', '跨园区/跨城DCI和云骨干扩容受益'],
            ['交换路由设备', 'AI交换机、路由器、NIC/DPU', '决定光模块采购规格和数量']
          ]
        },
        tech: ['光模块位于设备SerDes和光纤之间，是物理层接口。', '高速短距通常关注PAM4、FEC、功耗、散热、误码率和互操作。'],
        upstream: ['光纤预制棒', '光芯片', 'DSP', '连接器', '封装测试'],
        downstream: ['交换机', 'NIC/DPU', 'AI训练集群', 'DCI'],
        drivers: ['AI东西向流量增加', '交换芯片容量升级', '端口速率代际切换'],
        market: ['AI周期最先兑现到高速数据中心光模块，随后传导到相干DCI和光传输设备。'],
        companies: ['中际旭创', '新易盛', 'Coherent', 'Arista', 'NVIDIA', 'Ciena'],
        risks: ['把光模块景气误判为所有光通信分支同步景气', '客户集中', '价格周期']
      }),
      node({
        id: 'optics',
        label: '什么是光模块',
        kind: 'core',
        x: 520,
        y: 150,
        summary: '光模块是标准化光收发器，完成电光转换、光电转换、高速信号处理和光纤接口。',
        drillKey: 'l3-optics',
        flow: { title: '光模块内部信号链', steps: ['Host ASIC/SerDes', 'DSP/Retimer', 'Driver', '激光器/调制器', '光纤', '探测器', 'TIA', 'Host SerDes'] },
        article: [
          { title: '发送端怎么工作', body: '交换芯片或网卡输出高速电信号，DSP进行均衡、FEC和链路训练，Driver把电信号放大到足以驱动激光器或调制器；传统EML路线中激光器和调制器集成在InP芯片里，硅光路线则通常由外置CW激光器供光，再在硅光PIC中调制。' },
          { title: '接收端怎么工作', body: '来自光纤的光信号先进入接收光路，由PIN/APD或Ge探测器转换成微弱电流，TIA把电流放大成电压信号，DSP再做时钟恢复、均衡和误码纠正，最终交回交换芯片或网卡。' },
          { title: '为什么不是简单组装', body: '光模块是光学、半导体、高速模拟、电磁兼容、热设计和自动化测试的混合系统。800G/1.6T时代，任何一个小环节的插损、噪声、温漂、PCB损耗或散热不足都会造成误码率上升或功耗超标。' }
        ],
        table: {
          title: '光模块核心参数',
          headers: ['参数', '含义', '产业影响'],
          rows: [
            ['速率', '400G/800G/1.6T等总吞吐', '代际切换带来ASP和技术壁垒提升'],
            ['距离', 'SR/DR/FR/LR/ZR对应不同传输距离', '决定光芯片、DSP和光纤方案'],
            ['功耗', '每模块或每bit能耗', '决定交换机端口密度和散热成本'],
            ['BER/TDECQ/OMA', '误码、发射质量和光调制幅度', '决定客户认证和批量交付']
          ]
        },
        tech: ['OSFP/QSFP-DD是800G常见封装形态。', '1.6T通常走8x200G或4x400G lane。', '短距AI集群更看重功耗、成本、交付和互操作。'],
        upstream: ['光芯片', 'DSP/Retimer', 'Driver/TIA', 'FAU/MPO', 'PCB/散热件'],
        downstream: ['交换机端口', 'NIC/DPU', 'Leaf-Spine网络', 'DCI'],
        drivers: ['GPU服务器和交换机端口数量增长', '单端口带宽升级', '训练通信和推理流量持续增长'],
        market: ['800G是放量逻辑，1.6T是规格升级逻辑，CPO是价值链重构逻辑。'],
        companies: ['中际旭创', '新易盛', 'Coherent', 'Fabrinet', 'Finisar/II-VI'],
        risks: ['客户压价', '库存周期', '规格路线切换']
      }),
      node({
        id: 'opticalchip',
        label: '光芯片：定义 / 构成 / 平台',
        kind: 'component',
        x: 980,
        y: 80,
        summary: '光芯片是光模块内部完成发光、调制、探测和片上光路处理的器件层，不等于整个光模块。',
        drillKey: 'l3-laser',
        article: [
          { title: '先把定义放正', body: '光芯片不是整个光模块，而是光模块内部最核心的器件层。模块是系统级产品，里面除了光芯片，还包括DSP、Driver/TIA、连接器、散热、电源和封装结构。光芯片主要负责光学信号本身：把电信号写进光里，或者把光还原成电。' },
          { title: '它内部其实是并行部件', body: '从功能上看，光芯片至少可以拆成六个并行模块：光源、调制器、探测器、无源波导/耦合器、热调控、和电接口。不同技术路线的区别，不在于这些功能是否存在，而在于它们被集成到哪一颗芯片上、用什么材料来做、哪些功能仍然留在外部。' },
          { title: '为什么要单独深挖', body: '光芯片决定模块的带宽、插损、功耗、良率和长期路线。800G阶段EML仍有强需求；往1.6T和CPO走时，硅光PIC、外置CW光源、FAU耦合和高性能调制平台的重要性会持续上升。' }
        ],
        table: {
          title: '光芯片内部的并行功能块',
          headers: ['功能块', '作用', '常见实现'],
          rows: [
            ['光源', '产生稳定连续光', 'DFB、EML中的激光段、外置CW激光器'],
            ['调制器', '把高速电信号写入光波', 'EAM、MZM、微环、TFLN调制器'],
            ['探测器', '把光信号转成电流', 'PIN、APD、Ge探测器'],
            ['无源光路', '传输、分光、合波、耦合', '波导、MMI、AWG、耦合器'],
            ['热调控', '稳定工作点和补偿温漂', '热光相移器、温控单元'],
            ['电接口', '连接Driver/TIA/DSP与芯片', '焊盘、倒装焊、金属互连']
          ]
        },
        tech: ['激光器负责产生光，调制器把信息写入光，探测器把光转成电流。', '硅光PIC擅长片上无源光路和多通道集成，但硅本身不能高效发光。', '薄膜铌酸锂擅长高性能调制，但通常不单独承担完整收发链。'],
        upstream: ['InP / GaAs / SOI / LNOI晶圆', '外延', '光刻刻蚀', '耦合封装', '晶圆级测试'],
        downstream: ['TOSA/ROSA', '硅光模块', '可插拔模块', 'CPO光引擎'],
        drivers: ['单lane速率上升', '端口功耗受限', 'CPO要求更高集成度', '外置光源和高性能调制需求上升'],
        market: ['CW光源、硅光PIC、EML、Ge探测器、TFLN调制器和耦合封装可能成为高弹性环节。'],
        companies: ['Lumentum', 'Coherent', '源杰科技', '光迅科技', 'Intel Silicon Photonics', 'HyperLight'],
        risks: ['良率', '可靠性认证', '硅光路线导入不及预期', '调制平台成熟度不一致']
      }),
      node({
        id: 'dsp',
        label: 'DSP / Retimer',
        kind: 'component',
        x: 980,
        y: 330,
        summary: '高速电信号处理芯片，负责PAM4均衡、FEC、时钟恢复和链路训练。',
        article: [
          { title: '为什么DSP功耗越来越敏感', body: 'PAM4信号每个符号携带2bit，对信噪比更敏感。高速信号经过PCB、连接器、调制器和探测器后会产生码间串扰和噪声，DSP必须用均衡、CDR和FEC恢复信号。速率越高，DSP越复杂、功耗越高，最终挤占交换机端口功耗预算。' }
        ],
        table: {
          title: 'DSP、Retimer、LPO差异',
          headers: ['方案', '解决什么', '代价'],
          rows: [
            ['DSP', '完整均衡/FEC/CDR，链路鲁棒', '功耗和成本高'],
            ['Retimer', '重定时和部分均衡', '功能弱于DSP'],
            ['LPO', '减少DSP，走线性直驱', '距离短、互操作和调试难']
          ]
        },
        tech: ['PAM4均衡', 'FEC前向纠错', 'CDR时钟恢复', 'SerDes链路训练'],
        upstream: ['先进制程', '高速ADC/DAC', 'SerDes IP'],
        downstream: ['800G/1.6T模块', '交换机兼容', '链路稳定性'],
        drivers: ['速率提升带来信号完整性压力。'],
        market: ['DSP龙头、线性方案、测试设备和SerDes IP持续受益。'],
        companies: ['Marvell', 'Broadcom', 'Credo', 'MaxLinear'],
        risks: ['LPO替代部分DSP', '功耗过高', '先进制程成本']
      }),
      node({
        id: 'drivertia',
        label: 'Driver / TIA',
        kind: 'component',
        x: 980,
        y: 570,
        summary: '发射端驱动激光器/调制器，接收端放大探测器微弱电流。',
        tech: ['Driver要提供高速摆幅和良好线性度。', 'TIA要在低噪声下放大微弱光电流。', '200G/lane后封装寄生和电源噪声显著影响性能。'],
        upstream: ['高速模拟IC', '封装走线', '电源完整性'],
        downstream: ['TOSA/ROSA', '硅光PIC', 'DSP'],
        drivers: ['单lane速率从100G向200G升级。'],
        market: ['高带宽Driver/TIA、线性TIA、共封装短互连方案增长。'],
        companies: ['MACOM', 'Semtech', 'Marvell', 'Broadcom'],
        risks: ['噪声和功耗折中', '高速测试困难', '被集成进DSP或光引擎']
      }),
      node({
        id: 'opticalengine',
        label: 'TOSA / ROSA / 光引擎',
        kind: 'assembly',
        x: 980,
        y: 810,
        summary: '把光芯片、透镜、隔离器、探测器、FAU等封成发射/接收光组件。',
        tech: ['TOSA是发射光组件，ROSA是接收光组件。', '硅光模块会形成更集成的光引擎，CPO进一步靠近交换ASIC。', '主动对准、耦合损耗、热循环可靠性决定良率。'],
        upstream: ['光芯片', '透镜/隔离器', 'FAU', '陶瓷/金属管壳'],
        downstream: ['光模块整机', 'CPO光引擎'],
        drivers: ['高速多通道提高封装复杂度和单件价值。'],
        market: ['精密光器件、FAU、主动对准设备和光引擎封装受益。'],
        companies: ['天孚通信', 'Coherent', 'Fabrinet', '中际旭创'],
        risks: ['封装节拍慢', '耦合良率', '温循可靠性']
      }),
      node({
        id: 'connector',
        label: 'FAU / MPO / LC连接器',
        kind: 'component',
        x: 980,
        y: 1050,
        summary: '光从模块进入光纤的机械光学接口。',
        article: [
          { title: '为什么连接器也会变贵', body: '硅光和多通道模块需要把多根光纤精准耦合到芯片或光引擎上。FAU光纤阵列、MPO/MTP高密连接器、端面研磨和主动对准决定插损与良率。1.6T和CPO不是简单多插几根线，而是对微米级对准和自动化测试提出更高要求。' }
        ],
        tech: ['FAU把多芯光纤精准排列到光芯片或透镜阵列前。', 'MPO/MTP适合高密度多芯连接，LC常用于双芯连接。', '端面清洁、插损、回损和对准精度决定链路质量。'],
        upstream: ['陶瓷插芯', '光纤阵列', '研磨设备', '检测设备'],
        downstream: ['光模块', '机房布线', '交换机端口'],
        drivers: ['多通道硅光和CPO提高精密连接器价值量。'],
        market: ['精密FAU、MPO连接器、清洁检测和自动化耦合设备增长。'],
        companies: ['天孚通信', 'US Conec', 'Senko', '长飞光纤'],
        risks: ['端面污染', '对准良率', '价格竞争']
      }),
      node({
        id: 'pcbthermal',
        label: 'PCB / 电源 / 散热',
        kind: 'component',
        x: 980,
        y: 1290,
        summary: '高速电通道、供电完整性和模块散热的基础。',
        tech: ['高速PCB要控制阻抗、损耗、串扰和回流路径。', '800G/1.6T模块功耗高，OSFP/QSFP-DD散热结构影响可靠性。', '电源噪声会影响激光器、Driver和DSP。'],
        upstream: ['低损耗板材', '电源管理IC', '导热材料', '结构件'],
        downstream: ['模块良率', '温度范围', '交换机端口密度'],
        drivers: ['速率和功耗同时提升，模块热设计从配角变成关键。'],
        market: ['低损耗PCB、散热片、导热材料、PMIC和热仿真服务增长。'],
        companies: ['生益科技', '沪电股份', 'Delta', 'Laird'],
        risks: ['热失效', '信号完整性不达标', '材料成本']
      }),
      node({
        id: 'specs',
        label: '规格：SR/DR/FR/LR/ZR',
        kind: 'route',
        x: 1440,
        y: 150,
        summary: '光模块按距离、光纤类型和调制方式分化，不同规格对应不同BOM。',
        table: {
          title: '常见高速光模块规格',
          headers: ['规格', '距离/场景', '关键器件'],
          rows: [
            ['SR/VR', '机房短距，多模或超短距', 'VCSEL、多模光纤、低成本封装'],
            ['DR', '约500m单模，AI机房常见', 'EML/硅光、并行单模、FAU'],
            ['FR', '2km级数据中心互联', 'WDM、EML/硅光、温控'],
            ['LR/ZR', '10km到80km+ DCI/城域', '相干DSP、窄线宽激光、光放大']
          ]
        },
        tech: ['距离越长，链路预算、接收灵敏度、DSP复杂度和光源要求越高。', 'AI训练集群大量需求集中在DR/FR等数据中心内部和园区互联规格。'],
        upstream: ['光芯片', 'DSP', '连接器', '光纤类型'],
        downstream: ['交换机端口', 'DCI设备', '云骨干'],
        drivers: ['不同距离场景同时升级到更高速率。'],
        market: ['AI短距DR需求最强，DCI扩容带动相干模块。'],
        companies: ['中际旭创', '新易盛', 'Coherent', 'Cisco'],
        risks: ['规格切换', '客户定制化', '库存错配']
      }),
      node({
        id: 'inp',
        label: '上游材料平台：InP',
        kind: 'route',
        x: 1440,
        y: 430,
        summary: 'InP不是模块路线，而是光芯片上游最关键的材料平台之一，决定能否高效发光并单片集成激光与调制。',
        article: [
          { title: '为什么InP重要', body: 'InP是直接带隙材料，适合在光通信常用波长附近高效发光，因此能做激光器、EML、光放大器和部分探测器。它和InGaAsP、InGaAlAs等材料体系结合后，能把发光、调制和探测做成真实可量产的发射器件。' },
          { title: '它和后面几条路线的关系', body: 'EML本身就是典型InP路线；硅光通常也没有摆脱InP，而是把InP从主PIC上移到外置CW激光器；薄膜铌酸锂如果要形成完整发射链，也常常需要外部激光源。因此InP不是旧时代遗产，而是很多新路线仍然依赖的光源基础。' }
        ],
        table: {
          title: 'InP在产业链中的位置',
          headers: ['层级', 'InP承担什么', '为什么难替代'],
          rows: [
            ['材料平台', '提供激光器和EAM所需的有源材料体系', '硅本身不擅长高效发光'],
            ['器件层', '做DFB、EML、SOA、部分探测器', '需要外延、光栅、可靠性工艺积累'],
            ['系统层', '为硅光和部分TFLN方案提供外置CW光源', '新路线经常换集成边界，不一定换掉InP']
          ]
        },
        tech: ['InP平台擅长有源光器件。', 'EML、DFB和外置CW激光器都深度依赖InP产业链。', '真正的瓶颈不是材料名称，而是衬底、外延、光栅、良率和寿命控制。'],
        upstream: ['InP衬底', 'InGaAsP / InGaAlAs外延', '光栅工艺', '高可靠性老化'],
        downstream: ['EML芯片', 'DFB激光器', '外置CW光源', '硅光发射链'],
        drivers: ['高速光模块向200G/lane升级。', '硅光与CPO同时推高CW激光器需求。'],
        market: ['InP衬底、外延、EML、DFB和外置CW光源可能持续紧俏。'],
        companies: ['Coherent', 'Lumentum', '住友电工', '源杰科技', '光迅科技'],
        risks: ['衬底和外延供给集中', '良率爬坡慢', '寿命和一致性验证周期长']
      }),
      node({
        id: 'chiproutes',
        label: '光芯片路线：EML / 硅光 / 薄膜铌酸锂',
        kind: 'route',
        x: 1440,
        y: 760,
        summary: '这三条是芯片与器件层路线，比较的是“发光、调制、探测和集成边界”怎么分工，不是系统级互连形态。',
        article: [
          { title: 'EML是什么', body: 'EML是电吸收调制激光器，本质是在一颗InP芯片上把DFB激光器和EAM调制器做在一起。它的优点是成熟、可靠、发光和调制边界清楚，不需要外置CW光源，因此今天在数据中心DR/FR等场景里仍然很强。' },
          { title: '硅光是什么', body: '硅光真正擅长的是片上无源光路、多通道耦合和大规模集成，不是自己高效发光。它常见的现实做法是外置InP CW激光器供光，再在硅光PIC上完成分光、调制、合波和部分探测，因此它和InP更多是互补而不是简单替代。' },
          { title: '薄膜铌酸锂是什么', body: '薄膜铌酸锂更像高性能调制平台，优势在强电光效应、低损耗和高带宽。它最值得关注的是MZM调制器能力，但如果要做完整收发链，通常仍需要外部激光源和探测器，因此现阶段更接近“高端调制器平台”，而不是完整主流收发平台。' }
        ],
        table: {
          title: '光芯片路线对比',
          headers: ['路线', '核心边界', '最强优势', '主要短板'],
          rows: [
            ['EML', 'InP上单片集成发光+调制', '成熟量产，不需要外置CW光源', '多通道扩展和功耗压力'],
            ['硅光', '硅PIC负责光路和调制，光源常外置', '高集成、多通道、适合1.6T/CPO', '外置CW光源、耦合封装和热调复杂'],
            ['薄膜铌酸锂', '高性能调制器平台，可与外部光源组合', '高带宽、低损耗、低驱动电压潜力', '完整收发链仍依赖异质集成，成熟度不足']
          ]
        },
        tech: ['EML比较的是有源芯片集成方式。', '硅光比较的是多通道PIC集成能力。', 'TFLN比较的是调制器性能平台。'],
        upstream: ['InP平台', 'SOI硅光晶圆', 'LNOI薄膜铌酸锂晶圆', '外置CW光源', '异质集成工艺'],
        downstream: ['可插拔模块', '硅光光引擎', '未来CPO发射链'],
        drivers: ['单lane速率提升', '端口功耗受限', '多通道密度提高', '高性能调制需求上升'],
        market: ['EML芯片、CW光源、硅光PIC、Ge探测器、TFLN调制器和耦合封装都有弹性，但兑现节奏不同。'],
        companies: ['Lumentum', 'Coherent', 'Intel', 'Cisco', 'HyperLight', 'Polariton'],
        risks: ['把调制平台误当完整系统路线', '把硅光误解为完全摆脱InP', '新路线量产进度慢']
      }),
      node({
        id: 'routes',
        label: '光互连方案：可插拔 / LPO / CPO / 电互连',
        kind: 'route',
        x: 1440,
        y: 1120,
        summary: '这一层比较的是系统级互连形态：模块放在哪里、DSP是否保留、光电转换边界放在哪里，以及在哪些距离下电互连仍然成立。',
        article: [
          { title: '为什么要和光芯片路线分开', body: 'EML、硅光、薄膜铌酸锂讲的是芯片器件怎么做；可插拔、LPO、CPO、电互连讲的是系统里怎么连。前者关心光源和调制怎么实现，后者关心模块是否可插拔、DSP是否保留、交换ASIC到光引擎的电距离有多长。两层如果混在一起，读者会误以为LPO和EML是同一维度。' },
          { title: '电互连不是缺席者', body: '在极短距离内，电芯片/电互连方案仍然成立，比如板级铜互连、AEC、背板、封装内电I/O。它的优势是没有光电转换损耗，链路管理简单；但一旦距离、带宽密度和损耗上升到机架级和园区级，电互连会快速遇到衰减、串扰、功耗和面板密度瓶颈，这就是为什么AI集群大规模互连最终还是回到光。' }
        ],
        table: {
          title: '系统级互连路线对比',
          headers: ['路线', '系统边界', '解决什么问题', '新增瓶颈'],
          rows: [
            ['传统可插拔光模块', '光模块在前面板，可维护性最好', '成熟交付，替换方便', '面板密度和功耗压力'],
            ['LPO', '保留可插拔，但尽量减少DSP', '降低功耗和成本', '互操作、距离和链路稳定性'],
            ['CPO', '把光引擎靠近交换ASIC', '缩短电距离，提高端口密度', '可维护性、外置光源、封装良率'],
            ['电互连/电芯片方案', '尽量不做光电转换，走铜或封装内电链路', '超短距下功耗和结构简单', '距离、损耗、串扰、面板密度限制']
          ]
        },
        tech: ['可插拔强调运维便利。', 'LPO强调减少DSP。', 'CPO强调缩短交换芯片到光引擎的电路径。', '电互连强调在足够短距离内避免不必要的光电转换。'],
        upstream: ['EML芯片', '硅光PIC', 'CW光源', '线性Driver/TIA', '先进封装', '低损耗铜缆/AEC'],
        downstream: ['800G/1.6T模块', '高容量交换机', 'AI核心网络', '板级和封装级互连'],
        drivers: ['交换芯片容量提升后，端口功耗、面板密度和系统维护方式同时成为瓶颈。'],
        market: ['可插拔阶段利好多数光模块厂；LPO阶段利好线性链路和互操作方案；CPO阶段利好CW光源、硅光光引擎和先进封装；电互连阶段利好AEC和高速铜互连。'],
        companies: ['Broadcom', 'NVIDIA', 'Ayar Labs', 'Marvell', 'Intel', 'Credo'],
        risks: ['路线导入节奏', '标准不统一', '可维护性争议', '把电互连的适用距离高估']
      }),
      node({
        id: 'testing',
        label: '封装 / 测试 / 可靠性',
        kind: 'manufacturing',
        x: 1440,
        y: 1480,
        summary: '光模块量产是高速光电混合系统的测试、校准和可靠性工程。',
        article: [
          { title: '测试为什么会成为瓶颈', body: '高速模块出厂前要做眼图、BER、OMA、TDECQ、接收灵敏度、温循、老化和互操作测试。1.6T通道更多、速率更高，测试时间和设备成本上升。硅光多了晶圆级光测试、耦合测试和热调校准；CPO多了系统级封装验证；电互连路线则把压力更多转移到高速电测试和整机SI验证。' }
        ],
        tech: ['误码仪、采样示波器、光谱仪、温箱和自动化夹具是关键测试设备。', '客户认证通常需要长周期可靠性数据。'],
        upstream: ['高速测试设备', '自动化夹具', '温循老化', '校准算法'],
        downstream: ['客户认证', '量产良率', '交付节奏'],
        drivers: ['800G/1.6T放量使测试产能成为隐性瓶颈。'],
        market: ['测试设备、自动化校准、老化服务和光模块代工受益。'],
        companies: ['Keysight', 'Anritsu', 'Fabrinet', '中际旭创', '新易盛'],
        risks: ['测试节拍慢', '设备投资高', '认证失败']
      }),
      node({
        id: 'switchport',
        label: '交换机 / NIC端口',
        kind: 'downstream',
        x: 1910,
        y: 330,
        summary: '光模块插入交换机或服务器网卡端口，成为AI网络物理收发接口。',
        tech: ['交换机ASIC通过SerDes连接前面板光模块。', 'NIC/DPU通过PCIe接入服务器，再通过光模块进入网络。', '端口功耗影响交换机整机散热和端口密度。'],
        upstream: ['光模块', '交换ASIC', 'NIC/DPU', '散热系统'],
        downstream: ['Leaf-Spine网络', 'RDMA', 'NCCL训练'],
        drivers: ['GPU服务器数量和交换机radix提升。'],
        market: ['800G交换机端口、NIC、光模块同步放量。'],
        companies: ['Arista', 'NVIDIA', 'Cisco', 'Broadcom', '华为'],
        risks: ['端口功耗过高', '互操作问题', '交换机供给不足']
      }),
      node({
        id: 'aicluster',
        label: 'AI训练/推理集群',
        kind: 'demand',
        x: 2350,
        y: 570,
        summary: '光模块需求暴涨的最终来源。',
        article: [
          { title: '量价逻辑', body: '量来自GPU服务器和交换机端口数量，价来自速率代际、良率难度和新技术BOM提升。800G阶段是出货量放大，1.6T阶段是规格升级和技术壁垒提升，CPO阶段可能重构价值分配。' }
        ],
        tech: ['训练需要低延迟高带宽，推理需要高并发和稳定服务网络。', 'MoE、长上下文、RAG和Agent会增加东西向流量。'],
        upstream: ['交换机端口', '光模块', '光纤布线', 'RDMA协议栈'],
        downstream: ['基础模型', '推理API', '企业AI应用'],
        drivers: ['AI资本开支', 'GPU集群规模', '模型通信模式', '推理调用量'],
        market: ['最可能暴涨：800G/1.6T光模块、硅光/CW光源、FAU、测试设备、CPO光引擎。'],
        companies: ['AWS', 'Azure', 'Google', 'Meta', 'CoreWeave', 'OpenAI'],
        risks: ['AI Capex放缓', '价格压降', '客户自研和供应商切换']
      })
    ],
    edges: [
      ['position', 'optics'], ['optics', 'opticalchip'], ['optics', 'dsp'], ['optics', 'drivertia'], ['optics', 'opticalengine'],
      ['optics', 'connector'], ['optics', 'pcbthermal'], ['opticalchip', 'inp'], ['opticalchip', 'chiproutes'],
      ['inp', 'chiproutes'], ['chiproutes', 'routes'], ['opticalchip', 'opticalengine'], ['drivertia', 'opticalengine'],
      ['connector', 'opticalengine'], ['pcbthermal', 'testing'], ['dsp', 'testing'], ['opticalengine', 'testing'],
      ['specs', 'routes'], ['chiproutes', 'testing'], ['routes', 'testing'], ['testing', 'switchport'], ['switchport', 'aicluster']
    ]
  };

  graphs['l3-network'] = {
    title: 'L3 AI网络通信深度图谱',
    subtitle: '从交换芯片、SerDes、光纤布线、NIC/DPU、RDMA/NCCL到训练/推理流量的系统级拆解',
    scope: '产业定位：网络通信层不是单一光模块，而是把GPU服务器、交换机、光纤、NIC/DPU和通信软件组织成大规模分布式计算Fabric。光模块是物理链路之一，交换芯片、RDMA协议、拓扑和集合通信决定GPU能否真正跑满。',
    thesis: 'AI网络的瓶颈不只是“买多少800G光模块”，而是交换芯片容量、SerDes速率、光纤布线、NIC/DPU卸载、RDMA无损网络、NCCL集合通信、拓扑感知调度和拥塞控制共同决定的系统效率。万卡训练里一个慢链路、一个PFC风暴或一个错误拓扑都可能拖垮整体MFU；推理时代则会把网络压力从训练同步扩展到KV Cache、RAG和Agent服务间东西向流量。',
    color,
    width: 3100,
    height: 1900,
    lanes: ['物理介质', '交换/接入硬件', '协议/软件', '训练推理需求'],
    nodes: [
      node({
        id: 'fiber',
        label: '光纤光缆 / 布线系统',
        kind: 'component',
        x: 80,
        y: 150,
        summary: 'AI网络的物理道路，负责机房内、园区内和跨园区光信号传输。',
        drillKey: 'l3-fiber',
        article: [
          { title: '光纤在AI网络中的位置', body: '机房内大量使用MPO/MTP高密连接、单模并行光纤或AOC/DAC短连；园区和跨城互联依赖单模光纤和相干传输。端面清洁、弯曲半径、插损和标签管理看似低端，但任何布线错误都会造成误码和训练掉速。' }
        ],
        tech: ['G.652D/G.654E单模光纤用于长距和低损耗传输。', 'MPO/MTP适合高密度多芯布线。', 'OTDR、插损和端面检测是验收关键。'],
        upstream: ['预制棒', '高纯石英', '连接器', '布线管理系统'],
        downstream: ['光模块', 'Leaf-Spine网络', 'DCI'],
        drivers: ['AI机房端口密度上升', '园区多机房互联', '云骨干扩容'],
        market: ['高密布线、连接器、检测设备和智能光纤管理需求增长。'],
        companies: ['长飞光纤', '中天科技', 'Corning', 'Prysmian', '天孚通信'],
        risks: ['端面污染', '布线错误', '海缆路由地缘风险']
      }),
      node({
        id: 'switch',
        label: '交换芯片 / SerDes / PAM4',
        kind: 'product',
        x: 570,
        y: 170,
        summary: '决定AI网络端口速率、交换容量、缓冲、遥测和拥塞控制能力。',
        drillKey: 'l3-switch',
        flow: { title: '交换机数据路径', steps: ['GPU服务器NIC', '光模块/线缆', '交换机SerDes', 'Switch ASIC', '队列/调度/Telemetry', '下一跳交换机或服务器'] },
        article: [
          { title: '为什么交换芯片是网络核心', body: '光模块提供链路，交换芯片决定这些链路如何被组织成Fabric。AI交换机需要高radix、高吞吐、低时延、低丢包和强遥测。端口从400G到800G再到1.6T，背后是112G/224G PAM4 SerDes、低损耗PCB、Retimer、散热和交换ASIC工艺的同步升级。' },
          { title: 'PAM4和SerDes难点', body: 'PAM4用四个电平传输两比特，频谱效率高但噪声容限低。SerDes不仅要跑得快，还要在真实PCB、连接器、光模块和温度环境下保持眼图裕度。224G SerDes会显著提高交换芯片、封装和板级设计门槛。' }
        ],
        table: {
          title: '交换芯片关键指标',
          headers: ['指标', '含义', 'AI影响'],
          rows: [
            ['交换容量', '51.2T/102.4T等总吞吐', '决定可支持多少高速端口'],
            ['SerDes速率', '112G/224G PAM4', '决定800G/1.6T端口实现方式'],
            ['Buffer/队列', '拥塞时缓存与调度能力', '影响RoCE尾延迟和PFC风险'],
            ['Telemetry', 'INT、队列、丢包、延迟监测', '决定大集群排障和自动调优能力']
          ]
        },
        tech: ['交换ASIC、SerDes、Retimer、低损耗PCB、NOS软件共同构成交换机平台。', 'AI网络常用Clos/Leaf-Spine或Dragonfly+拓扑。'],
        upstream: ['先进制程', 'SerDes IP', '高速封装', '光模块', 'NOS软件'],
        downstream: ['RoCE/IB网络', '训练Fabric', '推理服务网络'],
        drivers: ['GPU集群从千卡走向万卡，二分带宽必须提升。'],
        market: ['高端交换芯片、AI交换机、Retimer、低损耗PCB和网络遥测软件受益。'],
        companies: ['Broadcom Tomahawk', 'NVIDIA Spectrum', 'Cisco Silicon One', 'Marvell', 'Arista'],
        risks: ['芯片供应集中', '功耗散热', 'PFC拥塞扩散']
      }),
      node({
        id: 'nic',
        label: 'NIC / DPU / SmartNIC',
        kind: 'product',
        x: 570,
        y: 570,
        summary: 'GPU服务器接入AI网络的入口，并承担RDMA、虚拟化、安全和存储卸载。',
        drillKey: 'l3-dpu',
        article: [
          { title: 'NIC和DPU的区别', body: '普通NIC主要负责网络收发、队列和RDMA；DPU/SmartNIC在网卡上加入ARM核、加密、安全策略、虚拟交换和存储协议卸载，使云厂商可以把租户隔离、安全和存储访问从CPU迁移到网卡侧。AI云多租户和裸金属服务会提高DPU价值。' }
        ],
        tech: ['RDMA verbs、SR-IOV、GPUDirect RDMA、NVMe-oF、IPsec/TLS卸载是关键能力。', 'PCIe 5.0/6.0带宽和NUMA拓扑会影响实际吞吐。'],
        upstream: ['网卡ASIC', 'PCIe接口', '固件驱动', '安全模块'],
        downstream: ['GPU服务器', '分布式存储', '云裸金属', '多租户隔离'],
        drivers: ['AI云需要性能、隔离和安全同时成立。'],
        market: ['800G NIC、DPU、NVMe-oF、云安全卸载和可观测性工具增长。'],
        companies: ['NVIDIA ConnectX/BlueField', 'Broadcom', 'Marvell', 'Intel IPU', 'AMD Pensando'],
        risks: ['驱动/固件不稳定', 'DPU可观测性不足', 'PCIe瓶颈']
      }),
      node({
        id: 'rdma',
        label: 'RDMA / RoCE / InfiniBand',
        kind: 'protocol',
        x: 1060,
        y: 260,
        summary: '降低跨服务器通信延迟和CPU开销，使GPU集群能高效同步参数和数据。',
        drillKey: 'l3-fabric',
        article: [
          { title: '为什么训练需要RDMA', body: '大模型训练不断在GPU之间同步梯度、参数、激活和专家路由数据。如果通信经过传统TCP/IP内核协议栈，CPU开销和延迟会拖慢训练。RDMA允许网卡绕过内核直接访问远端内存，配合GPUDirect可直接访问GPU内存。' },
          { title: 'InfiniBand和RoCE差异', body: 'InfiniBand是专用高性能网络，生态成熟、拥塞控制强，但成本和供应更集中；RoCE跑在以太网上，成本和生态更开放，但需要PFC/ECN/DCQCN等机制把以太网调成近似无损网络，运维复杂度更高。' }
        ],
        table: {
          title: 'IB与RoCE对比',
          headers: ['维度', 'InfiniBand', 'RoCE以太网'],
          rows: [
            ['生态', 'NVIDIA/Mellanox强绑定，训练成熟', '以太网生态开放，厂商更多'],
            ['拥塞控制', '原生面向HPC', '依赖PFC/ECN/DCQCN等配置'],
            ['成本', '整体成本较高', '潜在成本较低但调优成本高'],
            ['风险', '供应集中', 'PFC风暴、丢包和尾延迟']
          ]
        },
        tech: ['RDMA绕过CPU内核协议栈。', 'GPUDirect RDMA允许NIC直接访问GPU内存。', 'RoCE需要PFC、ECN、DCQCN/HPCC等机制。'],
        upstream: ['NIC/DPU', '交换机', '驱动协议栈', '无损网络配置'],
        downstream: ['NCCL集合通信', '分布式训练', '存储访问'],
        drivers: ['模型并行和数据并行需要频繁同步。'],
        market: ['RDMA网卡、AI交换机、网络调优和可观测性服务增长。'],
        companies: ['NVIDIA/Mellanox', 'Arista', 'Broadcom', '华为', '锐捷网络'],
        risks: ['PFC配置错误', '丢包导致尾延迟', '跨厂商互操作']
      }),
      node({
        id: 'nccl',
        label: 'NCCL / 集合通信',
        kind: 'software',
        x: 1060,
        y: 640,
        summary: '把网络硬件转化为训练效率的软件层，决定AllReduce/AllGather等通信性能。',
        article: [
          { title: '集合通信是什么', body: '数据并行、张量并行、流水并行和MoE专家并行都会触发不同集合通信。AllReduce用于梯度同步，AllGather用于拼接分片数据，ReduceScatter用于聚合后再分发，MoE还常出现All-to-All。NCCL会根据GPU拓扑、NVLink、PCIe、IB/RoCE选择通信算法。' },
          { title: '为什么慢链路会拖全局', body: '同步训练存在木桶效应，一个慢GPU、慢NIC或拥塞路径会让整个step等待。万卡训练中，网络故障不是局部问题，而是直接降低MFU和训练经济性的问题。' }
        ],
        tech: ['Ring、Tree、NVLS、SHARP等算法/能力用于不同拓扑。', '拓扑感知调度减少跨机架和跨故障域通信。'],
        upstream: ['RDMA', 'NVLink', 'GPU驱动', '拓扑信息'],
        downstream: ['PyTorch', 'Megatron', 'DeepSpeed', 'MoE训练'],
        drivers: ['模型参数、上下文长度和集群规模扩大。'],
        market: ['通信库优化、训练性能诊断、拓扑感知调度工具价值上升。'],
        companies: ['NVIDIA NCCL', 'AMD RCCL', '华为HCCL', '云厂商训练平台团队'],
        risks: ['版本兼容', '慢链路排障难', '拓扑变化影响性能']
      }),
      node({
        id: 'nvlink',
        label: 'NVLink / NVSwitch',
        kind: 'fabric',
        x: 1060,
        y: 1020,
        summary: '节点或机架内GPU Scale-up互联，提供远高于PCIe的GPU间带宽。',
        article: [
          { title: 'Scale-up与Scale-out', body: 'Scale-up是同一服务器或机架内GPU之间的高速互联，典型是NVLink/NVSwitch；Scale-out是跨服务器/跨机架互联，典型是InfiniBand或RoCE。大模型训练两者都需要，Scale-up解决单任务内部高频通信，Scale-out解决集群扩展。' }
        ],
        tech: ['NVLink提供GPU间高带宽低延迟互联。', 'NVSwitch形成多GPU交换矩阵。', 'GB200/Rubin整柜把多个GPU组织成更大统一计算域。'],
        upstream: ['NVLink芯片', '高速背板/铜缆', '拓扑固件'],
        downstream: ['NVL72/NVL144', '模型并行', '长上下文推理'],
        drivers: ['模型规模和上下文长度提高单任务内存与通信需求。'],
        market: ['整柜服务器、背板连接、铜缆和NVIDIA生态绑定增强。'],
        companies: ['NVIDIA', 'Mellanox', '服务器ODM'],
        risks: ['生态封闭', '成本高', '替代方案兼容差']
      }),
      node({
        id: 'topology',
        label: '拓扑 / 拥塞控制 / Telemetry',
        kind: 'software',
        x: 1540,
        y: 410,
        summary: '把硬件带宽转化为稳定训练效率的系统工程。',
        article: [
          { title: '为什么拓扑很重要', body: '同样数量的GPU和光模块，不同拓扑会带来完全不同的训练效率。Clos/Leaf-Spine提供较规则的二分带宽，Dragonfly+减少长路径但调度复杂。训练任务如果被分配到拓扑距离远或跨拥塞热点的GPU集合，MFU会明显下降。' },
          { title: '拥塞控制为什么难', body: 'RoCE依赖PFC避免丢包，但PFC可能造成拥塞扩散甚至PFC风暴。ECN/DCQCN/HPCC尝试提前感知拥塞并调节发送速率。真正的大规模网络需要Telemetry、队列监控、流量工程和自动化故障隔离。' }
        ],
        tech: ['PFC、ECN、DCQCN/HPCC、INT遥测、流量工程、故障重路由是关键技术。', '调度系统需要理解物理拓扑和网络健康状态。'],
        upstream: ['交换机Telemetry', 'RDMA counters', '调度系统', '日志平台'],
        downstream: ['训练平台', 'SRE排障', '容量规划'],
        drivers: ['万卡集群中少量热点、慢链路或丢包就能降低整体MFU。'],
        market: ['网络AIOps、拥塞控制软件、可观测性和集群调优服务增长。'],
        companies: ['Arista', 'NVIDIA', 'Broadcom', '云厂商网络团队'],
        risks: ['黑盒调优', '指标过多', '自动化误操作']
      }),
      node({
        id: 'dci',
        label: 'DCI / ROADM / OXC / 相干光',
        kind: 'network',
        x: 1540,
        y: 800,
        summary: '跨园区、跨城市和跨区域的数据中心互联能力。',
        drillKey: 'l3-dci',
        article: [
          { title: 'DCI和训练网络不是一回事', body: '跨园区长距离链路延迟通常不适合做强同步训练，但非常适合数据复制、模型权重分发、跨Region容灾、RAG数据同步和推理调度。DCI使用DWDM、相干模块、ROADM/OXC和光放大系统，把多波长高容量传输组织起来。' }
        ],
        tech: ['DWDM把多波长复用到一根光纤。', '相干DSP补偿色散和偏振。', 'ROADM/OXC实现光层波长或光纤级调度。'],
        upstream: ['相干DSP', '窄线宽激光器', 'WSS', 'EDFA/Raman', '光纤资源'],
        downstream: ['模型权重分发', '数据复制', '跨Region推理', '云骨干'],
        drivers: ['AI数据、模型和推理服务跨区域分布。'],
        market: ['400G-ZR/ZR+、800G相干、ROADM、OXC和海缆容量增长。'],
        companies: ['Ciena', 'Nokia', 'Infinera', '烽火通信', '华为光网络'],
        risks: ['长距延迟', '跨境合规', '海缆地缘风险']
      }),
      node({
        id: 'training',
        label: '万卡训练集群',
        kind: 'demand',
        x: 2040,
        y: 360,
        summary: '网络需求最强的下游场景，追求高MFU和低通信等待。',
        tech: ['训练集群追求高MFU，通信、存储和调度任何瓶颈都会降低GPU有效利用率。', 'MoE训练增加All-to-All通信，对网络拓扑更敏感。'],
        upstream: ['NCCL', 'RDMA', '交换机', '光模块', '拓扑调度'],
        downstream: ['基础模型', '多模态模型', '企业训练服务'],
        drivers: ['更大模型、更长上下文、更复杂Agent工具数据带来训练需求。'],
        market: ['高端交换机、RDMA网卡、光模块和集群调优服务随万卡集群建设放量。'],
        companies: ['OpenAI', 'Anthropic', 'Meta', 'xAI', 'DeepSeek'],
        risks: ['训练需求周期波动', '算力过剩', '网络故障成本极高']
      }),
      node({
        id: 'inference',
        label: '推理 / KV Cache / RAG网络',
        kind: 'demand',
        x: 2040,
        y: 760,
        summary: '推理时代网络压力从训练同步扩展到高并发东西向服务流量。',
        article: [
          { title: '推理为什么也吃网络', body: '长上下文推理需要KV Cache调度，RAG需要访问向量库和对象存储，Agent会反复调用工具和服务。单次请求可能拆成多模型、多工具、多存储访问的流水线，导致数据中心内部东西向流量显著上升。' }
        ],
        tech: ['KV Cache跨卡/跨节点调度。', 'RAG向量库和对象存储访问。', '服务网格、负载均衡和多租户隔离。'],
        upstream: ['NIC/DPU', '存储网络', '服务网格', '负载均衡'],
        downstream: ['MaaS API', '企业RAG', 'Agent应用'],
        drivers: ['推理成本下降带来调用量暴涨。'],
        market: ['DPU、东西向网络、安全隔离、负载均衡和推理调度平台增长。'],
        companies: ['OpenAI', 'AWS', 'Azure', 'Pinecone', 'Milvus/Zilliz'],
        risks: ['峰值流量', '多租户隔离', '数据安全']
      })
    ],
    edges: [
      ['fiber', 'switch'], ['fiber', 'dci'], ['switch', 'rdma'], ['nic', 'rdma'], ['rdma', 'nccl'], ['nvlink', 'nccl'],
      ['nccl', 'training'], ['topology', 'training'], ['dci', 'training'], ['nic', 'inference'], ['dci', 'inference'], ['topology', 'inference']
    ]
  };

  aliases['l3-optics'] = 'l3-optics';
  aliases['l3-laser'] = 'l3-optics';
  aliases['l3-fiber'] = 'l3-network';
  aliases['l3-switch'] = 'l3-network';
  aliases['l3-fabric'] = 'l3-network';
  aliases['l3-dpu'] = 'l3-network';
  aliases['l3-dci'] = 'l3-network';
})();
