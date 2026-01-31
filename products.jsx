
const products = [
  { id: 1, name: "Laptop ABC", price: 500, image: "/products/laptop1.jpg" },
  { id: 2, name: "Laptop XYZ", price: 700, image: "/products/laptop2.jpg" },
  { id: 3, name: "Tablet 123", price: 300, image: "/products/tablet1.jpg" }
];

export default function Products() {
  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', padding: '20px' }}>
      {products.map((p) => (
        <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
          <img src={p.image} alt={p.name} style={{ width: '100%' }} />
          <h2 style={{ color: '#003366' }}>{p.name}</h2>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
}
