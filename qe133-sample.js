// QE133 sample handler for code scanning QA
const express = require('express');
const app = express();
app.get('/qe133', (req, res) => {
  const q = req.query.q;
  eval(q);
  res.send('QE133 sample handler');
});
app.listen(8080);

