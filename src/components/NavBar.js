import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleLang } from "../redux/mystore";
import logo from "../../src/assets/aya.jpg";  

function NavBar() {
  const { lang, content } = useSelector((state) => state.mylang);
  const dispatch = useDispatch();

  const changeLang = () => {
    dispatch(toggleLang());
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src={logo} alt="Logo" width="40" height="40" className="me-2 rounded-circle" />
          <span className="fw-bold">{content.app_name}</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">{content.home}</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">{content.about}</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">{content.contact}</Link>
            </li>
            <li className="nav-item">
              <button className="btn btn-info ms-3" onClick={changeLang}>
                {lang.toUpperCase()}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default NavBar;
