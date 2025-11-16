

class Assignments{
    constructor(title, dueDate){
        this.title = title;
        this.dueDate = dueDate;
    }

    printAssignment(){
         console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    }
}


class Course{
    constructor(coursename, instructor,creditHours, assignments){
        this.coursename = coursename;
        this.instructor = instructor;
        this.creditHours = creditHours;
        this.assignments = assignments; 
    }

    courseInfo(){
        console.log('Course: ' + this.coursename +
        '| Instructor: ' + this.instructor +
    '| Credit hours: ' + this.creditHours);

    console.log('Assignments >>>');

    for (let a of this.assignments){
        a.printAssignment();
    }

    }
}
/**
 * Define the Course and Assignment concepts using the class notations
 */

// create the objects using the classes
let a1 =  new Assignments("Project Proposal", "Jan 15");
let a2 =  new Assignments("Midterm Report", "Feb 20");
let a3 =  new Assignments("Final Report", "Mar 30");
let a4 =  new Assignments("Presentation", "Apr 10");

let c1 = new Course("Software Engineeringr", "Dr. Pepper", 3, [a1, a2]); 
let c2 = new  Course("Data Science", "Dr. Evil", 6, [a3,a4]);

c1.courseInfo();
c2.courseInfo();
