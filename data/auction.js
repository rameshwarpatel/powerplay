// Auction purse and squad slots after the IPL 2027 retention deadline (17 Nov 2026).
// Sources: the official IPL site's Team Purses panel (MI Rs 30.25 crore, kept as supplied) plus news roundups for the other nine. Auction start time (11:00 AM IST, ITC Grand Goa) is from the IPL's 18 Nov announcement.
// Edit this file after trades or the auction.
// purse = crore rupees left; slots = open squad places (max squad 25); os = open overseas places.
window.IPL_AUCTION = {
  asof: "3 Dec 2026 (final auction list out; trading is open until 9 Dec)",
  auction: "16 December 2026, ITC Grand Goa · 11:00 AM IST",
  // countdown target: the IPL confirmed a start of 11:00 AM IST on 16 Dec 2026 (05:30 UTC) at ITC Grand Goa.
  when: "2026-12-16T05:30:00Z",
  purseCap: 130, squadMax: 25,
  teams: {
    LSG:  {purse: 47.45, slots: 7, os: 3},
    KKR:  {purse: 41.65, slots: 8, os: 3},
    SRH:  {purse: 40.15, slots: 7, os: 3},
    DC:   {purse: 39.50, slots: 9, os: 4},
    MI:   {purse: 30.25, slots: 9, os: 2},
    CSK:  {purse: 28.05, slots: 6, os: 2},
    RR:   {purse: 27.05, slots: 6, os: 3},
    PBKS: {purse: 25.60, slots: 6, os: 2},
    RCB:  {purse: 14.15, slots: 5, os: 1},
    GT:   {purse: 8.75,  slots: 3, os: 2}
  }
};

