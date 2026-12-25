 

let button = document.getElementById("btn");
        // Handle click event
        button.addEventListener("click", function() {
            // Access input value
            let name = document.getElementById("studentName").value;
            // Select result element
            let output = document.getElementById("result");

            // Modify HTML content
            if (name.trim() !== "") {
                output.innerHTML = "Welcome, " + name + "!";

                // Modify CSS style
                output.style.color = "blue";
                output.style.backgroundColor = "lightyellow";
            }
            else {
                output.innerHTML = "Please enter your name!";
                output.style.color = "red";
            }
        });