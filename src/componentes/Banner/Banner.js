import { Fragment } from 'react/jsx-runtime'
import './Banner.css'

function Banner() {
    //JSX
    return (
        <Fragment>
            <header className="banner">
                <img src="/imagens/banner.png" alt="O banner principal da pagina" />
            </header>
        </Fragment>

        
    )
}

export default Banner