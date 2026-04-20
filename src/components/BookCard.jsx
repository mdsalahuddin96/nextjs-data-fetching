import Link from "next/link";
import React from "react";

const BookCard = ({ book }) => {
  return (
    <div className="card bg-base-100 card-xl border border-gray-300  shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{book.title}</h2>

        <p>Author: {book.author}</p>
        <p>{book.summary}</p>
        <div className="justify-end card-actions">
          <Link href={`/books/${book.id}`}>
            <button className="btn btn-primary">Show Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
