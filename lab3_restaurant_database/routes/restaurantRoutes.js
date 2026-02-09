const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

router.get("/", async (req, res) => {

    if (req.query.sortBy) {
        const order = req.query.sortBy === "DESC" ? -1 : 1;

        const sorted = await Restaurant.find({})
            .select("restaurant_id cuisine name city")
            .sort({ restaurant_id: order });

        return res.json(sorted);
    }

    const all = await Restaurant.find({});
    res.json(all);
});

router.get("/cuisine/:cuisine", async (req, res) => {

    const data = await Restaurant.find({
        cuisine: req.params.cuisine
    });

    res.json(data);
});

router.get("/Delicatessen", async (req, res) => {

    const data = await Restaurant.find({
        cuisine: "Delicatessen",
        city: { $ne: "Brooklyn" }
    })
        .select("cuisine name city -_id")
        .sort({ name: 1 });

    res.json(data);
});

module.exports = router;