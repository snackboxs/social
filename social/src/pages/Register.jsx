import { Box, Button, OutlinedInput, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useApp } from "../AppProvider";
import { useNavigate } from "react-router";
import { useState } from "react";

const api = "http://localhost:8800";

export default function Register() {
   const { setAuth } = useApp();
   const navigate = useNavigate();
   const [error, setError] = useState(false);

   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm();

   const onSubmit = (data) => {
      fetch(`${api}/users/register`, {
         method: "POST",
         body: JSON.stringify({
            name: data.name,
            username: data.username,
            bio: data.shortbio,
            password: "password",
         }),
         headers: {
            "Content-Type": "application/json",
         },
      }).then(async (res) => {
         if (res.status === 400) {
            const msg = await res.json();
            console.log(msg);
            setError(true);
         }

         if (res.status === 200) {
            const { token, user } = await res.json();
            setAuth(user);
            console.log(user + "user");
            localStorage.setItem("token", token);
            navigate("/");
         }
      });
   };

   return (
      <Box>
         <Typography variant="h2" sx={{ mb: 4 }}>
            Register
         </Typography>
         <form onSubmit={handleSubmit(onSubmit)}>
            <OutlinedInput
               sx={{ mb: 2 }}
               placeholder="Name"
               fullWidth
               {...register("name", { required: true })}
            />
            {errors.name && (
               <Typography color="error">Name is required</Typography>
            )}
            <OutlinedInput
               sx={{ mb: 2 }}
               placeholder="Username"
               fullWidth
               {...register("username", { required: true })}
            />
            {errors.username && (
               <Typography color="error">Username is required</Typography>
            )}
            <OutlinedInput
               sx={{ mb: 2 }}
               placeholder="Short bio"
               fullWidth
               {...register("shortbio")}
            />
            <OutlinedInput
               sx={{ mb: 2 }}
               type="password"
               placeholder="password"
               fullWidth
               {...register("password", { required: true })}
            />
            {errors.password && (
               <Typography color="error">Password is required</Typography>
            )}
            <Button type="submit" variant="contained" fullWidth>
               REGISTER
            </Button>
         </form>
      </Box>
   );
}
