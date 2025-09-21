//function to validate user email address
function criteria() { 
    const validChars = ['.', '@', '_','-'];
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;    
    let message = document.getElementById('message').value;
    let msg = document.getElementById('msg');
    let firstAt = email.indexOf('@');
    let lastAt = email.lastIndexOf('@');
    let lastDot = email.lastIndexOf('.');
    let firstChar = email.charAt(0);
    
    let state = true;
    
    email = email.trim().toLowerCase();
    msg.innerHTML = '';

    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
        msg.innerHTML = "Please fill out all fields.";
        state = false;
    }
    else if(firstChar=='@' || firstChar=='.' ||firstChar=='_' || firstChar=='-' ||  !isNaN(firstChar)){
        msg.innerHTML = "invalid fisrt character for Email address";
        state = false;
    }
    else if(email.length<8){
        msg.innerHTML = "your email is too short!";
        state = false;
    }
    else if((firstAt<2) || (firstAt!=lastAt)){
        msg.innerHTML = "Error in @";
        state = false;
    }
    else if(lastDot-lastAt<3){
        msg.innerHTML = "Error in domain name";
        state = false;
    }
    else if(email.length-lastDot<3){
        msg.innerHTML = "Error in .com";
        state = false;
    }
    else {
        for(var i=0; i<email.length && state == true; i++){
       
            if((email.charCodeAt(i)>=97 && email.charCodeAt(i)<=122)){
                continue;
            }
            else if ((email.charCodeAt(i)>=48 && email.charCodeAt(i)<=57)) {
                continue;
            }
            else if (validChars.indexOf(email.charAt(i))!=-1){
                continue;
            }
            else {
                msg.innerHTML = "Please use valid email characters";
                state = false;
            }
         }
    }

    if (state == true) {
        document.getElementById('email').classList.remove("invalid")
    }
    else {
        document.getElementById('email').classList.add("invalid")
    }
    return state;
}    

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form');
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent the default form submission
    
        if (criteria()) { // First, validate the form
            const submitButton = document.getElementById('submit');
            const msg = document.getElementById('msg');
            const formData = new FormData(form);
    
            // Disable submit button and show a loading message
            submitButton.value = 'Submitting...';
            submitButton.disabled = true;
            msg.style.color = 'var(--textaccent3)';
            msg.innerHTML = 'Please wait...';
    
            fetch(form.action, {
                method: form.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    msg.innerHTML = "Thank you! Your message has been sent successfully.";
                    msg.style.color = '#198754'; // Success green color
                    form.reset();
                } else {
                    msg.innerHTML = "Oops! There was a problem submitting your form.";
                    msg.style.color = '#ff0000'; // Error red color
                }
            }).catch(error => {
                msg.innerHTML = "Oops! There was a network error. Please try again.";
                msg.style.color = '#ff0000';
            }).finally(() => {
                submitButton.value = 'Submit';
                submitButton.disabled = false;
            });
        }
    });
    
    //SEARCH
    const search = document.getElementById('search');
    const searchBar = document.getElementById('searchBar');
    //click on the Magnifier icon to toggle the search bar
    search.addEventListener('click', function () {
        searchBar.classList.toggle('show');
        searchBar.classList.toggle('hide');
        if (searchBar.classList.contains('show')) {
            document.getElementById('searchBox').focus();
        }
    });
    //press escape to close the search bar
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && searchBar.classList.contains('show')) {
            searchBar.classList.toggle('show');
            searchBar.classList.toggle('hide');
        }
    });
    
    // Back to Top button
    const backToTopButton = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        // Show button if user has scrolled down 300px
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
});
