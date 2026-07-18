const express = require("express");

const router = express.Router();

const {
  addCart,
  removeCart,
  viewCart,
} = require("../controllers/cartController");

router.post("/addcart", addCart);

router.post("/removecart", removeCart);

router.get("/",  viewCart);

module.exports = router;