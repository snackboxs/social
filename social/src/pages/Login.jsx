import { Alert, Box, Button, OutlinedInput, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useApp } from "../AppProvider";
import { useNavigate } from "react-router";
import { useState } from "react";

const api = "http://localhost:8800";

export default function Login() {
   const { setAuth } = useApp();
   const [error, setError] = useState();

   const navigate = useNavigate();

   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm();

   const onSubmit = (data) => {
      fetch(`${api}/users/login`, {
         method: "POST",
         body: JSON.stringify({
            username: data.username,
            password: data.password,
         }),
         headers: {
            "Content-Type": "application/json",
         },
      })
         .then(async (res) => {
            if (res.status === 200) {
               const { token, user } = await res.json();
               setAuth(user);
               console.log(user);
               
               localStorage.setItem("token", token);
               navigate("/");
            } else {
               setError("invaild username or passowrd");
            }
         })
         .catch(() => {
            setError("unable to connect api server");
         });
   };

   return (
      <Box>
         <Typography variant="h2" sx={{ mb: 4 }}>
            Login
         </Typography>
         {error && (
            <Alert severity="warning" sx={{ mb: 4 }}>
               {error}
            </Alert>
         )}
         <form onSubmit={handleSubmit(onSubmit)}>
            <OutlinedInput
               placeholder="Username"
               fullWidth
               {...register("username", { required: true })}
            />
            {errors.username && (
               <Typography color="error">Username is required</Typography>
            )}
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
            <Button type="submit" sx={{ mt: 2 }} variant="contained" fullWidth>
               Login
            </Button>
         </form>
      </Box>
   );
}
