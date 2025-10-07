class ControllerCelFah {
    ConvertCelToFah(req, res) {
        try {
            const celsius = req.body.cel
            const fah = ServiceCelFah.ConvertCelToFah(celsius)
        } catch (error) {
            res.status(400).send({ msg: error.message })
        }
    }
    ConvertFahToCel() {

    }

}
export default new ControllerCelFah()