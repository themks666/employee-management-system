import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { loginUser } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
const Login = () => {
	const navigate = useNavigate()
	const dispatch = useDispatch();
	const [userData, setUserData] = useState({
		email: "",
		password: "",
	});
	const handleChange = (e) => {
		const { name, value } = e.target;
		setUserData((p) => {
			return {
				...p,
				[name]: value,
			};
		});
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const response = await axios.post(
				"http://localhost:3000/api/auth/login",
				userData
			);
			if (response.data.success) {
				dispatch(loginUser(response.data));
				if (response.data.user.role == "admin") {
					navigate("/admin-panel")
				}else{
					navigate("/user-dashboard")
				}
			}
		} catch (error) {
			console.log(error);
		}
	};
	return (
		<div className="flex justify-center items-center h-screen">
			<form
				className="p-8 max-w-sm bg-gray-200 rounded-xl "
				onSubmit={handleSubmit}>
				<h1 className="text-3xl font-bold text-center mb-10">Register</h1>
				<div className="my-4 flex flex-col gap-3">
					<label
						htmlFor=""
						className="text-xl ">
						Email
					</label>
					<input
						type="email"
						onChange={handleChange}
						value={userData.email}
						name="email"
						autoComplete="username"
						className="bg-gray-300 p-3 text-xl rounded-lg focus:outline-0 focus:bg-gray-400"
						placeholder="Enter your Email"
					/>
				</div>
				<div className="my-4 flex flex-col gap-3">
					<label
						htmlFor=""
						className="text-xl ">
						Password
					</label>
					<input
						type="password"
						onChange={handleChange}
						value={userData.password}
						name="password"
						autoComplete="current-password"
						className="bg-gray-300 p-3 text-lg rounded-lg focus:outline-0 focus:bg-gray-400"
						placeholder="Enter your Password"
					/>
				</div>
				<div className="flex flex-col gap-3">
					<input
						type="submit"
						value="Submit"
						className="bg-blue-500 p-3 text-xl font-semibold text-white rounded-lg focus:outline-0 hover:bg-blue-900"
					/>
					<input
						type="button"
						value="Cancel"
						className="bg-rose-600 p-3 text-xl font-semibold text-white rounded-lg hover:bg-rose-900"
					/>
				</div>
			</form>
		</div>
	);
};

export default Login;
