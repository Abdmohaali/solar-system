import express from 'express';
const planets = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get('/', async (req, res) => {
   let randImgResp = await fetch('https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20system');
   let randImgData = await randImgResp.json();

   let randImgURL = randImgData.hits[Math.floor(Math.random() * randImgData.hits.length)].webformatURL;
   res.render('home.ejs', { image: randImgURL })
});

app.get('/pictureofday', async (req, res) => {
   const date = new Date();
   const year = date.getFullYear();
   const month = String(date.getMonth() + 1).padStart(2, '0'); // Add leading zero
   const day = String(date.getDate()).padStart(2, '0');
   const formattedDate = `${year}-${month}-${day}`
   let currImgResp = await fetch(`https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=${formattedDate}`);
   let currImgData = await currImgResp.json();
   res.render('pictureofday.ejs', { image: currImgData })
});

app.get('/planetInfo', (req, res) => {
   let planet = req.query.planet;
   let planetInfo = planets[`get${planet}`]();
   res.render('planet.ejs', { planetInfo, planet })
});

app.get('/spaceIceRock', async (req, res) => {
   let comet = req.query.spaceIceRock
   res.render('spaceIceRock.ejs')
});

app.listen(3000, () => {
   console.log('server started');
});