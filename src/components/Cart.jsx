import '../cart.css';
export default function Cart({ cartItems, onRemoveFromCart, onClearCart }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className='cart-page'>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your Cart is empty</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price.toFixed(2)} × {item.quantity}
                <button onClick={() => onRemoveFromCart(item)}>Remove</button>
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toFixed(2)}</h3>
        </>
      )}
      <button onClick={onClearCart} style={{marginTop:"10px", backgroundColor:"red"}}>🧹 Clear Cart</button>
    </div>
  );
}
