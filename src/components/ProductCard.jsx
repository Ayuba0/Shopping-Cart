import { Link } from "react-router-dom";
export default function ProductCard({product, onAddToCart}){

    return(
        <div className="card">
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
            </Link>
            <h3>
                <Link to={`/product/${product.id}`}>
                    {product.name}
                </Link>
            </h3>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={() => onAddToCart(product)}>Add to Cart</button>
        </div>
    );

}