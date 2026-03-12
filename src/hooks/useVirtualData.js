import { useEffect, useMemo, useState } from "react";

export default function useVirtualData(rawData) {

  const [search, setSearch] = useState("");
  const [sortedData, setSortedData] = useState(rawData);
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  const filteredData = useMemo(() => {

    if (!search) return sortedData;

    return sortedData.filter(
      (row) =>
        row.name.toLowerCase().includes(search.toLowerCase()) ||
        row.email.toLowerCase().includes(search.toLowerCase())
    );

  }, [search, sortedData]);

  const sortData = (field) => {

    const direction =
      sortField === field && sortDir === "asc" ? "desc" : "asc";

    setSortField(field);
    setSortDir(direction);

    const worker = new Worker(
      new URL("../workers/sortWorker.js", import.meta.url)
    );

    worker.postMessage({
      data: filteredData,
      field,
      direction,
    });

    worker.onmessage = (e) => {
      setSortedData(e.data);
      worker.terminate();
    };

  };

  useEffect(() => {
    setSortedData(rawData);
  }, [rawData]);

  return {
    data: filteredData,
    search,
    setSearch,
    sortData,
  };

}