import express from express;
import Requirement from "../models/Requirement";
const router = express.Router()



router.post("/api/requirements", async(req, res) => {
    try {
        console.log("BODY:", req.body);

        const data = await Requirement.create(req.body);


        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});
export default router;