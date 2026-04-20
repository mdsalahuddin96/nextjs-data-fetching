import React from "react";

const ProductCard = ({product}) => {
  return (
    <div className="card bg-base-100 card-xl border border-gray-300  shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{product.name}</h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <p>Price:${product.price}</p>
        <div className="justify-end card-actions">
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
