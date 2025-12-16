// Check if the user is logged in
const user = localStorage.getItem('loggedInUser');
if (!user) {
    window.location.href = 'login.html';
}

// Populate initial info for the logged-in user
window.onload = function() {
    const profileInitial = document.getElementById('profile-initial');
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');

    profileInitial.textContent = user[0].toUpperCase(); // Initial letter of username
    profileName.textContent = user;

    // Ensure the profile fields are empty by default for each user
    const storedInfo = JSON.parse(localStorage.getItem('userInfo')) || {};

    // Set the address input field to the saved address if it exists
    document.getElementById('input-address').value = storedInfo.address || '';
}

// Save the address when the "Save Address" button is clicked
document.getElementById('save-btn').addEventListener('click', () => {
    const address = document.getElementById('input-address').value;

    // Save the address information to localStorage
    const info = { address };
    localStorage.setItem('userInfo', JSON.stringify(info));

    // Update the profile with the saved address
    alert('Address saved!');
});
