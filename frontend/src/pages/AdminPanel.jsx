import React from "react";
import { useSelector } from "react-redux";

const AdminPanel = () => {
  const user = useSelector(()=> state.auth.user)
  return <div>{user.email}</div>;
};

export default AdminPanel;
