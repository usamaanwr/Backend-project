const accessVerification = async (req , res) => {
    try {
        res.send({status: 200, message: "Token is valid"})
    } catch (error) {
        res.status(500).send({ error: error })
    }
}

export default accessVerification