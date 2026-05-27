import exxpress from "express";
import homeController from "../controllers/homeController";

let router = exxpress.Router();

let initWebRoute = (app) => {
    router.get("/", homeController.getHomePage);
    router.get("/about", homeController.getAboutPage);
    return app.use("/", router);
}

module.exports = initWebRoute;