const input = document.getElementById('nameInput');

const button  = document.getElementById('saveButton');

const viewButton = document.getElementById('viewButton')
const editButton = document.getElementById('editButton')
const deleteButton = document.getElementById('deleteButton')

const greeting = document.getElementById('greeting');



function showstoredNames(){
    const storedNames = localStorage.getItem('namesList');

    if(storedNames){

        const namesArray = JSON.parse(storedNames);

        greeting.textContent = 'Saved names:'  +  namesArray.join(', ') + '.';
    }else{
        greeting.textContent = `No names saved yet. Please enter your name and click save`;
    }
}

button.addEventListener('click', function(){
    const name = input.value;

    if(name){
        const storedNames = localStorage.getItem('namesList');
        let namesArray = [];
        if(storedNames){
            namesArray = JSON.parse(storedNames);
        }

        namesArray.push(name);
        localStorage.setItem('namesList', JSON.stringify(namesArray));
        greeting.textContent = 'Name saved! Saved names: '  +  namesArray.join(', ') +   '.';
    }else{
        alert('Please enter a name before saving');
    }
});

viewButton.addEventListener('click', function(){
    const storedNames = localStorage.getItem('namesList');

    if(storedNames){
        const namesArray = JSON.parse(storedNames);

        greeting.textContent = `Saved names : ${namesArray.join(', ')}.`
    }else{
        greeting.textContent = 'No name saved yet.'
    }
})

editButton.addEventListener('click', function(){
    const storedNames = localStorage.getItem('namesList');

    if(storedNames){
        const namesArray = JSON.parse(storedNames);

        const namesToEdit = prompt(`Enter the name you want to edit ${namesArray.join(', ')}`);

        if(namesToEdit && namesArray.includes(namesToEdit)){
            const newName = prompt(`Enter new name: ${namesToEdit}`);
            

            if(newName){
                const index = namesArray.indexOf(namesToEdit);

                namesArray[index] = newName;

                localStorage.setItem('namesList', JSON.stringify(namesArray));

                greeting.textContent = `Name edited,  Saved names: ${namesArray.join(', ')}.`; 
            }else{
                alert('Name not changed. Please enter a  new name');
            }
        }else{
            alert('Name not found. Please enter a name from the list.');
        }
    }else{
        alert('No name to edit. Please save a name first')
    }
})


deleteButton.addEventListener('click', function(){
    const storedNames = localStorage.getItem('namesList');

    if(storedNames){
        const namesArray = JSON.parse(storedNames);

        const nameToDelete = prompt(`Enter the name you want to delete: ${namesArray.join(', ')} `)

        if(nameToDelete && namesArray.includes(nameToDelete)){

            const index = namesArray.indexOf(nameToDelete);

            namesArray.splice(index, 1);

            localStorage.setItem('namesList', JSON.stringify(namesArray));

            greeting.textContent = `Name deleted. Saved names: ${namesArray.join(', ')}.`;
        }else{
            alert('Please select a avalid name from the list to delete.')
        }
    }else{
        alert('No names to delete. Please save a names first')
    }
})


showstoredNames();