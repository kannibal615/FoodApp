export const foodieDesignTokens = {
  colors: {
    primary: '#ff5a00',
    primaryDark: '#e84f00',
    success: '#16a34a',
    warning: '#f59e0b',
    danger: '#ef4444',
    ink: '#111827',
    muted: '#64748b',
    line: '#e5e7eb',
    surface: '#ffffff',
    softOrange: '#fff7ed',
    adminSidebar: '#071825'
  },
  radius: {
    mobileCard: 28,
    button: 14,
    input: 14,
    adminCard: 16
  },
  shadow: {
    mobile: '0 18px 40px rgba(15, 23, 42, 0.08)',
    admin: '0 10px 30px rgba(15, 23, 42, 0.06)'
  },
  mobileFrame: {
    width: 390,
    height: 844,
    safeTop: 44,
    bottomNav: 72
  },
  typography: {
    family: 'Inter, system-ui, sans-serif',
    h1: { size: 30, weight: 800 },
    h2: { size: 22, weight: 800 },
    body: { size: 14, weight: 400 },
    caption: { size: 12, weight: 500 }
  }
} as const;

export type FoodieDesignTokens = typeof foodieDesignTokens;
