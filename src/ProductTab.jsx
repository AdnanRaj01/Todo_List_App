function ProductTab({ phone, price }) {
  return (
    <div>
      <h2>Product Tab</h2>
      <p>This is the product tab content.</p>
      <p>Phone: {phone}</p>
      <p>Price: ${price.toFixed(2)}</p>
    </div>
  );
}

export default ProductTab;