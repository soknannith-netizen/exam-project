
import { useState, useEffect } from 'react'
function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  useEffect(() => {
    fetch('https://dummyjson.com/products?select=thumbnail,title,price')
      .then(response => response.json())
      .then(data => {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(error => {
        console.log(error)
        setLoading(false)
      })
  }, [])
  const searchProduct = products.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-400 text-center text-white py-6 animation-fade-in">
        <h1 className="text-3xl font-bold">
          PRODUCT STORE
        </h1>
      </div>
      <div className="mx-auto max-w-6xl p-6">
        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="mb-6 w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
        />
        {loading ? (
          <p className="py-10 text-center text-lg text-blue-600">
            Loading...
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {searchProduct.map(item => (
              <div
                key={item.id}
                className="rounded-lg border-2 border-transparent bg-white p-4 shadow-md transition-all duration-300 hover:border-pink-400 hover:shadow-xl hover:-translate-y-2"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-48 w-full rounded-lg object-cover"
                />
                <h3 className="mt-3 text-lg font-bold text-gray-800">
                  {item.title}
                </h3>
                <p className="mt-2 text-xl font-bold text-blue-600">
                  ${item.price}
                </p>
              </div>
            ))}

          </div>
        )}
        {!loading && searchProduct.length === 0 && (
          <p className="mt-5 text-center text-red-500">
            No Product is Found!
          </p>
        )}
      </div>
    </div>
  )
}
export default App
