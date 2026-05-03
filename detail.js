(function () {
  const { LAYERS, DETAIL_GRAPHS, DETAIL_ALIASES, layerColors } = window.AI_CHAIN_DATA;
  const params = new URLSearchParams(window.location.search);
  const requestedKey = params.get('node') || 'l1-power';
  const graphKey = DETAIL_ALIASES[requestedKey] || (DETAIL_GRAPHS[requestedKey] ? requestedKey : null);
  const root = document.getElementById('detailRoot');
  const titleEl = document.getElementById('detailTitle');
  const subtitleEl = document.getElementById('detailSubtitle');
  const badgeEl = document.getElementById('detailBadge');
  const fitBtn = document.getElementById('fitBtn');
  const resetBtn = document.getElementById('resetBtn');

  let graph = DETAIL_GRAPHS[graphKey];
  const requestedNode = findHomeNode(requestedKey);

  if (!graph) {
    graph = buildFallbackGraph(requestedNode);
  }

  let scale = 0.72;
  let activeId = initialActiveId();

  function findHomeNode(key) {
    for (const layer of LAYERS) {
      const node = layer.nodes.find((item) => item.key === key);
      if (node) return { layer, node };
    }
    return null;
  }

  function initialActiveId() {
    if (!graph || !graph.nodes || !graph.nodes.length) return null;
    const shortKey = requestedKey.replace(/^l\d-/, '');
    const exact = graph.nodes.find((node) => node.id === requestedKey || node.id === shortKey);
    if (exact) return exact.id;
    const drill = graph.nodes.find((node) => node.drillKey === requestedKey);
    if (drill) return drill.id;
    const labelMatch = requestedNode && graph.nodes.find((node) => node.label === requestedNode.node.name);
    if (labelMatch) return labelMatch.id;
    return graph.nodes[0].id;
  }

  function buildFallbackGraph(found) {
    const layer = found ? found.layer : LAYERS[0];
    const node = found ? found.node : layer.nodes[0];
    const base = node.key;
    return {
      title: `${node.name} 产业链待深挖图谱`,
      subtitle: '该节点已接入详情页路由，后续可按L1-L3同样结构继续扩展完整上下游。',
      thesis: `${node.name} 当前展示的是可维护的模板图谱：上游依赖、核心环节、下游需求、市场机会和风险均已预留结构。`,
      color: layer.color,
      width: 1900,
      height: 1050,
      lanes: ['上游依赖', '核心环节', '下游应用', '市场变量'],
      nodes: [
        {
          id: `${base}-up`,
          label: '上游资源与设备',
          kind: 'upstream',
          x: 130,
          y: 280,
          summary: layer.upstream.join('、'),
          tech: ['该区域用于承载原材料、核心设备、软件工具、标准和政策资源。'],
          upstream: layer.upstream,
          downstream: [node.name],
          drivers: ['由该节点的供给瓶颈和技术迭代驱动。'],
          market: ['继续补充后可拆出最可能受益的细分市场。'],
          companies: ['待补充'],
          risks: ['待补充']
        },
        {
          id: `${base}-core`,
          label: node.name,
          kind: 'core',
          x: 700,
          y: 270,
          summary: `${node.sub}。这是从首页进入的核心节点。`,
          tech: ['可按L1-L3详情图谱格式继续补充核心原理、关键参数和技术路线。'],
          upstream: layer.upstream,
          downstream: layer.downstream,
          drivers: ['AI产业链需求增长、技术升级和资本开支推动。'],
          market: ['可继续拆分量价逻辑、国产替代、供给短缺和爆发时间窗口。'],
          companies: ['待补充'],
          risks: ['待补充']
        },
        {
          id: `${base}-down`,
          label: '下游客户与应用',
          kind: 'downstream',
          x: 1260,
          y: 280,
          summary: layer.downstream.join('、'),
          tech: ['该区域用于承载直接客户、间接客户、商业化形态和应用场景。'],
          upstream: [node.name],
          downstream: layer.downstream,
          drivers: ['由模型训练、推理、Agent应用和企业AI部署需求拉动。'],
          market: ['关注采购量、单价、渗透率和替代技术。'],
          companies: ['待补充'],
          risks: ['待补充']
        },
        {
          id: `${base}-market`,
          label: '市场爆发点 / 风险',
          kind: 'market',
          x: 930,
          y: 690,
          summary: layer.bottleneck,
          tech: ['市场爆发通常来自供给短缺、技术代际切换、政策约束或下游需求突增。'],
          upstream: ['技术迭代', '供需错配', '政策与资本开支'],
          downstream: ['估值重估', '订单增长', '国产替代'],
          drivers: ['围绕瓶颈环节持续跟踪订单、价格、交期、良率和资本开支。'],
          market: [layer.bottleneck],
          companies: ['待补充'],
          risks: ['需求低于预期', '产能过快释放', '技术路线切换']
        }
      ],
      edges: [[`${base}-up`, `${base}-core`], [`${base}-core`, `${base}-down`], [`${base}-core`, `${base}-market`]]
    };
  }

  function colorForKind(kind) {
    const colors = {
      resource: '#ff6b35',
      power: '#ffd700',
      equipment: '#00d4ff',
      integration: '#00ff88',
      market: '#9d4edd',
      demand: '#ff3355',
      support: '#8ab4d4',
      engineering: '#ff9f1c',
      software: '#00ff88',
      compute: '#ff3355',
      customer: '#ffd700',
      component: '#00d4ff',
      product: '#ff9f1c',
      technology: '#9d4edd',
      protocol: '#00ff88',
      fabric: '#ff3355',
      network: '#8ab4d4',
      upstream: '#ff6b35',
      core: graph.color || '#00d4ff',
      downstream: '#00ff88',
      system: '#00d4ff',
      route: '#ffd700'
    };
    return colors[kind] || graph.color || '#00d4ff';
  }

  function setHeader() {
    titleEl.innerHTML = `${graph.title} <span>&#8600;</span>`;
    subtitleEl.textContent = graph.subtitle;
    badgeEl.textContent = `// NODE :: ${requestedKey.toUpperCase()} :: ${graphKey || 'FALLBACK'}`;
  }

  function render() {
    setHeader();
    root.innerHTML = `
      <section class="detail-thesis">
        <div class="detail-thesis-badge">// CORE THESIS</div>
        ${graph.scope ? `<div class="detail-thesis-scope">${graph.scope}</div>` : ''}
        <p>${graph.thesis}</p>
      </section>
      <section class="graph-shell">
        <div class="graph-stage" id="graphStage">
          <div class="graph-plane" id="graphPlane" style="width:${graph.width}px;height:${graph.height}px">
            <div class="graph-lanes">${renderLanes()}</div>
            <svg class="edge-layer" width="${graph.width}" height="${graph.height}" viewBox="0 0 ${graph.width} ${graph.height}">
              <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill="rgba(0,212,255,0.58)"></path>
                </marker>
              </defs>
              ${renderEdges()}
            </svg>
            ${graph.nodes.map(renderNode).join('')}
          </div>
          <div class="graph-tools">
            <button class="map-btn" id="zoomOut">&#8722;</button>
            <div class="zoom-readout" id="zoomReadout"></div>
            <button class="map-btn" id="zoomIn">+</button>
          </div>
        </div>
        <aside class="inspector">
          <div class="inspector-inner" id="inspectorInner"></div>
        </aside>
      </section>
    `;

    bindGraph();
    applyTransform();
    selectNode(activeId);
  }

  function renderLanes() {
    const laneWidth = graph.width / graph.lanes.length;
    return graph.lanes.map((lane, index) => {
      const left = index * laneWidth;
      return `<div class="lane" style="left:${left}px;width:${laneWidth}px"><span class="lane-label">${lane}</span></div>`;
    }).join('');
  }

  function findNode(id) {
    return graph.nodes.find((node) => node.id === id);
  }

  function edgePoints(source, target) {
    const from = findNode(source);
    const to = findNode(target);
    if (!from || !to) return null;
    const x1 = from.x + 280;
    const y1 = from.y + 56;
    const x2 = to.x;
    const y2 = to.y + 56;
    const mid = Math.max(80, (x2 - x1) / 2);
    return `M ${x1} ${y1} C ${x1 + mid} ${y1}, ${x2 - mid} ${y2}, ${x2} ${y2}`;
  }

  function renderEdges() {
    return graph.edges.map(([source, target]) => {
      const d = edgePoints(source, target);
      if (!d) return '';
      const related = activeId && (source === activeId || target === activeId);
      const opacity = !activeId || related ? 0.86 : 0.16;
      const width = related ? 2.4 : 1.4;
      return `<path class="graph-edge" data-source="${source}" data-target="${target}" d="${d}" fill="none" stroke="rgba(0,212,255,0.62)" stroke-width="${width}" opacity="${opacity}" marker-end="url(#arrow)"></path>`;
    }).join('');
  }

  function renderNode(node) {
    const color = colorForKind(node.kind);
    return `
      <button class="graph-node" data-id="${node.id}" style="left:${node.x}px;top:${node.y}px;border-left-color:${color};color:${color}">
        <span class="kind">${node.kind}</span>
        <div class="graph-node-title">${node.label}</div>
        <div class="graph-node-summary">${node.summary}</div>
      </button>
    `;
  }

  function bindGraph() {
    const stage = document.getElementById('graphStage');
    const zoomIn = document.getElementById('zoomIn');
    const zoomOut = document.getElementById('zoomOut');

    document.querySelectorAll('.graph-node').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        selectNode(button.dataset.id);
      });
    });

    zoomIn.addEventListener('click', () => zoomBy(1.1));
    zoomOut.addEventListener('click', () => zoomBy(0.9));
    fitBtn.onclick = fitGraph;
    resetBtn.onclick = resetGraph;

    stage.addEventListener('wheel', (event) => {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        const factor = event.deltaY > 0 ? 0.92 : 1.08;
        zoomBy(factor);
      }
    }, { passive: false });
  }

  function zoomBy(factor) {
    const prev = scale;
    scale = Math.max(0.35, Math.min(1.2, scale * factor));
    applyTransform();
  }

  function zoomAt(factor, ox, oy) {
    zoomBy(factor);
  }

  function applyTransform() {
    const plane = document.getElementById('graphPlane');
    const readout = document.getElementById('zoomReadout');
    if (!plane) return;
    plane.style.transform = `scale(${scale})`;
    plane.style.width = graph.width + 'px';
    plane.style.height = graph.height + 'px';
    if (readout) readout.textContent = `${Math.round(scale * 100)}%`;
  }

  function fitGraph() {
    const stage = document.getElementById('graphStage');
    const availableW = stage.clientWidth - 40;
    scale = Math.max(0.45, Math.min(0.85, availableW / graph.width));
    applyTransform();
    stage.scrollLeft = 0;
    stage.scrollTop = 0;
  }

  function resetGraph() {
    fitGraph();
  }

  function relatedIds(id) {
    const ids = new Set([id]);
    graph.edges.forEach(([source, target]) => {
      if (source === id) ids.add(target);
      if (target === id) ids.add(source);
    });
    return ids;
  }

  function selectNode(id) {
    activeId = id;
    const node = findNode(id);
    if (!node) return;
    const ids = relatedIds(id);
    document.querySelectorAll('.graph-node').forEach((button) => {
      const current = button.dataset.id;
      button.classList.toggle('active', current === id);
      button.classList.toggle('faded', !ids.has(current));
    });
    const edgeLayer = document.querySelector('.edge-layer');
    if (edgeLayer) {
      edgeLayer.innerHTML = `
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L9,3 z" fill="rgba(0,212,255,0.58)"></path>
          </marker>
        </defs>
        ${renderEdges()}
      `;
    }
    renderInspector(node);
  }

  function list(items) {
    if (!items || !items.length) return '<div class="empty-state">待补充</div>';
    return `<ul class="info-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
  }

  function renderRich(node) {
    const sections = [];
    if (node.flow) {
      sections.push(`
        <section class="rich-section">
          <div class="rich-title">${node.flow.title}</div>
          <div class="mini-diagram">
            ${node.flow.steps.map((step, index) => `
              ${index ? '<div class="diagram-arrow">&#8594;</div>' : ''}
              <div class="diagram-box">${step}</div>
            `).join('')}
          </div>
        </section>
      `);
    }
    if (node.article) {
      node.article.forEach((section) => {
        sections.push(`
          <section class="rich-section">
            <div class="rich-title">${section.title}</div>
            <div class="rich-body">${section.body}</div>
          </section>
        `);
      });
    }
    if (node.table) {
      sections.push(`
        <section class="rich-section">
          <div class="rich-title">${node.table.title}</div>
          <table class="route-table">
            <thead><tr>${node.table.headers.map((header) => `<th>${header}</th>`).join('')}</tr></thead>
            <tbody>
              ${node.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </section>
      `);
    }
    return sections.join('');
  }

  function renderInspector(node) {
    const color = colorForKind(node.kind);
    const inspector = document.getElementById('inspectorInner');
    inspector.innerHTML = `
      <div class="inspector-content">
        <span class="kind" style="color:${color};border-color:${color}66">${node.kind}</span>
        <div class="inspector-title">${node.label}</div>
        <div class="inspector-summary">${node.summary}</div>
        ${renderRich(node)}
        <section class="info-section">
          <div class="info-label">关键技术细节</div>
          ${list(node.tech)}
        </section>
        <section class="info-section">
          <div class="info-label">&#9650; 上游依赖</div>
          ${list(node.upstream)}
        </section>
        <section class="info-section">
          <div class="info-label">&#9660; 下游需求</div>
          ${list(node.downstream)}
        </section>
        <section class="info-section">
          <div class="info-label">发展凭借</div>
          ${list(node.drivers)}
        </section>
        <section class="info-section">
          <div class="info-label">市场爆发点</div>
          ${list(Array.isArray(node.market) ? node.market : [node.market])}
        </section>
        <section class="info-section prominent">
          <div class="info-label">代表企业</div>
          ${list(node.companies)}
        </section>
        <section class="info-section warning">
          <div class="info-label">&#9888; 瓶颈与风险</div>
          ${list(node.risks)}
        </section>
        ${node.drillKey ? `
        <section class="info-section" style="margin-top:16px">
          <a class="ghost-btn" href="detail.html?node=${encodeURIComponent(node.drillKey)}">进入该子环节深度页 &#8599;</a>
        </section>` : ''}
      </div>
    `;
  }

  render();
  setTimeout(fitGraph, 0);
})();
