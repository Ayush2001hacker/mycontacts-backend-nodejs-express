const express = require("express");
const {
  getContacts,
  getContactbyId,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
const validateTokenHandler = require("../middleware/validateTokenHandler");
const router = express.Router();
router.use(validateTokenHandler);
router.route("/").get(getContacts).post(createContact);

router
  .route("/:id")
  .get(getContactbyId)
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;
