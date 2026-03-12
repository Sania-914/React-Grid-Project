import { useMemo } from "react";
import DataGrid from "./components/DataGrid";
import { generateData } from "./utils/generateData";
import useVirtualData from "./hooks/useVirtualData";

function App() {

  const rawData = useMemo(() => generateData(100000), []);

  const {
    data,
    search,
    setSearch,
    sortData
  } = useVirtualData(rawData);

  return (

    <div className="min-h-screen bg-gray-100 p-4">

      <h1 className="text-3xl font-bold mb-6">
        High Performance Data Grid
      </h1>

      <input
        type="text"
        placeholder="Search name or email..."
        className="mb-4 p-2 border rounded w-full max-w-md"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <DataGrid
        data={data}
        onSort={sortData}
      />

    </div>

  );

}

export default App;