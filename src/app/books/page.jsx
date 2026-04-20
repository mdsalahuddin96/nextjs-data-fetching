import BookCard from '@/components/BookCard';
import React from 'react';
const getBooks=async()=>{
    const res=await fetch('http://localhost:4000/books',{next:{revalidate:5}})
    if(!res.ok){
        throw new Error('Failed to fetch products')
    }
    return res.json();
}
const BooksPage =async () => {
    const books=await getBooks()

    return (
        <div className='grid grid-cols-3 gap-4'>
            {books.map(book=><BookCard key={book.id} book={book}></BookCard>)}
        </div>
    );
};

export default BooksPage;