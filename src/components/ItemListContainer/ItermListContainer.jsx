import { ItemList } from '../ItemList/ItemList';
import React, { useState, useEffect } from 'react'

export function ItemListContainer({ Mensaje }) {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        fetch('/data/productos.json')
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la información de los productos');
                }
                return respuesta.json();
            }).then((datos) => {
                setProductos(datos);
            }).catch((error) => {
                setError(error.message);
            }).finally(() => {
                setCargando(false);
            });
    }, []);

    return (
        <div>
            <h2 className='text-center'>{Mensaje}</h2>
            <div>
                <ItemList productos={productos} />
            </div>
        </div>
    );
}