import './OrderCard.css'

function OrderCard({ order }) {
  return (
    <article className="order-card">
      <h2>{order.productName}</h2>
      <p className="customer-name">Customer: {order.customerName}</p>

      <div className="order-card-footer">
        <span className="status">{order.status}</span>
        <strong className="price">₹{order.price}</strong>
      </div>
    </article>
  )
}

export default OrderCard