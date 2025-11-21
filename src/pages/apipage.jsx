import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Apipage = () => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoader(true);
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setData(res.data))
      .catch((error) => setError(error))
      .finally(() => setLoader(false));
  }, []);

  if (loader) return <h1>Loadinggggggg.....</h1>;
  if (error) return <h2>erorr bervotiku kormayabsanmi ??!!..</h2>;

  return (
    <div className="p-4 grid grid-cols-4 gap-5 pt-30">
      {data.map((user) => (
        <Link
          to={`/user/${user.id}`}
          key={user.id}
          className="p-6 bg-blue-300 p-15 rounded-2xl duration-300 hover:scale-105 hover:text-white cursor-pointer"
        >
          <h1>{user.name}</h1>
          <h1>{user.username}</h1>
          <h1>{user.email}</h1>
          <h1>{user.id}</h1>
        </Link>
      ))}
    </div>
  );
};

export default Apipage;
