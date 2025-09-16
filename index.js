const http = require("http");

const subjects = [
  { id: 1, name: "Matematika" },
  { id: 2, name: "Fizika" },
  { id: 3, name: "Ingliz tili" },
  { id: 4, name: "Ona tili" },
  { id: 5, name: "Tarix" },
    { id: 6, name: "Geografiya" },
    { id: 7, name: "Biologiya" },
    { id: 8, name: "Kimyo" },
    { id: 9, name: "Adabiyot" },
    { id: 10, name: "Informatika" },
    { id: 11, name: "Jismoniy tarbiya" },
    { id: 12, name: "San'at" },
    { id: 13, name: "Musiqa" },
];

const server = http.createServer((req, res) => {
  try {
    res.statusCode = 200;
    res.end(JSON.stringify(subjects));
  } catch (error) {
    console.log(error);
  }
});

server.listen(3000, () => {
  console.log("server http://localhost:3000 - portda ishlamoqda");
});


