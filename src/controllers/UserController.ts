import User from "../models/User.js";

class UserController {
    async store(req, res) {
        const { name, email } = req.body;
        const user = await User.create({ name, email });
        return res.json(user);
    }

    async index(req, res) {
        const users = await User.findAll();
        return res.json(users);
    }
}

export default new UserController();
