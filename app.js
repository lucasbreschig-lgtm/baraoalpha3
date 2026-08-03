(() => {
  "use strict";

  const TABLES = ["events", "collections", "roadmap", "launches", "products", "movements", "tasks"];
  const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const MONTH_OPTIONS = MONTHS.map((m, i) => ({ value: i + 1, label: m }));

  const PAGE_TITLES = {
    dashboard: "Início",
    planning: "Planejamento",
    campaigns: "Campanhas",
    operations: "Operação",
    tasks: "Tarefas",
    kpis: "Indicadores",
    settings: "Configurações",
    guide: "Como usar"
  };

  const PAGE_DESCRIPTIONS = {
    dashboard: "O que precisa de atenção e quais são as próximas ações.",
    planning: "Calendário, coleções, plano anual e datas comerciais no mesmo espaço.",
    campaigns: "Metas, investimento, responsáveis e andamento dos lançamentos.",
    operations: "Produtos, estoque, entradas, vendas e devoluções.",
    tasks: "Entregas, prazos e responsáveis da execução.",
    kpis: "Análise comercial, estoque, campanhas e disciplina operacional.",
    settings: "Exportação, backup, ajuda e configuração do banco de dados.",
    guide: "Entenda o fluxo recomendado de uso do sistema."
  };

  const SELECTS = {
    eventType: ["Comercial", "Sazonal", "Institucional", "Lançamento", "Operacional"],
    audience: ["Masculino", "Feminino", "Infantil", "Unissex", "Geral"],
    priority: ["Alta", "Média", "Baixa"],
    eventStatus: ["Planejado", "Em preparação", "Pronto", "Em andamento", "Concluído", "Cancelado"],
    launchStatus: ["Planejado", "Em preparação", "Em produção", "Pronto", "Lançado", "Concluído", "Cancelado"],
    category: ["Camiseta", "Camisa", "Polo", "Moletom", "Calça", "Bermuda", "Vestido", "Saia", "Acessório", "Outro"],
    channel: ["Loja física", "Site", "WhatsApp", "Instagram", "Marketplace", "Evento", "Outro"],
    movementType: ["Entrada", "Venda", "Devolução", "Ajuste positivo", "Ajuste negativo"],
    taskStatus: ["Não iniciada", "Em andamento", "Aguardando", "Concluída", "Cancelada"],
    stage: ["Planejamento", "Produto", "Produção", "Fotografia", "Conteúdo", "Divulgação", "Vendas", "Pós-campanha"],
    size: ["PP", "P", "M", "G", "GG", "XGG", "Único"],
    yesNo: ["Sim", "Não"],
    planStatus: ["Planejado", "Em andamento", "Concluído", "Adiado", "Fora do planejado"]
  };

  const CONFIG = {
    events: {
      label: "Eventos", singular: "Evento", prefix: "EVT",
      fields: [
        ["name", "Nome do evento", "text", true],
        ["date", "Data do evento", "date", true],
        ["type", "Tipo", "select", true, SELECTS.eventType],
        ["audience", "Público", "select", true, SELECTS.audience],
        ["category", "Categoria de produto", "select", false, SELECTS.category],
        ["priority", "Prioridade", "select", true, SELECTS.priority],
        ["leadDays", "Antecedência em dias", "number", true],
        ["responsible", "Responsáveis", "people", false, null, "wide"],
        ["status", "Status", "select", true, SELECTS.eventStatus],
        ["notes", "Observações", "textarea", false, null, "wide"]
      ]
    },
    collections: {
      label: "Coleções", singular: "Etapa da coleção", prefix: "COL",
      fields: [
        ["collection", "Coleção", "text", true],
        ["year", "Ano", "number", true],
        ["month", "Mês", "month", true, MONTH_OPTIONS],
        ["activity", "Atividade", "textarea", true, null, "wide"],
        ["status", "Status", "select", true, SELECTS.planStatus],
        ["responsible", "Responsáveis", "people", false, null, "wide"],
        ["notes", "Observações", "textarea", false, null, "wide"]
      ]
    },
    roadmap: {
      label: "Planejamento", singular: "Atividade do planejamento", prefix: "PLN",
      fields: [
        ["objective", "Objetivo", "text", true],
        ["year", "Ano", "number", true],
        ["month", "Mês", "month", true, MONTH_OPTIONS],
        ["activity", "Atividade", "textarea", true, null, "wide"],
        ["status", "Status", "select", true, SELECTS.planStatus],
        ["responsible", "Responsáveis", "people", false, null, "wide"],
        ["notes", "Observações", "textarea", false, null, "wide"]
      ]
    },
    launches: {
      label: "Lançamentos", singular: "Lançamento", prefix: "LAN",
      fields: [
        ["name", "Nome do lançamento", "text", true],
        ["eventId", "Evento relacionado", "relation", false, "events"],
        ["plannedDate", "Data planejada", "date", true],
        ["actualDate", "Data realizada", "date"],
        ["audience", "Público", "select", true, SELECTS.audience],
        ["category", "Categoria", "select", true, SELECTS.category],
        ["collection", "Coleção", "text"],
        ["responsible", "Responsáveis", "people", false, null, "wide"],
        ["goalUnits", "Meta de unidades", "number"],
        ["goalRevenue", "Meta de faturamento", "money"],
        ["marketingBudget", "Orçamento de marketing", "money"],
        ["productionInvestment", "Investimento em produção", "money"],
        ["status", "Status", "select", true, SELECTS.launchStatus],
        ["completion", "Conclusão (%)", "number"],
        ["notes", "Observações", "textarea", false, null, "wide"]
      ]
    },
    products: {
      label: "Produtos", singular: "Produto", prefix: "PRD",
      fields: [
        ["sku", "SKU", "text", true],
        ["name", "Nome do produto", "text", true],
        ["audience", "Público", "select", true, SELECTS.audience],
        ["category", "Categoria", "select", true, SELECTS.category],
        ["collection", "Coleção", "text"],
        ["color", "Cor", "text"],
        ["size", "Tamanho", "select", true, SELECTS.size],
        ["cost", "Custo unitário", "money"],
        ["price", "Preço de venda", "money"],
        ["initialStock", "Estoque inicial", "number"],
        ["minStock", "Estoque mínimo", "number"],
        ["active", "Ativo", "select", true, SELECTS.yesNo],
        ["responsible", "Responsáveis", "people", false, null, "wide"],
        ["supplier", "Fornecedor", "text"],
        ["notes", "Observações", "textarea", false, null, "wide"]
      ]
    },
    movements: {
      label: "Movimentações", singular: "Movimentação", prefix: "MOV",
      fields: [
        ["date", "Data", "date", true],
        ["type", "Tipo de movimento", "select", true, SELECTS.movementType],
        ["productId", "Produto", "relation", true, "products"],
        ["launchId", "Lançamento relacionado", "relation", false, "launches"],
        ["channel", "Canal", "select", false, SELECTS.channel],
        ["quantity", "Quantidade", "number", true],
        ["unitPrice", "Preço unitário", "money"],
        ["responsible", "Responsáveis", "people", false, null, "wide"],
        ["reference", "Pedido/nota", "text"],
        ["notes", "Observações", "textarea", false, null, "wide"]
      ]
    },
    tasks: {
      label: "Tarefas", singular: "Tarefa", prefix: "TAR",
      fields: [
        ["eventId", "Evento relacionado", "relation", false, "events"],
        ["launchId", "Lançamento relacionado", "relation", false, "launches"],
        ["stage", "Etapa", "select", true, SELECTS.stage],
        ["title", "Tarefa", "text", true],
        ["dueDate", "Data limite", "date", true],
        ["responsible", "Responsáveis", "people", false, null, "wide"],
        ["status", "Status", "select", true, SELECTS.taskStatus],
        ["completion", "Conclusão (%)", "number"],
        ["completedAt", "Data de conclusão", "date"],
        ["priority", "Prioridade", "select", true, SELECTS.priority],
        ["notes", "Observações", "textarea", false, null, "wide"]
      ]
    }
  };

  const seedEvents = [
    ["Ano-Novo", "2026-01-01", "Comercial", "Geral", "Outro", "Média", 60, "Concluído", "Férias de verão e campanha de renovação."],
    ["Volta às aulas", "2026-02-02", "Comercial", "Geral", "Outro", "Baixa", 45, "Concluído", "Data ajustável conforme calendário escolar."],
    ["Carnaval", "2026-02-17", "Comercial", "Geral", "Camiseta", "Média", 60, "Concluído", "Data móvel."],
    ["Dia Internacional da Mulher", "2026-03-08", "Comercial", "Feminino", "Camiseta", "Alta", 90, "Concluído", "Campanha relevante para a linha feminina."],
    ["Dia do Consumidor", "2026-03-15", "Comercial", "Geral", "Outro", "Alta", 60, "Concluído", "Promoções e aquisição de clientes."],
    ["Início do Outono", "2026-03-20", "Sazonal", "Geral", "Outro", "Média", 90, "Concluído", "Transição de coleção."],
    ["Páscoa", "2026-04-05", "Comercial", "Geral", "Outro", "Baixa", 60, "Concluído", "Data móvel."],
    ["Tiradentes", "2026-04-21", "Institucional", "Geral", "Outro", "Baixa", 30, "Concluído", "Feriado nacional."],
    ["Dia do Trabalho", "2026-05-01", "Institucional", "Geral", "Outro", "Baixa", 30, "Concluído", "Feriado nacional."],
    ["Dia das Mães", "2026-05-10", "Comercial", "Feminino", "Camiseta", "Alta", 90, "Concluído", "Presentes e linha feminina."],
    ["Corpus Christi", "2026-06-04", "Institucional", "Geral", "Outro", "Baixa", 30, "Concluído", "Data móvel."],
    ["Dia dos Namorados", "2026-06-12", "Comercial", "Geral", "Camiseta", "Alta", 90, "Concluído", "Kits e conteúdos para casais."],
    ["Início do Inverno", "2026-06-21", "Sazonal", "Geral", "Moletom", "Alta", 120, "Concluído", "Peças de frio."],
    ["Festas Juninas", "2026-06-24", "Comercial", "Geral", "Camiseta", "Média", 60, "Concluído", "Campanhas regionais e temáticas."],
    ["Dia dos Avós", "2026-07-26", "Comercial", "Geral", "Outro", "Baixa", 45, "Concluído", "Oportunidade de presentes."],
    ["Dia dos Pais", "2026-08-09", "Comercial", "Masculino", "Camiseta", "Alta", 90, "Em preparação", "Campanha masculina prioritária."],
    ["Independência do Brasil", "2026-09-07", "Institucional", "Geral", "Outro", "Baixa", 30, "Planejado", "Feriado nacional."],
    ["Dia do Cliente", "2026-09-15", "Comercial", "Geral", "Outro", "Média", 60, "Planejado", "Relacionamento e recompra."],
    ["Início da Primavera", "2026-09-22", "Sazonal", "Geral", "Camiseta", "Alta", 120, "Planejado", "Cores e peças leves."],
    ["Dia das Crianças", "2026-10-12", "Comercial", "Infantil", "Camiseta", "Baixa", 90, "Planejado", "Manter se houver linha infantil."],
    ["Nossa Senhora Aparecida", "2026-10-12", "Institucional", "Geral", "Outro", "Baixa", 30, "Planejado", "Feriado nacional."],
    ["Halloween", "2026-10-31", "Comercial", "Geral", "Camiseta", "Média", 60, "Planejado", "Campanha temática opcional."],
    ["Proclamação da República", "2026-11-15", "Institucional", "Geral", "Outro", "Baixa", 30, "Planejado", "Feriado nacional."],
    ["Consciência Negra", "2026-11-20", "Institucional", "Geral", "Outro", "Média", 60, "Planejado", "Campanha institucional e de diversidade."],
    ["Black Friday", "2026-11-27", "Comercial", "Geral", "Outro", "Alta", 120, "Planejado", "Descontos conforme margem e estoque."],
    ["Cyber Monday", "2026-11-30", "Comercial", "Geral", "Outro", "Média", 90, "Planejado", "Foco em canais digitais."],
    ["Início do Verão", "2026-12-21", "Sazonal", "Geral", "Camiseta", "Alta", 120, "Planejado", "Alto verão e peças leves."],
    ["Natal", "2026-12-25", "Comercial", "Geral", "Outro", "Alta", 120, "Planejado", "Presentes, kits e embalagens."],
    ["Réveillon", "2026-12-31", "Comercial", "Geral", "Camiseta", "Média", 90, "Planejado", "Verão e cores claras."]
  ].map((x, i) => ({
    id: `EVT-${String(i + 1).padStart(4, "0")}`,
    name: x[0], date: x[1], type: x[2], audience: x[3], category: x[4], priority: x[5],
    leadDays: x[6], responsible: "", status: x[7], notes: x[8]
  }));

  const summerActivities = [
    "Pesquisa de tendências\nLiquidação", "Pesquisa de tendências\nLiquidação", "Pesquisa de tendências", "Desfiles e feiras",
    "Desfiles e feiras\nProdução", "Desfiles e feiras\nProdução", "Produção", "Lançamento\nDrop 1",
    "Drop 2", "Drop 3\nPico de vendas", "Drop 4\nBlack Friday", "Drop 5\nNatal"
  ];
  const winterActivities = [
    "Produção", "Produção", "Lançamento\nDrop 1", "Drop 2", "Drop 3\nPico de vendas", "Drop 4",
    "Pesquisa de tendências\nDrop 5", "Liquidação\nPesquisa de tendências", "Pesquisa de tendências", "Desfiles e feiras",
    "Desfiles e feiras\nProdução", "Desfiles e feiras\nProdução"
  ];
  const seedCollections = [...summerActivities.map((activity, i) => ({
    id: `COL-VER-${String(i + 1).padStart(2, "0")}`, collection: "Verão", year: 2026, month: i + 1,
    activity, status: i < 7 ? "Concluído" : i === 7 ? "Em andamento" : "Planejado", responsible: "", notes: "Base importada do calendário de coleções enviado."
  })), ...winterActivities.map((activity, i) => ({
    id: `COL-INV-${String(i + 1).padStart(2, "0")}`, collection: "Inverno", year: 2026, month: i + 1,
    activity, status: i < 7 ? "Concluído" : i === 7 ? "Em andamento" : "Planejado", responsible: "", notes: "Base importada do calendário de coleções enviado."
  }))];

  const seedRoadmap = [
    ["Calendário anual de moda", 2026, 8, "Validar datas comerciais e priorizar campanhas do trimestre", "Concluído"],
    ["Calendário anual de moda", 2026, 9, "Definir briefing de Dia do Cliente e Primavera", "Em andamento"],
    ["Calendário anual de moda", 2026, 10, "Preparar campanha de Dia das Crianças e Halloween", "Planejado"],
    ["Calendário anual de moda", 2026, 11, "Executar Black Friday e Cyber Monday", "Planejado"],
    ["Calendário anual de moda", 2026, 12, "Executar Natal, Réveillon e campanha de verão", "Planejado"],
    ["Linha feminina", 2026, 8, "Definir modelagem e primeira grade de camisetas", "Em andamento"],
    ["Linha feminina", 2026, 9, "Produzir protótipos e realizar ensaio fotográfico", "Planejado"],
    ["Linha feminina", 2026, 10, "Lançar primeiro drop feminino", "Planejado"],
    ["Linha feminina", 2026, 11, "Avaliar vendas e reposição para Black Friday", "Planejado"],
    ["Conteúdo e fotografia", 2026, 8, "Planejar roteiro, referências e orçamento do ensaio", "Em andamento"],
    ["Conteúdo e fotografia", 2026, 9, "Produzir fotos e vídeos para Primavera", "Planejado"],
    ["Conteúdo e fotografia", 2026, 10, "Criar banco de conteúdo para Black Friday", "Planejado"],
    ["Conteúdo e fotografia", 2026, 11, "Produzir conteúdo de Natal e alto verão", "Planejado"],
    ["Estoque e compras", 2026, 8, "Definir estoque mínimo por tamanho e produto", "Em andamento"],
    ["Estoque e compras", 2026, 9, "Homologar fornecedores e prazos de reposição", "Planejado"],
    ["Estoque e compras", 2026, 10, "Projetar demanda para Black Friday", "Planejado"],
    ["Estoque e compras", 2026, 11, "Acompanhar ruptura, giro e reposição diária", "Planejado"],
    ["Lançamentos", 2026, 8, "Cadastrar calendário de drops e metas", "Concluído"],
    ["Lançamentos", 2026, 9, "Acompanhar Drop 2 da coleção Verão", "Planejado"],
    ["Lançamentos", 2026, 10, "Acompanhar Drop 3 e pico de vendas", "Planejado"],
    ["Lançamentos", 2026, 11, "Acompanhar Drop 4 e Black Friday", "Planejado"],
    ["Lançamentos", 2026, 12, "Acompanhar Drop 5 e Natal", "Planejado"]
  ].map((x, i) => ({
    id: `PLN-${String(i + 1).padStart(4, "0")}`, objective: x[0], year: x[1], month: x[2], activity: x[3],
    status: x[4], responsible: "", notes: ""
  }));

  const seed = {
    events: seedEvents,
    collections: seedCollections,
    roadmap: seedRoadmap,
    launches: [], products: [], movements: [], tasks: []
  };

  let db = structuredClone(seed);
  let adapter = null;
  let supabaseClient = null;
  let user = null;
  let currentPage = "dashboard";
  let currentEntity = null;
  let editingId = null;
  let calendarCursor = new Date(2026, 7, 1);
  let collectionYear = 2026;
  let roadmapYear = 2026;
  let pageSearch = "";
  let responsibleFilter = "";
  let kpiPeriod = "year";
  let kpiChannel = "";
  let planningTab = "calendar";
  let operationsTab = "products";
  let calendarView = "month";
  let globalSearchQuery = "";

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  class LocalAdapter {
    constructor(email) { this.key = `barao_alpha_v2_${email || "demo"}`; }
    async loadAll() {
      const raw = localStorage.getItem(this.key);
      if (!raw) {
        localStorage.setItem(this.key, JSON.stringify(seed));
        return structuredClone(seed);
      }
      try {
        const parsed = JSON.parse(raw);
        const merged = {};
        for (const table of TABLES) merged[table] = Array.isArray(parsed[table]) ? parsed[table] : structuredClone(seed[table]);
        return merged;
      } catch {
        return structuredClone(seed);
      }
    }
    async persist(all) { localStorage.setItem(this.key, JSON.stringify(all)); }
    async upsert(table, record) {
      const all = await this.loadAll();
      const idx = all[table].findIndex((x) => x.id === record.id);
      if (idx >= 0) all[table][idx] = record; else all[table].push(record);
      await this.persist(all);
    }
    async remove(table, id) {
      const all = await this.loadAll();
      all[table] = all[table].filter((x) => x.id !== id);
      await this.persist(all);
    }
    async replace(all) { await this.persist(all); }
  }

  class CloudAdapter {
    constructor(client, userId) { this.client = client; this.userId = userId; }
    async loadAll() {
      const out = {};
      for (const table of TABLES) {
        const { data, error } = await this.client.from(table).select("id,payload").order("updated_at", { ascending: false });
        if (error) throw error;
        out[table] = (data || []).map((r) => r.payload);
      }
      if (!out.events.length && !out.collections.length && !out.roadmap.length) {
        await this.replace(seed);
        return structuredClone(seed);
      }
      return out;
    }
    async upsert(table, record) {
      const { error } = await this.client.from(table).upsert({ id: record.id, user_id: this.userId, payload: record });
      if (error) throw error;
    }
    async remove(table, id) {
      const { error } = await this.client.from(table).delete().eq("id", id);
      if (error) throw error;
    }
    async replace(all) {
      for (const table of TABLES) {
        const { error } = await this.client.from(table).delete().neq("id", "__never__");
        if (error) throw error;
        for (const item of all[table] || []) await this.upsert(table, item);
      }
    }
  }

  function money(v) { return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(v || 0)); }
  function brDate(v) { return v ? new Date(`${v}T12:00:00`).toLocaleDateString("pt-BR") : "—"; }
  function daysUntil(v) {
    if (!v) return null;
    const a = new Date(); a.setHours(0, 0, 0, 0);
    const b = new Date(`${v}T00:00:00`);
    return Math.ceil((b - a) / 86400000);
  }
  function idFor(prefix) { return `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`; }
  function esc(v = "") { return String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c])); }
  function slug(v = "") { return String(v).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-").replace(/[^\w-]/g, ""); }
  function normalizeResponsibles(v) {
    if (Array.isArray(v)) {
      return [...new Set(v.map((name) => String(name || "").trim()).filter(Boolean))];
    }
    if (v === null || v === undefined) return [];
    const raw = String(v).trim();
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return normalizeResponsibles(parsed);
    } catch (_) {}
    return [...new Set(raw.split(/\s*(?:,|;|\n|\|)\s*/).map((name) => name.trim()).filter(Boolean))];
  }
  function responsibleName(v) { return normalizeResponsibles(v).join(", "); }
  function responsibleInitials(v) {
    const name = String(v || "").trim();
    if (!name) return "?";
    return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  }
  function responsibleBadge(v, compact = false) {
    const names = normalizeResponsibles(v);
    if (!names.length) {
      return `<span class="responsible-list"><span class="responsible-badge unassigned" title="Sem responsável"><span class="responsible-avatar">?</span><span class="responsible-name">Sem responsável</span></span></span>`;
    }
    return `<span class="responsible-list ${compact ? "compact" : ""}">${names.map((name) => `<span class="responsible-badge" title="${esc(name)}"><span class="responsible-avatar">${esc(responsibleInitials(name))}</span><span class="responsible-name">${esc(name)}</span></span>`).join("")}</span>`;
  }
  function allResponsibles() {
    const names = new Set();
    for (const table of TABLES) {
      for (const item of db[table] || []) {
        normalizeResponsibles(item.responsible).forEach((name) => names.add(name));
      }
    }
    return [...names].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }
  function matchesResponsible(item) {
    if (!responsibleFilter) return true;
    const names = normalizeResponsibles(item?.responsible);
    if (responsibleFilter === "__unassigned__") return !names.length;
    return names.includes(responsibleFilter);
  }
  function responsibleFilterControl(label = "Responsável") {
    const names = allResponsibles();
    return `<label class="filter-field"><span>${esc(label)}</span><select id="responsibleFilter"><option value="">Todos os responsáveis</option>${names.map((name) => `<option value="${esc(name)}" ${responsibleFilter === name ? "selected" : ""}>${esc(name)}</option>`).join("")}<option value="__unassigned__" ${responsibleFilter === "__unassigned__" ? "selected" : ""}>Sem responsável</option></select></label>`;
  }
  function relationName(table, id) {
    const item = db[table].find((x) => x.id === id);
    return item ? (item.name || item.title || item.sku || item.id) : "—";
  }
  function signedMovement(m) {
    const q = Number(m.quantity || 0);
    return ["Entrada", "Devolução", "Ajuste positivo"].includes(m.type) ? q : -q;
  }
  function stockFor(productId) {
    const p = db.products.find((x) => x.id === productId);
    return Number(p?.initialStock || 0) + db.movements.filter((m) => m.productId === productId).reduce((a, m) => a + signedMovement(m), 0);
  }
  function salesMovements() { return db.movements.filter((m) => m.type === "Venda" && matchesResponsible(m)); }
  function revenue() { return salesMovements().reduce((a, m) => a + Number(m.quantity || 0) * Number(m.unitPrice || 0), 0); }
  function unitsSold() { return salesMovements().reduce((a, m) => a + Number(m.quantity || 0), 0); }

  function dateFromInput(value) {
    if (!value) return null;
    const d = new Date(`${value}T12:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  function dayStart(date) { const d = new Date(date); d.setHours(0, 0, 0, 0); return d; }
  function dayEnd(date) { const d = new Date(date); d.setHours(23, 59, 59, 999); return d; }
  function addDays(date, days) { const d = new Date(date); d.setDate(d.getDate() + days); return d; }
  function daysInRange(range) {
    if (!range) return 0;
    return Math.max(1, Math.floor((dayStart(range.end) - dayStart(range.start)) / 86400000) + 1);
  }
  function kpiRange(period = kpiPeriod, previous = false) {
    const now = new Date();
    const end = dayEnd(now);
    let start = null;
    let priorStart = null;
    let priorEnd = null;
    if (period === "all") return null;
    if (period === "30d" || period === "90d") {
      const duration = period === "30d" ? 30 : 90;
      start = dayStart(addDays(now, -(duration - 1)));
      priorEnd = dayEnd(addDays(start, -1));
      priorStart = dayStart(addDays(priorEnd, -(duration - 1)));
    } else if (period === "month") {
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const previousMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      priorStart = previousMonthStart;
      priorEnd = dayEnd(new Date(previousMonthStart.getFullYear(), previousMonthStart.getMonth(), Math.min(now.getDate(), previousMonthLastDay)));
    } else if (period === "quarter") {
      const quarterStartMonth = Math.floor(now.getMonth() / 3) * 3;
      start = new Date(now.getFullYear(), quarterStartMonth, 1);
      const elapsedDays = daysInRange({ start, end });
      priorEnd = dayEnd(addDays(start, -1));
      priorStart = dayStart(addDays(priorEnd, -(elapsedDays - 1)));
    } else {
      start = new Date(now.getFullYear(), 0, 1);
      priorStart = new Date(now.getFullYear() - 1, 0, 1);
      priorEnd = dayEnd(new Date(now.getFullYear() - 1, now.getMonth(), now.getDate()));
    }
    return previous ? { start: priorStart, end: priorEnd } : { start: dayStart(start), end };
  }
  function inDateRange(value, range) {
    if (!range) return true;
    const d = dateFromInput(value);
    return !!d && d >= range.start && d <= range.end;
  }
  function kpiPeriodLabel() {
    return ({ month: "Este mês", "30d": "Últimos 30 dias", "90d": "Últimos 90 dias", quarter: "Este trimestre", year: "Este ano", all: "Todo o período" })[kpiPeriod] || "Este ano";
  }
  function kpiPeriodControl() {
    const options = [["month", "Este mês"], ["30d", "Últimos 30 dias"], ["90d", "Últimos 90 dias"], ["quarter", "Este trimestre"], ["year", "Este ano"], ["all", "Todo o período"]];
    return `<label class="filter-field"><span>Período</span><select id="kpiPeriod">${options.map(([value, label]) => `<option value="${value}" ${kpiPeriod === value ? "selected" : ""}>${label}</option>`).join("")}</select></label>`;
  }
  function kpiChannelControl() {
    const channels = [...new Set(db.movements.map((m) => String(m.channel || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    return `<label class="filter-field"><span>Canal</span><select id="kpiChannel"><option value="">Todos os canais</option>${channels.map((channel) => `<option value="${esc(channel)}" ${kpiChannel === channel ? "selected" : ""}>${esc(channel)}</option>`).join("")}</select></label>`;
  }
  function kpiSales(range = kpiRange(), previous = false) {
    const selectedRange = previous ? kpiRange(kpiPeriod, true) : range;
    return db.movements.filter((m) => m.type === "Venda" && matchesResponsible(m) && (!kpiChannel || m.channel === kpiChannel) && inDateRange(m.date, selectedRange));
  }
  function movementRevenue(m) { return Number(m.quantity || 0) * Number(m.unitPrice || 0); }
  function movementCost(m) {
    const product = db.products.find((p) => p.id === m.productId);
    return Number(m.quantity || 0) * Number(product?.cost || 0);
  }
  function percent(value, digits = 1) {
    if (value === null || value === undefined || !Number.isFinite(value)) return "—";
    return `${new Intl.NumberFormat("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value)}%`;
  }
  function numberPt(value, digits = 0) {
    return new Intl.NumberFormat("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Number(value || 0));
  }
  function distinctOrders(rows) {
    const keys = new Set();
    rows.forEach((m, index) => keys.add(String(m.reference || "").trim() || m.id || `VENDA-${index}`));
    return keys.size;
  }
  function changePercent(current, previous) {
    if (!previous) return current ? null : 0;
    return ((current - previous) / Math.abs(previous)) * 100;
  }
  function kpiCard(label, value, sub, trend = null, tone = "neutral", help = "") {
    const trendHtml = trend === null ? "" : `<span class="kpi-trend ${trend >= 0 ? "up" : "down"}">${trend >= 0 ? "▲" : "▼"} ${percent(Math.abs(trend))}</span>`;
    return `<article class="kpi-card ${tone}" ${help ? `title="${esc(help)}"` : ""}><div class="kpi-card-top"><span class="kpi-label">${esc(label)}</span>${trendHtml}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></article>`;
  }
  function launchDate(launch) { return launch.actualDate || launch.plannedDate; }
  function launchRevenue(launchIds, sales) {
    const ids = new Set(launchIds);
    return sales.filter((m) => ids.has(m.launchId)).reduce((sum, m) => sum + movementRevenue(m), 0);
  }
  function kpiRevenueByMonth() {
    const now = new Date();
    const sales = db.movements.filter((m) => m.type === "Venda" && matchesResponsible(m) && (!kpiChannel || m.channel === kpiChannel));
    const rows = [];
    for (let offset = 11; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const value = sales.filter((m) => String(m.date || "").startsWith(key)).reduce((sum, m) => sum + movementRevenue(m), 0);
      rows.push({ label: d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""), value });
    }
    return rows;
  }
  function kpiHorizontalBars(rows, formatter = money) {
    if (!rows.length || !rows.some((row) => row.value > 0)) return empty("Ainda não há dados suficientes para este gráfico.");
    const max = Math.max(...rows.map((row) => row.value), 1);
    return `<div class="kpi-bars">${rows.map((row) => `<div class="kpi-bar-row"><div class="kpi-bar-meta"><strong>${esc(row.label)}</strong><span>${formatter(row.value)}</span></div><div class="kpi-bar-track"><span style="width:${Math.max(2, row.value / max * 100)}%"></span></div></div>`).join("")}</div>`;
  }

  function eventAlert(event) {
    const d = daysUntil(event.date);
    if (d === null) return { text: "Sem data", cls: "low" };
    if (d < 0) return { text: "Encerrado", cls: "done" };
    if (d <= 7) return { text: `Urgente: ${d} dia(s)`, cls: "urgent" };
    if (d <= 15) return { text: `Reta final: ${d} dias`, cls: "urgent" };
    if (d <= 30) return { text: `Preparação final: ${d} dias`, cls: "medium" };
    if (d <= 60) return { text: `Produção: ${d} dias`, cls: "preparing" };
    if (d <= 90) return { text: `Planejar agora: ${d} dias`, cls: "future" };
    return { text: `Futuro: ${d} dias`, cls: "low" };
  }
  function priorityBadge(v) {
    const cls = v === "Alta" ? "high" : v === "Média" ? "medium" : "low";
    return `<span class="badge ${cls}">${esc(v || "—")}</span>`;
  }
  function statusClass(v) {
    if (v === "Adiado") return "postponed";
    if (v === "Fora do planejado") return "outplan";
    const low = String(v || "").toLowerCase();
    if (low.includes("conclu") || low === "pronto") return "done";
    if (low.includes("cancel")) return "overdue";
    if (low.includes("prepar") || low.includes("andamento") || low.includes("produção")) return "preparing";
    return "future";
  }
  function statusBadge(v) { return `<span class="badge ${statusClass(v)}">${esc(v || "—")}</span>`; }
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function init() {
    bindGlobalEvents();
    const cfg = window.APP_CONFIG?.supabase || {};
    const cloudReady = cfg.enabled && cfg.url && cfg.anonKey && window.supabase;
    $("#modeNotice").textContent = cloudReady ? "Modo online ativo: Supabase." : "Modo local ativo: os dados ficam neste navegador.";
    if (cloudReady) {
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (session?.user) await startApp(session.user, true);
    } else {
      const saved = JSON.parse(localStorage.getItem("barao_alpha_session") || "null");
      if (saved?.email) await startApp(saved, false);
    }
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }

  function bindGlobalEvents() {
    $("#loginForm").addEventListener("submit", login);
    $("#signupBtn").addEventListener("click", signup);
    $("#demoBtn").addEventListener("click", () => localLogin({ email: "demo@baraoalpha.com.br" }));
    $("#logoutBtn").addEventListener("click", logout);
    $("#mainNav").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-page]"); if (!btn) return;
      navigate(btn.dataset.page);
    });
    $("#quickAddBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("#quickAddMenu").classList.toggle("hidden");
    });
    $("#quickAddMenu").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-entity]");
      if (!btn) return;
      $("#quickAddMenu").classList.add("hidden");
      const preset = btn.dataset.movementType ? { type: btn.dataset.movementType } : {};
      openForm(btn.dataset.quickEntity, null, preset);
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".quick-add-wrap")) $("#quickAddMenu")?.classList.add("hidden");
      if (!e.target.closest(".global-search-wrap")) $("#globalSearchPanel")?.classList.add("hidden");
    });

    const globalSearchInput = $("#globalSearchInput");
    const globalSearchPanel = $("#globalSearchPanel");
    globalSearchInput?.addEventListener("input", (event) => {
      globalSearchQuery = event.target.value.trim();
      renderGlobalSearch();
    });
    globalSearchInput?.addEventListener("focus", () => renderGlobalSearch());
    globalSearchPanel?.addEventListener("click", (event) => {
      const result = event.target.closest("[data-search-result]");
      if (!result) return;
      const [entity, id] = result.dataset.searchResult.split(":");
      globalSearchPanel.classList.add("hidden");
      globalSearchInput.value = "";
      globalSearchQuery = "";
      openForm(entity, id);
    });
    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        globalSearchInput?.focus();
      }
      if (event.key === "Escape") globalSearchPanel?.classList.add("hidden");
    });
    $("#mobileMenuBtn").addEventListener("click", () => $(".sidebar").classList.toggle("open"));
    $("#closeDialogBtn").addEventListener("click", closeForm);
    $("#cancelDialogBtn").addEventListener("click", closeForm);
    $("#entityForm").addEventListener("submit", saveForm);
    $("#importInput").addEventListener("change", importJson);
  }

  async function login(e) {
    e.preventDefault();
    const email = $("#loginEmail").value.trim();
    const password = $("#loginPassword").value;
    const cfg = window.APP_CONFIG?.supabase || {};
    if (cfg.enabled && supabaseClient) {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) return toast(error.message);
      await startApp(data.user, true);
    } else {
      if (password.length < 6) return toast("A senha precisa ter ao menos 6 caracteres.");
      await localLogin({ email });
    }
  }
  async function signup() {
    const email = $("#loginEmail").value.trim();
    const password = $("#loginPassword").value;
    const cfg = window.APP_CONFIG?.supabase || {};
    if (cfg.enabled && supabaseClient) {
      const { data, error } = await supabaseClient.auth.signUp({ email, password });
      if (error) return toast(error.message);
      toast("Conta criada. Confirme o e-mail, se solicitado.");
      if (data.user && data.session) await startApp(data.user, true);
    } else {
      await localLogin({ email });
      toast("Conta local criada neste navegador.");
    }
  }
  async function localLogin(u) {
    localStorage.setItem("barao_alpha_session", JSON.stringify(u));
    await startApp(u, false);
  }
  async function logout() {
    if (supabaseClient) await supabaseClient.auth.signOut();
    localStorage.removeItem("barao_alpha_session");
    location.reload();
  }
  async function startApp(u, cloud) {
    user = u;
    adapter = cloud ? new CloudAdapter(supabaseClient, u.id) : new LocalAdapter(u.email);
    try { db = await adapter.loadAll(); }
    catch (err) { console.error(err); toast("Falha ao carregar banco online."); return; }
    $("#loginScreen").classList.add("hidden");
    $("#appShell").classList.remove("hidden");
    $("#storageMode").textContent = cloud ? "● Banco online" : "● Modo local";
    render();
  }

  function navigate(page) {
    if (["calendar", "collections", "roadmap", "events"].includes(page)) {
      planningTab = page;
      page = "planning";
    } else if (page === "launches") {
      page = "campaigns";
    } else if (["products", "movements"].includes(page)) {
      operationsTab = page;
      page = "operations";
    }
    currentPage = page;
    pageSearch = "";
    $$(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.page === page));
    $("#pageTitle").textContent = PAGE_TITLES[page] || "Barão Alpha";
    $("#pageDescription").textContent = PAGE_DESCRIPTIONS[page] || "";
    $(".sidebar").classList.remove("open");
    render();
  }

  function render() {
    const c = $("#content");
    if (currentPage === "dashboard") c.innerHTML = renderDashboard();
    else if (currentPage === "planning") c.innerHTML = renderPlanning();
    else if (currentPage === "campaigns") c.innerHTML = renderCampaigns();
    else if (currentPage === "operations") c.innerHTML = renderOperations();
    else if (currentPage === "tasks") c.innerHTML = renderEntityPage("tasks");
    else if (currentPage === "kpis") c.innerHTML = renderKpis();
    else if (currentPage === "guide") c.innerHTML = renderGuide();
    else if (currentPage === "settings") c.innerHTML = renderSettings();
    else c.innerHTML = renderDashboard();
    bindPageEvents();
  }


  function renderWorkspaceHeader(title, description, tabs, active) {
    return `<div class="workspace-head"><div><span class="section-kicker">ÁREA DE TRABALHO</span><h3>${esc(title)}</h3><p>${esc(description)}</p></div><div class="workspace-tabs">${tabs.map(([value, label]) => `<button class="workspace-tab ${active === value ? "active" : ""}" data-workspace-tab="${value}">${esc(label)}</button>`).join("")}</div></div>`;
  }

  function renderPlanning() {
    const tabs = [["calendar", "Calendário"], ["collections", "Coleções"], ["roadmap", "Plano anual"], ["events", "Lista de eventos"]];
    const content = planningTab === "calendar" ? renderCalendar() : planningTab === "collections" ? renderCollections() : planningTab === "roadmap" ? renderRoadmap() : renderEntityWorkspace("events");
    return `${renderWorkspaceHeader("Planejamento", "Transforme datas e coleções em um plano claro de execução.", tabs, planningTab)}<div class="workspace-body">${content}</div>`;
  }

  function renderCampaigns() {
    const active = db.launches.filter((item) => !["Concluído", "Cancelado"].includes(item.status));
    const withoutOwner = active.filter((item) => !normalizeResponsibles(item.responsible).length).length;
    const avgCompletion = active.length ? active.reduce((sum, item) => sum + Number(item.completion || 0), 0) / active.length : 0;
    const goal = active.reduce((sum, item) => sum + Number(item.goalRevenue || 0), 0);
    return `<div class="workspace-head campaign-head"><div><span class="section-kicker">CAMPANHAS</span><h3>Lançamentos e metas</h3><p>Defina a campanha, distribua responsáveis e acompanhe o avanço até a venda.</p></div><button class="btn primary" data-add="launches">Nova campanha</button></div>
      <div class="mini-metrics">${miniMetric("Campanhas ativas", active.length, "Em planejamento ou execução")}${miniMetric("Conclusão média", `${numberPt(avgCompletion, 0)}%`, "Avanço dos lançamentos")}${miniMetric("Meta ativa", money(goal), "Soma das metas abertas")}${miniMetric("Sem responsável", withoutOwner, withoutOwner ? "Precisa de definição" : "Tudo distribuído", withoutOwner ? "warning" : "success")}</div>
      <div class="workspace-body">${renderEntityWorkspace("launches")}</div>`;
  }

  function renderOperations() {
    const tabs = [["products", "Produtos e estoque"], ["movements", "Vendas e movimentações"]];
    const content = operationsTab === "products" ? renderEntityWorkspace("products") : renderEntityWorkspace("movements");
    return `${renderWorkspaceHeader("Operação", "Cadastre os itens e registre tudo o que altera estoque e faturamento.", tabs, operationsTab)}<div class="workspace-body">${content}</div>`;
  }

  function miniMetric(label, value, detail, tone = "") {
    return `<div class="mini-metric ${tone}"><span>${esc(label)}</span><strong>${value}</strong><small>${esc(detail)}</small></div>`;
  }

  function activeFilterChips(mode = "entity") {
    const chips = [];
    if (pageSearch) chips.push(`<button data-clear-filter="search">Busca: ${esc(pageSearch)} ×</button>`);
    if (responsibleFilter) chips.push(`<button data-clear-filter="responsible">Responsável: ${esc(responsibleFilter === "__unassigned__" ? "Sem responsável" : responsibleFilter)} ×</button>`);
    if (mode === "kpis" && kpiPeriod !== "year") chips.push(`<button data-clear-filter="period">Período: ${esc(kpiPeriodLabel())} ×</button>`);
    if (mode === "kpis" && kpiChannel) chips.push(`<button data-clear-filter="channel">Canal: ${esc(kpiChannel)} ×</button>`);
    if (!chips.length) return "";
    return `<div class="active-filters"><span>Filtros ativos</span>${chips.join("")}<button class="clear-all-filters" data-clear-filter="all">Limpar todos</button></div>`;
  }

  function entityTitle(entity, item) {
    if (entity === "events" || entity === "launches" || entity === "products") return item.name || item.sku || item.id;
    if (entity === "tasks") return item.title || item.id;
    if (entity === "movements") return `${item.type || "Movimentação"} · ${relationName("products", item.productId)}`;
    if (entity === "collections") return `${item.collection} · ${MONTHS[Number(item.month || 1) - 1]}`;
    if (entity === "roadmap") return item.activity || item.objective || item.id;
    return item.id;
  }
  function entityMeta(entity, item) {
    if (entity === "events") return `${brDate(item.date)} · ${responsibleName(item.responsible) || "Sem responsável"}`;
    if (entity === "launches") return `${brDate(item.plannedDate)} · ${item.status || "Sem status"}`;
    if (entity === "products") return `${item.sku || "Sem SKU"} · Estoque ${stockFor(item.id)}`;
    if (entity === "tasks") return `${brDate(item.dueDate)} · ${responsibleName(item.responsible) || "Sem responsável"}`;
    if (entity === "movements") return `${brDate(item.date)} · ${money(movementRevenue(item))}`;
    if (entity === "collections") return `${item.activity || ""} · ${item.status || ""}`;
    if (entity === "roadmap") return `${item.objective || ""} · ${item.status || ""}`;
    return "";
  }
  function globalSearchResults(query) {
    const q = String(query || "").trim().toLowerCase();
    if (q.length < 2) return [];
    const results = [];
    TABLES.forEach((entity) => {
      (db[entity] || []).forEach((item) => {
        const haystack = `${JSON.stringify(item)} ${responsibleName(item.responsible)} ${entityTitle(entity, item)} ${entityMeta(entity, item)}`.toLowerCase();
        if (haystack.includes(q)) results.push({ entity, item });
      });
    });
    return results.slice(0, 12);
  }
  function renderGlobalSearch() {
    const panel = $("#globalSearchPanel");
    if (!panel) return;
    if (!globalSearchQuery) {
      panel.innerHTML = `<div class="search-empty"><strong>Busca global</strong><span>Digite ao menos duas letras para localizar qualquer registro.</span></div>`;
      panel.classList.remove("hidden");
      return;
    }
    const results = globalSearchResults(globalSearchQuery);
    panel.innerHTML = results.length ? `<div class="search-results-head">Resultados para “${esc(globalSearchQuery)}”</div>${results.map(({ entity, item }) => `<button data-search-result="${entity}:${item.id}"><span class="search-type">${esc(CONFIG[entity]?.singular || entity)}</span><strong>${esc(entityTitle(entity, item))}</strong><small>${esc(entityMeta(entity, item))}</small></button>`).join("")}` : `<div class="search-empty"><strong>Nenhum resultado</strong><span>Tente buscar pelo nome, SKU ou responsável.</span></div>`;
    panel.classList.remove("hidden");
  }

  function renderEntityWorkspace(entity) {
    const cfg = CONFIG[entity];
    let rows = [...db[entity]];
    const hasResponsible = cfg.fields.some((field) => field[0] === "responsible");
    if (hasResponsible) rows = rows.filter(matchesResponsible);
    if (pageSearch) {
      const query = pageSearch.toLowerCase();
      rows = rows.filter((record) => JSON.stringify(record).toLowerCase().includes(query));
    }
    return `<div class="embedded-toolbar"><div class="toolbar"><input id="entitySearch" placeholder="Pesquisar nesta área" value="${esc(pageSearch)}">${hasResponsible ? responsibleFilterControl() : ""}</div><button class="btn primary" data-add="${entity}">Cadastrar ${cfg.singular.toLowerCase()}</button></div>${activeFilterChips()}<div class="context-note compact"><div><strong>Como esta área alimenta o sistema</strong>${entityContext(entity)}</div></div><section class="section-card"><div class="section-body">${rows.length ? renderEntityTable(entity, rows) : `<div class="empty-state enhanced"><strong>Nenhum ${cfg.singular.toLowerCase()} encontrado.</strong><span>${entityContext(entity)}</span><button class="btn primary" data-add="${entity}">Criar primeiro registro</button></div>`}</div></section>`;
  }

  function renderDashboard() {
    const upcoming = db.events.filter((event) => { const days = daysUntil(event.date); return days >= 0 && days <= 90; }).sort((a, b) => a.date.localeCompare(b.date));
    const next = upcoming[0] || db.events.filter((event) => daysUntil(event.date) >= 0).sort((a, b) => a.date.localeCompare(b.date))[0];
    const overdueTasks = db.tasks.filter((task) => !["Concluída", "Cancelada"].includes(task.status) && daysUntil(task.dueDate) < 0);
    const stockouts = db.products.filter((product) => product.active !== "Não" && stockFor(product.id) <= 0);
    const critical = db.products.filter((product) => product.active !== "Não" && stockFor(product.id) > 0 && stockFor(product.id) <= Number(product.minStock || 0));
    const unassigned = [
      ...upcoming.filter((item) => !normalizeResponsibles(item.responsible).length).map((item) => ({ entity: "events", id: item.id, title: item.name, detail: "Evento sem responsável" })),
      ...db.launches.filter((item) => !["Concluído", "Cancelado"].includes(item.status) && !normalizeResponsibles(item.responsible).length).map((item) => ({ entity: "launches", id: item.id, title: item.name, detail: "Campanha sem responsável" })),
      ...db.tasks.filter((item) => !["Concluída", "Cancelada"].includes(item.status) && !normalizeResponsibles(item.responsible).length).map((item) => ({ entity: "tasks", id: item.id, title: item.title, detail: "Tarefa sem responsável" }))
    ];
    const attention = [
      ...overdueTasks.map((item) => ({ entity: "tasks", id: item.id, tone: "danger", title: item.title, detail: `Atrasada desde ${brDate(item.dueDate)}` })),
      ...stockouts.map((item) => ({ entity: "products", id: item.id, tone: "danger", title: item.name, detail: `${item.sku || "Sem SKU"} · sem estoque` })),
      ...critical.map((item) => ({ entity: "products", id: item.id, tone: "warning", title: item.name, detail: `${stockFor(item.id)} unidade(s) disponíveis` })),
      ...unassigned.map((item) => ({ ...item, tone: "warning" })),
      ...upcoming.filter((item) => daysUntil(item.date) <= 15).map((item) => ({ entity: "events", id: item.id, tone: "info", title: item.name, detail: `${brDate(item.date)} · ${eventAlert(item).text}` }))
    ].slice(0, 8);
    const monthLabel = new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    return `
      <section class="executive-hero">
        <div><span class="section-kicker">PAINEL DE AÇÃO</span><h3>Bom trabalho. Veja o que exige decisão agora.</h3><p>Prioridades de ${esc(monthLabel)} organizadas por prazo, estoque e responsabilidade.</p></div>
        <div class="hero-actions"><button class="btn primary" data-add="movements">Registrar venda</button><button class="btn ghost" data-add="events">Cadastrar evento</button><button class="btn ghost" data-add="tasks">Criar tarefa</button></div>
      </section>

      <div class="home-metrics">
        ${metric("Próxima campanha", next ? next.name : "Nenhuma", next ? `${brDate(next.date)} · ${responsibleName(next.responsible) || "Sem responsável"}` : "Cadastre uma data", "accent")}
        ${metric("Pendências", overdueTasks.length + unassigned.length, `${overdueTasks.length} atrasada(s) · ${unassigned.length} sem responsável`, overdueTasks.length || unassigned.length ? "danger" : "success")}
        ${metric("Estoque em atenção", stockouts.length + critical.length, `${stockouts.length} ruptura(s) · ${critical.length} crítico(s)`, stockouts.length || critical.length ? "danger" : "success")}
        ${metric("Vendas do mês", money(kpiSales(kpiRange("month")).reduce((sum, movement) => sum + movementRevenue(movement), 0)), `${kpiSales(kpiRange("month")).reduce((sum, movement) => sum + Number(movement.quantity || 0), 0)} unidade(s)`, "success")}
      </div>

      <div class="home-main-grid">
        <section class="attention-board">
          <div class="section-head"><div><h3>Precisa de atenção</h3><p>Clique no item para abrir e resolver.</p></div><span class="attention-count">${attention.length}</span></div>
          <div class="attention-board-list">${attention.length ? attention.map((item) => `<button class="attention-card ${item.tone}" data-edit="${item.entity}:${item.id}"><span class="attention-icon">${item.tone === "danger" ? "!" : item.tone === "warning" ? "•" : "→"}</span><span><strong>${esc(item.title)}</strong><small>${esc(item.detail)}</small></span><span class="attention-arrow">›</span></button>`).join("") : `<div class="success-empty"><strong>Nenhuma pendência imediata</strong><span>A operação está organizada para os próximos dias.</span></div>`}</div>
        </section>

        <section class="next-actions-card">
          <div class="section-head"><div><h3>Próximas datas</h3><p>Janela de 90 dias.</p></div><button class="text-link" data-workspace="planning:calendar">Ver calendário</button></div>
          <div class="next-event-list">${upcoming.slice(0, 6).map((event) => `<button data-edit="events:${event.id}"><time>${brDate(event.date)}</time><span><strong>${esc(event.name)}</strong><small>${esc(responsibleName(event.responsible) || "Sem responsável")}</small></span><span class="badge ${eventAlert(event).cls}">${eventAlert(event).text}</span></button>`).join("") || empty("Nenhuma data nos próximos 90 dias.")}</div>
        </section>
      </div>

      <section class="workflow-ribbon">
        <div class="workflow-ribbon-head"><span class="section-kicker">FLUXO DA OPERAÇÃO</span><h3>Um caminho simples para alimentar o sistema</h3></div>
        <button data-workspace="planning:calendar"><span>01</span><strong>Planejar</strong><small>Datas, coleções e objetivos</small></button>
        <button data-go="campaigns"><span>02</span><strong>Preparar</strong><small>Campanha, produtos e responsáveis</small></button>
        <button data-go="operations"><span>03</span><strong>Executar</strong><small>Entradas, vendas e estoque</small></button>
        <button data-go="kpis"><span>04</span><strong>Analisar</strong><small>Metas, margem e resultados</small></button>
      </section>`;
  }

  function renderKpis() {
    const range = kpiRange();
    const currentSales = kpiSales(range);
    const previousSales = kpiPeriod === "all" ? [] : kpiSales(null, true);
    const currentRevenue = currentSales.reduce((sum, m) => sum + movementRevenue(m), 0);
    const previousRevenue = previousSales.reduce((sum, m) => sum + movementRevenue(m), 0);
    const revenueChange = kpiPeriod === "all" ? null : changePercent(currentRevenue, previousRevenue);
    const soldUnits = currentSales.reduce((sum, m) => sum + Number(m.quantity || 0), 0);
    const orderCount = distinctOrders(currentSales);
    const averageTicket = orderCount ? currentRevenue / orderCount : 0;
    const costOfGoods = currentSales.reduce((sum, m) => sum + movementCost(m), 0);
    const grossProfit = currentRevenue - costOfGoods;
    const grossMarginPct = currentRevenue ? grossProfit / currentRevenue * 100 : 0;

    const selectedLaunches = db.launches.filter((launch) => matchesResponsible(launch) && inDateRange(launchDate(launch), range));
    const launchIds = selectedLaunches.map((launch) => launch.id);
    const launchGoals = selectedLaunches.reduce((sum, launch) => sum + Number(launch.goalRevenue || 0), 0);
    const linkedRevenue = launchRevenue(launchIds, currentSales);
    const goalAttainment = launchGoals ? linkedRevenue / launchGoals * 100 : null;
    const campaignInvestment = selectedLaunches.reduce((sum, launch) => sum + Number(launch.marketingBudget || 0) + Number(launch.productionInvestment || 0), 0);
    const campaignRoi = campaignInvestment ? (linkedRevenue - campaignInvestment) / campaignInvestment * 100 : null;
    const launchCompletion = selectedLaunches.length ? selectedLaunches.reduce((sum, launch) => sum + Number(launch.completion || 0), 0) / selectedLaunches.length : null;

    const products = db.products.filter((product) => matchesResponsible(product) && product.active !== "Não");
    const totalStock = products.reduce((sum, product) => sum + Math.max(0, stockFor(product.id)), 0);
    const stockCostValue = products.reduce((sum, product) => sum + Math.max(0, stockFor(product.id)) * Number(product.cost || 0), 0);
    const stockRetailValue = products.reduce((sum, product) => sum + Math.max(0, stockFor(product.id)) * Number(product.price || 0), 0);
    const stockouts = products.filter((product) => stockFor(product.id) <= 0).length;
    const criticalStock = products.filter((product) => stockFor(product.id) > 0 && stockFor(product.id) <= Number(product.minStock || 0)).length;
    const sellThrough = soldUnits + totalStock ? soldUnits / (soldUnits + totalStock) * 100 : 0;
    const periodDays = range ? daysInRange(range) : Math.max(1, daysInRange({ start: dateFromInput(currentSales.map((m) => m.date).sort()[0]) || new Date(), end: new Date() }));
    const dailyVelocity = periodDays ? soldUnits / periodDays : 0;
    const coverageDays = dailyVelocity ? totalStock / dailyVelocity : null;

    const relevantTasks = db.tasks.filter((task) => matchesResponsible(task) && (inDateRange(task.completedAt || task.dueDate, range)));
    const completedTasks = relevantTasks.filter((task) => task.status === "Concluída");
    const onTimeTasks = completedTasks.filter((task) => task.completedAt && task.dueDate && task.completedAt <= task.dueDate);
    const onTimeRate = completedTasks.length ? onTimeTasks.length / completedTasks.length * 100 : null;
    const overdueTasks = db.tasks.filter((task) => matchesResponsible(task) && task.status !== "Concluída" && task.status !== "Cancelada" && daysUntil(task.dueDate) < 0).length;
    const upcomingEvents = db.events.filter((event) => matchesResponsible(event) && daysUntil(event.date) >= 0 && daysUntil(event.date) <= 90 && event.status !== "Cancelado");
    const preparedEvents = upcomingEvents.filter((event) => ["Em preparação", "Pronto", "Em andamento", "Concluído"].includes(event.status));
    const readinessRate = upcomingEvents.length ? preparedEvents.length / upcomingEvents.length * 100 : null;

    const channelMap = new Map();
    currentSales.forEach((sale) => channelMap.set(sale.channel || "Sem canal", (channelMap.get(sale.channel || "Sem canal") || 0) + movementRevenue(sale)));
    const channelRows = [...channelMap.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value).slice(0, 7);
    const productMap = new Map();
    currentSales.forEach((sale) => {
      const name = relationName("products", sale.productId);
      productMap.set(name, (productMap.get(name) || 0) + movementRevenue(sale));
    });
    const topProducts = [...productMap.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value).slice(0, 7);
    const monthlyRevenue = kpiRevenueByMonth();

    return `
      <div class="kpi-page-head">
        <div><span class="section-kicker">PAINEL DE INDICADORES</span><h3>KPIs da loja</h3><p>Indicadores calculados automaticamente a partir de vendas, produtos, lançamentos, tarefas e calendário.</p></div>
        <div class="kpi-actions"><div class="kpi-filters">${kpiPeriodControl()}${responsibleFilterControl()}${kpiChannelControl()}</div><button class="btn secondary" data-export-kpis>Exportar KPIs em Excel</button></div>
      </div>
      ${activeFilterChips("kpis")}

      <div class="kpi-section-title"><div><span>Desempenho comercial</span><small>${kpiPeriodLabel()}</small></div></div>
      <div class="kpi-grid commercial">
        ${kpiCard("Faturamento", money(currentRevenue), `${orderCount} pedido(s) identificado(s)`, revenueChange, currentRevenue ? "positive" : "neutral", "Soma das movimentações classificadas como Venda.")}
        ${kpiCard("Unidades vendidas", numberPt(soldUnits), `${numberPt(soldUnits / Math.max(1, periodDays), 1)} por dia`, null, "neutral", "Quantidade total vendida no período.")}
        ${kpiCard("Ticket médio", money(averageTicket), "Faturamento ÷ pedidos", null, "neutral", "Use Pedido/nota nas movimentações para um ticket médio mais preciso.")}
        ${kpiCard("Margem bruta estimada", percent(grossMarginPct), `${money(grossProfit)} de margem`, null, grossMarginPct >= 40 ? "positive" : grossMarginPct > 0 ? "warning" : "neutral", "Receita menos o custo unitário cadastrado nos produtos.")}
        ${kpiCard("Atingimento da meta", goalAttainment === null ? "—" : percent(goalAttainment), launchGoals ? `${money(linkedRevenue)} de ${money(launchGoals)}` : "Cadastre metas nos lançamentos", null, goalAttainment !== null && goalAttainment >= 100 ? "positive" : "warning", "Compara vendas vinculadas aos lançamentos com as metas de faturamento.")}
        ${kpiCard("ROI das campanhas", campaignRoi === null ? "—" : percent(campaignRoi), campaignInvestment ? `${money(campaignInvestment)} investidos` : "Cadastre investimento nos lançamentos", null, campaignRoi !== null && campaignRoi >= 0 ? "positive" : "warning", "(Receita vinculada - investimento) ÷ investimento.")}
      </div>

      <div class="kpi-section-title"><div><span>Estoque e giro</span><small>Posição atual</small></div></div>
      <div class="kpi-grid operational">
        ${kpiCard("Estoque disponível", numberPt(totalStock), `${products.length} SKU(s) ativo(s)`, null, "neutral")}
        ${kpiCard("Valor do estoque a custo", money(stockCostValue), `${money(stockRetailValue)} a preço de venda`, null, "neutral")}
        ${kpiCard("Sell-through aproximado", percent(sellThrough), "Vendido ÷ vendido + saldo", null, sellThrough >= 60 ? "positive" : "neutral")}
        ${kpiCard("Cobertura estimada", coverageDays === null ? "—" : `${numberPt(coverageDays)} dias`, dailyVelocity ? `${numberPt(dailyVelocity, 1)} un./dia` : "Sem velocidade de venda", null, coverageDays !== null && coverageDays < 30 ? "warning" : "neutral")}
        ${kpiCard("Estoque crítico", numberPt(criticalStock), "Abaixo ou igual ao estoque mínimo", null, criticalStock ? "warning" : "positive")}
        ${kpiCard("Rupturas", numberPt(stockouts), "Produtos sem saldo", null, stockouts ? "negative" : "positive")}
      </div>

      <div class="kpi-section-title"><div><span>Campanhas e execução</span><small>Disciplina operacional</small></div></div>
      <div class="kpi-grid execution">
        ${kpiCard("Conclusão dos lançamentos", launchCompletion === null ? "—" : percent(launchCompletion), `${selectedLaunches.length} lançamento(s) no período`, null, launchCompletion !== null && launchCompletion >= 80 ? "positive" : "neutral")}
        ${kpiCard("Tarefas no prazo", onTimeRate === null ? "—" : percent(onTimeRate), `${completedTasks.length} tarefa(s) concluída(s)`, null, onTimeRate !== null && onTimeRate >= 90 ? "positive" : "warning")}
        ${kpiCard("Tarefas atrasadas", numberPt(overdueTasks), "Pendências vencidas hoje", null, overdueTasks ? "negative" : "positive")}
        ${kpiCard("Preparação dos eventos", readinessRate === null ? "—" : percent(readinessRate), `${preparedEvents.length} de ${upcomingEvents.length} iniciados`, null, readinessRate !== null && readinessRate >= 80 ? "positive" : "warning")}
      </div>

      <div class="kpi-insight-grid">
        <section class="section-card"><div class="section-head"><div><h3>Faturamento nos últimos 12 meses</h3><p>Respeita os filtros de responsável e canal.</p></div></div><div class="section-body">${kpiHorizontalBars(monthlyRevenue)}</div></section>
        <section class="section-card"><div class="section-head"><div><h3>Faturamento por canal</h3><p>${kpiPeriodLabel()}.</p></div></div><div class="section-body">${kpiHorizontalBars(channelRows)}</div></section>
        <section class="section-card"><div class="section-head"><div><h3>Produtos com maior faturamento</h3><p>Ranking do período selecionado.</p></div></div><div class="section-body">${kpiHorizontalBars(topProducts)}</div></section>
        <section class="section-card"><div class="section-head"><div><h3>Como interpretar</h3><p>Indicadores prioritários para a operação.</p></div></div><div class="section-body"><div class="kpi-definitions">
          <div><strong>Margem bruta</strong><span>Mostra quanto sobra das vendas após o custo dos produtos.</span></div>
          <div><strong>Sell-through</strong><span>Ajuda a avaliar se o estoque está girando ou ficando parado.</span></div>
          <div><strong>Cobertura</strong><span>Estima por quantos dias o saldo atual sustenta o ritmo de vendas.</span></div>
          <div><strong>ROI</strong><span>Compara o retorno da campanha com marketing e produção.</span></div>
          <div><strong>Tarefas no prazo</strong><span>Mede a confiabilidade da execução das campanhas.</span></div>
        </div></div></section>
      </div>`;
  }

  function metric(label, value, sub = "", cls = "") { return `<div class="card ${cls}"><div class="metric-label">${label}</div><div class="metric-value">${value}</div><div class="metric-sub">${sub}</div></div>`; }
  function renderRevenueChart() {
    const months = []; const now = new Date();
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const total = salesMovements().filter((m) => String(m.date || "").startsWith(key)).reduce((a, m) => a + Number(m.quantity || 0) * Number(m.unitPrice || 0), 0);
      months.push({ label: d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""), total });
    }
    const max = Math.max(1, ...months.map((x) => x.total));
    return `<div class="bar-chart">${months.map((x) => `<div class="bar-item"><span class="bar-value">${x.total ? money(x.total).replace("R$ ", "") : ""}</span><div class="bar" style="height:${Math.max(4, (x.total / max) * 180)}px"></div><span class="bar-label">${x.label}</span></div>`).join("")}</div>`;
  }
  function renderCurrentCollectionSteps() {
    const now = new Date();
    const rows = db.collections.filter((x) => matchesResponsible(x) && Number(x.year) === now.getFullYear() && Number(x.month) === now.getMonth() + 1);
    if (!rows.length) return empty("Nenhuma etapa cadastrada para o mês atual.");
    return `<div class="alert-list">${rows.map((x) => `<div class="alert-row"><div><strong>${esc(x.collection)}</strong><span>${esc(x.activity).replace(/\n/g, " · ")}</span><span class="owner-summary">${responsibleBadge(x.responsible)}</span></div>${statusBadge(x.status)}</div>`).join("")}</div>`;
  }
  function renderRoadmapSummary() {
    const open = db.roadmap.filter((x) => matchesResponsible(x) && x.status !== "Concluído").sort((a, b) => Number(a.month) - Number(b.month)).slice(0, 7);
    if (!open.length) return empty("Nenhuma atividade pendente no planejamento.");
    return `<div class="alert-list">${open.map((x) => `<div class="alert-row"><div><strong>${esc(x.objective)}</strong><span>${MONTHS[Number(x.month) - 1]} · ${esc(x.activity)}</span><span class="owner-summary">${responsibleBadge(x.responsible)}</span></div>${statusBadge(x.status)}</div>`).join("")}</div>`;
  }
  function renderTaskSummary() {
    const open = db.tasks.filter((t) => matchesResponsible(t) && !["Concluída", "Cancelada"].includes(t.status)).sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || "")).slice(0, 7);
    if (!open.length) return empty("Nenhuma tarefa em aberto.");
    return `<div class="alert-list">${open.map((t) => `<div class="alert-row"><div><strong>${esc(t.title)}</strong><span>${esc(t.stage)} · ${brDate(t.dueDate)}</span><span class="owner-summary">${responsibleBadge(t.responsible)}</span></div>${priorityBadge(t.priority)}</div>`).join("")}</div>`;
  }

  function renderCalendar() {
    const y = calendarCursor.getFullYear(), m = calendarCursor.getMonth();
    const first = new Date(y, m, 1);
    const title = first.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    const monthItems = [
      ...db.events.filter((item) => matchesResponsible(item) && item.date && dateFromInput(item.date)?.getFullYear() === y && dateFromInput(item.date)?.getMonth() === m).map((item) => ({ ...item, entity: "events", displayDate: item.date, kind: "Evento" })),
      ...db.launches.filter((item) => matchesResponsible(item) && item.plannedDate && dateFromInput(item.plannedDate)?.getFullYear() === y && dateFromInput(item.plannedDate)?.getMonth() === m).map((item) => ({ ...item, entity: "launches", displayDate: item.plannedDate, kind: "Campanha" }))
    ].sort((a, b) => a.displayDate.localeCompare(b.displayDate));
    let body = "";
    if (calendarView === "list") {
      body = `<div class="calendar-list-view">${monthItems.length ? monthItems.map((item) => `<button data-edit="${item.entity}:${item.id}"><time>${brDate(item.displayDate)}</time><span><strong>${esc(item.name)}</strong><small>${esc(item.kind)} · ${esc(responsibleName(item.responsible) || "Sem responsável")}</small></span>${statusBadge(item.status)}</button>`).join("") : empty("Nenhum item neste mês.")}</div>`;
    } else if (calendarView === "timeline") {
      body = `<div class="calendar-timeline">${monthItems.length ? monthItems.map((item, index) => `<button data-edit="${item.entity}:${item.id}"><span class="timeline-dot"></span><time>${brDate(item.displayDate)}</time><div><strong>${esc(item.name)}</strong><small>${esc(item.kind)} · ${esc(responsibleName(item.responsible) || "Sem responsável")}</small></div></button>`).join("") : empty("Nenhum item neste mês.")}</div>`;
    } else {
      const start = new Date(y, m, 1 - first.getDay()); const cells = [];
      for (let i = 0; i < 42; i++) { const d = new Date(start); d.setDate(start.getDate() + i); cells.push(d); }
      body = `<div class="calendar-grid">${["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((x) => `<div class="calendar-weekday">${x}</div>`).join("")}${cells.map((d) => {
        const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        const items = monthItems.filter((item) => item.displayDate === ds);
        const out = d.getMonth() !== m, today = new Date().toDateString() === d.toDateString();
        return `<div class="calendar-day ${out ? "outside" : ""} ${today ? "today" : ""}"><div class="day-number">${d.getDate()}</div>${items.slice(0, 4).map((item) => `<button class="event-chip ${item.entity === "launches" ? "launch" : ""}" data-edit="${item.entity}:${item.id}"><span class="event-chip-title">${item.entity === "launches" ? "◈ " : ""}${esc(item.name)}</span><span class="event-chip-owner">${esc(responsibleName(item.responsible) || "Sem responsável")}</span></button>`).join("")}${items.length > 4 ? `<div class="metric-sub">+${items.length - 4}</div>` : ""}</div>`;
      }).join("")}</div>`;
    }
    return `<div class="page-head"><div><h3>Agenda comercial</h3><p class="muted">Eventos e campanhas em uma visão mensal, lista ou linha do tempo.</p></div><div class="toolbar">${responsibleFilterControl()}<button class="btn primary" data-add="events">Novo evento</button></div></div>${activeFilterChips()}
      <section class="calendar-shell"><div class="calendar-toolbar"><div class="calendar-nav"><button class="icon-btn" data-cal="-1">‹</button><button class="btn ghost" data-today>Hoje</button><button class="icon-btn" data-cal="1">›</button></div><div class="calendar-title">${title}</div><div class="view-switch"><button class="${calendarView === "month" ? "active" : ""}" data-calendar-view="month">Mês</button><button class="${calendarView === "list" ? "active" : ""}" data-calendar-view="list">Lista</button><button class="${calendarView === "timeline" ? "active" : ""}" data-calendar-view="timeline">Linha do tempo</button></div></div>${body}</section>`;
  }

  function renderCollections() {
    const rows = db.collections.filter((x) => Number(x.year) === collectionYear && matchesResponsible(x));
    const names = [...new Set(rows.map((x) => x.collection))].sort();
    return `<div class="page-head"><div><h3>Calendário anual das coleções</h3><div class="muted">Matriz baseada no Excel enviado: Verão, Inverno, drops, produção, pesquisa e liquidação.</div></div><div class="toolbar">${responsibleFilterControl()}<div class="year-control"><button class="icon-btn" data-collection-year="-1">‹</button><span class="year-number">${collectionYear}</span><button class="icon-btn" data-collection-year="1">›</button></div><button class="btn primary" data-add="collections">+ Nova etapa</button></div></div>
      <div class="matrix-legend">${planLegend()}</div>
      <div class="matrix-wrap"><table class="matrix"><thead><tr><th>Coleção</th>${MONTHS.map((m) => `<th>${m.slice(0, 3).toUpperCase()}</th>`).join("")}</tr></thead><tbody>${names.map((name) => `<tr><td><div class="matrix-objective">${esc(name)}</div></td>${MONTHS.map((_, idx) => {
        const items = rows.filter((x) => x.collection === name && Number(x.month) === idx + 1);
        return `<td class="collection-cell"><div class="matrix-cell">${items.map((x) => `<button class="matrix-item status-${slug(x.status)} collection-action" data-edit="collections:${x.id}"><span class="matrix-item-title">${esc(x.activity)}</span><span class="matrix-owner">${responsibleBadge(x.responsible)}</span></button>`).join("")}<button class="matrix-add" data-add-cell="collections:${esc(name)}:${idx + 1}">+ adicionar</button></div></td>`;
      }).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function renderRoadmap() {
    const rows = db.roadmap.filter((x) => Number(x.year) === roadmapYear && matchesResponsible(x));
    const objectives = [...new Set(rows.map((x) => x.objective))].sort();
    return `<div class="page-head"><div><h3>Planejamento estratégico anual</h3><div class="muted">Visão em matriz inspirada no modelo compartilhado, adaptada à operação da Barão Alpha.</div></div><div class="toolbar">${responsibleFilterControl()}<div class="year-control"><button class="icon-btn" data-roadmap-year="-1">‹</button><span class="year-number">${roadmapYear}</span><button class="icon-btn" data-roadmap-year="1">›</button></div><button class="btn primary" data-add="roadmap">+ Nova atividade</button></div></div>
      <div class="matrix-legend">${planLegend()}</div>
      <div class="matrix-wrap"><table class="matrix"><thead><tr><th>Objetivo</th>${MONTHS.map((m) => `<th>${m.slice(0, 3).toUpperCase()}</th>`).join("")}</tr></thead><tbody>${objectives.map((objective) => `<tr><td><div class="matrix-objective">${esc(objective)}</div></td>${MONTHS.map((_, idx) => {
        const items = rows.filter((x) => x.objective === objective && Number(x.month) === idx + 1);
        return `<td><div class="matrix-cell">${items.map((x) => `<button class="matrix-item status-${slug(x.status)}" data-edit="roadmap:${x.id}" title="${esc(responsibleName(x.responsible) || "Sem responsável")}"><span class="matrix-item-title">${esc(x.activity)}</span><span class="matrix-owner">${responsibleBadge(x.responsible)}</span></button>`).join("")}<button class="matrix-add" data-add-cell="roadmap:${esc(objective)}:${idx + 1}">+ adicionar</button></div></td>`;
      }).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function planLegend() {
    const colors = { "Planejado": "#d5a84f", "Em andamento": "#66a7ff", "Concluído": "#55c895", "Adiado": "#8794a8", "Fora do planejado": "#d67f68" };
    return Object.entries(colors).map(([name, color]) => `<span class="legend-item"><span class="legend-dot" style="background:${color}"></span>${name}</span>`).join("");
  }

  function renderEntityPage(entity) {
    const cfg = CONFIG[entity]; let rows = [...db[entity]];
    const hasResponsible = cfg.fields.some((field) => field[0] === "responsible");
    if (hasResponsible) rows = rows.filter(matchesResponsible);
    if (pageSearch) { const q = pageSearch.toLowerCase(); rows = rows.filter((record) => JSON.stringify(record).toLowerCase().includes(q)); }
    const emptyMessage = `Nenhum ${cfg.singular.toLowerCase()} encontrado.`;
    return `<div class="page-head"><div><h3>${cfg.label}</h3><p class="muted">${entityDescription(entity)}</p></div><div class="toolbar"><input id="entitySearch" placeholder="Pesquisar nesta área" value="${esc(pageSearch)}">${hasResponsible ? responsibleFilterControl() : ""}<button class="btn primary" data-add="${entity}">Cadastrar ${cfg.singular.toLowerCase()}</button></div></div>${activeFilterChips()}<div class="context-note compact"><div><strong>Como esta área alimenta o sistema</strong>${entityContext(entity)}</div></div><section class="section-card"><div class="section-body">${rows.length ? renderEntityTable(entity, rows) : `<div class="empty-state enhanced"><strong>${emptyMessage}</strong><span>${entityContext(entity)}</span><button class="btn primary" data-add="${entity}">Criar primeiro registro</button></div>`}</div></section>`;
  }
  function entityDescription(e) {
    return {
      events: "Inclua as datas que orientam campanhas e ações da marca.",
      launches: "Planeje cada campanha com meta, investimento, data e responsáveis.",
      products: "Cadastre uma linha para cada combinação de produto, cor e tamanho.",
      movements: "Registre venda, entrada, devolução ou ajuste; o estoque é recalculado automaticamente.",
      tasks: "Organize as entregas de produção, fotografia, conteúdo, divulgação e pós-campanha."
    }[e];
  }
  function entityContext(e) {
    return {
      events: "A data e a antecedência geram os alertas do painel e da agenda.",
      launches: "As metas serão comparadas ao faturamento das vendas vinculadas ao lançamento.",
      products: "O estoque atual parte do estoque inicial e soma todas as movimentações registradas.",
      movements: "Venda reduz estoque e soma faturamento; entrada e devolução aumentam o saldo.",
      tasks: "Prazos vencidos e tarefas não concluídas aparecem como pendência no resumo executivo."
    }[e] || "";
  }

  function renderEntityTable(entity, rows) {
    const cols = {
      events: [["date", "Data"], ["name", "Evento"], ["responsible", "Responsáveis"], ["type", "Tipo"], ["priority", "Prioridade"], ["status", "Status"]],
      launches: [["plannedDate", "Data"], ["name", "Lançamento"], ["responsible", "Responsáveis"], ["collection", "Coleção"], ["goalRevenue", "Meta"], ["status", "Status"], ["completion", "Conclusão"]],
      products: [["sku", "SKU"], ["name", "Produto"], ["responsible", "Responsáveis"], ["color", "Cor"], ["size", "Tamanho"], ["price", "Preço"], ["stock", "Estoque"], ["active", "Ativo"]],
      movements: [["date", "Data"], ["type", "Tipo"], ["product", "Produto"], ["responsible", "Responsáveis"], ["quantity", "Quantidade"], ["unitPrice", "Valor unit."], ["total", "Total"], ["channel", "Canal"]],
      tasks: [["dueDate", "Prazo"], ["title", "Tarefa"], ["responsible", "Responsáveis"], ["stage", "Etapa"], ["priority", "Prioridade"], ["status", "Status"], ["completion", "Conclusão"]]
    }[entity];
    return `<div class="data-table-wrap"><table><thead><tr>${cols.map((column) => `<th>${column[1]}</th>`).join("")}<th class="actions-col">Ações</th></tr></thead><tbody>${rows.map((record) => `<tr>${cols.map((column) => `<td>${cellValue(entity, column[0], record)}</td>`).join("")}<td><details class="row-menu"><summary aria-label="Abrir ações">•••</summary><div><button data-edit="${entity}:${record.id}">Editar</button><button data-duplicate="${entity}:${record.id}">Duplicar</button><button class="danger-text" data-delete="${entity}:${record.id}">Excluir</button></div></details></td></tr>`).join("")}</tbody></table></div>`;
  }
  function cellValue(entity, key, r) {
    if (["date", "plannedDate", "dueDate"].includes(key)) return brDate(r[key]);
    if (key === "responsible") return responsibleBadge(r[key]);
    if (key === "priority") return priorityBadge(r[key]);
    if (key === "status") return statusBadge(r[key]);
    if (["goalRevenue", "price", "unitPrice"].includes(key)) return money(r[key]);
    if (key === "completion") return `<div style="min-width:100px"><div class="progress"><span style="width:${Math.min(100, Number(r[key] || 0))}%"></span></div><div class="metric-sub">${Number(r[key] || 0)}%</div></div>`;
    if (key === "stock") { const s = stockFor(r.id); const cls = s <= 0 ? "overdue" : s <= Number(r.minStock || 0) ? "medium" : "ok"; return `<span class="badge ${cls}">${s}</span>`; }
    if (key === "product") return relationName("products", r.productId);
    if (key === "total") return money(Number(r.quantity || 0) * Number(r.unitPrice || 0));
    return esc(r[key] ?? "—");
  }

  function renderGuide() {
    return `<div class="guide-hero"><span class="section-kicker">FLUXO RECOMENDADO</span><h3>O site funciona como uma rotina de planejamento e registro.</h3><p class="muted">Você não precisa preencher tudo de uma vez. O calendário e as coleções orientam o planejamento; produtos, vendas e tarefas mantêm a operação atualizada.</p></div>
      <div class="workflow-grid" style="margin-bottom:16px">
        <div class="workflow-step"><span class="step-number">1</span><h4>Datas e eventos</h4><p>Cadastre datas comemorativas, eventos próprios e a antecedência necessária.</p><button class="btn secondary" data-go="events">Abrir</button></div>
        <div class="workflow-step"><span class="step-number">2</span><h4>Coleções e plano anual</h4><p>Distribua pesquisa, produção, drops e objetivos nos meses do ano.</p><button class="btn secondary" data-go="collections">Abrir</button></div>
        <div class="workflow-step"><span class="step-number">3</span><h4>Lançamentos</h4><p>Crie a campanha, informe data, meta, investimento e responsável.</p><button class="btn secondary" data-go="launches">Abrir</button></div>
        <div class="workflow-step"><span class="step-number">4</span><h4>Produtos</h4><p>Cadastre um SKU para cada cor e tamanho, com preço e estoque mínimo.</p><button class="btn secondary" data-go="products">Abrir</button></div>
        <div class="workflow-step"><span class="step-number">5</span><h4>Vendas e tarefas</h4><p>Registre as movimentações e acompanhe as entregas da campanha.</p><button class="btn secondary" data-go="movements">Abrir</button></div>
      </div>
      <div class="section-grid">
        <section class="section-card"><div class="section-head"><div><h3>O que cada registro altera</h3><p>Relação entre a alimentação e os resultados.</p></div></div><div class="section-body"><div class="guide-table">
          <div>Data ou evento</div><div>Gera alertas de 90, 60, 30, 15 e 7 dias e aparece no calendário.</div>
          <div>Lançamento</div><div>Organiza meta, investimento, coleção, responsáveis e período da campanha.</div>
          <div>Produto</div><div>Cria o item controlado no estoque. Cada cor e tamanho deve ter um SKU.</div>
          <div>Movimentação</div><div>Atualiza estoque; quando o tipo é Venda, atualiza também faturamento e unidades vendidas.</div>
          <div>Tarefa</div><div>Gera acompanhamento de prazo, atraso, responsáveis e conclusão.</div>
          <div>Indicadores da loja</div><div>Consolida vendas, margem, metas, campanhas, estoque e execução com filtros por período, responsável e canal.</div>
        </div></div></section>
        <section class="section-card"><div class="section-head"><div><h3>Exemplo prático</h3><p>Campanha de Black Friday.</p></div></div><div class="section-body"><ol class="muted" style="line-height:1.9;padding-left:20px;margin:0">
          <li>Confirme a Black Friday em <strong>Datas e eventos</strong>.</li>
          <li>Crie o lançamento “Black Friday 2026” com meta de faturamento.</li>
          <li>Cadastre os produtos participantes e o estoque inicial.</li>
          <li>Crie tarefas para fotos, preços, conteúdo e divulgação.</li>
          <li>Durante a campanha, registre cada venda em <strong>Vendas e movimentações</strong>.</li>
          <li>Consulte faturamento, unidades e estoque no <strong>Resumo executivo</strong>.</li>
        </ol></div></section>
      </div>`;
  }

  function renderSettings() {
    const counts = TABLES.map((table) => `${CONFIG[table].label}: ${db[table].length}`).join(" · ");
    return `<div class="settings-hero"><div><span class="section-kicker">SISTEMA</span><h3>Dados, ajuda e configurações</h3><p>Faça backup, exporte relatórios e consulte o fluxo recomendado de uso.</p></div><button class="btn ghost" data-go="guide">Abrir guia de uso</button></div><div class="settings-grid">
      <section class="setting-card primary-setting"><h3>Exportar informações</h3><p class="muted">Gere uma planilha Excel com KPIs e todas as áreas do sistema.</p><div class="toolbar"><button class="btn primary" data-export-excel>Exportar Excel</button><button class="btn secondary" data-export>Backup JSON</button><button class="btn ghost" data-import>Importar backup</button></div><p class="metric-sub">${counts}</p></section>
      <section class="setting-card"><h3>Armazenamento</h3><p class="muted">${adapter instanceof CloudAdapter ? "Supabase conectado. Os dados podem ser compartilhados entre dispositivos." : "Modo local. Os dados ficam somente neste navegador."}</p><div class="code">${adapter instanceof CloudAdapter ? "ONLINE · SUPABASE" : "LOCAL · LOCALSTORAGE"}</div></section>
      <section class="setting-card"><h3>Banco compartilhado</h3><p class="muted">Para várias pessoas usarem a mesma base, execute <strong>supabase/schema.sql</strong> e preencha <strong>supabase-config.js</strong>.</p><div class="code">enabled: true</div></section>
      <section class="setting-card"><h3>Restaurar demonstração</h3><p class="muted">Apaga os dados atuais e restaura calendário, coleções e planejamento iniciais.</p><button class="btn danger" data-reset>Restaurar dados iniciais</button></section>
    </div>`;
  }
  function empty(msg) { return `<div class="empty-state">${msg}</div>`; }

  function bindPageEvents() {
    $$('[data-workspace-tab]').forEach((button) => button.onclick = () => {
      if (currentPage === "planning") planningTab = button.dataset.workspaceTab;
      if (currentPage === "operations") operationsTab = button.dataset.workspaceTab;
      pageSearch = "";
      render();
    });
    $$('[data-workspace]').forEach((button) => button.onclick = () => {
      const [workspace, tab] = button.dataset.workspace.split(":");
      if (workspace === "planning") planningTab = tab || "calendar";
      if (workspace === "operations") operationsTab = tab || "products";
      navigate(workspace);
    });
    $$('[data-calendar-view]').forEach((button) => button.onclick = () => { calendarView = button.dataset.calendarView; render(); });
    $$('[data-clear-filter]').forEach((button) => button.onclick = () => {
      const filter = button.dataset.clearFilter;
      if (filter === "search" || filter === "all") pageSearch = "";
      if (filter === "responsible" || filter === "all") responsibleFilter = "";
      if (filter === "period" || filter === "all") kpiPeriod = "year";
      if (filter === "channel" || filter === "all") kpiChannel = "";
      render();
    });
    $$('[data-duplicate]').forEach((button) => button.onclick = () => {
      const [entity, id] = button.dataset.duplicate.split(":");
      const original = db[entity].find((record) => record.id === id);
      if (!original) return;
      const copy = structuredClone(original);
      delete copy.id;
      if (copy.name) copy.name = `${copy.name} — cópia`;
      if (copy.title) copy.title = `${copy.title} — cópia`;
      if (copy.sku) copy.sku = `${copy.sku}-COPIA`;
      openForm(entity, null, copy);
    });
    $$("[data-go]").forEach((b) => b.onclick = () => navigate(b.dataset.go));
    $$("[data-add]").forEach((b) => b.onclick = () => openForm(b.dataset.add));
    $$("[data-edit]").forEach((b) => b.onclick = () => { const [t, id] = b.dataset.edit.split(":"); openForm(t, id); });
    $$("[data-delete]").forEach((b) => b.onclick = () => { const [t, id] = b.dataset.delete.split(":"); deleteRecord(t, id); });
    const s = $("#entitySearch");
    if (s) s.oninput = (e) => { pageSearch = e.target.value; render(); requestAnimationFrame(() => $("#entitySearch")?.focus()); };
    const rf = $("#responsibleFilter");
    if (rf) rf.onchange = (e) => { responsibleFilter = e.target.value; render(); };
    const kp = $("#kpiPeriod");
    if (kp) kp.onchange = (e) => { kpiPeriod = e.target.value; render(); };
    const kc = $("#kpiChannel");
    if (kc) kc.onchange = (e) => { kpiChannel = e.target.value; render(); };
    $$("[data-cal]").forEach((b) => b.onclick = () => { calendarCursor.setMonth(calendarCursor.getMonth() + Number(b.dataset.cal)); render(); });
    $("[data-today]")?.addEventListener("click", () => { calendarCursor = new Date(); render(); });
    $$("[data-collection-year]").forEach((b) => b.onclick = () => { collectionYear += Number(b.dataset.collectionYear); render(); });
    $$("[data-roadmap-year]").forEach((b) => b.onclick = () => { roadmapYear += Number(b.dataset.roadmapYear); render(); });
    $$("[data-add-cell]").forEach((b) => b.onclick = () => {
      const [entity, group, month] = b.dataset.addCell.split(":");
      const preset = entity === "collections" ? { collection: group, year: collectionYear, month: Number(month) } : { objective: group, year: roadmapYear, month: Number(month) };
      openForm(entity, null, preset);
    });
    $("[data-export-excel]")?.addEventListener("click", () => exportExcel(false));
    $("[data-export-kpis]")?.addEventListener("click", () => exportExcel(true));
    $("[data-export]")?.addEventListener("click", exportJson);
    $("[data-import]")?.addEventListener("click", () => $("#importInput").click());
    $("[data-reset]")?.addEventListener("click", resetData);
  }

  function openForm(entity, id = null, preset = {}) {
    currentEntity = entity; editingId = id;
    const cfg = CONFIG[entity];
    const item = id ? db[entity].find((x) => x.id === id) : preset;
    $("#dialogTitle").textContent = `${id ? "Editar" : "Cadastrar"} ${cfg.singular.toLowerCase()}`;
    const descriptions = {
      events: "A data e a antecedência serão usadas nos alertas.", collections: "Registre a etapa da coleção no mês correspondente.", roadmap: "Defina uma atividade ligada ao objetivo anual.",
      launches: "Informe meta, datas e relação com o calendário.", products: "Use um SKU diferente para cada cor e tamanho.", movements: "Escolha Venda para reduzir estoque e somar faturamento.", tasks: "Defina prazo, responsáveis e situação da entrega."
    };
    $("#dialogDescription").textContent = descriptions[entity] || "Preencha os campos abaixo.";
    $("#formFields").innerHTML = renderGroupedFields(entity, cfg.fields, item);
    $("#entityDialog").showModal();
    initPeoplePickers();
  }

  const FORM_GROUPS = {
    events: [["Informações principais", ["name", "date", "type", "status", "audience", "category"]], ["Responsáveis e prazo", ["responsible", "priority", "leadDays"]], ["Mais informações", ["notes"]]],
    collections: [["Etapa da coleção", ["collection", "year", "month", "activity", "status"]], ["Responsáveis", ["responsible"]], ["Mais informações", ["notes"]]],
    roadmap: [["Atividade planejada", ["objective", "year", "month", "activity", "status"]], ["Responsáveis", ["responsible"]], ["Mais informações", ["notes"]]],
    launches: [["Campanha", ["name", "eventId", "plannedDate", "actualDate", "status", "collection", "audience", "category"]], ["Responsáveis e metas", ["responsible", "goalUnits", "goalRevenue", "marketingBudget", "productionInvestment", "completion"]], ["Mais informações", ["notes"]]],
    products: [["Identificação do produto", ["sku", "name", "category", "collection", "audience", "active"]], ["Variação, preço e estoque", ["color", "size", "cost", "price", "initialStock", "minStock"]], ["Responsáveis e fornecedor", ["responsible", "supplier"]], ["Mais informações", ["notes"]]],
    movements: [["Movimentação", ["date", "type", "productId", "launchId", "channel", "quantity", "unitPrice"]], ["Responsáveis e referência", ["responsible", "reference"]], ["Mais informações", ["notes"]]],
    tasks: [["Entrega", ["title", "stage", "dueDate", "status", "priority", "completion", "completedAt"]], ["Vínculos e responsáveis", ["eventId", "launchId", "responsible"]], ["Mais informações", ["notes"]]]
  };
  function renderGroupedFields(entity, fields, item) {
    const byName = new Map(fields.map((field) => [field[0], field]));
    const groups = FORM_GROUPS[entity] || [["Informações", fields.map((field) => field[0])]];
    return groups.map(([title, names], index) => {
      const groupFields = names.map((name) => byName.get(name)).filter(Boolean);
      if (!groupFields.length) return "";
      const isMore = title === "Mais informações";
      return `<details class="form-section" ${isMore ? "" : "open"}><summary><span>${esc(title)}</span><small>${isMore ? "Campos opcionais" : `${groupFields.length} campo(s)`}</small></summary><div class="form-section-grid">${groupFields.map((field) => fieldHtml(field, item)).join("")}</div></details>`;
    }).join("");
  }

  function fieldHtml(field, item) {
    const [name, label, type, required, options, cls] = field;
    const val = item?.[name] ?? defaultValue(name, type);
    const req = required ? "required" : "";
    const className = cls || type === "textarea" ? "wide" : "";
    if (type === "select") return `<label class="${className}">${label}<select name="${name}" ${req}><option value="">Selecione</option>${options.map((o) => `<option ${String(val) === String(o) ? "selected" : ""}>${o}</option>`).join("")}</select></label>`;
    if (type === "month") return `<label class="${className}">${label}<select name="${name}" ${req}>${options.map((o) => `<option value="${o.value}" ${String(val) === String(o.value) ? "selected" : ""}>${o.label}</option>`).join("")}</select></label>`;
    if (type === "relation") {
      const items = db[options] || [];
      return `<label class="${className}">${label}<select name="${name}" ${req}><option value="">Nenhum</option>${items.map((o) => `<option value="${o.id}" ${String(val) === String(o.id) ? "selected" : ""}>${esc(o.name || o.title || o.sku || o.id)}</option>`).join("")}</select></label>`;
    }
    if (type === "people") {
      const people = normalizeResponsibles(val);
      const pickerId = `people-${name}-${Math.random().toString(36).slice(2, 8)}`;
      return `<label class="${className}">${label}<div class="people-picker" data-people-picker><div class="people-picker-chips"></div><div class="people-picker-row"><input class="people-picker-input" type="text" list="${pickerId}" placeholder="Digite um nome e pressione Enter"><button type="button" class="btn secondary people-picker-add">Adicionar</button></div><datalist id="${pickerId}">${allResponsibles().map((person) => `<option value="${esc(person)}"></option>`).join("")}</datalist><input type="hidden" name="${name}" value="${esc(JSON.stringify(people))}"><small>Você pode adicionar quantas pessoas forem necessárias.</small></div></label>`;
    }
    if (type === "textarea") return `<label class="${className}">${label}<textarea name="${name}" ${req}>${esc(val)}</textarea></label>`;
    const inputType = type === "money" || type === "number" ? "number" : type;
    const step = type === "money" ? "0.01" : type === "number" ? "1" : "";
    return `<label class="${className}">${label}<input name="${name}" type="${inputType}" value="${esc(val)}" ${step ? `step="${step}"` : ""} ${req}></label>`;
  }
  function initPeoplePickers() {
    $$("[data-people-picker]").forEach((picker) => {
      const hidden = picker.querySelector('input[type="hidden"]');
      const input = picker.querySelector(".people-picker-input");
      const addButton = picker.querySelector(".people-picker-add");
      let people = normalizeResponsibles(hidden.value);

      const sync = () => {
        hidden.value = JSON.stringify(people);
        const chips = picker.querySelector(".people-picker-chips");
        chips.innerHTML = people.length ? people.map((person, index) => `<span class="people-chip"><span class="responsible-avatar">${esc(responsibleInitials(person))}</span><span>${esc(person)}</span><button type="button" data-remove-person="${index}" aria-label="Remover ${esc(person)}">×</button></span>`).join("") : `<span class="people-empty">Nenhuma pessoa adicionada</span>`;
        chips.querySelectorAll("[data-remove-person]").forEach((button) => {
          button.onclick = () => { people.splice(Number(button.dataset.removePerson), 1); sync(); };
        });
      };
      const add = () => {
        const candidates = normalizeResponsibles(input.value);
        candidates.forEach((person) => { if (!people.includes(person)) people.push(person); });
        input.value = "";
        sync();
        input.focus();
      };
      addButton.onclick = add;
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === "," || event.key === ";") { event.preventDefault(); add(); }
      });
      sync();
    });
  }

  function defaultValue(name, type) {
    if (name === "date" || name === "plannedDate") return new Date().toISOString().slice(0, 10);
    if (name === "year") return new Date().getFullYear();
    if (name === "month") return new Date().getMonth() + 1;
    if (type === "number" || type === "money") return 0;
    return "";
  }
  function closeForm() { $("#entityDialog").close(); currentEntity = null; editingId = null; }

  async function saveForm(e) {
    e.preventDefault();
    const cfg = CONFIG[currentEntity]; const fd = new FormData(e.currentTarget);
    const old = editingId ? db[currentEntity].find((x) => x.id === editingId) : null;
    const record = { ...(old || {}), id: editingId || idFor(cfg.prefix) };
    cfg.fields.forEach(([name, , type]) => {
      const v = fd.get(name);
      if (type === "people") record[name] = normalizeResponsibles(v);
      else record[name] = ["number", "money", "month"].includes(type) ? Number(v || 0) : String(v || "");
    });
    try {
      await adapter.upsert(currentEntity, record);
      const idx = db[currentEntity].findIndex((x) => x.id === record.id);
      if (idx >= 0) db[currentEntity][idx] = record; else db[currentEntity].push(record);
      closeForm(); render(); toast("Registro salvo.");
    } catch (err) { console.error(err); toast("Não foi possível salvar."); }
  }
  async function deleteRecord(table, id) {
    if (!confirm("Excluir este registro?")) return;
    try { await adapter.remove(table, id); db[table] = db[table].filter((x) => x.id !== id); render(); toast("Registro excluído."); }
    catch (err) { console.error(err); toast("Não foi possível excluir."); }
  }
  function isoOrBlank(value) { return value ? String(value).slice(0, 10) : ""; }
  function monthName(value) { return MONTHS[Math.max(0, Number(value || 1) - 1)] || ""; }
  function preparationDate(event) {
    if (!event?.date || !Number(event.leadDays || 0)) return "";
    const date = dateFromInput(event.date);
    if (!date) return "";
    date.setDate(date.getDate() - Number(event.leadDays || 0));
    return date.toISOString().slice(0, 10);
  }
  function taskDelayDays(task) {
    if (!task?.dueDate) return 0;
    const end = task.status === "Concluída" && task.completedAt ? dateFromInput(task.completedAt) : new Date();
    const due = dateFromInput(task.dueDate);
    if (!end || !due) return 0;
    return Math.max(0, Math.floor((dayStart(end) - dayStart(due)) / 86400000));
  }
  function launchSales(launchId) { return db.movements.filter((m) => m.type === "Venda" && m.launchId === launchId); }
  function excelKpiData() {
    const range = kpiRange();
    const sales = kpiSales(range);
    const currentRevenue = sales.reduce((sum, m) => sum + movementRevenue(m), 0);
    const soldUnits = sales.reduce((sum, m) => sum + Number(m.quantity || 0), 0);
    const orderCount = distinctOrders(sales);
    const costOfGoods = sales.reduce((sum, m) => sum + movementCost(m), 0);
    const grossProfit = currentRevenue - costOfGoods;
    const selectedLaunches = db.launches.filter((launch) => matchesResponsible(launch) && inDateRange(launchDate(launch), range));
    const launchIds = selectedLaunches.map((launch) => launch.id);
    const launchGoals = selectedLaunches.reduce((sum, launch) => sum + Number(launch.goalRevenue || 0), 0);
    const linkedRevenue = launchRevenue(launchIds, sales);
    const campaignInvestment = selectedLaunches.reduce((sum, launch) => sum + Number(launch.marketingBudget || 0) + Number(launch.productionInvestment || 0), 0);
    const products = db.products.filter((product) => matchesResponsible(product) && product.active !== "Não");
    const totalStock = products.reduce((sum, product) => sum + Math.max(0, stockFor(product.id)), 0);
    const stockCostValue = products.reduce((sum, product) => sum + Math.max(0, stockFor(product.id)) * Number(product.cost || 0), 0);
    const stockRetailValue = products.reduce((sum, product) => sum + Math.max(0, stockFor(product.id)) * Number(product.price || 0), 0);
    const criticalStock = products.filter((product) => stockFor(product.id) > 0 && stockFor(product.id) <= Number(product.minStock || 0)).length;
    const stockouts = products.filter((product) => stockFor(product.id) <= 0).length;
    const sellThrough = soldUnits + totalStock ? soldUnits / (soldUnits + totalStock) * 100 : 0;
    const periodDays = range ? daysInRange(range) : Math.max(1, daysInRange({ start: dateFromInput(sales.map((m) => m.date).sort()[0]) || new Date(), end: new Date() }));
    const dailyVelocity = periodDays ? soldUnits / periodDays : 0;
    const coverageDays = dailyVelocity ? totalStock / dailyVelocity : null;
    const relevantTasks = db.tasks.filter((task) => matchesResponsible(task) && inDateRange(task.completedAt || task.dueDate, range));
    const completedTasks = relevantTasks.filter((task) => task.status === "Concluída");
    const onTimeTasks = completedTasks.filter((task) => task.completedAt && task.dueDate && task.completedAt <= task.dueDate);
    const overdueTasks = db.tasks.filter((task) => matchesResponsible(task) && task.status !== "Concluída" && task.status !== "Cancelada" && daysUntil(task.dueDate) < 0).length;
    const upcomingEvents = db.events.filter((event) => matchesResponsible(event) && daysUntil(event.date) >= 0 && daysUntil(event.date) <= 90 && event.status !== "Cancelado");
    const preparedEvents = upcomingEvents.filter((event) => ["Em preparação", "Pronto", "Em andamento", "Concluído"].includes(event.status));
    return {
      rows: [
        { Grupo: "Filtros", Indicador: "Período", Valor: kpiPeriodLabel(), Unidade: "", Detalhe: "" },
        { Grupo: "Filtros", Indicador: "Responsável", Valor: responsibleFilter === "__unassigned__" ? "Sem responsável" : responsibleFilter || "Todos", Unidade: "", Detalhe: "" },
        { Grupo: "Filtros", Indicador: "Canal", Valor: kpiChannel || "Todos", Unidade: "", Detalhe: "" },
        { Grupo: "Comercial", Indicador: "Faturamento", Valor: currentRevenue, Unidade: "R$", Detalhe: `${orderCount} pedido(s)` },
        { Grupo: "Comercial", Indicador: "Unidades vendidas", Valor: soldUnits, Unidade: "unidades", Detalhe: `${numberPt(dailyVelocity, 1)} por dia` },
        { Grupo: "Comercial", Indicador: "Ticket médio", Valor: orderCount ? currentRevenue / orderCount : 0, Unidade: "R$", Detalhe: "Faturamento ÷ pedidos" },
        { Grupo: "Comercial", Indicador: "Lucro bruto estimado", Valor: grossProfit, Unidade: "R$", Detalhe: "Receita menos custo dos produtos" },
        { Grupo: "Comercial", Indicador: "Margem bruta estimada", Valor: currentRevenue ? grossProfit / currentRevenue * 100 : 0, Unidade: "%", Detalhe: "" },
        { Grupo: "Campanhas", Indicador: "Meta de faturamento", Valor: launchGoals, Unidade: "R$", Detalhe: `${selectedLaunches.length} lançamento(s)` },
        { Grupo: "Campanhas", Indicador: "Receita vinculada", Valor: linkedRevenue, Unidade: "R$", Detalhe: "Vendas ligadas aos lançamentos" },
        { Grupo: "Campanhas", Indicador: "Atingimento da meta", Valor: launchGoals ? linkedRevenue / launchGoals * 100 : null, Unidade: "%", Detalhe: "" },
        { Grupo: "Campanhas", Indicador: "Investimento em campanhas", Valor: campaignInvestment, Unidade: "R$", Detalhe: "Marketing + produção" },
        { Grupo: "Campanhas", Indicador: "ROI das campanhas", Valor: campaignInvestment ? (linkedRevenue - campaignInvestment) / campaignInvestment * 100 : null, Unidade: "%", Detalhe: "" },
        { Grupo: "Estoque", Indicador: "Estoque disponível", Valor: totalStock, Unidade: "unidades", Detalhe: `${products.length} SKU(s) ativo(s)` },
        { Grupo: "Estoque", Indicador: "Valor do estoque a custo", Valor: stockCostValue, Unidade: "R$", Detalhe: "" },
        { Grupo: "Estoque", Indicador: "Valor potencial a preço de venda", Valor: stockRetailValue, Unidade: "R$", Detalhe: "" },
        { Grupo: "Estoque", Indicador: "Sell-through aproximado", Valor: sellThrough, Unidade: "%", Detalhe: "Vendido ÷ vendido + saldo" },
        { Grupo: "Estoque", Indicador: "Cobertura estimada", Valor: coverageDays, Unidade: "dias", Detalhe: `${numberPt(dailyVelocity, 1)} unidade(s)/dia` },
        { Grupo: "Estoque", Indicador: "Estoque crítico", Valor: criticalStock, Unidade: "SKUs", Detalhe: "Saldo maior que zero e até o mínimo" },
        { Grupo: "Estoque", Indicador: "Rupturas", Valor: stockouts, Unidade: "SKUs", Detalhe: "Sem saldo" },
        { Grupo: "Execução", Indicador: "Conclusão média dos lançamentos", Valor: selectedLaunches.length ? selectedLaunches.reduce((sum, launch) => sum + Number(launch.completion || 0), 0) / selectedLaunches.length : null, Unidade: "%", Detalhe: "" },
        { Grupo: "Execução", Indicador: "Tarefas concluídas no prazo", Valor: completedTasks.length ? onTimeTasks.length / completedTasks.length * 100 : null, Unidade: "%", Detalhe: `${completedTasks.length} concluída(s)` },
        { Grupo: "Execução", Indicador: "Tarefas atrasadas", Valor: overdueTasks, Unidade: "tarefas", Detalhe: "Pendências vencidas" },
        { Grupo: "Execução", Indicador: "Preparação dos eventos", Valor: upcomingEvents.length ? preparedEvents.length / upcomingEvents.length * 100 : null, Unidade: "%", Detalhe: `${preparedEvents.length} de ${upcomingEvents.length} iniciados` }
      ],
      monthly: kpiRevenueByMonth().map((row) => ({ Mês: row.label, Faturamento: row.value })),
      channels: [...sales.reduce((map, sale) => map.set(sale.channel || "Sem canal", (map.get(sale.channel || "Sem canal") || 0) + movementRevenue(sale)), new Map()).entries()].map(([Canal, Faturamento]) => ({ Canal, Faturamento })).sort((a, b) => b.Faturamento - a.Faturamento),
      products: [...sales.reduce((map, sale) => { const label = relationName("products", sale.productId); map.set(label, (map.get(label) || 0) + movementRevenue(sale)); return map; }, new Map()).entries()].map(([Produto, Faturamento]) => ({ Produto, Faturamento })).sort((a, b) => b.Faturamento - a.Faturamento)
    };
  }
  function excelWorkbookData(kpisOnly = false) {
    const kpis = excelKpiData();
    const sheets = {
      "KPIs": kpis.rows,
      "KPI Mensal": kpis.monthly,
      "KPI Canais": kpis.channels,
      "KPI Produtos": kpis.products
    };
    if (kpisOnly) return sheets;
    sheets["Eventos"] = db.events.map((event) => {
      const alert = eventAlert(event);
      return {
        ID: event.id, Evento: event.name, Data: isoOrBlank(event.date), Tipo: event.type, Público: event.audience,
        Categoria: event.category, Prioridade: event.priority, "Antecedência (dias)": Number(event.leadDays || 0),
        "Início da preparação": preparationDate(event), Responsáveis: responsibleName(event.responsible), Status: event.status,
        "Dias para o evento": daysUntil(event.date), Alerta: alert.text, Observações: event.notes
      };
    });
    sheets["Coleções"] = db.collections.map((item) => ({
      ID: item.id, Coleção: item.collection, Ano: Number(item.year || 0), "Mês nº": Number(item.month || 0), Mês: monthName(item.month),
      Atividade: item.activity, Status: item.status, Responsáveis: responsibleName(item.responsible), Observações: item.notes
    }));
    sheets["Plano Anual"] = db.roadmap.map((item) => ({
      ID: item.id, Objetivo: item.objective, Ano: Number(item.year || 0), "Mês nº": Number(item.month || 0), Mês: monthName(item.month),
      Atividade: item.activity, Status: item.status, Responsáveis: responsibleName(item.responsible), Observações: item.notes
    }));
    sheets["Lançamentos"] = db.launches.map((launch) => {
      const sales = launchSales(launch.id);
      const units = sales.reduce((sum, movement) => sum + Number(movement.quantity || 0), 0);
      const revenueValue = sales.reduce((sum, movement) => sum + movementRevenue(movement), 0);
      const investment = Number(launch.marketingBudget || 0) + Number(launch.productionInvestment || 0);
      return {
        ID: launch.id, Lançamento: launch.name, "ID do evento": launch.eventId, Evento: relationName("events", launch.eventId),
        "Data planejada": isoOrBlank(launch.plannedDate), "Data realizada": isoOrBlank(launch.actualDate), Público: launch.audience,
        Categoria: launch.category, Coleção: launch.collection, Responsáveis: responsibleName(launch.responsible),
        "Meta de unidades": Number(launch.goalUnits || 0), "Meta de faturamento": Number(launch.goalRevenue || 0),
        "Orçamento de marketing": Number(launch.marketingBudget || 0), "Investimento em produção": Number(launch.productionInvestment || 0),
        "Investimento total": investment, Status: launch.status, "Conclusão (%)": Number(launch.completion || 0),
        "Unidades vendidas": units, "Faturamento realizado": revenueValue,
        "Atingimento da meta (%)": Number(launch.goalRevenue || 0) ? revenueValue / Number(launch.goalRevenue) * 100 : null,
        "ROI (%)": investment ? (revenueValue - investment) / investment * 100 : null, Observações: launch.notes
      };
    });
    sheets["Produtos"] = db.products.map((product) => {
      const stock = stockFor(product.id);
      const margin = Number(product.price || 0) - Number(product.cost || 0);
      return {
        ID: product.id, SKU: product.sku, Produto: product.name, Público: product.audience, Categoria: product.category,
        Coleção: product.collection, Cor: product.color, Tamanho: product.size, "Custo unitário": Number(product.cost || 0),
        "Preço de venda": Number(product.price || 0), "Estoque inicial": Number(product.initialStock || 0),
        "Estoque mínimo": Number(product.minStock || 0), "Estoque atual": stock,
        "Status do estoque": stock <= 0 ? "SEM ESTOQUE" : stock <= Number(product.minStock || 0) ? "CRÍTICO" : "NORMAL",
        "Margem unitária": margin, "Margem (%)": Number(product.price || 0) ? margin / Number(product.price) * 100 : 0,
        Ativo: product.active, Responsáveis: responsibleName(product.responsible), Fornecedor: product.supplier, Observações: product.notes
      };
    });
    sheets["Movimentações"] = db.movements.map((movement) => {
      const product = db.products.find((item) => item.id === movement.productId);
      return {
        ID: movement.id, Data: isoOrBlank(movement.date), Tipo: movement.type, "ID do produto": movement.productId,
        SKU: product?.sku || "", Produto: product?.name || relationName("products", movement.productId),
        "ID do lançamento": movement.launchId, Lançamento: relationName("launches", movement.launchId), Canal: movement.channel,
        Quantidade: Number(movement.quantity || 0), "Preço unitário": Number(movement.unitPrice || 0),
        "Valor total": movementRevenue(movement), "Quantidade assinada": signedMovement(movement),
        Responsáveis: responsibleName(movement.responsible), "Pedido/nota": movement.reference, Observações: movement.notes
      };
    });
    sheets["Tarefas"] = db.tasks.map((task) => ({
      ID: task.id, "ID do evento": task.eventId, Evento: relationName("events", task.eventId), "ID do lançamento": task.launchId,
      Lançamento: relationName("launches", task.launchId), Etapa: task.stage, Tarefa: task.title, "Data limite": isoOrBlank(task.dueDate),
      Responsáveis: responsibleName(task.responsible), Status: task.status, "Conclusão (%)": Number(task.completion || 0),
      "Data de conclusão": isoOrBlank(task.completedAt), "Dias de atraso": taskDelayDays(task),
      "Concluída no prazo": task.status === "Concluída" && task.completedAt && task.dueDate ? (task.completedAt <= task.dueDate ? "Sim" : "Não") : "",
      Prioridade: task.priority, Observações: task.notes
    }));
    return sheets;
  }
  function setExcelSheetLayout(worksheet, rows) {
    const headers = Object.keys(rows[0] || { Informação: "Sem registros" });
    worksheet["!cols"] = headers.map((header) => ({ wch: Math.min(45, Math.max(12, header.length + 3, ...rows.slice(0, 200).map((row) => String(row[header] ?? "").length + 2))) }));
    if (worksheet["!ref"]) worksheet["!autofilter"] = { ref: worksheet["!ref"] };
  }
  function xmlEscape(value) { return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function exportExcelXml(sheets, filename) {
    const worksheets = Object.entries(sheets).map(([name, sourceRows]) => {
      const rows = sourceRows.length ? sourceRows : [{ Informação: "Nenhum registro cadastrado" }];
      const headers = Object.keys(rows[0]);
      const xmlRows = [`<Row>${headers.map((h) => `<Cell><Data ss:Type="String">${xmlEscape(h)}</Data></Cell>`).join("")}</Row>`];
      rows.forEach((row) => xmlRows.push(`<Row>${headers.map((h) => { const value = row[h]; const type = typeof value === "number" && Number.isFinite(value) ? "Number" : "String"; return `<Cell><Data ss:Type="${type}">${xmlEscape(value === null || value === undefined ? "" : value)}</Data></Cell>`; }).join("")}</Row>`));
      return `<Worksheet ss:Name="${xmlEscape(name.slice(0, 31))}"><Table>${xmlRows.join("")}</Table></Worksheet>`;
    }).join("");
    const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">${worksheets}</Workbook>`;
    const blob = new Blob(["\ufeff", xml], { type: "application/vnd.ms-excel" });
    const anchor = document.createElement("a"); anchor.href = URL.createObjectURL(blob); anchor.download = filename.replace(/\.xlsx$/i, ".xls"); anchor.click(); URL.revokeObjectURL(anchor.href);
  }
  function exportExcel(kpisOnly = false) {
    const sheets = excelWorkbookData(kpisOnly);
    const date = new Date().toISOString().slice(0, 10);
    const filename = kpisOnly ? `Barrao_Alpha_KPIs_${date}.xlsx` : `Barrao_Alpha_Dados_${date}.xlsx`;
    try {
      if (!window.XLSX) { exportExcelXml(sheets, filename); toast("Excel exportado em formato compatível (.xls)."); return; }
      const workbook = XLSX.utils.book_new();
      Object.entries(sheets).forEach(([name, sourceRows]) => {
        const rows = sourceRows.length ? sourceRows : [{ Informação: "Nenhum registro cadastrado" }];
        const worksheet = XLSX.utils.json_to_sheet(rows, { skipHeader: false });
        setExcelSheetLayout(worksheet, rows);
        XLSX.utils.book_append_sheet(workbook, worksheet, name.slice(0, 31));
      });
      XLSX.writeFile(workbook, filename, { compression: true });
      toast(kpisOnly ? "KPIs exportados em Excel." : "Dados exportados em Excel.");
    } catch (error) {
      console.error(error);
      exportExcelXml(sheets, filename);
      toast("Excel exportado em formato compatível (.xls).");
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `barao-alpha-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(a.href);
  }
  async function importJson(e) {
    const file = e.target.files[0]; if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!TABLES.every((t) => Array.isArray(parsed[t]))) throw new Error("Formato inválido");
      await adapter.replace(parsed); db = parsed; render(); toast("Backup importado.");
    } catch { toast("Arquivo inválido."); }
    e.target.value = "";
  }
  async function resetData() {
    if (!confirm("Apagar os dados e restaurar calendário, coleções e planejamento iniciais?")) return;
    db = structuredClone(seed); await adapter.replace(db); render(); toast("Dados iniciais restaurados.");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
