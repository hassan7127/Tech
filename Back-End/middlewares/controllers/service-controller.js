const Service = require("../models/service-model");
const cloudinary = require("../config/cloudinary");

// CREATE SERVICE
const createService = async (req, res) => {
  try {
    const { service, description, price, provider, image } = req.body;

    let imageUrl = "";

    // Upload image to Cloudinary
    if (image) {
      const uploaded = await cloudinary.uploader.upload(image, {
        folder: "services",
      });

      imageUrl = uploaded.secure_url;
    }

    // Create service
    const newService = await Service.create({
      service,
      description,
      price,
      provider,
      image: imageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      service: newService,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// GET ALL SERVICES FOR ADMIN
const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      services,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// GET SERVICES FOR USERS
const getPublicServices = async (req, res) => {
  try {
    const services = await Service.find();

    res.status(200).json({
      success: true,
      services,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// DELETE SERVICE
const deleteService = async (req, res) => {
  try {
    const deletedService = await Service.findByIdAndDelete(req.params.id);

    if (!deletedService) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// UPDATE SERVICE
const updateService = async (req, res) => {
  try {
    const { service, description, price, provider, image } = req.body;

    let updateData = {
      service,
      description,
      price,
      provider,
    };

    // Upload new image if exists
    if (image) {
      const uploaded = await cloudinary.uploader.upload(image, {
        folder: "services",
      });

      updateData.image = uploaded.secure_url;
    }

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
      }
    );

    if (!updatedService) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service updated successfully",
      service: updatedService,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createService,
  getAllServices,
  getPublicServices,
  deleteService,
  updateService,
};