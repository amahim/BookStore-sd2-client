import { AiOutlineClose } from "react-icons/ai";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle } from "react-icons/bi";

const BookModal = ({ book, onClose }) => {
  return (
    <div
      className="fixed bg-black bg-opacity-70 top-0 left-0 right-0 bottom-0 z-50 flex justify-center items-center p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-y-auto animate-fadeIn"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 sm:p-6 relative">
          <button
            className="absolute right-3 top-3 sm:right-4 sm:top-4 p-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full transition-all duration-200"
            onClick={onClose}
          >
            <AiOutlineClose className="text-xl sm:text-2xl text-white" />
          </button>
          <div className="flex items-center gap-3 sm:gap-4 pr-12">
            <div className="p-2 sm:p-3 bg-white bg-opacity-20 rounded-lg flex-shrink-0">
              <PiBookOpenTextLight className="text-3xl sm:text-4xl text-white" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-2xl font-bold text-white mb-1 truncate">
                {book.title}
              </h2>
              <div className="flex items-center gap-2 text-white text-opacity-90">
                <BiUserCircle className="text-lg sm:text-xl flex-shrink-0" />
                <span className="font-medium text-sm sm:text-base truncate">
                  {book.author}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content - Grid Layout */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Year Badge */}
            <div className="md:col-span-2">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-pink-400 to-red-400 text-white rounded-lg font-bold shadow-md text-sm sm:text-base">
                Published: {book.publishYear}
              </div>
            </div>

            {/* Book ID */}
            <div className="md:col-span-2 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 font-semibold uppercase mb-1">
                Book ID
              </p>
              <p className="text-xs sm:text-sm text-gray-700 font-mono break-all">
                {book._id}
              </p>
            </div>

            {/* Description Section */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-gray-800">
                Anything You want to show
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni
                quia voluptatum sint. Nisi impedit libero eveniet cum vitae qui
                expedita necessitatibus assumenda laboriosam, facilis iste
                cumque a pariatur nesciunt cupiditate voluptas? Quis atque earum
                voluptate dolor nisi dolorum est? Deserunt placeat cumque quo
                dicta architecto, dolore vitae voluptate sequi repellat!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
