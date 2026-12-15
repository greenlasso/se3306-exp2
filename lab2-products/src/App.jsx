import { useState } from 'react'
const products = [
  { category: 'Fruits', price: '$1', stocked: true, name: 'Apple' },
  { category: 'Fruits', price: '$1', stocked: true, name: 'Dragonfruit' },
  { category: 'Fruits', price: '$2', stocked: false, name: 'Passionfruit' },
  { category: 'Vegetables', price: '$2', stocked: true, name: 'Spinach' },
  { category: 'Vegetables', price: '$4', stocked: false, name: 'Pumpkin' },
  { category: 'Vegetables', price: '$1', stocked: true, name: 'Peas' },
]
function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th colSpan="2">{category}</th>
    </tr>
  )
}
function ProductRow({ product }) {
  return (
    <tr>
      <td className={product.stocked ? '' : 'sold'}>{product.name}</td>
      <td>{product.price}</td>
    </tr>
  )
}
function ProductTable({ products, searchText = '', inStockOnly = false }) {
  const rows = []
  let category = null
  for (const product of products) {
    if (!product.name.toLowerCase().includes(searchText.toLowerCase())) continue
    if (inStockOnly && !product.stocked) continue
    if (category !== product.category) {
      category = product.category
      rows.push(<ProductCategoryRow key={category} category={category} />)
    }
    rows.push(<ProductRow key={product.name} product={product} />)
  }
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}
function SearchBar({ searchText, inStockOnly, onSearchChange, onStockChange }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input
        placeholder="Search..."
        aria-label="Search"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onStockChange(e.target.checked)}
        />
        Only show products in stock
      </label>
    </form>
  )
}
function StaticTable() {
  return (
    <>
      <form>
        <input disabled placeholder="Search..." />
        <label>
          <input disabled type="checkbox" />
          Only show products in stock
        </label>
      </form>
      <ProductTable products={products} />
    </>
  )
}
function FilterableProductTable() {
  const [searchText, setSearchText] = useState('')
  const [inStockOnly, setInStockOnly] = useState(false)
  return (
    <>
      <SearchBar
        searchText={searchText}
        inStockOnly={inStockOnly}
        onSearchChange={setSearchText}
        onStockChange={setInStockOnly}
      />
      <ProductTable
        products={products}
        searchText={searchText}
        inStockOnly={inStockOnly}
      />
    </>
  )
}
export default function App() {
  return location.hash === '#static' ? (
    <StaticTable />
  ) : (
    <FilterableProductTable />
  )
}
