import fs from "fs";
let f = fs.readdirSync("/input")[0];
fs.writeFileSync(
    "/output/" + f.slice(0, -2) + "out",
    fs.readFileSync("/input/" + f, "utf8").replace(/[a-zA-Z]/g, c => c < "a" ? c.toLowerCase() : c.toUpperCase())
);
