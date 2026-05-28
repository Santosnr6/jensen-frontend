// https://jsonplaceholder.typicode.com/todos

// fetch('https://jsonplaceholder.typicode.com/todos')
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(error => console.error(error.message));



// fetchTodos();

// async function fetchTodos() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/todos');
//         console.log(response);
//         if(!response.ok) throw new Error('Någonting gick väldigt snett');

//         const data = await response.json();
//         console.log(data);

//         data.map(item => {
//             const htmlItem = `<h2>${item.title}</h2><p>Completed: ${item.completed}</p>`;
//             document.body.innerHTML += htmlItem;
//         });

//     } catch(error) {
//         console.log(error.message);
//     }
// }


const newUser = {
    username : 'jesper123',
    password : 'jesper123',
    role : 'user'
}

registerUser(newUser);

async function registerUser(user) {
    try {
        const response = await fetch('http://localhost:8080/api/auth/register', {
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(user)
        });
        console.log(response);
        const data = await response.json()
        console.log(data);
        return {
            success : true,
            data : data
        }        
    } catch(error) {
        console.log(error);
        return {
            success : false,
            message : error.message
        }
    }
}