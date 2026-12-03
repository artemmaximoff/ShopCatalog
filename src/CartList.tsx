import { useAppSelector, useAppDispatch } from './hooks';
import { removeFromCart, addQuantity, removeQuantity } from './cartSlice';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';

const CartList = () => {

    const cartItems = useAppSelector(state => state.cart.items)
    const dispatch = useAppDispatch()
    const commonSum = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    }, [cartItems])
    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <Link
                to="/"
                className="text-indigo-600 hover:text-indigo-800"
            >
                ← Вернуться в магазин
            </Link>

            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Моя корзина
            </h1>
            <h2 className="text-3xl font-bold text-gray-400 mb-6">
                Товаров: {cartItems.length}
            </h2>
            <div className="max-w-5xl mx-auto">
                {cartItems.length === 0 && (
                    <div className="text-gray-500">Корзина пуста</div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {cartItems.map(item =>
                        <div
                            key={item.product.id}
                            className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition"
                        >

                            <div className="font-bold text-lg text-gray-800 mb-2">
                                {item.product.title}
                            </div>

                            <div className="text-sm text-indigo-600 mb-2">
                                {item.product.category}
                            </div>

                            <div className="text-gray-700 font-semibold mb-3">
                                ${item.product.price}
                            </div>

                            <div className="flex justify-center bg-gray-50 rounded-lg p-3 mb-3">
                                <img
                                    src={item.product.thumbnail}
                                    alt={item.product.title}
                                    className="h-40 object-contain"
                                />
                            </div>

                            <div className="text-sm text-gray-600 mb-3">
                                Количество: {item.quantity}
                                <span>
                                    <button
                                        aria-label="Увеличить количество"
                                        onClick={() => dispatch(addQuantity(item.product.id))}
                                        className="w-8 h-8 rounded-full bg-indigo-500 text-white text-lg font-bold hover:bg-indigo-600 transition disabled:opacity-50"
                                    >
                                        +
                                    </button>
                                </span>

                                <span>
                                    <button
                                        aria-label="Уменьшить количество"
                                        onClick={() => dispatch(removeQuantity(item.product.id))}
                                        className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 text-lg font-bold hover:bg-gray-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
                                    >
                                        -
                                    </button>
                                </span>
                            </div>


                            <button
                                onClick={() => dispatch(removeFromCart(item.product.id))}
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"
                            >
                                Удалить из корзины
                            </button>

                        </div>
                    )}

                </div>

                <div className="mt-8 bg-white rounded-xl shadow-sm p-5">
                    <div className="text-gray-500 text-sm">
                        Общая сумма
                    </div>

                    <div className="text-2xl font-bold text-gray-900 mt-1">
                        ${commonSum.toFixed(2)}
                    </div>
                </div>

            </div>

        </div>
    );

}
export default CartList