import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Deatailme = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setLoader(true);
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data))
      .finally(() => setLoader(false));
  }, [id]);

  if (loader) return <h1>Loading bovotikuu...!!!!???</h1>;
  if (!user) return <h1>UserTopilmadi</h1>;

  return (
    <div className="pt-50">
      <Header />
      <div className="flex p-4 justify-center items-center">
        <div className="p-6 bg-blue-300 p-15 rounded-2xl duration-300 hover:scale-105 hover:text-white cursor-pointer">
          <h1>{user.id}</h1>
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Deatailme;
