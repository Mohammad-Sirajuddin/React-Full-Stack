import { useEffect, useState } from "react";
import { AddParts, getParts } from "../services/parts";
import { type CadPart } from "../../../backend/src/models/cadParts";
import { Container } from "@mui/material";
import { Box } from "@mui/material";
import { TextField } from "@mui/material";
import { Button } from "@mui/material";
import { Paper } from "@mui/material";
import { Table } from "@mui/material";
import { TableBody } from "@mui/material";
import { TableCell } from "@mui/material";
import { TableHead } from "@mui/material";
import { TableRow } from "@mui/material";
import { Typography } from "@mui/material";

export function HomePage() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [material, setMaterial] = useState("");
  const [diameter, setDiameter] = useState(Number(""));

  const [parts, setparts] = useState<CadPart[]>([]);

  useEffect(() => {
    async function fetchParts() {
      const result = await getParts();
      setparts(result);
    }
    fetchParts();
  }, []);

  async function addUserPart(e: React.FormEvent) {
    e.preventDefault();
    try {
      const response = await AddParts(name, category, material, diameter);
      alert(response.message);

      const updatedParts = await getParts();
      setparts(updatedParts);
    } catch (error) {
      alert(error);
    }
  }

  return (
    <>
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Box
          component="form"
          onSubmit={addUserPart}
          sx={{
            p: 3,
            boxShadow: 3,
            borderRadius: 2,
            mb: 4,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
          autoComplete="off"
        >
          <Typography variant="h5" mb={2}>
            Add New Part
          </Typography>

          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            label="Category"
            variant="outlined"
            fullWidth
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
          <TextField
            label="Material"
            variant="outlined"
            fullWidth
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
            required
          />
          <TextField
            label="Diameter"
            type="number"
            variant="outlined"
            fullWidth
            value={diameter}
            onChange={(e) => setDiameter(Number(e.target.value))}
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Submit
          </Button>
        </Box>

        <Paper sx={{ width: "100%", overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Material</TableCell>
                <TableCell>Diameter</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {parts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.id}</TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>{p.material}</TableCell>
                  <TableCell>{p.diameter}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Container>
    </>
  );
}

// function Partrow(props:CadPart){

//   return (
//     <div className="partTable">
//       <div className="partTable-id">{props.id}</div>
//       <div className="partTable-name">{props.name}</div>
//       <div className="partTable-category">{props.category}</div>
//       <div className="partTable-material">{props.material}</div>
//       <div className="partTable-diameter">{props.diameter}</div>
//     </div>
//   )
// }
