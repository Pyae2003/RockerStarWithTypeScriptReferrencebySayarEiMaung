import { Box, Card, CardContent, IconButton, Typography } from "@mui/material";
import type { ItemProps } from "../Utility/DefineTypes";
import {
  AccountCircle as UserIcon,
  Delete as DeleteIcon,
  Alarm as TimeIcon,
} from "@mui/icons-material";
import { green } from "@mui/material/colors";

const Item = ({ item, remove , primary}: ItemProps) => {
  return (
    <>
      <Card sx={{ mb: 2 }}>
        {primary && <Box sx={{ height : 50 , bgcolor : green[500]}}></Box>}
        <CardContent>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1,
              }}
            >
              <TimeIcon fontSize="small" color="success" />
              <Typography variant="caption" sx={{ color: green[500] }}>
                {" "}
                A Few second ago
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={() => {
                remove(item.id);
              }}
            >
              <DeleteIcon fontSize="inherit" />
            </IconButton>
          </Box>
          <Typography sx={{ my: 3 }}> {item.content}</Typography>
          <Box
            sx={{
              display: "flex ",
              flexDirection: "row",
              alignItems: "center",
              gap: 1,
            }}
          >
            <UserIcon fontSize="small" color="info" />
            <Typography variant="caption">{item.name}</Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

export default Item;
