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
// c = flag file in assets/flags. pl = the players named in those roundups: [name, role (BAT/BOWL/AR/WK), base price]. Roles added by hand. Bangladesh base prices were not reported.
window.IPL_REGISTERED = {
  asof: "late Nov 2026",
  total: 1220, indian: 939, overseas: 281,
  capped: {india: 14, overseas: 170}, uncapped: {india: 925, overseas: 69}, associate: 42,
  countries: [
    {n: "India", c: "in", k: 939, pl: [["Avesh Khan", "BOWL", "₹2 cr"], ["Deepak Chahar", "BOWL", "₹2 cr"], ["Akash Deep", "BOWL", "₹1 cr"], ["Jaydev Unadkat", "BOWL", "₹1 cr"], ["Tushar Deshpande", "BOWL", "₹1 cr"], ["Umesh Yadav", "BOWL", "₹1 cr"], ["Deepak Hooda", "AR", "₹75 L"], ["Karun Nair", "BAT", "₹75 L"], ["Kuldeep Sen", "BOWL", "₹75 L"], ["Mayank Agarwal", "BAT", "₹75 L"], ["Rahul Tripathi", "BAT", "₹75 L"], ["Saransh Jain", "BOWL", "₹75 L"], ["Shivam Mavi", "BOWL", "₹75 L"], ["Umran Malik", "BOWL", "₹75 L"]]},
    {n: "Australia", c: "au", k: 53, pl: [["David Warner", "BAT", "₹2 cr"], ["Jake Fraser-McGurk", "BAT", "₹2 cr"], ["Jhye Richardson", "BOWL", "₹2 cr"], ["Mahli Beardman", "BOWL", "₹2 cr"], ["Spencer Johnson", "BOWL", "₹2 cr"]]},
    {n: "South Africa", c: "za", k: 40, pl: [["Anrich Nortje", "BOWL", "₹2 cr"], ["Gerald Coetzee", "BOWL", "₹2 cr"]]},
    {n: "West Indies", c: "wi", k: 36, pl: [["Shai Hope", "WK", "₹2 cr"], ["Shimron Hetmyer", "BAT", "₹2 cr"]]},
    {n: "New Zealand", c: "nz", k: 25, pl: [["Adam Milne", "BOWL", "₹2 cr"], ["Ben Sears", "BOWL", "₹2 cr"], ["Bevon Jacobs", "BAT", "₹2 cr"], ["Daryl Mitchell", "AR", "₹2 cr"], ["Devon Conway", "WK", "₹2 cr"], ["Rachin Ravindra", "AR", "₹2 cr"], ["Trent Boult", "BOWL", "₹2 cr"], ["Will O'Rourke", "BOWL", "₹2 cr"]]},
    {n: "Afghanistan", c: "af", k: 23, pl: [["Fazalhaq Farooqi", "BOWL", "₹2 cr"], ["Mujeeb Ur Rahman", "BOWL", "₹2 cr"], ["Rahmanullah Gurbaz", "WK", "₹2 cr"]]},
    {n: "Sri Lanka", c: "lk", k: 21, pl: [["Matheesha Pathirana", "BOWL", "₹2 cr"], ["Wanindu Hasaranga", "AR", "₹2 cr"]]},
    {n: "England", c: "gb-eng", k: 16, pl: [["Ben Stokes", "AR", "₹2 cr"], ["Jonny Bairstow", "WK", "₹2 cr"], ["Sam Billings", "WK", "₹2 cr"], ["Sonny Baker", "BOWL", "₹2 cr"], ["Tom Curran", "AR", "₹2 cr"]]},
    {n: "USA", c: "us", k: 13, pl: []},
    {n: "Bangladesh", c: "bd", k: 12, pl: [["Hasan Mahmud", "BOWL", ""], ["Parvez Hossain Emon", "BAT", ""], ["Ripon Mondol", "BOWL", ""], ["Rishad Hossain", "AR", ""], ["Saif Hassan", "BAT", ""], ["Shak Mahedi Hasan", "AR", ""], ["Shamim Hossain", "AR", ""], ["Shoriful Islam", "BOWL", ""], ["Tanzim Hasan Sakib", "BOWL", ""], ["Towhid Hridoy", "BAT", ""], ["Md Rubel", "BOWL", ""]]},
    {n: "UAE", c: "ae", k: 10, pl: []},
    {n: "Nepal", c: "np", k: 10, pl: []},
    {n: "Ireland", c: "ie", k: 7, pl: []},
    {n: "Zimbabwe", c: "zw", k: 6, pl: []},
    {n: "Netherlands", c: "nl", k: 3, pl: []},
    {n: "Canada", c: "ca", k: 2, pl: []},
    {n: "Japan", c: "jp", k: 2, pl: []},
    {n: "Scotland", c: "sco", k: 2, pl: []}
  ]
};
