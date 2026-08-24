import React from "react";

interface Product {
  name: string;
  price: number;
  category: string;
  image: {
    desktop: string;
  };
  quantity?: number;
}

interface ModelProp {
  setOpenModel: React.Dispatch<React.SetStateAction<boolean>>;
  cart: Product[];
  setCart:React.Dispatch<React.SetStateAction<Product[]>>
}

const Model = ({ setOpenModel, cart,setCart}: ModelProp) => {

  const TotalPrice = cart.reduce(
  (total, item) =>
    total + item.price * (item.quantity || 0),
  0
);
const newOrder = () => {
  setCart([]);
  localStorage.removeItem("cart");
  setOpenModel(false);
};
  return (
    <div className="model-content">
      <div className="header">
        <span className="material-symbols-outlined circle-check">
          check_circle
        </span>

        <h3>Order Confirmed</h3>

        <p>We hope you enjoy your food!</p>

        <span
          onClick={() => setOpenModel(false)}
          className="material-symbols-outlined close-btn"
        >
          close
        </span>
      </div>

      <div className="model-back">
        {cart.map((item) => (
          <div className="model-item" key={item.name}>
            <img
              src={item.image.desktop}
              alt={item.name}
            />

            <div className="item-info">
              <h4>{item.name}</h4>

              <div className="item-price">
                <p>{item.quantity}x</p>

                <span className="price">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            </div>

            <p className="price2">
              $
              {(
                item.price * (item.quantity || 0)
              ).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
         <div className="model-total">
                <p>Order Total</p>
                <h2>${TotalPrice.toFixed(2)}</h2>
            </div>
            <button onClick={newOrder} className="start-order">Start New Order</button>
        </div>
   
  );
};

export default Model;