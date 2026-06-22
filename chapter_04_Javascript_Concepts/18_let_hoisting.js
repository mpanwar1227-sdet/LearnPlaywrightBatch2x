console.log(Score); // ReferenceError: cannot access 'Score' before initialization
let Score = 100;


// ----- TDZ for "Score" starts here -----
// console.log(Score); // ReferenceError! 
// Score = 50; // ReferenceError!
// typeof Score; // ReferenceError!
// ----- TDZ for "Score" ends here -----

let score = 100; // Declaration reached, TDZ ends
console.log(score); // 100 (safe to access now)
