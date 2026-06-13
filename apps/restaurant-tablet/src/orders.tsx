import { formatMoney } from '../../../packages/shared/src/algorithms';
import { liveOrders, products } from '../../../packages/shared/src/fixtures';

export const restaurantOrderColumns = ['Nouvelles commandes','En préparation','Terminées'];
export function preparationMinutes(acceptedAt: Date, now = new Date()) { return Math.max(0, Math.round((now.getTime() - acceptedAt.getTime()) / 60000)); }
export function RestaurantTabletApp(){return <main><h1>Restaurant Tablet</h1><section>{restaurantOrderColumns.map(column => <article key={column}><h2>{column}</h2>{liveOrders.map(order => <div key={`${column}-${order.id}`}><b>#{order.publicRef}</b><p>{order.items.length} article(s) · {formatMoney(order.totalCents)}</p><button>Accepter</button><button>Prêt</button></div>)}</article>)}</section><section><h2>Catalogue</h2>{products.map(product => <div key={product.id}><b>{product.name}</b><span>{product.available ? 'Disponible' : 'Indisponible'}</span></div>)}</section></main>}
