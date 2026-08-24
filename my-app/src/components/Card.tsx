import axios from "axios";
import { useState, useEffect } from "react";
import Model from './Model'


const Card = () => {
  interface Product {
    name: string;
    price: number;
    category: string;
    image: {
      desktop: string;
    };
    quantity?: number;
  }

  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>(() => {
  const savedCart = localStorage.getItem("cart");

  return savedCart ? JSON.parse(savedCart) : [];
});
  const [openModel,setOpenModel]=useState(false);

 useEffect(() => {
  const fetchData = async () => {
    const res = await axios.get<Product[]>("/data.json");
    setProducts(res.data);
  };

  fetchData();
}, []);

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

 const AddtoCart = (product: Product) => {
  setCart((prev) => {
    const existingProduct = prev.find(
      (item) => item.name === product.name
    );

    if (existingProduct) {
      return prev.map((item) =>
        item.name === product.name
          ? {
              ...item,
              quantity: (item.quantity || 0) + 1,
            }
          : item
      );
    }

    return [
      ...prev,
      {
        ...product,
        quantity: 1,
      },
    ];
  });
};

const removeItem =(ProductName:string)=>{
  setCart(prev=>prev.filter(item=>item.name !== ProductName))
}

const increaseQuantitiy = (productName:string)=>{
  setCart((prev)=>
    prev.map((item)=>
      item.name === productName ?{
        ...item,
        quantity: (item.quantity || 0) + 1,
        
      }:
      item
 ))

}
const decreaseQuantitiy = (productName:string)=>{
  setCart((prev)=>
    prev.map((item)=>
      item.name === productName ?{
        ...item,
        quantity: (item.quantity || 0) - 1,
      }:
      item
 ).filter(item=>(item.quantity||0))
)

}
const TotalPrice = cart.reduce((total,item)=>total + item.price * (item.quantity || 0),0);

  return (
    <div className="card container">
      <div className="flex-container">

        {/* Products */}

       <div className="products">
  {products.map((p) => {
    const cartItem = cart.find(
      (item) => item.name === p.name
    );

    return (
      <div className="product" key={p.name}>

        <img
          src={p.image.desktop}
          alt={p.name}
        />

        <div className="product-info">
          <p className="product-category">
            {p.category}
          </p>

          <h3 className="product-name">
            {p.name}
          </h3>

          <p className="product-price">
            ${p.price.toFixed(2)}
          </p>
           
        </div>

        {!cartItem ? (
          <button
            onClick={() => AddtoCart(p)}
            className="add-to-cart"
          >
            <span className="material-symbols-outlined icon">
              add_shopping_cart
            </span>

            Add to Cart
          </button>
        ) : (
          <div className="quantity-controls">
            <button onClick={()=>decreaseQuantitiy(p.name)}  className="decrease-quantity">
              -
            </button>

            <span className="quantity">
              {cartItem.quantity}
            </span>

            <button onClick={()=>increaseQuantitiy(p.name)} className="increase-quantity">
              +
            </button>
          </div>
        )}

      </div>
    );
  })}
</div>

        {/* Cart */}

        <div className="order-summary">

          <h2 className="order-summary-title">
            Your Cart ({cart.length})
          </h2>
          {cart.length === 0 ? (
  <div className="empty-cart">
    <span className="material-symbols-outlined">
      shopping_cart
    </span>

    <p>Your cart is empty</p>
  </div>
) : (
  <>
    {cart.map((c) => (
      <div
        key={c.name}
        className="cart-item-container"
      >
        <div className="cart-item">

          <h4 className="cart-item-name">
            {c.name}
          </h4>

          <div className="cart-item-info">

            <p className="cart-item-quantity">
              {c.quantity}x
            </p>

            <p className="cart-item-price">
              ${c.price.toFixed(2)}
            </p>

          </div>
          <span onClick={()=>removeItem(c.name)} className="material-symbols-outlined close">close</span>
        </div>
        
      </div>
    ))}

    <div className="order-total">
      <div className="order-total-info">
        <h3>Order Total</h3>

        <h2>
          ${TotalPrice.toFixed(2)}
        </h2>
      </div>
        <button onClick={()=>setOpenModel(true)} className="checkout-btn">Confirm Order</button>
    </div>
  </>
)}
        </div>

      </div>
{openModel && (
  <>
    <div
      className="shadow"
      onClick={() => setOpenModel(false)}
    ></div>

    <div className="model-confirm">
      <Model setOpenModel={setOpenModel} setCart={setCart} cart={cart}/>
    </div>
  </>
)}

    </div>
  );
};

export default Card;