//@desc get all contacts
//@route GET /api/contacts

const getContacts = (req, res) => {
  res.status(200).json({ message: "Get all contacts" });
};
//@desc get coontact bu id
//@route GET /api/contacts/:id
const getContact = (req, res) => {
  res.status(200).json({ message: `Get contact for ${req.params.id}` });
};
//@desc create a contact
//@route POST /api/contacts
const createContact = (req, res) => {
  console.log("The request body is:", req.body);
  res.status(201).json({ message: " Create a new contact" });
};

//@desc update contact by id
//@route PUT /api/contacts/:id
const updateContact = (req, res) => {
  res.status(200).json({ message: `Update a contact for ${req.params.id}` });
};

//@desc delete contact by id
//@route DELETE /api/contacts/:id
const deleteContact = (req, res) => {
  res.status(200).json({ message: `Delete  contact for ${req.params.id}` });
};
module.exports = {
  getContacts,
  getContacts,
  createContact,
  updateContact,
  deleteContact,
};
