import { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from './hooks';
import { fetchProducts } from './productsSlice';
import { addToCart } from './cartSlice';
import { Link } from 'react-router-dom';


const LIMIT = 10

const ShopCatalog = () => {

  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const products = useAppSelector(state => state.products.items)
  const status = useAppSelector(state => state.products.status)
  const total = useAppSelector(state => state.products.total)
  const dispatch = useAppDispatch()


  const [page, setPage] = useState<number>(1)
  const totalPages = Math.max(1, Math.ceil(total / LIMIT))


  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(query)
      setPage(1)
    }, 500)
    return () => {
      clearTimeout(timerId)
    }
  }, [query])

  useEffect(() => {
    dispatch(fetchProducts({ limit: LIMIT, skip: (page - 1) * LIMIT, query: debouncedQuery }))
    window.scrollTo({ top: 0 })
  },
    [page, debouncedQuery, dispatch])

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}

        <div className="mb-10 relative flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800">
              Наш магазин
            </h1>

            <p className="text-gray-500 mt-2">
              Каталог товаров
            </p>
            <div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск товаров"
                className="w-full max-w-md px-4 py-2 border rounded-xl mb-8"
              />
            </div>
          </div>

          <Link
            to="/cart"
            className="absolute right-0 text-3xl hover:scale-110 transition"
          >
            🛒
          </Link>
        </div>

        {/* Products */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {status === 'succeeded' && products.length === 0 && (
            <div className="col-span-full text-center py-16 text-gray-500">
              Ничего не найдено
            </div>
          )}
          {status === 'loading' && products.length === 0 && (
            <div className="col-span-full text-center py-16 text-gray-500">
              Загрузка товаров
            </div>
          )}

          {status === "failed" && (
            <div className="col-span-full text-center py-16 text-red-500">
              Ошибка загрузки товаров
            </div>
          )}

          {products.map(product => (

            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden"
            >

              {/* Image */}

              <div className="h-52 bg-gray-50 flex items-center justify-center p-5">

                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain"
                />

              </div>

              {/* Product Info */}

              <div className="p-5">

                <div className="text-xs text-indigo-600 font-semibold uppercase mb-2">
                  {product.category}
                </div>

                <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
                  {product.title}
                </h2>

                <p className="text-sm text-gray-500 line-clamp-2 min-h-10">
                  {product.description}
                </p>

                {/* Price + Button */}

                <div className="flex items-center justify-between mt-5">

                  <span className="text-xl font-bold text-gray-900">
                    ${product.price}
                  </span>

                  <button
                    onClick={() => dispatch(addToCart(product))}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm transition"
                  >
                    В корзину
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Pagination */}

        <div className="flex items-center justify-center gap-5 mt-10">

          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1 || status === "loading"}
            className="px-5 py-2 bg-white border rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            ← Назад
          </button>

          <span className="text-gray-600 text-sm">
            Страница {page} из {totalPages}
          </span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages || status === "loading"}
            className="px-5 py-2 bg-white border rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Вперед →
          </button>

        </div>

      </div>

    </div>
  );
}





export default ShopCatalog
