import { Box, Button, OutlinedInput } from "@mui/material";
import { useForm } from "react-hook-form";

export default function Form() {
   const { register, handleSubmit } = useForm();
   const onSubmit = (data) => {
      console.log(data);
   };
   return (
      <Box sx={{ mb: 4 }}>
         <form onSubmit={handleSubmit(onSubmit)}>
            <OutlinedInput
               fullWidth
               multiline
               sx={{ my: 2 }}
               placeholder="What on your mind"
               {...register("body", { required: true })}
            />
            <Box sx={{ textAlign: "right", mt: 1 }}>
               <Button type="submit" variant="contained">
                  Add Post
               </Button>
            </Box>
         </form>
      </Box>
   );
}
