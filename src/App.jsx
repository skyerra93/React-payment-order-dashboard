import OrderCard from './components/OrderCard'
function App(){

  return (
    <main className="dashboard">
      <h1>Payment Order Dashboard</h1>
      <p className="subtitle">Welcome, Siva. Your orders will appear here.</p>
      <section className="orders-list">
        <OrderCard />
        <OrderCard />
        <OrderCard />
      </section>
    </main>
  )
}
export default App