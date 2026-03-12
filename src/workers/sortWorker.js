self.onmessage = function (e) {

  const { data, field, direction } = e.data;

  const sorted = [...data].sort((a, b) => {

    if (direction === "asc") {
      return a[field] > b[field] ? 1 : -1;
    } else {
      return a[field] < b[field] ? 1 : -1;
    }

  });

  self.postMessage(sorted);

};