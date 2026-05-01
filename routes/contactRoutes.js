const express = require("express");
const router = express.Router();
const {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
//Get a contact
router.route("/").get(getContacts);
//Get a contact by id
router.route("/:id").get(getContacts);
//Post a contact
router.route("/").post(createContact);
//Update a contact
router.route("/:id").put(updateContact);
//delete a contact
router.route("/:id").delete(deleteContact);
module.exports = router;
