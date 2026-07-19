require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', (req, res) => {
  res.sendFile(process.cwd() + '/views/index.html');
});

// API Timestamp
app.get('/api/:date?', (req, res) => {

  const { date } = req.params;

  // Si no envían fecha
  if (!date) {
    const now = new Date();

    return res.json({
      unix: now.getTime(),
      utc: now.toUTCString()
    });
  }

  let parsedDate;

  // Si es timestamp
  if (/^-?\d+$/.test(date)) {
    parsedDate = new Date(parseInt(date));
  } else {
    parsedDate = new Date(date);
  }

  if (parsedDate.toString() === "Invalid Date") {
    return res.json({
      error: "Invalid Date"
    });
  }

  res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString()
  });

});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log("Listening on port " + listener.address().port);
});