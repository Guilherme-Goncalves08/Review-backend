import express from "express"
import ControllerCelFah from "./controllers/cel-to-fah.js"

const router = express.Router()

router.post('/celFah', ControllerCelFah)
export default router