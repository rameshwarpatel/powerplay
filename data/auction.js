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
// c = flag file in assets/flags (blank when there is none). players = the named ones in the roundups, one per row (base price in Rs; Bangladesh base prices not reported).
window.IPL_REGISTERED = {
  asof: "late Nov 2026",
  total: 1220, indian: 939, overseas: 281,
  capped: {india: 14, overseas: 170}, uncapped: {india: 925, overseas: 69}, associate: 42,
  countries: [
    {n: "India", c: "in", k: 939},
    {n: "Australia", c: "au", k: 53},
    {n: "South Africa", c: "za", k: 40},
    {n: "West Indies", c: "", k: 36},
    {n: "New Zealand", c: "nz", k: 25},
    {n: "Afghanistan", c: "af", k: 23},
    {n: "Sri Lanka", c: "lk", k: 21},
    {n: "England", c: "gb-eng", k: 16},
    {n: "USA", c: "us", k: 13},
    {n: "Bangladesh", c: "bd", k: 12},
    {n: "UAE", c: "ae", k: 10},
    {n: "Nepal", c: "np", k: 10},
    {n: "Ireland", c: "ie", k: 7},
    {n: "Zimbabwe", c: "zw", k: 6},
    {n: "Netherlands", c: "nl", k: 3},
    {n: "Canada", c: "ca", k: 2},
    {n: "Japan", c: "jp", k: 2},
    {n: "Scotland", c: "sco", k: 2}
  ],
  players: [
    {n: "Avesh Khan", k: "India", p: "₹2 crore"},
    {n: "Deepak Chahar", k: "India", p: "₹2 crore"},
    {n: "Fazalhaq Farooqi", k: "Afghanistan", p: "₹2 crore"},
    {n: "Mujeeb Ur Rahman", k: "Afghanistan", p: "₹2 crore"},
    {n: "Rahmanullah Gurbaz", k: "Afghanistan", p: "₹2 crore"},
    {n: "David Warner", k: "Australia", p: "₹2 crore"},
    {n: "Jake Fraser-McGurk", k: "Australia", p: "₹2 crore"},
    {n: "Jhye Richardson", k: "Australia", p: "₹2 crore"},
    {n: "Mahli Beardman", k: "Australia", p: "₹2 crore"},
    {n: "Spencer Johnson", k: "Australia", p: "₹2 crore"},
    {n: "Ben Stokes", k: "England", p: "₹2 crore"},
    {n: "Jonny Bairstow", k: "England", p: "₹2 crore"},
    {n: "Sam Billings", k: "England", p: "₹2 crore"},
    {n: "Sonny Baker", k: "England", p: "₹2 crore"},
    {n: "Tom Curran", k: "England", p: "₹2 crore"},
    {n: "Adam Milne", k: "New Zealand", p: "₹2 crore"},
    {n: "Ben Sears", k: "New Zealand", p: "₹2 crore"},
    {n: "Bevon Jacobs", k: "New Zealand", p: "₹2 crore"},
    {n: "Daryl Mitchell", k: "New Zealand", p: "₹2 crore"},
    {n: "Devon Conway", k: "New Zealand", p: "₹2 crore"},
    {n: "Rachin Ravindra", k: "New Zealand", p: "₹2 crore"},
    {n: "Trent Boult", k: "New Zealand", p: "₹2 crore"},
    {n: "Will O'Rourke", k: "New Zealand", p: "₹2 crore"},
    {n: "Anrich Nortje", k: "South Africa", p: "₹2 crore"},
    {n: "Gerald Coetzee", k: "South Africa", p: "₹2 crore"},
    {n: "Matheesha Pathirana", k: "Sri Lanka", p: "₹2 crore"},
    {n: "Wanindu Hasaranga", k: "Sri Lanka", p: "₹2 crore"},
    {n: "Shai Hope", k: "West Indies", p: "₹2 crore"},
    {n: "Shimron Hetmyer", k: "West Indies", p: "₹2 crore"},
    {n: "Akash Deep", k: "India", p: "₹1 crore"},
    {n: "Jaydev Unadkat", k: "India", p: "₹1 crore"},
    {n: "Tushar Deshpande", k: "India", p: "₹1 crore"},
    {n: "Umesh Yadav", k: "India", p: "₹1 crore"},
    {n: "Deepak Hooda", k: "India", p: "₹75 lakh"},
    {n: "Karun Nair", k: "India", p: "₹75 lakh"},
    {n: "Kuldeep Sen", k: "India", p: "₹75 lakh"},
    {n: "Mayank Agarwal", k: "India", p: "₹75 lakh"},
    {n: "Rahul Tripathi", k: "India", p: "₹75 lakh"},
    {n: "Saransh Jain", k: "India", p: "₹75 lakh"},
    {n: "Shivam Mavi", k: "India", p: "₹75 lakh"},
    {n: "Umran Malik", k: "India", p: "₹75 lakh"},
    {n: "Hasan Mahmud", k: "Bangladesh", p: ""},
    {n: "Parvez Hossain Emon", k: "Bangladesh", p: ""},
    {n: "Ripon Mondol", k: "Bangladesh", p: ""},
    {n: "Rishad Hossain", k: "Bangladesh", p: ""},
    {n: "Saif Hassan", k: "Bangladesh", p: ""},
    {n: "Shak Mahedi Hasan", k: "Bangladesh", p: ""},
    {n: "Shamim Hossain", k: "Bangladesh", p: ""},
    {n: "Shoriful Islam", k: "Bangladesh", p: ""},
    {n: "Tanzim Hasan Sakib", k: "Bangladesh", p: ""},
    {n: "Towhid Hridoy", k: "Bangladesh", p: ""},
    {n: "Md Rubel", k: "Bangladesh", p: ""}
  ]
};
