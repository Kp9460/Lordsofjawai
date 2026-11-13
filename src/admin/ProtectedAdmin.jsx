import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { requestJson } from "../config/api";
import "./ProtectedAdmin.css";

const ProtectedAdmin = () => {
  const token = sessionStorage.getItem("adminToken");
  const [status, setStatus] = useState(token ? "checking" : "signed-out");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!token) {
      setStatus("signed-out");
      return;
    }

    let isCurrent = true;
    setStatus("checking");
    setError("");

    requestJson("/api/admin/profile", {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    })
      .then(({ response }) => {
        if (!isCurrent) return;

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("adminToken");
          sessionStorage.removeItem("admin");
          setStatus("signed-out");
          return;
        }

        if (!response.ok) {
          throw new Error("Admin session verify nahi hua. Backend status check karke retry karein.");
        }

        setStatus("authorized");
      })
      .catch((requestError) => {
        if (!isCurrent) return;
        setError(requestError.message || "Admin API se connect nahi ho pa raha.");
        setStatus("error");
      });

    return () => {
      isCurrent = false;
    };
  }, [token, retryCount]);

  if (status === "signed-out") {
    return <Navigate to="/admin/login" replace />;
  }

  if (status === "checking") {
    return <p className="admin-auth-status">Admin session check ho raha hai…</p>;
  }

  if (status === "error") {
    return (
      <div className="admin-auth-status" role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
          Retry
        </button>
        <button
          type="button"
          onClick={() => {
            sessionStorage.removeItem("adminToken");
            sessionStorage.removeItem("admin");
            setStatus("signed-out");
          }}
        >
          Sign in again
        </button>
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedAdmin;
