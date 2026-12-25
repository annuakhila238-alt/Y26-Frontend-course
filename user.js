 function getUsers() {
            fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(users => {
                let tableData = "";
                users.forEach(user => {
                    tableData += `
                        <tr>
                            <td>${user.id}</td>
                            <td>${user.name}</td>
                            <td>${user.username}</td>
                            <td>${user.email}</td>
                            <td>${user.phone}</td>
                            <td>${user.website}</td>
                        </tr>
                    `;
                });
                // Insert data into HTML table body
                document.getElementById("userData").innerHTML = tableData;
            })
            .catch(error => {
                console.log("Error:", error);
            });
        }