export const singles = [
  ["#Go$Tosa", "25twLJR2RgWkRx4mKQ3Wp4"],
  ["Chugjug", "7pHLPoLb3PKJQ65msmokRV"],
  ["Whatuwant?", "2q8qWMEEHGYTxLoUm1fgrf"],
  ["#R!$Eupfree$Tyle!", "2o9ahkElJIG9Pgo4k2xYx4"],
  ["#W@$$Up", "1Sm70bljgosqx7icThcToi"],
  ["Cora & Mente", "7H8qzqWF6f24p0emV0G1t2"],
];

// Exact release links verified against the artist's official Apple Music catalogue
// and the Amazon release page on 2026-12-15. Missing destinations are not guessed.
const alternateReleases: Record<string, {provider:"apple"|"amazon";url:string}[]> = {
  "25twLJR2RgWkRx4mKQ3Wp4": [{provider:"apple",url:"https://music.apple.com/us/album/go%24tosa-single/6818470446"}],
  "7pHLPoLb3PKJQ65msmokRV": [{provider:"apple",url:"https://music.apple.com/us/album/chugjug-feat-far0ha-single/6791285614"}],
  "2q8qWMEEHGYTxLoUm1fgrf": [{provider:"amazon",url:"https://music.amazon.es/albums/B0GZKVW3JP"}],
  "2o9ahkElJIG9Pgo4k2xYx4": [{provider:"apple",url:"https://music.apple.com/us/album/r-%24eupfree%24tyle-single/1885534674"}],
  "7H8qzqWF6f24p0emV0G1t2": [{provider:"apple",url:"https://music.apple.com/us/album/cora-mente-single/1767243127"}]
};
export const skylenAlternatives = (id:string) => alternateReleases[id] ?? [];
