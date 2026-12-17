function Navbar() {
    return (
        <nav className="navbar">
            <a className="logo" href="#home">
                Samaa Alturk.
            </a>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#about">About Me</a>
                <a href="#work">My Work</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}

export default Navbar;