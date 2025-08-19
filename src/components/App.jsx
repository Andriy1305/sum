import "./App.css";
import Product from "./Product.jsx";
import BookList from "./BookList.jsx";
import favBooks from "../favBooks.jsx";
import Card from "./Card.jsx";

export default function App() {
  return (
    <div>
      <h1>Best selling</h1>

      <Product
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?dpr=2&h=480&w=640"
        price={10.99}
      />
      <BookList books={favBooks} />
      <Card>Text between opening and closing tag</Card>
    </div>
  );
}
