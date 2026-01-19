import { Link, Routes, Route, useParams } from "react-router-dom";
import Reviews from "./Reviews";

export default function ProductDetails() {
  const { productId } = useParams();

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Product Details (ID: {productId})</h2>
      <p>This is where product {productId}'s details would go.</p>
      <Link to="reviews">View Reviews</Link>
      <Routes>
        <Route path="reviews" element={<Reviews />} />
      </Routes>
    </div>
  );
}