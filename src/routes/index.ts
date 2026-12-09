import { Router } from "express";

const router = Router();

router.route("/").get((req, res) => {
  res.json("Desde el router");
});

export default router;
