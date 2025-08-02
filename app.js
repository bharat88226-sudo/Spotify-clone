const express = require('express');
const app = express();
  const cors = require('cors');

  const corsOptions ={
    origin:'http://127.0.0.1:5500',
    methods:'GET',
    allowedHeaders:'Content-Type'
  }
  app.use(cors(corsOptions));

  app.get('/', (req, res) => {
    res.send('dipesh');
  });


  app.listen(3000, () => {
    console.log('3000');
  });