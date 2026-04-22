import { Link } from 'react-router-dom'

const Navbar = () => {

    return (
        <header>
            <div className="container">
                <Link to="/">
                    <h1>Task MoTO</h1>
                </Link>

                <Link to="/Done">
                    <p>Completed Tasks</p>
                </Link>
            </div>
        </header>
    )
}

export default Navbar