import { MdFastfood, MdDirectionsCar, MdShoppingBag, MdReceiptLong, MdGamepad, MdFavoriteBorder, MdMoreHoriz } from 'react-icons/md';

const categories = [ 
  { name: "Food",         icon: MdFastfood, color: "#ff6b6b" },
  { name: "Transport",    icon: MdDirectionsCar, color: "#4ecdc4" },
  { name: "Shopping",     icon: MdShoppingBag, color: "#45b7d1" },
  { name: "Bills",        icon: MdReceiptLong, color: "#f9ca24" },
  { name: "Entertainment",icon: MdGamepad, color: "#f39c12" },
  { name: "Health",       icon: MdFavoriteBorder, color: "#e84393" },
  { name: "Other",        icon: MdMoreHoriz, color: "#636e72" }
];

export default function CategoryGrid({ onSelect }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
      gap: '20px',
      padding: '20px',
      margin: '30px 0'
    }}>
      {categories.map(cat => (
        <button
          key={cat.name}
          onClick={() => onSelect(cat.name)}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '20px',
            padding: '25px 10px',
            cursor: 'pointer',
            transition: 'all 0.3s',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{ fontSize: '50px', marginBottom: '10px', display: 'flex', justifyContent: 'center' }}>
            <cat.icon />
          </div>
          <div style={{ fontWeight: '600', fontSize: '14px' }}>
            {cat.name}
          </div>
        </button>
      ))}
    </div>
  );
}