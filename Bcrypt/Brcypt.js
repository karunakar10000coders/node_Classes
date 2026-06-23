const bcrypt = require("bcrypt");

const password = "karunakar1234";

const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hashedPassword) => {
  if (err) throw err;
  console.log(hashedPassword);
  bcrypt.compare(password, hashedPassword, (err, check) => {
    if (err) throw err;
    console.log(check);
  });
});

//$2b$10$Kfl8gOMUlo0nL/krajPZa.RpfLTApF3Lu1EbdZvQ3HZSeUvTZ2gIW
