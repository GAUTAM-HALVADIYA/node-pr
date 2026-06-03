const auth = async (req, res, next) => {

    if(req.headers.token == "black@3232")
    {
        console.log("authorized");
        next()
    }
    else
    {
        res.status(401).send("401 Unauthorized")
    }
};

export default auth;

