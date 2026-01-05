import React, { useState } from "react";

import { Box } from "@mui/material";
import { useApp } from "../components/useApp";
import Form from "../components/Form";
import Item from "../components/Item";




type item = {
  id: number;
  content: string;
  name: string;
};
const Home: React.FC = () => {
  const { showForm ,setGlobalMsg } = useApp();

  const [state, setState] = useState<item[]>([
    { id: 1, content: "Ma Ma Ko Chit Tal", name: " Pyae Khant" },
    { id: 2, content: "Ma Nay Naing Aung Ko Chit Tal ", name: "Pyae Khant" },
    { id: 3, content: "A Yan Chit Tal", name: "Pyae Khant" },
  ]);
  const remove = (id: number) => {
    setState(state.filter((item) => item.id !== id));
    setGlobalMsg("An item deleted")
  };
  const add = (content: string, name: string): void => {
    const id = state[state.length - 1].id + 1;
    setState([...state, { id, content, name }]);
    setGlobalMsg('An item added')
  };
  return (
    <Box>
        {showForm && <Form add={add} />}
        {state.map((item) => (
          <Item key={item.id} item={item} remove={remove} />
        ))}
    </Box>
  );
};

export default Home;
