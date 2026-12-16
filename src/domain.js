export const DEMO_CREDENTIALS = {
  email: 'cliente@sabori.com',
  password: 'sabori123',
};

export const menuItems = [
  {
    id: 'brasa-couve',
    name: 'Brasa de couve-flor',
    description: 'Couve-flor tostada, tahine cítrico, uva-passa e castanha.',
    price: 32.9,
    category: 'Pratos',
    tag: 'vegetal',
    accent: 'coral',
    glyph: '✺',
  },
  {
    id: 'frango-quiabo',
    name: 'Frango caipira & quiabo',
    description: 'Coxa desossada, quiabo na brasa, arroz de alho e molho de limão.',
    price: 38.5,
    category: 'Pratos',
    tag: 'casa',
    accent: 'green',
    glyph: '◒',
  },
  {
    id: 'nhoque-mandioca',
    name: 'Nhoque de mandioca',
    description: 'Nhoque macio, cogumelos, manteiga de sálvia e parmesão curado.',
    price: 41.0,
    category: 'Pratos',
    tag: 'favorito',
    accent: 'ochre',
    glyph: '◌',
  },
  {
    id: 'arroz-crocante',
    name: 'Arroz crocante',
    description: 'Arroz cateto, milho tostado, ovo cremoso e vinagrete de ervas.',
    price: 18.0,
    category: 'Acompanhamentos',
    tag: 'para dividir',
    accent: 'blue',
    glyph: '✳',
  },
  {
    id: 'mandioca-defumada',
    name: 'Mandioca defumada',
    description: 'Palitos de mandioca, páprica defumada e maionese de alho.',
    price: 16.5,
    category: 'Acompanhamentos',
    tag: 'crocante',
    accent: 'coral',
    glyph: '⌁',
  },
  {
    id: 'mate-citrico',
    name: 'Mate cítrico',
    description: 'Mate gelado, limão-cravo, capim-santo e gelo de laranja.',
    price: 11.0,
    category: 'Bebidas',
    tag: 'gelado',
    accent: 'green',
    glyph: '≈',
  },
  {
    id: 'soda-ginger',
    name: 'Soda de gengibre',
    description: 'Gengibre, maracujá, água com gás e um toque de melado.',
    price: 13.5,
    category: 'Bebidas',
    tag: 'sem álcool',
    accent: 'blue',
    glyph: '◍',
  },
  {
    id: 'bolo-fuba',
    name: 'Bolo de fubá brûlée',
    description: 'Fatia morna, doce de leite salgado e crosta de açúcar queimado.',
    price: 15.0,
    category: 'Doces',
    tag: 'final feliz',
    accent: 'ochre',
    glyph: '✦',
  },
];

export const categories = ['Tudo', 'Pratos', 'Acompanhamentos', 'Bebidas', 'Doces'];

export function validateCredentials(email, password) {
  return email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password;
}

export function calculateOrder(cart, catalog = menuItems) {
  const lines = Object.entries(cart)
    .map(([id, quantity]) => {
      const item = catalog.find((product) => product.id === id);
      return item ? { ...item, quantity } : null;
    })
    .filter(Boolean);

  const subtotal = lines.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 && subtotal < 50 ? 8 : 0;

  return {
    lines,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    freeShipping: subtotal >= 50,
  };
}

export function canCheckout(cart) {
  return Object.values(cart).some((quantity) => quantity > 0);
}

export function generateOrderNumber(sequence = Math.floor(Math.random() * 9000) + 1000) {
  return `SB-${String(sequence).padStart(4, '0')}`;
}

export const ORDER_STATUSES = [
  { key: 'received', label: 'Pedido recebido', detail: 'A comanda entrou no nosso balcão.' },
  { key: 'registered', label: 'Pedido registrado', detail: 'Pagamento aprovado e pedido registrado.' },
  { key: 'kitchen', label: 'Na cozinha', detail: 'A equipe recebeu seu pedido e já começou o preparo.' },
  { key: 'route', label: 'A caminho', detail: 'O entregador saiu com a sua sacola.' },
];

export function advanceStatus(index) {
  return Math.min(index + 1, ORDER_STATUSES.length - 1);
}
