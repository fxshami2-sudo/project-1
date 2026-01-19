import { Link, useSearchParams } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", category: "electronics" },
  { id: 2, name: "T-shirt", category: "clothing" },
  { id: 3, name: "Headphones", category: "electronics" },
];

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");

  const filteredProducts = category
    ? products.filter((p) => p.category == category)
    : products;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Products</h2>
      <button onClick={() => setSearchParams({ category: "electronics" })}>
        Electronics
      </button>
      <button onClick={() => setSearchParams({ category: "clothing" })}>
        Clothing
      </button>
      <button onClick={() => setSearchParams({})}>All</button>

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}