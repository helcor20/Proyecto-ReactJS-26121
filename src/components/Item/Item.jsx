import { useState } from "react";
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export function Item({ id, nombre, precio, stock, imagen }) {
    const producto = { id, nombre, precio, stock, imagen };
    const [cantidad, setCantidad] = useState(0);

    const incrementar = () => {
        if (cantidad < stock) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 1) {
            setCantidad(cantidad - 1);
        }
    };

    // Lógica del Carrito
    const { addToCart } = useCart(); // Traemos la función del contexto
    const handleAddToCart = () => {
        if (cantidad == 0) {
            alert(`Debe agregar más stock.`);
        } else {
            addToCart(producto, cantidad);
            alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
        }
    };

    return (
        <div className="card text-center" style={{ margin: "10px 0 10px 0" }}>
            <img className="bd-placeholder-img card-img-top" src={producto.imagen} alt={producto.nombre} role="img" height={"180"} />
            <div className="card-body">
                <h3 className="card-title">{producto.nombre}</h3>
                <p className="card-text">Precio: ${producto.precio}</p>
                <p className="card-text">Stock: {stock}</p>
                <button type="button" className="btn btn-danger" onClick={decrementar}>-</button>
                <button type="button" className="btn btn-success" onClick={incrementar}>+</button>
                <br />
                <button type="button" className="btn btn-light" onClick={handleAddToCart}>
                    Agregar {cantidad} al carrito
                </button>
                <br />
                <Link className="btn btn-link" to={`/producto/${producto.id}`}>Ver detalle</Link>
            </div>
        </div>
    );
}