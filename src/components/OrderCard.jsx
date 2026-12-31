import './OrderCard.css'

function OrderCard() {
  return (
    <article className="order-card">
      <h2>Wireless Mouse</h2>
      <p className="customer-name">Customer: Siva</p>

      <div className="order-card-footer">
        <span className="status">CREATED</span>
        <strong className="price">₹999</strong>
      </div>
    </article>
  )
}

export default OrderCard