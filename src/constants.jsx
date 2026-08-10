export const API_OPTION = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhOTcwMDVjMjhlNzk1MWExY2ExMTVhMzYyNWI2NjFiNyIsIm5iZiI6MTc4NDY1Mzg5OS42MDYwMDAyLCJzdWIiOiI2YTVmYTg0YjVhZTVkYjdjY2Q5NDVmYTciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.fG2lUzPm4ARvGGUMG9TD1y8tBzW80zLr0BMIYBrxP4w'
  }
};

export const IMG_CDN_URL = "https://image.tmdb.org/t/p/w500/"

export const SUPPORTED_LANG = [{identifier: "en", name: "English"},
  {identifier: "hindi", name: "Hindi"},
  {identifier: "spanish", name: "Spanish"}

]

export const OPEN_AI_KEY = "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";

export const moviesByGenre = {
  Action: ["K.G.F: Chapter 1", "K.G.F: Chapter 2", "Ugramm", "Mufti", "Salaar"],

  Romance: ["Mungaru Male", "Googly", "Milana", "Sanju Weds Geetha", "Love Mocktail"],

  Thriller: ["Lucia", "U Turn", "Kavaludaari", "Operation Alamelamma", "6-5=2"],

  Mystery: ["Rangitaranga", "Bell Bottom", "Dia", "Shivaji Surathkal", "Avane Srimannarayana"],

  Comedy: ["Kirik Party", "Drama", "Ricky", "Simple Agi Ondh Love Story", "Gaalipata"]
};
