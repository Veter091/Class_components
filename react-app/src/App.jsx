import { Component } from 'react'
import './App.css'
import ProductsPage from './ProductsPage/ProductsPage.jsx'
import ProductPage from './ProductPage/ProductPage.jsx'

class App extends Component {

  constructor(props) {
    super(props)

      this.state = {
        currentPage: 'products',
        selectProductId: null
      }
  }

  productChange = (page, productId) => {
      this.setState({
        currentPage: page,
        selectProductId: productId,
      })
    }

  render() {

  return (
    <>

    {this.state.currentPage === 'products' 
    ? 
    <ProductsPage productChange={this.productChange}/>
    :
    <ProductPage 
    selectProductId={this.state.selectProductId}
    productChange={this.productChange}
    />}
    
    </>
  )

}
}

export default App