import mongoose from "mongoose";
const connect = async function() {
  try {
    	await mongoose.connect(process.env.DATABASE_URL);
			console.log("successfullly connected to the database");
  } catch (error) {
    console.log(error);
    
  }

  
};
export default connect;
