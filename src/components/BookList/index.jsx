import BookItem from "../BookItem";
import Header from "../Header";
import "./index.css";
import { useState, useEffect } from "react";
import { Oval } from "react-loader-spinner";
import { IoIosSearch } from "react-icons/io";

const BookList = () => {
  const [bookList, setBookList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userInput, setUserInput] = useState("");

  useEffect(() => {
    const getBookList = async () => {
      setIsLoading(true);
      const apiUrl = "https://www.jsonkeeper.com/b/O5GQY";
      const response = await fetch(apiUrl);
      const fetchedData = await response.json();
      setBookList(fetchedData);
      setIsLoading(false);
    };
    getBookList();
  }, []);

  const onChangeSearchInput = (event) => {
    setUserInput(event.target.value);
  };

  const renderLoadingView = () => {
    return (
      <div
        style={{
          display: "flex",
          height: "100vh",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Oval color="#CC7F3B" secondaryColor="#DDD06A" />
      </div>
    );
  };

  const renderBookView = () => {
    return (
      <ul className="book-list">
        {searchBooks.map((eachobj) => (
          <BookItem key={eachobj.uniqueId} bookObj={eachobj} />
        ))}
      </ul>
    );
  };

  const searchBooks = bookList.filter((eachobj) => {
    return eachobj.title.toLowerCase().includes(userInput.toLowerCase());
  });

  return (
    <div>
      <Header />
      <div className="search-input-cont">
        <input
          type="search"
          placeholder="Search Books"
          className="search-input"
          value={userInput}
          onChange={onChangeSearchInput}
        />
        <button className="search-btn">
          <IoIosSearch className="search-icon" />
        </button>
      </div>
      {isLoading ? renderLoadingView() : renderBookView()}
    </div>
  );
};

export default BookList;
