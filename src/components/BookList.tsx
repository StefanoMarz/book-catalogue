import BookCard from "./BookCard";
import type { Book } from "../models/book";

interface BookListProps {
  books: Book[];
  favourites: number[];
  onToggleFavourite: (id: number) => void;
}

const BookList = ({ books, favourites, onToggleFavourite }: BookListProps) => {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          {...book}
          isFavourite={favourites.includes(book.id)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  );
};

export default BookList;
