const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
const errorhandler = require("../middleware/errorHandler");

//@desc Get all contacts
//@route GET /api/contacts
//@access Private

const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({ user_id: req.user.id });
  res.status(200).json(contacts);
});

//@desc Create a contact
//@route POST /api/contacts
//@access Private

const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    return errorhandler(new Error("All fields are mandatory"), req, res);
  }
  const contact = await Contact.create({
    name,
    email,
    phone,
    user_id: req.user.id,
  });
  res.status(201).json(contact);
});

//@desc Get a single contact
//@route GET /api/contacts/:id
//@access Private

const getContactbyId = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    return errorhandler(new Error("Contact not found"), req, res);
  }
  res.status(200).json(contact);
});

//@desc Update a contact
//@route PUT /api/contacts/:id
//@access Private

const updateContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    return errorhandler(new Error("Contact not found"), req, res);
  }
  if (contact.user_id.toString() !== req.user.id) {
    res.status(403);
    return errorhandler(
      new Error("User cannot update other user's contact"),
      req,
      res,
    );
  }
  const updatedContact = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );
  res.status(200).json(updatedContact);
});

//@desc Delete a contact
//@route DELETE /api/contacts/:id
//@access Private

const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    return errorhandler(new Error("Contact not found"), req, res);
  }
  await Contact.deleteOne();
  res.status(200).json({ message: `Deleted contact ${req.params.id}` });
});

module.exports = {
  getContacts,
  createContact,
  getContactbyId,
  updateContact,
  deleteContact,
};
