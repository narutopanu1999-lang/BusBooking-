const onSubmit = async (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const name = document.getElementById('name').value;
    try {
        const response = await fetch('/api/users/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, name })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        console.log('User created:', data);
    } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
    }
};


const showUsers = async () => {
    try {
        const response = await fetch('/api/users/show');            
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }   
        const usersList = document.getElementById('userList');
        const data = await response.json();
        data.users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = `ID: ${user.ID}, Name: ${user.NAME}, Email: ${user.EMAIL}`;
            usersList.appendChild(listItem);
        });   
        
    
    } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
    }   
}