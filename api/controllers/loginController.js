import loginModel from "../models/loginModel.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { Op } from "sequelize";


export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await loginModel.findOne({ where: { email } });

    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(401).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign({ id: user.id, rol: user.rol }, process.env.JWT_SECRET, { expiresIn: "1h" });

    // 🔒 Cookie HTTP-only
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    });

    res.json({
        message: `Bienvenido`,
        user: {
            id: user.id,
            email: user.email,
            token
        },
    });
}

export const createUser = async(req, res) => {
    const { email, password } = req.body;

        loginModel.findOne({where: {email}}).then((user) => {
        if(user){
            return res.status(400).json({message: "Ya existe un usuario con ese correo"});
        } else if ( !email || !password) {
            return res.status(400).json({message: "Completa todos los campos"});
        } else {

            bcrypt.hash(password, 10, (error, passwordHashed) => {
                if(error) 
                res.status(500).json({message: error})
                else {

                    const userRegistred = new loginModel({
                        email,
                        password: passwordHashed
                    });

                    userRegistred.save().then(() => {
                        res.status(200).json({message: "¡Usuario creado con éxito!"});
                    }).catch((error) => console.log(error));
                }
            });
        }
    });
};

export const getUser = async (req, res) => {
    try {
        const { id } = req.user;
        await loginModel.findOne({
            where: { id },
            attributes: [
                "id",
                "nombre",
                "email"
            ]
        }).
            then((user) => {
                if (!user) {
                    return res.status(404).json({ message: "El usuario con ese ID no existe" })
                } else {
                    res.status(200).json(user)
                }
            })
    } catch (error) {
        res.json({ message: error.message })
    }
}

export const logoutUser = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    });
    res.json({ message: "Sesión cerrada correctamente" });
};