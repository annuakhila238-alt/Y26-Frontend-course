// Async function
        async function getUsers() {
            try {
                // Fetch data from API
                let response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );
                // Check HTTP response
                if (!response.ok) {
                    throw new Error("Unable to fetch data");
                }
                // Convert response into JSON
                let users = await response.json();
                let output = "";
                // Iterate through each user
                users.forEach(user => {
                    output += "<tr>";
                    output += "<td>" + user.id + "</td>";
                    output += "<td>" + user.name + "</td>";
                    output += "<td>" + user.username + "</td>";
                    output += "<td>" + user.email + "</td>";
                    output += "<td>" + user.phone + "</td>";
                    output += "<td>" + user.website + "</td>";
                    output += "</tr>";
                });
                // Display data in table
                document.getElementById("tableBody").innerHTML = output;
            }
            catch (error) {
                console.log("Error:", error);
                document.getElementById("tableBody").innerHTML =
                    "<tr><td colspan='6'>Unable to load users</td></tr>";
            }
        }