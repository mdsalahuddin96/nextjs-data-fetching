
export const generateStaticParams=async()=>{
    const res=await fetch('http://localhost:4000/books')
    const books=await res.json()
    return books.map((book)=>({bookId:book.id}))
}
const BookDetails = async ({ params }) => {
  const { bookId } = await params;
  const res = await fetch(`http://localhost:4000/books/${bookId}`);
  const book = await res.json();
  return (
    <div className="card bg-base-100 card-xl border border-gray-300  shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{book.title}</h2>

        <p>Author: {book.author}</p>
        <p>Genre: {book.genre}</p>
        <p>Rating: {book.rating}</p>
        <p>Published Year: {book.published_year}</p>
        <p>{book.summary}</p>
        
        <div className="justify-end card-actions">
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
