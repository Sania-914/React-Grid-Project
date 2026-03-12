import { Virtuoso } from "react-virtuoso";
import Header from "./Header";
import Row from "./Row";

export default function DataGrid({ data, onSort }) {

  return (

    <div className="bg-gray-100 rounded-lg shadow border overflow-hidden">

      <Header onSort={onSort} />

      <Virtuoso
        style={{ height: 500 }}
        totalCount={data.length}
        itemContent={(index) => <Row row={data[index]} />}
      />

    </div>

  );

}