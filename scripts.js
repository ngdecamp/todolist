function newItem(){
    let li = $('<li></li>');
    let inputValue = $('#input').val();
    li.append(inputValue);

    if (inputValue === '') {
        alert("Space cannot be left blank!");
    } else {
        $('#list').append(li);
    }

    function crossOut() {
            li.toggleClass("strike");
        }

        li.on("dblclick", function crossOut() {
            li.toggleClass("strike");
        });o

    let crossOutButton = $('<crossOutButton></crossOutButton>');
    crossOutButton.append(document.createTextNode('X'));
    li.append(crossOutButton);
