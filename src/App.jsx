import OrderCard from './components/OrderCard'

const formatPrice = (price) => {
 return '₹' + price
}
function App(){

  const customerName = 'Siva'
  let orderStatus = 'CREATED'
  orderStatus = 'PAID'

   const orders = [
    { id: 1, customerName: 'Siva', price: 999, status: 'CREATED' },
    { id: 2, customerName: 'Anita', price: 12999, status: 'PAID' },
    { id: 3, customerName: 'Ravi', price: 1499, status: 'CREATED' },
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
        <OrderCard />
        <OrderCard />
        <OrderCard />
      </section>
    </main>
  )
}
export default App