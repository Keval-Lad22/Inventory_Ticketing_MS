import {Link} from 'react-router-dom';

function BackButton({ to }) {
  return (
    <div className="p-3 d-flex align-items-center">
      <Link to={to} className="d-flex align-items-center text-decoration-none text-dark">
        <i className="bi bi-arrow-left fs-5"></i>
        <h5 className="ps-2 mb-0">Back</h5>
      </Link>
    </div>
  );
}

export default BackButton;