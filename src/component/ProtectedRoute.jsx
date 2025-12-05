import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "./loader";
import { useDispatch, useSelector } from "react-redux";
import { checkUser } from "../features/authAction";

export default function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, IsLogin } = useSelector((state) => state.auth);

  // Run checkUser only once on mount
  useEffect(() => {
    dispatch(checkUser());
  }, [dispatch]);

  // Redirect only AFTER loading finishes
  useEffect(() => {
    if (!loading && !IsLogin) {
      navigate("/login");
    }
  }, [loading, IsLogin, navigate]);

  // While checking token, show Loader
  if (loading) {
    return <Loader />;
  }

  return children;
}
