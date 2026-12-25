import { Component } from "react";

class ProductPage extends Component {

    constructor(props) {
            super(props)

            this.state ={
                product: null
            }
            
        }

    componentDidMount() {

            const { selectProductId } = this.props

                fetch(`https://dummyjson.com/products/${selectProductId}`)
                    .then(response => response.json())
                    .then(result => {

                        this.setState({
                            product: result
                        })
                        console.log(result)
                    })
        }


    render() {

        const { selectProductId, productChange } = this.props



        return (
            <div className="product">
            {selectProductId === null 
            ?
            'Товар не найден'
            : (this.state.product === null 
                ? 'Загрузка...'
                :
                <>
                <div className="product__title">{this.state.product.title}</div>

                <div className="product__brand">{this.state.product.brand}</div>

                <div className="product__price">{this.state.product.price}</div>

                <div className="product__description">{this.state.product.description}</div>

                <button
                onClick={() => productChange('products', null)} 
                className="product__button">
                    Back to the main page
                </button>
                </>
            )

                
            
            }
            </div>
        )
    }
}

export default ProductPage