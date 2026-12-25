import { Component } from "react";
import './ProductCard.css'

class ProductCard extends Component {

    render() {

        const { product, productChange } = this.props

        return (
        <div className="product-card">

            <div className="product-card__title">{product.title}</div>

            <div className="product-card__images">
                <img src={product.images[0]} alt="" />
            </div>


            <button 
            onClick={() => productChange('product', product.id)}
            className="product-card__button">
                Go to the product page
            </button>
        </div>
        )
    }

}

export default ProductCard