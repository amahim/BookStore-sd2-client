import { Link } from "react-router-dom";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle, BiShow } from "react-icons/bi";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";
import { useState } from "react";
import BookModal from "./BookModal";

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-4 sm:p-6 relative border border-gray-200">
      {/* Year Badge */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-pink-400 to-red-400 text-white rounded-lg shadow-md font-bold text-xs sm:text-sm">
        {book.publishYear}
      </div>

      {/* Book ID */}
      <div className="text-xs text-gray-400 mb-3 sm:mb-4 truncate pr-16 sm:pr-20">
        ID: {book._id}
      </div>

      {/* Book Title */}
      <div className="flex items-start gap-x-2 sm:gap-x-3 mb-2 sm:mb-3">
        <PiBookOpenTextLight className="text-pink-400 text-2xl sm:text-3xl mt-1 flex-shrink-0" />
        <h2 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-2">
          {book.title}
        </h2>
      </div>

      {/* Author */}
      <div className="flex items-center gap-x-2 sm:gap-x-3 mb-4 sm:mb-6">
        <BiUserCircle className="text-pink-400 text-2xl sm:text-3xl flex-shrink-0" />
        <h3 className="text-sm sm:text-md text-gray-600 font-medium truncate">
          {book.author}
        </h3>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-around items-center gap-x-1 sm:gap-x-2 pt-3 sm:pt-4 border-t border-gray-200">
        <button
          className="p-1.5 sm:p-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-all duration-200 group"
          onClick={() => setShowModal(true)}
          title="Quick View"
        >
          <BiShow className="text-xl sm:text-2xl text-blue-600 group-hover:scale-110 transition-transform" />
        </button>
        <Link to={`/books/details/${book._id}`}>
          <button
            className="p-1.5 sm:p-2 bg-green-100 hover:bg-green-200 rounded-lg transition-all duration-200 group"
            title="Details"
          >
            <BsInfoCircle className="text-xl sm:text-2xl text-green-600 group-hover:scale-110 transition-transform" />
          </button>
        </Link>
        <Link to={`/books/edit/${book._id}`}>
          <button
            className="p-1.5 sm:p-2 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-all duration-200 group"
            title="Edit"
          >
            <AiOutlineEdit className="text-xl sm:text-2xl text-yellow-600 group-hover:scale-110 transition-transform" />
          </button>
        </Link>
        <Link to={`/books/delete/${book._id}`}>
          <button
            className="p-1.5 sm:p-2 bg-red-100 hover:bg-red-200 rounded-lg transition-all duration-200 group"
            title="Delete"
          >
            <MdOutlineDelete className="text-xl sm:text-2xl text-red-600 group-hover:scale-110 transition-transform" />
          </button>
        </Link>
      </div>

      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
