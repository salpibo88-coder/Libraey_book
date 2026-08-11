// import React, { useState } from 'react';
// import { Search, BookOpen, User, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

// // Define the Book interface
// interface Book {
//   id: number;
//   title: string;
//   author: string;
//   category: string;
//   publishedYear: number;
//   available: boolean;
//   coverImage: string;
// }

// // Sample initial data
// const initialBooks: Book[] = [
//   {
//     id: 1,
//     title: 'The Pragmatic Programmer',
//     author: 'Andrew Hunt & David Thomas',
//     category: 'Technology',
//     publishedYear: 1999,
//     available: true,
//     coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80',
//   },
//   {
//     id: 2,
//     title: 'Clean Code',
//     author: 'Robert C. Martin',
//     category: 'Technology',
//     publishedYear: 2008,
//     available: false,
//     coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
//   },
//   {
//     id: 3,
//     title: 'To Kill a Mockingbird',
//     author: 'Harper Lee',
//     category: 'Fiction',
//     publishedYear: 1960,
//     available: true,
//     coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80',
//   },
//   {
//     id: 4,
//     title: 'Sapiens: A Brief History of Humankind',
//     author: 'Yuval Noah Harari',
//     category: 'History',
//     publishedYear: 2011,
//     available: true,
//     coverImage: 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=400&q=80',
//   },
// ];

// export const LibraryCatalog: React.FC = () => {
//   const [books, setBooks] = useState<Book[]>(initialBooks);
//   const [searchTerm, setSearchTerm] = useState<string>('');
//   const [selectedCategory, setSelectedCategory] = useState<string>('All');

//   // Extract unique categories for filter options
//   const categories = ['All', ...Array.from(new Set(initialBooks.map((b) => b.category)))];

//   // Toggle book availability (simulate borrowing/returning)
//   const handleToggleBorrow = (id: number) => {
//     setBooks((prevBooks) =>
//       prevBooks.map((book) =>
//         book.id === id ? { ...book, available: !book.available } : book
//       )
//     );
//   };

//   // Filter books based on search term and category
//   const filteredBooks = books.filter((book) => {
//     const matchesSearch =
//       book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       book.author.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 md:p-10">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
//               <BookOpen className="text-blue-600" /> Community Library Catalog
//             </h1>
//             <p className="text-gray-500 mt-1">Explore, search, and borrow available books.</p>
//           </div>

//           {/* Search Bar */}
//           <div className="relative w-full md:w-72">
//             <Search className="absolute left-3 top-3 text-gray-400" size={20} />
//             <input
//               type="text"
//               placeholder="Search title or author..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//             />
//           </div>
//         </div>

//         {/* Category Filter Pills */}
//         <div className="flex flex-wrap gap-2 mb-8">
//           {categories.map((category) => (
//             <button
//               key={category}
//               onClick={() => setSelectedCategory(category)}
//               className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
//                 selectedCategory === category
//                   ? 'bg-blue-600 text-white'
//                   : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Books Grid */}
//         {filteredBooks.length === 0 ? (
//           <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
//             <p className="text-gray-500 text-lg">No books found matching your criteria.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {filteredBooks.map((book) => (
//               <div
//                 key={book.id}
//                 className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
//               >
//                 <div>
//                   <div className="h-48 overflow-hidden relative bg-gray-100">
//                     <img
//                       src={book.coverImage}
//                       alt={book.title}
//                       className="w-full h-full object-cover"
//                     />
//                     <span className="absolute top-3 right-3 px-2.5 py-1 text-xs font-semibold rounded-full bg-white/90 backdrop-blur-sm text-gray-800 shadow-sm">
//                       {book.category}
//                     </span>
//                   </div>

//                   <div className="p-5">
//                     <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{book.title}</h3>
//                     <p className="text-sm text-gray-600 flex items-center gap-1.5 mt-1">
//                       <User size={14} /> {book.author}
//                     </p>
//                     <p className="text-xs text-gray-400 flex items-center gap-1.5 mt-1">
//                       <Calendar size={14} /> Published: {book.publishedYear}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="p-5 pt-0 flex items-center justify-between mt-4">
//                   {book.available ? (
//                     <span className="flex items-center gap-1 text-xs font-medium text-green-600">
//                       <CheckCircle size={14} /> Available
//                     </span>
//                   ) : (
//                     <span className="flex items-center gap-1 text-xs font-medium text-red-600">
//                       <AlertCircle size={14} /> Checked Out
//                     </span>
//                   )}

//                   <button
//                     onClick={() => handleToggleBorrow(book.id)}
//                     className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
//                       book.available
//                         ? 'bg-blue-600 text-white hover:bg-blue-700'
//                         : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                     }`}
//                   >
//                     {book.available ? 'Borrow' : 'Return'}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LibraryCatalog;