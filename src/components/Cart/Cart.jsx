import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Cart = () => {
    const { cart, clearCart, getCartTotal } = useCart();

    // Si el carrito está vacío, mostramos un mensaje
    if (cart.length === 0) {
        return (
            <div className='container'>
                <div className='text-center'>
                    <h1>El carrito está vacío</h1>
                    <p>Agrega productos para continuar la compra.</p>
                    <Link className='btn btn-primary' to="/productos">Ir al productos</Link>
                </div>
            </div>
        );
    }

    return (
        <div className='container'>
            <h1 className='text-center'>Carrito de Compras</h1>
            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">Producto</th>
                        <th scope="col">Precio</th>
                        <th scope="col">Cantidad</th>
                        <th scope="col">Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map(item => (
                        <tr key={item.id}>
                            <th scope="row">{item.nombre}</th>
                            <td>${item.precio}</td>
                            <td>{item.quantity}</td>
                            <td>${item.precio * item.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <h3 className='text-end'>Total a pagar: ${getCartTotal()}</h3>
            <Link className='btn btn-primary' to="/productos">Ir al productos</Link>
            <button type='button' className='btn btn-light' onClick={clearCart}>Vaciar Carrito</button>
        </div>
    );
};

export default Cart