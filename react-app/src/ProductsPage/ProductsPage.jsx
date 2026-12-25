    import { Component } from "react";
    import ProductsList  from './ProductsList/ProductsList.jsx'
    import Pagination from "./Pagination/Pagination.jsx";

    class ProductsPage extends Component {
        constructor() {
            super()

            this.state ={
                products: [],
                productsOnePage: 12,
                currentPage: 1,
            }
            
        }

        componentDidMount() {

                fetch('https://dummyjson.com/products')
                    .then(response => response.json())
                    .then(result => {

                        this.setState({
                            products: result.products
                        })
                        console.log(result.products)
                    })
        }

        showProducts() {
            let startElem = (this.state.currentPage - 1) * this.state.productsOnePage // 0, 12, 24
            let lastElem = this.state.productsOnePage * this.state.currentPage // 12, 24, 36
            
            return this.state.products.slice(startElem, lastElem)
        }

        calculationPages() {
            return Math.ceil(this.state.products.length / this.state.productsOnePage) // 2
        }

        pageChange = (newPage) => {
            this.setState({
                currentPage: newPage
            })
        }

        render() {

            const { productChange } = this.props

            return (
            <>

            <Pagination 
            countPage={this.calculationPages()}
            currentPage={this.state.currentPage}
            pageChange={this.pageChange}/>

            <ProductsList 
            products={this.showProducts()}
            productChange={productChange}/>

            </>
            )

        }
    }

    export default ProductsPage