import { formatMoney } from '../../../packages/shared/src/algorithms';
import { drivers, liveOrders, promotions, restaurants, supportTickets } from '../../../packages/shared/src/fixtures';

const revenue = liveOrders.reduce((sum, order) => sum + order.totalCents, 0);
const kpis = [
  { label:'Commandes', value:String(liveOrders.length), trend:'+18,6%' },
  { label:'Revenus brut', value:formatMoney(revenue), trend:'+21,3%' },
  { label:'Restaurants actifs', value:String(restaurants.filter(r => r.status === 'active').length), trend:'+7,4%' },
  { label:'Livreurs actifs', value:String(drivers.filter(d => d.status !== 'offline').length), trend:'+11,1%' }
];

export function AdminDashboard(){return <section className="admin-dashboard"><header><h1>Back-office Foodie</h1><p>Supervision live des opérations, du marketing, de la finance et des zones.</p></header><div className="kpi-grid">{kpis.map(k=><article key={k.label}><h3>{k.label}</h3><strong>{k.value}</strong><span>{k.trend}</span></article>)}</div><div className="admin-columns"><Panel title="Commandes live" items={liveOrders.map(order => `#${order.publicRef} · ${order.status} · ${formatMoney(order.totalCents)}`)}/><Panel title="Restaurants" items={restaurants.map(restaurant => `${restaurant.name} · ${restaurant.status} · ${restaurant.rating}⭐`)}/><Panel title="Livreurs" items={drivers.map(driver => `${driver.name} · ${driver.status} · ${driver.vehicleType}`)}/><Panel title="Marketing & support" items={[...promotions.map(p => `${p.code} · ${p.label}`), ...supportTickets.map(t => `${t.priority} · ${t.subject}`)]}/></div></section>}
function Panel({title,items}:{title:string;items:string[]}){return <article><h2>{title}</h2>{items.map(item => <p key={item}>{item}</p>)}</article>}
