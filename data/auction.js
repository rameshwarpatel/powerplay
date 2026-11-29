// Auction purse and squad slots after the IPL 2027 retention deadline (17 Nov 2026).
// Sources: the official IPL site's Team Purses panel (MI Rs 30.25 crore) plus news roundups for the other nine, which match it.
// Edit this file after trades or the auction.
// purse = crore rupees left; slots = open squad places (max squad 25); os = open overseas places.
window.IPL_AUCTION = {
  asof: "17 Nov 2026 (retention deadline)",
  auction: "16 December 2026, Goa",
  // countdown target: start of auction day in India (midnight IST = 18:30 UTC the day before). Change to the real start time when announced.
  when: "2026-12-15T18:30:00Z",
  purseCap: 130, squadMax: 25,
  teams: {
    LSG:  {purse: 47.45, slots: 7, os: 3},
    KKR:  {purse: 41.65, slots: 8, os: 3},
    SRH:  {purse: 40.15, slots: 7, os: 3},
    DC:   {purse: 39.50, slots: 9, os: 4},
    MI:   {purse: 30.25, slots: 9, os: 2},
    CSK:  {purse: 28.05, slots: 6, os: 2},
    RR:   {purse: 27.05, slots: 6, os: 3},
    PBKS: {purse: 18.60, slots: 6, os: 2},
    RCB:  {purse: 14.15, slots: 5, os: 1},
    GT:   {purse: 8.75,  slots: 3, os: 2}
  }
};

// Players registered for the 16 Dec 2026 mini-auction (long list, before the IPL shortlists the final pool).
// Source: media roundups of the IPL registration list (the iplt20.com page could not be read); counts add up to 1,220.
// c = flag file in assets/flags (blank when there is none); top = players registered at the Rs 2 crore base price.
window.IPL_REGISTERED = {
  asof: "late Nov 2026",
  total: 1220, indian: 939, overseas: 281,
  capped: {india: 14, overseas: 170}, uncapped: {india: 925, overseas: 69}, associate: 42,
  countries: [
    {n: "India", c: "in", k: 939, top: ["Avesh Khan", "Deepak Chahar"]},
    {n: "Australia", c: "au", k: 53, top: ["David Warner", "Jake Fraser-McGurk", "Jhye Richardson", "Mahli Beardman", "Spencer Johnson"]},
    {n: "South Africa", c: "za", k: 40, top: ["Anrich Nortje", "Gerald Coetzee"]},
    {n: "West Indies", c: "", k: 36, top: ["Shai Hope", "Shimron Hetmyer"]},
    {n: "New Zealand", c: "nz", k: 25, top: ["Adam Milne", "Ben Sears", "Bevon Jacobs", "Daryl Mitchell", "Devon Conway", "Rachin Ravindra", "Trent Boult", "Will O'Rourke"]},
    {n: "Afghanistan", c: "af", k: 23, top: ["Fazalhaq Farooqi", "Mujeeb Ur Rahman", "Rahmanullah Gurbaz"]},
    {n: "Sri Lanka", c: "lk", k: 21, top: ["Matheesha Pathirana", "Wanindu Hasaranga"]},
    {n: "England", c: "gb-eng", k: 16, top: ["Ben Stokes", "Jonny Bairstow", "Sam Billings", "Sonny Baker", "Tom Curran"]},
    {n: "USA", c: "us", k: 13, top: []},
    {n: "Bangladesh", c: "bd", k: 12, top: []},
    {n: "UAE", c: "ae", k: 10, top: []},
    {n: "Nepal", c: "", k: 10, top: []},
    {n: "Ireland", c: "ie", k: 7, top: []},
    {n: "Zimbabwe", c: "zw", k: 6, top: []},
    {n: "Netherlands", c: "nl", k: 3, top: []},
    {n: "Canada", c: "ca", k: 2, top: []},
    {n: "Japan", c: "jp", k: 2, top: []},
    {n: "Scotland", c: "sco", k: 2, top: []}
  ]
};
