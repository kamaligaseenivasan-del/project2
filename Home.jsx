
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

function Home() {

    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('all')
    const [sort, setSort] = useState('default')

    // Fetch products from Fake Store API
    useEffect(() => {

        fetch('https://fakestoreapi.com/products')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch products')
                }
                return response.json()
            })
            .then(data => {
                setProducts(data)
                setLoading(false)
            })
            .catch(() => {
                setError('Unable to load products. Please try again.')
                setLoading(false)
            })

    }, [])

    // Fetch categories from Fake Store API
    useEffect(() => {

        fetch('https://fakestoreapi.com/products/categories')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch categories')
                }
                return response.json()
            })
            .then(data => setCategories(data))
            .catch(() => setError('Unable to load categories.'))

    }, [])

    // Search and category filter
    let filteredProducts = products.filter(product => {

        const matchSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchCategory =
            category === 'all' || product.category === category

        return matchSearch && matchCategory
    })

    // Price sorting
    if (sort === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price)
    }

    if (sort === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price)
    }

    if (loading) {
        return <h2 className="message">Loading Products...</h2>
    }

    if (error && products.length === 0) {
        return <h2 className="message">{error}</h2>
    }

    return (

        <div className="container">

            <h1>Welcome to ShopEasy</h1>

            <p>Explore our latest products</p>

            <div className="filters">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option value="all">All Categories</option>

                    {categories.map(item => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}

                </select>

                <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                >
                    <option value="default">Sort By</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>

            </div>

            {filteredProducts.length === 0 ? (

                <h2 className="message">No products found!</h2>

            ) : (

                <div className="product-grid">

                    {filteredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            )}

        </div>
    )
}

export default Home
