window.COURSES=[
["Programming Fundamentals","Core",18],["Object Oriented Programming","Core",16],["Data Structures & Algorithms","Core",20],
["Operating Systems","Core",17],["Database Systems","Core",18],["Computer Networks","Core",16],
["Software Engineering","Core",15],["Web Technologies","Core",14],["Cyber Security Basics","Domain",16],
["Artificial Intelligence","Domain",15],["Machine Learning","Domain",14],["Data Science","Domain",14],
["Discrete Mathematics","Numerical & Verbal",15],["Statistics & Probability","Numerical & Verbal",16],
["Numerical Reasoning","Numerical & Verbal",12],["Verbal Reasoning","Numerical & Verbal",12],
["Computer Architecture","Core",13],["Theory of Automata","Core",13],["Compiler Construction","Domain",12],
["Information Security","Domain",15],["Digital Forensics","Domain",12],["Cloud Computing","Domain",12]
].map(([name,cat,topics])=>({name,cat,topics,mcqs:topics*4}));

window.MCQS=[
{q:"Which data structure uses FIFO order?",o:["Stack","Queue","Tree","Graph"],a:1,e:"A queue removes the first item added first."},
{q:"What does HTTP status 404 mean?",o:["Server error","Redirect","Not found","Forbidden"],a:2,e:"404 means the requested resource was not found."},
{q:"Which SQL clause filters grouped results?",o:["WHERE","HAVING","ORDER BY","LIMIT"],a:1,e:"HAVING filters after GROUP BY."},
{q:"A process waiting for a resource held by another waiting process may cause:",o:["Paging","Deadlock","Caching","Indexing"],a:1,e:"Circular waiting can create deadlock."},
{q:"Binary search requires the data to be:",o:["Random","Sorted","Encrypted","Linked"],a:1,e:"Binary search repeatedly halves a sorted range."},
{q:"Which layer routes packets between networks?",o:["Data link","Network","Session","Presentation"],a:1,e:"The network layer handles logical addressing and routing."},
{q:"If P(A)=0.5 and events are independent, P(A and B) when P(B)=0.4 is:",o:["0.9","0.2","0.1","0.45"],a:1,e:"Multiply independent probabilities: 0.5 × 0.4 = 0.2."},
{q:"Which is a strong password practice?",o:["Reuse everywhere","Use MFA","Share with team","Use birthdate"],a:1,e:"Multi-factor authentication adds a second verification factor."}
];

window.FORMULAS=[
["Binary search complexity","O(log n)","Data Structures","Only works on sorted data."],
["BFS / DFS complexity","O(V + E)","Data Structures","V = vertices, E = edges."],
["CPU scheduling turnaround","Completion − Arrival","Operating Systems","Do not confuse with waiting time."],
["Probability union","P(A∪B)=P(A)+P(B)−P(A∩B)","Statistics","Subtract overlap once."],
["Bayes theorem","P(A|B)=P(B|A)P(A)/P(B)","Statistics","Base rate matters."],
["SQL join trap","INNER JOIN drops unmatched rows","Databases","Use LEFT JOIN to keep left rows."],
["Subnet hosts","2^(32−prefix) − 2","Networks","Minus network and broadcast."],
["Encryption vs hashing","Hashing is one-way","Cyber Security","Passwords are hashed, not encrypted."]
];
