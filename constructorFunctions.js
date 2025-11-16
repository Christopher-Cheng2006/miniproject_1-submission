function Assignment(title, dueDate){
    this.title = title;
    this.dueDate = dueDate;

    this.printAssignment = function(){
        console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    };
}


function Course(coursename,instructor,creditHours,assignments ){
    this.coursename = coursename;  
    this.creditHours = creditHours;
    this.instructor = instructor;
    this.assignments = assignments; 

   this.courseInfo = function(){
    console.log('Course: ' + this.coursename +
        '| Instructor: ' + this.instructor +
    '|Credit hours: ' + this.creditHours);

    console.log('Assignments >>>');

    for (let a of this.assignments){
        a.printAssignment();
    }
   }
}/**
 * Define the Course and Assignment concepts using the constructor functions
 */


// create the objects using the constructor functions

let a1 = new Assignment("Project Proposal", "Jan 15");
let a2= new Assignment("Midterm Report", "Feb 20");
let a3 = new Assignment("Final Report", "Mar 30");
let a4 = new Assignment("Presentation", "Apr 10");

let c1 = new Course("Software Engineering", "Dr. Pepper", 3, [a1, a2]);
let c2 = new Course("Data Science", "Dr. Evil", 6, [a3,a4]);

c1.courseInfo();
c2.courseInfo();

