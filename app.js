(function () {
  const { LAYERS, DETAIL_GRAPHS, DETAIL_ALIASES } = window.AI_CHAIN_DATA;
  const canvas = document.getElementById('chainCanvas');
  const searchInput = document.getElementById('searchInput');
  const analysisPanel = document.getElementById('analysisPanel');
  let filter = 'all';
  let query = '';
  let selectedKey = null;

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[ch];
    });
  }

  function resolveGraph(key) {
    var alias = DETAIL_ALIASES[key];
    var graphKey = alias || (DETAIL_GRAPHS[key] ? key : null);
    return {
      key: graphKey,
      graph: graphKey ? DETAIL_GRAPHS[graphKey] : null
    };
  }

  function findNodeAndLayer(key) {
    for (var i = 0; i < LAYERS.length; i++) {
      var layer = LAYERS[i];
      for (var j = 0; j < layer.nodes.length; j++) {
        if (layer.nodes[j].key === key) {
          return { node: layer.nodes[j], layer: layer };
        }
      }
    }
    return { node: null, layer: null };
  }

  function shortKey(key) {
    return key ? key.replace(/^l\d-/, '') : '';
  }

  function findGraphNode(graph, key, nodeData) {
    if (!graph || !graph.nodes || !graph.nodes.length) return null;

    var compact = shortKey(key);
    var exactCandidates = [key, compact];

    for (var i = 0; i < graph.nodes.length; i++) {
      var item = graph.nodes[i];
      if (
        exactCandidates.indexOf(item.id) !== -1 ||
        exactCandidates.indexOf(item.drillKey) !== -1 ||
        item.drillKey === key
      ) {
        return item;
      }
    }

    if (nodeData) {
      for (var j = 0; j < graph.nodes.length; j++) {
        var byLabel = graph.nodes[j];
        if (byLabel.label === nodeData.name || byLabel.label === nodeData.sub) {
          return byLabel;
        }
      }
    }

    return graph.nodes[0];
  }

  function renderChips(items, className) {
    return (items || []).map(function (item) {
      return '<span class="' + className + '">' + escapeHtml(item) + '</span>';
    }).join('');
  }

  function renderAnalysisList(title, items, limit) {
    var list = (items || []).filter(Boolean).slice(0, limit || 4);
    if (!list.length) return '';

    return '' +
      '<div class="analysis-card">' +
        '<div class="analysis-card-label">' + escapeHtml(title) + '</div>' +
        '<ul class="analysis-list">' +
          list.map(function (item) {
            return '<li>' + escapeHtml(item) + '</li>';
          }).join('') +
        '</ul>' +
      '</div>';
  }

  function renderArticlePreview(graphNode) {
    if (!graphNode || !graphNode.article || !graphNode.article.length) return '';

    return '' +
      '<div class="analysis-card analysis-card-wide">' +
        '<div class="analysis-card-label">节点深挖预览</div>' +
        graphNode.article.slice(0, 2).map(function (item) {
          return '' +
            '<article class="analysis-article">' +
              '<h4>' + escapeHtml(item.title) + '</h4>' +
              '<p>' + escapeHtml(item.body) + '</p>' +
            '</article>';
        }).join('') +
      '</div>';
  }

  function renderTablePreview(table) {
    if (!table || !table.headers || !table.rows || !table.rows.length) return '';

    return '' +
      '<div class="analysis-card analysis-card-wide">' +
        '<div class="analysis-card-label">' + escapeHtml(table.title || '路线/指标对比') + '</div>' +
        '<div class="analysis-table-wrap">' +
          '<table class="analysis-table">' +
            '<thead><tr>' +
              table.headers.map(function (header) {
                return '<th>' + escapeHtml(header) + '</th>';
              }).join('') +
            '</tr></thead>' +
            '<tbody>' +
              table.rows.slice(0, 4).map(function (row) {
                return '<tr>' + row.map(function (cell) {
                  return '<td>' + escapeHtml(cell) + '</td>';
                }).join('') + '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';
  }

  function hasDeepGraph(key) {
    return Boolean(resolveGraph(key).graph);
  }

  function detailHref(key) {
    return 'detail.html?node=' + encodeURIComponent(key);
  }

  function matchesSearch(layer, node) {
    if (!query) return true;
    var haystack = [
      layer.title,
      layer.en,
      layer.overview,
      node.name,
      node.sub,
      node.key
    ].join(' ').toLowerCase();
    return haystack.indexOf(query) !== -1;
  }

  function closeAnalysis() {
    if (analysisPanel) {
      analysisPanel.style.display = 'none';
      analysisPanel.innerHTML = '';
    }
    document.querySelectorAll('.node-card.selected').forEach(function (c) {
      c.classList.remove('selected');
    });
    selectedKey = null;
    canvas.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.closeAnalysis = closeAnalysis;

  function selectNode(key, el) {
    // Remove previous selection
    document.querySelectorAll('.node-card.selected').forEach(function (c) {
      c.classList.remove('selected');
    });

    if (el) {
      el.classList.add('selected');
    }

    selectedKey = key;

    var found = findNodeAndLayer(key);
    var nodeData = found.node;
    var layerData = found.layer;

    if (!nodeData || !layerData) return;

    var deep = hasDeepGraph(key);
    var graphContext = resolveGraph(key);
    var graphNode = findGraphNode(graphContext.graph, key, nodeData);
    var upstreamItems = graphNode && graphNode.upstream && graphNode.upstream.length ? graphNode.upstream : layerData.upstream;
    var downstreamItems = graphNode && graphNode.downstream && graphNode.downstream.length ? graphNode.downstream : layerData.downstream;

    var html = '';
    html += '<section class="analysis-inner">';

    // --- Header Card ---
    html += '<div class="analysis-hero">';
    html += '  <div class="analysis-hero-icon">' + escapeHtml(nodeData.icon) + '</div>';
    html += '  <div>';
    html += '    <span class="analysis-hero-layer">L' + layerData.id + ' / ' + escapeHtml(layerData.title) + '</span>';
    html += '    <h2 class="analysis-hero-name">' + escapeHtml(nodeData.name) + '</h2>';
    html += '    <p class="analysis-hero-sub">' + escapeHtml(graphNode && graphNode.summary ? graphNode.summary : nodeData.sub) + '</p>';
    html += '  </div>';
    html += '  <div class="analysis-hero-actions">';

    if (deep) {
      html += '    <a href="' + detailHref(key) + '" class="btn-primary">进入超大产业图谱 ↗</a>';
    } else {
      html += '    <div class="placeholder-note">深度图谱正在建设中</div>';
    }

    html += '    <button class="btn-ghost" onclick="window.closeAnalysis()">收起 ↑</button>';
    html += '  </div>';
    html += '</div>';

    // --- Supply Chain Visualizer ---
    html += '<div class="supply-chain-viz">';
    html += '  <div class="sc-col sc-upstream">';
    html += '    <h4>▲ 上游依赖</h4>';
    html += '    <div class="sc-chips">';
    html += renderChips(upstreamItems, 'sc-chip');
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="sc-center">';
    html += '    <div class="sc-node-icon">' + escapeHtml(nodeData.icon) + '</div>';
    html += '    <p>' + escapeHtml(nodeData.name) + '</p>';
    html += '  </div>';
    html += '  <div class="sc-col sc-downstream">';
    html += '    <h4>▼ 下游出口</h4>';
    html += '    <div class="sc-chips">';
    html += renderChips(downstreamItems, 'sc-chip');
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    if (graphNode) {
      html += '<div class="analysis-preview-title">';
      html += '  <span>DETAIL PREVIEW</span>';
      html += '  <strong>' + escapeHtml(graphContext.graph && graphContext.graph.title ? graphContext.graph.title : '深度图谱节点') + '</strong>';
      html += '</div>';
      html += '<div class="analysis-grid">';
      html += renderAnalysisList('关键技术细节', graphNode.tech, 5);
      html += renderAnalysisList('发展凭借', graphNode.drivers, 4);
      html += renderAnalysisList('市场暴涨位置', graphNode.market, 4);
      html += renderAnalysisList('代表公司 / 生态位', graphNode.companies, 5);
      html += '</div>';
      html += renderArticlePreview(graphNode);
      html += renderTablePreview(graphNode.table);
    }

    // --- Bottleneck Warning ---
    html += '<div class="analysis-bottleneck">';
    html += '  <h4>⚠ 瓶颈分析</h4>';
    html += '  <p>' + escapeHtml(layerData.bottleneck) + '</p>';
    if (graphNode && graphNode.risks && graphNode.risks.length) {
      html += '  <div class="analysis-risk-row">' + renderChips(graphNode.risks.slice(0, 5), 'risk-chip') + '</div>';
    }
    html += '</div>';

    html += '</section>';

    analysisPanel.innerHTML = html;
    analysisPanel.style.display = 'block';

    // Scroll to analysis panel
    analysisPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.selectNode = selectNode;

  function render() {
    canvas.innerHTML = '';

    for (var l = 0; l < LAYERS.length; l++) {
      var layer = LAYERS[l];

      // Vertical connector between layers (skip before first)
      if (l > 0) {
        var connector = document.createElement('div');
        connector.className = 'layer-connector';
        connector.innerHTML =
          '<div class="connector-line"></div>' +
          '<div class="connector-arrow">▼</div>';
        canvas.appendChild(connector);
      }

      var block = document.createElement('section');
      block.className = 'layer-block';

      var innerRow = document.createElement('div');
      innerRow.className = 'layer-inner-row';

      // --- Left Sidebar: metadata ---
      var sidebar = document.createElement('div');
      sidebar.className = 'layer-sidebar';
      sidebar.innerHTML =
        '<div class="layer-num-icon" style="color:' + layer.color + ';border:1px solid ' + layer.color + '70;background:' + layer.color + '18">' +
          'L' + layer.id +
        '</div>' +
        '<div class="layer-sidebar-title" style="color:' + layer.color + '">' + layer.title + '</div>' +
        '<div class="layer-en">' + layer.en + '</div>' +
        '<div class="layer-sidebar-tags">' +
          layer.tags.map(function (tag) { return '<span class="tag">' + tag + '</span>'; }).join('') +
        '</div>';

      // --- Right Main Content ---
      var mainContent = document.createElement('div');
      mainContent.className = 'layer-main-content';

      // Overview
      var overview = document.createElement('div');
      overview.className = 'layer-overview';
      overview.textContent = layer.overview;
      mainContent.appendChild(overview);

      // Node cards row
      var row = document.createElement('div');
      row.className = 'nodes-row';

      for (var n = 0; n < layer.nodes.length; n++) {
        var node = layer.nodes[n];
        var deep = hasDeepGraph(node.key);
        var hot = node.badge === 'red';
        var visibleByFilter =
          filter === 'all' ||
          (filter === 'hot' && hot) ||
          (filter === 'deep' && deep);
        var visibleBySearch = matchesSearch(layer, node);

        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'node-card' + (hot ? ' hot' : '') + (visibleByFilter && visibleBySearch ? '' : ' dimmed');
        card.setAttribute('data-layer-id', 'L' + layer.id);
        card.setAttribute('data-node-key', node.key);
        card.innerHTML =
          '<span class="dot badge-' + node.badge + '"></span>' +
          '<span class="node-icon">' + node.icon + '</span>' +
          '<div class="node-name">' + node.name + '</div>' +
          '<div class="node-sub">' + node.sub + '</div>' +
          '<div class="node-action">' +
            '<span>' + (deep ? 'OPEN GRAPH' : 'OPEN NODE') + '</span>' +
            '<span>↗</span>' +
          '</div>';

        // Use IIFE to capture key and card for the closure
        (function (capturedKey, capturedCard) {
          capturedCard.addEventListener('click', function () {
            selectNode(capturedKey, capturedCard);
          });
        })(node.key, card);

        row.appendChild(card);
      }

      mainContent.appendChild(row);

      // Flow strip
      var flow = document.createElement('div');
      flow.className = 'flow-strip';
      flow.innerHTML =
        '<div class="flow-col">' +
          '<div class="flow-label">▲ 上游依赖</div>' +
          '<div class="chip-row">' +
            layer.upstream.map(function (item) { return '<span class="chip">' + item + '</span>'; }).join('') +
          '</div>' +
        '</div>' +
        '<div class="flow-col">' +
          '<div class="flow-label">▼ 下游出口</div>' +
          '<div class="chip-row">' +
            layer.downstream.map(function (item) { return '<span class="chip">' + item + '</span>'; }).join('') +
          '</div>' +
        '</div>';
      mainContent.appendChild(flow);

      // Bottleneck
      var bottleneck = document.createElement('div');
      bottleneck.className = 'bottleneck';
      bottleneck.textContent = layer.bottleneck;
      mainContent.appendChild(bottleneck);

      innerRow.appendChild(sidebar);
      innerRow.appendChild(mainContent);
      block.appendChild(innerRow);
      canvas.appendChild(block);
    }

    // Re-highlight previously selected node if still visible after re-render
    if (selectedKey) {
      var selectedCard = document.querySelector('.node-card[data-node-key="' + selectedKey + '"]');
      if (selectedCard && selectedCard.classList.contains('dimmed')) {
        // Node is no longer visible, close the analysis panel
        analysisPanel.style.display = 'none';
        analysisPanel.innerHTML = '';
        selectedKey = null;
      } else if (selectedCard) {
        selectedCard.classList.add('selected');
      }
    }
  }

  // --- Filter buttons ---
  var filterBtns = document.querySelectorAll('.filter-btn');
  for (var f = 0; f < filterBtns.length; f++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var allBtns = document.querySelectorAll('.filter-btn');
        for (var b = 0; b < allBtns.length; b++) {
          allBtns[b].classList.remove('active');
        }
        btn.classList.add('active');
        filter = btn.dataset.filter;
        render();
      });
    })(filterBtns[f]);
  }

  // --- Search input ---
  searchInput.addEventListener('input', function () {
    query = searchInput.value.trim().toLowerCase();
    render();
  });

  render();
})();
