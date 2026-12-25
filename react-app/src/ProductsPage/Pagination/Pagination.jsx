import { Component } from "react";
import './Pagination.css'

class Pagination extends Component {


    render() {

        const { countPage, currentPage, pageChange } = this.props
        const countPageArr = [] 

        for (let i = 1; i <= countPage; i++) {
            countPageArr.push(i)
        }

        return (

            <div className="pagination">

                <ul className="pagination__ul">

                    {countPageArr.map(elem => (

                        <li 
                        key={elem}
                        className="pagination__li">
                            <button
                            onClick={() => pageChange(elem)} 
                            className="pagination__button">{elem}</button>
                        </li>
                    ))}

                </ul>

            </div>

        )

    }
}

export default Pagination