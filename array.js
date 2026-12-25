 

        let marks = [35, 80, 45, 90, 25, 60];

        document.write("<h3>Original Marks</h3>");
        document.write(marks);
        
        let passed = marks.filter(mark => mark >= 40);

        document.write("<h3>Passed Students</h3>");
        document.write(passed);
         
        let updatedMarks = marks.map(mark => mark + 5);

        document.write("<h3>Marks After Adding 5 Grace Marks</h3>");
        document.write(updatedMarks);

        let total = marks.reduce((sum, mark) => sum + mark, 0);

        document.write("<h3>Total Marks</h3>");
        document.write(total);

    