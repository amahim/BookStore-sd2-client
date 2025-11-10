import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://book-store-sd2-server.vercel.app/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <BackButton />

        <div className="mt-6 sm:mt-8 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
            Book Details
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            View complete book information
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center my-8">
            <Spinner />
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 break-words">
                    {book.title}
                  </h2>
                  <p className="text-blue-100 text-sm sm:text-base lg:text-lg">
                    by {book.author}
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-lg flex-shrink-0">
                  <p className="text-white text-xs sm:text-sm font-semibold">
                    Published
                  </p>
                  <p className="text-white text-xl sm:text-2xl font-bold">
                    {book.publishYear}
                  </p>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
              {/* Book ID */}
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-1">
                  Book ID
                </p>
                <p className="text-xs sm:text-sm text-gray-800 font-mono break-all">
                  {book._id}
                </p>
              </div>

              {/* Grid Layout for Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Title Card */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 sm:p-6 border border-blue-200">
                  <p className="text-xs sm:text-sm font-semibold text-blue-600 uppercase mb-2">
                    Title
                  </p>
                  <p className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 break-words">
                    {book.title}
                  </p>
                </div>

                {/* Author Card */}
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 sm:p-6 border border-purple-200">
                  <p className="text-xs sm:text-sm font-semibold text-purple-600 uppercase mb-2">
                    Author
                  </p>
                  <p className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 break-words">
                    {book.author}
                  </p>
                </div>

                {/* Publish Year Card */}
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-4 sm:p-6 border border-pink-200">
                  <p className="text-xs sm:text-sm font-semibold text-pink-600 uppercase mb-2">
                    Publish Year
                  </p>
                  <p className="text-base sm:text-lg lg:text-xl font-bold text-gray-800">
                    {book.publishYear}
                  </p>
                </div>

                {/* Created At Card */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 sm:p-6 border border-green-200">
                  <p className="text-xs sm:text-sm font-semibold text-green-600 uppercase mb-2">
                    Created At
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700">
                    {new Date(book.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Last Updated */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-4 sm:p-6 border border-orange-200">
                <p className="text-xs sm:text-sm font-semibold text-orange-600 uppercase mb-2">
                  Last Updated
                </p>
                <p className="text-xs sm:text-sm text-gray-700">
                  {new Date(book.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowBook;
