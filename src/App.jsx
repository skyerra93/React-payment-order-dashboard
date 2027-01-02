import OrderCard from './components/OrderCard'

const formatPrice = (price) => {
 return '₹' + price
}
function App(){

  const customerName = 'Siva'
  let orderStatus = 'CREATED'
  orderStatus = 'PAID'

  const orders = [
  { id: 1, customerName: 'Siva', productName: 'Wireless Mouse', price: 999, status: 'CREATED' },
  { id: 2, customerName: 'Anita', productName: 'Monitor', price: 12999, status: 'PAID' },
  { id: 3, customerName: 'Ravi', productName: 'Keyboard', price: 1499, status: 'CREATED' },
]

  return (
    <main className="dashboard">
      <h1>Payment Order Dashboard</h1>
      <p className="subtitle">Welcome, {customerName}. Your orders will appear here.</p>
      <p>Total orders: {orders.length}</p>
      <p>Second customer: {orders[1].customerName}</p>
      <p>First order price: {formatPrice(orders[0].price)}</p>
      <p>Current status: {orderStatus}</p>

     <section className="orders-list">
       {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
       ))}
</section>
    </main>
  )
}
export default App