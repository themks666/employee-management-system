import UserModel from "../models/user.schema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const login = async function (req, res) {
	const { email, password } = req.body;
	try {
	
		console.log(email, password);
		const user = await UserModel.findOne({ email });
		if (!user) {
			return res
				.status(404)
				.json({ success: false, message: "The username doesn't exist" });
		}
		const isPasswordMatch = await bcrypt.compare(password, user.password);
		if (!isPasswordMatch) {
			return res
				.status(401)
				.json({ success: false, message: "Invalid credientials" });
		}
		const token = await jwt.sign(
			{ id: user._id, role: user.role },
			process.env.SECRET_KEY,
			{
				expiresIn: "7d",
			}
		);
		const userWithoutPassword = { ...user._doc, password: null}
		// res.cookie("token", token, {maxAge: "7d", sameite})
		res.status(200).json({
    success: true,
    message: "Successfully logged in",
    user: userWithoutPassword, // Include user data
});
	} catch (error) {
		console.log(error);
		
		return res
			.status(500)
			.json({ success: false, message: " Internal server error " });
	}
};



export const register = async function (req, res) {
	const { email, password, username, profileImage } = req.body;
	try {
		const user = await UserModel.findOne({ email });
		if (user) {
			return res
				.status(401)
				.json({ success: false, message: "The username already exist" });
		}
		const hashedPassword = await bcrypt.hash(password, 10)
		const registerUser = await UserModel({ email, password: hashedPassword, username, profileImage})
		await registerUser.save()
		res.status(200).json({
			success: true,
			message: "Successfully registered successfully",
		});
	} catch (error) {
		return res
			.status(500)
			.json({ success: false, message: " Internal server error " });
	}
};
