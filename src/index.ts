import server from "./server.ts";

const port = process.env.PORT || 4000;

server.listen(port, () => {
  console.log(`El sevidor esta en ${port}`);
});
