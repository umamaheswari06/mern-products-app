import React, { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({ product, onDelete, onUpdate }) => {
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);

  const handleUpdate = () => {
    onUpdate(product._id, { name, price });
    setEditMode(false);
  };

  return (
    <div className="card">
      {editMode ? (
        <>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <input value={price} onChange={(e) => setPrice(e.target.value)} />
          <button className="save" onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <h3>{product.name}</h3>
          <p className="price">₹{product.price}</p>
          <p>{product.description}</p>

          <div className="btn-group">
            <button className="edit" onClick={() => setEditMode(true)}>Edit</button>
            <button className="delete" onClick={() => onDelete(product._id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductCard;
