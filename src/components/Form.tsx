import { useRef } from "react";
import type { propsType } from "../Utility/DefineTypes";
import { Box, TextField, Button } from "@mui/material";
const Form = ({ add }: propsType) => {
  const contentRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);

  const submitFn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contentRef.current || !nameRef.current) return;
    const content: string = contentRef.current.value;
    const name: string = nameRef.current.value;
    add(content, name);

    e.currentTarget.reset();
  };
  return (
    <>
      <form onSubmit={(e) => submitFn(e)}>
        <Box sx={{ mb: 4, textAlign: "right" }}>
          <TextField
            inputRef={contentRef}
            type="text"
            placeholder="Content"
            fullWidth
            multiline
            sx={{ mb: 1 }}
          />
          <TextField
            inputRef={nameRef}
            type="text"
            placeholder="Name"
            fullWidth
            sx={{ mb: 1 }}
          />
          <Button variant="contained" type="submit">
            POST
          </Button>
        </Box>
      </form>
    </>
  );
};

export default Form;
