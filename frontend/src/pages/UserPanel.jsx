import { useSelector } from "react-redux";

const UserPanel = () => {
  const user = useSelector((state) => state.auth.user);
  return <div>{user.email}</div>;
};

export default UserPanel;
