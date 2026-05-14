import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

const ProductoDetalle = () => {
    const { id } = useParams();
    const [producto, setProducto] = useState(null);

    useEffect(() => {
        fetch('/data/productos.json')
            .then(response => response.json())
            .then(data => {
                const productoEncontrado = data.find(p => p.id === parseInt(id));
                setProducto(productoEncontrado);
            })
            .catch(error => console.error("Error al cargar el producto:", error));
    }, [id]);

    if (!producto) {
        return <h2>Cargando detalle del producto...</h2>;
    }

    if (!producto.id) {
        return <h2>Producto no encontrado.</h2>;
    }

    // Con este 'id', podríamos hacer una llamada a una API para buscar los datos del producto
    return (
        <div className='container text-center'>
            <div className='card'>
                <img className='card-img-top' src={producto.imagen} alt={producto.nombre} />
                <hr />
                <h2 className='card-title'>Detalle del Producto: {producto.nombre}</h2>
                <h3 className='card-title'>Precio: ${producto.precio}</h3>
                <p className='card-text'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia assumenda numquam laudantium. Dolore laboriosam quis voluptate? Et nulla neque amet? Laudantium mollitia, adipisci optio aspernatur expedita perferendis ullam neque tempore.</p>

                <Link className='btn btn-primary' to="/productos">Volver al productos</Link>
            </div>
        </div>
    );
};

export default ProductoDetalle;