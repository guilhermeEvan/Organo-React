import './Footer.css';
import fb from '../../../src/assets/fb.png';
import ig from '../../../src/assets/ig.png';
import tw from '../../../src/assets/tw.png';
import logo from '../../../src/assets/logo.png';

function Footer() {
    return (
        <footer>
            <div className='socialLogo'>
                <img src={fb} alt="Facebook" />
                <img src={ig} alt="Instagram" />
                <img src={tw} alt="Twitter" />
            </div>
            <div className='logo'>
                <img src={logo} alt="Logo Organo" /> 
            </div>
            <div className='texto'>
                <h3>Desenvolvido por Alura.</h3>
            </div>
        </footer>
    );
}

export default Footer;