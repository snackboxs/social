const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();

const { auth } = require("../middlewares/auth");

router.get("/verify", auth, async (req, res) => {
   // res.json.apply({ msg: "user veriifcation success" });
   res.json(req.user);
});

router.post("/login", async (req, res) => {
   const username = req.body?.username;
   const password = req.body?.password;

   if (!username || !password) {
      return res.status(400).json({
         error: "username and password required",
      });
   }

   try {
      const user = await prisma.user.findFirst({
         where: { username: username },
      });
      if (user) {
         if (await bcrypt.compare(password, user.password)) {
            const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

            return res.json({ token, user });
         }
      }
      res.status(401).json("Incorrect username or password");
   } catch (e) {
      res.status(500).json({ msg: e.message });
   }
   res.json({ msg: "user login" });
});

router.post("/register", async (req, res) => {
   const name = req.body?.name;
   const username = req.body?.username;
   const bio = req.body?.bio;
   const password = req.body?.password;

   // console.log(username);
   
   if (!name || !username || !password) {
      return res
         .status(400)
         .json({ msg: "name, username and password required" });
   }

   try {
      const exitingUsername = await prisma.user.findUnique({
         where: { username }, // {username: username}
      });
      
      if (exitingUsername) {
         return res.status(400).json({ msg: "Username already taken" });
      }
      console.log("Creating ne User")
      const hash = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
         data: {
            name,
            username,
            bio,
            password: hash,
         },
      });
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {expiresIn: "30d"});
      res.status(200).json({ token, user });
   } catch (e) {
      res.status(500).json({ msg: e.message });
   }
});
module.exports = { usersRouter: router };
