import { useEffect, useState } from "react";
import { fetchMetalPrice } from "../services/api";

const useMetalData = (metalName) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await fetchMetalPrice(metalName);
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: getData,
  };
};

export default useMetalData;