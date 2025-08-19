const BookList = ({ books }) => {
  return (
    <ul>
      {books.map((book, index) => (
        <li key={index}>
          {book.name}={book.second}
        </li>
      ))}
    </ul>
  );
};

export default BookList;
