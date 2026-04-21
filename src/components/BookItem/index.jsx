import { FaRegStar, FaRegEye } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { MdOutlineFavoriteBorder, MdOutlineShuffle } from "react-icons/md";
import { Link } from "react-router";
import "./index.css";

const BookItem = (props) => {
  const { bookObj } = props;
  const { price, description, title, imageUrl } = bookObj;
  return (
    <li className="li-data">
      <Link className="link-data">
        <article className="card">
          <img src={imageUrl} className="book-img" alt="book_imgs" />
          <div className="card-text">
            <h1>{title}</h1>
            <h3>$ {price}</h3>
            <div>
              <FaStar className="star" />
              <FaStar className="star" />
              <FaStar className="star" />
              <FaStar className="star" />
              <FaRegStarHalfStroke className="star" />
            </div>
            <p className="card-para">{description}</p>
            <button className="add-to-cart-btn">Add to Cart</button>
            <span className="icons-cont">
              <span className="icons-bg">
                <MdOutlineFavoriteBorder className="icon" />
              </span>
              <span className="icons-bg">
                <MdOutlineShuffle className="icon" />
              </span>
              <span className="icons-bg">
                <FaRegEye className="icon" />
              </span>
            </span>
          </div>
        </article>
      </Link>
    </li>
  );
};

export default BookItem;
