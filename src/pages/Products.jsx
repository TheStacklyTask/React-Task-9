import React from "react";

function Products() {
  const products = [
    { name: "Launch Kit", type: "Starter", price: "₹1,999" },
    { name: "Growth Suite", type: "Business", price: "₹3,999" },
    { name: "Pro System", type: "Premium", price: "₹5,999" }
  ];

  return (
    <section className="page-section">
      <p className="eyebrow">WHAT WE OFFER</p>
      <h1>Products</h1>
      <p className="section-intro">Explore our sample digital product packages.</p>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.name}>
            <span>{product.type}</span>
            <h3>{product.name}</h3>
            <p>Flexible tools for modern digital projects.</p>
            <strong>{product.price}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Products;