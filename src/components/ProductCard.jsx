function ProductCard({ product, onAddToCart }) {
  const imageSrc = product.image || product.img || 'https://via.placeholder.com/400x300/18181b/a1a1aa?text=Product';
  const title = product.name || product.title || 'Untitled Product';
  const price = typeof product.price === 'number' ? product.price.toFixed(2) : product.price;

  return (
    <article className="product-card">
      <div className="card-image-wrapper">
        {product.category && <span className="card-category">{product.category}</span>}
        <img src={imageSrc} alt={title} className="card-image" loading="lazy" />
      </div>

      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        {product.description && (
          <p className="card-description">{product.description}</p>
        )}

        <div className="card-footer">
          <div className="price-group">
            <span className="price-label">Price</span>
            <span className="card-price">₱{price}</span>
          </div>

          <button
            type="button"
            className="add-btn"
            onClick={() => onAddToCart(product)}
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
