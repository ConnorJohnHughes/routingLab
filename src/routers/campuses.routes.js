import { Router } from "express";
import { campuses, info } from "../controllers/campusesController.js";
import * as ctl from "../controllers/campusesController.js"

const router = Router();

router.get("/", (req, res) => {
    res.json({
        campuses
    });
});

// router.get("/", (req, res) => {
//     res.render("default", {
//         title: "MVC Starter App",
//         subtitle: "Express + EJS + Static Assets"
//     });
// });


router.get(["/about", "/info"] , (req, res) =>{
    return res.status(200).json({
    info
    })
});

router.get(["/campuses", "/locations"] , (req, res) =>{
    return res.status(200).json({
        campuses 
    });
});

router.get( "/search", ctl.search)

router.get("/:id", ctl.campusID , (req, res) => {
    
    res.status(200).json({
        campusID
    })
});


export default router;