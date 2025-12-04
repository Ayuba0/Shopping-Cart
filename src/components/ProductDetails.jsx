import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import './ProductDetails.css';

export default function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-details">
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} />
      <p className="price">${product.price.toFixed(2)}</p>
      <p>This is a great {product.name} with high quality and amazing performance.</p>
      <p>{product.note}</p>  

      <button
        className="add-to-cart-btn"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>

      <br />

      <Link to="/" className="back-link">← Back to Products</Link>
    </div>
  );
}
