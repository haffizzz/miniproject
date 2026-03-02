import cloudinary from "../config/cloudinary.js";
import Request from "../models/newrequest.js";

export const createrequest = async (req, res) => {
  try {
    const { phone, phonemodel, issue, description } = req.body;
    const { userId } = req.params;

    console.log("FILE:", req.file); // debug

    let imageUrl = null;

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "mobilo" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        stream.end(req.file.buffer);
      });

      imageUrl = result.secure_url;
    }

    const newRequest = await Request.create({
      phone,
      phonemodel,
      issue,
      description,
      userId:userId,
      image: imageUrl,
      status: "pending",
      cost: null
    });

    res.json({ message: "Request created successfully", newRequest });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const viewrequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate({ 
        path: "userId",
        select: "name email phone",
      });

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const updateCost = async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);

    const { cost, status } = req.body;

    const updated = await Request.findByIdAndUpdate(
      req.params.id,
      {
        ...(cost !== undefined && cost !== "" && { cost: Number(cost) }),
        ...(status && { status }),
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};