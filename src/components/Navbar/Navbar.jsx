import './Navbar.css';
import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <header>
            <h1>Cartify</h1>
            <div className='navLinks'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/products/search'>Search</NavLink>
                <NavLink to='/favorites'>Favorites</NavLink>
                <NavLink to='/cart'>Cart</NavLink>
            </div>
        </header>
    )
}

export default Navbar