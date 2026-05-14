import { Item } from '../Item/Item'

export function ItemList({ productos }) {
    return (
        <div className='container-sm'>
            <div className='row row-cols-1 row-cols-sm-2 row-cols-md-4'>
                {productos.map(prod => (
                    <div key={prod.id} className='col'>
                        <Item {...prod} />
                    </div>
                ))}
            </div>
        </div>
    );
}
