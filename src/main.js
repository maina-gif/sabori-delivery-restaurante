import {
  DEMO_CREDENTIALS,
  ORDER_STATUSES,
  advanceStatus,
  calculateOrder,
  canCheckout,
  categories,
  generateOrderNumber,
  menuItems,
  validateCredentials,
} from './domain.js';
import './styles.css';

const app = document.querySelector('#app');

const state = {
  authenticated: false,
  page: 'menu',
  filter: 'Tudo',
  query: '',
  cart: {},
  payment: 'pix',
  simulateDecline: false,
  loginError: '',
  checkoutError: '',
  notice: '',
  order: null,
  orderSequence: 4821,
};

const paymentLabels = {
  pix: 'PIX',
  card: 'Cartão',
  cash: 'Dinheiro',
};

function money(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function getSummary() {
  return calculateOrder(state.cart);
}

function renderLogin() {
  return `
    <main class="login-screen">
      <section class="login-art" aria-label="Identidade do Sabori">
        <div class="art-topline"><span>cozinha de bairro</span><span>desde 2018</span></div>
        <div class="login-art-content">
          <div class="brand-mark large"><span class="mark-steam">∿</span><span class="mark-plate"></span></div>
          <p class="eyebrow">Sabori / comanda 01</p>
          <h1>Comida que<br /><em>chega com história.</em></h1>
          <p class="art-copy">Uma cozinha pequena, ingredientes de verdade e uma tela que não esconde o caminho do seu pedido.</p>
          <div class="art-stamp"><span>feito<br />perto</span><strong>✳</strong><span>comido<br />feliz</span></div>
        </div>
        <div class="art-footer"><span>São Paulo · BR</span><span>12:40 — 22:30</span></div>
      </section>
      <section class="login-panel">
        <div class="login-panel-inner">
          <div class="mobile-brand"><span class="mini-logo">∿</span> Sabori</div>
          <div class="login-intro">
            <span class="section-kicker">mesa reservada</span>
            <h2>Entre para pedir</h2>
            <p>Use a conta demonstrativa para conhecer o balcão e mandar sua comanda para a cozinha.</p>
          </div>
          <form class="login-form" data-login-form>
            <label for="email">Seu e-mail</label>
            <input id="email" name="email" type="email" autocomplete="username" placeholder="voce@exemplo.com" required />
            <label for="password">Senha</label>
            <div class="password-wrap"><input id="password" name="password" type="password" autocomplete="current-password" placeholder="••••••••" required /><span>⌘</span></div>
            ${state.loginError ? `<p class="form-error" role="alert"><span>!</span>${state.loginError}</p>` : ''}
            <button class="primary-button wide" type="submit">Abrir meu cardápio <span>↗</span></button>
          </form>
          <button class="demo-credentials" type="button" data-action="fill-demo"><span class="demo-dot"></span><span><b>Conta de demonstração</b><small>cliente@sabori.com · senha: sabori123</small></span><span class="arrow">→</span></button>
          <p class="login-footnote">Ao entrar, você aceita a brincadeira acadêmica deste restaurante.</p>
        </div>
      </section>
    </main>
  `;
}

function renderSidebar() {
  const hasOrder = Boolean(state.order);
  return `
    <aside class="sidebar">
      <div class="sidebar-brand"><div class="brand-mark"><span class="mark-steam">∿</span><span class="mark-plate"></span></div><span>Sabori</span></div>
      <div class="sidebar-rule"></div>
      <p class="side-label">seu balcão</p>
      <nav class="side-nav" aria-label="Navegação principal">
        <button class="nav-item ${state.page === 'menu' || state.page === 'checkout' ? 'active' : ''}" type="button" data-nav="menu"><span class="nav-icon">⌂</span><span>Cardápio</span></button>
        <button class="nav-item ${state.page === 'order' ? 'active' : ''}" type="button" data-nav="order" ${hasOrder ? '' : 'disabled'}><span class="nav-icon">◉</span><span>Minha comanda</span>${hasOrder ? '<i class="nav-badge">1</i>' : ''}</button>
        <button class="nav-item ${state.page === 'about' ? 'active' : ''}" type="button" data-nav="about"><span class="nav-icon">✳</span><span>Sobre o Sabori</span></button>
      </nav>
      <div class="sidebar-bottom">
        <div class="open-note"><span class="live-dot"></span><span><b>cozinha aberta</b><small>preparo em 25–35 min</small></span></div>
        <button class="logout-button" type="button" data-action="logout"><span>↪</span> Sair da conta</button>
      </div>
    </aside>
  `;
}

function renderTopbar() {
  const summary = getSummary();
  return `
    <header class="topbar">
      <div class="crumbs"><span>São Paulo</span><span class="crumb-dot">·</span><span>${state.page === 'order' ? 'Minha comanda' : state.page === 'about' ? 'O restaurante' : 'Cardápio do dia'}</span></div>
      <div class="topbar-actions"><span class="delivery-pulse"><i></i> entrega para hoje</span><button class="avatar-button" type="button" title="Perfil de demonstração">MR</button></div>
    </header>
  `;
}

function renderWelcome() {
  const summary = getSummary();
  const firstName = state.order ? 'Seu pedido está no caminho' : 'Oi, Marina';
  return `
    <section class="welcome-card">
      <div class="welcome-copy">
        <span class="section-kicker">${state.order ? 'comanda em andamento' : 'quarta-feira, 16 de dezembro'}</span>
        <h1>${firstName}<br /><em>${state.order ? 'e a cozinha já sabe.' : 'o que vai para a mesa?'}</em></h1>
        <p>${state.order ? 'Acompanhe cada passagem da sua comanda pelo balcão.' : 'Escolha com calma. A gente calcula o resto sem letra miúda.'}</p>
        ${state.order ? `<button class="text-button" type="button" data-nav="order">Acompanhar pedido <span>→</span></button>` : '<span class="welcome-note">⌁ feito hoje, servido do nosso jeito</span>'}
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="sun-disc"></div><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="leaf leaf-one">⌁</div><div class="leaf leaf-two">⌁</div><div class="plate-art"><span>✺</span></div>
        <span class="illustration-caption">prato<br />da casa</span>
      </div>
      <div class="welcome-index">01 <span>/</span> 04</div>
    </section>
  `;
}

function renderFilters() {
  return `
    <div class="menu-toolbar">
      <div class="filter-tabs" role="tablist" aria-label="Categorias do cardápio">
        ${categories.map((category) => `<button type="button" class="filter-tab ${state.filter === category ? 'selected' : ''}" data-filter="${category}" role="tab" aria-selected="${state.filter === category}">${category}</button>`).join('')}
      </div>
      <label class="search-box"><span>⌕</span><input type="search" data-search value="${escapeHtml(state.query)}" placeholder="buscar no cardápio" aria-label="Buscar no cardápio" /></label>
    </div>
  `;
}

function renderProductCard(item) {
  const quantity = state.cart[item.id] || 0;
  return `
    <article class="product-card">
      <div class="product-art ${item.accent}"><span>${item.glyph}</span><small>${item.category.toLowerCase()}</small><i></i></div>
      <div class="product-info"><div class="product-tag">${item.tag}</div><h3>${item.name}</h3><p>${item.description}</p><div class="product-bottom"><strong>${money(item.price)}</strong><button class="add-button ${quantity ? 'has-quantity' : ''}" type="button" data-action="add" data-id="${item.id}" aria-label="Adicionar ${item.name}">${quantity ? `<span>${quantity}</span>` : '+'}<b>${quantity ? 'adicionar mais' : 'adicionar'}</b></button></div></div>
    </article>
  `;
}

function renderCart() {
  const summary = getSummary();
  const freeShippingMessage = summary.subtotal === 0
    ? 'Comece escolhendo algo do cardápio.'
    : summary.freeShipping
      ? 'Frete grátis liberado para esta comanda.'
      : `Faltam ${money(50 - summary.subtotal)} para o frete grátis.`;

  return `
    <aside class="cart-panel">
      <div class="cart-heading"><div><span class="section-kicker">sua comanda</span><h2>O que vai junto</h2></div><span class="cart-count">${summary.lines.reduce((sum, line) => sum + line.quantity, 0)} itens</span></div>
      ${summary.lines.length ? `<div class="cart-lines">${summary.lines.map((line) => `
        <div class="cart-line"><div class="cart-line-icon ${line.accent}">${line.glyph}</div><div class="cart-line-body"><div class="cart-line-title"><strong>${line.name}</strong><button type="button" data-action="remove" data-id="${line.id}" aria-label="Remover ${line.name}">×</button></div><span>${money(line.price)} cada</span><div class="quantity-control"><button type="button" data-action="decrease" data-id="${line.id}" aria-label="Diminuir quantidade">−</button><b>${line.quantity}</b><button type="button" data-action="increase" data-id="${line.id}" aria-label="Aumentar quantidade">+</button></div></div><strong class="line-total">${money(line.price * line.quantity)}</strong></div>`).join('')}</div>` : `<div class="empty-cart"><div class="empty-plate">⌁</div><strong>A comanda está em branco</strong><p>Os pratos escolhidos aparecem aqui para você conferir antes de fechar.</p></div>`}
      <div class="shipping-note ${summary.freeShipping ? 'free' : ''}"><span>${summary.freeShipping ? '✦' : '↗'}</span><p>${freeShippingMessage}</p></div>
      <div class="cart-totals"><div><span>Subtotal</span><strong>${money(summary.subtotal)}</strong></div><div><span>Entrega</span><strong class="${summary.deliveryFee ? '' : 'free-text'}">${summary.deliveryFee ? money(summary.deliveryFee) : summary.subtotal ? 'grátis' : '—'}</strong></div><div class="grand-total"><span>Total</span><strong>${money(summary.total)}</strong></div></div>
      <button class="primary-button wide checkout-button" type="button" data-action="go-checkout" ${canCheckout(state.cart) ? '' : 'disabled'}>Continuar para pagamento <span>↗</span></button>
      <p class="cart-footnote">Pagamento seguro · sem taxa escondida</p>
    </aside>
  `;
}

function renderMenu() {
  const normalizedQuery = state.query.trim().toLowerCase();
  const visibleItems = menuItems.filter((item) => {
    const matchesCategory = state.filter === 'Tudo' || item.category === state.filter;
    const matchesQuery = !normalizedQuery || `${item.name} ${item.description} ${item.tag}`.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
  return `
    <main class="content-area">
      ${renderWelcome()}
      <div class="menu-layout">
        <section class="menu-section"><div class="section-header"><div><span class="section-kicker">feito para hoje</span><h2>Escolhas do balcão</h2></div><span class="result-count">${visibleItems.length} opções</span></div>${renderFilters()}<div class="product-grid">${visibleItems.length ? visibleItems.map(renderProductCard).join('') : '<div class="no-results"><span>⌕</span><h3>Nada por aqui ainda</h3><p>Tente outra busca ou volte para todas as opções.</p></div>'}</div></section>
        ${renderCart()}
      </div>
    </main>
  `;
}

function renderCheckout() {
  const summary = getSummary();
  return `
    <div class="modal-backdrop"><section class="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><div class="modal-header"><div><span class="section-kicker">última conferida</span><h2 id="checkout-title">Fechar a comanda</h2></div><button class="close-button" type="button" data-action="close-checkout" aria-label="Fechar checkout">×</button></div><div class="checkout-grid"><div class="checkout-main"><div class="checkout-intro"><span class="checkout-step">01 / pagamento</span><p>Escolha como quer resolver a conta. Esta é uma simulação acadêmica, sem cobrança real.</p></div><div class="payment-tabs" role="tablist" aria-label="Forma de pagamento">${Object.entries(paymentLabels).map(([key, label]) => `<button type="button" class="payment-tab ${state.payment === key ? 'active' : ''}" data-action="set-payment" data-payment="${key}" role="tab" aria-selected="${state.payment === key}"><span>${key === 'pix' ? '⌁' : key === 'card' ? '▣' : '◌'}</span>${label}</button>`).join('')}</div><div class="payment-panel">${renderPaymentPanel()}</div>${state.checkoutError ? `<div class="checkout-error" role="alert"><span>!</span><div><strong>${state.checkoutError}</strong><small>Seu carrinho continua guardado. Revise a forma de pagamento e tente novamente.</small></div></div>` : ''}<form data-checkout-form><button class="primary-button wide" type="submit">${state.simulateDecline ? 'Testar pagamento recusado' : 'Confirmar e enviar para cozinha'} <span>↗</span></button></form><button class="decline-toggle ${state.simulateDecline ? 'active' : ''}" type="button" data-action="toggle-decline"><span class="toggle-dot"></span>${state.simulateDecline ? 'Recusa simulada ligada' : 'Simular pagamento recusado'}</button></div><aside class="checkout-receipt"><div class="receipt-top"><span>comanda provisória</span><strong>#{state}</strong></div><div class="receipt-lines">${summary.lines.map((line) => `<div><span>${line.quantity}× ${line.name}</span><strong>${money(line.price * line.quantity)}</strong></div>`).join('')}</div><div class="receipt-divider"></div><div class="receipt-lines minor"><div><span>Subtotal</span><strong>${money(summary.subtotal)}</strong></div><div><span>Entrega</span><strong>${summary.deliveryFee ? money(summary.deliveryFee) : 'grátis'}</strong></div></div><div class="receipt-total"><span>Total agora</span><strong>${money(summary.total)}</strong></div><div class="receipt-seal">✳<span>feito com<br />atenção</span></div></aside></div></section></div>
  `.replace('#{state}', 'SB···');
}

function renderPaymentPanel() {
  if (state.payment === 'pix') {
    return `<div class="payment-copy"><div class="pix-symbol">⌁</div><div><h3>PIX na hora</h3><p>Ao confirmar, um código PIX seria gerado. Aqui ele representa uma aprovação instantânea.</p></div></div><div class="fake-code"><span>00020126580014BR.GOV.BCB.PIX</span><b>copia e cola · simulação</b></div>`;
  }
  if (state.payment === 'card') {
    return `<div class="payment-copy"><div class="card-symbol">▣</div><div><h3>Cartão de crédito</h3><p>Use qualquer número de teste. Nenhuma informação é enviada para fora desta tela.</p></div></div><div class="field-row"><label>Número do cartão<input inputmode="numeric" placeholder="0000 0000 0000 0000" /></label><label>Validade<input placeholder="MM/AA" /></label></div><div class="field-row"><label>Nome impresso<input placeholder="MARINA RODRIGUES" /></label><label>CVV<input inputmode="numeric" placeholder="123" /></label></div>`;
  }
  return `<div class="payment-copy"><div class="cash-symbol">◌</div><div><h3>Dinheiro na entrega</h3><p>O entregador recebe quando chegar. Se precisar de troco, avise a cozinha.</p></div></div><label class="select-field">Troco para<select><option>Não preciso de troco</option><option>R$ 50,00</option><option>R$ 100,00</option></select></label>`;
}

function renderOrder() {
  const order = state.order;
  const activeStatus = ORDER_STATUSES[order.statusIndex];
  return `
    <main class="content-area order-page"><section class="order-hero"><div><span class="section-kicker">pedido realizado com sucesso.</span><h1>A cozinha recebeu<br /><em>a sua comanda.</em></h1><p>${activeStatus.detail}</p></div><div class="order-ticket"><span>número do pedido</span><strong>${order.number}</strong><small>${order.registeredAt} · ${paymentLabels[order.payment]}</small></div></section><section class="order-layout"><div class="status-card"><div class="status-card-heading"><div><span class="section-kicker">rastreamento ao vivo</span><h2>Do balcão à sua porta</h2></div><span class="status-pill"><i></i>${activeStatus.label}</span></div><ol class="status-list">${ORDER_STATUSES.map((status, index) => `<li class="${index < order.statusIndex ? 'done' : ''} ${index === order.statusIndex ? 'current' : ''}"><span class="status-marker">${index < order.statusIndex ? '✓' : index + 1}</span><div><strong>${status.label}</strong><p>${status.detail}</p></div>${index === order.statusIndex ? '<span class="status-now">agora</span>' : ''}</li>`).join('')}</ol><button class="secondary-button" type="button" data-action="advance-status" ${order.statusIndex >= ORDER_STATUSES.length - 1 ? 'disabled' : ''}>${order.statusIndex >= ORDER_STATUSES.length - 1 ? 'Pedido entregue' : 'Avançar status da simulação'} <span>→</span></button></div><aside class="order-summary-card"><span class="section-kicker">resumo da comanda</span><h2>${order.lines.length} ${order.lines.length === 1 ? 'item escolhido' : 'itens escolhidos'}</h2><div class="order-lines">${order.lines.map((line) => `<div><span>${line.quantity}× ${line.name}</span><strong>${money(line.price * line.quantity)}</strong></div>`).join('')}</div><div class="summary-total"><span>Total pago</span><strong>${money(order.total)}</strong></div><div class="kitchen-note"><span>✳</span><p>Pedido registrado e enviado para a cozinha.</p></div><button class="text-button" type="button" data-action="new-order">Fazer outro pedido <span>↗</span></button></aside></section></main>
  `;
}

function renderAbout() {
  return `
    <main class="content-area about-page"><section class="about-hero"><span class="section-kicker">um restaurante em forma de tela</span><h1>Pequeno no tamanho.<br /><em>Grande no cuidado.</em></h1><p>O Sabori nasceu como exercício acadêmico e foi desenhado para deixar cada regra do delivery visível, do primeiro clique ao aviso da cozinha.</p></section><section class="about-columns"><article><span class="about-number">01</span><h2>Comanda aberta</h2><p>O carrinho fica ao lado do cardápio para o cliente entender o valor antes de decidir. A taxa de R$ 8,00 aparece apenas quando o subtotal está abaixo de R$ 50,00.</p></article><article><span class="about-number">02</span><h2>Pagamento sem susto</h2><p>PIX, cartão e dinheiro têm caminhos próprios. O botão de recusa demonstra o cenário de erro sem apagar os itens selecionados.</p></article><article><span class="about-number">03</span><h2>Cozinha informada</h2><p>Depois da aprovação, a comanda recebe um número e passa por uma linha de status que representa o registro, o preparo e a saída.</p></article></section><div class="about-footer-note"><span>✳</span><strong>feito perto, servido com clareza.</strong><span>— equipe Sabori</span></div></main>
  `;
}

function renderApp() {
  const page = state.page === 'order' ? renderOrder() : state.page === 'about' ? renderAbout() : renderMenu();
  return `<div class="app-shell">${renderSidebar()}<div class="main-shell">${renderTopbar()}${page}</div></div>${state.page === 'checkout' ? renderCheckout() : ''}`;
}

function render() {
  app.innerHTML = state.authenticated ? renderApp() : renderLogin();
  bindEvents();
}

function bindEvents() {
  app.onclick = (event) => {
    const filter = event.target.closest('[data-filter]');
    if (filter) {
      state.filter = filter.dataset.filter;
      render();
      return;
    }

    const nav = event.target.closest('[data-nav]');
    if (nav && !nav.disabled) {
      state.page = nav.dataset.nav;
      state.checkoutError = '';
      render();
      return;
    }

    const action = event.target.closest('[data-action]');
    if (!action || action.disabled) return;
    const { action: name, id } = action.dataset;

    if (name === 'fill-demo') {
      const email = app.querySelector('#email');
      const password = app.querySelector('#password');
      email.value = DEMO_CREDENTIALS.email;
      password.value = DEMO_CREDENTIALS.password;
      password.focus();
      return;
    }
    if (name === 'logout') {
      state.authenticated = false;
      state.page = 'menu';
      state.cart = {};
      state.order = null;
      render();
      return;
    }
    if (name === 'add' || name === 'increase') {
      state.cart[id] = (state.cart[id] || 0) + 1;
      state.notice = 'Item adicionado à comanda.';
      render();
      return;
    }
    if (name === 'decrease') {
      state.cart[id] = Math.max((state.cart[id] || 0) - 1, 0);
      if (state.cart[id] === 0) delete state.cart[id];
      render();
      return;
    }
    if (name === 'remove') {
      delete state.cart[id];
      render();
      return;
    }
    if (name === 'go-checkout') {
      if (canCheckout(state.cart)) state.page = 'checkout';
      render();
      return;
    }
    if (name === 'close-checkout') {
      state.page = 'menu';
      state.checkoutError = '';
      render();
      return;
    }
    if (name === 'set-payment') {
      state.payment = action.dataset.payment;
      state.checkoutError = '';
      render();
      return;
    }
    if (name === 'toggle-decline') {
      state.simulateDecline = !state.simulateDecline;
      state.checkoutError = '';
      render();
      return;
    }
    if (name === 'advance-status' && state.order) {
      state.order.statusIndex = advanceStatus(state.order.statusIndex);
      render();
      return;
    }
    if (name === 'new-order') {
      state.page = 'menu';
      state.cart = {};
      state.order = null;
      state.notice = '';
      render();
    }
  };

  app.oninput = (event) => {
    if (!event.target.matches('[data-search]')) return;
    state.query = event.target.value;
    const cursor = event.target.selectionStart;
    render();
    const nextInput = app.querySelector('[data-search]');
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(cursor, cursor);
    }
  };

  app.onsubmit = (event) => {
    event.preventDefault();
    if (event.target.matches('[data-login-form]')) {
      const formData = new FormData(event.target);
      const email = formData.get('email') || '';
      const password = formData.get('password') || '';
      if (!validateCredentials(email, password)) {
        state.loginError = 'Usuário ou senha inválidos.';
        render();
        return;
      }
      state.authenticated = true;
      state.loginError = '';
      state.page = 'menu';
      render();
      return;
    }
    if (event.target.matches('[data-checkout-form]')) {
      if (state.simulateDecline) {
        state.checkoutError = 'Pagamento não autorizado.';
        render();
        return;
      }
      const summary = getSummary();
      state.order = {
        number: generateOrderNumber(state.orderSequence++),
        lines: summary.lines,
        total: summary.total,
        payment: state.payment,
        statusIndex: 2,
        registeredAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };
      state.cart = {};
      state.page = 'order';
      state.checkoutError = '';
      state.simulateDecline = false;
      render();
    }
  };
}

render();
