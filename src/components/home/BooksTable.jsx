import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineAddBox, MdOutlineDelete } from "react-icons/md";

const BooksTable = ({ books }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                No
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider max-md:hidden">
                Author
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider max-md:hidden">
                Publish Year
              </th>
              <th className="px-6 py-4 text-center text-sm font-bold uppercase tracking-wider">
                Operations
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {books.map((book, index) => (
              <tr
                key={book._id}
                className="hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 font-semibold">
                  {book.title}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 max-md:hidden">
                  {book.author}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 max-md:hidden">
                  {book.publishYear}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex justify-center gap-x-3">
                    <Link to={`/books/details/${book._id}`}>
                      <button className="p-2 bg-green-100 hover:bg-green-200 rounded-lg transition-all duration-200 group">
                        <BsInfoCircle className="text-xl text-green-600 group-hover:scale-110 transition-transform" />
                      </button>
                    </Link>
                    <Link to={`/books/edit/${book._id}`}>
                      <button className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-all duration-200 group">
                        <AiOutlineEdit className="text-xl text-yellow-600 group-hover:scale-110 transition-transform" />
                      </button>
                    </Link>
                    <Link to={`/books/delete/${book._id}`}>
                      <button className="p-2 bg-red-100 hover:bg-red-200 rounded-lg transition-all duration-200 group">
                        <MdOutlineDelete className="text-xl text-red-600 group-hover:scale-110 transition-transform" />
                      </button>
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BooksTable;
