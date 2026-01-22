const Property = require('../models/Property');
const User = require('../models/User');
const mongoose = require('mongoose');

exports.createProperty = async (req, res) => {
  try {
    const property = await Property.create({
      ...req.body,
      owner: req.user._id,
      status: 'draft'
    });
    res.status(201).json({ success: true, data: property });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProperties = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, status } = req.query;
    let query = { deletedAt: null };

    if (location) query.location = new RegExp(location, 'i');
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    // Default to published for regular users, admin/owner can see theirs
    if (status === 'all' && (req.user?.role === 'Admin' || req.user?.role === 'Property Owner')) {
      // Don't filter by status
    } else if (status) {
      query.status = status;
    } else {
      query.status = 'published';
    }

    const properties = await Property.find(query).populate('owner', 'email');
    res.status(200).json({ success: true, count: properties.length, data: properties });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('owner', 'email');
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.status(200).json({ success: true, data: property });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    // Only owner can edit, and only if it's draft
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (property.status !== 'draft' && req.user.role !== 'Admin') {
      return res.status(400).json({ message: 'Only draft properties can be edited' });
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: property });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.publishProperty = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const property = await Property.findById(req.params.id).session(session);
    if (!property) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.owner.toString() !== req.user._id.toString()) {
      await session.abortTransaction();
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (property.images.length === 0) {
      await session.abortTransaction();
      return res.status(400).json({ message: 'At least one image is required to publish' });
    }

    property.status = 'published';
    await property.save({ session });

    await session.commitTransaction();
    res.status(200).json({ success: true, data: property });
  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    session.endSession();
  }
};

exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    // Admin or Owner can delete
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    property.deletedAt = Date.now();
    await property.save();

    res.status(200).json({ success: true, message: 'Property archived' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSystemMetrics = async (req, res) => {
  try {
    const totalProperties = await Property.countDocuments();
    const publishedProperties = await Property.countDocuments({ status: 'published' });
    const totalUsers = await User.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalProperties,
        publishedProperties,
        totalUsers
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
