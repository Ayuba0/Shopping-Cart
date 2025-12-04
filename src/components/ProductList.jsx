import ProductCard from "./ProductCard";
import products from "../data/products";


export default function ProductList({onAddToCart}) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
