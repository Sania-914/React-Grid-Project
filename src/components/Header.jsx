export default function Header({ onSort }) {

  return (

    <div className="grid grid-cols-4 bg-gray-200 px-4 py-3 font-semibold text-gray-700 sticky top-0">

      <div
        className="cursor-pointer hover:text-blue-600"
        onClick={() => onSort("id")}
      >
        ID
      </div>

      <div
        className="cursor-pointer hover:text-blue-600"
        onClick={() => onSort("name")}
      >
        Name
      </div>

      <div
        className="cursor-pointer hover:text-blue-600"
        onClick={() => onSort("email")}
      >
        Email
      </div>

      <div
        className="cursor-pointer hover:text-blue-600"
        onClick={() => onSort("age")}
      >
        Age
      </div>

    </div>

  );
}