import { Component } from "react";
import './ProductsList.css'
import ProductCard from './ProductCard/ProductCard.jsx'



class ProductsList extends Component {



    render() {

        const { products, productChange } = this.props

        return (
        <div className="products-list">

            <ul className="products-list__ul">

                {products.map(product => (

                    <li
                    key={product.id}
                    className="products-list__li">
                        <ProductCard 
                        product={product}
                        productChange={productChange}/>
                    </li>
                ))}
            </ul>
        </div>
        )
    }
}

export default ProductsList