// Players registered for the 16 Dec 2026 mini-auction (long list, before the IPL shortlists the final pool).
// Source: media roundups of the IPL registration list (the iplt20.com page could not be read); counts add up to 1,220.
// col = colour of the national side. c = flag file in assets/flags. pl = the players named in those roundups: [name, role (BAT/BOWL/AR/WK), base price]. Roles added by hand. An optional 4th value is the ESPNcricinfo player id (gives a direct profile link); without it the name links to a Google search for the Cricinfo profile. Bangladesh base prices were not reported.
window.IPL_REGISTERED = {
  asof: "late Nov 2026",
  total: 1220, indian: 939, overseas: 281,
  capped: {india: 14, overseas: 170}, uncapped: {india: 925, overseas: 69}, associate: 42,
  countries: [
    {n: "India", col: "#1560bd", c: "in", k: 939, pl: [["Avesh Khan", "BOWL", "₹2 cr"], ["Deepak Chahar", "BOWL", "₹2 cr"], ["Akash Deep", "BOWL", "₹1 cr"], ["Jaydev Unadkat", "BOWL", "₹1 cr"], ["Tushar Deshpande", "BOWL", "₹1 cr"], ["Umesh Yadav", "BOWL", "₹1 cr"], ["Deepak Hooda", "AR", "₹75 L"], ["Karun Nair", "BAT", "₹75 L"], ["Kuldeep Sen", "BOWL", "₹75 L"], ["Mayank Agarwal", "BAT", "₹75 L"], ["Rahul Tripathi", "BAT", "₹75 L"], ["Saransh Jain", "BOWL", "₹75 L"], ["Shivam Mavi", "BOWL", "₹75 L"], ["Umran Malik", "BOWL", "₹75 L"]]},
    {n: "Australia", col: "#d9a600", c: "au", k: 53, pl: [["David Warner", "BAT", "₹2 cr"], ["Jake Fraser-McGurk", "BAT", "₹2 cr"], ["Jhye Richardson", "BOWL", "₹2 cr"], ["Mahli Beardman", "BOWL", "₹2 cr"], ["Spencer Johnson", "BOWL", "₹2 cr"]]},
    {n: "South Africa", col: "#007a4d", c: "za", k: 40, pl: [["Anrich Nortje", "BOWL", "₹2 cr"], ["Gerald Coetzee", "BOWL", "₹2 cr"]]},
    {n: "West Indies", col: "#7b0c2e", c: "wi", k: 36, pl: [["Shai Hope", "WK", "₹2 cr"], ["Shimron Hetmyer", "BAT", "₹2 cr"]]},
    {n: "New Zealand", col: "#2a2d34", c: "nz", k: 25, pl: [["Adam Milne", "BOWL", "₹2 cr"], ["Ben Sears", "BOWL", "₹2 cr"], ["Bevon Jacobs", "BAT", "₹2 cr"], ["Daryl Mitchell", "AR", "₹2 cr"], ["Devon Conway", "WK", "₹2 cr"], ["Rachin Ravindra", "AR", "₹2 cr"], ["Trent Boult", "BOWL", "₹2 cr"], ["Will O'Rourke", "BOWL", "₹2 cr"]]},
    {n: "Afghanistan", col: "#1e6fb8", c: "af", k: 23, pl: [["Fazalhaq Farooqi", "BOWL", "₹2 cr"], ["Mujeeb Ur Rahman", "BOWL", "₹2 cr"], ["Rahmanullah Gurbaz", "WK", "₹2 cr", 974087]]},
    {n: "Sri Lanka", col: "#1f3c88", c: "lk", k: 21, pl: [["Matheesha Pathirana", "BOWL", "₹2 cr"], ["Wanindu Hasaranga", "AR", "₹2 cr"]]},
    {n: "England", col: "#c8102e", c: "gb-eng", k: 16, pl: [["Ben Stokes", "AR", "₹2 cr"], ["Jonny Bairstow", "WK", "₹2 cr"], ["Sam Billings", "WK", "₹2 cr"], ["Sonny Baker", "BOWL", "₹2 cr"], ["Tom Curran", "AR", "₹2 cr"]]},
    {n: "USA", col: "#3c3b6e", c: "us", k: 13, pl: []},
    {n: "Bangladesh", col: "#0a7d4f", c: "bd", k: 12, pl: [["Hasan Mahmud", "BOWL", ""], ["Parvez Hossain Emon", "BAT", ""], ["Ripon Mondol", "BOWL", ""], ["Rishad Hossain", "AR", ""], ["Saif Hassan", "BAT", ""], ["Shak Mahedi Hasan", "AR", ""], ["Shamim Hossain", "AR", ""], ["Shoriful Islam", "BOWL", ""], ["Tanzim Hasan Sakib", "BOWL", ""], ["Towhid Hridoy", "BAT", ""], ["Md Rubel", "BOWL", ""]]},
    {n: "UAE", col: "#b0182a", c: "ae", k: 10, pl: []},
    {n: "Nepal", col: "#dc143c", c: "np", k: 10, pl: []},
    {n: "Ireland", col: "#169b62", c: "ie", k: 7, pl: []},
    {n: "Zimbabwe", col: "#e0a000", c: "zw", k: 6, pl: []},
    {n: "Netherlands", col: "#f36c21", c: "nl", k: 3, pl: []},
    {n: "Canada", col: "#d52b1e", c: "ca", k: 2, pl: []},
    {n: "Japan", col: "#bc002d", c: "jp", k: 2, pl: []},
    {n: "Scotland", col: "#005eb8", c: "sco", k: 2, pl: []}
  ]
};

// Final auction list (the IPL cut the 1,220 registrations down to this pool). Source: ESPN report of 3 Dec 2026.
window.IPL_SHORTLIST = {
  asof: "3 Dec 2026",
  total: 282, slots: 66, indian: 208, overseas: 74,
  cappedIndian: 12, cappedOverseas: 64, uncappedOverseas: 10, associates: 2,
  base: [["₹2 cr", 25], ["₹1.5 cr", 7]],
  sets: [
    ["Set 1", "Capped batters", "Karun Nair is the only Indian; Sinesh Jayawardena (Sri Lanka) is also in"],
    ["Set 2", "Capped all-rounders", "Ben Stokes, Rachin Ravindra, Deepak Hooda, Wanindu Hasaranga, Dian Forrester, Duan Jansen, Nathan Smith, Shamar Springer"]
  ],
  notes: [
    "Only two Indians are at the ₹2 crore base price: Avesh Khan and Deepak Chahar.",
    "Cut from the long list: Mayank Agarwal and Saransh Jain. No Bangladesh players made the final list.",
    "The two associate-nation players are Andries Gous and Amshi de Silva, both from the USA.",
    "Youngest: Vikalp Tiwari (17). Oldest: Mohammad Nabi (42) and David Wiese (41)."
  ]
};
